#!/usr/bin/env python3
"""Freeze a supplied prospect batch before Overture or manual enrichment.

This is a snapshot of supplied knowledge, not an exhaustive repository search
or fresh contact verification. No network access or contact inference occurs.
"""
from __future__ import annotations

import argparse
import copy
from datetime import datetime, timezone
import hashlib
import json
import math
from pathlib import Path
import re
import subprocess

from overture_contacts import KINDS, NORMALIZERS, domain


def validate_prospects(data: dict) -> dict:
    if not isinstance(data, dict) or not isinstance(data.get('batch'), str) or not data['batch'].strip():
        raise ValueError('Prospects must contain a nonempty batch name')
    if not isinstance(data.get('businesses'), list) or not data['businesses']:
        raise ValueError('Prospects businesses must be a nonempty list')
    result = copy.deepcopy(data)
    seen = set()
    for business in result['businesses']:
        if not isinstance(business, dict):
            raise ValueError('Each prospect must be an object')
        slug = business.get('slug')
        if not isinstance(slug, str) or not re.fullmatch(r'[a-z0-9][a-z0-9_-]*', slug):
            raise ValueError('Each prospect needs a nonempty lowercase slug using letters, digits, hyphens or underscores')
        if slug in seen:
            raise ValueError(f'Duplicate prospect slug: {slug}')
        seen.add(slug)
        if not isinstance(business.get('name'), str) or not business['name'].strip():
            raise ValueError(f'{slug}: name must be nonempty')
        for kind in KINDS:
            values = business.setdefault(kind, [])
            if not isinstance(values, list) or not all(isinstance(value, str) and NORMALIZERS[kind](value) for value in values):
                raise ValueError(f'{slug}: {kind} must be a list of valid contact strings; use [] for unknown')
        sources = business.setdefault('known_sources', [])
        if not isinstance(sources, list) or not all(isinstance(value, str) and value.strip() for value in sources):
            raise ValueError(f'{slug}: known_sources must be a list of source URLs or repository paths')
        website = business.get('website')
        if website is not None and not isinstance(website, str):
            raise ValueError(f'{slug}: website must be a string or null')
        website = website or ''
        host = domain(website)
        if host and ('.' not in host or re.search(r'\s', host)):
            raise ValueError(f'{slug}: website must contain a usable domain')
        coordinates = [business.get(key) for key in ('latitude', 'longitude')]
        has_coordinates = any(value is not None for value in coordinates)
        if has_coordinates:
            if not all(isinstance(value, (float, int)) and not isinstance(value, bool) and math.isfinite(value) for value in coordinates):
                raise ValueError(f'{slug}: latitude and longitude must be supplied together as finite numbers')
            if not (-90 <= coordinates[0] <= 90 and -180 <= coordinates[1] <= 180):
                raise ValueError(f'{slug}: latitude or longitude outside geographic bounds')
        postcodes = business.get('postcodes', [])
        if not isinstance(postcodes, list) or not all(isinstance(value, str) and value.strip() for value in postcodes):
            raise ValueError(f'{slug}: postcodes must be a list of nonempty strings')
        postal = business.get('postcode')
        if postal is not None and not isinstance(postal, str):
            raise ValueError(f'{slug}: postcode must be a string or null')
        wave = business.get('wave')
        if wave is not None and (not isinstance(wave, int) or isinstance(wave, bool) or wave < 1):
            raise ValueError(f'{slug}: wave must be a positive integer or null')
        if not (host or business['emails'] or business['phones'] or postcodes or (postal or '').strip() or has_coordinates):
            raise ValueError(f'{slug}: add a matching anchor: owned domain, known email/phone, postcode or coordinate pair')
    return result


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--repo', type=Path, default=Path('.'))
    parser.add_argument('--ref', default='HEAD', help='Git revision to freeze; recorded as its immutable commit SHA')
    parser.add_argument('--prospects', type=Path, required=True)
    parser.add_argument('--out', type=Path, required=True)
    args = parser.parse_args()
    if args.out.exists():
        parser.error('Output exists; choose a new baseline path rather than overwriting it')
    try:
        raw = args.prospects.read_bytes()
        result = validate_prospects(json.loads(raw))
        checker = Path('tools/check/check-businesses.mjs')
        if (args.repo / checker).is_file():
            subprocess.run(['node', str(checker), str(args.prospects.resolve())],
                           cwd=args.repo, check=True)
        commit = subprocess.check_output(
            ['git', 'rev-parse', '--verify', '--end-of-options', args.ref + '^{commit}'],
            cwd=args.repo, text=True, stderr=subprocess.PIPE).strip()
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        parser.error(str(error))
    result.update({
        'baseline_commit': commit,
        'collected_at': datetime.now(timezone.utc).isoformat(),
        'prospects_sha256': hashlib.sha256(raw).hexdigest(),
        'selection': {'count': len(result['businesses']), 'definition': 'Explicitly supplied prospect batch'},
        'method': 'Snapshot of supplied known contacts and identity evidence before enrichment. '
                  'No repository-wide contact search, network lookup or contact inference. '
                  'The Git revision and input checksum record provenance; contacts are not freshly verified.',
    })
    try:
        payload = json.dumps(result, ensure_ascii=False, indent=2, allow_nan=False) + '\n'
    except (TypeError, ValueError) as error:
        parser.error(f'Prospect metadata must contain valid JSON values: {error}')
    args.out.parent.mkdir(parents=True, exist_ok=True)
    try:
        with args.out.open('x', encoding='utf-8') as stream:
            stream.write(payload)
    except FileExistsError:
        parser.error('Output exists; choose a new baseline path rather than overwriting it')
    print(json.dumps({'output': str(args.out), 'batch': result['batch'], 'businesses': len(result['businesses']),
                      'baseline_commit': commit, 'prospects_sha256': result['prospects_sha256']}, indent=2))
    return 0


if __name__ == '__main__':
    raise SystemExit(main())
