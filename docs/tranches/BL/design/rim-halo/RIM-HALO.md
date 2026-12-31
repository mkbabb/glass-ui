# The frost behind a floating sheet, and the scroll line round a dock

Two rows for 11.5.0, cut on `5e6dfe3a9`, the head of `release/11.5.0` at 11:47 on 2026-12-31. Each patch applies alone and in either order (`python3 witness/cut.py`, `log/cut.txt`). Both also apply, with no fuzz, to `5b473187d`, the head at 14:11, whose new commits change the dock and the exit clock and no file of these rows; nothing was read on it. No public name, prop, event or token goes, and none changes its meaning. Row 2 adds one optional prop, `closed`.

Row 1 was read on `e4c828a18`; what the head took since touches neither row's files (`git diff --stat e4c828a18 5e6dfe3a9 -- . ':(exclude)docs'`: four files), so it was not read again. Row 2 was rebuilt after the critic's round 1 and read again.

| | Patch | State |
|---|---|---|
| 1 | `rows/1-halo.patch` | built and read in both engines; one WebKit reading is open, on the head as well (below) |
| 2 | `rows/2-rim.patch` | built and read in both engines; two parts of the brief are not met ("The brief asked", below) |

## Row 1: the frost takes the plate's box and corners

**What the element is for.** A glass sheet's plate has no blur of its own (`src/components/sheet/styles.css`, `[data-surface="glass"] { backdrop-filter: none }`). `glass-graded-halo` stands one rung under it and is the sheet's one blur, one even frost and shade under the whole plate. It is anchored to the plate's four edges.

**Why a second, square blur showed.** Two rules assumed the plate is flush with its edge.
- With detents the frost is `100dvh` or `100dvw` long, so a drag never changes the box the blur is taken over. The surplus lies past the window's edge when the sheet is flush. When the sheet stands 20 px clear, 20 px of it lies in view: 16,618 pixels beside the plate at 1440 by 900 (`log/sheet-chromium-head.txt`, `1440 right detents clear, pixels beside the plate`).
- The frost rounds only the plate's two inner corners. A sheet that stands clear rounds all four, so two square corners of blur showed past round ones, and so did any corner a site gives by a class.

**What changed.**
- The frost carries the plate's own `data-flush` mark. The surplus is the flush sheet's alone; a clear one has the plate's box at every stop.
- With no `data-flush` all four corners are the plate's `--radius-dialog`.
- Where a site gives the plate other corners, the frost copies the drawn ones: read when the sheet opens, when its class, side or gap changes, and on a resize. Nothing is read on a drag frame.
- `sheetEdgeGap` read a sheet as clear while an animation held it off its edge, because no inline style lifts an animation's transform. It now takes that slide off (`src/components/sheet/motion.ts`).

The element and its slot name stay, and a site's `display: none` on it still works.

**Read.** `witness/sheet.mjs`: four sides, detents and none, modal and live, 1440 by 900 and 390 by 844, clear and flush; the frost's box and corners against the plate's on every frame of an open, a close and a drag; and the pixels the frost changes beside the plate.

| | Head | Patch |
|---|---|---|
| Chromium 149, GPU lane | 124 of 166 fail (`log/sheet-chromium-head.txt`) | 166 of 166 pass (`log/sheet-chromium-halo.txt`) |
| Playwright's WebKit 26.5 | the clear and class cells alone were run: 115 of 115 fail (`log/sheet-webkit-head.txt`) | 117 of 166 pass (`log/sheet-webkit-halo.txt`). All pixel, corner and drag cells pass; the 49 that fail are below |
| Flush, head against patch, at rest | | 0 pixels differ in 32 cells, Chromium (`log/flush-chromium.txt`) |
| Unit tests | | `tests/components/sheet`: 147 tests pass (`log/unit-halo.txt`); types pass (`log/types-halo.txt`) |

**Open: WebKit's open and close with detents.** Script reads the frost 2 to 6 px from the plate in the fast frames of an open or a close, flush sheets included. `witness/clock.mjs` read both trees: the two animations have the same start and the same time in every frame (0.00 ms apart), and their computed slides still read up to 5.94 px apart on a flush sheet, on the head and on the patch alike (`log/clock-webkit.txt`). So the row neither makes it nor cures it. It may be only how WebKit resolves two animated styles, one after the other; whether the two are drawn apart was not read. At rest and under the hand they are together.

**Pictures.** `shots/sheet-before-after.png`: a sheet with 28 px corners set 48 px in, and one along the foot; above, the head; below, the patch.

**Not cured here.** The corners are copied, so a corner a site animates by its own transition is taken at the next read and not on each frame. A sheet moved by a site's variable with no resize is seen where it leaves or meets its edge, as `data-flush` is today.

## Row 2: the line is moved by the compositor

**The cause.** The line was a `clip-path` moved by a custom property, which runs on the page's thread, and a wheel notch was drawn whole in the frame it came (`warm-1230/warm/STUDY.md`, section 5).

**What it is now.** `warm-1230/warm/DESIGN.md`'s two translates: a window slides back by the part past the value and the stroke in it slides forward by the same. Two short round ends ride the border at the window's edge. The stylesheet holds one law of where each part stands for a value (`styles.css`, WHERE THE LINE STANDS); `borderLine.ts` gives it the host's size, and moves the parts by `translate`, `rotate` and `scale`.

- **A step of the page** eases on `--duration-fast` times 5/6, about ten frames. A step that comes while it moves aims it again from where it stands and keeps the time it had left or a full step, whichever is longer.
- **A jump** (more than 12 % of the line, with nothing running) takes the dock's spring, as today.
- **The end of the page.** The two ends stop 10 px apart at the middle of the far side. Chosen by eye on a 56 px capsule: `shots/rim-still.png`. `closed` asks for the ring.
- **Reduce Motion.** What the page's scroll moves is drawn with the page. A change from anything else fades to its place on the control clock.
- The `inset` edge is as it was.

### The critic's five, and how each is cured

| Fault | Cause | Cure | Red, round 1's cut | Green |
|---|---|---|---|---|
| The ends stand inside the border of a folded dock | An engine paints a box from whole pixel to whole pixel: 103.5625 px is drawn 104 wide. The ends were placed at the fraction (`witness/paint.mjs`, `log/r2-webkit.txt`) | The parts lie in one new element, `scroll-progress-rim__face`, that has the painted box's place and size, so nothing in it has a fraction. The size of a painted pixel is read from a rule 0.01 px wide that draws nothing. It is measured on a change of size and on the window's resize | the line leaves its circle by 0.55 px on the folded dock, 0.80 at the worst | 0.13 px on the folded dock, 0.31 at the worst, at DPR 1; hosts of 103.56, 104.4 and 450 px at three part-pixel places, DPR 1, 2 and 4, right to left too |
| With `scroller` the line steps on a busy page | A scroll timeline wrote a custom property, and an ease of that runs on the page's thread. I found no way to ease a scroll timeline off that thread | The prop is out of 11.5.0. `value` is the one way in | 3 of 3 animations on the page's thread (`log/critic2-chromium.txt`) | 27 animations, 0 on it; with 100 ms frames, at most 4 px of a 22 px notch in a filmed frame, leaving out the line's first frame from nothing |
| A vertical line makes the page longer | The window slides out of the host, and `clip-path` leaves it in the scroll area | The face has `contain: layout`, which keeps what leaves it out of the scroll area | 6776, 6576, 6400 px at 0, half and 1 | 6400 at all three |
| A see-through ink is dark at the ends | The end lies over the stroke and their alphas add | With a see-through ink the parts are drawn in its solid colour, and a mask of the ink lays its alpha once over them all. Whether the ink has an alpha is read when the box is measured and at each move; a solid one has no mask | darkest red 106 | 157; the ink once over the host is 158 |
| `aria-valuenow` goes stale in a nested scroller | `scroller` read the share only at a scroll's end | Gone with the prop | | |

Red: `log/r2-chromium-round1.txt`. Green: `log/r2-chromium.txt`, 25 of 25, and WebKit 26.5 in `log/r2-webkit-2.txt`, 23 of 23. Round 1's cut was read in Chromium alone. Witness: `witness/r2.mjs`.

**A fault of this round's first cuts.** `overflow: clip` and a mask are both rounded with the host's corners. They smooth the stroke's edge a second time and took 15 to 27 % of the ink round a corner at DPR 1. WebKit does it with a clip on one axis and with `no-clip` too. So the face has neither, unless the ink is see-through; there the corners are drawn a little thinner than the head's. `witness/ink.mjs`: a solid line lays 7353 round a corner at DPR 1 in Chromium, on the head and on the patch, and 7378 against 7375 in WebKit (`log/ink-chromium.txt`, `log/r2-webkit-2.txt`).

**Read.** `witness/rim.mjs`, on every frame. The head's column is round 1's.

| | Head, Chromium | Patch, Chromium | Head, WebKit | Patch, WebKit |
|---|---|---|---|---|
| A wheel notch: most of it in one frame | 100 % | 30 % | 100 % | 31 % |
| After the last wheel notch moves the page, on its place in | 7 ms | 133 ms | 18 ms | 133 ms |
| A trackpad: furthest behind while it moves | 0.4 % | 0.9 % | 0.4 % | not read again |
| A jump: most of it in one frame | 8 % | 7 % | 14 % | 15 % |
| Script for one change of `value`, a notch | 0.21 ms | 1.04 ms | 0.74 ms | not read again |

Logs: `log/rim-chromium-{head,rim}.txt`, `log/r2-webkit-2.txt`. Page Down, a finger, Reduce Motion, the closed ring and the gap pass in Chromium.

- **At rest:** no style pass and no layout in a second.
- **What a change costs.** Six notches take 66 style passes and 11 ms of style work, against 6 and 0.6 ms on the head (`log/r2-chromium.txt`, `log/critic-chromium.txt`), since each change reads the law from the stylesheet.
- **The brief asked for no script on a scroll frame where the engine has scroll timelines. That is not met.** A site that writes `value` writes it by script, and the one prop that avoided it could not be drawn smoothly. It would need a scroll timeline whose ease runs on the compositor, and I found none in either engine.
- **The brief asked that the line is never behind the page when it stops.** That is met to within the ease. The line lands about 0.13 s after the page's last move.
- **Unit tests**: the rim's file and `typed-track-seam`, 47 pass (`log/unit-rim.txt`); types pass (`log/types-rim.txt`). Tests that said the stroke is clipped now say it is moved by `translate`; the two glide tests moved to the `inset` edge, which keeps that rule; one new test holds the painted box.
- **A thick line.** Each end is a straight piece. At 1.5 px it lies on the curve; at 4 px on a 56 px capsule the last 10 px look straight (`shots/still-chromium-rim-thick-1.png`). The dock draws its own border's width.
- **A browser with no relative colours** (Firefox before 128) draws a see-through ink darker at the ends, and a solid one as everywhere.

**Pictures.** `shots/rim-film.png`: six wheel notches across, at 0, 40, 75, 110 and 230 ms down; the head above, the patch below. `shots/r2/press.png`: the dock pressed open at the end of the page. For part of the opening the line rings the "A" seat alone, on the head too (`shots/critic/morph.png`). `shots/r2/true2x-rim.png`: the folded dock on a true 2x screen, with no emulation. `shots/rim-still.png`: a capsule at 2, 50 and 100 %, 16 px corners, a 4 px line, closed, right to left.

**For atlas.** Its value is per section, so it keeps `value`; nothing in its code changes.

**What a site could notice.** The stroke now sits two elements deep, so a rule that reached it as the rim's direct child (`.scroll-progress-rim > .scroll-progress-rim__stroke`) no longer matches; the class is the same. `--scroll-progress-rim-fill` is still on the stroke for a host to read. An ink set on the stroke's class alone no longer colours the ends: set it on the host, or by `stops`.

## CHANGELOG lines

Under *Parts*, row 1:

> - **A sheet set in from its edge has one blur, its own shape.** A glass Sheet that a site sets
>   clear of the window's edge drew a second, square blur beside it: with detents it reached the
>   edge, and its two outer corners were square. The frost behind the sheet now takes the sheet's
>   box and corners, those you give it by a class too. A sheet flush with its edge looks as it did.

Under *Motion*, row 2:

> - **The scroll line moves smoothly round a dock.** `ScrollProgressRim edge="border"` drew each
>   notch of a wheel in one frame. It now eases to its place in about a sixth of a second. Its ends are round, and at
>   the end of the page they stop 10px apart; pass `closed` for the ring it drew before. Under reduced motion it moves with the page and
>   doesn't ease.

The head's own entry, *A ScrollProgressRim draws your scroll in its frame however long the page's frames are* (`CHANGELOG.md:408`), is true of the `inset` edge alone once row 2 lands: say so there.

MIGRATION.md, 11.5.0: `closed` where a host wants the ring at 100 %.

## Not read

- Whether WebKit draws the frost apart from the plate while a detented sheet opens or closes (row 1, open).
- Safari itself, a phone, and the iOS simulator. A finger's scroll in WebKit.
- Forced colours: the rule for the ends is written and not read.
- Row 2: a host that moves by part of a pixel with no change of its size or the window's (a drag, an animated margin) keeps the pixel it was measured on until the next resize.
- Both patches in one browser build. They share no file and apply in either order.
- atlas's own page.
- Row 2: a see-through ink that a theme or a site changes to solid, or back, while the page stands still takes its mask at the next move or resize.
- `tests/public-surface.spec.ts` and `backdrop-prefix-normalization` need a library build, and `dissolve` needs a file in docs, which this tree leaves out (`log/on-4da7093f5/`, the run of 06:06). The release's own gates cover them.
Written 2026-12-31 14:11 EST.
