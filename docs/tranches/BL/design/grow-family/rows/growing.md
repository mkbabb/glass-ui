### Growing

These change how a page looks without you doing anything:

- a `Dialog` with an `origin` opens as the thing that was pressed, at its own text size, and goes back into it when it
  closes. It scaled out of it and faded where it stood. It opens from its title down. What was
  pressed is out of sight while the Dialog is open, and its place is kept. With `:origin="null"` the Dialog fades in
  place, where it swelled from 95%;
- an `ExpandableContainer` with an `origin` comes up on a plate with the card's own ground and corner and grows to the
  window; the content moves into it once the card is covered, 50ms in, and is never scaled. The place it left is kept, so
  a site that held it open itself can stop. A panel with a ground of its own, or set in from the window, still stands on
  the scrim. `data-state` turns to `expanded` those 50ms after `open` does. The scrim is an element of its own there
  (`.expandable-container__scrim`), so a `background-color` you set on the container doesn't reach it.

Added, all off until you ask:

- **`grow` on `Popover` and `DropdownMenu`.** The plate opens from the glass that holds its trigger, laid over it corner on
  corner, and goes back into it when it closes. A dock whose one seat is the trigger becomes the panel; a trigger among
  other seats, or outside a dock, grows from its own box. A round seat stays round while the plate is small. Nothing in
  the plate is scaled, a press on the button's place in flight turns it round from where it is, and Reduce Motion
  crossfades it in place. A menu keeps a line as high as its button, with the button's name and a close where its glyph
  stood, so a second press closes it and never picks a command. `side` says which way it grows and `align` which corner
  it shares; the two offsets aren't read. A theme turned while it is open turns its glass in the same frame as its words.
- **`grow` on `Select`.** The list lies over its field with the chosen option where the value stood, and the option you
  press comes home to the field. The four placement props aren't read. The phone's sheet doesn't grow.
- **`grow` on `Dialog`.** It, or the Sheet in it, grows from its trigger and goes back into it.
- A `SheetContent` reads its Dialog's `origin`. With that gone at the close it slides to its edge. One with `detents`
  keeps its own opening.
- `origin` also takes a function that returns an element or a rect, for a row your page draws again while its record is
  open.
- `settle` on `DialogContent` and `SheetContent`, `"open"` or `"closed"`, when a surface that grows has landed or is back.
- A surface that grows and changes its size while it's open travels to the new size.
- `playSpring` can move `clip-path`, and takes a `tolerance`.
