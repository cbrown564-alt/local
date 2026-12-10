#!/usr/bin/env python3
"""Review Overture candidates and replay explicitly approved contact enrichment.

No network access, mail sending, baseline mutation, or automatic acceptance.
Without --decisions this emits a candidate queue and zero accepted increments.
It also creates a decisions.template.json without overwriting an existing one.
With --decisions, a matching release/checksum manifest is mandatory. The JSON
decision document contains baseline_commit, release, and a businesses mapping
from slug to {accepted_ids: [...], note: str, withheld_contacts: {...}}.
New templates also bind the baseline checksum and require approved_contacts:
matching an identity alone leaves every novel contact withheld. Legacy pilot
decisions without approved_contacts retain their original replay behaviour.
"""
from __future__ import annotations

import argparse
import csv
from datetime import datetime, timezone
from difflib import SequenceMatcher
import hashlib
import html
import json
import math
from pathlib import Path
import re
import unicodedata
from urllib.parse import parse_qs, unquote, urlsplit

KINDS = ('emails', 'phones', 'socials')
PLACEHOLDER_EMAILS = {
    'john.doe@gmail.com', 'user@domain.com', 'your@email.com', 'info@mysite.com',
    'email@example.com', 'name@example.com', 'test@test.com',
}
SHARED_DOMAINS = {
    'facebook.com', 'instagram.com', 'twitter.com', 'x.com', 'linkedin.com',
    'youtube.com', 'tiktok.com', 'google.com', 'maps.google.com', 'wa.me',
    'm.facebook.com', 'mbasic.facebook.com',
}


def normalize_email(value: str) -> str | None:
    value = unquote(html.unescape(str(value))).strip().lower()
    value = re.sub(r'^mailto:', '', value).split('?', 1)[0].strip(' <>\"\'.,;')
    if not re.fullmatch(r'[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+', value):
        return None
    if value in PLACEHOLDER_EMAILS or value.rsplit('@', 1)[1] in {'example.com', 'example.org', 'example.net', 'domain.com', 'mysite.com'}:
        return None
    return value


def normalize_phone(value: str) -> str | None:
    value = unquote(str(value)).strip().lower().removeprefix('tel:')
    # Extensions are not silently discarded: that could merge distinct routes.
    if re.search(r'(?:\bext\b|\bx\s*\d|;ext=)', value):
        return None
    digits = re.sub(r'\D', '', value)
    if digits.startswith('00'):
        digits = digits[2:]
        value = '+' + digits
    if digits.startswith('440'):
        digits = '44' + digits[3:]
    if digits.startswith('048') and len(digits) == 11:
        # Northern Ireland dialled using the ROI access prefix.
        digits = '4428' + digits[3:]
    elif digits.startswith('0') and len(digits) in (10, 11):
        digits = '44' + digits[1:]
    elif not value.startswith('+') and not digits.startswith('44'):
        return None
    if not 8 <= len(digits) <= 15:
        return None
    return '+' + digits


def normalize_social(value: str) -> str | None:
    value = html.unescape(str(value)).strip()
    if not re.match(r'^https?://', value, re.I):
        value = 'https://' + value
    try:
        parts = urlsplit(value)
        host = (parts.hostname or '').lower().removeprefix('www.')
    except ValueError:
        return None
    if host in {'m.facebook.com', 'mbasic.facebook.com'}:
        host = 'facebook.com'
    if not host or '.' not in host:
        return None
    path = unquote(parts.path).rstrip('/')
    if host == 'facebook.com' and path.lower() == '/profile.php':
        ident = parse_qs(parts.query).get('id', [''])[0]
        if ident:
            path = '/' + ident
    if not path:
        return None
    # Preserve path case. Distinct vanity/numeric URLs are not assumed to be
    # different accounts, nor collapsed without evidence.
    return 'https://' + host + path


NORMALIZERS = {'emails': normalize_email, 'phones': normalize_phone, 'socials': normalize_social}


def normalized_values(kind: str, values: list[str] | None) -> set[str]:
    return {result for value in (values or []) if (result := NORMALIZERS[kind](value))}


def domain(value: str) -> str:
    try:
        host = (urlsplit(value if '://' in value else 'https://' + value).hostname or '').lower().removeprefix('www.')
    except ValueError:
        return ''
    return '' if host in SHARED_DOMAINS else host


def normalize_name(value: str) -> str:
    value = unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode().lower()
    value = value.replace('&', ' and ')
    return ' '.join(re.sub(r'[^a-z0-9]+', ' ', value).split())


def postcode(value: str) -> str:
    return re.sub(r'\W', '', str(value)).upper()


def distance_metres(business: dict, place: dict) -> float | None:
    try:
        lat1, lon1 = float(business['latitude']), float(business['longitude'])
        box = place.get('bbox') or {}
        lat2 = float(place.get('latitude') if place.get('latitude') is not None else (box['ymin'] + box['ymax']) / 2)
        lon2 = float(place.get('longitude') if place.get('longitude') is not None else (box['xmin'] + box['xmax']) / 2)
    except (KeyError, TypeError, ValueError):
        return None
    rlat1, rlat2 = math.radians(lat1), math.radians(lat2)
    a = math.sin(math.radians(lat2 - lat1) / 2) ** 2 + math.cos(rlat1) * math.cos(rlat2) * math.sin(math.radians(lon2 - lon1) / 2) ** 2
    return round(6371000 * 2 * math.asin(min(1, math.sqrt(a))), 1)


def prepare_place(place: dict) -> dict:
    return {
        'row': place,
        'name': normalize_name((place.get('names') or {}).get('primary') or ''),
        'domains': {d for url in place.get('websites') or [] if (d := domain(url))},
        'emails': normalized_values('emails', place.get('emails')),
        'phones': normalized_values('phones', place.get('phones')),
        'postcodes': {postcode(a.get('postcode', '')) for a in place.get('addresses') or [] if a.get('postcode')},
    }


def rank_candidates(business: dict, places: list[dict], limit: int = 10) -> list[dict]:
    bdomain = domain(business.get('website') or '')
    bname = normalize_name(business['name'])
    bphones = normalized_values('phones', business.get('phones'))
    bemails = normalized_values('emails', business.get('emails'))
    bpostcodes = {postcode(p) for p in business.get('postcodes') or [business.get('postcode', '')] if p}
    ranked = []
    for item in places:
        row = item['row']
        same_domain = bool(bdomain and bdomain in item['domains'])
        same_phone = bool(bphones & item['phones'])
        same_email = bool(bemails & item['emails'])
        same_postcode = bool(bpostcodes & item['postcodes'])
        dist = distance_metres(business, row)
        # Known contacts/domain can find renamed entities and moved branches.
        if not (same_domain or same_phone or same_email) and not (same_postcode or (dist is not None and dist <= 20000)):
            continue
        ratio = SequenceMatcher(None, bname, item['name']).ratio()
        tokens_a, tokens_b = set(bname.split()), set(item['name'].split())
        token_overlap = len(tokens_a & tokens_b) / max(1, min(len(tokens_a), len(tokens_b)))
        names_close = ratio >= 0.62 or (len(tokens_a & tokens_b) >= 2 and token_overlap >= 0.75)
        if not (same_domain or same_phone or same_email or names_close):
            continue
        reasons = []
        for flag, text in ((same_domain, 'same website domain'), (same_phone, 'same normalized known phone'), (same_email, 'same known email'), (same_postcode, 'same postcode')):
            if flag:
                reasons.append(text)
        if names_close:
            reasons.append('similar name')
        score = 60 * same_domain + 55 * same_phone + 55 * same_email + 15 * same_postcode + 25 * ratio
        if dist is not None and dist <= 2000:
            score += 10 * (1 - dist / 2000)
        ranked.append({
            'id': row['id'],
            'name': (row.get('names') or {}).get('primary'),
            'score': round(score, 2),
            'match_evidence': reasons,
            'name_similarity': round(ratio, 3),
            'approximate_distance_metres': dist,
            'operating_status': row.get('operating_status'),
            'confidence': row.get('confidence'),
            'addresses': row.get('addresses'),
            'websites': row.get('websites'),
            'emails': row.get('emails'),
            'phones': row.get('phones'),
            'socials': row.get('socials'),
            'sources': row.get('sources'),
            'review_required': True,
        })
    return sorted(ranked, key=lambda x: (-x['score'], x['id']))[:limit]


def validate_decisions(baseline: dict, places_by_id: dict[str, dict], decisions: dict, manifest: dict) -> dict:
    if decisions.get('baseline_commit') != baseline.get('baseline_commit'):
        raise ValueError('Decisions baseline_commit does not match baseline')
    if not manifest.get('release') or decisions.get('release') != manifest['release']:
        raise ValueError('Decisions release does not match source manifest')
    if decisions.get('places_sha256') and decisions['places_sha256'] != manifest.get('sha256'):
        raise ValueError('Decisions places_sha256 does not match source manifest')
    by_slug = {b['slug']: b for b in baseline['businesses']}
    reviews = decisions.get('businesses')
    if not isinstance(reviews, dict):
        raise ValueError('Decisions businesses must be a mapping by slug')
    if set(reviews) - set(by_slug):
        raise ValueError('Decisions contain unknown business slugs: ' + ', '.join(sorted(set(reviews) - set(by_slug))))
    owner = {}
    for slug, review in reviews.items():
        ids = review.get('accepted_ids', [])
        if not isinstance(ids, list) or not all(isinstance(i, str) for i in ids) or len(set(ids)) != len(ids):
            raise ValueError(f'{slug}: accepted_ids must be a list of unique IDs')
        if not isinstance(review.get('note'), str) or not review['note'].strip():
            raise ValueError(f'{slug}: a nonempty manual review note is required')
        for ident in ids:
            if ident not in places_by_id:
                raise ValueError(f'{slug}: unknown Overture ID {ident}')
            if places_by_id[ident].get('operating_status') == 'permanently_closed':
                raise ValueError(f'{slug}: permanently closed place {ident} cannot supply accepted contacts')
            if ident in owner:
                raise ValueError(f'Overture ID {ident} reused by {owner[ident]} and {slug}')
            owner[ident] = slug
        checked = {}
        for field in ('withheld_contacts', 'approved_contacts'):
            if field not in review:
                continue
            contacts = review[field]
            label = field.removesuffix('_contacts')
            if not isinstance(contacts, dict) or set(contacts) - set(KINDS):
                raise ValueError(f'{slug}: {label} contacts must map known contact kinds to lists')
            checked[field] = {}
            for kind, values in contacts.items():
                if not isinstance(values, list) or not all(isinstance(value, str) for value in values):
                    raise ValueError(f'{slug}: {label} {kind} must be a list of strings')
                found = set().union(*(normalized_values(kind, places_by_id[i].get(kind)) for i in ids))
                normalized = normalized_values(kind, values)
                if len(normalized) != len(values) or normalized - found:
                    raise ValueError(f'{slug}: {label} {kind} contains invalid, duplicated or absent contact values')
                checked[field][kind] = normalized
        for kind in KINDS:
            if checked.get('approved_contacts', {}).get(kind, set()) & checked.get('withheld_contacts', {}).get(kind, set()):
                raise ValueError(f'{slug}: approved and withheld {kind} overlap')
    return reviews


def compare_business(business: dict, places_by_id: dict[str, dict], review: dict | None) -> dict:
    accepted_ids = review.get('accepted_ids', []) if review else []
    result = {
        'wave': business.get('wave'), 'slug': business['slug'], 'name': business['name'],
        'status': 'reviewed_match' if accepted_ids else ('reviewed_no_match' if review else 'unreviewed'),
        'accepted_ids': accepted_ids, 'review_note': review.get('note') if review else None,
        'baseline': {}, 'added': {}, 'already_known': {}, 'withheld': {}, 'invalid_source_values': {},
    }
    for kind in KINDS:
        existing = normalized_values(kind, business.get(kind))
        withheld = normalized_values(kind, ((review or {}).get('withheld_contacts') or {}).get(kind))
        explicit_approval = review is not None and 'approved_contacts' in review
        approved = normalized_values(kind, ((review or {}).get('approved_contacts') or {}).get(kind))
        evidence = {}
        invalid = []
        for ident in accepted_ids:
            row = places_by_id[ident]
            for raw in row.get(kind) or []:
                value = NORMALIZERS[kind](raw)
                if value is None:
                    invalid.append({'place_id': ident, 'raw_value': raw})
                    continue
                if value not in evidence:
                    evidence[value] = {'value': value, 'raw_values': [], 'provenance': []}
                item = evidence[value]
                if raw not in item['raw_values']:
                    item['raw_values'].append(raw)
                if not any(p['place_id'] == ident for p in item['provenance']):
                    item['provenance'].append({'place_id': ident, 'sources': row.get('sources'), 'operating_status': row.get('operating_status'), 'confidence': row.get('confidence')})
        result['baseline'][kind] = sorted(existing)
        if explicit_approval:
            # Identity acceptance does not verify a contact. Existing baseline
            # facts remain known; novel values need individual approval.
            withheld = (withheld | (set(evidence) - approved)) - existing
        result['added'][kind] = [evidence[v] for v in sorted(set(evidence) - existing - withheld)]
        result['already_known'][kind] = sorted((set(evidence) & existing) - withheld)
        result['withheld'][kind] = [evidence[v] for v in sorted(set(evidence) & withheld)]
        result['invalid_source_values'][kind] = invalid
    result['first_email'] = bool(not result['baseline']['emails'] and result['added']['emails'])
    result['first_phone'] = bool(not result['baseline']['phones'] and result['added']['phones'])
    result['incremental_contact'] = bool(result['added']['emails'] or result['added']['phones'])
    result['additional_social_urls'] = len(result['added']['socials'])
    return result


def summarize(results: list[dict]) -> dict:
    summary = {
        'businesses': len(results),
        'reviewed_businesses': sum(r['status'] != 'unreviewed' for r in results),
        'matched_businesses': sum(bool(r['accepted_ids']) for r in results),
        'accepted_places': sum(len(r['accepted_ids']) for r in results),
        'businesses_with_incremental_contact': sum(r['incremental_contact'] for r in results),
        'first_email_businesses': sum(r['first_email'] for r in results),
        'first_phone_businesses': sum(r['first_phone'] for r in results),
        'new_email_values': sum(len(r['added']['emails']) for r in results),
        'new_phone_values': sum(len(r['added']['phones']) for r in results),
        'withheld_email_values': sum(len(r['withheld']['emails']) for r in results),
        'withheld_phone_values': sum(len(r['withheld']['phones']) for r in results),
        'new_social_urls': sum(len(r['added']['socials']) for r in results),
        'social_url_limit': 'URL novelty only. Numeric and vanity URLs can identify the same account; not verified new accounts or reachability.',
        'contact_limit': 'Source-reported contacts on manually matched places. No deliverability, active-line or consent verification.',
    }
    for kind in ('emails', 'phones'):
        summary[f'businesses_with_{kind}_before'] = sum(bool(r['baseline'][kind]) for r in results)
        summary[f'businesses_with_{kind}_after'] = sum(bool(r['baseline'][kind] or r['added'][kind]) for r in results)
        summary[f'businesses_with_new_{kind}'] = sum(bool(r['added'][kind]) for r in results)
    summary['by_wave'] = {
        str(wave): {
            'businesses': len(group),
            'matched_businesses': sum(bool(r['accepted_ids']) for r in group),
            'businesses_with_incremental_contact': sum(r['incremental_contact'] for r in group),
            'new_email_values': sum(len(r['added']['emails']) for r in group),
            'new_phone_values': sum(len(r['added']['phones']) for r in group),
            'first_email_businesses': sum(r['first_email'] for r in group),
            'first_phone_businesses': sum(r['first_phone'] for r in group),
        }
        for wave in sorted({r['wave'] for r in results}, key=lambda x: (x is None, x))
        for group in [[r for r in results if r['wave'] == wave]]
    }
    return summary


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--baseline', type=Path, required=True)
    parser.add_argument('--places', type=Path, required=True, help='Original or selected Overture JSON Lines records')
    parser.add_argument('--manifest', type=Path, help='Extract manifest; defaults to places with .manifest.json suffix')
    parser.add_argument('--decisions', type=Path, help='Manual review decisions; omitted means review queue only')
    parser.add_argument('--out-dir', type=Path, required=True)
    parser.add_argument('--candidate-limit', type=int, default=10)
    args = parser.parse_args()
    if not 1 <= args.candidate_limit <= 50:
        parser.error('--candidate-limit must be between 1 and 50')
    baseline_raw = args.baseline.read_bytes()
    baseline_checksum = hashlib.sha256(baseline_raw).hexdigest()
    baseline = json.loads(baseline_raw)
    slugs = [b['slug'] for b in baseline['businesses']]
    if len(slugs) != len(set(slugs)):
        parser.error('Baseline business slugs must be unique')
    raw = args.places.read_bytes()
    checksum = hashlib.sha256(raw).hexdigest()
    places = [json.loads(line) for line in raw.splitlines() if line.strip()]
    places_by_id = {p['id']: p for p in places}
    if len(places_by_id) != len(places):
        parser.error('Places snapshot contains duplicate IDs; deduplicate explicitly before review')
    manifest_path = args.manifest or args.places.with_suffix('.manifest.json')
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
    if manifest and manifest.get('sha256') != checksum:
        parser.error('Places checksum does not match manifest')
    if manifest and manifest.get('records') != len(places):
        parser.error('Places count does not match manifest')
    reviews = {}
    if args.decisions:
        if not manifest:
            parser.error('--decisions requires a source manifest with release, records and sha256')
        decisions = json.loads(args.decisions.read_text())
        if 'baseline_sha256' in decisions and decisions['baseline_sha256'] != baseline_checksum:
            parser.error('Decisions baseline_sha256 does not match baseline')
        try:
            reviews = validate_decisions(baseline, places_by_id, decisions, manifest)
        except ValueError as error:
            parser.error(str(error))
    prepared = [prepare_place(place) for place in places]
    candidates = {b['slug']: rank_candidates(b, prepared, args.candidate_limit) for b in baseline['businesses']}
    results = [compare_business(b, places_by_id, reviews.get(b['slug'])) for b in baseline['businesses']]
    report = {
        'baseline_commit': baseline['baseline_commit'], 'release': manifest.get('release'),
        'generated_at': datetime.now(timezone.utc).isoformat(),
        'places_sha256': checksum, 'baseline_sha256': baseline_checksum,
        'source_manifest': manifest, 'summary': summarize(results), 'businesses': results,
    }
    args.out_dir.mkdir(parents=True, exist_ok=True)
    if not args.decisions:
        template = {
            'baseline_commit': baseline['baseline_commit'], 'baseline_sha256': baseline_checksum,
            'release': manifest.get('release'), 'places_sha256': checksum,
            'businesses': {
                b['slug']: {'accepted_ids': [], 'note': '',
                            'approved_contacts': {kind: [] for kind in KINDS}}
                for b in baseline['businesses']
            },
        }
        try:
            with (args.out_dir / 'decisions.template.json').open('x', encoding='utf-8') as stream:
                stream.write(json.dumps(template, ensure_ascii=False, indent=2) + '\n')
        except FileExistsError:
            pass  # Never erase review work when regenerating the candidate queue.
    for filename, value in (('comparison.json', report), ('candidate-review.json', {'baseline_commit': baseline['baseline_commit'], 'release': manifest.get('release'), 'places_sha256': checksum, 'businesses': candidates})):
        (args.out_dir / filename).write_text(json.dumps(value, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    with (args.out_dir / 'comparison.csv').open('w', newline='', encoding='utf-8') as stream:
        fields = ['wave', 'slug', 'name', 'status', 'accepted_ids', 'baseline_emails', 'baseline_phones', 'new_emails', 'new_phones', 'new_social_urls', 'first_email', 'first_phone', 'review_note']
        writer = csv.DictWriter(stream, fieldnames=fields)
        writer.writeheader()
        for r in results:
            writer.writerow({
                'wave': r['wave'], 'slug': r['slug'], 'name': r['name'], 'status': r['status'],
                'accepted_ids': '; '.join(r['accepted_ids']),
                'baseline_emails': '; '.join(r['baseline']['emails']), 'baseline_phones': '; '.join(r['baseline']['phones']),
                'new_emails': '; '.join(x['value'] for x in r['added']['emails']),
                'new_phones': '; '.join(x['value'] for x in r['added']['phones']),
                'new_social_urls': '; '.join(x['value'] for x in r['added']['socials']),
                'first_email': r['first_email'], 'first_phone': r['first_phone'], 'review_note': r['review_note'],
            })
    print(json.dumps(report['summary'], indent=2))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
