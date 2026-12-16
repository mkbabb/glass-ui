# BM-5 critique

## Round 1 (critic, claude-opus-5-5, 2026-12-15 15:35)

Read in full: the brief (BM-5.md, TOTALITY row 26 and section 2.7, DESIGN §5.3 and §8.3, PROGRESS.md, W-B.18), LANDING.md, CHANGELOG.md, SITES.md, ROOT.md, the seven row patches and `cure.patch`, and the witness (`probe.mjs`, the harness, the run scripts, both engines' JSON).

Method. A fresh `git archive` of v11.3.0 without `docs/` in `trees/critic-r1`, its own git root (branch `base`). `cure.patch` passes `git apply --check`; the seven rows applied in order give the same tree as `cure.patch`; the four `src` blobs match the build tree's `cure` (`2631a71`). A page of my own fixtures was built against the base and the cure and read in headless Chromium and Playwright WebKit (`guarded --exclusive webkit`), light and dark, 1440, one browser per run and a context per cell.

**Verdict: does not hold.** Six blocking items, then notes.

### Blocking

1. **A range's focused end loses its ring while the view is open (both engines, light and dark).** On Tab, `[data-focus-key]` grows every knob of a range to H + g (28 px at md: both knobs read 28 px whichever end has focus). The focused end's ring is an outline at 2 px offset on the 20 px thumb box, so its outer edge is also 28 px, and the grown knob covers it. In captures of the whole range the cure looks the same with the first end focused and with the second. v11.3.0 rings the focused end. The track's ring at g is still there, but it cannot say which end the keys move, which is why 11.2.x added the end ring ("A RANGE RINGS ITS FOCUSED END TOO"). The brief says to keep 11.2.1's focus ring. `slider.range-end-ring.test.ts` passes because it reads the rule, not the paint. Cure at the root: grow only the focused end's knob under `[data-focus-key]` (every knob on a press is fine), and put that end's ring outside the grown knob (offset at least g/2 + 2 px) or at the knob's grown edge.

2. **`LabeledSlider` turns the expanded view off.** `LabeledSlider.vue` declares `defineProps<LabeledSliderProps>()` with no `withDefaults`, and `LabeledSliderProps` takes `SliderProps`, so the compiled runtime props now include `expand: { type: Boolean, required: false }` and `knob: { type: Boolean, required: false }` with no default. Vue casts an absent Boolean prop to `false`, and `v-bind="controlProps"` passes `expand: false` to the Slider. Read on the cure: a mounted `LabeledSlider` has no `data-expand`, no `.slider-shell`, and does not float while held, in both themes. The owner's rule is on by default everywhere (O-426, choice 23). keyframes mounts `LabeledSlider` in `LayerConfigPanel.vue`, `MatrixEditor.vue` and `EasingSidebar.vue`. Cure: `withDefaults` in `LabeledSlider` with `expand: true` and `knob: undefined`, plus a unit cell on the wrapper's default.

3. **The floating body stays where it was measured when the page moves the slider while it is in use (both engines).** The body is placed from the root's rectangle when it floats, and placed again only on `scroll` and `resize`. Two fixtures:
   - `shift`: a block above the slider whose height follows the value. After Tab and one PageUp, the root moves down 10 px and the body stays: body − root = −10 px.
   - `mover`: the slider's wrapper translates by −40 px over 600 ms while a mouse rests on the slider. Afterwards body − root = +40 px.

   In both cases the visible, pressable slider sits away from its empty slot until use ends. O-439 asks for a layer over the slider. Docks that spring or morph (the dock redesign's fission and fold), sheets and dialogs that animate in with a slider focused from the keyboard, and filter panels whose summary grows above a facet will all hit this. LANDING's stacking note ("nothing in these rows depends on the dock's internals") misses it, because daraksha's and keyframes' scrubbers sit in docks. Cure at the root: while floating, follow the root's rectangle on every frame (a read, not a layout write; a frame with no movement costs nothing), or land the body when the root moves. Add a witness cell that moves an ancestor and shifts the layout.

4. **Floating lifts the slider out of its ancestors' opacity in one frame, and landing puts it back in one frame (both engines, light and dark).** In the top layer the body no longer composites under an ancestor's `opacity`, `filter`, `mask` or blend. Fixture `dim`: the slider is inside `opacity: 0.4`. On a resting mouse the fill's pixel jumps from 161,159,157 to 28,25,23 in light and from 81,79,74 to 186,183,171 in dark, and jumps back when it lands; v11.3.0 changes by 4 to 6. That breaks the law that nothing changes instantly, and it shows wherever a site dims a group or a presence fades with a slider in use. For example, a dialog closed with Escape while its slider has keyboard focus leaves the slider opaque and floating until it unmounts, and BM-6's presence fades stack on this. The clip escape (part of a scrolled-off slider appearing at once) belongs to the same moment, and O-439 sanctions it only for the grown ground. Cure: carry the ancestors' opacity onto the body (their product, read with the rectangle), or don't float a slider whose ancestor composites, and add a cell for it.

5. **`tests/components/slider.touch-target.browser.test.ts` fails on the cure: 2 of 4 (`end`, `range`, "a 44 px target inside the box").** `scripts/release.sh` runs `test:browser` before a tag, and LANDING doesn't list this file. The geometry itself is kept. Scanning `elementFromPoint` under a coarse pointer at 390, the hit extents along the track are the same on base and cure: 0 to 44 at the minimum, 179.5 to 223.5 at the maximum, inside the 224 px root. The test computes the target from the `::after`'s computed `left`/`right`, but row 1 now moves that box by `translate`. Cure: the test reads the translated box (or scans hits, as above). The other three slider browser files pass on the cure: `slider.size-tokens` 3/3, `shadow-root` 76/76 (its Slider scene included), `liquid-fill.tint-tween` 3/3.

6. **F-10's "the groove's inset line" is still painted.** LANDING ("row 2") and the F-10 list say it is removed. On the cure the track still computes `box-shadow: oklab(0.28 … / 0.16) 0 1px 0 0 inset` (from `.track-well`) at rest and while floating. A column scan shows a 1 px line at the band's top edge (124 against 139 in light), which now lies inside the grown ground as a seam. Either remove it (`box-shadow: none` on the slider's track outside `[data-invalid]`) or correct the record.

### Read and holding

- The build's witness reproduces in Chromium on its own pages: `layout` (LayoutCount 122 to 0, distinct boxes 121 to 1), `travel` including Reduce Motion (283 ms, 34 frames between, monotone), `float` (scroller `scrollWidth` 320 = `clientWidth`, root unmoved), `drift` (100 from Tab and from hover), `ring` (8 px throughout the leave), `neighbour`, and `readout` (enters from about 0.94, leaves at scale 1). In each, v11.3.0 is red and the cure green.
- `hidePopover` does not move focus. With a field focused first, after a mouse drag (both engines) and after a touch drag (Chromium, CDP), focus stays on the thumb once the body has landed, and the arrow keys still step it.
- A slider inside an open auto popover: a press and drag on the floating body leaves the popover open, and a press outside then closes it and nothing stays floating (both engines).
- Forced colours (Chromium): the grown ground is Canvas with a 1 px CanvasText edge, the fill is Highlight, there's no press plate, and the ring is Highlight at 2 px inside the ground. It reads.
- Unit files on the cure, one at a time: all slider files in `tests/components/ui/slider`, plus `slider.contract`, `slider.stream`, `slider.range-end-ring`, `coarse-target`, `focus-visible`, `GlassDock.touch-gate`, `labeled-field.contract`, `timeline.contract`, `glass-subtlety`, `track-well-fold`, `radius-role-canon`, `no-overshoot-past-panel`, `typed-track-seam`, `slider-thumb-bg`, `slider-cursor-affordance`, `focus-veil`, `token-hygiene`, `orphan-css-partial`, `useDragVelocity` and `coarse-touch-floor` all pass. Two fail for the archive alone, as they would on the base: `dev-warnings` needs `dist/`, and `easing.contract`'s G-E10 cites a `docs/` file.
- `vue-tsc --noEmit -p tsconfig.src.json` is clean. The register lint is clean on LANDING, SITES, CHANGELOG and ROOT, and no internal id appears in an added `src` line.
- Semver: `knob`, `expand`, `.slider-body`, `.slider-shell`, `.slider-knob`, `.slider-readout` and `data-motion-count` are within what the brief allows, and `loupe` is deprecated, not removed. No dock file is touched.

### Notes (not blocking)

- **The witness misses whole classes**: an ancestor's opacity or transform, a layout shift while in use, a range under Tab, and glass's own wrapper. Items 1 to 4 would each have shown red with one cell.
- **SITES gaps**:
  - Home Assistant breathes the thumb as the in-flight sign (`frontend/src/tiles/css/bubble.css:128-131`, `.rail[data-breath] .slider-thumb`). On a thumbless rail that element paints nothing, so the sign disappears, and its letter doesn't say so.
  - keyframes' `test/demo/instrument/playback-ribbon-contract.test.ts:482-483` reads `.slider-range`'s inline `right` ("50%"), which went with reka's `SliderRange` (row 1). keyframes also uses `LabeledSlider` (item 2).
  - daraksha's `e2e/name.spec.ts:679` reads `.slider-thumb`'s own background as the knob, and that fails even with `knob`, because the knob is `.slider-knob`.
  - fourier's `web/e2e/f-w14-control-row.spec.ts:116` reads the `glass-liquid-fill` class on the fill.
- **Under Reduce Motion a resting mouse shows the full g ring** (8 px) with an 8 px hit band, where the default answer to a resting mouse is g/2. The ring path is cut once at g.
- **Scroll-following**: a body placed by `scroll` events on a fixed layer trails a compositor-thread scroll by a frame. This is unread (headless cannot show it) and worth one look on an iPhone and on a Mac trackpad.
- **Not re-measured**: the byte figures, WebKit's `swipe` (as LANDING says), the strips, VoiceOver, and atlas's own Filters body.

### Disk

I deleted `trees/critic-r1` (my archive tree, with its pages, readings and captures; 39 MB) at 15:36 and logged it in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Every figure above was read from it first. The build seat's `trees/v1130`, `trees/harness-base` and `trees/harness-cure` are untouched. My re-run of its witness wrote only into my tree.

## Round 2 (critic, claude-opus-5-5, 2026-12-15 17:10)

Read in full: LANDING.md, CHANGELOG.md, SITES.md, ROOT.md, the seven row patches and `cure.patch`, the cured `Slider.vue`, `styles.css`, `types.ts` and `LabeledSlider.vue`, the witness harness, and the brief again (BM-5.md and O-439's ruling in it).

Method. A fresh `git archive` of v11.3.0 without `docs/` in `trees/critic-r2`, its own git root (branch `base`), with `node_modules` linked to the main checkout's. `cure.patch` passes `git apply --check`. The seven rows applied in order give the same tree as `cure.patch`, and the four `src` blobs match the build tree's `cure2` (`ff70a58`). A page of my own fixtures was built against both branches and read in headless Chromium and Playwright WebKit (`guarded --exclusive webkit`): light and dark, 1440, one browser per run, a context per cell. Two further reads ran in Chromium only: a scroll read from a CDP screencast of the composited frames, and a touch read at 390.

**Verdict: does not hold.** The six round-1 items are cured (below). Five new blocking items, the first three in the expanded view's core.

### Blocking

1. **In glass's own scroll ports the expanded view never opens, and that covers most of the named sites' slider panels.** `floatBody` refuses any ancestor whose computed `mask-image` is not `none`. Glass's scroll ports keep a mask on at rest, even where it is an opaque pass-through (sharp at rest, feathered only while overflowing):
   - `.fading-scroll` (`styles/utilities/base-misc.css:51-95`). That is `FadingScroll`. `Configurator` wraps its rows in one at its default `scrollMode`, `auto` (`Configurator.vue:15-17`, `:464`), and `SelectContent` and `CommandList` carry the class too.
   - `.card-scroll-host` (`components/card/scroll.css:47-51`).

   On the cure, hover, Tab and press each set their mark (`data-hover`, `data-focus-key`, `data-held`), but `.slider-body` never opens and `.slider-shell` stays `display: none`, in both engines, light and dark. That holds in each of these fixtures:
   - a `FadingScroll` whose content fits, and one that overflows;
   - a default `Configurator` with the slider in its rows;
   - a `.card-scroll-host`;
   - atlas's body rule copied onto a scroller marked `data-more-below`.

   The same page with no masked ancestor floats and grows 8 px. (Tab into a `FadingScroll` stops on the port first, which has `tabindex="0"`; the hover and press readings show the same.)

   At the sites' live lines:
   - value.js's channel sliders sit inside `.card-scroll-host` (`demo/picker/ColorPicker.vue:26`, ComponentSliders inside it), and ConfigSliderPane's inside a FadingScroll port.
   - fourier's /equation and /visualize rows sit in `<Configurator scroll-mode="auto">` (`EquationView.vue:624`, FunctionInput at `:780`; `VisualizationView.vue:609`).
   - atlas's RangeFacet sits in `.cp-drawer__body`, which `[data-more-below]` masks whenever more of the body lies below (`src/filter/ui/FilterPanel.vue:696-698`). This is the Filters body O-439 names for its witness. There a facet grows only once the body is scrolled to its foot.

   So the owner's "on by default, on a phone and on a desktop" fails, silently, in most of the panels the brief lists. That makes it a masking fallback. LANDING's question 7 presents it as a corner ("a slider in a masked or blended group"). The letters to atlas, value.js and fourier tell each site its sliders float and grow. The witness's `float` cell models atlas's body without its mask.

   Cure at the root: carry the mask, as the body already carries opacity and filters. Map each masked ancestor's layers from its own box onto the body (`mask-size` and `mask-position` from the ancestor's rectangle relative to the body's, `mask-composite: intersect` across ancestors), so a feather still feathers and a pass-through stays a pass-through. Add a witness cell for `FadingScroll`, `Configurator`, `.card-scroll-host` and atlas's drawer body, and correct question 7 and the three letters.

2. **A floating slider takes the presses meant for the page's own layers above it.** Fixture: a sticky header (`z-index: 10`, a full-width button inside it) and a slider tabbed to and then scrolled under it.
   - On v11.3.0 the header covers the slider and a click there reaches the header's button.
   - On the cure, `elementFromPoint` at that spot is `.slider-thumb`. The header's pixel there reads 114,28,27 in light and 205,62,61 in dark (the slider's ground over the header's 200,30,30). A click there sets the slider to 88, and the button gets no click.

   Both engines, both themes. A top-layer body sits over every fixed or sticky bar, glass's dock, a popper's content and a toast for as long as the slider is in use, and under Tab that lasts as long as focus stays. O-439 sanctions the escape from an ancestor's clip. It does not cover taking a press meant for an unrelated layer, and question 8 names only the clip.

   Cure: let the page's own hit test decide. For example, the floating band takes no pointer until the hand holds it: the press then reaches the root, which keeps its box in the page, so a covered root is not pressed. The grown margin, which must take a press, only claims a point while the root is the page's topmost element beside it. Or the body lands while the root is covered. Add a cell, and add the paint over the bar to question 8.

3. **The floating body trails the page through a scroll.** CHANGELOG row 4, SITES item 4 and LANDING item 3 say the floating track stays on the slider when the page moves it, "a scroll" first. LANDING lists the compositor scroll as not run. I read it in Chromium from a CDP screencast of the composited frames, measuring each frame's gap from a 6 px bar in the page to the slider's top:
   - **v11.3.0:** the gap is the same on every frame of every run (20 px at 1440, 36 px at 390 with touch).
   - **Cure, a 1,400 px/s wheel scroll with the slider tabbed to:** the body falls behind its slot by up to 13 px with an idle main thread (21 px in a first run).
   - **Cure, the same scroll with a 24 ms task every 32 ms (a busy app):** up to 46 px behind.
   - **Cure, a touch swipe begun on the slider at 390:** the ground grows on the press, folds as the page takes the pan, and the band rides up to 14 px off its slot meanwhile. That is every scroll a phone user starts on a slider, which O-439's own witness (a swipe on atlas's Filters body) exercises.

   The value is unchanged after each swipe, so the direction wait holds. WebKit was not read, because Playwright's WebKit has no screencast; Safari also scrolls off the main thread. The cause is in the design: the frame loop places the body after the main thread learns of the scroll.

   O-439 names "an anchored overlay, with JS positioning where anchor positioning isn't usable in a version glass supports"; the build positions by script in every engine. The cure has to keep the band on its slot during a scroll: an anchored overlay where the engine has one (read the same way), or the body lands while the page scrolls. Then record the reading in both engines.

4. **Under Reduce Motion the ring is cut once and goes stale when the slider's size changes while in use.** Fixture: a slider tabbed to, then its wrapper narrowed from 320 to 180 px. The body follows (the shell is 196 px wide), but `--slider-ring` still draws the 336 px ring cut at float (`M18,0 H318 …`). The ring's end past the track is missing: 4 px past the track's end the pixel is the page's (251,250,248 light, 11,10,9 dark), while the ring's top reads as the ground. Both engines, both themes. A dock that morphs its width, a responsive panel or a window resized while a slider has focus will show it. Cure: re-cut the ring in `placeBody` on a frame where `w` or `h` changed, which the loop already detects.

5. **A padded root jumps when it floats.** The body rests in the root's content box but is placed on its border box (`offsetWidth`, `offsetHeight` and the root's rectangle). With `class="px-6"` the track moves from x 72, 176 wide, to x 48, 224 wide, on the floating frame, and back on landing. Both engines, both themes; v11.3.0 doesn't move. No live site pads a slider root along its track: keyframes' `py-2` on PlaybackRibbon pads across it, and there the centre is unchanged. So it is latent, but it breaks the no-instant-change law on a class the Slider forwards. Cure: place the body on the content box, reading the padding and border with the root's computed style, which `lineage[0]` already holds.

### Round 1's items, re-read

- 1, the end ring: holds. I sampled 8 points on each end's ring path at the focused end's computed offset (6 px) and width. The focused end reads the ring colour at 6 of 8, the other end at 1 of 8, and the reading swaps when Tab moves to the other end. Both engines, both themes; v11.3.0 reads 8/0 (6/0 in WebKit light).
- 2, `LabeledSlider`: holds. The root carries `data-expand`, and Tab floats it with the ground grown 8 px, in both engines and both themes.
- 3, follow: holds for layout and transforms. The `shift` fixture's body − root is 0 after Tab and a PageUp. `mover`'s track offset stays within 0 px (Chromium) and 0.11 px (WebKit) on every frame of a 600 ms slide. A scroll does not hold (item 3 above).
- 4, opacity: holds. Inside `opacity: 0.4` the fill's pixel changes by at most 2 when a mouse comes to rest; v11.3.0's own hover tween changes it by up to 6.
- 5, `slider.touch-target.browser.test.ts`: 4 of 4 in Chromium and in WebKit on my cure tree.
- 6, the inset line: holds. The track computes `box-shadow: none` at rest and in use on the cure; v11.3.0 computes the inset line.

### Read and holding

- A vertical slider floats with the body on the root's box (20 × 192) and the track unmoved.
- The unit files on the cure (`guarded --light`, `--maxWorkers=2`): `tests/components/ui/slider`, `labeled-field.contract`, `a11y/coarse-target`, `slider-thumb-bg`, `typed-track-seam` and `focus-veil`, 18 files and 145 tests, all pass.
- The register lint is clean on LANDING, SITES, CHANGELOG and ROOT. No internal id appears in an added `src` line, and no dock file is touched.
- Semver: `--slider-expand-outset` is W-B.18's name (`fe30f9882`), so it is not a new public name.
- The round-1 SITES gaps are each answered in their letters: Home Assistant's breath, keyframes' `.slider-range` read, daraksha's `name.spec.ts:679`, and fourier's `glass-liquid-fill` read.

### Notes (not blocking)

- The frame loop never rests while a slider is in use. Under Tab that can be minutes, and under a resting mouse as long as the mouse stays. Every frame it reads the root's rectangle and sizes and each ancestor's computed opacity and filter, so an idle page with a focused slider keeps its main thread ticking. With a playing scrubber in use on a page that dirties layout, the read forces a layout inside the frame callback. I did not measure this.
- Mask-only test: an ancestor's `clip-path` cuts the slider in the page and not once floating; it falls under question 8's sanction.
- Not read by me: WebKit's scroll (no screencast), the 390 cells for item 1 (the mask test reads computed styles only, so the pointer does not change it), forced colours, a shadow-root host, and the byte figures.

### Disk

I deleted `trees/critic-r2` (my archive tree, with its fixture pages, probes and readings) once every figure above was read from it, and logged it in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The build seat's `trees/v1130`, `trees/harness-base`, `trees/harness-r1` and `trees/harness-cure` are untouched.

## Round 3 (critic, claude-opus-5-5, 2026-12-15 20:03)

Read in full: LANDING.md, CHANGELOG.md, SITES.md, ROOT.md, the cured `Slider.vue`, `styles.css`, `types.ts` and `LabeledSlider.vue`, the test changes, the witness harness and the build's side readings in `witness/r3/`, and the brief again (BM-5.md with O-439's ruling).

Method. A fresh `git archive` of v11.3.0 without `docs/` in `trees/critic-r3`, its own git root. `cure.patch` passes `git apply --check`, and the seven rows applied in order give the same tree as `cure.patch`. Against the build's `cure3`, the only differences are files outside the patch (two docs tests, `scripts/dist-tag.mjs` and the `node_modules` link). A page of my own fixtures was built against both branches and read through `guarded`, one browser per run and a context per cell, in:

- headless Chromium 149;
- Chromium 149 with `CSSAnchorWithTransforms` turned off, which is how Chromium placed an anchored layer before 144;
- Playwright WebKit (`--exclusive webkit`);
- Playwright Firefox 151, for item 1's placement and three other cells.

**Verdict: does not hold.** Round 2's five items are cured in the engines the build read. Item 1 below comes from the cure for round 2's scroll item, and it puts the slider in the wrong place in browsers glass supports.

### Blocking

1. **In Firefox, and in Chromium and Edge 125 to 143, the floating slider leaves its slot by the whole of its ancestors' transform.** Round 3 takes the anchored path wherever `CSS.supports("anchor-name: --a")` is true, and assumes `anchor()` resolves to the root's box as the page shows it. That is so only where the engine's anchoring reads transforms. Chromium has done so since 144 ([Chrome 144 beta notes](https://developer.chrome.com/blog/chrome-144-beta), [Bramus on the change](https://www.bram.us/2025/11/20/anchor-positioning-is-transform-aware-in-chrome-144)). Firefox 151 anchors and does not. The same reading in Firefox 151 and in Chromium without the feature, track centre less root centre:

   | Where the slider sits | Firefox 151 | Chromium before 144 | Chromium 149 | v11.3.0 |
   |---|---|---|---|---|
   | glass's own `Dialog`, centred by `translate: -50% -50%` (`components/dialog/styles.css:45`) | 256, 98.7 px | 256, 98.7 px | 0 | 0 |
   | glass's own `Popover` (reka's popper places it by `transform`) | −393, −232 px | −393, −232 px | 0 | 0 |
   | a wrapper at `translate: 60px 40px` | −60, −40 px | −60, −40 px | 0 | 0 |
   | `follow`'s wrapper, slid up 40 px | 40 px, and it stays there | 40 px, and it stays there | 0 | 0 |

   In the Dialog the slider leaves the plate and hangs over the scrim below its corner; the plate is left empty. In the Popover it lands at the page's top left. The Dialog and wrapper readings are the same in light and dark (the Popover was read in light). The Dialog does it on Tab and on a resting mouse. fourier's Magnet slider sits in a glass `DropdownMenu` at its live line (`web/src/components/visualization/EditorControlsDock.vue:116-131`), which the same popper places.

   The loop cannot notice, because it never reads the body's own rectangle. Round 2's script placement read the root's rectangle and had no such fault, so this is a regression inside the wave. O-439 asks for "JS positioning where anchor positioning isn't usable in a version glass supports". Glass's CSS targets name Firefox 114 and Chromium 120 (`vite.targets.ts`). No record names Firefox. The CHANGELOG, SITES item 4, the stacking note and question 9 all say Chromium 125 and later keeps the track on the slider through a dock or a sheet that slides. `witness/r3/tf-*.out` read Chromium 149 and one WebKit build only.

   Cure at the root: anchor only where the engine's anchoring reads transforms, found by measuring once (a probe pair under a translated parent), and place by script everywhere else. Or keep the anchor there only while no element of the lineage is transformed. Add cells for a `Dialog`, a `Popover` and a translated wrapper, run with the Chromium feature off and in Firefox. Then correct the CHANGELOG, SITES and question 9, with Firefox named.

2. **A slider tabbed to and then scrolled out of its panel is drawn outside the panel, over the page.** Fixture: a title bar, under it a 220 px `overflow: auto` panel, and a slider in the panel with keyboard focus. The panel is scrolled until the slider has left it. v11.3.0 clips the slider and the title bar shows. On the cure the whole slider, its grown ground and its ring lie across the title, 44 to 64 px above the panel's top edge, for as long as focus stays. It takes no press there. Chromium and WebKit, light and dark, and Firefox in light (fill 28,25,23 or 186,183,171 where v11.3.0 reads the bar's 0,120,200).

   On the build's own harness page (Chromium and WebKit, light):
   - glass's `.card-scroll-host` (value.js's picker) draws the slider at full strength above the port.
   - atlas's Filters body rule draws it above the port as well. Its mask repeats down the page, so the slider fades out just past the top edge and is whole again 40 px above it, where the drawer's header is.
   - `FadingScroll` is right: its mask ends at its box.

   Round 2 floated nothing in the two masked ports, so there this is new in round 3. Question 8 covers a slider half under a panel's edge and one a bar comes over. It does not say a slider can leave its panel whole and stand on the page's header. O-439 frees the growth from an ancestor's clip; it does not ask for that.

   Cure: carry each scroll ancestor's box as a clip on the floating body, let out by the growth and the readout while the root is inside the port, and closing as the root passes its edge, so nothing shows once the root is out. Do not repeat a carried mask along the axis it fades on. The sheet sets `position-visibility: always`; the property's other value hides only a fully clipped anchor, and in one frame, so it is not enough by itself. Add a cell for a plain scroller, `.card-scroll-host` and atlas's body, each scrolled past the slider. If the build keeps the present behaviour, question 8 must say it outright.

3. **The readout is cut off by the screen at either end of the travel on a phone, and it covers fourier's own caret.** At 390 with a 16 px page margin:
   - "50% written" (daraksha's text) at the minimum starts 20.5 px left of the screen, and at the maximum ends 20.5 px past its right edge.
   - "damping 0.50" (keyframes') starts 24 px off.
   - "500 milliseconds" (keyframes') starts 38 px off.

   Both engines, both themes. The capsule is centred on the end and nothing holds it inside the viewport, so the first characters of the value are lost, at the ends where a range rests by default.

   fourier's timeline gives `value-text` and also opens its own caret, a glass Tooltip 6 px above the thumb, on hover, focus and scrub (`FourierTimeline.vue:209-221`). With that shape, the caret lies at y 125 to 162 and the readout at y 136 to 160 and wider. The readout is in the top layer, so it covers the caret's text. Both engines, both themes.

   Cure: clamp the readout's ride to the slider's own box (or to the viewport), and add a cell at 0 and 100 at 390. For fourier, either its caret goes or the readout needs a way off that leaves the expanded view on; today the only one is `:expand="false"` or dropping the text. State it as a question to fourier and to the owner.

4. **Three letters leave out the readout, and one states a wrong size.** Row 5 changes the look of every slider that gives `value-text`. The atlas, daraksha and Home Assistant letters say so. These do not:
   - keyframes: `LayerConfigPanel.vue:162`, `TransportScrub.vue:13`, `PlaybackRibbon.vue:69`, `MatrixEditor.vue:125`, `EasingSidebar.vue:127` and `SpringPhysicsFacet.vue:150` all show it.
   - fourier: the timeline (`FourierTimeline.vue:229`), the convergence timeline (`ConvergenceTimeline.vue:103`) and the wash (`AnimationControls.vue:371`).
   - value.js: the gradient's direction, "90 degrees" (`GradientVisualizer.vue:331`).

   SITES and fourier's letter also say the timeline's band is 6 px and its growth 4 px. At `8fa4188` it is `var(--timeline-track-height, 0.5rem)` (`FourierTimeline.vue:291`) with nothing setting the variable, so the band is 8 px, the growth 5.3 px and the grown ground 18.7 px. Correct the three sections and letters, and add item 1's browsers once it is cured.

5. **A slider put away by `KeepAlive` while in use keeps its frame loop running, and its next hover does not open.** LANDING says the loop runs only while the slider is in use. Fixture: a slider in a kept-alive view, a mouse resting on it, and the view swapped out. The loop runs on for as long as the view is cached (67 frames in 500 ms in Chromium, 50 in WebKit), reading styles on a detached element. When the view returns with the mouse elsewhere, `data-hover` is still set, and the next hover marks nothing new, so the body does not float. In WebKit a slider tabbed to does the same (49 frames), since removing a focused element sends no `focusout` there. v11.3.0 runs no loop. value.js keeps every pane in one `<KeepAlive>` (`demo/shell/PaneSlot.vue:578`), and all its slider pages are panes.

   Cure: one `onDeactivated` that clears the hover, focus and finger marks and lands the body, with a unit cell.

### Round 2's items, re-read

- 1, masks: holds. The build's `masks` is red on v11.3.0 in both engines (and on round 2 in Chromium) and green on the cure. A `FadingScroll` inside a `.card-scroll-host` keeps its pixel (step 0). A port that fades across its width keeps its edge's pixels unchanged in Chromium and within 6 in WebKit. Past the port, see item 2.
- 2, presses: holds (`cover`, both engines).
- 3, scroll: holds in Chromium 149. I read the composited frames inside a panel as well as the page: a plain `overflow: auto` port and a `FadingScroll`, idle and with a 24 ms task every 32 ms. The gap stays within 1 px (30 to 31, v11.3.0 30.5) on 34 to 36 frames of each run. WebKit's composited frames stay unread, as LANDING says. The CHANGELOG and the letters state the scroll for Safari 26 as fact, so they should wait for the look LANDING asks for, or say it is expected.
- 4, the ring, and 5, the padded root: hold (`ringcut`, `padded`, both engines).

### Read and holding

- The build's witness reproduces on its own pages, light: `travel`, `float`, `drift`, `reduced`, `swipe`, `tap`, `readout`, `endring`, `follow`, `composite`, `masks`, `cover`, `ringcut`, `padded` and `forced` in Chromium; `drift`, `tap`, `readout`, `masks`, `cover`, `ringcut` and `padded` in WebKit. Each is red or green on v11.3.0 as LANDING's table says, and green on the cure.
- In WebKit the body stays on the root through a transform written by script on every frame, through one set in a single step, and through a transition inside a shadow root (at most 0.01 px).
- The whole unit suite on the cure: 3,311 tests, 40 failing. Every failure reads a file the archive does not have (`dist/`, `dist-demo/`, `docs/`), and none is the slider's.
- `vue-tsc --noEmit -p tsconfig.src.json` is clean. The register lint is clean on LANDING, SITES, CHANGELOG and ROOT. No internal id appears in an added `src` line. No dock file is touched.
- Stacking: the 11.4.0 patches of BM-1, BM-3, BM-6 and the 11.4.0 rows each pass `git apply --check` on top of this cure.
- Semver: no public name beyond the brief's.

### Notes (not blocking)

- **An ancestor's `filter: drop-shadow()` lands on the slider itself.** Inside an opaque card with that filter, the floating slider gains its own shadow in one frame (253 to 180, 12 px below the band, in light). No live slider sits in such a group.
- **A rotated ancestor.** In a group turned 8°, the floating slider stands upright and 15.5 px off its slot (both engines). No site does this.
- **A site's drawing over a slider.** Marks laid over the track by a sibling with no pointer disappear under the floating track in one frame. Question 8 covers a layer that comes over the slider while it is in use, and should name one that was there before. No live site does it.
- **Playwright's `hover()` and `click()` on `getByRole("slider")` now time out** ("intercepts pointer events") in all three engines, because the hit test answers at the root. v11.3.0 passes. No live spec of a site does this to a glass slider (they press by coordinates). One line in the letters would save a site the search.
- LANDING's row 4 and its stacking note say the script places the body during an ancestor's transform animation in WebKit only. The code does it in every engine (`byScript = !anchored || moving()`).

### Disk

I deleted `trees/critic-r3` (my archive tree, with its fixture pages, probes, captures and readings; 38 MB) once every figure above was read from it, and logged it in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The build seat's `trees/` and `witness/` are untouched; my re-run of its witness wrote only into my tree.

## Round 4 (critic, claude-opus-5-5, 2026-12-16 01:27)

Read in full: LANDING.md, CHANGELOG.md, SITES.md, ROOT.md, the seven row patches and `cure.patch`, the diff from `cure3` to `cure4` (Slider.vue, styles.css, expand.test.ts), and the cured Slider.vue, styles.css and types.ts. Round 3's five items first, then the cures' own edges, under the last round's rule: block only on a fault the rows add, read against v11.3.0 in the same scene, or on a claim the code or a reading contradicts.

Method. A fresh `git archive` of v11.3.0 without `docs/` in `trees/critic-r4`, its own git root, with `node_modules` a symlink to the main checkout's. `cure.patch` passes `git apply --check`. The seven rows applied in order give the same tree as `cure.patch`, and the four slider sources match `cure4` byte for byte. I built a page of my own fixtures against both branches and read it through `guarded`, one browser per run and a context per cell, light and dark, in four engines:

- headless Chromium 149;
- Chromium 149 with `CSSAnchorWithTransforms` off;
- Playwright Firefox 151;
- Playwright WebKit 26.5 (`--exclusive webkit`).

Placement is read from the screenshot: the fill is painted in magenta, and its box is set against the root's. I also re-ran the build's own `portout` cell in Chromium, writing only into my tree. It was refused once for low disk; I waited for the flag to clear and ran it once more.

**Verdict: holds after fixes.** Round 3's five items are cured in every engine I read, and the code adds no fault in a scene a site has. Both blocking items are text. Three texts are left false by the rows, and the readout's "on the screen" claim does not hold for a slider narrower than its text.

### Round 3's items, re-read

1. **The transform: cured.** I read eight fixtures under Tab and under a resting mouse:
   - glass's `Dialog` and `Popover`;
   - a wrapper at `translate: 60px 40px`, and one at `scale: 0.8`;
   - a translate set in one step while the slider floats;
   - a sticky bar holding the slider, stuck after a 400 px scroll;
   - a port scrolled 200 px, then 30 px more while the slider is in use;
   - a plain page.

   In every engine, theme and mode, the fill's left edge sits 0 px from the root's, and its centre line −0.5 to −0.6 px from the root's. v11.3.0 paints 0 to 1 px and −0.5 px in the page. Firefox and the old-anchor Chromium move to the script under every transform (`data-placed`) and stay anchored elsewhere. Chromium 149 and WebKit stay anchored throughout. The transform set in one step switches to the script on its own frame and reads 0 px after it. Under Tab the Popover floats in no engine: reka focuses its only control by script on open, and Tab leaves focus there, so no key comes before the focus. That is the Tab mark's rule, not a placement fault; the resting mouse reads the Popover at 0 px.
2. **The ports: cured.** In all four engines and both themes:
   - a slider tabbed to and scrolled until its root ends 34 px above a plain port's top shows no fill pixel above the port, and keeps focus;
   - a port scrolled along x, the root's start 100 px past its left edge, shows no fill left of the port;
   - with the root 3 px inside the top edge, the grown ground shows 2 px and 6 px past the edge (139,138,136 and 28,25,23 in light; 46,45,44 and 186,183,171 in dark, near alike in all four engines);
   - an absolutely placed slider whose clipping parent is not its containing block is not cut (`--slider-body-clip: none`).

   The build's `portout` (a plain port, `.card-scroll-host`, atlas's Filters body) re-run in Chromium is green on both v11.3.0 and the cure, at 1440 and 390. Its edge pixels, 14,73,112 and 37,138,204, are LANDING's.
3. **The readout: cured, for a slider as wide as its text.** At 390 with a 16 px margin, under Tab, all four engines, both themes:

   | Text | At 0 | At 100 |
   |---|---|---|
   | "0% written" / "100% written" | 16 to 116 | 274 to 374 |
   | "0 milliseconds" / "1000 milliseconds" | 16 to 151 | 239 to 374 |

   With `dir="rtl"` on the Slider the ends mirror: 274 to 374 at 0, 16 to 116 at 100. WebKit reads within 0.1 px. Blocking item 2 covers a narrower slider.
4. **SITES: cured.** Each line cited reads as SITES gives it at the ref named:
   - keyframes' six `value-text` sliders;
   - fourier's three, and `var(--timeline-track-height, 0.5rem)` at `FourierTimeline.vue:291`;
   - value.js's `GradientVisualizer.vue:331`.

   The letters say what the readout does. Each site's Slider mounts, read by `git grep`, match SITES' lists. keyframes' `KeyframeTimeline.vue:19` and `SequenceLanes.vue:18` give `value-text` to LaneTrack, keyframes' own control, which SITES rightly leaves out.
5. **KeepAlive: cured.** In all four engines and both themes, a slider floated by a resting mouse or by Tab and then swapped out asks for no frame over 650 ms away. It returns with no hover or Tab mark, and the next hover floats it. This includes WebKit's Tab case, where no `focusout` comes. `expand.test.ts` passes 10 of 10.

### Blocking

1. **Three texts the rows make false.**
   - **README.md:64-66.** The cure leaves this paragraph as it was. It says `--slider-thumb-bg` paints "the scrubber's thumb (`--foreground` when unset)". On the cure the token paints the knob, `.slider-knob`, as `var(--slider-thumb-bg, var(--background))` (styles.css:392). A single-value scrubber draws no knob unless `knob` is set (row 3). v11.3.0's thumb read `var(--slider-thumb-bg, var(--foreground))`. A site following the README sets a token its default slider never paints, and expects the wrong colour where it does.
   - **styles.css:587**, the expanded view's header, says "Floating, it takes no layout space, adds nothing to any scroller's scrollable width, and no ancestor's clip cuts it". Round 4 carries each port's clip onto the body (`clip-path: var(--slider-body-clip)` at styles.css:686; `portClip`, and Slider.vue's "WHERE IT IS CUT").
   - **`useDragVelocity`'s texts.** Its JSDoc at `useDragVelocity.ts:87` says "The slider's loupe reads `--flex-vel`", and it ships in the package's types. Its comments at `:3`, `:45-46` and `:126`, and `composables/dom/index.ts:39`, name the slider's loupe as the reader too. After row 6 the Slider mounts no loupe and calls no `useDragVelocity`; LANDING says it has no caller in the library.

   Cure: rewrite those sentences. For the README, say that `--slider-thumb-bg` colours the knob, which a range draws at each end and a single value draws with `knob`, with `--background` when unset.
2. **The readout leaves the slider and the screen when the slider is narrower than its text.** A 110 px slider at the end of a row with a 16 px margin at 390, with "1000 milliseconds" (a 135 px capsule): the readout spans 264 to 399 at 0 and at 100. That is past the slider's end (374) and past the screen's (390), in all four engines and both themes.

   Root: when the capsule is wider than the band, the maximum of `clamp(0px, …, travel + H − w)` falls below its minimum, and CSS `clamp` then takes 0. The capsule starts at the band's start and runs past its end.

   Six texts say otherwise:
   - the CHANGELOG's row 5 line: "riding it inside the slider's own box, so at either end of the travel it stops at the band's end and stays on the screen";
   - LANDING item 3: "A slider on the screen keeps its readout on the screen";
   - SITES item 5;
   - SITES' keyframes note and letter: "kept inside the slider's width";
   - the sheet's comment at styles.css:878-879;
   - the unit cell's name.

   No live slider I read is narrower than its text: keyframes' value sliders span their rows, fourier's wash is about 124 px against about 93 px for "100 percent", and Home Assistant's light-sheet rails span the sheet's line. Cure: say "when the slider is at least as wide as its text" in each of the six, or keep the capsule inside the band (cap its inline size at the band's length, or centre it on the band when it is wider), and add a narrow cell either way.

### Notes (not blocking)

- **An ancestor with no box of its own and a computed overflow hides the floating slider.** Under a `display: contents` element with `overflow: hidden`, a slider in use shows nothing: 3,293 fill pixels at rest, 0 in use, in all four engines. `portClip` takes the element's empty box (`getBoundingClientRect` and `clientWidth` are 0) for a port. The page gives a `display: contents` element no box and no clip, so v11.3.0 shows the slider. A non-replaced inline element's overflow is ignored the same way; my inline fixture was blockified by its grid parent, so it read nothing. No glass wrapper sets overflow on its `display: contents` hosts (Configurator's un-expandable host, the Sheet's root, ExpandableContainer's chrome; the dock's control run is `overflow: visible`). No site's template pairs `contents` or `inline` with an overflow class. One check cures it: skip an ancestor whose display is `contents` or inline.
- **The owner-95 corner ruling now exists.** Its `VEHICLES.md` was written at 00:50 on 2026-12-16, after LANDING. It moves the Slider's readout to a new `--radius-mark` (4 px) and keeps the band and the grown ground round (its §1). The readout's corner is one line (styles.css:909), so it stacks as LANDING's corner note says. LANDING's "not written when this round began" is dated and stands.
- **atlas's top-edge line holds only with the mask on.** SITES says that near the Filters body's top edge the growth "is cut at the edge, because the body's mask paints only inside the body". That holds while `data-more-below` puts the mask on. Without it the body is a plain port, and the growth shows past its top edge.
- **One size in ROOT.** ROOT gives `cure.patch` as 192 KB; it is 176,519 bytes.

### Read and holding

- `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure.
- The register lint is clean on LANDING, SITES, CHANGELOG and ROOT.
- No internal id appears in an added `src` line, and no dock file is touched.
- Stacking: BM-1's, BM-3's, BM-6's and BM-13's `cure.patch` and rows-1140's `cure.patch` each pass `git apply --check` on the cure, and all five do in sequence.
- Semver: the only new public names are the brief's (`knob`, `expand`; `loupe` deprecated). The new custom properties (`--slider-half`, `--slider-open-k`, `--slider-body-radius`) appear in no CHANGELOG line.
- ROOT's branches, commits and sizes match `trees/v1130` (`base` 609c81d to `cure4` be6bbd8, 27 commits, round 4 at 17fe9a0 and 4487517). Its `node_modules` is a symlink, and it has no `dist/`.
- Bytes were not measured again.

### Disk

I deleted `trees/critic-r4` once every figure above was read from it. It held my archive tree, its fixture page and probe, the two builds and the readings: 33 MB. The deletion is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. My run of the build's `portout` cell wrote only into that tree. The build seat's `trees/`, `witness/` and records are untouched.
