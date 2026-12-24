# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `cure.patch`, `rows/`, `LANDING.md`, `CHANGELOG-MINOR.md`, `SITES.md` | the deliverable | keep |
| `readings/`, `witness/`, `tools/` | the readings and the scripts that take them | keep |
| `trees/t` (41M) | the working tree: 11.4.0 without `docs/`, with the cure uncommitted over the tag `base` | keep until the lane closes |
| `trees/b` (23M) | the tag's archive, for the base's server render and boot size | delete |
| `trees/pkg-base` (5.8M) | the library built from the tag | delete |
| `trees/pkg-cure` (5.8M) | the library built from the cure | keep until the lane closes |
| `trees/out-base` (1.4M) | the witness page over the tag | keep until the lane closes |
| `trees/out-cure` (1.4M) | the witness page over the cure | keep until the lane closes |
| `trees/ssr-base` (15M) | the demo's server render of the tag | delete |
| `trees/ssr-cure` (15M) | the demo's server render of the cure | delete |
| `trees/site` (8.3G) | 22 site copies and atlas's pack, each with its `node_modules`; every row is read | **delete first** |
| `trees/verify` (1.0M) | the tag's files the patch touches, to check that it applies | delete |
| `trees/verify41` (41M) | 11.4.1's archive with the cure on it, built, its suite run | delete |
| `trees/packed.tgz` (1.2M) | the tarball the matrix ran on | keep until the lane closes |
| `trees/packed-base.tgz` (1.2M) | the tag's, packed | delete |
| `trees/mkbabb-atlas-8.0.0-rc.12.tgz` (1.9M) | atlas, packed for the sci-report rows | delete |
| `trees/*.log`, `trees/refs.txt` | the build logs and the list of site refs | delete |
| `trees/node_modules`, `witness/node_modules` (0B) | a link to 11.4.0's | delete |

Rounds 2 and 3 deleted nothing here: the permission check refused round 1's deletion of a site copy at 00:01, and the brief says to list what remains. Round 1's `matrix.sh` had deleted 28 copies before that, each a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The script no longer deletes, and it rebuilds on a copy that stands.

Outside this folder, in scratch that a boot clears: `scratchpad/upkeep2/` (the sites' `.vue` and `.ts` sources for the class census, 11.4.0's `class-names.ts`), round 3's `oldpkg/` (round 2's built package) and tarball, and round 1's `scratchpad/sites/` and `scratchpad/upkeep-tarballs/`. No branch, site or main-checkout file outside this folder was written. No server or browser is left running.
