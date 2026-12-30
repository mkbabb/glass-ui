# What remains on disk (the 11.4.2 landing, build seat, rounds 1 to 3)

Everything is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142/`, untracked in the main checkout.

- `LANDING.md`, `SITES.md`: the records. `critique.md` is the critic's.
- `rows/`: the four patches cut for `release/11.5.0`. That branch has taken them all, so none applies to its head.
- `texts/`: the commits' messages.
- `tools/`: `mk-base.sh` makes the scratch tree; `wit.sh` runs a witness; `head.sh` takes the release's readings; `x-project.sh` and `wk-gate.sh` run the exits gate, and `x-diff.mjs` sets it against 11.4.1's; `pixels.mjs` compares what two trees paint; `heights.mjs` reads the triggers' heights, or with `TYPES` a trigger in each type class; `scroll.mjs` with `scroll.fixture.ts` reads the boxes that scroll; `aba-select.sh` ran two Select cells on both trees in turn. `cr-rest.sh`, `cr-again.sh` and `wk-queue.sh` run the readings in turn. `wk-build.mjs` points Playwright's WebKit at build 2287. `g.sh` waits out the disk flag, and `yield.sh` gives way to this seat's WebKit run. The others each answered one question in an earlier round.
- `tools/rel-vite.config.ts` and `tools/rel-exits.config.ts` are the gate's private-cache wrappers. To run the gate again, copy them into the release worktree as `.rel-vite.config.ts` and `tests-visual/.rel-exits.config.ts`.
- `readings/`: every log and report. `readings/head5/` and the reports beside it are the final head's. A name with `first`, `second` or `-1` is a run that failed and was run again. `round1/`, `round2/`, `head1/` to `head4/`, `gate1/` and `gate2/` are earlier heads'.

## Trees

All still here, about 250 MB. This seat is finished with every folder but the critic's two. The permission check refused deletions in each round. In round 3 it refused a command that would have cleared two folders inside `v1150`, and one that named the two `vite-cache-aba` folders by their full paths. Nothing was removed, nothing was logged in `DELETED.tsv`, and I didn't try another way. They are for a person to delete.

| Under `trees/` | Size | What |
| --- | --- | --- |
| `base` | 35 MB | 11.4.1's archive without `docs/`, its own git root, with a `dist-demo/`. Branch `base` holds its source under the head's tests, `r2` holds `7617b1b8f`'s source under them |
| `v1150` | 33 MB | 11.5.0's archive without `docs/`, at `e4336598b`. Branch `both1150` has `rows/2-classes-on-1150.patch` on it, `red` has its tests alone |
| `vite-cache-chromium-desktop`, `-chromium-phone`, `-webkit-desktop`, `-webkit-phone`, `-aba-head`, `-aba-1141` | 11 or 12 MB each | private Vite caches |
| `crit`, `crit2` | 50 and 58 MB | the critic's; see `critique.md` |

In each archive `node_modules` is a link to `.glass-release-1140`'s: remove the link first and never follow it.

The release worktree, `/Users/mkbabb/Programming/.glass-release-1142`, stays for the critique. It is clean at `6f37600bd`. Its ignored `dist/` is a build of `9b7d7be35`, which differs from the head only in `.bundle-ratchet`; its `dist-demo/` is a build of the head.

The merge check left a few unreferenced objects in the main repository's object store. No branch or tag points at them.
