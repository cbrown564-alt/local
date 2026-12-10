#!/usr/bin/env python3
"""Regression tests for normalization, review gates and contact provenance."""
import copy
import importlib.util
import hashlib
import json
from pathlib import Path
import subprocess
import sys
import tempfile
import unittest

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / 'pipeline'))
import overture_contacts as subject

baseline_spec = importlib.util.spec_from_file_location(
    'extract_overture_baseline', Path(subject.__file__).with_name('extract-overture-baseline.py'))
baseline_subject = importlib.util.module_from_spec(baseline_spec)
baseline_spec.loader.exec_module(baseline_subject)


def business(slug='one', **overrides):
    return dict(slug=slug, name='Local Workshop', wave=12, website='workshop.example.co.uk', latitude=54.4, longitude=-5.9, postcodes=['BT24 8DN'], emails=[], phones=['028 9722 8692'], socials=[], **overrides)


def place(ident='place-one', **overrides):
    row = dict(id=ident, names={'primary': 'Local Workshop'}, websites=['https://workshop.example.co.uk'], latitude=54.4, longitude=-5.9,
               addresses=[{'postcode': 'BT24 8DN'}], emails=['CONTACT@WORKSHOP.EXAMPLE.CO.UK'], phones=['+44 (0)28 9722 8692'], socials=[],
               operating_status=None, confidence=0.95, sources=[{'dataset': 'meta', 'license': 'CDLA-Permissive-2.0', 'update_time': '2026-11-02'}])
    row.update(overrides)
    return row


class ContactTests(unittest.TestCase):
    def test_last_company_cannot_absorb_another_business_email_from_appendix(self):
        text = ('### 10. Marina\nKnown phone, no email.\n\n'
                '## Contact enrichment\nGarden centre: garden@business.co.uk\n')
        line, section = baseline_subject.numbered_audit_section(text, 10)
        self.assertEqual(line, 1)
        self.assertNotIn('garden@business.co.uk', section)
        self.assertIn('Known phone', section)

    def test_next_baseline_reuses_approved_gains_without_reusing_withheld_candidates(self):
        report = {'businesses': [
            {'slug': 'one', 'status': 'reviewed_match',
             'added': {'emails': [{'value': 'sales@workshop.co.uk'}]},
             'withheld': {'emails': [{'value': 'old@workshop.co.uk'}]}},
            {'slug': 'two', 'status': 'reviewed_match',
             'added': {'emails': [{'value': 'unrelated@business.co.uk'}]}},
        ]}
        contacts = baseline_subject.prior_accepted_contacts(report, 'one')
        self.assertEqual(contacts, {'emails': ['sales@workshop.co.uk'], 'phones': [], 'socials': []})

    def test_permanently_closed_record_cannot_supply_accepted_contacts(self):
        b, p = business(), place(operating_status='permanently_closed')
        baseline = {'baseline_commit': 'abc', 'businesses': [b]}
        decisions = {'baseline_commit': 'abc', 'release': '2026-11-18.0',
                     'businesses': {'one': {'accepted_ids': ['place-one'], 'note': 'Stale duplicate'}}}
        with self.assertRaisesRegex(ValueError, 'permanently closed'):
            subject.validate_decisions(baseline, {p['id']: p}, decisions, {'release': '2026-11-18.0'})

    def test_uk_irish_phone_equivalence_does_not_inflate_increment(self):
        numbers = ['028 9722 8692', '0044 28 9722 8692', '+44 (0)28 9722 8692', '048 9722 8692', '+442897228692']
        self.assertEqual({subject.normalize_phone(x) for x in numbers}, {'+442897228692'})
        self.assertIsNone(subject.normalize_phone('12345'))
        self.assertIsNone(subject.normalize_phone('02897228692 ext 2'))

    def test_placeholder_email_is_never_counted(self):
        self.assertIsNone(subject.normalize_email('John.Doe@gmail.com'))
        self.assertIsNone(subject.normalize_email('info@mysite.com'))
        self.assertIsNone(subject.normalize_email('name@example.org'))
        self.assertEqual(subject.normalize_email('mailto:SALES@Business.co.uk?subject=Hi'), 'sales@business.co.uk')

    def test_social_tracking_removed_but_account_aliases_not_invented(self):
        self.assertEqual(subject.normalize_social('https://www.facebook.com/profile.php?id=12345&utm_source=foo'), 'https://facebook.com/12345')
        self.assertNotEqual(subject.normalize_social('https://facebook.com/12345'), subject.normalize_social('https://facebook.com/Workshop'))

    def test_even_exact_domain_match_cannot_accept_itself(self):
        b, p = business(), place()
        candidates = subject.rank_candidates(b, [subject.prepare_place(p)])
        self.assertEqual(candidates[0]['id'], p['id'])
        result = subject.compare_business(b, {p['id']: p}, None)
        self.assertEqual(result['status'], 'unreviewed')
        self.assertFalse(result['incremental_contact'])
        self.assertEqual(result['added']['emails'], [])

    def test_known_phone_finds_renamed_business_without_website_match(self):
        p = place(names={'primary': 'Totally Renamed Store'}, websites=['https://new-domain.test'])
        candidate = subject.rank_candidates(business(), [subject.prepare_place(p)])[0]
        self.assertIn('same normalized known phone', candidate['match_evidence'])

    def test_shared_facebook_domain_does_not_match_unrelated_business(self):
        b = business()
        b['website'] = 'https://facebook.com/LocalWorkshop'
        p = place(names={'primary': 'Zebra Academy'}, websites=['https://facebook.com/ZebraAcademy'], phones=[], emails=[], addresses=[])
        self.assertEqual(subject.rank_candidates(b, [subject.prepare_place(p)]), [])

    def test_duplicates_deduplicate_values_but_keep_both_sources(self):
        rows = {'a': place('a'), 'b': place('b')}
        result = subject.compare_business(business(), rows, {'accepted_ids': ['a', 'b'], 'note': 'Same address and phone'})
        self.assertEqual(len(result['added']['emails']), 1)
        self.assertEqual(len(result['added']['emails'][0]['provenance']), 2)
        self.assertEqual(result['added']['phones'], [])
        self.assertTrue(result['first_email'])

    def test_withheld_contact_does_not_enter_any_increment(self):
        p = place()
        review = {'accepted_ids': [p['id']], 'note': 'Email conflicts with current first-party evidence', 'withheld_contacts': {'emails': ['contact@workshop.example.co.uk']}}
        result = subject.compare_business(business(), {p['id']: p}, review)
        self.assertFalse(result['first_email'])
        self.assertFalse(result['incremental_contact'])
        self.assertEqual(len(result['withheld']['emails']), 1)
        self.assertEqual(subject.summarize([result])['new_email_values'], 0)

    def test_decisions_reject_unknown_ids_and_cross_business_reuse(self):
        baseline = {'baseline_commit': 'abc', 'businesses': [business(), business('two')]}
        p = place()
        manifest = {'release': '2026-11-18.0'}
        decisions = {'baseline_commit': 'abc', 'release': '2026-11-18.0', 'businesses': {'one': {'accepted_ids': ['absent'], 'note': 'review'}}}
        with self.assertRaisesRegex(ValueError, 'unknown Overture'):
            subject.validate_decisions(baseline, {p['id']: p}, decisions, manifest)
        decisions['businesses'] = {slug: {'accepted_ids': [p['id']], 'note': 'review'} for slug in ['one', 'two']}
        with self.assertRaisesRegex(ValueError, 'reused'):
            subject.validate_decisions(baseline, {p['id']: p}, decisions, manifest)

    def test_decisions_reject_baseline_and_release_drift(self):
        baseline = {'baseline_commit': 'abc', 'businesses': [business()]}
        decisions = {'baseline_commit': 'xyz', 'release': '2026-11-18.0', 'businesses': {}}
        with self.assertRaisesRegex(ValueError, 'baseline_commit'):
            subject.validate_decisions(baseline, {}, decisions, {'release': '2026-11-18.0'})
        decisions['baseline_commit'] = 'abc'
        with self.assertRaisesRegex(ValueError, 'release'):
            subject.validate_decisions(baseline, {}, decisions, {'release': '2026-12-16.0'})

    def test_first_contact_and_extra_contact_are_distinct(self):
        b1 = business()
        b2 = business('two')
        b2['emails'] = ['existing@workshop.example.co.uk']
        rows = {p['id']: p for p in [place('a'), place('b', emails=['new@workshop.example.co.uk'])]}
        results = [subject.compare_business(b, rows, {'accepted_ids': [i], 'note': 'review'}) for b, i in [(b1, 'a'), (b2, 'b')]]
        summary = subject.summarize(results)
        self.assertEqual(summary['new_email_values'], 2)
        self.assertEqual(summary['first_email_businesses'], 1)
        self.assertEqual(summary['businesses_with_emails_before'], 1)
        self.assertEqual(summary['businesses_with_emails_after'], 2)

    def test_cli_rejects_changed_snapshot_checksum_before_counting(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            baseline = root / 'baseline.json'
            snapshot = root / 'places.jsonl'
            manifest = root / 'places.manifest.json'
            baseline.write_text(json.dumps({'baseline_commit': 'abc', 'businesses': [business()]}))
            snapshot.write_text(json.dumps(place()) + '\n')
            manifest.write_text(json.dumps({'release': '2026-11-18.0', 'records': 1, 'sha256': 'wrong'}))
            run = subprocess.run([sys.executable, str(Path(subject.__file__)), '--baseline', str(baseline), '--places', str(snapshot), '--out-dir', str(root / 'out')], capture_output=True, text=True)
            self.assertNotEqual(run.returncode, 0)
            self.assertIn('checksum does not match', run.stderr)
            self.assertFalse((root / 'out').exists())


if __name__ == '__main__':
    unittest.main()
