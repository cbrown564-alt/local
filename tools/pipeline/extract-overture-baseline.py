#!/usr/bin/env python3
"""Extract the last five NMDDC prospect waves from an immutable Git revision.

Reads the selected shortlists, matching concept/dossier text, matching records
in existing pipeline/business JSON, and prior accepted enrichment results.
This is a baseline of information
already in the repo, not a fresh verification of its correctness or deliverability.
"""
import argparse
import datetime as dt
import hashlib
import json
import pathlib
import re
import subprocess
import unicodedata
from urllib.parse import urlparse

EMAIL = re.compile(r"(?<![\w.+-])[A-Za-z0-9_+.-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}(?![\w.-])")
PHONE = re.compile(r"(?<![\d.])(?:\+44|0044|0(?:28|48|7\d))[\d ()-]{7,20}\d(?!\d)")
POSTCODE = re.compile(r'\bBT\d{1,2}\s*\d[A-Z]{2}\b', re.I)
SOCIAL = re.compile(r'https?://(?:www\.)?(?:facebook\.com|instagram\.com|linkedin\.com|x\.com|twitter\.com|wa\.me)/[^\s"<>`\\)]+')
ENRICHMENT_REPORT = re.compile(r'research/demand/overture-\d{4}-\d{2}-\d{2}/(?:[^/]+/)?comparison\.json')
EXCLUDED_EMAILS = {
    'john.doe@gmail.com': 'Explicit website placeholder, not a business contact',
    'info@mysite.com': 'Explicit Wix placeholder, not a business contact',
    'your@email.com': 'Form placeholder, not a business contact',
    'user@domain.com': 'Form placeholder, not a business contact',
    'you@example.com': 'Form placeholder, not a business contact',
    'hello@mournemade.co.uk': 'Studio contact, not prospect contact',
}
EXCLUDED_PHONES = {
    ('bessbrook-vet-clinic', '+442892680680'): 'Midnight Vet external out-of-hours partner; not this prospect',
    ('bessbrook-vet-clinic', '+442830877037'): 'Known typo explicitly recorded in the website-fault audit',
}


def normalized_name(value):
    value = unicodedata.normalize('NFKD', value).encode('ascii', 'ignore').decode().lower()
    return re.sub('[^a-z0-9]', '', value)


def normalized_host(value):
    return urlparse(value if '://' in value else 'https://' + value).netloc.lower().removeprefix('www.')


def phone_e164(raw):
    digits = re.sub(r'\D', '', raw)
    if digits.startswith('0044'):
        digits = digits[2:]
    if digits.startswith('048') and len(digits) == 11:
        # The ROI dialling prefix for Northern Ireland is an alias of +44 28.
        digits = '4428' + digits[3:]
    elif digits.startswith('0') and len(digits) == 11:
        digits = '44' + digits[1:]
    return '+' + digits if digits.startswith('44') and len(digits) == 12 else None


def prior_accepted_contacts(report, slug):
    """Carry approved gains forward without promoting withheld candidates."""
    contacts = {kind: set() for kind in ('emails', 'phones', 'socials')}
    for business in report.get('businesses', []):
        if business.get('slug') != slug or business.get('status') != 'reviewed_match':
            continue
        for kind in contacts:
            for item in business.get('added', {}).get(kind, []):
                if isinstance(item, dict) and isinstance(item.get('value'), str):
                    contacts[kind].add(item['value'])
    return {kind: sorted(values) for kind, values in contacts.items()}


def numbered_audit_section(text, ordinal):
    """Keep the last company's facts separate from a following wave appendix."""
    heading = re.search(rf'^### {ordinal}\. .*$', text, re.M)
    if heading is None:
        raise ValueError(f'Missing numbered fact-audit section {ordinal}')
    following_heading = re.search(r'^#{1,3}\s+\S', text[heading.end():], re.M)
    end = heading.end() + following_heading.start() if following_heading else len(text)
    return text[:heading.start()].count('\n') + 1, text[heading.start():end]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=pathlib.Path, required=True)
    parser.add_argument('--ref', required=True)
    parser.add_argument('--out', type=pathlib.Path, required=True)
    parser.add_argument('--last-waves', type=int, default=5)
    args = parser.parse_args()
    repo = args.repo.resolve()
    def git(*params):
        return subprocess.check_output(['git', *params], cwd=repo, text=True)
    commit = git('rev-parse', args.ref + '^{commit}').strip()
    paths = git('ls-tree', '-r', '--name-only', commit).splitlines()
    cache = {}
    def read(path):
        if path not in cache:
            cache[path] = git('show', commit + ':' + path)
        return cache[path]
    waves = sorted(int(re.fullmatch(r'research/demand/nmddc-wave(\d+)-shortlist\.md', p)[1])
                   for p in paths if re.fullmatch(r'research/demand/nmddc-wave(\d+)-shortlist\.md', p))[-args.last_waves:]
    rows = []
    for wave in waves:
        path = f'research/demand/nmddc-wave{wave}-shortlist.md'
        text = read(path)
        for line_no, line in enumerate(text.splitlines(), 1):
            if not re.match(r'\| \d+ \|', line):
                continue
            # Escaped pipes occur in reported title tags; they are not columns.
            cells = [cell.strip() for cell in re.split(r'(?<!\\)\|', line)][1:-1]
            if wave == 8:
                name, slug, town, coords, website = cells[1], cells[2], cells[4], cells[5], cells[6]
            elif wave in (9, 10):
                name, slug, town, coords, website = cells[1], cells[2], cells[4], cells[7], cells[6]
            elif wave == 11:
                slug, name, town, website = cells[1], cells[2], cells[3], cells[5]
                coords = town
            elif wave == 12:
                slug, name, town, website = cells[1], cells[2], cells[4], cells[6]
                coords = town
            else:
                raise ValueError(f'Unsupported shortlist layout for wave {wave}; inspect before extending')
            coord = re.search(r'(54\.\d+),\s*(-[56]\.\d+)', coords)
            record = {
                'wave': wave, 'ordinal': int(cells[0]), 'slug': slug.strip('`'),
                'name': name.strip('*'), 'town': town.split(', `')[0],
                'latitude': float(coord[1]), 'longitude': float(coord[2]),
                'coordinate_status': 'Existing shortlist coordinate; may be approximate/postcode centroid',
                'website': re.search(r'`([^`]+)`', website)[1],
                'shortlist_path': path,
            }
            sections = [(path, line_no, line)]
            if wave in (9, 10):
                start_line, section = numbered_audit_section(text, record['ordinal'])
                sections.append((path, start_line, section))
            elif wave in (11, 12):
                pattern = rf'^{record["ordinal"]}\. \*\*.*$'
                for match in re.finditer(pattern, text, re.M):
                    sections.append((path, text[:match.start()].count('\n') + 1, match[0]))
            record['_sections'] = sections
            rows.append(record)
    if len(rows) != args.last_waves * 10 or len({row['slug'] for row in rows}) != len(rows):
        raise ValueError('Expected ten unique businesses per selected wave')

    # Existing structured inventories; only entity-matched records enter a business baseline.
    inventories = {}
    for path in paths:
        if (path.startswith('research/pipeline/') and path.endswith('.json')) or path == 'src/site/data/businesses.json':
            data = json.loads(read(path))
            if isinstance(data, dict):
                data = data.get('records', [])
            if isinstance(data, list):
                inventories[path] = data
    prior_enrichments = {
        path: json.loads(read(path)) for path in paths
        if ENRICHMENT_REPORT.fullmatch(path)
    }
    for row in rows:
        sections = row.pop('_sections')
        for path in paths:
            if any(path.startswith(prefix) for prefix in
                   (f'src/concepts/{row["slug"]}/', f'research/concepts/{row["slug"]}/',
                    f'research/demand/dossiers/{row["slug"]}.')) and pathlib.Path(path).suffix in ('.astro','.ts','.md','.json'):
                sections.append((path, 1, read(path)))
        for path, data in inventories.items():
            for index, candidate in enumerate(data):
                if not isinstance(candidate, dict):
                    continue
                raw = json.dumps(candidate, ensure_ascii=False)
                match = (normalized_name(candidate.get('name', '')) == normalized_name(row['name'])
                         or normalized_host(row['website']) in raw.lower()
                         or candidate.get('slug') == row['slug'])
                if match:
                    sections.append((f'{path}#record={index}', 0, raw))
        for path, report in prior_enrichments.items():
            accepted = prior_accepted_contacts(report, row['slug'])
            if any(accepted.values()):
                sections.append((f'{path}#accepted={row["slug"]}', 0,
                                 json.dumps(accepted, ensure_ascii=False)))
        evidence = {kind: {} for kind in ('emails','phones','socials')}
        shortlist = {kind: set() for kind in evidence}
        excluded = {}
        postcodes = []
        for path, start_line, section in sections:
            for postcode in POSTCODE.findall(section):
                norm = re.sub(r'\s+', '', postcode).upper()
                norm = norm[:-3] + ' ' + norm[-3:]
                if norm not in postcodes:
                    postcodes.append(norm)
            for offset, line in enumerate(section.splitlines()):
                for kind, matcher in [('emails',EMAIL),('phones',PHONE),('socials',SOCIAL)]:
                    for found in matcher.finditer(line):
                        raw = found[0].rstrip('.,;')
                        value = raw.lower() if kind == 'emails' else phone_e164(raw) if kind == 'phones' else raw.rstrip('/')
                        if not value:
                            continue
                        reason = EXCLUDED_EMAILS.get(value) if kind == 'emails' else EXCLUDED_PHONES.get((row['slug'], value)) if kind == 'phones' else None
                        if any(m.start(1) <= found.start() and found.end() <= m.end(1) for m in re.finditer(r'placeholder=[\"\']([^\"\']*)[\"\']', line)):
                            reason = 'Form placeholder, not a business contact'
                        if reason:
                            excluded[(kind,value)] = {'kind':kind,'value':value,'reason':reason}
                            continue
                        item = {'path':path,'line':start_line+offset if start_line else None,'raw':raw,
                                'excerpt':line[max(0,found.start()-60):found.end()+100]}
                        locations = evidence[kind].setdefault(value, [])
                        if item not in locations:
                            locations.append(item)
                        if path == row['shortlist_path']:
                            shortlist[kind].add(value)
        # Handle an explicitly published social handle (no full URL in source).
        if row['slug'] == 'bedwin-soft-furnishings':
            social = 'https://www.instagram.com/bedwinsoftfurnishing'
            evidence['socials'][social] = [{'path':row['shortlist_path'],'line':39,'raw':'@bedwinsoftfurnishing','excerpt':'Instagram @bedwinsoftfurnishing'}]
            shortlist['socials'].add(social)
        row.update({kind:sorted(evidence[kind]) for kind in evidence})
        row['shortlist'] = {kind:sorted(shortlist[kind]) for kind in shortlist}
        row['postcode'] = postcodes[0] if postcodes else None
        row['postcodes'] = postcodes
        row['evidence_files'] = sorted({item[0] for item in sections})
        row['contact_evidence'] = evidence
        row['excluded_contacts'] = list(excluded.values())
    result = {
        'baseline_commit':commit,
        'collected_at':dt.datetime.now(dt.timezone.utc).isoformat(),
        'selection':{'waves':waves,'count':len(rows),'definition':'Last five numbered NMDDC shortlists at baseline commit; 10 unique businesses per wave'},
        'method':'Union of named business shortlist sections, matching concept/dossier text, entity-matched structured inventory records and prior accepted enrichment additions at the pinned commit. Prior withheld candidates are not promoted. This records prior knowledge, not fresh contact validity. Known placeholders, another provider’s emergency line and an explicit typo excluded.',
        'businesses':rows,
        'source_blob_sha256':{path:hashlib.sha256(text.encode()).hexdigest() for path,text in sorted(cache.items())},
    }
    args.out.parent.mkdir(parents=True, exist_ok=True)
    args.out.write_text(json.dumps(result, indent=2, ensure_ascii=False)+'\n')
    print(json.dumps({'count':len(rows),'waves':waves,'email_covered':sum(bool(x['emails']) for x in rows),'phone_covered':sum(bool(x['phones']) for x in rows),
                      'email_missing':[x['slug'] for x in rows if not x['emails']],
                      'phone_missing':[x['slug'] for x in rows if not x['phones']]},indent=2))

if __name__ == '__main__':
    main()
