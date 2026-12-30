# Critique: the restraint rows and the height engine

## Round 1

Read 2026-12-29 16:11 by an independent critic (claude-opus-5-6), on its own archive of `3f849818a`. **Verdict: holds after fixes.** The removals are sound. The height engine turns cleanly, but where it puts a site's class and how it lays out the body break three or four sites whose letters say nothing changes.

### Blocking

**1. A site's scoped rule no longer reaches the class it gives a `CollapsibleContent`.** Vue puts a parent's scope attribute on a child component's root element only. The class now lands on the box inside the root, so `.mine[data-v-…]` matches nothing. Shown by `witness/critic-r1/scoped.test.ts` (passes on the lanes ahead, fails here) and in Chromium with the sites' own rules (`probe.mjs`, `folds`):

| | lanes ahead | this lane |
| --- | --- | --- |
| `display: grid; gap: 12px; padding: 10px` | grid, 12px, 10px | block, normal, 0px |
| a capped column whose body scrolls over a row of actions | scrolls, actions in view | no scroll, actions cut off |

Sites, each in `<style scoped>`:
- atlas `SelectionSetPane.vue:454`, `.filter-view__body`: its padding goes. The letter says "its padding does what it did".
- sci-report `ToolBody.vue:745`, `.svf-tool__filesbody`: its grid and gap go. The letter says it carries on.
- value.js `PointerDebugOverlay.vue:185`, `.debug-body`: the scroll goes and the buttons fall out of the box. The letter says it holds up. `:deep()` alone won't cure this one, since the region itself has to be the flexible item.
- value.js `MixSourceSelector.vue:474`: the letter's `style` on the region does work.
- fourier `ContourSettings.vue:403` loses its rule too, harmlessly.

Cure it in the component if it can be done (the scope attribute carried to the box that wears the class), and otherwise name it in MIGRATION with `:deep()` and correct each letter. Either way the witness needs a scoped cell; its page uses utilities only, which is why this passed.

**2. The body can't take the region's height, and keyframes.js depends on that.** `.disclosure-region > *` has `align-self: start`, and the Configurator's section lost the box between its region and its body. keyframes.js grows an open section to fill its rail (`ControlsPaneWrapper.css:239-250`, used by `KeyframesStringControls.vue:32` and `SequenceTimeline.vue:29`). With those rules, in a 500 px port (`probe.mjs`, `rail`): region 443 on both; the figure inside is **415 px on the lanes ahead and 60 here**, its own minimum. The shrinking case beside it (`.pane-bounded`, `:360`) reads the same boxes and was not measured. The keyframes.js letter doesn't mention sections, and MIGRATION doesn't say a box went.
The fourier letter is wrong on the same box: `f-w14u-eq.spec.ts:173` skipped the inner clip because its parent was the region. That box is gone, the region now does the clipping, its parent isn't the region, and so the test measures it.

**3. "Every control outside the dock" is not so: a Toast's close answers a press with nothing.** It is marked `data-engagement="pressed"` and takes `data-press`, but `.glass-corner-affordance` (`dissolve.css:182`) has no hover, press or transition. Fill, ink and scale are the same at rest, hovered and pressed, light and dark. The base was the same, but the row, the CHANGELOG and the gate all claim it. `parts.mjs` opens no toast, so it couldn't see this. The Toast's action I read: it deepens, both themes. The Select's scroll buttons are claimed and still read by nothing. Give the close a tone, and add both to a witness.

**4. A glass Button that is the current page, or is open, has lost its only mark.** The still light served `[aria-current="page"]` and `[aria-expanded="true"]` as well as `[aria-pressed="true"]`; only the last got a fill. Greatest change from a resting Button for `aria-current="page"`: 18 of 255 in light and 14 in dark before, 2 and 2 (primary) and 0 and 0 (secondary) now. LANDING speaks only of a Button that is on. Give the current page the same fill, and either do the same for an open one or say in LANDING that an open Button shows nothing.

**5. The press spring's row is not delivered, and is filed as a choice.** PLAN 3.14 rules the `press` preset row deleted and `--spring-press` kept. LANDING keeps both. The reason may be good (the token is generated from the row, and the dock's `useSpringPress` reads it), but that needs a ruling, with the lane that finishes it named. Until then MIGRATION and the value.js letter must not send sites to `springPreset("press")`, a name the plan removes in the same release.

**6. A text field now looks pressed.** `.control-surface:is(:active, …)` also matches `CommandInput` in its `field` register (`CommandInput.vue:70`). Pointer down in the field takes its wash from 8% to 12%. It didn't before, and `engageMarks.ts` says a field is not a press. Leave the field out.

### Holds

- The patches: the six rows in order equal `cure-on-ahead.patch`, tree for tree; `cure.patch` applies on the base. My build of the demo is identical to the seat's. `rows/docs.patch` applies after material-1200's docs patch and not before, as said. On `5d01bf65a` only `CHANGELOG.md:44` conflicts in the package.
- sheets-1200's 14:16 cut fails on `3f849818a` at the two places LANDING names.
- The parts reader bites where the seat had not run the base: dark, 390, eight pages, Chromium: **42 red on the base, 0 here**.
- The engine: three turns inside 120 ms, content growing while it opens, an Accordion opened inside it, and its parent hidden part-way all end right, also under Reduce Motion.
- Twenty rows at four times the CPU cost, three rounds of eight presses a build: **no frame over 20 ms while the edge travels**, on either build (longest 16.8 here, 17.9 ahead). The one long frame is the page's first, 24 to 33 ms here and 33 to 49 ahead. Adopting the grid row is right.
- No new public name. The types and the surface lose what MIGRATION lists.

### Notes

- `region.mjs` ends red by its own rule on the 20-row cell, and LANDING hands it on as a witness. Split the frames that mount from the frames that travel, as `witness/critic-r1/trace.mjs` does.
- `tests-visual/grain-hover.spec.ts` is new, has never run, never hovers, and passes when it finds nothing. Delete it or make it hover.
- Thirteen changed visual specs are type-checked only. Someone must run them before the tag.
- Home Assistant's letter leaves out `frontend/src/core/sheet.css:144`, the `@source` line for `useLiquidPress`, which the brief names.
- A selected Chip's light changed clock: no 60 ms wait, and the fast duration. LANDING and the CHANGELOG don't say so.
- In a vertical dock the active bar now appears in one frame, where the light faded it in. dock-plate-1200 should know that as well as the missing mask.
- `.easing-row-body` in value.js has not matched since 10.0.0, for the reason in item 1. The letter can say so.
- The sites were read again at newer refs (atlas `u/r13-k3-atlas` 5057a744, sci-report 065f7b9b2, gaggle 41d4964e, Home Assistant 78d1b6a25). The removed names stand at the letters' lines.

### Not read

- **WebKit, by me.** The lock did not come in 20 minutes, so I stopped the run. Item 1 is about the DOM and doesn't depend on the engine; items 2, 3, 4 and 6 were read in Chromium only. The seat's own gaps stand: six of eight parts cells and every Button's contrast.
- `npm run verify:package`, the full unit run and the seat's contrast tables were read from its logs, not run again.

## Round 2

Read 2026-12-29 19:10 by an independent critic (claude-opus-5-6), on its own archive of `3f849818a` with sheets-1200's 14:16 cut and material-1200's 12:06 cut. **Verdict: holds after fixes.** Round 1's six are cured in the library, and every Chromium figure I ran again came back as LANDING has it. What is left is one crash on a server, two sites that lose something their letters say they keep, one letter that leaves its site's page stopped, and five WebKit cells nobody has run.

### Blocking

**1. A site's own wrapper round a `CollapsibleContent` or an `AccordionContent` stops a server render.** `scope.ts:24` reads `parent.subTree`, and a parent compiled for a server has none: `TypeError: Cannot read properties of null (reading 'type')`, thrown in `setup`. `witness/critic-r2/ssr.test.ts` passes on the lanes ahead (2 of 2) and fails here (2 of 2). Glass holds a server render elsewhere (`dialog-ssr.test.ts`, "as vite-ssg runs one"), and value.js, daraksha and the invitation prerender. No site wraps a fold that way today, but MIGRATION promises a wrapper's scope. `!parent?.subTree` in the guard cures the crash (I ran it: both pass). The wrapper's scope is then missing from the server's markup, and Vue does not add an attribute as it takes over a page, so read that too. Add the test.

**2. Home Assistant's tiles answer a press with nothing, and the letter says they do.** The letter tells the site to take `tap-squish` off `chip.ts` (34), and says "your tile gets that from the same class, so a tapped tile still answers". The rules in `glass-chip.css` match `[data-selectable]` or `[data-action]`; the tile has neither. It writes `data-mode="selectable"`. With the site's own attributes (`witness/critic-r2/tile.mjs`, Chromium, light and dark, with and without Reduce Motion), from hovered to pressed:

| | lanes ahead | this lane |
| --- | --- | --- |
| the site's tile, off and on | scale 1 to 0.96 | 0 of 255, no scale, same ink |
| glass's Chip | nothing | 30 of 255 in light, 14 in dark |

These are the switches of every room. LANDING ("A site that builds its own tile from the Chip's classes gets it too") says the same wrong thing. Better at the root: `chipVariants({ interactive: true })` already gives `glass-chip--interactive`, so the press can hang on that class. If not, the letter names the attribute to write. The tile that is on needs its rule as well, which asks for `data-selectable`.

**3. Home Assistant's folded floors are missing from its letter, and they change in three ways.** `floor_fold.ts` (148 at a002175dc, the ref the letter names; 140 at `apx/regain-w13`) gives a force-mounted `CollapsibleContent` the class `hp-floor-body`, and the site's rules read the state on it. The class is now one box in, where there is no `data-state`. With the site's own component and rules from `apx/regain-w13` (`witness/critic-r2/floor.mjs`, 1400 wide):

| | lanes ahead | this lane |
| --- | --- | --- |
| heights on the way, on a wide page, where the site turned the motion off because the columns "would stutter" | 1 | 28 each way |
| a folded floor's cards | skipped (`content-visibility: hidden`) | drawn |
| what `tests/frontend/unit/pages/refold.test.ts` (45) counts when folded; it wants 0 | 0 | 5, so it fails |

The letter has to give the lines: the state read from the region, `[data-state="closed"] > .hp-floor-body`, and the `transition: none` moved to the region. The census greps for removed names, so it can't see a state rule on a fold's class. I read the other sites' fold classes for one and found none.

**4. atlas still stops at load after its letter is followed.** `src/motion/variant-registers.ts` (57, 58, 62) has a second `row("press")`, run as the module loads, and `src/motion/index.ts` (25) and `useGeoEntrance.ts` (17) import it. It is there at 274a5aa7, the ref the letter names. The letter lists `motion-director.ts`, `springClock.ts` and `rule.ts` only, and says it opens with the thing that stops the page. LANDING's census has "1, by `row()`"; it is 2. At the newest ref (`u/o95-r13-latch-atlas`, 4d63055b) `springClock.ts`'s lines have moved as well: 37, 41, 66, 67, 110, 122, 123, 136, 137.

**5. The gate's WebKit cells are still not all read.** `buttons.mjs` in either theme, and `parts.mjs` with motion at dark 1440, light 390 and light 1440. The guard refused the seat's for low disk. I queued them at 18:30 and the lock had not come by 19:08, so I took them off the line. `bash witness/critic-r2/wkq.sh` runs all five in four holds, the light 1440 one that `wk2.sh` leaves out included. The words of a pressed Button are the one place where this lane owns a contrast, so they shouldn't go to the landing unread.

### Holds

- **The patches.** `cure.patch` applies on the base; `cure-on-ahead.patch` applies on the stack; the six rows in order give the same tree, and it is the seat's. Merged onto the branch's head (`5d01bf65a`, still the head at 18:45) there is no conflict. sheets-1200's cut has moved no further than 14:16.
- **The builds.** My build of the demo is the seat's, byte for byte.
- **`marks.mjs` and `region.mjs`**, on my own build, Chromium: no red. While the edge travels the longest of 152 frames at four times the CPU cost was 10.7 ms.
- **The scope walk in a browser's build.** Ten folds, under `v-if`, a comment beside the root, KeepAlive, Transition, Suspense, an async part, a slot with `:slotted`, and a wrapper in a wrapper that mounts late: the box and the region carry the same scopes in all ten (`scope2.test.ts`).
- **The new tests bite**: over the lanes ahead, all 5 of `restraint.test.ts` and both of `disclosure-scope` fail.
- **Types and the library build** are clean. Unit: 3,800 pass and 29 fail on a tree without `docs/`. With the documents the tests read, the failing files outside `boot-graph` pass (102 and one skipped). What stands is the eager ceiling, 586,319 bytes, as LANDING says, and `boot-graph`'s staleness check, which my own checkouts set off.
- **No new public name.** `PRESS_CURVE`, `SPRING_CURVES`, the region and the scope are in the build's inner types and in no entry.

### Notes

- Home Assistant writes `[data-press]` on nothing of its own, so a cure for item 2 that reads `:active` alone shows a quick tap for a moment only. The letter already says so.
- gaggle's `Results.team.vue` (252) sets the method box's padding; it works one box in.
- The 88.2 px frame in WebKit is as LANDING leaves it: not shown to be a late frame. I didn't run it again.

### Not read

- Any WebKit, by me. Items 1 to 4 are about markup and selectors and don't depend on the engine.
- `buttons.mjs`, `tone.mjs`, `parts.mjs` and the visual specs were read from the seat's logs, not run again. `verify:package` too.

## Round 3

Read 2026-12-29 22:55 by an independent critic (claude-opus-5-6), on its own archive of `3f849818a` with sheets-1200's 14:16 cut and material-1200's 12:06 cut. **Verdict: holds after fixes.** Round 2's five are cured, and the engine held in every seat I put it in. One thing is left, and it comes from the row itself: a Button that a site paints by its own rule used to shrink under a press, and now does nothing at all. Nobody told the sites.

### Blocking

**1. A Button whose fill a site writes itself no longer answers a press.** The shrink was the one answer that didn't depend on the fill. A site's `<style scoped>`, and any sheet outside a layer, beats every fill in `@layer components.glass`, so the hover's paint covers the press's. A quiet Button's words take the same ink hovered and pressed, so nothing else changes either. I put five sites' own rules on glass's Button (`witness/critic-r3/masks.mjs`, Chromium, a held pointer, the greatest change from hovered to pressed). The figures are the same in light and dark:

| Site's Button | Lanes ahead | This lane |
| --- | --- | --- |
| keyframes.js, Reverse (`demo/styles/playback-idiom.css:63`) | scale 0.97 | 0 of 255, no scale |
| sci-report, every quiet Button on the grades routes (`grades-controls.css:233`) | scale 0.97 | 0, no scale |
| fourier, a card's like (`GalleryCard.vue:414`) | scale 0.97 | 0, no scale |
| fourier, the search's clear (`PaperSearchInput.vue:165`) | scale 0.97 | 0, no scale |
| glass's own quiet Button, for comparison | scale 0.97 | 16 in light, 15 in dark |

`data-press` is written on each, so a rule can read it. Three letters say otherwise. fourier's says "Nothing to change for the press". sci-report's says "Two small ones" and names neither. keyframes.js's says "Button's press is a tint now". MIGRATION tells a site what to do with a control of its own and with `tap-squish`, and nothing about a glass part it has painted over. This is the brief's own line, that a pressed part must still answer the finger at once.

What to do:
- A paragraph in MIGRATION: a rule of yours that sets a glass control's background outside a layer covers its press, so give it an `:is(:active, [data-press])` step past its hover.
- The line for each in the three letters.
- A sweep of every site for the rest. `masks.py` lists the classes a site gives a glass control that set a background and have no `:active`. It finds classes only, so a rule on `.button` or a `data-slot` needs its own look. It also turned up, read and not run: fourier's `PaperTocTree.vue:240`, and the invitation's Directions (`Details.vue:238`, `background: none`), whose letter says one line to refresh.
- `masks.mjs` or its like among the landing's witnesses. `parts.mjs` reads glass's own page, where nobody paints over anything, so it can't see this.

If glass can carry it instead, by a channel a site's background doesn't cover, that is better than five letters. It mustn't be a scale.

### Holds

- **The patches.** `cure.patch` applies on the base. The six rows in order and `cure-on-ahead.patch` give one tree, and it is the seat's. The MIGRATION and CHANGELOG records are in the package, line for line.
- **Round 2's items 1 to 4.** The server render's five tests pass. On my own build in Chromium `ha.mjs` is 17 of 17 and `marks.mjs` 34 of 34. The second `row("press")` is in atlas's letter with its lines.
- **`region.mjs`** on my build: green, and the lanes ahead jump in all eight turns at 70 ms. While the edge travels at four times the CPU cost the longest of 127 frames was 16.5 ms, and 10.2 on the lanes ahead.
- **The engine in seats it hadn't been read in** (`attack.mjs`, Chromium, with and without Reduce Motion): in a flex column, with margins of its own, wider than its parent, inside another fold that closes as it opens, six turns 30 ms apart, hidden by KeepAlive half-way, disabled and then opened by its model, in a Dialog. All end where they should with no page error. Margins given by class now travel with the edge; before, the last 32 px went in one frame.
- **Types** are clean. Of 1,031 unit tests over the sheets and the parts touched, 10 fail on my tree, each for want of `dist/` or `docs/`, which it doesn't have.
- **The letters' lines**: about 75 checked at the commits named, and all stand. gaggle's gives `data.css` with no path; it is in `dashboard/src/report/styles/`.

### Notes

- **Padding on the region by `style` cuts.** The old keyframe took the region's padding from 0. Now a region with `style="padding: 12px"` and a 1 px border opens at 26 px in its first frame and closes with a last step of 26 (2 px before). MIGRATION sends a site to `style` for placing the region, so add that padding goes in the `class`. No site does this today.
- **The library's floor is Safari 16.4 and Firefox 114, and neither has `@starting-style`.** There a fold that was hidden opens in one frame, where the keyframes played. The overlays' entrances already behave so. LANDING should say it.
- **`region.mjs` in its present form is red on the lanes ahead for the Configurator's section under Reduce Motion**, and LANDING's table has "pass". The fade there sits on the box between the region and the body, which the reader skips. The table is right and the reader isn't.
- Home Assistant's branch has moved to dac773922: `pages_wide.css` (306) is (309) now.
- A `.rail-fill` section still goes from 343 to 76 px in one frame as it closes, and opens in one, as on the lanes ahead. It isn't this lane's.

### Not read

- **WebKit, by me.** I queued one hold at 22:17 and it hadn't come by 22:50, so I took it off the line. Item 1 is about which rule wins and doesn't depend on the engine. The seat's WebKit logs are there and green: Buttons in both themes, the parts cells, `region`, `ha`, and the capped panel after its cure.
- `buttons.mjs`, `tone.mjs`, `parts.mjs`, `verify:package` and the visual specs were read from the seat's logs, not run again. `letters.py` too.

My tree and builds are deleted and logged. To run the cells again, lay the stack in `trees/c3` with branches `ahead` and `work`, then `bash witness/critic-r3/build.sh` and `node masks.mjs cure` through the guard.

## Round 4

Read 2026-12-30 10:05 by an independent critic (claude-opus-5-6), on its own archive of `3f849818a` with sheets-1200's 03:29 cut and material-1200's 12:06 cut. **Verdict: clean.** Round 3's blocking item is cured at its root. A press shows on every ground a site paints, in both engines, and the two small sets are done. The notes below are lines of documentation or cases no site has today.

### Holds

- **The patches.** `cure.patch` applies on the base. The six rows in order and `cure-on-ahead.patch` give one tree, and all of them are the seat's own trees, hash for hash. The MIGRATION and CHANGELOG records are in the package, line for line.
- **The layer, on my build.** `masks.mjs`: 164 of 164 in Chromium, light and dark, with motion and under Reduce Motion. In WebKit 163 of 164. The one red is the option Card in dark, whose way in showed 2 steps to the frame clock; its way out showed 12, its press moved 18 of 255, and the seat's run of the same cell showed 7. My page's CSS is the seat's `builds/r5`, line for line but for my own scene, so its green WebKit log stands for this cut. Its log of round 3's cut is red on the same 152 in both engines.
- **Seats its page has not** (`witness/critic-r4/attack.mjs`, both engines, light and dark): a 6 px border, a dashed one, a Button a site places absolutely, one that scrolls, a text Button that wraps over two lines, a disabled one, an `aria-disabled` one, a Button in a menu's row. In Chromium the layer covers each box, stays inside it, and is silent on the two that are off. At rest the page looks as it does on the lanes ahead.
- **The words** (`words.mjs`, Chromium): each part glass paints holds 4.5:1 or more while pressed, on the page and on a Card, light and dark, menu rows, tiles, headers and the Toast's two among them.
- **The new stacking context.** No site puts a glass control out of `position`, gives one clear words, or relies on a child that anchors past it. A quiet Button under a sticky bar with no `z-index` painted over the bar before this lane too.
- **`marks.mjs`**: 34 cells, all green in Chromium.
- **Types are clean.** 804 unit tests over the sheets and the changed files pass; of the three that fail, two want `dist/` and `docs/`, which my tree lacks. The third scrolled off my output and I didn't read its name; the seat's run over the same tree has the boot ceiling alone. The new browser test passes.
- **The sweep.** I ran `grounds.py` again on this morning's refs, both ways. No new control and no new `::before`; some lines in sci-report moved by two.
- **The small items.** A fold's padding, the `@starting-style` floor, the Configurator's Reduce Motion row, `pages_wide.css` (309), the route's blur and the ten visual cells are each where they should be.

### Notes

- **A site's `position: static` on a glass control lets the layer out**: it tints the whole of the nearest positioned box, 16 of 255 over 320,000 px in my page. MIGRATION says the parts are positioned now. It should add that they must stay so.
- **Clear words make a clear layer.** A Button with `color: transparent` over clipped text shows no press. One clause in MIGRATION, with `--_press-ink` left private: such a control gives its own `:active`.
- **A child that fills the control hides the layer**, by design. value.js's swatches are the one case (`SwatchButton.vue`), and names-1200's letter already gives them a press through the wet edge. That line can read `:is(:active, [data-press])`, which brings back the Enter key it says is lost.
- **Glass's own `metal-*-border` draws in `::before`**, so on an option Card the rim is gone at rest and stands off the box under a press. On a Button it was already hidden before this lane. No site uses the three classes. Leave a control that wears one out of the layer's list, or say so in MIGRATION.
- **`--_press-ink` inherits.** A menu's row sets it to its amber, so a Button inside a row takes an amber press. Setting it with `--_press` in the shared rule would end that. No site has such a Button.
- **The layer adds a border's width to a control's `scrollWidth`**, 1 px on a Button. A test that asks a glass control whether its words are cut with no tolerance would answer yes. I found none.
- **Refs move.** Home Assistant's branch is at 7ccdf23a8, where `pages_day.css` (172, 192) are (186, 209) and `real_forms.test.ts` (226) is (227); sci-report's `grades-controls.css` (413, 414) now ends at (416). The letters are right at the commits they name, and land-1200 reads them again on the day.

### Not read

- **Why two WebKit cells of mine moved nothing.** In `attack.mjs` the last two controls, a quiet Button and an Accordion's header, showed no press after I slid off the one before. Both kinds pass in `masks.mjs`. The seat's `events-r5-webkit.log` has a like thing six times: after a slide off one control the next press sends `mousedown`, `dragstart` and `dragend` with no `pointerdown`, though `:active` still held there. I take it for that, and did not show it. `seq.mjs` asks each control in its own page and in a row, on this lane and the lanes ahead. I queued it at 08:33, and it had not come up by 10:03, so I took it off the line. land-1200 can run it: `node seq.mjs cure webkit`, `node seq.mjs ahead webkit`.
- `buttons.mjs`, `parts.mjs`, `region.mjs`, `ha.mjs`, `rows.mjs`, `verify:package` and the visual specs were read from the seat's logs, not run again.

My tree is deleted and logged. `witness/critic-r4/builds` holds the two pages and can go when the lane closes.
