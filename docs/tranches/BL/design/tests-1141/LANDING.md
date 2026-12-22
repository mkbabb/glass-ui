# 11.4.1: the two published tests that fail on every recent tag

Build seat, round 3, claude-opus-5-5 (asserted from its own system identity), 2026-12-21 from 18:38 to 20:28 by this Mac's clock (`date`). Booking: `audit/INBOUND.md` 2026-12-19 section, as amended 2026-12-20 (RULINGS-12 RU-364, RU-373; RULINGS-13 RU-410), and the 2026-12-21 16:46 section, which books two more rows for this round. Round 2's record is superseded by this one; its rows and `cure.patch` stay in `build2/`, and the round-2 critique is the second part of `critique.md`.

**Four rows. Rows 2 and 3 cure faults in glass, row 1 restates a test's set-up under a ruling, and row 4 adds a gate clause and corrects two comments.**

- `release-10-1-3.spec.ts:545` (D-1, the swipe, then a hover) has two causes:
  - Its set-up fails because a ruled change (11.1.2, GL-16) lets a fitting run pan a vertical swipe. Row 1 adds four seats, so the run is long and refuses it.
  - Its last clause fails because of a fault in glass. A hover that opens the dock hides the folded face that holds the focus Escape left there. Focus drops to `<body>`, and the dock reads the drop as focus leaving it, so on a screen with no hover it folds 0.4 s later. Row 2 cures that in `GlassDock.vue`. The original clause is the witness, kept as written.
- `release-10-1-2.spec.ts:591` (O-101, the capture) fails because of a fault that 11.2.2 brought in:
  - Since 11.2.2 the first seats of a centred run share one snap position, and WebKit 2287 re-snaps by place among the distinct snap positions, not by seat.
  - glass's hold covered only a run on its current seat, and only when the run's box or that seat's own box changed.
  - Row 3 cures that in `useDockRun.ts`: a resting run keeps the seat it rests on, or its far end, whatever seat changes length, in every engine and in the frame the change paints. The original `toBeGreaterThanOrEqual(at)` is the witness, unchanged.
- Row 4 (the 16:46 booking): the exits gate now asserts the firm plate at 390 for both Selects in each engine, and two comments say that a Select list's width is followed while it is open and held only through its exit.

Each cure is red before and green after in Chromium and in Playwright WebKit 2287 and 2370, at both widths where a test has two. Chromium ran with the repo's ANGLE flags plus `--enable-gpu`, light and dark with Reduce Motion. WebKit ran under `--exclusive webkit`. Every part of rows 2 and 3 has a plant that turns a witness red in at least one engine.

## What the round-2 critique asked, and how each is cured

| Critique item | Round 3 |
| --- | --- |
| Blocking 1: row 3's rest record needed the run within half a pixel, so 2287 recorded no rest at an odd port (391, 393, 375) or with 45 px seats | The rest is the seat whose snap position lies within a pixel of the offset (`readRest`). Witness: the capture test at 393 (port 377): red on the base in 2287 (316 to 308), green on the cure, red with plant `p3a` (the half-pixel gate put back). The readings' odd ports and 45 px seats all keep their seat in 2287 and 2370. |
| Blocking 2: a press after Escape moved focus into the run, because the hand-off read `:focus-visible`, which a press on a focused face does not clear | The hand-off follows only an open the pointer's press did not make: it reads glass's own keyboard record (`keyedLast()`, the reader's last press was a key), which any pointer press clears. Witness: `:641`, a click and a tap after Escape, focus stays out of the run. Green on the base, red with plant `p2a` (`:focus-visible` put back) in Chromium and 2287. |
| Blocking 3: after the keys moved the stop, Escape and a hover glided the run under the pointer (0 to 366 px) | The tab stop is read again before the hand-off (`syncRoving()`), so focus goes to the current seat or the first, which the open has already brought into view, and the run does not travel. Witness: `:672`, the run's offset unchanged in every frame after the open, focus on a seat the port shows. Red on the base (the dock folded), red with plant `p2b` (no re-read: 0 to 422 in Chromium and in 2287), green on the cure. |
| Blocking 4: a run at its end took the first seat of the end's shared group and came to 605 against a new end of 626 | At its far end the rest is the last seat of that group, whose snap position is the end. Witness: `:633` "on its end as its last seat widens" at 390 and 1440: red on the base in Chromium, 2287 and 2370, red with plant `p3b`, green on the cure. The CHANGELOG's "and its end" now holds. |
| Blocking 5: the seat watch and `heldAt` had no plant that bites | The seat watch stays and now has a witness. It is what lets the hold run before the frame paints: without it Chromium paints one frame at the engine's re-snap (605) before the hold's 626. Each `:633` cell now asserts that every frame after the resize shows the run where it rests; plant `p3c` (only the current seat observed) turns the end cells red in Chromium. `heldAt` is gone. In its place a scroll that leaves the run on the seat it rests on keeps the record. Witness: `:657`, two resizes a beat apart; plant `p3d` turns it red in 2287 (seat 10 to 11). |
| Non-blocking: a run the page scrolled off its current seat now keeps the seat it was left on through a port resize | Kept, and named below as a behaviour change, with the header law rewritten to say it. No consumer writes a dock run's scroll at origin/master. |
| Non-blocking: SITES.md stated Safari as read; keyframes unread | SITES.md says "most likely in Safari" where it means Safari. keyframes is read by the code, and says so. |
| Non-blocking: the capture test's comment | It now says what the test reads (the offset only moves forward), with the 393 cell's reason. |
| Non-blocking: the 16:46 booking | Row 4. |

## Base, trees and method

- **Base**: `git archive release/11.4.0` at `380ec2b57` ("chore(build): bundle-ratchet rebind 3427087 -> 3427117", 13:46), taken at 18:41 without `docs/`. `v11.4.0` tags the same commit. The head was read again at 19:46, 19:54 (the gate) and 20:22, and it had not moved.
- **Trees** under `trees/`, each its own git root with `node_modules` linked to `/Users/mkbabb/Programming/.glass-release-1140/node_modules`:
  - `b3-cure`: the base, round 2's rows as commits, then this round's edits as commits.
  - `b3-base`: the base `src` with the cure's tests alone on it. It first held this round's earlier form of the tests. At 20:03 it took the final `release-10-1-2.spec.ts`, its harness and `release-11-1-1.spec.ts`, and its scroll cells were read again.
  - `b3-plant`: the cure. `build3/plants.sh` applies each plant alone, reads that plant's cells, and reverts with `git -C <tree> checkout -- src`. `src` was clean after every plant.
  - `b3-r4red`: the cure's tests with `e107a8169`'s three Select files (`SelectContent.vue`, `sheet-width.ts`, `surface-axis.css`), which are the only `src` difference between `e107a8169` and the base.
  - `b3-gate`: a fresh archive of the newest head with `cure.patch` applied.
- **Wrappers** (untracked, in `build3/`):
  - `b3.config.ts`: port 5753, `reuseExistingServer: false`, WebKit by `executablePath` through `WK_BUILD`, `--enable-gpu` on Chromium, and a `-dark-reduce` copy of each project with `colorScheme: "dark"` and `contextOptions.reducedMotion: "reduce"`.
  - `r4.config.ts`: the exits gate's config on port 5755.
  - `vite.b3.config.ts`: a private `cacheDir`, so nothing is written into the linked `node_modules`.
- **Run scripts**: `leg.sh`, `plants.sh`, `r4leg.sh`, `regress.sh`, and the three WebKit calls `wk-cure.sh`, `wk-base.sh` and `wk-plants-gate.sh`. Every heavy run also held a lock file in `build3/` (`seat.lock`, removed at the close), so this seat never ran two at once.
- **The readings spec**: `build3/zz-b3-1141.spec.ts`. It holds the round-2 critic's cells relabelled (`b3a` to `b3i`), plus `b3j` (the seat the run rests on is hidden or removed), `b3k` (a current seat at an odd port) and `b3l` (two resizes). It prints `B3` lines, asserts only its own set-up, and is no part of a row.
- **Line numbers on the cure**:
  - `release-10-1-3.spec.ts`: D-1 starts at `:536`, its last clause is `:578`, the scripted press at `:587`, the hover cell at `:612`, the press cells at `:641` and the stop cell at `:672`.
  - `release-10-1-2.spec.ts`: the capture starts at `:542`, the resting cells at `:633`, the two resizes at `:657` and the hidden seat at `:673`.
  - `release-11-1-1.spec.ts`: the glass cell starts at `:235` and the plain Select cell at `:316`.

## `release-10-1-3.spec.ts:545`: D-1, the touch swipe, then focus or hover

### Cause 1, the set-up (ruled): a run whose seats all show pans a vertical swipe

`src/components/dock/styles/run.css:533-535` gives `.glass-dock:is([data-run-fits], [data-run="plain"]) .dock-run` `touch-action: pan-x pan-y`. It came with `45843612b` (in every tag from v11.1.2), atlas's GL-16, placed in 11.1.2, and `data-run-fits` is written at `dockMorphMeasure.ts:611`. fourier's five-seat scene fits at 390, so the test's vertical swipe is the engine's pan and ends in `pointercancel`. Round 1 read this and both critics confirmed it.

**Row 1** (`rows/1-touch-swipe-on-a-long-run.patch`, unchanged from round 2):
- The harness's edge-anchor scene takes `?seats=N`.
- The D-1 cells open `&seats=4` and assert that the open run computes `touch-action: pan-x`.
- Every other clause is kept, the last one as written, and the comment gives the 11.1.2 rule.

### Cause 2, the last clause (glass): the open drops the folded face's focus, and the dock reads its own drop as focus leaving it

- **The drop**. Escape folds the dock, and the collapse's hand-off (`GlassDock.vue:584-620`) puts focus on the folded face, the summary. A hover then opens the dock, and the patch that opens it writes `inert` on the summary (`GlassDock.vue:843`). Chromium drops the focus to `<body>` in that patch, and its `focusout` has no related target. The collapse hands its focus over; the expand had no hand-off.
- **The misreading**. `onFocusOut` (`useDockState.ts:1043-1063`) sees focus leave a dock in its hover state with no related target and calls `scheduleCollapse()`. The wait is `dockLinger`, at least 400 ms. At the timer, `pointerRests()` holds the dock only where `(hover: hover)` matches. This touch cell reads `hover: false`, so the dock folds.

**Row 2** (`rows/2-the-open-hands-focus-to-the-run.patch`), `GlassDock.vue` and one export in `useDockState.ts`:

- **The drop is the dock's own move.** The root's `focusout` goes through `onRootFocusOut`. A `focusout` from the summary with no related target while the dock opens does not reach `onFocusOut`; every other `focusout` does, as before. Plant `p2c` (the root bound to `onFocusOut` again) turns the D-1 hover cell and `:612` red in Chromium. In 2287 it does not bite: WebKit drops the focus later, after the hand-off has taken it, so its `focusout` names the seat.
- **The hand-off follows a key, not a press.** A pre-flush watcher on the expand edge reads whether the summary holds focus and whether the reader's last press was a key (`keyedLast()`, glass's keyboard record: a keydown sets it, and any pointer's press clears it). Escape is a key, and a hover is no press, so a hover after Escape hands focus on. A click or a tap clears the record before the open, so the focus the press found on the summary drops as on the base. Plant `p2d` (the watcher returns at once) turns `:612` and `:672` red in Chromium and 2287.
- **The target is a seat the open shows.** Once the face is live, the watcher runs `syncRoving()` and hands focus, through `handFocus`, to the tab stop (`:is(FOCUSABLE_SELECTOR):not([tabindex="-1"])`). With no seat focused, the stop is the `aria-current` seat or the first, the seat the open has just brought into view (`centreCurrent`), so the run does not travel. Before, the stop was the last seat the arrow keys reached, and focusing it glided the run there.
- **Focus already placed is left where it is.** Enter and Tab on the summary hand focus to the first seat themselves (`onSummaryKeydown`, `onSummaryFocusIn`), and keyframes' scene dock focuses its own trigger. Their continuations run first on the same flush, and the watcher then sees focus moved and stops.

**The witnesses**:
- **The original last clause**, `:578`: red on the base in Chromium (4 of 4 projects), green on the cure. The D-1 swipe cells skip in WebKit by their own line (a CDP touch sequence).
- **`:612`**, "after Escape a hover expands the dock, which keeps focus and stays open": the D-1 sequence without the swipe, in every engine. Red on the base (the dock folded 0.4 s after the hover) in Chromium, 2287 and 2370, light and dark with Reduce Motion. Green on the cure.
- **`:641`**, "after Escape a click/tap on the folded face opens the dock and moves no focus into it". Green on the base (focus on `BODY`) and on the cure. Red with plant `p2a` in Chromium (4 of 4) and 2287 (2 of 2).
- **`:672`**, "after the keys move the run's stop, Escape, then a hover, the run takes focus where it opens". With `&seats=8`, the arrow keys carry the run to 366 (422 in `coarse-touch`), Escape folds it, a hover opens it. The cell reads the run's offset in every frame from the first that shows it open and asserts it moves at most 1 px, then that focus is on a seat inside the port. Red on the base at "the hover expanded the dock", red with plant `p2b` at "the run kept its offset after the open" (0 to 422 over about 27 frames in Chromium and in 2287), green on the cure.

The readings agree (`b3a` to `b3d`, Chromium four projects, 2287 and 2370, light and dark with Reduce Motion):
- after the hover, focus is on "View layers" and the run reads offset 0 in every frame;
- after a click or a tap, focus is on `BODY`, as on the base;
- Enter after Escape still ends on "View layers";
- when the pointer leaves, the dock folds and focus returns to "Expand dock".

## `release-10-1-2.spec.ts:591`: O-101, a capture keeps a scrolled run's scroll position

- **The mechanism** (round 1's `DIAG591BARE2`, the round-1 critic's `crit2`):
  - At 390 the port is 374 px with `scroll-snap-align: center`. Seats 0 to 3 cannot be centred and share position 0.
  - Widening seat 2 by 40 px lifts seat 3 off 0. WebKit 2287 (625.1.16) keeps the rest's place among the distinct snap positions, so seat 9 is centred where seat 10 was: 317 to 309.
  - Chromium and WebKit 2370 (627.1.2) keep the seat: 317 to 357. A bare snap scroller does the same, so the engine's re-snap is the mechanism.
- **Where glass comes in**: `57e24e864` (v11.2.2) centred the rest and made the shared position. On the same test in 2287, v11.2.1 passes and v11.2.2 fails (the round-1 critic's readings). glass's hold (`useDockRun.ts:588-596`) did not cover this case:
  - it returned for a run with no current seat and for a run the reader moved off its current seat;
  - it ran only when the run's box, the current seat's box or the measure's reading changed.
- **At the end, in every engine**: a run resting at its far end has its last seats sharing the end's snap position. When one of them widens, each engine keeps the first of that group, which can now be centred, and the run is left short of the new end: 586 to 605 against 626 at 390 in Chromium, 2287 and 2370 (the round-2 critic's `C3B`, and `:633` below).

**Row 3** (`rows/3-a-resting-run-keeps-its-seat.patch`), `useDockRun.ts`:

| Part | What it does | Plant, and where it bites |
| --- | --- | --- |
| The rest record (`readRest`) | 120 ms after the run's last scroll, the seat whose snap position lies within a pixel of the offset, with that position (`restAt`). At the start, where seats share a position, the first of them; at the far end, the last (`lastSeatOf`), whose position is the end | `p3a` (within half a pixel): the capture at 393 in 2287, 308 against 316. `p3b` (the first of the end's group): `:633` "its last seat widens" in Chromium (605 against 626, 1472 against 1496) and 2287 |
| A scroll that leaves the run on its seat keeps the record | The hold's own write, or an engine that kept the seat, scrolls the run onto the seat it rests on; the record stays and `restAt` follows. Any other scroll that does not move the seat is travel, and the record is read again once the run is still | `p3d` (every such scroll read as travel): `:657` in 2287, seat 10 to 11 |
| The re-snap | A scroll that moves the run because the seat moved under it is the engine's re-snap after a layout change, and the hold answers it at once. 2287 can deliver that scroll before the ResizeObserver | `p3f` (no re-snap branch): the capture at 390, 393 and 1440 and the four end cells in 2287 |
| The hold | Keeps the seat the run rests on, or, until the run has rested since it last travelled, its current seat unless the reader moved it off. A seat the run can no longer rest on (hidden, removed) is dropped from the record (`restingSeat`, `restsOn`) | `p3e` (a hidden seat still read): `:673` in Chromium and 2287, the run thrown to 0 |
| The seat watch | The run's ResizeObserver observes every seat, and the current seat wherever it stands, so the hold writes before the frame paints | `p3c` (only the current seat observed): the frames clause of the end cells in Chromium, one frame painted at the engine's re-snap |

**The witnesses**:
- **The capture `:542`**, its clauses unchanged, now at 390, 393 and 1440. 393 gives the port an odd width, so each seat's snap position falls on a half pixel. Red on the base in 2287 (309 against 317, 308 against 316, 312 against 320, light and dark with Reduce Motion). Green on the cure in 2287, 2370 and Chromium.
- **The resting cells `:633`**, at 390 and 1440, each asserting the final rest and that every frame after the resize shows it:
  - "on its current seat": red on the base in 2287 (seat 10 to 9, 21 to 20);
  - "on its end": red on the base in 2287 (597 against 626, 1464 against 1496);
  - "on its end as its last seat widens": red on the base in Chromium (605 against 626, 1472 against 1496; `coarse-touch` 671 against 702, 1706 against 1732), 2287 and 2370.
  - All green on the cure in every engine.
- **`:657`**, two resizes a beat apart: seat 2 widens, then narrows again three frames later. Green on the base, where 2287's two re-snaps by place cancel out, and on the cure. Red with `p3d`.
- **`:673`**, the seat the run rests on is hidden: green on the base and the cure, red with `p3e`.

The readings agree (`b3e` to `b3k`, 2287 and 2370, light and dark with Reduce Motion, and Chromium):
- 45 px and 44.3 px seats at device pixel ratio 1 and 2 keep their seat;
- viewports 390, 391, 393, 375 and 414 keep their seat;
- seat 19 or seat 17 widening at the end reaches the new end (626; 702 in `coarse-touch`) in the first frame after paint;
- an eased width keeps its seat;
- a hidden or removed seat leaves the run where it rested (317; 307 in `coarse-touch`).

### A behaviour change the hold brings, named

- **A run the page scrolled off its current seat keeps the seat it was left on through a port resize** (`b3g`, viewport 390 to 420). On the base the current seat came back (173 to 350, seat 7 to 10, in Chromium; 151 to 396 in `coarse-touch`). On the cure the run keeps seat 7 (158), in Chromium, 2287 and 2370.
- **A seat that widens under it keeps seat 7 on both**: on the base in Chromium and on the cure in every engine (173 to 213).
- The base header's law said the current seat holds the centre through a resize, and that a run the reader moved keeps its offset. The rewritten header says that a run resting on another seat, or with no current seat, holds the seat it rests on.
- No consumer writes a dock run's scroll at origin/master (the round-2 critic's `git grep` for `scrollLeft =`, `scrollTo(` and `scrollBy(` near a dock run in value.js, keyframes, fourier, daraksha and atlas).

## Row 4: the phone Select's plate (the 2026-12-21 16:46 booking)

**Row 4** (`rows/4-the-phone-selects-firm-plate.patch`) changes tests and comments only:
- **The gate clause**: `release-11-1-1.spec.ts` reads `data-plate` with the plate and asserts it for both Selects (`expectFirm`: `data-plate="firm"` and a fill alpha of 0.75 or more):
  - the dock's Select (`x-select`), in the existing glass cell `:235`, light and dark;
  - the plain five-option Select (`x-plain-select`), in a new cell `:316`, light and dark.
  - Both are phone cells, so they run in `chromium-phone` and `webkit-phone`, in the gate's first part.
- **The two comments**:
  - `SelectContent.vue`: the count is held until the list opens again, and the width is followed while the list is open and held through its exit (`useSheetWidth`), so a list leaves in the form and on the plate it wore as it closed.
  - `sheet-width.ts`: the query is listened to while the overlay is open and followed then, and a surface leaves in the form it closed in.

**Readings**:
- On `e107a8169`'s Select files the clause fails for both Selects in Chromium, 2287 and 2370: `data-plate` null, alpha 0.22 light and 0.26 dark, against firm.
- On the cure and on the gate tree it passes, 7 of 7 phone glass cells in each engine: firm, 0.804 light and 0.816 dark, `blur(22px)`.
- The dock's Select in WebKit, which the gate did not fail on `e107a8169`, now fails there.

## Readings

All on `380ec2b57`. Chromium: `chromium-headless-new`, `coarse-touch` and their dark, Reduce Motion copies. WebKit: `webkit` and `webkit-dark-reduce`, by `executablePath`. Every listed failure is at the clause named above, and no other cell failed.

| Run | Chromium, 4 projects | WebKit 2287 | WebKit 2370 |
| --- | --- | --- | --- |
| Base `src` with the cure's tests (`base`, then `base2` for the final scroll cells) | `:578` D-1 hover, `:612`, `:672` and `:633` "its last seat widens": 20 fail, every other witness passes (`base.chromium.txt`); final scroll cells: only the last-seat cells fail, 8 (`base2.chromium.txt`) | 22 fail: the capture at three widths, the three resting cells at both widths, `:612`, `:672`; `:657` and `:673` pass (`base.webkit.txt`, `plants-gate.webkit.txt`) | 8 fail: the last-seat cells, `:612`, `:672` (`base.webkit.txt`) |
| Cure (`cure`) | 164 of 164, witnesses and readings (`cure.chromium.txt`) | 78 pass, 4 skip (the D-1 swipe cells) (`cure.webkit.txt`) | 78 pass, 4 skip |
| Gate: `cure.patch` on a fresh archive of the newest head (`gate`) | 72 of 72 witnesses (`gate.chromium.txt`) | 32 pass, 4 skip (`plants-gate.webkit.txt`) | 32 pass, 4 skip |
| Row 4 on `e107a8169`'s Select files / on the gate | 4 fail / 7 of 7 (`chromium-phone`) | 3 fail / 7 of 7 (`webkit-phone`) | 3 fail / 7 of 7 |

The cure runs read `:657` in its first form (seat 2, then seat 1); the gate and the base's final scroll cells read its final form (seat 2, then seat 2 again), and the plants from `p3b` on read it too. Row 4's base reading is `e107a8169`'s Select files, since the base `src` already has the firm plate.

**Plants** (each applied alone to the cure; Chromium in `chromium-headless-new` and `coarse-touch`, WebKit 2287 in `webkit`; `plants.chromium.txt`, `plants-gate.webkit.txt`):

| Plant | Chromium | 2287 |
| --- | --- | --- |
| `p2a` the hand-off reads `:focus-visible` | `:641` click and tap red, 4 | `:641` red, 2 |
| `p2b` no re-read of the stop | `:672` red, 2 (0 to 422) | `:672` red (0 to 422) |
| `p2c` the root's `focusout` straight to `onFocusOut` | D-1 hover and `:612` red, 4 | passes (WebKit's drop names the seat) |
| `p2d` no hand-off | `:612` and `:672` red, 4 | red, 2 |
| `p3a` the rest within half a pixel | passes | the capture at 393 red |
| `p3b` the first seat of the end's group | the last-seat cells red, 4 | red, 2 |
| `p3c` only the current seat observed | the last-seat cells red at the frames clause, 4 | passes |
| `p3d` every scroll off the record read as travel | passes | `:657` red (seat 10 to 11) |
| `p3e` a hidden seat still read | `:673` red, 2 (317 to 0) | red (317 to 0) |
| `p3f` no re-snap branch | passes | 7 red: the capture at three widths, the four end cells |

**What else the cure reaches** (`b3-cure`):
- **Unit tests**: `vitest run tests/components/custom/dock`, the two dock tests under `tests/components/ui/slider` and `tests/components/select`, `--maxWorkers=2`: 53 files, 491 pass, 1 expected fail and 1 skip as written (`vitest-dock.cure.txt`).
- **The dock's browser tests**, one file at a time (`run-centre`, `run-press`, `dock-host`): 63 of 63 (`vitest-dock-browser.cure.txt`).
- **The dock specs** in `chromium-headless-new`: all of `release-10-1-1` to `release-10-1-5`, and the cells of `release-11-0-1`, `release-11-0-2` and `release-11-1-1` whose title names a dock (`regress.cure.txt`):
  - 17 failures. They are round 2's 17 by file, line and title, and round 2 read each of them failing on the base `src` at the same clause (`build2/logs/regress.base.txt`):
    - `release-10-1-1.spec.ts:223` twice;
    - fourteen in `release-10-1-5.spec.ts`;
    - `release-11-0-2.spec.ts:758`.
  - None reads focus after an open or a run's offset.
- **Typecheck** on the gate tree: `vue-tsc --noEmit -p tsconfig.src.json` and `vue-tsc --noEmit` pass.

## Consumers

Each read from its origin/master with `git grep` and `git show`, nothing checked out.

| Site | origin/master | glass |
| --- | --- | --- |
| value.js | `b447e4304` | 11.1.0 |
| keyframes | `fae4b7c4` | 11.1.0 |
| fourier | `8fa4188` | 11.1.0 |
| daraksha | `33b37e7` | 11.1.4 |
| atlas | `~/Programming/atlas` `e46ec711` | `^6.0.0` |
| sci-report | `bbcbd503d` | 7.0.0, and atlas's docs |
| Home Assistant | `a820751bb` | none, only in docs |
| gaggle | `648b2b05` | none |

The live atlas line `~/Programming/.u-build/lv-atlas` does not exist on this Mac. No site is on 11.4.x yet, so each sees these cures when it next moves.

- **The hand-off** reaches a dock whose folded face is a disclosure (`#collapsed` authored, no persistent face), and only after a key folded it:
  - value.js's shell dock: the Home seat is `aria-current` on the home page.
  - keyframes' chrome dock and transport dock. The chrome dock's `onCollapsedFocus` expands the dock on a visible focus of its Scene control and focuses its scene trigger after a tick. That continuation is registered before glass's, so glass sees focus placed and stops. The drop of the Scene control's focus is now passed over, where the base scheduled a wait that the trigger's keyboard focus cancelled at once. By the code, nothing a reader sees changes there. I did not read it on a keyframes scene.
  - fourier's app dock and its press dock (`expand-on="press"`, where hover opens nothing). `f-1105-dock-collapse.spec.ts` presses Escape, then Enter, and expects Home focused: Enter places focus first, so that holds.
  - daraksha's site dock. Its `busy()` reads focus inside the dock only after a key other than Escape. `e2e/dock.spec.ts` presses Escape and then moves the pointer over seats only for a tooltip read.
  - atlas's dock has a persistent face and no `#collapsed`, so no hand-off happens there.
- **A press** after Escape moves no focus, as on the base, on every site.
- **The hold** reaches every scrolling run:
  - fourier's app dock glides its seats' widths, and a resting run now keeps its seat through them in WebKit. Its `dock-theme-press` and `dock-open-width` specs expect the run at its start, where the hold keeps it.
  - A run at its end now stays there when one of its last seats widens, in Chrome too.
  - atlas's vertical run is held on its own axis (`scrollTop`).
- **No public name changes**: `useDockRun`'s and `GlassDock`'s exports are as they were. `keyedLast` is a module export of `useDockState.ts` that `GlassDock.vue` imports beside `handFocus`. It is not in the package's entry points.

## How 11.4.1 takes them over v11.4.0

1. v11.4.0 is tagged on `380ec2b57`, the commit the gate read. Cut `release/11.4.1` from the tag; the ten files the rows touch are the same there.
2. Apply the rows in order with `git apply --3way`, one commit each:
   - row 1: `test(dock): the swipe-then-focus cells swipe a long run, which refuses a vertical pan`;
   - row 2: `fix(dock): a hover after Escape hands the folded face's focus to the seat the open shows, and keeps the dock open`;
   - row 3: `fix(dock): a resting run keeps the seat it rests on, or its end, when any seat changes length`;
   - row 4: `test(exits): both phone Selects open on the firm plate; the width is followed while a list is open`.
3. Rows 2 and 3 change `src`, so the pack grows. The bundle ratchet takes a rebind measured by `npm pack` after the build of the committed tree, as each release does.
4. Add the CHANGELOG entry below. MIGRATION.md needs no line: nothing is removed or renamed, and no default a site sets changes.
5. Read the witnesses on the branch. Run `chromium-headless-new` and `coarse-touch` through `tests-visual/playwright.config.ts`, and `webkit` through `webkit-2287.config.ts` under `guarded --exclusive webkit`, on `release-10-1-3.spec.ts` and `release-10-1-2.spec.ts` with `-g "after a clickless, cancel-less|a focus after a clickless touch press|after Escape a|after the keys move|a capture keeps a scrolled run|a resize keeps a run|a run keeps its"`. Run 2370 through a wrapper like `build3/b3.config.ts` with `WK_BUILD=2370`. Run the exits gate's first part, which holds row 4's cells. The commands are at the head of each log in `build3/logs/`.
6. **The dock redesign (12.0.0)** takes the same rows. Rows 1 and 2 passed `git apply --check` on `bl/dock/wi8` at `3645942f2` in round 2, and row 3 was a hand port there. I did not check this round's rows on the dock branch.

## The gate

- **The newest head**: release/11.4.0 read at 19:54:28 and again at 20:22:53, still `380ec2b57`. A fresh `git archive` without `docs/`, its own git root, in `trees/b3-gate`.
- **The patch**: `cure.patch` passed `git apply --check`, then applied with `--3way`, every file clean. A later edit (the two-resize cell narrows seat 2 again) moved the gate tree to the final `cure.patch` byte for byte.
- **The rows**: each passes `--check` alone on the base, and rows 1 to 4 applied in order equal `cure.patch`.
- **Typecheck**: `vue-tsc --noEmit -p tsconfig.src.json` and `vue-tsc --noEmit` pass.
- **The two tests and every witness**: Chromium 72 of 72 in four projects (20:18 to 20:22); WebKit 2287 and 2370 each 32 pass and 4 skip in `webkit` and `webkit-dark-reduce` (20:13 to 20:16); row 4's phone cells 7 of 7 in `chromium-phone` and in `webkit-phone` on 2287 and 2370.

## CHANGELOG

For 11.4.1, by what a site sees:

```markdown
## 11.4.1

A patch on 11.4.0. Nothing is removed or renamed.

### GlassDock

- **A dock that a hover opens after Escape keeps the keyboard's place.** Escape folds a
  dock and leaves focus on its folded face. A hover that then opened the dock dropped that
  focus to the page, and on a device whose main pointer can't hover, the dock read the drop
  as focus leaving it and folded again 0.4 s later. Now the open run takes the focus on the
  seat the open shows (the current seat, or the first), so the run doesn't move, and the
  dock stays open until the pointer leaves it. A click or a tap that opens the dock moves no
  focus into it, as before, and Enter and Tab on the folded face still put focus on the
  first seat.
- **A scrolling run keeps the seat it rests on when a seat changes width.** Since 11.2.2 a
  run rests its seat centred, and its first seats, which can't be centred, share the run's
  start. An engine that re-snaps by place rather than by seat (Playwright's older WebKit,
  and most likely Safari 26) then moved the whole run by a seat in one frame when a seat
  near the start changed width. In every engine, a run resting at its end was left short of
  the end when one of its last seats widened. The run now keeps its seat, or its end, in
  every engine, from the frame the change paints. A run your page scrolled away from its
  current seat keeps the seat it was left on, where a resize of the run used to bring the
  current seat back.
```

Row 4 changes only tests and comments, so it has no line.

## SITES.md

Rewritten (`SITES.md`), since rows 2 and 3 change what a site sees.

## Runs, refusals and disk

- **Every run went through `~/.claude/guard/guarded`**: the browser runs with `--cpu-cores 0`, WebKit under `--exclusive webkit`, and the typechecks under `--light`. Each heavy run also held this seat's lock, so no two ran at once.
- **The order** (clock times from `date` and the logs' heads):
  - 18:41 to 18:50: the trees, the first form of rows 2 and 3, and its typecheck;
  - 18:50 to 18:54 and 18:57 to 19:00: Chromium on the cure (`cure1`, `cure2`). `cure1` showed one painted frame at 605 before 626 in the end case with the seat watch removed, so the seat watch went back, with its frames clause;
  - 19:00: the first WebKit call queued. It waited for the lock until 19:26, behind other sessions' runs, and ran 19:26 to 19:34;
  - 19:00 to 19:21: Chromium on the base, the cure and the plants; 19:23 to 19:25: row 4 in Chromium; 19:25 to 19:35: the unit and browser tests;
  - 19:35: the second WebKit call queued. It waited until 19:53 and ran to 20:03 (the base, and row 4);
  - 19:36 to 20:09: the regression set, spec by spec;
  - 19:55: the third WebKit call queued. It ran 20:11 to 20:19 (the plants, the gate, the final scroll cells on the base);
  - 20:09 to 20:11: the final scroll cells on the base in Chromium; 20:18 to 20:22: the Chromium gate.
- **The two-resize cell changed during the third WebKit call.** The cell first widened seat 2 and then seat 1. Its second resize changes no shared position, so it could not bite `p3d`. At 20:11, while the third call ran its first plants, the cell was changed to narrow seat 2 again in every tree. `p2a` to `p3a` ran on the earlier file, which none of their cells reads. `p3b` onward, the gate and the base's final scroll cells ran on the final one.
- **Nothing was refused or stopped.** The guard printed its zone ARMED warning on every run, a warning only. The zone read 16.68 million elements at 18:38 and 17.09 million at 19:21 (`~/.claude/guard/log/zone.log`), under the guard's 20 million line. Disk: 97 GB free at 18:39, 96 GB at 19:22.
- **Trees**, each deleted after its last reading and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `b3-r4red`, `b3-plant`, `b3-base`, `b3-cure` and `b3-gate`, then the empty `trees/`. The release worktree's `node_modules` was only linked.
- **Git**: nothing in the main checkout was checked out, built, staged or committed. Its branches and tags were read with `git -C ... log`, `show`, `rev-parse` and `archive`. Each tree's own git took the commits its readings needed.

## Files

- `cure.patch`: rows 1 to 4, for `git apply` at the repository root.
- `rows/1-touch-swipe-on-a-long-run.patch`, `rows/2-the-open-hands-focus-to-the-run.patch`, `rows/3-a-resting-run-keeps-its-seat.patch`, `rows/4-the-phone-selects-firm-plate.patch`.
- `SITES.md`.
- `build3/`:
  - the wrappers (`b3.config.ts`, `r4.config.ts`, `vite.b3.config.ts`) and the readings spec (`zz-b3-1141.spec.ts`);
  - the run scripts (`leg.sh`, `plants.sh`, `r4leg.sh`, `regress.sh`, `wk-cure.sh`, `wk-base.sh`, `wk-plants-gate.sh`) and the plants (`plants/`);
  - `fails.py`, which prints a report's failures;
  - `tests-only.diff`, the first form of the cure's tests, superseded on the base tree at 20:03;
  - copies of the rows and `cure.patch`, and `logs/`.
- Round 2's `build2/`, round 1's `diag/`, `plants/` and `logs/`, and the critics' `critic/` and `critic2/`, are kept as they were.
