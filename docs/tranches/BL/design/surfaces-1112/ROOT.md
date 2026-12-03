# Surfaces lane, round 1 (build seat, claude-opus-5-5, 2026-12-03 from 13:08)

Base: a git archive of release/11.2.0 at `8a6228b55` (11.2.0-rc.3 with 11.1.4 merged in; not pushed, read in `~/Programming/.glass-release-1120`), excluding `docs/`, in `trees/base`, its own git root. Each row's tree is the same archive with that row's patch (`trees/r85`, ...). Harness, witnesses and scripts are in `harness/` and `scripts/`; readings in `readings/`.

The kernel zone read 14.35M at 13:09 and 14.59M at 13:21 (about 1.2M an hour), so the guard's refusal falls near 14:30. Browser cells are taken first and kept short.

## Row 85: a modal inside nested shadow roots hides only what lies outside its content

**Cause.** glass's `DialogContent` and `SheetContent` render reka's modal content, which calls aria-hidden's `hideOthers(content)` against `document.body` (`reka-ui/dist/Dialog/DialogContentModal.js`, `shared/useHideOthers.js`). aria-hidden 1.2.6 reaches through one shadow root only (`unwrapHost` returns the nearest host). Two shadow roots deep the host is not in `body`: it logs "aria-hidden ... in not contained inside ... Doing nothing", keeps nothing, and marks every child of `body` hidden, the open content's own host among them. One shadow root deep it keeps the host but hides nothing inside the shadow root, so the page beside the layer stays in the tree. reka's focus trap listens on `document`, where a focus inside a shadow root reads as the host, so inside a shadow root it traps nothing on any base. reka exports no way to give its modal content another hide, and reka-ui and aria-hidden are external to glass's build.

Home Assistant also names a second fault with the same root: from the third close the page stays hidden (R15-DOCK, R15-D5). reka's `useHideOthers` never clears `undo` after the watch runs it, so the unmount runs it a second time.

**Cure** (`r85.patch`). Where the content will land in a shadow root, glass owns the modal's hide:
- `_shared/overlay/shadow-modal.ts` (new). `useInShadow` reads reka's portal target as reka's Teleport resolves it (`to`, else the ConfigProvider's `teleportTo`, else `body`). `hideOutside(content)` walks from the content up through each shadow root to `body`, and at each level marks hidden every element beside the path; live regions and scripts stay, as aria-hidden keeps them. Elements already hidden stay hidden, and a count per element lets two modals stack. `useShadowModal` runs that from the content's mount to its unmount. While it is active, a focus outside or a right press outside closes nothing, as reka's modal content holds.
- `Dialog.vue` provides the declared modality and hands reka `modal && !inShadow`. In a shadow root reka renders its non-modal content, which calls no `hideOthers`.
- `DialogContent.vue`, `SheetContent.vue` and `ModalOverlay.vue` take reka's root through `useDialogRoot()`, the same object with the declared `modal`. So the scrim, `aria-modal`, the shortcut barrier, the outside press, the modal order and `data-modal` read as a modal. One line in each file, plus the two outside handlers on the content.
- Light-DOM dialogs are unchanged: `inShadow` is false and reka's modal path runs as before.

**What changes in a shadow root besides the hide.** reka's modal content sets `pointer-events: none` on `body` while open, and its non-modal content does not. glass's scrim (`ModalScrim`, `pointer-events: auto` while open) still takes every press in the viewport in the content's own stacking context. A press on something stacked above the layer outside it (a host's own header above its card) now reaches that element. It still closes the sheet, as before. Light-DOM dialogs keep reka's body rule.

**Readings.**
- Unit, happy-dom (`harness/dialog-shadow-hide.test.ts`, run in `tests/components/dialog/`): a Dialog and a Sheet two shadow roots deep through `ConfigProvider teleportTo`, three opens and closes each; a Dialog one shadow root deep; a light-DOM control.
  - Base: 3 failed, 1 passed (`readings/base-r85-unit.log`). Two deep, aria-hidden logged (dialog and sheet). One deep, the card beside the layer stays exposed. The light-DOM control passes.
  - Cure: 4 passed (`readings/cure-r85-unit.log`). The content is found by role in the layer, with `aria-modal="true"`. Nothing is logged. The body child holding it is not hidden, the page beside it is, and so is what lies beside its host and its layer at each level. Nothing on its path is hidden, and after each of three closes nothing stays hidden.

## Home Assistant's reading: its bottom detented opaque sheet at 390 (rows 68 and 203)

`harness/ha-sheet.ts` builds the house's phone sheet as `frontend/src/tiles/sheet.ts` does at `a2c896719`: glass's modal Dialog, SheetContent on the bottom edge, detents 0.55 and 1, `surface="opaque"`, a DialogHeader with its title, a body of 30 rows that scrolls. With `held=1` the host refuses every close (its held sheet). Cells: `harness/ha-sheet.spec.ts`, 390 × 844, Chromium by CDP touch and Playwright WebKit 2287 by mouse (WebKit's touchscreen can tap but not drag).

On the base, both engines read the same (`readings/base-ha-chromium.log`, `readings/base-ha-webkit.log`):
- It opens at its 0.55 rung (top 379.8 of 844), rising over about 450 ms with no step, opaque, its body scrolling, no console error.
- All four corners are 24 px: the two anchored bottom corners are rounded (row 68).
- Its bottom pad is 12 px, and no sheet rule reads `safe-area-inset-bottom` (row 68).
- A fling down from the grip that the host refuses: the sheet asks to close, the host keeps it open, and it slides to y = 844 and rests there, open, modal and at opacity 1 with its top at the screen's bottom edge, out of sight (row 203).
