# Part geometry and direction: critique

## Round 1

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 00:03 to 00:44.
- Verdict: **holds after fixes**. Seven rows block.
- Tree: `trees/critic1/tree`, my own archive of `v11.4.0` without `docs/`. `cure.patch` applies, the seven `rows/` add up to it, and `cure-on-lanes.patch` applies over material (23:10:47), a11y (22:34:59) and defaults (22:23:21).
- I built both the cure and the lanes build. Each `dist` is the same, file for file, as `trees/pkg-cure` and `trees/pkg-on-lanes`, so the seat's readings are of the patches it delivers, `routes` apart (note 1).
- My page is `trees/critic1/app` and my script `trees/critic1/probe.mjs`, on `pkg-base` and my lanes build. It ran in Chromium and in Playwright WebKit (build 2287, one exclusive run); every page reading below is the same in both.

### Blocking

1. **`7-direction` breaks ScrollProgressRim's border edge for every site, left to right too.** In `src/components/scroll-progress-rim/styles.css` the new `--_rim-axis` rules went in between the two selectors of one list. `.scroll-progress-rim__stroke,` now heads the `--_rim-axis` rule, and only `.scroll-progress-rim__fill` still gets `--_scroll-progress-rim-cut`. The stroke's `clip-path` reads a name nothing sets and computes to `none`.
   - Reading, `edge="border"` at values 0 and 0.3, both engines. Tag: `inset(0px 100% 0px 0px)` and `inset(0px 70% 0px 0px)`. Lanes build: `none` and `none`, in light, in dark and right to left. The whole ring is drawn at 0 (`trees/critic1/rim-pkg-base.png`, `rim-pkg-onl.png`).
   - Sites: atlas `DockProgressRim.vue:20` and fourier `AppDock.vue:782` both use `edge="border"`, so both docks would show a full ring at the top of the page.
   - Fix: put the two rules above the list and leave the list whole. Add a cell for the stroke's clip at 0, 0.3 and 1, both directions, both edges, both engines. No witness mounts the rim, though LANDING lists it as changed.
2. **A press on a compact control can land on its neighbour.** Three `<Button icon-only class="size-7">` 4px apart, touch, at 390 and 1000: `elementFromPoint` at 90% and 97% of the first button's own width gives the second, and the second gives the third. On the tag each button answers for all of its box. LANDING's ruling 1 refuses this for menu rows; the same fault ships for Buttons, and neither the README nor the CHANGELOG says so. `hit.mjs` reads each control alone.
   - Fix: a control's own painted box has to win over a neighbour's area. Add a cell with two compact controls side by side and two stacked.
3. **"A control you set lower than 44px keeps the size you gave it" is false for a Button given a height.** `.button` keeps `min-block-size: var(--button-size)`, which is 50px on touch. `<Button class="h-8">` reads 44px on the tag and 50px on the lanes build, and with `size="sm"` 44 and 45. Only a site that also sets `min-height` gets its own size, and that is what `hit.mjs` does inline. The README and the CHANGELOG row ("the height you set") both promise it.
   - Fix: make it true, or state the condition in both places and add the `h-8` Button to `hit.mjs`.
4. **The line for keeping a site's own spacing on its root also takes glass off the base.** The README, the CHANGELOG, `literals.css` and Home Assistant's letter all say to restate `--spacing: 0.25rem`. Glass's parts wear the same `--spacing`. At a 14px root with a 16px base, a `lg` Chip has 20px at the side; with `--spacing: 0.25rem` it has 17.5px, the size the base was set to cure. Home Assistant is the one site that needs the base size, and the letter leads it there.
   - Fix: separate the two, or drop the advice in all four places and say a site's spacing follows.
5. **"A `dir` you pass still wins" is false for Accordion.** `Accordion.vue` strips `dir` from its attributes and binds `:dir="direction"`, which reads the parent. `<Accordion dir="rtl">` in a left-to-right page computes `ltr`. The tag drops it too, but the CHANGELOG names Accordion first in the list that sentence covers.
   - Fix: let the passed `dir` through, with a cell.
6. **The lane turns a11y-minor's own cell red and does not say so.** I ran a11y's `edges.mjs` on the lanes tree: "a Select on touch keeps 11.4.0's heights, and grows at 200 % text" fails. It wants 44px for `h-8` and for `height: 32px`, and reads 32 for both. The plain trigger is 50 as wanted, and `h-8` still grows to 67.6 with nothing cut. The new height follows from the hit-area row, but the brief said to build on that patch, and the landing will meet a red cell with no word on it.
   - Fix: re-run a11y's Select cells on the lanes build, record them, and give the cell's new expected values in LANDING.
7. **fourier's letter leaves its test red.** `coarse-pointer.spec.ts` asserts `"2.75rem"` twice: line 102 for `--control-floor` and line 103 for `--touch-target`. `--control-floor` is `var(--touch-target, …)`, so it changes with it. The letter names line 103 alone.

### Notes, not blocking

1. `routes` is described as four demo pages. The reading is fifteen routes, taken at 23:04, before the demo was rebuilt at 23:08. Take it again on the build that lands; its three misses are the ones LANDING gives.
2. `rtl.mjs` is said to read every part's boxes. Its page has no NumberField, DataTable, labelled Separator, FadingScroll, overflowing tabs, two-ended Slider, Collapsible, ConfiguratorLayer, EasingPicker, rim or deck. I read those boxes against their mirror: all match but the EasingPicker plot's 0 and 1, which ruling 5 keeps. A snap deck goes to -400 on `next()`, as on the tag. The turn deck and the swipe are read by no one in a browser. Put these parts in the witness.
3. `baseSizePx` reads `Npx` and `Nrem` alone and takes the root's size for anything else, such as `calc(1rem - 2px)`, while the CSS follows it. That is a silent fallback. Read the used length, or state the two forms in the README. I did not measure a wrong shape.
4. atlas's letter names four lines of `FilterPanel.vue`. Line 563 sets the phone sheet's foot from `--space-family` as well and stays at 12px beside 20px sides. atlas's `o1123-16-filter-scroll-bar.spec.ts:22-23` asserts the text the letter asks it to change.

### What held

- The horizontal field at 600, 640 and 900px stays side by side with a 520px control and a long unbroken label, at the tag's column widths.
- A base of 14px, of `calc(1rem - 2px)`, and of 16px under a 14px root give one geometry for Chip, Button and Card.
- `tile-minor` over the lanes and this cure settles with `--3way` and no conflict.
- The unit lists differ by the two `public-surface` tests LANDING names. No name is removed or renamed.
- I checked the letters' lines for value.js, speedtest, gaggle, keyframes.js, daraksha and Home Assistant's `scale.css` at their refs, and they are as quoted.

### Not taken

- a11y's Select cells ran in Chromium only.
- The unit suite, the types and the seat's own scripts were read from its record, not run again.

### Left on disk

`trees/critic1`: my tree, one package, two pages, a copy of a11y's witness and the scripts. Delete at the lane's close, or sooner.

## Round 2

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 02:38 to 03:05.
- Verdict: **holds after fixes**. Three rows block: two are letters, one is `crowd.ts`.
- Tree: `trees/critic1/tree` again. `cure.patch` applies to 11.4.0, the seven rows add up to it, and `cure-on-lanes.patch` applies over upkeep (02:24:33), material (00:57:59), a11y (01:46:08) and defaults (12-23 22:23:21). My four branches give the seat's own trees, and my build of the lanes tree is the same as `trees/pkg-on-lanes`, file for file. None of those four patches had moved when I read them.
- My page is `trees/critic1/app2`, with `probe3.mjs`, `cost2.mjs`, `cost3.mjs` and `demo-cmp.mjs` beside it. `probe3` ran in Chromium and in Playwright WebKit (build 2287), with motion on. The seat's own witnesses all run under Reduce Motion.

### Round 1's seven rows

All seven are met in the patch or the record: the rim's list is whole, a control's paint is its own at rest, `h-8` is stated truly, the `--spacing` advice is gone, an Accordion takes `dir`, a11y's cell has its new line, and fourier's letter names both lines. The fault behind row 7 is still there in four other letters (row 2 below).

### Blocking

1. **Home Assistant's letter tells it to delete rules of its own.** It says one line replaces `frontend/src/styles/scale.css` and that `codegen-scale.ts`, the drift gate and "its two tests" can go. LANDING says the same ("and the file goes"). At the letter's own ref (`2717108ff`) that file ends with rules that aren't glass's sizes:
   - `.shell-dock`: `--dock-density-comfortable-tab-padding-inline: 8px`, and on touch `--dock-collapsed-summary-min-size: var(--touch-target)`.
   - `.rail`: `--slider-touch-target: var(--touch-target)`, marked "Stays".
   - `:host`: `--pill-name-pad-block: 8px` and `--pill-name-pad-end: 16px`, which `rows.css:227` and `:262` read with no fallback.

   With the file gone, the light pills lose their padding, the folded dock's seat drops below 44 on touch, and the worded dock gets wider. They come from `SETTINGS` and `LENGTHS` in `codegen-scale.ts`, so deleting the generator loses their source too. More than two tests read the file or the generator: `gates/scale_drift`, `r13/room` (:187), `r13/shell` (:11, :236), `r14/lights_look` (:13, :136), `thermo/target` (:25), `tiles/glyph_sizes` (:10), and the board `e2e/witness/r13/board/sheets.ts` (:14).
   - The letter also misses `sheet.css:51` and `:55`, which take `2 * var(--space-family)` off the dialog's height for the plate's padding. HA draws a dialog from 601px, so between 601 and 768px the plate comes out 16px taller than those lines allow. By their arithmetic the pinned one ends 4px below the screen.
   - Fix: say which part of the file the line replaces and where the other rules go, name every test that reads it, and add lines 51 and 55. Correct LANDING's row.
2. **Four letters ask for an edit, or announce a look, that turns a test of the site's red, and don't name the test.** This is round 1's row 7 again.

   | site | test | what it holds |
   | --- | --- | --- |
   | atlas | `tests/component/filter/ui/dp1-filter-drawer.spec.ts:16` | the text of `FilterPanel.vue:563`, which the letter asks to change. The letter names the other spec alone |
   | keyframes.js | `test/demo/app/page-gutter.test.ts:53` and `:103` | `var(--space-family)` in both lines the letter changes |
   | Home Assistant | `tests/frontend/unit/r13/library_parts.test.ts:94` | `--card-pad: var(--space-family)` on `.plate` |
   | value.js | `e2e/smoke/oracles/o10-type-locks.spec.ts`, the 390 cell | `--type-display-1` equal to `--type-heading` on a phone. It's the title's size now, 32.9 against 25.9 |

   - Fix: for every line a letter changes and every look it names, search that site's tests for it. The four above are what I found, not a full list.
3. **The measuring in `crowd.ts` costs a frame or more on each touch where many small controls stand close together.** `measure()` runs on every `touchstart`, a scroll's first touch included, and reads every area on the page. Rows of three `size-7` Buttons 4px apart, 390, touch, Chromium, median of nine:

   | Buttons | time | at a CPU slowed 4 times |
   | --- | --- | --- |
   | 30 | 8ms | 33ms |
   | 75 | 16ms | 70ms |
   | 150 | 31ms | 129ms |
   | 300 | 57ms | 251ms |
   | 900 | 182ms | 825ms |

   WebKit reads 186ms at 900. The tag reads 0. A hundred rows of `sm` Buttons with short labels take 9ms, 37 slowed. A hundred small Buttons with room round them take 1ms, so the cost is in the crowded ones. LANDING's "0.3ms at most" is true of its six demo pages, which have no such table. The same work runs 80ms after any size change. I know of no site with such a table today; row actions in a table are the plain case for one.
   - Fix: on `touchstart`, measure only the areas within a target's reach of the finger, since no other can take that press. Put a table of crowded Buttons in `cost.mjs`, with a limit.

### Notes, not blocking

1. A neighbour that slides over with no change of size: the click goes to the right control in both engines, as LANDING says, but `pointerdown` goes to the wrong one (`pointerdown:two, click:one`). The press is drawn on the neighbour, and anything that acts on `pointerdown`, as a drag does, starts there. No witness covers this path: `near.mjs` waits 300ms and reads the other one. Add the cell and say so in ruling 3.
2. `<glass-hit>` is the last child, so a Button with `space-x-2` gains 8px after its last word, with a mouse too: 114px on the tag, 122 now, the words off centre. A `display: none` child still counts for `:not(:last-child)`. I found no site that does it. The CHANGELOG's line on `:last-child` should name `space-x-*` and point to `gap`.
3. fourier's letter says its six switches stack "if the modal is narrower than" 576px. `ExportModal.vue:93` is a plain Dialog, 512px at most, so they stack on every screen. Say that.
4. A Select outside a field now changes width when its value does, in one frame: what stands beside it went from 85 to 322px with nothing between. `w-auto` did this on the tag, and the row asks for the new default, so it isn't this lane's fault. It does meet the owner's rule on instant changes, so it wants a line in LANDING and a place in 12.0.0.
5. A Button that clips itself (`overflow-hidden`) has no target past its box in Chromium. The README's sentence on clipping boxes covers a parent; add the control itself. No site does it.

### What held

- Eighty demo pages, the tag against the cure on the tag, at 390 on touch and 1440 with a mouse: no page is wider than its window, no control is newly cut, and there are no new page errors. The four errors `demo-cmp.txt` lists come from the bare `touchstart` I sent to the cure alone.
- The horizontal field at 577 and 700px has the tag's columns to the pixel, stacks at 575 and 560, and stacks in a box sized to its content.
- A tap 6px above a 28px Select opens it, in both engines. A drag that starts 3px above a 24px grip moves its row (Chromium).
- No `rem` is left in the built sheets outside `@media` and `@container` conditions, and the turn deck's offsets all carry a unit.
- Unit tests for shared parts, composables, styles, custom parts and the two surface specs: 2,281 pass. Two fail, and LANDING accounts for both: `entry-surface`, and `dissolve`, which reads `docs/`.
- `tile-minor` over all of it stops at `accessibility.css` alone, as LANDING says.

### Not taken

- The seat's own scripts, the types, and the parts of the unit suite not named above were read from its record. Its WebKit `near`, `rim`, `hit`, `fields` and `rtl` are from the 01:39 build, as it says.
- The cost at sizes under 900 is Chromium's alone, and no reading is from a phone.
- I read the sites' code. I built none of them.

### Left on disk

`trees/critic1` also holds `app2`, `w2-pkg-base`, `w2-pkg-onl`, the scripts and their output. Nothing was deleted. It goes at the lane's close with the rest.

## Round 3

- Seat: critic, `claude-opus-5-6` (from its own system identity), 2026-12-24, 04:26 to 04:55.
- Verdict: **holds after fixes**. One row blocks. It is in the words, not the patch.
- Tree: `trees/critic1/tree` again. `cure.patch` applies to 11.4.0, the seven rows add up to it, and `cure-on-lanes.patch` applies over upkeep (03:40:52), material (00:57:59), a11y (01:46:08) and defaults (12-23 22:23:21). My branches equal the seat's, and my build of the lanes tree is `trees/pkg-on-lanes`, file for file. None of the four lanes had moved at 04:50.
- My page is `trees/critic1/app3`, with `probe4.mjs` and `probe5.mjs`. Both ran in Chromium and in Playwright WebKit (build 2287, one exclusive run). Motion was on.

### Round 2's three rows

All three are met.

1. Home Assistant's letter keeps lines 161 to 185 of `scale.css`, and the `sheet.css`, `plate.css`, `head.css` and test lines I checked read as it says at `apx/ui-w6` `411e70945`. Those files are the same on that repository's `master` and `apx/still-w8`, which are newer.
2. The four tests are named, and so are six more. I searched eleven refs for tests that open glass's built files or read a token's text, read the ones that touch a size in atlas, sci-report, value.js and keyframes.js, and found no other that goes red.
3. The plain crowd of 900 takes 1.3ms a touch and 5.6 at a CPU slowed 4 times. It was 182 and 825.

### Blocking

1. **In a right-to-left page a Slider now turns under a site's own track and marks, and nobody is told.** The plan names Home Assistant as a site the direction row reaches, and the brief has it "read for a right-to-left user". LANDING has no such reading and the letter doesn't mention direction. On the tag a Slider wrote `dir="ltr"` on itself, so what a site laid under it in physical terms lined up. Now it doesn't.

   | right-to-left page, both engines | tag | cure |
   | --- | --- | --- |
   | thumb of a `spectrum` Slider at 90 of 100, from the left | 0.87 | 0.13 |
   | thumbs of a 0 to 24 range at 6 and 18, over a stretch drawn from 0.25 to 0.75 | 0.27, 0.73 | 0.73, 0.27 |

   - Home Assistant, the Temperature rail: `hues.ts` lays `linear-gradient(to right, …)` on the track (`light_sheet.ts:138-140`), so the thumb stands on the wrong warmth.
   - Home Assistant, `HoursBar.ts`: the stretches are placed by `left`, and a press picks an end by `clientX` from the left. The 6 o'clock thumb is drawn where the bar takes a press for 18.
   - value.js: `ComponentSliders.vue` lays its own ramp on the track, and the site's RTL test turns the whole page. Its letter speaks of right-to-left and leaves this out.
   - I know from Home Assistant's own frontend that it sets the page's direction from the reader's language. I did not read that source today.
   - The turn itself is what the row asks for. The fix is words: a CHANGELOG line that a gradient, a mark or a pointer reading of your own over a Slider has to turn with it, or the Slider takes `dir="ltr"`; the lines above in the two letters, with that one attribute as the edit; and the reading in LANDING.

### Notes, not blocking

1. **A neighbour that isn't drawn still cuts an area.** A `size-7` Button 4px from a button with `visibility: hidden`, `clip-path: inset(50%)` or `inert` has its area stopped 3px out on that side. Two controls in one layer skip the hit test, which is what used to leave these out. A tap 5px past the edge still reached the Button in both engines, so I don't block on it. Skip a neighbour whose computed `visibility` is `hidden`, or that is `inert`.
2. **The cost still grows with the page where each control stands in a layer of its own** (a cell with `overflow: hidden`, a sticky cell, a `z-index`), since those keep the hit test. Chromium, `size-7` Buttons, one a table cell, three cells a row:

   | | touch | touch, slowed | change, slowed |
   | --- | --- | --- | --- |
   | 300, clipped cells | 1.1ms | 4.5ms | 23ms |
   | 300, sticky cells | 2.8ms | 12.8ms | 73ms |
   | 900, clipped cells | 5.9ms | 39ms | 184ms |
   | 900, sticky cells | 14.2ms | 69ms | 399ms |

   I know of no site with such a page. `crowd.ts` says at its head that "the cost of a touch doesn't grow with the page", and LANDING's table is of one layer. Say so in both, and put the clipped table in `cost.mjs`.
3. While a Button on the page changes size more often than every 80ms, the timer never runs out, so an area that has just appeared isn't measured until a touch. The click is right and `pointerdown` goes to the neighbour, as in ruling 3. Add the case to that ruling.
4. A Select outside a field with no value and no placeholder is 50px wide, an arrow and its padding. The CHANGELOG's row should say so. A trigger with only a `min-w-*` class also shrinks to it, 320 to 160 here, which "a width class of its own" could be read to cover.
5. speedtest's letter leaves out its map's Buttons (`DashboardMapControls.vue:54`, `:85`, `:123`, `:154`), `h-7` and `h-9` at `md`, which go from 44 to 50px on touch.

### What held

- The seat's own scripts, from a copy that writes into `trees/critic1/wit`, Chromium. Tag: near 16 of 36, rim 16 of 24, hit 4 of 8, fields 8 of 16, look 52 of 113, shadow 2 of 4, rtl 27 of 66, base 0 of 120. Lanes build: near 36, rim 24, hit 8, fields 16, look 113, shadow 4, rtl 66, base 120. Each is LANDING's number.
- A 28px Button keeps its whole reach beside a Switch, a Checkbox, over a field, in a pressable card and over a stretched link, and a `h-8` Select does in a form, where reka adds a hidden `select`.
- No `rem` is left in the witness site's compiled sheet outside conditions, but for Tailwind's own `--text-lg` and a zero.
- `pane-swap`'s right-to-left rules give way under Reduce Motion, which is stated with `!important`.
- Unit tests for shared parts, composables, styles, select, dialog, sheet, card and a11y: 1,633 pass, and one fails, `dissolve`, which reads `docs/`.
- LANDING, SITES, the CHANGELOG, ROOT and both patches pass the register lint.

### Not taken

- The seat's `cost` and `routes`, its WebKit runs, a11y's cells and the types were read from its record.
- My table cell with glass's DataTable found no row action to read, so there is no figure for it.
- I read the sites' code and built none of them.

### Left on disk

`trees/critic1` is 75M: it now also holds `app3`, `pkg-r3`, `w3-pkg-base`, `w3-pkg-onl`, `wit`, two probes and their output. `pkg-r3` is a spare copy that nothing reads. An `rm -rf` in that folder was refused, so I deleted no tree, only a link I had made. It goes at the lane's close with the rest.
