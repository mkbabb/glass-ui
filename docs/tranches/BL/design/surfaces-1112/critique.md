# Surfaces lane: critique

## Round 1 (critic, claude-opus-5-5, 2026-12-04 from 00:58)

Read in full: brief B4 (`driver/RELEASE-TRAIN.md` §5), §1.1's surfaces table, §2.2, §2.3, §7 and §8 (L6, L9, L10 and the 07:40, 14:10 and 12-01 amendments); `RELEASE-TRAIN-CHECK.md` round 2 (L3, L6, L9 (b), L10); the orchestrator's 13:08 lines as the task restates them; ROOT.md, SITES.md and LANDING.md; all ten patches and the three over cuts; ports-1112's row 56 root (LANDING, ROOT, critique); sheet-rows' current `cure.patch` and `rows/mb-08.patch`, and phone-register's `cure.patch`. The source each patch touches on `88bb811f3`: `Dialog.vue`, `DialogContent.vue`, `ModalOverlay.vue`, `SheetContent.vue`, `detents/use.ts`, `sheet/styles.css`, `focus-return.ts`, `ladder.css`, `material.css`, `theme/radius.css`, `vite.targets.ts`; reka-ui 2.10.1's modal and non-modal dialog content, FocusScope, DismissableLayer and `useHideOthers`; aria-hidden 1.2.6. Consumers, each at its origin/master: Home Assistant (`a820751bb`; its `sheet_shadow.test.ts`, `core/define.ts` and the tiles at `a2c896719`), keyframes (`64535530`), value.js (`b447e4304`), daraksha (`2ae018b`), atlas (`sci-report` `bbcbd503`, `atlas` `e46ec71`), fourier and gaggle (no glass sheet in either).

The base: release/11.2.0's log read at the start, head `88bb811f3` (unchanged since the build seat's 13:18 note). Trees: `git archive` of `88bb811f3` without `docs/`, each its own git root, node_modules a symlink: `trees/c1-base`, `trees/c1-st` (the ten patches in LANDING's order, 64c last) and `trees/c1-ov` (the train). The critic's cells and unit tests are in `critic-r1/`, its readings in `readings/c1/`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

Five rows hold and can land as LANDING says: 167, 67, 65, 218 (b) and 86. Four rows LANDING marks ready to land do not hold on their own: 85, 71, 68 and 64c. Each fails outside the cell that was read for it. Row 85's hide leaves the page exposed wherever a live region sits beside the modal, as it does in Home Assistant's own tiles. Row 71 clips every short top or bottom sheet's focus rings. Row 68 squares the corners of sheets that do not touch the screen's edge. Row 64c removes the only frost a glass sheet has in engines inside glass's own floor. Row 203 is in review, and it adds one item: under Reduce Motion the spring back moves 360 px in one frame.

### Blocking

**1. Row 85: the hide keeps the whole of any part that holds a live region, so with a live region beside the modal nothing there is hidden.**
- `hideOutside` skips every sibling that `kept()` matches, and `kept()` matches an element that is a live region *or contains one anywhere* (`el.querySelector("[aria-live]") !== null`). That sibling stays exposed whole.
- aria-hidden does not do this. It adds each `[aria-live]` and `script` to the elements it keeps, keeps their ancestors, and descends into each kept ancestor to hide its other children (`aria-hidden/dist/es2015/index.js`, `keep` and `deep`, lines 45 to 61 and 131 to 133). The comment "as aria-hidden keeps them" does not match the code.
- Home Assistant's layout puts a live region beside the layer in the cards that open sheets. `KitBox` renders `.glass-root` holding the tile, then `.glass-layer` (`core/define.ts:100-110`). The tiles carry live regions: GlassHome's headline (`GlassHome.ts:118`), the lock's and the garage's state lines (`lock.ts:409`, `garage_sheet.ts:75`), presence words (`room_presence.ts:230`) and a row's error (`row.ts:63`). Glass's own parts carry them too: GlassDock's run status (`GlassDock.vue:811`), LabeledField's error, the Toaster's region, PagerDots, CarouselPager, DeckStage, InfiniteScroll and SortableList.
- Read (`critic-r1/c1.spec.ts`, "c1 live": glass's modal Dialog two shadow roots deep through a ConfigProvider, as `KitBox` does, with `<p aria-live>` in the page behind and in the card beside the layer). On the stack, Chromium at 390 and 1440 and WebKit at 390: "Page behind" and "Card behind" are both in the accessibility tree (count 1 each). The dialog is found by role. On the base, the dialog itself is missing from the tree (aria-hidden's fault, as ROOT says).
- Unit (`critic-r1/c1-shadow-live.test.ts`): on the stack, two roots deep, `{"page":false,"card":false}` (neither hidden). The light-DOM control with the same live regions hides both on the base and on the stack.
- Home Assistant's own `sheet_shadow.test.ts` passes on the cure only because its page is an empty `main` and its KitBox holds nothing but the sheet. The lane's unit test and browser cells have the same shape.
- Cure, at the root: keep each live region (and each `script`) with its ancestors at every level, and descend into a kept ancestor to hide its other children, as aria-hidden does. Add the c1 live cell (or a live region in `shadow-modal.ts` and the unit test) as the witness, in both engines.

**2. Row 71: every top or bottom sheet without rungs now clips at its region's edges, including sheets whose content fits.**
- The cure gives the region `overflow-y: auto` on every such sheet. Beside it, `overflow-x` computes to `auto`, so the region clips on both axes and scrolls sideways when anything is wider than it.
- The detented arm's own comment names this clip, and that arm stands the ring's reach into the plate's padding (`padding-inline: var(--_sheet-ring-reach)`, the matching negative margin, `overflow-x: hidden` on the body; `sheet/styles.css:229-260`). Row 71's arm takes none of it.
- Read (`c1.spec.ts`, "c1 ring": a bottom sheet with no rungs, a full-width Button last in it, focused by Tab, and a row that bleeds to the plate's edge by a negative margin). Chromium at 390:
  - Base: the region computes `overflow: visible`, and the ring paints left of the button. The band 2 to 4 px out reads 69.5 against the pad's 113 (luminance, 0 to 255).
  - Stack: the region computes `auto`/`auto`, and the same band reads 114.4 against the pad's 114.4. The ring is cut on its inline edges, and on its block end, since the button ends where the region ends (831 = 831).
  - The bleeding row makes the region scroll sideways: 376 px of content in 364 at 390 in both engines, and 1418 in 1398 at 1440 in Chromium. The base has no scroll container there.
  - At 1440 in Chromium it reads the same. WebKit does not move focus to a button by Tab, so the ring's paint is a Chromium reading. The sideways scroll and the computed overflow were read in both.
- Glass's own story `demo/stories/containers/sheet.stage.vue` renders exactly this shape (a bottom sheet without rungs, a full-width Input). Among the consumers, daraksha's bottom drawer already uses `scroll`, which clipped before, and the other glass sheets they render are side or detented sheets. So the change reaches sites through their short top and bottom sheets.
- Owed: bound and scroll the region without clipping what fits. For example, take the detented arm's ring reach and `overflow-x` rule for this arm. Then read a focused full-width control and a bleeding row as the witness beside MB-13's tall cell.

**3. Row 68: the anchored corners are squared whether or not the plate touches that edge.**
- The rule keys on `data-side` alone. A sheet set in from its edge is a supported shape, as SheetContent's own comment says: "A site can set a sliding sheet in from its edge (atlas's filter drawer, a card inset by its family space)" (`SheetContent.vue:432-434`, `edgeGap`).
- keyframes' phone sheet is a bottom detented sheet lifted above its menubar (`bottom: var(--stage-bottom-inset)`, `ControlsPaneWrapper.vue:700-708`, keyframes `64535530`).
- Read (`c1.spec.ts`, "c1 lift"), Chromium at 390 and 1440 and WebKit at 390:
  - A bottom sheet 80 px above the screen's edge reads `24 24 0 0` on the stack and `24 24 24 24` on the base.
  - A right sheet set 12 px in from its edge reads `24 0 0 24` on the stack and `24 24 24 24` on the base.
- That breaks "every framed corner rounded" on a plate that floats. The home-bar pad lands inside keyframes' lifted sheet too, which already clears the home bar, so on an iPhone its bottom clearance doubles. SITES does not name keyframes.
- Owed: square and pad only a plate whose anchored edge is flush with the viewport (the gap SheetContent already reads, or the same test for the detented arm), with the lifted and inset cells as witnesses. Name keyframes in SITES if anything still reaches it.

**4. Row 64c: removing the plate's blur leaves a glass sheet with no frost wherever the band cannot be placed.**
- The graded band is placed only by anchor positioning (`top/right/bottom/left: anchor(...)`, `sheet/styles.css:444-448`), with no fallback.
- Glass's CSS floor is `chrome120`, `firefox114`, `safari16.4`, `ios16.4` (`vite.targets.ts:5-9`). Anchor positioning arrived in Chrome 125 and Safari 26 (iOS 26).
- So on Safari and iOS 16.4 to 18.x, on Chrome 120 to 124, and on Firefox until it ships anchor positioning:
  - the band's insets are invalid and it has no box;
  - the plate's rung blur, the "second sample" this patch removes, is the sheet's only frost.
  - After the patch, the text of a glass sheet there sits on an unfrosted plate.
- The lane read the frost's range in Chromium, which places the band. In WebKit 2287 it read only computed filters (its headless screenshot shows no frost through either filter, as ROOT says). So no reading covers an engine where the band has no box, and that is where this change matters most. This is O-377a's LF-9 ("a glass Sheet's lens with no fallback for anchor positioning"). §8's L6 gives LF-9 to this lane to read first, and it was not reached.
- Owed: route 64c with LF-9. Either LF-9's fallback for the band lands first, or 64c keeps the plate's blur where anchor positioning is unsupported. The orchestrator rules which form the no-masking law allows.

**5. Row 203 (in review): under Reduce Motion the refused fling springs back in one frame.**
- Read (`c1.spec.ts`, "c1 reduced refused", Home Assistant's held sheet, `reducedMotion: "reduce"`). In Chromium at 390 and 1440 and WebKit at 390, the sheet goes from where the finger let it go (739.8 px at 390, 765 at 1440) to its rung (379.8, 405) between two frames: 360 px in one frame. P0 is one of the patch rule's published floors.
- The base is worse there: the sheet fades to opacity 0 and rests at 844 px, still open and modal. But the cure adds a one-frame jump, and ROOT's "What was not run" lists Reduce Motion for rows 65 and 71 only.
- The engine's own reduced register is a fade ("the sheet fades in and out instead", `detents/use.ts` header). Owed, with MB-08's ruling: the reduced spring back fades out where the finger let go and in on its rung, and the reduced cell is its witness.

### What holds

- **Apply.** Each of the ten patches applies alone to `88bb811f3`, and all ten stack in LANDING's order (`c1-st`). The train applies in full: phone-register (`ae79b66d…`), sheet-rows' `cure.patch` as it stands now (`b857b010…`), the three over cuts, then 68, 67, 65, 71, 218, 86 and 64c (`c1-ov`). sheet-rows changed once more after the build seat's snapshot (`ded6d08c…`, 23:35). The only difference is one test hunk (`startTime(at: number | null)`), and every cut still applies over it. LANDING should name the copy it was last checked on.
- **Suites and types.** On the stack, the dialog, sheet, command, card and motion suites pass: 44 files, 228 tests (`readings/c1/st-unit.log`). `vue-tsc --noEmit` on the source config is clean (`st-typecheck.log`).
- **The seat's cells.** They bite on the base and hold on the stack:
  - On the base, the seat's cells read red: 12 in Chromium at 390 (rows 85 ×4, 68, 203, 67 ×2, 65/207 ×3 and the sampler), 13 in WebKit at 390 (the same, and the rise), and 13 in Chromium at 1440 (the same, and row 167's label and row).
  - On the stack: all of them pass in Chromium at 390 and 1440 and in WebKit at 390. WebKit at 1440 was not read (below).
  - This adds WebKit on the base, which the seat read only on the stack.
- **Row 167.** It holds as LANDING says.
  - On the base at 1440 in Chromium, the label and the row do nothing (`checked: false, rowClicks: 0`). On the stack both answer, and the rise settles on 0.9 at both forms.
  - The arm-then-drag design is sound. Document listeners in the capture phase hear the press out. Capture is taken only past the slop, and released only if held. A close or unmount while the press is armed removes the listeners. Row 56's root is carried, as the ports critic routed it.
  - The over cut is in review with sheet-rows, as LANDING says.
- **Row 203's kept fling** (the case every site meets) leaves as on the base. Chromium at 390:
  - Base: 739.8 → 777.6 → 795.4 → … gone at 253 ms.
  - Stack: 739.8 → 776.1 → 791.0 → … gone at 262 ms.
  - Neither moves back up, and the host is asked once (`c1 kept`). The kept close reuses the seated travel spring once `open` falls, so the finger's speed carries.
- **Row 65.** The standing exits cell holds for the sliding sheet whose exit it moves (Chromium at 1440):
  - Base: 30 moving frames, the largest frame 3.9 % (right) and 4.6 % (bottom) of the travel.
  - Stack: 27 frames, 5.1 % and 4.8 %.
  - Under Reduce Motion both fade over 24 to 25 frames, at most 0.056 a frame.
- **Row 85's other edges hold.**
  - Reka's FocusScope keeps its Tab loop in non-modal content (`loop` is always set), so Tab still wraps inside the modal.
  - Glass's `onCloseAutoFocus` still returns focus to the trigger after a scrim press.
  - Presses and focus inside the layer read as inside in a shadow root (reka's capture handlers on the layer).
  - The portal target can only come from the ConfigProvider or `body`, so `useInShadow` sees every case.
  - The light DOM keeps reka's path. Five opens and closes leave nothing hidden (`critic-r1/c1-light-rounds.test.ts`, both motion modes).
- **Semver.** No public name is added. `shadow-modal.ts` is in no barrel and no package entry, and no token or prop changes.
- **Rows 67, 218 (b) and 86** hold as read. The Card README's claims match `material.css:96-101` and the ladder.
- **The register lint** is clean on LANDING, ROOT, SITES and every patch.

### Should fix (not blocking)

- **Row 65's src comment** says the rebound carried the sheet "18 px at 1440, 33 px at 390". ROOT's own readings are 16.2 and 15.9 px at 1440, 12.3 and 14.9 px at 390, and 86.5 px for the tall sheet. Correct the numbers or drop them.
- **Row 67.** A resting Surface inside a Dialog now paints 24 px, the Dialog's own corner, where it painted 16. An Alert stays at 16 (`c1 nested`, Chromium at 390 and 1440 and WebKit at 390). That follows the brief, which publishes the corner as the Sheet does. SITES says "a plain glass plate", and a site reading it will not know that means `<Surface>`, so name it. By the source, DataTable, EasingPicker and MusicStaff also paint a rung class.
- **Row 167.** The move that crosses the slop moves nothing, and the next move carries the whole distance from the press. In the fling cells the first in-drag frame steps 120 px where the base steps 60. With a finger that is the slop plus one move. No cell reads drag tracking (ROOT says so); one is owed before the record claims the point stays under the finger.
- **Row 85's notes.** Once item 1 is cured, tell Home Assistant that its test passes on a bare kit box, and that its tiles' live regions were the case read.
- **SITES' atlas line.** Speedtest's readout sheet is glass 6's `Drawer` (`@mkbabb/glass-ui/drawer`; sci-report's origin/master pins glass 6.0.0). Row 68 reaches it only once atlas moves to SheetContent. Say so, or the line reads as advice for today.
- **ROOT's "not run" list** can drop the exits cell (read here, it holds) and add row 203 under Reduce Motion.

### Row by row

| row | LANDING | critic |
| --- | --- | --- |
| 85 | ready to land | does not hold: item 1 |
| 68 | ready to land | does not hold: item 3 |
| 203 | in review, ruling owed | in review; item 5 added |
| 167 | ready to land (over cut in review) | holds |
| 67 | ready to land | holds; SITES names Surface |
| 65 | ready to land | holds; the src comment's numbers. Row 207's tall cell still needs row 71 |
| 71 | ready to land | does not hold: item 2 |
| 218 (b) | ready to land | holds |
| 86 | ready to land | holds |
| 64c | ready to land | does not hold: item 4, route with LF-9 |
| 218 (a), 200, 205, 72, 202 | routed or read | the dispositions stand on the record read |

### What the critic ran, and what it did not

- **Browser.** Each run went through `guarded`, with `--workers=1`, one browser, the tree's own Vite cache and port, and WebKit 2287 under `--exclusive webkit` (`critic-r1/run.sh`, `c1.config.ts`). Each run took the seat's four specs and the critic's: base and stack in Chromium at 390 and 1440, and in WebKit at 390.
- **Unit.** vitest `--maxWorkers=2` through `guarded --light`.
- **Not run.**
  - WebKit at 1440, base and stack. The stack's run waited on the WebKit lock from 01:30, behind another session's WebKit queue, and the critic stopped it at 02:03 without retrying (`readings/c1/st-webkit-desktop.log`). The seat's own WebKit cells at 1440 on its stack (`readings/st-webkit-desktop.log`) are the only WebKit reading at that form.
  - Dark mode: every critic cell reads geometry, paint or the accessibility tree, and none depends on the theme.
  - An engine without anchor positioning (item 4 rests on the source and the targets).
  - A real phone.
  - The GPU lane: no claim here needs it.

### Machine and deletions

- Zone 3.4k at 00:58. Disk 183 GB free. No run was refused.
- The WebKit lock was waited on twice: about 9 minutes for the base at 390, and 33 minutes for the stack at 1440, which was then stopped.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  - at 01:32, `trees/c1-ov`, `trees/c1-base` and `cache/vite-c1-base`;
  - at 02:04, `trees/c1-st` and `cache/vite-c1-st`.
  - The empty `trees/` and `cache/` folders are left: the permission check refused `rmdir`, and it was not tried again.
