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

## Round 2 (critic, claude-opus-5-5, 2026-12-04 from 05:45)

Read in full: LANDING.md (round 2, on `b3939cbb8`), ROOT.md, SITES.md, `r2a/LANDING.md`, round 1's critique above, and every patch LANDING names, each checked against its sha256 prefix: `r85` (`e42096c6…`), `r71` (`635ea815…`), `r68` (`b887d261…`), `r203` (`200cf0db…`), `r167` (`74a0a06c…`), `r64c` (`c69c8c52…`), `r65` (`367607a8…`), `r67` (`7f808f2a…`), `r218` (`f68d8268…`), `r86` (`3b46c9b6…`) and `lf2` (`a8b4de66…`). Also §1.1, §2.2, §2.3, brief B4, §7 and §8 of `driver/RELEASE-TRAIN.md` and rounds 1 and 2 of `RELEASE-TRAIN-CHECK.md`; sheet-rows' MB-08 candidate (`readings/r3/mb-08.cand.38384053.patch`) and its `r3/over203` cut; the slider lane's 149, 219 and M-15 patches; the source each patch touches on the base. Consumers, read-only at origin/master: Home Assistant (`a820751bb`, and its live tiles at `8d76c2d6e`: `tiles/sheet.ts`, `tiles/keyboard.ts`, `tiles/css/sheet.css`), keyframes (`ControlsPaneWrapper.vue`), atlas (`atlas` `e46ec71`, `sci-report` `bbcbd503`), daraksha, value.js, fourier and gaggle. Atlas's live line (`~/Programming/.u-build/lv-atlas`) is not on this machine, so SITES' atlas section was read against those two checkouts only.

The base: release/11.2.0 at `b3939cbb8`, as LANDING. The head moved twice during the round, to `f9115f69a` and then `49cc730ea` (06:04). Neither move touches a file any patch touches (the Blob, scroll-ring, fourier-field and viz-reveal rows), and every patch still applies there alone and stacked (`readings/c2/stackcheck.txt`). Trees: `git archive` of `b3939cbb8` without `docs/`, each its own git root, node_modules a symlink: `trees/c2-base` and `trees/c2-st` (all eleven patches in LANDING's order). The critic's cells and units are in `critic-r2/`, its readings in `readings/c2/`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

Rows 71, 203, 167, 65, 67, 218 (b) and 86 hold as LANDING places them, with the should-fix lines below. Round 1's five items are answered: the live-region hide (the seat's "r3" headline cells, read here in both engines), the ring and bleed (the seat's cells, not rerun here), the flush-only corners ("c2 lift down" below), the reduced spring back (the seat's unit, red on the base here) and 64c's routing. Two rows LANDING marks ready to land do not hold on their own. Row 85 throws on a server render, where the base renders. Row 68 takes the home-bar pad out of the sheet's floor, and its `data-flush` goes stale on a plate that moves while open, which is how Home Assistant lifts its sheet above the keyboard. Each cure is a few lines in the row's own files.

### Blocking

**1. Row 85: a `<Dialog>` rendered on a server throws `ReferenceError: Element is not defined`.**
- `useInShadow()` (`_shared/overlay/shadow-modal.ts:38`) reads `to instanceof Element && to.getRootNode() instanceof ShadowRoot` inside a computed, and `Dialog.vue:45` reads it in render (`modal: modal.value && !inShadow.value`). `x instanceof Element` throws when `Element` is undefined, whatever `x` is, so every server render of a page holding a `<Dialog>`, closed or open, with or without a ConfigProvider, fails.
- Read (`critic-r2/c2-ssr.test.ts`, node environment, `renderToString` of a closed `Dialog` with `DialogContent` and `DialogTitle`, config `critic-r2/ssr.config.ts`): the stack throws, with a Vue render warning at `<Dialog>`, and returns no HTML (`readings/c2/c2-st-ssr.log`). The base renders (`c2-base-ssr.log`).
- Reach: daraksha prerenders with vite-ssg and today keeps its Dialogs on the client, so its build passes. Glass's source guards its DOM reads in 99 places (`typeof window`, `typeof document`), and the other `instanceof` reads in this patch (lines 104 and 129) run in handlers and watchers, after mount.
- Cure: read the portal target's root without the global constructors in render, for example `typeof ShadowRoot !== "undefined" && to instanceof Element && …`, or a duck-typed `to?.getRootNode?.()` with a `host`. Keep `c2-ssr.test.ts` (or its like) as the witness.

**2. Row 68: on a flush bottom sheet with snap points, the home-bar pad is taken out of the floor, so at a low rung the head is crushed.**
- The flush rule sets `padding-block-end: calc(var(--space-family) + env(safe-area-inset-bottom, 0px))`. `--_sheet-floor` (`sheet/styles.css:769`) counts the plate's padding as `2 * var(--space-family)`, so with a home bar the floor is short by the inset, and the head and region shrink by it.
- At a low rung the plate's foot, pad included, lies below the screen (the floor's translate), so the pad buys nothing there and costs the head.
- Read (`critic-r2/c2.spec.ts`, "c2 floor": a detented bottom sheet at 0.12, a header with the ✕, rows; `viewport-fit=cover`; the bottom inset set to 34 px through CDP's `Emulation.setSafeAreaInsetsOverride`). Chromium:
  - At 390 on the stack the head is 18 px tall and the region 111; the base gives 46.3 and 145. With the inset at 0 both trees read 46.3 and 145.
  - At 1440 on the stack: head 26 px and region 131; the base gives 52.8 and 165.
  - WebKit has no inset override, so this cell reads only the zero inset there, which matches.
- Cure: count the flush pad in the floor. For example, the flush bottom rule sets the plate's end padding as a variable the floor reads in place of the second `var(--space-family)`. Keep "c2 floor" at inset 34 as the witness.

**3. Row 68: `data-flush` is read at mount and as each open or close starts, so a plate that moves while open keeps the old reading.**
- The watch is `[open, contentAnchorEl]` (`SheetContent.vue`, "THE GAP TO THE EDGE"). Nothing re-reads the gap when the plate moves without an open or close.
- Home Assistant moves its open sheet: `tiles/css/sheet.css:62` sets `bottom: var(--keyboard, 0px)`, from the visual viewport (`tiles/keyboard.ts`), so the sheet stands on the keyboard while a field is typed in. SITES tells Home Assistant to drop its own home-bar pad and rely on glass's.
- Read ("c2 lift", the same sheet moved 300 px by its `bottom` while open). Chromium at 390 and 1440, and WebKit at 390:
  - Opened flush, then lifted: still `data-flush`, radii `[24, 24, 0, 0]`, gap 300. The square corners and the home-bar pad float above the keyboard.
  - Opened lifted, then lowered to the edge: no `data-flush` at gap 0, so four round corners and, on a phone with a home bar, no home-bar pad. With Home Assistant's pad dropped as SITES asks, the last row sits under the home bar.
  - The base has no flush state, so both read four round corners there.
- Cure: re-read the gap whenever the plate can have moved while open, at least on the viewport's resize (window and `visualViewport`, which is how a keyboard lift arrives) and as the plate settles; or keep the corners and the pad off a measured state and say in SITES what a lifted sheet does. Keep "c2 lift" as the witness.

### What holds

- **Apply.** Each of the eleven patches applies alone to `b3939cbb8` and to `49cc730ea`, and all eleven stack in LANDING's order on both (`apply-alone.txt`, `apply-stack.txt`, `stackcheck.txt`). The slider lane's 149, 219 and M-15 apply before and after the stack. The dock-rail cure applies over the stack, and GM-5 and GM-12 with a clean three-way.
- **MB-08.** Sheet-rows' candidate meets rows 68, 167 and 203 in the regions LANDING names (`SheetContent.vue`, `detents/use.ts`), and applies plain with 65, 71 and 64c. Row 85 needs a three-way over MB-08 and has no conflict, so "does not meet it" in LANDING is loose by one context hunk.
- **Suites.** On the stack the row units pass (39 files, 251 tests, `st-unit.log`), and `vue-tsc --noEmit` is clean. The rows' new tests on the base fail 31 of 60 (`base-rowunits.log`). The gate suite, overfit gate included, fails the same 29 tests on both trees, the `dist` and `docs/` cells an archive without either cannot pass (`st-gates.log`, `base-gates.log`).
- **Row 85's nesting.** The seat's "r3" cells (seven roots, dark, Reduce Motion, three closes, focus): on the stack 12 of 12 pass in Chromium at 390 (`st-r3-chromium-phone.log`); on the base 5 fail: the three nest cells (light, dark, Reduce Motion) and two focus cells (`base-r3-chromium-phone.log`). In WebKit at 390 on the stack all 12 pass (`st-webkit-phone.log`). A nested Dialog over a Sheet in a shadow root hides the Sheet while it is open and leaves nothing hidden after either close order (`c2-nested.test.ts`); the base hides the nested Dialog itself. The trap in a shadow root is the base's. `focusedElement()` is exported only through the internal overlay barrel, so no public name is added.
- **Row 71.** A short top or bottom sheet without rungs lays out to the pixel as on the base in Chromium at 390 and 1440 ("c2 fit": plate, ✕, head, paragraph, footer and action boxes equal), and WebKit at 390 gives the same boxes on the stack. Round 1's ring and bleed cells are the seat's readings in ROOT, not rerun here.
- **Row 203.** The fling to 0 asks the host once, springs back when it refuses, and under Reduce Motion fades out and in at its rung (the seat's unit, red on the base). The kept close is as round 1 read it.
- **Row 167.** After the slop the edge tracks the pointer from the press: pointer 3, 9, 20, 40, 70 px gives edge 0, 0, 20, 40, 70 (`c2-drag.test.ts`, `st-c2units.log`). A tap is a tap.
- **Row 67.** The relay reaches rung plates (`ladder.css`) and Configurator-style nests. SegmentedTabs' vertical indicator publishes its own relay (`segmented.css:148-149`), so it is unchanged inside a Dialog, and menus teleport out of the Dialog.
- **Rows 218 (b) and 86** hold as read. The Card README's claims match the ladder and `material.css`.
- **Semver.** No public name is added: `shadow-modal.ts` is under `_shared`, which `scripts/lib/subpath-policy.mjs` marks internal, and no prop, emit, token or entry changes.
- **Register.** The lint is clean on LANDING, ROOT, SITES and every patch. No src comment carries an id. SITES is signed.
- **Routing.** 64c stays with LF-9 and LF-2 with the owner's look, as LANDING says.

### Should fix (not blocking)

- **Row 71 clips what a sheet draws past its own top edge.** The region now scrolls, so its overflow is hidden on both axes. In "c2 clip" a menu drawn 35 px above a short sheet's first row is cut at the plate's top, and a press there lands outside the sheet (`div[]` on the stack, the menu on the base), in Chromium at 390 and 1440 and WebKit at 390. Glass's own menus, popovers and tooltips teleport out of the sheet, so only a site's inline overlay meets it. SITES' "a sheet whose content fits looks the same as before" should say so.
- **SITES' atlas lines.** Line 36 calls the Filters drawer "set in from the side", and line 37 says it now scrolls inside. Row 71 touches only top and bottom sheets, so a side drawer is unchanged. Neither atlas checkout I could read (`atlas` `e46ec71`, `sci-report` `bbcbd503`) has a SheetContent Filters drawer, and the live line is not on this machine.
- **SITES' "a plain glass plate"** (Everywhere, first line), carried from round 1: name `<Surface>` and the rung-classed parts.
- **Row 167's crossing move** applies nothing (pointer 9, edge 0), and the next move carries the whole distance. Applying the move that crosses the slop removes the one-event lag.
- **Row 68's right-edge gap** now reads `document.documentElement.clientWidth`. That is right for a classic scrollbar, and no cell reads it: Playwright hides scrollbars.
- **LF-2's and 64c's tests** match the stylesheet's text by regular expression (`chip-stadium.test.ts`, the graded-edge test). When those rows land, a computed-style read is the witness the overfit rule asks for.

### Row by row

| row | LANDING | critic |
| --- | --- | --- |
| 85 | ready to land | does not hold: item 1 |
| 71 | ready to land | holds; SITES on the clip |
| 68 | ready to land | does not hold: items 2 and 3 |
| 203 | ready to land | holds |
| 167 | in review with sheet-rows | holds; the crossing move |
| 64c | routed with LF-9 | routed, as read |
| 65 | ready to land | holds |
| 67 | ready to land | holds; SITES names Surface |
| 218 (b) | ready to land | holds |
| 86 | ready to land | holds |
| LF-2 | in review, the owner's look | in review, as read |
| 202, 218 (a), 200, 205, 72, L6 | closed or routed | as `r2a/LANDING.md` placed them |

### What the critic ran, and what it did not

- **Browser.** Each run went through `guarded`, with `--workers=1`, one browser, the tree's own Vite cache and port, and WebKit under `--exclusive webkit` (`critic-r2/run.sh`, `c2.config.ts`). The critic's cells ("c2 floor", "c2 lift", "c2 clip", "c2 fit") on base and stack in Chromium at 390 and 1440; the seat's "r3" cells on base and stack in Chromium at 390; both sets on the stack in WebKit at 390.
- **Unit.** vitest `--maxWorkers=2` through `guarded --light`: the row units, the overfit gate, `c2-drag`, `c2-nested` and `c2-ssr` on both trees.
- **Not run.**
  - WebKit on the base, and WebKit at 1440. The stack's WebKit run waited 15 minutes on the lock behind three other sessions.
  - The critic's cells in dark: each reads geometry, the accessibility tree or a server render, none of which depends on the theme. The seat's dark and Reduce Motion variants of "r3" were read.
  - The home-bar inset in WebKit (no override there) and on a real phone.
  - A classic scrollbar (row 68's right-edge read).

### Machine and deletions

- Zone 22k at 06:13 (`zone.log`). Disk 159 GB free. No run was refused or stopped.
- The stack's WebKit run waited on the lock from 06:01 to about 06:16, then ran in 59 s.
- Not deleted: `trees/c2-base` (28 MB), `trees/c2-st` (29 MB), `cache/vite-c2-base` and `cache/vite-c2-st` (10 MB each). The permission check refused the `rm` at 06:15, and it was not tried again, so nothing was logged in `DELETED.tsv`. Each holds only a `git archive` of `b3939cbb8` (the stack with the eleven patches) and the critic's copied cells, and can go.

## Round 3 (critic, claude-opus-5-5, 2026-12-04 from 07:10)

Read in full: LANDING.md (round 3, on `49cc730ea`), ROOT.md, SITES.md, rounds 1 and 2 above, and every patch LANDING names, each checked against its sha256 prefix: `r85` (`3bc0dd7c…`), `r71` (`635ea815…`), `r68` (`786bedd6…`), `r203` (`200cf0db…`), `r167` (`7a7a8359…`), `r64c` (`c69c8c52…`), `r65` (`367607a8…`), `r67` (`7f808f2a…`), `r218` (`f68d8268…`), `r86` (`3b46c9b6…`) and `lf2` (`a8b4de66…`). Also brief B4 and §8 of `driver/RELEASE-TRAIN.md`, round 2 of `RELEASE-TRAIN-CHECK.md`, sheet-rows' three MB-08 cuts (`rows/mb-08.patch` `48d8f424…`, `mb-08.over-r203.patch` `71c5bb4b…`, `mb-08.over-surfaces.patch` `9e4894cc…`), the slider, dock-rail and Blob patches for stacking, and reka-ui 2.10.1's `DialogContentNonModal.js` and `DismissableLayer`. Consumers, read-only at origin/master: daraksha (`2ae018b`), value.js (`b447e4304`), fourier (`8fa4188`), gaggle (`648b2b05`), keyframes (`64535530`), atlas (`e46ec71`) and Home Assistant (`a820751bb`, its tiles at `8d76c2d6e`). Atlas's live line is still not on this machine.

The base: release/11.2.0 at `49cc730ea`, read at the start and again at 07:36 (unchanged). Trees: `git archive` of `49cc730ea` without `docs/`, each its own git root, node_modules a symlink: `trees/c3-base`, `trees/c3-st` (all eleven in LANDING's order) and `trees/c3-one` (each row alone for its units; then row 85 alone, and row 85 with the cure below, in the browser). The critic's cells are in `critic-r3/`, its readings in `readings/c3/`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

Rows 71, 68, 203, 65, 67, 218 (b) and 86 hold as LANDING places them, with the should-fix lines below. Round 2's three items are answered: a closed Dialog or Sheet renders on a server (`dialog-ssr.test.ts`, 4 of 4 on the stack, `st-ssr.log`), and row 68's floor counts the home-bar pad and its gap follows a plate the site moves ("c2 floor" and "c2 lift" green on the stack in both engines at both forms, the floor at a 34 px home bar in Chromium). One row LANDING marks ready to land does not hold on its own. Row 85 now reads focus through open shadow roots and then tests it with a plain `contains`, which stops at a shadow root. So in a Dialog or Sheet in the regular page, focus inside a web component in the content drops to `body` for the whole exit, where the base sends it to the opener on the first frame. The cure is a few lines in the row's own files; it is cut and read below.

### Blocking

**1. Row 85: in a Dialog or Sheet in the regular page, focus inside a web component in the content falls to `body` for the length of the exit.**
- Cause. The close watch in `DialogContent.vue` and `SheetContent.vue` now reads `const active = focusedElement()` where the base read `document.activeElement`, and returns focus to the opener only if `resolveContentEl()?.contains(active)`. `focusedElement()` descends into open shadow roots, so with focus in an `<input>` inside a custom element it returns that input. `Node.contains` does not cross a shadow root, so the content does not contain it, and the watch leaves focus where it is. The base read the custom element itself, which the content contains.
- Read (`critic-r3/c3.spec.ts`, "c3 wc": a modal Dialog, and a bottom Sheet, in the regular page, opened by reka's `DialogTrigger`, holding `<x-field>`, a custom element whose open shadow root holds an input; the input clicked, then Escape; where focus sits filmed on every frame of the close):
  - The base: focus is on the opener from the first frame of the exit. Chromium at 390: 0 of 24 leaving frames (Dialog) and 0 of 32 (Sheet) hold focus elsewhere. WebKit at 390: 0 of 13 and 0 of 17. Chromium at 1440 passes.
  - The stack: Chromium at 390, focus stays in the input for 2 frames, then sits on `body` until the content unmounts; it reaches the opener at frame 24 (Dialog) and 29 (Sheet). WebKit at 390: the input for 1 frame, then `body`, the opener at 13 and 16. Chromium at 1440 fails the same.
  - Row 85 alone on `49cc730ea`, Chromium at 390: the same as the stack (24 and 32 frames on the input or `body`). So it is this row's.
- Reach. Any site that puts a web component with a focusable inside it (a design system's field, a math input, an embed) in a glass Dialog or Sheet. No consumer at origin/master does today (a `git grep` for custom element definitions, `attachShadow` and the common component prefixes in all seven). But SITES says "Dialogs in the regular page work as before", and for this case they do not. The same read also misses inside shadow roots when focus sits in a web component within the dialog's content, the case SITES' focus line promises; the base missed there too.
- Cure, at the root: test containment through each shadow host. `critic-r3/r85-composed-focus.patch` (`f0db9131…`, 3,215 bytes) applies over row 85 alone and over the eleven. It adds `holdsFocus(el)` beside `focusedElement()` in `_shared/overlay/focus-return.ts` (from the deepest focused element, `el.contains(node)`, else step to `node.getRootNode().host`) and uses it in both watches. With it on row 85 alone:
  - "c3 wc", both kinds, passes in Chromium and WebKit at 390: focus on the opener from the first leaving frame.
  - Row 85's own cells pass, 15 of 15 in each engine: "r3 nest" (seven roots light, dark and Reduce Motion), "r3 focus", "r3 leave" and "r2 live" (`r85cure-chromium-phone.log`, `r85cure-webkit-phone.log`).
  - The dialog, sheet and command suites pass, 28 files, 165 of 165, and the source typecheck is clean (`r85cure-units.log`, `r85cure-typecheck.log`).
  - The name sits under `_shared`, so nothing public is added.
- Witness: "c3 wc", or a test in a browser environment. happy-dom does not retarget focus across a shadow root: the critic's `c3-wc.test.ts` fails on the base and the stack alike at "focus is on the field", so it is not one.

### What holds

- **Apply.** Each of the eleven patches applies alone to `49cc730ea`, and all eleven stack in LANDING's order (`readings/c3/apply.txt`). Sheet-rows' `mb-08.over-r203.patch` meets the stack in `SheetContent.vue` and `detents/use.ts:300`, as LANDING says, and `mb-08.over-surfaces.patch` applies over the eleven with no fuzz. The slider lane's 149 and M-15, dock-rail's `cure.patch` and GM-12, and Blob's 124, 127a, 209 and 127d-test apply over the eleven. Slider 219 and 152 and Blob 127c do not apply to the base either, and touch no file here (`siblings.txt`).
- **Suites.** On the stack the rows' folders and the overfit gate pass, 41 files and 260 of 260 (`st-units.log`). Each ready row alone passes its folders, 30 to 32 files (`alone-r*.log`). The stack with `mb-08.over-surfaces.patch`: 42 files, 287 of 287 (`st-mb08-units.log`). The gate suite fails the same 34 tests on both trees, the `dist` and `docs/` cells an archive cannot pass (`st-gates.fails`, `base-gates.fails`, equal).
- **Browser.** Every cell (the seat's r2, r3, r4, sheet tap and ha sheet; round 2's c2; this round's c3), on the stack and the base:

  | run | the stack | the base |
  | --- | --- | --- |
  | Chromium 390 | 1 fail ("c2 clip") | 21 fail |
  | Chromium 1440 | 3 fail ("c2 clip", "c3 wc" ×2) | 23 fail |
  | WebKit 390 | 1 fail ("c2 clip") | 20 fail |
  | WebKit 1440 | 1 fail ("c2 clip") | 21 fail |

  The 390 runs and the stack's WebKit 1440 run were made before "c3 wc" was added; it was read on its own at 390 above, and it passes in both base runs at 1440. The base's failures are the rows' own cells, as ROOT lists them, and "r2 frost" and "r2 chip" (64c and LF-2, both still in review, both green on the stack, which carries them).
- **Row 68's edges.** "c3 rise", "c3 rise reduced" and "c3 drag" are a detented bottom sheet set 80 px in from its edge (keyframes' phone sheet), not modal, on rungs 0.36 and 1, with `scroll`, twenty rows and a footer.
  - Filmed on each of 70 frames of its open, it never reads `data-flush`, and the footer never moves inside the plate. At rest it stands 80 px up with all four 24 px corners and its own pad (12 px at 390, 20 at 1440). Read in Chromium at 390 (home-bar inset 34) and WebKit at 390 and 1440.
  - Under Reduce Motion it fades in where it rests and reads the same at rest.
  - Dragged down 4 px a move to 87 px past the screen's edge and back, it never flips `data-flush`, and no edge moves further than the pointer (4 px at most), in both engines.
  - The base reads the same, so the edge observer adds no flip. `sheetEdgeGap`'s inline `translate: none` lifts the stylesheet's slide too, so the gap read during the rise is the gap at rest.
- **Row 85 in a shadow root.** Glass hands reka the declared modal for `disableOutsidePointerEvents`, but reka's non-modal content sets `disable-outside-pointer-events: false` after its spread (`DialogContentNonModal.js:64-70`). So `body` gets no `pointer-events: none`, as SITES says. The server render, the nesting and the focus cells read as ROOT says.
- **Rows 71, 203, 167, 65, 67, 218 (b) and 86** read as ROOT says, and their cells are green on the stack in both engines and red on the base where they bite.
- **Semver.** No public name is added. The new names sit under `_shared`, `--_sheet-pad-end` is a private property, and no prop, emit, token or entry changes. `data-flush` is a styling hook beside `data-side` and `data-scroll`, and SITES does not offer it to sites.
- **Register.** The lint is clean on LANDING, ROOT, SITES and every patch. No added src line carries an id. SITES is signed.

### Should fix (not blocking)

- **SITES, daraksha.** Leaf's phone sheet (`src/veil/pages/Leaf.vue:70`) is a flush bottom SheetContent, and its desk pads for the home bar itself (`.occ-letter-desk`, line 125: `calc(var(--phi-space-1, 1rem) + env(safe-area-inset-bottom, 0px))`). With row 68 the plate pads the inset too, so on a phone with a home bar the space under the letter doubles, and the letter, which sizes itself to stand whole without scrolling, has 34 px less room. The Everywhere line covers it in general, but daraksha's section should name it. PickerDrawer sets the plate's own `padding-block-end` (line 151), which wins over glass's layered rule, so it is unchanged.
- **LANDING's MB-08 section** says MB-08 "is re-cut over them in those two places" if rows 68 and 167 land first. That cut exists (`sheet-rows/rows/mb-08.over-surfaces.patch`, `9e4894cc…`), applies over the eleven, and the stack's units pass over it. Name it.
- **Sheet-rows' own LANDING** (line 14) still names `mb-08.over-r203.patch` as `080c6c48…`, 105,615 bytes; the file is `71c5bb4b…`, 113,838 bytes (06:57). ROOT here says so. It is sheet-rows' record to true.
- **Row 68's flip is a cut, not a tween.** When `data-flush` changes while open, the two corners go from 24 to 0 and the pad grows by the inset on one frame, and the plate's inline `transition: none` would stop a tween. Today the flip lands on the frame the site moves the plate (Home Assistant moves `bottom` with no transition, `tiles/css/sheet.css:62` at `8d76c2d6e`), so only the move shows. A site that glides its sheet to the edge would see the corners and the pad snap as it arrives. A later minor can tween them.

### Row by row

| row | LANDING | critic |
| --- | --- | --- |
| 85 | ready to land | does not hold: item 1 (the cure is cut and read) |
| 71 | ready to land | holds; "c2 clip" as SITES says |
| 68 | ready to land | holds; SITES on daraksha's Leaf |
| 203 | ready to land | holds |
| 167 | in review with sheet-rows | holds; MB-08's re-cut exists |
| 64c | routed with LF-9 | routed, as read |
| 65 | ready to land | holds |
| 67 | ready to land | holds |
| 218 (b) | ready to land | holds |
| 86 | ready to land | holds |
| LF-2 | in review, the owner's look | in review, as read |
| 202, 218 (a), 200, 205, 72, L6 | closed or routed | as placed |

### What the critic ran, and what it did not

- **Browser.** Each run went through `guarded`, with `--workers=1`, one browser, the tree's own Vite cache and port, and WebKit under `--exclusive webkit` (`critic-r3/run.sh`, `seq.sh`, `desk.sh`, `c3.config.ts`). Every cell on the stack and the base in Chromium and WebKit at 390 and 1440. "c3 wc" on the base, the stack, row 85 alone and row 85 with the cure, in Chromium and WebKit at 390; at 1440 on the base in both engines and on the stack in Chromium.
- **Unit.** vitest `--maxWorkers=2` through `guarded --light`: the stack, each row alone, the stack with MB-08, the gates on both trees, and the cure's suites.
- **Not run.**
  - The c3 cells in dark: they read geometry, attributes and focus, none of which depends on the theme.
  - "c3 wc" on the stack in WebKit at 1440: focus does not depend on the width, and Chromium read it at both.
  - The cure in a browser at 1440, and over the whole stack in a browser: it was read on row 85 alone at 390, and checked to apply over the eleven.
  - The home-bar inset in WebKit (no override there) and on a real phone; Safari itself; a screen reader; a site's server build.

### Machine and deletions

- Zone 23k at 07:40 (`zone.log`). Disk 159 GB free. No run was refused or stopped by the guard.
- The critic stopped its own queue at 07:33, while the base's WebKit 1440 run waited on the lock behind two other seats, to read "c3 wc" first. The three runs it had left were made again from 07:39 (`desk.sh`).
- Not deleted: `trees/c3-base`, `trees/c3-st` and `trees/c3-one` (28 MB each), and `cache/vite-c3-base`, `cache/vite-c3-st` and `cache/vite-c3-one` (10 MB each). The permission check refused the `rm` at 07:47, and the one rewrite it suggested (literal paths) was refused too. It was not tried again, so nothing was logged in `DELETED.tsv`. Each tree holds only a `git archive` of `49cc730ea` (with the eleven, or with row 85 and the cure), and the critic's copied cells, and can go.

## Round 4 (critic, claude-opus-5-5, 2026-12-04 from 08:47)

Read in full: LANDING.md (round 4), ROOT.md, SITES.md, rounds 1 to 3 above, and every patch LANDING names, each checked against its sha256 prefix: `r85` (`362045cd…`, 31,692 bytes, the one changed this round), `r71` (`635ea815…`), `r68` (`786bedd6…`), `r203` (`200cf0db…`), `r167` (`7a7a8359…`), `r64c` (`c69c8c52…`), `r65` (`367607a8…`), `r67` (`7f808f2a…`), `r218` (`f68d8268…`), `r86` (`3b46c9b6…`) and `lf2` (`a8b4de66…`). Also brief B4 and §8 of `driver/RELEASE-TRAIN.md`, round 2 of `RELEASE-TRAIN-CHECK.md`, sheet-rows' MB-08 cuts (as they stand now and as LANDING names them), the atlas minor's rows, every other lane's patch that shares a file with this stack (`readings/c4/neighbours.txt`), reka-ui 2.10.1's `DialogContentImpl` and `getActiveElement`, and the release exits spec (`tests-visual/release-11-1-1.spec.ts`). Consumers, read-only: daraksha at origin/master `2ae018b` (Leaf, PickerDrawer) and Home Assistant at origin/master `a820751bb`, its tiles at local master `8d76c2d6e`.

The base: release/11.2.0 at `908a3d985`, the head LANDING checked on, read at 08:47 and again at 10:16 (unchanged). From `49cc730ea` to it, one file of the stack moves, `sheet/detents/use.ts`, by two comment lines (`48226de2a`). Trees: `git archive` of `908a3d985` without `docs/`, each its own git root, node_modules a symlink: `c4-base`, `c4-st` (the eleven in LANDING's order), `c4-85` (row 85 alone), `c4-alt` (row 85 with the read below), `c4-mut` (round 3's focus logic, for the test), `c4-67` and `c4-203` (for the neighbours) and `c4-68` (row 68 alone). The critic's cells are in `critic-r4/`, its readings in `readings/c4/`. Nothing was staged or committed, and no branch was touched.

### Verdict: holds after fixes

Round 3's item is cured. Row 85 now tests focus through each open shadow root (`holdsFocus`): in the regular page, with a web component in the content, and in an open shadow root, focus is on the opener from the first leaving frame. Row 85 alone passes 39 of 39 in Chromium and WebKit at 390. One row LANDING marks ready to land turns a hard gate red. Row 68 squares a flush top or left Sheet's corner, and the release exits spec presses outside at (4, 4), which now lands on the plate. The Sheet stays open, as it should, and the standing exits cell fails for "Sheet top by outside" and "Sheet left by outside" in Chromium at 390 and 1440 and in WebKit at 1440. The cure is six lines in the spec; it is cut and read below.

### Blocking

**1. Row 68 turns the standing exits cell red for a top and a left Sheet closed by an outside press.**
- Cause. Every standing case presses outside at `press(page, project, 4, 4)` (`release-11-1-1.spec.ts:1872`). A top or a left Sheet covers the viewport's top-left corner. On the base its corner is round (24 px), a press at (4, 4) falls outside the curve and reaches the overlay, and the Sheet closes. Row 68 marks the plate `data-flush` and squares the corners on its edge, so (4, 4) is on the plate, and a press on the plate does not close it. The product is right; the spec's point is not.
- Read.
  - The release spec on the stack, Chromium at 390 (`x-st-chromium-phone.log`): 86 pass, 3 fail. Two are "standing · Sheet top by outside" and "Sheet left by outside" (`gone: false`, `travel: 0`, painted 169 frames). The third is "routes · a CommandDialog keeps its list through its exit by pick". The base (`x-base-chromium-phone.log`): 88 pass, 1 fail, the CommandDialog route only.
  - At 1440 the two cells fail on the stack in Chromium and WebKit and pass on the base (`xo-st-*.log`, `xo-base-*.log`). WebKit at 390 skips every outside route (Playwright's touchscreen tap reaches no outside-press listener there).
  - Row 68 alone on `908a3d985`: both cells fail in Chromium at 390 (`xo-68-chromium-phone.log`). So it is this row's.
  - "c4 corner" (the exits harness; the plate's box, its corners and `elementFromPoint(4, 4)`, then the press as the spec makes it): the box is the same on both trees (top 390 × 88.5 at 390 and 1440 × 117.4 at 1440; left 292.5 and 384 wide). On the base the plate is not flush, its four corners are 24 px, (4, 4) hits the overlay, and the Sheet is gone after the press. On the stack the plate is flush, its two corners on the edge are 0, (4, 4) hits the plate (`sheet-content-region` for the top, `sheet-content` for the left), and the Sheet stays open. Chromium at 390 and 1440 and WebKit at 1440 alike (`corner-*.log`).
- Reach. `gate:exits` is in the release battery (`scripts/release.sh:60`), and B4 names the standing exits cell among this lane's witnesses, so the cut would stop at its gate. No site is touched.
- Cure: `critic-r4/r68-standing-outside.patch` (`cfd43008…`, 1,098 bytes) presses outside a top or a left Sheet at the viewport's far corner (`vw - 4, vh - 4`); every other case keeps (4, 4). With it both cells pass on the stack and on the base, in Chromium at 390 and 1440 and in WebKit at 1440 (`xf-*.log`, six runs, 2 of 2 each). It belongs in row 68's patch.

The CommandDialog route fails on both trees: it waits 60 s for a "Search commands" button on the demo's Command page. It is not this lane's; the 11.2.0 close should know it is red on the head.

### What holds

- **Apply.** Each of the eleven patches applies alone to `908a3d985`, and all eleven stack in LANDING's order (`apply.txt`, `stack.txt`).
- **Row 85's cure.** `holdsFocus(el)` walks from `document.activeElement` down each open shadow root's `activeElement` and asks at each level whether the plate contains the node. Both watches use it, and return focus to the opener when focus has fallen to `body` or to nothing.
  - "c4 layer": the app and the portal target sit in a shadow root on a host in `body`, beside a `<main>`. A modal Dialog, or a bottom Sheet, holds a plain input; the input is clicked, then Escape, filmed for 90 frames. In an open root on the stack, focus is on the opener on every leaving frame: Chromium at 390, 23 of 23 (Dialog) and 28 of 28 (Sheet); WebKit at 390, 13 of 13 and 15 of 15. On the base it is on the field for a frame, then on `body` until the content unmounts. The `<main>` beside the host is `aria-hidden` while open on both trees.
  - Round 3's "c3 wc" (a web component in the content, in the regular page) and the seat's "r5 back" (eight cases, a closed web component and Reduce Motion among them) pass on the stack in all four runs.
  - `critic-r4/holds-focus.test.ts` passes 4 of 4 on the stack (`st-holds-focus.log`). On round 3's logic it fails 2 of 4 (`mut-holds-focus.log`), so it would catch that regression.
  - Row 85 alone: the dialog, sheet, `_shared` and command suites, 37 files, 236 of 236 (`r85-units.log`); in the browser, 39 of 39 in Chromium and WebKit at 390 (`r85-*.log`).
- **Suites.** On the stack, the dialog, sheet, `_shared`, command, card and a11y folders: 45 files, 290 of 290 (`st-units.log`). The rows' new and changed tests and the chip and command contracts pass, except 7 public-surface cells that read a built `dist` (`st-units2.log`). The gate suite fails the same 34 tests on both trees, the `dist` and `docs/` cells an archive cannot pass (`st-gates.fails`, `base-gates.fails`). `tsconfig.src.json` is clean; `tsconfig.test.json` shows only the base's two `fourier-math` errors.
- **Browser.** Every cell (the seat's r2 to r5, sheet tap and ha sheet; c2; c3; c4), fails / skips / passes:

  | run | the stack | the base |
  | --- | --- | --- |
  | Chromium 390 | 1 / 2 / 69 | 31 / 2 / 39 |
  | WebKit 390 | 1 / 5 / 66 | 30 / 5 / 37 |
  | Chromium 1440 | 1 / 4 / 67 | 33 / 4 / 35 |
  | WebKit 1440 | 1 / 7 / 64 | 31 / 7 / 34 |

  The stack's one failure in each run is "c2 clip" (row 71, as SITES says). The base's are the rows' own cells: row 85's r3 nest ×3, r3 focus ×2, r2 live, r5 back ×8 and c4 layer (open) ×2; row 68's r2 lift, c2 lift, r4 kb ×4, r4 root, r4 silent, r4 floor and ha sheet's open; row 203's ha sheet refusal and r2 reduced refused; row 167's sheet tap; 64c's r2 frost; LF-2's r2 chip.
- **Row 68 beside a classic scrollbar** ("c4 bar", Chromium at 1440 with its scrollbars shown and a styled 15 px bar). Not modal: the bar stays, `clientWidth` is 1425, the plate's right edge is at 1425, flush, its corners 24 / 0 / 0 / 24. Modal: the scroll lock takes the bar away, and the plate stands at 1440, flush, with the same corners. The base: the same right edge, not flush, all four corners 24.
- **LANDING's routed focus item.** A non-modal close returns focus to the opener at unmount, the same on both trees ("r5 outside").
- **Row 65.** The Sheet in "c4 layer" leaves in 28 frames on the stack against 32 on the base (Chromium at 390). SITES' 0.58 s and 0.67 s match `--spring-bloom-settle` and `--spring-panel-settle`.
- **Rows 71, 203, 167, 67, 218 (b) and 86** read as round 3 found them, and their cells are green on the stack and red on the base where they bite.
- **Neighbours.** Slider's 149 and M-15 are in the base. Dock-rail and Blob share no file with this stack. Sheet-rows' current `mb-08.over-surfaces.patch` applies over the eleven, and its current `mb-08.over-r203.patch` over the base with row 203.
- **Semver.** `holdsFocus` is exported from `_shared/overlay/index.ts`, which `scripts/lib/subpath-policy.mjs` marks internal and no package entry or barrel re-exports. No prop, emit, token or entry changes.
- **Register.** The lint is clean on LANDING, ROOT, SITES, every patch and every file in `critic-r4/`. No added src line carries an id. SITES is signed.
- **Consumers.** Daraksha's Leaf is named in SITES as round 3 asked; PickerDrawer's own pad still wins. Home Assistant's sheets render in its card's open shadow root with no web component in the content, the open-root path read above.

### Should fix (not blocking)

- **LANDING's MB-08 hashes.** LANDING names `mb-08.over-r203.patch` as `71c5bb4b…` (113,838 bytes) and `mb-08.over-surfaces.patch` as `9e4894cc…` (114,371). Those copies now sit in sheet-rows' `rows/49cc730ea/`, and neither applies to `908a3d985` (both stop at `detents/use.ts:76`). The current cuts are `41795921…` (113,836, over the base with row 203) and `f0aeaef6…` (114,369, over the eleven). Name these.
- **The atlas minor.** Its `5-M-4.over-phone.patch` hunks in `Dialog.vue` and `DialogContent.vue` apply to the base and not over row 85; row 67 alone does not meet them. M-4 changes the imports, adds a `provide` after the root props, and moves `contentAnchorEl` and `resolveContentEl` up, beside row 85's lines. M-5's `detents/use.ts` hunk applies to neither tree. The check's L9 (b) asks LANDING to record this meeting, and it does not (`atlas-minor.txt`).
- **Row 85 lands no test of `holdsFocus`.** ROOT's cause was a `contains` that stopped at a shadow root, and nothing in the patch would catch it coming back. `critic-r4/holds-focus.test.ts` (four cases, each tree's `activeElement` set as a browser reports it, since happy-dom does not retarget focus across a shadow root) passes on the cure and fails on round 3's logic. Take it or its equal.
- **SITES' focus line** says the return holds "inside shadow roots alike". For a layer in a closed shadow root it does not: `document.activeElement` is the host and `host.shadowRoot` is null, so focus sits on `body` for the whole exit, on the stack as on the base (Chromium at 390, 22 of 23 Dialog frames; WebKit, 11 of 12). In Chromium reka records the closed host as the opener, so there is no opener to return to either. Say "in an open shadow root", or read focus at the plate's own root (`el.getRootNode().activeElement`: one read, no loop; `critic-r4/holds-focus-own-root.diff`). With that read WebKit returns focus to the opener on every leaving frame in a closed root too (13 and 16), and Chromium reads as the stack except the two closed-root cells, where reka recorded the host (`alt-*.log`). No consumer puts glass in a closed root, so this is a nit.

### Row by row

| row | LANDING | critic |
| --- | --- | --- |
| 85 | ready to land | holds; a test of `holdsFocus` owed, and SITES' closed-root wording |
| 71 | ready to land | holds; "c2 clip" as SITES says |
| 68 | ready to land | does not hold on its own: item 1 (the spec's cure is cut and read) |
| 203 | ready to land | holds |
| 167 | in review with sheet-rows | holds; MB-08's current cuts as above |
| 64c | routed with LF-9 | routed, as read |
| 65 | ready to land | holds |
| 67 | ready to land | holds |
| 218 (b) | ready to land | holds |
| 86 | ready to land | holds |
| LF-2 | in review, the owner's look | in review, as read |

### What the critic ran, and what it did not

- **Browser.** Each run went through `guarded`, with `--workers=1`, one browser, the tree's own Vite cache and port, and WebKit under `--exclusive webkit` (`critic-r4/run.sh`, `exits.sh`, `seq.sh` to `seq4.sh`, `c4.config.ts`). Every cell on the stack and the base in Chromium and WebKit at 390 and 1440. Row 85 alone and row 85 with the own-root read in both engines at 390. "c4 bar" on a Chromium project with its scrollbars shown, both trees. The release spec's exit, routes, sheet, reverse, leave and standing parts on both trees in Chromium at 390; its standing part on the stack in WebKit at 390; its top and left Sheet outside cells at 1440 in both engines, on both trees, on row 68 alone, and with the cure.
- **Unit.** vitest `--maxWorkers=2` through `guarded --light`: the stack's folders and the rows' tests, the gates on both trees, row 85 alone, the `holdsFocus` test on the stack and on round 3's logic, and the typecheck.
- **Not run.**
  - The c4 cells in dark: they read focus, attributes and geometry, none of which depends on the theme. Row 85's dark case is the seat's "r3 nest · dark", green on the stack.
  - The c4 cells under Reduce Motion: the seat's "r3 nest" and "r5 back" read row 85 there, green on the stack.
  - "c4 bar" in WebKit: Playwright WebKit draws no classic scrollbar here.
  - The release spec's other parts (form, glass, round, weight, lift, tooltip, expand, site, fade, fold, mark, press, still), its full standing part at 1440, and every part in WebKit at 390 but standing.
  - The home-bar inset in WebKit; Safari itself; a real phone; a screen reader; a site's server build.

### Machine and deletions

- Zone 26.6k at 09:00 and 30.4k at 10:18 (`zone.log`). Disk 144 GB free at the end. No run was refused or stopped by the guard.
- Deleted with `scripts/del.sh`, each line logged in `DELETED.tsv`: `trees/c4-mut`, `c4-203`, `c4-67` (09:03 to 09:05), `c4-85` and `c4-alt` with their caches (09:45), and `c4-68`, `c4-st` and `c4-base` (28 MB each) with `cache/vite-c4-base`, `vite-c4-st`, `vite-xc4-base`, `vite-xc4-st` and `vite-xc4-68` (10 to 11 MB each) at 10:17. No tree or cache of this round is left.
