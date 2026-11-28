# glass-ui 11.1.1 · the release close

Run by claude-opus-5-5 on `release/11.1.1` in `.claude/worktrees/release-11.1.1`, 2026-11-22,
following the 11.1.0 close's method (`docs/release-11.1.0/close.md`). Every orchestrator note in
this folder was read first (fourteen). Nothing was tagged, pushed or published.

The second close (2026-11-24) is recorded at the end of this file, under "The second close", and
the third (2026-11-24 to 2026-11-28) after it, under "The third close".

**Verdict: not ready to tag.** The master merge the close begins with brings two failures into
`scripts/release.sh`'s own gates, and `release.sh` stops at the first (it runs under `set -e`):

1. **The pixel floor is RED on the merged tree** in all three legs (the green floor and both
   planted self-tests). Master's `e4361f2ee` deleted the substrate studio frame, and with it
   `demo/stories/substrates/_frame/RendererStatus.vue`, the `<output class="renderer-status"
   data-renderer data-state>` badge the floor reads to know the aurora and the blob armed WebGL2
   (`tests-visual/substrate-paints-color.spec.ts:435` and `:683`). The floor never reaches a pixel.
2. **The exits gate is RED on the merged tree** in its CommandDialog cells, which drive the demo's
   Command page through an "Open palette" button that master's rebuilt page no longer has.

Neither comes from the branch's source: `src` on the merged tree differs from the pre-merge tip
only by master's two unreachable exports, and every entry's gzipped closure is byte-identical.
Both need a ruling, below. Restated for the rebuilt page, the CommandDialog cells also show a
palette closing by a pick still drops its plate, on 11.1.0's source and on the branch alike.

The release.yml battery is green on the committed tree. Of the visual suite, WebKit, the release
specs and every Chromium chunk were read; none of their branch-only failures comes from the
branch, and one WebKit title is left unresolved. Coarse-touch was read for its first chunk only. The guard refused
the seat's last run on low disk (another session's), and by the seat's orders it stopped there.

How it ran:

- Every build, test and browser run went through `~/.claude/guard/guarded`, WebKit under
  `--exclusive webkit`. It printed its zone warning (armed, a warning only) on every call.
- **The guard refused one run, the last**: at 15:31 the branch's WebKit re-read of three titles,
  on "disk low" (31 GB free at 15:29 and 16 GB at 15:33, from another session's use; 88 GB at
  the start). As the seat's orders say, it stopped there: it removed its own trees (13 GB), ran
  nothing more, and records what ran. The kernel zone read 10.67M at 10:06 and 13.03M at 15:44,
  past the guard's 13M refusal line for heavy runs.
- One heavy run at a time, with one exception: the coarse-touch chunk `co-part-ab`, whose queue
  this seat stopped by PID at 15:28 while its guarded call was still waiting for headroom, began
  at 15:29 anyway and ran beside the WebKit re-read on master's tip until it ended at 15:33 with
  91 of its tests not run (4 passed, 38 failed, at a load of 46). Its partial report is kept and
  not read as a chunk.
- Ports 5351 to 5356, each run on its own server (`GLASS_UI_DEMO_URL`). 1-minute load 5 to 12
  until 15:20, then 39 to 61 (other sessions).
- Drivers and logs in this folder: `run.log` (the seat's own lines), `archive-gates.sh`,
  `gates.sh`, `pf-ab.sh`, `exits/` (`part.sh`, `tree.sh`, `rest.sh`, `logs/`), `scripts/`
  (`queue.sh`, `suite.sh`, `compare.sh`, `summary.py`, `branch-only.py`, `resolve.sh`,
  `wk-resolve.sh`, `errs.py`, `rerun-args.py`, `fulltree.sh`, `ab.sh`, `chunk-new.sh`),
  `run.sh`, `run-full.sh`, `run-rest.sh`, `suite/`, `static/`.

## Merges and commits, in order

1. **master** (`48bebb122`) into the branch: `d464304d7`. 336 commits since the merge base
   (`938cfcbd3`): the rebuilt demo site, the deploy's asset-miss check, and
   `e7c0be688`'s two `src` changes. **No conflict**; `tests/gates/boot-graph.test.ts` auto-merged
   (master's frame-0 ground arm, the branch's modulepreload count of 68). `.github/workflows/*`
   and `scripts/dist-tag.mjs` are master's bytes (`git diff master` on them is empty). The two
   `src` changes delete `FOURIER_STROKE_RUNGS` and make the shell field's canvas selector
   module-local; neither name is reachable from any `exports` key of the published 11.1.0 (the
   fourier-field barrel re-exports neither, and no export is a wildcard into `dist/components` or
   `dist/composables`), and `verify:package`'s published-name roster stays `PRESENT` at 292 of 292.
2. `7b09b8edd`: **ratchet rebind 3056459 → 3055377 (−1082 B)**, measured on a git-archive build
   of `d464304d7` (`gates-archive-merged/`). The bytes come from those two changes, the only `src` difference; every entry's
   gzipped import closure is byte-identical to fix seat 12's measure of the pre-merge tip
   (`gates-archive-merged/sizes.txt` against `fix-12/logs/sizes.txt`), so the CHANGELOG's size
   lines stand.
3. `1dca81ae4`: the records earlier seats left untracked (185 files under this folder, among them
   the orchestrator's notes after critiques 1 and 2), so the tree is clean.
4. This record (its own commit).

## The battery (release.yml's checks, exit codes)

On a `git archive` of the committed tree, inside the worktree at `.cache/close-1111/tree`, deleted
after. The archive takes what release.yml's sparse checkout takes: every top-level path but
`docs/`, and the eight docs files its list names (`archive-gates.sh` reads the list from the
workflow). `node_modules` links the worktree's.

| step | `gates-archive-merged/` @`d464304d7` | `gates-archive-final/` @`1dca81ae4` |
|---|---|---|
| version = 11.1.1; `dist-tag.mjs 11.1.1 11.1.0` → `latest` (registry `latest` 11.1.0) | 0 | 0 |
| `prepare` (npm ci's build) | 0 | 0 |
| `npm run typecheck` | 0 | 0 |
| `npm run build` + `dist/index.d.ts` | 0 | 0 |
| `npm run verify:package` | **1**: `G-BUNDLE-RATCHET … shrink 3055377 < 3056459` | 0, `CLEAN`, 197 claims, roster 292/292, ratchet equal at 3055377 |
| `npm run demo:dist:build` | 0 | 0 |
| `CI=true npx vitest run --maxWorkers=2` | 0: 282 files, 2524 passed, 5 expected fail, 1 skipped | same |

`1dca81ae4` and this record's commit differ only under `docs/release-11.1.1/`, which the archive
does not take. The vitest count is lower than critique 12's (285 files, 2600 passed) by master's
deleted demo tests.

## scripts/release.sh's browser half

On the worktree at `7b09b8edd` (`gates/`; the exits gate at `1dca81ae4`, the same source), in
release.sh's order, own servers on 5351 and 5352:

| step | exit | reading |
|---|---|---|
| `npm run typecheck`, `npm run build` | 0, 0 | |
| `CI=true npm test -- --maxWorkers=2` | 1, then 0 | the boot-graph gate's freshness arm: the worktree's `dist-demo/` predated the merge's demo sources. release.sh runs `npm test` without building the demo; after `npm run demo:dist:build` in the worktree it passes, 2524 passed (`gates/worktree-test-ci.log`). |
| `npm run verify:package` | 0 | `CLEAN`, ratchet equal |
| `npm run test:browser` | 0 | 2 files, 12 passed |
| `gate:pixel-floor` | **1** | `RED (--expect=green)`: all three floors fail on "the aurora/blob renderer badge never reached data-state=\"ready\"", the badge absent from the page |
| `gate:pixel-floor:planted` | **1** | "PLANTED DEFECT FAILED THE WRONG ASSERTION … the harness broke, the floor did not bite" (the same badge) |
| `gate:pixel-floor:planted:flood` | **1** | the same |
| `gate:exits` | **1** | stopped after its first part (`set -e`): Chromium 390, 35 passed, 3 skipped, **3 failed** (the CommandDialog cells) |

### Defect 1: the pixel floor reads a badge master's demo no longer has

- `substrate-paints-color.spec.ts` waits on `output.renderer-status[data-renderer]` reaching
  `data-state="ready"` and reads `data-renderer` as `webgl2`, for the aurora (`:435`) and the blob
  (`:683`), before it reads a pixel. The badge was `RendererStatus.vue` in the substrate studio
  frame. Master's `e4361f2ee` ("the old studio frame and the specs pinned to removed pieces go")
  deleted the frame and ten specs pinned to it, but not this one, which reads only the badge.
  No page of the merged demo shows renderer status (the components still emit `rendererStatus`).
- A/B, the green leg as the gate runs it, then `pi-gate-verify --expect=green` (`pf-ab.sh`,
  `suite/ab/`): the **pre-merge tip `540e1e79e`: GREEN**, "3 floors ran on the live paint path
  and passed"; **master's tip `48bebb122`: RED**, the same three badge errors as the branch.
- It is master's, and it blocks every tag cut from master or from a branch that merges it.
- The cure is not the close's to build: the floor needs the renderer's state on the page again,
  which is a demo change (a projection of the stage's `rendererStatus` emit that the floor reads),
  or the floor is restated to read it some other way. Either is a ruling for the orchestrator
  and the demo's owner; then master is merged again and the three legs re-read.

### Defect 2: the exits gate's CommandDialog cells drive a page master rebuilt

- Six cells per project (three routes, three standing) open the demo's own palette at
  `/containers/command` through a button labelled "Open palette". Master's rebuilt Command page
  shows its palette inline; a "Shown" control sets it "In a dialog", and a "Search commands"
  button then opens it. On the merged tree each cell waits 60 s for a button that is not there.
- Restated, the cells set the control and press the new button (`exits/commanddialog-restate.patch`,
  kept here and not applied to the spec; read on the tip and on a red tree of master's tip, which is 11.1.0's source with
  the rebuilt demo and HEAD's specs, `exits/tree.sh`, `exits/logs/cmd-*`):

| route | 11.1.0 source (master's tip) | the branch |
|---|---|---|
| escape, outside (routes and standing) | RED in all four projects, on "the list is mounted while the plate is seen" | GREEN in all four (WebKit 390's outside route skipped, as the spec says) |
| pick (route and standing) | RED, the same | **RED in all four**, on "the plate keeps its height" and "no frame carries more than a fifth" |

- **What the pick reads on the branch.** The list stays mounted through the exit (row 7's cure
  holds). The plate falls from 435 to 119 px at 390, in the frame the dialog's state turns
  closed. Reka's `ComboboxInput` writes the picked item's value into the input's model when the
  selection changes (`resetSearchTermOnSelect`, on by default;
  `node_modules/reka-ui/dist/Combobox/ComboboxInput.js:93-107`). The rebuilt page binds that
  model to the query its `CommandRows` filters by, so the list narrows to the picked row as the
  dialog closes. The old page's rows were a fixed list that reka filtered, and the same cell
  passed there on the branch (critique 12's gate).
- So the restatement is not enough on its own: on the rebuilt page a palette that closes by a
  pick still drops its plate, by a path row 7 did not name and 11.1.0 shares. A ruling is owed:
  hold the query through the exit in `Command` (a library change), or witness the pick on a
  palette whose rows do not follow the query.

### The exits gate's other cells

With the CommandDialog cells left out (`--grep-invert CommandDialog`), the other fifteen parts
ran on the merged tip as `gate.sh` splits them (`exits/rest.sh`, `exits/logs/tip-*`), each through
its own guarded run: **every part exits 0**, and every count equals critique 12's less the
CommandDialog cells.

| project | A | B | standing | D |
|---|---|---|---|---|
| Chromium 390 | 35 + 3 skipped (+3 CommandDialog failed) | 33 + 11 skipped | 38 + 3 skipped | 17 + 1 skipped |
| Chromium 1440 | 25 + 13 skipped | 43 + 1 skipped | 41 | 18 |
| WebKit 390 | 23 + 15 skipped | 33 + 11 skipped | 25 + 16 skipped | 16 + 2 skipped |
| WebKit 1440 | 25 + 13 skipped | 43 + 1 skipped | 41 | 18 |

## The visual suite

The 11.1.0 close's lists (`docs/release-11.1.0/close/lists`), less the 21 spec files master
deleted (`lists/removed.txt`; 33 of 11.1.0's failing Chromium titles and 33 coarse-touch ones
were in them), compared by title against the 11.1.0 close's branch sets
(`docs/release-11.1.0/close/suite/<project>-failed-titles.txt`).

**Where it ran.** The worktree is a sparse checkout without `docs/tranches/`, and specs that read
it fail there: `ch-part-ad`'s whole process stopped at collection on
`coherence-congruence.spec.ts` reading `docs/tranches/BG/…`, and `_capture_css` could not write its
capture. So WebKit, the release specs and Chromium's chunks aa, ab, ac, ae and af ran in the
worktree, those chunks' 48 branch-only titles ran again on a full `git archive` tree of HEAD with
its docs (`ch-env`: 47 failed again, `_capture_css` passed), and every later chunk ran on that
tree (`.cache/close-full/head`, deleted after). The worktree runs' stray outputs under
`docs/tranches/` were removed and the sparse checkout reapplied.

| project | ran | branch failing | 11.1.0 close failing | branch-only | resolution |
|---|---|---|---|---|---|
| WebKit 2287, 7 files (`wk-proj`) | whole | 4 (264 passed, 12 skipped) | 4 (266, 10) | 3 | below |
| WebKit release specs (`wk-rel`) | whole | 0 (11 passed) | 0 | 0 | |
| Chromium release specs (`ch-rel`) | whole | 0 (179 passed) | 0 | 0 | |
| coarse-touch release specs (`co-rel`) | whole | 0 (162, 17 skipped) | 0 | 0 | |
| chromium-headless-new, 12 chunks | whole | 439 | 450 | **124** | all 124 fail on master's tip with the same first error |
| coarse-touch, 12 chunks | **chunk aa only** | 18 | (aa's share) | 4 | all 4 fail on master's tip in Chromium with the same first error |

- **Chromium.** The 124 branch-only titles (`suite/ch-branch-only.txt`) ran on a full tree of
  master's tip `48bebb122`, which is 11.1.0's source with the rebuilt demo, in one process
  (`suite/resolve/ch-master.*`): **124 failed**, and for each the first error line, numbers and
  ports normalised, equals the branch's (`scripts/errs.py` → `suite/resolve/ch-errs.txt`: 124
  same, 0 differ). None passes on master's tip, so none needed the pre-merge tree. They are the
  rebuilt demo's: markers and specimens it retired (the aurora atoms surface, the auth shell's
  form, the constellation exhibits, the design and display-tracking specimens, the vertical pill
  strip, the square avatars), readings on pages it re-laid (the dock's chrome page, the
  paper-glass page, the pager's counter, the hand voice's bands, an overlay's pad), and
  60-second waits for elements no page holds. 42 spec files; the most are `glass-legibility` 9,
  `handmark` 8, `pager-ring` 8, `menu-glass` 7, `adaptive-glass-live` 6.
  `substrate-paints-color`'s three are defect 1 again. None is the branch's.
- **WebKit.** `aurora-swraster` "fallback ground matches the composite reference" (light, dark):
  the served-app sentinel finds no `[data-aurora-atoms-surface]` on `/substrates/aurora`; on
  master's tip it fails the same way (`suite/resolve/wk-master.*`). `release-10-1-5` "fix 12,
  coarse phone › t1 O-201 vertical": the page navigated under the spec ("Execution context was
  destroyed") in `wk-proj`; on master's tip both of its describe blocks pass, and its re-read on
  the branch, three times, is the run the guard refused. **It is not resolved.** The two more
  skips are `safari-webgl`'s glass-surface cells, skipped by the spec's own condition ("no
  glass-tier surface on the route"), on the route master re-pointed.
- **coarse-touch.** Chunk aa: 35 passed, 18 failed; its four branch-only titles (two
  `_prim-polish-capture` scrims, `_cohere-debug`, `_egg-capture` E4) failed on master's tip in
  Chromium with the same first error. Chunks ab to al were not read: the queue stopped for the
  zone and the disk (above).
- **Of the titles read, none fails on the branch that passes on master's tip**, except the one
  WebKit title left unresolved. Every other branch-only failure arrives with master's demo.

## Row ids in `src` comments

`git diff v11.1.0 HEAD -- src` adds 1,250 lines (`static/src-added.txt`). Searched for this
release's ids (`O-3xx`, `O-4xx`, `LT-n`, `K1` to `K4b`, `RU-n`, "row n", "11.1.1", the scope's
name) and for letter-and-number ids, dates, versions and the internal words (tranche, critique,
critic, seat, orchestrator, witness, scope, ruling, owner, probe, film, plant, gate, the
consumers' names): **none in an added line** (`static/src-id-grep.txt`: seven hits, each the
code's own vocabulary, "round it", a dock seat, CSS keyframes). Over all of `src`, the ids found
(`static/src-row-id-grep.txt`) are all in v11.1.0 already (K1 in three glass files, "relay row 3"
in `command/styles.css`, grid rows in the configurator).

## Sizes

The final archive's pack (`gates-archive-final/sizes.txt`), every entry's gzipped import closure
against the registry's 11.0.2 and 11.1.0 (critic 6's `sizes.py`, critique 12's verified
tarballs): identical to the merged build's and to fix seat 12's. The dock entry is 38,673 bytes
in 11.0.2, 40,541 in 11.1.0 and 40,533 here, as the CHANGELOG says.

## The tree

- The worktree is a sparse checkout without `docs/tranches/` (as release.yml's checkout is).
  The worktree's early chunks wrote five tracked PNGs, eight untracked files and sixteen ignored
  ones there; the tracked ones were restored from HEAD and `git sparse-checkout reapply` run, the
  rest removed
  (`suite/wt/worktree-dirt.txt`, `suite/wt/ignored-outputs.txt`).
- Trees made here (`.cache/close-1111`, `close-full/{head,master,premerge}`, `close-red`,
  `close-ab`) were deleted after their runs. The earlier seats' `.cache` trees are left as they
  were.
- No server or browser of this seat is left; ports 5351 to 5356 are free.
- **The CHANGELOG heading stays "11.1.1 — unreleased".** The release is not cut, so it has no
  date; the close that finds it ready sets it.

## What the release needs before a tag

1. **A ruling on the merge.** Either master is cured first (the pixel floor reads the
   renderer's state from the page again, the exits gate's CommandDialog cells drive the rebuilt
   Command page) and merged again, or 11.1.1 is cut from the pre-merge tree, where critique 12
   read every gate green and the pixel floor reads GREEN (`suite/ab/pf-premerge.*`), and master
   takes the release after.
2. **The CommandDialog pick** (defect 2): hold the palette's query through its exit, or witness
   the pick on a palette whose rows do not follow the query.
3. **The rest of the visual suite**: coarse-touch's chunks ab to al, and the WebKit title
   `release-10-1-5` t1 (coarse phone) alone and repeated on the branch, once the zone and the
   disk allow. Then the CHANGELOG date and the tag.

## Open gaps

A. **The worktree is a sparse checkout without `docs/tranches/`.** Specs that read or write
   there fail in it (the suite's `coherence-congruence`, `_capture_css` and the captures under
   `docs/tranches/*/audit`). The next close runs the suite on a full tree, as this one did after
   its first five Chromium chunks.

B. **`release.sh` runs `npm test` with whatever `dist-demo/` the tree holds.** After the merge the
   worktree's was older than the demo's sources and the boot-graph gate's freshness arm failed
   until `npm run demo:dist:build` ran. release.yml builds the demo before its test step;
   release.sh does not.

C. **The queue's own refusal check matched the guard's warning line** ("only a REFUSED line stops
   a run") and stopped the first queue after `wk-proj`; it now matches `^[guarded] REFUSED`. The
   11.1.0 close's `queue.sh` has the same check.

D. **Killing a queue kills its running step** (the guard ends a run whose caller died). The first
   full-tree `ch-part-ad` was lost that way and run again.

E. **Carried from critique 12** (A to N), unchanged: row B's WebKit drag, the ResizeObserver
   loop lines on the exits harness, the frost note's 0.02, the phone Tooltip's route, the
   tooltip ruling's record, rows that came after the scope closed, kept internal ids in edited
   comments, the stale table in `motion-registers.css`, the Toast's blurred release, the README's
   toast reversal line, the release-10-1-5 critic and fix specs (582 WebKit tests, not run here
   either), "smallest honest height", films other than `startFilm`'s, and critique 8 to 11's
   carried list.

## Deliberate changes made here

- The merge of master (`d464304d7`) and the ratchet rebind (`7b09b8edd`).
- The earlier seats' untracked records committed (`1dca81ae4`).
- No source, spec or CHANGELOG change. The CommandDialog restatement is a patch in this folder,
  not applied.

## The second close (2026-11-24)

Run by claude-opus-5-5 in four seats on 2026-11-24, after fix seat 13 built the note after the
first close and critiques 13 and 14 read it. Every orchestrator note in this folder was read
first (fifteen). Records in `second/`: `run.log` (each seat's own lines), `archive.sh`,
`gates-archive-{tip,final,resumed}/`, `static-resumed/`, `scripts/` (`queue2.sh` to `queue8.sh`,
`multi.sh`, `suite.sh`, `fulltree.sh`, `redtree.sh`, `sort.sh`, `errs.py`, `exits.sh`, `jobs/`),
`suite/` (`queue.txt`, `runs.txt`, `trees.txt`, every chunk's log and report). Nothing was
tagged, pushed or published.

**Verdict: not ready to tag, because two reads are still owed: the coarse-touch project of the
visual suite and `release.sh`'s exits gate.** All the checks that have been read hold on the tip. The
release.yml battery and `release.sh`'s pixel floors are green on an archive of it. Every
branch-only failure in Chromium and WebKit fails the same way on master's tip or passes alone
and repeated on both trees. No row id is in `src`. The fourth seat stopped its queue at 17:18:
the Mac had been in clamshell sleep on battery since 15:27, so its coarse-touch runs measured
sleep, not frames (below).

### Merges and commits

1. `b124a311a`: master `0790239c4` merged (the first seat, 02:03).
2. `829fd7979`: master `f47cae25d` merged (docs only, the second seat).
3. `48ab5d94e`: the CHANGELOG cut date, 2026-11-24.
4. `b9b96cb76`: master `343e3e0e3` merged (`docs/tranches` only, the third seat, after the
   reboot of 10:59). Master has not moved since (read at 15:22).

`git diff master -- .github scripts/dist-tag.mjs` is empty. Outside `docs/`, the tip differs
from critique 14's tree `ca61ce5b6` only in the CHANGELOG's date line.

### The battery and release.sh's browser half

`archive.sh` on a `git archive` of the tip inside the worktree (`.cache/close-1111b`, deleted
after), taking what release.yml's sparse checkout takes, three times:

| step | `b124a311a` | `48ab5d94e` | `b9b96cb76` |
|---|---|---|---|
| version 11.1.1; `dist-tag.mjs 11.1.1 11.1.0` → `latest` | 0 | 0 | 0 |
| `prepare`, `typecheck`, `build`, `dist/index.d.ts` | 0 | 0 | 0 |
| `verify:package`: CLEAN, 197 claims, roster 292/292, ratchet equal at 3055590 | 0 | 0 | 0 |
| `demo:dist:build` | 0 | 0 | 0 |
| `CI=true npx vitest run --maxWorkers=2`: 282 files, 2524 passed, 5 expected fail, 1 skipped | 0 | 0 | 0 |
| `test:browser`: 2 files, 12 passed | 0 | 0 | 0 |
| `gate:pixel-floor`: GREEN, 3 floors on the live paint path | 0 | 0 | 0 |
| `gate:pixel-floor:planted`: GREEN self-test, 2 floors RED on the plant | 0 | 0 | 0 |
| `gate:pixel-floor:planted:flood`: GREEN self-test, the blob ceiling RED on the plant | 0 | 0 | 0 |

The pack's unpacked size is 3055590, the ratchet's datum, so nothing was rebound. Every entry's
gzipped import closure (`sizes.txt`) is identical in the three archives and equals the
CHANGELOG's size lines (dock 40,533; root 108,751; command 18,978; and the rest).

### The visual suite

The 11.1.0 close's lists less the spec files master deleted (`lists/`), compared by title against
the 11.1.0 close's branch sets. Each chunk ran on a full `git archive` tree of the tip with its
docs (`.cache/close-full/head/tree`). The red tree is that tree with v11.1.0's `src` (678 files, no
blob differing from v11.1.0's), so the two differ in the library alone. A branch-only title is
sorted as the first close sorted them. If its first error, numbers and ports normalised, equals
the one the same title gave on master's tip at the first close (11.1.0's source under the rebuilt
demo, `suite/resolve/ch-master.json`, `wk-master.json`), it arrives with master's demo. Any other
title runs alone and repeated on the head tree, the red tree and the head tree again.

| project | read on | branch failing | 11.1.0 close failing | branch-only | sorted |
|---|---|---|---|---|---|
| Chromium release specs (`ch-rel`) | `b124a311a` | 1 (178 passed) | 0 | 1 | load flake |
| chromium-headless-new, 12 chunks | aa to aj `b124a311a`, ak and al `b9b96cb76` | 438 | 450 | 123 | 121 master's demo, 2 load flakes |
| WebKit 2287, 7 files (`wk-proj`) | `48ab5d94e` | 3 (265 passed, 12 skipped) | 4 | 2 | master's demo |
| WebKit release specs (`wk-rel`) | `48ab5d94e` | 0 (11 passed) | 0 | 0 | |
| coarse-touch release specs and 12 chunks | **not read** | | | | |

- **Chromium.** `suite/ch-branch-only-all.txt`. 121 titles give master's tip's first error
  (`ch-errs-vs-master.txt` for aa to ai, 93; `aj-`, 5; `ak-`, 12; `al-`, 11; none differs).
  The other three pass alone, three times each on the head tree, the red tree and the head tree
  again: `release-10-1-5` "critique 8, coarse phone › n1" (`resolve/n1-*`, 9 of 9), and from
  chunk aj `release-10-1-2` "O-101 · vertical · reversal · the expanded endpoint follows the pane
  (390->1440)" and `release-10-1-3` "390 · right-anchored · ancestor zoom 1.25 › D-1"
  (`resolve/aj-*`, 18 of 18). They are load flakes.
- **WebKit.** The two branch-only titles are `aurora-swraster` "fallback ground matches the
  composite reference" (light, dark): the served-app sentinel finds no aurora surface on
  `/substrates/aurora`, as on master's tip (`wk-errs-vs-master.txt`: same 2). The title the first
  close left open, `release-10-1-5` "fix 12, coarse phone › t1 O-201 vertical", passes here,
  as fix seat 13 (e) read it.
- **Of the titles read, none fails on the branch that passes on v11.1.0's source.**

### Coarse-touch: the reads that did not finish

- `co-rel` from 10:49 on `48ab5d94e`: 73 tests, none failed, cut by the reboot at 10:59
  (`co-rel-reboot-cut.log`).
- `co-rel` from 13:47 on `b9b96cb76`: 100 tests, one failed (`release-10-1-5` "p2 a 1-2 px host
  change across the fit edge", the project's own describe, 47.5 s), cut when the third seat's
  session ended at 13:57 (`co-rel-seatend-cut.log`).
- `co-rel` from 15:23 on `b9b96cb76`. At 15:27:12 the Mac entered clamshell sleep on battery
  (pmset: "Entering Sleep state due to 'Clamshell Sleep' … Using Batt (Charge:100%)"; the lid
  reads closed). From then on it slept for 340 to 964 s at a time, between dark wakes of a few
  seconds to a minute. Tests that spanned a sleep took 2.3 to 16.2 minutes by the wall clock
  and failed (7 of the 100 read). The guard ended the run at its 90-minute limit (exit 124,
  16:54) with no report. `co-part-aa` then read 17 tests in 24 minutes, two of them taking 5.7
  and 15.4 minutes. The seat stopped its queue by PID at 17:18. Neither run is a reading
  (`co-rel-asleep-void.log`, `co-part-aa-asleep-void.log`).
- The battery's charge did not stop anything, and no power hold was started (the owner's rule).
  The runs stopped because the machine was asleep, and a frame measurement taken across a sleep
  is not a measurement.

### Row ids in `src` comments

`scripts/rowid.sh` at `b9b96cb76` (`static-resumed/`), and again at 15:25 with identical
output. `git diff v11.1.0 HEAD -- src` adds 1,273 lines, with 9 hits, all the code's own
vocabulary (the dock's seats, a hidden `probe` element read for computed style, `:scope`). No line
of `src` at the tip carries an id that v11.1.0's does not (`src-id-lines.head-only.txt` is
empty).

### CHANGELOG

The cut date is 2026-11-24 (`48ab5d94e`). The 11.1.1 entry names no internal id, and no
paragraph has more than one em dash (the heading's separates the version from the date). If the
close finishes on a later day, the date moves to that day.

### The tree

- Clean after this record's commit (the earlier seats' records under `second/` are in it).
- The head and red trees (`.cache/close-full`, 14 GB, ignored) are kept for the next seat. They
  are deleted when the close ends.
- No server or browser of this seat is left; ports 5351 to 5356 are free.

### What the release needs before a tag

1. **Coarse-touch read whole** with the machine awake: `co-rel` and the twelve chunks on the head
   tree, the branch-only titles sorted as above. `second/scripts/queue8.sh` runs them, then the
   WebKit pair's red-tree A/B (`res-wk-swr`), then the exits gate.
2. **`release.sh`'s exits gate** on the tip, its sixteen parts (`scripts/exits.sh`). Critique 14
   read it on `ca61ce5b6`, the same bytes outside the CHANGELOG. It found five failures under a
   load of 16 to 140, and each read GREEN again at a lower load.
3. Then the tag, from the commit that records them.

## The third close (2026-11-24 to 2026-11-28)

Run by claude-opus-5-5 in five seats, the fifth to the ninth, from 2026-11-24 19:09 to
2026-11-28, after the second close's record. Every orchestrator note in this folder was read
first (fifteen). Records in `second/`, beside the second close's: `run.log` (each seat's own
lines), `scripts/` (`queue9.sh`, `queue11.sh`, `group.sh`, `lidwait.sh`, `mkres.py`,
`jobs/res-co.sh`, `jobs/res-ex.sh`), `suite/` (`queue.txt`, `runs.txt`, every chunk's log and
report, `resolve/co-*`), `exits/` (the gate's sixteen parts and the re-read), `lists/co-res*`,
`lists/ex-rowa-cp`, `gates-archive-third/`. Nothing was tagged, pushed or published.

**Verdict: ready to tag.** Every part the second close left owed is read, with the machine awake.
Coarse-touch is read whole: of its 118 branch-only titles, 110 give master's tip's first error
and 8 fail the same way on v11.1.0's source. `release.sh`'s exits gate is read in its sixteen
parts: fifteen pass, and one cell in Chromium 390 failed once under load. Read alone nine times
it passed eight (below). The release.yml battery and the pixel floors are green on an archive of
the final tip. No row id is in `src`. The cut date is 2026-11-28.

How it ran:

- **Awake reads only.** The second close's coarse-touch runs were void because the Mac slept
  with its lid closed. Here every timing read waited for the lid to read open
  (`AppleClamshellState`) and read `kern.sleeptime` before and after. A step whose sleep time
  moved would have been kept as `*-asleep-void` and run again; none moved. `co-rel` and
  `co-part-aa` ran on 11-24 between the lid's wake at 22:08:15 and the next clamshell sleep at
  22:40:36 (pmset). Every later read began after `kern.sleeptime`'s last change, 2026-11-27
  17:57:07, and it has not changed since. No power hold or caffeinate was used, and the battery
  gated nothing.
- **Grouped guarded calls.** From 2026-11-27 21:19 the reads ran in groups (`queue11.sh`), each
  group one guarded call whose steps run in order (`group.sh`), so a step does not queue again
  behind other sessions' runs. WebKit groups ran under `--exclusive webkit`. One heavy run of
  this seat at a time; the guard warned of the zone on every call and refused nothing.
- **Seat ends.** The fifth and seventh seats ended (a session end, then the weekly usage limit)
  while the queue waited for the lid, with nothing started. The sixth ended after `co-rel` and
  `co-part-aa` had finished. The eighth seat's last group was cut by the weekly limit during the
  red-tree re-read (`suite/resolve/co-red-a-seatend-cut.log`, 9 of 24 tests read, all failed);
  the ninth ran it again whole. Nothing had to be voided.
- **The WebKit lock.** The ninth seat's WebKit group waited for it behind other sessions' WebKit
  runs: stopped by PID once after 1 minute, to read the Chromium cell first, then 33 minutes
  (12:31 to 13:04). No wait passed 60 minutes.
- Ports 5351 to 5356, each run on its own server. 1-minute load 6 to 109 (other sessions).

### Merges and commits

1. `14506233e`, `37fa9ecbb`, `871be44bc`, `118e24778`, `efc5d7c82`: master `476d8fefc`,
   `2186523b7`, `fe281d921`, `62e8f81bd` and `39d135a5a` merged, each under `docs/` only, none
   touching release.yml's eight docs files. The last came after the reads; it places atlas's
   phone rows (O-440) in the 11.1.2 scope file and adds nothing to this release's.
   `git diff master -- .github scripts/dist-tag.mjs` is empty.
2. `f4a6ccaca`: the CHANGELOG cut date, 2026-11-28.
3. `db453903c`, `e12ad9f02`, `f60c3c6ea`, `820c37400` and this note: the seats' records.

Outside `docs/`, the tip differs from `b9b96cb76`, the tree the second close read, only in the
CHANGELOG's date line.

### The trees

The head tree (`.cache/close-full/head/tree`, a full `git archive` of `b9b96cb76`) was checked
against the tip before the ninth seat's runs: 0 files differ outside `docs/`. The red tree's
`src` equals v11.1.0's (0 files differ); elsewhere it differs from the tip only in the CHANGELOG
heading ("unreleased"; it was built from `b124a311a`). The visual suite reads no CHANGELOG.

### Coarse-touch

The release specs and the twelve chunks on the head tree, each with the machine awake:

| part | read | passed | failed | skipped | branch-only | master's tip's error | run on both trees |
|---|---|---|---|---|---|---|---|
| `co-rel` | 11-24 22:08 | 162 | 0 | 17 | 0 | | |
| `co-part-aa` | 11-24 22:25 | 35 | 18 | 0 | 4 | 4 | 0 |
| `co-part-ab` | 11-27 18:11 | 50 | 72 | 11 | 12 | 12 | 0 |
| `co-part-ac` | 11-27 18:30 | 6 | 22 | 0 | 8 | 7 | 1 |
| `co-part-ad` | 11-27 18:40 | 54 | 36 | 0 | 3 | 3 | 0 |
| `co-part-ae` | 11-27 18:52 | 28 | 36 | 0 | 14 | 14 | 0 |
| `co-part-af` | 11-27 19:09 | 12 | 39 | 1 | 11 | 6 | 5 |
| `co-part-ag` | 11-27 19:25 | 21 | 52 | 0 | 20 | 19 | 1 |
| `co-part-ah` | 11-27 19:30 | 51 | 42 | 5 | 11 | 11 | 0 |
| `co-part-ai` | 11-27 19:50 | 64 | 26 | 8 | 11 | 11 | 0 |
| `co-part-aj` | 11-27 20:17 | 177 | 32 | 7 | 5 | 5 | 0 |
| `co-part-ak` | 11-27 21:09 | 36 | 36 | 9 | 11 | 11 | 0 |
| `co-part-al` | 11-27 21:22 | 40 | 22 | 12 | 8 | 7 | 1 |
| **12 chunks** | | **574** | **433** | **53** | **118** | **110** | **8** |

- **Against 11.1.0's set.** The 11.1.0 close's coarse-touch failing set, less the spec files
  master deleted, has 418 titles. 315 fail on both; 118 fail here only; 103 fail there only.
- **110 of the 118** give the first error the same title gave on master's tip at the first
  close (`sort.sh co`, `co-<chunk>-errs-vs-master.txt`): they arrive with master's demo. Run
  again at the close, `sort.sh co` over the thirteen reports gives byte-identical outputs.
- **The other 8** have no reading on master's tip (they were not Chromium branch-only titles),
  so they ran alone and repeated (`lists/co-res`, `jobs/res-co.sh`), three times each on the head
  tree, the red tree and the head tree again:

| title | head a | red a | head b | first error, head and red |
|---|---|---|---|---|
| `easing-primitive` P1, P2, P4, P5, P11 | 15 failed | 15 failed | 15 failed | the same on both: the rebuilt demo has no `/motion/curve-gallery` (v11.1.0's had), and the page is its 404 card |
| `blob-mood-live` "a manual setMood drives a VISIBLE … delta" | 3 failed | 3 failed | 3 failed | the same: test timeout |
| `goo-redress` "bridge holds + hover wakes (dark)" | 3 failed | 3 failed | 3 failed | the same: the bridge assertion |
| `viz-fourier-ribbon` "paints as a chromatic stroke — dark" | 3 failed | 3 failed | 3 failed | the same: the luminance spread |

  Each fails the same way on v11.1.0's source under the same demo and specs
  (`errs.py`: 8 same, 0 differ, for head a and head b against red a). None is the branch's.
- **Of coarse-touch, no title fails on the branch that passes on v11.1.0's source.**

### The WebKit pair's red-tree read

The second close sorted WebKit's two branch-only titles, `aurora-swraster` "fallback ground
matches the composite reference" (light, dark), by their first error, which equals master's
tip's. Their A/B (`jobs/res-wk-swr.sh`), read here under the WebKit lock: **6 of 6 failed on the
red tree and 6 of 6 on the head tree**, each on "served-app sentinel FAILED … the page at
/substrates/aurora" (`errs.py`: 2 same, 0 differ). They fail on v11.1.0's source under the same
demo and specs; master's demo retired the aurora surface they look for.

### release.sh's exits gate

The sixteen parts as `gate.sh` splits them, on the head tree, each its own Playwright process on
its own server (port 5352), run as `group.sh`'s `ex-<project>-<n>` steps: the same command
`scripts/exits.sh` runs, with the sleep check, in two guarded calls (Chromium; WebKit under
`--exclusive webkit`). Logs and reports in `exits/`, times in `exits/runs.out`.

| project | A | B | standing | D |
|---|---|---|---|---|
| Chromium 390 | 37 + 3 skipped + **1 failed** | 33 + 11 skipped | 41 + 3 skipped | 17 + 1 skipped |
| Chromium 1440 | 29 + 12 skipped | 43 + 1 skipped | 44 | 18 |
| WebKit 390 | 25 + 16 skipped | 33 + 11 skipped | 27 + 17 skipped | 16 + 2 skipped |
| WebKit 1440 | 29 + 12 skipped | 43 + 1 skipped | 44 | 18 |

Each part's total equals critique 14's on `ca61ce5b6`, the same bytes outside the CHANGELOG, and
the four WebKit cells it saw fail under a load of 28 to 140 pass here (13:08 to 13:23, load 13
to 43). Of the sixteen parts, fifteen exit 0.

- **Chromium 390, part A: `sheet · a detented Sheet rises into place at its rung's size`**, on
  "at open plus 120 ms the tap hits the button, twenty in twenty" (12:06 to 12:10, load 29
  falling to 23; 69 at the end of the next part). At 120 ms it took 26 taps: 6 late and taken
  again, as the cell intends, and one aimed tap that missed, `pointerdown:01:f1:0px
  click:00:f1:0px`: its point was on the button and inside its box (distance exactly 0), but the
  press's target was the rising head, so the click went there too. It is not the miss critique
  10 found (a press half a pixel outside the box that the cell rounded to 0 px, cured by fix 11
  in `72e14afe8`). The rise itself held (block size one value, worst frame 0.124 of the
  travel).
  - **Read again alone** (`jobs/res-ex.sh`, `--repeat-each=3`, port 5356), three times: **8 of
    9 pass** (12:25 to 13:55, load 18 to 25), three of three, then two of three, then three of
    three. The one that failed missed the same
    way, at open plus 124 ms, `pointerdown:01:f1:0px click:11:f1:0px`; its click reached the button
    and the sheet closed. Over the nine runs, 1 aimed miss in 769 taps (180 aimed at 120 ms, 48
    late at 120 ms and taken again); none at 190, 250 or 400 ms. The rise's worst frame took 0.116
    to 0.194 of the travel (bound 0.2), and its block size never varied.
  - **What the miss is.** On a tap that hits, the record reads `pointerdown:10:f1:4–10px`: the
    press's target is the button, while the listener's layout read already puts the point 4 to
    10 px off it. So the engine hit-tests the press and the listener reads layout on different
    frames of a rise that moves 20 to 38 px a frame at that point. The two misses are that skew
    the other way: the listener's layout puts the point on the button's centre, but the press
    was routed against a frame where the button was elsewhere. The cell decides "late" from the
    listener's layout (the point's distance from the box), so it counts these presses as on
    time. Both misses fell at 120 ms, the one delay where presses also land late (3 to 12 of each
    run's taps there); one failing run had 12 late presses, twice any passing run's.
  - Across every recorded run of the cell in this folder (`exits/rowa-scan.txt`, critic 14's
    `rowa_scan.py`: 77 runs, 6,422 taps), the tip's aimed misses since the cell stopped rounding
    the distance (`72e14afe8`) are these two. The same `pointerdown:01` miss shows on v11.1.0's
    source in critics 9 and 11 (their red runs), so it is the engine's, not the branch's.
  - **Sorted as a load flake.** The row's claim holds on 799 of 801 aimed taps across ten runs,
    and the two misses are a frame skew the cell cannot see. `release.sh` stops at a failing
    gate part (`set -e`), so on a loaded machine it can stop here; the tagger then runs it
    again. No witness was restated: the record has no reading of the
    hit-test frame that a sounder lateness rule would need, so that is left for the next
    critique.

### The battery and release.sh's pixel floors on the final tip

`archive.sh` on a `git archive` of `f4a6ccaca` inside the worktree (`.cache/close-1111b`,
deleted after), as release.yml's sparse checkout takes it (`gates-archive-third/`, 13:38 to
13:42, load 19 to 22): version 11.1.1 and `dist-tag.mjs 11.1.1 11.1.0` → `latest`; `prepare`,
`typecheck`, `build`, `dist/index.d.ts`; `verify:package` CLEAN, 197 claims, roster 292/292,
ratchet equal at 3055590 (the pack's unpacked size, so nothing to rebind); `demo:dist:build`;
`CI=true npx vitest run --maxWorkers=2`, 282 files, 2524 passed, 5 expected fail, 1 skipped;
`test:browser`, 12 passed; `gate:pixel-floor` GREEN, 3 floors on the live paint path;
`gate:pixel-floor:planted` GREEN self-test, 2 floors RED on the plant;
`gate:pixel-floor:planted:flood` GREEN self-test, the blob ceiling RED on the plant. **Every step
exits 0.** Every entry's gzipped import closure (`sizes.txt`) is byte-identical to the second
close's archives, so the CHANGELOG's size lines stand (dock 40,533; root 108,751).

### Row ids in `src` comments

`scripts/rowid.sh` at the tip: `git diff v11.1.0 HEAD -- src` adds 1,273 lines, with 9 hits, all
the code's own vocabulary (the dock's seats, a hidden `probe` element read for computed style,
`:scope`). No line of `src` carries an id that v11.1.0's does not. Every output is byte-identical
to `static-third/`, so none is kept again.

### CHANGELOG

The cut date is 2026-11-28 (`f4a6ccaca`), the day the close finished. The 11.1.1 entry names no
internal id, and no paragraph has more than one em dash.

### The tree

- Clean after this record's commit.
- `.cache/close-full` (the head and red trees, 14 GB) deleted.
- No server or browser of this seat is left; ports 5351 to 5356 are free.

### What the release needs before a tag

Nothing more to read. Tag `v11.1.1` from this record's commit with `scripts/release.sh v11.1.1`,
which runs its own gates again on the machine that tags.
