# 11.2.1: the reduced-motion lines

One line per row, for the 11.2.1 entry, in the order the rows land. Under Reduce Motion a change fades in
place and never cuts. With motion, three lines change what you see: a disabled control's light, a dock
submenu's plate at phone width, and the view-transition clock.

- **Under reduced motion a Dialog or a Sheet fades over 150 ms.** It faded over 200 ms. The detented
  sheet's fade in place is on the same clock.

- **Under reduced motion a tooltip, popover or menu fades over 150 ms, as an accordion's or a
  collapsible's content does.** Each faded over 200 ms.

- **Under reduced motion an entrance or exit that names no fade fades.** A tw-animate `animate-in` or
  `animate-out` with a slide, a zoom or a spin and no `fade-in` or `fade-out` used to appear or go
  whole, since the slide, zoom and spin stay at rest; it now fades over its own clock, held to 150 ms.

- **Under reduced motion an Aurora fades in.** Its entrance, the live field's arrival over its ground,
  and a new ground each fade over 150 ms, where each appeared in one frame.

- **A control's state light fades out when the control is disabled, and fades under reduced motion.**
  A selected, pressed or current control that was disabled lost its light in one frame. Under reduced
  motion the light still fades, over 150 ms, centred and still.

- **Under reduced motion a control's fill, rim, label and focus ring fade.** A toggle-group item's
  pick, a menu row's highlight, a checkbox, radio or switch and its mark, a field's focus ring, a
  segmented tab's label, an enlarged view's trigger, and a control surface's or dock control's fill
  changed in one frame. Each now fades over 120 ms, and a seat in a dock's run fades its icon with its
  plate. Presses, lifts and sizes stay at rest, including any a utility class sets. A `fade` or
  `tab-fade` transition keeps its fade on these controls, and on a menu row or an `.interactive-item`
  it now fades where it cut. A rule of your own in an unlayered stylesheet still wins. A
  `transition: none` set in a cascade layer (a utility class, say) now gives way to the fade.

- **Under reduced motion a view transition glass starts crosses the page in place over 150 ms.**
  `startViewTransition` and `routeTransition` used to swap the page bare under reduced motion. The
  transition now runs and no group moves: the old page fades out as the new one fades in, and each named
  element crosses in place on the same linear clock, its two pictures under `plus-lighter`, so what the
  two pages share holds still. A page keeps its names and its own rules for a named picture.
  `routeTransition` names no window or label under reduced motion, and a `gl-list-item` row that comes or
  goes fades in place. This holds where the engine has no transition types. A transition a page starts
  itself with `document.startViewTransition` runs as it did on 11.2.0, also when it begins inside one
  of glass's.

- **Every view transition the route grammar does not type runs on one clock.** A plain
  `startViewTransition` cross-faded the page on the browser's 0.25 s beside its list rows' 0.3 s. The
  page and every named group a page leaves unclocked now ride `--vt-duration` on `--vt-ease`, each
  snapshot with its group. A typed route's page group, which draws nothing, takes no clock, so a route
  with nothing else named ends with its own fade, 50 ms sooner, and one with an unclocked named group
  ends with that group, at 0.3 s.

- **Under reduced motion a dock never writes its own `style`.** While its fade runs the dock carries
  `data-fading` and its shadow stands down by a rule. A plain `box-shadow` you give the dock in its
  `style` no longer shows twice during the fade, and keeps its `!important` after it, as does a seat's
  own `filter`. A `box-shadow` given there with `!important` outranks the rule, so it still paints
  through the fade beside the dock's own, as it did on 11.2.0. One a stylesheet gives the dock stands
  down for the fade and rides the copies, `!important` or not, unless its layer comes before glass's.

- **A dock menu's submenu at phone width wears the menu's firm plate.** Below 30rem a submenu opened
  from a dock's menu had the floating plate.

- **Under reduced motion an ExpandableContainer fades in at home.** On a close its panel faded out and
  its content then appeared whole in its place; it now fades in there over 120 ms.

- **Under reduced motion a ring on the dock's plate fades with the dock.** An inset `box-shadow` you
  give `.dock-plate` went for the 140 ms of the dock's fade and came back in one frame; it now fades
  out with the old outline and in with the new one.

- **Under reduced motion a deck's turn, a music staff's busy breath and a liquid entrance fade.** Each
  carried its own fade for reduced motion, which the reduced-motion layer zeroed. A turn now cross-fades
  its two slides in place over 150 ms where it cut, and no slide leaves its place. A busy staff breathes
  where it held still. An element with `liquid-enter` fades in over 150 ms where it appeared whole.
