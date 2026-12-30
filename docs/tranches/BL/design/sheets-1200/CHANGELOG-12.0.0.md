### Sheets

A Sheet that comes from the bottom, or has detents, now stands on the browser's own scroller.
The browser moves it under the finger, throws it and settles it.

- **A finger drags the sheet from anywhere on it.** Below the top detent a drag on a bottom sheet's
  rows, a button or the header moves the sheet, and no list in it scrolls up or down, however many
  boxes it stands in. At the top detent a list scrolls, and a pull down from the list's top takes the
  sheet with it, with `scroll` set or not. A list with `overscroll-behavior: contain` of the site's
  own keeps the pull there. On the other three edges the lists always scroll, and a drag the sheet's
  own way moves it.
- **A drag that begins in a frame in the sheet moves it too**, where the frame's page has nothing to scroll.
- **A bottom Sheet with no detents closes with a downward drag**, past half its height or with a
  flick. It took none before. It shows the grip on a touch screen.
- **Keys scroll the list they are pressed in**, at every detent, and never move the sheet. The grip's
  own keys do that. A key typed in a field is the field's, in a component with a closed shadow root too.
- **A page's `scrollIntoView` scrolls the list and leaves the sheet where it stands**, smooth or
  instant. A finger, a wheel, the grip's keys or the page's own `detent` moves the sheet.
- **A detent is a height on the screen.** A sheet shorter than its detents rests at its own height.
  Two detents that come within 44 px of each other are one stop. No stop is lower than the
  sheet's head and a line of its body. A sheet opened at half before its body has loaded stays at half as it fills.
- **`v-model:detent` changes at rest.** It is reported once, when the sheet has stopped, and not
  while a finger holds it. A detent the page sets is not reported back, and one it sets from a tap
  in the sheet is reached as the finger lifts.
- **The rest is the browser's.** A slow drag ends at the nearest stop, and a flick goes on in the
  direction it was thrown.
- **A sheet's body ends on its visible edge** at every detent and on the way between them, on all four
  edges, so a footer of any kind and the close button stay in view, and the list above a footer ends
  where it begins.
- **A body that grows or shrinks takes its sheet with it in a glide**, or behind a short fade under
  Reduce Motion.
- **A wheel or a trackpad moves a sheet one detent a gesture.** It never closes one, and it never
  moves the page under it. On a list that scrolls the sheet's way, the wheel is the list's, at its
  end too. A sideways sweep doesn't move a sheet that goes up and down, and a wheel that a chart or a map
  has used for its zoom is left to it.
- **`side` takes `start` and `end`** in place of `left` and `right`, so in a right-to-left page a
  sheet comes from the other edge. The default is `end`, the right edge in a left-to-right page.
- **A sheet a site lifts off its edge glides there**: over a phone's keyboard, or by a `bottom` of
  the site's own.
- **A drag the page refuses goes back.** When the page keeps `open` true, the sheet returns to
  the stop it left.
- **An overlay opened inside a web component keeps its look in a native popover or dialog.** Where
  the box is part of another component, or is the component itself, the overlay is drawn with the
  button that opened it, in the shadow tree where glass's stylesheet is. It lost its plate, or
  could not be seen.
- **An overlay that is open from the first render is shown** when the box it is drawn in arrives after
  it. It stayed out of sight.
- `sheetSlideTransform`, `useSheetDetents` and the six drag helpers are removed.

**Known fault, Safari before 27.3.** A flick that runs past the last detent is slow to settle, by
a browser fault. The sheet stands in the right place and `v-model:detent` follows once it stops.
