# Surfaces lane, round 2 (build seat, claude-opus-5-5)

Brief B4 (`driver/RELEASE-TRAIN.md` §5) as amended by §8 and by every item of `RELEASE-TRAIN-CHECK.md` round 2 that names B4: L6's reads and L10's row 202. The round ran in two passes.

- **The first pass** (from 01:40 until the login lapse; its records were banked at 03:54, on `1520836d4`) cured the round 1 critic's five blocking items (`critique.md`) at their roots, took its should-fix items, added row 202's red, built LF-2 and placed the rest of L6. Its record is kept whole in `r2a/ROOT.md`, `r2a/LANDING.md` and `r2a/SITES.md`, its patches in `readings/r2/r2a-patches/`, its readings in `readings/r2/`.
- **The second pass** (from 04:00) took the orchestrator's four changes: row 203's spring back wins over MB-08's hold, so name the order with MB-08; re-cut every row over the moved head; make row 85's witness Home Assistant's real nesting, its third close a cell, and read WebKit's focus return; route 64c with LF-9 and read LF-9. Its readings are in `readings/r3/`.

This record is the second pass's. Where a row's cure did not change, it names what the second pass read and points to `r2a/ROOT.md` for the first pass's readings and to `r1/ROOT.md` for round 1's.

## The base and the trees

- release/11.2.0's log was read at 04:00 and again at 04:32. Its head is `b3939cbb8` ("fix(sheet): a wheel on a sheet no longer scrolls the page behind it"), five commits past the first pass's `1520836d4`: phone-register's `c454c056f` (a bottom sheet's leading header shares the close button's row), `a40a378e9` (`useRootScrollLock`) and `11c92fbc3` (captions and small controls at 14 px on touch); sheet-rows' `121063eec` (a control in a detented sheet's header takes its press) and `b3939cbb8`. MB-08 is not landed.
- `trees/b3`: a git archive of `b3939cbb8` without `docs/`, its own git root, node_modules a symlink to the main checkout. Each row was re-cut in its own tree on that archive (`scripts/recut3.sh`: the first pass's patch applied plain, or three-way against the old base's blobs) and cut again by `scripts/cut3.sh`.
- **What the head changed under the rows.**
  - Row 85 met the landed wheel listener in `SheetContent.vue`: `@wheel="keepWheel"` stays, and row 85's two outside handlers follow it (`scripts/resolve3.py`).
  - Row 68 met the same block: the landed wheel comment and listener stay, and row 68's gap comment replaces the old one (`resolve3.py`).
  - Row 167 applied, but sheet-rows' landed header test (`sheet-detents.test.ts`, "a press on the header's bare surface is the sheet's drag") read the pointer capture at the press. Under row 167 a press is armed and becomes the drag past 6 px, so the test now moves the press 10 px before it reads the capture, and reads that nothing is captured before the move. Its guard for a control in the header (`onControl`) runs first in the armed press, as it did in the press.
  - Rows 203, 71, 64c, 65, 67, 218, 86 and LF-2 applied plain; their lines are the first pass's.
- Every patch applies to `b3939cbb8` alone, and all eleven apply stacked in LANDING's order (`readings/r3/stack3-final.txt`). The stack rebuilt from the final patch files matches the tree the cells read (`trees/st3`) file for file in `src/` and `tests/`.
- **The over cuts are gone.** The first pass cut rows 85, 68 and 167 over sheet-rows' `cure.patch` for G-HS-3 and G-HF-SCROLL-1, which have now landed, so the plain re-cuts carry those resolutions. Row 203's over cut was built on MB-08's hold, which the ruling drops. MB-08 is cut over row 203 instead ("Row 203 and MB-08" below). Copies of the four old over cuts are in `readings/r2/r2a-patches/`.

## How it was read

- Cells, copied into each tree by `run3.sh` and run through `guarded` with `--workers=1`, one browser, the tree's own Vite cache and port, and the seat lock inside the guard:
  - `harness/r3.ts` and `harness/r3.spec.ts` (new this pass): Home Assistant's nesting.
  - `harness/r2.ts` and `r2.spec.ts` (the first pass's), round 1's four specs, and the critic's `critic-r1/c1.spec.ts`.
- Projects (`harness/r2.config.ts`): Chromium headless at 390 × 844 with touch and at 1440 × 900 with a mouse; Playwright WebKit 2287 at both forms under `guarded --exclusive webkit`, queued one run at a time behind the machine's WebKit lock (`scripts/qwk4.sh`, then `scripts/q6.sh`). The Chromium runs were queued the same way (`scripts/qcr4.sh`).
- Units: vitest `--maxWorkers=2` through `guarded --light` (`run-unit3.sh`, `scripts/light3.sh`, `scripts/rowunits3.sh`).
- `scripts/sum3.py` prints each run's readings a line each; `scripts/fails3.sh` lists each run's failed cells.

## Row 85: the sheet stays in the accessibility tree inside Home Assistant's nesting

The first pass's cure (`r2a/ROOT.md`, "Row 85"): inside a shadow root, reka's own hide cannot reach the plate, so glass tells reka the content is not modal there and hides the page itself, at each shadow level up to `body`, keeping the plate, every live region and `script`, and their ancestors, as aria-hidden does. This pass read it against Home Assistant's own nesting and added one thing: the close's focus handoff reads focus through shadow roots.

### What Home Assistant saw

Its live check of 2026-12-04, on 11.1.3 (`hassio-config/docs/restart/apotheosis/safety/witness/UI-TITLE-CHECK/l15-2/probe/`, read with `cat`):
- `where-chromium-390-light.json`: body holds `home-assistant`, eleven `script`s and `action-handler`. Each open hides `home-assistant` and `action-handler` with aria-hidden's marker, and logs "aria-hidden div in not contained inside body. Doing nothing". The sheet's host chain is `glass-home`, `hui-grid-section`, `hui-sections-view`, `hui-root`, `ha-panel-lovelace`, `home-assistant-main`, `home-assistant`. Closes 1 and 2 leave nothing. Open 3 hides both without the marker, and close 3 leaves `aria-hidden="true"` on both.
- `focus-webkit-390-light-glass-ha.*.json`, three bundles: the room ("office") sheet's Escape moves focus from the title to `body` at 36 to 38 ms, and it stays there, the opener still in the page. The house sheet's moves to `body` at 28 to 30 ms and to its opener at about 496 ms.

### The cause, open

aria-hidden 1.2.6 finds the target's place under `body` by unwrapping one shadow host (`correctTargets`). Seven roots down, the host it reaches is itself in a shadow root, so it logs "not contained" and keeps nothing. It then hides every child of `body`, `home-assistant` with the sheet inside it. On the base, glass leaves reka's modal hide on for a plate in a shadow root, which is that call.

### The third close: a reading of the source, not reproduced

- aria-hidden's undo is not idempotent: each call decrements the element's counter, its marker count and `lockCount`, and the maps reset only when `lockCount` reaches 0 (`aria-hidden/dist/es2015/index.js`, lines 88 to 113). Traced by hand, two undos per open give exactly Home Assistant's steps. After the first close `lockCount` is −1, so the maps no longer reset, and both counts go negative after the second. At open 3 the counter returns to 0 and the marker count does not reach 1, so the attribute is set without the marker, and close 3 takes the counter to −1, so the attribute stays.
- reka 2.10.1's `useHideOthers` keeps `undo` after its watch calls it (`dist/shared/useHideOthers.js`): a target that goes away while the content is mounted, then the unmount, undoes twice. With `unmountOnHide` on, reka's default, `DialogContentModal`'s `present` stays true while it is mounted (`Dialog/DialogContent.js:53`), so the target only goes away if the content's element does.
- Which of Home Assistant's steps takes the element away while the plate is mounted was not found. The nesting cell below runs Home Assistant's open and close (`tiles/sheet.ts`, `tiles/world.ts` at its live master `8d76c2d6e`: the world mounts the sheet with its modal Dialog open, a way out sets `open` false, and at close-auto-focus the host focuses its opener and clears the world's sheet). Three cycles leave nothing hidden on the base (`b3939cbb8`), in Chromium and WebKit at 390 and 1440, and on 11.1.3 (`trees/v1113`, built for this reading and deleted after; `v1113-chromium-phone-r3.log`) in Chromium at 390.
- On the cure, reka's hide does not run for a plate in a shadow root, so whichever step undoes twice, it undoes nothing of aria-hidden's there. Glass's own undo empties its list as it releases (`hidden.splice(0)`), so a second call releases nothing. In the regular page reka's hide still runs; three closes there leave nothing in the cell on both trees.

### The witness: Home Assistant's nesting

`harness/r3.ts`. Body holds `home-assistant`, three `script`s and `action-handler`. Below `home-assistant` are seven open shadow roots in Home Assistant's chain, each level holding a "Beside n" button beside the next. The innermost holds the kit box: `.glass-root` with the tile (an `h1` holding `<span aria-live>` with the headline's button inside, a room row with its go button, a Lights button), then `.glass-layer`, with a ConfigProvider teleporting into the layer. The page's stylesheets are copied into the card's root, so the plate there is styled as in the page. At 390 the sheet is a bottom SheetContent on rungs 0.55 and 1, opaque. Above 600 px it is a DialogContent. `light=1` builds the same tree with no shadow roots.

"r3 nest" (`r3.spec.ts`), five variants: seven roots; seven roots, dark; seven roots under Reduce Motion; no shadow roots; no shadow roots under Reduce Motion. Each opens and closes the house sheet three times in one page. While open it reads the dialog by role, its "Home" heading, its ARIA snapshot's length, body's children's `aria-hidden` and marker, anything hidden on the host chain, the headline, Lights, the seven Beside buttons, and aria-hidden's console errors. After each close it reads body and the chain again.

| | the cure (`st3`), seven roots | the base (`b3`), seven roots | both, no shadow roots |
| --- | --- | --- | --- |
| dialog by role, heading | 1, 1 | 0, 0 | 1, 1 |
| ARIA snapshot | 153 characters (125 at 1440) | empty | 153 |
| `home-assistant` | in the tree | hidden, with the marker | in the tree |
| `action-handler` | hidden (glass's hide, no marker) | hidden, with the marker | hidden, with the marker |
| the headline's live region | readable | hidden | readable |
| Lights, the seven Beside buttons | hidden | hidden | hidden |
| aria-hidden's errors per open | 0 | 1 | 0 |
| after each of three closes | nothing hidden | nothing hidden | nothing hidden |

Read in Chromium and WebKit at 390 and 1440 on both trees (`st3-*.log`, `b3-*.log`), every variant the same in light, dark and under Reduce Motion.

### The unit witness

`tests/components/dialog/dialog-shadow-hide.test.ts` (copy in `harness/`) gains Home Assistant's nesting. The same body, the seven-host chain with a sibling at each level, and the card's live headline beside a button. For a Dialog and a Sheet it runs three opens and closes. While open, `home-assistant` is in the tree, `action-handler` and every sibling are hidden, the card's live region is kept, and the button beside it is hidden. After each close nothing is hidden and nothing is logged. On the cure, 10 of 10 pass (`r85-unit.log`, and again on the final stack in `st3-final-unit.log`). On the base, 8 fail and 2 pass (the light-DOM cases) (`base-r85-unit.log`, trimmed). The case cannot be red on the third close on the base, since the base hides the dialog on the first open.

### Home Assistant's own test

`tests/frontend/unit/r15/sheet_shadow.test.ts` at Home Assistant's live master `8d76c2d6e` (the same as `a2c896719`) was run in an archive of its `frontend/` (`trees/ha`, deleted after). On the stack vitest reports "Expect test to fail", so its expected failure passes now. On the base it is the expected failure (`ha-test-st3.log`, `ha-test-b3.log`).

### Focus at the close

**Cause, glass's part.** At the close, glass hands focus from the closing plate to the trigger, since the plate stays mounted but inert for its exit, and an inert plate drops focus to `body`. The handoff checked `document.activeElement`, which inside a shadow root is the outermost host. With the plate seven roots down, glass read focus as already outside the plate and did not hand it over. Focus fell to `body` for the length of the exit, until the host's close-auto-focus at the unmount.

**Cure** (in `r85.patch`). `_shared/overlay/focus-return.ts` gains `focusedElement()`, the focused element through every open shadow root. DialogContent's and SheetContent's handoffs read it, so a plate in a shadow root hands focus to its trigger as the close starts.

"r3 focus", Escape from the open sheet, focus filmed per frame (`r3.spec.ts`). Four modes:
- **pass:** the house sheet, where the press hands the host its button.
- **drop:** the room sheet, where the host falls back to whatever held focus at the press.
- **trigger, two ways:** glass's own `DialogTrigger` on a Dialog that stays mounted, seven roots deep and in the regular page.

| mode | the cure, Chromium | the base, Chromium | the cure, WebKit | the base, WebKit |
| --- | --- | --- | --- | --- |
| pass | the opener at 5 ms (8 at 1440) | `body` at 18 ms, the opener at 403 (201 at 1440) | `body` at 32 ms, the opener at 402 | `body` at 27 ms, the opener at 398 |
| hand | the opener at 5 ms | `body` at 15 ms, the opener at 400 | the opener at 5 ms | `body` at 25 ms, the opener at 393 |
| drop | the opener at 8 ms | `body` at 15 ms, the opener at 399 | `body` at 35 ms, and it stays | `body` at 20 ms, and it stays |
| trigger, seven roots | the trigger at 8 ms | `body` at 16 ms, the trigger at 400 | the trigger at 5 ms | `body` at 27 ms, the trigger at 396 |
| trigger, regular page | the trigger at 6 ms | the trigger at 6 ms | the trigger at 20 ms | the trigger at 17 ms |

WebKit at 1440 on the cure gives the same shapes on the Dialog's shorter exit: pass, `body` at 25 ms and the opener at 226; hand, the opener at 6 ms; drop, `body`; the trigger at 7 ms (`st3-webkit-desktop.log`).

**WebKit, and whose it is.** A click in WebKit, as in Safari, does not focus a button. Reka takes the trigger from the focused element as the content mounts. Home Assistant mounts its sheet from a click with no `DialogTrigger`, so in WebKit glass has no trigger to hand focus to, and the inert plate drops it to `body`. The cell's WebKit steps match Home Assistant's live ones: the room sheet ends on `body` (Home Assistant's 36 to 38 ms, the cell's 35), and the house sheet reaches its opener at the unmount (Home Assistant's 496 ms, the cell's 402, on a shorter exit). Both are Home Assistant's to cure:
- The room row's `open` (`tiles/room_rows.ts`) calls `openSheet({ title, room })` without the button, so the world falls back to `focused()` at the press, which in Safari is nothing. `tiles/opens_row.ts` and `GlassHome.ts` hand theirs over.
- With the opener in hand, the host can focus it before it mounts the sheet. Glass then has the trigger from the start and hands focus to it as the close starts, in every engine. "r3 focus · the house sheet, its opener focused by the host at the press" (`hand=1`, the row "hand" in the table above) reads it. On the cure, focus goes to the opener at 5 ms in both engines, never to `body`. On the base it goes to `body` first in both, since the base's handoff cannot see focus inside the plate (`st3-*-q5.log`, `st3-webkit-phone-q6.log`, `b3-*-q5.log`, `b3-webkit-phone.log`). So the host's change needs glass's, and glass's is enough on its own in Chromium.

Glass's own trigger needs neither: seven roots deep and in the regular page, focus goes to it in WebKit without touching `body`.

### The leave

"r3 leave": the plate's top and opacity per frame from Escape, and the frame on which the host hears the close. At 390, on both trees and both variants, the sheet slides from its rung to 842.7 over about 390 ms, and the host's report comes on the frame the plate is gone (398 to 410 ms) in Chromium and WebKit. At 1440 the centred plate fades to 0 over about 195 ms, drifting 4 px. The cell's first form expected a slide there too, and failed on that alone (`st3-chromium-desktop.log`). It now accepts either exit, and on the rerun the plate fades out and the report comes on the frame it goes, 205 ms (`st3-chromium-desktop-rerun.log`). WebKit at 1440 on the cure: faded by 205 ms, the report at 221 on the frame it goes.

**Not run.** A screen reader. Home Assistant's own page: the cells are its nesting and its sheet's lifecycle, rebuilt; its cards and theme are not in them.

## Row 71: the region scrolls across the plate's padding box

The first pass's cure is unchanged (`r2a/ROOT.md`, "Row 71"). "r2 ring", read again on the head:

| | region overflow | content in region | ring vs pad, inline | ring vs pad, block end |
| --- | --- | --- | --- | --- |
| the cure, Chromium 390 | `hidden` / `auto` | 388 in 388 | 69.4 vs 112.6 | 66.7 vs 106.4 |
| the cure, Chromium 1440 | `hidden` / `auto` | 1438 in 1438 | 69.5 vs 113.4 | 66.7 vs 109.2 |
| the cure, WebKit 390 | `hidden` / `auto` | 388 in 388 | 69.6 vs 112.3 | 66.6 vs 106.7 |
| the cure, WebKit 1440 | `hidden` / `auto` | 1438 in 1438 | 70 vs 113.3 | 66.6 vs 109.1 |
| the base, Chromium 390 | no scroll container | 376 in 364 | 69.5 vs 113 | 66.8 vs 106.3 |

The bleeding row reaches 1 to 389 in a plate from 0 to 390 on both. The critic's "c1 ring" still fails in WebKit on every tree: WebKit on a Mac skips buttons on Tab, as Safari does, so focus never reaches the button. "r2 ring" presses Option+Tab there.

## Row 68: square corners and the home-bar pad on a flush plate only

Cure unchanged but for the re-cut above (`r2a/ROOT.md`, "Row 68"). Unit: 9 of 9 on its tree, 9 fail on the base (`r68-own-unit.log`, `base-r68-own-unit.log`). "r2 lift", eight sheets, Chromium and WebKit at 390 and 1440 on the stack: the four flush sheets carry `data-flush` and read `24 24 0 0` (bottom, with and without rungs), `0 0 24 24` (top) and `24 0 0 24` (right); the four set in from their edge read 24 at every corner with no `data-flush`. Base: 24 at every corner. "ha sheet · opens at its rung": the bottom corners 0 on the stack, 24 on the base.

**Not run.** The home-bar inset itself (a real phone). A page with a classic scrollbar.

## Row 64c and LF-9

**LF-9, read** (Home Assistant's ask, `hassio-config-worktrees/apx-ui-r11/docs/restart/apotheosis/tranches/T6/r12/asks/glass-ui-lf9-sheet-halo.md`, against 11.0.2). It asks for two things:
1. A stated behaviour for an engine without anchor positioning, for example the plate's own blur under `@supports not (anchor-name: --x)`. On 11.0.2 the plate's `none` stood in every engine, so without anchor positioning the sheet was a thin veil over an unblurred page.
2. A lighter tier for a tall sheet: a token for the halo's radius, or the halo bounded to the sheet's top band.

**On the head** the plate keeps its rung's blur in every engine beside the band, so a glass sheet samples the page twice where anchors work, and once, by its plate, where they do not. Row 64c takes the plate's blur away only under `@supports (anchor-name: --a)`. That is LF-9's first ask in the form LF-9 itself gives, and the critic's item 4. LF-9's second ask is a new token or a new shape for the band, so it belongs to a minor. It is not built here.

**Readings.** Unit 5 of 5 on its tree, the base 5 fail (`r64c-own-unit.log`, `base-r64c-own-unit.log`). "r2 frost" on the stack, Chromium and WebKit at 390 and 1440: anchors supported, the plate `none`, the band `blur(34px) saturate(1.5)` on the plate's box. At 1440 in Chromium the stripes' range is 5.4 through the plate. Base: the plate `blur(20px) saturate(1.5)` beside the band. "reads · a glass sheet samples the page once" passed on the stack at 390 and timed out at 1440 at 04:15 waiting for the plate. On the rerun it passed: the plate `none`, the band `blur(34px) saturate(1.5)`, range 3.2 (`st3-chromium-desktop-rerun.log`).

**Not reached:** an engine without anchor positioning (see `r2a/ROOT.md`: Chromium 149 keeps it with the blink flag off, Firefox 151 and WebKit 2287 support it).

**State: routed with LF-9.** Whether a plate that frosts by itself where the band cannot stand is a fallback the no-masking rule allows is the orchestrator's ruling. The patch is built for either answer: landed, it is LF-9's first ask; dropped, the head's double sample stands.

## Row 203 and MB-08

**The ruling** (orchestrator, 04:00): row 203's spring back wins. A release toward the edge that the host refuses springs back to its rung at once. A host that answers yes later closes the sheet from its rung. No close request that can answer "later" is added. Sheet-rows' round 3 drops MB-08's hold where the finger left it and its two holding tests.

**Row 203's cure** is the first pass's (`r2a/ROOT.md`, "Row 203"): with motion on, the rung spring carries the sheet back. Under Reduce Motion it fades out where it was let go, is seated on its rung while invisible, and fades back in. Unit 1 of 1 on its tree, the base 1 fail (`r203-own-unit.log`, `base-r203-own-unit.log`). "r2 reduced refused" on the stack, Chromium and WebKit at 390 and 1440: it holds at the release while its opacity falls, reaches its rung (379.8 at 390, 405 at 1440) at opacity 0, and ends there at opacity 1, open. shownStep 0, and the host asked once. Base: it ends at the screen's bottom edge at opacity 0, still open. "ha sheet · a fling to 0 the host refuses springs back to its rung", with motion on: passes on the stack in Chromium at 390 and 1440. WebKit at 390 (04:22) failed before it read anything: the page's film object was gone when the cell came back for it (`undefined is not an object (evaluating 'f.stop = true')`), so the page had been replaced mid-cell. Run again alone at 05:05 (`st3-webkit-phone-q6.log`), it passes: the fling dips to 744.8, the host refuses, and the sheet is back at 379.8 at opacity 1, open. The base fails it in both engines.

**The order: row 203 first, then MB-08 cut over it.** Sheet-rows chose this order in their round 3: `sheet-rows/r3/over203.sh` applies `r203.patch` (`200cf0db…`, this pass's cut) to their base, then their MB-08 candidate (`r3/readings/mb-08.cand.patch`, `38384053…`) three-way over it. Their records show:
- `r203.patch` applies plain on release/11.2.0. It fails on their MB-08 tree, `mb3`.
- MB-08 over row 203 leaves conflicts in `detents/use.ts` only.
- Their sheet and dialog units on MB-08 over row 203 are 145 of 145 (`unit-sheet-dialog-mb3o.log`).
- Row 203's test on MB-08 alone fails (`red-r203test-on-mb3.log`). MB-08 alone does not fade under Reduce Motion, so the order matters.

**Checked here.** The candidate (`38384053…`, copied to `readings/r3/mb-08.cand.38384053.patch`) applies plain to `b3939cbb8`. Over this lane's whole stack, three-way (`trees/mbx`, deleted after), it meets three rows:
- Row 68: one region in `SheetContent.vue`. MB-08 drops the `data-past-edge` line, and row 68's `data-flush` line follows it; keep `data-flush`.
- Row 203: two regions in `detents/use.ts`. Row 203's `gone()` beside MB-08's `closing()` and its `gone()`. Row 203's `if (fadeTo === 0) return;` in `leave()` beside MB-08's `if (closing()) return;` and its floor.
- Row 167: one region in `detents/use.ts`. Row 167's armed press beside MB-08's `takeOver(); spring?.stop();` in `startDrag`. The first pass's over cut placed those two lines in `beginDrag`, where the press becomes a drag.

So MB-08 is re-cut once over release/11.2.0 with rows 85, 68, 203 and 167 landed. Rows 85, 67, 65, 71, 218, 86, 64c and LF-2 do not meet it. LANDING names the order, and this pass keeps no over cut.

## Row 167

Its cure is round 1's (`r1/ROOT.md`); the re-cut amends sheet-rows' landed header test as above. Units: `sheet-detents.test.ts` 10 of 10 on its tree, 1 fail on the base with the amended test, since the base captures at the press (`r167-own-unit.log`, `base-r167-own-unit.log`). "sheet tap", four cells, on the stack in Chromium and WebKit at 390 and 1440: a label and a `role=button` row answer inside a detented sheet, a tap during the rise leaves the rung it rises to, and a touch leaves no hover lit. Base: the label and row cell fails at 1440 in both engines, and in WebKit at 1440 the tap during the rise fails too.

## Rows carried

Each applies to `b3939cbb8` with the first pass's lines, and its cells and tests are green on `st3`:
- **Row 65** (the sliding sheet lands at its edge): unit 23 of 23, the base 5 fail. "reads · rows 65 and 207", three cells, green on the stack, red on the base.
- **Row 67** (the Dialog's 24 px corner): "reads · row 67", two cells, green on the stack, red on the base.
- **Row 218 (b)** (the dark shadow colour without a named colour).
- **Row 86** (Card's README).
- **LF-2** (a pill Chip round-ended at every size): unit 2 of 2, the base 2 fail. "r2 chip" on the stack: every pill's drawn corner is half its height, in Chromium and WebKit at both forms. The base stops at 16 wherever half the height is more: `lg` (16 of 20) at both forms, and `md` at 1440 (16 of 17.5).
- **Row 202** (a touch leaves no light): closed as read in the first pass. "r2 touch" holds on the stack and the base in both engines.
- **Row 218 (a), 200, 205, 72** and the L6 items: as `r2a/ROOT.md` placed them.

## The stack

`trees/st3`: `b3939cbb8` with rows 85, 67, 65, 71, 68, 203, 167, 218, 86, 64c and LF-2.

| run | the stack | the base |
| --- | --- | --- |
| Chromium 390 | 48 of 48 | 23 fail, 25 pass |
| Chromium 1440 | 43 pass, 2 skipped, 3 fail, then 3 of 3 on the rerun (below) | 24 fail, 2 skipped, 22 pass |
| WebKit 390 | 46 pass, 2 fail; the fling cell passes alone (below) | 25 fail, 24 pass (with the cell added below) |
| WebKit 1440 | 46 pass, 2 skipped, 1 fail ("c1 ring", the Tab cause) | 27 fail, 2 skipped, 20 pass |

- **The stack's failures.**
  - Chromium 1440: the two "r3 leave" cells expected a slide where the plate fades. The sampler cell timed out waiting for the plate. All three passed on the rerun, with the leave cell reading either exit.
  - WebKit 390: "c1 ring" (WebKit's Tab skips buttons, on every tree) and the "ha sheet" fling cell, whose page was replaced mid-cell, and which passed when run again alone (above).
- **The base's failures** are the rows' own cells:
  - 85: c1 live, r2 live, the three seven-root r3 nest variants, shadow modal's four, and r3 focus with glass's own trigger seven roots deep and with the host's opener focus.
  - 68: r2 lift, ha sheet · opens at its rung.
  - 203: r2 and c1 reduced refused, ha sheet · the fling.
  - 64c: r2 frost, reads · samples once.
  - 65 with 71: the three slides, the tall one included.
  - 67: the two corners.
  - LF-2: r2 chip.
  - 167: the label and row cell at 1440, and in WebKit at 1440 the tap during the rise.
  The ring cells pass on the base: it has no scroll container to clip them.
- **Units, the whole suite.** On the stack, 13 files and 40 tests fail. On the base, 12 files and 39 tests (`st3-unit.log`, `b3-unit.log`). The base's twelve read `docs/`, `dist/` or `dist-demo/`, which the archive leaves out, and fail the same on the stack. The stack's one more was the overfit gate: `shadow-modal.ts` exported `hideOutside`, which nothing outside the file used. It is module-private now, and the gate passes 15 of 15 (`st3-overfit.log`). The sheet, dialog, overlay, command and card folders, the Chip test and the gate on the final stack: 40 files, 266 of 266 (`st3-final-unit.log`).
- **Typecheck.** The source config is clean (`st3-typecheck.log`, empty). The test config shows only the base's 2 errors, a `dist` import of `fourier-math` (`st3-typecheck-test.log`).

## Rows not reached

As the first pass routed them (`r2a/ROOT.md`, "Rows not reached"):
- **To 11.2.1, or a third round:** rows 69, 73, 74, 82, 83, 84, 160, 181, 170, 185, 78, 79, 80, 81 and 66.
- **Read first:** rows 187, 77 and 189.
- **Need a clock or the GPU lane this lane does not own:** rows 182 and 180.
- **The 07:40 repin-ink routes with LF-13**, as one menu-ink read.

## What was not run

- A real phone: the home-bar inset (row 68), the keyboard rising on a field's focus (row 167), the iPhone gate's steps.
- Safari itself. WebKit here is Playwright's build 2287, headless.
- A screen reader (row 85): the tree is read through Playwright's accessibility snapshot and the attributes.
- Home Assistant's own page in a browser (row 85): its nesting and its sheet's lifecycle are rebuilt in `harness/r3.ts`; its third close was not reproduced there.
- An engine without CSS anchor positioning (row 64c).
- A page with a classic scrollbar (row 68's right-side gap).
- Row 167's drag tracking: no cell reads that the point pressed stays under the finger.
- Dark mode on rows 71, 68, 203 and LF-2. Row 85's nesting was read dark.
- Each row's tree alone in a browser: the cells read the base and the stack. Each row's own unit test ran on its own tree.
- MB-08 over this stack beyond the apply: its three meeting points were read, not resolved, since sheet-rows re-cuts it.

## Machine events and deletions

- **No run was refused, killed or reniced by the guard** in this pass (`~/.claude/guard/log/guarded.log`).
- **The WebKit lock is shared by every session**, and it is not first come, first served. The base's run at 390 waited from 04:24 to 04:52. The stack's focus cells waited from 04:55 to 05:05. The base's run at 1440 waited from 05:21 to 05:35.
- **Two queues stopped by this seat, neither in a run.**
  - At 04:45 `q5.sh` was still waiting for `qwk4.sh` to finish (it had run nothing). Its two Chromium runs were then run by hand, and its WebKit runs re-queued in `q6.sh`.
  - At 04:55, after the base's run at 390, `qwk4.sh` was stopped while its next run, the stack at 1440, waited for the WebKit lock. That run and the base's at 1440 ran from `q6.sh`, after the focus cells. Both stops are logged in `qwk4.out` and `q5.out`.
- **One cell timed out under load:** the sampler cell at 1440 waited 60 s for the plate at 04:15. It passed on the rerun.
- **Deleted this pass**, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  - 04:20: the first pass's trees (`b2`, `ov2`, `r203`, `r64c`, `r65`, `r68`, `r71`, `r85`, `rlf2`, `st2`) and four Vite caches. The row trees on the head (`r218-3`, `r67-3`, `r86-3`, `r65-3`, `r64c-3`, `lf2-3`, `r71-3`, `r68-3`, `r167-3`, `r203-3`). The 11.1.3 tree and its cache. Home Assistant's archive (`ha`).
  - 04:22: `mbx`, the stack with MB-08's candidate.
  - 04:27: `chk`, the stack rebuilt from the final patches.
  - 04:35: `r85-3` and its cache.
  - 05:43: `b3` and `st3` and their caches.
  - No tree is left under `trees/`.
- **Two logs trimmed** to their test lines and summaries: `base-r85-unit.log` (2 MB, mostly the aria-hidden errors the base logs) and `base-r65-own-unit.log` (1 MB).
