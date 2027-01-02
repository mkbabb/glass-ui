# Dock

`GlassDock` is a glass navigation and tool surface with one layout axis, one collapse
state machine, and one motion spine. Import the family from `@mkbabb/glass-ui/dock`.

```vue
<GlassDock orientation="horizontal" :collapse="false">
  <DockControl aria-label="Home"><Home /></DockControl>
  <DockSeparator />
  <DockControl v-for="view in views" :key="view.id" :aria-label="view.name" :active="view.id === active">
    <component :is="view.icon" />
  </DockControl>
</GlassDock>
```

## Public anatomy

- `GlassDock` owns the glass, orientation, collapse state, overflow, and backdrop mode.
- `DockControl` is the button face. Use `shape="icon"` or `shape="tab"`. Its host is a
  `button` with `type="button"`; a host tag passed through its attributes (`as="a"` with
  an `href`) reaches the host, which then takes no `type`.
- `DockTrigger` (from `@mkbabb/glass-ui/dock-trigger`) applies the same face to select, dropdown, or popover triggers.
- `DockSeparator` follows the dock's orientation and layout.
- `DockLayerGroup` and `DockLayer` compose consumer-owned selectable panes.
- `DockCrossfade` is the thin controlled face-swap primitive. Its `reserve` holds the
  widest face's size only outside a dock; inside one the glass glides to each face.
- An animated background's pause control is any button wired to its `pause()` and
  `resume()`: in a dock, a `DockControl` with `aria-pressed` (the old
  `DockBackgroundToggle` is deleted; no app used it).

A dock's glass blurs the page under it, and it can only do that where nothing that holds the
dock has a `view-transition-name`, an `opacity` under 1, a `filter`, a `mask` or a `clip-path`:
the browser then keeps the page out of the blur and the text behind the dock reads through it
sharp. Do not leave a `view-transition-name` on a dock or on its wrapper. For a bar that both
pages of a route change share, put `data-route-chrome="my-bar"` on the wrapper and change the
route through `routeTransition()`, which names it for the flight and takes the name off after
it. With your own `startViewTransition()`, set the name just before the call and remove it when
`finished` settles.

Group related controls with ordinary DOM (`role="group"` and an accessible name) and
place `DockSeparator` between groups. Menus and other transient surfaces should compose
the existing Reka-backed menu, select, or popover families.

A dock of many pages: put Home in `#persistent` with a `DockSeparator` after it, the
pages in the run as seats of one size, and the day-and-night toggle and the music in
`#capsule`. Keep the separator in `#persistent`, never in the run: a separator, a layer
group or a `role="group"` frame in the run leaves it a plain scroll, with no carousel.

## GlassDock props

| Prop | Values | Default |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `collapse` | `"closed"`, `"open"`, `false` | `"closed"` |
| `expandOn` | `hover`, `press` | `hover` |
| `hoverIntent` | ms | `60` |
| `anchor` | `center`, `start`, `end` | `center` |
| `collapsedLabel` | string | `"Expand dock"` |
| `lens` | boolean: a hand can lift the current place's mark, slide it along the row and press the place it lands on (`useDockLens`) | `true` |
| `backdropMode` | `live`, `static` | `live` |
| `fitContent` | boolean | `false` |
| `run` | `scroll`, `plain` | `scroll` |
| `backgroundCanvas` | canvas, getter, selector, or `null`: accepted, and does nothing now | `null` |

`collapse` is the one collapse member, on both orientations:

- `"closed"` mounts collapsed and expands on pointer, focus or a tap on the folded face.
- `"open"` mounts expanded.
- `false` never collapses: hover, focus, the idle window and outside clicks leave it
  open.

**A count on a seat.** Put the number in an element with `data-count` inside the seat and say it in the
seat's name: `<DockControl aria-label="Filters, 3 on"><Funnel /><span data-count>3</span></DockControl>`.
It takes no width, so the seat and its icon keep their sizes. It lies over the icon's end corner, clear of a
word beside it, and on a seat with a word alone it stands on the word's end. The icon is the seat's first
child, with no element of its own round it.

**A pager in the row.** `PagerDots` draws the dots the row has room for, windowed round the current one, and
the seats beside it stay whole. The row scrolls once the pager is down to one dot.

**Places in a wrapper.** A wrapper with `display: contents` is looked through: the places in it count in the
run's fit, take the arrow keys and carry the mark. A wrapper with a box of its own is one place, unless it is a
`role="group"`.

A vertical dock with a `#collapsed` face folds round its chosen seat, the one with
`aria-current`, or the one that is on in a row of two or more seats that can all be pressed, where
that seat stands: the glass closes and nothing else
moves. Opened by a key, it gives the focus to that seat. Give it that seat's own icon as the
face and the seat's icon is the one that stays. The folded dock keeps its open length in the
layout, so what is laid under it does not move either, and the page beside its glass takes the
pointer. With a `#persistent` or `#persistent-end` region, or a face wider than the dock, it
folds to a box of its own, as a row does.

`ControlsDock` is the corner preset for a few action seats: with one control it is that
control and never folds; with two or more it folds at every width, to a circle that
holds its `collapsed` slot: give it an icon there
(`<template #collapsed><SlidersHorizontal /></template>`), or it shows three dots, and stays open
on a screen that cannot hover. A row of controls
that must never fold stays a `GlassDock` with `:collapse="false"`. Its `corner` names the
corner it sits in, and `within` what that corner belongs to: `"viewport"` (the default)
is fixed to the window and never moves with a scroll, which is what a page's top-right
bar takes; `"parent"` sits in the corner of its containing block and moves with it, for a
figure's or a pane's own controls. Open, it is as wide as its seats, up to the window's
width less its two corner insets, however narrow that block is. Folded, the preset is a
52 px square (one 2.75rem seat and a 0.25rem edge each side) 16 px in from its corner, so
a title beside it reserves 68 px from that edge, less the row's own padding on that side.

A pointer opens a collapsed dock once it has moved into or inside it and stayed on the
folded face, or the glass around the face, for `hoverIntent` (unset, the root's
`--dock-intent` token, 60 ms); a pointer that leaves sooner opens nothing, and focus or a
press opens the dock at once. A page scrolled under a still pointer carries a dock under
it with no move, so that dock stays closed until the pointer moves. A pointer resting on
the persistent seats, or the glass around them, leaves the dock folded, so the first
click acts on the seat; a move from there onto the face starts the wait. A dock whose
folded face is its persistent seats (an empty summary) opens on a hover anywhere on it.

A collapsible dock waits by what opened it before it folds. One a hover or a focus opened
folds `DOCK_HOVER_LINGER_MS` (2400 ms) after the pointer and focus have left it. One a
finger's tap opened, one mounted `"open"` and one `expand()` opened folds after the idle
window, `DOCK_COLLAPSE_DELAY_MS` (6000 ms; `ControlsDock` 3000 ms), once the pointer and
focus have left it: `--dock-linger` on the dock sets that window. One a mouse's click opened
is pinned: it stays open until a press outside, Escape or `collapse()`. Coming back within
the wait cancels it. A
pointer resting on the dock holds it open, and so does keyboard focus in it or in a menu
or popover of its own. A press in the dock counts as the pointer resting there. A leave
the pointer did not make starts no wait: when a page lays a view transition's picture
over the dock, or swaps a layer under a still pointer, the engine takes `:hover` away and
sends the dock a leave where the pointer stands, and the dock stays open until the
pointer moves off it. Focus is the keyboard's only where the keyboard put it since the
dock last folded: where Tab, an arrow, Home or End moved it, where another key moved it
on from focus the keyboard already had, or in a field a key has typed into (a modifier
alone or a shortcut is no key here). A key pressed over the focus a click left holds
nothing. Neither does the focus a menu, select or popover that a click opened hands back
to its control when a pick or Escape closes it, unless a key moved focus in it, or typed
in a field of it, first, nor the focus the dock hands its summary or first persistent
seat as it folds, nor the focus the window gives back after an app or tab switch. A
pointer's press ends the keyboard's hold. An open menu, select or popover of its own
keeps the dock open too, however the pointer reached it: once it closes with the pointer
off the dock, the dock folds within one wait. A hint holds nothing. A press outside folds
the dock at once, and so does Escape on its seats, the persistent ones included, and a
tap into a frame on the page. A dock mounted `"open"` arms the idle window at mount. The
exposed `expand()`, `collapse()`, `keepOpen()` and `release()` drive the posture from
outside. Give every dock that folds a `collapsed` face: on a pointer that cannot hover, a
dock without one rests open and does not fold on its own (no hover, focus, idle window or
press outside folds it), and `expand()` and `collapse()` still drive it.

`expandOn="press"` opens only on a press or Enter/Space on the collapsed summary, pinned;
hover and focus are inert, and Escape, a press outside or focus leaving the dock closes
it. Use it where a page carries many docks (one per figure). Under it, a dock open
without a press folds on the idle window only where the window is armed: one window after
mount for a dock mounted `"open"`, and a short grace and one window after the `release()`
that lets its last hold go. `expand()` arms the idle window, and `keepOpen()` holds the dock open.

An open dock takes its open width in its row, so something beside it on its line moves. To
hold the row still, position the dock absolutely in a holder the size of its folded box,
against the edge it grows from, or reserve its open width.

`anchor` is a hook for your own CSS: a value other than `center` is written to the root as
`data-anchor`, and that is all it does. It does not move the dock or change its morph.
The morph grows from the edge your layout lays the dock at, because its origin is
measured when it starts, so a dock your layout centres grows on both sides whatever
`anchor` says. The dock centres itself in its own box with auto inline margins, so to
hold it at an edge, put it in a wrapper sized to its content (a `display: flex` box at
the end of a row, say). `collapsedLabel` names the collapsed summary, e.g. "Tools for
Fund balance by year". A dock whose collapsed face is its persistent seats (below) has
no summary to name.

While the dock folds or opens its root carries `data-morphing`, and the attribute goes when
it lands. That is the public signal for a page that waits on the dock's motion; the classes
`collapsed` and `expanded` name the posture it is going to. A change of its seats glides
too, and sets no mark, so a rule keyed on `data-morphing` doesn't run for it.

A run that exceeds its size cap scrolls natively. It rests the seat with `aria-current`
in its middle, with the seats on either side showing, wherever the run can scroll to
centre it, when the dock opens, when `aria-current` moves (a route change, a carousel on
the page) and when the dock changes size, unless the reader has scrolled away from it.
The run takes no room at its ends: at either end it rests flush on its end seat, whole,
with no empty glass beside it. A key brings the seat it focuses to the middle, as does a
press on a seat the run cuts, and a swipe or a wheel stops on the seat nearest the
middle, or flush at an end. With no current seat it opens at its start. The seats travel on
the dock spring with the chosen mark, and both land together: the offset is written once, as
they set out. As the dock opens, a run longer than its room comes in from as much as its own
length further along and rolls to its rest, so it shows that it goes on.

Where the run's seats are all one size and do not fit, it shows a whole number of them
and the dock is only as long as what it shows, so no empty glass sits beside an end seat.
It shows an odd number from three, with the current page in the middle; where three do
not fit it shows two, and where two do not fit, the current page alone. The buttons stay
44 px. A host that places the dock by its width reads the narrower dock. Below 390 px a
dock carries at most two capsule buttons, so that a whole page fits beside them. A run
whose seats differ in length (a run of words) keeps its scroll and is cut at its port's
edge: give it icon seats where its words do not fit. A finger on it, or a mouse or pen button held down in it, stops a glide
where it is, and the run waits for the lift, so the glide does not carry a pressed seat
away. A run whose seats all fit is unchanged. `run="plain"` lays the run out as a plain
row instead: it clips on both axes and scrolls nothing, so no layer of the dock is a
scroll container in any posture, the glass keeps its resting corner, and a swipe that
starts on the dock moves the page. Use it for a dock that changes form instead of
scrolling. Seats wider than the dock are cut at its edge, and nothing scrolls a cut seat
into view when it takes focus, so give such a dock seats that fit.
`backdropMode="static"` paints solid card, with no backdrop sampling or filtering.

All of a dock's glass is one layer, `.dock-glass`, cut to one outline drawn round every piece
of the dock, so one blur serves the group and two pieces that join are one shape. Its card is
`--dock-strength` opaque (0.8 in light, 0.78 in dark) over `--_dock-blur`; under reduced
transparency, forced colours, `data-glass="opaque"` or `backdropMode="static"` it is solid
and samples nothing. Its edge, one even line of the ink, is 1 px inside the same outline. A cut layer casts no
shadow, so a dock has none.

The chosen seat has a soft fill and no line, ring or second edge. Its own word and icon say
it: full ink against neighbours at 70 % of it, a heavier stroke in the same box, and a filled
shape where the icon takes one. It answers a hover and a press with a deeper fill. Set
`--seat-tone` on a seat or the dock to colour the chosen seat's icon, and that alone.

A horizontal dock's end pad follows `--dock-density-comfortable-padding-inline` where a
site sets it, and the block pad otherwise, so a dock with only a block pad keeps its ends
concentric with its corners.

A `Popover`, a `DropdownMenu` or a `Select` whose trigger stands in the dock grows from it: a dock
whose one control is the trigger becomes the panel, and a trigger among other seats grows from its
own box. `:grow="false"` on it opens it beside its trigger instead.

## Slots

- `default`: the expanded controls (the run).
- `collapsed`: the folded face's content. One glyph collapses to a square at the dock's
  corner (a circle on a pill); a glyph with a short reading ("⌁ 12") collapses to a box
  sized to fit it. With no `collapsed`
  slot, the persistent seats are the whole collapsed face (leading, then trailing), with
  no summary disclosure beside them. With neither, the folded dock shows three dots, and
  on a screen that cannot hover it stays open.
- `persistent`: leading controls present in collapsed and expanded states.
- `persistent-end`: trailing controls present in both states.
- `capsule`: trailing seats, any number of them, that stand in a capsule of their own,
  `--dock-capsule-gap` (0.75rem) off the dock's end, while the dock is open, and are hidden
  in the dock while it is folded. A press on them is a press inside the dock.

### The capsule

Folded, the capsule is no part of the dock. The folded dock shows its own face (the
`collapsed` slot, or the persistent seats) with no room kept for the capsule, and the
capsule's seats are hidden and inert, out of the tab order and the accessibility tree. So
a dock with a capsule needs a folded face of its own: a `collapsed` face or a persistent
seat.

The capsule keeps its seats whole. Where the run and the capsule outgrow the room the open
dock has, the run gives way and scrolls in what is left, as it does beside any other
trailing region. At a phone's width six seats leave the run less than one seat, so keep a
narrow dock's capsule to a few seats, or hold many people in one seat (a stack of faces).

Open, the capsule stands one `--dock-capsule-gap` (0.75rem) from the dock in glass of its own.
As the dock opens the two leave one shape: a waist forms between them, thins to a neck and
lets go, on the dock spring; a fold runs it the other way, and either can turn round part way.
Open, the root's box is the pair's box, so you lay out one element. Under reduced motion the
glass eases from the one outline to the other in at most 150 ms. The capsule's seats are of
the dock's face, as the run's are: a popover, a menu or a tooltip a capsule seat opened closes
as the dock folds, and focus on a capsule seat, or inside what it opened, moves to the folded
face as the capsule merges. A browser popover (`popovertarget`) is not the dock's to close:
hold the dock open while it is up (`keepOpen()` on its open, `release()` on its close), or
hide it when the dock folds.

A persistent region whose inner edge is a `<DockSeparator>` stands apart the same way in every
posture, folded too, and that separator draws nothing.

- While the slot is authored the root carries `data-capsule`, so a host rule can tell a
  dock with a capsule from one without.
- One `.dock-glass` lies under both, so a background or a backdrop filter a host writes on
  `.glass-dock > .dock-glass` paints both. Written on `.glass-dock`, it would paint one pill
  across the pair, gap included.
- Where the pair sits is your CSS. Centred, the folded dock and the open pair share one
  centre and the capsule rides the pair's trailing edge out, with no width reserved for
  the open pair.
- The pair is one toolbar: the root takes `role="toolbar"` and the `aria-label` you write
  on `GlassDock`, while every child of the run and of the capsule is a declared seat
  (`data-glass-dock-seat`). One Tab stop serves both, the arrows cross the gap, and
  Escape on a capsule seat folds the dock and moves focus to the folded face.
- A `ScrollProgressRim edge="border"` traces the root's box, which is the pair's.

A dock of one line is a capsule at whatever height its row is laid; a taller one keeps one
row's end. Seats, and parts set in a dock, are capsules. Each persistent region keeps `--dock-layer-gap` toward the run, in both
orientations. To move a dock as it opens, write the place it lands on its `expanded` class
(`.my-dock.expanded { translate: … }`) with no transition of yours: the dock's spring carries it.

## Interaction contracts

- The consumer owns selection state. `DockControl.active` supplies pressed/selected
  paint; richer radio or tab semantics should use `useSelectionGroup`.
- A navigation run marks its destination with `aria-current` (a `RouterLink` sets it) on
  a seat: a child of the run, or a declared seat (`data-glass-dock-seat`, which
  `DockControl` carries) anywhere in the run, or an element inside one.
  The dock then carries one soft mark between controls on the dock spring, a circle between
  two icons and as wide as its word between words; a control inside its own scrolling strip keeps its own selected fill,
  and a composite that is not a declared seat, such as `PagerDots`, keeps its own
  marker on its current item.
- An icon that is a place is drawn at `--dock-sign-rest` (0.9) of its size, the chosen one at
  `--dock-sign-chosen` (1.06), and one under a finger at `--dock-sign-press` (0.94) of that.
  The seat's box keeps its size. Set all three to 1 for icons of one size.
- A word toggle, whose state shows in no glyph, passes `active` beside `aria-pressed`, so it
  is marked while on.
- A `ScrollProgressRim edge="border"` in the `persistent` slot draws progress on the
  dock's own outline.
- A press on a persistent seat is the seat's own act: it never expands the dock, by any
  pointer. A hover-opened dock the pointer leaves after a seat press collapses at once.
  On a coarse pointer a long press (500 ms, held still) on a
  collapsed seat pins the dock open, and its release presses nothing; Tab onto a seat
  expands it from the keyboard.
- Portaled dropdowns, selects, and popovers keep the dock open through the typed dock
  context and retain their own focus and dismissal semantics.
- Collapse, resize, and layer transitions share the dock spring. Under reduced motion the
  dock's box lands in its new posture at once, and its glass eases from the old outline
  to the new on the dock's reduced clock (`--spring-dock-exit-duration` and
  `--exit-curve`, at most 150 ms). The faces cross-fade in place over 100 ms, a seat a
  change of the run moves fades out where it was and in where it lands, and a run
  bringing its current seat to the middle eases on the glass's clock. Where that clock
  does not resolve in the dock's document or shadow root, the glass and the run land in
  one frame and the dock warns once.
- Interactive controls preserve a 44px coarse-pointer target floor and a complete
  focus-visible ring.

## Controls contributed from outside the dock's tree

The dock reaches its overlays through a context it provides to the components rendered
in its own slots. That context follows the component tree, not the DOM, so it does not
cross a `Teleport` from another component. A control that a page or a route renders and
teleports into an element inside the dock sits in the dock on screen but outside it in
the component tree: a popover or a menu it opens there does not hold the dock, and the
dock does not close it when it folds.

Render such controls through `DockOutlet`, which puts them in the dock whose `id` it names
and gives them the dock's context:

```vue
<GlassDock id="app-dock"> … </GlassDock>
<!-- in the page -->
<DockOutlet to="app-dock" region="run"><DockControl aria-label="Filter"> … </DockControl></DockOutlet>
```

Where a control has to stay in a `Teleport` of your own, drive the dock from the component that
renders it. Take a template ref to the `GlassDock`, call its exposed `keepOpen()`
while your overlay is open and `release()` when it closes, and watch its exposed
`expanded` to close the overlay when the dock folds:

```vue
<script setup lang="ts">
const dock = ref<InstanceType<typeof GlassDock>>();
const open = ref(false);
watch(open, (o) => (o ? dock.value?.keepOpen() : dock.value?.release()));
watch(() => dock.value?.expanded, (e) => { if (!e) open.value = false; });
</script>
```
