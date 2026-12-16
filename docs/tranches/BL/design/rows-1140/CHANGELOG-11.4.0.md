# 11.4.0 lines for these rows

For the 11.4.0 section of `CHANGELOG.md`, in the order a site meets them. F-89 (no trailing
".0") changes nothing a site sees, so it has no line.

- **A Carousel turns to the slide the finger lifts over.** While a finger drags the slides,
  the current slide (the dots, the caption, `v-model:active` and `change`) no longer moves
  as the drag passes the middle of a slide. It moves when the finger lifts, to the slide
  under it. A flick that carries on after the lift, a trackpad and a mouse wheel still move
  it as the slides pass the middle of one. The Carousel follows the finger that came down
  on the slides, so a second finger elsewhere on the screen does not hide its lift, and the
  lift counts even when the page has swapped out the element the finger came down on. A
  flick turned back at the lift shows the slide under the finger for about 25 to 40 ms,
  then the slide the flick carries back to. `<DeckStage register="snap">` runs on the same
  strip and turns the same way.

- **A Carousel says when its slides are moving.** `CarouselItem`'s slot passes `moving`
  beside `index` and `active`, `useCarousel()` returns it, and so does `useDeckSnap()`. It
  is true from the first scroll of a swipe, a flick, a trackpad gesture or a press, and
  false once the slides rest: their `scrollend`, or 150 ms with no scroll. A finger held
  still on the slides for 150 ms counts as rest too, so a slide that starts its figure on
  `active && !moving` starts it under a finger that holds the strip between two slides.
  Under Reduce Motion a press sets `moving` only when the slides are put in place, 100 ms
  after the press, and it falls as they land; in Chromium both can happen in one frame.

  ```vue
  <CarouselItem :index="i" v-slot="{ active, moving }">
      <Figure :running="active && !moving" />
  </CarouselItem>
  ```

- **Under Reduce Motion a Carousel press fades instead of cutting.** A press (Next,
  Previous, a dot) fades the slides out over 100 ms where they are, puts the new slide in
  place while they are hidden, and fades them back in over 100 ms. Nothing slides. A press
  made while the slides still settle waits for them to rest, as since 11.1.2, and then
  fades. A second press during the fade-out changes where it lands; a press back to the
  slide on show turns the fade round from where it is; a finger on the slides, or a new
  trackpad gesture, during the fade-out cancels the press and the slides fade back in where
  they are. For those 200 ms the strip is a stacking context, and in Chromium a backdrop
  root, so a `backdrop-filter` inside a slide samples the strip until the fade ends.
  `<DeckStage register="snap">` fades the same way.

- **A Card publishes its own corner.** Every Card now sets `--radius-ctx` to its corner and
  `--radius-inset` to its padding, as a Dialog and a Sheet do. A Card inside a Dialog or a
  Sheet passed on their 24 px corner, so an inner rule drawn on the Card's `::after`
  with `calc(var(--radius-ctx) - 6px)` came out rounder than the Card's own corner. It now
  follows the Card. Card's README has the recipe for a ruled Card. Inside a Card, anything
  that reads `--radius-ctx` now reads that Card's corner rather than the Dialog's, and a box
  that takes the concentric corner (`--radius-ctx` less `--radius-inset`) draws the Card's
  corner less its padding: on a Card on the page that is 4 px on a wide screen and 8 px on
  a narrow one, where it drew 16 px.

- **A room Card has the room's padding.** `corner="room"` now pads the Card one family step
  under its 24 px corner: 20 px on a wide screen and 12 px on a narrow one (12 px and 8 px
  at `size="sm"`). A row inside that takes the concentric corner draws 4 px on a wide
  screen and 12 px on a narrow one. In 11.3.0 a room Card kept a plain Card's padding.

- **A ToggleGroup can wait for Enter.** `activation="manual"` on a `type="single"`
  ToggleGroup moves focus on an arrow key without choosing; Enter or Space chooses. The
  default stays `"automatic"`, where an arrow chooses the item it reaches. A group whose
  choice opens a sheet or a dialog no longer opens one for each item an arrow passes. A
  `multiple` group was manual already and still is.

- **Touch screens scale controls by 1.25.** `--ui-coarse-scale` now defaults to 1.25, not
  1.5. Under a coarse pointer what glass sizes by the comfort scale grows by a quarter
  rather than a half: a 16 px glyph draws 20 px, not 24, and a medium Button's side padding
  is 21 px, not 26. The 44 px touch floor still holds every control, so a Button stays
  44 px tall. The type's touch floors and the dock are unchanged. A site that sets
  `--ui-coarse-scale` keeps its own value; `--ui-coarse-scale: 1.5` on `:root` keeps the old
  size. The scale is read on `:root` only, so set on a panel it changes nothing.

- **The ✕ on a Dialog and a Sheet follows the glyph token.** The close glyph reads
  `--ui-glyph`, the size a Button's icons read: 16 px at a 16 px root with a mouse, and
  20 px on a touch screen at the default scale. A site that sets `--ui-glyph` or
  `--ui-coarse-scale` moves the ✕ with its other icons. It was 1rem before, whatever the
  pointer.

- **A short Select opens at its field on a phone.** Below 30rem a Select of seven options
  or fewer opens beside its trigger, as it does on a wide screen; a longer list still rises
  as a sheet. The options are counted as the list opens, and the list closes in the form it
  opened in.
