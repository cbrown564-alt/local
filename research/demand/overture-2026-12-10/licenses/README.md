# Data attribution and licence notices

Source data: © Overture Maps Foundation and the original providers listed in each record's `sources` array. Retrieved 10 December 2026 from the official public `2026-11-18.0` Places release. Provider-level attribution guidance: <https://docs.overturemaps.org/attribution/#places>.

The retained records contain source entries under **CDLA-Permissive-2.0** (including Meta, Microsoft, BrightQuery and Overture-derived metadata) and **Apache-2.0** (Foursquare). Complete licence and notice texts accompany the extract:

- [CDLA-Permissive-2.0.txt](CDLA-Permissive-2.0.txt), copied from <https://raw.githubusercontent.com/Community-Data-License-Agreements/Releases/main/CDLA-Permissive-2.0.txt>.
- [Apache-2.0.txt](Apache-2.0.txt), copied from <https://www.apache.org/licenses/LICENSE-2.0.txt>.
- [Foursquare-NOTICE.txt](Foursquare-NOTICE.txt), copied from <https://opensource.foursquare.com/places-notice-txt/>.

## Changes made to the data

The source snapshot is a selection of 64 original record IDs from a regional extract, containing accepted identities and explicit rejected/related examples. Geometry is omitted. Approximate latitude/longitude fields were derived from bbox minima in the original query; the preserved original bbox is outward-rounded. Contact arrays, source attribution and timestamps remain as supplied. The reusable downloader now derives approximate bbox centres instead, as documented in its manifest.

Comparison JSON/CSV contains normalized contacts, manual matching decisions and review classifications. These are derived analysis, not modifications to the raw source contact arrays. First-party page verification is separately cited in `contact-verification.json`.

The regional query, exact source path and hashes are in `../source-manifest.json`. Do not strip source metadata or these licence texts when redistributing the extracted data. No AllThePlaces/CC0 records occur in this saved subset. Overture Places contains no OpenStreetMap data; the broader Overture map's OSM attribution does not make this Places extract ODbL.
