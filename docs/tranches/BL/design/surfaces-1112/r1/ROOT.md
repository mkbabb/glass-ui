# Surfaces lane, round 1 (build seat, claude-opus-5-5)

Brief B4 (`driver/RELEASE-TRAIN.md` §5) as amended by §8 (L6, L9, L10 and the 07:40 repin-ink routes) and by the check's round 2 (L6, L9 (b), L10), with the orchestrator's lines of 2026-12-03 13:08. Started 13:08 on 2026-12-03. The weekly limit stopped the seat at about 14:10 and the zone reboot followed; this seat resumed it at 23:05 from the records below and kept what held.

## The bases

- **Rows 85, 68, 203 and 167** were built at 13:08 on a git archive of release/11.2.0 at `8a6228b55` (11.2.0-rc.3 with 11.1.4 merged in), excluding `docs/`, in `trees/base`, its own git root. Each row's tree is that archive with the row's patch (`trees/r85`, `trees/r68`, `trees/r203`, `trees/r167`).
- **release/11.2.0 moved to `88bb811f3` at 13:18** (pushed; ports' fifteen commits and the demo's dependency-scan fix). None of the fifteen touches a dialog, sheet, detent or overlay file. All four patches apply to `88bb811f3` unchanged.
- **Rows 67, 218, 65, 71 and 86** were built at 23:05 on a git archive of `88bb811f3` (`trees/h`), one tree per row (`trees/r67`, `trees/r218`, `trees/r65`, `trees/r71`, `trees/r86`). `trees/s207` is rows 65 and 71 stacked. `trees/st` is every built row stacked on `88bb811f3`.
- **release/11.1.2** is at `7d760cd54` (11.1.4). Every patch applies there alone, and all nine apply stacked, so each can also ride an 11.1.x patch (`readings/apply-1112.txt`).

## How it was read

- Cells are Playwright specs in `harness/`, copied into each tree's `tests-visual/surfaces/` and run through `cells.sh` (earlier `run-cells.sh`): `guarded`, `--workers=1`, the tree's own Vite cache under `cache/` and its own port, one browser per run. Projects (`harness/surf.config.ts`): Chromium headless at 390 × 844 with touch and at 1440 × 900 with a mouse; Playwright WebKit build 2287 at the same two forms under `guarded --exclusive webkit`.
- Unit runs are vitest `--maxWorkers=2` through `guarded --light` (`scripts/light.sh`).
- Readings are in `readings/`, one log per run (`<tree>-<project>` or `<tag>`), with the JSON report beside it.

## Row 85: a modal inside nested shadow roots hides only what lies outside its content

**Cause.** glass's `DialogContent` and `SheetContent` render reka's modal content, which calls aria-hidden's `hideOthers(content)` against `document.body` (`reka-ui/dist/Dialog/DialogContentModal.js`, `shared/useHideOthers.js`). aria-hidden 1.2.6 reaches through one shadow root only (`unwrapHost` returns the nearest host). Two shadow roots deep the host is not in `body`: it logs "aria-hidden ... in not contained inside ... Doing nothing", keeps nothing, and marks every child of `body` hidden, the open content's own host among them. One shadow root deep it keeps the host but hides nothing inside the shadow root, so the page beside the layer stays in the tree. reka's focus trap listens on `document`, where a focus inside a shadow root reads as the host, so inside a shadow root it traps nothing on any base. reka exports no way to give its modal content another hide, and reka-ui and aria-hidden are external to glass's build.

Home Assistant also names a second fault with the same root: from the third close the page stays hidden (R15-DOCK, R15-D5). reka's `useHideOthers` never clears `undo` after the watch runs it, so the unmount runs it a second time.

**Cure** (`r85.patch`). Where the content will land in a shadow root, glass owns the modal's hide:
- `_shared/overlay/shadow-modal.ts` (new). `useInShadow` reads reka's portal target as reka's Teleport resolves it (the ConfigProvider's `teleportTo`, else `body`). `hideOutside(content)` walks from the content up through each shadow root to `body`, and at each level marks hidden every element beside the path; live regions and scripts stay, as aria-hidden keeps them. Elements already hidden stay hidden, and a count per element lets two modals stack. `useShadowModal` runs that from the content's mount to its unmount. While it is active, a focus outside or a right press outside closes nothing, as reka's modal content holds.
- `Dialog.vue` provides the declared modality and hands reka `modal && !inShadow`. In a shadow root reka renders its non-modal content, which calls no `hideOthers`.
- `DialogContent.vue`, `SheetContent.vue` and `ModalOverlay.vue` take reka's root through `useDialogRoot()`, the same object with the declared `modal`. So the scrim, `aria-modal`, the shortcut barrier, the outside press, the modal order and `data-modal` read as a modal. One line in each file, plus the two outside handlers on the content.
- Light-DOM dialogs are unchanged: `inShadow` is false and reka's modal path runs as before.

**What changes in a shadow root besides the hide.** reka's modal content sets `pointer-events: none` on `body` while open, and its non-modal content does not. glass's scrim (`ModalScrim`, `pointer-events: auto` while open) still takes every press in the viewport in the content's own stacking context. A press on something stacked above the layer outside it (a host's own header above its card) now reaches that element. It still closes the sheet, as before. Light-DOM dialogs keep reka's body rule.

**Readings.**
- Unit, happy-dom (`harness/dialog-shadow-hide.test.ts`, in the patch as `tests/components/dialog/dialog-shadow-hide.test.ts`): a Dialog and a Sheet two shadow roots deep through `ConfigProvider teleportTo`, three opens and closes each; a Dialog one shadow root deep; a light-DOM control. Base: 3 failed, 1 passed (`readings/base-r85-unit.log`): two deep, aria-hidden logged (dialog and sheet); one deep, the card beside the layer stays exposed; the light-DOM control passes. Cure: 4 passed (`readings/cure-r85-unit.log`).
- Browser (`harness/shadow-modal.spec.ts`, a page with the Dialog and the Sheet one and two shadow roots deep, three rounds each, at 390): the open content found by role in the layer, the page and the card beside its layer hidden, nothing hidden after each close, nothing logged.
  - Base, Chromium and WebKit: 4 of 4 fail (`readings/base-r85-chromium.log`, `base-r85-webkit.log`). Two deep, the open dialog or sheet is not in the tree and aria-hidden logs on each open; one deep, the card beside the layer stays exposed.
  - Cure, Chromium and WebKit: 4 of 4 pass (`readings/r85-r85-chromium.log`, `r85-r85-webkit.log`).
  - The stack (`trees/st`), Chromium at 390 and 1440: 4 of 4 pass (`readings/st-chromium-phone.log`, `st-chromium-desktop.log`).
- Home Assistant's witness, `tests/frontend/unit/r15/sheet_shadow.test.ts` at `a2c896719` (read with `git show` into `trees/ha`, a plain archive of its `frontend/` and `tests/frontend/`; its glass dialog and sheet entries aliased to the tree's source, `harness/ha-vitest.config.ts`): on the base the test is its known expected failure (F2); on the cure vitest reports "Expect test to fail", so F2 now passes (`readings/ha-test-base.log`, `ha-test-r85.log`). The `ha` tree was deleted after the reading (logged).
- Suites on the cure: 25 files, 142 tests pass (`readings/r85-suites.log`); typecheck clean (`readings/r85-typecheck.log`).

## Rows 68 and 203: Home Assistant's bottom detented opaque sheet at 390

`harness/ha-sheet.ts` builds the house's phone sheet as `frontend/src/tiles/sheet.ts` does at `a2c896719`: glass's modal Dialog, SheetContent on the bottom edge, detents 0.55 and 1, `surface="opaque"`, a DialogHeader with its title, a body of 30 rows that scrolls. With `held=1` the host refuses every close (its held sheet). Cells: `harness/ha-sheet.spec.ts`, 390 × 844, Chromium by CDP touch and Playwright WebKit 2287 by mouse (WebKit's touchscreen can tap but not drag).

On the base, both engines read the same (`readings/base-ha-chromium.log`, `base-ha-webkit.log`): it opens at its 0.55 rung (top 379.8 of 844) over about 450 ms with no step, opaque, its body scrolling, no console error; all four corners are 24 px; its bottom pad is 12 px and no sheet rule reads `safe-area-inset-bottom`; a fling down from the grip that the host refuses asks to close, the host keeps it open, and it slides to y = 844 and rests there, open, modal and at opacity 1 with its top on the screen's bottom edge.

### Row 68: each side's anchored corners are square, and the bottom sheet pads for the home bar

**Cause.** The sheet's plate takes the room corner on all four corners (the rung class rounds them, `sheet/styles.css`'s per-side rules round only the inner pair), so the corners flush with the viewport are rounded. The bottom sheet's padding is the plate's `--space-family`; nothing adds the bottom safe-area inset, so on a phone with a home bar the last row sits under it.

**Cure** (`r68.patch`, `sheet/styles.css`, +22). Per side, the two corners on the anchored edge are 0, on the attribute pair's weight so the plate rung's class cannot round them back. The bottom sheet's block-end padding is `calc(var(--space-family) + env(safe-area-inset-bottom, 0px))`, so it is the same 12 or 20 px where there is no inset.

**Readings.** Cure, both engines (`readings/r68-ha-chromium.log`, `r68-ha-webkit.log`): top-left and top-right 24 px, bottom-left and bottom-right 0; the pad rule present (the headless inset is 0, so the pad reads 12 px). The stack, Chromium at 390: the same (`readings/st-chromium-phone.log`). The home-bar inset itself was not read (no headless engine has one; the iPhone gate reads it).

### Row 203: a fling to 0 that the host refuses springs back to the rung it left

**Cause.** `detents/use.ts`'s release, on a target of 0, called `requestClose()` and then `leave()` whatever the host answered. A host that keeps the sheet open (Home Assistant's held sheet) got a sheet that had already left: open, modal, at opacity 1, and resting off the screen.

**Cure** (`r203.patch`, `detents/use.ts`, +6 −1). After `requestClose()`, if the sheet is still open on the next tick and no new drag has started, it settles back on the rung it was seated at; a kept close runs the leave from the open edge as before.

**Readings.** Cure, both engines (`readings/r203-ha-chromium.log`, `r203-ha-webkit.log`): the refused fling dips to 749 px (Chromium) and 754 px (WebKit), then springs back to 379.8, open and opaque; the host was asked once (`asks: [true, false]`). The stack, Chromium at 390: the same (`readings/st-chromium-phone.log`). Suites: 11 files, 73 tests pass (`readings/r203-suites.log`); typecheck clean.

## Row 167: a tap or a focus inside a detented sheet never changes its detent (with ports' row 56 root)

**Cause.** `onPointerdown` in `detents/use.ts` claims every press it does not exempt: it stops the rung spring, sets `dragging` and takes pointer capture on pointerdown, before the pointer has moved. Two faults follow.
- Capture retargets the click to the sheet, so under a mouse or a pen a press on anything off the `INTERACTIVE` list picks nothing: a `<label for>` beside a checkbox and a `div role="button"` row with a click handler do not respond (ports' `sheet-label` cell, routed here).
- A press while the sheet is still rising stops its spring where it is, and the release (velocity 0) settles on the nearest rung. A click on the header at 0.66 of the way to 0.9 drops the sheet to 0.5: O-353 (8)'s "falls from full to peek when a field or button is tapped", at 1440 with a mouse.

**Cure** (`r167.patch`, `detents/use.ts`, +37 −10). A press arms the sheet without claiming it: the document hears the press out (capture-phase listeners), and only once it has moved 6 px along the sheet's axis does it become the sheet's drag, which stops the spring, sets `dragging` and takes capture then. The drag is measured from the press (its point and its time), so the point pressed stays under the finger; the move that crosses the slop starts the drag and moves nothing itself, and the next move carries the whole distance from the press. A release short of the slop is a tap: the sheet holds its rung, nothing is captured, and the click reaches what was pressed. Row 49's list entry (a slider owns its drag from its own pointerdown) still stands.

The measure from the press came late in the round. The first cut measured from the move that crossed the slop, so the sheet lost those 6 px and the point pressed slid from under the finger; sheet-rows' tests found it over MB-08 (see "Beside sheet-rows and phone-register"). The Chromium cells below ran on the first cut: they read taps and the rise, which the change does not touch. On the final cut, the stack's cells at 390 in Chromium (Home Assistant's sheet and the tap cells, `readings/st2-chromium-phone.log`: 6 of 6), the stack's WebKit cells at both forms and the train's Chromium cells at both forms all pass, and the suites were rerun.

**Readings** (`harness/sheet-tap.ts`, `harness/sheet-tap.spec.ts`: a detented bottom sheet, ladder 0.5 and 0.9, opening at 0.9, with a label and checkbox, a `role=button` row, a paragraph and a text field; `det=0` is the same sheet with no detents):
- **Taps and a focus.** Press the label, the row, the paragraph and the field, then Shift+Tab; the checkbox turns on, the row's handler runs once, the field takes focus, the rung holds and no rung change is asked.
  - Base, 1440: Chromium and WebKit fail; the label and the row do nothing (`checked: false, rowClicks: 0`); the field takes focus and the rung holds (`readings/r2-base-r167-chromium-desktop.log`, `r2-base-r167-webkit-desktop.log`). The plain sheet passes in both.
  - Base, 390 by touch: Chromium passes (a touch is not retargeted by the capture; `readings/r2-base-r167-chromium-phone.log`).
  - Cure, Chromium at 1440 and 390: pass (`readings/r2-r167-r167-chromium-desktop.log`, `r2-r167-r167-chromium-phone.log`). The stack, Chromium at both: pass (`readings/st-chromium-*.log`).
- **A press during the rise.** Click (or tap) the header 120 ms into the open, while the sheet is at about 0.66; it settles on 0.9.
  - Base, 1440: Chromium and WebKit settle on 0.5 (`rungs: [0.5]`). At 390 by touch Chromium settles on 0.9. An earlier base run at 1440 under load passed (`readings/base-r167-rise-chromium.log`), so the cell's red depends on the click landing during the rise.
  - Cure and the stack, Chromium at both forms: 0.9, no rung change asked.
- WebKit on the cure: see "WebKit" below.
- Suites on the cure: 11 files, 73 tests pass on the first cut (`readings/r167-suites.log`); on the final cut the sheet and dialog suites, 19 files, 122 tests pass (`readings/r167-suites-2.log`); typecheck clean.
- What the cell does not read: a real iPhone's keyboard rising on a field's focus, which resizes the visual viewport. The flick halves (a flick up never jumps back; a flick down moves in its first frame) are the detents hand-off and ride `detents.patch` (D15), not this row.

## Row 218: O-358's other two

### (b) The dark `--shadow-color` uses no named colour

**Cause.** `styles/tokens/dark-arm.css` mixes the dark shadow toward the named colour `black`. Home Assistant's theme bridge writes the token as `oklch(0 0 0)`, because its theme carries no named colours (`GLASS-MAP.md`, "A named colour in the tokens").

**Cure** (`r218.patch`, one line): `color-mix(in oklab, var(--neutral-0), oklch(0 0 0) 50%)`. The same colour.

**Readings.** A box casting `0 0 0 4px var(--shadow-color)` under `.dark`: computed `oklab(0.072959 0.000685029 0.00104631)` on the base and on the cure, at 390 and 1440 in Chromium (`readings/reads-h-chromium-*.log`, `reads-r218-chromium-*.log`). Styles suite on the cure: 490 pass, and two fail exactly as on the base, one reading `docs/` (not in the archive) and one reading built `dist` bytes (not built) (`readings/r218-unit.log`, `h-styles-unit.log`).

### (a) A live dock inside a shadow root samples nothing when there is no field canvas: routed

**What is read.** Every `backdropMode: "live"` GlassDock (the default) hands the sampler a getter for `backgroundCanvas` (`GlassDock.vue:302-311`), so the sampler always reads live intent (`useGlassBackdropLuminance.ts`, `wantsLive`). With no canvas the getter returns null and the sample is `unavailable`, reason `source-unavailable`; `--glass-backdrop-luma` is removed and the plate reads its registered 0, the calm identity, so it never earns its darken over a light page. This holds in the light DOM as much as in a shadow root: any live dock with no field canvas samples nothing. A second fault sits under it: the static walk calls `document.elementsFromPoint`, which inside a shadow root returns the outermost host, not the page behind the dock.

**Why it is routed and not built.** The source says, on purpose, that a live request "is surfaced as unavailable, never substituted with the static stack-walk" (`useGlassBackdropLuminance.ts`, `measure`), and `backdropLuminanceSample.ts` calls that coalescing "deliberately forbidden". That is aa34d832c (2026-07-15, "makes live backdrop sampling explicitly sampled or unavailable instead of silently substituting static data"), the no-masking rule. O-358's placement (2026-11-15) asks for exactly that substitution in a shadow root, and the dock README says "a `live` dock samples the painted backdrop by default". Building the fallback overturns the owner's rule; building it only in shadow roots leaves every light-DOM dock with no field the same. Either way the plate of every live dock without a field canvas darkens over a light page from the release that carries it.

**The ruling it needs** (the orchestrator's, likely the owner's):
- (A) A dock that names no field samples what is behind it: the dock hands the sampler a source only when the host named one, and the stack walk starts in the dock's own root (`getRootNode().elementsFromPoint`). A dock that names a field it cannot read still reports `unavailable`, so no dead binding is masked. Cost: every site's live dock with no field takes its earned darken over light pages; the notes name it.
- (B) Keep the rule. Home Assistant passes its field or sets `backdropMode="static"`, and the README line is corrected.

## Row 67: the Dialog's 24 px corner, through the relay

**Cause.** `dialog/styles.css` states the plate's corner as `var(--radius-3xl)` (24 px) at `:where()` weight. The plate also carries the floating rung (`surfaceClass("floating")`), whose rule paints `border-radius: var(--radius-ctx)` at one class's weight, and `--radius-ctx` defaults to the card's 16 (`theme/radius.css`). The rung wins, so the Dialog paints 16. SheetContent publishes `--radius-ctx: var(--radius-3xl)` and `--radius-inset: var(--space-family)` inline, which is why a Sheet paints 24.

**Cure** (`r67.patch`, `DialogContent.vue`, +7): the content style publishes the same two, so the rung paints 24 and a nested surface can derive a concentric corner from them. CommandDialog renders DialogContent and takes it. A Card keeps its own `--radius-card`. A bare glass plate nested in a Dialog reads the relay raw and paints 24, as it does in a Sheet. No name is added.

**Readings** (`harness/reads.ts` and `reads.spec.ts`, cases `dialog` and `command`):
- Base, Chromium at 1440 and 390: the Dialog 16 px, CommandDialog 16, a nested Card 16, a bare `glass-quiet` 16 (`readings/reads-h-chromium-*.log`).
- Cure, Chromium at both: the Dialog 24, CommandDialog 24, the Card 16, the bare plate 24 (`readings/reads-r67-chromium-*.log`). The stack, Chromium at both: the same.
- Dialog and command suites on the cure: 14 files, 67 tests pass (`readings/r67-unit.log`).

## Rows 65 and 207: the sliding Sheet lands at its edge, and a tall Sheet's top stays on the screen

**Cause.** The sheet with no detents slides on `useSpringMount({ preset: "panel" })` (`SheetContent.vue:156`). `panel` is the table's one rebounding row (ζ 0.71, about a 4 % peak, "the fired deploy"), so the sheet travels past its rest by 4 % of its own size and back. O-264 ruled it: a surface docked to an edge runs critically damped and never passes rest. The detented sheet already travels on `bloom` (`detents/use.ts`, `LEG_PRESET.travel`).

**Cure** (`r65.patch`, `SheetContent.vue` +10 −6, and its test):
- The slide rides `bloom`, the travel register the detented engine rides (0.42 s, ζ 0.9, its one peak inside its 0.5 % band, "lands dead"). No new spring pair: a ζ = 1 pair on panel's 0.4 s would be a per-primitive pair, which the table admits only by a design ruling (RT-26F). Its clocks: it settles in 0.58 s (panel 0.67 s) and leaves in 0.222 s (panel 0.25 s), on the same exit curve.
- The position SheetContent hands the slide is held at 0, so the sheet never travels past its edge, whatever room lies beyond. A viewport-tall sheet has none, and bloom's 0.15 % would lift it about 1 px. The public `sheetSlideTransform` is unchanged.
- `tests/components/sheet/sheet-motion.test.ts`'s "rides ONE curve" test now expects `bloom`.

**Readings** (`reads.spec.ts`, case `slide`; the sheet's box per frame from the open's click; "past" is the furthest the box went beyond its rest toward the open side):

| cell | base | cure (row 65) | rows 65 and 71 |
| --- | --- | --- | --- |
| right, 1440 | 16.2 px past | 0 | 0 |
| bottom, 1440 | 15.9 px past | 0 | 0 |
| right, 390 | 12.3 px past | 0 | 0 |
| bottom, 390 | 14.9 px past | 0 | 0 |
| bottom, 40 rows, 360 × 740 | box 2052 px tall, top at −1312 at rest, 86.5 px past | 0 past, top still at −1312 (row 71's fault) | box 740, top 0 at rest, never above 0 |

Chromium, both forms (`readings/reads-h-chromium-*.log`, `slide-r65-chromium-*.log`, `slide-s207-chromium-*.log`; the stack in `st-chromium-*.log`). Row 71 alone (`slide-r71-chromium-desktop.log`): the tall sheet is capped at 740 but panel lifts its top to −31.2 px. So row 207's witness is green only with rows 65 and 71 together. Sheet and spring suites on the cure: 13 files, 102 tests (`readings/r65-unit.log`, before the hold at 0) and on the stack 29 files, 184 tests (`readings/st-unit.log`).

## Row 71: a bottom Sheet with neither detents nor its own scroll never grows past the viewport

**Cause.** The top and bottom sheets with no rungs take their content's height with no bound (`sheet/styles.css`; only the `scroll` arm bounds the region and only the detented arm caps the box). A body taller than the screen puts the sheet's top edge, its ✕ and its first rows above the screen, out of reach (MB-13).

**Cure** (`r71.patch`, `sheet/styles.css`, +26): a top or bottom sheet with no rungs is a column capped at `100dvh` (a bottom sheet less the top safe-area inset, as its full rung is), and its region shrinks and scrolls on the block axis with its scroll contained. A sheet whose content fits is unchanged.

**Readings.** The tall cell above: on the base the box is 2052 px tall with its top at −1312; on the cure 740 px with its top at 0, the region scrolling. The short cells keep their heights (377.5 px at 1440, 352.5 px at 390). Chromium, both forms.

## Row 200: CardDescription's light ink: holds on the head, nothing built

The description reads `--muted-foreground-strong` (`card/styles.css`). Painted over a resting Card on the library's page ground, measured off the screen: 6.48:1 in light and 12.87:1 in dark, at 1440 and 390 in Chromium (`readings/reads-h-chromium-*.log`). O-337a's 4.42 to 4.46:1 was read on 11.0.x on speedtest's page.

## Row 205: a ruled Card's inner rule takes the card's radius: no glass part, routed

Glass ships no ruled Card and no inner rule: O-338 placed the ruled variant for 11.2.0 as a read first (a variant, or a consumer's frame around `surface`), and nothing was built. daraksha's ruled frames are its own (`e2e/veil-ornament.spec.ts`, its ornament frames). Card publishes no `--radius-ctx` or `--radius-inset`; publishing them is LF-27's relay, booked for 11.3.0 with the room-sized Card. The inner rule's corner is daraksha's to derive until then (`max(var(--radius-floor), calc(16px - <its inset>))`).

## Row 72: an open Sheet paints above every glass dock: read, not built

A modal sheet sits at `--z-modal` (140) and the dock at `--z-dock` (40), so a modal sheet is above every dock. The non-modal arm sits at `calc(var(--z-dock) - 1)` on purpose (`sheet/styles.css`, "THE LIVE-BEHIND LAYER CONTRACT": a sheet sharing the page's layer never covers persistent dock chrome). Atlas's reading (`ROUTE-demand.md` row 47): its Filters drawer leaves the root unlocked, so it is the non-modal arm, and Figure III's in-flow dock paints over its top edge (not traced to a line). An in-flow GlassDock is its own stacking context at `z-index: 0` (`dock/styles/shell.css`), which would sit under 39, so the dock's seat in atlas likely raises it. Round 2 reads atlas's `charts/frame/PlateDock.vue` seat and decides whether the contract should rank only fixed chrome docks above a non-modal sheet.

## Row 86: Card's README says a Card's `::after` is the consumer's

**Cure** (`r86.patch`): `src/components/card/README.md` (new; Card had none). It says no glass rule writes `::after` on a Card or its plate, that `::before` carries the plate's light, and what the default plate's `contain: paint` clips (O-417 (1) and (2)). Read on the head: no rule writes `::after` on `.glass-wash`, `.glass-quiet`, `.glass-resting`, `.glass-card` or `.card`; the `::before` state light is `styles/glass/material.css:136-148`. The comment in `material.css:105-106` that "the `::after` grain overlay already claims the five rungs' `::after`" is stale; it is a comment and was left.

## Row 202: specular's touched-sheet witness

Specular has landed on release/11.2.0, so the `(hover: hover)` gate is not built (the brief's condition). The witness (`sheet-tap.spec.ts`, "a touch leaves no hover lit on the sheet"): at 390 by touch, tap the detented sheet's plate and then a row, and read the plate's `::before` state light against its rest. In Chromium by CDP touch, on the base and on the stack: `(hover: hover)` is false, and the light's opacity is 0 at rest, after the tap on the plate and after the tap on the row (`readings/h-touch-chromium-phone.log`, `st-chromium-phone.log`). WebKit below. It was not read on v11.1.1 for a red.

## Ports' routed read: a Sheet sampling twice

**Cause.** A glass sheet's frost is meant to come from one sampler, the graded band beside the plate (`glass-graded-halo`, `sheet/styles.css:400-470`), and the stylesheet says the plate takes none: `:where([data-slot="sheet-content"][data-surface="glass"]) { backdrop-filter: none; }`. The plate also carries its rung, `.glass-floating` (`SheetContent.vue:131-133`), whose rule writes `backdrop-filter: var(--glass-blur-floating)` at one class's weight in the same layer (`styles/glass/ladder.css:124-138`, both in `@layer components`). The class outranks the `:where()` rule, so the plate samples the page too, on the band's box, at opacity 1. It is row 67's root again: a rung's class against a `:where()` rule.

**Cure** (`r64c.patch`, `sheet/styles.css` +4 −1, and its test). The plate's `none` is stated on `[data-slot="sheet-content"][data-surface="glass"]`, two attributes' weight, so the rung's blur loses to it. The graded-edge test pinned the `:where()` spelling in the source text; its pin moves to the attribute pair, with the reason beside it. An opaque or veil sheet is unchanged.

**Readings** (`reads.spec.ts`, "a glass sheet samples the page once": a right sheet over a black and white striped field, the plate's and the band's computed `backdrop-filter`, and the stripes' luminance range along a 48 px line 200 px inside the plate):
- Base, Chromium at 1440 (`readings/sampler-h-chromium-desktop.log`): the plate `blur(20px) saturate(1.5)`, the band `blur(34px) saturate(1.5)`; stripes' range 1.0 of 255. The same two filters on `st` and `ov` at both forms in Chromium, and on `st` at both forms in WebKit.
- Cure, Chromium at 1440 (`readings/sampler-r64c-chromium-desktop.log`): the plate `none`, the band `blur(34px) saturate(1.5)`; stripes' range 3.2 of 255. Past the band's ramp, the frost is the band's alone and reads nearly as before.
- WebKit's headless screenshot does not show the frost (the stripes read 97.1 through both filters on the base), so the range is a Chromium reading only.
- Cure, WebKit at 1440 (`readings/sampler-r64c-webkit-desktop.log`): the plate `none`, the band `blur(34px) saturate(1.5)`. Sheet and styles suites on the cure: 563 pass, and two fail exactly as on the base (`dist` not built, `docs/` not in the archive) (`readings/r64c-unit.log`).

## The stack

`trees/st` is `88bb811f3` with rows 85, 67, 65, 71, 68, 203, 167, 218 and 86, applied in that order with no conflict. Chromium at 1440 and 390: every cell above passes (`readings/st-chromium-desktop.log`, `st-chromium-phone.log`; row 167's first cut). Row 167's final cut was then written into `st` in place, and a fresh archive with the nine patches matched it file for file. Sheet, dialog, command, card and spring suites: 29 files, 184 tests pass, before and after (`readings/st-unit.log`, `st-unit-2.log`). Typecheck: the source config is clean; the test config reports the same two errors as the base (`FourierField.smoke.test.ts` importing `@mkbabb/glass-ui/fourier-math`, which needs a built `dist`; `readings/st-typecheck.log`, `h-typecheck.log`).

## Beside sheet-rows and phone-register

**The apply check** (`scripts/stack-check-3.sh`, `readings/stack-check-3.tsv`, 23:44): each neighbour alone on `88bb811f3`, then each of this lane's nine patches after it and before it. sheet-rows' `cure.patch` changed twice during this round (23:17, 23:35); it was read from one copy, sha256 `ded6d08c…`, kept as `readings/sheet-rows-cure.ded6d08c.patch`.
- phone-register's `cure.patch`: all nine apply before and after it.
- sheet-rows' `cure.patch` and `rows/mb-08.patch`: rows 85, 203 and 167 conflict in either order; the other six apply. `rows/g-hf-scroll-1.patch` conflicts with row 85, and `rows/g-hs-3.patch` with row 167. LANDING.md names each shared hunk.
- ports-1112's sheet patches 49, 55 and 56 are in `88bb811f3` already.

**The over cuts** (`scripts/make-over-3.sh`, by script from the snapshot): `r85.over-sheet-rows.patch`, `r203.over-sheet-rows.patch` and `r167.over-sheet-rows.patch`. Each one's sheet suites over sheet-rows (`readings/attrib.log`, `attrib-2.log`):
- sheet-rows alone: 91 of 91.
- Row 85 over it: 91 of 91.
- Row 167 over it, first cut: 9 fail. Two of sheet-rows' tests press and read a drag at once (G-HS-3's header test reads the capture on pointerdown; the catch test reads the slide cancelled on pointerdown), and the rest failed after them because the first left its sheet mounted. With the measure from the press, `takeOver()` moved into `beginDrag`, a press that is not yet a drag holding MB-08's slide as MB-08 holds any other press, and the two tests moving the press past the slop before they read: 91 of 91.
- Row 203 over it: 89 of 91. The two that fail are MB-08's own: "stays where the finger let it go while the host keeps the sheet open" and "leaves from where it was let go, toward the edge, when the host closes later". Row 203 springs the refused sheet back to its rung, and MB-08 holds it where the finger left it for a host that answers late. That is a design conflict, not a merge fault; LANDING.md sets out the ruling it needs.

One cut went wrong on the way and was redone: the first row 167 over cut was taken from files resolved on sheet-rows' 23:17 copy and diffed against its 23:35 copy, so it carried a revert of sheet-rows' newer compositor-leg test (`readings/leg/`: that test failed with the cut and passed without it). All three are now cut from the one snapshot, by script, and each carries only its own lines.

**The train stack** (`trees/ov`, `readings/train-stack.txt`): `88bb811f3`, phone-register, the sheet-rows snapshot, the three over cuts, then rows 68, 67, 65, 71, 218 and 86, all applied clean. Overlay, card and spring suites: 39 files, 271 tests, 269 pass and the two of row 203's conflict fail (`readings/ov-unit.log`). `vue-tsc --noEmit` clean (`readings/ov-typecheck.log`). Chromium at 390 and 1440 (`readings/ov-chromium-phone.log`, `ov-chromium-desktop.log`, 00:53): every cell of this lane passes on the train. Home Assistant's sheet opens at its rung with its anchored corners square and the pad rule present, and its refused fling dips to 747 px and springs back to 379.8 with the host asked once (row 203 over MB-08, the host refusing at once); the shadow-modal cells pass; the label, the row, the field and the rise (0.65 → 0.9, no rung asked) pass; the slides land without passing rest and the tall sheet's region scrolls to its end. The one red is the single-sampler cell, which reads the base: `ov` does not carry that patch.

## WebKit

Playwright WebKit build 2287, through `guarded --exclusive webkit`, one run at a time behind the Chromium runs (`scripts/qstack.sh`). The lock was contended all night (atlas's, the slider lane's, the dock-rail critic's, sheet-rows' and Home Assistant's WebKit queues), so the base runs waited from 23:32 to about 00:07.

**The base** (`trees/h`, `88bb811f3`; `readings/h-webkit-desktop.log`, `h-webkit-phone.log`):

| cell | 1440 | 390 |
| --- | --- | --- |
| row 67: Dialog, CommandDialog, nested Card, bare plate | 16 / 16 / 16 / 16 px | 16 / 16 / 16 / 16 px |
| row 200: CardDescription light, dark | 6.49:1, 12.87:1 | 6.49:1, 12.87:1 |
| row 218 (b): dark cast | `oklab(0.072959 0.000682 0.001045)` | the same |
| rows 65, 207: right, bottom, tall bottom past rest | 16.1, 15.9, 86.4 px (tall top at −1312.5) | 12.3, 14.8, 85.7 px (tall top at −1312.5) |
| row 167: label and row in the detented sheet | red: `checked: false, rowClicks: 0` | green (the tap is a touch) |
| row 167: a press mid-rise | green this run (0.666 → 0.9) | red: 0.657 → 0.5, `rungs: [0.5]` |
| row 202: the plate's light after a touch | — | opacity 0 at rest and after both taps |

WebKit reads as Chromium does on every row. The rise cell is timing-bound on the base in both engines: at 1440 it was red in WebKit's earlier run and green in this one, and at 390 it is red here and was green in Chromium.

**The stack** (`trees/st`, all nine rows, row 167's final cut; `readings/st-webkit-desktop.log`, `st-webkit-phone.log`, 00:39 and 00:51):

| cell | 1440 | 390 |
| --- | --- | --- |
| row 67 | 24 / 24 / 16 / 24 px | 24 / 24 / 16 / 24 px |
| row 200 | 6.49:1, 12.87:1 | 6.49:1, 12.87:1 |
| row 218 (b) | the same cast as the base | the same |
| rows 65, 207 | 0, 0, 0 px past; tall box 740 px, top never above 0 | the same |
| row 71: the tall sheet's region | `overflow-y: auto`, 2027 px of content in 714, scrolls 1313 px to its end | the same |
| row 167: label and row | green | green |
| row 167: a press mid-rise | 0.657 → 0.9, no rung asked | 0.651 → 0.9, no rung asked |
| row 202 | — | opacity 0 at rest and after both taps |

Every row built here is green in WebKit at both forms, and the cells that are red on the base turn green. The single-sampler cell also ran on `st`, which does not carry its patch, so it is a base reading in WebKit: the plate computes `blur(20px) saturate(1.5)` beside the band's `blur(34px) saturate(1.5)` at both forms.

## Rows not reached this round

In the brief's order, each still specified and not built here: 180, 187 (read first), 69 (read in part), 73, 74, 181 (read at the source), 84, 160, 170, 182, 185, 82, 83 (read at the source), 78, 79, 80, 81, 66, 77 (read first), 189 (read first). They go to round 2, or to 11.2.1 where round 2 cannot reach them. With them: L6's reads (LF-15's 11.1.2 half with O-390 (e); O-297a C-28 and R-01 to R-03; O-292a row 14; O-377a LF-2, LF-7, LF-9 and LF-13; O-341's three reads), the 07:40 repin-ink routes (a dark floating or wide menu plate over a light page reading its row names at 1.31 to 1.63:1; the highlighted row's shortcut at 3.15 on colour's light page), and the two items ports routed here (a Sheet sampling twice; the ✕ under a host's sticky header at `z-index` 2 or more, with row 69).

Rows 83 and 181 were read at the source, and each root is named for round 2:
- **Row 83.** CardHeader always calls `useScrollTrigger`, with a null source when `shrink` is unset (`card/CardHeader.vue:32-36, 55`). The trigger's reader takes null as the window (`scrollReader.ts:43-49`, "Window or null → the document"), so every Card with a header binds a scroll listener on the document and runs its frame on every page scroll; its crossings change nothing, since a condense with no host resolves false. The cure is one of two: CardHeader arms the trigger only when `shrink` is set at setup (a header that gains `shrink` after mount would then not condense), or the trigger takes "no source" apart from the window, which adds an option and so belongs to a minor.
- **Row 181.** `[data-surface="opaque"]` sets `backdrop-filter: none` (`styles/glass/surface-axis.css:88`). The bare `.glass-opaque` class sets only `--glass-level: 0` (`ladder-undershadow.css:14-20`), and its own comment says the blur then resolves `blur(0)`, while `surface-axis.css:66-78` says a per-element level does not re-resolve the rung's baked tokens. So a surface with the class alone computes a blur, `blur(0)` or the rung's, never `none`. The likely cure is `backdrop-filter: none` on `.glass-opaque`, as the opaque surface has; it was not read in a browser.

Row 69 was read in part. The ✕ is authored first in the content for tab order and positioned absolutely, so any positioned body content after it paints over it, and under `scroll` the plate itself is the scroller, so the ✕ scrolls away with the body. A rung above the body (as the sheet's ✕ has, `sheet/styles.css:327-330`) cures the first; keeping it in view needs either a scroll body inside the plate or a sticky ✕ that takes no row in the plate's grid, and round 2 chooses between them.

## What was not run

- The GPU lane: no row built here makes a frame-rate claim.
- Reduce Motion on: rows 65 and 71 change no reduced path (the reduced entrance is the fade on the exit clock, unchanged), and it was not filmed.
- The standing exits cell: not run this round. Row 65 changes the sliding sheet's exit clock from 0.25 s to 0.222 s on the same curve.
- A real phone: the home-bar inset (row 68), the keyboard on a field's focus (row 167), and the iPhone gate's steps.
- Dark mode on rows 67, 65, 71 and 167: geometry only, read in light.
- Each row's tree alone in WebKit: WebKit read the base and the stack of all nine (`st`), not each patch alone. Chromium read each row alone.
- Row 167's drag tracking (the point pressed staying under the finger) has unit coverage in sheet-rows' drag tests over MB-08 and Home Assistant's fling cell, and no cell of its own.
- The row 203 and MB-08 ruling's third form (a close request that can say "later"): not built; it is an API change.

## Machine events and deletions

- The kernel zone read 14.35M at 13:09 and 14.59M at 13:21; the reboot cleared it (1,326 raw at 23:02). No run was refused.
- From about 23:15 atlas's long WebKit queue (`wkrun2.sh`) held the WebKit lock. Row 167's first WebKit queue was stopped while it waited, so the seat kept one heavy run at a time; every WebKit cell was then queued behind the Chromium runs in one script (`scripts/qstack.sh`).
- From 23:32 to 00:51 this seat's WebKit runs waited on the lock behind the slider lane's, the dock-rail critic's, sheet-rows', atlas's and Home Assistant's WebKit runs, and once for headroom (load 68 at 00:03). No run was refused. The Chromium follow-ups were chained behind the WebKit queue (`scripts/qtrain.sh`, `qsampler.sh`, `qsampler-wk.sh`), so the seat ran one heavy run at a time.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: in the first part, the first `trees/r85` (rebuilt), `trees/v1112` and `trees/ha`; at 23:44, `trees/base`, `chk`, `r203`, `r218`, `r65`, `r67`, `r68`, `r71`, `r85`, `r86`, `s207`, `v1112` and `x` (27 to 28 MB each) and the nine Vite caches of those trees (10 MB each); then `trees/v1112b`; and at the end the last six.
- At 00:55 the last trees, `trees/h`, `ov`, `r167`, `r64c`, `st` and `x2`, and their five Vite caches. No tree is left; `bash mktree.sh 88bb811f3 <name>` and the patches rebuild any of them.
