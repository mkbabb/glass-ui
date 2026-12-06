# Sheets for 11.2.1: notes to the sites

Three notes, each ready to send as written once 11.2.1 is published.

## atlas

Hi atlas,

I wanted to give you a heads-up about a change in the next patch release that affects how a
detented sheet shares a swipe with the list inside it, and to let you know that your filter
drawer doesn't need anything from you for it.

Today a quick swipe up on a sheet below its top rest can raise the sheet and scroll its list in
the same motion, and the sheet can run ahead of the finger once the browser takes over the
gesture. With the change, once a press on the sheet's body has moved a few pixels, the sheet
decides whose swipe it is. Below the top rest a swipe up raises the sheet, and at the top rest,
or when the sheet already stands at the largest size the page allows, the same swipe scrolls the
list. Your drawer opens at 0.9 with rests at 0.9 and 1, and since its 90dvh cap means it's
already as tall as it can get at 0.9, the sheet treats it as fully raised. A finger swipe up on
the list scrolls the list from the very first swipe, as it does today. I checked this on a copy
of the drawer built from your current working branch, with the same rests, the same cap and the
same non-modal dialog: the first swipe scrolled the list about 430 px and the second took it past
830 px, while the sheet stayed exactly where it was. With a mouse, dragging the list also stops
quietly moving the sheet's rest from 0.9 to 1 behind the cap, which it does today.

I'd also like to close out the old report that the list stops following the finger after a mouse
wheel. On that same copy, a 150 px wheel followed by a 220 px finger swipe up takes the list from
150 px to about 580 px, on today's release and on the patch alike, because the sheet never claims
a press on a list that has already been scrolled. In your trace, though, the list sat at 150 px
both before and after the swipe, and a swipe the other way brought it back to 0. Would you mind
reading the list's scroll range in that trace, its scrollHeight minus its clientHeight, sometime
this week? If it comes to 150 px, the wheel had already carried the list to its end and there was
nothing left to scroll, which would settle it.

Two more things we read on our side, in case they help. A finger tap on the dimmed backdrop
closes a modal sheet and a dialog at 390 px wide in both Chromium and WebKit, so if one of your
modal surfaces still stays open on a tap, the cause is most likely on the page, and a tap on a
real iPhone would confirm it either way. A tap on a text field inside a sheet keeps the sheet
where it rests and focuses the field in both engines; what the iPhone's keyboard then does to
the field is something only a phone can show us.

Thanks,
Mike

## Home Assistant

Hi,

You asked how your phone sheet behaves in WebKit at phone width, so here's what we measured,
along with two changes in the next patch release that reach it.

At 390 px wide in Playwright's WebKit, your bottom sheet (the opaque one that rests at 0.55 and
at full height) draws its first frame 15 ms after it's asked to open and is at rest by about
400 ms, with the backdrop rising to 0.52 and no frame longer than 20 ms. Dragged by its header to
full height and let go, it settles there, and Escape closes it in about 420 ms. Chromium reads
the same within a few milliseconds.

The first change is that your sheet, because it's modal, no longer listens to wheel events at
all. Its scroll lock already holds the page, so a scroll inside the sheet never has to wait on
the page's script. The second is that a swipe on the sheet's body now goes either to the sheet or
to the list, decided once the finger has moved a few pixels. At the lower rest a swipe up lifts
the sheet without scrolling the list underneath, and once the sheet stands at its full height,
which your stylesheet holds just below your header, the same swipe scrolls the list.

Could you try a quick swipe up on the body at the lower rest on an iPhone once 11.2.1 is out,
and tell me whether the sheet lifts cleanly while the list stays put? That's the one part our
desktop browsers can't show, since they can't move a finger the way Safari on a phone does.

Thanks,
Mike

## value.js and gaggle

Hi,

Here's a follow-up on the phone sheet findings from your audits, now that we've measured each of
them again.

The flick results no longer reproduce on the current release. A flick up doesn't jump back: it
lands on the next rest, passing it by about 16 px on a fast flick and settling there. A flick
down starts moving within 35 to 46 ms of the touch and follows the finger the whole way. A tap on
a text field inside the sheet keeps the sheet where it rests, in Chromium and in WebKit. The
100 px strip on close at phone width is gone too, since the sheet keeps its full height and width
on every frame of the close and is gone in about 250 ms in both engines, so nothing about it
shifts your layout.

The next patch release also carries a few changes you may notice. A Dialog or a sheet with motion
turned off now brings its backdrop in and takes it away with itself, instead of fading the
backdrop in over about half a second and leaving it to fade for about 200 ms after the Dialog or
the sheet has gone. Your version history drawer is a modal sheet, so it also stops listening to
wheel events; its scroll lock already holds the page, and scrolling inside it no longer waits on
the page's script. On a sheet with rests, a swipe on the body now goes either to the sheet or to
its list once the finger has moved a few pixels, so the sheet no longer rises and scrolls its list
in the same swipe.

If either of you still sees the jump back on a phone after that, would you send me the device and
the browser version? I'd like to chase it on that phone rather than guess at it from here.

Thanks,
Mike
