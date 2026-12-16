# BM-5 ROOT: what remains on disk (2026-12-16, round 4)

Everything below is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-5/`. Nothing of this lane is in the main checkout's tracked files, on any branch, in `/tmp`, or installed anywhere.

| Path | Size | What it is | Why it stays |
|---|---|---|---|
| `trees/v1130/` | 35 MB (`.git` 16 MB) | The lane tree: a `git archive` of v11.3.0 without `docs/`, its own git root, checked out on `cure4`. Branches: `base` (`609c81d`, the tag's files), `cure` (`2631a71`, round 1), `cure2` (`ff70a58`, round 2), `r2-dev` (`b47f8b5`), `cure3` (`1c31f10`, round 3, read as the witness's `r3` page), `r3-dev` (`f8b1363`), `r4-dev` (`92158d8`, where round 4 was written; its `src/` is `cure4`'s) and `cure4` (`be6bbd8`, round 4: rows 1 to 7 as 27 commits, round 4's change at `17fe9a0` in row 4 and `4487517` in row 5). `node_modules` is a symlink to the main checkout's; nothing was installed into it. No `dist/` was built | The patches are written from `cure4`'s commits (`witness/rows.sh`). The permission check refuses `rm -rf` on lane trees |
| `trees/harness-base/` | 1.1 MB | The witness page built against `base` (round 4's harness) | Read by every engine's runs |
| `trees/harness-r3/` | 1.1 MB | The witness page built against `cure3` (round 3). This is round 2's `harness-r1` folder, moved and rebuilt in place, so no new tree was made | The `r3` column: the critique's items read red on round 3 |
| `trees/harness-cure/` | 1.1 MB | The witness page built against `r4-dev` at `85836df`, whose sources differ from `cure4`'s only by two comments in `styles.css`, reflowed after the build (`92158d8`) | Read by every engine's runs |
| `trees/harness-r2/` | 780 KB | Round 3's page of round 2's cure, read by no cell this round | Left for the same permission check; regenerable with `build-harness.sh cure2 r2` |
| `witness/` | 2.4 MB | The probes (`probe.mjs`, rounds 1 to 3's cells; `probe4.mjs`, round 4's), the page's source, the build config, the run scripts (`build-harness.sh`, `r4-runs.sh`, `r4-webkit.sh`, `chromium-run.sh`, `webkit-run.sh`, `units-browser.sh`, `rows.sh`), `bytes.mjs`, `table.py`, `r2/` and `r3/` (earlier rounds' parts, and round 3's LANDING as it stood, `r3/landing-round3-full.md`), `r4/` (round 4's LANDING head as written), and `results/`: round 4's readings (`r4-{chromium,chromium-old,webkit,firefox}.json` and their logs, `chromium.json`, `webkit-a.json`, `webkit-b.json`, the browser-unit logs, `bytes.json`), with `results/round-1/` to `results/round-3/` holding the earlier rounds' | The readings LANDING cites |
| `rows/`, `cure.patch` | 216 KB, 192 KB | One patch per row and the combined patch on v11.3.0 | The output |
| `CHANGELOG.md`, `LANDING.md`, `SITES.md`, `ROOT.md` | | The records | The output |
| `critique.md` | 36 KB | The critic's record, rounds 1 to 3 | The critic's, untouched |

This round:
- Made no new tree. Moved `trees/harness-r1/` to `trees/harness-r3/` and rebuilt it there from `cure3`; rebuilt `trees/harness-base/` and `trees/harness-cure/` in place (vite empties its output folder).
- Moved round 3's readings to `witness/results/round-3/`.
- Deleted two files of first readings this round took while building (`results/try4-anchor.json`, `results/try4-all.json`), each superseded by the full runs; files, not trees, so no line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No tree was deleted.
- The scratch folder held one debugging script (the Popover's focus on open), read once and not needed by the records.
- Stopped two runs of my own, and refused none. The page builds queued in the guard's heavy queue, which other sessions' long runs held, and then ran as a quick run (`--light`, about a minute for three pages). The run chain waited behind two other sessions' runs for the WebKit lock after its first two WebKit runs, so I stopped it while it waited and ran the Chromium and Firefox runs first, then the last two WebKit runs (`r4-webkit.sh b units`).

The tree's commits are the lane's own: no commit, checkout, stash, reset or clean ran in `/Users/mkbabb/Programming/glass-ui` itself, and the main repository was read only with `git -C` (`rev-parse` of the tag's blobs). Consumers' repositories were read only with `git -C` (`git show`, `git grep`, `git log`, `git rev-parse`) at the refs SITES.md names. Every `git checkout` and `cherry-pick` in the tree ran as `git -C` on its absolute path after checking that the path exists, in shells with `set -e`, and `rows.sh` checks the patches against a scratch index file inside `witness/` that it removes on exit.

To remove the lane once its records are taken: `trees/` (39 MB in all), with a line per path in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
