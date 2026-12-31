# The prototype: a constellation that joins, and ruled paper

STAMP, third round, 08:02 on 31 December. **The patches to take are in `rows/on-6fa4f4390/`**, cut on release/11.5.0's head of 07:39; they apply as they are to 88d748fe6 too, its head at 08:02 (`tools/recut.py`). `ready/`, the pictures and every gate below are of `trees/proto`, which stands on the older head 4da7093f5 with two lanes' patches under it, `idle-rate/idle-1150.patch` and `sheet-writes/writes-1150.patch`; both lanes have since landed on the branch. The design is `DESIGN.md`, the order `BUILD.md`. The aim is a small release after 11.5.0; the patches are cut again when that branch moves: run `tools/recut.py`.

## See it

`ready/`, two builds of one page with a switch at the top: **Proposed** (`/`) and **Today** (`/today/`, the head). Both carry the warm lane's controls, its 26 rows of 03:53. `?theme=dark` opens it dark. On it: atlas's 293 school units or glass's own field behind a heading; grid paper behind a chart, turned by two buttons; both on one sheet; an Aurora that reads the pointer. Beside the chart's buttons, **White, no grid** shows a theme that leaves the paper out. The button beside the theme holds all of them still.

Pictures, in `shots/final/`: `proposed-field-*`, `proposed-paper-*` and `proposed-both-*`, at 1440 and 390, light and dark, `proposed-no-grid-*` and `today-*` at 1440 (`tools/shoot-final.mjs`, 04:52 on the 31st).

## What the critic of round 2 found, and the cure of each

`critique-build.md`, round 2. Gates 26 and 27 were written first and read on the build the critic saw (`gates/round2-26-27.log`, 04:17). The readings after are in `gates/proto-gates-7.log` (Chromium) and `gates/webkit-1.log` (Playwright's WebKit), both of 04:32.

| Fault | Root | Cure | Before, then after |
|---|---|---|---|
| The room round marked words stays behind when they move | `clear.ts` heard a mark, a word's own size and a scroll. A word moves for other reasons, and the parent's size does not tell all of them: a block put in below a centred block moves it and changes no size round it | each marked word is watched by an IntersectionObserver whose root is cut to the word's own box, so a step out of the box is told, whatever caused it. 150 ms after the last step the boxes are read and the watch is set again where the word stands. A word clipped out of sight is watched for coming into view. Nothing is watched while no ground is on the page or the paper is out | pixels stronger than a fine line in the words' own boxes, a second later, no scroll, no hand: 150 px opened above 697, a block put in below 667, the heading above made smaller 105, a rise of 16, 24 and 40 px 105, 161 and 292; then 0 in every case, light and dark, in both engines. At rest: 0 boxes, 0 styles |
| A link and a dot through "Its own field" in WebKit's dark | the tabs' track is see-through there and the row was not marked | both rows of controls on the demo carry `v-ground-clear`; the README says a control with a see-through track is marked like a bare word | pixels under the controls: 53 to 134 at 390, 118 under the chart's row at 1440; then 0 in both engines |
| The owner is told things that are not so | the tab "11.5.0" showed rows that wait for his answer; `OWNER-READ.md` was the fold's | the tab is gone, and `/release/` is built for the gates and left out of `ready/`. `OWNER-READ.md` is written again from this build, with `shots/final/` | |

The critic's cure to try was the parent's size, the end of an animation, a hand's arrival and the body's size. The observer covers those and the centred block, with one mechanism in place of four, so they were not added.

Of what the critic said should change: a pointer line within 15 degrees of a link at the same dot is left out, where it was 8. Old and new links still cross for about a fifth of a second when a window is resized in one large step; holding the new ones back would strip the links from a field while a window is dragged, so it stays.

Marking the controls takes ground from the field: at 390 and 96 px, 3 dots were left. A phone is offered 28, 44 and 64 px in the demo.

The four faults of round 1 (a line through the headline, the answer away from the hand, a dot alone, the theme with no paper) are held by gates 22 to 25, read again below.

## What changed when it was drawn

The fold's numbers were drawn first and the field still read as dust. These were changed after looking (`tools/look-probe.mjs`, `design/inks.log`). The page's ink keeps 4.5 to 1 over all of them, and quiet ink over a fine line.

| | The fold | Built |
|---|---|---|
| a link off the paper, light and dark | 1.18, 1.22 | 1.4, 1.7 |
| a link lit by the hand | 1.5, 1.7 | 1.9, 2.3 |
| dots, far, middle and near, light | 1.3, 1.6, 2 | 1.6, 2.2, 2.9 |
| dots, dark | 1.5, 2.1, 2.7 | 2, 2.7, 3.2 |
| a middle dot | 3.5 px | 4 px, and solid, so nothing under it shows through |
| a long link's ink | fades to nothing at its reach | fades to half |
| the farthest a place in open country is linked | 120 px, or three spacings | 160 px, or three spacings |
| links a dot, on the demo's school units | 2 | 3, the default |
| the paper's lines, dark | 1.10 and 1.40 | 1.15 and 1.45 |
| how far a line bows | 4 px | 6 px, what a near dot leans |
| the most nodes a field lays | 512 | about 256; 531 cost 0.70 ms a frame under a hand (gate 10) |

**One consequence.** A resting link is now too strong to run under quiet words, where the fold's was not: quiet ink over one reads 3.6 to 1 on glass's warm paper. So a link joins fifth lines and dots in keeping out of words marked `v-ground-clear`, and a bare quiet line on a ground has to be marked or stand on a plate. The README and CHANGELOG say so.

## What is here

| File | |
|---|---|
| `rows/on-6fa4f4390/` | the six rows, then `prototype.patch`, or `alone-5-data-theme.patch` by itself. The merge had no conflict, `git apply` takes them in order with no fuzz, and on the result 169 tests of the constellation and the grounds pass and `vue-tsc` finds nothing (`gates/recut-tests.log`). Their CHANGELOG lines stand in "A later minor", above 11.5.0's. **No browser has opened the page on this head** |
| `rows/` | the same on 4da7093f5: six patches for the release line; `rows/ROWS.md` has the witness and bytes of each, and what waits |
| `rows/alone/5-data-theme.patch` | row 5 over the head with no other row; it takes nothing away |
| `prototype.patch` | the later minor, 41 files, over the rows and the two patches named above. `tools/patch.sh` checks that they give `trees/proto` |
| `gates/proto-chromium.json`, `gates/proto-webkit.json` | the readings below, by `tools/gates.mjs`; the logs of this round are `gates/proto-gates-7.log` to `-9` and `gates/webkit-*.log` |
| `gates/bench-proto-3.log`, `gates/bench-most.log` | gate 10 |

**Rows 1, 4, 6, 7 and 8 wait for question 1 of `OWNER-READ.md`**: row 1 drops the dot, the rings and the flick, which the head documents, and the others build on it.

## The gates, each as it is

Chromium 149 in the GPU lane (`gates/proto-chromium.json`), Playwright's WebKit 26.5 (`gates/proto-webkit.json`), and Safari on the iOS 26.5 simulator (`gates/proto-sim.json`). What each asks is `DESIGN.md` section 10; 22 to 27 are the critic's faults.

| Gate | Chromium | WebKit | Simulator |
|---|---|---|---|
| 1 evenness, dots without a link | holds: 1.78 and 1.81, nearest pair 96 px | owed | evenness 1.71 |
| 2 places kept by the rule | holds | not run | |
| 3 a held pointer heaps nothing | holds over 8 s; the 120 s asked is a unit test, not a browser reading | owed | 0 dots added in 6 s |
| 4 the answer, a tap, a cancel, a tremor | holds: 4.5 px at 100 ms, 6.0 at 400 | owed | move, tap and cancel hold |
| 5 words over the grounds | holds: page ink 10.04 or more, quiet ink 4.60 or more | holds: 9.99 and 4.58 | |
| 6 the paper's inks | holds: three values | holds: 1.09 and 1.32, 1.14 and 1.43 | three values |
| 7 whole device pixels | holds at seven scales | holds at seven scales | |
| 8 Reduce Motion | holds: 0 pixels change | owed | |
| 9 work at rest | holds: 30 draws a second, 0 for the paper, 0 when parked | holds | 46 a second where 30 is meant; 0 for the paper and when parked |
| 10 cost | **over in one case**: both grounds under a hand on a still page add 0.74 ms at 1440 and 0.68 at 390, where 0.5 is asked. The paper alone adds 0.49, the field 0.38, both while scrolling 0.15 to 0.30. One late frame in 17,281 | not read | not a phone |
| 11 boxes and styles read | holds | owed | |
| 12 legs in held frames | holds: 0.16 at the most in a frame | owed | the turn takes 0.91 in one frame; the simulator drops frames, so this says nothing of a phone |
| 13 first frames, a theme change | holds | holds | |
| 14 the bow's edge meets the sheet | holds: 2 of 255 at the most | **fails at 13 of 14 cells**, below | not read: the bow never came up in the picture, so its 0 means nothing |
| 15 the dock over a ground | not run: needs the dock lane's page | | |
| 16 names, sites, `seedField` | names and `seedField` hold (`gates/names.log`, unit test); no site built against a tarball | | |
| 17 dot sizes | holds | not run | |
| 18 a pause eases | holds | owed | |
| 19 a changed paper under the hand | holds | holds | |
| 20 the field answers everywhere | holds: 96.7 % of places or more | not run | |
| 21 three lines at the most | holds | owed | |
| 22 no ink in marked rooms | holds | holds | |
| 23 the answer is at the hand after the page moves | holds | holds | |
| 24 no dot alone | holds at every spacing the demo offers | the same | |
| 25 no paper in one theme | holds | holds | |
| 26 words that move | holds, 14 cases and at rest | holds | |
| 27 nothing through a control | holds | holds | nothing through "Its own field" (`shots/proto/sim-demo-dark.png`) |

`24, 390, School units 96 px` is marked false in both files: it is a spacing the demo no longer offers a phone.

**Gate 14 in WebKit** (`gates/webkit-2.log`, 06:33). Between 118 and 130 px from the hand, where the picture should not change, up to 168 pixels differ by more than 2 of 255, and by 11 at the most. Every scale has it in light or in dark; only 1.5 in light is clean. By sum the bow moves no device pixel past 115.3 px of the hand at any of the seven scales (`tools/bow-sum.mjs`, `gates/bow-sum.log`), so the lines' geometry is not the cause; what is has not been found. The critic of round 2 saw no seam in WebKit by eye. `BUILD.md`, row 17, lets the bow ship only when gate 14 holds in both engines. Until then the paper goes without the bow: `pointer-reactive` false, or row 16 alone.

`tools/edge-probe.mjs` is written to find the cause: it says whether the canvas holds each wrong pixel or only the picture does, and tries the bow without a path and without its own layer. **It has not run.** Nor has the change to `tools/sim.mjs` that asks the simulator why the bow did not come up (`LENS=1`).

**Unit tests** (`gates/vitest.json`, 05:51): 3,913 of 3,943 pass. The 30 that fail read what the tree does not hold: 25 `docs/`, 3 a built `dist-demo/`, and 2 a census of comments that counted no line here, so the comment rule has not been read on these files. The library builds and its six dist files' 169 tests pass (`gates/library.log`). The head has not been run in the same tree for comparison.

## Owed

- An iPhone. Gates 15 and 16's site builds. WebKit's gates 1, 3, 4, 8, 11, 12, 18 and 21, for the release that carries this, by the order of 07:19 in `HOUSE-FIRST.md`. Gate 14's cause and cure in WebKit. Gate 10's one case over.
- The orchestrator took the WebKit run out of the line at 07:19. This seat had read the note before that change, queued the run again at about 07:30, and it was stopped at 07:42 without having started. It is not queued now.
- A look at the page on 6fa4f4390 or later, whose controls and crossfade are new, and one build of it.

## Left on disk

`trees/` 370M, `shots/` 31 MB, `ready/` 2 MB. For another round `trees/` needs only `proto`, `snap`, `pa`, `pb`, `recut` and `demo-*`.
