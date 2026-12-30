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
