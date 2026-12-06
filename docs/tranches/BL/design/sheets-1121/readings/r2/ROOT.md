# Sheets for 11.2.1: round 2, the build

Seat: claude-opus-5-5, 2026-12-06, from 02:56. Base: `release/11.2.0` at
`24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5), read at the start from the release
checkout, its `origin` ref and `ls-remote` (`readings/r2/setup.log`): the same commit as round 1,
no `v11.2.0` tag, the dwell fold not landed. Read again at the end (LANDING).

The tree is `trees/s2`, a `git archive` of that commit without `docs/`, its own git root,
`node_modules` a link to the main checkout (`tools/r2/setup.sh`). Its branches:

| branch | tree | what it is |
| --- | --- | --- |
| `rel` | `6b9a985c7079` | the base (round 1's rel) |
| `wheel` | `8ceaf2a7b3d6` | rel with the wheel row (round 1's, unchanged) |
| `armed1`, `h1`, `o1` | `23c01bdc8c46`, `1688a3810154`, `c246d1c646ab` | round 1's armed-press, hand-over and motion-off rows (`rows/r1/`), kept for the red-on-the-old-cut reads |
| `armed` | `30afc3912dfb` | rel with the armed-press row, re-cut |
| `offscrim` | `f562f4b3172a` | rel with the motion-off scrim row, re-cut at `ModalOverlay` |
| `handover` | `6305fd55a52a` | rel with the hand-over row (D15), re-cut |
| `three` | `16768dae18f1` | rel with wheel, armed, offscrim (`cure-without-d15.patch`) |
| `cure` | `6cec8caf5ce5` | three with the hand-over (`cure.patch`) |

The page is the critic's round-1 page (`tools/r2/app/Page.vue`, which adds motion off to the
Dialog and a header strip of plain chips); the probe is round 1's with the critic's cells
added (`tools/r2/probe.mjs`). One browser a run, a context a cell, both closed in a `finally`,
the server stopped on exit. Chromium is Playwright's headless shell except on the GPU lane;
WebKit is Playwright WebKit under the guard's exclusive lock. Unit cells run from the row's
branch over each source branch (`tools/r2/cells.sh`).

## The critic's six, and the cure of each

### B1. The motion-off scrim, at its root

`ModalOverlay` turned a null alpha into the `sheet-animate` keyframe. Null comes from its two
callers only under motion off (`DialogContent` and `SheetContent`, each `live ? ... : null`),
where the plate stands and goes at once, so the keyframe left the scrim fading after a Dialog
or a sheet had gone. The line is deleted, and the prop's comment says what null means now. The
round-1 change to `SheetContent` is gone.

`rows/off-scrim.patch`: `ModalOverlay.vue`, 2 lines in, 3 out (one line of code, two of
comment). `ModalOverlay.test.ts`: the null cell, which pinned the keyframe, is turned, and three
cells mount a Dialog, a side sheet and a detented sheet with motion off.

| witness | rel | round 1's cut (`o1`) | the re-cut and the cure |
| --- | --- | --- | --- |
| units, `ModalOverlay.test.ts` (9 cells; 4 new or turned) | 4 fail | 4 fail | 9 of 9 |
| Chromium 390, frames that still show the scrim after the host closes: a Dialog, the detented sheet, the plain right sheet, each in light and dark | 24, 24 and 25, the last at 193 to 202 ms | the Dialog 24 (194 to 199 ms); the sheets 0 | 0 in all six |
| WebKit 390, the same | 12 to 13, the last at 196 to 209 ms | the Dialog 13 (211 to 213 ms); the sheets 0 | 0 in all six |
| Chromium 390, the host opens each with motion off: frames before the scrim stands whole | 55 to 64, to 525 to 537 ms | the Dialog 62 (to 527 ms); the sheets 0 | 0: whole on its first frame |
| WebKit 390, the same (rel and the re-cut) | 32, to 527 to 533 ms | | 0 |

`readings/r2/cells-rows.log`, `c-off.json`, `w-off.json`, `w-offopen.json`. The plate reads 0
frames after the close on every branch.

### B2 and B3. The hand-over decides once the press has moved, and leaves the grip and header alone

Round 1 read the first move that differed from the press, so a move one pixel across gave the
press away, and it took every grip and header press at once, so it cancelled a header strip's
sideways pan. The re-cut reads a body press where it first leaves the slop (6 px, the drag's own)
on either axis: mostly across, it is let go; along, it is the sheet's toward dismissal, and
toward expansion while the box can still grow (B5 below). A press on the grip or the header
takes the base's path untouched: it drags once it moves 6 px along the axis, and its touchmoves
are left to the stylesheet, which already holds the vertical pan there (`touch-action: none`, and
`pan-x` inside the header). The non-passive `touchmove` cancels only while a body press the
sheet has taken is dragging.

| witness | rel | round 1's cut (`h1`) | the re-cut (`handover`) and the cure |
| --- | --- | --- | --- |
| units, `sheet-handover.test.ts` (13 cells) | 5 fail (the row's own) | 9 fail: the critic's six lean cells, the two header cells, the cap (B5) | 13 of 13 |
| mouse, the middle rung, a first move 1 px across, then 120 px up (Chromium and WebKit) | drags (held 217.61), rests at the top rung (84.41) | no drag; stays at 337.61 | drags (held 217.61), rests at 84.41 |
| the same, 120 px down | drags (457.61), rests at the low rung (590.81) | stays at 337.61 | drags (457.61), rests at 590.81 |
| the same two, straight | as above | drags and rests as rel does | as above |
| finger (CDP, stamped), 1 px across, then 220 px up (Chromium) | the box runs to 83.72, rests at 84.41; the list stays 0 | the box never moves; the list 0 | the box runs to 80.03 (80.13 on `handover`), rests at 84.41; the list 0 |
| finger, 1 px across, then 220 px down | rests at 590.81 | the box never moves | the box runs to 844: closed (note 5) |
| finger, a header strip of plain chips (852 px of overflow) swiped 150 px sideways (Chromium) | the strip scrolls 273 px | 0 px | 273 px |
| mouse, the body at the top rung moved 120 px up (Chromium and WebKit) | arms and drags, pinned at the rung | no drag | no drag |

`readings/r2/cells-handover.log`, `c-lean.json`, `w-lean.json`.

### B4. No new public member

`onTouchmove` is on `SheetSlideReturn`, the engine as `SheetContent` runs it, which the package
does not export. `UseSheetDetentsReturn` and `useSheetDetents` (the `./sheet` subpath) are as on
the base: `git diff rel cure` touches neither. `sheet-floor-reopen.test.ts`, which stands in for
`useSheetSlide`, gains the member, as in round 1.

### B5. atlas's drawer needs no change

The drawer lives in atlas's `src/filter/ui/FilterPanel.vue`, on atlas's working branches, not on
its `origin/master` (2026-07-16): `u/lv-atlas` (2026-12-02, `d581ebb`) and the lanes after it, to
`u/o45-atlas` (2026-12-05, `b5fbdd4`). It is `:modal="false"`, detents `[0.9, 1]` seated at 0.9 on
every open, the plate capped at `max-block-size: 90dvh` below 768 px. The page's `drawer` scene
matches it.

On the drawer the box at 0.9 already stands at its cap, so the top rung can never show. The
re-cut reads that: toward expansion a body press is the sheet's only while the box is below the
top rung and below the cap its site sets (the computed `max-height`, or `max-width` on a side
sheet, read once at the decision). Glass's own detented sheet caps its plate at
`100dvh - env(safe-area-inset-top)`, so on a phone with an inset a rung above that cap reads the
same way. Home Assistant's phone sheet caps its full rung below its header
(`calc(100dvh - var(--chrome-room) - var(--keyboard, 0px))`); at its lower rest the box is below
the cap, so a swipe up raises it.

| witness | rel | `h1` | the re-cut and the cure |
| --- | --- | --- | --- |
| units: rising under a cap the site sets at its rung | drags | drags | the list's: no drag, its pan goes through |
| finger (Chromium), the first 220 px swipe up on the drawer's list after the open | the list scrolls 429 px; the box stays at 84.41 | the list 0; the box stays | the list 438 px (`handover`), 429 (cure); the box stays |
| the second swipe | the list 831 | 429 | 867, 831 |
| a 150 px wheel on the list, then a 220 px finger swipe up | 150 to 579 px | 150 to 579 | 150 to 579 |
| mouse, the list pressed and moved 120 px up (Chromium and WebKit) | drags; the rung goes from 0.9 to 1 and nothing moves on screen | the same | no drag; the rung stays 0.9 |

`readings/r2/c-hand.json` (`atlasd`, `drawermouse`), `w-drawer.json`. On the drawer the wheel and
then the swipe scroll the list on every branch (atlas's (d), round 1's reading, holds: the
sheet never takes a press on a list that has been scrolled).

### B6. SITES

Rewritten to what lands (SITES.md): atlas is told its drawer is unchanged, Home Assistant and
value.js are told what 11.2.1 carries, and the motion-off line names the Dialog and the sheet.

### The critic's notes

1. **The tween law and motion off.** The row deletes the scrim's fade under `motion="off"` and
   leaves a cut, where the plate already cuts. LANDING names this as the owner's ruling: the row
   makes the two agree as a cut, which is what `motion="off"` asks of the plate; the other reading
   is one short fade for both, as reduced motion has. No consumer sets `motion="off"` on a sheet or
   a Dialog on its `origin/master` (value.js and fourier set it on a status chip and a dot).
2. **The armed press on Android.** The listeners are now bound only for a mouse or a pen
   (`startDrag` returns before binding them when the press's `pointerType` is `"touch"`). A
   finger's press that a menu or a drag takes ends on its
   `pointercancel`; one a long press's menu leaves, as on the grip, keeps its release and its drag.
   Two new cells (a finger's press through a context menu, through a native drag) pass on the
   re-cut and fail on round 1's (`readings/r2/cells-rows.log`).
3. **W7 (b)** is booked, not closed: the slide's spring still runs under motion off, read by
   nothing (LANDING, routed).
4. **O-216**: the gripless side sheet (`3c703c282`) is on neither `release/11.2.0` nor
   `origin/master`, only on the carousel integration branches. Closed for 11.2.1; it travels with
   that merge.
5. **A finger swipe down from the middle rung** can close the sheet on the cure where rel set it
   on the low rung: no `pointercancel` cuts the stream now, so the throw reads the finger's speed.
   It goes into the iPhone read.
6. **The frost split** stays routed, and the 11.2.1 notes say nothing about the sampler.

## The four rows as they stand

| row | patch | source | units, rel then the row |
| --- | --- | --- | --- |
| a modal sheet's wheel listener | `rows/sheet-wheel.patch` (round 1's) | `SheetContent.vue` 4 in, 2 out | 2 of 10 fail; 10 of 10 |
| an armed press a menu or a drag takes | `rows/armed-ctx.patch` | `detents/use.ts` 18 in | 4 of 8 fail; 8 of 8 (round 1's cut: 2 fail) |
| the motion-off scrim | `rows/off-scrim.patch` | `ModalOverlay.vue` 2 in, 3 out | 4 of 9 fail; 9 of 9 (round 1's: 4 fail) |
| the hand-over (D15) | `rows/d15-handover.patch` | `detents/use.ts` 42 in, 2 out; `SheetContent.vue` 1 in | 5 of 13 fail; 13 of 13 (round 1's: 9 fail) |

`readings/r2/cells-rows.log`, `cells-handover.log`.

The browser witnesses of the two rows round 1 cut and this round keeps, and of the hand-over's
own defect (Chromium is the headless shell; `readings/r2/c-*.json`, `w-*.json`):

| row | witness | rel | the row and the cure |
| --- | --- | --- | --- |
| wheel | listeners on the content at 1440, counted from `addEventListener` (both engines) and by CDP (Chromium) | 1 active on each of the three sheets | 0 on the modal bottom sheet and the modal plain right sheet; the non-modal right sheet keeps its 1 |
| wheel | a wheel on the head, then on the body (both engines) | page 0 px, list 200 px | page 0 px, list 200 px |
| armed press | the release eaten by the page, a context menu or a native drag sent, the mouse moved 150 px up with no button (both engines) | the sheet follows: −150 px, dragging | 0 px, not dragging |
| armed press | WebKit, the body's image dragged natively (no `pointercancel`) | −150 px, dragging | 0 px |
| armed press | Chromium, the same image (Chromium sends `pointercancel`); a real Control-press (both) | 0 px | 0 px |
| hand-over | finger, a 180 px flick up on the body from the middle rung, 6 moves 10 ms apart | at the lift the box is at 85.64, 72 px ahead of the finger (157.61); the list has scrolled 165 px and runs to 840 | the box is under the finger (157.61) at the lift; the list stays 0; the box coasts to the top rung |
| hand-over | the same, down | at the lift the box is at 750.77, 233 px below the finger (517.61); closes | under the finger (517.61); closes |
| hand-over | the same two flicks on the head | under the finger (157.61, 517.61) | the same |

The finger's touch half in WebKit is the iPhone's to read: Playwright WebKit cannot move a finger.
The armed press's finger case (Android's long-press menu) is a unit read only: headless Chromium
sends no `contextmenu` for a CDP long press.

## The stack on the base

Each row's patch applies alone on rel; the three ready rows apply in turn (wheel, armed press,
scrim) and give `three`'s tree, as `cure-without-d15.patch` does; the hand-over's stacked patch
over them gives the cure's tree, as `cure.patch` does (`readings/r2/seq.log`). The plain
hand-over patch applies over the armed press but not over the wheel row: each adds one line, side
by side, to `SheetContent`'s attribute object, so over the three it goes in as
`rows/d15-handover-stacked.patch`.

The build, the units and vue-tsc on each tree (`readings/r2/heavy-rel.log`, `heavy.log`; the
sheet, dialog, `_shared` and select folders, the slider files and `public-surface.spec.ts` over
a built `dist/`):

| tree | units | vue-tsc, source and tests | packed bytes, against `.bundle-ratchet` 3,233,902 |
| --- | --- | --- | --- |
| rel | 423 of 423 | clean, 0 errors | 3,233,902 (0) |
| three | 436 of 436 | clean | 3,233,449 (−453) |
| cure | 449 of 449 | clean | 3,234,383 (+481; the hand-over is +934 over the three) |

The three rows land under the ratchet. With the hand-over the ratchet is rebound, after a
committed-tree build, as the release does.

## Read, no row

Carried from round 1, read on the same base (`24cb192d1`; its readings are in `readings/`), with
this round's GPU-lane reads on rel and the cure and its changes marked.

| item | reading | state |
| --- | --- | --- |
| The frost sampler's lead in WebKit, read in paint | Chromium: 0 px at every lead (`readings/c4-frost.json`). WebKit (`w3-frost.json`): at rest 0 px; during the open the sampler stands 15 to 30 px above the plate on 9 of 16 shots; during the close the plate's top 2 to 58 px have no sampler under them. Both animations report one `startTime` and `currentTime` at every shot (`w1-reads.json`), so the gap is in WebKit's composited frames | routed: Safari's size is the owner's look; the root, where WebKit's layers part, is the next round's. The 11.2.1 notes say nothing about it |
| G-MB128-2, a finger tap on a modal's scrim | closes the modal bottom sheet and the Dialog at 390 in Chromium and WebKit (`c1-reads.json`, `w1-reads.json`) | closed in glass; the iPhone settles it for atlas |
| G-CH-3, a field above the iOS keyboard | the tap holds the rung and focuses the field, in the viewport, at both rungs, both engines (`c6-field.json`, `w4-field.json`) | routed: the keyboard is the iPhone's |
| Home Assistant's WebKit reading at 390 | its bottom opaque sheet ([0.55, 1]): first frame 15 ms after the open, at rest by 399 ms, the scrim to 0.52, no frame over 20 ms; dragged by its head to full and let go, rests there; Escape: gone 420 ms after (`w1-reads.json`) | read, to Home Assistant (SITES) |
| O-434 G-1, a Select in a Sheet and in a Popover | the phone sheet form holds on every frame on a pick, the chosen item, Escape and a press outside, both engines | closed |
| CLASSIFY row 39, the foot dock | a phone Select's sheet covers a dock on the viewport's foot (both engines) | closed as built; seating the listbox on a foot dock is the dock lane's question |
| O-216 | see note 4 | closed for 11.2.1 |
| Row 228, a sheet in flow | the four sheets are `fixed` and inside the viewport at 390 and 1440 (`smoke.json`) | met |
| O-137, the peek floor | 171 px at 390, 206.9 px at 1440 | met |
| Row 187, the 390 stub and width | the plain bottom sheet's close keeps 844 by 390 on every frame, gone at 247 ms (Chromium) and 264 ms (WebKit); the right sheet keeps 292.5 px | closed |
| Row 182, a spring's clock at mount | at 4x the plain right sheet and the detented sheet open with 0 px past rest | the sheet's half closed; the dock's tap-outside cell to the dock lane |
| Row 169, a Slider drag on the GPU lane | GPU lane (ANGLE on Metal, M5 Max), 4x: 1 of 268 frames over 33 ms on rel and 1 of 257 on the cure, the press frame (58.3 and 50.6 ms) (`readings/r2/g-gpu.json`); what paints during the drag is the thumb, the range and their rectangle in the root layer (round 1, `c5-paints.json`) | met |
| Row 180, the side sheet's open | GPU lane, 4x: the open's one long frame is its mount frame (59.6 ms on rel, 41 ms on the cure); at rest at 437 and 425 ms. It is still the script spring, not the compositor | booked: a build of its own (the plain sheet's slide onto the compositor) |
| Row 77, the side sheet without GPU raster | the plain right sheet repaints the plate, the sampler and the document on every frame of its open (38, 36, 39; 1,344 raster tasks); the detented right sheet, whose slide is on the compositor, 20, 2, 20 (503) (`c5-paints.json`) | named; the cure is row 180's |
| O-405, a scroll inside an open phone sheet | GPU lane, 4x, a 400 px touch scroll at the top rung, where a swipe on the body is the list's: 0 frames over 33 ms on rel and on the cure (longest 18.3 and 17.1 ms); the list 397 and 402 px | read; the phone's feel is the owner's |
| The halo's cost | GPU lane, 4x, the detented open and close with the glass plate and with the opaque one: one frame over 33 ms in each, the mount frame (41.2 to 43.2 ms), on rel and the cure | closed |
| W7 (a) | the plain sheet's exit is 0.6 of its entrance (Chromium in 418 to 438 ms, out 242 to 244; WebKit 414 to 431, 261 to 263); the detented close rides the open's register (in 389, out 423; WebKit 415, 446) | routed: the owner's ruling on the detented close |
| W7 (b) | the props it names are gone; under motion off the slide's spring still runs, read by nothing | **booked** (round 2): a later patch |
| W7 (c) | the motion-off scrim | the off-scrim row, now at `ModalOverlay` |
| W7 (d) | no `springPreset` or `stage` prop remains to witness; the demo carries one instance a page; the WebKit half is this lane's cells | closed; the Safari pass is the owner's |
| G-R2-1 | one Escape, one surface: GlassDock's own keydown | the dock lane |
| O-349, O-353, O-361, O-363, O-441 | their sheet parts are the rows and reads above; the flick halves of O-353 (8) do not reproduce on rel or the cure (round 1, `c3-flick3.json`, `c6-field.json`) | as the rows |

## Machine notes

No guard refusal, and no two of my heavy runs overlapped. The first WebKit run, queued at about
03:09 under `--exclusive webkit`, waited on another lane's WebKit run and ran from 03:13:02 to
03:15:24 (`readings/r2/webkit.log`); the second ran from 03:16:54 to 03:17:15 (`webkit-2.log`).
Chromium (the headless shell) ran after them, 03:17:29 to 03:22:27 (`chromium.log`). The GPU lane
was one run, 03:23:09 to 03:23:36 (`gpu.log`): Chrome for Testing (channel `chromium`) with ANGLE
on Metal, the need cited in `tools/r2/probe.mjs`'s header (rows 169 and 180, O-405 and the halo
are frame-time claims, and the headless shell renders frames in software), under
`--cpu-cores 0`. The builds, units and vue-tsc ran through the guard, two workers (`build.log`,
`cells-*.log`, `heavy.log`, `heavy-rel.log`). No cell logged a page error.

One step outside the brief's read-only list for the release checkout: at 03:27 I ran
`git fetch origin release/11.2.0` in `~/Programming/.glass-release-1120` to re-read the head. It
moved no ref (the local and remote heads were `24cb192d1` before and after), and nothing else was
run there.

My trees (`trees/s2`, 29M, and `trees/s2-dist`, 30M) were deleted at 03:30 with lines in
`~/.dev-logs/disk-reclaim/DELETED.tsv`; `trees/` is removed. No server or browser of mine is left
running.
