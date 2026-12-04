# The sheet rows for 11.2.0: a control in the header, the wheel, the close

Model: claude-opus-5-5 (Opus), the sheet-rows lane's build seat. Round 1 ran on 2026-12-03 from
06:06; round 2 from 11:31, on the round-1 critic's findings (`critique.md`). Round 2 was stopped
at 14:06 for the zone reboot, part way through its browser chain, and resumed at 23:04 from its
own files; it ended at 01:10 on 2026-12-04. Three rows atlas filed against glass's Sheet are
cured here as patches over 11.2.0's release branch:

- **G-HS-3.** A control in a detented sheet's header never takes a press.
- **G-HF-SCROLL-1.** A wheel on a sheet that nothing in the sheet can scroll goes on to the
  page behind it.
- **MB-08.** The detented sheet's close shrinks the box before it slides off; the ask is "the
  box leaves whole, by a slide at a fixed size". phone-scroll's `slide.patch` (sha256
  `f2b57944…ee09`) is that slide, cut for 11.1.1's tree; here it is re-cut over this base.

All three are fixes: no name is added to or removed from the package, and no prop, slot or
event changes. Nothing is committed in the repo. The patches are files in this folder;
LANDING.md says how they land. Round 1's record files are kept as
`r2/readings/round1-ROOT.md`, `round1-SITES.md` and `round1-LANDING.md`, and its patches
beside them.

## Round 2: the critic's items

| item | what the critic read | cause | cure | reading on the round-2 cure (`cure7`, `cure8`'s `src`) |
|---|---|---|---|---|
| B1 | the exits gate's press at open plus 120 ms red in webkit-phone on the cure (18/20, 8/20), green on the base | two: a press on a control does not stop the compositor slide, and WebKit hit-tests the click against where the slide has moved; and, read this round in Chromium too, the slide's clock started one to two frames after the base's spring, so at 120 ms the close moved further between a tap's aim and its press | a press that is not the sheet's drag holds the slide where it stands until the press ends (MB-08, "The hold"); the open's first painted frame shows the path where the base's first step stood (MB-08, "The rise's clock") | the gate's rise cell on `cure7` passed 3 of 3 turns in webkit-phone (its 120 ms press 20 of 20 on time in 20, 20 and 22 taps) and 3 of 3 in chromium-phone, the base beside it in each; under a press on Clear during the open the box held to the hundredth of a pixel in both engines, then went on to its rung |
| B2 | a rung written during the open steps the dim (Chromium 0.124, 0.113; WebKit 0.255 to 0.187), where the base glides (0.042) | the re-cut removed the base's scrim floor; the slide's ramp and the script's law had different floors | the floor is the engine's again, read by the slide's keyframes and by the script, lowered on a spring (MB-08, "The scrim's floor") | Chromium: `cure7` 0.034 to 0.044, the base 0.035 to 0.042; WebKit, frame by frame: `cure7` 0.046 to 0.051, the base 0.042 to 0.051 |
| B3 | a press during the open steps the dim to the law (0 to 0.28 in one frame) | the same | the same | the dim held through the press in both engines, changing across it by the open's own pace (`cure7`, from the frame before a press at frame 4 to the frame after: Chromium 0.052 to 0.084, WebKit 0.120 to 0.195; round 1's WebKit 0.055 to 0.326) |
| S1 | a control in an open shadow root in the header still loses its press | at the sheet the press's target is the shadow root's host | the control is looked for along the composed path (G-HS-3, round 2) | the shadow root's button took its press 4 of 4 by mouse in Chromium (`cure2`) and WebKit (`cure7`), and 3 of 3 by touch; the base 0 of 4 by mouse in both |
| S2 | two lines of this record read wrong | | both corrected (G-HF-SCROLL-1's cure and its "Not run") | |

Reading B2's films turned up one fault more, also the re-cut's: in WebKit, a rung written once
the box had risen past it jumped the box 119 to 121 px in one frame (the critic's own WebKit
`write@12` cells, `critic1/readings/all-webkit.json`, `rest-webkit.json`). It is cured with B2
(MB-08, "A rung written once the box is past it").

Where each row stands after round 2:

- **G-HS-3** holds, now for a control inside a component's open shadow root too.
- **G-HF-SCROLL-1** holds, unchanged since round 1; two lines of its record are corrected.
- **MB-08** holds with the critic's three findings cured: the gate's rise cell passes in both
  engines, the dim glides through a rung written during the open and holds under a press, and
  the box slides whole. The resumed round found one fault more, its own: the open ran one to two
  frames behind the base's in Chromium, which failed the 120 ms press there; cured by the open's
  clock (MB-08, "The rise's clock").

## The base

**It moved during round 2.** At 12:27 `release/11.2.0` stood at `d515ec44b` (11.2.0-rc.3) with
the 11.1.4 merge not landed, so the base was rc.3 with repin-leave's `landing.patch` and
phone-register's `cure.patch`, as in round 1. At 13:53 it stood at `88bb811f3`: the 11.1.4 merge
landed at 13:08 (`8a6228b55`), with fourteen ports and dock rows after it and a demo fix
(`88bb811f3`, the dependency scan). So the base is now a `git archive` of `88bb811f3` with
phone-register's `cure.patch` as it stands (sha256
`ae79b66d2487f8914a8d0a98f6cbf6532ab7c3e8be1fa20e47b5d4c6ff655cdf`, unchanged since round 1),
and repin-leave's `landing.patch` is no longer part of it: the merge carries the leave fix.
When round 2 resumed at 23:04, `release/11.2.0` still stood at `88bb811f3` (its log read again
at 23:04) and phone-register's `cure.patch` read the same sha256, so the base is unchanged.

The two bases hold the same sheet. Between them, no line of `src/components/sheet`,
`src/components/dialog`, `src/components/_shared/overlay`, `tests/components/sheet`,
`tests/setup.ts` or the exits gate's spec and harness differs (`git diff --stat base base2` over
those paths reads nothing; `r2/readings/rebase.log`). The rows' own lines are the same on both
(the added and removed lines of `base..cure3` and `base2..cure4` match). So the readings taken
on the first base stand for the sheet on the second; the gate cells, the films and the head
cells were read again on the second wherever this round could reach them (below).

The tree is `trees/sr`, a git root of its own:

| commit | what |
|---|---|
| `e3c7e04` | a `git archive` of `d515ec44b` (rc.3) |
| `4c507cd` | repin-leave's `landing.patch` (sha256 `4e1fb13f2041653a298fa7aa4fe21a07a6cdcae69e0284b9f680bfd7d33e5151`) |
| `c1a4863` | phone-register's `cure.patch`: the first base (branch `base`) |
| `8df73f7` | round 1's three rows on it (branch `cure`, tree `eed2cdf5…`), read beside round 2 |
| `434ce69` | round 2's first cut on it (branch `cure2`, tree `26aca8a3…`): the hold at the page's clock (below) |
| `4f76f5a` | round 2's rows on it (branch `cure3`, tree `a4e2d910…`): `cure2` with the hold at the page thread's time |
| `115f772` | a `git archive` of `88bb811f3` (branch `rc4`) |
| `8192ca3` | phone-register's `cure.patch` on it: the base (branch `base2`) |
| `18d8b6f` | the three rows on it (branch `cure4`, tree `6aa7a063…`): the cut standing when round 2 was stopped |
| `c096a1b` | resumed: `cure4` with the open's clock set to the time of the frame that first paints the box (branch `cure5`) |
| `006ce7c` | `cure5` with that frame showing the path's first 120 Hz step (branch `cure6`) |
| `31db433` | `cure5` with that frame showing the path a 60 Hz frame in (branch `cure7`): every browser reading of the cut was taken here |
| `b04a17d` | `cure7` with the travel test's mock typed for a start time of null (branch `cure8`, tree `43beb3fd…`, which `cure.patch` on `base2` also gives): the cut; `src` is `cure7`'s to the byte |

The rows alone: G-HS-3 at `288b5c3` (branch `hs3b`), G-HF-SCROLL-1 at `40b9a0a` (`wheel`,
unchanged since round 1), MB-08 at `b1cbb9c` (`mb08f`: round 1's `17dc435`, then `521a800`,
`27e8e12`, `f84cb1e` and, resumed, `15a8236` and `b1cbb9c`, which carry `cure4..cure8`), each on
the first base. `cure4..cure8` touches only `detents/travel.ts` and `sheet-travel.test.ts`, which
only MB-08 touches, so G-HS-3's and G-HF-SCROLL-1's patches are the files they were.

The patches (the rows each `git diff` from the first base, `cure.patch` from `base2`; each applies
with `git apply --check` on both bases, and on `88bb811f3` without phone-register's patch;
`r2/readings/cut8.log`):

| patch | files | bytes | sha256 |
|---|---|---|---|
| `rows/g-hs-3.patch` | `sheet/detents/use.ts`, `sheet-detents.test.ts` | 6,303 | `6a84707a1ea45929ac74cc16b48a669c04301afee9fda86a016158db904c6b9e` |
| `rows/g-hf-scroll-1.patch` | `sheet/SheetContent.vue`, `sheet-wheel.test.ts` (new) | 8,391 | `146a0be2647423aa5e0258ea3ac3ddfd366eca033d1cd55f184b575710d774fb` |
| `rows/mb-08.patch` | 5 in `src` (`dialog/ModalScrim.vue`, `sheet/SheetContent.vue`, `sheet/detents/travel.ts` (new), `sheet/detents/use.ts`, `sheet/styles.css`) and 5 tests | 99,118 | `f7703dd153899750c2b62f8c4ed04143ea632655d43f9a46dfe8ffb733c325d0` |
| `cure.patch` | the three, 12 files | 112,754 | `b857b0106d4e9fd7d448eb3cb0855d98cd4a510713061e1c0570e8bbb0043157` |

The cut standing when round 2 was stopped (`cure4`: `mb-08.patch` `5ada1380…`, `cure.patch`
`cf3e1a3c…`) is kept as `r2/readings/cure4-mb-08.patch` and `cure4-cure.patch`. The resumed
round's first cut (`cure7`: `69cecf79…`, `ded6d08c…`, `r2/readings/cut7.log`) is replaced by
`cure8`'s, which differs only in the test mock's type.

G-HS-3 and MB-08 touch neighbouring lines of `detents/use.ts`: G-HS-3 changes the drag's guard
line (base line 271), and MB-08 splits `onPointerdown` around it (base lines 263 to 268 and 271
to 278). Either applies alone; the second fails plain `git apply` and goes in clean with
`git apply -3`, on both bases. LANDING.md has the detail; `r2/readings/apply.log` and
`rebase.log` every check.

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

By mouse, in both engines; not by touch in Chromium. Chromium dispatches a tap's click to the
element the tap hit, whatever holds the capture, so a finger on Clear pressed it on the base.
That explains atlas's report: its drawer spec presses Clear N with a mouse. iOS Safari's tap
was not read (no device).

### The cure

A control is the control's wherever it stands in the sheet, except the grip. Round 1 changed
the exemption to the grip alone:

```ts
if (from.closest(INTERACTIVE) && !from.closest(GRIP)) return;
```

**Round 2 (S1).** At the sheet's listener a press's target is retargeted: a press on a button
inside a component's open shadow root has the component for its target, and `closest` from
there never meets the button. The test now walks the event's composed path from the press up
to the sheet (`onControl`, `use.ts` 129 to 141 on the cure): the press is a control's when an
element on the way matches `INTERACTIVE` and the grip does not hold it. `startDrag` calls it in
the guard's place (line 571). The grip, and the header's bare surface (the title, the
description, the padding), still drag at any scroll. The comment above `INTERACTIVE` names the
header's controls.

What it costs: a finger that lands on a header button and moves no longer drags the sheet; it
is the button's press, as everywhere else in the sheet. The rest of the header still drags.
The critic read the same (Clear pressed and dragged 160 px moved the base's sheet to 0.9 and the
cure's 0 px), and notes that taking capture only once a drag passes a slop would let a drag
from a control move the sheet, as iOS does. That is a choice for the owner; this cure does not
make it.

What it does not reach: a control that is not one of `INTERACTIVE`'s elements or roles, such
as a `div` with `role="button"` and its own click, still starts the drag and still loses its
click under a mouse; and a control inside a closed shadow root, whose nodes the composed path
hides from the sheet. No consumer has either in a sheet's header.

### Readings

**Units.** `sheet-detents.test.ts`, "leaves a press on a control in the header to the control":
a detented sheet whose `DialogHeader` holds a title, a button, and (round 2) a component with a
button in its open shadow root. A press on the button, on a `span` inside it and on the shadow
root's button takes no capture and starts no drag; a press on the title takes capture and
drags; a press on the grip takes capture. Round 1's form fails on the base (`expected 1 to be
+0`, `readings/hs3-unit-red-on-base.log`). The shadow root's press passes on round 1's cure too
(`r2/readings/unit-new-cells-on-round1.log`): happy-dom 20.10.6 does not retarget a composed
event (a listener outside the root reads the button itself as the target, checked by a script
in round 2), so no unit cell tells the two walks apart, and the browser is the witness.

**Round 1, atlas's Filters head** (`harness/app/Page.vue`, `?s=head`): a modal bottom sheet with
detents 0.3, 0.6 and 0.9, at 0.6, holding atlas's title and "Clear 2" with no stop on the
button's press, the head either lifted to the region's first child or inside the site's
wrapper. At 320, 390 and 430 the probe pressed Clear, dragged the title up 253 px, dragged the
grip back, and pressed the close. Chromium 149.0.7827.55 by CDP touch and by mouse; WebKit 26.5
by mouse.

| build | Chromium, touch | Chromium, mouse | WebKit, mouse |
|---|---|---|---|
| base | Clear pressed in 6/6 cells | 0/6 | 0/6 |
| round 1's `hs3` and cure | 6/6 | 6/6 | 6/6 |

In every cell of every build the title's drag moved the sheet 253.2 px to 0.9, the grip's drag
brought it back to 0.6, the close closed it, and a press on Clear moved the sheet 0 px
(`readings/sr-chromium.json`, `sr-webkit.json`).

**Round 2, the critic's head** (`r2/app/Page.vue`, `?s=head`): the same sheet, its
`DialogHeader` the region's first child, holding a title, Clear (a `<button>`), a component
whose `<button>` is in its open shadow root, and a `div role="button"`. At 320, 390 and 430, and
390 in dark, built at the base and at `cure2` in Chromium (`r2/probe.mjs head`, `touch`;
`r2/readings/c-head.json`), and at `base2` and `cure7` in WebKit (`r2/readings/w-film7b.json`,
`w-film7.json`; `r2/sum.py`):

| build | engine, input | Clear | the shadow root's button | `div role="button"` | the close | Clear pressed and moved off upward |
|---|---|---|---|---|---|---|
| base | Chromium, mouse | 0 of 4 | 0 of 4 | 0 of 4 | closed, 3 of 3 | the sheet to 0.9 (3 of 3) |
| `cure2` | Chromium, mouse | 4 of 4 | 4 of 4 | 0 of 4 | closed, 3 of 3 | 0 px (3 of 3) |
| base | Chromium, touch (320, 390, 430) | 3 of 3 | 3 of 3 | 3 of 3 | closed, 3 of 3 | the sheet to 0.9 (3 of 3) |
| `cure2` | Chromium, touch | 3 of 3 | 3 of 3 | 3 of 3 | closed, 3 of 3 | 0 px (3 of 3) |
| `base2` | WebKit, mouse | 0 of 4 | 0 of 4 | 0 of 4 | closed, 3 of 3 | the sheet to 0.9 (3 of 3) |
| `cure7` | WebKit, mouse | 4 of 4 | 4 of 4 | 0 of 4 | closed, 3 of 3 | 0 px (3 of 3) |

In every cell of every build the grip's and the title's drag (by mouse, and the title's by
touch) moved the sheet from 0.6 to 0.9, its top from 337.6 to 84.4, and the element under each
press point was the one aimed at. A tap in Chromium pressed every control on the base already,
the `div` too (its click goes to what the tap hit); a mouse pressed none of them there. G-HS-3
is the same in `cure2`, `cure4` and `cure7`.

### Not run

- iOS Safari, an iPhone, an iPad, a pen, Firefox, Android Chrome; a finger in WebKit
  (Playwright's WebKit has no touch on macOS).
- Home Assistant's head with Back, keyframes.js's and atlas's own pages: the copies of atlas's
  head stand for them.

## G-HF-SCROLL-1: the sheet keeps its wheel

Unchanged in round 2. The critic read it holding (critique.md, "What holds") and asked for two
lines of this record to be corrected; both are below.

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

One listener on the sheet's root, `@wheel="keepWheel"` (`SheetContent.vue` on the cure:
`scrollsBy` at 393, `keepWheel` at 406, the binding at 484). It walks the event's composed path
from the wheel's target to the sheet and lets the wheel be if some box on the way can scroll by
it: a box whose `overflow` on that axis is `auto`, `scroll` or `overlay` and has room left in
the wheel's direction (a right-to-left box counted from its start). Otherwise it cancels the
wheel. A wheel with `ctrl` held, a pinch on a trackpad, is left to the browser.

The composed path matters. Round 1's first cut walked `parentElement` up from `event.target`,
as atlas's `containWheel` does. A wheel from inside the shadow root of any component with a
root of its own reaches the sheet retargeted to the root's host, so that walk never meets a list
inside the root and cancels the list's own wheel. The cure was cut again to walk
`composedPath()`; the first cut is kept in the tree as `cure0` and was read beside the cure. A
closed shadow root hides its nodes from the path, so a list inside one still loses its wheel; no
consumer has one in a sheet.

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
the page's default scroll is cancelled. A sideways wheel that nothing in the sheet can move
sideways is cancelled too, so a sideways trackpad swipe over a sheet no longer reaches the page
or the browser's back gesture (the critic's note; not read with a trackpad).

What it does not reach: a swipe. A non-modal sheet opened by a mouse on a touch laptop, then
swiped by a finger, has no lock and no `touchmove` listener; its swipe can still reach the
page there. Read neither way: no touch laptop here. On a phone the sheet is opened by touch,
or the pointer is coarse, and the root lock holds. And a wheel on a sheet that is leaving goes
to the page: the leaving sheet is inert, so the wheel never reaches it (the critic's note).

### Readings

Round 1's, unchanged; the patch is the same file.

`tests/components/sheet/sheet-wheel.test.ts` (new): for a sliding side sheet and a detented
bottom sheet, both non-modal, a wheel on the header, the foot and a list that fits is
cancelled; a wheel in a list that can take it is left to the list to its end, and cancelled
there; a pinch and a wheel on the page beside the sheet are left alone. 4 of its first 6 tests
fail on the base (`readings/wheel-unit-red-on-base.log`). A seventh reads a list inside an open
shadow root, to its end. All 8 pass on the cure. The seventh passes on `cure0` too: happy-dom
neither retargets a composed event nor follows a slot in its composed path, so the browser kind
`sideshadow`, below, is the reading that tells the two walks apart.

The witness page (`harness/app/Page.vue`, `?s=wheel&k=<kind>`): a page of 80 lines and one sheet
over it, opened by a mouse on its Open button, at 1440.

- `side`: atlas's Filters at a desk, a right sheet with no detents, the head inside the site's
  wrapper with a list of 40 rows and a foot. `sidem`: the same, modal. `sidefit`: a list of 3.
- `det`: a bottom sheet with detents 0.3, 0.6 and 0.9, with a `DialogHeader`, a body of 30
  rows and a `DialogFooter`. `detm`: modal. `detfit`: a body of 3.
- `scroll`: a right sheet with `scroll`, a `DialogHeader` and 40 rows.
- `sideshadow`: `side` with its 40 rows inside the open shadow root of a component, which
  scrolls them in a box inside that root.

A wheel of 200 px down (and one up on the crown, after the first) on each part: the crown, the
close, the grip, the list at its top, the list scrolled to its end, the foot, the plate's
padding; then beside the sheet; then, once Escape has closed it, where it was. Distances are
the page's scroll. Chromium 149:

| part | base, non-modal | base, modal | the cure, all kinds |
|---|---|---|---|
| crown, close, grip, foot, padding | +200 (crown up −200) | 0 | 0 |
| a list with room | the list +200, the page 0 | the same | the same |
| a list at its end, or one that fits | 0 | 0 | 0 |
| beside the sheet | +200 | 0 (the root held) | +200 non-modal; 0 modal |
| after the close, where the sheet was | +200 | +200 | +200 |

WebKit 26.5 read the same in every cell but one row: on the base a list that fits passed every
wheel to the page (`sidefit` and `detfit`: +200, up −200, again +200), where Chromium's
`overscroll-behavior` held it. That is atlas's +260 in WebKit. On the cure those cells read 0.

On `sideshadow`, both engines: the base passed the crown, close, foot and padding to the page;
`cure0` held the shadow list still (the list 0, the page 0); the cure let it scroll 200 px with
the page at 0 (`readings/sr2-wheel-chromium.json`, `sr3-shadow-chromium.json`,
`sr2-wheel-webkit.json`).

**The swipe at 390.** Chromium by CDP touch, a tap opening the sheet, a 253 px swipe on each
part (`det`, `detm`, `detfit`, `side`, `sidem`, `scroll`): the page moved 0 px in every cell
on the base and on the cure, and the root held (`overflow: hidden`) through every swipe
(`readings/swipe-repeat-chromium.json`). WebKit, by script order (Playwright's WebKit has no
touch on macOS: `pointerdown`, `touchstart`, eight `touchmove`s, `touchend`, `pointerup` on
the crown, the list, the foot and the padding): the root was `overflow: hidden` during every
swipe on every part of all six kinds, on the base and on the cure.

**After the close.** In Chromium the root was back to its own 800 ms after the close and the
sheet and the scrim had gone, on the base and the cure (`readings/letgo-chromium.json`). In
WebKit by script order the detented sheets stayed after a scripted swipe on both builds, the
script's own doing: its `pointerdown` carries a pointer id the browser has never seen, so
`setPointerCapture` throws after the drag has begun (base `use.ts` lines 285 to 288), and the
drag never ends. A close opened by a tap and closed by Escape, with no scripted swipe, saw both
leave in WebKit on both builds. The wheel cure holds nothing of its own.

**The critic's reading** (critique.md, "What holds"): at 1440 on its own page, both engines,
every part of a right sheet and a detented sheet, non-modal, a sideways strip and diagonal
wheels included, cancelled where nothing in the sheet can take the wheel and the page's beside
it, as above.

### Not run

- A real trackpad's wheel (inertia, a horizontal pan), Safari's, Firefox's; a touch laptop.
- atlas's pages and its map, keyframes.js's page: the copies stand for them.
- A sheet inside a scrolling container of the site's own. The walk stops at the sheet and
  cancels a wheel that nothing in the sheet can take, so no scroller outside the sheet, the
  site's or the page's, takes that wheel; a site that wants its own scroller to move under a
  wheel on the sheet would see it held still.

## MB-08: the close is a slide

### The cause

On the base the detented sheet closes as it did on 11.1.1: the detent scalar runs to 0 on the
spring, and the box is sized by the scalar, so it shrinks to its floor first and then slides
the rest of the way. Atlas read the Filters box go from 760 to 203 px over 220 ms and then
slide off.

### The cure, round 1: the slide re-cut

phone-scroll's `slide.patch` carries the slide: the open and the close move the plate, its
frost sampler and the scrim by `Element.animate` (`detents/travel.ts`) at the size the box
stands at, and the scalar moves the box only under a finger and between rungs. A release
toward 0 only asks the host to close, and the box stays where the finger left it until the
dialog's open state turns false. Without motion, nothing slides (the reduced-motion fade is
kept).

`rows/mb-08.patch` is `slide.patch` re-cut over this base, keeping its slide. Its round-1 `src`
lines are `slide.patch`'s, with these differences, each from what the base already carries:

- **The scrim's element.** On the base the plate and its halo sit in a `display: contents` root
  (repin-leave's landing form), so the scrim is the root's previous sibling, not the plate's.
  `parts()` reads `plate.parentElement.previousElementSibling`.
- **`EXIT_EDGE`.** The landing form let a closing spring go at a scalar of 0.001 (`use.ts`
  base lines 79 to 80 and 199 to 201). A close no longer runs the spring to 0, so the constant
  and its line go.
- **`sheet-floor-reopen.test.ts`.** Its reads of `data-past-edge` go, since the attribute goes.

Round 1 also removed the base's scrim floor (`lowerFloor`, its spring and its watcher), as
`slide.patch` does. That removal is what B2 and B3 read; round 2 puts a floor back, in a form
the slide can carry.

### The cure, round 2

Three faults of the re-cut, each read against the base, each cured in `detents/use.ts`,
`detents/travel.ts` and `SheetContent.vue`.

**The scrim's floor (B2 and B3).** The base keeps a floor under the scrim: below it the dim
scales with the box, and a lower rung lowers it on a spring, so the dim never steps. Round 1
removed it and left two scrims with different floors. The slide's keyframes ramped the law
against the lowest rung; the script's scrim, `scrimDetentOpacity(t)`, was the law with no
ramp at all. So whenever the script took the box before it had reached its lowest rung, the
dim went from the ramp to the law in one frame:

- a press that starts a drag calls `takeOver()`, which hands the box to the script: B3, 0 to
  0.28 at frame 4;
- a rung written during the open either settles the box on the script, or re-aims the slide
  with a ramp against the new, lower rung, which starts from another value: B2.

The floor is now the engine's, one value the slide and the script both read (`floor`, which
`useSheetDetents` returns; `use.ts` 251 to 318 and 431 to 435 on the cure):

- seated at the lowest rung when a closed sheet opens; a reopen that catches a close keeps the
  floor it had;
- on a close, if it is 0, seated at the lower of the lowest rung and where the box stands, so a
  sheet that has been up fades out from what it shows;
- lowered, never raised, to a lower lowest rung set while the sheet comes in, on the rung leg's
  spring (`aimFloor`, `trackFloor`, `playFloor`), never in one frame;
- dropped to 0 once the script's box, open, has first reached both the floor and the lowest
  rung; from there the scrim is the law.

A slide carries the floor's path in its own keyframes: `trackOf` (`travel.ts` 98 to 138) samples
the floor's spring on the slide's 120 Hz steps, and the leg's `scrim(q, ms)` reads it. When the
script takes the box from a slide (a press that drags, a rung write, the slide's landing), the
floor goes on from where the slide had it, at its rate. `SheetContent.vue` gives the slide
`scrimDetentRamp` and reads `scrimDetentRamp(t, floor)` for the script; its own `lowestRung`
goes. A finger cannot catch a closing sheet in a browser, since the closing sheet is inert
(`SheetContent.vue` 261 to 265), but the code that would take it hands the floor over the same
way.

**A rung written once the box is past it.** Round 1 re-aimed the slide on every rung written
during the open, from the box's progress against the new rung. Once the box has risen past
that rung the progress is above 1, the leg clamps its start to 1, and the box jumped to the new
rung in one frame: 119 to 121 px in the critic's WebKit `write@12` cells, where WebKit's slower
frames put the box past the new rung by frame 12. A write now re-aims the slide only while the
box is below the new rung; past it, the box turns back to the rung on the rung leg, from where
it stands at its speed, and the floor goes on with it (`use.ts` 684 to 706).

**The hold (B1).** The exits gate's rise cell taps the close 120 ms into the open. A press on a
control returns before `takeOver()`, so the compositor slide ran on under the press, and WebKit
hit-tests the click that follows Playwright's tap against the box where the slide has carried
it, 2 to 11 px on: the click missed the button. Chromium sends a finger's click to what its
press hit, so it did not see it. The base moves the box by script once a frame, so a tap inside
one frame clicks where that frame drew the button.

Now a press on the sheet that does not start its drag holds the open slide where it stands until
the press ends (`holdSlide`, `use.ts` 437 to 469; `hold()` in `travel.ts`, 324 to 338).
`hold()` pauses each leg (the plate, the frost sampler, the scrim) and sets its time to the
time the page's thread has it at (`plate.currentTime`, read in the press's own task); setting
the time completes the pause at once, so the click's hit test finds the box where the press's
hit test found it. The press's `pointerup` or `pointercancel` (a capture listener on the
window, matched by pointer id) runs the open on from where it holds, from rest, on the next
frame. A close during the hold (the click on the close) slides out from where the box holds.
Only an open holds; a close does not, and a slide is not held before its first frame.
`onPointerdown` is now `startDrag` and then, for a press the drag did not take, `holdSlide`, so
MB-08 no longer touches G-HS-3's guard line.

**Which time the hold takes.** The first cut (`cure2`) held each leg at the page's clock,
`performance.now()` less the leg's start. In Chromium the page's thread reads an animation at
its frame's time, which is behind the clock by however long the thread is into its frame; so
that hold moved the box on by that gap, and Chromium's click, hit-tested again after the press,
missed a button the press had hit. A tap probe (`r2/tap.mjs`: the close read where the frame
draws it at open plus 120, 190 or 250 ms on the round-2 page at 430, then Playwright's tap there,
ten taps a cell; `r2/readings/c-tap.json`) read it in Chromium:

| build | 120 ms: closed | 190 ms: closed (press on the close, click on it) | 250 ms: closed |
|---|---|---|---|
| round 1 | 0 of 10 | 3 of 10 (4, 3) | 9 of 10 |
| `cure2`, the hold at the clock | 0 of 10 | 4 of 10 (10, 4) | 9 of 10 |
| `cure3`, the hold at the page thread's time | 0 of 10 | 10 of 10 (10, 10) | 9 of 10 |

On `cure2` each of the six misses at 190 ms read the press on the close and the click on the
body below it, the box 10 to 15 px higher at the click than at the press. On `cure3` every press
that met the close got its click. The misses at 120 ms (every build) and the one at 250 ms
(round 1 and `cure3`) are presses that met the body: the box had risen past the point between
the read and the press (below, "The exits gate"). In WebKit the page's thread reads an animation
at the time of the task that reads it (round 1's gate read the box move between a press and its
click with no frame between), so the two holds agree there.

What the hold costs: a finger that rests on a control while the sheet comes in holds the sheet
there until it lifts, then the sheet comes the rest of the way, from rest.

**The rise's clock (B1, in Chromium).** Read again on the cure this round, the gate's 120 ms cell
went red in chromium-phone too, where round 1 had read it green. Three full turns on `cure2` and
six runs of the rise cell alone on round 1's cure, `cure2` and `cure3` (12:50 to 13:52, at loads
of 40 to 60) each failed it there, and the base passed each turn beside them (four of four). In
every one the presses missed the close before they met it: 20 presses landed 6 to 20 px past it
while 0 to 10 landed on it. The hold has nothing to hold there, since a press that misses the
close is not a control's.

The cause is where the box stands at the tap, which is the open's clock. On the base the
scalar's spring takes its first step on the first frame after the tap, and that step is a
sixtieth of a second into its path (keyframes.js's first tick is a 60 Hz frame). The slide waited
for the frame that first paints the box, held at its edge, and called `play()` there, and Chromium
starts a played animation's clock on the frame after that. So the slide ran some 25 ms behind
the base: at open plus 120 ms the gate read its close 336 to 380 px from rest, against the base's
275 to 337, at a faster point of the path. The frame between the gate's read and Playwright's
press then carried the close 30 to 40 px, past the button and the tap's slop, where the base's
carried 25 to 30 px.

The cure (`travel.ts`, `playTravel`, 254 to 280): on the frame that first paints the box, the
plate's, the frost sampler's and the scrim's animations take that frame's time less a sixtieth
of a second for their start (`FIRST_FRAME_MS`, line 66), so that frame shows the path where the
base's first step stood (some 14 px in, on a box that travels 559 px) and nothing waits on
`play()`. A leg from a box on screen (a close, a turn, a re-aim) starts at the frame's time as
before. Two cuts came first: `cure5` started the clock at that frame's time, a frame closer, and
`cure6` one 120 Hz step before it. The rise cell alone, chromium-phone, its 120 ms presses (the
cell takes taps until 20 land where the frame drew the close, and fails at 20 that land past it;
`r2/readings/gate/diag-*.json`, `r2/taps.py`):

| build | run | taps for 20 on time | landed past the close | the close's distance from rest at the read | the cell |
|---|---|---|---|---|---|
| `base2` | d7, d8 | 24, 25 | 4, 5 | 274.5 to 316.2 px | passed, passed |
| `cure5` | d5 | 28, of which 8 on time | 20 | 336.2 to 380.3 px | failed |
| `cure6` | d7, d8 | 29, 36 | 9, 16 | 304.4 to 348.6 px | passed, passed |
| `cure7` | d8 | 26 | 6 | 274.6 to 317.1 px | passed |

The gate opens the sheet with a tap. Where the open is set from inside a frame's own callback
(`r2/phase.mjs`: the round-2 page's sheet at 430 x 932, its box filmed from the open, three
first opens and three reopens a build; `r2/readings/c-phase*.json`), the base's box first moves
a frame later, and `cure7` runs one 120 Hz step ahead of it: 204 to 228 px from rest at open
plus 120 ms, the base 248 to 255, `cure6` 223 to 251, `cure5` 249 to 277, `cure4` 271 to 299.
The rise's own figures hold on every cut: its block size one value on every frame, no frame
carrying more than 0.099 of the travel (the base 0.100 to 0.131).

In WebKit the same clock lands differently. Filmed from an open set by script, `cure7`'s first
painted frame stands 48 px into the path where the base's stands 14 px in (the `grab` films'
frame 2: 796.38 against 830.45), a frame further on, and from there it keeps a frame ahead.
In the gate, where a tap opens the sheet, its presses at 120 ms came at 119 to 123 ms with the
close 297.9 to 315.9 px from rest, and the base's at 124 to 140 ms, 250.7 to 301.2 px. Every
turn passed on both, and the rise's largest frame share read 0.099 to 0.100 on `cure7` and 0.101
to 0.107 on the base. No lead serves both engines to the frame; this one is Chromium's match
and keeps WebKit's rise within the base's share.

### Readings

Round 2's page is the critic's (`r2/app/Page.vue`), with two scenarios more, each on the modal
bottom sheet at 390 (detents 0.3, 0.6 and 0.9, at 0.6): `__c.hold(n)`, a mouse press on Clear at
frame n of the open, let go 10 frames later; `__c.closeAt(n)`, a press on the close at frame n,
its `pointerup` and `click` 2 frames later. Every frame filmed: the scrim's computed opacity
and the plate's box. The sample taken in a step's own frame is read before the render and is
dropped, so each step is read from the frame before it to the frame after it. Built
(`r2/build.sh`) on the first base at `base`, round 1's `cure` and `cure2`, and on the second at
`base2`, `cure4` and `cure7`; `r2/probe.mjs`, one browser per run, a context per cell, each cell
twice; summaries in `r2/readings/c-film.txt`, `c-film4.txt`, `c-film7c.txt`, `c-rev7c.txt` and
`w-film7.txt` (`r2/film.py`). In the tables a figure in brackets is the second base's (`base2`,
`cure4`); `cure2` and `cure4` differ only in the hold's time, which no cell but `hold` and
`closeat` reaches, and `cure7` is `cure4` with the open's clock. The WebKit rows read the base
and round 1 from the round-1 critic's films (`critic1/readings/all-webkit.json`,
`grab-webkit.json`, `rest-webkit.json`, on the first base, whose sheet is the second's to the
line), and `cure7` from this round's.

**B2: a rung written during the open** (`ha`: Home Assistant's phone sheet, detents `[0.55, 1]`
at 0.55; at frame 6 or 12 of the open the host writes `[0.3, 1]` and 0.3, as its fit does). The
scrim's largest change in one painted frame, two runs:

| engine | cell | base (`base2`) | round 1 | round 2: `cure2` (`cure4`) | `cure7` |
|---|---|---|---|---|---|
| Chromium | no write | 0.026, 0.027 (0.025, 0.023) | 0.025, 0.026 | 0.025, 0.026 (0.025, 0.024) | 0.026, 0.024 |
| Chromium | write at frame 6 | 0.035, 0.035 (0.036, 0.035) | 0.059, 0.058 | 0.023, 0.026 (0.026, 0.026) | 0.037, 0.034 |
| Chromium | write at frame 12 | 0.042, 0.042 (0.041, 0.041) | 0.175, 0.179 | 0.045, 0.047 (0.042, 0.043) | 0.044, 0.044 |
| Chromium | write at frame 6, dark | 0.036, 0.036 (0.035, 0.036) | 0.058, 0.060 | 0.023, 0.025 (0.023, 0.024) | 0.036, 0.038 |
| Chromium | write at frame 6, Reduce Motion | 0.023, 0.025 (0.022, 0.023) | 0.023, 0.024 | 0.025, 0.023 (0.024, 0.022) | 0.023, 0.023 |
| WebKit | no write | 0.047, 0.079 | 0.049, 0.049 | not read | 0.049, 0.052 |
| WebKit | write at frame 6 | 0.042, 0.044 | 0.254, 0.248 (again 0.192, 0.187) | not read | 0.046, 0.049 |
| WebKit | write at frame 12 | 0.051, 0.047 | 0.049, 0.052 (0.051, 0.048) | not read | 0.051, 0.051 |
| WebKit | write at frame 6, dark | 0.042, 0.049 | 0.189, 0.187 | not read | 0.046, 0.046 |
| WebKit | write at frame 6, Reduce Motion | 0.072, 0.072 | 0.054, 0.052 | not read | 0.069, 0.071 |

The WebKit rows are read frame by frame with the write's own frame kept. On the slide that
frame's sample is the compositor's value at that frame, on its path: the three frames around the
write at frame 6 read 0.137, 0.183 and 0.226 on `cure7`. Dropped, as the Chromium rows drop it,
it would read two frames of the fade as one (0.079 to 0.089). On the base the write's frame
repeats the frame before (0.139, 0.139), so the two readings agree there. At frame 12 in WebKit
the box has risen past the new rung: on `cure7` it turns back on the rung leg, its largest
one-frame move 45.6 and 48.9 px and its size passing through 393 px, as the base's passes through
372 to 376 px; round 1 jumped it 119 to 121 px in one frame (`r2/readings/w-film7.txt`).

The write's figure spans the two frames around the dropped sample: on `cure2` in Chromium the
dim read 0.116, 0.139, 0.160 and 0.179 on the four frames from 11 to 14, 0.021 to 0.024 a frame,
the open's own pace, where round 1 read 0.117, 0.138, then 0.291. The box held its place through
the write in every build (its top moved by the open's own pace), and kept its 464 px and then
the new rung's 253 px with no size between.

**B3: a press on the title during the open** (`grab`: the modal sheet, a mouse press at frame
4, 7 or 12, let go 24 frames later). The dim from the frame before the press to the frame after:

| engine | press at | base (`base2`) | round 1 | round 2: `cure2` (`cure4`) | `cure7` |
|---|---|---|---|---|---|
| Chromium | frame 4 | 0.032 to 0.055, 0.029 to 0.055 (0.034 to 0.058, 0.030 to 0.052) | 0.004 to 0.287, 0.006 to 0.288 | 0.004 to 0.015, 0.004 to 0.016 (0.004 to 0.015, 0.005 to 0.016) | 0.052 to 0.084, 0.058 to 0.082 |
| Chromium | frame 7 | 0.124 to 0.162, 0.117 to 0.155 (0.112 to 0.155, 0.113 to 0.151) | 0.057 to 0.316, 0.053 to 0.315 | 0.062 to 0.090, 0.053 to 0.083 (0.054 to 0.079, 0.055 to 0.085) | 0.153 to 0.188, 0.160 to 0.201 |
| Chromium | frame 7, dark | 0.117 to 0.154, 0.119 to 0.157 (0.119 to 0.149, 0.116 to 0.153) | 0.059 to 0.315, 0.057 to 0.316 | 0.056 to 0.083, 0.057 to 0.090 (0.056 to 0.085, 0.058 to 0.081) | 0.156 to 0.197, 0.150 to 0.198 |
| Chromium | frame 12 | 0.335 to 0.381, 0.337 to 0.384 (0.330 to 0.378, 0.324 to 0.381) | 0.238 to 0.379, 0.247 to 0.381 | 0.236 to 0.281, 0.246 to 0.290 (0.427 to 0.438, 0.238 to 0.281) | 0.375 to 0.414, 0.373 to 0.415 |
| WebKit | frame 4 | 0.054 to 0.116, 0.060 to 0.133 | 0.055 to 0.326, 0.025 to 0.307 | not read | 0.120 to 0.195, 0.120 to 0.195 |
| WebKit | frame 7 | 0.279 to 0.381, 0.274 to 0.375 | 0.287 to 0.403, 0.287 to 0.403 | not read | 0.380 to 0.427, 0.375 to 0.425 |
| WebKit | frame 7, dark | 0.285 to 0.375, 0.279 to 0.375 | 0.281 to 0.400, 0.292 to 0.406 | not read | 0.380 to 0.426, 0.380 to 0.426 |
| WebKit | frame 12 | 0.481 to 0.493, 0.480 to 0.492 | 0.479 to 0.491, 0.479 to 0.493 | not read | 0.494 to 0.503, 0.494 to 0.503 |

The largest one-frame change of the dim over each film: the base 0.022 to 0.057, round 1 0.134
to 0.283 (the press's own frame), round 2 0.011 to 0.045. One `cure4` run at frame 12 read 0.259
across a 50 ms stall of the page (frames at 78 and 128 ms), before the press; the press itself
held the dim (0.427 to 0.438). On round 2 the dim held under the press, as on the base; its
change across the press is the open's own pace over the two frames. On `cure2` and `cure4` the
dim at a given frame stood below the base's, since their slide ran behind the base's rise (MB-08,
"The rise's clock"); on `cure7`, a 120 Hz step ahead of it, it stands a little above (0.052 at
frame 4 against the base's 0.032), and its largest one-frame change over a film is 0.030 to
0.055. In WebKit the dim held under every press on `cure7` (0.195 at frame 4 for the 24 frames of
the press) and its change across the press is the open's pace over two frames (0.057, 0.120,
then 0.195); its largest one-frame change over a film is 0.075 to 0.101, the base's 0.062 to
0.107, round 1's 0.271 to 0.282 at frame 4. Here the press's own frame is dropped in both
engines: that sample reads the sheet at rest (0.544, its top at 337.61), taken once the press
has stopped the slide and before the drag has written the box.

**B1: a press that is not a drag, during the open** (`hold`: a mouse press on Clear at frame 4,
7 or 12, let go 10 frames later). The box's top over the ten frames of the press:

| engine | press at | base (`base2`) | round 1 | round 2: `cure2` (`cure4`) | `cure7` |
|---|---|---|---|---|---|
| Chromium | frame 4 | held, 797.86 and 793.76 (793.27, 797.14) | ran on 184 px under the press | held, 829.17 and 829.48 (830.42, 828.33) | held, 777.37 and 776.86 |
| Chromium | frame 7 | held | ran on 186 to 191 px | held, 775.45 and 775.32, dark 774.72 and 726.13 (775.78, 776.00; dark 779.10, 777.58) | held, 705.44 and 705.74, dark 705.44 and 705.15 |
| Chromium | frame 12 | held | ran on 154 to 157 px | held, 651.08 and 653.78 (656.12, 654.50) | held, 588.97 and 586.02 |
| WebKit | frame 4 | (held, 756.89 and 754.06) | not read | not read | held, 707.22 and 704.26 |
| WebKit | frame 7 | (held, 605.58 and 605.58; dark 608.33 and 605.58) | not read | not read | held, 563.71 and 566.27; dark 566.27 and 563.71 |
| WebKit | frame 12 | (held, 438.05 and 436.67) | not read | not read | held, 417.70 and 415.31 |

On round 2 the box held to the hundredth of a pixel over the ten frames of every press, the dim
with it, and on the frame after the release it went on from where it held, from rest (830.42,
then 826.79, 817.53), to its rung (337.61). The base's box holds too, for another reason: on the
base a press on Clear starts the sheet's drag (G-HS-3's fault), the drag stops the spring, and the
box stays where the press caught it, short of its rung, to the end of the film, in both engines.
In WebKit `cure7`'s box held to the hundredth of a pixel and the dim with it, then went on from
where it held to its rung (337.61), as in Chromium. One `cure2` dark cell held at 726.13: its press frame came
26 ms after the one before (a long frame), so the box stood further on when it was pressed.

**The close pressed during the open** (`closeat`: a press on the close at frame 4, 7 or 12, its
`pointerup` and `click` 2 frames later):

| engine | press at | base (`base2`) | round 1 | round 2: `cure2` (`cure4`) | `cure7` |
|---|---|---|---|---|---|
| Chromium | 4, 7, 12 | closed, 6 of 6 (6 of 6) | closed, 6 of 6 | closed, 6 of 6 (6 of 6) | closed, 6 of 6 |
| WebKit | 4, 7, 12 | (closed, 6 of 6) | not read | not read | closed, 6 of 6 |

On round 2 the box held from the press to the click (830.90 on three frames at frame 4 on
`cure4`, 777.11 on `cure7`), then slid out from there at 506 px, with the dim fading from what it
showed (the largest one-frame change 0.011 to 0.053, on `cure7` 0.030 to 0.056; the base 0.060
to 0.091). In WebKit `cure7`'s box held three frames from the press to the click (704.26 at
frame 4) and slid out from there, the dim's largest one-frame change 0.075 to 0.101; the base's
ran on under the press and then slid out (0.090 to 0.152).

**The close reversed, during the open, at rest** (`rev`: a reopen 8 frames into the close, a
close 5 frames into the open, a close at rest; light, dark and Reduce Motion). The largest
one-frame change of the dim:

| engine | cell | base [`base2`] | round 1 | round 2: `cure2` | `cure7` |
|---|---|---|---|---|---|
| Chromium | reopen at 8 | 0.024 (dark 0.037) [0.024 (0.036)] | 0.024 (0.023) | 0.024 (0.024) | 0.023 (0.024) |
| Chromium | close at 5 | 0.058 (0.055) [0.056 (0.053)] | 0.038 (0.037) | 0.037 (0.036) | 0.057 (0.063) |
| Chromium | close at rest | 0.045 (0.052) [0.046 (0.044)] | 0.044 (0.044) | 0.044 (0.043) | 0.046 (0.044) |
| Chromium | the three, Reduce Motion | 0.024 to 0.052 [0.024 to 0.052] | 0.027 to 0.052 | 0.025 to 0.045 | 0.021 to 0.048 |
| WebKit | reopen at 8 | 0.063 (dark 0.084) | 0.085 (0.069) | not read | 0.072 (0.075) |
| WebKit | close at 5 | 0.156 (0.146) | 0.084 (0.074) | not read | 0.084 (0.090) |
| WebKit | close at rest | 0.085 (0.076) | 0.076 (0.077) | not read | 0.077 (0.077) |
| WebKit | the three, Reduce Motion | 0.059 to 0.075 (the reopen's cell timed out) | 0.053 to 0.075 | not read | 0.053 to 0.057 |

The WebKit base and round 1 are the round-1 critic's films (`critic1/readings/all-webkit.json`,
`rest-webkit.json`) on the first base. The WebKit rows are read frame by frame with each step's
frame kept, as for `ha` above; the probe's own figure for `cure7`, which reads across the
step's frame, is 0.109 to 0.153 there, two frames of the fade (0.413, 0.344, 0.272, 0.235 around
the reopen).

In every motion cell of both slides the box kept its 506 px on every frame; the base's shrank on
its close (to 270 px within the film) and on the reopen. A close 5 frames into the open fades the
dim from what the open has shown. `cure7`'s open keeps the base's pace where `cure2`'s ran behind
it (MB-08, "The rise's clock"), so at frame 5 its dim is higher and its fade's largest frame is
the base's (0.057 against 0.056 and 0.058), where `cure2`'s was lower (0.037).

**The close, filmed (round 1).** The witness page's `det` and `detm` at 390, opened by a tap, at
0.6, then Escape, every frame until the box has gone (`harness/probe.mjs close`):

| build | engine | height at the close | least height on screen | largest one-frame change | gone |
|---|---|---|---|---|---|
| base | Chromium | 506.39 | 171 | 43.75 to 51.48 px | 481 to 490 ms |
| round 1 | Chromium | 506.39 | 506.39 | 0 | 519 to 533 ms |
| base | WebKit | 506.39 | 171 in 3 of 4 runs | 43.94 to 46.11 px | 502 to 519 ms |
| round 1 | WebKit | 506.39 | 506.39 | 0 | 522 to 547 ms |

Round 2 changes neither the close's slide nor its timing: the floor moves only the scrim's
opacity below the lowest rung, and the hold acts only on an open.

**The exits gate's sheet cells** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`: the rise
with the presses at open plus 120, 190, 250 and 400 ms, and the two let-go cells), through a
private Vite cache: `driver/private-vite-cache`'s two files in the tree, untracked, each build
with its own cache (`r2/gate.sh`; `r2/readings/gate/`). One worker, no retries, in turns, the
base and the cure taking turns:

| engine | build | turns | the rise (with its presses) | the two let-go cells |
|---|---|---|---|---|
| chromium-phone | round 2's `cure2`, first base | 3 (12:49 to 13:02) | failed 3 of 3, at the 120 ms press (the first press past the close at 368 to 381 px from rest) | passed 3 of 3 |
| chromium-phone | `base`, beside it | 3 | passed 3 of 3 | passed 3 of 3 |
| chromium-phone | `cure7` | 3 (23:49 to 00:05) | passed 3 of 3 | passed 3 of 3 |
| chromium-phone | `base2`, beside it | 3 | passed 3 of 3 | passed 3 of 3 |
| webkit-phone | round 1's cure, first base | 3 (round 1) | failed 2 of 3, at the 120 ms press (18 and 8 of 20 closed) | skipped |
| webkit-phone | `base`, beside it | 3 | passed 3 of 3 | skipped |
| webkit-phone | `cure7` | 3 (00:35 to 00:54) | passed 3 of 3 | skipped |
| webkit-phone | `base2`, beside it | 2 | passed 2 of 2 | skipped |

In webkit-phone the spec skips the let-go cells ("Playwright WebKit's touchscreen can tap but not
drag"). Round 1's WebKit reds were presses that landed on the close and clicks that came 2 to
11 px outside it within one frame: the slide moved under the tap (MB-08, "The hold").

The 120 ms presses in the Chromium turns of `cure7` and the base beside it (`r2/taps.py`):

| build | turn | taps for 20 on time | landed past the close | the close's distance from rest at the read |
|---|---|---|---|---|
| `cure7` | t7, t8, t9 | 26, 23, 31 | 6, 3, 11 | 277.6 to 315.2 px |
| `base2` | t7, t8, t9 | 24, 25, 37 | 4, 5, 17 | 274.5 to 342.8 px |

In WebKit nearly every press came with no frame drawn since the gate's read. The 120 ms
presses of `cure7` took 20, 20 and 22 taps for 20 on time, 0, 0 and 2 landing past the close,
and each of the 60 on time closed the sheet; the base's took 20 and 20. `cure7`'s presses came at 119 to 123 ms
after the open, with the close 297.9 to 315.9 px from rest; the base's came later, at 124 to
140 ms, its page busy with the spring's script, and found the close further on (250.7 to
301.2 px).

In every turn of both builds and both engines the 190, 250 and 400 ms presses landed 20 of 20,
every press that landed on the close closed the sheet, the rise kept one block size on every frame (its spread 0),
and its largest one-frame share of the travel read 0.099 on `cure7` and 0.099 to 0.116 on the
base.

**The leave cells** (repin-leave's `lf`, `wait`, `kwait`, `reopen` and `early` on the detented
Sheet, its page and probes unchanged, built at the base, `cure2` and `cure7`, light and dark, normal
and reduced motion, 390 with touch; `r2/build-rl.sh`, `r2/run-rl.sh`; `r2/readings/mb08/`):

| engine | build | `lf`: green; the event after the close | `wait` | `kwait` | `reopen` and `early` |
|---|---|---|---|---|---|
| Chromium | base | 16 of 16; 373 to 404 ms (Reduce Motion 227 to 263) | 28 of 28 | 28 of 28 | 6 of 8 |
| Chromium | `cure2` | 16 of 16; 409 to 425 ms (233 to 265) | 27 of 28 | 28 of 28 | 6 of 8 |
| Chromium | `cure7` | 16 of 16; 409 to 425 ms (231 to 267) | 27 of 28 | 28 of 28 | 7 of 8 |
| WebKit | base (round 1) | 16 of 16; 393 to 409 ms (220 to 233) | 28 of 28 | 28 of 28 | 7 of 8 |
| WebKit | round 1's cure | 16 of 16; 407 to 425 ms (219 to 234) | 26 of 28 | 28 of 28 | 6 of 8 |
| WebKit | `cure7` | 16 of 16; 403 to 431 ms (221 to 233) | 27 of 28 | 28 of 28 | 6 of 8 |

`lf` is green where `leave-finished` comes one to three frames after the sheet's last painted
frame with nothing on screen at the event; it was, in every cell of every build. The slide's
event comes 10 to 35 ms later than the base's, since the box slides its whole height. The red
`wait` cells are the probe's own cap, which mirrors atlas's 400 ms: on `cure7` it ended the wait
at 412 ms in Chromium, two ms before the sheet's last painted frame (414), and at 406 against
415 in WebKit, each in the dark cell; on `cure2` at 407 against 413. The red cells of the last column are the same cap, in `early`'s close made
while the sheet is still opening, which leaves for longer: the cap ended atlas's wait at 404 to
413 ms, before the sheet's last painted frame on the base (408 to 413 ms, red in both engines)
and on the slide (433 to 447 ms). Those are the reasons for atlas's cap note in SITES.md.

### Not run

- A finger's drag in WebKit (Playwright's WebKit has no touch input on macOS beyond its tap);
  iOS Safari, an iPhone. Whether a finger's tap on a moving sheet misses without the hold was
  not read; the hold makes the question moot for a press on the sheet.
- The exits gate's cells other than the sheet's (`-g "sheet · "` only), and the rest of the
  visual suite.
- A finger that catches a closing sheet: the closing sheet is inert in a browser; read from the
  code only.
- Atlas's route change with its cap, and keyframes.js's landscape fling to the peek: read from
  their code (SITES.md).

## Units, typecheck, bytes

- **Units.** The whole suite on `cure7`, two workers (`r2/post7.sh`; `r2/readings/unit-cure7.log`):
  2,767 passed, 28 failed, 5 expected to fail, in 316 files. The 28 are round 1's 28 on the
  base, in the same six files (`easing.contract`, `drive-tokens`, `boot-graph`,
  `ci-sparse-checkout`, `gate-register`, `dissolve`; `readings/unit-base.log`), and none is the
  sheet's: each reads a `docs/` file that `git archive` leaves out of the tree, or wants the demo
  build (`dist-demo/index.html`). The sheet and dialog folders on `cure8` (`r2/check8.sh`;
  `r2/readings/unit-sheet-dialog-cure8.log`): 142 passed in 21 files. The whole suite was not
  run on `base2` this round.
- **Typecheck.** `vue-tsc --noEmit` on `cure7` (`r2/readings/tsc-cure7.log`): the source passed,
  and the test project failed at `sheet-travel.test.ts` line 71, where the mock's `startTime`
  getter gives `number | null` and its setter took `number`. `cure8` types the setter
  `number | null` (a start time of null leaves the animation as it is); on `cure8`
  (`r2/readings/tsc-cure8.log`) both pass.
- **Bytes.** The base 3,152,294, the cure 3,163,999 (`r2/readings/bytes-base2.log`,
  `bytes-cure7.log`); LANDING.md has the ratchet.

## Not run in this round

- iOS Safari, an iPhone, an iPad: no device. Every engine reading is Playwright's headless
  Chromium 149.0.7827.55 or WebKit 26.5.
- No consumer's own page: atlas, Home Assistant and keyframes.js are read from their code and
  through copies of their sheets on the witness pages.
- No tree with the dock-rail rows or the other ports rows beside these: they share no file with
  them (LANDING.md). The merge that landed (`8a6228b55`) is in the base, built and run.
- Runs stopped, and not run again (`r2/readings/chain.log`). No run was refused by the guard; it
  waited for headroom at loads of 37 to 70 and for the WebKit lock, and warned of the armed zone
  watch on every run, which is a warning only.
  - 12:47, the first WebKit block (`r2/webkit.sh`), stopped by this seat while it waited for the
    lock, before it ran anything, so the Chromium steps ran first.
  - 13:00, `chain2`, stopped while it waited, nothing run.
  - 14:01, `c-tap4` (the 120 ms tap on `cure4` at 120 and 190 ms), cut short by the stop for the
    zone reboot at 14:06; it left no readings. `cure4` is superseded, and `cure7`'s 120 ms taps
    are read in the gate and in `diag-d8`.
  - 14:06 to 23:04, the round itself, for the zone reboot; resumed from its own files.
  - 23:18, `chain6`, stopped by this seat once `diag-d5-cure5` read the 120 ms misses again, so
    the cure could be cut again before the WebKit block; `diag-d5-base2`, running, was then
    stopped by the guard ("KILLED: caller died") part way through. The base's rise cell was read
    again in `diag-d7` and `diag-d8`.
  - 00:07, `chain7`, stopped by this seat: its one long WebKit block had waited for the lock
    since 23:35 and run nothing. Its Chromium steps ran in `chain7c` meanwhile, and its WebKit
    steps went as short holds in `chain8w`.
  - One build of `cure6`'s witness page (2 s) ran outside the guard; every other build, test,
    probe and server ran through it.
  - The WebKit lock was contended all night. `chain7`'s one block waited 32 minutes (23:35 to
    00:07) and ran nothing; `chain8w`'s five short holds waited 28 minutes for the first (00:07
    to 00:35), then 0 to 6 minutes each, and each ran 2 to 6 minutes; every one exited 0. While
    the WebKit holds waited, the Chromium steps ran in `chain7c`, one at a time with them.

## Running it again

Round 2's tools are in `r2/` and write to `r2/readings/`; round 1's are in `tools/` and write
to `readings/`. Every browser run goes through the guard, WebKit under `--exclusive webkit`.

- `r2/cut.sh`: the round-2 rows applied in order onto the base into the `cure2` branch, and the
  patches written (`r2/readings/cut.log`); `r2/apply.sh`: every apply check
  (`r2/readings/apply.log`).
- `r2/build.sh base,cure,cure2`: the witness page at each branch into `trees/dist-r2/<label>`;
  `r2/run.sh <engine> <port> <out> <groups> [labels]` serves it and runs `r2/probe.mjs`
  (groups `head`, `headclick`, `touch`, `wheel`, `ha`, `grab`, `rev`, `hold`, `closeat`);
  `python3 -I r2/film.py r2/readings/<out>.json` and `r2/sum.py` print its cells.
- `r2/build-rl.sh` and `r2/run-rl.sh <label> <engine> lf,wait,kwait,x`: repin-leave's critic's
  page and probes at the base and `cure2`.
- `r2/gate.sh <label> <project> <tag>`: the exits gate's sheet cells through a private Vite
  cache.
- `r2/chain.sh` to `chain5.sh`, with `r2/webkit.sh` (every WebKit step in one hold of the lock):
  the browser runs before the reboot in order (`r2/readings/chain.log`, a log per step).
- Resumed: `r2/rebase.sh` made `rc4`, `base2` and `cure4`; `r2/diag.sh <label> chromium-phone
  <tag>` runs the gate's rise cell alone with every tap kept, and `python3 -I r2/taps.py
  r2/readings/gate/<file>.json` prints it; `r2/run-phase.sh <engine> <port> <out> <labels>` runs
  `r2/phase.mjs`, the open's box filmed from the open; `r2/cut7.sh` writes the patches and checks
  every apply (`r2/readings/cut7.log`); `r2/chain7c.sh`, the Chromium steps, each yielding to a
  WebKit hold so one heavy run goes at a time, and `r2/chain8w.sh`, the WebKit steps as short
  holds of the lock (`r2/webkit8.sh`), run side by side; `r2/post7.sh`: the bytes, the typecheck
  and the whole unit suite on `cure7`.

## The trees

The lane's trees, every reading taken from them. The permission check refused this seat's first
removal (`trees/dist-r2/cure6`, about 00:30 on 2026-12-04), so none was removed and none was tried
again; each is left for the owner and logged as not deleted in
`~/.dev-logs/disk-reclaim/DELETED.tsv`:

| path, under this folder | size | what |
|---|---|---|
| `trees/sr` | 35 MB | the lane's tree, its own git root, every branch named above; on `cure7`, clean |
| `trees/dist-r2` | 29 MB | the witness page built at `base`, `base2`, `cure` to `cure7` |
| `trees/dist-rl` | 16 MB | repin-leave's page built at `base`, `cure`, `cure2`, `cure5`, `cure7` |
| `trees/.vite-cache-base`, `-base2`, `-cure`, `-cure2`, `-cure3`, `-cure5`, `-cure6`, `-cure7` | 10 to 11 MB each | the exits gate's private Vite caches |
| `trees/m953`, `trees/pr`, `trees/dist-pr` | 16, 33 and 9.6 MB | round 1's, already logged as not deleted |
| `trees/critic1`, `critic1-dist`, `critic1-dist2` | 28, 6.4 and 6.4 MB | the round-1 critic's, already logged as not deleted |
| `r3` | empty | a folder made by mistake this round; the permission check refused its removal twice |
