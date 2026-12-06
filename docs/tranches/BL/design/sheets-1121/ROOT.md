# Sheets for 11.2.1: round 3, the build

Seat: claude-opus-5-5, 2026-12-06, from 03:58. Base: `release/11.2.0` at
`24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5), read at 04:07 from the release
checkout's `rev-parse`, `log` and `ls-remote` (`readings/r3/setup.log`): the same commit as rounds
1 and 2, no `v11.2.0` tag, the dwell fold not landed. Read again at 04:34: unchanged. Round 2's
records are kept verbatim in `readings/r2/` (`ROOT.md`, `LANDING.md`, `SITES.md`,
`CHANGELOG.md`), and its hand-over cuts in `rows/r2/` (their hashes match round 2's LANDING).

The tree is `trees/k2`, the round-2 critic's `git archive` of that commit without `docs/`, its own
git root, `node_modules` a link to the main checkout. The critic asked this seat to remove it; the
session's permission check refused the removal (as it did for the critic), so this round reuses
it: it is the same base, clean, and every branch tree id matched round 2's at the start
(`readings/r3/setup.log`). Its branches:

| branch | tree | what it is |
| --- | --- | --- |
| `rel` | `6b9a985c7079` | the base |
| `wheel`, `armed`, `offscrim` | `8ceaf2a7b3d6`, `30afc3912dfb`, `f562f4b3172a` | rel with each ready row (unchanged since round 2) |
| `three` | `16768dae18f1` | rel with the three (`cure-without-d15.patch`) |
| `handover`, `cure` | `6305fd55a52a`, `6cec8caf5ce5` | round 2's hand-over alone and round 2's cure (`rows/r2/`), for the red-on-the-old-cut reads |
| `h3` | `2e05dd961720` | rel with round 3's hand-over (`rows/d15-handover.patch`) |
| `cure3` | `b68c68730d6a` | three with round 3's hand-over (`cure.patch`) |

The page is the critic's round-2 page with a side sheet's cap added (`tools/r3/app/Page.vue`,
`&capw`); the probe is the critic's round-2 probe with four groups added (`tools/r3/probe.mjs`:
`caprev`, `side`, `drawer2`, `spill`). One browser a run, a context a cell, both closed in a
`finally`, the server stopped on exit. Chromium is Playwright's headless shell except on the GPU
lane; WebKit is Playwright WebKit under the guard's exclusive lock.

## The critic's three, and the cure of each

### B1. The cap, read from the box laid out at the top rung

Round 2 read the site's cap as `parseFloat(getComputedStyle(root).maxHeight)`. `max-height`
computes to its specified percentage, so `95%` read as 95 px, and `calc(100% - 10vh)` computes to
`calc(100% - 84.4px)`, which reads as NaN and so as no cap. The re-cut reads the cap's used size:
inside the decision it sets the box's own `height` (`width` for a side sheet) inline to the top
rung's size in pixels, reads the box's laid-out size, and puts the inline value back, all in one
task. The box at the top rung is the cap wherever the cap holds it, in pixels, a percentage, a
`calc()` holding one, or any other form, against whatever box contains the sheet; the sheet's own
floor and its safe-area cap are in the same reading. Toward expansion below the top rung a body
press is the sheet's while its rung in pixels is under that size by more than half a pixel.

`detents/use.ts`, `sheetTakes`: the `getComputedStyle` read (3 lines) becomes the layout read (5
lines). Nothing is read for a press toward dismissal, at the top rung, or on the grip or the
header, and the read happens once a press, where it leaves the slop.

| witness (390 by 844) | rel | round 2 (`handover`) | `h3` and `cure3` |
| --- | --- | --- | --- |
| `cap`: `[0.3, 0.6, 0.9]` at 0.6 under `max-block-size: 95%` (802 px), mouse 120 px up (Chromium; WebKit) | drags (217.61), rests at 0.9 (84.41) | no drag; stays at 0.6 (337.61) | drags (217.61), rests at 0.9 |
| `captouch`: the same, a 220 px finger swipe (Chromium) | the box runs to 83.69, rests at 0.9 | the box never moves | the box runs to 80.13 (80.16 on `cure3`), rests at 0.9 |
| `calcdrawer`: atlas's drawer shape, `[0.9, 1]` at 0.9 under `calc(100% - 10vh)`, the first 220 px finger swipe up on the list (Chromium) | the list 429 px; the rung goes to 1 | the list 0; the rung goes to 1 | the list 438 px (429 on `cure3`); the rung stays 0.9 |
| the same drawer at `90dvh` | the list 438 px; the rung goes to 1 | 420 px; 0.9 | 447 (429); 0.9 |
| `calcmouse`: the same two caps, a list row pressed by mouse and moved 120 px up (Chromium; WebKit) | drags; the rung goes to 1 under both | `calc()`: drags, the rung to 1; `90dvh`: no drag | no drag; the rung stays 0.9 under both |
| `side`: the right sheet `[0.35, 0.7]` at 0.35, mouse 120 px left, under `max-inline-size: 95%` (Chromium; WebKit) | drags (256.5 wide), rests at 0.7 (273) | no drag (95 px read) | drags, rests at 0.7 |
| the same under `35%` (at the rung) | drags, and the rung goes to 0.7 while the plate stays 136.5 wide | no drag | no drag; the rung stays 0.35 |
| the same with no cap | drags, rests at 0.7 | the same | the same |
| `spill`: at 0.6 under `60%` (at the rung), mouse pressed and moved 8 px up, every frame filmed (both engines) | one height (506.39), one top (337.61), no inline height | the same | the same: the layout read paints no frame |

`readings/r3/c3.json` (Chromium), `w3.json` and `w3b.json` (WebKit). In Chromium the units in the
sheet, dialog, `_shared` and select folders pass on `h3` (441 of 441) and `cure3` (454 of 454)
over a built `dist/` (`readings/r3/heavy.log`).

### B2. Direction for a finger or a pen; the cap for every pointer

Round 2 applied the hand-over's direction rules to every pointer. A mouse pans nothing, so a press
let go started a text selection where rel dragged. The re-cut reads direction only for a finger or
a pen (`pointerType` other than `"mouse"`): such a press is read where it first leaves the slop on
either axis, and one mostly across, or toward expansion at the top rung, is let go to the pan. A
mouse's press is read as the base reads every press, along the axis once it passes the slop, and
at the top rung it keeps the base's drag, held at the rung. The cap rule holds for every pointer:
a finger's or a pen's press toward expansion under the site's cap is let go to the list's pan; a
mouse's waits, so the rung does not move behind the cap, and once the mouse comes back down past
the slop the press drags the sheet down from the point pressed, as rel does.

Code: `const pans = inBody && event.pointerType !== "mouse"`; `across` is read only when `pans`; a
mouse press under the cap sets `capped`, and moves up from the press while `capped` read nothing.
In all, the hand-over is now `detents/use.ts` 58 lines in and 2 out, and `SheetContent.vue` 1 in
(round 2: 42 and 2, and 1).

| witness (mouse, 390) | rel | round 2 | `h3` and `cure3` |
| --- | --- | --- | --- |
| `diag`: at 0.6, a first move 8 px across and 4 px up, then 116 px up (Chromium; WebKit) | drags (217.61), rests at 0.9 | no drag; the selection scrolls the list 45 px (Chromium) | drags (217.61), rests at 0.9 |
| `rev`: at the top rung, 12 px up, then 300 px down (Chromium; WebKit) | drags (384.41), rests at 0.3 (590.81) | no drag; the selection scrolls the list 343 px (Chromium), 58 px (WebKit) | drags (384.41), rests at 0.3 |
| `caprev`: under a site cap at the rung (atlas's drawer at `90dvh`; the bottom sheet at 0.6 under `60%`), 12 px up, then 300 px down (Chromium; WebKit) | drags (384.41; 637.61) and the close is asked: the sheet goes | no drag; the selection scrolls the drawer's list 418 px (Chromium), 55 px (WebKit) | drags (384.41; 637.61) and closes, as rel |
| `lean`: a first move 1 px across, then 120 px up or down, with and without Reduce Motion (Chromium; WebKit) | drags, rests at 0.9 or 0.3 | the same | the same |

The finger cells round 2 cured stay green (Chromium, `c3.json`): `leantouch` (1 px across, then
220 px up: the box runs to 80.13, rests at 0.9), `strip` (a header strip of plain chips swiped
150 px: 273 px on rel and `h3`, 266 on `cure3`), `flick` (180 px up and down on the body: the box
under the finger at the lift, 157.61 and 517.61, the list 0; on rel the list scrolls to 870 and
the box stands 71 px ahead of the finger at the lift going up), `topswipe` (at the top rung, modal or not, the
list at 0 px or 1 px: a 220 px swipe up scrolls it 429 to 438 px on every branch, with a
`pointercancel`), and `drawer2` (atlas's drawer at `90dvh`: two swipes up take the list to 429 and
858 px, a 150 px wheel and a swipe to 579, a swipe down to 150; the rung stays 0.9, where on rel
the first swipe moves it to 1).

### B3. The record

(a) **D15's hold.** RELEASE-TRAIN's D15 holds `detents.patch`, of which the hand-over is the
re-cut, until atlas's (d) ("the list does not follow a finger" after a mouse wheel) is rooted. The
lane excludes glass on the drawer's copy: the engine never takes a press on a list that has
scrolled, and a 150 px wheel and then a 220 px finger swipe take the list from 150 to 579 px on
rel, round 2, `h3` and `cure3` alike (`drawer2`). It does not root (d): in atlas's trace the list
stood at 150 px before and after the swipe, and only the trace can say whether 150 px was the
list's whole range. LANDING marks the hand-over **held by D15**, names how the hold is met (atlas
reads `scrollHeight - clientHeight` in its trace; or the owner rules the exclusion enough), and
where the row goes on each answer. SITES' atlas note asks for that read, to be sent now.

(b) **SITES without the hand-over.** The Home Assistant and value.js notes each have a version for
an 11.2.1 that carries the swipe change and one for an 11.2.1 that does not. The atlas note is
rewritten to go now, before 11.2.1: it asks for the trace read and names the swipe change as the
change waiting on it, so it holds whichever way the hold ends.

### The critic's notes

1. **The hand-over's listener.** Named in LANDING: on `cure3` every detented sheet binds one
   non-passive `touchmove` (counted from `addEventListener`, both engines: `wheel` group, the
   modal bottom sheet reads no wheel listener and one active `touchmove`; rel binds none). A
   finger scroll that starts in a detented sheet now waits on the page's thread for its first
   `touchmove`. The listener has to be in place before the touch starts, since the browser decides
   at the touch's start whether its moves can be cancelled, so it cannot be bound only while a
   press is armed. Headless Chromium cannot show the cost (the critic's `block` cells, round 2).
   The Home Assistant note asks for a scroll in a full-height sheet on a busy page, and LANDING's
   iPhone read carries it.
2. **The tween law** stands as LANDING names it.
3. **The release checkout.** This round ran only `rev-parse`, `log` and `ls-remote` there.

### The units, and the critic's file under happy-dom

`sheet-handover.test.ts` has 18 cells: round 2's 13, the cap cells turned to a cap in pixels, in
`calc()` and in a percentage, and three mouse cells (`diag`, `rev`, and the cap that waits and then
drags down). happy-dom lays nothing out, so the file's host stands in for the box: it reports the
size the engine sets on it, under the size a cell's cap would hold it to. On rel 8 fail; on round
2's cut 5 (the `calc()` and 95% caps and the three mouse cells); on `h3` and `cure3` none.

The critic's `k-attack2.test.ts`, run as it is, passes 2 of its 4 cells on `h3` and `cure3`: the
95% cap and the 8-across mouse cell fail, because without the stand-in every box in happy-dom
reads 0 px, so the engine reads no room to grow; its `calc()` cell passes for that same reason. A
copy with only the stand-in added (`tools/r3/k-attack2-laid.test.ts`) passes 4 of 4 on `h3` and
`cure3`, and on round 2's cut fails the same 4 cells as the original. The browser cells above are
the engine's witnesses in both engines (`readings/r3/units.log`).

## The four rows as they stand

| row | patch | source | units, rel then the row |
| --- | --- | --- | --- |
| a modal sheet's wheel listener | `rows/sheet-wheel.patch` (round 1's) | `SheetContent.vue` 4 in, 2 out | 2 of 10 fail; 10 of 10 |
| an armed press a menu or a drag takes | `rows/armed-ctx.patch` (round 2's) | `detents/use.ts` 18 in | 4 of 8 fail; 8 of 8 |
| the motion-off scrim | `rows/off-scrim.patch` (round 2's) | `ModalOverlay.vue` 2 in, 3 out | 4 of 9 fail; 9 of 9 |
| the hand-over (D15) | `rows/d15-handover.patch` (re-cut) | `detents/use.ts` 58 in, 2 out; `SheetContent.vue` 1 in | 8 of 18 fail; 18 of 18 |

The three ready rows on `cure3` read as in round 2, in both engines: the armed press with the
release eaten and a context menu sent moves the sheet 0 px (rel −150 px, dragging); WebKit's
native image drag 0 px (rel −150); the modal bottom sheet binds no wheel listener and the
non-modal side sheet keeps its one (`c3.json`, `w3b.json`). The off-scrim row's cells were read by
round 2 and its critic on the same patch; `cure3` carries it unchanged and its units pass there.

## The stack on the base

Each row's patch applies alone on rel. The three apply in turn (wheel, armed press, scrim) and
give `three`'s tree, as `cure-without-d15.patch` does (`rel..three` is byte for byte that patch).
The stacked hand-over over them gives `cure3`'s tree, as `cure.patch` does
(`readings/r3/stack.log`: `r3-h3`, `r3-seq4`, `r3-cure`). The plain hand-over patch applies over
the armed press (`r3-hand-armed`) and over the scrim (`r3-hand-off`) but not over the wheel row:
each adds one line, side by side, to `SheetContent`'s attribute object, so over the wheel row it
goes in as `rows/d15-handover-stacked.patch`.

| tree | units (the folders over a built `dist/`) | vue-tsc, source and tests | packed bytes, against `.bundle-ratchet` 3,233,902 |
| --- | --- | --- | --- |
| rel (round 2) | 423 of 423 | clean | 3,233,902 (0) |
| three (round 2) | 436 of 436 | clean | 3,233,449 (−453) |
| `h3` | 441 of 441 | clean, 0 errors | 3,235,017 (+1,115) |
| `cure3` | 454 of 454 | clean, 0 errors | 3,234,564 (+662; the hand-over is +1,115 over the three) |

The three rows land under the ratchet. With the hand-over the ratchet is rebound after a
committed-tree build, as the release does.

## Read, no row

Carried from round 2 (`readings/r2/ROOT.md`, read on the same base), with this round's GPU-lane
reads on rel and `cure3`.

| item | reading | state |
| --- | --- | --- |
| The frost sampler's lead in WebKit, read in paint | Chromium 0 px at every lead (`readings/c4-frost.json`). WebKit (`w3-frost.json`): 0 px at rest; during the open the sampler stands 15 to 30 px above the plate on 9 of 16 shots; during the close the plate's top 2 to 58 px have no sampler under them. Both animations report one `startTime` and `currentTime` at every shot (`w1-reads.json`), so the gap is in WebKit's composited frames | routed: Safari's size is the owner's look; the root, where WebKit's layers part, a later round's. The 11.2.1 notes say nothing about it |
| G-MB128-2, a finger tap on a modal's scrim | closes the modal bottom sheet and the Dialog at 390 in Chromium and WebKit (`c1-reads.json`, `w1-reads.json`) | closed in glass; the iPhone settles it for atlas |
| G-CH-3, a field above the iOS keyboard | the tap holds the rung and focuses the field, in the viewport, at both rungs, both engines (`c6-field.json`, `w4-field.json`) | routed: the keyboard is the iPhone's |
| Home Assistant's WebKit reading at 390 | its bottom opaque sheet ([0.55, 1]): first frame 15 ms after the open, at rest by 399 ms, the scrim to 0.52, no frame over 20 ms; dragged by its head to full and let go, rests there; Escape: gone 420 ms after (`w1-reads.json`) | read, to Home Assistant (SITES) |
| O-434 G-1, a Select in a Sheet and in a Popover | the phone sheet form holds on every frame on a pick, the chosen item, Escape and a press outside, both engines | closed |
| CLASSIFY row 39, the foot dock | a phone Select's sheet covers a dock on the viewport's foot (both engines) | closed as built; seating the listbox on a foot dock is the dock lane's question |
| O-216 | the gripless side sheet (`3c703c282`) is on neither `release/11.2.0` nor `origin/master`, only on the carousel integration branches | closed for 11.2.1; it travels with that merge, and a Firefox look is the owner's |
| Row 228, a sheet in flow | the four sheets are `fixed` and inside the viewport at 390 and 1440 (`smoke.json`) | met |
| O-137, the peek floor | 171 px at 390, 206.9 px at 1440 | met |
| Row 187, the 390 stub and width | the plain bottom sheet's close keeps 844 by 390 on every frame, gone at 247 ms (Chromium) and 264 ms (WebKit); the right sheet keeps 292.5 px | closed |
| Row 182, a spring's clock at mount | at 4x the plain right sheet and the detented sheet open with 0 px past rest | the sheet's half closed; the dock's tap-outside cell to the dock lane |
| Row 169, a Slider drag on the GPU lane | round 3 (`readings/r3/g-gpu.json`), ANGLE on Metal, 4x: 1 of 276 frames over 33 ms on rel and 1 of 267 on `cure3`, the press frame (58.1 and 50.1 ms); round 1: the paints during the drag are the thumb, the range and their rectangle (`c5-paints.json`) | met |
| Row 180, the side sheet's open | round 3, GPU lane, 4x: one frame over 33 ms on each (58.9 ms on rel, 34.2 on `cure3`); at rest at 442 and 414 ms. Still the script spring, not the compositor | booked: a build of its own (the plain sheet's slide onto the compositor) |
| Row 77, the side sheet without GPU raster | the plain right sheet repaints the plate, the sampler and the document on every frame of its open (38, 36, 39; 1,344 raster tasks); the detented right sheet, whose slide is on the compositor, 20, 2, 20 (503) (`c5-paints.json`) | named; the cure is row 180's |
| O-405, a scroll inside an open phone sheet | round 3, GPU lane, 4x, a 400 px touch scroll at the top rung, where a finger's swipe on the body is the list's on every branch: 0 frames over 33 ms on rel and on `cure3` (longest 18.3 and 10.3 ms); the list 396 and 401 px | read; the phone's feel, and a scroll on a busy page, are the owner's |
| The halo's cost | round 3, GPU lane, 4x, the detented open and close: the glass plate one frame over 33 ms on rel (49.7) and on `cure3` (41.2); the opaque plate none on rel (31.8) and one on `cure3` (48.7), one run each | closed; one long frame in a run, as round 2 read on both branches |
| W7 (a) | the plain sheet's exit is 0.6 of its entrance (Chromium in 418 to 438 ms, out 242 to 244; WebKit 414 to 431, 261 to 263); the detented close rides the open's register (in 389, out 423; WebKit 415, 446) | routed: the owner's ruling on the detented close |
| W7 (b) | the props it names are gone; under motion off the slide's spring still runs, read by nothing | booked: a later patch |
| W7 (c) | the motion-off scrim | the off-scrim row, at `ModalOverlay` |
| W7 (d) | no `springPreset` or `stage` prop remains to witness; the demo carries one instance a page; the WebKit half is this lane's cells | closed; the Safari pass is the owner's |
| G-R2-1 | one Escape, one surface: GlassDock's own keydown | the dock lane |
| O-349, O-353, O-361, O-363, O-441 | their sheet parts are the rows and reads above; the flick halves of O-353 (8) do not reproduce on rel or the cure (round 1, `c3-flick3.json`, `c6-field.json`) | as the rows |

## Machine notes

No guard refusal, and no two of my heavy runs overlapped. The first WebKit run was queued at
04:12 under `--exclusive webkit`, took the lock at 04:16:54 and ran to 04:19:20
(`readings/r3/webkit.log`); after the mouse-under-a-cap change, the second ran 04:24:12 to 04:25:36
(`webkit-2.log`). Chromium (the headless shell) ran after them, to 04:30:59 (`chromium.log`). The
GPU lane was one run, 04:33:35 to 04:34:01 (`gpu.log`): Chrome for Testing (channel `chromium`)
with ANGLE on Metal, round 2's probe (`tools/r2/probe.mjs`, whose header cites the need: rows 169
and 180, O-405 and the halo are frame-time claims and the headless shell renders frames in
software) on round 3's pages, under `--cpu-cores 0`. The builds, units, packs and vue-tsc ran
through the guard, two workers (`build.log`, `units.log`, `heavy.log`). No cell logged a page
error.

The trees are not deleted. The permission check refused the removal of `trees/k2` (29M) and
`trees/k2-dist` (13M) at about 04:05, the critic's trees, which this round then reused; I did not
work around it, and no line is written in `~/.dev-logs/disk-reclaim/DELETED.tsv` for them. Their
readings are taken; `critic/r2/setup.sh`, `tools/r3/start.sh`, `stack.sh` and `build.sh` remake
them. `trees/k2` is on `rel`, clean. No server or browser of mine is left running.
