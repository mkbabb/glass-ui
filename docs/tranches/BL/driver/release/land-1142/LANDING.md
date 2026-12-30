# The 11.4.2 landing

Build seat, claude-opus-5-6 (asserted from its own system identity). Round 1 ran from 03:36 on 2026-12-29, round 2 from 13:44, round 3 from 20:32. Times are this Mac's, from `date`.

**`release/11.4.2` is twenty-five commits on 11.4.1's closed head (`9898ed065`), at version 11.4.2. Nothing is pushed, tagged or published.** Every reading the brief asks for is taken on the head, `6f37600bd`. All pass in Chromium. In WebKit 2287 all pass but two Dialog cells, which time out on 11.4.1's own source too.

Six things to know before the critique:

- **The WebKit browser suite is 629 of 631, twice.** Two cells of the Dialog's leave test time out, and the same two do on 11.4.1. I haven't found why. See "The release's readings".
- **Both blocking findings are cured**, in "Round 3" below. The Select's cure went past the six classes named: the same check found glass's body type moving a trigger in a window 2,560px wide.
- **A box that scrolls can still gain a scrollbar round a small or medium Slider.** That comes with the target and isn't removed. The CHANGELOG says it, with the padding that avoids it. I found no such box at a site; fourier's control rows I traced only in part.
- **One Select at atlas would change without an edit there**: the map key's trigger on /school-grades, 8px shorter under a mouse where its words wrap. The class `h-auto` keeps it, and atlas's letter asks for that.
- **`release/11.5.0` had both faults and has taken both cures.** Nothing is owed to that seat. See "11.5.0".
- **Merging the `v11.4.1` tag conflicts in `CHANGELOG.md`.** Take this branch's file whole: it already has the tag's date for 11.4.1.

## Round 3: the two blocking findings

**B3, the type classes.** `LARGE_TYPE` in `SelectTrigger.vue` was a list made by hand. It now has the six the critic named, and the witness checks it: it reads every `text-*` and `leading-*` name from the roster glass publishes, adds Tailwind's own, and mounts a trigger in each of the 54. Each must stand at the rung's height on one line, at 390 and 1440, and at 2560 under a mouse. A new class in the roster fails the witness until it is held or shown not to move.

I also read the 54, and the 630 pairs of one size with one leading, at nine widths from 390 to 5120 (`readings/heights-pairs.txt`). None moves a trigger now. On round 2's source (`readings/heights-types.txt`) that found more than the six:

| Class | 390 | 1440 | 2560 | 5120 |
| --- | --- | --- | --- | --- |
| `text-prose`, `text-math-body` | 40 | 109.2 | 125.5 | 126.5 |
| `text-mono-prose` | 40 | 142.6 | 164.1 | 165.3 |
| `text-subheading` | 94.6 | 94.6 | 94.6 | 94.6 |
| `text-proportional-kicker` | 40 | 219.5 | 219.5 | 219.5 |
| `leading-loose` | 40 | 73.2 | 86.8 | 130 |
| `text-body`, `text-math` | 40 | 40 | 104.2 | 107 |
| `leading-relaxed` | 40 | 40 | 66.8 | 104.5 |
| `leading-prose` | 40 | 40 | 66.2 | 103.8 |

(Under a mouse; 11.4.1 draws 40 in every cell. The column is 160px inside its padding, narrower than the critic's, so the values take more lines.)

- **Glass's body type** grows with the window, to a 33px line, and the sheet took any line past 30px for enlarged text. The limit now follows the same slope: 30px up to a window of about 1,850px, then up to 34px. **The cost:** in such a window, type whose line is 15 to 17px at the usual size keeps one line at 200%, and is cut there as in 11.4.1.
- **`leading-relaxed` and `leading-prose`** are held too, since beside a text class they pass the limit at 1440. The cost is the one round 2 stated: a held trigger doesn't grow at 200% text.
- **N5's layouts are cured, not listed**, all but one. `block`, `grid`, `flex-col`, `flex-wrap`, `box-content`, `items-start` and the like, `min-h-fit`, and padding on one side by a class keep 11.4.1's padding and height, and don't grow. `h-lh` goes from 24.6px to 26.6px and is listed beside `h-6`.

The witness has six more triggers for those layouts, 29 in all, each at the height 11.4.1 draws at 1440 and 390 under a mouse and at 390 under a finger (`readings/heights-3.txt`). All 6 cells failed on round 2's source and pass on the head. They stop at the first layout there, so the type classes' red side is the table above. The CHANGELOG, the sheet's comment and this file now say which classes hold.

**B4, the box that scrolls.** The CHANGELOG's Slider section says it, with the 6px of padding that avoids it, and its opening lines no longer say that only Selects differ. My own reading agrees with the critic's: a box fitted to a small Slider scrolls 6px and to a medium one 2px, a vertical Slider's box scrolls the same amounts sideways, a large one doesn't scroll, and 6px of padding ends it. Chromium and WebKit 2287 give the same numbers, and in WebKit with a styled 12px bar the slider goes from 200px to 188px (`readings/scroll.*.txt`). In glass's own demo no scrolling box's range differs from 11.4.1's: 80 routes at 1440 and 390 in Chromium, 106 sliders. The front page read differently once while it loaded, and the same in five more readings.

I read the boxes round every small and medium Slider at the refs in `SITES.md`:

| Site | Sliders | Round them |
| --- | --- | --- |
| atlas, /school-grades | medium: the filters, the weight dials, the What-if band | the filter drawer scrolls and has 8px under its last field; the other two have numerals under the slider |
| value.js | small: the config panes, Extract; medium: Extract's ramp | panes that scroll, with padding under the last row; Extract's ramp stands in a 24px row |
| keyframes.js | medium: the layer's weight, the scrub, the springs | a switch follows the weight; the ribbon's scrub has 8px of its own padding; the presets follow the springs |
| fourier | medium: the control rows, the timeline, the picture's strength | the strength row is at least a dock control tall. The page and the equation view scroll; I didn't trace the padding round each of the twelve control rows in them |
| daraksha | small: the two docks' Time and Terms | a row as tall as the dock's buttons |

None I traced ends at a slider's edge. The letters to atlas, value.js and daraksha say so, and fourier's asks for a look.

**N4, the date.** 11.4.1's section here now says 2026-12-29, as its tag does.

## Round 2: its two blocking findings

**B1, the Slider.** A press under a mouse now goes to the nearer end, as a finger's does. The cure is the critic's, in `onPress`, and one addition: where both ends stand at one value they are equally near, and the critic's line gave the press to the first end. The unit suite caught that (`slider.range-end-ring.test.ts`), so the end pressed wins a tie, as in 11.4.1.

- The witness has six close ranges: `expand` off in small, medium, inverted, right to left and vertical, and one small range with `expand` on. Each end is pressed on its own disc, on the side the other end is, and dragged 30px away. In Chromium, all 4 cells failed on round 1's source and pass now.
- One thing differs from 11.4.1 with `expand` off: where two discs overlap, a press on the overlap goes to the nearer end, and 11.4.1 gave it to the end drawn on top. The default Slider and touch already worked this way. This is from the code; the witness's discs don't overlap.

**B2, the Select.** `SelectTrigger.vue` now reads its class once. A trigger grows only where that can't move it at rest:

- A height that comes from the content or from the parent (`h-auto`, `h-fit`, `h-full`, `h-1/2`) keeps 11.4.1's padding class, so `p-0 h-fit` and `h-full` are 42.6px again.
- Large type set by a class (round 3 completed the list; round 2 had `text-heading`, `text-title`, `text-display*`, `text-hero`, `text-2xl` and up, `leading-8` and up) keeps its height and its one line. **The cost: such a trigger doesn't grow at 200% text either.** It is cut there as in 11.4.1.

The witness went from 10 triggers to 23, each at the height 11.4.1 draws. All 6 cells failed on round 1's source and pass now in Chromium. `readings/heights-2.txt` holds both trees' heights: every one is the same, at 1440 and 390 under a mouse and at 390 under a finger.

**Still different at rest**, each from what a page adds, read in Chromium (`readings/heights-listed.txt`). The CHANGELOG lists them.

| Trigger | 11.4.1, mouse | 11.4.2, mouse | 11.4.1, touch | 11.4.2, touch |
| --- | --- | --- | --- | --- |
| 24px type on a 32px line, by the site's CSS | 40 | 102 | 50 | 108 |
| the same with `h-auto` | 50 | 114 | 50 | 114 |
| `height: auto`, or 100% of a parent with no height, by CSS | 42.6 | 26.6 | 44 | 44 |
| `height: auto` with 12px of padding, by CSS | 50.6 | 26.6 | 50 | 50 |
| `height: auto` with `min-height: 40px`, by CSS | 42.6 | 40 | 42 | 44 |
| two lines of the site's own markup | 40 | 51.2 | 50 | 68 |
| a 48px picture | 40 | 50 | 50 | 68 |
| `h-6` | 24 | 26.6 | 44 | 44 |

A window past 1,850px has a higher limit than the first two rows' 30px. I read every `SelectTrigger` at the first ref `SITES.md` gives for each site, and the CSS of those atlas styles. One has any of these: `year/map/MapLegend.vue` on /school-grades, with `block-size: auto` and `padding: 4px 8px`. A copy of its rules, wrapped onto several lines, stands 86px tall on 11.4.1 and 78px on 11.4.2 under a mouse; with `h-auto` it is 86 on both. On one line its 32px least height decides, and nothing moves.

The CHANGELOG, the sheet's comment, this file and atlas's letter now say this. The critic's notes N1 and N2 are in fourier's and atlas's letters.

## The commits

Hashes are from `git log`. Each message is in `texts/msg-<n>.txt`.

| n | Commit | What | Witness | State |
| --- | --- | --- | --- | --- |
| 1 | `da9a4a7f6` | Row 1: a Slider's 24px target under a mouse | `ui/slider/mouse-target.browser.test.ts`, 4 cells; `a11y/coarse-target.test.ts` | red on 11.4.1, green on the head, both engines |
| 2 | `eb7e4b213` | Row 2: a Select grows with its text | `select/enlarged-text.browser.test.ts`, 6 cells | red on 11.4.1, green on the head, both engines |
| 3 | `57c012537` | Row 3: the motion README on `data-latch` | A new test in `latch-pointer.test.ts` holds the README, the sheet and the directive to one media query | green on the head; not run on 11.4.1, whose README has no such text |
| 4 | `a55682295` | Row 4: the row a key moves to comes into view | `ui/data-table/key-row.browser.test.ts`, 72 cells | 48 red on 11.4.1, all green on the head, both engines |
| 5 | `dcadc9b8e` | Version 11.4.2 and the CHANGELOG | none | landed |
| 6 | `86ca9ec0c` | Bundle ratchet 3,428,338 to 3,432,904 | `npm pack --dry-run` after the build | landed |
| 7 | `2587b0dbe` | Row 1: a mark a site draws in the thumb keeps its place | One clause in commit 1's witness | red on commit 1's sheet and green on the head in Chromium; green in WebKit |
| 8 | `1001ed378` | Bundle ratchet 3,432,904 to 3,432,952 | `npm pack --dry-run` after the build | landed |
| 9 | `2a72130bd` | Row 1: the touch rules are 11.4.1's again | the pixel comparison of the sliders under a finger | 26 px differ on commit 7, none on the head |
| 10 | `59d313f8c` | Bundle ratchet 3,432,952 to 3,432,614 | `npm pack --dry-run` after the build | landed |
| 11 | `01cd12aa4` | B1: a press goes to the nearer of two close ends | 4 more cells in `mouse-target.browser.test.ts` | red on `59d313f8c`, green on the head |
| 12 | `49c7f253d` | B2: a trigger's class keeps the height it had | 13 more triggers in `enlarged-text.browser.test.ts` | red on `59d313f8c`, green on the head |
| 13 | `932b20753` | CHANGELOG: the heights that change, and close ends | none | landed |
| 14 | `61f6f348a` | CHANGELOG: the same on touch | none | landed |
| 15 | `ce2333ab2` | CHANGELOG: one line wrapped | none | landed |
| 16 | `e49a78d62` | Bundle ratchet 3,432,614 to 3,432,897 | `npm pack --dry-run` after the build | landed |
| 17 | `a1465e842` | B1: two ends at one value | `slider.range-end-ring.test.ts`, there before | red on commit 16, green on the head |
| 18 | `7617b1b8f` | Bundle ratchet 3,432,897 to 3,432,941 | `npm pack --dry-run` after the build | landed |
| 19 | `f109e4fc8` | B3: a type or layout class keeps the height it had | the 54 type classes and 6 more triggers in `enlarged-text.browser.test.ts` | red on `7617b1b8f`, green on the head |
| 20 | `aedc9c0e2` | CHANGELOG: B4, and the classes that hold | none | landed |
| 21 | `213d03c83` | CHANGELOG: 11.4.1's date | none | landed |
| 22 | `fb8761c75` | Bundle ratchet 3,432,941 to 3,433,281 | `npm pack --dry-run` after the build | landed |
| 23 | `f298d92e8` | B3: the limit by one clamp, with no width query | `proportion-register.test.ts`, there before, allows no second width query | red on commit 22, green on the head |
| 24 | `9b7d7be35` | CHANGELOG: where the limit rises | none | landed |
| 25 | `6f37600bd` | Bundle ratchet 3,433,281 to 3,433,233 | `npm pack --dry-run` after the build | landed |

The witnesses are under `tests/components/`. Every cell runs light and dark, at 1440 and 390, under a mouse; row 2 also runs at 390 under a finger. WebKit is build 2287. The CHANGELOG's date is 2026-12-29 and is set again at the tag.

| Tree | Chromium | WebKit 2287 |
| --- | --- | --- |
| 11.4.1's `src`, round 1's tests | row 1: 4 failed; row 2: 6 failed; row 4: 48 failed, 24 passed | 58 failed, 24 passed: the same cells |
| `59d313f8c`'s `src`, the head's tests for rows 1 and 2 | 10 failed, 4 passed | not run |
| `7617b1b8f`'s `src`, the head's test for row 2 | 6 failed | not run |
| the head | 86 of 86, inside the browser suite | 86 of 86 |

The 24 that pass on 11.4.1 are the presses on a row half in view, which scrolled nothing before and still don't.

## The changed files

Against 11.4.1, in what a site installs: `data-table.js`, `components/data-table/composables/revealRow.d.ts` (new), `components/slider/styles.css`, `slider.js`, `select.js`, `styles/glass/control.css` and `styles/components.css`, all under `dist/`.

| Against | Sources | Tests and the rest |
| --- | --- | --- |
| 11.4.1 (`9898ed065`), 21 files | `data-table/DataTable.vue`, `data-table/composables/revealRow.ts` (new), `slider/Slider.vue`, `slider/styles.css`, `select/SelectTrigger.vue`, `styles/glass/control-surfaces.css`, `composables/motion/README.md` | `.bundle-ratchet`, `CHANGELOG.md`, `package.json`, `package-lock.json`, `presentations/harness.ts`, `coarse-target.test.ts`, `latch-pointer.test.ts`, and the three witnesses with their pages |
| v11.4.0, 32 files | those seven and 11.4.1's own: `_shared/overlay/sheet-width.ts`, `dock/GlassDock.vue`, `dock/composables/useDockRun.ts`, `select/SelectContent.vue` | those fourteen and 11.4.1's seven |

## Row 1: the Slider

The two targets come from `755cc920c`: the band's reach on the root's `::before`, and each thumb's on its own `::after`. The box, the band and the thumb keep their sizes, and the witness reads that too. The commit's touch lines, which give a spectrum thumb 44px where its border leaves 40, stay in 11.5.0: they move a site's mark, and row 1 is about a mouse.

**The fieldset cure stays out.** Its diff moves where the Slider names its anchor, from the mount to each time the body floats. That touches every Slider's float, and the target doesn't depend on it. No site at the refs in `SITES.md` has a file with both a `<fieldset>` and a Slider. I didn't check for a fieldset in a parent component.

**Commit 7.** The reach has the weight of a plain `.glass-slider .slider-thumb::after`, and value.js draws its needle with a rule of the same weight. With glass's sheet second, the needle went from the thumb's middle to its corner (from 16px in to 2px out). The rules now sit under `:where()`, so a site's rule wins in either order. I didn't check which order value.js's own build has.

**On touch such a mark is already out of place in 11.4.1.** There the reach outweighs the site's rule, and the mark stands outside the thumb's corner. value.js's needle has the same rule, so I expect the same on a phone. I left it, because this patch moves nothing at rest; 11.5.0 has the cure.

## Row 2: the Select

- The trigger's least height is its content's, and the value's line count follows the text size past a 30px line (34px in a wide window).
- A least height counts block padding, so 11.5.0 takes the padding away at the usual sizes. For a trigger whose height comes from its content, that padding is the height. So here `SelectTrigger.vue` marks the triggers that grow, `data-grows`, and the rest keep 11.4.1's padding (rounds 2 and 3).
- On a marked trigger the padding is nought under a mouse, with `!important`, so a site's own padding can't push a set height up. On touch only a padding class is overruled, because /school-grades sets lower heights there by its own CSS.
- `sm:h-auto` or `sm:text-2xl` counts at every width. Such a trigger behaves as in 11.4.1.
- **Not covered:** a site's own `min-height` with no height holds the trigger at that height, as in 11.5.0. Uneven block padding from a site's own CSS no longer moves the value up or down in a set height under a mouse; from a class it still does.

## Row 4: the DataTable

`revealRow` goes from the row out to the page. In each box that scrolls up and down it moves the least distance that shows the row, at once. In the box the header sticks to, it clears the header. It reads the box's `scroll-padding` and the row's `scroll-margin`, and it stops at a fixed ancestor.

- The witness holds six forms: a table in its own box, in the page, under a header pinned to the window, and in a box with `scroll-behavior: smooth`; and cards in a box and in the page. The own-box table is also the sticky-header case. Each has thirty ArrowDown, ArrowUp, End, Home, thirty-one ArrowUp from the end, a held key, and a press on a row half in view.
- **The ring at an edge.** A row stops flush with the edge, so the side of its focus ring that lies past the edge is cut. In the table one line of the ring shows; in the cards three sides do (`readings/ring-*.png`). It is what "the least distance" gives, and what the browser's own `block: "nearest"` gives.
- **Not covered:** a bar fixed over the page that the page doesn't declare with `scroll-padding`, and a box that clips without scrolling.

**The other roving focus.** `useTabRovingFocus.ts:211` passes `preventScroll` and calls `revealInScroller` on the next line. That brings the tab into view in its nearest scroll container, or in the page when it has none. It scrolls that one box only: a strip that scrolls inside a page that has moved it out of the window doesn't bring the page along. That is written in its own comment, and I left it. I read this from the code.

## 11.5.0

That branch is read at `42ccd63b3`, by commit.

**It has taken all four rows and their cures.** So the four patches in `rows/` are landed there and stay as the record.

- Round 2's: the Slider's press (`770eef5b8`) and the trigger's class (`7e579790b`).
- Round 3's, `rows/2-classes-on-1150.patch`: the type and layout classes (`016a40650`) and the CHANGELOG's lines on them and on the box that scrolls (`42ccd63b3`). The sources and tests there are the patch's, line for line; one CHANGELOG sentence is placed differently. I cut and read the patch on `e4336598b`: in Chromium all 6 of the Select's cells failed without it and pass with it, and in WebKit 2287 all 6 pass with it.
- Row 4's, read on an archive of `222fe6487`: in Chromium 48 of 72 cells failed without it and all 72 passed with it, and in WebKit 2287 all 72 passed with it.

**The merge** (`git merge-tree` of `42ccd63b3` and `6f37600bd`, `readings/merge-1150-final.txt`) conflicts in twelve files.

| File | What to keep |
| --- | --- |
| `package.json`, `package-lock.json` | 11.5.0's version |
| `.bundle-ratchet` | 11.5.0's deletion |
| `CHANGELOG.md` | both sections, 11.4.2's under 11.5.0's |
| `slider/Slider.vue`, `slider/styles.css`, `slider/mouse-target.browser.test.ts` | 11.5.0's |
| `SelectTrigger.vue`, `control-surfaces.css`, `select/enlarged-text.*` (three files) | 11.5.0's |

`a11y/coarse-target.test.ts` merges with no conflict, but into a file that is neither side's: take 11.5.0's there too. I didn't make or test a resolved merge.

## The exits gate

All 16 parts at `6f37600bd`, through the private-cache wrappers, WebKit on build 2287. Set against 11.4.1's last reports cell by cell no cell differs (`readings/x-diff.txt`). Fifteen parts passed on their first run.

**webkit-phone's part 2 took three runs.** At a load of 32 two Select cells failed: a Select closed while it opens, and a press on a leaving Select's trigger. At a load of 37 the first failed again. Both read a film frame by frame, and the cell that failed twice did so on holes of 36 and 47 ms between frames, where it allows 33; its values turn smoothly. At a load of 13 the whole part passed. Since they are Select cells I also ran the two four times a leg on the head, 11.4.1, the head and 11.4.1: 8 of 8 passed on every leg (`readings/aba-select.txt`). I take it for the machine's load, and not this patch.

| Project | Part 1 | Part 2 | Part 3 | Part 4 |
| --- | --- | --- | --- | --- |
| chromium-phone | 44 passed, 3 skipped | 33, 11 | 41, 3 | 17, 1 |
| chromium-desktop | 34, 13 | 43, 1 | 44, 0 | 18, 0 |
| webkit-phone | 31 passed, 16 skipped | 33, 11 | 27, 17 | 16, 2 |
| webkit-desktop | 34, 13 | 43, 1 | 44, 0 | 18, 0 |

The reports are `readings/x-*.json`.

## The release's readings

At `6f37600bd`; the build, the types and the pack ran one commit earlier, which differs only in `.bundle-ratchet`. Logs in `readings/head5/`.

| Reading | Result |
| --- | --- |
| library build, typecheck | pass |
| `npm pack --dry-run` | 3,433,233 B over 958 files, 4,895 more than 11.4.1: `data-table.js` 1,426, the Slider's sheet 1,335, the controls' sheet 770, `select.js` 699, `revealRow.d.ts` 592, `slider.js` 49, `components.css` 24 |
| `verify:package` | `CLEAN`, version 11.4.2, roster 297 of 297 |
| load bounds and boot ceiling | neither moved. The boot graph is 564,706 B, the same as 11.4.1's, 542 B under its 552 KiB ceiling |
| unit suite, two workers | 402 files; 3,497 passed, 4 expected failures |
| browser suite, Chromium | 23 files, 631 of 631, on its second run |
| browser suite, WebKit 2287 | 23 files, 629 of 631, the same on two runs |

**Pixels at rest.** The built demo's Slider, Select and DataTable pages, its forms section, the witnesses' own pages, and a Select in each of 41 type classes were compared pixel by pixel with 11.4.1, light and dark, at 1440 and 390 under a mouse and 390 under a finger. The Select's page has all 29 triggers; it has none of the cases that still differ. In Chromium all 54 pictures are identical (`readings/pixels.chromium.json`). So are all 54 in WebKit, read in two runs (`readings/pixels-a.webkit.log` and `pixels-b.webkit.json`).

**A Dialog cell failed once in Chromium, as in round 2.** The first whole suite on the head passed 630 of 631; the one is "opened again mid-fade", at 390 under Reduce Motion. Round 2's was the same test at 1440, and that file then passed in an A-B-A against 11.4.1. The second run passed whole. The 11.5.0 seat has since found the cause: the test presses 70 ms after Escape, and on a busy machine the 150 ms fade is over by then. Its cure is in the test alone (`eff9d5449`) and isn't in this patch.

**Two Dialog cells time out in WebKit, on this patch and without it.** They are "closed mid-grow" and "opened again mid-fade" for a Dialog that grows from its trigger, dark at 390 under Reduce Motion, each at the test's 30 s. I ran that file alone, in one call, on the head, on 11.4.1's source and on the head: the same two failed on each leg and the other 90 passed (`readings/aba-dialog.txt`). On the 29th the file passed 92 of 92 on all three legs, and round 2's whole suite passed, so it comes and goes on one tree. Round 1 saw the same two. I don't know whether the test or the Dialog stops there; the light cells and the other widths pass. It isn't this patch's to cure, but it is open.

## Refusals and waits, round 3

- The guard refused my runs for the disk flag from 20:47 to 21:38. `g.sh` waited, and they ran when it cleared.
- WebKit's lock was the long wait: the queue started at 22:47 on the 29th and ended at 06:52 on the 30th.
- I stopped my own queue at 22:26, when the unit suite refused a second width query, and started it again on the cured head.
- Two WebKit runs of mine died on their own: the walk of the demo's boxes on a page that took over 30 s to load, and the first pixel run, which hung after 30 cells and was killed at its 30 minutes.
- The permission check refused two deletions. See `ROOT.md`.

## What is not read

- Safari itself, and any site on 11.4.2. The letters are read from the sites' code.
- The heights that still differ, in WebKit, and the red side of rounds 2 and 3's cells there.
- The type classes past 1440 in WebKit are read at 2560 alone, by the witness; the pairs are Chromium's.
- The demo's scrolling boxes in WebKit.
- A text size set in a browser. The witness doubles the text's own size and line, and leaves rem lengths alone.
- Row 4 in a table that draws only the rows in view, as atlas's data browser does. Its own key handler runs beside glass's, and atlas's letter asks for End to be tried there.
- 11.4.2 from the registry.
