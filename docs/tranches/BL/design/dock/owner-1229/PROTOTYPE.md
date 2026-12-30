# The dock's prototype

2026-12-30 03:04. Built from `DESIGN.md` on an archive of ff630cb33, in `trees/proto`. The difference is `prototype.patch` (45 files; apply it with `git apply`). Seat: claude-opus-5-6.

To see it: `trees/build.sh` builds the demo, `trees/up.sh` serves it on http://localhost:5631 for 90 minutes. No server is left running. `trees/base` is the same commit unchanged.

## Pictures

In each strip v11.4.1 is first, the redesign at ff630cb33 second, the prototype third, and one picture is drawn every 50 ms. All are in `proto/shots/`.

| File | Shows |
|---|---|
| `strip-open-capsule-1440.png`, `strip-fold-capsule-1440.png`, and both at `-390` | opening with the capsule parting, and folding |
| `strip-mark-capsule-1440.png`, `-390` | the mark moving to another seat; at 390 the row scrolls under it |
| `strip-open-rail-1440.png`, `strip-fold-rail-1440.png`, `strip-open-transport-1440.png`, `strip-fold-transport-1440.png` | the vertical rail (stacked), and a dock with a seat that stays |
| `strip-states-light.png`, `strip-states-dark.png` | rest, hover, press and focus on three docks |
| `strip-tones.png` | the current seat in each of the ten section colours |
| `open-capsule-proto-1440-light-reduce.png` and the other `-reduce` files | Reduce Motion, one picture every 33 ms |
| `open-capsule-proto-1440-light-webkit.png`, `mark-nav-proto-1440-light-webkit.png` | the same frames in Playwright WebKit |

## Gates

C is headless Chromium, W is Playwright WebKit. "Held" means the page's animations are paused and set to each 60th of a second, so the frame drawn is exact and says nothing about speed.

| # | Result | Reading |
|---|---|---|
| 1 corners | pass, C 1440 and 390, W 390 | 28 px on 56, 30 on 60, 32 on the 64 px rail, 34 on the 68 px rail at 390. The same with `shape-rounded`, `shape-card`, `--radius-dock: 4px`, `--dock-card-radius: 2px` and two more set (`proto/g5.log`, `proto/wk2.log`). W at 1440 unread |
| 2 outline in every frame | pass, C and W, held | worst 0.29 px in C, 0.31 in W, against 0.75: open and fold of the transport, the capsule dock and the rail, with the capsule piece read by itself. The 390 row scrolled end to end: 0.25 at eleven positions, C only. W at 1440 did not read the capsule dock (the probe timed out waiting for its fold); it read it at 390. The rail at 390 was not read: it did not fold for the probe. The tool cannot read v11.4.1, which builds its glass another way |
| 3 seat corners | pass, with gate 1 | every seat, mark, segment and toggle is half its height or more |
| 4 edges | pass, C 1440 and 390, W 1440 | one edge at rest, hover and press. Under focus a current seat is one shape 2 px larger; another seat has one ring at its edge. No `backdrop-filter` in the dock's sheets or on a seated Button |
| 5 mark against the glass | pass | lowest 4.02 in C and 3.97 in W, over ink and ten colours, four docks, light and dark, on the warm page, white, black and near-black |
| 6 word on the mark | pass | lowest 6.01. The icon takes the same colour |
| 7 focus band | pass on the nav, dials and action row; two cells unread | lowest 7.49 in C and 5.31 in W at 1440. The band of the canvas dock's current seat and of the dials at 390 gave 1.0 because the probe lost the seat when the dock opened; `edges.mjs` shows the ring there |
| 8 one tone at a time | unread per frame | by construction the tone paints the one mark |
| 9 page thread | pass for fold, open and parting; the mark passes as worded | below |
| 10 what animates | **fails as worded** | `translate`, `opacity`, `color`, and `scale`: a round seat's hover plate grows from 0.8 while the dock travels under the pointer. 0 style writes, except one at 390 as a row scrolls to its seat (`--_dock-run-window`). 0 callbacks from the dock in C; the page's own list swap asks for 4. W counted about 32, with no source shown; the probe's own polling is the likely cause and it was not isolated |
| 11 steps | pass | largest step 0.37 of a change, fewest frames 6, for open, fold, mark, hover, leave, press, lift, focus, blur and tone. Reduce Motion: 0.37 and 6, C at 1440 and 390, W at 1440; there a seat that stays moves in one step, while it is invisible. No fade there passes 150 ms |
| 12 greps | pass | one `@supports`, the tone's; the other words are only in comments. |
| 13 size | **fails on the added lines** | 1,046 code lines added against the 400 set, 4,024 removed. The total passes: 6,719 to 4,877. Dock names declared or read in `src` and `demo`: 190 to 104 by `trees/names.py`; that is not the counter that gave 79, which was not found |
| 14 each site's build | unread | no tarball was packed and no site was built |

Unread everywhere: the iOS 26.5 simulator, for gates 1 to 4 and 11 and the shadow of gate 9. `proto/sim.mjs` is written and has never run; its place in the WebKit line did not come up. Also unread: motion in dark beyond three strips, Reduce Motion in dark, forced colours, right-to-left, a vertical dock with a capsule, a dock that changes on both axes, and a layer group inside a dock.

## Frame costs

Chromium's trace from the third frame to the landing (`proto/trace.log`). Milliseconds are totals for the whole motion on this Mac, and are no phone's.

| Motion | v11.4.1 | Redesign | Prototype |
|---|---|---|---|
| open, capsule, 1440: frames with layout / paint / script | 0 / 15 / 15 of 15 | 16 / 16 / 21 of 21 | 0 / 1 / 0 of 24 |
| elements restyled; style and script ms | 2,520; 52.3 and 55.9 | 2,610; 52.8 and 5.8 | 418; 7.8 and 0 |
| fold, capsule, 1440 | 0 / 14 / 14 of 14 | 15 / 15 / 20 of 20 | 0 / 0 / 0 of 24 |
| open, rail | 0 / 14 / 14 of 14 | 16 / 16 / 20 of 20 | 0 / 2 / 0 of 23 |
| open, capsule, 390 | 0 / 15 / 15 of 15 | 16 / 17 / 21 of 21 | 0 / 0 / 0 of 22 |
| mark, capsule, 1440 | 16 / 16 / 16 of 16 | 17 / 17 / 16 of 16 | 1 / 16 / 1 of 16 |
| restyled; style ms | 3,763; 76.9 | 2,309; 37.3 | 394; 7.4 |

The mark's paint is the two icons changing colour; its one layout and one script frame are the page swapping its list. The transport page lays out in every frame in all three builds, because the page animates an SVG circle of its own there. In Chromium the page thread still restyles about 25 elements in most frames.

## Size

| | v11.4.1 | ff630cb33 | Prototype |
|---|---|---|---|
| dock folder, code lines (files) | 6,952 (45) | 6,719 (44) | 4,877 (41) |
| dock folder, all lines | 14,538 | 12,819 | 8,640 |
| dock sheets, minified; gzipped | | 56,070; 8,649 | 32,920; 5,792 |
| demo CSS; gzipped | | 508,614; 107,105 | 479,809; 103,328 |
| demo JS; gzipped | | 1,797,030; 680,977 | 1,783,204; 676,883 |

## Where it differs from DESIGN.md

1. The capsule's seats leave at once in a fold, and on opening wait until their glass is clear of the dock's. On the design's clock two icons lay over each other at full strength.
2. Under Reduce Motion the glass grows in the first 60% of the 150 ms and shrinks in the last 60%. On one clock a seat stood off the glass while it faded.
3. The focus ring on a current seat starts 1 px under the mark. At offset 0 a hairline seam showed at 390.
4. An icon is at most three fifths of its seat. The branch draws it at nine tenths (`src/styles/tokens/sizing.css:184`), which crosses a round mark's edge.
5. A row that scrolls is cut by an arc concentric with the glass. A straight cut through a black disc read as a square.
6. With no `document.timeline`, as in jsdom, the dock takes its posture at once.
7. The demo's rail and sidebar crests take the seat's size, not 44 px, so the rail is 64 px wide and its end is half of that; the demo's two glass-tier tokens go.

## Faults seen

- As the black mark crosses a seat, that seat's black icon cannot be seen for about 50 to 100 ms (`strip-mark-capsule-390.png`).
- Focus on a current seat only makes the black shape 2 px larger. It passes the numbers and is easy to miss.
- While the two pieces of glass overlap, the front one's hairline shows as an arc inside the joined shape.
- At 390 the nav page's menu shows two chevrons, its own and the trigger's. The base has the same rule.

## Tests and tree

`vue-tsc` passes. In `tests/components/custom/dock` and `tests/styles`: 845 pass, 50 fail and two files cannot load, against 906 and 2 on the base; the base's 2 need `dist` or `docs`, which the archive lacks. No test was changed. Those read closely assert what was removed (the scroll-driven corner, the shape classes, the spring, the grasp, the luminance reader), and each of the rest needs a decision when the design lands. One failure was a real fault in the prototype, a press racing a parting capsule, and is fixed. A motion turned round twice, seats joining and leaving, and a word growing were run live in Chromium: no jump, and nothing left behind (`proto/turn.log`).

The dock's README still describes the old dock. `trees/proto/node_modules` links to the main checkout's, except keyframes.js 6.6.1, value.js 4.3.0 and fourier, copied from `.glass-release-1140`: the main checkout's older copies do not build this branch.
