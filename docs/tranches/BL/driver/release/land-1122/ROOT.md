# glass-ui 11.2.2's landing: the build seat's root

Build seat, round 1, `claude-opus-5-5`, from 21:03 on 2026-12-07 by this Mac's clock. The seat
was started at 20:57, stopped at 21:02 to add the theme toggle's row, and resumed at 21:03. Its
first attempt left one commit on `release/11.2.2`, `57e24e864` (the centring row as its lane cut
it), and nothing in this folder; that commit is kept as it is. The second attempt committed
`6c0c2f2` to `60c5e9a48` and was stopped at 23:03 while it waited on its WebKit batch. The third
attempt, resumed at 23:03 with the end rule changed (the orchestrator, 23:03: the run takes no room
at its ends), keeps every earlier commit and adds its own on top: `afc09b646` (the end rule) and
`73a944ce8` (its ratchet).

Round 2, from 04:36 on 2026-12-08 (`claude-opus-5-5`), started on the critic's B1 with nothing of
its own in this folder. It added four commits on top: `553cbacdd` (the press lines),
`9e2e325c2` (the boot-graph note), and `19218a4da` and `6f79d9e95` (`run-press`'s glide case moved
to a seat before both current seats; their joint diff is
`patches/run-press-glide-before-both.patch`). The guard refused browser and heavy runs from 04:39
to 05:09 (free disk under 40 GB); the reads ran after, the last at 05:50.
`LANDING.md`, "Round 2".

## State

The release head is `LANDING.md`'s last commit, `6f79d9e95`, and the release worktree is clean.
Nothing is pushed, tagged or published.
`LANDING.md` names each commit, its row, its witness and its state; `SITES.md` holds the letters.

## This folder

- `tools/page/`: the witness page (the invitation's dock form, the house's shadow-root form; from
  23:10 it takes `compact=0`, glass's 44 px page seats as the site has them, and `cap=<px>`, a
  slot that makes the run scroll at any width), built over a tree's `src` by `tools/build.sh`
  into `trees/t/wdist-<tag>`.
- `tools/probe.mjs`: the rows' cells (theme, theme-x, focus, fade, fade-fold, fade-x).
- `tools/ends.mjs`: the end rule's cells (first, last and middle page current, at open and after
  `aria-current` moves; 390 to 2560 px, ratio 1 and 2, light and dark, the site's six pages and
  twelve in a 640 px slot). From 00:15 on 2026-12-08 a cell over 150 s is an error and the run
  goes on in a new browser: at 00:12 a WebKit load timed out and the next cell hung the engine,
  and that probe was stopped by its process id so its batch could go on.
- `tools/webkit-follow.sh`: the WebKit cells that stop lost, and the fade's Reduce Motion cells
  in a shadow root again.
- `tools/critic3-land.mjs`, `tools/critic4-land.mjs`: the centring lane's round-3 and round-4
  critics' probes, their tree set to `trees/t`; `tools/build-k3.sh` builds their page (the lane's
  `tools/critic-r3/page`) into `trees/t/k3page-dist-<tag>`.
- `tools/tests-on.sh`: the head's browser tests over a tag's `src` in `trees/t`.
- `tools/seat.sh`: the seat's one heavy-run slot (`trees/seat.lock`), so its batches and head reads
  never overlap; from 23:40 a WebKit batch, which reaches it holding the engine's machine-wide lock,
  goes first (`trees/seat.want`), so the lock is not held idle.
- `tools/batch-before.sh`: one engine's cells on 11.2.1 and the row, from pages already built;
  `tools/batch-fix.sh`: one engine's cells on the head's `src`, the end rule's cells on the head
  and on the branch before it, the tags' browser tests, the head's browser suite and the 11.2.1
  exits gate's part 4; `tools/batch.sh`: the second attempt's batch (its Chromium half ran).
- `tools/head-reads.sh`: the head's reads; `tools/part4.sh`: part 4 through the private-cache
  wrappers on its own; `tools/bytes.py`: the packed bytes, head against 11.2.1;
  `tools/sum-ends.py` and `tools/sum-critics.py`: the end rule's and the critics' readings summed.
- `tools/commit-rows.py` and `tools/messages/`: the four row commits, split without a checkout.
- Round 2: `tools/batch-r2.sh` (the moved case on the head, the row and 11.2.1, the head's browser
  suite and part 4, per engine), `tools/sum-press.py` (the critic's press cells sorted
  by where the pressed seat sits), `patches/run-press-glide-before-both.patch`, `readings/r2/`
  (the moved case's first Chromium read at 04:38, which found no seat before the old current
  one in the 167 px port, the refused read's log, the batches' logs and reads, and
  `press-cells-by-seat.txt`), and the logs in `~/.dev-logs/glass-1122/head-r2/` (the head's reads)
  and `part4-r2/`, with the commit messages (`msg-r2-*.txt`).
- The critic's: `critique.md`, `tools/critic-r1.sh`, `tools/critic-r1/`, `readings/critic1/`, and
  its tree `trees/c1` with `trees/c1-patches` (not this seat's; listed so a sweep finds them).
- `readings/batch1/`: the second attempt's Chromium batch and this attempt's WebKit cells on 11.2.1
  and the row (`webkit-*-before.*`); `readings/batch2/`: the cells on the head's `src`, in both
  engines, the end rule's on the head and the room, the batches' logs (`*-batch.log`,
  `webkit-follow.log`, `head-reads.log`) and `chromium-ends-room.sum.txt`; `readings/ends/`: the end
  rule's first trial; `readings/tests/`: the browser tests per tag; `readings/try-*`,
  `readings/w1-*`: the first trial reads of the cells.
- Logs: `~/.dev-logs/glass-1122/head/` (the second attempt's head reads), `head3/` (this
  attempt's, with `pack/`, the head's tarball unpacked), `head3b/` (`verify:package` after the
  rebind), `ref1121/` (the published 11.2.1 tarball unpacked), `flush/` (the end rule's first unit
  and browser reads), `part4/`, `patches/`, and the commit messages (`msg-*.txt`).

## Trees

Round 2 made no tree. The release worktree is clean at `6f79d9e95`. `trees/t` was read by round
2's batches over its `row1` and `v1121` tags (its tracked files clean after each); it can go whole
in a sweep.

- `trees/t`: the one scratch tree, a plain directory made its own git root: `v11.2.1`'s tree
  without `docs/` (`fd26daf23`, tag `v1121`), with `node_modules` linked to the main checkout.
  Its tags: `row1` (the row's `src`, `57e24e864`), `wip1` (the second attempt's fix), `nofocus`
  (`wip1` with the run's focus reach taken out), `wip2` and `room` (the release head's `src` before
  the end rule, `60c5e9a48`), `flush` (the end rule's `src`, `afc09b646`). Its page builds:
  `wdist-{v1121,row1,room,flush,wip1,wip2}` and `k3page-dist-{v1121,row1,flush,wip1,wip2}`. The
  `wip1` and `wip2` builds are superseded and the permission check refused their removal (23:25):
  the whole of `trees/t` (36 MB, no package installed) can go in a sweep once the readings below
  are banked.
- `trees/seat.lock`, `trees/seat.want`: present only while a batch or a head read holds the seat,
  or a WebKit batch waits for it.
