## 11.4.0 — 2026-12-19

A minor on 11.3.1. Nothing is removed or renamed. Glass now needs `@mkbabb/keyframes.js`
6.6.1 or later, which brings `@mkbabb/value.js` 4.3.0, and it depends on `@mkbabb/fourier`
^0.2.0. MIGRATION.md's 11.4.0 section gives, for each default below, the line that keeps
11.3's.

These defaults change how a page looks or answers without you doing anything, and each has
its own entry below:

- controls have 6 px corners, surfaces 10 px and marks 4 px, and a Chip rests on the
  control corner;
- each glass surface draws one outer shadow, and a control seated in a Popover or a
  GlassDock draws no plate of its own;
- a hint opens after 300 ms, fades in over 120 ms and out over 100 ms, sits 8 px from its
  trigger, reads at 14 px or more, and takes no pointer unless it covers another hint's
  trigger or reaches its height limit;
- a SegmentedTabs strip that pans feathers the end that hides tabs;
- a Slider in use floats its track and grows its ground round the fill, a single-value
  Slider draws no knob, its fill takes the accent, a key step and a value your page writes
  glide, and a held Slider raises no lens;
- each spring is one `cubic-bezier()` on the clock it is seen to settle in, entrances land
  without overshoot, and popovers, menus, Selects and Dialogs leave by their fade where
  they stand;
- a modal Dialog has one blur under it, under the whole plate;
- under Reduce Motion glass's fades run 150 ms or less, a move on a spring lands at once,
  and a view transition cross-fades;
- on a touch screen controls scale by 1.25, where they scaled by 1.5;
- a Carousel's current slide moves when the finger lifts, and on a phone a Select of seven
  options or fewer opens at its field;
- chart marks land from 0.8 of their size with a fade.

### Corners

- **Controls have 6 px corners.** A Button (an icon Button too, which is now a rounded
  square), a ToggleGroup item, a SegmentedTabs tab and its indicator, an Input, a Textarea,
  a Select trigger, the Command field, a Dialog's close button, a sortable list's grip, a
  DataTable's sort button, the dark-mode toggle, a Toast's action button,
  `.glass-capsule`, `.glass-well` and `.input-pill` all read `--radius-control`, now
  `var(--radius-md)`. Before, a Button, a toggle item and a sortable list's grip were a
  stadium (half their height), an Input, a tab, a Select trigger and the Command field
  16 px, a Textarea 16 px, a Toast's action button 10 px, `.glass-well` 6 px, a DataTable's
  sort button 4 px, and the close button a circle. A tab keeps 6 px under a touch pointer
  too, where before it grew to half the touch floor.
- **`--radius-control: var(--radius-stadium)` brings back 11.3's round ends.** Set at a
  root, it gives every Button, icon Button, toggle item and touch Button, and a Dialog's
  close button, half its own height, as 11.3 drew them. Every field is bounded at the pill
  corner (`min(var(--radius-control), var(--radius-pill))`): an Input, a Textarea, a
  NumberField, a Select trigger, the Command's field, `.input-pill`, `.input-bar` and
  `--radius-field` keep 16 px under that line, as in 11.3, rather than taking round ends.
  A control past its rung and a vertical strip are bounded at 12 px, so they keep 11.3's
  12 px under the line rather than turning into capsules. A few parts still differ from 11.3 under it, and MIGRATION.md gives each its own line: a
  Badge stays at 4 px and a menu row at 4 px inside its menu, and `.glass-well`, a
  DataTable's sort button and a Toast's action button take round ends where 11.3 drew 6,
  4 and 10 px. `--radius-control: var(--radius-pill)` instead gives 16 px corners: a full
  pill only on a control 32 px tall or less, a 16 px rounded rectangle on the 40 px Button.
- **Both fields read one name.** A Textarea reads `--radius-control`, as an Input does,
  where it read `--radius-field`. `--radius-field` is set at the root, so a
  `--radius-control` set on one part of a page rounded that part's Inputs and not its
  Textareas; now it reaches both. `--radius-field` is the field corner, the control corner
  bounded at the pill, for a field of your own.
- **A list row stays inside its plate.** A row of a DropdownMenu or a Command
  (`.interactive-item`) and a Select's option read the control corner bounded by their
  plate's corner less the plate's pad, never under the 4 px floor:
  `min(var(--radius-control), max(var(--radius-floor), var(--radius-ctx) - var(--radius-inset)))`.
  In a menu (10 px, a 12 px pad) and in the Command's list that is 4 px, where a row was
  10 px inside a 16 px menu. A Select's list publishes its corner and its 4 px inset, so an
  option draws 6 px by default, 2 px under a 2 px control corner, and 4 px when a theme
  sets the three roles to 4 px. The Command publishes its corner and pad to the relay for
  the same rule.
- **Surfaces have 10 px corners.** A Card (and a Card with `corner="room"`), a Dialog, a
  Sheet, a Popover, a menu, a Select's list, a hint, a Toast, a panel and a media tile read
  `--radius-surface`, `var(--radius)`, through `--radius-card`, `--radius-panel` and
  `--radius-media`. Before, a Card, a Popover, a menu, a Select's list and a Toast were
  16 px, a Dialog, a Sheet and a room Card 24 px, and a panel and a hint 12 px. A room Card
  keeps its wider pad. A box that follows the relay inside a Dialog still lands on the
  4 px floor. An Avatar with `shape="square"` reads `--radius-media` as before, 10 px both
  ways, so a theme's `--radius-surface` now reaches it. A one-line hint is about 37 px
  tall, so a `--radius-surface` over 18 px gives it round ends.
- **Marks have 4 px corners.** A Badge (a stadium before), the keycap `.kbd`, a checkbox's
  box (6 px before), the Metric's loading bar and the Slider's readout (a stadium before)
  read `--radius-mark`, `var(--radius-sm)`.
- **Round stays round.** The Slider's band, pager dots, the status dot, a switch, a radio,
  an Avatar with `shape="circle"`, scrollbars and a Sheet's grip keep their round ends.
- **The Chip has a fourth shape, `rounded`, and it is the default.** A Chip with no `shape`
  (and `chipVariants()` with none) now has the control corner, 6 px. `shape="pill"` keeps
  `--radius-pill`, 16 px, as before: round ends on a chip up to 32 px tall, 16 px corners on
  a taller one (the default `md` Chip is about 35 px, an interactive one 44 px under a
  touch pointer), and its remove button stays a disc; `shape="icon"` is a rounded square at
  the control corner; `shape="cell"` reads the card's corner. A site that wants 11.3's chip
  back passes `shape="pill"`.
- **A wrapped control's corner is 6 px.** A Button, a toggle item or a strip that wraps
  (`data-shape="bar"`) reads `--radius-bar`, now the control corner bounded at 12 px,
  `min(var(--radius-control), var(--radius-xl))` (12 px before); the vertical strip's
  `--radius-strip` the same. Both names stay until 12.0.0, and `--radius-bar` set at a root
  still reaches a wrapped control.
- **A dock's own corners and seats do not change, with two exceptions that follow the
  card.** A pill dock's scrolled edge cuts to `--radius-card`, and a dock with
  `shape="rounded"` rests at `--radius-card`, so both draw 10 px where they drew 16. The
  dock redesign takes the rest.
- **Two new tokens.** `--radius-mark` (4 px) and `--radius-surface` (10 px) join
  `--radius-control` (6 px). A theme sets these three and reaches every corner except a
  value named for the round shape. The token manifest lists all three.
- **A Card publishes its own corner.** Every Card now sets `--radius-ctx` to its corner and
  `--radius-inset` to its padding, as a Dialog and a Sheet do. Inside a Card, anything that
  reads `--radius-ctx` now reads that Card's corner rather than the Dialog's round it, and a
  box that takes the concentric corner (`--radius-ctx` less `--radius-inset`) draws the
  Card's corner less its padding. Card's README has the recipe for a ruled Card.
- **A room Card has the room's padding.** `corner="room"` pads the Card at the room's step,
  20 px on a wide screen and 12 px on a narrow one (12 px and 8 px at `size="sm"`), and draws
  the surface corner as every Card does. In 11.3.0 a room Card kept a plain Card's padding.

### Glass

- **One outer shadow per surface.** The quiet, resting and floating glass tiers draw their
  rim and one shadow: the under-shadow layer under each is gone. A Card's cast is its rim
  and `--card-cast-rung`, which now reads `--shadow-card`, now
  `var(--glass-shadow-resting)` (the rim, an under-shadow, `--card-cast-rung` and
  `--shadow-md` before). A rule that re-points `--card-cast-rung` on one Card, such as the
  focus lift 11.2.1 gave as an example, lifts that Card to the shadow it names, still one
  layer. `--glass-shadow-floating` and `--glass-shadow-overlay` drop their 0.5 px ring. The
  Select's list drops its cartoon stamp. To set Cards flat, `--shadow-card: 0 0 #0000`; to
  flatten a tier, set its `--glass-shadow-<tier>` the same way.
- **`.glass-card` rests at the resting tier's shadow and holds it on focus.** It reads
  `--shadow-card` too, so it rests at `0 4px 20px` at 12 % (`0 4px 16px` at 8 % before).
  When something inside it takes keyboard focus its border still takes the floating rung
  and its shadow stays where it is.
- **Controls inside a Popover or a GlassDock draw no plate of their own.** A SegmentedTabs
  track, a ToggleGroup item, an Input or Textarea and a Select trigger seated there draw no
  fill, rim, recess or backdrop: the Popover or the dock is the one plate. A seated field
  and a seated Select trigger draw one edge in the perimeter ink; a selected tab draws a
  1 px edge in it; a selected toggle item keeps its fill and its edge. A seat carries the
  perimeter rung, `--ink-perimeter`, at 0.55 where the page carries 0.48, so every edge in
  it that reads the rung, a checkbox's, a radio's and a switch's too, holds 3:1 against the
  plate in light and dark. Put `data-seats` on a plate of your own to seat glass controls
  in it the same way.
- **`data-glass="opaque"` on `<html>` turns the glass off.** Every glass surface draws as it
  does under the system's Reduce Transparency setting (opaque plates, the same rims), and
  no glass surface outside a dock keeps a backdrop filter at rest: the deep rung (a primary
  Button, a `deep` Card or Surface) and a `surface="veil"` Card included, where Reduce
  Transparency leaves them a zero-radius blur. Two filters are left, as Reduce Transparency
  leaves them: a Toast that dissolves as it leaves runs a zero-radius blur until it is
  gone, and the `::backdrop` of a `<dialog class="glass-top-layer">` keeps its blur (no
  glass part uses that class). The page's own background does not change. A page that sets
  or clears the attribute while it is shown sees every surface ease over 200 ms (150 ms
  under Reduce Motion) rather than in one frame. The level and the grain tween at the root,
  so each plate firms or clears, its edge changes and its blur thins to nothing or comes
  back, a surface of your own that reads glass's plate or blur tokens included; a blur
  leaves the page only once the level has reached 0. A modal Dialog's frost and a
  strong-scrim Sheet's edge halo fade out and then leave the page, a Dialog's frost from
  where it stands when the Dialog is opening or closing. Three small steps remain: cleared
  while a strong-scrim Sheet is open, the halo comes back in one frame; cleared while a modal
  Dialog opens or closes, its frost comes back in one frame at the dim's opacity of that
  moment and then follows the dim; and a Select or menu open as a phone-width sheet, whose
  plate is already three quarters of the way to solid, takes the last quarter in the flip's
  frame. glass sets `transition` on `<html>` for
  the root's tween, at zero weight, so a `transition` of your own on `<html>` replaces it;
  list `--glass-level` and `--glass-grain-opacity` in yours to keep the ease. On any element
  but `<html>` the attribute does nothing. A GlassDock is left to the dock redesign.
- **`--border` and `--input` are documented as hairlines**, about 1.9:1 on the page and
  never a control's only edge; a control's edge is the perimeter ink, 3:1 on the page.

### Hints

- **A hint gives way to the pointer.** A hint no longer takes the pointer, so a hover or a
  press where it lies lands on what is under it: a chart's mark, a slider's thumb, the next
  control. It stays open while the pointer is over its trigger or its box, and closes once
  the pointer is on neither. Two hints still take the pointer and carry `data-hoverable`:
  one whose text reaches its height limit, so a wheel scrolls to its end, and one that lies
  over another hint's trigger (a two-row toolbar, a column of icon buttons), so moving onto
  it keeps it open instead of opening the one beneath. Such a hint also owns the gap
  between it and its trigger, so a pointer crossing the gap never lands on a trigger the
  gap leaves showing. This is judged each time the hint is placed, so a hint that moves
  while open (`update-position-strategy="always"`) is judged where it is, and a hint inside
  a shadow root is judged against the triggers in that root and in the page. A hint that
  holds a link or a button for the pointer to reach belongs in a Popover.
- **The first hint opens after 300 ms**, where it waited 700. `TooltipProvider`'s
  `delayDuration` defaults to 300; `skipDelayDuration` stays 300, so moving along a row of
  triggers shows each hint at once. A site that sets its own delay keeps it. PagerDots'
  named dots take the same 300 ms.
- **A hint fades in over 120 ms and out over 100 ms**, where it took 200 ms in and about
  120 out. It still only fades: no scale, no travel. Both are fixed clocks:
  `--motion-tempo` no longer stretches the fade out, as it already left the fade in alone.
- **Hint text is never under 14 px.** `--tooltip-text` is `max(0.875rem,
  var(--type-caption))`, so on a fine pointer at 1024 px a hint reads at 14 px where the
  caption rung gave 13.5. A site that sets `--tooltip-text` keeps its own.
- **A hint sits 8 px from its trigger**, where it sat 4. `sideOffset` on `TooltipContent`
  still sets it.

### Strips

- **A strip that pans feathers its edges, one end at a time.** Where a SegmentedTabs strip's
  tabs run past it, the end that hides tabs fades over `--fade-scroll-width` (1rem): at the
  start only the far end, midway both, at the end only the start. An end's feather widens
  over 120 ms as that end starts to hide tabs and narrows as it stops, also when the strip
  grows until its tabs fit; a strip that fits draws none, and a strip shown again after
  `display: none` keeps the reading it had, so a strip that fits draws no feather as it
  reappears (a hidden strip no longer carries `data-overflow`). `--fade-scroll-width: 0`
  gives the hard edge back. Where a strip runs right to left, by a `dir` attribute or a CSS
  `direction`, its start is the right, and the feather follows it, also when the direction
  changes while the strip is on screen, a frame after the change. The feather needs
  scroll-driven animation (Chrome 115, Safari 26); elsewhere the edge is hard, as before.
- **A strip's tabs sit in an inner box**, `.segmented-tabs__port`, which holds the
  indicator and the tabs and carries the feather, so the track's fill and rim stay whole at
  both ends. The strip's outer element keeps everything it had: the role, the ARIA, your
  class and attributes, `data-overflow`, `data-shape`, the scroll and its `scrollWidth`. No
  tab moves. A rule that selects a tab or the indicator as a direct child of
  `.segmented-tabs` (`.segmented-tabs > .segmented-tab`) no longer matches; select them as
  descendants.
- **`useStripOverflow` is public, on `@mkbabb/glass-ui/motion-core`.** It is the strip's own
  overflow reading, for a strip or a rail of your own: `overflow` (bind it to
  `data-overflow`), `start` and `end` (whether members are hidden past the inline start and
  end, read by an IntersectionObserver on the first and last member, with no scroll
  listener) and `pan(n)` (bring the member n places on to the start, on the scroller's own
  `scroll-behavior`, in either direction). It reads no animation and draws no feather. The
  tabs README gives the recipe for end buttons: your own glass icon Buttons, out of the tab
  order, shown while their end hides members.
- **`useSelectionGroup`'s documentation says who scrolls.** `select()`, the press and key
  path, brings its item into view. A selection written to the model from outside the group
  moves the indicator and scrolls nothing.

### Scroll reveal

- **`v-latch` reveals a unit both ways.** New on `@mkbabb/glass-ui/motion-core`. A unit with
  `v-latch` comes in as it arrives from either edge and goes out once it is wholly out of
  view, so a page read back up comes in again from the top. It comes in from the foot once
  a quarter of it shows (a quarter of the viewport for a unit taller than the viewport),
  and from the top once it reaches 64 px under your top bar. `v-latch` rises 6 px
  (`--scroll-reveal-rise`) from the edge it comes in by, with a fade, over 120 ms, and
  siblings that come in together follow 40 ms apart, the sixth and later together;
  `v-latch="'fade'"` is a fade alone over 200 ms, for a figure or a large block. The way out
  fades where the unit is. Every move starts from what is on screen: a unit turned mid-way
  goes back from where it is, a unit keeps its own `translate`, and a unit with less than
  6 px in view rises only as far as it can and stay in view. The clocks follow
  `--motion-tempo`. A unit in view at first paint shows at once and does not move. Under
  Reduce Motion, in print and in forced colours no unit is hidden or moved.
- **`useScrollLatch` sets the lines and is the latch without the motion.**
  `useScrollLatch({ inset: 56 })` tells the page's latch that a 56 px bar is stuck at the
  top; `line` (64) is how far under it a unit comes before it comes in from the top;
  `upward: false` sends a unit out only by the foot, so a page read back up finds its units
  in. Each call sets the options it passes, over those another call set, until its
  component unmounts, when the root goes back to what the calls still mounted set: a shell
  can set `inset` once and a page `upward: false`. For a scrolling box,
  `useScrollLatch({ root: boxRef, inset })` in the component that owns the box; the
  `v-latch` units inside it find it. `useScrollLatch().observe(el, ({ state, from, first,
  step, room }) => …)` hands the same flips to a motion of your own, under the root the
  unit belongs to, as `v-latch` finds it; `room` is how far a unit that comes in can move
  toward its edge and still show. A scroll root keeps two IntersectionObservers whatever
  the number of units, no scroll listener runs, and nothing is written while the page
  merely scrolls.
- **A latched unit's state is on the element.** `data-latch="in"` or `"out"`, and
  `data-latch-from="start"` or `"end"` for the edge it came in by or left by, each written
  once a flip. The stylesheet hides `[data-latch="out"]` and takes the pointer from it and
  from every box in it, its `::before` and `::after` included, whatever `pointer-events` a
  normal declaration gives a part inside, in its `components` layer (under screen media,
  with no reduced motion and no forced colours). So the part of a unit still on screen while
  it is out (less than a quarter of it at the foot, or less than 64 px under the bar at the
  top) is not hovered or pressed, and nor is a glass Timeline's mark, a stretched link or a
  button of yours inside it. An element of your own that carries `data-latch="out"` for
  another purpose is hidden there too. Find in page can still highlight a match in that part
  of a hidden unit, where the reader does not see it; a match anywhere else is scrolled to,
  and the unit comes in.
- **A focused control is never hidden.** A control in the part of a unit still on screen
  that takes the keyboard focus brings its unit in where it is, with a fade and no travel.
  A focus that does not scroll (an overlay's returning focus) and reaches a unit wholly out
  of view leaves it out until any of it shows, so it still arrives as the reader sees it. A
  unit that holds the focus stays in however far the page scrolls; once the focus leaves,
  it is read again, so one wholly out of view goes out and arrives with its siblings when
  it comes back. The root hears the focus in the capture phase, so a handler of yours that
  stops `focusin` does not keep a control hidden.
- **A unit you hold stays in.** `v-latch="{ held: pinned }"` (`kind: 'fade'` beside it for
  the fade) and `useScrollLatch().observe(el, listener, { held })` take an optional `held`:
  a boolean, a ref or a getter. While it is true the unit stays in, as a unit that holds the
  focus does, for a figure with a pinned card, an open menu or a drag under way: it is not
  faded or hidden, and it takes the pointer however far the page scrolls. A hold taken
  while the unit is out brings it in once any of it shows, with no travel. When the hold
  turns false the unit is read again, so one wholly out of view goes out then and arrives
  with its siblings when it comes back. The hold writes no attribute and reads no style.
- **A unit you keep visible stays where it is.** Your own `opacity` on a unit, unlayered or
  in `utilities`, and an entrance that holds its opacity (glass's Alert) show it while it is
  out, so the latch neither fades nor moves it: it is on screen already. It still takes no
  pointer while it is out, nor does any part of it, whatever `pointer-events` a normal
  declaration of yours gives them; a unit that must stay live is held. To reveal
  an Alert as it arrives, put `v-latch` on a box around it.
- **An element can carry `v-latch` and a listener of yours.** `useScrollLatch().observe(el,
  …)` on an element that also has `v-latch` (a figure's frame and its marks) tells both,
  each from its own first reading, in either order. A listener that throws is reported as
  an uncaught error, and every other unit on that frame is still told and moved.
- **A latched unit keeps its own transitions.** The motion is a Web Animation of `opacity`
  and `translate` on the unit, not a `transition`, so a Card's hover and a surface's theme
  change run as before on a latched element.
- **Chart marks land from 0.8 of their size with a fade.** `.viz-mark` grew from nothing
  (`scale: 0`); it now lands from 0.8 of its size, about its own centre, as it fades in, on
  the same spring and stagger. Under Reduce Motion it is drawn at rest, as before.
- **`[data-scroll-reveal]`, `.scroll-cascade` and `--scroll-cascade-rise` are unchanged in
  11.4.0.** They leave in 12.0.0, and `v-latch` is the way across.
- **The demo's Scroll page has a Latch variant**, the column's chapters latched to the
  column.

### Motion

- **Springs keep gliding on a busy page in every Safari.** Each `--spring-*` token is now a
  single `cubic-bezier()`. Safari hands that curve to its compositor in every version glass
  supports. A `linear()` curve reached it only from Safari 27.3, and an iOS 26 web view
  never hands it over. Each curve stays within a few percent of its spring, and
  `--spring-panel` keeps its 4 % overshoot. Each `--spring-*-duration` is again the time
  the spring is seen to settle, as it was before 11.1.2: press 120 ms, present 200 ms,
  dock 210 ms, panel 450 ms, bloom 370 ms, world 570 ms. The exit clocks are unchanged,
  and each `-arrival-duration` follows its curve. A glass plate's fill and shadow, a
  field's fill, edge and ring, a sortable list's fills, and a Dialog's plate and close
  button no longer ride the press spring: they fade over 200 ms, where they took 280 ms.
- **Dialogs, sheets, popovers and toasts enter and land still.** So do the route zoom, the
  chart bars and a music staff's notes. Each rode the panel spring and overshot it by about
  4 %. Each now rides `bloom` over 370 ms. A Dialog grown from the control that opened it
  also grows on bloom, at every size, and never draws larger than its own box, where a
  plate under half the window grew 4 % past it. Each leaves on bloom's exit clock, 222 ms
  (it was 250 ms), with the same exit curve. An overlay's fade now runs 300 ms, inside its
  370 ms move. `useSpringMount` rides `bloom` when no row is named (it rode `panel`).
  `--spring-panel` stays for a spatial morph of your own; for an entrance, read
  `--spring-bloom`.
- **The cartoon cast follows its press without passing its rest.** Its travel and spread
  ride the present spring over 200 ms. They rode `--ease-cartoon-punch` before. Glass no
  longer reads `--ease-cartoon-punch` anywhere. It stays declared for your own lines, and
  12.0.0 removes it.
- **A canvas's first appearance is a fade alone.** A Blob, or a field that opts into the
  first-appearance reveal, fades in from transparent over 1.1 s. The brightness and
  saturation lift at the fade's peak is gone, so a field never shows lighter than its own
  colours.
- **`playSpring` plays a settle that carries a speed** (`@mkbabb/glass-ui/motion`). A
  release, or a retarget in the middle of a glide, plays its row's spring as keyframes.
  keyframes.js samples them from where the body is and how fast it moves, and
  `element.animate()` plays them, so the settle stays on the compositor in every Safari. A
  `translate` lands within half a pixel of its rest. `clamp` keeps a control from passing
  its rest. `retarget` keeps the body's speed through the turn. Once a settle has landed,
  or `stop()` has held it, its end is written to the element's own style, whether or not the
  element is shown at that moment (a `v-show` panel, a page `KeepAlive` has put away), and
  the handle reads where it left the body, still, so a later `retarget` sets out from
  there. An element whose own stylesheet transitions the property it settles on rests where
  the settle left it; it does not play the travel again. Under Reduce Motion a move fades
  out where it is, lands hidden and fades back in, 100 ms each way, and an opacity change
  fades over 150 ms. The dip never writes the node's own opacity. Glass now needs
  `@mkbabb/keyframes.js` 6.6.1 or later.
- **Under Reduce Motion glass's fades and colour changes run on 150 ms or less, and a move
  on a spring lands at once.** Every spring clock is 0 s there. The fast, normal, slow and
  panel clocks, and each control's release, run 150 ms. A view transition, glass's own
  route changes included, crosses its two pictures in place over 150 ms, where it swapped in
  one frame. `routeTransition` names no window there, so the tapped card is not carried to
  the page's box and the whole page crosses at once. Glass fades both pictures and adds
  them, so a site that fades one picture itself, such as a new page fading in over the old,
  sees what the two pages share brighten for a moment: leave the fade to glass, or keep
  yours and set the other picture's `animation: none` and both pictures' `mix-blend-mode:
  normal` in your own rule. The dock's grasp lets go on a fade, where it held. Glass no
  longer sets every transition to zero under Reduce Motion. A transition your own
  stylesheet sets keeps its own clock there, in a cascade layer as well, so a move you want
  stopped under Reduce Motion needs a `motion-reduce:` rule of your own. A fade you time on
  a `--spring-*-duration` now lands at once under Reduce Motion; on `--duration-normal` or
  a `--spring-*-exit-duration` it runs. Two parts keep their present reduced form until
  their own changes land: the segmented tabs' indicator moves at once, and the dock keeps
  its own reduced clocks, its sizes easing over 140 ms and a few of its controls' fades
  landing at once.

### Slider

- **A step glides, and a playing slider writes no layout.** The thumb and the fill move by
  `translate` from the value alone, so a value written every frame (a playing scrubber)
  moves no layout box. A key step (an arrow, Page, Home, End) and a press on the track away
  from the end travel to the new value on the present spring, over 200 ms, and come to rest
  without passing it; a drag still lands on the frame it moves. A named slider still
  submits its value through reka's hidden input.
- **A value your page writes into a Slider glides there**, instead of landing on the frame
  it arrives. The slider tells a set from a stream by the time since your page's previous
  write, so there is no prop to set.
  - **A set:** a value written after 400 ms of quiet (a preset, a reset, a typed number, a
    link restored). It travels 200 ms on the present spring, as a key step does, and comes
    to rest at the value without passing it, so a set to an end never runs past the track.
  - **A stream:** values written less than 400 ms apart (a clock, a control linked to
    another under a drag, a device reporting as it moves). Each value glides on a straight
    line over one and a half times the stream's interval, up to 200 ms. The stream's
    interval is the longest of its recent gaps: a longer gap raises it at once, and a
    shorter one brings it an eighth of the way down. So a stream with an uneven or jittery
    beat doesn't leave the thumb waiting between values. A gap of more than three intervals
    is a pause, after which the interval is taken afresh. Values less than 200 ms apart:
    the thumb is still moving when the next value comes, and it trails the stream by about
    one and a half gaps. Values 200 to 400 ms apart: each glides 200 ms, and the thumb rests
    until the next.
  - **A clock that writes every frame** glides each value over a frame and a half and trails
    the clock by a frame and a half on a steady display (25 ms at 60 Hz, 12.5 ms at
    120 Hz), a little more where frames come unevenly. Every frame moves the thumb by the
    clock's own step. One missed frame, or a clock that speeds up, no longer makes the thumb
    hold a frame and then jump. A stall of several frames holds the thumb one frame fewer
    than before and then steps at most about twice the clock's step (three times under
    Reduce Motion), where it stepped three to six times. A clock that jumps (a loop's wrap)
    sweeps across the track over that frame and a half.
  - **When a stream starts while the thumb is still** (after Play, after a pause, after the
    release of a scrub while playing), the thumb sets off on an eased turn and meets the
    stream within 200 ms of its first value. That holds whether the first value came after
    400 ms of quiet (a set) or sooner.
  - **A value written while the thumb is gliding** turns the glide from where the thumb is
    drawn, and the glide ends no sooner than it would have. When the glide in flight has
    longer to run than the new value's own glide, the turn eases out over the time left, so
    the thumb speeds up into the stream instead of jumping at the end. The exception is a
    value written back to where the running glide set out from (a preset, then straight
    back): the browser reverses a transition at the speed it went, so that glide ends
    sooner.
  - **A value written during or after a long task** (a click handler that writes and then
    works, a reset that re-renders a dashboard) starts its glide no more than 1000/60 ms
    before the write (a frame at 60 Hz, two at 120), so it glides from where the thumb was
    rather than landing most of the way there.
  - **A value equal to the one shown** isn't a write, so a page that re-renders a stepped
    clock every frame starts a glide only when the step changes. A change your page makes
    to its own array in place is a write.
  - **Times follow the motion settings.** The 200 ms and 400 ms scale with
    `--motion-tempo`. Under Reduce Motion, or with `motion` `reduced` or `off`, a write
    after 200 ms of quiet is a set on the short 100 ms clock with an ease-out, and a
    stream's glides stop at 100 ms.
  - **A disabled slider glides too**, so one that shows a value something else drives (a
    spring, a clock) follows it smoothly.
  - **The slider's own hand is unchanged.** A drag follows the finger; a grab ends any glide
    a write left running, so the hand's value lands under it.
  - **A site's own unit tests keep passing.** happy-dom and jsdom have no Web Animations,
    and a written value or a key step no longer throws there.
- **A site rule that sets `transition` on `.slider-thumb` or `.slider-range` replaces the
  Slider's list for that part.** The thumb and the fill move by `translate`, and the
  Slider's list carries their travel and glide as `translate var(--slider-step-duration)
  var(--slider-step-curve)`. A rule that leaves that entry out makes the part land on every
  value, key steps and sets included. Add the entry to the rule's list, or drop the rule.
  Entries for `left` or `right` reach nothing in 11.4.0, since the thumb and fill no longer
  move by them.
- **The fill is the accent, and the empty track reads.** The fill's default colour is
  `--accent-color` (the text ink in light, a light warm grey in dark), painted flat, with no
  rim, blur or shadow; `--slider-range-bg` still wins, and `--liquid-fill-tint` no longer
  reaches a slider's fill. The empty track's default ground is the slider's own ink at 50 %
  in light, which holds 3:1 against the page and a cream card, and at 16 % in dark;
  `--glass-slider-track-background` still wins. The track no longer draws the groove's inset
  line at its top edge. A held fill shows the hand by moving its own colour toward mid
  lightness, so the press shows on a dark fill as well as a light one, and its press plate
  fades over 200 ms.
- **Thumbless by default, and `knob`.** A single-value slider draws no knob: the fill's round
  end is the grip, one disc of the band at the minimum. A range keeps a knob at each end.
  New `knob` prop: `knob` draws a knob on a single value, and `:knob="false"` removes a
  range's. The knob is `.slider-knob`, a child of the thumb that takes no pointer, painted in
  the page's colour (`--background`) so it reads on the accent fill; `--slider-thumb-bg`
  recolours it. The thumb element itself paints nothing on a slider with a fill; the
  spectrum keeps its ring.
- **The expanded view, on by default.** New `expand` prop, default `true`. While a slider is
  in use (a press, Tab, or a mouse resting on it for 120 ms), its track and ends float above
  the page in the top layer, over the slider's own content box, and its ground grows out of
  the band round the fill: 4 px for a resting mouse, 8 px on a press or Tab
  (`--slider-expand-outset`, at most two thirds of the band), over 200 ms both ways. It takes
  no layout space and adds nothing to a scroller's width. While the slider is inside a
  scroll panel or a clipping group, its growth (and the readout above it) reaches past the
  panel's edge; as the slider leaves the panel that reach closes, so a slider scrolled out
  of its panel, focused or not, is cut by the panel as before. An ancestor with `display:
  contents` or `display: inline` clips nothing. The floating track sits on the slider where
  the page draws it, inside a dialog, a popover or a dock as anywhere else. Where the
  browser anchors to the slider as drawn (Chromium 144 and later, Safari 26 and later), the
  track is anchored to it, so it stays on the slider through a scroll, a layout shift above
  it, and a dock or a sheet that slides. Where the browser's anchor leaves out a parent's
  transform (Firefox, and Chromium and Edge 125 to 143), the track is anchored while no
  parent is transformed and placed by script under one; browsers without anchoring place it
  by script. A track placed by script can trail a fast scroll by a frame or two. Floating,
  the slider keeps its group's opacity, filters and masks, so a dimmed, fading or feathered
  group (a scroll panel's fading edge) dims, fades or feathers it as before; a slider inside
  a blended group, or a turned or skewed one, stays in the page, and its ground does not
  grow there. The floating track takes no press over the slider's own box: the page answers
  there, so a bar, a toast or a panel over the slider keeps its presses, and a press that
  reaches the slider takes its knob where it is, as before. While in use the grown ground
  past the slider takes the press and the drag out to its edge, so a press up to 8 px past
  an end steers the value, unless something of the page lies over the slider beside it;
  once use ends it takes nothing, and the controls beside it can be pressed while it folds.
  A site's colour ground grows in its colour; an image ground (a ramp, a checker) stays under
  its values and the grown margin round it is clear. Every knob grows on a press; under Tab
  only the focused end's knob grows, and a range's focused end keeps its ring, outside the
  grown knob. The track's focus ring stands at the grown edge, so it never moves. Under
  Reduce Motion the ground fades in at its full size and nothing grows, and its ring follows
  the slider's size while in use. A slider whose press runs more than two motions carries
  `data-motion-count`. A slider that a `KeepAlive` puts away while in use lands at once, and
  floats again on its next use. `:expand="false"` keeps a slider at its resting size. The
  floating element is `.slider-body` (`popover="manual"`), and its grown ground is
  `.slider-shell`. Because the floating track takes no pointer, a test that hovers or clicks
  a slider's thumb by its role (Playwright's `getByRole("slider")`) now waits on the
  slider's own box; press by coordinates. `LabeledSlider` takes `expand` and `knob` too,
  with the Slider's defaults.
- **The value said while held.** With `valueText`, a held or Tab-focused slider (with
  `expand` on) shows its value in a small capsule above the end being changed. Where the
  capsule fits the slider it rides the end inside the slider's own box, so at either end of
  the travel it stops at the band's end. A capsule wider than its slider stands centred on
  the slider and is held inside the slider's row, the nearest box round the slider with
  room for the capsule on the screen, so a slider in a narrow card lends its capsule the row
  of cards. Either way it stays whole on the screen: where the screen's edge cuts the
  slider, the capsule stops at that edge, even where that leaves it beside the end it names
  rather than above it, and a card round the slider that clips its overflow does not cut
  it. It fades in from 0.9 and fades out at its size; under Reduce Motion it fades only. It
  is hidden from screen readers, which already hear the same text from the end.
- **No lens.** A held slider no longer raises the magnifying lens or frosts the page round
  it, with or without `loupe`; the expanded view is the held view. `loupe` does nothing and
  is marked deprecated; the name goes in 12.0.0. The slider no longer sets an inline
  `z-index` while held.
- **Reduce Motion: nothing in one frame.** Under Reduce Motion, from the system or from
  `motion="reduced"` or `"off"`, a key step glides over 100 ms on an ease-out with no spring,
  the press shows by its colour fading over 100 ms, and a site's change of fill colour, the
  ink and the spectrum's ring fade on the same 100 ms clock. Before, each landed in one
  frame. A drag still lands with the hand.

### Overlays and Dialogs

- **A popover, a hover card, a menu and a Select leave by their fade where they are.** A
  popover or a hover card no longer slides 8 px toward its side as it closes, and a menu or
  a Select no longer shrinks back into its button: its whole plate stays uncovered as it
  fades. (A tooltip had no slide to drop, unless a site set `--enter-tooltip-slide`.) A
  Select that opened as a sheet on a phone still leaves the way it came, down past the foot
  of the screen. Under Reduce Motion nothing changes: every surface already faded in place
  there.
- **A menu grows from its button's height, never from nothing.** A dropdown menu or a
  Select shows its first row on its first frame and grows from there, and a context menu
  grows from a row-high strip at the pointer.
- **A Dialog leaves by its fade where it stands.** It no longer shrinks as it closes, and a
  Dialog opened with `origin` no longer travels back to its opener: it grows from the opener
  as before and fades out in place. A Dialog closed while it is still growing fades from
  where it stands, and one opened again while it fades comes back from there and settles
  without a second bounce.
- **One blur under a modal Dialog, under the whole plate.** The focus veil's frost now sits
  on the plate: full under all of it wherever it is seated (a tall form, the command palette
  at its fixed top), easing off over 7rem around it, where before it was a fixed 26rem square
  at the screen's centre and the edges of a wide, tall or top-seated plate fell outside it.
  The frost's seat is read again when the window resizes, so a plate that moves without
  resizing keeps its frost. The plate is a tint over that frost, so a page pays for one live
  backdrop blur per modal, not two. The veil comes in and leaves with the dim, on the same
  clock, where before it waited 100 ms to start and, in Chromium, blurred nothing until the
  dim had landed. The frost lies over the dim, as before, and over anything a page raises to
  the dim's own layer (`z-50`); something a page raises above the dim (`z-index` 51 to 139)
  was frosted under the plate only by the plate's own blur, so it now shows through the
  tint. A Dialog that is not modal keeps its own blur, and so does one grown from its
  `origin`, which crosses the page outside the veil on its way in. The plate carries
  `data-motion-count`: 3 on a modal Dialog (its plate, its dim and its veil), 1 on one that
  is not modal.
- **The ✕ on a Dialog and a Sheet follows the glyph token.** The close glyph reads
  `--ui-glyph`, the size a Button's icons read: 16 px at a 16 px root with a mouse, and
  20 px on a touch screen at the default scale. It was 1rem before, whatever the pointer.
- **An ExpandableContainer's fullscreen chrome sits inside its panel.** The
  `#fullscreen-chrome` slot and the default collapse button render inside
  `[data-part="panel"]`, ahead of the content, so a plate painted on the panel holds a head
  row and the figure together. Anything in the slot other than a positioned
  `data-part="trigger"` makes the expanded panel a column: a head row keeps its own height,
  content sized to the panel (`block-size: 100%`) takes the rest, its foot at the screen's
  foot, and the panel's direct children become the column's items, so one with no width of
  its own spans the panel and their margins no longer collapse. A site's own close button in
  the slot, untagged, does the same. With the default button, or a site's own
  `data-part="trigger"`, the panel stays a block and lays out as before. The chrome fades in
  and out with the panel instead of appearing and going at once, and the default collapse
  button stays above the figure's own raised tools.

### Carousel, Select, ToggleGroup and touch

- **A Carousel turns to the slide the finger lifts over.** While a finger drags the slides,
  the current slide (the dots, the caption, `v-model:active` and `change`) no longer moves as
  the drag passes the middle of a slide. It moves when the finger that came down on the
  slides lifts, to the slide under it. A flick that carries on after the lift, a trackpad
  and a mouse wheel still move it as the slides pass the middle of one. A second finger
  elsewhere on the screen does not hide that lift, and it counts even when the page has
  swapped out the element the finger came down on, inside a component's open shadow root as
  well, or when a slide stops the lift at its own element. A lift inside a closed shadow
  root on an element the component has swapped out is read at the next touch on the
  slides. A flick turned back at the lift shows the slide under the finger for about 25 to
  40 ms, then the slide the flick carries back to. `<DeckStage register="snap">` runs on the
  same strip and turns the same way.
- **A Carousel says when its slides are moving.** `CarouselItem`'s slot passes `moving`
  beside `index` and `active`, `useCarousel()` returns it, and so does `useDeckSnap()`. It is
  true from the first scroll of a swipe, a flick, a trackpad gesture or a press, and false
  once the slides rest: their `scrollend`, or 150 ms with no scroll. A finger held still on
  the slides for 150 ms counts as rest too, so a slide that starts its figure on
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
- **A short Select opens at its field on a phone.** Below 30rem a Select of seven options or
  fewer opens beside its trigger, as it does on a wide screen; a longer list still rises as
  a sheet. The options are counted as the list opens, and the list closes in the form it
  opened in.
- **A Select's group label is never under 14 px.** `SelectLabel` reads
  `max(14px, var(--dropdown-text-secondary))`. In a mouse window from 768 px to about
  1,250 px wide the secondary rung reads 13 to 14 px, and a list's group name now reads 14 px
  there; in a wider window, on a touch screen and in a narrower window it reads as before. A
  rule of your own that floors this label alone can go. A Command group's heading, a menu's
  label and a keyboard shortcut read the same rung and are not floored, so a rule of yours
  that floors them still does its work.
- **A ToggleGroup can wait for Enter.** `activation="manual"` on a `type="single"`
  ToggleGroup moves focus on an arrow key without choosing; Enter or Space chooses. The
  default stays `"automatic"`, where an arrow chooses the item it reaches. A `multiple`
  group was manual already and still is.
- **Touch screens scale controls by 1.25.** `--ui-coarse-scale` now defaults to 1.25, not
  1.5. Under a coarse pointer what glass sizes by the comfort scale grows by a quarter
  rather than a half: a 16 px glyph draws 20 px, not 24, and a medium Button's side padding
  is 21 px, not 26. The 44 px touch floor still holds every control, so a Button stays
  44 px tall. The type's touch floors and the dock are unchanged. A site that sets
  `--ui-coarse-scale` keeps its own value; `--ui-coarse-scale: 1.5` on `:root` keeps the old
  size. The scale is read on `:root` only.

### FourierField

- **FourierField computes through `@mkbabb/fourier`.** Glass now depends on
  `@mkbabb/fourier` ^0.2.0, the Fourier series package fourier.babb.dev runs on, and keeps it
  external in its build. The field's mint bounds each figure with the package's evaluator.
  Its props, events and paint are unchanged: every generated figure and every figure in
  `FOURIER_FIGURES` mints the same terms and the same fit as before, to the bit, and a
  `spectrum` that lists two terms at one index still fits the curve the field draws. A page
  that mounts the field bundles the package's evaluator where glass's used to be, about
  0.4 KB more gzipped. The `./fourier-math` subpath and the barrel's maths names
  (`dftFromPoints`, `partialSumAt`, `positionsAt`, `comp`, `BasisComponent` and the
  generators) are unchanged.

### The boot

- **A page that draws the aurora's still ground at boot loads about 44 KB more script
  there.** keyframes.js 6.6.1 pins value.js 4.3.0, whose colour conversions share a module
  with its CSS colour reader, and the still ground converts a colour at boot.
- **A page that mounts a hint at boot loads about 1.2 KB more script**, the hint's reading
  of where it stands against the triggers round it, which decides whether it takes the
  pointer.

