# What each site sees from glass-ui 11.2.0's sheet fixes

Three fixes to the Sheet land in 11.2.0. They add no name and change no prop, slot or event.

1. **A control in a detented sheet's header takes its press.** On a sheet with detents, a
   button, a link or a field inside the `DialogHeader` started the sheet's drag when pressed,
   and the sheet took the pointer. Under a mouse or a pen the button never got its click. A tap
   in Chromium still worked; Safari on a phone was not read. From 11.2.0 a press on a control in
   the header belongs to the control. The grip and the rest of the header (the title, the
   description, the padding) still drag the sheet. A finger that lands on a header button and
   then moves no longer drags the sheet. A control built from a `div` with `role="button"` still
   starts the drag, so use a `button` there.
2. **A sheet keeps its wheel.** A wheel on a sheet that nothing in the sheet could scroll went
   on to the page behind a `:modal="false"` sheet opened with a mouse. That covers its head, its
   close button, its foot, its padding, a list at its end, and, in Safari, a list that fits. From
   11.2.0 the sheet stops such a wheel itself. A list in the sheet still scrolls to its ends,
   one inside a component's open shadow root too. A pinch is still the browser's, a wheel beside
   the sheet is still the page's, and nothing stays held once the sheet has gone. A modal sheet
   already held the page, so nothing changes there. A list inside a closed shadow root is the
   one case the sheet cannot see into: its wheel stops at the sheet.
3. **A detented sheet slides out whole.** On closing, a sheet with detents first shrank toward
   its lowest height and then slid away. Now it keeps its size and slides out, and it comes in
   the same way, with the dimmed backdrop fading as it moves. A drag let go toward the edge asks
   your `v-model:open` to close. The sheet stays where the finger left it until the open state
   turns false or you set a new detent. Under reduced motion it still fades in place.

The notes below come from each site's code, not from running the sites. Atlas's is read at its
`u/o45-atlas` line, Home Assistant's at its local `master`, and the rest at `origin/master`.
The figures come from copies of each sheet on a test page, in Chromium and in WebKit.

## atlas

Hi,

Three of your sheet stopgaps can go when you move to 11.2.0, and one number should change.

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

**The close.** Both sheets close by sliding out at the size they stand at, on the phone. The
Filters box no longer shrinks from 760 to 203 px before it goes. On a 506 px copy at 390 the box
kept its 506 px on every frame of the close in both engines, where rc.3 took it down to 171 px.

**The route wait's cap.** The slide makes the drawer's leave a little longer, so raise
`LEAVE_WAIT_CAP_MS` in `src/platform/chrome/dock/site-transition.ts` (line 92) from 400 to
about 500. On our test page at 390 the drawer sent `leave-finished` up to 425 ms after a close
at rest and up to 463 ms after a close made while it was still opening, in Chromium and in
WebKit. With the cap at 400 your wait ended before the drawer's last frame in those cases:
about 40 ms early for the close during the open, and in WebKit a frame or two early for the
close at rest. Last time I said about 450 ms would only ever act as a ceiling; with the slide
that figure is about 500.

**A tap on the close while the drawer opens.** One thing is not settled. In WebKit on a Mac, a
test tap on the close 120 ms into the open missed in up to 12 of 20 tries on 11.2.0's slide,
where rc.3 hit 20 of 20: the button moves on between the press and its click. Chromium hit
every time. I have not read it on an iPhone, where a finger's tap lasts much longer, and I'll
write when I know.

Thanks,
Mike

## Home Assistant

Hi,

**Back in the phone sheet's head.** Your phone sheet's `DialogHeader` holds Back while a member
is the subject (`frontend/src/tiles/sheet.ts` lines 365 to 393). On 11.2.0-rc.3 a click on Back
there did nothing under a mouse, in a desktop window 600 px wide or less. A tap in Chromium
worked, and Safari on a phone was not read. From 11.2.0 Back takes its press either way, and
a drag from the title still moves the sheet. Nothing to change on your side.

**The close.** The phone sheet slides out at the size it stands at instead of shrinking first.
One thing still shows while it opens. Your sheet fits its detents to its body's height once the
body has laid out (lines 256 to 274), which comes while the open is still running. On the frame
of that change the dim's opacity steps once, by up to 0.15 in Chromium and 0.18 in WebKit on our
test page, and then goes on as before. That step is ours to fix, and it is not fixed yet. The
sheet's own movement does not step.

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
  handler parks the sheet at the peek. The sheet now waits where the finger left it and goes
  straight to the peek when you set it, without first dropping to its 42 px strip. On the
  upright phone the sheet fades out on your own clock before glass closes it, so its slide out
  is not seen. I read both from your code and have not run them.

The sheet's header is a hidden `DialogTitle` with no controls, so the header fix does not reach
it. Nothing to change on your side.

Thanks,
Mike

## value.js

The palette history drawer (`VersionHistoryDrawer.vue`) is a modal right sheet with no detents,
so none of the three fixes reaches it.

## daraksha

The picker drawer (`src/palette/PickerDrawer.vue`) and the leaf's phone sheet
(`src/veil/pages/Leaf.vue`) are modal sheets with no detents, so none of the three fixes reaches
them.

## gaggle and fourier-analysis

Gaggle's `origin/master` does not use glass-ui, and fourier-analysis uses no sheet, so nothing
reaches them.
