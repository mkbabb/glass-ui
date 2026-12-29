# What this lane leaves on disk

| path | what it is | keep or delete |
| --- | --- | --- |
| `cure.patch`, `rows/`, `LANDING.md`, `CHANGELOG-SECTION.md`, `SITES.md` | the deliverable | keep |
| `readings/`, `witness/`, `tools/` | the readings and the scripts that take them | keep |
| `trees/t` (44M) | the working tree, its own git root: `tag`, `base`, then the lane's commits on `lane`. The last is `cure.patch` | keep until the lane closes |
| `trees/demo-r4` (4M) | the demo's build this round's readings name | keep until the lane closes |
| `trees/demo-r3` (4M) | round 3's | delete |
| `trees/crit3*` (62M) | the round 3 critic's tree, pages, package, logs and scripts, whose rows are in `own-classes.mjs` and `site-parity.mjs` now | delete |
| `trees/run*.sh`, `trees/sites7.sh`, `trees/sites8.sh`, `trees/dist-*.sha`, `trees/sample.mjs`, `trees/cp.txt`, `trees/try.*` and the logs numbered 4 to 10 | round 4's queues, logs and scratch | delete |
| `trees/demo-r2`, `trees/demo-r2b` (4M each) | round 2's builds of it | delete |
| `trees/check3` (20M) | the base with round 3's six rows applied, the same as `trees/t` | delete |
| `trees/crit2*` (39M) | the round 2 critic's tree, page, logs and two scripts, whose reads are a test and `own-classes.mjs` rows now | delete |
| `trees/ha-*.png`, `trees/hk.json`, `trees/lines.md`, `trees/*3.log`, `trees/*3b.log`, `trees/sites6.log` | round 3's pictures and logs | delete |
| `trees/worn.json`, `trees/worn.json.out`, `trees/worn.test.ts.txt`, `trees/zz-tmp.test.ts.txt` | round 2's scratch | delete |
| `trees/crit1*` (45M) | the round 1 critic's tree, pages and two scripts, whose rows are in `witness/own-classes.mjs` now | delete |
| `trees/packed.tgz` (1.1M) | the package the sites were built on, packed again at the end | keep until the lane closes |
| `trees/out` (1G by `du`, much of it shared blocks) | each site's built pages, base and cure, for the comparisons; round 2's are the `-cure5` ones, round 3's the `-cure6` and round 4's the `-cure7`. Home Assistant's are `hassio-master-base`, `-cure6g` and `-cure7g` (with its generated files) and `-control`, the one with a rule changed on purpose | delete when the lane closes |
| `trees/demo-cure5` (4M) | round 1's last build of it | delete |
| `trees/demo-cure`, `demo-cure2`, `demo-cure3`, `demo-cure4` (4M each) | earlier builds of it | delete |
| `trees/one` (40M) | the one-Button page, the parts and classes pages, and the packages unpacked (`pkg/cure` is round 1's, `pkg/r2c` round 2's, `pkg/r3a` round 3's, `pkg/r4c` this round's) | delete when the lane closes |
| `trees/atlas.tgz` (2M) | atlas packed from its copy, for sci-report | delete when the lane closes |
| `trees/check` (20M) | the base with the six rows applied, the same as `trees/t` | delete |
| `trees/canon` | the three `docs/canon/` pages before and after | delete |
| `trees/ha-sheet.css`, `trees/surface.json`, `trees/*.log`, `trees/*.txt`, `trees/q.mjs`, `trees/clone-nm.py`, `trees/parity-keep.json`, `trees/e1`, `trees/e2` | logs and scratch | delete |

## The 22 site copies

They are upkeep-minor's, in `../upkeep-minor/trees/site/`, and none was made or deleted here. Nineteen were refreshed to their site's newest commit, given their letter's lines and rebuilt on this package: `atlas`, `daraksha`, `fourier`, `fourier-f62g`, `gaggle-site`, `gaggle-tranche-c`, `gregg`, `hassio-master`, `keyframes`, `keyframes-kf662`, `parkway`, `sci-grades`, `sci-o95`, `slides`, `speedtest`, `value`, `value-431`, `wedding`, `wedding-refine`. Three were not touched beyond sharing blocks: `hassio-core-w1b`, `hassio-home-w7`, `hassio-ui-w6`, whose branches are in Home Assistant's `master`. `atlas-pack` beside them is upkeep-minor's too.

Left in them by the last checks: `value/demo/red.ts` (empty), and `value`, `fourier`, `parkway` with a file or two back at the site's own text. `witness/sites.sh <name>` puts a copy right, except for `red.ts`.

Repeated files in the copies share blocks with one another and with the sites' own checkouts (APFS clones). The checkouts were only read.

Rounds 2, 3 and 4 built all nineteen again. In round 4 `value` holds one line that `value-431` doesn't, its needle in `::before`, to compare the two. Round 3 built `hassio-master`, `sci-o95` and `sci-grades` on the base package first, then on this one. `hassio-master` holds the letter's lines on this package, with its generated files as the site has them.

## Not deleted

One `rm` of old builds in `trees/out` was refused by the permission check at about 06:32, so nothing was removed after that and every later build took a new name. `witness/sites.sh` had replaced one of its own output folders before that, the first build of the invitation (logged in `DELETED.tsv`). It no longer replaces any.

About 15 GB of the copies is the sites' own `docs/` folders (value and value-431 4.5 each, hassio-master 4.1, speedtest 1.8). No build here reads them, and `git archive` brings them back. Round 3 left them, since the brief says not to delete there.

No branch, site or main-checkout file outside this folder and the copies was written. No server or browser is left running.
