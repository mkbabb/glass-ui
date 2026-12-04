# Surfaces lane, round 2 (build seat, claude-opus-5-5)

Brief B4 (`driver/RELEASE-TRAIN.md` §5) as amended by §8 and by every item of `RELEASE-TRAIN-CHECK.md` round 2 that names B4: L6's reads and L10's row 202. This round cures the round 1 critic's five blocking items (`critique.md`) at their roots, takes its should-fix items, adds row 202's red, builds LF-2 and places the rest of L6. Started 2026-12-04 about 01:40 (the limit reset) and resumed after a context compaction at 02:24. Round 1's record is kept whole in `r1/ROOT.md`, `r1/LANDING.md` and `r1/SITES.md`; where a row did not change, this record names what round 2 read and points there for the rest.

## The base and the trees

- release/11.2.0's log was read at the start. Its head is `1520836d4` ("fix(slider): a held fill keeps its shape, its end at the thumb"), five commits past round 1's `88bb811f3`: three of the slider lane's (one keeps a selected Chip's size), the overlay's pressed trigger (a new `_shared/overlay/anchor.ts`) and the springs' arrival clock. None touches a dialog, sheet, detent or card file.
- `trees/b2`: a git archive of `1520836d4` without `docs/`, its own git root, node_modules a symlink to the main checkout. Each row is built in its own tree on that archive (`trees/r85`, `r71`, `r68`, `r203`, `r64c`, `r65`, `rlf2`), and each patch is cut from its tree by `scripts/cut2.sh`.
- Round 1's ten patches all apply to `1520836d4` alone and stacked (`readings/r2/stack2.txt`). Round 1's cuts of the five changed rows are kept in `readings/r2/r1-patches/`.
- `trees/st2`: `1520836d4` with rows 85, 67, 65, 71, 68, 203, 167, 218, 86 and 64c in that order, LF-2 added at 02:50.
- `trees/ov2`: the train. `1520836d4`, phone-register's `cure.patch` (`ae79b66d…`), sheet-rows' `cure.patch` as it stands (`b857b010…`, unchanged since 00:23, kept as `readings/r2/sheet-rows-cure.b857b010.patch`), the over cuts of rows 85, 203, 167 and 68, then rows 67, 65, 71, 218, 86, 64c and LF-2 (`readings/r2/train-stack.txt`).

## How it was read

- Cells: `harness/r2.ts` and `harness/r2.spec.ts` (round 2's), with round 1's four specs and the critic's `critic-r1/c1.spec.ts`, copied into each tree by `run2.sh` and run through `guarded` with `--workers=1`, one browser, the tree's own Vite cache and port, and the seat lock inside the guard. Projects (`harness/r2.config.ts`): Chromium headless at 390 × 844 with touch and at 1440 × 900 with a mouse; Playwright WebKit 2287 at both forms under `guarded --exclusive webkit`, queued one run at a time (`scripts/qwk2.sh`, `qwk3.sh`).
- Units: vitest `--maxWorkers=2` through `guarded --light` (`scripts/light.sh`).
- Readings: `readings/r2/`, one log per run, named `<tree>-<project>` or by tag.

## The critic's five

### Row 85: the hide keeps live regions and their ancestors, and hides the rest beside them

**What the critic found.** Round 1's `hideOutside` skipped any sibling that was a live region or held one anywhere (`kept()` matched `el.querySelector("[aria-live]")`), so a card holding a live region beside the layer stayed exposed whole. Home Assistant's tiles carry such regions (the headline, the lock's and garage's state lines, presence words, a row's error), and so do several glass parts.

**Cause.** The comment claimed aria-hidden's behaviour and the code did not do it. aria-hidden 1.2.6 keeps the target and every `[aria-live]` and `script` under the parent, keeps their ancestors, descends into each kept ancestor to hide its other children, and stops at the kept elements themselves (`aria-hidden/dist/es2015/index.js`, lines 45 to 61 and 131 to 133).

**Cure** (`r85.patch`, `_shared/overlay/shadow-modal.ts`). `hideBeside(scope, target, hidden)` is that algorithm for one tree: the target and each live region and script found by `querySelectorAll` in the scope stay whole; their ancestors up to the scope are kept and descended into; every other child met on the way is held hidden. `hideOutside` runs it in each shadow root from the content up, with the root's host as the next level's target, and last in `body`. The count per element (two modals stack) and the already-hidden set are unchanged. The header comment now says what the code does.

**Readings.**
- Unit (`tests/components/dialog/dialog-shadow-hide.test.ts`, copy in `harness/`): a live-region case for a Dialog two roots deep, a Sheet two roots deep and a Dialog one root deep, two opens each, with a live region in the page behind and one in the card beside the layer, each beside a button; expected `{page: true, pageLive: false, card: true, cardLive: false}` and nothing left hidden after each close; and a light-DOM parity case. Base: 6 fail, 2 pass (`base-r85-unit.log`). Round 1's cut: the 3 live cases fail, 5 pass (`r1cut-r85-unit.log`). Cure: 8 pass (`r85-unit.log`). The critic's own `c1-shadow-live.test.ts` on the cure: 2 of 2 (`r85-c1-shadow-live.log`).
- Browser, "r2 live" (glass's modal Dialog two shadow roots deep through a ConfigProvider, as Home Assistant's kit box mounts it, with `<p aria-live>` beside a button in the page and in the card): on the stack, Chromium at 390 and 1440 and WebKit at 390, two rounds each: the dialog found by role, "Page behind" and "Card behind" out of the accessibility tree, both live regions still in it, and all four back after the close. Base, Chromium and WebKit at 390: the dialog itself missing and one live region left. Round 1's stack (`trees/st1`, rebuilt for this reading and deleted after): "Page behind" and "Card behind" both still exposed. The critic's "c1 live" passes on the stack in every project run.
- Home Assistant's `tests/frontend/unit/r15/sheet_shadow.test.ts` (read with `git show` from `a2c896719`, where it lives on its apx/ui branches; it is not on origin/master): on the stack vitest reports "Expect test to fail", so its expected failure now passes; on the base it is the expected failure (`ha-test-st2.log`, `ha-test-b2.log`). Its page is an empty `main` and its kit box holds only the sheet, so it does not read the live-region case; "r2 live" does.

**Not run.** A screen reader. The tree is read through Playwright's accessibility snapshot and the `aria-hidden` attributes.

### Row 71: the region scrolls across the plate's padding box, so a ring and a bleeding row are not cut

**What the critic found.** Round 1 gave the region of a top or bottom sheet with no rungs `overflow-y: auto`, so `overflow-x` computed to `auto` beside it. The region clipped the focus ring of a full-width button on its inline and block-end edges, and a row bled to the plate's edge by a negative margin made the region scroll sideways (376 px in 364 at 390).

**Cause.** A scroll container clips on both axes. A ring 2 to 4 px outside a full-width control sits in the plate's padding, outside the region's box, and a bleeding row reaches past the region into that same padding.

**Cure** (`r71.patch`, `sheet/styles.css`). The plate is still a column capped at `100dvh` (a bottom sheet less the top safe-area inset), and its region still shrinks and scrolls on the block axis with its scroll contained. The region now takes the plate's padding into its own box: `margin: calc(-1 * var(--space-family))` and `padding: var(--space-family)`, with `overflow-x: hidden` and `overflow-y: auto`. Its clip edge is the plate's padding edge, where the plate clips anyway, so a ring in the padding paints and a row that bleeds to the plate's edge fits. The `scroll` arm keeps its own bound.

**Readings.** "r2 ring": a bottom sheet with no rungs, a row bleeding to the plate's edge and a full-width Button last, focused from the keyboard. The ring is read as a luminance band 2 to 4 px left of the button and under it, against the plate's pad.
- Stack, Chromium at 390 (`st2-chromium-phone.log`): the region `hidden`/`auto`, 388 px of content in 388, 159 in 159; the row from 1 to 389 in a plate from 0 to 390 (inside its 1 px border); the ring 69.4 against the pad's 112.6 beside the button and 66.7 against 106.4 under it. At 1440: 1438 in 1438; the ring 69.5 against 113.4 and 66.7 against 109.2.
- Base, Chromium at 390: no scroll container; the ring 69.5 against 113 and 66.8 against 106.3. Round 1's stack: 114.4 against 114.4 (cut), and 376 px in 364.
- WebKit at 390, the stack (`st2-webkit-phone.log`): the region's overflow, its sizes and the row's reach read as in Chromium. Focus did not reach the button: WebKit on a Mac skips buttons on Tab, as Safari does, so the critic's "c1 ring" fails there on any tree for that reason alone. "r2 ring" now presses Option+Tab in WebKit. On the base it then reads the ring at 69.6 against 112.3 (`b2-webkit-phone.log`). The stack's reading by Option+Tab is in "WebKit" below.
- MB-13's tall sheet still holds on the stack: 740 px tall, top at 0, the region scrolling to its end (round 1's "reads" cell, Chromium at both forms).

### Row 68: square corners and the home-bar pad on a flush plate only

**What the critic found.** Round 1 keyed the square corners and the bottom pad on `data-side` alone, so a sheet set in from its edge also squared its anchored corners: keyframes' phone sheet, a bottom detented sheet lifted above its menu bar (`ControlsPaneWrapper.vue:700-708`), and atlas's filter drawer, set in from the side. The pad also landed in keyframes' sheet, which already clears the home bar.

**Cause.** The plate cannot see its own gap to the viewport's edge in CSS. SheetContent already reads that gap (`edgeGap`, through `sheetEdgeGap`), but only for the sliding sheet and only when a slide starts.

**Cure** (`r68.patch`, three source files and a test).
- `SheetContent.vue`: the gap is read for both arms, as the plate mounts and as each open or close starts (the watch is keyed on the open state and the content's anchor, `flush: "post"`, immediate), and the plate carries `data-flush` while its gap is under half a pixel.
- `sheet/styles.css`: the corner and pad rules key on `[data-flush][data-side=…]`. A flush bottom sheet squares its two bottom corners and pads its block end by `--space-family` plus the bottom safe-area inset; a flush top, left or right sheet squares the corners on its own edge. A plate set in from its edge keeps all four corners and its own padding.
- `motion.ts`: `sheetEdgeGap` measures a right sheet's gap from the root's client width, inside the page's scrollbar, so a flush right sheet on a page with a classic scrollbar reads 0.
- `tests/components/sheet/sheet-flush.test.ts`: the gap on each side with and without rungs (the plate's rect stubbed), the attribute, and the rules' keys.

**Readings.**
- Unit: cure 9 pass, base 9 fail (`r68-flush-unit.log`, `base-r68-flush-unit.log`).
- "r2 lift", eight sheets: bottom flush, bottom 80 px up, bottom detented flush, bottom detented 64 px up (keyframes' shape), top flush, right flush, right 12 px in, left 12 px in. On the stack, Chromium at 390 and 1440 and WebKit at 390: the four flush sheets carry `data-flush` and read `24 24 0 0`, `0 0 24 24` and `24 0 0 24` on their sides; the four set-in sheets read 24 on every corner with no `data-flush`; the pad is the plate's own (12 px at 390, 20 at 1440; no headless engine has a home-bar inset). Base: 24 on every corner, no `data-flush`. Round 1's stack: all eight squared, the set-in ones included.
- Home Assistant's sheet (round 1's "ha sheet" cell, flush at the bottom): top corners 24, bottom corners 0, on the stack in every project run.

**Not run.** The home-bar inset itself (a real phone). A page with a classic scrollbar (headless Chromium and WebKit draw overlay scrollbars), so `motion.ts`'s scrollbar change has unit coverage only.

### Row 64c: built so the plate keeps its blur where the band cannot stand, and routed with LF-9

**What the critic found.** The graded band beside a glass sheet is placed only by anchor positioning, and glass's floor (`chrome120`, `firefox114`, `safari16.4`, `ios16.4`, `vite.targets.ts`) includes engines without it (Safari and iOS before 26, Chrome before 125). There the band has no box, and the plate's rung blur, which round 1 removed, is the sheet's only frost.

**Cure** (`r64c.patch`, `sheet/styles.css` and its test). The plate's `backdrop-filter: none` is stated inside `@supports (anchor-name: --a)`, on the attribute pair's weight so the rung's class cannot paint it back. Where anchor positioning is supported the band is the one sampler, as round 1 had it; where it is not, the plate keeps its rung's blur, the sheet's frost ungraded. The `:where()` rule that the rung's class outranked is gone. The graded-edge test pins the `@supports` block.

**Readings.** "r2 frost": a glass right sheet over black and white stripes; the plate's and the band's computed `backdrop-filter`, their boxes, `CSS.supports("anchor-name: --a")`, and the stripes' luminance range along a 48 px line 200 px inside the plate.
- Stack, Chromium at 390 and 1440 and WebKit at 390: anchors supported; the plate `none`; the band `blur(34px) saturate(1.5)` on the plate's own box; at 1440 in Chromium the stripes' range is 5.4 of 255.
- Base: the plate `blur(20px) saturate(1.5)` beside the band; range 2.4. Round 1's cut (`trees/x64`): the plate `none`; range 5.4.
- WebKit's headless shot shows no frost through either filter (range 97.1 on the base), so the range is a Chromium reading.
- The arm without anchor positioning was not reached. Chromium 149 keeps anchor positioning with `--disable-blink-features=CSSAnchorPositioning` (`CSS.supports` still true; `scripts/anchor-flag.mjs`, `readings/r2/anchor-flag.txt`), so the three "noanchor" logs are anchored reads. Firefox 151 supports it, Firefox build 1522 would not launch under Playwright 1.61, and WebKit 2287 supports it (`anchor-support.txt`). The unsupported arm rests on the stylesheet and its test.

**State: routed with LF-9.** This is LF-9's question: what a glass sheet shows without anchor positioning. The `@supports` form is LF-9's own example ("the plate's own blur under `@supports not (anchor-name: --x)`"). Whether a plate that frosts where the band cannot stand is a fallback the no-masking rule allows is the orchestrator's ruling. Until then the base's double sample stands, and the patch can land with the ruling as it is.

### Row 203: under Reduce Motion the spring back fades out and in

**What the critic found.** Under Reduce Motion, round 1's spring back moved the sheet 360 px in one frame (from 739.8 to its rung at 379.8 at 390).

**Cause.** The reduced spring lands at once (`SpringProgress` with `respectReducedMotion`), and round 1's spring back called `settle()` on the rung directly. The engine's reduced register is a fade on the exit clock (`fade()` over `readExitClock`), which the leave already uses.

**Cure** (`r203.patch`, `detents/use.ts` and a test).
- `gone()` is the faded leave's end, factored out of `leave()`.
- `springBack()` fades the sheet out where the finger let it go, seats it on the rung it was at while it is invisible, and fades it back in. If the host closes during the fade-out, the fade ends in `gone()`; if a new drag starts, the fade is cleared. With motion on, `fade()` returns false and the rung spring carries the sheet back, as round 1 had it.
- The release, after `requestClose()`, calls `springBack()` on the next tick if the sheet is still open and no drag has started.
- `tests/components/sheet/sheet-refused.test.ts`: with Reduce Motion on and the exit clock stubbed at 80 ms, a refused fling holds its position while its opacity falls, reaches its rung at opacity 0, and returns to opacity 1 there, still open. Cure: pass. Base: fail (it ends at `t: 0, o: 0`, still open). Round 1's cut: fail (it never fades).

**Readings.** "r2 reduced refused": Home Assistant's held sheet under `reducedMotion: "reduce"`, a fling to 0 from the grip, the box and its opacity per frame from the release. "shownStep" is the largest move between two frames in which the sheet is visible.
- Stack, Chromium at 390: the box holds at 739.8 while its opacity falls to 0 (about 200 ms), moves to 379.8 at opacity 0, and fades back in over about 220 ms; shownStep 0; the host asked once. At 1440: 765 to 405 at opacity 0; shownStep 0. WebKit at 390: the same frames as Chromium (`st2-webkit-phone.log`).
- Base, Chromium at both forms and WebKit at 390: it fades to 0 and rests at the screen's bottom edge, open and modal. Round 1's stack: shownStep 360.
- With motion on, round 1's "ha sheet" spring-back cell passes on the stack in every project run: the refused fling dips and springs back to 379.8.

**State: in review.** The MB-08 ruling is still owed (see "Beside sheet-rows").

## The critic's should-fix items

- **Row 65's src comment.** It now reads "carried the sheet past its rest (12 to 16 px on a short sheet) and a tall sheet's top edge off the screen", matching round 1's readings (`r65.patch`).
- **Row 67 in SITES.** SITES names `<Surface>`, and the other glass parts that paint a rung class (DataTable, EasingPicker, MusicStaff).
- **Row 167's drag tracking** has no cell of its own. It is listed under "What was not run", and LANDING keeps the claim to what the cells read.
- **Row 85's note to Home Assistant** says its test passes on a bare kit box and that its tiles' live regions were the case read.
- **SITES' atlas line** now says speedtest's readout sheet is glass 6's `Drawer`, pinned at 6.0.0, and that row 68 reaches it only once it moves to SheetContent.
- **"What was not run"** drops the exits cell (the critic read it: it holds) and adds row 203 under Reduce Motion, now read.

## Row 202 (L10): a touch leaves no light on the sheet

Row 43's commit on release/11.2.0, `697e7b750` ("fix(glass): no light follows the pointer on a control, card or pane; a held state keeps a still light, and hover fades"), took the hover light off every plain glass rung, so the `(hover: hover)` gate the row names is not built.

"r2 touch": a detented bottom sheet at 390, tapped on its plate by touch; the plate's `:hover`, the `(hover: hover)` query, its `::before` light's opacity, and its fill, shadow and border, before and after.
- At `980ecba68`, the commit before row 43 (a tree built for this reading and deleted after): after the tap the plate matches `:hover` and its light reads 0.1. Red.
- Base and stack, Chromium at 390: the plate matches `:hover` after the tap, `(hover: hover)` is false, the light reads 0, and the fill, shadow and border are unchanged. WebKit at 390, base: the same.

So the cell bites before row 43 and holds after it.

## L6: the scope rows, read and placed

Each item from the check's L6 now has a row and a state.

| item | read | state |
| --- | --- | --- |
| O-377a LF-2: a Chip past 32 px is not a capsule | `--radius-pill` is 1rem, "a stadium on a box up to 32px tall, a 16px corner above" (`theme/radius.css`), and a pill Chip wears it, so `md` (35 px tall at 1440) and `lg` (40) draw a 16 px corner. | **built, in review** (`lf2.patch`; below). |
| O-377a LF-7: no token turns off a held scrubber's grasp blur | The held carrier's blur is `--glass-grasp-radius × 1.625 × --glass-level` with `saturate` and `brightness` legs (`styles/glass/grasp.css`); a zero radius still leaves a backdrop layer. | **routed to the slider lane**: the carrier is the Slider's, and a new token is a minor's (11.2.0 if that lane takes it before the cut, else 11.3.0). |
| O-377a LF-9: a glass Sheet's lens with no fallback for anchor positioning | See row 64c. | **routed with 64c** for the no-masking ruling; the `@supports` form is built. |
| O-377a LF-13: a light menu lets a dark headline read through as a band behind one row | Not read in a browser this round. | **not reached**: it goes with the 07:40 repin-ink routes (menu ink over a ground) to round 3 or 11.2.1. |
| LF-15's 11.1.2 half, O-390 (e): the light Dialog's dark pool | "r2 pool" (Chromium, light, a Dialog over the plain ground): the veil's dim (`--glass-focus-veil-dim`, computed `oklab(0.28 0.012 0.033 / 0.11)`) darkens the ground beside the plate to 123 to 127 against 137 at the far corner, about 8 %. Its mask holds full out to 208 px from the centre and fades by 320 px, so at 390 it spans the screen's width: the light phone band (`b2-pool-chromium-*.log`). | **routed for a ruling**: the dim is a stated token per mode (`tokens/glass.css`, "light ~50% for parity with the dark ~40%"). Taking it out of light, or narrowing the veil's core to the plate, is a change of look; the owner picks. |
| O-297a C-28: Input paints one edge | A field paints a border at `--ink-perimeter`, the keyed rim (`glass-control-edge`) and the well's inset lip (`_shared/field/control.css`): two lines at its edge by design. | **moved to 11.3.0**: one edge changes every field's resting look, a new default by the patch rule; owner's look. |
| O-297a R-02 and R-03: EasingPicker's selected curve in the accent, strokes thick enough | The picker is the menus lane's in this train (row 104). | **moved**, as L6 expects: a changed look, so a minor's; it goes with O-341 (10), the picker that replaces it. |
| O-297a R-01: a read of the Accordion's tall open with no capture running | Not run. | **with row 74** (Accordion and Collapsible tween their height), not reached. |
| O-292a row 14, third part: menu row text at the trigger's size | `--dropdown-text` is `var(--control-text)` (`tokens/sizing.css:76`), the Button md's size (`button/styles.css:78`). | **holds on the head**, read at the source; closed. |
| O-341: the scroll-progress rim through the morph | A dock read. | **routed to the dock lane** (the redesign's rim). |
| O-341: the disclosure row's inline padding | Not run. | **with row 74**, not reached. |
| O-341: the lattice in the pane | Not run. | **routed to specular**, which owns the pane's light (row 43). |

### LF-2: a pill Chip is round-ended at every size

**Cure** (`lf2.patch`): `.glass-chip.glass-capsule { border-radius: var(--radius-stadium); }` in `styles/glass/glass-chip.css`, before the cell's and the icon's corner rules, which still win by order at the same weight. The Chip README says a pill is round-ended at every size, a cell takes the card's corner, and an icon is a circle. `tests/components/chip-stadium.test.ts` pins the rule and its order.

**Readings.** "r2 chip": a pill Chip at each size, a cell and an icon; the corner drawn (the computed radius clamped to half the box) against half the height.
- Base, Chromium at 1440: `xs` 8.9 of 8.9, `sm` 13.4 of 13.4, `md` 16 of 17.5, `lg` 16 of 20 (`b2-chip.log`). WebKit at 390: `lg` 16 of 20.
- Cure and stack, Chromium at 1440: every pill at half its height; the cell keeps 16 px; the icon a circle (`rlf2-chip.log`, `st2-chip.log`).
- Unit: base 2 fail, cure 2 pass, and the Chip contract's 13 pass.

**State: in review.** The 1rem pill rung is a stated design (`dbd43fd15`, "--radius-pill is 1rem, circles take --radius-circle"). Home Assistant's ask offers either cure (a capsule at every size, or a README line that `md` and `lg` are rounded rectangles on purpose), and the owner said many items should be more rounded. `md` is Chip's default, so every default Chip changes; keyframes and value.js use it (`SequenceTarget.vue`, `SpringTarget.vue`, `SquareScene.vue`; `SearchFilterBar.vue`, `TagChipSet.vue`, `EasingSpecimenStrip.vue`). If the owner keeps the rung, the patch is dropped and the README line is written instead.

## Rows carried from round 1

Each applies to `1520836d4` unchanged and is green on `st2` in every project run, with the cells round 1 wrote for it. Cause, cure and round 1's readings are in `r1/ROOT.md`.
- **Row 67**, the Dialog's 24 px corner through the relay: Dialog and CommandDialog 24, a nested Card 16, a bare plate 24.
- **Row 65**, the sliding sheet lands at its edge on `bloom` (only its comment changed): 0 px past rest at both forms, the tall sheet's top never above 0 with row 71.
- **Row 167**, a tap or a focus inside a detented sheet never changes its detent: the label, the row, the field and the press mid-rise.
- **Row 218 (b)**, the dark shadow colour without a named colour.
- **Row 86**, Card's README.
- **Row 218 (a)**, **200**, **205** and **72**: as round 1 placed them.

## The stack

`trees/st2` (`readings/r2/stack2.txt`).
- Chromium at 390: 34 of 34 pass; at 1440: 33 of 33 (`st2-chromium-phone.log`, `st2-chromium-desktop.log`). Each run carries round 1's four specs, the critic's c1 cells and round 2's.
- Base, the same specs: 19 fail and 15 pass at 390, 20 fail and 13 pass at 1440 (`b2-chromium-*.log`).
- Units, the whole suite: 93 files; 787 pass and 2 fail. The same 2 fail on the base: one reads built `dist` bytes, one reads `docs/`, neither in the archive (`st2-unit.log`, `b2-two-styles.log`).
- Typecheck: the source config is clean; the test config shows the base's 2 errors (a `dist` import of `fourier-math`) (`st2-typecheck.log`, `st2-typecheck-test.log`).

## Beside sheet-rows and phone-register

**The over cuts** (`scripts/make-over-r2.sh`, by script from the b857b010 snapshot, each over sheet-rows' `cure.patch` on `1520836d4`):
- `r85.over-sheet-rows.patch`: sheet-rows' wheel listener beside row 85's outside handlers, as round 1.
- `r203.over-sheet-rows.patch`: three conflicts, resolved by script. MB-08's `closing()` and its `leave()` stay whole; MB-08's faded end becomes `gone()`, which `leave()` and `springBack()` both end in; the nextTick spring back follows MB-08's `requestClose()`.
- `r167.over-sheet-rows.patch`: as round 1 (the drag takes MB-08's slide over in `beginDrag`; two of sheet-rows' tests move the press past the slop before they read).
- `r68.over-sheet-rows.patch` (new this round): row 68's comment and its `data-flush` line meet sheet-rows' wheel comment and its `@wheel` line in `SheetContent.vue`. The resolution keeps sheet-rows' wheel block and adds row 68's comment and attribute.
- phone-register's `cure.patch` applies with every patch here, before and after.

**The train** (`trees/ov2`):
- Units over the sheet, dialog, command, card, motion, overlay and styles folders: 95 files; 819 pass and 4 fail (`ov2-unit.log`). Two are the base's (`dist`, `docs/`). Two are MB-08's own tests that row 203 contradicts by design, as in round 1: "stays where the finger let it go while the host keeps the sheet open" and "leaves from where it was let go, toward the edge, when the host closes later". The three new test files run alone: 18 of 18 (`ov2-new-unit.log`).
- `vue-tsc --noEmit`: clean (`ov2-typecheck.log`).
- Chromium at 390: 34 of 34; at 1440: 33 of 33 (`ov2-chromium-*.log`).

**The MB-08 ruling** is unchanged from round 1 (`r1/LANDING.md`, "Row 203 and MB-08"): a refused fling either springs back (row 203, Home Assistant's held sheet) or holds where the finger left it for a host that answers late (MB-08). Round 2's reduced fade does not change the choice.

## WebKit

WEBKIT-PENDING

## Rows not reached

Specified for B4, no patch this round, each with its route:
- **To 11.2.1, or round 3 if one runs:** 69 (the Dialog's ✕ above and in view of a scrolling body, with ports' sticky-header item; its root is in `r1/ROOT.md`), 73 (ExpandableContainer's cut), 74 (Accordion and Collapsible height tween, with R-01 and O-341's padding read), 82 (CardHeader's title glide), 83 (CardHeader arms its trigger only with `shrink`; root in `r1/ROOT.md`), 84 (Card's static mode keeps its warmth), 160 and 181 (a surface that cannot show its backdrop does not sample it; 181's root in `r1/ROOT.md`; one family with 84), 170 (the Dialog's blur layer repaints through its open), 185 (a resting Card runs no shadow transition on an inner focus), 78 (`sheet-animate`'s out leg), 79 (LabeledField's error line on the disclosure tween), 80 and 81 (the Toaster), 66 (value.js's Sheet rows without M-19).
- **Read first, not read:** 187 (the leaving sheet's 100 px stub at 390, on v11.1.1 and the phone cure), 77 (the side sheet without GPU raster: what paints), 189 (the light fills taking the ground's hue: moves to 11.3.0 if it changes a default).
- **Needs a clock this lane does not own:** 182 (every script spring starts on its first painted frame), which takes dock-frames' shared clock helper as landed; 180 (the side Sheet's compositor travel at 4x), which needs the GPU lane.
- The 07:40 repin-ink routes (a dark floating or wide menu plate over a light page reading its row names at 1.31 to 1.63:1; the highlighted row's shortcut at 3.15) and LF-13, as one menu-ink read.

## What was not run

- A real phone: the home-bar inset (row 68), the keyboard rising on a field's focus (row 167), the iPhone gate's steps.
- An engine without CSS anchor positioning (row 64c's unsupported arm; see that row).
- A page with a classic scrollbar (row 68's right-side gap).
- Row 167's drag tracking: no cell reads that the point pressed stays under the finger. Sheet-rows' drag tests over MB-08 and the fling cells cover the drag's start only.
- Dark mode on rows 71, 68, 203 and LF-2: geometry, opacity and the accessibility tree, read in light. Row 202 was read in light.
- The GPU lane: no row built here makes a frame-rate claim.
- A screen reader (row 85).
- Each row's tree alone in WebKit: WebKit read the base and the stack.
- The row 203 and MB-08 ruling's third form (a close request that can answer "later"): an API change, not built.

## Machine events and deletions

MACHINE-PENDING
