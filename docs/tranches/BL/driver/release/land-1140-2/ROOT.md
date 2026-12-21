# What remains on disk (the 11.4.0 landing, part 2, build seat, round 3)

Everything below is under `/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/`,
untracked in the main checkout and never staged. Nothing of this seat is in `/tmp` or the session
scratchpad. No server, browser or probe of this seat is left running: each run went through the guard, which
removes every process a run leaves. One WebKit run of this round, queued at 23:59 behind
another session's run on the lock, was stopped by this seat at 00:05 before it started, so that
the Chromium reading ran first (LANDING, "Round 3").

`release/11.4.0` (the worktree `/Users/mkbabb/Programming/.glass-release-1140`, not this seat's)
is at `b8dbb0ef3`, 105 commits on v11.3.1, clean.

## The records

- `LANDING.md`: every commit on the branch from 49 to 105, part 1's item, each lane's rows and
  the one re-cut, each fix with its witness, round 2's cures (91 to 95), its resumed pass (96 to
  102), round 3's C1 and notes (103 to 105), the head's readings, and the owner's questions.
- `SITES.md`: 11.4.0's letters, one per site, signed "Thanks, Mike".
- `texts/changelog-11.4.0.md`, `texts/migration-11.4.0.md`: the two sections as they stand on the
  branch; `texts/owner-questions.md`: LANDING's questions section; `texts/msg-*.txt`: the
  messages of commits 96 to 105 (round 3's are `msg-pointer.txt` and `msg-ratchet4.txt`; commit
  103 carries the critic's own message).
- `critique.md`, `critique-r1/` and `critique-r2/`: the critics' records.
- `readings/`: round 1's at the top level; `r2/` round 2's first pass; `head-cut-1219/` a head
  read on a half-written `dist/` (kept, not cited); `r3/` round 2's resumed pass (and round 3's
  pack at the cure, `pack-round3-c1.*`, `build-round3-c1.txt`, which `tools/pack-at.sh` writes
  there); `head/` round 2's head; `round3/` this round's: the C1 unit runs, the `flip` cell in
  each engine, the pack and its account, `queue.log`, `head/` (the head's build, type check,
  demo, eager graph, unit suite, pack, `verify:package`, `regen-exports`, `test:browser`),
  `shape/` (the corners fixes and the lane's cells on the head), the BM-3 cells, `bm6/` and
  `exits/`; `shape/`, `hint/`, `latch/`, `bm5/`, `glide/`, `bm6/`, `exits/`, `p1/`,
  `rows-head/` each engine's browser readings of round 2; `am.log`, `builds.log`,
  `battery-*.txt` the running logs.
- `captures/head/`: the corners captures on the head (the lane's 12 pages at 390 and 1440, light
  and dark), beside `BL/design/shape-1140/captures/v11.3.0/`.
- `tools/`: every script this seat wrote or adapted, each with its header. Round 3's:
  `queue-round3.sh` and `queue-round3b.sh` (the ordered reads, a WebKit step started only when
  the lock is free), `head3.sh` (`head.sh` with its readings in `readings/round3/head/`),
  `exits/part4-round3.sh` (`part4.sh` with its logs in `readings/round3/exits/`), and the
  amended `flip` cell in `shape/fixes.mjs` (a drawn-to-undrawn step is a jump; `FIXES_OUT`
  names its file).

## The trees

| Tree | What it is | Size |
|---|---|---|
| `trees/t` | the scratch tree: a git archive of `fc7dbd380` without `docs/` but for `ci.yml`'s eight files and `docs/design/tunable-anim.md`, its own git root on branch `land` (whose tree is the branch's `b8dbb0ef3` outside `docs/`), `node_modules` a link to the main checkout's. Its tags name each step: round 3's `r3-base` (commit 102), `c1-veil`, `c1-pointer` and `c1-ratchet` (commit 105, `land`'s head), round 2's `r3-landed`, `ratchet-card` and the rest. Its `dist/` and demo build are removed; a little ignored output of the exits gate and the harness entries (`tests-visual/test-results`, `.cache`, `demo/__anim`, under 100 KB) stays | about 38 MB |

It stays for a following round (part 3, or a critic's): `tools/head3.sh`, `queue-round3.sh` and
`build-harness.sh` read it. Once none is owed it goes the same way as the builds.

Every build this round made was removed once its readings were taken, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv` (`tools/drop.sh`): the `flip` cell's pages on commit 102
and on the cure, part 1's rows page and settle-player bundle that `build-p1.sh` builds beside
BM-3's pages, BM-3's pages, the head's harness page, the exits gate's private Vite cache and
the scratch tree's `dist/`.

The round-1 critic's `trees/critic-r1`, `trees/critic-r1-patches` and `trees/critic-r1-readings`
(about 35 MB) are the critic's; the permission check refused their removal to the critic, and
they are not this seat's to delete.
