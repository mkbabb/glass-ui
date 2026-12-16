# BM-3, build round 3: what remains on disk

Everything below is under `docs/tranches/BM/build/bm-3/` (89 MB at 19:45 on 2026-12-15),
untracked in the main checkout and never staged. Nothing of this lane is in `/tmp`, in the
main checkout outside this folder, or on any branch of the main repository. No server,
browser or probe of this lane is running: each witness run and each reading closed its
contexts, its browser and its server in `finally`, and the one full rerun that was stopped
while it waited for the WebKit lock had started no browser. Round 3's scratch
copies (round 2's `playSpring.ts` and `useRouteTransition.ts` fixes held aside while the new
unit cases ran red, and a reference copy of round 2's landing) were in the session scratchpad
and are deleted.

## Kept

| Path | Size | What it is | When it goes |
|---|---|---|---|
| `trees/t/` | 33 MB | the one tree: an archive of v11.3.0 (`f4f316d1d`) without `docs/`, its own git root; `node_modules` a link to the main checkout's | when the lane closes; the permission check refuses `rm -rf` on it, so the orchestrator removes it then |
| `trees/critic2/` | 31 MB | round 2's critic's tree, left on its `rows` branch (critique.md says so); not this seat's | with `trees/t` |
| `builds/demo-base/` | 3.4 MB | v11.3.0's demo dist (2026-12-09), the witness's red build | when the lane closes |
| `builds/demo-cure/` | 3.5 MB | the cure's demo dist, rebuilt at the round-3 head (18:22) | when the lane closes, or rebuilt by a later round |
| `builds/demo-r2/` | 3.5 MB | round 2's cure demo dist (17:00), read once more for the new `route-zoom` cell's red (`readings/w3/*-r2.json`). Its readings are taken; the permission check refused its `rm -rf` at 18:29, so it is not deleted or logged | with the others when the lane closes |
| `pkgs/` | 1.4 MB | `@mkbabb/keyframes.js` 6.6.1 and `@mkbabb/value.js` 4.3.0 from npm, tarballs and unpacked: the versions the cure's lock pins, which vitest, vite and the type check resolve by alias | with the tree |
| `proof/out/` | 0.9 MB | the witness pages' bundles: `player-cure.js` (round 3's player), `player-r2.js` (round 2's, the red for the handle's end), `player-r1.js` (round 1's, the red for the dip cells), `origin-base.js` and `origin-cure.js` (each tree's own Dialog for the origin cell) | with the tree |

The tree's branches:

- `base`: the v11.3.0 archive, one commit (`947a8ae`).
- `cure`: the build commits, rounds 1 to 3 (`107caf1` to `e7c7b44`; round 3's are `782e81d`,
  `a51c087`, `f1a22d6`, `108dca0` and `e7c7b44`).
- `rows`: one commit per row, picked from `cure` by `tools/rows.sh` (`ad07333` to
  `485a3a7`); `git diff rows cure` is empty. The tree is left on `rows`, clean.

## The records

- `cure.patch`, `rows/row-1…6-*.patch`, `CHANGELOG.md`, `LANDING.md`, `SITES.md`, this file.
- `proof/`: `witness.mjs` (round 3's cells), `witness-r2.mjs` and `witness-r1.mjs` (the
  earlier rounds', kept beside it), `site-fade.mjs` (round 3: a site that fades one
  view-transition picture), `origin-entry.ts`, `player-entry.ts`, `strip.svg`,
  `curves-reading.mjs`, `fit-horizon-reading.mjs`, `scratch/fold-probe.mjs`, and the
  2026-12-09 probes (`fit-probe.mjs`, `fit-horizon.mjs`, `inspect.mjs`).
- `readings/w3/`: round 3's witness runs of the families it changed
  (`{chromium,webkit}-{base,cure}.*`), round 2's player and demo under the new cells
  (`{chromium,webkit}-r2.*`), the first Chromium run of the new cells on the round-3 cure
  (`chromium-cure-smoke.*`), the site fade (`site-fade-{chromium,webkit}.json`), the critic's
  round-2 probe on round 3's player (`probe2-r3-chromium.json`), the comparison of the two
  rounds' demo builds (`demo-diff.txt`) and the run logs: `round3.log` (its last three steps
  refused for low disk at 18:41), `round3-rerun.log` (those three queued once more after the
  marker cleared, stopped while waiting for the WebKit lock) and `round3-short.log` (the run
  of what changed, in both engines, with the unit suite).
- `readings/`: `unit-cure-r3.*` (the whole suite on the round-3 `rows` head),
  `unit-r3-player-{red,green}.txt` and `unit-r3-route{,-red}.txt` (the new unit cases on round
  2's code and on the fix), `census-r3-{base,cure}.json`, `bytes.json`, `apply-check.txt`,
  `stack-check.txt`, `typecheck-r3-*.txt`, the build logs; rounds 1 and 2's readings as they
  were (`w/`, `w2/`, `unit-*`, `census-*`, `typecheck-r2-*`, `curves.json`,
  `fit-horizon.json`, `sites/`).
- `critique-r1/`, `critique-r2/`: the critics' probes and readings, untouched.
- `tools/`: round 3 adds `build-r3.sh`, `round3.sh`, `round3-after.sh`, `round3-rerun.sh`,
  `round3-short.sh` and `demo-diff.py`, and updates `rows.sh` (round 3's commits),
  `stack-check.sh` (BM-1), `witness-run.sh` (an output folder) and `witness-table.py` (round
  3's cells, with round 2's red beside them, and round 2's runs for the families it left).

## Deleted

Earlier rounds' deletions are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Round 3
deleted nothing on disk beyond its scratch copies: its one deletion of size, round 2's demo
build, was refused (above).
