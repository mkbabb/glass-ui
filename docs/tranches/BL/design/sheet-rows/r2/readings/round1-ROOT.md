# The sheet rows for 11.2.0: a control in the header, the wheel, the close

Model: claude-opus-5-5 (Opus), the sheet-rows lane's build seat, round 1, on 2026-12-03 from
06:06, at the orchestrator's brief of 05:58. Three rows atlas filed against glass's Sheet are
cured here as patches over 11.2.0's release branch:

- **G-HS-3.** A control in a detented sheet's header never takes a press.
- **G-HF-SCROLL-1.** A wheel on a sheet that nothing in the sheet can scroll goes on to the
  page behind it.
- **MB-08.** The detented sheet's close shrinks the box before it slides off; the ask is "the
  box leaves whole, by a slide at a fixed size". phone-scroll's `slide.patch` (sha256
  `f2b57944…ee09`) is that slide, cut for 11.1.1's tree; here it is re-cut over this base.

All three are fixes: no name is added to or removed from the package, and no prop, slot or
event changes. Nothing is committed in the repo. The patches are files in this folder;
LANDING.md says how they land.

Where each row stands after this round:

- **G-HS-3** holds: a header control takes its press by mouse in Chromium and WebKit and by
  touch in Chromium, and the grip and the bare header still drag.
- **G-HF-SCROLL-1** holds: the page moves 0 px under a wheel at 1440 and a swipe at 390 on
  every part of every sheet shape read, in both engines; a list, one inside an open shadow
  root too, keeps its scroll to its ends; the page beside keeps its wheel; nothing is held
  after the close.
- **MB-08** is re-cut and slides in both engines, with one item open: in WebKit the exits
  gate's press at open plus 120 ms reds on the cure in 2 of 3 turns, green on the base in 3 of
  3. Atlas's 400 ms route-wait cap is outrun by the slide's longer leave; SITES.md asks atlas to
  raise it.

The first part of this round, before the rows, cured phone-register's round 3 items in that
lane's records (its ROOT.md, "Round 4"); its `cure.patch` as it stands is part of this base.

## The base

`release/11.2.0` at `d515ec44b` (11.2.0-rc.3), its log read at 06:06: the merge of 11.1.4 has
not landed. The tree is `trees/sr`, a git root of its own:

| commit | what |
|---|---|
| `e3c7e04` | a `git archive` of `d515ec44b` |
| `4c507cd` | repin-leave's `landing.patch` (sha256 `4e1fb13f2041653a298fa7aa4fe21a07a6cdcae69e0284b9f680bfd7d33e5151`) |
| `c1a4863` | phone-register's `cure.patch`, round 4 (sha256 `ae79b66d2487f8914a8d0a98f6cbf6532ab7c3e8be1fa20e47b5d4c6ff655cdf`): the base |
| `5a09a37` | G-HS-3 alone on the base (branch `hs3`) |
| `40b9a0a` | G-HF-SCROLL-1 alone on the base (branch `wheel`) |
| `17dc435` | MB-08 alone on the base (branch `mb08`) |
| `8df73f7` | the three in order (branch `cure`: `7e61b1c`, `515b9cd`, `8df73f7`); its tree `eed2cdf5…` |
| `41a9669` | the cure before the wheel row's walk was cut again (branch `cure0`; G-HF-SCROLL-1's first cut was `f6d349a`), kept for its readings |

Which build each reading used: the head cells, the first wheel and swipe cells, the close film
and the leave cells (both engines) were read with the cure at `41a9669` (and `wheel` at
`f6d349a`). From there to `8df73f7` only the wheel walk in `SheetContent.vue` and its unit
file change, so `use.ts`, `travel.ts`, `styles.css` and `ModalScrim.vue` are the same, and
those readings stand for the cure. The second and third wheel reads and the let-go reads were
built at commits whose `src` is the cure's to the byte (`6afebcc` for the cure, `a2f6252` for
`wheel`; their tests differ from the final commits' by two lines of `sheet-wheel.test.ts`).
The gate ran on the branches as they stand.

The patches (each `git diff` from the base, `git apply --check` clean on it):

| patch | files | bytes | sha256 |
|---|---|---|---|
| `rows/g-hs-3.patch` | `sheet/detents/use.ts`, `sheet-detents.test.ts` | 5,240 | `21501a5b32c941b64231553c5667663b95c1bf826150e4d5d1b175ecca9ad3b3` |
| `rows/g-hf-scroll-1.patch` | `sheet/SheetContent.vue`, `sheet-wheel.test.ts` (new) | 8,391 | `146a0be2647423aa5e0258ea3ac3ddfd366eca033d1cd55f184b575710d774fb` |
| `rows/mb-08.patch` | 5 in `src` (`dialog/ModalScrim.vue`, `sheet/SheetContent.vue`, `sheet/detents/travel.ts` (new), `sheet/detents/use.ts`, `sheet/styles.css`) and 5 tests | 75,561 | `d99af1e431f33825873eaa8d4bdfe7a664697ec18a68625ff7b120c52d4d76b3` |
| `cure.patch` | the three, 12 files | 88,216 | `45d4b7a8cacc6416492e98f6627652d55e44d479da0de03d0ccf0dab8ab67038` |

G-HS-3 and MB-08 share a hunk: both change `onPointerdown` in `detents/use.ts` (base lines 268
to 274), so either applies alone and the second needs a three-way apply. LANDING.md has the
detail.

## G-HS-3: a control in the header keeps its press

### The cause

`detents/use.ts` on the base. The detent engine binds `onPointerdown` on the sheet root
(line 265). It returns early for a press on a control (`INTERACTIVE`, line 88: `button`,
`a[href]`, the form fields, a slider, an option) unless that control lies inside a drag handle
(`DRAG_HANDLES`, line 91: the grip and the `DialogHeader`):

```ts
if (from.closest(INTERACTIVE) && !from.closest(DRAG_HANDLES)) return;
```

The exemption is meant for the grip, which is itself a `role="slider"`, but it covers every
control in the header too. So a press on a button in the header goes on to start a drag, and
line 285 takes pointer capture on the sheet. Under a mouse or a pen, capture sends the
pointerup to the sheet, and the click goes to the sheet too: the button never hears its click.

### Where it bites on the base

By mouse, in both engines; not by touch in Chromium. Chromium dispatches a tap's click to the
element the tap hit, whatever holds the capture, so a finger on Clear pressed it on the base
in every cell. That explains atlas's report: its drawer spec presses Clear N with a mouse.
iOS Safari's tap was not read (no device). The readings are below.

### The cure

A control is the control's wherever it stands, except the grip:

```ts
const GRIP = '[data-slot="sheet-detent-handle"]';
const DRAG_HANDLES = `${GRIP}, [data-slot="dialog-header"]`;
...
if (from.closest(INTERACTIVE) && !from.closest(GRIP)) return;
```

The grip, and the header's bare surface (the title, the description, the padding), still drag
at any scroll. The comment above `INTERACTIVE` now names the header's controls. On the cure
these lines are `use.ts` 98 to 103 and 399.

What it costs: a finger that lands on a header button and moves no longer drags the sheet; it
is the button's press, as everywhere else in the sheet. The rest of the header still drags.

What it does not reach: a control that is not one of `INTERACTIVE`'s elements or roles, such
as a `div` with `role="button"` and its own click, still starts the drag and still loses its
click under a mouse. No consumer has one in a sheet's header.

### Readings

A unit cell in `sheet-detents.test.ts`, "leaves a press on a control in the header to the
control": a detented sheet whose `DialogHeader` holds a title and a button. A press on the
button and on a `span` inside it takes no capture and starts no drag; a press on the title
takes capture and drags; a press on the grip takes capture. It fails on the base (`expected 1
to be +0`, `readings/hs3-unit-red-on-base.log`) and passes on `hs3` and on the cure.

The witness page (`harness/app/Page.vue`, `?s=head`): a modal bottom sheet with detents 0.3,
0.6 and 0.9, at 0.6, holding atlas's Filters head as it stands on atlas's adoption line (its
title and "Clear 2", with no stop on the button's press). The head is either lifted to the
region's first child (`lift`), as phone-register's letter asks atlas to do, or inside the site's
wrapper with the body (`wrap`), as atlas has it today. At 320, 390 and 430 the probe
(`harness/probe.mjs head`) presses Clear, drags the title up 253 px, drags the grip back, and
presses the close. Chromium 149.0.7827.55 by CDP touch and by mouse; WebKit 26.5 by mouse.

| build | Chromium, touch | Chromium, mouse | WebKit, mouse |
|---|---|---|---|
| base | Clear pressed in 6/6 cells | Clear pressed in 0/6 | 0/6 |
| `hs3` | 6/6 | 6/6 | 6/6 |
| cure | 6/6 | 6/6 | 6/6 |

In every cell of every build the title's drag moved the sheet 253.2 px to 0.9, the grip's drag
brought it back to 0.6, the close closed it, and a press on Clear moved the sheet 0 px. The
elements under each press point were Clear, the title, the grip and the close's icon in every
cell, so the presses landed where meant (`readings/sr-chromium.json`, `sr-webkit.json`).

### Not run

- iOS Safari, an iPhone, an iPad, a pen, Firefox, Android Chrome; a finger in WebKit
  (Playwright's WebKit has no touch on macOS).
- Home Assistant's head with Back, keyframes.js's and atlas's own pages: the copy of atlas's
  head stands for them.

## G-HF-SCROLL-1: the sheet keeps its wheel

### The cause

A wheel that nothing under the pointer can scroll goes to the page. Two things held it on the
base, and neither covers a non-modal sheet under a mouse:

- **The root lock.** A modal sheet's scrim holds the root (`dialog/ModalScrim.vue` line 27,
  `useRootScrollLock`), so the page cannot move under a modal sheet at all. A non-modal sheet
  takes the root lock only when it was opened by touch or the pointer is coarse
  (`_shared/overlay/outside.ts` lines 79 to 87). A `:modal="false"` sheet opened with a mouse
  holds nothing.
- **`overscroll-behavior: contain`** on the scrolling region (`sheet/styles.css` line 174 for
  `scroll`, line 261 for the detented body). It stops a scroll chain only at a box that
  scrolls. The crown, the close, the grip, the foot and the plate's padding are not in a
  scroller, so a wheel there goes straight to the page. WebKit honours the property only
  while the box overflows (webkit.org/b/243452), so in WebKit a list that fits passes its
  wheel too.

Atlas's Filters at a desk is such a sheet (a right sheet, `:modal="false"`), and so is its
entity sheet. Atlas read +160 px on the crown at 1440 in both engines, and +260 px in WebKit in
a region that fits.

### The cure

One listener on the sheet's root, `@wheel="keepWheel"` (`SheetContent.vue` on the cure: the
comment at 385, `scrollsBy` at 393, `keepWheel` at 406, the binding at 484). It walks the
event's composed path from the wheel's target to the sheet and lets the wheel be if some box
on the way can scroll by it: a box whose `overflow` on that axis is `auto`, `scroll` or
`overlay` and has room left in the wheel's direction (a right-to-left box counted from its
start). Otherwise it cancels the wheel. A wheel with `ctrl` held, a pinch on a trackpad, is
left to the browser.

The composed path matters. This round's first cut walked `parentElement` up from
`event.target`, as atlas's `containWheel` does. A wheel from inside a component's shadow root
reaches the sheet retargeted to the root's host, so that walk never meets a list inside the
root and cancels the list's own wheel; Home Assistant's tiles are Lit components. The cure was
cut again to walk `composedPath()`. The first cut is kept in the tree as `cure0` and read
beside the cure (below). A closed shadow root hides its nodes from the path, so a list inside
one still loses its wheel; no consumer has one in a sheet.

So a list scrolls to its ends and stops there; a wheel on the crown, the foot, the padding, or
a list that fits does nothing; a wheel beside the sheet is the page's. The listener is on the
sheet's own element, so it goes when the sheet goes, and it never holds the root: nothing is
held once the sheet has gone. It serves every sheet, side or bottom, detented or not, modal or
not; under a modal sheet the root lock already holds the page, and the listener changes
nothing visible there.

What it costs: the listener is not passive, so in Chromium a wheel that starts over the sheet
waits for the main thread before it scrolls a list in it. The walk reads one computed style
per box from the target to the sheet. A wheel that a script inside the sheet answers itself
(a canvas, an editor with its own scroller, `overflow: hidden` moved by script) still reaches
that script first, since the listener is on the root and the event bubbles to it last; only
the page's default scroll is cancelled.

What it does not reach: a swipe. A non-modal sheet opened by a mouse on a touch laptop, then
swiped by a finger, has no lock and no `touchmove` listener; its swipe can still reach the
page there. Read neither way: no touch laptop here. On a phone the sheet is opened by touch,
or the pointer is coarse, and the root lock holds.

### Readings

`tests/components/sheet/sheet-wheel.test.ts` (new): for a sliding side sheet and a detented
bottom sheet, both non-modal, a wheel on the header, the foot and a list that fits is
cancelled; a wheel in a list that can take it is left to the list to its end, and cancelled
there; a pinch and a wheel on the page beside the sheet are left alone. 4 of its first 6 tests
fail on the base (`readings/wheel-unit-red-on-base.log`). A seventh reads a list inside an open
shadow root, to its end. All 8 (each describe's four) pass on the cure, with the sheet's other
unit files: 13 files, 86 tests (`readings/wheel-shadow-unit-cure.log`). The seventh passes on
`cure0` too (`wheel-shadow-unit-cure0.log`): happy-dom neither retargets a composed event nor
follows a slot in its composed path, so no unit cell there tells the two walks apart. A form
with a slotted list failed on both (`*.slot.log`) and was dropped. The browser kind
`sideshadow`, below, is the reading that tells them apart.

The witness page (`?s=wheel&k=<kind>`): a page of 80 lines and one sheet over it, opened by a
mouse on its Open button, at 1440.

- `side`: atlas's Filters at a desk, a right sheet with no detents, the head inside the site's
  wrapper with a list of 40 rows and a foot. `sidem`: the same, modal. `sidefit`: a list of 3.
- `det`: a bottom sheet with detents 0.3, 0.6 and 0.9, with a `DialogHeader`, a body of 30
  rows and a `DialogFooter`. `detm`: modal. `detfit`: a body of 3.
- `scroll`: a right sheet with `scroll`, a `DialogHeader` and 40 rows.

A wheel of 200 px down (and one up on the crown, after the first) on each part: the crown, the
close, the grip, the list at its top, the list scrolled to its end, the foot, the plate's
padding; then beside the sheet; then, once Escape has closed it, where it was. Distances are
the page's scroll.

Chromium 149, three builds:

| part | base, non-modal (`side`, `sidefit`, `det`, `detfit`, `scroll`) | base, modal | `wheel` and cure, all seven kinds |
|---|---|---|---|
| crown, close, grip, foot, padding | +200 (crown up −200) | 0 | 0 |
| a list with room | the list +200, the page 0 | the same | the same |
| a list at its end, or one that fits | 0 | 0 | 0 |
| beside the sheet | +200 | 0 (the root held) | +200 non-modal; 0 modal |
| after the close, where the sheet was | +200 | +200 | +200 |

On `scroll` the crown is inside the scroller, so the wheel there scrolled the region (+200)
in every build, and the close's wheel went to the page on the base. On every build the sheet
had unmounted after the close and the root's `overflow` was back to its own.

WebKit 26.5, the same cells, read the same as Chromium in every cell but one row: on the base
a list that fits passed every wheel to the page (`sidefit` and `detfit`: the list's wheel +200,
up −200, again +200), where Chromium's `overscroll-behavior` held it. That is atlas's +260 in
WebKit. On `wheel` and the cure those cells read 0 (`readings/sr-webkit.json`).

The tables above read the first cut. After the walk was cut again, the page was built at
`base`, `cure0` (the first cut) and the cure, with one kind more, `sideshadow`: `side` with its
40 rows inside the open shadow root of a component (`c-shadow-list`), which scrolls them in a
box inside that root. In Chromium (`readings/sr2-wheel-chromium.json`, and
`sr3-shadow-chromium.json` with the probe reading that box), the cure reads as `cure0`, the page
to the pixel, on all 21 cells of the seven kinds. On `sideshadow`:

| part | base | `cure0` | cure |
|---|---|---|---|
| crown, close, foot, padding | the page +200 (crown up −200) | 0 | 0 |
| the shadow list, at its top | the list +200, the page 0 | the list 0, the page 0 | the list +200, the page 0 |
| the shadow list at its end | 0 | 0 | 0 |
| beside the sheet; after the close | +200; +200 | +200; +200 | +200; +200 |

So the first cut held the list in a component's shadow root still, and the cure lets it scroll
to its end. WebKit read the same (`readings/sr2-wheel-webkit.json`, with the probe reading the
box): on `sideshadow` the base passed the crown, close, foot and padding to the page, `cure0`
held the shadow list still, and the cure let it scroll 200 px with the page at 0; on the other
seven kinds the cure reads as `cure0` cell for cell, and the base's lists that fit again passed
their wheel to the page.

**The swipe at 390.** Chromium by CDP touch, a tap opening the sheet, a 253 px swipe on each
part (`det`, `detm`, `detfit`, `side`, `sidem`, `scroll`): the page moved 0 px in every cell
on the base and on the cure, the root held (`overflow: hidden`) through every swipe, and the
sheet moved as the base moves it (a swipe on the crown, the list at its top, the foot or the
padding raises a detented sheet a rung; a swipe down in a list with room scrolls it). The
first run read a different sheet move on `detfit` in each build (the list's swipe down, and
the padding's swipe up); three runs more of `det` and `detfit` in each build read the same on
both, cell for cell (`readings/swipe-repeat-chromium.json`), so that cell's sheet move varies
by run, not by build.

**WebKit's swipe, by script.** Playwright's WebKit has no touch input on macOS, so at 390 the
probe opens the sheet by a tap and dispatches a swipe's events in the order a phone sends them
(`pointerdown`, `touchstart`, eight `touchmove`s 25 px apart, `touchend`, `pointerup`) on the
crown, the list, the foot and the padding, and reads the root while the finger moves. Synthetic
events scroll nothing, so the reading is the hold: the root was `overflow: hidden` during every
swipe on every part of all six kinds, on the base and on the cure, with no `touchmove` cancelled.
The page cannot move under a sheet a tap opened, in either build, and the wheel cure does not
touch that path.

**After the close.** The let-go read polls the root's `overflow` every 50 ms for 5 s from the
close, and then reads whether the sheet and its scrim are still in the page. In Chromium
(`readings/letgo-chromium.json`: the swipe cells by CDP touch on `det`, `detm` and `sidem`),
on the base and the cure, the root was back to its own at the first read, 800 ms after the
close, and the sheet and the scrim had gone. In WebKit by script order (`letgo-webkit.json`),
`sidem` read the same, but on both builds the detented sheets were still in the page at 5 s,
and the modal one (`detm`) still held the root. That is the script's doing, read from the code
and not run apart: its `pointerdown` carries a pointer id the browser has never seen, so the
detent engine's `setPointerCapture` throws after the drag has begun and before its move and
release listeners are added (base `use.ts` lines 285 to 288, cure 413 to 416), and the drag
never ends; a finger's pointer is live. The close film, opened by a tap and closed by Escape
with no scripted swipe, saw both detented sheets leave in WebKit on both builds. The wheel
cure holds nothing of its own, so it leaves nothing held.

### Not run

- A real trackpad's wheel (inertia, a horizontal pan), Safari's, Firefox's; a touch laptop.
- atlas's pages and its map, keyframes.js's page: the copies stand for them.
- A sheet inside a scrolling container of the site's own (the walk stops at the sheet, so a
  site's scroller outside it is the page's to take).

## MB-08: the close is a slide

### The cause

On the base the detented sheet closes as it did on 11.1.1: the detent scalar runs to 0 on the
spring, and the box is sized by the scalar, so it shrinks to its floor first and then slides
the rest of the way. Atlas read the Filters box go from 760 to 203 px over 220 ms and then
slide off.

### The cure

phone-scroll's `slide.patch` carries the slide: the open and the close move the plate, its
frost sampler and the scrim by `Element.animate` (`detents/travel.ts`) at the size the box
stands at, and the scalar moves the box only under a finger and between rungs. A release
toward 0 only asks the host to close, and the box stays where the finger left it until the
dialog's open state turns false. Without motion, nothing slides (the reduced-motion fade is
kept). The scrim fades on the slide's clock, so the floor that kept the scrim on the base is
gone, with `data-past-edge`.

`rows/mb-08.patch` is `slide.patch` re-cut over this base, keeping its slide. Its `src` lines
are `slide.patch`'s, with these differences, each from what the base already carries:

- **The scrim.** On the base the plate and its halo sit in a `display: contents` root
  (repin-leave's landing form), so the scrim is the root's previous sibling, not the plate's.
  The re-cut's `parts()` reads `plate.parentElement.previousElementSibling`; the comment says
  so.
- **`EXIT_EDGE`.** The landing form let a closing spring go at a scalar of 0.001 (`use.ts`
  base lines 79 to 80 and 199 to 201). A close no longer runs the spring to 0, so the constant
  and its line go with it.
- **The floor.** rc.3 carries phone-scroll's eighth-round floor (`lowerFloor`, its spring and
  its watcher) in a slightly different form from the tree `slide.patch` was cut on. The
  re-cut removes it whole, as `slide.patch` does.
- **`sheet-floor-reopen.test.ts`.** Its reads of `data-past-edge` go, since the attribute
  goes; its dims stand (the law at the lowest rung, 0.28 brought to 0 while open).

Every other `slide.patch` hunk applied as it stands.

Phone-scroll's limit 29 stands: a rung written while the open slide runs ends the slide and
hands the sheet to the script, whose scrim has no floor, so the dim steps on that frame, by up
to 0.153 in Chromium and 0.176 in WebKit on phone-scroll's readings. Home Assistant's phone
sheet writes its rung as its body lays out, so it is the site that shows it. The re-cut does
not change it.

### Readings

**The close, filmed.** The witness page's `det` and `detm` (`?s=wheel`) at 390, opened by a
tap, at 0.6, then Escape: the plate's box on every frame until it has gone
(`harness/probe.mjs close`, two runs a cell).

| build | engine | height at the close | least height on screen | largest one-frame change | last frame on screen | gone |
|---|---|---|---|---|---|---|
| base | Chromium | 506.39 | 171 | 43.75 to 51.48 px | 474 to 482 ms | 481 to 490 ms |
| cure | Chromium | 506.39 | 506.39 | 0 | 491 to 498 ms | 519 to 533 ms |
| base | WebKit | 506.39 | 171 in 3 of 4 runs | 43.94 to 46.11 px | 488 to 506 ms | 502 to 519 ms |
| cure | WebKit | 506.39 | 506.39 | 0 | 477 to 498 ms | 522 to 547 ms |

On the cure the box keeps its 506.39 px on every frame in both engines and leaves by its slide.
On the base the box holds its size for the close's first frames, then shrinks to 171 px (in 12
to 14 frames in Chromium, 9 in WebKit) and slides off at that size. One WebKit run of the
modal base sheet (`detm`, run 1) kept 506.39 px on every frame; the other three base runs in
WebKit and all four in Chromium shrank (`readings/close-chromium.json`, `close-webkit.json`).
The cure's box is gone 30 to 45 ms later than the base's, since the slide carries the whole box
past the edge.

**The leave cells.** repin-leave's critic asked that, once the slide and the landing form
stand on one tree, the detented Sheet's `lf`, `wait`, `kwait`, `reopen` and `early` be read
again in both engines. Its page and probes, unchanged, built at the base and at the cure
(`tools/build-rl.sh`, `tools/run-rl.sh`; `readings/mb08/`), light and dark, normal and reduced
motion, 390 with touch:

- `lf` (`harness/r2/probe.mjs lf dsheet`): one `leave-finished` per close, after the plate's
  last painted frame, with the plate at opacity 0 by then.
- `wait` (`critic6/probe7w.mjs`): atlas's route wait on each surface; `kwait`
  (`harness/r7/probe7k.mjs`): keyframes' wait.
- `reopen` and `early` (`critic7/probe7x.mjs`, `SURF=dsheet`): a reopen 90 ms into the leave,
  then a second close; a close 70 ms after the tap that opens. Green when the reopen takes,
  one keyed event comes after the last painted frame, and both sites' waits resolve after it.

| cell | engine | base | cure |
|---|---|---|---|
| `lf` | Chromium | 16/16; the event 1 to 3 frames after the last painted (8, 7, 1 cells); at normal motion 378 to 398 ms after the close, reduced 244 to 282 | 16/16; 1 or 2 frames after (8, 8); normal 416 to 421 ms, reduced 236 to 270 |
| `wait` | Chromium | 28/28 | 28/28 |
| `kwait` | Chromium | 28/28 | 28/28 |
| `reopen`, `early` | Chromium | 6/8 | 5/8 |
| `lf` | WebKit | 16/16; 1 or 2 frames after (8, 8); normal 393 to 409 ms, reduced 220 to 233 | 16/16; 1 to 3 frames after (8, 7, 1); normal 407 to 425 ms, reduced 219 to 234 |
| `wait` | WebKit | 28/28 | 26/28 |
| `kwait` | WebKit | 28/28 | 28/28 |
| `reopen`, `early` | WebKit | 7/8 | 6/8 |

Every red cell is atlas's cap, not the sheet. Atlas's `whenSurfacesLeft` stops waiting at
`LEAVE_WAIT_CAP_MS`, 400 ms after a tick past the pick (`site-transition.ts` line 92, used at
211), and the probes count a wait that stops before the last painted frame as red. In every
red cell the key was on every leaving frame; in the red `reopen` and `early` cells one keyed
event came after the last painted frame and keyframes' wait resolved on it; and `lf` read the
event after the last painted frame in every cell of both builds.

- On the base, `early` at normal motion, light and dark: the cap fell at 409 ms, the last
  painted frame at 413 and 410, the event at 422 and 418. This is the one frame repin-leave
  read on 11.1.4.
- On the cure, `early` at normal motion, light and dark: the cap at 408 and 409 ms, the last
  painted frame at 451 and 445, the event at 459 and 453. A close during the open now slides
  the whole box from where the open had brought it past the edge, so it paints about 40 ms
  longer than the base's shrink-then-slide.
- On the cure, `reopen` in dark at normal motion: the second close's cap at 408 ms, its last
  painted frame at 412, its event at 421. The light cell's event came at 417, its wait
  resolved on the event at 418.
- In WebKit, on the base, `early` in light at normal motion: the cap at 406 ms, the last
  painted frame at 408, the event at 424.
- In WebKit, on the cure, `early` at normal motion, light and dark: the cap at 408 and 405 ms,
  the last painted frame at 444 and 446, the event at 459 and 463. And atlas's `wait` on the
  detented Sheet closed at rest, at normal motion, light and dark: the cap at 406 ms, the last
  painted frame at 410 and 415. A plain close now paints a frame or two past 400 ms in WebKit.

So with the slide the detented Sheet's leave at normal motion sends its event by 425 ms after a
close at rest and by 463 ms after a close made during the open, in both engines; atlas's cap of
400 ends the second wait about 40 ms before the sheet has gone, and in WebKit the first a frame
or two early. Repin-leave's letter told atlas a cap of about 450 ms would act only as a
ceiling; with this row that figure is about 500 ms. SITES.md says so. The sheet's own
`leave-finished` held in every cell.

**The exits gate's sheet cells** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`: the
rise with the presses at open plus 120, 190, 250 and 400 ms, and the two let-go cells), through
a private Vite cache: `driver/private-vite-cache`'s two files copied into the tree untracked,
each build with its own cache (`tools/run-gate.sh`; `readings/gate/`). One worker, no retries,
in turns, base then cure:

| turn | chromium-phone, base | chromium-phone, cure | webkit-phone, base | webkit-phone, cure |
|---|---|---|---|---|
| t1 | 2 passed, the rise RED (19/20 at 120 ms) | 3 passed | 1 passed | the rise RED (18/20 at 120 ms) |
| t2 | 3 passed | 3 passed | 1 passed | 1 passed |
| t3 | 3 passed | 3 passed | 1 passed | the rise RED (8/20 at 120 ms) |

In webkit-phone the two let-go cells skip ("Playwright WebKit's touchscreen can tap but not
drag"), so the rise is its one cell. Every red is the same expectation: "at open plus 120 ms
the tap hits the button, twenty in twenty". The rise's own checks (one block size on every
frame, no frame past a fifth of the travel) passed in every run, since they come first.

- **Chromium, the base, t1.** 19 of 20 aimed presses closed the sheet. The one that missed was
  aimed on time: at 128 ms, with the head 299.8 px below its rest, its press and its click
  landed inside the button's box, yet neither their target nor the element at their point was
  the button. The six other misses at 120 ms met a later frame than the one they were aimed
  at and were taken again, as the cell allows. The base passed the cell at t2 and t3, and the
  cure in all three turns: this is the flake read on rc.2 and rc.3 under load, on the base.
- **WebKit, the cure, t1 and t3.** This one is the cure's. The base passed all three turns.
  The cure missed 2 of 20 at t1 and 12 of 20 at t3, and passed at t2. Every aimed miss reads
  the same way: the press landed on the button, inside its box, both as its target and at its
  point; the click came 2 to 11 px outside the box and closed nothing, in 13 of the 14 with no
  frame drawn between the read and the click (`pointerdown:11:f0:0px click:00:f0:6px`, ten
  times at t3). The head stood 369.2 to 385.8 px below its rest at 120 to 123 ms. So the button moved between the press
  and its click inside one frame. On the cure the open is a compositor animation
  (`travel.ts`), and WebKit hit-tests the click that follows Playwright's tap against the
  slide where it stands at that moment; on the base the rise is moved by script once a frame,
  so a tap that lands inside one frame clicks where that frame drew the button. Chromium sends
  a finger's click to what its press hit, so its arm does not see it.

This WebKit red is not cured this round. It reads the cell's tap, a press and a click a few
milliseconds apart; whether a finger on an iPhone, whose tap lasts far longer than a frame,
misses a button the slide carries is not read (no device). Two ways to it, neither tried
here: the sheet's close could act on the press that lands on it while a leg runs, or the
slide could hold still under a press on the sheet (it already stops and hands the box to
script when a finger takes the box). It is phone-scroll's slide, so the choice is that
lane's; the readings are in `readings/gate/t1-cure-webkit-phone.log` and `t3-…`.

### Not run

- A finger's drag in WebKit (Playwright's WebKit has no touch input on macOS beyond its tap):
  its leave cells open and close by tap and Escape, as repin-leave's did; iOS Safari.
- The exits gate's cells other than the sheet's (`-g "sheet · "` only), and the rest of the
  visual suite.
- Limit 29's dim step: not read again here; phone-scroll's figures stand, since the re-cut
  leaves the open's rung write as `slide.patch` had it.
- Atlas's route change with its cap, and keyframes.js's landscape fling to the peek: read from
  their code (SITES.md).

## Units, typecheck, bytes

- **Units.** The whole suite, two workers (`tools/unit-sr.sh`; `readings/unit-base.log`,
  `unit-cure.log`). The base: 2,693 passed, 28 failed, 5 expected to fail, in 299 files. The
  cure: 2,706 passed, the same 28 failed, 5 expected to fail, in 301 files (the new
  `sheet-travel.test.ts` and `sheet-wheel.test.ts`). The 28 are the same tests on both, in six
  files, and none is the sheet's: each reads a `docs/` file that `git archive` leaves out of
  the tree, or wants the demo build (`dist-demo/index.html`), which the tree does not have.
- **Typecheck** (`tools/tsc-sr.sh`, `readings/tsc-cure.log`), `vue-tsc --noEmit` on the cure:
  the source passes, and the test project passes. Its first read
  (`tsc-cure.first.log`) failed in one test file outside the sheet, which imports the package
  by its own name (`@mkbabb/glass-ui/fourier-math`) before the library was built; the base
  read the same (`tsc-test-base.log`). After the bytes step built the library, both pass.
- **Bytes** (`tools/bytes-sr.sh`, `readings/queue.log.bytes`), the verifier's unpacked
  figure: the base 3,145,349, the cure 3,152,838, so the rows add 7,489. rc.3's committed
  `.bundle-ratchet` reads 3,131,947, and the verifier fails it on the base already (the
  landing form and phone-register's patch are in the base); with the ratchet set to each
  tree's own figure, it passes. LANDING.md says what the ratchet is set to.

## Not run in this round

- iOS Safari, an iPhone, an iPad: no device. Every engine reading is Playwright's headless
  Chromium 149.0.7827.55 or WebKit 26.5.
- No consumer's own page: atlas, Home Assistant and keyframes.js are read from their code and
  through copies of their sheets on the witness page.
- No tree with the dock-rail rows or the ports rows beside these: they share no file with
  them (LANDING.md).
- The guard refused no run and stopped none for its memory or its time. I stopped three sets of
  my own queued runs before they ran (`readings/queue.log`): at 06:52, jobs that held a guard
  slot while waiting on the seat's lock, requeued with the lock outside the guard; at 07:05,
  the bytes and units steps, so they would read the wheel row as cut again; at 07:17, four
  chains waiting on the machine-wide WebKit lock with the Chromium steps stuck behind them,
  requeued with the Chromium steps first and every WebKit step in one hold of the lock.

## Running it again

The tools are in `tools/` and write to `readings/`. Every browser run goes through the guard,
WebKit under `--exclusive webkit`, and behind the seat's lock (`tools/seat.sh`).

- `tools/setup-sr.sh`: the archive and the two patches into `trees/sr`, then the branches.
- `tools/build-sr.sh base,hs3,wheel,cure`: the witness page at each branch into
  `trees/dist-sr/<label>`.
- `tools/run-sr.sh <engine> <port> <out> <groups>`: serves `dist-sr` and runs
  `harness/probe.mjs`; `python3 -I tools/sum-sr.py readings/<out>.json` prints its cells.
  `KINDS` and `REPEAT` narrow and repeat the wheel, swipe, script and close cells.
- `tools/build-rl.sh "base cure"` and `tools/run-rl.sh <label> <engine> lf,wait,kwait,x`:
  repin-leave's round-7 critic's page and its probes, at the base and the cure.
- `tools/run-gate.sh <label> <project> <tag> [grep]`: the exits gate's sheet cells, through a
  private Vite cache.
- `tools/apply-sr.sh`: the apply checks; `tools/unit-sr.sh`: the whole unit suite on the base
  and the cure; `tools/bytes-sr.sh`: the library's bytes on both.
- `tools/queue.sh`, `chain2.sh`, `chain5.sh`, `chain6.sh` and `chain7.sh`, with
  `webkit-all.sh` (every WebKit step in one hold of the lock): this round's runs in order;
  `tools/amend/` cut the wheel walk again. `tools/tsc-sr.sh`: the typecheck.

**The trees.** Every reading is taken, and `trees/sr` stands on `cure` (`8df73f7`), clean. The
trees were not deleted: the permission check refused `rm -rf` on the first two (`trees/pr`, 33M,
and `trees/dist-pr`, 9.6M, phone-register's round 4), and it was not tried again. Each is
logged as not deleted in `~/.dev-logs/disk-reclaim/DELETED.tsv`, with the rest left in place:
`trees/sr` (33M), `trees/dist-sr` (16M), `trees/dist-rl` (6.4M), `trees/m953` (16M),
`trees/.vite-cache-base` and `trees/.vite-cache-cure` (10M each). All are regenerable from
`tools/setup-sr.sh`, `build-sr.sh` and `build-rl.sh`.
