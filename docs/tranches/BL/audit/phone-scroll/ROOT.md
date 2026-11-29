# The page scrolling under glass's phone surfaces: the root, the cure, the witnesses

O-419 (the owner, 2026-11-23: "the dropdowns scroll the entire screen when using them" and
"the filter drawer scrolls the entire screen, too, on mobile"), O-348 (2), O-347 (1). Read on
`release/11.1.1` at `108fd6051` (the tip on 2026-11-23 11:20; both trees below are that
commit's `src`). This record is the first row of 11.1.2: the build takes `cure.patch` alone,
which carries `scrim.patch`'s law (the cure's fourth round, next, and the third round under
it). The sections after it are the earlier rounds, kept as they stood, with a line where a
later round withdrew a claim.

## The cure's fourth round (2026-11-28)

The third round's critic (VERIFY.md, "Round 3 of the cure: the critic") found the cure of
the owner's report holding, and four items blocking in the rows folded in beside it: G-4's
reach made a sideways scroll under `scroll` and moved a body that pads itself; the record
told atlas its `overflow: visible` override was redundant; the scope's MB-07 and MB-11 went
unanswered; and GL-11's gutter was read failing and left uncured. This round answers the
four and the critic's notes. Read on `release/11.1.1` at `82d8691c8`, whose `src` and
`tests` are unchanged since `f4a6ccaca`, where the third round read.

`cure.patch` is one patch (sha256 `062aad68…1caa`): 20 files (15 in `src`, 5 tests). It
applies with `patch -p1` to a `git archive` of `release/11.1.1` with no offset and no fuzz,
and the tree it makes is the cured tree the witnesses read, file for file. With the atlas
lane's patch (`design/atlas-rows-1112/cure.patch`, sha256 `b66d6735…357f`, unchanged since
16:32) it applies in either order with no offset and no fuzz, and both orders give the same
tree; `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cured tree and on that
combined tree, and the unit suites pass on the combined tree (the witnesses, below). The
third round's patch is kept beside it as `cure-round3.patch`; `scrim.patch` stays in this
folder unchanged and is carried inside `cure.patch`; `detents.patch` stays out of 11.1.2
(atlas's (d) is still open) and still applies over the cure. Nothing is committed.

One item needs the orchestrator: the scope's line for MB-07 asks for a tap beside a
non-modal sheet that presses nothing, which would take the tap atlas's entity sheet stays
open for. This round keeps the strip live and proposes the line's amendment (item 3).

### The iPhone gate (it replaces the third round's)

On the 11.1.2 candidate in Safari on the owner's iPhone; the build names the candidate's
URL. Note the iOS version first (Settings > General > About). Hold the phone upright for
steps 1 to 13 and 15; step 14 repeats four of them with the phone held sideways. Steps 1
and 5 gate the ship: if either acts, the build cures it in the same change.

1. Scroll the page a little, open a Select with four options, and swipe up and down on
   the options. The page stays still, the Select stays open, and nothing is picked.
2. Open a Select with a long list and swipe on the list. The list scrolls and the page
   does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each. Each
   closes, and nothing under the finger is pressed. Then do the same with a menu and a
   popover that make the page behind them inert, and with a menu opened by a long press.
4. Open the filter drawer shaped like the reading site's: it rises from the foot of the
   screen to nine tenths of its height and has its own scrolling list of filters. Swipe
   on its list, on its header, and on the strip of page above it. The page does not
   move, and the drawer stays open. Then tap the button in the strip above it. The strip
   is not dimmed while the drawer is open; the tap closes the drawer, and the button
   acts.
5. In the drawer, start a swipe on a Select's field. The Select does not open.
6. In the same drawer, scroll its list down a little, then swipe up on it, and do it
   again with the list at its top. Note whether the list follows the finger each time,
   or whether the first swipe moves nothing.
7. Tap the dim area behind a dialog, a sheet and the command palette. Each closes. In a
   dialog with a text field, type in the field, then tap the dim area of a dialog that
   refuses to close: the caret stays in the field and the keyboard stays up.
8. Open and close, one at a time, a Select, a menu, a popover, a dialog, a sheet from the
   foot, the drawer and a sheet that rests at several heights. Watch each as it opens and
   as it closes, closing it once by its own button or a row, once by a tap beside it or on
   the dim area, and once by the button that opened it where that button is still in
   reach. Each one grows, slides or fades in and out; none appears or vanishes at once,
   none jumps or narrows as it closes, and no strip of it is left on screen in the moment
   before it goes. The dim behind the sheet that rests at several heights fades in and
   out with it.
9. In a sheet or a dialog with a text field, tap the field so the keyboard comes up, then
   swipe on the sheet, on its list and on the page beside it. Note whether the page
   behind moves. It may: iOS lets the page scroll while the keyboard is up, and that is a
   known limit of this fix.
10. In a dialog with a menu, open the menu and tap a button on the dialog beside it. Note
    whether the button acts.
11. At every open and close, watch the address bar and the page. Neither jumps.
12. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
13. Open a surface and start a swipe at once, without lifting the finger between the tap
    and the swipe. Note whether the page moves.
14. Hold the phone sideways and repeat steps 1, 3, 4 and 8. At this width the reading
    site's filter drawer is a rounded panel about 26rem wide, set in from the screen's top
    and right edges by a small margin, as tall as its content up to the screen's height
    less two margins: open the drawer shaped like it and swipe on its list, its foot and
    the page beside it, and the page does not move. Close it by each way it closes; no
    strip of it is left at the edge before it goes.
15. Open a sheet that rests at several heights and holds a row a little wider than the
    sheet, and swipe sideways on that row and on the rest of the sheet's body. Nothing
    moves sideways, and the body still scrolls up and down.

### The four items

**1. G-4's reach crossed the region's edge.** Cause: the third round gave the detented
body `padding-inline: 4px` and `margin-inline: -4px` so a focus ring at its edge would stay
inside its clip, but the region had no inline padding of its own, so the body's box ran
4 px past the region on each side. Under `scroll` the region is itself a scroller
(`overflow-y: auto`, so `overflow-x` computes to `auto`), and those 4 px became a sideways
range. Cure: the region takes the same reach from the plate's padding, as the body does
from the region's: `padding-inline` of the reach and `margin-inline` of minus the reach
on the detented region, so its rows keep their place and the body's box ends at the
region's padding edge, inside it; and under `scroll` the detented region takes
`overflow-x: hidden`, so it scrolls on the block axis only, as its body does. The reach is
one private custom property on the detented plate, the ring's width and the `.focus-ring`
recipe's 2 px offset (`calc(var(--focus-ring-width) + 2px)`, 4 px).

| arm | engine | tree | region overflow-x, scrollWidth/clientWidth, script reaches | body overflow-x, scrollWidth/clientWidth, script reaches | edge x (header x) | swipe: region, body | wheel: region, body | ring whole |
|---|---|---|---|---|---|---|---|---|
| no scroll | chromium | plain | visible, 364/364, 0 | auto, 374/364, 10 | 13 (13) | 0, 10 | 0, 10 | False (-1 against 13) |
| no scroll, body padded 16 | chromium | plain | visible, 364/364, 0 | auto, 374/364, 10 | 29 (13) | 0, 10 | 0, 10 | True (15 against 13) |
| scroll | chromium | plain | auto, 364/364, 0 | auto, 374/364, 10 | 13 (13) | 0, 10 | 0, 10 | False (-1 against 13) |
| scroll, body padded 16 | chromium | plain | auto, 364/364, 0 | auto, 374/364, 10 | 29 (13) | 0, 10 | 0, 10 | True (15 against 13) |
| no scroll | chromium | cure | visible, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | 0, 0 | 0, 0 | True (9 against 9) |
| no scroll, body padded 16 | chromium | cure | visible, 372/372, 0 | hidden, 382/372, 10 | 25 (13) | 0, 0 | 0, 0 | True (21 against 9) |
| scroll | chromium | cure | hidden, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | 0, 0 | 0, 0 | True (9 against 9) |
| scroll, body padded 16 | chromium | cure | hidden, 372/372, 0 | hidden, 382/372, 10 | 25 (13) | 0, 0 | 0, 0 | True (21 against 9) |
| no scroll | webkit | plain | visible, 364/364, 0 | auto, 374/364, 10 | 13 (13) | not driven | 0, 10 | False (9 against 13) |
| no scroll, body padded 16 | webkit | plain | visible, 364/364, 0 | auto, 364/364, 0 | 29 (13) | not driven | 0, 0 | True (25 against 13) |
| scroll | webkit | plain | auto, 364/364, 0 | auto, 374/364, 10 | 13 (13) | not driven | 0, 10 | False (9 against 13) |
| scroll, body padded 16 | webkit | plain | auto, 364/364, 0 | auto, 364/364, 0 | 29 (13) | not driven | 0, 0 | True (25 against 13) |
| no scroll | webkit | cure | visible, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | not driven | 0, 0 | True (9 against 9) |
| no scroll, body padded 16 | webkit | cure | visible, 372/372, 0 | hidden, 372/372, 0 | 25 (13) | not driven | 0, 0 | True (21 against 9) |
| scroll | webkit | cure | hidden, 372/372, 0 | hidden, 382/372, 10 | 13 (13) | not driven | 0, 0 | True (9 against 9) |
| scroll, body padded 16 | webkit | cure | hidden, 372/372, 0 | hidden, 372/372, 0 | 25 (13) | not driven | 0, 0 | True (21 against 9) |

`witness-r6.mjs` `g4`: a detented bottom Sheet at 390x844 by touch whose body holds a block
10 px wider than the body and a button at its inline-start edge, with and without `scroll`,
and with and without 16 px of the site's own inline padding on the body (an unlayered rule,
as keyframes.js pads its sheet's first row). "Script reaches" is the `scrollLeft` a script
gets by setting it to 20; "edge x" is the button's left edge against the header's; the
swipe is a 200 px sideways CDP touch drag (not driven in WebKit, which has no touch move)
and the wheel five sideways turns of 40 in a touch context without the mobile flag; "ring
whole" reads the left edge of the button's focus ring, focused from the keyboard, against
the left edge of the body's clip, and the focus move scrolled nothing sideways on the cure. On
the third round's patch the critic read the `scroll` region at 368/364 with a `scrollLeft`
of 4 (`data/c3/g4scroll-chromium-cure.json`); on this cure the region is 372/372 with none,
in both engines and every arm. No swipe or wheel moves the region or the body sideways on
the cure, the ring is whole in every arm, and an unpadded body's edge stays at the header's
x 13.

A body that sets its own inline padding is the cost, and it cannot be avoided. The ring
needs the body's clip 4 px outside its content, so the body's box must stand 4 px outside
where its content sits; a body's own padding is measured from its box, and glass cannot
tell a body that pads itself from one that does not. A rule that leaves an unpadded body
in place (padding and a negative margin) moves a body that pads itself 4 px out, because
its own padding replaces glass's and the margin stays; a rule that leaves a padded body in
place (padding, no margin) moves every unpadded body's content 4 px in from its header and
footer. This round keeps the unpadded body in place: glass's own sheets and atlas's two
detented sheets (its filter drawer and its entity sheet), whose region children do not pad
themselves inline. The padded arm above shows the cost: its content sits at x 25 on the cure
against 29 on 11.1.1. keyframes.js is the one consumer read here whose region child pads
itself: its upright-phone controls sheet is `:detents` with `scroll` (`ControlsPaneWrapper.vue:251-256` on `origin/master`), and its
first row, `.sheet-head-row`, pads itself from an unlayered rule
(`ControlsPaneWrapper.css:381-387`), so on the cure that row's Reset and channel Select
stand 4 px further out than its pane's cards, which sit in a `display: contents` slot and
are not the rule's target. Its remedy is `margin-inline: 0` beside its own padding; the
rule's comment in `sheet/styles.css` says so. Home Assistant's phone sheet body sets its
own unlayered `margin-inline`, padding and `overflow` (`tiles/css/sheet.css:73-83` on
`master`), so it is unchanged; its region is not a scroller (no `scroll`), so the body's
reach past the region's padding paints whole inside the plate.

What stays as it was: a body 10 px wider than its region gives no sideways scroll to a
finger or a wheel, but a script that sets its `scrollLeft` still reaches 10, and a focus
move into the wider part can scroll it into view. `overflow: hidden` keeps a scroll
container; only `clip` would remove the range, and `clip` beside `overflow-y: auto`
computes to `hidden`.

**2. atlas's override stays.** The third round said atlas's `overflow: visible` on its
drawer's region child "becomes redundant"; it does not, and that line is withdrawn where it
stands. atlas's drawer body reaches 12 px into the sheet's inline-end padding to run its
scroll bar there (`FilterPanel.vue:663-673` at the live line), and glass's reach is the
ring's 4 px:

| override | engine | tree | child overflow-x | child scrollWidth/clientWidth | script reaches | body past the clip | head x, first row x |
|---|---|---|---|---|---|---|---|
| without | chromium | plain | auto | 376/364 | 12 | 12 | 13, 13 |
| with | chromium | plain | visible | 376/364 | 0 | None | 13, 13 |
| without | chromium | cure | hidden | 380/372 | 8 | 8 | 13, 13 |
| with | chromium | cure | visible | 380/372 | 0 | None | 13, 13 |
| without | webkit | plain | auto | 376/364 | 12 | 12 | 13, 13 |
| with | webkit | plain | visible | 376/364 | 0 | None | 13, 13 |
| without | webkit | cure | hidden | 380/372 | 8 | 8 | 13, 13 |
| with | webkit | cure | visible | 380/372 | 0 | None | 13, 13 |

Without the override the cure clips 8 of atlas's 12 px and leaves an 8 px range a script
or a focus move can scroll; with it nothing is clipped, there is no range, and the drawer's
head and rows stand where they do on 11.1.1 (x 13). Glass cannot take atlas's 12 px as its
reach: that is the plate's whole padding, and a body that pads itself would then move 12 px
out instead of 4. So atlas keeps the override; the note says so, and its third ask is now
to keep it and check the rows at 390.

**3. MB-07 and MB-11: the strip above a non-modal sheet.** The scope's line (2026-11-28,
O-440): "The strip above a sheet: the round reads whether a non-modal detented sheet's strip
dims with the detented scrim law and says so; the tap there closes the sheet and presses
nothing either way."

The read (`witness-r6.mjs` `strip`: atlas's phone drawer at 0.9, 390x844 by touch, with
reka's own outside press and with atlas's `@interact-outside.prevent`):

| outside press | engine | tree | scrims | at the strip | strip pixels the same | root | tap on the press target: pressed, drawer open |
|---|---|---|---|---|---|---|---|
| reka | chromium | plain | 0 | div.ps-block | True | visible | 1, False |
| prevented | chromium | plain | 0 | div.ps-block | True | visible | 1, True |
| reka | chromium | cure | 0 | div.ps-block | True | hidden | 1, False |
| prevented | chromium | cure | 0 | div.ps-block | True | hidden | 1, True |
| reka | webkit | plain | 0 | div.ps-block | True | visible | 1, False |
| prevented | webkit | plain | 0 | div.ps-block | True | visible | 1, True |
| reka | webkit | cure | 0 | div.ps-block | True | hidden | 1, False |
| prevented | webkit | cure | 0 | div.ps-block | True | hidden | 1, True |

The strip does not dim, on either tree, in either engine. A non-modal root renders no
scrim (`dialog/ModalOverlay.vue:70`, `v-if="root.modal.value"`), the point at (150, 40) is
the page's own block, and a screenshot of a band of the strip is the same, byte for byte,
before the open and while open. A tap on the button in the strip presses it in every arm;
with reka's own outside press the drawer closes on that tap, and with atlas's prevent it
stays open (on atlas, atlas's arbiter closes it).

The second half is not built, and this record asks the orchestrator to amend the line. A
tap beside a sheet can press nothing only if glass lays its clear layer under the sheet,
and a layer under a non-modal sheet takes every press beside it, the presses a site keeps
the sheet open for included. atlas's own entity sheet is such a site: it is non-modal, and
its outside press keeps it open when the press lands on a figure (`EntityDetail.vue:326-335`
at the live line), so a tap on the next mark adds that mark while the sheet stays.
`witness-r6.mjs` `chord` builds it:

| engine | tree | after the open | a tap on the figure: open, runs | the same with a clear layer under the sheet: open, runs |
|---|---|---|---|---|
| chromium | plain | open True, root visible | True, 1 | False, 0 |
| chromium | cure | open True, root hidden | True, 1 | False, 0 |
| webkit | plain | open True, root visible | True, 1 | True, 0 |
| webkit | cure | open True, root hidden | True, 1 | True, 0 |

On both trees, in both engines, the tap on the figure runs and the sheet stays. With a clear
layer put under the sheet by the script, as glass lays one under a Select, the same tap
lands on the layer and the figure's tap does not run: in Chromium the sheet closes, and in
WebKit it stays open with nothing run. keyframes.js's controls sheet rests on the same
contract: it is non-modal so that "the page-behind stage stays visible +
interactive" (`ControlsPaneWrapper.vue:194-203`). The live-behind contract in
`sheet/styles.css` promises a `modal={false}` sheet the page's pointer events, and a layer
would break it on every touch screen. Apple's nonmodal sheet is the same: "Without a
dimming view, the undimmed area around the sheet responds to user interaction, allowing for
a nonmodal experience." (UIKit, `UISheetPresentationController.largestUndimmedDetentIdentifier`),
and "When a nonmodal sheet is onscreen, people use its functionality to affect the parent
view without dismissing the sheet." (HIG, Sheets; both read again on developer.apple.com
on 2026-11-28). The sheet that should dim its strip and spend the tap beside it on the close
is the modal sheet: its scrim dims the strip with the detented
scrim law and takes the tap, closing the sheet and pressing nothing (ModalScrim, as the
third round reads it). So the rule stands as the third round wrote it, and the record
proposes this line for the scope in place of the one above:

> The strip above a sheet: a non-modal sheet's strip does not dim and stays live, so a tap
> there reaches the page, and closes the sheet unless the site keeps it open; a sheet whose
> strip should dim and spend the tap on the close opens modal, whose scrim does both with
> the detented scrim law. atlas is told why (its entity sheet's next-mark tap needs the live
> strip) and how (its drawer can open modal on a phone, or its arbiter can spend the click
> that follows the press it closes on).

The note to atlas says this. The rest of MB-07 is this cure: a gesture on a sheet, drawer,
dialog or list, or beside one, does not move the page on touch (the third round, unchanged
here), and "a Dialog or Sheet locks the page with its gutter kept" is item 4. MB-11's
Select, menu and popover are the third round's layer, unchanged; its trays, notes and cards
are atlas's.

**4. GL-11's gutter.** `witness-r6.mjs` `gutter` and `gutter-legacy`: 1280x800 with a
mouse, the page parked at 1000, a modal Sheet with `scroll` and a modal Dialog with
`scroll`, read before the open, while open and after a close by Escape. The root's box
(its laid-out width), its `clientWidth`, the centre of a block centred in the page, the
right edge of a fixed box set against the inline end (the page's press target), and the
root's `padding-inline-end`. Two kinds of bar: the overlay bars this Mac draws by default,
and classic bars, by starting the browser through `harness/bin/legacy-bars.sh`, which
passes Cocoa's `-AppleShowScrollBars Always` to the browser process (a Mac set to always
show its bars; Windows and Linux draw classic bars by default). Nothing is written to the
system's settings.

| bars | root bar | surface | engine | tree | before: root box/clientWidth, centre, fixed right, root padding | open | after Escape |
|---|---|---|---|---|---|---|---|
| overlay | native | sheet | chromium | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | chromium | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | native | sheet | chromium | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | chromium | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | native | sheet | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | native | sheet | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | native | dialog | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| overlay | styled | sheet | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| overlay | styled | dialog | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | dialog | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | thin | sheet | chromium | plain | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | thin | dialog | chromium | plain | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | styled | sheet | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | chromium | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | dialog | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | thin | sheet | chromium | cure | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | thin | dialog | chromium | cure | 1269/1269 c 634.5 f 1261 pad 0px | 1269/1280 c 634.5 f 1261 pad 0px | 1269/1269 c 634.5 f 1261 pad 0px |
| classic | styled | sheet | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | chromium | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1265/1280 c 632.5 f 1257 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | native | dialog | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | sheet | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | dialog | webkit | plain | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | styled | sheet | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | webkit | plain | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | native | sheet | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | native | dialog | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | sheet | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | thin | dialog | webkit | cure | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px | 1280/1280 c 640 f 1272 pad 0px |
| classic | styled | sheet | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |
| classic | styled | dialog | webkit | cure | 1265/1265 c 632.5 f 1257 pad 0px | 1280/1280 c 632.5 f 1272 pad 15px | 1265/1265 c 632.5 f 1257 pad 0px |

Cause: with classic bars, read in Chromium, the gutter holds on 11.1.1 for the engine's own
bar (15 px), `scrollbar-width: thin` (11 px) and a bar the page styles with
`::-webkit-scrollbar`: the centred block and the fixed box stay where they were. WebKit did
not take the classic launch: under it, as under the default one, its own bar and `thin`
take no room and its styled bar behaves as an overlay one, so WebKit's classic case is not
read (below, "Not run"). With overlay bars, in both engines, the engine's own bar and `thin`
take no room, so there is nothing to keep; a bar the page styles takes 15 px, and once the
root is hidden the engine keeps only the system bar's width (none) as its gutter, so the
root's box widens by 15 px and the centred block moves 7.5 px. Cure: the lock measures the root's box as it takes hold and pads the root's inline end by the width
the box gained (`root-scroll-lock.ts`), and puts the page's own value back on the last
release. Where the gutter holds the box gains nothing and nothing is padded. A first try
measured `clientWidth`, which Chromium reports without the kept gutter (1265, then 1280
while the centred block stays at 632.5 with classic bars), so it padded where nothing had
moved and pushed the centred block to 625 (`data/r6/try/`); the root's box is the measure
that tracks the layout. A fixed box set against the inline end still moves by the bar in the
overlay-and-styled case (limit 8). No consumer read here styles its root's bar: value.js,
keyframes.js, fourier-analysis, daraksha and gaggle on `origin/master`, atlas's live line
and Home Assistant's `master` have no `::-webkit-scrollbar`, `scrollbar-width` or
`scrollbar-color` on the root. The atlas lane's reading ("the content does not move (x 36
before and while open)") read a block anchored at the left, which cannot show the shift,
and its launch is this record's overlay case with a styled bar in both engines: it keeps
Chromium's bars shown (it drops `--hide-scrollbars`, as `witness-r6.mjs` does, and this Mac
draws overlay bars), and its dialog cells style the root's bar to 15 px in both engines. So
it read the case that moves, with a marker that could not show it. A block centred in the
page shows it (above).

GL-11's Sheet half, read again with the styled bar (`gutter` lane, `gl11-wheel` and
`gl11-close`, a bottom Sheet with `scroll` and a 40-row body, the page at 1004): eight wheel
turns of 300 over a `modal={false}` sheet's region scroll the page from 1004 to 1904 on
11.1.1, in both engines, and leave it at 1004 on the cure (the region's
`overscroll-behavior` reads `contain`); under the modal sheet the page holds on both trees.
After a close by Escape, by the close button and, on the modal sheet, by the scrim, the
page stands at 1004 on both trees. While the modal sheet is open the centred block stands at 640 on
11.1.1 and at 632.5 on the cure, in both engines.

### The critic's notes

1. **atlas's other two non-modal sheets.** The note now names the entity sheet and the
   dictionary sheet: on touch they hold the page while open, the entity sheet's reveal
   scroll survives the hold (a script still scrolls the page, as the critic read), and the
   next-mark tap still reaches the page (item 3).
2. **Ask 2.** It now names any glass surface opened from the drawer and the layer by its
   slot, `[data-slot="overlay-outside"]`, since atlas's arbiter stands aside only for a
   listbox or a menu and a popover's panel is `role="dialog"`. With no layer under a
   non-modal sheet, every element in that slot belongs to a Select, a menu or a popover,
   so treating it as inside the drawer keeps one tap per surface.
3. **The layer's box** is now inline (`position: fixed; inset: 0` in its `style`, with its
   `zIndex` and `pointerEvents`), so it covers the viewport whatever stylesheet the page
   loads; the `fixed inset-0` classes are gone from it.
4. **G-2's trigger route on the detented sheets.** `exits.mjs` adds three cells where the
   trigger is in reach: a non-modal bottom detented sheet with the 760 px body at its 0.7
   rung (`det-free`: Escape, its close, the page's press target, its trigger), atlas's
   phone drawer with its trigger in a bar over its foot (`pdrawer-bar`, the trigger), and a
   non-modal right detented sheet at 1440 (`right-det-free`: Escape, its close, its
   trigger). Read on both trees (below).
5. **Gate step 14** now reads atlas's sideways drawer as atlas draws it
   (`FilterPanel.vue:560-574`): rounded, about 26rem wide, set in from the top and right
   edges, as tall as its content up to the screen less two margins.
6. **The single-tap switch on a tablet** is stated as limit 4.
7. **A modal menu or popover opened inside a held non-modal sheet** is stated as limit 6.
8. **The touch-laptop path** (a touch on a fine primary pointer) is still read only by the
   unit test; every browser context here matches `(pointer: coarse)` when it has touch.

The critic also found that the record put the cure's one Chromium "appears 0.353" on the
side detented sheet down to a dropped frame, where that cell's gap was 10 ms. The critic is
right, and that cause is withdrawn: the step came on a frame 10 ms after the last. This round
read the side detented sheets' opens again on the cure, ten in Chromium (five in
`exits.mjs`, the routes of `right-det` and `left-det`, and five in the critic's `detopen`
lane) and five in WebKit (`exits.mjs`); none shows the step (the witnesses, below). With
the critic's five Chromium opens, that is one open in twenty in Chromium. Its cause is not
known (limit 11).

And the atlas lane's combined tree reads one effect of the layer this record had not named
(its `pop-touch` cell, RED on the combined tree only): on touch, the tap that closes an open
popover by its own trigger lands on the layer, which covers the trigger too, so the popover
closes but the trigger's own click does not run for that tap (2 runs for 3 taps). That is
the layer's rule (the tap that closes the surface presses nothing, the trigger included).
UIKit's popover documents the same default: "When a popover is active, interactions with
other views are normally disabled until the popover is dismissed."
(`UIPopoverPresentationController.passthroughViews`, read again on 2026-11-28.) It is now
stated in the rule below, in limit 12 and in the note; in atlas, the term card's trigger
hangs nothing on that click and the easter-egg marker pins only with Shift held (the atlas
lane's reading), and the figure note's trigger is not read.

### The rule (the third round's, with the trigger stated)

On touch, that is when the primary pointer is coarse or a touch opened the surface, at any
width:

- a swipe begun on an open glass surface or beside it does not move the page, except while
  the keyboard is up or the page is zoomed on iOS (the limits, below);
- a tap beside an open Select, DropdownMenu, ContextMenu or click Popover, modal or not,
  its own trigger included, closes it and presses nothing under it, with one exception:
  beside a menu or a popover opened in a modal Dialog or Sheet, the tap that closes it
  lands on the modal plate and presses what is under it there;
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet, and closes the surface unless the site keeps it open; its strip
  is not dimmed. A sheet that should dim the page and spend the tap beside it on the close
  is a modal one.

With a mouse on a fine pointer nothing changes from 11.1.1 at any width. The scrim's press
change, the scrim law, the exit clock's last frame, the detented region's and body's
block-only scroll, the `scroll` region's `contain` and the lock's width apply to every input
and width.

### The changes (from the third round's patch)

`cure.patch`, 20 files (15 in `src`, 5 tests); against the third round's patch
(`cure-round3.patch`, kept beside it) it changes three files and adds one:

- `sheet/styles.css`: the detented plate names the ring's reach
  (`--_sheet-ring-reach`); the detented region takes it as padding and gives it back as
  margin; the detented region under `scroll` takes `overflow-x: hidden`; the detented body's
  padding and margin read the same property, and its comment states what a body that pads
  itself does.
- `_shared/overlay/root-scroll-lock.ts`: the first acquire measures the root's box before
  and after it hides the root and pads the root's inline end by the width gained; the last
  release puts back the page's own `padding-inline-end` with its `overflow`.
- `_shared/overlay/outside.ts`: the layer's box inline; the comment on the non-modal sheet
  says why it lays no layer.
- `tests/components/_shared/root-scroll-lock.test.ts` (new): the lock pads by the width the
  root's box gains and lets it go, pads nothing where the gutter holds, and measures once
  for nested holds.

Every other file is the third round's, byte for byte.

### The witnesses

The same engines as the third round: Playwright's headless Chromium shell (149.0.7827.55)
and its WebKit (26.5, build 2311, not Safari), from `harness/`, one browser per run and a
new context per cell. `r6-plain` is `release/11.1.1` at `82d8691c8` as it is; `r6-cure` is
it with `cure.patch`. The data are in `harness/data/r6/`, the logs in `harness/logs/r6/`,
and `summarize-r6.py` prints every table here and in the items above from them. The four
items' lanes (`witness-r6.mjs`) ran on both trees in both engines. Every lane the third
round read ran again on the cured tree; in their tables the plain columns are the third
round's tip (`data/r5/`), since `r6-plain`'s `src` and `tests` are `r3-plain`'s, file for
file, and the page's earlier cells are unchanged. The new `exits.mjs` cells ran on both
trees.

**The page under each surface.** `probe.mjs`, as the third round reads it: Chromium by
touch, and WebKit by the wheel, at 390x844 and 844x390. Each cell lists the swipes that
moved the page, or "held", then "list scrolls" when a finger up on the surface's list
scrolled it, and in brackets the root's overflow while open and whether the layer was laid.

Chromium, touch:

| Cell | plain 390x844 | plain 844x390 | cure 390x844 | cure 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -300, page^ +343** (visible, 0) | **pagev -90, page^ +311** (visible, 0) | **pagev -276, page^ +308** (visible, 0) | **pagev -84, page^ +305** (visible, 0) |
| ob-control:0 | held (visible, 0) | held (visible, 0) | held (visible, 0) | held (visible, 0) |
| select:4 | **besidev -331, beside^ +72** (visible, 0) | **besidev -269, beside^ +72**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -305, beside^ +70**, list scrolls (visible, 0) | **besidev -329, beside^ +69**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **besidev -318, beside^ +67** (visible, 0) | **besidev -305, beside^ +64**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **besidev -323, beside^ +69** (visible, 0) | **besidev -332, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -314, beside^ +67**, list scrolls (visible, 0) | **besidev -322, beside^ +64**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -33, plate^ +205, listv -327, list^ +305, besidev -318, beside^ +76** (visible, 0) | **platev -48, plate^ +299, listv -318, list^ +343, besidev -328, beside^ +72** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -28, plate^ +315, listv -310, besidev -308, beside^ +71**, list scrolls (visible, 0) | **platev -48, plate^ +318, listv -330, besidev -321, beside^ +70**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **besidev -341, beside^ +74** (visible, 0) | **besidev -316** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -294, beside^ +69**, list scrolls (visible, 0) | **besidev -313**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls, **closed by besidev**, then on the bare page beside^ +73 (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **besidev -268, beside^ +71** (visible, 0) | **besidev -280, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -294**, list scrolls (visible, 0) | **besidev -289, beside^ +73**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **besidev -280, beside^ +70** (visible, 0) | **besidev -296, beside^ +71**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -321**, list scrolls (visible, 0) | **besidev -294, beside^ +67**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

WebKit, wheel:

| Cell | plain 390x844 | plain 844x390 | cure 390x844 | cure 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) |
| ob-control:0 | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) |
| select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -195, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -40, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **platev -50, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -40, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | **platev -50, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -180, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -140, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

Chromium, a fine pointer at 390:

| Cell | plain 390x844 | cure 390x844 |
|---|---|---|
| select:4 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| dock-select:4 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| drawer:3 | **platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68** (visible, 0) | **platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68** (visible, 0) |
| pdrawer:3 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| popover:2 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |
| dropdown:4 | **besidev -220, beside^ +68** (visible, 0) | **besidev -220, beside^ +68** (visible, 0) |

On the cure every surface holds the page at both sizes in both engines, every long list
still scrolls itself, and the Select, the menu and the popover lay the layer: cell for cell
the third round's cure, but one. In Chromium at 844x390 the modal detented sheet, raised to
its top rung by the swipe up on its list, closed on the probe's next swipe down (which at
the top rung lands on its plate), and the probe's last swipe then moved the bare page. The
third round's two trees settled on the lowest rung there instead. Read again three times on
each tree (`recheck-r6.sh`), the sheet closed on that swipe in three of three on the plain
tree and two of three on the cure, so it is that drag's speed in this lane, on 11.1.1 as on
the cure, and not a change of this round. WebKit by taps (`probe.mjs webkit-touch`, state
only), at both sizes: on the cure each non-modal surface sets the root to `hidden` and the
Select, menu and popover lay the layer, as in the third round.

**A modal Popover, DropdownMenu and ContextMenu, closed by a tap beside them.** `modal.mjs`
on the cure, both engines, both sizes: the tap beside lands on the layer and closes each, a
tap on the press target closes it and presses nothing, and `body` keeps reka's `hidden`
while it is open. The table is the third round's, cell for cell.

**A fine pointer at 390.** Chromium (`probe.mjs fine-chromium`, the table above): the cure
reads as the tip, cell for cell: no hold, no layer, the primary pointer fine, and the wheel
beside each surface moves the page as on 11.1.1. WebKit (`critic-r3.mjs fine`, the critic's
bounded lane): the popover, the menu and the drawer open with no layer and the root
`visible`, and the wheel beside moves the page by 220, as on both trees in the critic's
reading; the Select's click does not return within 10 s, as on both trees there.

**G-2's trigger route, and every exit's frames.** `exits.mjs`, as the third round reads it
(the share of the plate seen on the frame before it unmounts, the plate's size on screen on
that frame, and the painted exit frames), with the three new cells (the critic's note 4):

Chromium:

| Cell:route | plain: seen on the last frame (px on screen), exit frames | cure: the same | scrim plain: first / last / cuts | scrim cure |
|---|---|---|---|---|
| det-free:escape | 0.00 % (390x0), 96 | 0.00 % (390x0), 98 | none | none |
| det-free:close | 0.00 % (390x0), 96 | 0.00 % (390x0), 99 | none | none |
| det-free:press | 0.00 % (390x0), 95 | 0.00 % (390x0), 99 | none | none |
| det-free:trigger | 0.00 % (390x0), 99 | 0.00 % (390x0), 99 | none | none |
| pdrawer-bar:trigger | 0.00 % (390x0), 101 | 0.00 % (390x0), 102 | none | none |
| right-det-free:escape | **4.17 %** (42x900), 75 | 0.00 % (0x900), 79 | none | none |
| right-det-free:close | **4.17 %** (42x900), 75 | 0.00 % (0x900), 72 | none | none |
| right-det-free:trigger | **4.17 %** (42x900), 67 | 0.00 % (0x900), 58 | none | none |

WebKit:

| Cell:route | plain: seen on the last frame (px on screen), exit frames | cure: the same | scrim plain: first / last / cuts | scrim cure |
|---|---|---|---|---|
| det-free:escape | 0.00 % (390x0), 47 | 0.00 % (390x0), 48 | none | none |
| det-free:close | 0.00 % (390x0), 47 | 0.00 % (390x0), 47 | none | none |
| det-free:press | 0.00 % (390x0), 48 | 0.00 % (390x0), 51 | none | none |
| det-free:trigger | 0.00 % (390x0), 48 | 0.00 % (390x0), 47 | none | none |
| pdrawer-bar:trigger | 0.00 % (390x0), 49 | 0.00 % (390x0), 47 | none | none |
| right-det-free:escape | **4.17 %** (42x900), 48 | 0.00 % (0x900), 48 | none | none |
| right-det-free:close | **4.17 %** (42x900), 48 | 0.00 % (0x900), 48 | none | none |
| right-det-free:trigger | **4.17 %** (42x900), 46 | 0.00 % (0x900), 52 | none | none |

On the cure nothing of any Sheet shows on the frame before it unmounts, on all 44 routes in
Chromium and the 42 WebKit drives (its two drag routes need a finger move), the new
cells' trigger routes included. On the tip the two new bottom cells show nothing there
either, and the side detented sheet shows 4.17 % on every route in both engines. The rest
of the table is the third round's on the tip and reads 0.00 % on the cure throughout. Every
exit keeps more than two painted frames (the fewest on the cure: 27 in Chromium, 19 in
WebKit), and the detented scrim shows no cut on the cure in either engine, on the open or
the close. The largest fall in what is seen between two painted frames stays within a fifth
everywhere in WebKit; in Chromium it does too except on the side detented sheets, which
drop 13 to 16 frames per exit in this software lane and fall 0.24 to 0.46 between two
painted frames (0.2 to 0.55 in the third round).

**The side detented sheet's open, again.** The critic's `detopen` lane (`critic-r3.mjs`):
the right detented sheet at 1440 with a mouse, opened five times on the cure, every
animation frame read for the plate's width on screen and the scrim's opacity. At rest the
plate is 1008 px wide and the scrim reads 0.588.

| Open | first frame: plate on screen, scrim | largest one-frame scrim step (from, frame) | largest one-frame plate step, share of its width (frame) | frames read, gaps over 40 ms |
|---|---|---|---|---|
| 1 | 27 px, 0.014 | 0.088 (from 0.376, 22 ms) | 0.101 (22 ms) | 63, 13 |
| 2 | 27 px, 0.014 | 0.110 (from 0.362, 9 ms) | 0.142 (9 ms) | 68, 10 |
| 3 | 27 px, 0.014 | 0.093 (from 0.285, 15 ms) | 0.111 (40 ms) | 50, 11 |
| 4 | 27 px, 0.014 | 0.171 (from 0.236, 15 ms) | 0.178 (15 ms) | 56, 10 |
| 5 | 27 px, 0.014 | 0.105 (from 0.384, 43 ms) | 0.175 (43 ms) | 45, 13 |

The scrim starts at 0.014 with the plate 27 px on screen and rises with the plate: on four
of the five opens its largest step falls on the frame where the plate moves furthest, and
no step starts from under 0.02. The five side detented opens in each engine's `exits.mjs`
(the table above) show no cut either.

**The cells VERIFY confirmed fixed.** `nested.mjs` on the cure, both engines, read as the
third round's table, cell for cell: a menu or a popover in a modal Dialog, a menu in a
`modal={false}` Sheet, a menu in a popover, a popover in a popover, a Select in a modal and
a non-modal Dialog, a chip row in a detented body (Chromium; a 240 px swipe left scrolls it
225 to 388 px and the rung holds), a mouse press lifted outside the sheet, and ModalScrim's
focus. The tip's columns are the third round's.

**Painted frames.** `cuts.mjs` on the cure, 390x844 by touch, every surface and route (48
cells per engine): no cut and no jump in either engine, on the open or the close. The
fewest frames a closing plate showed: 14 in Chromium, 13 in WebKit. Not closed, by the
harness's design, as in the third round: a tap on a plain block beside the two
atlas-shaped drawers, and the phone one's tap on the press target; and in WebKit only, the
same tap beside the free phone drawer.

**Unit tests and the typecheck.** `vitest-r6.sh` (the third round's set and
`root-scroll-lock.test.ts`; two workers). The tip (`r6-plain`): 325 passed, 1 skipped,
1 failed. The cure (`r6-cure`): 338 passed, 1 skipped, 1 failed. The combined tree
(`r6-comb`): 339 passed, 1 skipped, none failed. The one failure on the tip and on the cure
is the harness's page, as in the third round: `dialog-dismiss.test.ts` scans `demo/` and
finds the page's `@interact-outside.prevent`. The combined tree's first run failed the same
file's other test, which asks that one file in `src/components/dialog` binds the dismiss
intents, on four `.orig` backups that `patch` had left beside the files both patches touch
(`DialogContent.vue.orig` among them); with those removed it passes
(`logs/r6/vitest-comb-2.log`). `vue-tsc --noEmit -p tsconfig.src.json` is clean on the
cured tree and on the combined tree.

### The limits (the third round's, updated)

1. **The keyboard up, or the page zoomed, on iOS.** WebKit turns the page's pan back on
   (the third round's item 3), so a swipe can move the page under a held surface. Not
   cured; gate step 9 reads it.
2. **Older iOS and Safari's own open cases.** On iOS 16.4 to 26.3 the root's `hidden` does
   not stop a swipe once the toolbar has collapsed (b/240859); b/317941 and b/299084 are
   still open. Unchanged.
3. **A swipe that becomes a pick or an open on iOS**, now on any touch screen at any
   width. Gate steps 1 and 5.
4. **A tablet.** On an iPad, or any touch screen whose primary pointer is coarse, the page
   beside an open `modal={false}` drawer no longer scrolls by touch while it is open; a tap
   there still reaches the page. The layer under a Select, a menu or a popover takes the
   first tap at every width on touch, so on a tablet a tap on another trigger closes the
   open surface and opens nothing, which sets aside the HIG's "When possible, let people
   close one popover and open another with a single click or tap" there; UIKit's popover
   takes the same default (`passthroughViews`, quoted under the critic's notes).
5. **A touch laptop.** The input is read once, at the open (unit-tested only).
6. **A modal menu or popover** holds the page through reka's body lock, with the sticky
   fault that lock has under a root whose overflow is not `visible`; opened inside a held
   `modal={false}` sheet it meets that lock under the root glass has set to `hidden`, a
   nesting that took no root lock on 11.1.1. No consumer read here nests one.
7. **One document listener**, laid by the first overlay set up, for the page's life.
8. **The lock's width and fixed boxes.** Where the page styles its root's bar and the
   system draws overlay bars, the lock now keeps the page's flow in place, but a fixed box
   set against the inline end still moves by the bar's width while the lock holds
   (1257 to 1272 here, in both engines). With classic bars nothing moves, on 11.1.1 as on
   the cure (read in Chromium).
9. **A body that pads itself** in a detented sheet sits 4 px further out than on 11.1.1
   unless it sets `margin-inline: 0` beside its padding (item 1; keyframes.js's first row).
10. **A body wider than its region** keeps a hidden range a script or a focus move can
    scroll (item 1).
11. **Dropped frames on a wide side sheet, and one step of its dim.** In headless
    Chromium's software lane the side detented sheets at 1440 drop 13 to 16 frames per
    exit on the cure (10 to 17 in the third round, on both trees). Once, in the third
    round's five opens on the cure, the detented scrim stepped from under 0.02 to 0.35 on
    one frame, 10 ms after the last; in the fifteen Chromium opens read since (the
    critic's five and this round's ten) the largest step is 0.171 of its 0.588 rest. The
    cause of that one step is not known. Gate step 8 watches the dim on the device; not
    read on the GPU lane.
12. **The trigger's own click on touch.** The closing tap on an open Select's, menu's or
    popover's own trigger lands on the layer: the surface closes, and the trigger's click
    handler does not run for that tap.

### Not run in this round

- **The iPhone gate.** No iPhone and no Safari were used. Every engine reading here is
  Playwright's headless WebKit 26.5 (build 2311) or Chromium 149, not a shipping browser.
- **A finger swipe in WebKit.** Playwright WebKit has no touch move, so WebKit's swipe
  readings are wheel turns, and the strip's and the G-4 cells' swipes there are not driven.
  iOS's own pan under a held surface, the keyboard-up limit, the toolbar-collapse limit and
  a swipe begun before the open settles are read only on the gate.
- **An iPad, a touch laptop (its path is the unit test's), Firefox, Android Chrome.**
- **Classic bars in WebKit.** Playwright's WebKit did not take `-AppleShowScrollBars Always`
  (its own bar and `thin` take no room under that launch), so the gutter with classic bars
  is read in Chromium only; WebKit's styled bar is read, and the cure holds it.
- **The Select by a fine pointer in WebKit.** WebKit's fine lane is the critic's bounded one
  (the popover, a menu and the drawer); a mouse never reaches the Select's trigger in that
  engine's lane.
- **The GPU lane.** The dropped frames on the side detented sheets are the software lane's.
- **The release battery** (the release script's gates and pixel floors) on the cured tree.
- **atlas (d)**, and no consumer page was run on the cure: atlas's entity sheet, its drawer
  and keyframes.js's controls sheet are read here through the harness's cells shaped like
  them, not on the sites.

### Running it again

Three plain directories under `trees/`, each a `git archive` of `release/11.1.1` at
`82d8691c8` less `docs/`, `tests/docs/` and `tests-visual/`, with `node_modules` linked
from the main checkout: `r6-plain` as it is, `r6-cure` with `cure.patch`, and `r6-comb`
with `cure.patch` and then the atlas lane's `cure.patch` (unit tests and the typecheck
only). `build-tree.sh` builds the page into the first two; its wrapper now also takes
`?rootbar=styled|thin`, which styles the root's bar before the page grows tall (WebKit does
not redraw a bar styled after it is drawn). `chain-r6.sh` runs, one after another under the
guard, the cured tree's build, `batch-r6-chromium.sh`, `batch-r6-webkit.sh` (under
`--exclusive webkit`) and `vitest-r6.sh` on the three trees, then the combined tree's
typecheck; the batches start both `vite preview` servers on 5481 and 5482
(`serve-pair-r6.sh`) and stop them by PID on exit. `make-patch-r6.sh <plain> <cure> <out>`
cuts the patch, and `summarize-r6.py` prints the tables, the fifth pass's lanes through
`summarize-r5.py` with the plain tree's files from `data/r5/`. New this pass:
`witness-r6.mjs` (its `sheet`, `gutter` and `gutter-legacy` lanes), `bin/legacy-bars.sh`
(the classic-bar launch), `dbg-bar.mjs` (what bar each engine draws, by style), three cells
in `exits.mjs`, and in the page `scroll=1` on `g4`, `bar=1` on `pdrawer` and the `chord`
cell. The first Chromium try (`try-r6.sh`) is in `data/r6/try/` and `logs/r6/try/`: its
plain `g4` cells failed on a helper the page could not see (fixed, and read again in the
battery), and its cured gutter lanes ran the lock's first measure (above).
`recheck-r6.sh` reads the detented sheet's cell at 844x390 three times on each tree (above),
and `vitest-comb-2.log` is the combined tree's second unit run.

**The stops and the refusals.** The first try was stopped by this seat after its cured
sheet lane, since the lock's measure changed after it; a queued WebKit read of the classic
launch (`dbg-bar.mjs`) was stopped by this seat while it waited for the WebKit lock and
folded into the battery's `gutter-legacy` lane (both in `logs/r6/`). The WebKit battery
waited 40 minutes for the machine's WebKit lock, held by another session's run. The guard
refused no run and stopped none. The three trees and the three trees of the patch's last
application check (`trees/p4-a`, `trees/p4-ab`, `trees/p4-ba`; 15, 15 and 12 MB, and 9.2 MB
each) are not deleted: this
session's permission settings refused their removal, so they stand for the owner or the
next seat to remove and log in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The combined tree's
four `.orig` backups were removed (above).

## The cure's third round (2026-11-28)

The second round's last verifiers left six items blocking (VERIFY.md, last section). This
round, the cure's third (the record's fifth pass of readings, after rounds 1 to 4 below),
answers all six and folds in five rows that the 11.1.2 scope places with it: the detented
scrim law (`scrim.patch`), G-2 (what a Sheet shows on the frame before it unmounts), G-4
(the detented body scrolls sideways), GL-11's Sheet half and GL-13 (built in the atlas
lane, not here). Read on `release/11.1.1` at `f4a6ccaca`, whose `src` and `tests` are
unchanged since `ca61ce5b6`, where the fourth round read; the branch has since moved to
`82d8691c8` by documentation only (`git diff f4a6ccaca 82d8691c8 -- src tests demo` is
empty). 11.1.1 shipped without `scrim.patch`.

`cure.patch` is now one patch: 19 files (15 in `src`, 4 tests), and it carries the scrim
law, so `scrim.patch` is not applied beside it. It applies with `patch -p1` to a `git
archive` of `release/11.1.1` with no offset and no fuzz, and the tree it makes is the cured
tree the witnesses read, file for file. With the atlas lane's patch
(`design/atlas-rows-1112/cure.patch`, as it stood at 16:32 on 2026-11-28, sha256
`b66d6735…57f`, and before that at 14:12, `9d1cd427…3a4`) it applies in either order, with
no offset and no fuzz, and both orders give the same tree; `vue-tsc --noEmit -p
tsconfig.src.json` is clean on the cured tree and on that combined tree, and the unit suites
pass on the combined tree. `cure-round2.patch` and the fourth round's `cure.patch` are
superseded by it (the latter is in git history at this path); `scrim.patch` stays in this
folder unchanged; `detents.patch` stays out of 11.1.2 (item 4) and still applies over the
cure. Nothing is committed.

### The iPhone gate (third round; replaced by the cure's fourth round, above)

On the 11.1.2 candidate in Safari on the owner's iPhone; the build names the candidate's
URL. Note the iOS version first (Settings > General > About). Hold the phone upright for
steps 1 to 13; step 14 repeats four of them with the phone held sideways. Steps 1 and 5
gate the ship: if either acts, the build cures it in the same change.

1. Scroll the page a little, open a Select with four options, and swipe up and down on
   the options. The page stays still, the Select stays open, and nothing is picked.
2. Open a Select with a long list and swipe on the list. The list scrolls and the page
   does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each. Each
   closes, and nothing under the finger is pressed. Then do the same with a menu and a
   popover that make the page behind them inert, and with a menu opened by a long press.
4. Open the filter drawer shaped like the reading site's: it rises from the foot of the
   screen to nine tenths of its height and has its own scrolling list of filters. Swipe
   on its list, on its header, and on the strip of page above it. The page does not
   move, and the drawer stays open.
5. In the drawer, start a swipe on a Select's field. The Select does not open.
6. In the same drawer, scroll its list down a little, then swipe up on it, and do it
   again with the list at its top. Note whether the list follows the finger each time,
   or whether the first swipe moves nothing.
7. Tap the dim area behind a dialog, a sheet and the command palette. Each closes. In a
   dialog with a text field, type in the field, then tap the dim area of a dialog that
   refuses to close: the caret stays in the field and the keyboard stays up.
8. Open and close, one at a time, a Select, a menu, a popover, a dialog, a sheet from the
   foot, the drawer and a sheet that rests at several heights. Watch each as it opens and
   as it closes, closing it once by its own button or a row, once by a tap beside it or on
   the dim area, and once by the button that opened it where that button is still in
   reach. Each one grows, slides or fades in and out; none appears or vanishes at once,
   none jumps or narrows as it closes, and no strip of it is left on screen in the moment
   before it goes. The dim behind the sheet that rests at several heights fades in and
   out with it.
9. In a sheet or a dialog with a text field, tap the field so the keyboard comes up, then
   swipe on the sheet, on its list and on the page beside it. Note whether the page
   behind moves. It may: iOS lets the page scroll while the keyboard is up, and that is a
   known limit of this fix.
10. In a dialog with a menu, open the menu and tap a button on the dialog beside it. Note
    whether the button acts.
11. At every open and close, watch the address bar and the page. Neither jumps.
12. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
13. Open a surface and start a swipe at once, without lifting the finger between the tap
    and the swipe. Note whether the page moves.
14. Hold the phone sideways and repeat steps 1, 3, 4 and 8. At this width the reading
    site's filter drawer is a panel from the right edge, the height of the screen: open
    the drawer shaped like it and swipe on its list, its foot and the page beside it, and
    the page does not move. Close it by each way it closes; no strip of it is left at
    the edge before it goes.

### The six items

**1. The input, not the width.** Cause: the second round keyed the hold and the outside
layer to `useSheetWidth` (under 30rem), the width at which a Select takes its sheet form.
A phone held sideways is 667 to 932 px wide, so it got neither, and atlas mounts its right
filter drawer from 768 px, the shape it shows on a phone held sideways. Cure:
`useOverlayOutside(open, modal)` reads the input once, as the surface opens: the primary
pointer is coarse (`matchMedia("(pointer: coarse)")`, the test `Popover.vue` already uses
to choose its arm), or the last press on the document was a touch (one passive
`pointerdown` listener in the capture phase, laid by the first overlay set up). It returns
`layer` (open on touch) and `held` (`layer` and not modal), and takes the root lock while
`held`. A surface a mouse opened on a fine pointer holds nothing and lays nothing, at any
width, as on 11.1.1. The sheet form still follows the width; only the hold and the layer
moved.

**2. One listening layer, modal or not.** Cause: the second round laid the layer only for a
non-modal surface (`held`). A modal Popover, DropdownMenu or ContextMenu takes reka's
`disableOutsidePointerEvents`, which sets `body` to `pointer-events: none`, so a tap beside
it lands on `html`, and Playwright WebKit sends `html` no click (the B2 table). Cure: the
Select, the menus and the click Popover lay the layer whenever `layer` is true, modal or
not. A modal menu or popover still holds the page through reka's own body lock, so the
root lock is taken only when the surface is not modal.

**3. The keyboard-up limit.** WebKit's iOS source turns the page's pan back on while a
docked input view shows: in `WKWebViewIOS.mm`, `_updateScrollViewForTransaction:` sets
`scrollingEnabled` to `hasScrollableOrZoomedMainFrame() || hasDockedInputView || isZoomed
|| scrollingNeededToRevealUI`, and gives the page's pan its touch types whenever that is
true (WebKit `main` at `717884ab0`, as cited under "What the engines do"). So with the
keyboard up, or the page zoomed, a swipe can move the page under a held surface, whatever
the root's `overflow`. This round states it as a limit (below, in `outside.ts`'s comment and
in the note to atlas). The record's claim that the CSS hold holds on Safari 26.4 and later
is corrected where it stands ("The owner's question" and round 1's "What it rests on in
Safari"): it holds there except while the keyboard is up or the page is zoomed. Step 9 of
the iPhone gate reads it on the device. Not cured: a `touchmove` cancel while a docked
input view shows would hold it, at the cost the owner's question names.

**4. atlas (d) stays open.** The fourth round answered it on a cause atlas's own trace
refutes: in `bodyAfterWheelUp` the list sits at 150 px and a 273 px finger-up leaves it
there, while on the tip `onPointerdown` returns for a list that is not at its leading edge,
so the detents engine never took that press. `onPointerdown` and `scrollIsAtLeadingEdge` are
unchanged from 10.1.2. So (d)'s cause on atlas is not known, `detents.patch` stays out of
11.1.2, and the note asks atlas for the trace that would root it. Gate step 6 reads it on
the iPhone, on atlas's drawer shape.

**5. Apple's text.** The fourth round wrote "Avoid displaying a popover that emerges from
another." Apple's HIG, Popovers, reads (fetched again 2026-11-28 from
`developer.apple.com/tutorials/data/design/human-interface-guidelines/popovers.json`):
"Never show a cascade or hierarchy of popovers, in which one emerges from another. If you
need to show a new popover, close the open one first." What glass does in the pop-pop cell
(a Popover opened from inside an open Popover): it shows the cascade. The inner popover
opens over the outer one, which stays open; on touch one tap beside them lands on the
inner's layer and closes the inner only, and a second tap closes the outer
(`nested-*.json`, below). Glass does not close the open popover first and does not refuse
the nesting; Apple says never, glass allows it and leaves the composition to the site. No
consumer read here nests a popover in a popover (atlas's pairs are a menu or a Select in a
popover). Closing the outer on the inner's open would unmount the inner's trigger, so it
is not a change for a patch release.

**6. The iPhone gate.** Rewritten (above): steps for the open and close motion on the
device (step 8) and a swipe with the keyboard up (step 9); the drawer steps (4 to 6) read
atlas's drawer shape, a non-modal bottom sheet at 0.9 and 1 with a `90dvh` cap and its own
scrolling list; step 14 is the phone held sideways; no step names a patch, an item or a bug
number.

### The rows folded in

**The detented scrim law** (`scrim.patch`, unchanged, now inside `cure.patch`): the
detented Sheet's scrim is 0 at dismissal and rises with the rung scalar to the old law
(0.28 + 0.44 t) at the ladder's lowest rung above 0. On the tip it appears at 0.28 within
one frame and vanishes from 0.28 in one frame, in both engines. On the cure it rises from 0
and falls to 0 on every open and close read, in both engines, with one step across a
dropped frame (the witnesses, below).

**G-2, the frame before the unmount.** Two causes. First, a Dialog and a Sheet without
detents leave on the exit clock (`spring/exitClock.ts`, `runExitClock`), which called `done`
in the same animation frame as its last `frame(1)`. `done` drops the spring mount's
`present`, and Vue renders the unmount before that frame paints, so the last frame on screen
was the one before the end, about a fifteenth of the exit short of it: on the tip a sheet at
390 left up to 9 px on screen on that frame (2.37 % of the plate at rest, a top sheet closed
by Escape) and a side sheet at 1440 up to 13 px (3.38 %, the drawer closed by its trigger)
in Chromium, and in WebKit up to 14 px at 390 (3.53 %, a top sheet closed by its button) and
18 px at 1440 (4.73 %, a non-modal side sheet closed by its button). Cure: `runExitClock`
calls `done` on the animation frame after the one that reached the end, so the end is
painted (the plate wholly past its edge, or wholly faded under reduced motion) before it is
removed. A stop on that frame cancels `done`, as before. The exit clock also runs the
detented Sheet's fade under reduced motion, which gets the same frame. A unit test reads the
order (`exit-clock.test.ts`). Second, a side Sheet with detents narrows with its rung
(`width` is the rung's share of the viewport), but its padding and its inner edge are a
width the box cannot go below, so at 0 it still stood 42 px wide at full opacity at its edge
when it unmounted: 4.17 % of a 1008 px plate at 1440, on every route, on the tip. Cure:
below that width the plate slides past its edge by the difference (`--_sheet-past-edge`,
`max(0px, 100% - t * 100dvw)` as its `translate`, where `100%` is the box's own width), so
what shows is the rung's share, as the bottom and top arms already do below their floor, and
at 0 nothing shows. The bottom detented Sheet already left at 0 % on the tip (its floor
slides it past the edge), the tall-body case included.

**G-4, the detented body.** Cause: `overflow-y: auto` on the body leaves `overflow-x`
computing to `auto`. Cure: the same rule takes `overflow-x: hidden`, and the ring's reach
(twice `--focus-ring-width`, its width and its 2 px offset) as inline padding given back
as a negative inline margin, so the content keeps its place and a focus ring at the body's
inline edge stays inside the clip. The rule is `:where()`, so a consumer's own padding on
that element wins and keeps the margin: its content then sits 4 px further out than now.
atlas's DD-3 override (`overflow: visible`) becomes redundant. (Withdrawn by the fourth
round: atlas's drawer body reaches 12 px into the sheet's padding, past glass's 4 px, so
atlas keeps the override; and the body's margin crossed the region's edge under `scroll`.)

**GL-11, the Sheet half.** Cause: the Sheet's `scroll` region is `overflow-y: auto` with no
`overscroll-behavior`, so under a `modal={false}` sheet opened by a mouse (no lock), wheel
turns that reach its end scroll the page: 1000 to 1900 over eight turns of 300 px on the
tip, in Chromium. Cure: `overscroll-behavior: contain` on that region (the detented body has
it already); the page stays at 1000. The page's position stays at 1000 while open and after
a close by Escape, by the close button and (modal) by the scrim, on both trees. The gutter:
the root keeps `scrollbar-gutter: stable`, but in Chromium with the root's bar drawn by
`::-webkit-scrollbar` (15 px), the lock's `overflow: hidden` gives the gutter up: the root's
`clientWidth` goes from 1265 to 1280 and a block centred in the page moves 7.5 px right, on
both trees. A block anchored at the left does not move (x 16), which is all that the atlas
lane's reading (x 36) could see. In WebKit the styled bar did not take (the root's
`clientWidth` is 1280 before and while open, and the centred block stays at x 640), so the
gutter is not read there. This patch does not touch the lock. Whether a native classic bar
(Windows, Linux, a Mac set to always show them) keeps the gutter is not read here: headless
Chromium on this Mac draws overlay bars unless the page styles them. (The fourth round reads
both kinds of bar in both engines and cures the lock.)

**GL-13** is built by the atlas lane (`design/atlas-rows-1112/cure.patch`,
`sheet/styles.css`: `max-block-size: calc(100dvh - env(safe-area-inset-top, 0px))` on the
bottom detented Sheet), with GL-11's Dialog half. This patch builds neither.

### The rule (third round; replaced by the cure's fourth round, above)

On touch, that is when the primary pointer is coarse or a touch opened the surface, at any
width:

- a swipe begun on an open glass surface or beside it does not move the page, except while
  the keyboard is up or the page is zoomed on iOS (the limits, below);
- a tap beside an open Select, DropdownMenu, ContextMenu or click Popover, modal or not,
  closes it and presses nothing under it, with one exception: beside a menu or a popover
  opened in a modal Dialog or Sheet, the tap that closes it lands on the modal plate and
  presses what is under it there (the fourth round's item 3, unchanged);
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet.

With a mouse on a fine pointer nothing changes from 11.1.1 at any width: no hold, no
layer, and one click on another trigger closes the open surface and opens the other, the
single-click switch the HIG asks for "when possible". On touch the layer takes the first
tap, as UIKit's popover takes the touch beside it by default (`passthroughViews`), and a
second tap opens the next surface. The scrim's press change, the scrim law, the exit
clock's last frame, the detented body's block-only scroll and the Sheet region's `contain`
apply to every input and width.

### The changes

`cure.patch` (19 files):

- `_shared/overlay/outside.ts`: `useOverlayOutside(open, modal)` reads the input as the
  surface opens and returns `sheet` (the width, for the sheet form), `layer` and `held`;
  it takes the root lock while `held`. One passive capture `pointerdown` listener on the
  document notes the last pointer type. `outsideAttrs` and `answerTap` as in the second
  round. Exported from `_shared/overlay/index.ts` (internal; not a package export).
- `SelectContent.vue`, `DropdownMenuContent.vue` (and so ContextMenu),
  `PopoverContent.vue` (press arm only): the layer on `layer`, modal or not.
  `DialogContent.vue`, `SheetContent.vue`: the call, no layer.
- `ModalScrim.vue`: as the fourth round (its `mousedown` prevented, its click answered).
- `composables/motion/spring/exitClock.ts`: `done` on the frame after the end (G-2).
- `sheet/motion.ts`, the one call in `SheetContent.vue`: the scrim law (`scrim.patch`).
- `sheet/styles.css`: `contain` on the `scroll` region (GL-11); the detented body's
  `overflow-x: hidden` and the ring's reach (G-4); the side detented arm's slide past its
  edge below its padding (G-2); the live-behind comment.
- Prop docs (`modal` on `DropdownMenu.vue`, `ContextMenu.vue`, `Popover.vue`) and the
  comments in `root-scroll-lock.ts`, `SelectContent.vue`, `DropdownMenuContent.vue`,
  `DropdownMenu.vue`, `DialogContent.vue` and `SheetContent.vue` say "on touch" where they
  said "below 30rem".
- Tests: `tests/components/_shared/overlay-outside.test.ts` (new: the input decides, a
  modal surface lays the layer and leaves its hold to reka, the input is read once at the
  open), `tests/composables/motion/exit-clock.test.ts` (new: `done` follows the end's own
  frame; a stop on that frame cancels it), `tests/components/sheet/sheet-motion.test.ts`
  (the scrim law's three tests), `tests/components/sheet/sheet-reach.test.ts` (the
  detented arms' `translate`s are now four: the bottom and top arms by the floor, the side
  arms by the padding).

### The witnesses

Playwright's headless Chromium shell (149.0.7827.55) and its WebKit (26.5, build 2311, not
Safari), from `harness/`, one browser per run and a new context per cell. `r3-plain` is
`release/11.1.1` as it is; `r3-cure` is it with `cure.patch`. The data are in
`harness/data/r5/`, the logs in `harness/logs/r5/`, and `summarize-r5.py` prints every
table below from them. The lanes:

- **Chromium, touch** (`probe.mjs chromium`): an iPhone-sized context with touch and the
  mobile flag. The surface opens by a tap; each swipe is a CDP touch drag, which Chromium's
  compositor pans as it would a finger.
- **WebKit, wheel** (`probe.mjs webkit-wheel`): a context with touch and without the mobile
  flag, since Playwright's mobile WebKit takes no wheel. The surface opens by a tap; each
  swipe is a wheel turn over the same point. A wheel is not a finger: this reads where
  WebKit's own scrolling tree lands a scroll under the surface, not iOS's pan.
- **WebKit, tap** (`probe.mjs webkit-touch`): the mobile WebKit context, opened and closed
  by taps; it reads state only (the root's overflow, the layer, the primary pointer),
  since Playwright WebKit cannot drive a touch scroll.
- **Fine pointer** (`probe.mjs fine-chromium`, `fine-webkit`): a desktop context at 390x844
  with a mouse and no touch, opened and closed by a click, swiped by the wheel.

Per surface the probe reads the page's scroll before the open, after the open, after each
swipe (on the plate where the surface has a part outside its list, on its list, and on the
page beside it, the finger down and then up), and after the close; and the list's own
scroll. In the tables a cell lists, in bold, the swipes that moved the page, by where and
which way the finger went (`plate^` is a finger up on the plate, `listv` a finger down on
the list, `beside` the page beside the surface, from its top-left corner), or "held" when
none did; then "list scrolls" when a finger up on the surface's list scrolled it; and in
brackets the root's overflow while open and whether the outside layer was laid (1) or not
(0).

**The page under each surface, by touch: Chromium.** CDP touch, the page parked with the
stage 300 px from the top (130 px with the phone held sideways), so it can move both ways.
No open and no close moved the page in any cell of any lane, on either tree.

| Cell (surface:rows) | tip, 390x844 | tip, 844x390 | cure, 390x844 | cure, 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -300, page^ +343** (visible, 0) | **pagev -90, page^ +311** (visible, 0) | **pagev -297, page^ +331** (visible, 0) | **pagev -92, page^ +320** (visible, 0) |
| ob-control:0 | held (visible, 0) | held (visible, 0) | held (visible, 0) | held (visible, 0) |
| select:4 | **besidev -331, beside^ +72** (visible, 0) | **besidev -269, beside^ +72**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -305, beside^ +70**, list scrolls (visible, 0) | **besidev -329, beside^ +69**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **besidev -318, beside^ +67** (visible, 0) | **besidev -305, beside^ +64**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **besidev -323, beside^ +69** (visible, 0) | **besidev -332, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -314, beside^ +67**, list scrolls (visible, 0) | **besidev -322, beside^ +64**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -33, plate^ +205, listv -327, list^ +305, besidev -318, beside^ +76** (visible, 0) | **platev -48, plate^ +299, listv -318, list^ +343, besidev -328, beside^ +72** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -28, plate^ +315, listv -310, besidev -308, beside^ +71**, list scrolls (visible, 0) | **platev -48, plate^ +318, listv -330, besidev -321, beside^ +70**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **besidev -341, beside^ +74** (visible, 0) | **besidev -316** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -294, beside^ +69**, list scrolls (visible, 0) | **besidev -313**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **besidev -268, beside^ +71** (visible, 0) | **besidev -280, beside^ +71** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -294**, list scrolls (visible, 0) | **besidev -289, beside^ +73**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **besidev -280, beside^ +70** (visible, 0) | **besidev -296, beside^ +71**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -321**, list scrolls (visible, 0) | **besidev -294, beside^ +67**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

`page` is the control (no surface: the page scrolls); `ob-control` is a box with its own
`overscroll-behavior: contain` and no glass. On the tip every non-modal surface lets a
swipe beside it move the page (−268 to −341 px at 390, −269 to −332 at 844), and the
non-modal side drawer (atlas's wide-screen shape, from the right) lets a swipe on its plate
and its list move it too; the modal surfaces hold (the root lock, as on 11.1.1). On the
cure every cell holds at both sizes: the root is `hidden` while each non-modal surface is
open, the Select, the menu and the popover lay the layer, and every long list still
scrolls itself. The cure's `dropdown:40` at 844x390 was cut short by the first batch's
stop and read again alone (held, layer 1, closed).

**The same in WebKit, by the wheel.** The surface opens by a tap; each swipe is five wheel
turns over the same point.

| Cell (surface:rows) | tip, 390x844 | tip, 844x390 | cure, 390x844 | cure, 844x390 |
|---|---|---|---|---|
| page:0 | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) | **pagev -220, page^ +220** (visible, 0) | **pagev -80, page^ +220** (visible, 0) |
| ob-control:0 | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) | **listv -155, list^ +220** (visible, 0) |
| select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| nselect:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dock-select:4 | **listv -130, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -195, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| dock-select:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| command:4 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| command:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| sheet:3 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| sheet:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| drawer:3 | **platev -40, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **platev -50, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| drawer:40 | **platev -40, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | **platev -50, plate^ +220, listv -220, besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| pdrawer:3 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -180, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 0) | held (hidden, 0) |
| pdrawer:40 | **besidev -220, beside^ +65**, list scrolls (visible, 0) | **besidev -220, beside^ +65**, list scrolls (visible, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| detents:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| dialog:2 | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) | held (hidden, 0) |
| dialog:40 | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) | held, list scrolls (hidden, 0) |
| popover:2 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **listv -140, list^ +220, besidev -220, beside^ +65** (visible, 0) | held (hidden, 1) | held (hidden, 1) |
| popover:30 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:4 | **listv -220, list^ +220, besidev -220, beside^ +65** (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held (hidden, 1) | held, list scrolls (hidden, 1) |
| dropdown:40 | **besidev -88**, list scrolls (visible, 0) | **besidev -44**, list scrolls (visible, 0) | held, list scrolls (hidden, 1) | held, list scrolls (hidden, 1) |

Here the tip shows Safari's rule as well (webkit.org/b/243452): on a list short enough to
fit, `contain` does nothing, so a wheel on the list of a 4-row Select, menu or popover
scrolls the page (−130 to −220). On the cure every cell holds at both sizes. In both
WebKit contexts (the wheel lane, which has touch and no mobile flag, and the mobile tap
lane) and in Chromium's, `(pointer: coarse)` matched, so the hold and the layer were keyed
there by the primary pointer as well as by the tap.

**WebKit, by taps (state only).** At 390x844 and 844x390, on the cure, each non-modal
surface opened by a tap sets the root to `hidden` and the Select, menu and popover lay the
layer (1), and each closes by its probe's tap; on the tip the root stays `visible`, no
layer is laid, and the popover (2 and 30 rows) is left open by the tap beside it, which
WebKit sends no click for.

**A modal Popover, DropdownMenu and ContextMenu, closed by a tap beside them.** `modal.mjs`:
each opens by a tap (the ContextMenu by a long press), then one tap at (30, 30); it is
opened again and one tap lands on the press target at the top right, whose clicks are
counted. Each cell: what the tap beside landed on, then whether the surface closed; then
whether the tap on the press target closed it, and the press count.

| Surface | Size | Chromium, tip | Chromium, cure | WebKit, tip | WebKit, cure |
|---|---|---|---|---|---|
| Popover, modal | 390x844 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| DropdownMenu, modal | 390x844 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| ContextMenu, modal | 390x844 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| Popover, modal | 844x390 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| DropdownMenu, modal | 844x390 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |
| ContextMenu, modal | 844x390 | html: closes; closes, 0 | layer: closes; closes, 0 | html: **stays open**; **stays open**, 0 | layer: closes; closes, 0 |

In Chromium the tip already closes all three, because Chromium sends `html` a click when
`body` is inert. In WebKit the tip leaves all three open whatever is tapped (item 2). On
the cure the tap lands on the layer, closes the surface and presses nothing, in both
engines and at both sizes, and `body` keeps reka's `hidden` while the surface is open.

**A fine pointer at 390.** Chromium, a desktop context at 390x844 with a mouse and no
touch: opened by a click, swiped by the wheel. The cure reads the same as the tip, cell
for cell: no hold, no layer, the primary pointer fine, and the page scrolls by the wheel
beside each surface as it does on 11.1.1.

| Cell | tip, 390x844 | cure, 390x844 |
|---|---|---|
| select:4 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| dock-select:4 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| drawer:3 | platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68 (visible, 0) | platev -41, plate^ +220, listv -220, list^ +220, besidev -220, beside^ +68 (visible, 0) |
| pdrawer:3 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| popover:2 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |
| dropdown:4 | besidev -220, beside^ +68 (visible, 0) | besidev -220, beside^ +68 (visible, 0) |

The same lane in WebKit stopped in its first cell on both trees: the probe got no answer
from the page for 18 minutes (tip) and 3 minutes (cure) at 0 % CPU, and was stopped by its
PID; nothing was read. A step-by-step read of the same context (`dbg-fine-webkit.mjs`:
the load, a mouse click, a state read, a wheel) returned each step within 150 ms on both
trees, but its click fell below the viewport (it did not park the page), so it never
opened the Select; where the probe stops is not known.

**G-2 and the scrim: what each Sheet shows on the frame before it unmounts.** `exits.mjs`:
at 390x844 by touch and at 1440x900 with a mouse, each Sheet opened, left to rest, and
closed by each route its shape has. Every animation frame is read for the plate's opacity
times its area on screen as a share of its area at rest ("seen") and the scrim's opacity.
A cell gives the seen share on the last painted frame, the plate's size on screen on that
frame, and the number of painted exit frames; the scrim columns give its first value on
the open and its last value before it goes, and any frame where it appears from under 0.02
to 0.1 or more, or vanishes from 0.1 or more to under 0.02 (C is Chromium, W is WebKit).
`det-tall` is a detented sheet (0.4, 0.7, 1) with a 760 px block in its body; `pdrawer` is
atlas's phone drawer shape (the free arm); `right-det` and `left-det` are side sheets with
detents (0.4, 0.7, 1); the cure's figures are read after the side arm's slide went in.

| Sheet, device: route | Chromium, tip | Chromium, cure | WebKit, tip | WebKit, cure | scrim, tip (C / W) | scrim, cure (C / W) |
|---|---|---|---|---|---|---|
| bottom-modal, 390: escape | **1.47 % (390x6), 33** | 0.00 % (390x0), 35 | **3.22 % (390x12), 19** | 0.00 % (390x0), 20 | 0 / 0.01 · 0 / 0.03 | 0 / 0 · 0 / 0 |
| bottom-modal, 390: close | **1.47 % (390x6), 36** | 0.00 % (390x0), 37 | 0.50 % (390x2), 19 | 0.00 % (390x0), 21 | 0 / 0.01 · 0 / 0.005 | 0 / 0 · 0 / 0 |
| bottom-modal, 390: scrim | **1.04 % (390x4), 35** | 0.00 % (390x0), 37 | **did not close** | 0.00 % (390x0), 19 | 0 / 0.01 · 0 / – | 0 / 0 · 0 / 0 |
| top-modal, 390: escape | **2.37 % (390x9), 32** | 0.00 % (390x0), 35 | 0.87 % (390x3), 19 | 0.00 % (390x0), 20 | 0 / 0.02 · 0 / 0.009 | 0 / 0 · 0 / 0 |
| top-modal, 390: close | 0.87 % (390x3), 34 | 0.00 % (390x0), 35 | **3.53 % (390x14), 18** | 0.00 % (390x0), 19 | 0 / 0.009 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| top-modal, 390: scrim | 0.16 % (390x1), 36 | 0.00 % (390x0), 34 | **did not close** | 0.00 % (390x0), 20 | 0 / 0.002 · 0 / – | 0 / 0 · 0 / 0 |
| bottom-free, 390: escape | 0.73 % (390x3), 34 | 0.00 % (390x0), 36 | **3.02 % (390x12), 18** | 0.00 % (390x0), 20 | – · – | – · – |
| bottom-free, 390: close | **1.21 % (390x5), 36** | 0.00 % (390x0), 35 | **1.82 % (390x7), 19** | 0.00 % (390x0), 19 | – · – | – · – |
| bottom-free, 390: press | **1.90 % (390x7), 35** | 0.00 % (390x0), 33 | 0.05 % (390x0), 19 | 0.00 % (390x0), 20 | – · – | – · – |
| bottom-free, 390: trigger | **1.21 % (390x5), 36** | 0.00 % (390x0), 35 | 0.78 % (390x3), 19 | 0.00 % (390x0), 20 | – · – | – · – |
| det-tall, 390: escape | 0.00 % (390x0), 93 | 0.00 % (390x0), 95 | 0.00 % (390x0), 49 | 0.00 % (390x0), 49 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| det-tall, 390: close | 0.00 % (390x0), 90 | 0.00 % (390x0), 94 | 0.00 % (390x0), 49 | 0.00 % (390x0), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| det-tall, 390: scrim | 0.00 % (390x0), 93 | 0.00 % (390x0), 96 | **did not close** | 0.00 % (390x0), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / – / **appears 0.28** | 0 / 0 · 0 / 0 |
| det-tall, 390: drag | 0.00 % (390x0), 92 | 0.00 % (390x0), 93 | not read (no finger move) | not read (no finger move) | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · – | 0 / 0 · – |
| pdrawer, 390: escape | 0.00 % (390x0), 100 | 0.00 % (390x0), 97 | 0.00 % (390x0), 52 | 0.00 % (390x0), 52 | – · – | – · – |
| pdrawer, 390: close | 0.00 % (390x0), 102 | 0.00 % (390x0), 100 | 0.00 % (390x0), 52 | 0.00 % (390x0), 53 | – · – | – · – |
| pdrawer, 390: press | 0.00 % (390x0), 99 | 0.00 % (390x0), 103 | 0.00 % (390x0), 51 | 0.00 % (390x0), 52 | – · – | – · – |
| pdrawer, 390: drag | 0.00 % (390x0), 99 | 0.00 % (390x0), 102 | not read (no finger move) | not read (no finger move) | – · – | – · – |
| right-modal, 1440: escape | 0.81 % (3x900), 25 | 0.00 % (0x900), 24 | **3.57 % (14x900), 18** | 0.00 % (0x900), 20 | 0 / 0.008 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| right-modal, 1440: close | **2.05 % (8x900), 22** | 0.00 % (0x900), 27 | **1.48 % (6x900), 19** | 0.00 % (0x900), 20 | 0 / 0.02 · 0 / 0.01 | 0 / 0 · 0 / 0 |
| right-modal, 1440: scrim | 0.94 % (4x900), 25 | 0.00 % (0x900), 24 | **3.99 % (15x900), 18** | 0.00 % (0x900), 19 | 0 / 0.009 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| left-modal, 1440: escape | 0.89 % (3x900), 23 | 0.00 % (0x900), 23 | 0.82 % (3x900), 19 | 0.00 % (0x900), 21 | 0 / 0.009 · 0 / 0.008 | 0 / 0 · 0 / 0 |
| left-modal, 1440: close | **2.12 % (8x900), 20** | 0.00 % (0x900), 27 | **3.67 % (14x900), 19** | 0.00 % (0x900), 20 | 0 / 0.02 · 0 / 0.04 | 0 / 0 · 0 / 0 |
| left-modal, 1440: scrim | 0.16 % (1x900), 26 | 0.00 % (0x900), 26 | **1.67 % (6x900), 18** | 0.00 % (0x900), 20 | 0 / 0.002 · 0 / 0.02 | 0 / 0 · 0 / 0 |
| right-free, 1440: escape | **1.07 % (4x900), 23** | 0.00 % (0x900), 29 | **3.78 % (15x900), 18** | 0.00 % (0x900), 20 | – · – | – · – |
| right-free, 1440: close | 0.21 % (1x900), 26 | 0.00 % (0x900), 29 | **4.73 % (18x900), 19** | 0.00 % (0x900), 20 | – · – | – · – |
| right-free, 1440: press | 0.53 % (2x900), 29 | 0.00 % (0x900), 28 | **3.88 % (15x900), 18** | 0.00 % (0x900), 21 | – · – | – · – |
| right-free, 1440: trigger | 0.06 % (0x900), 26 | 0.00 % (0x900), 29 | 0.09 % (0x900), 19 | 0.00 % (0x900), 20 | – · – | – · – |
| drawer, 1440: escape | **1.42 % (5x900), 23** | 0.00 % (0x900), 30 | 0.63 % (2x900), 19 | 0.00 % (0x900), 20 | – · – | – · – |
| drawer, 1440: close | 0.66 % (3x900), 24 | 0.00 % (0x900), 28 | 1.00 % (4x900), 19 | 0.00 % (0x900), 19 | – · – | – · – |
| drawer, 1440: trigger | **3.38 % (13x900), 23** | 0.00 % (0x900), 25 | **2.55 % (10x900), 19** | 0.00 % (0x900), 20 | – · – | – · – |
| right-det, 1440: escape | **4.17 % (42x900), 68** | 0.00 % (0x900), 67 | **4.17 % (42x900), 51** | 0.00 % (0x900), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 / **appears 0.353** · 0 / 0 |
| right-det, 1440: close | **4.17 % (42x900), 77** | 0.00 % (0x900), 51 | **4.17 % (42x900), 51** | 0.00 % (0x900), 50 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| right-det, 1440: scrim | **4.17 % (42x900), 61** | 0.00 % (0x900), 76 | **4.17 % (42x900), 51** | 0.00 % (0x900), 51 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| left-det, 1440: escape | **4.17 % (42x900), 64** | 0.00 % (0x900), 74 | **4.17 % (42x900), 50** | 0.00 % (0x900), 51 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |
| left-det, 1440: close | **4.17 % (42x900), 72** | 0.00 % (0x900), 73 | **4.17 % (42x900), 48** | 0.00 % (0x900), 52 | 0.28 / 0.28 / **appears 0.28, vanishes 0.28** · 0.28 / 0.28 / **appears 0.28, vanishes 0.28** | 0 / 0 · 0 / 0 |

On the cure nothing of any Sheet shows on the frame before it unmounts, in either engine, on
every side and route read, the trigger included. On the tip more than 1 % does on 17 of 36
routes in Chromium and 18 of 34 in WebKit, up to 4.17 % and 4.73 %. The tip's WebKit phone
scrim route does not close the sheet at all (ModalScrim's press, unchanged from the fourth
round, cures it). Every exit keeps more than two painted frames (the fewest: 20 on the tip
and 23 on the cure in Chromium, 18 and 19 in WebKit). The largest fall in what is seen
between two frames stays within a fifth everywhere in WebKit; in Chromium it does too except
on the side detented sheets, which drop 10 to 17 frames per exit in this software lane on
both trees and fall 0.2 to 0.55 across a dropped frame. Across one such frame the cure's
detented scrim steps from under 0.02 to 0.35 on one open of five (`right-det`, Escape),
where the tip's appears at 0.28 in one frame on every open. The GPU lane was not run.

**G-4 and GL-11.** `witness-r5.mjs`. G-4: a detented bottom Sheet at 390x844 whose body
holds a block 10 px wider than the body and a button at its inline-start edge. GL-11: a
bottom Sheet with `scroll` at 1280x800 with a mouse, the page parked at 1000.

| Reading | Chromium, tip | Chromium, cure | WebKit, tip | WebKit, cure |
|---|---|---|---|---|
| G-4: the body's `overflow-x` | auto | hidden | auto | hidden |
| its `scrollWidth` / `clientWidth` | 374 / 364 | 382 / 372 | 374 / 364 | 382 / 372 |
| `scrollLeft` after a 200 px sideways touch swipe | **10** | 0 | not driven | not driven |
| `scrollLeft` after a 200 px sideways wheel | **10** | 0 | **10** | 0 |
| the focus ring's inline-start edge against the clip (Tab) | **−1 against 13**, cut (read after the swipe) | 9 against 9, whole | **9 against 13**, cut | 9 against 9, whole |
| GL-11, `modal={false}`: the page after eight wheel turns of 300 over the body | **1000 → 1900** | 1000 | **1000 → 1900** | 1000 |
| the region's `overscroll-behavior` | auto | contain | auto | contain |
| modal: the page after the same turns | 1000 | 1000 | 1000 | 1000 |
| the page after a close by Escape, by the close button, by the scrim (modal) | 1000 each | 1000 each | 1000 each | 1000 each |
| the root's `clientWidth`, before and while a modal sheet is open | 1265, 1280 | 1265, 1280 | 1280, 1280 | 1280, 1280 |

A block centred in the page (`dbg-gutter.mjs`) moves from x 632.5 to 640 while the modal
sheet is open in Chromium, on both trees; a block anchored at the left stays at x 16. In
WebKit the styled bar did not take (the root's `clientWidth` is 1280 before and while open,
and the centred block stays at x 640), so the gutter is not read there.

**The cells VERIFY confirmed fixed, and the pop-pop cell.** `nested.mjs`, both trees, at
390x844 by touch unless named. A tap "beside" lands on the page's press target at the top
right; its clicks are counted.

| Cell | tip, both engines | cure, both engines |
|---|---|---|
| A DropdownMenu in a modal Dialog | a tap on the Dialog's plate beside the menu closes the menu only; a tap beside both closes both in Chromium and nothing in WebKit, and presses nothing | the plate tap as on the tip; a tap beside both closes the menu on its layer, the Dialog stays; the next tap closes the Dialog on its scrim; nothing pressed |
| A Popover in a modal Dialog | as the menu | as the menu |
| A DropdownMenu in a `modal={false}` Sheet | the plate tap closes the menu only; a tap beside both closes both and **presses** the target | the plate tap as on the tip; a tap beside closes the menu only, nothing pressed; the next closes the Sheet and presses the target (a tap beside a non-modal Sheet reaches the page) |
| A DropdownMenu in a Popover | one tap beside closes both and **presses** the target | one tap beside closes the Popover on its layer, nothing pressed (the menu was closed by its trigger: at this geometry its plate covers the Popover's lines, so the plate tap is not read on either tree) |
| pop-pop: a Popover in a Popover | the plate tap closes the inner only; one tap beside closes both and **presses** the target | the plate tap closes the inner only; a tap beside closes the inner only, nothing pressed; a second closes the outer, nothing pressed |
| A 6-row Select in a modal Dialog and in a `modal={false}` Dialog | a tap on the last option picks it, the Dialog stays | the same; the Select lays its layer while open |
| A chip row in a detented body (Chromium) | a 240 px swipe left scrolls the row 310 to 367 px with 0 or ±8 px of drift, at 0.7 and at the top rung and in the phone drawer; the rung holds | the same, 319 to 380 px |
| A mouse press lifted outside the sheet (Chromium, 390 and 1280) | the drag raises it to the top rung, it is left unarmed (a hover with no button moves nothing, nor does 1.2 s), and a press dragged down 150 px settles back to 0.7 | the same |
| ModalScrim's focus: a Dialog with a focused field | locked: a tap on the scrim keeps the focus in the field and plays the rebuff in Chromium, does nothing in WebKit; free: it closes the Dialog in Chromium, does nothing in WebKit; a mouse click does both in both | locked: the focus stays in the field and the rebuff plays, by tap and by mouse, both engines; free: the Dialog closes and the focus returns to its trigger, both engines |

**Painted frames.** `cuts.mjs` on the cure, 390x844 by touch, every surface and route (48
cells per engine): no cut and no jump, in either engine, on the open or the close. The
fewest frames a closing plate showed: 17 in Chromium, 13 in WebKit. Not closed, by the
harness's design: a tap on a plain block beside the two atlas-shaped drawers, which take
atlas's `@interact-outside.prevent` (and the phone one's tap on the press target, which
reaches the page: one press); and in WebKit only, the same tap beside the free phone
drawer, which WebKit sends no click for, as on the tip in the second and third rounds'
data.

**Unit tests.** `vitest-r5.sh` (the overlay, Sheet, Dialog, menu, Command and Select
suites, the motion composables, the dock's overlay tests and the two new files; two
workers). The tip (`r3-plain`): 325 passed, 1 skipped, 1 failed. The cure (`r3-cure`):
335 passed, 1 skipped, 1 failed. The combined tree: 336 passed, 1 skipped, none failed.
The one failure on the tip and on the cure is the harness, not glass:
`dialog-dismiss.test.ts` scans `demo/` for dismiss guards and finds the harness page
(`demo/__phone/Page.vue`, which mounts atlas's `@interact-outside.prevent`); the combined
tree has no harness page and passes it. The cure's first run also failed
`sheet-reach.test.ts`, which counted the detented arms' `translate`s as two; the patch
updates it for the side arms (four), and the second run passes it.
`vue-tsc --noEmit -p tsconfig.src.json` is clean on the cured and the combined trees.

### The limits

1. **The keyboard up, or the page zoomed, on iOS.** WebKit turns the page's pan back on
   (item 3), so a swipe can move the page under a held surface. Not cured.
2. **Older iOS and Safari's own open cases.** On iOS 16.4 to 26.3 the root's `hidden` does
   not stop a swipe once the toolbar has collapsed (b/240859); b/317941 (a swipe begun
   within about 100 to 200 ms of the open, the finger never lifted) and b/299084 (iOS 26's
   root `hidden` regressions) are still open. Unchanged from the second round.
3. **A swipe that becomes a pick or an open on iOS** (the fourth round's item 2): with the
   page's pan off, a swipe begun on an option or a Select's trigger in a box that fits ends
   in `pointerup` on it. Now that the hold follows touch at any width, this reaches a phone
   held sideways and a tablet too. Gate steps 1 and 5.
4. **A tablet.** On an iPad, or any touch screen whose primary pointer is coarse, the page
   beside an open `modal={false}` drawer no longer scrolls by touch while it is open; a tap
   there still reaches the page. On 11.1.1 it scrolled. This is the second round's
   phone rule, now at every width on touch.
5. **A touch laptop.** The input is read once, at the open. A menu opened by a mouse and
   then touched beside holds nothing; one opened by a touch and then scrolled by the
   trackpad holds the page until it closes.
6. **A modal menu or popover** holds the page through reka's body lock, with the sticky
   fault that lock has under a root whose overflow is not `visible`; unchanged and opt-in.
7. **One document listener.** The first overlay set up lays a passive `pointerdown`
   listener on the document that stays for the page's life.
8. **The gutter.** In Chromium with the root's bar styled, the lock gives the gutter up and
   centred content moves 7.5 px while a modal surface is open, on 11.1.1 and on the cure
   alike (GL-11, above). Not cured here; the lock is unchanged. (Cured in the fourth
   round.)
9. **Dropped frames on a wide side sheet.** In headless Chromium's software lane the side
   detented sheets at 1440 drop 10 to 17 frames per exit on both trees, and a dropped
   frame can step the detented scrim by more than 0.1 (once in five opens on the cure).
   Not read on the GPU lane.

### Not run in this round

- **The iPhone gate.** No iPhone and no Safari were used. Every engine reading here is
  Playwright's headless WebKit 26.5 (build 2311) or Chromium 149, not a shipping browser.
- **A finger swipe in WebKit.** Playwright WebKit has no touch move, so WebKit's swipe
  readings are wheel turns. iOS's own pan under a held surface, the keyboard-up limit,
  the toolbar-collapse limit and a swipe begun before the open settles are read only on
  the gate.
- **An iPad, a touch laptop, Firefox, Android Chrome.**
- **The fine-pointer lane in WebKit** (stopped in its first cell on both trees, above).
- **The GPU lane.** The dropped frames on the side detented sheets are the software lane's.
- **The gutter with a native classic scrollbar**, in either engine; in WebKit the styled
  bar did not take.
- **Chromium's old overscroll rule** (`chromium-oldrule`) was not run again; WebKit's wheel
  lane shows that rule's case on the tip.
- **The release battery** (the release script's gates and pixel floors) on the cured tree.
- **atlas (d)**, and no consumer page was run on the cure.

### Running it again

Three plain directories under `trees/` (a `git archive` of `release/11.1.1` at `f4a6ccaca`
less `docs/`, `tests/docs/` and `tests-visual/`, `node_modules` linked from the main
checkout): `r3-plain` as it is, `r3-cure` with `cure.patch`, and `r3-combined` (the
archive's `src` and `tests` with the atlas lane's `cure.patch`, then this one; unit tests
and the typecheck only). `build-tree.sh` builds the page into the first two; its wrapper now
states the library's layer order before anything loads (below). `batch-r5-chromium.sh` and
`batch-r5-webkit.sh` (under `guarded --exclusive webkit`) start both `vite preview` servers
inside the batch on 5471 and 5472 (`serve-pair-r5.sh`, which stops if either port is taken)
and stop them by PID on exit; `chain-r5.sh` runs the two batches and `vitest-r5.sh` one
after another (`chain-r5b.sh` is the second chain this round ran, with
`batch-r5-chromium-b.sh`, and `tail-r5.sh` the leftover reads); `make-patch-r5.sh <plain>
<cure> <out>` cuts the patch; `summarize-r5.py` prints the tables. New this round:
`exits.mjs` (G-2 and the scrim), `modal.mjs` (the modal menus and popover), `witness-r5.mjs`
(G-4 and GL-11); `probe.mjs` takes a viewport and two fine-pointer lanes, and reads the
primary pointer and the layer. The debug reads: `dbg-g4.mjs` and `dbg-layers.mjs` (the layer
fault), `dbg-dialog.mjs` (the utilities fault), `dbg-gutter.mjs` (the gutter, either engine)
and `dbg-fine-webkit.mjs` (where the fine WebKit lane stops).

**The stops.** The first Chromium batch was stopped by the guard ("caller died") when its
caller, `chain-r5.sh`, was stopped so that WebKit would read the side arm's change; its
nested and cuts cells on the cure were read in the second pass, and its one cut-short touch
cell alone. The fine-pointer WebKit probe was stopped by its PID on both trees (above). No
run was refused.

**Two harness faults, one old and one new.** First, a component's own stylesheet chunk
(`CommandList-*.css`, one `@layer components` block) loads ahead of `demo.css` on the
phone page, so `components` was named before `base`, and Tailwind's reset (`* { padding: 0;
margin: 0 }`, in `base`) beat every glass component rule that sets padding or margin: in
this round's first build the cure's detented body read 0 px of inline padding where its
rule gives it 4.
The page loads the same way as in the earlier rounds, so they most likely had it too; their
trees are deleted, so that is not confirmed. The scroll readings do not turn on padding.
`build-tree.sh` now writes `@layer properties, theme, base, components, utilities,
reduced-motion;` into the page's head first, `demo.css`'s own order. Second, new this
round: `trees/.gitignore` (`*`, to keep the trees out of the repository's status) made
Tailwind's scanner skip every file in the trees, so no utility class written in a
component or on the page was generated: the Dialog plate's `left-1/2 top-1/2` (it sat at
x −175), the outside layer's `inset-0`. The earlier rounds' trees sat under `.claude/`,
which the repository ignores as a directory, and their data place the Command palette at
x 20, as glass draws it, so they had the utilities. `build-tree.sh` now makes each tree its
own git root (`git init`, no commit), which ends the parent's ignore file at the tree, and
the Chromium batch read on the faulty build was discarded before any of its readings were
recorded. The three trees were deleted once read (logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`).

## Second round

The cure's third round (above) replaces this round's patch, its rule and its iPhone gate.

The second round replaced round 1's patch (`cure-round1.patch`) and answered VERIFY.md's B1
to B4 and the parts of atlas's O-423 placed here. A third round answered the second round's
two verifiers ("What the third round changed", below), and a fourth answered the third
round's two ("What the fourth round changed", below). `cure-round2.patch` is the second
round's patch, superseded by `cure.patch`; no build takes it. The change is now three
patches. Each applies alone with `patch -p1` to `release/11.1.1` at `ca61ce5b6`, whose `src`
is unchanged since `108fd6051`, and they apply together in any order (read in the fourth
round: every order of the three, each alone, and each pair; all three give the cured tree
file for file):

- `scrim.patch` (3 files): the detented Sheet's scrim law, which 11.1.1 can take alone;
- `cure.patch` (13 files): the hold, the outside layer and the modal scrim's press, the
  owner's report;
- `detents.patch` (2 files: `sheet/detents/use.ts` and the one `onTouchmove` line in
  `SheetContent.vue`): the detents hand-off, atlas (d), cut out in the fourth round.

The 11.1.2 build takes `cure.patch`, and `scrim.patch` unless 11.1.1 has taken it. It takes
`detents.patch` only with atlas's condition placed (atlas (d), below): on atlas's drawer as
mounted, the hand-off spends the first finger-up of every open on a rise that moves nothing
on screen, until atlas drops the 0.9 rung or the `90dvh` cap. Without `detents.patch` a
detented sheet behaves as on 11.1.1 (one swipe up both raises the sheet and scrolls the
list) under the hold. None is committed anywhere. Round 1's text below is kept, corrected
where VERIFY.md found it wrong, and the second round's is corrected where the third and
fourth rounds changed it.

### What the fourth round changed

The third round's two verifiers found three blocking items. The fourth round read them on
two fresh trees of `release/11.1.1` at `ca61ce5b6` (`git archive`, plain directories under
`.claude/worktrees/`): `ps4-plain` as it is and `ps4-cure` with the three patches. Readings
are in `harness/data/r4/`: Playwright Chromium 149.0.7827.55 (headless shell) and Playwright
WebKit 26.5, 390x844, device scale 3, `isMobile`, `hasTouch`, by `touchscreen.tap`, one
browser per run and a new context per cell; the mouse cells use a desktop context 390 and
1280 wide. `nested.mjs` gained a paint read and two parts (`scrim`, `nopan`),
`tapclick.mjs` four cases, and the page one cell (`dlg-field`, a modal Dialog with a text
field and `dismiss` from the URL). Against the third round, `cure.patch` changes in three
files (`ModalScrim.vue`; the comment in `outside.ts`; the `modal` doc in `Popover.vue`) and
loses the detents hand-off to `detents.patch`; `scrim.patch` is unchanged.

**1. A tap on a modal scrim moved focus out of the dialog.** The third round's scrim let a
touch's `pointerdown` through so that WebKit would send the tap's click, and with it the
tap's compatibility `mousedown`, which moved focus to `body`. The scrim now prevents its own
`mousedown` (`@mousedown.left.self.prevent`) and no `pointerdown`. A prevented `mousedown`
stops the focus move and leaves the click, which reka waits for after a touch; a mouse's or
a pen's `pointerdown` still reaches reka unprevented, as before. Static page
(`tapclick.mjs`), a text field focused by script, one tap on a box that listens for click:

| The box | Chromium 149: click, focus after | Playwright WebKit 26.5: click, focus after |
|---|---|---|
| nothing prevented (the third round's scrim, for a touch) | click, `body` | click, `body` |
| its `pointerdown` prevented (11.1.1's scrim) | click, field | **no click**, field |
| its `mousedown` prevented (this round's scrim) | click, field | click, field |

The scrim in the harness (`dlg-field`): the field focused by a tap, one tap on the scrim at
(30, 120), read 1 s later; then the same with a mouse click at 390 and 1280 wide:

| Tree, `dismiss`, input | Chromium 149 | Playwright WebKit 26.5 |
|---|---|---|
| plain, locked, tap | open, rebuff `a`, focus in the field | open, no rebuff (the tap makes no click), focus in the field |
| the third round's cure, locked, tap (the verifiers' reading) | open, rebuff `a`, focus on `body` | not read |
| cure, locked, tap | open, rebuff `a`, focus in the field | open, rebuff `a`, focus in the field |
| plain and cure, locked, mouse at 390 and 1280 | open, rebuff `a`, focus in the field | the same |
| plain and cure, free, tap | closed, focus on the trigger | plain: open, the tap closes nothing; cure: closed, focus on the trigger |
| plain and cure, free, mouse at 390 and 1280 | closed, focus on the trigger, except the plain tree at 1280: still leaving at 1 s, focus on `body` (load about 140) | closed, focus on the trigger |

The cuts of the four surfaces with a scrim (Command palette, Sheet, detented Sheet,
Dialog), every route, cured tree (`data/r4/cuts-*-cure.json`): Chromium 149, 13 cells, a tap
on each scrim closes it, no scrim cut, no plate cut; the three detented closes read
"jumps" of 129 to 183 px, each across a frame gap of 42 to 59 ms at a load of about 140
(the patch does not change that motion; the third round's cured run at a lower load read
none). Playwright WebKit 26.5, 12 cells (the drag needs a finger): a tap on each scrim
closes it, and no close cuts. Two detented opens read "scrim appears" (0.014 to 0.116 and
to 0.205) and one of them a "jump" of 168 px, each in the frame after a gap of 36 and 56 ms,
in which the plate rose 99 and 168 px and the scrim rose with it on the same rung scalar;
the third round read the same shape in three opens. The scrim law is `scrim.patch`'s,
unchanged this round.

**2. On iOS a swipe begun on a Select may pick or open it.** Accepted from WebKit's source;
not read on a device. In `WKWebViewIOS.mm`, `_updateScrollViewForTransaction:` gives the
page's pan no touch types while the main frame cannot scroll, and a root at `overflow:
hidden` makes it unable to (the chain is under "What the engines do", below). A list that
fits gets no scroll view either. So on an iPhone at 390, with the hold, a swipe begun on a
control in a box that fits pans nothing and ends in `pointerup` on the control it began on
(a touch's pointer is captured to its first target). reka 2.10.1 picks an option on any
`pointerup` (`Select/SelectItem.js:53-60`, which returns only on `defaultPrevented`) and
opens a Select on a touch `pointerup` at its trigger (`Select/SelectTrigger.js:100-101`,
with no such test). Chromium reads reka's half (`nopan`, cured tree, CDP touch, a 150 px
swipe; "no pan" is a document `touchmove` listener that cancels every move):

| Swipe | Chromium pans it | no pan |
|---|---|---|
| up from option 2 of an open 4-option Select | stays open, nothing picked | option 2 picked, the Select closes |
| down from the Select's trigger in the phone drawer's 3-row body | stays closed | the Select opens |

The same holds already on 11.1.1 for a Select opened in a modal Dialog or Sheet, whose
scrim takes the root lock: predicted from the same source, not read. With the keyboard up
(a docked input view) or the page zoomed, WebKit keeps the pan on. Changes: the comment in
`outside.ts` names Chromium for the `pointercancel` and states the iOS path; shape two's
first reason is restated (it holds in Chromium only); the two swipes are steps 1 and 5 of
the iPhone gate (below), and they gate the ship. If either acts on the owner's iPhone, the
11.1.2 build cures it in the same change: a touch that travelled past a slop does not pick
or open. For an option, a `pointerup` prevented before reka's handler reads it is enough;
reka's trigger does not read `defaultPrevented`, so there the travelled `pointerup` has to be
kept from reka's listener. That cure is not written here: the Chromium half shows reka's
step, and only the iPhone shows whether iOS takes this path.

**3. A tap beside a menu or a popover opened in a modal Dialog presses the Dialog.** Taken
as the verifiers' fix (a); their fix (b), the layer at its own plate's z, is not taken. The
paint read (`nested.mjs`, the element at the centre of the open child plate): in `dlg-menu`
and `dlg-pop` it is the Dialog's own line (`p#far2`, `p#far1`; the child's z 130, the
Dialog's 140), on both trees in Chromium 149 and Playwright WebKit 26.5. So by the z tokens
the child paints under its modal parent where they overlap, as the verifiers read from the
tokens, and its layer stands under the parent with it. In `fsheet-menu`, `pop-menu` and
`pop-pop` the child is on top. A layer at its plate's z would stand where this one stands
in every default stack, and would differ only for a child a consumer raises above its
parent; no consumer does (atlas, fourier-analysis, keyframes.js and slides: no `z-modal` or
arbitrary z class on a menu, popover or Select content). The other way round is also
unused: a consumer class that lowers a plate below 130 would put the plate's own layer over
it, since `overlayContentAttrs` merges consumer classes last. The cause is the ladder: a
surface opened in a modal surface stands at `--z-popover` (130), under `--z-modal` (140).
Listed for 11.1.2 as its own row: a menu, a popover or a Select opened in a modal Dialog or
Sheet paints over it, and its outside layer stands with its plate; fix (b) belongs to that
row. This round states the exception in the rule (below), in `outside.ts` and in the third
round's nested table (the hit column). A Select in a modal Dialog is not hit below 30rem
(its outside-pointer lock turns the Dialog's pointer events off, and its sheet form sits at
the foot); its anchored form above 30rem stands under the Dialog by the same tokens, not
read.

**Notes taken.** The engines are named where a reading stood as general behaviour (the
third round's nested paragraph; the ModalScrim comment now says Playwright WebKit 26.5; the
B2 table notes that a listener on an ancestor below `body` was not read). The third round's
re-run paragraph is corrected for the phone drawer's 3-row list. `cure-round2.patch` is
named as superseded. Apple's text: the two HIG Popovers sentences and why the layer takes
UIKit's default (The rule), HIG Sheets for atlas (d), and `Popover.vue`'s doc now says that
an iPhone shows a popover at compact width as a sheet. WebKit's source is cited for the
Safari 26.4 switch (`automaticallyForceEnableScrollingIfNeededToRevealUI`) and for "a box
that does not overflow gets no scroll view". The atlas table gains the entity detail and
dictionary sheets. The detents hand-off is its own patch. The iPhone gate is written out
(below).

**Placement, for the orchestrator.** As of `ca61ce5b6`, `scrim.patch` is named in neither
`driver/glass-11.1.1-exits-scope.md` nor `docs/release-11.1.1/`; 11.1.1 takes it, or the
owner waives it to 11.1.2. The modal scrim's press change has the same standing: in
Playwright WebKit on the tip a tap on any scrim closes nothing, whatever the hold; if the
iPhone shows the same, it can go to 11.1.1 with `answerTap` (`ModalScrim.vue` and the
`answerTap` export). If the build takes `detents.patch`, atlas's condition needs an
outbound row.

**Not taken.** The tie rule of the hand-off (a first move with `|along| <= |across|` goes
to the page) stays, unread on the iPhone (gate step 6). The verifiers' other notes are
recorded as they gave them and need no change: focus after a tap on a layer (a menu and a
popover leave it on `body`, a Select returns it to its trigger; not a regression for a tap
on a non-focusable spot); `SheetContent` spreading `onTouchmove` after `$attrs` (no
consumer binds one; it moves to `detents.patch`); a swipe on a layer leaving reka's
one-shot click listener armed (reka's, unchanged); `PopoverContent` with `portal=false`
(no consumer); a consumer `body { overflow-x: hidden }` and Home Assistant's shadow roots
(no checked consumer; unread); keyframes.js's always-open peek sheet (its `html` and `body`
already hold); 30rem and up on an iPad (unchanged, nothing holds there).

### The iPhone gate (fourth round; replaced by the cure's third round, above)

On the 11.1.2 candidate in Safari on the owner's iPhone. The candidate's URL is the build's
to name: the harness page here is served only locally. Note the iOS version first
(Settings > General > About). Steps 1 and 5 gate the ship (item 2 above).

1. Scroll the page a little, open a 4-option Select, and swipe up and down on the options:
   the page stays still, the Select stays open, nothing is picked.
2. Open a long Select and swipe on its list: the list scrolls and the page does not.
3. Open a Select, a menu and a popover in turn, and tap the page beside each: each closes
   and nothing under the finger is pressed.
4. Open the filter drawer and swipe on its list, its header, and the strip of page above
   it: the page does not move and the drawer stays open.
5. In the drawer, start a swipe on a Select's field: the Select does not open.
6. With the drawer's list at its top, pull down: the drawer follows the finger. At the top
   rung, swipe up: the list scrolls. Swipe sideways on a row of chips: the chips scroll.
   (With `detents.patch` only.)
7. Tap the dim area of a Dialog, a Sheet and the Command palette: each closes. In a Dialog
   with a text field, type in the field, then tap the dim area of a Dialog that refuses to
   close: the caret stays in the field and the keyboard stays up.
8. Open and close a sheet with detents: the dim fades in and out with it and never appears
   or vanishes at once.
9. In a Dialog with a menu, open the menu and tap a button on the Dialog beside it: note
   whether the button acts (item 3: on Chromium and Playwright WebKit it does, and the menu
   paints under the Dialog where they overlap).
10. At every open and close, watch the address bar and the page: neither jumps.
11. Scroll until the toolbar shrinks, then repeat steps 1 and 4.
12. Open a surface and start a swipe at once, without lifting (b/317941).

### What the third round changed

The second round's two verifiers found seven blocking items. The third round read them on
two fresh trees of `release/11.1.1` at `ca61ce5b6` (`git archive`, plain directories under
`.claude/worktrees/`): `ps3-plain` as it is and `ps3-cure` with both patches. Readings are
in `harness/data/r3/`: Playwright Chromium 149.0.7827.55 (headless shell) and Playwright
WebKit 26.5, 390x844, device scale 3, by tap, one browser per run and a new context per
cell. `harness/nested.mjs` reads the new cells; the page (`harness/app/Page.vue`) takes the
verifiers' cells and adds `pop-pop`, a Popover opened inside a Popover. "Round 2" below is
the verifiers' reading of the second round's cured tree.

**1 and 6. A tap on a parent beside a child closed both.** The child's outside layer sat in
no `[data-dismissable-layer]`, so reka's `isLayerExist` (`DismissableLayer/utils.js:8-15`)
counted a press on it as outside every open surface, the parent included. The layer now
carries reka's marker, `data-dismissable-layer` (`outsideAttrs`). reka counts a press as
inside a surface when the pressed element's layer is that surface's or comes after it in
the document. The child is authored after its own layer, so a press on the layer is outside
the child, which closes. The parent comes before the layer, so the same press is inside
the parent, which stays open. A Select child disables outside pointer events and was not
affected. The cells, by tap:

| Cell | (a) tap on the parent's plate beside the child: plain / round 2 / round 3 | (a) what the tap landed on: plain / round 3 | (b) tap on the press target with the child open: plain → round 3 |
|---|---|---|---|
| `dlg-menu`: DropdownMenu in a modal Dialog | child closes, parent stays / the same / the same | the Dialog's line / **the Dialog's line** | both close, 0 → child closes, parent stays, 0 |
| `dlg-pop`: Popover in a modal Dialog | child closes, parent stays / the same / the same | the Dialog's line / **the Dialog's line** | both close, 0 → child closes, parent stays, 0 |
| `fsheet-menu`: DropdownMenu in a `modal={false}` bottom Sheet | child closes, parent stays / **both close** / child closes, parent stays | the Sheet's row / the child's layer | both close, **1** → child closes, parent stays, 0 |
| `pop-menu`: DropdownMenu in a Popover | child closes, parent stays / **both close** / child closes, parent stays | the Popover's line / the child's layer | both close, **1** → child closes, parent stays, 0 |
| `pop-pop`: Popover in a Popover | not read / not read / child closes, parent stays | the Popover's line / the child's layer | both close, **1** → child closes, parent stays, 0 |

The count is the press target's clicks. Chromium 149 reads every cell as the table says.
Playwright WebKit 26.5 reads the same, except that on the plain tree (b) leaves both
Dialog cells open: the tap lands on the modal scrim, which sends no click there (B2,
below). In round 3 a second tap on the press target closes the parent: with nothing
pressed under a Dialog's scrim or a Popover's layer, and with the target pressed under the
non-modal Sheet, which lays no layer (item 5). So in Chromium 149 and Playwright WebKit 26.5,
by tap at 390, one tap beside a stack of surfaces closes the top one, and a tap on the page
beside a menu opened from a Popover no longer closes both at once. The iPhone was not read.

The fourth round added the "landed on" column from the same files (`data/r3/nested-*.json`,
`hitBefore`; the same in both engines). In `dlg-menu` and `dlg-pop` the tap lands on the
Dialog's own line (`p#far4`, `p#far2`) on both trees, so a control there is pressed as the
child closes: the exception in the rule (fourth round, item 3).

Consumers whose own outside-press code names their surfaces by selector see the layer as
outside them. atlas's arbiter is one (the last row of the atlas table, below). fourier's
FullscreenViewer keeps presses inside `[role="menu"]`, which the layer does not carry
(read by the verifiers in source). Either can take `[data-dismissable-layer]`.

**2. A non-modal Dialog's layer covered the Select opened in it.** Answered by item 5: a
`modal={false}` Dialog lays no layer. `ndlg-sel`, a tap on the last of six options: plain
picks `w6`; round 2 hit `div[overlay-outside]` and picked nothing; round 3 picks `w6`, the
option itself under the finger, in Chromium 149 and Playwright WebKit 26.5. The modal
control `dlg-sel` picks `w6` on every tree. A Select, menu or Popover child's own layer
stands at `--z-popover` (130), under a Dialog plate at `--z-modal` (140).

**3. The detents hand-off took a horizontal pan.** `sheetTakes(along, across)` now gives the
press to the sheet only when the move along the axis is larger than the move across it, and
the first move with a direction decides for the rest of the press, so a touchmove the sheet
does not take is never cancelled. Chromium 149, CDP touch, `det-chips` and
`pdrawer-chips`, a chip row (`overflow-x: auto`, 24 chips) at the top of the body, a 240 px
swipe to the left; the row's `scrollLeft`, plain / round 2 / round 3:

| Sheet, rung, vertical drift | plain | round 2 | round 3 |
|---|---|---|---|
| modal, rungs 0.4, 0.7, 1, at 0.7: none | 365 | 345 | 336 |
| the same, 8 px down | 318 | **0** | 337 |
| the same, 8 px up | 328 | **0** | 334 |
| the same at the top rung, 8 px down | 359 | **0** | 338 |
| the same at the top rung, 8 px up | 348 | 225 | 345 |
| atlas's drawer shape (non-modal, 0.9 and 1) at 0.9, 8 px down | 350 | **0** | 369 |
| the same, 8 px up | 299 | **0** | 376 |

The plain and round-3 columns are this round's runs; round 2's are the verifiers' (their
plain run read 297 to 392). The sheet's rung did not move in any round-3 cell. The swipes
that decide for the sheet are unchanged (atlas (d), below: the same steps on both trees as
in the second round).

**4. A mouse press lifted outside the sheet stayed armed.** The pending press is now
followed on the document (`pointermove`, `pointerup`, `pointercancel`, capture phase), so a
lift anywhere ends it. Chromium 149, mouse, `det-chips` at 390 and at 1280 wide: a press on
a body row, one move to 60 px above the sheet, a lift there, then a hover down across the
body with no button. Round 2: the hover dragged the sheet from 0.7 to 0.21 with
`data-dragging` set. Round 3: the press decides for the sheet on its one move and starts
the drag where the pointer is, the lift ends it at 0.7, and the hover moves nothing
(`dragging` false). A body press dragged down 150 px then follows (0.54 before the lift)
and settles at 0.4. The plain tree starts the drag at the press, so there the one move
raises the sheet to its top rung. The verifiers' other fix shapes were not needed: pointer
capture at the press would retarget the click of a row, and `buttons` is not read.

**5. B1: the rule was wrong for non-modal Sheets and Dialogs.** Taken as the verifiers
proposed: a `modal={false}` Sheet or Dialog keeps the root lock and lays no layer. The rule
(below) is rewritten with Apple's text, and so is shape two's third reason. A tap beside
such a sheet does what it does on 11.1.1: it presses what is under the finger, and reka's
non-modal arm closes the sheet unless the consumer prevents it. The phone drawer by tap,
plain → round 3: with atlas's prevent, a tap on the press target leaves the drawer open and
presses the target (1 → 1; round 2 pressed nothing), in Chromium 149 and Playwright WebKit
26.5. Without the prevent, a tap on the press target closes it and presses (1 → 1), and a
tap on a plain block of the page closes it in Chromium; in WebKit it closes only when the
tapped element answers a click (B2's table), as on 11.1.1. A non-modal Sheet keeps its ✕,
its Escape and, with detents, its drag. A swipe beside it is still held, because WebKit has
no CSS hold scoped to the plate: the beside swipe moved the page 0 in round 3 (-302 and
-319 on the plain tree, Chromium by touch).

**7. B3: the detented scrim cuts on 11.1.1.** Listed for 11.1.1 (B3, below) and cut out as
`scrim.patch`. The law also changed: it ramps to the ladder's lowest rung above 0, where
the second round's kept the 0.28 floor for a ladder whose first rung is 0.

**Notes.** The citations are corrected (B2 below; Apple's text under The rule). "From 30rem
up nothing changes" now names what changes at every width. The owner's question says that
the hold is CSS alone, not the patch. The dock row of the atlas table says what "leaves the
dock" meant. atlas's "Every tier" pop-up is a glass Popover and has the View dial's answer.
The pen note is answered with a reading of reka (B2 below), with no change. atlas (d) on
atlas as mounted is now a condition for atlas's upgrade (atlas (d), below). The detented
cells were re-read in WebKit, but not at a lower load (Witnesses, below). `audit/INBOUND.md`
now holds one O-423 row (line 413); this round did not edit it.

### The rule (second round; replaced by the cure's third round, above)

Below 30rem (`useSheetWidth`):

- a swipe begun on an open glass surface or beside it never moves the page;
- a tap beside an open menu, popover or Select closes it and presses nothing under it, as
  on an iPhone, with one exception: beside a menu or a popover opened in a modal Dialog or
  Sheet, the tap that closes it lands on the modal plate and presses what is under it
  there (the fourth round's item 3);
- a tap beside an open `modal={false}` Sheet or Dialog reaches the page, as beside an
  iPhone's nonmodal sheet.

A modal surface did this already through its scrim, and its scrim now answers a tap in
WebKit. Every non-modal surface now holds the page through the root lock while it is open
at this width: the Select, the DropdownMenu, the ContextMenu (it renders through
`DropdownMenuContent`), a Popover opened by a press, and a `modal={false}` Sheet or Dialog.
The first four also lay a clear layer under their plate that takes every touch beside it.
One tap on that layer closes its own surface only, so a surface opened from another closes
first and the parent stays open. The Sheet and the Dialog lay no layer. The root lock
still holds a swipe begun beside them, because WebKit has no CSS hold scoped to a plate
(a plate-scoped hold would be a script cancel, shape two below). A Popover's hover arm
holds nothing: a fine pointer opened it, and on a coarse pointer the Popover uses its
press arm.

What Apple documents, read on developer.apple.com on 2026-11-23:

- UIKit, `UIPopoverPresentationController.passthroughViews`: "When a popover is active,
  interactions with other views are normally disabled until the popover is dismissed."
- HIG, Popovers: "a popover generally closes when people click or tap outside its bounds
  or select an item in the popover."
- HIG, Context menus: the system animates the preview, "dimming the screen behind the
  preview and the menu."
- UIKit, `UISheetPresentationController.largestUndimmedDetentIdentifier`: "Without a
  dimming view, the undimmed area around the sheet responds to user interaction, allowing
  for a nonmodal experience."
- HIG, Sheets: "When a nonmodal sheet is onscreen, people use its functionality to affect
  the parent view without dismissing the sheet."
- HIG, Popovers: "Avoid displaying popovers in compact views." and "Reserve popovers for
  wide views; for compact views, use all available screen space by presenting information
  in a full-screen modal view like a sheet instead." (read 2026-11-24, as the next two.)
- HIG, Popovers: "When possible, let people close one popover and open another with a
  single click or tap." The second sentence quoted here, "Avoid displaying a popover that
  emerges from another.", is not Apple's; the page reads "Never show a cascade or
  hierarchy of popovers, in which one emerges from another. If you need to show a new
  popover, close the open one first." (corrected in the third round of the cure, item 5)

Beside Apple's nonmodal sheet the page also scrolls. Glass holds that scroll below 30rem,
because in WebKit the root's hold is the only CSS hold for a swipe begun on the sheet.

At compact width an iPhone shows a popover as a sheet, and UIKit's popover takes the tap
beside it by default (`passthroughViews`), so below 30rem the layer takes the tap and a
second tap opens the next surface. The single-tap switch the HIG asks for "when possible"
is kept where it is asked for, in wide views: from 30rem up glass lays no layer, and one
tap on another trigger closes the open surface and opens the other, as on 11.1.1 (from
reka's source; not read here).

From 30rem up the hold and the layer do not apply. The scrim's press change, the scrim law
and the detents hand-off apply at every width.

### Shape one against shape two (VERIFY B1)

VERIFY offered two fixes: narrow the hold to the surfaces that cover the page (shape two),
or keep it for every non-modal surface and restate the rule (shape one). The patch takes
shape one, with the outside layer added. Shape two lost on three counts; the first holds in
Chromium only (fourth round, item 2):

- **In Chromium, a plate-scoped hold turns a swipe into a press and the root lock does
  not.** Holding only a plate that fits needs a script `touchmove` cancel, because WebKit
  gives CSS no hold on a box with no overflow (b/243452). A touch whose moves are cancelled
  is not taken by the browser's pan, so it ends in `pointerup` where a pan would have sent
  `pointercancel`. reka opens a Select on a touch `pointerup` and picks a Select option on
  any `pointerup`, so a swipe that starts on a control acts on it. Read in Chromium
  (`follow.mjs`, the "try" cells): a 150 px swipe begun on a Select's trigger inside the
  phone drawer leaves the Select closed without the cancel and opens it with the cancel.
  Under the root lock Chromium still pans, so the same swipe ends in `pointercancel`. On
  iOS the root lock turns the page's pan off (WebKit's `_updateScrollViewForTransaction:`,
  fourth round, item 2), so a swipe begun on a control in a box that fits ends in
  `pointerup` under either shape, and this count does not separate them there.
- **It would be two mechanisms for one rule.** The surfaces that cover the page need the
  root lock anyway, for the swipe beside the plate.
- **It leaves live what iOS holds, for menus and popovers.** UIKit disables other views
  while a popover is active (`passthroughViews`), and the system dims the screen behind a
  context menu (both quoted under The rule). This reason does not hold for a nonmodal
  sheet, which Apple leaves live beside it; the third round lays no layer for one.

VERIFY's three false prop docs are rewritten: `modal` on `DropdownMenu.vue`,
`ContextMenu.vue` and `Popover.vue` now says that below 30rem an open non-modal surface
holds the page and that a tap beside it closes it without pressing the page. The comments
in `SelectContent.vue`, `DropdownMenuContent.vue` and `root-scroll-lock.ts` say the same.
The LIVE-BEHIND contract in `sheet/styles.css` says that the page behind a non-modal sheet
keeps focus and pointer events, and that below 30rem its scroll holds still.

atlas's live-behind uses under the rule (atlas production read in its source at `62405c0`,
not run; the fourth round added the entity detail and dictionary rows):

| atlas surface | below 30rem with the patch |
|---|---|
| chart options Popover (`charts/legend/VizOptions.vue`, "page stays live behind") | holds the page; a tap beside it closes it and presses nothing |
| "Every tier" (`charts/legend/LegendTierSeat.vue`, a glass Popover) | the same: it opens on pointer intent only for a mouse or a pen, and a touch opens it by a press, on the press arm |
| `EasterEgg` (`editorial/EasterEgg.vue`, hover arm) | with a fine pointer holds nothing; with a coarse pointer it is the press arm and holds |
| dock settings menu (a DropdownMenu) | holds; a tap beside the menu closes it and presses nothing. The layer carries the dock's portal stamp, so the dock counts the tap as its own and does not collapse |
| filter drawer (`filter/ui/FilterPanel.vue`, non-modal, detents 0.9 and 1) | holds the page's scroll; a tap beside it reaches the page, as on 11.1.1. atlas's `@interact-outside` prevent keeps it open, and atlas's own `useDismissArbiter` closes it on an outside pointer |
| entity detail (`interaction/EntityDetail.vue`, non-modal; below 768 px a bottom sheet with detents at its first rung, 0.5 or lower, and 1; kept open while marks are tapped) | below 30rem the page above the sheet's lower rung no longer scrolls while the sheet is open; a tap on a mark beside it still reaches the page (no layer), and atlas's `@pointer-down-outside` decides whether it closes. A finger-up on its body at the top of the list below the top rung raises the sheet first (atlas (d), below) |
| data viewer's dictionary sheet (`platform/provenance/DataViewerRoute.vue`, non-modal, bottom below 768 px) | below 30rem the page holds while it is open; a tap beside it reaches the page, and with no prevent bound, reka's non-modal arm closes it, as on 11.1.1 |
| a dock menu opened while the drawer is open | a tap on the drawer beside the menu lands on the menu's layer. Glass closes the menu and leaves the drawer open. atlas's arbiter closes the drawer as well, because its `within` (the panel, the dock's Filters trigger, the lists the drawer owns) does not take the layer; on 11.1.1 the tap lands on the drawer and atlas keeps it. Read in atlas source at `62405c0`, not run. atlas's `guards` can take `[data-dismissable-layer]`, as they take its own open lists |

atlas shows its bottom drawer up to 767 px. From 480 px to 767 px glass does not hold it.

### The changes

`cure.patch`:

- `_shared/overlay/outside.ts` (new): `useOverlayOutside(open, modal)` takes the root lock
  while the surface is open below 30rem and not modal. `outsideAttrs(zIndex, portal)` is
  the clear layer: `fixed inset-0`, `aria-hidden`, reka's layer marker
  `data-dismissable-layer`, authored before the plate in the same portal, with an empty
  click listener (`answerTap`).
- `SelectContent.vue`, `DropdownMenuContent.vue`, `PopoverContent.vue` (press arm only):
  the call and the layer at `--z-popover`, carrying the dock's portal stamp when a dock
  opened the surface. `DialogContent.vue` and `SheetContent.vue`: the call and no layer.
- `ModalScrim.vue`: it prevents its own `mousedown`, not its `pointerdown` (reka's
  overlay, which it copies, prevents every `pointerdown`), and listens for click
  (`answerTap`), so a tap on a modal scrim closes in WebKit and focus stays in the dialog
  (fourth round, item 1).
- Prop docs and comments, as listed above.

`detents.patch`:

- `sheet/detents/use.ts`: a press in the body at its leading edge is pending, and its first
  move with a direction decides. A move mostly across the axis is let go, and the browser
  pans what is under the finger (a row of chips). Along the axis, toward dismissal or
  toward expansion below the top rung, the press is the sheet's, and the sheet follows once
  it has travelled 6 px (`DRAG_SLOP`); toward expansion at the top rung it is let go, and
  the list scrolls. The pending press is followed on the document, so a mouse press lifted
  outside the sheet ends. A new non-passive `onTouchmove` on the sheet cancels every
  touchmove of a press the sheet has taken. The grip and header drag at once, as before.
- `SheetContent.vue`: the one line that binds `onTouchmove` on a detented sheet.

`scrim.patch`:

- `sheet/motion.ts`: `scrimDetentOpacity(t, ladder)` is 0 at dismissal and rises with t to
  the old law (0.28 + 0.44 t) at the ladder's lowest rung above 0; at and above that rung
  the law is unchanged. `SheetContent.vue` passes its ladder. The function is exported from
  `sheet`, so its new second argument is a clean break for a consumer that calls it; a
  call with one argument throws at `ladder.filter`, so it fails loud. atlas and
  fourier-analysis do not call it (the third round's verifiers).
- `tests/components/sheet/sheet-motion.test.ts`: three tests for the new scrim law.

### B2 and atlas (e): dismissal by touch

reka's outside press, for a touch, does not act on the `pointerdown`: it waits for a
`click` on the document (`DismissableLayer/utils.js:40-56`). Which taps make a click was
read with `harness/tapclick.mjs`: one static page per case, a box tapped once at 390 with
`isMobile` and `hasTouch`, and only the document listening (in the capture phase, as reka
listens):

| Case | Chromium 149 | Playwright WebKit 26.5 |
|---|---|---|
| a div, nothing but the document listens | click | **no click** |
| a div with its own click listener | click | click |
| the same, its `pointerdown` prevented (reka's overlay, glass's `ModalScrim`) | click | **no click** |
| the same, its `pointerdown` prevented only for a mouse | click | click |
| `body` at `pointer-events: none` (an open Select), the tap on the page | click (on `html`) | **no click** |
| the same with a clear layer over the page that listens for click | click (layer) | click (layer) |
| the same layer with no listener | click (layer) | **no click** |

So in WebKit a tap closes a surface only when the tapped element itself listens for click
and its `pointerdown` was not prevented. (A listener on an ancestor below `body` was not
read; the second round's first page put one on `body` itself.) Preventing the element's
`mousedown` instead leaves the click (the fourth round's `own-md` and `field-own-md` rows).
Apple's Safari Web Content Guide (Handling Events, One-Finger Events) states the rule: "If
the user taps a nonclickable element, no events are generated. If the user taps a clickable
element, events arrive in this order: mouseover, mousemove, mousedown, mouseup, and click."
The guide does not say what makes an element clickable; on this page an element's own click
listener did, and a prevented `pointerdown` undid it. Playwright WebKit reproduces it; the
iPhone was not read. (The second round cited b/267688 here. That bug is "[popover] Light
dismiss doesn't work on iOS/iPadOS", about the HTML `popover` attribute, resolved in Safari
18.3, and does not state this rule.)

On the plain tree every tap beside a surface lands on something that fails it: the page
(no listener), `html` (under a Select's `pointer-events: none`), or a modal scrim
(`pointerdown` prevented). The patch gives the outside layer an empty click listener
(`answerTap`), and the modal scrim the same listener with its `mousedown` prevented in
place of its `pointerdown` (the third round prevented a `pointerdown` that was not a
touch; the fourth changed it, item 1). reka acts on a mouse's or a pen's own `pointerdown`
and waits for a click only after a touch (`utils.js:51-54`), so a pen tap on the scrim
closes the dialog without a click. reka's `dist` is not edited. A first form of this
page (`data/r2/tapclick-v1-*.json`) let `body` listen for click under every box, so it
showed only the prevented `pointerdown`.

The layer also ends the press-through (atlas (e)): it lies over the page, so the closing tap
lands on it and not on the page under the finger. The cut cells, plain → cured, `closed`
and the press target's count (`.ps-press`, a button at the top right):

| Route | Chromium 149, plain → cured | WebKit 26.5, plain → cured |
|---|---|---|
| Select: tap beside it | closed → closed | **open** → closed |
| Select: tap on the press target | closed, 0 → closed, 0 | **open** → closed, 0 |
| Select: second tap on its trigger | closed → closed | **open** → closed |
| Select with a 134 px trigger: tap beside it | closed → closed | **open** → closed |
| Select in a dock: tap beside it | closed → closed | **open** → closed |
| Select inside the phone drawer: tap beside it | closed → closed | **open** → closed |
| DropdownMenu: tap beside it | closed → closed | **open** → closed |
| DropdownMenu: tap on the press target | closed, **1** → closed, 0 | closed, **1** → closed, 0 |
| Popover: tap beside it | closed → closed | **open** → closed |
| Popover: tap on the press target | closed, **1** → closed, 0 | closed, **1** → closed, 0 |
| phone drawer, atlas's prevent: tap beside it | open → open | open → open |
| phone drawer, atlas's prevent: tap on the press target | open, 1 → open, 1 | open, 1 → open, 1 |
| phone drawer without the prevent: tap beside it | closed → closed | open → open |
| phone drawer without the prevent: tap on the press target | closed, 1 → closed, 1 | closed, 1 → closed, 1 |
| Command palette, Sheet, detented Sheet, Dialog: tap on the scrim | closed → closed | **open** → closed (with the scrim listening for click but still preventing the touch's `pointerdown`: **open**) |

The four phone drawer rows are the third round's (`data/r3/cuts-*.json`; the plain column
for atlas's prevent is the second round's, on the same `src`): the drawer lays no layer now,
and a tap beside it does what it does on 11.1.1. The second round's layer read `open, 0` and
`closed, 0` on the two press rows, and closed the free drawer on a tap beside it in WebKit.

### B3: the detented Sheet's scrim

**For 11.1.1.** The cut is on the 11.1.1 tip, and it breaks 11.1.1's own gate (no exit
completes in under two frames). Re-read on `ca61ce5b6` (`data/r3/cuts-*-plain.json`), by
tap at 390: in Chromium 149 the scrim appears at 0.28 in one frame 10 to 15 ms after the
tap on every route, and vanishes from 0.28 in one frame at 744 to 757 ms (1,060 ms after a
drag); in Playwright WebKit 26.5 the first frame that has a scrim shows 0.28 at 44 to 49
ms with the plate still below the screen, and the scrim vanishes from 0.28 in one frame at
770 ms (Escape) and 795 ms (the ✕). A tap on the scrim does not close it there. The cure
does not depend on the hold, so the third round cut it out as `scrim.patch`
(`sheet/motion.ts`, the one call in `SheetContent.vue`, three tests), which applies alone
to the tip. 11.1.1 takes it, or the owner waives it to 11.1.2, where the build takes it
with `cure.patch`.

`cuts.mjs` now judges the scrim as it judges the plate: a scrim cut is a frame under 0.02
followed by one at 0.1 or more (it appears), or the reverse (it vanishes). It also records
each frame's scale and filter.

On the plain tree every detented route cuts twice in Chromium: the scrim appears at 0.28 10
to 16 ms after the tap and vanishes from 0.28 at 744 to 756 ms (1,044 and 1,444 ms after a
drag, in two runs).
In Playwright WebKit 26.5 by tap the first frame that has a scrim shows 0.28 while the
plate is still below the screen, and the scrim vanishes from 0.28 at 757 to 767 ms. On the
cured tree the scrim rises with the sheet from 0 (Chromium 0, 0.014, 0.046, 0.104, 0.138
over 11 to 61 ms; WebKit 0, 0.014, 0.054, 0.082, 0.124 over 21 to 63 ms) and falls with it
to under 0.001 by 382 to 399 ms after the close, in both engines.

Two Chromium runs of the detented cells alone, at a load of 36 to 60, dropped frames on
both trees. On the cured tree one open read "scrim appears" (0.014 → 0.105) across a 34 ms
gap in which the plate also moved 90 px, and three closes read "jumps" of 128 to 160 px,
each across a dropped frame. The close follows the same curve on both trees (it crosses
y 600 at 127 to 182 ms and the foot, 840, at 352 to 376 ms), and the spring is not changed.
The last Chromium run on the cured tree dropped no frame and reads no cut and no jump in
any of its 48 cells (`data/r2/cuts-chromium-cure.json`). In WebKit the cured run before the
scrim's press change (`cuts-webkit-cure-pd.json`, 46 cells, no dropped frame) reads no cut
and no jump. The run after it (`cuts-webkit-cure.json`) dropped frames in four cells, the
detented Sheet's three and one drawer close, and those four read "scrim appears" or
"jumps" at or just after a frame gap of 22 to 69 ms. The press change touches neither the
sheet's motion nor its scrim's opacity, and the other 42 cells read nothing.

### Atlas (d): which way a press on the detented list goes

`follow.mjs`, Chromium 149 by CDP touch, a swipe of 220 px on the list, read 900 ms after
the lift (the sheet's rung scalar `t` and the list's `scrollTop`):

| Step | phone drawer (rungs 0.9, 1), plain → cured | detented Sheet (0.4, 0.7, 1), plain → cured |
|---|---|---|
| open | t 0.9 | t 0.7 |
| finger up, list at its top, below the top rung | t 1 and list 272 → t 1, list 0 | t 1 and list 311 → t 1, list 0 |
| finger up, list at its top, at the top rung | list 304 → list 303 | list 316 → list 301 |
| finger down on the scrolled list | list 0 → list 0 | list 3 → list 15 |
| finger down, list at its top | t 0.9 → t 0.9 | t 0.7 → t 0.7 |

atlas's (d), "the list does not follow a finger", does not reproduce on 11.1.1 in Chromium
(atlas read glass 10.1.2). What 11.1.1 does is mix the two: one swipe up both raises the
sheet and scrolls the list. With the patch the first move decides, and the rest of the
swipe belongs to the sheet or to the list. Apple's HIG, Sheets (read 2026-11-24): "A
resizable sheet expands when people scroll its contents or drag the grabber", so the first
finger-up on a list at its top raises the sheet below its top rung, and the list scrolls
once the sheet is at its top rung.

The hand-over. The body keeps `touch-action: auto`, so the browser may pan it.

- The first move with a direction decides, and the decision holds for the rest of the
  press. A move mostly across the axis is not the sheet's (third round, item 3).
- Once the press is the sheet's, `onTouchmove` cancels every touchmove, so the browser
  starts no pan, and the sheet follows once the finger has travelled 6 px along the axis.
- A press that is not the sheet's is let go: no touchmove of it is cancelled, the browser
  pans the list or the row, and its `pointercancel` ends the press.
- Chromium waits for its own touch slop before it pans, and every `touchmove` before that
  is cancellable; the readings above are this path.
- WebKit was not read: Playwright WebKit cannot move a finger. The engine decides on the
  first `touchmove` so that the cancel comes before WebKit can start a pan. A first move of
  a pixel or two decides as well; whether that matches an iPhone finger is unread. An
  iPhone reading is owed.

In the probe's sequence the cured phone drawer's 40-row list did not scroll on the first
finger-up: the sheet rose from 0.9 to 1 instead (third round: list 273 on the plain tree,
0 on the cured one, `data/r3/follow-*.json`). atlas caps the plate at `90dvh`, so on atlas
that rise moves nothing on screen and the first swipe is lost; atlas seats the drawer at
0.9 on every open, so every open loses one. On 11.1.1 the same swipe raises the sheet and
scrolls the list at once. So atlas should not take the hand-off until it drops the 0.9 rung
or the cap; with either gone the swipe scrolls the list at the top rung. The fourth round
cut the hand-off out as `detents.patch`, so the hold can ship to atlas without it; the
condition needs an outbound row to atlas if the build takes `detents.patch`.

### Atlas (f): a swipe on the page beside the drawer

Held, and the drawer stays open. The beside swipe (finger down from (40, 20), finger up
from (40, 76), the strip above the phone drawer) moved the page −284 to −312 px on the plain
tree and 0 on the cured one, in Chromium by touch. Glass does not close a surface on a
swipe: reka closes on the click that ends a tap, and a swipe sends none. After the beside
swipes every surface in the probe was still open, on both trees. atlas's arbiter closes its
drawer on any outside `pointerdown`, a swipe included; that is atlas's to keep or drop. The
third round lays no outside layer for the drawer and keeps its hold: the beside swipe still
moves the page 0 (`data/r3/cure-chromium.json`, -302 and -319 on the plain tree).

### Atlas (b) and (c), re-read on the base tree

Read on the base tree (`108fd6051`'s `src`, the same as `4f1fa667e`'s) by `cuts.mjs`, by
tap, every frame; the drawer is atlas's as atlas mounts it (`s=pdrawer`):

- **(b), the drawer.** Chromium: it opens at its full 760 px and rises by translate (no
  203 px first frame); it closes by shrinking to a 171 px floor by about 180 ms while it
  slides, and is below the screen by about 370 ms. No held stub, no cut. Playwright WebKit
  26.5: the same, at 171 px by about 200 ms and below the screen by about 390 ms.
- **(c), the selects.** The Select alone, with a 134 px trigger (atlas's year select), in a
  dock and inside the phone drawer closes by a slide and a fade at a constant 390 px width
  in both engines, with no step over 9 px between frames in Chromium and none over 19 px in
  WebKit (about 16 ms a frame there); the box never narrows.
- **(c), the Popover.** It closes by a fade of about 250 ms at scale 1 and `blur(0px)`
  throughout, with its box still, in both engines; no snap back to its opening shape. It
  also opens at scale 1 and `blur(0px)`, so 11.1.1 has no blurred opening shape to return
  to.

Neither (b) nor (c) reproduces on 11.1.1 in either engine, so nothing from them goes to
the 11.1.1 list. atlas measured glass 10.1.2 in production.

### Witnesses

`harness/data/r2/` (`plain-*.json` and `cure-*.json` per lane, `cuts-*.json`), one browser
per run, a new context per cell. Page scroll after each swipe, plain → cured; "beside" is
the swipe on the page next to the surface. The probe lanes ran on the cured tree before the
scrim's press change, which touches no hold; the cuts were read again after it.

| Surface | Chromium 149, touch | WebKit 26.5, wheel |
|---|---|---|
| Select, 4 rows | beside **-303/+70** → 0 | list **-120/+220**, beside **-220/+65** → 0 |
| Select, 40 rows | beside **-291** → 0; list scrolls +301 → +301 | beside **-220/+65** → 0; list scrolls +220 → +220 |
| Select, 134 px trigger, 4 rows | beside **-299/+70** → 0 | list **-120/+220**, beside **-220/+65** → 0 |
| Select in a dock, 4 | beside **-303/+71** → 0 | list **-120/+220**, beside **-220/+65** → 0 |
| Select in a dock, 40 | beside **-296** → 0; list scrolls +300 → +307 | beside **-220/+65** → 0; list scrolls |
| CommandDialog, 4 and 40 | 0 → 0 | 0 → 0 |
| bottom modal Sheet, 3 and 40 | 0 → 0 | 0 → 0 |
| right drawer (atlas's earlier mount), 3 | plate **-19/+257**, list **-297/+271**, beside **-271/+70** → 0 | plate **-30/+220**, list **-220/+220**, beside **-220/+65** → 0 |
| right drawer, 40 | plate **-18/+306**, list **-296**, beside **-277/+68** → 0; list scrolls +309 → +302 | plate **-30/+220**, list **-220**, beside **-220/+65** → 0 |
| phone drawer (atlas production: bottom, detents 0.9 and 1), 3 | list **-267**, beside **-312** → 0 | list **-220/+220**, beside **-220/+65** → 0 |
| phone drawer, 40 | beside **-284** → 0; list scrolls +295 → the sheet rises to 1 | beside **-220/+65** → 0; list scrolls +220 → +220 |
| detented Sheet, 40 | 0 → 0; list scrolls +303 → the sheet rises to 1 | 0 → 0 |
| Dialog, 2 and 40 | 0 → 0 | 0 → 0 |
| Popover, 2 lines | beside **-299/+71** → 0 | list **-220/+220**, beside **-220/+65** → 0 |
| Popover, 30 | beside **-299** → 0 | beside **-88** → 0 |
| DropdownMenu, 4 | beside **-315/+65** → 0 | list **-220/+220**, beside **-220/+65** → 0 |
| DropdownMenu, 40 | beside **-280** → 0 | beside **-88** → 0 |

Bold is the page moving (finger down / finger up, px, 800 ms after the lift); a cell with
no swipe named moved the page 0. Every list that overflows still scrolls on the cured tree,
except where the first finger-up on a detented list now raises the sheet to its top rung
(atlas (d) above); the next finger-up scrolls the list. No open or close moved the page in
any lane. The WebKit tap lane (a state read: the root's `overflow-y` while open) reads
`visible` on the plain tree and `hidden` on the cured one for every non-modal surface, and
`visible` again after every close. The controls are unchanged: the bare page scrolls about
300 px a swipe in Chromium and 220 by wheel in WebKit, and the fitting `contain` box passes
the wheel to the page in WebKit (-155 / +220) on both trees.

**The third round's re-run** (`data/r3/`, `summarize.py --dir data/r3`). Every probe lane
ran again on both new trees. In Chromium 149 by touch every cell reads as the table above,
with one exception: each RED cell of the plain tree is RED again (beside -295 to -321; the
right drawer's plate -19 and +297 to +305, its list -287 to -299 and +301) and 0 on the
cured tree, except the phone drawer's 3-row list, which read -111/-267 in round 2 and 0/0
in round 3 on the plain tree (the fourth round found this). In round 3 the plain detents
engine took the press at y 226; in round 2 the swipe began at y 413 while the sheet was
still rising. So the table's `list -267` for atlas's production shape rests on one round-2
cell; in Chromium, atlas (a) on the tip rests on the beside swipe and the right drawer, and
in Playwright WebKit by wheel on the list as well. Every list that overflows still scrolls
(+291 to +324), except the first finger-up on the two detented lists, which raises the
sheet. Playwright WebKit 26.5 by wheel, the cells the
change touches (the Select alone and in a dock, the right and phone drawers, the detented
Sheet, the Popover, the DropdownMenu) and the two controls: every cell as the table above,
on both trees. The tap lane (a state read): the root's `overflow-y` reads `visible` on the
plain tree and `hidden` on the cured one while each non-modal surface is open, and
`visible` after every close.

The cuts on the cured tree. Chromium 149: 48 cells, no cut, no jump, one dropped frame (the
right drawer's open by Escape). Playwright WebKit 26.5: 46 cells (the two drags need a
finger), no plate cut. The run sampled about 60 frames a second at a load of 50 and dropped
28 frames across 20 cells. Five cells read a move of 123 to 185 px within one frame of 11
to 29 ms: the phone drawer's close by its ✕, two detented opens and one close, the plain
bottom Sheet's open and the free drawer's open, none of whose motion the patch changes; the
plain tree's detented cells in the same batch read 123 to 223 px. Three detented opens read
"scrim appears" (0.014 → 0.112 to 0.154): in that frame the plate rose 96 to 130 px, and
the scrim, on the same rung scalar, crossed the 0.1 line with it. The lower-load WebKit
re-read the verifiers asked for was not had: the WebKit lock queue held this batch for 50
minutes, and the one-minute load was 49 to 54 while it ran.

`vue-tsc --noEmit -p tsconfig.src.json` on the third round's cured tree: clean
(`harness/logs/r3/vue-tsc-cure.log`). The scrim tests (`sheet-motion.test.ts`, 15 tests):
all pass on the cured tree, and on the 11.1.1 tip the two that read 0 at dismissal fail
("expected 0.28 to be +0", `logs/r3/vitest-motion-*.log`). vitest with 2 workers on the
cured tree (`harness/vitest-r3.sh`, the second round's set): 34 of 35 files and 265 of 267
tests pass, 1 skipped. The one failure is the harness, as in the second round:
`dialog-dismiss.test.ts` names `demo/__phone/Page.vue` (`harness/logs/r3/vitest-cure.log`).

The second round's vitest with 2 workers on the cured tree
(`harness/vitest-r2.sh`: `tests/components/{dialog,menu,command,select,sheet}`,
`tests/components/_shared/menu`, the Select, Popover, Command and ExpandableContainer
contracts, five dock tests that cover portals, posture and collapse, and
`useKeyboardShortcuts`): 34 of 35 files and 264 of 265 tests pass, 1 skipped. The one
failure is the harness again: `dialog-dismiss.test.ts` forbids a dismiss intent under
`demo/`, and the phone-scroll page binds atlas's `@interact-outside` prevent
(`harness/logs/r2/vitest-cure.log`).

### Not run in the second, third and fourth rounds

- No iPhone and no Safari. Every reading is Playwright Chromium 149 or Playwright WebKit 26.5
  on macOS.
- No finger move in WebKit, so atlas (d)'s hand-over in WebKit is not read, and every WebKit
  swipe, the beside swipe included, is a wheel scroll. The 11.1.2 scope's witness, "by
  touch ... in Playwright WebKit", cannot be met for a swipe: Playwright WebKit has no finger
  move, and the record uses the wheel instead. The scope text or the owner should say
  whether that is accepted.
- The swipe that becomes a pick or an open on iOS (fourth round, item 2): WebKit's source
  and reka's half in Chromium, not a device.
- The press-through inside a modal parent (fourth round, item 3) on an iPhone, and the
  paint of a child surface in a modal parent anywhere but the two nested cells.
- The lower-load WebKit cuts re-read the third round's verifiers asked for. The fourth
  round re-read only the four scrim surfaces, at a one-minute load of about 31 to 46.
- Toast and Tooltip plates: the rule's "any glass plate" is read here as the overlay
  surfaces, and neither is in the patch's set.
- iOS 16.4 to 26.3 with the toolbar collapsed (the owner's question below still stands).
- 30rem and wider, an iPad included, where nothing changes.
- A mouse below 30rem, beyond the pending press (third round, item 4): a desktop window
  narrower than 30rem gets the layer and the hold too, so the wheel and the hover over the
  page stop while a menu, popover or Select is open. Not read.
- A first touchmove with no direction is neither cancelled nor judged. Whether iOS commits
  to a pan on it is unread.
- atlas between 480 and 767 px, where atlas shows its bottom drawer and glass does not hold.

## The answer

Every surface that leaks is a non-modal one, and nothing holds the page under a non-modal
surface. The modal ones (Dialog, a modal Sheet, the Command palette, a detented Sheet) hold
it through glass's one root lock, `overflow: hidden` on `<html>`, taken by the modal scrim.
The non-modal ones were left without any hold when reka's body lock was switched off (U/B7
D-2: a lock on `body` under a root whose overflow is not `visible` makes `body` the scroller
and drops every sticky element): `SelectContent` passes `bodyLock: false`, `DropdownMenu`
and `Popover` default to `modal: false`, and a `modal={false}` Sheet renders no scrim. In its
place the plates rely on `overscroll-behavior: contain` on their scroller, and that property
does nothing in WebKit on a box whose content fits (webkit.org/b/243452, open since 2022;
Chromium acted the same way until 144). What the readings show: the filter drawer moves the
page by touch in Chromium (CDP touch) and by wheel in Playwright WebKit; the short Select
sheet, menu and popover move it only by wheel in Playwright WebKit (`isMobile: false`, a
mouse input), and Chromium 149 holds them by touch. No reading here is a touch swipe in
WebKit. That those three move the page on an iPhone is the owner's report and the WebKit
rule, not a reading. A plate that has no contained scroller at all (the non-modal drawer's
foot and body) leaks in both engines read (Chromium by touch, WebKit by wheel).

The root lock that cured D-2's sticky fault already exists (`_shared/overlay/root-scroll-lock.ts`)
but was given only to the modal scrim and ExpandableContainer. Round 1's cure
(`cure-round1.patch`, superseded by the second round's `cure.patch`) gave it to every
surface that covers the page: below 30rem (glass's sheet width, `useSheetWidth`) an open
overlay holds the page through the root lock, unless it is modal and so already holds it.
One module changes (`sheet-width.ts`, five lines of code); Popover, Sheet and Dialog call it,
as Select and DropdownMenu already do. It is CSS doing the holding (`overflow: hidden` on the
root, which the CSS Overflow spec says the UA must not let the user scroll), the page keeps
its position, the root's `scrollbar-gutter: stable` keeps the layout still, and the hold ends
at the close so the page is live while the surface leaves.

## How it was read

(Round 1 and the second round. The third round's trees and readings are under "What the
third round changed", above.)

Two plain directories under `.claude/worktrees/` (`git archive`, not worktrees), node_modules
linked from the main checkout: `phone-scroll` (the tip as it is) and `phone-scroll-cure` (the
same with `cure.patch`). Each built its demo with the phone-scroll page added under
`demo/__phone/` (`harness/build-tree.sh`), served by `vite preview` under the guard on 5361
and 5362. The page (`harness/app/Page.vue`) is one surface per load over a page 5,000 px tall,
parked at scrollY 996 so the page can move either way. Every cell: 390x844, device scale 3,
`hasTouch`, an iPhone user agent (Playwright's iPhone 13 string), one browser per run and a
new context per cell.

Per cell (`harness/probe.mjs`): the page's scrollY and scrolling element before the open, the
open by `touchscreen.tap` on the trigger, the reading after it, then swipes of 220 px (finger
down from the upper quarter of the box, then finger up from its lower quarter) on the plate
where nothing scrolls (where the surface has such a part) and on its list, each read at 60%
of the finger's travel ("during") and 800 ms after the lift ("after"), with the list's own
scrollTop, then the close by touch (a row, the ✕, or a tap outside) and the reading after it.
Rows: Select 4 and 40, the same Select in a `GlassDock` at the foot, `CommandDialog` 4 and 40,
a bottom modal `SheetContent` with `scroll` (3 and 40 filters), atlas's filter drawer exactly
as atlas mounts it (`FilterPanel.vue`: right side, `:modal="false"`, its own `overflow-y: auto`
body), a detented bottom Sheet (40 rows), a `DialogContent scroll` (2 and 40 paragraphs), a
Popover (2 and 30 lines) and a DropdownMenu (4 and 40). Two controls: the bare page (the touch
drives a real scroll) and a fixed box that is a scroll container with no overflow and
`overscroll-behavior: contain` (the engine's rule).

The lanes, and what each can and cannot show:

- **Chromium** (Playwright Chromium 149.0.7827.55, headless shell, `isMobile`): swipes are CDP
  `Input.dispatchTouchEvent` sequences, real touch input the compositor scrolls with. The bare
  page moves about 300 px per swipe. Chromium 149 honours `overscroll-behavior` on a box that
  fits (since 144), so this lane shows only the leaks that are not about that rule.
- **WebKit, wheel** (Playwright WebKit 26.5, `isMobile: false`, because mobile WebKit refuses
  `mouse.wheel`): the swipe is five wheel steps over the same point. Not touch: WebKit's own
  scrolling tree deciding where a scroll lands, which is where the fitting-box rule lives.
  The engine control proves the lane: the fixed `contain` box that fits passes the scroll to
  the page (-155 / +220).
- **WebKit, tap** (Playwright WebKit 26.5, `isMobile`): Playwright WebKit has no touch-move
  input (its protocol has `Input.dispatchTapEvent` only, and a script-made `Touch` is an
  illegal constructor), so this lane drives no swipe. It reads the page and the root through
  open and close by tap: whether the page jumps, and the root's computed `overflow-y` while
  open. That is a state read, not a held swipe.

Not one reading here is iOS Safari. Playwright WebKit is not Safari; what iOS does is cited
from WebKit's source and bug tracker below, and the owner's iPhone reads the cure.

## Readings on the plain tree

Page scroll change, "during / after", for each swipe; `v` finger down, `^` finger up;
`[list +n]` is the list's own scroll. For every surface, every open and every close left the
page where it was (0 px) in every lane.

| Surface | Chromium 149, touch | WebKit 26.5, wheel | WebKit 26.5, tap: root `overflow-y` while open (a state read) |
|---|---|---|---|
| bare page (control) | v -126/-292, ^ +127/+311 | v -220, ^ +220 | n/a |
| fixed `contain` box that fits (control) | 0 / 0 | **v -155, ^ +220** | n/a |
| Select, 4 (fits) | list 0 / 0 | **list v -120, ^ +220** | visible |
| Select, 40 | list 0 / 0, list scrolls +289 | list 0, list scrolls +220 | visible |
| Select in a GlassDock, 4 | list 0 / 0 | **list v -120, ^ +220** | visible |
| Select in a GlassDock, 40 | list 0 / 0, list scrolls +305 | list 0, list scrolls +220 | visible |
| CommandDialog, 4 and 40 | plate 0, list 0; list scrolls +304 | plate 0, list 0 | hidden (root lock) |
| bottom modal Sheet, 3 and 40 | plate 0, list 0; list scrolls +270 | plate 0, list 0 | hidden (root lock) |
| non-modal right drawer (atlas), 3 | **plate v -2/-15, ^ +109/+321; list v -111/-277, ^ +111/+311** | **plate v -30, ^ +220; list v -220, ^ +220** | visible |
| non-modal right drawer (atlas), 40 | **plate v -2/-18, ^ +126/+298; list v -110/-279**, ^ 0 (list +292) | **plate v -30, ^ +220; list v -220**, ^ 0 (list +220) | visible |
| detented Sheet, 40 | plate 0, list 0; list scrolls +205 | plate 0, list 0 | hidden (root lock) |
| Dialog, 2 and 40 | 0; list scrolls +205 | 0 | hidden (root lock) |
| Popover, 2 (fits) | 0 / 0 | **v -220, ^ +220** | visible |
| Popover, 30 | 0; list scrolls +268 | 0; list scrolls +220 | visible |
| DropdownMenu, 4 (fits) | 0 / 0 | **v -220, ^ +220** | visible |
| DropdownMenu, 40 | 0; list scrolls +323 | 0; list scrolls +220 | visible |

The drawer's "plate" swipe is on its foot, the only plate point swiped (its title was not).
The finger-down swipe there starts at y 806 and is clamped at 836, so it travels 30 px, not
220, and `plate v -2/-15` (Chromium) and `-30` (WebKit) understate it.

The scrolling element is `<html>` in every cell. The full tables are `harness/data/*.json`;
`python3 harness/summarize.py` prints them.

What the plain tree says: in Chromium 149 by touch only the non-modal drawer moves the page,
by every route (its plate and its list, both directions, about 300 px a swipe). In WebKit by
wheel every non-modal surface whose content fits moves the page as well: the Select sheet
alone and in a dock, the Popover and the DropdownMenu, by the full wheel travel. A long list scrolls itself and
holds the page at its ends in both engines, because there the box overflows and `contain`
acts. The modal surfaces hold the page in both engines through the root lock.

## The cause, per surface (file and line on `108fd6051`)

### What the engines do

- **`overscroll-behavior` on a box with no scrollable overflow.** The spec and MDN say a
  scroll container that has no scrollable overflow is always at its boundary, so `contain`
  on it stops scroll chaining ([MDN](https://developer.mozilla.org/en-US/docs/Web/CSS/overscroll-behavior)).
  Browser-compat-data records the engines: Chrome 63 to 143 and Firefox 59 to 149 "partial:
  the property has no effect on scroll containers that have no scrollable overflow"; Chrome
  144 and Firefox 150 fixed it; **Safari 16 onward, including iOS, is still partial**
  ([webkit.org/b/243452](https://bugs.webkit.org/show_bug.cgi?id=243452), NEW, last touched
  2026-11-04; Simon Fraser, 2024, proposes putting non-scrollable boxes with `contain` in the
  scrolling tree). The WebKit wheel lane's control reproduces it.
  On iOS a box that does not overflow gets no scroll view, so the swipe goes to the page's:
  WebKit composites an overflow box for scrolling only when it has scrollable overflow
  (`RenderLayerScrollableArea::computeHasCompositedScrollableOverflow`,
  `canUseCompositedScrolling() && (hasScrollableHorizontalOverflow() ||
  hasScrollableVerticalOverflow())`, read by
  `RenderLayerCompositor::requiresCompositingForOverflowScrolling`; WebKit `main` at
  `717884ab0`, 2026-11-24). Source, not a device reading.
- **`touch-action` on a plate cannot reach its list.** WebKit computes the used touch action
  as the intersection from the touched element up to the nearest box with a default touch
  behaviour, and resets it at any element whose overflow is `auto` or `scroll`, whether or
  not it overflows (`Source/WebCore/style/StyleAdjuster.cpp`, `computeUsedTouchAction`:
  `hasDefaultTouchBehavior = isUserScrollableOverflow(overflowX) || isUserScrollableOverflow(overflowY)`).
  Chromium's `StyleAdjuster::AdjustEffectiveTouchAction` gives panning back to a scroll
  container the same way (from its source comment; not re-read for this record). So `touch-action: none` on a plate stops a swipe begun on its chrome, but a
  swipe on a list that fits still pans, and with nothing to scroll it goes to the page.
- **`overflow: hidden` on the root and touch on iOS.** The CSS Overflow spec says the UA must
  not allow the user to scroll a `hidden` box "by direct intervention of the user, such as
  dragging on a touch screen". iOS Safari long ignored it on the root
  ([b/153852](https://bugs.webkit.org/show_bug.cgi?id=153852)), and until Safari 26.4 it still
  let the page scroll once Safari's toolbar had collapsed
  ([b/240859](https://bugs.webkit.org/show_bug.cgi?id=240859), resolved by a switch in Safari,
  not WebKit). The Safari 26.4 release notes, Browser, Resolved Issues: "Fixed Safari gesture
  support to prevent pages that should not be able to scroll, such as with explicit
  `overflow: hidden`, from unexpectedly scrolling. (163660111)". The switch is a WebKit
  preference: in `WKWebViewIOS.mm`, `_updateScrollViewForTransaction:` keeps the page's
  pan on for a collapsed toolbar (`scrollingNeededToRevealUI`) only when
  `automaticallyForceEnableScrollingIfNeededToRevealUI` is set (WebKit `main` at
  `717884ab0`). The same function turns the pan off whenever the main frame cannot scroll:
  `allowedTouchTypes = scrollingEnabled ? … : @[ ]`, with `scrollingEnabled` =
  `hasScrollableOrZoomedMainFrame() || hasDockedInputView || isZoomed ||
  scrollingNeededToRevealUI`, and a root at `overflow: hidden` gives the main frame no
  scrollbars (`LocalFrameView`'s scrollbar modes are `AlwaysOff` unless the page is scaled
  or has a header or footer), so `canHaveScrollbars()` is false. With the keyboard up (a
  docked input view) or the page zoomed, the pan stays on. Two cases are still open:
  [b/317941](https://bugs.webkit.org/show_bug.cgi?id=317941) (2026-06-26), a swipe begun
  within about 100 to 200 ms of the overlay opening, the finger never lifted, can still move
  the page; and [b/299084](https://bugs.webkit.org/show_bug.cgi?id=299084) ("REGRESSION
  (Safari 26): Overflow hidden on body/html no longer works", iOS 26, NEW, last changed
  2025-11-24), which Simon Fraser kept open after 26.1 ("there are still plenty of bugs
  here"). Chromium honours the root's `hidden` for touch.
- **reka's own lock on iOS.** `useBodyScrollLock` writes `overflow: hidden` on `body` and, on
  a user agent that names an iPhone or iPad, also cancels every `touchmove` on the document
  that is not inside an element that overflows
  (`node_modules/reka-ui/dist/shared/useBodyScrollLock.js:51`). Glass took neither half for
  its modals: `ModalScrim` is reka's overlay "less one line" and holds the page through the
  root lock instead (`src/components/dialog/ModalScrim.vue:6-20`).

### The Select's phone sheet, alone and in a dock

`src/components/select/SelectContent.vue:74-82`: `bodyLock: false`, with the comment that the
viewport "holds its own scroll and contains overscroll, so the page behind it does not move".
The page has no hold. The plate (`[data-slot="select-content"]`) is `overflow: hidden` with
`overscroll-behavior: auto` (`src/styles/glass/overlay-plate.css:356`); the viewport inside is
reka's `overflow: hidden auto` (`reka-ui/dist/Select/SelectViewport.js:73`) with
`overscroll-behavior: contain` (`overlay-plate.css:371`). A list that fits has no scrollable
overflow, so in WebKit (and on iOS, and in Chromium before 144) `contain` does nothing and the
swipe scrolls the page: WebKit wheel -120 / +220 at 4 rows, alone and in the dock. At 40 rows
the viewport overflows, scrolls, and holds the page at its ends. This is O-348 (2), and why
atlas saw it in its Chromium on 2026-11-15 and our Chromium 149 does not by touch.

### The Command palette

`CommandDialog` is a modal `Dialog` (`src/components/command/CommandDialog.vue:67`), so
`ModalOverlay` renders (`src/components/dialog/ModalOverlay.vue:70`, `v-if="root.modal.value"`)
and `ModalScrim` takes the root lock (`ModalScrim.vue:20`). The page holds in both engines. Its
list (`.command__list`, `src/components/command/styles.css:79-90`) has no `overscroll-behavior`
of its own, which does not matter while the root is held. On iOS the hold rests on Safari
honouring the root's `hidden`: 26.4 on, not before once the toolbar has collapsed, and not
while the keyboard is up or the page is zoomed (the third round of the cure, item 3).

### A bottom Sheet with a list (modal)

`SheetContent` renders the same `ModalOverlay` (`src/components/sheet/SheetContent.vue:363`),
so the root lock holds. The `scroll` region is `overflow-y: auto` with no `overscroll-behavior`
(`src/components/sheet/styles.css:129-133`); held by the root. Same iOS note as the palette.

### The filter drawer (a non-modal Sheet)

atlas mounts its filter drawer as `<Dialog :modal="false"><SheetContent side="right">` with its
own `overflow-y: auto` body (`~/Programming/atlas/src/filter/ui/FilterPanel.vue:219`, `:314-319`). At 390 the drawer is
292 px wide, from x 98 to the right edge.
`ModalOverlay` renders only for a modal root (`ModalOverlay.vue:70`), so a non-modal sheet
takes no lock at all. The plate is `overflow: visible` (not a scroll container), and the
consumer's body has `overscroll-behavior: auto`. Every swipe read moved the page, in Chromium
by touch and in WebKit by wheel: on the foot (the one plate point swiped) because nothing on
the way is a scroll container, on the body at its ends because nothing contains it, and on a
short body because it cannot scroll. This is the owner's "the filter drawer scrolls the
entire screen".

### A Sheet with detents

Modal by default, so the root lock holds. The detented body is `overflow-y: auto;
overscroll-behavior: contain` (`sheet/styles.css:196-198`), and the grip and header are
`touch-action: none` (`sheet/styles.css:107-112`) because they carry the drag. Held in both
engines.

### A Dialog with a long body

Modal, root lock (`ModalScrim.vue:20`); `scroll` makes the plate itself the scroller
(`src/components/dialog/DialogContent.vue:218`). Held in both engines.

### The Popover

`Popover` is non-modal by default (`src/components/popover/Popover.vue:62`), so reka's lock
(`PopoverContentModal`) never runs. The panel is `.glass-overlay-plate[data-reveal="overlay"]`:
`overflow-y: auto; overscroll-behavior: contain` (`overlay-plate.css:93-99`). Held in Chromium
149 by touch; in WebKit by wheel a panel that fits moves the page by the whole wheel travel
(-220 / +220).

### The DropdownMenu

Non-modal by default for the D-2 reason (`src/components/menu/DropdownMenu.vue:30-36`), so
reka's menu lock (`MenuContentImpl` takes `useBodyScrollLock` only when modal) never runs. Same
plate as the popover; same reading: held in Chromium 149 by touch, -220 / +220 in WebKit by
wheel when it fits.
A dock's menu at sheet width wears the firm plate (`DropdownMenuContent.vue:86-89`) on the same
plate rules, so it should leak the same way; it was not read separately.

## The cure (round 1, superseded)

The second round's rule and patch (top of this record) replace this section's. What follows
is round 1's, kept as read; VERIFY.md judged it.

**Rule:** below 30rem an open glass overlay holds the page through the one root lock, unless
it is modal and already holds it.

`cure-round1.patch` (applies with `patch -p1` to `release/11.1.1` at `108fd6051`, and so at
`4f1fa667e`, the tip when this record closed, whose two later commits touch no `src`; not
committed anywhere):

- `src/components/_shared/overlay/sheet-width.ts`: `useSheetWidth(open, modal = () => false)`
  takes `useRootScrollLock(() => open() && sheet.value && !modal())`. The module already
  reads the sheet width for every overlay that has a sheet form; its comment now says why a
  surface that covers the page holds the page and why `contain` cannot.
- `PopoverContent.vue`, `SheetContent.vue`, `DialogContent.vue`: one call each, passing the
  surface's open state and its `modal`. `DropdownMenuContent.vue` passes its root's `modal`
  to the call it already makes. `SelectContent.vue` already calls it (no modal); its comment
  and `DropdownMenu.vue`'s are corrected, since both said the page stays put without a hold.

Why this and not the others:

- **`overscroll-behavior: contain` on every plate** would hold in Chromium 144+ and Firefox
  150+ and nowhere in Safari for a box that fits (b/243452). It fails the owner's phone.
- **`touch-action: none` on the plate** stops a swipe on the chrome only; WebKit and Chromium
  give panning back inside any `overflow: auto` box, so a list that fits still leaks, and it
  would take the pan from sliders and scrollers inside the plate with it.
- **A `touchmove` trap** (reka's iOS half, or atlas's suggestion of a guard on the plate)
  holds on every iOS version, but it is script where CSS holds, and a non-passive document
  listener makes every touch scroll on the page wait on the main thread while it is attached.
- **`position: fixed` on `body`** loses the scroll position and jumps the page; not used.
- **A `:root:has(open plate)` rule** would be one CSS rule with no call sites, but as a layered
  rule it loses to a consumer's unlayered `html { overflow-y: … }`, it would need a layered
  `!important` that the reduced-motion ruling (O-350) has just retired, and it would be a
  second authority beside the counted root lock that the modals already take.
- **The root lock** is the lock glass already wrote for exactly this (D-2's sticky fault does
  not apply to it: the root's value propagates to the viewport, which stays the one scroller),
  counted so surfaces that close out of order restore the right value, with the root's
  `scrollbar-gutter: stable` (`src/styles/utilities/base-misc.css:206-208`) keeping the layout
  still.

What changes for a consumer: at sheet width the page behind an open non-modal surface does
not scroll, by a swipe on the surface or on the page, until the surface closes. That includes
atlas's live-behind filter drawer on a phone (at 30rem and up it stays live, as atlas built
it). The hold ends at the logical close, so a press or swipe on the page during a surface's
exit reaches the page, as 11.1.1 made it for presses.

What it rests on in Safari: iOS 26.4 or later (the Safari switch above), except while the
keyboard is up or the page is zoomed, when iOS turns the page's pan back on whatever the
root's `overflow` (corrected in the third round of the cure, item 3). On iOS 16.4 to 26.3,
glass's floor (`vite.targets.ts`), the root's `hidden` does not stop a swipe once the toolbar
has collapsed (b/240859), so this cure, like today's modal lock, does not hold there; reka's
`touchmove` half is the only thing that would. That is a support-floor question for the
owner, not part of this cure. And b/317941's window (a swipe begun within about 200 ms of the
open without lifting) and b/299084 (iOS 26's root `hidden` regressions, still open) are
Safari's.

## The witnesses of round 1: plain (RED) against round 1's cure (GREEN)

| Surface | Chromium 149, touch: plain → cured | WebKit 26.5, wheel: plain → cured | WebKit 26.5, tap: root `overflow-y` while open is `hidden`, plain → cured (a state read) |
|---|---|---|---|
| Select, 4 | 0 → 0 (Chromium 149's `contain` acts on a box that fits) | **RED -120/+220** → 0 | no → **yes** |
| Select, 40 | 0 → 0; list scrolls +289 → +304 | 0 → 0; list +220 → +220 | no → **yes** |
| Select in a dock, 4 | 0 → 0 | **RED -120/+220** → 0 | no → **yes** |
| Select in a dock, 40 | 0 → 0; list scrolls | 0 → 0; list scrolls | no → **yes** |
| CommandDialog, 4 and 40 | 0 → 0 | 0 → 0 | yes → yes |
| bottom modal Sheet, 3 and 40 | 0 → 0 | 0 → 0 | yes → yes |
| non-modal drawer, 3 | **RED ~±300 on plate and list** → 0 | **RED -30/+220, -220/+220** → 0 | no → **yes** |
| non-modal drawer, 40 | **RED** → 0; list scrolls +292 → +302 | **RED** → 0; list +220 → +220 | no → **yes** |
| detented Sheet, 40 | 0 → 0 | 0 → 0 | yes → yes |
| Dialog, 2 and 40 | 0 → 0 | 0 → 0 | yes → yes |
| Popover, 2 | 0 → 0 | **RED -220/+220** → 0 | no → **yes** |
| Popover, 30 | 0 → 0; list scrolls | 0 → 0; list scrolls | no → **yes** |
| DropdownMenu, 4 | 0 → 0 | **RED -220/+220** → 0 | no → **yes** |
| DropdownMenu, 40 | 0 → 0; list scrolls | 0 → 0; list scrolls | no → **yes** |

In the cured tree every list that overflows still scrolls by the swipe, the page never moves
during or after a swipe, no open or close moves the page in any lane, and the root is back to
`visible` after every close that closed. The four cured cells whose root stays `hidden` after
the close are the Popover's in WebKit (2 and 30 lines, in the wheel lane and the tap lane),
where the closing tap (on the page beside it) did not close it (For INBOUND, cured in the
second round): the hold lasted exactly as long as the surface stayed open.

The engine controls are unchanged by the cure, as they must be: the bare page scrolls about
300 px a swipe in Chromium and 220 in WebKit wheel, and the fitting `contain` box passes the
scroll in WebKit and holds it in Chromium 149.

`vue-tsc --noEmit -p tsconfig.src.json` is clean on the cured tree. The overlay unit tests on
the cured tree (`tests/components/{dialog,menu,command,select,sheet,expandable-container}` and
the Select, Popover and Command contracts; vitest, 2 workers): 27 of 28 files and 181 of 182
tests pass. The one failure is the harness, not the patch: `dialog-dismiss.test.ts` forbids a
dismiss intent anywhere under `demo/`, and the phone-scroll page mounts atlas's drawer with
atlas's own `@interact-outside.prevent` (`harness/logs/vitest-cure.log`).

## Cuts at 390 by touch (11.1.1's own scope)

Read on the plain tree (`harness/cuts.mjs`): for each surface and each way of closing it, a
new context, the open by tap and the close by the route, with every animation frame from the
tap to 1.3 s after the close recording the plate's presence, its effective opacity (its own
and every ancestor's computed opacity multiplied), its box, its share on screen, its
`clip-path` and the scrim's opacity. The entrance cuts if the first frame that shows the plate
already equals the settled frame (opacity at least 0.6, the same box within 4 px, the same
share on screen, the same clip); the exit cuts if a frame that shows the plate at 0.3 or more
and 20% or more on screen is followed within 40 ms by one that does not show it; a move of
more than 120 px in one frame while showing is a jump. Routes: a row (Select, dock Select,
Command, DropdownMenu), a tap outside (Select, dock Select, Popover, DropdownMenu), a tap on
the scrim (Command, Sheet, detented Sheet, Dialog), the ✕ (Sheet, drawer, detented Sheet,
Dialog), a second tap on the trigger (Select, Popover), Escape (every surface), and a drag
down on the grip (detented Sheet, Chromium only).

**Chromium 149: no plate cut by any route.** 28 cells, 0 plate cuts, 0 jumps, at most 1
dropped frame in a close. The rule above judged the plate only; the detented Sheet's scrim
cuts (below, and VERIFY B3). Every entrance tweens (the Select and menus grow by their clip from a strip, the
Popover and Dialog fade in from 0, the Sheet slides), and every exit ends with the plate
under 0.06 opacity or within 2.5% of the screen before it goes: the Select sheet (alone and in
the dock) slides down and fades over 210 to 225 ms, the DropdownMenu fades over 210 to 225 ms,
the Command palette and the Dialog over 210 to 240 ms, the Popover over 250 to 260 ms, the
bottom Sheet slides past the foot in 255 to 265 ms, the drawer past the side in 270 to 300 ms,
the detented Sheet in about 360 ms (930 ms when dragged down, carrying on from the finger).

An earlier pass on `a5452a1a3`, under a load of 35 to 48, read three "jumps" on the detented
Sheet's close (126 to 200 px in one frame); each spanned a dropped frame (25 to 50 ms between
frames), so they are the spring losing frames on a busy machine (O-349 (1), O-350 (2)), not a
frame with no tween, and the rerun on `108fd6051` at a lower load has none.

**Playwright WebKit 26.5 (`isMobile`, taps): no plate cut by any route that closed the
surface.**
27 cells (the drag needs a touch move WebKit cannot drive), 0 cuts, 0 jumps, 0 dropped
frames, about 60 frames a second. Entrances tween as in Chromium (the menus' clip opens from
a strip, the Popover and Dialog start at 0.08 to 0.17 opacity, the sheets slide in), and every
exit that ran ends under 0.08 opacity or within 7% of the screen: the Select sheet 207 to 217
ms, the DropdownMenu about 225 ms, the Command palette and the Dialog 190 to 200 ms, the
Popover about 245 ms, the bottom Sheet 258 to 270 ms, the drawer 255 to 271 ms, the detented
Sheet 357 to 368 ms.

**But in WebKit a tap on the page or on the scrim closes nothing.** Every route that is a tap
on an element that is not itself a control left the surface open for the whole 1.3 s:
the tap outside a Select, a dock Select, a DropdownMenu and a Popover, the tap on the scrim
of the Command palette, a Sheet, a detented Sheet and a Dialog, and a second tap on an open
Select's trigger. Taps on a row, the ✕ and a Popover's trigger, and Escape, all close. In
Chromium every one of these routes closes. This is not a cut, but it is the other half of
"buggy on mobile", and it meets the cure (below, For INBOUND).

Round 1 said the list of cuts for 11.1.1 was empty on `108fd6051`. It was not: its own frames
show the detented Sheet's scrim going from absent to 0.28 in one frame on the open (Chromium
`(8, none) → (16, 0.28)`; WebKit's first scrim frame 0.28) and holding 0.28 until it leaves
in one frame on the close (to 696 ms in Chromium, 686 ms in WebKit), from
`scrimDetentOpacity`'s 0.28 floor (VERIFY B3). The second round cures it and re-reads every
cut with the scrim judged.

## For INBOUND (outside this record's question)

- **In WebKit a tap outside a surface, or on its scrim, does not close it.** (Cured in the
  second round, above: the outside layer and the scrim listen for click, and the scrim no
  longer prevents a touch's `pointerdown`.) Playwright WebKit
  26.5, by tap at 390, both trees: the Select (alone and in a dock), the DropdownMenu and the
  Popover stay open after a tap on the page beside them, and the Command palette, the Sheet,
  the detented Sheet and the Dialog stay open after a tap on their scrim; a second tap on an
  open Select's trigger does not close it either. Chromium closes on every one. reka's
  outside-press handler, for a touch pointer, does not act on the `pointerdown`: it waits for
  a `click` on the document (`reka-ui/dist/DismissableLayer/utils.js:40-56`), and WebKit's tap
  sends no `click` to a target that is not clickable or whose `pointerdown` was prevented
  (the second round's table above), which is the rule Apple's Safari Web Content Guide
  states for a nonclickable element. If the iPhone agrees, a phone reader
  cannot close any glass overlay by tapping away from it, and with this cure a Popover (which
  has no ✕ and no row) holds the page until its trigger is tapped again. The 11.1.2 build reads
  it on the iPhone first, with the cure, and cures it in the same release if it holds there.
- **A modal DropdownMenu or Popover still runs reka's body lock**, the D-2 fault (`body`
  becomes the scroller under a root whose overflow is not `visible`). Modal is opt-in for
  both, so the cure leaves it; the same root lock would serve them.

## What was not run

- **No iPhone and no Safari.** Every reading is Playwright Chromium 149 or Playwright WebKit
  26.5 on macOS. What iOS Safari does is cited (b/243452, b/153852, b/240859, b/317941, the
  Safari 26.4 release note, `StyleAdjuster.cpp`), not measured. The owner's iPhone reads the
  cure, per O-419: open each surface, swipe on it and beside it, close it.
- **No touch swipe in WebKit.** Playwright WebKit can tap but cannot move a finger, and a
  script-made `Touch` is refused, so the WebKit swipes are wheel scrolls (WebKit's own
  scrolling tree, `isMobile: false`) and the WebKit touch lane reads only the hold and the
  page through open and close. iOS's touch path (UIScrollView chaining, rubber-banding,
  momentum after a fling, the toolbar collapsing) is not reproduced by either.
- **No Chromium with the pre-144 rule.** A lane launched with
  `--disable-features=OverscrollBehaviorRespectedOnAllScrollContainers` (and the same name
  under `--disable-blink-features`) still contained the fitting box, so the switch did not
  take and the lane was dropped (`harness/data/try-oldrule.json`). The WebKit wheel lane reads
  the same rule in WebKit itself.
- **iOS 16.4 to 26.3 with the toolbar collapsed**, where the root's `hidden` does not stop a
  swipe (b/240859): neither this cure nor today's modal lock holds there. Only a `touchmove`
  cancel would, and it is not in the patch (see the owner's question below).
- **Wider than 30rem.** An anchored, non-modal plate that fits (a Popover, a DropdownMenu, a
  Select's anchored form) still hands a wheel or a swipe to the page in WebKit at 30rem and
  up, on an iPad included; it moves with its anchor there. Out of this record's phone scope.
- **The on-screen keyboard** (the visual viewport smaller than the layout viewport, b/240860)
  and a consumer whose page scrolls inside its own element rather than the root: not read.
  A portalled `position: fixed` plate chains only to the root scroller, so an inner page
  scroller is not reached by a swipe on a plate; not measured.
- **The release battery** was not run on the patched tree, only `vue-tsc` over
  `tsconfig.src.json` and the overlay unit tests (above); the patch adds no test of its own
  (the 11.1.2 build writes its witness from these cells).
- **Light theme only, no reduced motion, no dark**, one viewport (390x844); 360 not read.

## The owner's question

On iOS 16.4 to 26.3 (glass's stated floor), Safari lets a swipe scroll a page whose root is
`overflow: hidden` once its toolbar has collapsed (b/240859; on iOS 26, b/299084 is still
open). Today's modal lock and this cure both rest
on the root's `hidden`, so neither holds there; reka's lock held it with a `touchmove` cancel
on the document, which glass removed when it moved the lock to the root. Default: the hold
stays CSS alone and holds on Safari 26.4 and later (and every Chromium), except while the
keyboard is up or the page is zoomed, when WebKit turns the page's pan back on (the third
round of the cure, item 3, corrects this sentence, which said it held without that
exception); the older Safaris keep today's behaviour. The alternative is a `touchmove` cancel, attached only while the root
lock is held and only on a user agent that needs it. (The patches are not CSS alone: the
detented Sheet's hand-off in `detents.patch` adds a non-passive `touchmove` listener on the
sheet, and in `cure.patch` the outside layer and the scrim listen for click and the scrim
prevents its `mousedown`. The hold is CSS alone.)

## Running it again

The fourth round: two trees as the third round's, `ps4-plain` and `ps4-cure` (the latter
with all three patches), built by `build-tree.sh`. `batch-r4-chromium.sh` and
`batch-r4-webkit.sh` (under `guarded --exclusive webkit`) start both `vite preview` servers
inside the batch on 5361 and 5362 (`serve-pair.sh`), stop them by PID on exit, and write
`data/r4/`; `vitest-r4.sh` runs the unit suites; `make-patches.sh <plain> <cure> <dir>` now
cuts three patches. `nested.mjs` takes two more parts, `scrim` and `nopan`, and reads paint
in the nested cells. Both servers ran inside each batch and were stopped by PID when it
exited. The permission system refused the removal of both trees when the fourth round
closed, so `.claude/worktrees/ps4-plain` and `ps4-cure` are still there: plain directories
that git ignores, each with a link to the main checkout's `node_modules`, which `rm -rf`
removes without following. The third round's verifiers' trees (`vr3code-plain`,
`vr3code-cure`, `vr3code-app`) were left as they were.

The third round: `build-tree.sh` builds `.claude/worktrees/ps3-plain` (a `git archive` of
`release/11.1.1` at `ca61ce5b6`, less `docs/`, `tests/docs/` and `tests-visual/`) and
`ps3-cure` (the same with `scrim.patch` and `cure.patch`); `serve.sh` serves them on 5361
and 5362; `batch-r3-chromium.sh` and `batch-r3-webkit.sh` (under `guarded --exclusive
webkit`) write `data/r3/`; `vitest-r3.sh` runs the unit suites; `make-patches.sh <plain>
<cure> <dir>` cuts the two patches from the trees. `nested.mjs <engine> <port> <out>
[parts]` reads the nested, Select-in-Dialog, chip-row and mouse cells. The two trees were
deleted when the third round closed, and both servers were stopped by PID. The verifiers'
trees (`psv-plain`, `psv-cure`, `psv-logs`) were left as they were.

The rounds before: `harness/` holds everything. `build-tree.sh <tree>` adds the page under
`demo/__phone/` and builds the demo; `serve.sh <tree> <port>` serves it (under the guard,
`--light`, an explicit `--timeout`, stopped by the guard's PID); `run-lane.sh <lane>`
probes 5361 (plain) then 5362 (cured) into `data/r2/`; `cuts.mjs <chromium|webkit> <port>
<out> [surfaces]` reads the cuts; `follow.mjs <port> <out>` reads the detented list
(Chromium only); `tapclick.mjs <engine> <out>` reads which tapped elements get a click;
`summarize.py --dir data/r2` prints the tables and `framesof.py` the frames of one cut
cell. `batch-chromium.sh`, `chromium-r2b.sh`, `batch-webkit.sh` and `vitest-r2.sh` are the
second round's runs, one at a time (they share the lock directory `logs/r2/.seat`); lanes
that start WebKit run under `guarded --exclusive webkit`. Round 1's data stays in
`data/*.json`.

The two trees are rebuilt with `git archive` into `.claude/worktrees/phone-scroll` (of
`108fd6051`, `harness/BASE-SHA.txt`) and `.claude/worktrees/phone-scroll-cure` (of
`release/11.1.1` at `4f1fa667e`, then `patch -p1 < cure.patch`); the two commits' `src` are
the same. Each takes a link to the main checkout's `node_modules`. The permission system
refused `rm -rf` of both trees when the second round closed, as it did in round 1, so both
are still there (plain directories, not git worktrees; the link is removed with them, not
followed) for whoever holds the permission. Every server is stopped.
