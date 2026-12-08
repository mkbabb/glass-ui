# The 11.3.0 API lane, round 3: causes, cures, readings

Seat: Opus (claude-opus-5-5), build round 3, 2026-12-07 from about 18:25 to 19:05 EST. LANDING.md has each row's state, stack, patch and sha256, the critic's seven items with their causes, cures and readings, the consumer and the owner's question, and the witnesses. This file gives how the round ran, the machine events, and the trees that remain. Round 2's causes and cures for the rows the critic passed stand as round 2 wrote them (git history of this file); the rows were rebased onto v11.2.1 unchanged except where LANDING says.

## How the round ran

1. `tools/r3/base3.sh`: a git archive of v11.2.1 (docs/ left out) as tag `v1121` in `trees/r1`, then round 2's rows rebased onto it as `rows3`. The rebase took row 03's import hunk by a 3-way merge; `git range-diff` shows no other change.
2. `tools/r3/boot.sh` built `dist-demo/` after each row in turn and measured the eager graph as the gate does. Four rows add bytes (LANDING, item 1). One trim was built and measured (`exp-h2title`, the screen-reader title as a plain heading on reka's title id): +41 B, so it was dropped.
3. The cures were made as fixup commits and folded into their rows (`git rebase --autosquash`, the sequence editor set to `:`); `r3-prefold` is the rows before the first fold. The ceiling is row 19.
4. `tools/r3/witness.sh` ran the rows' unit witnesses with src/ at v11.2.1 and on the cure; the new witnesses were also run on round 2's rows (`readings/r3/vitest-new-witnesses-on-round2.txt`). The full suite, `vue-tsc`, the library build and `regen-exports` ran on the cure.
5. `tools/r3/build.sh` built the witness page over v11.2.1 (`w-stack`) and the cure (`w-cure`), with the round-2 critic's mounts and `tools/r3/mounts/xplate3.vue`. `tools/r3/probe.mjs` is the round-2 critic's probe pointed at this tree, with `plate3` added. Chromium ran first, one guarded run per cell group (`tools/r3/runs.sh`); WebKit ran once, every group in one guarded run under the lock (`tools/r3/webkit.sh`).
6. A one-off Chromium script read the light right and bottom Sheets' plates with `--glass-level` set at 1, 0.5, 0.3, 0.25 and 0 on the content, to choose the strong scrim's level (LANDING, edges). It ran from the session scratchpad and is not kept; its readings are in LANDING.
7. `tools/r3/cut.sh` cut the 19 rows, `cure.patch` and the sha256 sums, with the apply checks over `v1121` (`readings/r3/cut.txt`). The running lanes' patches were checked on a scratch index (`readings/r3/lanes.txt`).

## Machine events

- No guard refusal and no run stopped. Unit runs, typechecks, `regen-exports` and witness-page builds ran `--light`; the demo builds, the library build, the full suite and every browser run ran as heavy runs.
- WebKit: queued 18:48:16, waited for the lock, took it 18:54:51 and finished 18:58:01 (`readings/r3/webkit.log`). All five groups exited 0.
- The zone stood near 518,000 elements; free disk 50 to 53 GB.
- The permission check refused `rm -rf trees/r1/w-base` (round 2's witness page, regenerable). It was not retried. This round's scripts reuse their outputs in place instead: `build.sh` copies over `w-src` and points vite's `outDir` at `w-<label>`, which vite empties as it builds; `boot.sh` lets vite empty `dist-demo/`. So `w-base` and `w-ch1` remain.
- zsh does not split `$G` into words, so the first fixup commit line failed with "no such file" before running anything; the commits were redone in bash.
- After the last fold (the Dialog README's line on the strong plate), a check of the tests that read READMEs went wrong: zsh refused the `--include=*.ts` glob, the file list came out empty, and vitest ran the whole suite under a `--light` slot (contained by the guard, `--maxWorkers=2`, about a minute). It read 374 of 375 files passing; the one failure was `boot-graph`'s freshness check, since the fold had touched sources after the demo build. `dist-demo/` was rebuilt at the final rows and the gate passes 14 of 14 (`readings/r3/boot-graph-cure.txt`).
- One browser per probe run, a context per cell, each closed in `finally`. No server ran; the pages were served by a Playwright route.

## Trees that remain

- `trees/r1` (55 MB), checked out on `rows3`, clean except the untracked `docs/` below.
  - Tags: `v1121` (this round's base), `base2`, `stack`, `stack-r1`.
  - Branches: `rows3` (the 19 rows, `c5fa84a`), `r3-prefold` (before the folds), `exp-h2title` (the measured trim, not kept), `base3` (the archive commit); round 2's `rows2`, `rows`, `r2b`, `r2b-prefold`, `r2c-prefold`, `r2d-prefold`, `r2`, `stack2`; round 1's `rows-r1` and `master`.
  - Regenerable, inside it: `w-stack` (908K, v11.2.1's page) and `w-cure` (920K, the cure's), `w-src` (84K), `w-base` (824K) and `w-ch1` (880K, round 2's pages, stale), `dist` (5.3M, the cure's library build), `dist-demo` (3.4M, the cure's demo build), `docs/` (540K, the eight files CI checks out, from v11.2.1, untracked), and `node_modules`, a symlink to the main checkout.
- No tree was removed, so `~/.dev-logs/disk-reclaim/DELETED.tsv` has no line from this round.

## Tools

| Tool | What it does |
|---|---|
| `tools/r3/base3.sh` | the v11.2.1 archive as `v1121`, and the rows rebased onto it |
| `tools/r3/boot.sh` | builds `dist-demo/` at a revision and measures the eager graph into `readings/r3/boot-<label>.txt` |
| `tools/r3/build.sh` | builds the witness page at a revision into `w-<label>` |
| `tools/r3/witness.sh` | the rows' unit witnesses on v11.2.1 and on the cure |
| `tools/r3/runs.sh` | one guarded probe run (WebKit under the lock) |
| `tools/r3/webkit.sh` | this round's WebKit reads, in one guarded run under the lock |
| `tools/r3/probe.mjs` | the round-2 critic's cells over this tree, plus `plate3` |
| `tools/r3/jumps.py` | the largest one-frame change of each row's highlight, from `hlFrames` |
| `tools/r3/cut.sh` | the rows, `cure.patch`, the sha256 sums and the apply checks |
| `tools/r3/mounts/xplate3.vue` | a Dialog or a right or bottom Sheet with a title, a body line, a muted line and blank plate |
