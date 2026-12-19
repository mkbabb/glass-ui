# 11.4.0 CHANGELOG lines for part 1's five lanes, as the rulings correct them

For part 2, which writes 11.4.0's section. Each lane's own file holds its lines; this file names
each file and gives in full every line that a ruling, or a fix built at this landing, changes.
Lines not named here stand as their lane wrote them. Place them as each lane's file says.

| Lane | Its lines | sha256 (first 16) |
| --- | --- | --- |
| The carousel rows | `BL/design/rows-1140/CHANGELOG-11.4.0.md` | `2ac240672a354e68` |
| BM-3 | `BM/build/bm-3/CHANGELOG.md` | `f1c513303ea0b65f` |
| BM-13 | `BM/build/bm-13/LANDING.md`, "CHANGELOG, 11.4.0" | `142fc8333423002c` |
| BM-5 | `BM/build/bm-5/CHANGELOG.md` | `fa6bab700e54ec98` |
| BM-6 | `BM/build/bm-6/CHANGELOG-11.4.0.md` | `b7469ec881f03a33` |

## The carousel rows

Replaces the lane's first line ("A Carousel turns to the slide the finger lifts over"). The
lift is now heard inside a component's open shadow root and past a slide that stops it at its
own node (the ruling's B1), and the critic's third note asks that the line say which finger is
followed:

- **A Carousel turns to the slide the finger lifts over.** While a finger drags the slides,
  the current slide (the dots, the caption, `v-model:active` and `change`) no longer moves
  as the drag passes the middle of a slide. It moves when the finger that came down on the
  slides lifts, to the slide under it. A flick that carries on after the lift, a trackpad and
  a mouse wheel still move it as the slides pass the middle of one. A second finger elsewhere
  on the screen does not hide that lift, and it counts even when the page has swapped out the
  element the finger came down on, inside a component's open shadow root as well, or when a
  slide stops the lift at its own element. A lift inside a closed shadow root on an element
  the component has swapped out is read at the next touch on the slides. A flick turned back
  at the lift shows the slide under the finger for about 25 to 40 ms, then the slide the
  flick carries back to. `<DeckStage register="snap">` runs on the same strip and turns the
  same way.

Replaces the lane's second line ("A Carousel says when its slides are moving"). The dip now
raises `moving` at the press (the ruling's note on F-13's dip), so the reduced clause goes:

- **A Carousel says when its slides are moving.** `CarouselItem`'s slot passes `moving`
  beside `index` and `active`, `useCarousel()` returns it, and so does `useDeckSnap()`. It
  is true from the first scroll of a swipe, a flick, a trackpad gesture or a press, and
  false once the slides rest: their `scrollend`, or 150 ms with no scroll. A finger held
  still on the slides for 150 ms counts as rest too, so a slide that starts its figure on
  `active && !moving` starts it under a finger that holds the strip between two slides.
  Under Reduce Motion a press raises it at once as well, and it falls once the new slide is
  in place and rests, so the slide pressed for starts its figure once, a press made while
  the last one settles included. `CarouselContext` gains the field, so a page that builds
  the context object itself adds it.

  ```vue
  <CarouselItem :index="i" v-slot="{ active, moving }">
      <Figure :running="active && !moving" />
  </CarouselItem>
  ```

The last sentence of that line answers the rows critic's nit on `CarouselContext` (a public
type gains a required field); no consumer names it. Its clause "a press made while the last one
settles included" is round 2's cure of the landing critic's first item, a second press 180 or
240 ms after the first.

## BM-3

Replaces the player line ("`playSpring` plays a settle that carries a speed"). The ruling's B9
and B10 make the end a written value and hold the part's own transition:

- **`playSpring` plays a settle that carries a speed** (`@mkbabb/glass-ui/motion`). A release,
  or a retarget in the middle of a glide, plays its row's spring as keyframes. keyframes.js
  samples them from where the body is and how fast it moves, and `element.animate()` plays
  them, so the settle stays on the compositor in every Safari. A `translate` lands within
  half a pixel of its rest. `clamp` keeps a control from passing its rest. `retarget` keeps
  the body's speed through the turn. Once a settle has landed, or `stop()` has held it, its
  end is written to the element's own style, whether or not the element is shown at that
  moment (a `v-show` panel, a page `KeepAlive` has put away), and the handle reads where it
  left the body, still, so a later `retarget` sets out from there. An element whose own
  stylesheet transitions the property it settles on rests where the settle left it; it does
  not play the travel again. Under Reduce Motion a move fades out where it is, lands hidden
  and fades back in, 100 ms each way, and an opacity change fades over 150 ms. The dip never
  writes the node's own opacity. Glass now needs `@mkbabb/keyframes.js` 6.6.1 or later.

The ruling also has the letters say the keyframes.js floor first (SITES.md here). The line's
"whether or not the element is shown at that moment" holds for the reduced fade from round 2's
cure: the fade reads its opacity off its own clock, not the page's style, which reads nothing
for a part off the page.

## BM-13

Its line stands as its LANDING gives it.

## BM-5

Corrects row 1's line ("A step glides, and a playing slider writes no layout"). It gives the
glide as "the present spring, about a third of a second", 11.3.0's present clock; BM-3, in the
same release, takes that clock back to 200 ms. Its third sentence reads: "A key step (an arrow,
Page, Home, End) and a press on the track away from the end travel to the new value on the
present spring, over 200 ms, and come to rest without passing it; a drag and a value written
from outside still land on the frame they arrive, and a playing clock's next value cancels a
step's glide." (Part 2's glide lane rewrites the part about a value written from outside.)

Replaces row 5's line ("The value said while held"). The ruling's second item, with round 2's
cure of the readout's row (a card longer than the slider but narrower than the capsule is not
the row) and round 3's of a slider the screen's edge cuts (a card that peeks past the screen's
edge in a row that scrolls across, or on a page that clips its overflow):

- **The value said while held.** (row 5) With `valueText`, a held or Tab-focused slider (with
  `expand` on) shows its value in a small capsule above the end being changed. Where the
  capsule fits the slider it rides the end inside the slider's own box, so at either end of
  the travel it stops at the band's end. A capsule wider than its slider stands centred on
  the slider and is held inside the slider's row, the nearest box round the slider with room
  for the capsule on the screen, so a slider in a narrow card lends its capsule the row of
  cards. Either way it stays on the screen: where the screen's edge cuts the slider, the
  capsule stops at that edge, even where that leaves it beside the end it names rather than
  above it. It fades in from 0.9 and fades out at its size; under Reduce Motion it fades
  only. It is hidden from screen readers, which already hear the same text from the end.

Row 2's press line needs no change: the fill's press plate now fades over 200 ms on
`--duration-fast` rather than the press spring's 120 ms (BM-3's Stacking), and no line gives
its clock.

## BM-6

Replaces the ExpandableContainer line. The ruling's note states the column rule as the README
does:

- **An ExpandableContainer's fullscreen chrome sits inside its panel.** The `#fullscreen-chrome`
  slot and the default collapse button render inside `[data-part="panel"]`, ahead of the
  content, so a plate painted on the panel holds a head row and the figure together. Anything
  in the slot other than a positioned `data-part="trigger"` makes the expanded panel a column:
  a head row keeps its own height, content sized to the panel (`block-size: 100%`) takes the
  rest, its foot at the screen's foot, and the panel's direct children become the column's
  items, so one with no width of its own spans the panel and their margins no longer
  collapse. A site's own close button in the slot, untagged, does the same. With the default
  button, or a site's own `data-part="trigger"`, the panel stays a block and lays out as
  before. The chrome fades in and out with the panel instead of appearing and going at once,
  and the default collapse button stays above the figure's own raised tools.

The veil line ("One blur under a modal Dialog") stands: its "full under all of it wherever it
is seated (… the command palette at its fixed top)" holds once the seat is read again on the
window's resize, which this landing builds.
