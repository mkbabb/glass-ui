# The prototype: an even field and ruled paper

30 December 2026. Base: release/11.5.0 at 4da7093f5, in `trees/proto`. The design is `DESIGN.md`; the rows for 11.5.0 stand apart in `rows/ROWS.md`.

## See it

`trees/proto/demo-dist`, 3.1 MB, built by `tools/build-all.sh`. One page in three builds, with a switch at the top: `/` is everything, `/release/` is the 11.5.0 rows alone, `/today/` is the head. `?theme=dark` opens it dark. On it: atlas's 293 school units or glass's own field behind a heading, at 48, 64 or 96 px; grid paper behind a chart, turned by two buttons; both on one sheet; and an Aurora that reads the page's pointer. The button beside the theme holds all of them still. Under "Grid paper" a second switch sets the bow beside the other form, more ink (DESIGN.md, question 1).

Pictures, today beside each build, both widths and themes: `shots/proto/`.

## What is here

| File | |
|---|---|
| `rows/` | six patches for 11.5.0, each with tests and CHANGELOG lines; `rows/ROWS.md` has the witness and bytes of each |
| `prototype.patch` | the later minor, over those rows: 40 files. `tools/patch.sh` checks that the rows and then this give `trees/proto` |
| `gates/proto-chromium.json` | the readings below; `tools/gates.mjs` takes it |
| `gates/names.log` | gate 16's names |

`later minor` in the tables means the parts with new names: `GridPaper`, `v-ground-clear` and `useGrounds` from `@mkbabb/glass-ui/grounds`; `nodes`, `aspect`, `fit`, `spacing` and `degree` on Constellation; `spacing` on StillConstellation; `pointerReactive` on Aurora; `--ground-ink`, `--ground-paper` and `--constellation-node-size`.

## The gates

Read in Chromium 149's headless shell on the GPU, at 390 by 844 and 1440 by 900, by `tools/gates.mjs`; numbers are in `gates/proto-chromium.json`, and gate 4's in `gates/chromium-2.log` and `gates/chromium-3.log`. "Head" is 11.5.0 today. **Nothing here has been read in WebKit or in Safari** (below).

| # | Head | 11.5.0 rows | Later minor | |
|---|---|---|---|---|
| 1 even | 1.15 and 1.13; nearest 7 px | 1.82 and 1.80; nearest 58 and 115 px | 1.78 and 1.81; nearest 96.7 and 96 px; 0.67 and 0.73 nodes a 100 px square | passes |
| 2 a site's own places | takes none | | each dot on a given place, 0 px off; the kept set is the rule's at 28 and 64 px, three widths | passes; a node joining or leaving on a resize was not seen, since none did in the window read |
| 3 a held pointer | 6 nodes drawn in over 8 s, 5 px apart | none | 1 more, by its own turn | passes over 8 s; 120 s is read on the module, not in a browser |
| 4 the answer, a near node 54 px off | -0.5 and 1.2 px at 100 ms; 82 px off its path later | 4.3 and 3.9 px at 100 ms, 5.8 and 5.3 at 400; 0 at 1.9 s; 0 past 150 px; 0.1 px 0.6 s after a cancel | 4.8 and 4.7 px, then 6.0; 0 at 1.9 s; 0.1 px after a cancel. Grid: no pixel past 120 px | passes for a moving pointer, a cancel and the grid (`gates/chromium-3.log`). A tap: 4.9 to 6.0 px at 240 ms and under 0.7 at 0.9 s for the rows at both widths and the later minor at 1440 (`gates/chromium-2.log`); **at 390 the later minor's tap is unread** |
| 5 words over it | the page's ink 3.96 light, 1.56 dark; quiet ink 1.23 and 1.01 | sums only: 8.4 and 5.9 (`rows/ROWS.md`) | the page's ink 7.1 light, 4.57 dark; quiet ink 4.52 and 6.30; no ink within 23 px of a marked word | passes on glass's two papers, over the hand's sweep; atlas's three are unread |
| 6 the grid's inks | 8 and 10 inks | | three: paper, 1.06 and 1.15 in light, 1.10 and 1.22 in dark. Chromium dithers a gradient, so an ink varies by up to 2 of 255 | passes |
| 7 a line's edges | | | 1 px, on whole device pixels, at scale 1, 2 and 3 and root 16 and 17 px | passes |
| 8 Reduce Motion | | | 0 pixels change in 2.5 s, and 0 under a sweep; an advance fades and does not travel | passes over 2.5 s, not 5 |
| 9 at rest and parked | 120 draws a second | 120 | 32.5 a second; the grid 0 callbacks and 0 animations; 0 off screen, hidden or paused; back within 0.2 px | **misses by 0.5**: 30 within 2 was asked; the rest passes |
| 10 cost | page thread +0.18 ms scrolling | +0.20 | field +0.10 scrolling, +0.29 under a hand; both grounds +0.11 scrolling; **the grid +1.1 under a hand, both +1.3**; no late frame, 95th gap within 0.4 ms | **the grid fails under a hand** |
| 11 reads a frame | one style in each frame, one box as a pointer moves | none; one box as a hand arrives | the same | passes |
| 12 travel | | | 0.16 of the way a frame at most, 36 frames or more; a turn reversed half way sets off from where it stood; `translate` alone | passes for the grid; the field's legs were not held frame by frame |
| 13 first frames, theme | `data-theme` unheard | heard | heard, either way; no frame lighter or darker than both its neighbours | passes |
| 14 the lens's edge | | | 2 of 255 at the most, scale 1, 2 and 3, light and dark | passes in Chromium |
| 15 the dock over a ground | | | | **not read** |
| 16 names | | none gone | none gone; the new ones are listed above | passes for names; no site was built against a tarball |
| 17 dot sizes | StillConstellation 7.4 to 7.8 px | | 2.1, 3.3 and 4.8 px live; 2.2, 3.4 and 4.8 still | passes |
| 18 the switch | none | | field and Aurora ease to a stop in 0.45 s and back; 0 pixels change while held | passes |

## Failing, or not read

1. **WebKit and the simulator: everything is owed.** No WebKit browser opened. The orchestrator withdrew this lane's run at 15:12 so that 11.4.2's could go, and asked for no other until 11.4.2 is tagged (`INBOUND-WEBKIT.md`); two earlier ones were ended the same way in the line, at about 13:55 and 14:55, with no note. Once it is tagged, one hold reads both: `~/.claude/guard/guarded --exclusive webkit --timeout 12 -- <grounds>/tools/wk-grounds.sh`, into `gates/webkit.log`, `gates/proto-webkit.json` and `gates/proto-sim.json`. Neither script has run yet, so expect to mend them. Gate 14 there decides between the bow and more ink, and that choice is open until it is read.
2. **Gate 10, the grid under a moving hand: 1.1 ms a frame, limit 0.5.** 0.7 ms of it is `UpdateLayoutTree`: Chromium works out styles again each time the lens's inline `translate` is written. The BL record has that as a fault of four sheet rules on every inline style write, to be cured in 11.4.2 (`driver/resume/RESUME-2026-12-21.md`). Without it the grid would add about 0.4 ms. That is a subtraction; it has not been read with the cure in. The hand's own script is 0.27 ms. No frame is late with it.
3. **A mouse pressed where it already rested**, 0.6 s after it last moved, gets no answer in the 11.5.0 rows. The later minor cures it, with a test that fails without the cure. A finger is not affected.
4. **Gate 9, the rate at rest: 32.5 draws a second**, where 30 within 2 was asked.
5. **Not read at all:** gate 15; a tap on the later minor at 390 px; gate 5 on atlas's three sets of colours; an iPhone, and Low Power Mode on one; each site's build.

## Tests

The whole vitest run: 3,852 of 3,882 pass (`gates/vitest.json`). The other 30, and one file that did not start, want `docs/`, `dist-demo/` or a git checkout, which this tree is without. One file changed after that run (`grounds/hand.ts`, item 3 above); the 136 constellation and grounds tests were run again with it and pass. The library was built once, before the later cures (`gates/library.log`). `vue-tsc` is clean over `src`.

## Bytes

The demo page's CSS and script, minified, raw and gzipped (`gates/bytes.log`): the head is 392,505 and 61,328 of CSS, 554,355 and 192,316 of script. The 11.5.0 rows add 1,836 and 906 of script and no CSS. The whole adds 18,225 and 7,592 of script and 2,225 and 430 of CSS, the demo's use of the new parts included.

## Where the build differs from the design

- **A door of its own.** DESIGN.md names no import path. The parts are at `@mkbabb/glass-ui/grounds`, a new subpath; Constellation and Aurora stay at theirs.
- **The fill tries three places a cell**, laid cell by cell out from the top left corner. Twelve tries is a little more even (1.79 to 1.83 against 1.76 to 1.78) and denser than gate 1 allows (`gates/fill.log`).
- **Links do not cross**, and stop at a dot's edge. The design capped them at three and did not say this.
- **The boxes of marked words are read again 150 ms after a scroll**, not in each frame of it.
- **A field runs past its edge.** Homes laid outside the box stay outside, so links lead off the sheet; they were once held at the border and lined up there.
- **At rest it waits 28 ms between draws**, which is 30 a second at 60 and 120 Hz.
- **A square at three pixels to one is a whole px.** 25.5 px rounds to 77 device px, a tile the browser cannot lay out exactly, and its lines smeared to 4 px with four values. It is 26 px there now.
- **The lens needs an opaque paper.** With `--ground-paper: transparent` the grid is ruled in and turns, and does not bow.
- **`--constellation-edge-alpha`, `-edge-focus-alpha` and `-edge-floor` are read by `readPalette` alone.** The live field takes its strength from the page's words. Nothing is removed.

## By release

- **11.5.0:** the six patches in `rows/`.
- **A later minor:** `prototype.patch`.
- **12.0.0:** nothing built here. DESIGN.md section 6 lists what goes then: the old tokens, and `.paper-grid` painting through GridPaper's sheet.
