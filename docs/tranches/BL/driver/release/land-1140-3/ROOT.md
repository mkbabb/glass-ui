# What remains on disk (the 11.4.0 landing, part 3, build seat, rounds 1 and 2)

Everything below is under
`/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3/`, untracked in the
main checkout and never staged. Nothing of this seat is in `/tmp` or the session scratchpad. Every
build, probe and browser run went through the guard, one heavy run of this seat at a time, WebKit
under `--exclusive webkit`; the guard removes every process a run leaves.

`release/11.4.0` (the worktree `/Users/mkbabb/Programming/.glass-release-1140`, not this seat's)
is at `cc6edbad5`, 113 commits on v11.3.1, clean. Round 2 added commits 111 to 113 on top of
round 1's `ccfa0f049` with `git am`.

## The records

- `LANDING.md`: the eight commits (106 to 113), each item with its witness, round 2's cures of the
  round-1 critic's findings, the release's readings, the head's readings and the one list of the
  owner's questions for 11.4.0.
- `SITES.md`: 11.4.0's letters, one per site, part 2's carried forward with part 3's items, read
  again in round 2 (atlas's at its contract line `20f0c93f`), signed "Thanks, Mike".
- `critique.md` and `critique-r1/`: the round-1 critic's record, its patches, tools and readings
  (not this seat's; read, not changed).
- `texts/`: `changelog-11.4.0.md` and `migration-11.4.0.md`, the two sections as they stand on
  the branch at `cc6edbad5`; `owner-questions.md`, LANDING's questions; `msg-<commit>.txt`, the
  eight commits' messages.
- `readings/`: round 1's (`d3/`, `held/`, `label/`, `items/`, `head/`, `q/`, `queue.log`, the
  lanes' folders, `am.log`, `builds.log`) and round 2's under `readings/r2/`: the unit witness
  red and green, the hold's ref cells (`held2-*.log`, `held2-tally.txt`), the traces
  (`trace2-*`), the release's readings (`r2/head/`), the head's browser reads (`r2/q/`,
  `r2/queue.log`), and the round-1 copies of the three records and the two tools round 2 changed
  (`LANDING.round1.md`, `SITES.round1.md`, `latch.vue.round1`, `witness.mjs.round1`).
- `tools/`: part 2's tools, round 1's, and round 2's: `head5.sh` (the release's readings into
  `readings/r2/head/`), `held2-run.sh` (the hold's cells with `HOLD=ref` or `HOLD=bool`),
  `queue5.sh` (the head's browser reads), `latch-compare.py` and `json-diff.py` (round 2's latch
  readings set against round 1's), `drop2.sh`; the latch harness page's `hold=ref` form
  and the witness's environment (W, H, MOTION, GPU, HOLD). The JSON of the latch witness's runs is
  under `tools/latch/readings/`. Every Vite and vitest config here keeps its cache under `trees/`.
- `captures/head/`: round 1's corners captures on the head's pages (commits 111 to 113 change
  nothing those pages draw).

## The trees

| Tree | What it is | Size |
|---|---|---|
| `trees/t` | the scratch tree: a git archive of `b8dbb0ef3` without `docs/` but for `ci.yml`'s eight files, its own git root on branch `land`, whose tree is the branch's `cc6edbad5` outside `docs/` (`376389a757b72e0d`); `node_modules` a link to the main checkout's. Its tags name each step: `base` (part 2's head), `d3-veil`, `held`, `label`, `d3-docs`, `ratchet`, `held-ref`, `label-docs` and `ratchet2` (`land`'s head) | about 33 MB |

It stays for a following round (a critic's, or a further round of this seat): `tools/head5.sh`,
`tools/queue5.sh`, `tools/held2-run.sh` and `tools/build-harness.sh` read it, and every page and
build they need is made again from it. Once none is owed it goes the same way as the builds.

Every build round 2 made was removed once its readings were taken, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv` (`tools/drop2.sh`, six lines, 06:11 to 07:33): the demo
build, the latch harness built from `ccfa0f049`, the latch harness built from the fix's head, the
tree's library build and its two Vite caches. The main checkout's `node_modules/.vite/deps` was
last written at 06:46, by a run not of this seat (this seat's runs then served built files with
node's own server; its Vite and vitest configs keep their caches in the tree), and not after.
No server, browser or queue of this seat is left running.

Part 2's `land-1140-2/trees/t` and its critics' trees are not this seat's and are left as they
were. The round-1 critic's `trees/c` is gone (its own record says so).
