# 11.2.1: the sheet lines

One entry a row, in the house format, for the 11.2.1 entry, in the order the rows land. The
fourth goes in only with its row, which is held until atlas's report is settled (LANDING).

- **A modal sheet listens to no wheel events.** Its scroll lock already holds the page, so a
  wheel inside the sheet no longer waits on the page's script. A sheet with `:modal="false"`
  keeps the listener that stops a wheel on its head from scrolling the page behind it.

- **A context menu or a native drag ends the press it interrupts.** When a mouse or pen press
  on a detented sheet is taken by a context menu or a native drag that the page leaves
  uncancelled, the press ends as its release would, so the sheet no longer follows the pointer
  afterwards with no button held. A finger's long press keeps its drag.

- **A Dialog or a sheet with motion off takes its scrim with it.** With `motion="off"`, the
  scrim stands whole on the first frame and leaves with the plate, where it used to fade in over
  about half a second and fade out for about 200 ms after the Dialog or the sheet had gone.

- **A swipe on a detented sheet's body goes to the sheet or to its list, not both.** Once a
  finger or a pen on the body has moved a few pixels, the sheet decides whose swipe it is. Below
  the top rung a swipe up raises the sheet and leaves the list where it is; at the top rung, or
  where the sheet already stands at the largest size the site allows it, whatever unit that
  maximum is written in, the same swipe scrolls the list. A swipe down drags the sheet while the
  list is at its top, and a swipe mostly sideways goes to whatever pans that way. The sheet stays
  under the finger, where it used to rise while its list scrolled and then run ahead of the
  finger once the browser took the gesture. A mouse drags the sheet from its body as before,
  except where the site's maximum already holds the sheet: there a drag up is left to the page,
  so the sheet's rung no longer moves where nothing on screen can show it. Presses on the grip
  and the header work as before.
