# Critique of the part names, 12.0.0

## Round 1, 2026-12-30

Verdict: **holds after fixes.** Seven block.

### What was read and run

- `cure.patch` and the nine row patches applied clean to my own archive of `5d01bf65a`, and give one tree. `cure-on-ahead.patch` and `rows/on-ahead/` do the same over the four lanes' cuts, whose hashes are still the ones LANDING names. I took the four-lane tree from `trees/a` and did not lay it again.
- The lane's witness, Chromium, dark 1440 fine and dark 390 coarse: base 29 of 57, cure 61 of 61, ahead 61 of 61.
- The browser test files LANDING lists as not run: all pass on the cure in Chromium (`readings/critic1-browser-cure.log`; `radius-budget` needs the built demo and passes on it). `press-layer` exists only on the lanes ahead and passes there.
- My own page and probes: `tools/critic1/`, readings `critic1b-chromium.log`. Three trees, each cell alone on its page. The figures below are the same on the cure and on the lanes ahead.
- **My probes were not run in WebKit.** The run waited 65 minutes for the lock with about fifteen others in line, and I withdrew it. `tools/critic1/probe2.mjs --engine webkit` is ready. The lane's own WebKit readings were read and not repeated. Every blocking point rests on Chromium and the source.

### Blocking

1. **daraksha's rail breaks if the letter is followed.** Its `.rail` is not a flex row. It is `position: absolute; inline-size: max-content; grid-template-columns: 1fr auto 1fr` (`PortraitsPage.vue:884`), so it gives the pager all the room it asks for. Built with the same rules and 18 portraits, at 390 coarse: 5 dots and a 228px rail on the base, 18 dots and an 800px rail on the cure, starting 641px off the left edge, and the page grows from 459 to 1,031px wide. On a desk the rail is 516px. The letter says "In your `.rail` the dots give way first" and calls the `max-inline-size` optional. This is the only site that used `windowFit`.
   Cure: the letter gives the exact rule for `.pager` at each width that `cramped` and `narrow` named. README ("at any width and in any container") and MIGRATION state the limit the strip's text already states: a box sized by its content holds every dot. Add a cell with this rail.

2. **A slider in glass's own LabeledField loses its 44px.** `crowd.ts` counts a `label` as a neighbour, and the slider's own label sits just above it. Height a finger can press, at 390 coarse, light and dark:

   | | base | cure |
   | --- | --- | --- |
   | LabeledSlider and LabeledField, md | 44 | 35 |
   | LabeledField, sm | 44 | 31 |
   | sm between two lines of `label` | 44 | 12 |
   | sm in a box with `overflow: hidden` and 4px of padding | 44 | 20 |

   A Button or a Select is 36 to 40px tall and loses little this way; a 12px band loses nearly everything, and 12 is under WCAG 2.5.8's 24. The witness has no labelled slider. Home Assistant's letter says "your 44px rule holds without it", and MIGRATION says the target "is 44px round its band".
   Cure: a label that names the control does not limit its area, and LabeledField gives a slider's line the target's height on touch. A cell for each. The letter and MIGRATION say when a row must hold the room itself.

3. **In a row, a strip that does not fit does not fold.** Five tabs beside a Button: from 440 down to 340px the strip stays a strip and the row runs 18 to 42px past its box. It folds only at 320, when the strip alone is too wide. Two strips in a row overrun by up to 419px. The strip keeps `flex-shrink: 0`, so its neighbour is pushed out and its own box never reads short. The base overran the same way at these widths; the row's promise is that a strip that does not fit now folds. LANDING says "no strip is drawn past its box at any frame"; the sweep reads only `scrollWidth` against the strip's own `clientWidth`, and the row's overrun is read at 200px alone.
   Cure, tried: `flex-shrink: 9999` on the strip and on its Select, as this lane gave PagerDots. The row then folds at 400, is never past its box at any width read, and does not take turns. The sweep must read the row's own overrun.

4. **A Select that was open when its options changed stays a Select.** With the list open, three long options become "A" and "B" in a 260px box. After it closes it is still a Select, for good, until a box around it grows to the old width. `reread` returns early while open, and on close only `ask` runs, with the old `wanted`. By the same code, `:responsive="false"` or a turn to vertical while the list is open leaves a Select if the old width does not fit (read, not run).
   Cure: remember that a reading is owed, and on close put the strip back to be read. A unit test for both.

5. **The change of form is a cut, and it is now the default.** A drawer that opens over 300ms draws the Select, and at about 175ms, 350px wide, the strip replaces it in one frame: opacity 1, no animation. The owner's law is that nothing changes instantly. LANDING says only that nothing here adds a motion.
   Cure: the arriving form fades in on `--duration-fast`, with none on the first paint and none under Reduce Motion, and a cell for each. If the lane holds that a cut is right here, LANDING must give the reason for a ruling.

6. **The popover witness does not bite.** LANDING says the base is "red on every row". `popover: keeps 120 from the foot and 40 from the right` passes on the base in Chromium at 1440 (light in the lane's reading, dark in mine) and in WebKit at 1440 and 390 (the lane's reading). The base already forwards an undeclared `collisionPadding` to reka through `$attrs`. The Chromium reds at 390 are click timeouts, because the pagers had widened the page.
   Cure: say the base met the behaviour, and that the row adds the declared prop, its type and its README. The type test is the one that is red on the base.

7. **LANDING and the letters repeat the claims above.** "The press lands 44px across", "no strip is drawn past its box", "red on every row", daraksha's rail and Home Assistant's 44px all need rewriting with the cures.

### Notes

- When a strip with `semantics="tabs"` folds, the `tablist`, the tabs and `aria-controls` go, and the site's `tabpanel` stays with no tab. That was opt-in and is now the default. MIGRATION should say so; parkway, the invitation, value.js and fourier-analysis have such strips.
- A strip stays folded after its text gets smaller, since only a wider box asks again. README says "a strip again once they fit".
- MIGRATION's rung row names position and corner only. A `z-index` or an offset on such an element also stops working once it is static. No site read has one that depends on it.
- A strip in a plain `fit-content` box, or in a table cell, never folds and runs past the box. README covers it in general terms, but the witness's "hug" cell adds `max-inline-size: 100%`, so it does not read the plain case.
- Strips in the grids I tried, beside a growing neighbour, in a wrapping row, and with a site's own `flex: 1` never took turns at rest at any width from 160 to 700.
- PagerDots in a dock at 390 does window (6 dots of 18, inside the screen), so sci-report's letter is right there.
- atlas's newest branches are now `u/r13-card-atlas` and `u/r13-rest-atlas` (05:14 and 04:41 today). Read the lines its letter cites again at the next cut.
- The rungs, the `--control-h-md` rename, the two text sizes and the latch's foot held against everything I tried. I found nothing new to report in the bytes, which I read and did not measure.

### Left on disk

`trees/critic1`, `trees/critic1-x` and `trees/critic1-dist-{base,cure,ahead}`, 62 MB. The permission check refused their delete and I did not try another way. Nothing needs them: `tools/critic1/build.sh` makes the pages again from a tree with the base and the cure as commits. `tools/critic1/` and the `critic1*` readings stay as evidence.

## Round 2, 2026-12-30

Verdict: **holds after fixes.** Two block, both in how `useStripFold.ts` reads a row. Round 1's seven are cured as far as I can break them, except that the third left the two below.

### What was read and run

- `cure.patch` and the nine `rows/` give one tree over `5d01bf65a`; `cure-on-ahead.patch` and `rows/on-ahead/` give one tree over the four lanes' cuts. The four cuts' hashes are the ones LANDING names. The register lint is clean over the record's `.md` files.
- My own page and probes, `tools/critic2/`, in Chromium on the base, the cure, the four lanes and this lane on them: `readings/critic2-chromium.log` and `critic2b-chromium.log`. The two findings read the same on the cure and on the lanes ahead.
- **WebKit: not run by me.** My run waited in the lock's line with some twenty others, and I withdrew it at 09:11. Both findings are arithmetic on boxes in the script, so I expect them there too. `bash tools/critic2/reads2.sh webkit` is ready. The lane's own 340 WebKit cells and its unit logs were read and not repeated.

### Blocking

1. **A neighbour that arrives by a transform folds a strip that fits, for good.** `rowOver` reads `getBoundingClientRect`, which includes a transform. Five tabs (416px) and a Button in a 560px row have 69px to spare. The Button comes in through a `Transition` from `translateX(120px)`, or has a CSS entrance of that kind as the page loads. The strip becomes its Select, 92px wide. Three seconds later it is still one, with 393px free, since only a box that grows asks again. With `transition: none` it folds too: the first frame has the transform. The base keeps the strip in every one of these. The default is now on, so every strip beside a part that slides in can lose its tabs. The witness's late neighbour comes in with no motion.
   Cure, tried (`tools/critic2/try.diff`): read `offsetLeft` and `offsetWidth`, which a transform does not move. The scale line then goes. All three cells stay a strip, and the other rows turn at the widths they did. A member that is an `svg` has no `offsetWidth` and needs its own reading, so the `boxed` row's icon must stay in the sweep. Add the three cells.

2. **A strip under a label, beside a Button, never folds, and the record says it does.** `rowOf` gives up at a box with more than one child. In `row > (div > small + strip) + Button` the row runs 20px past its box at 360 and 120px at 260, and the strip stays. On a phone it is a loss: the same strip with `:responsive="true"` was a Select at 390 on the base (182px free), and on the cure it is a strip with the row 21px past its box. MIGRATION tells such a site to take the option out and says "A row that ran past its box for the strip's sake no longer does"; README says "so the row never runs past its box for a strip's sake" and CHANGELOG "so the row stays in its box".
   Cure, tried in the same diff: drop the one-child test, so the climb ends at the first flex box whatever stands beside the strip. The row then folds at 360 and is never past its box down to 260. Add the cell.
   One form is left after that: a strip in a plain box that is itself an item of a **wrapping** row. At 320px and under the box runs 18 to 78px past, on the base, the cure and the tried cure alike. Cure it too, or say it in README and MIGRATION beside the `fit-content` limit (`min-inline-size: 0` on that box is what a site writes), and make the three sentences above true.

### Notes

- Two one-letter tabs are 78px and their Select 80, its least width, so in a row too small for either the fold adds 2px. Harmless.
- fourier-analysis's letter says its other plates "set both themselves". `PaperTocBar.vue`'s two bars set a corner and no position. Nothing breaks, since a resting rung is still `contain: paint`; the sentence should say "their corner".
- MIGRATION says glass's other parts are as they were. `EasingPicker`'s card names its corner and is now static. Its `contain: paint` holds what is in it, so I found nothing to see.
- daraksha's `origin/master` moved to `af4038b` at 08:11, and the lines the letter cites (199, 204, 562, 884, 1020 and the eight in `e2e/portraits.spec.ts`) are the same there. sci-report, atlas, Home Assistant, gaggle and the invitation have newer commits than the letters name; read the cited lines once more at the cut.
- A nested group (`row > (row > icon + strip) + Button`), a strip in a `LabeledField` beside a Button, a strip with `margin-inline-start: auto` and speedtest's admin cluster all fold and come back. A bottom, end and top Sheet have the same corner, position and place for an absolute child as on the lanes ahead without this one. A tap on the text just above a slider moves it on the base as well, so that is not this lane's.

### Left on disk

`trees/critic1` (its branches `cure2`, `ahead2` and `try2`), for the next round. My five built pages are deleted and logged; `tools/critic2/builds.sh` makes them again. `tools/critic2/` and the `critic2*` readings are evidence.

## Round 3, 2026-12-31

Verdict: **holds after fixes.** Three block: two in `useStripFold.ts`, and one line of LANDING. Round 2's two points are cured as it put them.

### What was read and run

- `cure.patch` and the nine `rows/` give one tree over `5d01bf65a`. `cure-on-ahead.patch` and `rows/on-ahead/` give one tree over the four lanes' cuts, and it is the tree in `trees/a`. The four cuts have not moved since. I took the four laid lanes from `trees/a`.
- The delta since round 2 in the package is `useStripFold.ts`, its unit test and three texts. The other rows are as they were read in rounds 1 and 2, and I did not run them again.
- My page and probes are in `tools/critic3/`. Chromium on the base, the cure and the lanes ahead: `readings/critic3-chromium.log`, `critic3-turns.log`, `critic3-loop.log`. WebKit on the cure and the lanes ahead: `critic3-webkit.log`, `critic3-turns-webkit.log`, and the end of `critic3-loop.log`. Light scheme only.
- Every file and line `SITES.md` names was read at each site's first ref, and each is what the letter says. The three `apx/wave-a` files in Home Assistant's letter have their strips at the lines it names. Other second refs were not read.

### Blocking

1. **In a pane that scrolls, a strip and its Select take turns for ever, and the Select cannot be pressed.** Five tabs and a Button in a flex row, in a 342px pane with `overflow-y: auto` that is `display: grid`, or a flex column with `align-items: flex-start`. At rest, with nothing touched, the control is taken out and put in again 240 times in 2 seconds in Chromium and 120 in WebKit. The Select is drawn 92px wide in one frame and 360 in the next, and the row runs past the pane in half the frames. A click times out, since the button is replaced under it. It is the same under Reduce Motion, on the cure and on the lanes ahead. Round 2's cut did it too, and I missed it.
   On the base this strip pans, and with `:responsive="true"` on a phone it is a still Select, so MIGRATION's "take the option out" leads into it. The file's head says "a strip and its Select can never take turns in one box".
   Two causes. The Button is squeezed while the strip is drawn and gets its width back at the fold, and `begin` compares it with the width recorded at the fold, so the fold itself counts as news and asks again. Then `fits` says yes wrongly: the ask sets a width, the row in the pane widens to hold it, and the strip that comes back does not widen the row in that way.
   Cure, tried for the first (`tools/critic3/try.diff`): record the neighbours' widths afresh in `begin`. All four panes are then still in Chromium and the Select opens (`critic3-try-loop.log`). The 43 unit tests of the tabs folder pass. I did not run the lane's sweep on it.
   The second is left: each time the pane grows, one frame draws the wide Select. Asking with a grid track of the wanted width did not mend it, since the strip can be narrower than the width it asks for (its columns stop being equal). `fits` needs that narrower width too, or must not ask again at a width it was already folded at. Add the panes to the sweep, and count how often the control is replaced at rest, since a reading of its form once a frame sees a Select every time.

2. **In a grid of set columns a strip lies over its neighbour and does not fold.** `past` holds a grid's item against the whole grid and not against its own column. Under a label in a plain `div`, in `repeat(2, minmax(0, 1fr))` (Tailwind's `grid-cols-2`) with `justify-items: start`, or with `justify-self: end` on the `div`:

   | | the base | the base, `:responsive="true"` | the cure |
   | --- | --- | --- | --- |
   | 342px grid, phone | covers the next column by 136px | Select | covers it by 136px |
   | 342px grid, desk | 163px | not read | 163px |
   | 480px grid, `justify-self: end`, phone | 67px | Select | 67px |
   | 480px grid, `justify-self: end`, desk | 94px | not read | 94px |

   README says a strip "under a label in a plain `div`, in a row, a wrapping row, a grid" folds "before it runs any of them past its room", and CHANGELOG and MIGRATION say the same of a grid. A phone that had the Select loses it. WebKit reads the same to a pixel. I looked at the sites' strips by their tags and not at every grid, and found none in this form.
   Cure, tried in the same diff: read the item once more with `justify-self: stretch`, which is its column's width. All four cells then fold, and the other grids turn as they did. If the lane would rather leave it, the three texts must name it as a limit.

3. **LANDING has the two patches' hashes the wrong way round.** `cure-on-ahead.patch` is `63ff4b935085` and `cure.patch` is `e1a9e85eee0a`; the sizes and times are right. A landing that checks the hash would stop, or take the wrong file.

### Notes

- A strip with `style="margin-block-end: 20px"` or an `inline-size` of its own loses it while folded: `begin` clears both on the Select (20px on the base's Select, 0 here). No site read writes one. Put back what the style was, as `pushOf` does.
- A list at its end beside a Select kept its place while the row grew from 420 to 440px, in both engines.
- A strip in a fixed table, in a flex column that scrolls, and in a row in a set column folds and is still.

### Left on disk

`trees/critic1`, now with the branches `cure3`, `ahead3` and `try3`, for the next round. `tools/critic3/` and the `critic3*` readings are evidence, and `tools/critic3/build.sh <branch> <label>` makes a page again.
