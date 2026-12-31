# What remains on disk (the 11.4.2 landing, build seat, rounds 1 to 5 and the joining)

Everything is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142/`, untracked in the main checkout.

- `LANDING.md`, `SITES.md`: the records. `critique.md` is the critic's.
- `rows/`: the six patches cut for `release/11.5.0`. That branch has taken all but `3-resize-on-1150.patch`, which holds B8's cure since the joining.
- `GO-IDLE.md` is the orchestrator's.
- `texts/`: the commits' messages.
- `tools/`: `mk-base.sh` makes the scratch tree; `wit.sh` runs a witness; `head.sh` takes the release's readings; `x-project.sh` and `wk-gate.sh` run the exits gate, and `x-diff.mjs` sets it against 11.4.1's; `pixels.mjs` compares what two trees paint; `heights.mjs` reads the triggers' heights, or with `TYPES` a trigger in each type class; `scroll.mjs` with `scroll.fixture.ts` reads the boxes that scroll; `spill.mjs` reads how far each trigger's value stands outside it at three text sizes, `spill-table.py` prints that against 11.4.1, and `r4.fixture.ts` is the page of the cases the letters name; `lone.mjs` reads what a dock on its own announces; `wk-r4.sh`, `wk-pixels.sh`, `head-r4.sh`, `r4-again.sh` and `again.sh`, `r4-suites.sh` ran round 4's readings, and `aba-reverse.sh` was queued and withdrawn. `aba-select.sh` ran two Select cells on both trees in turn. `cr-rest.sh`, `cr-again.sh` and `wk-queue.sh` run the readings in turn. `wk-build.mjs` points Playwright's WebKit at build 2287. `g.sh` waits out the disk flag, and `yield.sh` gives way to this seat's WebKit run. `r5.sh` and `r5b.sh` ran round 5's browser readings, and `r5-1150.py` puts its cure and witness on 11.5.0's copy. For the joining: `r6.sh`, `r6-1150.py` and `r6-1150.sh` ran B8's readings; `idle-cure.py` makes the 60 Hz cure; `j-commit.sh` commits by path; `mk-tree.sh` makes a tree of the committed head; `j-unit.sh`, `j-heavy.sh`, `j-cr.sh`, `j-exits.sh` and `j-wk.sh` ran the joined readings; `hand.mjs` drives the built demo and `fields.mjs` counts its fields' draws; `landing-r6.py` wrote the joining into `LANDING.md`. The others each answered one question in an earlier round.
- `tools/rel-vite.config.ts` and `tools/rel-exits.config.ts` are the gate's private-cache wrappers. I have removed them from the release worktree. To run the gate again, copy them there as `.rel-vite.config.ts` and `tests-visual/.rel-exits.config.ts`.
- `readings/`: every log and report. `readings/joined/` is the joined head's, `readings/j2/` its builds and pack, `readings/j1/` the builds before the resting rate, and `readings/round6/` B8's and the patches' unit runs. `readings/round5/` is round 5's; the `rc` in the first four lines of its `runs.txt` is the clock's and not the test's, so read the logs. `readings/head6/`, `head6-again/` and the reports beside them are `1410f6fe1`'s. A name with `first` is a run that failed and was run again. `round1/` to `round3/`, `head1/` to `head5/`, `gate1/` and `gate2/` are earlier heads'.

## Trees

All still here. This seat is finished with every folder it made. The critic's five and `head1410` aren't mine; `head1410` holds a copy of `docs/` and takes 6.8 GB. I asked for no deletion, and nothing is logged in `DELETED.tsv`. They are for a person to delete.

| Under `trees/` | Size | What |
| --- | --- | --- |
| `base` | 35 MB | 11.4.1's archive without `docs/`, its own git root, with a `dist-demo/`. Branch `base` holds its source under the head's tests, `r3` holds `6f37600bd`'s source under them, `head-dialog` holds the head with 11.5.0's dialog test |
| `v1150` | 34 MB | 11.5.0's archive without `docs/`, at `42ccd63b3`. Branch `r4-1150` has `rows/2-spill-on-1150.patch` on it, `red-r4` has its tests alone |
| `r5`, `r5-1150` | 13 and 23 MB | round 5's copies of this release's and 11.5.0's sources and tests; `r5` has the two probes `cost` and `n10` under `tests/components/select/`, `r5-1150` is its own git root |
| `h-d5a781554` | 28 MB | the joined head's archive, with copies of its `dist/` and `dist-demo/`. Every joined browser reading ran here |
| `h-8d0dfb367`, `j` | 19 MB each | archives of the head before the resting rate, and of `9a18b980d` with B8's cure |
| `vite-cache-h-d5a781554-*` (four) | 12 MB each | private Vite caches of the joined gate |
| `vite-cache-chromium-desktop`, `-chromium-phone`, `-webkit-desktop`, `-webkit-phone`, `-aba-head`, `-aba-1141` | 11 or 12 MB each | private Vite caches |
| `crit`, `crit2`, `crit3`, `crit4`, `crit5` | 50, 58, 60, 58 and 37 MB | the critic's; see `critique.md` |

In `base`, `v1150`, `r5`, `r5-1150`, `j` and the two `h-` trees, `node_modules` is a link to `.glass-release-1140`'s: remove the link first and never follow it.

The release worktree, `/Users/mkbabb/Programming/.glass-release-1142`, stays for the tag, at `d5a781554`, clean. Its ignored `dist/` and `dist-demo/` are builds of `7eb284bdb`, which has the same `src/` and `demo/`.

The merge check left a few unreferenced objects in the main repository's object store. No branch or tag points at them.
