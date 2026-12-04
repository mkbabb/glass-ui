# The sheet rows for 11.2.0, round 9: the detented sheet's whole slide

Model: claude-opus-5-5 (Opus), the sheet-rows lane's build seat. Round 9 ran on 2026-12-04 from
12:47, on the round-7 critic's findings (`critique.md`, "Round 7", from line 1224, with
`critic7/`): the cut held after fixes, with nothing blocking, one should-fix (S1) and two record
items. MB-08 lands in 11.2.0-rc.5 over `release/11.2.0` as it then stands.

## The rows

- **G-HS-3** (a control in a detented sheet's header never took its press). Cause: the detent
  engine's press guard let a control inside a drag handle start the drag, and the header is a
  drag handle, so the sheet took pointer capture and the control lost its click under a mouse
  or a pen (`detents/use.ts` 266 and 280 at 11.1.2). Cure: a press is a control's when its
  composed path from the target up to the sheet meets an interactive element the grip does not
  hold; the grip and the header's bare surface still drag. **Landed** on `release/11.2.0` as
  `121063eec`, an ancestor of the head. Witnesses: round 2's (`r2/ROOT.md`, "G-HS-3"), atlas's
  title-plus-Clear head at 320, 390 and 430 by CDP touch in Chromium and by mouse in Playwright
  WebKit. The round-7 critic read it again at rest on round 6's cut (`hs3`): a press on Clear
  dragged 150 px moves the box 0 px, a tap clicks Clear once, the title and the grip drag.
  This round's change does not reach it.
- **G-HF-SCROLL-1** (a wheel the sheet does not take passed to the page behind a non-modal
  sheet). Cause: only the modal root lock and `overscroll-behavior: contain` on a box that
  scrolls held it, so the crown, the foot, the padding and (in WebKit) a region that fits
  passed their wheel. Cure: one non-passive wheel listener on the sheet's root walks the
  composed path and cancels a wheel nothing on the way can scroll. **Landed** as `b3939cbb8`.
  Witnesses: round 2's (`r2/ROOT.md`, "G-HF-SCROLL-1"); the round-7 critic read `wheel` and
  `wclose` again on round 6's cut over this head. Not reached by this round.
- **MB-08** (the detented sheet's close shrank the box before it slid off). The one row left:
  the box slides in and out whole. Round 6's cut (`631a185f…`) held under the round-7 critic;
  this round makes its S1 change and cuts it again.

Phone-register's three rows (`c454c056f`, `a40a378e9`, `11c92fbc3`) and the surfaces lane's nine
are on the head too. Round 6's record is kept whole under `r6/` (`r6/ROOT.md`, `r6/SITES.md`,
`r6/LANDING.md`), round 5's under `r5/`. Where MB-08's code did not change this round, this
record points there.

MB-08 is a fix: no name is added to or removed from the package's surface, and no prop, slot or
event changes. Nothing is committed in the repo. The patches are files in this folder;
LANDING.md says how they land.

## The head

`release/11.2.0` read `b172fbfedf44fcc394e6ac935fb716e2c2da26fb` at 12:48 (the release
checkout's ref, its `origin` ref and `ls-remote`; `r9/readings/setup.log`): the head round 6
cut over and the round-7 critic read. Its log from `908a3d985` is the surfaces lane's nine rows,
11.2.0-rc.4's commit (`0c8e590a6`) and the ratchet's rebind (`b172fbfed`). The slider press row
that holds rc.4's tag had not landed. At 14:08 the head still read `b172fbfed` (the same three
reads), and `cure.patch` and `slider-press/cure.patch` read the hashes LANDING names
(`r9/readings/head-reread.log`).

## S1: a menu or a drag the page cancels no longer ends the hold

**Cause.** Round 6 ended every press of a hold on `contextmenu` or `dragstart`, read in the
capture phase on the window, before the page's own handlers saw the event. A page that cancels
either (its own context menu, a list that cancels a native drag) keeps the pointer stream: the
press's release comes, and in WebKit after a cancelled menu its click too. Round 6's cut had
already let the box run on under that press, so the release and the click could meet whatever
had moved under the pointer. Round 6's record said a cancelled menu "sends no click to land on
the box either way"; in WebKit that is not so.

**Cure** (`use.ts`, the hold; the critic's sketch, kept as written):

```ts
function endPresses(event: Event) {
    const mine = holding;
    setTimeout(() => {
        if (event.defaultPrevented || !mine || holding !== mine) return;
        pressing.clear();
        if (!resume) resume = requestAnimationFrame(runOn);
    }, 0);
}
```

- The event is read in a task after its dispatch, so every handler on the page has run, at any
  phase and on any node. A capture listener cannot read it at once (the page's handlers come
  later), and a bubble listener on the window misses a page that stops the event's
  propagation; a microtask would run between two listeners of one dispatch.
- A cancelled event changes nothing: the press ends on its release or its click, as any press
  does. An uncancelled one ends every press, as round 6's did, one task later.
- `holding !== mine` drops a check whose hold has already ended (its release came first, the
  open ran on, or the sheet closed) or been replaced.
- The comments on `holdSlide` and `endPresses` say so. Nothing else in the cut changes
  (`r9/round9.diff`: `use.ts` 14 lines in and 7 out, the test file 26 in).

**Units** (`sheet-travel.test.ts`, after round 6's drag cell; the critic's two cells, with their
comment in the file's words): "keeps the hold under a native drag the page cancels, until the
press's release" and the same for a context menu. Each cancels the event from a document
listener, as a page's handler would, checks that the box still holds after a frame, then lets
the press go and checks that the open runs on. `r9/readings/cells.log`:
- on the cure (`mb9`): 29 of 29 pass;
- the same file over round 6's source (`mb`): the two new cells fail (`[true, true, 2]`, the open
  ran on under the press) and the other 27 pass.

**Browser readings.** The round-7 critic's witness page and probe (`critic7/app`,
`critic7/probe.mjs`, copied whole as `r9/app` and `r9/probe.mjs`), built at the head (`rel`),
round 6's cut (`mb`) and this cut (`mb9`), the bottom sheet at 390 with its rest at 337.61. One
browser a run, a context a cell (`r9/probes.sh`; Chromium 13:23 to 13:25, WebKit 13:52 to
13:54). Printed by `r9/s1tab.py` (`r9/readings/c-s1-table.txt`, `w-s1-table.txt`). For each
cell: how far the box moved from the press to its release, and what the release met.

`dragcancel`: a real press on the body's link during the open, moved 40 px in 8 steps and let
go, on a page that cancels every `dragstart` (`&nodrag=1`):

| engine | lead | head | round 6's cut | this cut |
|---|---|---|---|---|
| Chromium | 150 | 98.10 px; the release met a paragraph, the click the body | 96.77; the same | **0.00; the release met the link, the link clicked** |
| | 220 | 30.27; a paragraph, the body | 25.74; the same | **0.00; the link, the link clicked** |
| | 300 | 6.45; the link, clicked | 5.13; the link, clicked | **0.00; the link, clicked** |
| WebKit | 150 | 136.70; the press met a paragraph, not the link | 0.00; the press met a paragraph | 0.00; the press met a paragraph |
| | 220 | 54.79; the release met a paragraph | 45.36; a paragraph | **0.00; the release met the link** |
| | 300 | 12.43; the link | 10.85; the link | **0.00; the link** |

Playwright's WebKit sent no click after a cancelled drag on any build, as the critic read, so
there the release's target is what counts. At 150 ms in WebKit every build's press met a
paragraph: a plain press, which every cut holds until its release.

`ctxcancel`: a real Control-press on Clear at the open plus 220 ms, nothing eaten, on a page
that cancels every `contextmenu` (`&noctx=1`):

| engine | head | round 6's cut | this cut |
|---|---|---|---|
| Chromium | 14.47 px; the release met a bare part of the sheet, no click | 10.13; the release met Clear, no click | **0.00; the release met Clear, no click** |
| WebKit | 36.33; the release met Act, the click their common parent | 13.71; the release and the click met the header | **0.00; the release met Clear, Clear clicked once** |

Chromium sends no click after a menu, cancelled or not. In WebKit the cancelled menu's press
gets its click, on Clear, as round 5's cut gave it.

So under a cancelled menu or drag this cut holds the box at 0 and the release (and in WebKit
the click) lands on what was pressed, as round 5's cut did; round 6's cut and the head let the
box run on. Every cell came to rest at 337.61. The drags on this cut did so 780 to 826 ms after
the press in Chromium and 751 to 800 in WebKit (the press is held until its release, about 400
ms in); the menu 489 ms after it in Chromium and 512 in WebKit.

**An uncancelled menu or drag still ends the hold** (round 6's cells, the same runs):
- `lostall` with the release and the click eaten by a page listener, and a `contextmenu` or a
  `dragstart` sent at Clear: this cut comes to rest at 337.61 424 and 449 ms after the press in
  Chromium, 414 and 446 in WebKit (round 6's cut 406 and 455, 435 and 449). With a real
  Control-press (`ctrl`) 430 and 414.
- `ctrlfree`, a real Control-press on Clear with nothing eaten, at 150, 220 and 300 ms: at rest
  at 337.61 389 to 431 ms after the press in Chromium and 430 to 482 in WebKit (round 6's cut
  348 to 426, and 413 to 498). WebKit sends no release after the menu, so without the menu's
  end the box would hold to the film's end, as round 5's cut did.
- A link dragged with nothing cancelled (`linkplain` at 220, `linkdrag3` at 150 and 300):
  Chromium sends `pointercancel` at the drag's start, and every build rests at 337.61. In
  WebKit the page sees `dragstart` and `dragend` and no release; this cut rests 549 and 531 ms
  after the press at 220 and 300, as round 6's (565, 527). At 150 the press met a paragraph.
- The critic's `lostall` cell as written (the release and the click eaten, nothing else): it
  holds to the page click on both cuts (Chromium 363.76 on round 6's, 373.64 on this; WebKit
  391.59 and 388.30), as round 6 read. Nothing in it tells the page the press is over, and the
  page click, the next press, ends it.

**Round 5's hold cells on this cut** (`freeze`'s `ctl`, `two`, `dbl`, `busy` and `offdrag` at
150 and 220 ms, `lost`, `losttouch` in Chromium, the side sheet's `ctl` and `dbl`, and
`holdesc`; `r9/readings/c-hold-summary.txt`, `w-hold-summary.txt`, read with `r9/sum2.py` and
`r9/sum.py`): every cell ends where it did on round 6's cut. Where the press met Clear the box
moved 0.00 px under it and Clear was clicked (once, twice in `busy`), in both engines, and on
the side sheet at 220 ms in WebKit; in `two` the second pointer's Act was clicked in Chromium.
A press whose release the page eats ends on its click (Clear clicked once at 220 by mouse in
both engines and by CDP touch in Chromium). `holdesc` closes under the press and slides out.
Every open came to rest at 337.61 (the side sheet at 307.2) with the dim at 0.544 (0.588), save
the two Escape cells, which close. Where the press met the header or the sheet beside Clear (most cells at 150
ms in WebKit, `busy` and `offdrag` at 150 in Chromium, and the side sheet's `ctl` at both leads
in Chromium and at 150 in WebKit), the cell aims before it presses and the box had moved on;
such a press held the box at 0 just the same, save `offdrag`'s at 150 in both engines, which
met the header or the sheet's bare surface and so moved 150 px up as a drag (135 in WebKit).

## The cut

From branch `mb9` of `trees/sr9` (`r9/cut.sh`, `r9/readings/cut.log`):

- `cure.patch` = `rows/mb-08.patch`, `5d200f87f8275a43cc07507cbb20779316c3e133e5b7b8f61979c03f8a2d4107`,
  126,222 bytes. It applies on the head (`b172fbfed`) and gives the tree `7ad07dc8…`.
- Round 6's cut (`631a185f…`) is kept as `r6/rows/b172fbfed/mb-08.patch`; it applies on the head
  and gives `d72a7f3a…`, the tree the round-7 critic read (branch `mb`).

## The trees

`trees/sr9` was a `git archive` of `b172fbfed` with the top-level `docs/` left out by a pathspec
(`tests/docs/` kept), its own git root, `node_modules` a link to the main checkout's
(`r9/setup.sh`). Its branches:

| branch | what | tree |
|---|---|---|
| `rel` | `b172fbfed`, the head as it stands | `4b2c7209` |
| `mb` | `rel` with round 6's cut, the cut the round-7 critic read | `d72a7f3a` |
| `mb9` | `mb` with this round's commit (`r9/s1.py`): **the cut that lands** | `7ad07dc8` |

`trees/sr9g` was a clone of it for the exits gate, with the private Vite cache's two files
copied in untracked (`r9/gatetree.sh`).

## The gates

**The exits gate's sheet cells** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`, one
worker, no retries, on `trees/sr9g` at `mb9` through the private Vite cache, its own cache
`trees/.sr9-vite-mb9`; `r9/gate.sh`, `r9/readings/gate/`, read with `r2/taps.py`):

| engine | when | result | the 120 ms presses | 190, 250 and 400 ms | the rise |
|---|---|---|---|---|---|
| Chromium | 13:04 to 13:06 | 3 passed | 20 of 20 in 22 taps | 20 of 20 each | one block size; first head 945, rest 106 |
| WebKit | 13:54 to 13:56 | 1 passed, 2 skipped | 20 of 20 in 20 taps | 20 of 20 each | the same |

WebKit skips the two drags by the spec's own rule. No cell failed, so no base turn was needed.

**The leave cells** (repin-leave's `lf`, `wait`, `kwait`, `reopen` and `early` on the detented
sheet, its pages and probes unchanged, built at `mb9`, light and dark, normal and reduced
motion, 390 with touch; `r9/build-rl.sh`, `r9/run-rl.sh`, `r9/readings/rl/`, read with
`tools/sum-rl.py` and `r5/rl-red.py`). Only this cut was run: the head is the one round 6 read
them on (`rel4` there, tree `4b2c7209`, the same as `rel` here), so its figures stand
(`r6/ROOT.md`, "The gates").

| engine | when | `lf`: green; the event after a close at rest | `wait` | `kwait` | `reopen` and `early` |
|---|---|---|---|---|---|
| WebKit | 13:56 to 14:01 | 16 of 16; 402 to 428 ms (Reduce Motion 221 to 235) | 28 of 28 | 28 of 28 | 6 of 8 |
| Chromium | 14:02 to 14:08 | 16 of 16; 411 to 425 ms (254 to 276) | 28 of 28 | 28 of 28 | 6 of 8 |

Round 6's cut read `lf` 16 of 16 in each engine (413 to 433 ms in Chromium, 412 to 431 in
WebKit), `wait` 28 of 28 in Chromium and 27 of 28 in WebKit, `kwait` 28 of 28 and `reopen` and
`early` 6 of 8 in each. The two red cells in each engine are the ones round 6 named: `early` (a close
70 ms after the tap that opens) under normal motion, where atlas's 400 ms cap, which the probes
mirror, ended the route wait at 414 and 417 (Chromium) and 409 and 410 (WebKit), before the
sheet's last painted frame at 443 and 435, and 419 and 432. On the head round 6 read one of the
two red in each engine. The `wait` cells this round were all green: the cap ended one in WebKit
(dark, 407) after the last frame (404). A cap of about 500 ends each of these on the sheet's own
event, as SITES asks of atlas. The leave cells close with no press held, so this round's change
does not reach them.

## Units, typecheck, bytes

`r9/heavy.sh` in one heavy run from 13:22 (`r9/readings/heavy.log`):

- **Units** (the sheet, dialog, slider and `_shared` folders and `public-surface.spec.ts`, two
  workers): the head (`rel`) 344 passed in 38 files; the cut (`mb9`) 366 passed in 39 files,
  the two new cells over round 6's 364. On both, `public-surface.spec.ts`'s seven
  built-artifact cells fail alike, as the tree had no `dist/` then. With the cut's `dist/` built
  the spec passes 100 of 100, its roster cell included. The whole suite was not run: this round
  changes one sheet module and one test file.
- **Typecheck** (`vue-tsc --noEmit` on `mb9`; `r9/readings/tsc-src.txt`, `tsc-test.txt`): the
  source passes. The test project reads the two errors the head reads in a tree with no
  `dist/`, both `FourierField.smoke.test.ts`'s self-import of `@mkbabb/glass-ui/fourier-math`.
- **Bytes** (the library built at `mb9`, then the package verifier): the cut packs 3,190,840,
  13,687 over the committed 3,177,153, and the verifier fails it there and passes it at its own
  figure (`r9/readings/verify-mb9.err`). Round 6's cut read 3,190,754; this round adds 86.
  LANDING.md has the ratchet.
- **Declarations:** no exported type changes; `endPresses` and its listeners are
  module-private.

## Residuals

- **The frost sampler in WebKit** (`r6/ROOT.md`, "Residuals"): in WebKit's fastest slide frames
  the sampler's box reads 2.2 to 4.2 px ahead of the plate's; 0 in Chromium and on the head. Not
  read in paint, and not changed here.
- **An armed press whose release a context menu keeps** (the same): row 167's drag arm ends only
  on that pointer's `pointerup` or `pointercancel`. Not seen to strand anything over this head;
  the same small change as S1 would end it on an uncancelled menu or drag. For 11.2.1.
- **A press in the hold's one task.** An uncancelled menu or drag now ends the hold a task after
  its dispatch. A new press that joins the hold inside that task (before the timer runs) is
  ended with the others. Read from the code; it needs a second pointer to land within a few
  milliseconds of the menu or the drag, and none of the readings met it.

## What was read before and stands

The cut is round 6's plus the S1 change, which reaches only a hold under a `contextmenu` or a
`dragstart`. What round 6 and the round-7 critic read on round 6's cut over this head stands
for the rest: the close at one size, the reopen at the landing frame, the landed close on a
scrim the root keeps, `refuse`, `rev`, `flip`, `holdesc`, the side sheet's held press, `select`,
`wheel` and `wclose`, G-HS-3 at rest (`critique.md`, round 7, "What holds"; `r6/ROOT.md`).
Read again this round, over the head as it stands: the S1 cells and round 6's and round 5's
hold cells above, the exits gate's sheet cells and the leave cells.

## Not run

- iOS Safari, an iPhone, an iPad, Firefox: no device. Every engine reading is Playwright's
  headless Chromium or WebKit.
- macOS's own context menu and a native drag in shipping Safari or Chrome; Android's long press
  (headless Chromium sent no `contextmenu` on a CDP touch held 800 ms, as the critic read).
- The whole unit suite: the sheet, dialog, slider and `_shared` folders and
  `public-surface.spec.ts` only.
- A consumer's own page: atlas, Home Assistant and keyframes.js are read from their code and
  through copies of their sheets on the witness pages.
- Prettier: it is not in the main checkout's `node_modules`, so no format check ran on the two
  changed files.
- The head's leave cells and exits gate: round 6 read both on this same head.
- G-HS-3's and G-HF-SCROLL-1's witnesses were not run again: both have landed, and this
  round's change does not reach them.

## Runs, and what was stopped

- The guard refused no run and stopped none. Six guarded runs, each ended 0, none left a
  process for the guard to kill (`~/.claude/guard/log/guarded.log`):
  - 12:50 `r9/cells.sh` (light, the unit cells);
  - 13:04 to 13:06 the chromium-phone gate (browser);
  - 13:22 to 13:24 `r9/allheavy.sh` (heavy: the builds, the units, the typecheck, the bytes);
  - 13:23 to 13:25 the Chromium witness cells (browser);
  - 13:52 to 14:01 `r9/wk.sh` (browser, under `--exclusive webkit`: the WebKit witness cells,
    the webkit-phone gate and the WebKit leave cells);
  - 14:02 to 14:08 the Chromium leave cells (browser).
- No Chromium run of this seat ran beside one of its WebKit runs, and no two heavy runs ran
  together. The Chromium witness cells started at 13:23:15, while the heavy run's typecheck and
  bytes build were still going (to 13:24:44); I let them overlap after the heavy queue had held
  the builds for 30 minutes. Those cells read where the box stands under a press and what the
  press met, not timing, and their rest times agree with round 6's.
- I stopped three runs of my own, none of which had started, so the guard logged no start and
  nothing was left behind (`r9/readings/build.stopped.log`, `gate-webkit.stopped.log`):
  - the witness builds, queued at 12:51 for a heavy slot while all five were held, stopped at
    13:04 so the Chromium gate could run first in the browser pool;
  - the same builds queued again at 13:06, stopped at 13:09 and queued once more inside
    `r9/allheavy.sh` with the units, so the seat would wait in the heavy queue once; that run
    was admitted at 13:22;
  - the webkit-phone gate, queued for the WebKit lock at 13:07 and stopped at 13:23, so that the
    Chromium witness cells could run with no WebKit run of this seat beside them. The gate ran
    inside `r9/wk.sh`, which waited for the lock from 13:25 and then for headroom (the
    machine's load stood at 38 to 58) until 13:52.
- Plain git reads, the private-index apply checks, the consumer reads and the Python summaries
  ran outside the guard.
- In the release checkout `~/Programming/.glass-release-1120` this round ran `rev-parse`,
  `ls-remote`, `log` and `archive`. No fetch was run there. The consumers were read with
  `git -C` `show`, `log`, `rev-parse`, `grep` and `diff` only.

## The trees, removed

Removed by `r9/reclaim.sh` at 14:08, once their readings were taken, each logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/sr9g` (22M), `trees/sr9-dist` (9.7M),
`trees/sr9-rl` (3.3M), `trees/.sr9-vite-mb9` (10M) and `trees/sr9` (29M)
(`r9/readings/reclaim.log`). No removal was refused. The other trees under `trees/` are earlier
rounds' and the critics'; this round left them as they were.

## Running it again

Round 9's tools are in `r9/` and write to `r9/readings/`. Every git call that changes a tree
goes through `t()` in `r9/lib.sh`, which runs `git -C` only on `trees/sr9` or `trees/sr9g`
after checking each is its own root. Every browser run goes through the guard, WebKit under
`--exclusive webkit`.

- `r9/setup.sh`: `trees/sr9` from a `git archive` of the head, with `rel` and `mb`;
  `r9/branch.sh` makes `mb9` with `r9/s1.py`; `r9/cut.sh` writes `cure.patch` and
  `rows/mb-08.patch`; `r9/stack.sh` checks the neighbouring patches.
- `r9/cells.sh` (light): the test file on `mb9`, and over `mb`'s source for the red check.
- `r9/allheavy.sh`: `r9/builds.sh` (the witness page at `rel`, `mb` and `mb9`, and the leave
  pages at `mb9`), then `r9/heavy.sh` (units, typecheck, bytes).
- `r9/probes.sh <engine> <port> <tag>`: the witness cells (`r9/probe.mjs` and `r9/app`, the
  round-7 critic's, copied whole); `python3 -I r9/s1tab.py`, `r9/sum.py` and `r9/sum2.py` print
  them.
- `r9/gatetree.sh`, then `r9/gate.sh <project> <tag> <labels...>`; `python3 -I r2/taps.py`.
- `r9/run-rl.sh mb9 <engine> lf,wait,kwait,x`: the leave cells; `python3 -I tools/sum-rl.py`.
