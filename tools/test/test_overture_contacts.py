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
batch_spec = importlib.util.spec_from_file_location(
    'prepare_overture_batch', Path(subject.__file__).with_name('prepare-overture-batch.py'))
batch_subject = importlib.util.module_from_spec(batch_spec)
batch_spec.loader.exec_module(batch_subject)


def business(slug='one', **overrides):
    return dict(slug=slug, name='Local Workshop', wave=12, website='workshop.example.co.uk', latitude=54.4, longitude=-5.9, postcodes=['BT24 8DN'], emails=[], phones=['028 9722 8692'], socials=[], **overrides)


def place(ident='place-one', **overrides):
    row = dict(id=ident, names={'primary': 'Local Workshop'}, websites=['https://workshop.example.co.uk'], latitude=54.4, longitude=-5.9,
               addresses=[{'postcode': 'BT24 8DN'}], emails=['CONTACT@WORKSHOP.EXAMPLE.CO.UK'], phones=['+44 (0)28 9722 8692'], socials=[],
               operating_status=None, confidence=0.95, sources=[{'dataset': 'meta', 'license': 'CDLA-Permissive-2.0', 'update_time': '2026-11-02'}])
    row.update(overrides)
    return row


class ContactTests(unittest.TestCase):
    def test_future_baseline_finds_legacy_and_new_batch_reports(self):
        self.assertIsNotNone(baseline_subject.ENRICHMENT_REPORT.fullmatch('research/demand/overture-2026-12-10/comparison.json'))
        self.assertIsNotNone(baseline_subject.ENRICHMENT_REPORT.fullmatch('research/demand/overture-2026-12-10/wave13/comparison.json'))
        self.assertIsNone(baseline_subject.ENRICHMENT_REPORT.fullmatch('research/demand/overture-2026-12-10/wave13/candidate-review.json'))

    def test_new_batch_freezes_any_wave_or_geography_without_overwriting(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            subprocess.run(['git', 'init', '-q', str(root)], check=True)
            (root / 'README.md').write_text('Test repository\n')
            subprocess.run(['git', 'add', 'README.md'], cwd=root, check=True)
            subprocess.run(['git', '-c', 'user.name=Test', '-c', 'user.email=test@business.co.uk',
                            '-c', 'core.hooksPath=/dev/null', 'commit', '-qm', 'Baseline', '--no-gpg-sign'], cwd=root, check=True)
            prospects = {
                'batch': 'new-london-wave',
                'businesses': [
                    {'slug': 'london-workshop', 'name': 'London Workshop', 'wave': 13,
                     'latitude': 51.5, 'longitude': -0.12, 'known_sources': ['https://workshop.co.uk/contact'],
                     'contact_evidence': {'note': 'Known values captured before enrichment'}},
                    {'slug': 'second-business', 'name': 'Second Business', 'postcode': 'SW1A 1AA'},
                ],
            }
            input_file, output_file = root / 'prospects.json', root / 'baseline.json'
            input_file.write_text(json.dumps(prospects))
            command = [sys.executable, batch_subject.__file__, '--repo', str(root), '--ref', 'HEAD',
                       '--prospects', str(input_file), '--out', str(output_file)]
            run = subprocess.run(command, capture_output=True, text=True)
            self.assertEqual(run.returncode, 0, run.stderr)
            frozen = output_file.read_bytes()
            baseline = json.loads(frozen)
            self.assertEqual(baseline['baseline_commit'], subprocess.check_output(['git', 'rev-parse', 'HEAD'], cwd=root, text=True).strip())
            self.assertEqual(baseline['prospects_sha256'], hashlib.sha256(input_file.read_bytes()).hexdigest())
            self.assertEqual(baseline['selection']['count'], 2)
            self.assertEqual(baseline['businesses'][0]['wave'], 13)
            self.assertEqual(baseline['businesses'][0]['contact_evidence'], prospects['businesses'][0]['contact_evidence'])
            self.assertEqual(baseline['businesses'][1]['emails'], [])
            second = subprocess.run(command, capture_output=True, text=True)
            self.assertNotEqual(second.returncode, 0)
            self.assertIn('Output exists', second.stderr)
            self.assertEqual(output_file.read_bytes(), frozen)

    def test_new_batch_rejects_ambiguous_or_malformed_input(self):
        base = {'batch': 'wave-13', 'businesses': [{'slug': 'one', 'name': 'Shop', 'postcode': 'BT24 8DN'}]}
        cases = []
        cases.append({'batch': 'wave-13', 'businesses': [{'slug': 'one', 'name': 'Shop'}]})
        cases.append({'batch': 'wave-13', 'businesses': [{'slug': 'one', 'name': 'Shop',
                                                       'website': 'https://m.facebook.com/Shop'}]})
        for update in ({'latitude': 54.4}, {'latitude': float('nan'), 'longitude': -5.9},
                       {'emails': 'hello@shop.co.uk'}, {'phones': ['not a phone']}, {'known_sources': 'url'}):
            bad = copy.deepcopy(base)
            bad['businesses'][0].update(update)
            cases.append(bad)
        duplicate = copy.deepcopy(base)
        duplicate['businesses'].append(copy.deepcopy(duplicate['businesses'][0]))
        cases.append(duplicate)
        for case in cases:
            with self.subTest(case=case), self.assertRaises(ValueError):
                batch_subject.validate_prospects(case)

    def test_identity_acceptance_with_empty_approvals_withholds_every_novel_contact(self):
        p = place(phones=['+442897228692', '+442800001234'], socials=['https://facebook.com/LocalWorkshop'])
        review = {'accepted_ids': [p['id']], 'note': 'Identity matched; contacts awaiting checks',
                  'approved_contacts': {kind: [] for kind in subject.KINDS}}
        result = subject.compare_business(business(), {p['id']: p}, review)
        self.assertEqual(result['status'], 'reviewed_match')
        self.assertFalse(result['incremental_contact'])
        self.assertEqual(result['additional_social_urls'], 0)
        self.assertEqual(result['already_known']['phones'], ['+442897228692'])
        self.assertEqual(len(result['withheld']['emails']), 1)
        self.assertEqual(len(result['withheld']['phones']), 1)
        self.assertEqual(len(result['withheld']['socials']), 1)

    def test_explicit_approval_adds_only_reviewed_values_and_preserves_legacy_replay(self):
        p = place(emails=['CONTACT@WORKSHOP.EXAMPLE.CO.UK', 'old@workshop.co.uk'])
        review = {'accepted_ids': [p['id']], 'note': 'Current first-party contact page checked',
                  'approved_contacts': {'emails': ['contact@workshop.example.co.uk']}}
        baseline = {'baseline_commit': 'abc', 'businesses': [business()]}
        decisions = {'baseline_commit': 'abc', 'release': '2026-11-18.0', 'businesses': {'one': review}}
        subject.validate_decisions(baseline, {p['id']: p}, decisions, {'release': '2026-11-18.0'})
        result = subject.compare_business(business(), {p['id']: p}, review)
        self.assertEqual([item['value'] for item in result['added']['emails']], ['contact@workshop.example.co.uk'])
        self.assertEqual([item['value'] for item in result['withheld']['emails']], ['old@workshop.co.uk'])
        legacy = copy.deepcopy(review)
        del legacy['approved_contacts']
        self.assertEqual(len(subject.compare_business(business(), {p['id']: p}, legacy)['added']['emails']), 2)

    def test_explicit_approvals_reject_invalid_absent_duplicate_and_conflicting_values(self):
        baseline = {'baseline_commit': 'abc', 'businesses': [business()]}
        p = place()
        review = {'accepted_ids': [p['id']], 'note': 'review', 'approved_contacts': {'emails': []}}
        decisions = {'baseline_commit': 'abc', 'release': '2026-11-18.0', 'businesses': {'one': review}}
        for values in (['not an email'], ['absent@workshop.co.uk'],
                       ['contact@workshop.example.co.uk', 'CONTACT@WORKSHOP.EXAMPLE.CO.UK']):
            review['approved_contacts']['emails'] = values
            with self.subTest(values=values), self.assertRaisesRegex(ValueError, 'approved emails'):
                subject.validate_decisions(baseline, {p['id']: p}, decisions, {'release': '2026-11-18.0'})
        review['approved_contacts']['emails'] = ['contact@workshop.example.co.uk']
        review['withheld_contacts'] = {'emails': ['CONTACT@WORKSHOP.EXAMPLE.CO.UK']}
        with self.assertRaisesRegex(ValueError, 'overlap'):
            subject.validate_decisions(baseline, {p['id']: p}, decisions, {'release': '2026-11-18.0'})

    def test_cli_binds_review_template_preserves_edits_and_rejects_baseline_drift(self):
        with tempfile.TemporaryDirectory() as folder:
            root = Path(folder)
            baseline, snapshot, manifest = root / 'baseline.json', root / 'places.jsonl', root / 'places.manifest.json'
            baseline.write_text(json.dumps({'baseline_commit': 'abc', 'businesses': [business()]}))
            snapshot.write_text(json.dumps(place()) + '\n')
            manifest.write_text(json.dumps({'release': '2026-11-18.0', 'records': 1,
                                            'sha256': hashlib.sha256(snapshot.read_bytes()).hexdigest()}))
            command = [sys.executable, subject.__file__, '--baseline', str(baseline), '--places', str(snapshot),
                       '--out-dir', str(root / 'out')]
            run = subprocess.run(command, capture_output=True, text=True)
            self.assertEqual(run.returncode, 0, run.stderr)
            template_path = root / 'out' / 'decisions.template.json'
            template = json.loads(template_path.read_text())
            self.assertEqual(template['baseline_sha256'], hashlib.sha256(baseline.read_bytes()).hexdigest())
            self.assertEqual(template['places_sha256'], hashlib.sha256(snapshot.read_bytes()).hexdigest())
            self.assertEqual(template['release'], '2026-11-18.0')
            self.assertEqual(template['businesses']['one']['approved_contacts'], {kind: [] for kind in subject.KINDS})
            self.assertEqual(template['businesses']['one']['accepted_ids'], [])
            template['businesses']['one']['note'] = 'Review in progress'
            template_path.write_text(json.dumps(template))
            edited = template_path.read_bytes()
            rerun = subprocess.run(command, capture_output=True, text=True)
            self.assertEqual(rerun.returncode, 0, rerun.stderr)
            self.assertEqual(template_path.read_bytes(), edited)
            changed = json.loads(baseline.read_text())
            changed['businesses'][0]['emails'] = ['newly-known@workshop.co.uk']
            baseline.write_text(json.dumps(changed))
            failed = subprocess.run(command + ['--decisions', str(template_path)], capture_output=True, text=True)
            self.assertNotEqual(failed.returncode, 0)
            self.assertIn('baseline_sha256 does not match', failed.stderr)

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
