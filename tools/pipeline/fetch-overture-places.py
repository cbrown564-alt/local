#!/usr/bin/env python3
"""Fetch a bounded, release-pinned Overture Places extract from official Parquet.

Install the optional dependency in an isolated environment: pip install duckdb
Example:
  python fetch-overture-places.py --release 2026-11-18.0 \
      --bbox -6.65 54.0 -5.4 54.65 --out /tmp/overture-places.jsonl

Only Overture's public object store is queried. The business websites contained
in the records are never visited. An adjacent manifest preserves query, release,
retrieval time, record count and SHA-256. Contacts remain source claims, not
verification that a phone is active or that an email is deliverable.
"""
from __future__ import annotations

import argparse
from datetime import datetime, timezone
import hashlib
import json
from pathlib import Path
import re
import sys
import time


def sql_string(value: str) -> str:
    return "'" + value.replace("'", "''") + "'"


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument('--release', required=True, help='Pinned release identifier, e.g. 2026-11-18.0')
    parser.add_argument('--bbox', type=float, nargs=4, required=True, metavar=('WEST', 'SOUTH', 'EAST', 'NORTH'))
    parser.add_argument('--out', '--output', dest='output', type=Path, required=True, help='JSON Lines file')
    parser.add_argument('--manifest', type=Path, help='Optional manifest path; defaults to output with .manifest.json suffix')
    parser.add_argument('--threads', type=int, default=4)
    parser.add_argument('--overwrite', action='store_true')
    args = parser.parse_args()
    if not re.fullmatch(r'\d{4}-\d{2}-\d{2}\.\d+', args.release):
        parser.error('--release must be a pinned YYYY-MM-DD.N identifier')
    west, south, east, north = args.bbox
    if not (-180 <= west < east <= 180 and -90 <= south < north <= 90):
        parser.error('--bbox must satisfy -180 <= west < east <= 180 and -90 <= south < north <= 90')
    if east - west > 5 or north - south > 5:
        parser.error('This prospect-enrichment utility limits each bbox side to 5 degrees; split larger requests')
    if not 1 <= args.threads <= 16:
        parser.error('--threads must be between 1 and 16')
    output = args.output.resolve()
    manifest_path = (args.manifest or output.with_suffix('.manifest.json')).resolve()
    if manifest_path == output:
        parser.error('--out and --manifest must be different files')
    if not args.overwrite and (output.exists() or manifest_path.exists()):
        parser.error('Output or manifest exists; choose another path or pass --overwrite')
    try:
        import duckdb
    except ImportError:
        parser.exit(2, 'Optional dependency missing. Install it in an isolated Python environment: python -m pip install duckdb\n')
    output.parent.mkdir(parents=True, exist_ok=True)
    manifest_path.parent.mkdir(parents=True, exist_ok=True)
    runtime_directory = output.parent / '.overture-runtime'
    extension_directory = runtime_directory / 'extensions'
    temp_directory = runtime_directory / 'temp'
    extension_directory.mkdir(parents=True, exist_ok=True)
    temp_directory.mkdir(parents=True, exist_ok=True)
    temporary = output.with_suffix(output.suffix + '.partial')
    if temporary.exists():
        parser.error(f'Partial output already exists: {temporary}; inspect/remove it before retrying')
    source = f's3://overturemaps-us-west-2/release/{args.release}/theme=places/type=place/*'
    query = f'''SELECT * EXCLUDE (geometry), (bbox.xmin + bbox.xmax) / 2 AS longitude, (bbox.ymin + bbox.ymax) / 2 AS latitude
FROM read_parquet({sql_string(source)}, hive_partitioning=1)
WHERE bbox.xmin >= {west!r} AND bbox.xmax <= {east!r}
  AND bbox.ymin >= {south!r} AND bbox.ymax <= {north!r}'''
    started = datetime.now(timezone.utc).isoformat()
    elapsed_start = time.monotonic()
    con = duckdb.connect()
    try:
        con.execute(f'SET extension_directory={sql_string(str(extension_directory))}')
        con.execute(f'SET temp_directory={sql_string(str(temp_directory))}')
        con.execute('INSTALL httpfs')
        con.execute('LOAD httpfs')
        con.execute("SET s3_region='us-west-2'")
        con.execute(f'SET threads={args.threads}')
        con.execute("SET memory_limit='1GB'")
        con.execute(f'COPY ({query}) TO {sql_string(str(temporary))} (FORMAT JSON, ARRAY FALSE)')
    except Exception:
        temporary.unlink(missing_ok=True)
        raise
    finally:
        con.close()
    digest = hashlib.sha256()
    records = 0
    with temporary.open('rb') as stream:
        for line in stream:
            digest.update(line)
            if line.strip():
                row = json.loads(line)
                records += 1
    metadata = {
        'release': args.release,
        'started_at': started,
        'retrieved_at': datetime.now(timezone.utc).isoformat(),
        'elapsed_seconds': round(time.monotonic() - elapsed_start, 3),
        'source': source,
        'source_https_prefix': f'https://overturemaps-us-west-2.s3.amazonaws.com/release/{args.release}/theme=places/type=place/',
        'release_notes_url': 'https://docs.overturemaps.org/blog/' + args.release[:10].replace('-', '/') + '/release-notes/',
        'provider': 'Overture Maps Foundation official public S3 Parquet',
        'method': 'DuckDB bbox pushdown; no business-site scraping',
        'geometry_note': 'Longitude/latitude are approximate centres of outward-rounded bbox bounds. Original geometry omitted; preserve bbox for provenance.',
        'duckdb_version': duckdb.__version__,
        'bbox': args.bbox,
        'query': query,
        'records': records,
        'bytes': temporary.stat().st_size,
        'sha256': digest.hexdigest(),
    }
    temporary.replace(output)
    manifest_path.write_text(json.dumps(metadata, indent=2) + '\n', encoding='utf-8')
    print(json.dumps({'output': str(output), 'manifest': str(manifest_path), 'records': records}, indent=2))
    return 0


if __name__ == '__main__':
    sys.exit(main())
