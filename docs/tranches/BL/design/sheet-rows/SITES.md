# What each site sees from glass-ui 11.2.0's sheet fixes

Three fixes to the Sheet land in 11.2.0. They add no name and change no prop, slot or event.

1. **A control in a detented sheet's header takes its press.** On a sheet with detents, a
   button, a link or a field inside the `DialogHeader` started the sheet's drag when pressed,
   and the sheet took the pointer. Under a mouse or a pen the button never got its click. A tap
   in Chromium still worked; Safari on a phone was not read. From 11.2.0 a press on a control in
   the header belongs to the control, a button inside a component's own shadow root included.
   The grip and the rest of the header (the title, the description, the padding) still drag the
   sheet. A finger that lands on a header button and then moves no longer drags the sheet. A
   control built from a `div` with `role="button"` still starts the drag, so use a `button`
   there.
2. **A sheet keeps its wheel.** A wheel on a sheet that nothing in the sheet could scroll went
   on to the page behind a `:modal="false"` sheet opened with a mouse. That covers its head, its
   close button, its foot, its padding, a list at its end, and, in Safari, a list that fits. From
   11.2.0 the sheet stops such a wheel itself. A list in the sheet still scrolls to its ends,
   one inside a component's open shadow root too. A pinch is still the browser's, a wheel beside
   the sheet is still the page's, and nothing stays held once the sheet has gone. A modal sheet
   already held the page, so nothing changes there. A list inside a closed shadow root is the
   one case the sheet cannot see into: its wheel stops at the sheet.
3. **A detented sheet slides in and out whole.** On closing, a sheet with detents first shrank
   toward its lowest height and then slid away. Now it keeps its size and slides out, and it
   comes in the same way, with the dimmed backdrop fading as it moves. It comes in at the pace it
   had before. While it comes in:
   - a press on a control in the sheet holds the sheet where it stands until the press ends, so
     the click lands on what was pressed, and then the sheet comes the rest of the way. A second
     finger, or a second press before the sheet has moved on, joins that hold, and the sheet
     comes the rest of the way once the last press lifts. A detent set during the press waits
     for the press to end, and the sheet then goes on to it from where it stands;
   - a press whose release never reaches the page ends on its click. A Control-click on a Mac,
     which opens the context menu, and a link or an image dragged out of the sheet keep both the
     release and the click; the menu or the drag ends the hold, and the sheet comes the rest of
     the way. A page that cancels the menu (to show its own, say) or the drag keeps the release,
     so the press holds the sheet until it lifts, like any other press;
   - a press with a mouse or a pen on a native `select` does not hold the sheet: the select's
     menu opens on the press and the sheet keeps coming in under it. A finger on a select holds
     it like any control;
   - a detent you set at any other time (for one, fitting the sheet to its body as the body lays
     out) moves the sheet and the backdrop on from where they are, with no jump;
   - a finger that catches the sheet keeps the backdrop as dim as it was.

   A drag let go toward the edge asks your `v-model:open` to close. If your handler keeps the
   sheet open, it springs back to the detent it rested at, at once. If you close it later, it
   slides out from that detent. Under reduced motion it still fades in place.

The first two fixes are already on the 11.2.0 branch, and so is 11.2.0-rc.4's own work on the
sheet. The figures for the third compare it with that branch before the fix, on copies of each
sheet on a test page in Chromium and in WebKit: the leave times, the timed taps, the close's size
and the context menu and drag were read on 11.2.0-rc.4, the rest on the branch just before it.
The notes come from each site's code, not from running the sites. Atlas's is read at `df36993`
(its line on 11.2.0-rc.3), Home Assistant's at its local `master` (`e149ce61e`, whose sheet is
the one merged at `662d56d3c`), and the rest at `origin/master`.

## atlas

Hi,

When you move to 11.2.0, three of your sheet stopgaps can go (the stop on Clear N's press and
`containWheel` on your two sheets), one number should change (`LEAVE_WAIT_CAP_MS`, 400 to about
500), and two lines of your phone Filters drawer spec should read the sheet's top instead of its
height (`FilterPanel.drawer.browser.spec.ts` lines 563 and 565, in "HF-9: the phone Filters sheet
leaves without a still tail"). Each is below.

**Clear N's press.** In `src/filter/ui/FilterPanel.vue`, delete `@pointerdown.stop` on the Clear
N button (line 503) and the comment above it that explains it (lines 495 to 497). Glass leaves a
press on a button in the header to the button now. On a copy of your Filters head at 320, 390
and 430, Clear pressed with no stop by mouse in Chromium and WebKit and by touch in Chromium,
lifted or inside `#filter-drawer-body`. A drag from the title still moved the sheet up a rung,
and the grip still brought it back. On 11.2.0-rc.3, Clear without the stop pressed nothing
under a mouse in either engine, which is what your drawer spec saw.

**`containWheel` on the two sheets.** Delete:
- `@wheel="containWheel"` on the Filters sheet (`FilterPanel.vue` line 486) and its import
  (line 25);
- `@wheel="containWheel"` on the entity sheet (`src/interaction/EntityDetail.vue` line 465) and
  its import (line 20).

Glass's sheet now does what `containWheel` does, on every sheet. Keep `containWheel` and
`scrollsWithin` in `usePageHold.ts` (lines 67 to 93): `SelectionDrilldownPanel.vue` binds it at
line 357 (imported at line 67), and that panel is not a glass sheet. On a copy of your desk
Filters (a right sheet with your 26rem box, the head in its wrapper, a list and a foot), at 1440,
a wheel on the head, the close, the foot, the padding or a list at its end moved the page 0 px in
both engines; the list scrolled 200 px and stopped at its end, and a wheel beside the sheet still
scrolled the page. On rc.3 the head, close, foot and padding each moved the page 200 px, and in
WebKit a list that fits did too. If both bindings stay until you get to them, nothing breaks:
the two listeners cancel the same wheels.

**Your HF-9 spec reads the shrink.** Both sheets now close by sliding out at the size they stand
at, on the phone: the Filters box no longer shrinks from 760 to 203 px before it goes. On our
test page on 11.2.0-rc.4, the phone sheet shrank from 506 to 171 px as it closed and a side
sheet from 717 to 42 px wide; with the fix each kept its size on every frame until it left, in
Chromium and in WebKit. In `tests/browser/filter/ui/FilterPanel.drawer.browser.spec.ts`, "HF-9:
the phone Filters sheet leaves without a still tail" follows the close by the box's height, and
the height now holds:
- line 563, "the sheet moves before it leaves", asks for a frame whose height differs from the
  rest by more than 4 px, so it fails at 320 and at 390;
- line 565 finds where the motion starts by a change of height, so it finds none, and the
  still-tail check after it has nothing to read.

Read the top there, as `EntityDetail.exit.browser.spec.ts` does at line 106: on line 563,
`Math.abs(f.top - rest.top) > 4` (with the height beside it if you like), and on line 565 the
same change from `h` to `top`. The same file's "slides in and out at 390 with one box size
throughout" (line 370) asks for one height through the close, which the close now gives.

**The route wait's cap.** The slide makes the drawer's leave a little longer, so raise
`LEAVE_WAIT_CAP_MS` in `src/platform/chrome/dock/site-transition.ts` (line 92) from 400 to
about 500. On our test page at 390, on 11.2.0-rc.4 with the fix (two runs) and without it:

- After a close at rest, the drawer's `leave-finished` came 411 to 433 ms after the close in
  Chromium and 402 to 431 in WebKit; without the fix it comes at 367 to 403 and 390 to 397. Under
  reduced motion it came at 220 to 276 ms with the fix or without it.
- With the route wait on a close at rest, the cap ended the wait in one to three of the four
  tries under normal motion, once 5 ms before the drawer's last frame (WebKit). Without the fix
  the drawer's own event ended every one.
- A close 70 ms into the open, so the drawer leaves from part way in, painted its last frame at
  435 to 443 ms in Chromium and 419 to 436 in WebKit, and the cap ended the wait at 406 to 417,
  before it. Without the fix that close painted its last frame at 409 and 414 ms in Chromium and
  403 and 415 in WebKit, so the cap already cut one of the two short in each engine.
- In a close, an open and a second close in a row, the second close's wait ended on the drawer's
  event in Chromium, and at the cap in WebKit, 11 to 15 ms after the drawer's last frame.

At about 500 the cap stays a ceiling and the wait ends on the drawer's own event.

**A press while the drawer comes in.** A press on a control in the drawer while it is still
sliding in now holds the drawer where it stands until the press ends, then the drawer comes the
rest of the way. So a tap on the close or on Clear during the open lands on the button you
pressed.
- A second finger, or a second tap that comes before the drawer moves on, joins the hold. The
  drawer comes the rest of the way once the last one lifts. On our copy, two presses (a mouse
  and a finger, two fingers, or a double tap, some behind a busy page) brought the drawer to
  its detent every time in both engines.
- A press whose release the page never sees still ends, on its click: on our copy, with the
  release swallowed by a page listener, the drawer held under the press, Clear got its click,
  and the drawer came the rest of the way, in both engines.
- A Control-click on a Mac opens the context menu, which keeps both the release and the click,
  and a link dragged out of the drawer does the same. The menu or the drag ends the hold. On our
  copy in WebKit, with nothing intercepted, a Control-click on Clear and a drag of a link in the
  body during the open each brought the drawer to rest about half a second after the press. If
  a page cancels the menu or the drag, the release still comes, so the press holds the drawer
  until it lifts and the click lands where it was pressed; your drawer cancels neither.
- If the drawer's detent is set during a press, the drawer still holds, and goes on to the new
  detent once the press ends. On our copy, with a detent written 60 ms into a press made 90 to
  250 ms into the open, the drawer moved 0 px under the press in every try in both engines.
  Every press that landed on a button clicked it. The branch before the fix moves it up to
  249 px under the press and loses the click.

On our test page's phone sheet, 80 timed taps on its close while it came in (20 each at 120,
190, 250 and 400 ms) closed it every time, in Chromium and in WebKit. A finger on an iPhone is
still not read.

Thanks,
Mike

## Home Assistant

Hi,

**Back in the phone sheet's head.** Your phone sheet's `DialogHeader` holds Back while a member
is the subject (`frontend/src/tiles/sheet.ts` lines 365 to 394). On 11.2.0-rc.3 a click on Back
there did nothing under a mouse, in a desktop window 600 px wide or less. A tap in Chromium
worked, and Safari on a phone was not read. From 11.2.0 Back takes its press either way, and
a drag from the title still moves the sheet. Nothing to change on your side.

**The open and the close.** The phone sheet slides in and out at the size it stands at instead
of shrinking first. Your sheet fits its detents to its body's height once the body has laid out
(`fit`, lines 263 to 277, run from the observers made at lines 176 and 182), which can come while
the open is still running. The new detents take the sheet and the dimmed backdrop on from where
they are. On a copy of your sheet with the fit landing 6 or 12 frames into the open, the sheet
never jumped, and the backdrop moved by at most 0.025 of its opacity in a frame in Chromium,
about what it moves in a frame with no fit at all (0.023). Under reduced motion the sheet still
jumps to the fitted height when the fit lands, as it does today. If a finger is pressing a
control in the sheet when the fit lands, the sheet holds where it is until the press ends and
then goes on to the fitted detent, so the press keeps its target. Nothing to change on your
side.

**A sheet pulled shut while an act is in flight.** While `held` is set, your `onUpdate:open`
turns a close into `closeAsked` (lines 489 to 493), and the watch at lines 315 to 320 closes the
sheet once the act has landed. Today a drag let go toward the edge in that state leaves the
sheet past the bottom of the screen, still open, until the act lands. From 11.2.0 the sheet
springs back to the detent it rested at as soon as your handler answers, and slides out from
there when the watch closes it. Nothing to change on your side.

**Your close report comes a little later.** Your sheet reports its close on glass-ui's
`leave-finished` (`onLeaveFinished: report`, line 425), and focus goes back to the opener after
that (lines 404 to 409). The slide out at full size takes a little longer than the old shrink,
so on our test page the event came 19 to 54 ms later than before, in every close we read:
- the late close after a refused drag: 423 ms after the close against 399 in Chromium, and 427
  against 408 in WebKit;
- the second close of a close, a reopen and a close: 431 and 451 ms against 377 and 401;
- a close from rest: 411 to 431 ms against 378 to 400.

Your only wait on that event is the 1,200 ms timer for a hidden page (line 199), so nothing
breaks; the report and the focus return just land that much later.

**A long press on a row while the sheet slides in.** Your tiles cancel the context menu
(`gesture.ts` lines 125 to 128, bound by PlainTile and ControlRow, which your group and light
sheets show). So a Control-click, or a long press on Android, on one of those rows while the
phone sheet slides in holds the sheet where it is until the finger lifts, and the press keeps
its row. Nothing to change on your side.

**The wheel.** Your sheets are modal, so the page was already held and nothing changes.

Thanks,
Mike

## keyframes.js

Hi,

**The controls sheet.** It is a non-modal sheet with detents and `scroll`, so two of the fixes
reach it. A desktop window narrower than 1024 px shows it under a mouse.
- A wheel on the sheet that its region cannot take now stops at the sheet: on the close
  button, the grip or the padding, or past the region's end. Your scene's wheel
  (`OrbitalDrag.vue` line 420) listens on the scene's own surface, outside the sheet, so it
  keeps its wheel.
- A fling to the edge on the landscape rail asks your `@update:open` to close, and your
  handler keeps the sheet open and parks it at the peek. The sheet now goes from where the
  finger left it straight to the peek, without first dropping to its 42 px strip. On the
  upright phone the sheet fades out on your own clock before glass closes it, so its slide out
  is not seen. I read both from your code and have not run them.
- A press on a control in the sheet while it slides in holds the sheet until the press lifts.
  A Control-click there opens the browser's menu and ends that hold, because your scene's
  context-menu listener (`OrbitalDrag.vue` line 425) sits on the scene's own surface and the
  sheet is placed outside it (`ControlsPaneWrapper.vue` line 252).

The sheet's header is a hidden `DialogTitle` with no controls, so the header fix does not reach
it. Nothing to change on your side.

Thanks,
Mike

## value.js

Hi,

The palette history drawer (`VersionHistoryDrawer.vue`) is a modal right sheet with no detents,
so none of the three fixes changes what it does. The sheet's new wheel listener runs there too,
and it cancels nothing that the modal sheet's hold on the page has not already held. Nothing to
change on your side.

Thanks,
Mike

## daraksha

Hi,

The picker drawer (`src/palette/PickerDrawer.vue`) and the leaf's phone sheet
(`src/veil/pages/Leaf.vue`) are modal sheets with no detents, so none of the three fixes changes
what they do. The sheet's wheel listener runs there as on value.js's drawer and changes nothing
you see. Nothing to change on your side.

Thanks,
Mike

## gaggle and fourier-analysis

Hi,

Gaggle's `origin/master` does not use glass-ui, and fourier-analysis uses no sheet, so none of
the three fixes reaches either. Nothing to change on your side.

Thanks,
Mike
