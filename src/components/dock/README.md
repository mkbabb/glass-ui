# Dock

`GlassDock` is a glass navigation and tool surface with one layout axis, one collapse
state machine, and one motion spine. Import the family from `@mkbabb/glass-ui/dock`.

```vue
<GlassDock orientation="horizontal" :collapse="false">
  <DockControl aria-label="Home"><Home /></DockControl>
  <DockSeparator />
  <div class="contents" role="group" aria-label="View controls">
    <DockControl v-for="view in views" :key="view.id" :active="view.id === active">
      <component :is="view.icon" />
    </DockControl>
  </div>
</GlassDock>
```

## Public anatomy

- `GlassDock` owns the plate, orientation, collapse state, overflow, and backdrop mode.
- `DockControl` is the button face. Use `shape="icon"` or `shape="tab"`. Its host is a
  `button` with `type="button"`; a host tag passed through its attributes (`as="a"` with
  an `href`) reaches the host, which then takes no `type`.
- `DockTrigger` (from `@mkbabb/glass-ui/dock-trigger`) applies the same face to select, dropdown, or popover triggers.
- `DockSeparator` follows the dock's orientation and layout.
- `DockLayerGroup` and `DockLayer` compose consumer-owned selectable panes.
- `DockCrossfade` is the thin controlled face-swap primitive. Its `reserve` holds the
  widest face's size only outside a dock; inside one the plate glides to each face.
- An animated background's pause control is any button wired to its `pause()` and
  `resume()`: in a dock, a `DockControl` with `aria-pressed` (the old
  `DockBackgroundToggle` is deleted; no app used it).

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
| `shape` | `pill`, `rounded`, `card` | `rounded` |
| `collapse` | `"closed"`, `"open"`, `false` | `"closed"` |
| `expandOn` | `hover`, `press` | `hover` |
| `hoverIntent` | ms | `60` |
| `anchor` | `center`, `start`, `end` | `center` |
| `collapsedLabel` | string | `"Expand dock"` |
| `backdropMode` | `live`, `static` | `live` |
| `fitContent` | boolean | `false` |
| `run` | `scroll`, `plain` | `scroll` |
| `backgroundCanvas` | canvas, getter, selector, or `null` | `null` |

`collapse` is the one collapse member, on both orientations:

- `"closed"` mounts collapsed and expands on pointer, focus or a tap on the folded face.
- `"open"` mounts expanded.
- `false` never collapses: hover, focus, the idle window and outside clicks leave it
  open.

`ControlsDock` is the corner preset for a few action seats: with one control it is that
control and never folds; with two or more it folds at every width. A row of controls
that must never fold stays a `GlassDock` with `:collapse="false"`. Its `corner` names the
corner it sits in, and `within` what that corner belongs to: `"viewport"` (the default)
is fixed to the window and never moves with a scroll, which is what a page's top-right
bar takes; `"parent"` sits in the corner of its containing block and moves with it, for a
figure's or a pane's own controls. Open, it is as wide as its seats, up to the window's
width less its two corner insets, however narrow that block is. Folded, the preset is a
52 px square (one 2.75rem seat and a 0.25rem edge each side) 16 px in from its corner, so
a title beside it reserves 68 px from that edge, less the row's own padding on that side.

A pointer opens a collapsed dock once it has moved into or inside it and stayed on the
folded face, or the plate around the face, for `hoverIntent` (unset, the root's
`--dock-intent` token, 60 ms); a pointer that leaves sooner opens nothing, and focus or a
press opens the dock at once. A page scrolled under a still pointer carries a dock under
it with no move, so that dock stays closed until the pointer moves. A pointer resting on
the persistent seats, or the plate around them, leaves the dock folded, so the first
click acts on the seat; a move from there onto the face starts the wait. A dock whose
folded face is its persistent seats (an empty summary) opens on a hover anywhere on it.

A collapsible dock waits by what opened it before it folds. One a hover or a focus opened
folds `DOCK_HOVER_LINGER_MS` (2400 ms) after the pointer and focus have left it. One a
press opened, one mounted `"open"` and one `expand()` opened folds after the idle window,
`DOCK_COLLAPSE_DELAY_MS` (6000 ms; `ControlsDock` 3000 ms), once the pointer and focus
have left it: `--dock-linger` on the dock sets that window. Coming back within the wait cancels it. A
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
A dock with something beside it on its line in the page's flow keeps its folded box in its
row and opens over the row from the edge it rests against, so nothing beside it moves while
it opens or folds; it paints over its neighbours while open. A dock alone in its row,
centred in its wrapper, fixed, or over the page grows as before. A host that lifts its own
dock out of the row on `data-morphing` keeps its lift: the dock reads its row after it.

`anchor` is a hook for your own CSS: a value other than `center` is written to the root as
`data-anchor`, and that is all it does. It does not move the dock or change its morph.
The morph grows from the edge your layout lays the dock at, because its origin is
measured when it starts, so a dock your layout centres grows on both sides whatever
`anchor` says. The dock centres itself in its own box with auto inline margins, so to
hold it at an edge, put it in a wrapper sized to its content (a `display: flex` box at
the end of a row, say). `collapsedLabel` names the collapsed summary, e.g. "Tools for
Fund balance by year". A dock whose collapsed face is its persistent seats (below) has
no summary to name.

While the dock travels (a fold, an open, a change of its seats) its root carries
`data-morphing`, and the attribute goes when it lands. That is the public signal for a
page that waits on the dock's motion; the classes `collapsed` and `expanded` name the
posture it is going to.

A run that exceeds its size cap scrolls natively. It rests the seat with `aria-current`
in its middle, with the seats on either side showing, wherever the run can scroll to
centre it, when the dock opens, when `aria-current` moves (a route change, a carousel on
the page) and when the dock changes size, unless the reader has scrolled away from it.
The run takes no room at its ends: at either end it rests flush on its end seat, whole,
with no empty plate beside it. A key brings the seat it focuses to the middle, as does a
press on a seat the run cuts, and a swipe or a wheel stops on the seat nearest the
middle, or flush at an end. With no current seat it opens at its start. The run glides on
the dock spring.

Where the run's seats are all one size and do not fit, it shows a whole number of them
and the dock is only as long as what it shows, so no empty plate sits beside an end seat.
It shows an odd number from three, with the current page in the middle; where three do
not fit it shows two, and where two do not fit, the current page alone. The buttons stay
44 px. A host that places the dock by its width reads the narrower dock. Below 390 px a
dock carries at most two capsule buttons, so that a whole page fits beside them. A run
whose seats differ in length (a run of words) keeps its scroll and is cut at its port's
edge: give it icon seats where its words do not fit. A finger on it, or a mouse or pen button held down in it, stops a glide
where it is, and the run waits for the lift, so the glide does not carry a pressed seat
away. A run whose seats all fit is unchanged. `run="plain"` lays the run out as a plain
row instead: it clips on both axes and scrolls nothing, so no layer of the dock is a
scroll container in any posture, the plate keeps its resting corner, and a swipe that
starts on the dock moves the page. Use it for a dock that changes form instead of
scrolling. Seats wider than the dock are cut at its edge, and nothing scrolls a cut seat
into view when it takes focus, so give such a dock seats that fit.
`backdropMode="static"` paints an opaque plate from the dock's veil ink with no backdrop
sampling or filtering (a `"live"` dock samples the painted backdrop by default).

The plate's edge mixes two colours by how far the dock is open. The open colour is
`--dock-plate-expanded-border`, or with it unset `--glass-border-dock`; the folded colour
is `--dock-plate-collapsed-border`, or with it unset `--glass-border-floating`. Set them
on `.glass-dock` or an ancestor. A live dock that is held, with no open colour set, takes
`--glass-border-floating` as its open colour, and a static dock with neither set draws
`--glass-border-dock` alone. Glass writes both rings as relative colours of the root's
`--foreground`, so a root `--foreground` that holds a `color-mix()`, as a mix or a
`light-dark()` of mixes does, makes both of them hold one. The WebKit build that
Playwright 1.61.0 and 1.61.1 install (build 2311) crashes the page when both colours the
edge mixes hold a `color-mix()` or `currentcolor`. A colour holds one when it is one, or
when it is a relative colour, a registered `<color>` or a `light-dark()` made from one, so
`rgb(from currentcolor r g b / 0.5)` holds `currentcolor`, and a `light-dark()` holds one
only in a scheme whose arm does; a `light-dark()` of plain colours holds neither. The
builds of Playwright 1.60 and of 1.62 to 1.66 draw it.

A plate outside a dock that should read as the dock's, such as a neck between two docks
or a bare plate, applies the `glass-plate` utility with
`--glass-veil-tier: var(--glass-veil-dock)` and `--glass-level: var(--glass-level-dock)`.
The dock's level is 1 in light and 0.7 in dark, and it falls to 0 under reduced
transparency and the site's opaque switch and to 0.3 under more contrast, so the plate
follows the dock in each. At level 0 the dock's plate is solid and samples no backdrop.
`data-glass="opaque"` on `<html>` turns every dock solid with the page's other glass; set or
cleared while the page is shown, it eases.

A selected seat's fill is a step of the dock's ink: 10 % in light, and in dark a hovered
seat's fill, 5 %, the strongest step at which every selected name reads 4.5:1 or more,
resting and pressed. In dark the 1 px edge (below) is what tells the selected seat from a
hovered one. Read in Chromium with the glass's blur on the demo's warm dark ground, the
dimmest is the navigation dock's Reports, at 4.76:1 resting and 4.57:1 pressed. Under
Reduce Motion a press lays 6 % of the ink over the seat, and a pressed selected name in dark
then reads about 4.2:1.

A horizontal dock's end pad follows `--dock-density-comfortable-padding-inline` where a
site sets it, and the block pad otherwise, so a dock with only a block pad keeps its ends
concentric with its corners.

## Slots

- `default`: the expanded controls (the run).
- `collapsed`: the folded face's content. One glyph collapses to a square at the dock's
  corner (a circle on a pill); a glyph with a short reading ("⌁ 12") collapses to a box
  sized to fit it. With no `collapsed`
  slot, the persistent seats are the whole collapsed face (leading, then trailing), with
  no summary disclosure beside them.
- `persistent`: leading controls present in collapsed and expanded states.
- `persistent-end`: trailing controls present in both states.
- `capsule`: trailing seats, any number of them, that stand in a capsule of their own,
  `--dock-capsule-gap` (0.5rem) off the dock's end, while the dock is open, and are hidden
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

The capsule has a plate of its own, a second `.dock-plate` beside the dock's, and both are
drawn edge by edge on every frame of a fold or an open, never scaled. On an expand the
capsule buds out of the folded dock's trailing end: the folded plate's end cap becomes the
capsule's plate, the corners at the seam round over the first part of
the dock spring, and the gap opens and the capsule's seats come in over its last part. A
fold runs the same frames backwards, and the capsule merges into the dock and hides. Open,
the root's box is the pair's box, so you lay out one element. Under reduced motion each
body's glass fades out where it stood and in where it stands, held at full strength
wherever the glass covers the same place before and after, its tint and a static dock's
veil easing across, each plate's shadow going with its glass, and the
capsule's seats fade in where they land and out where they stood. The capsule's seats
are of the dock's face, as the run's are: a popover, a menu or a tooltip a capsule seat
opened closes as the dock folds, and focus on a capsule seat, or inside what it opened,
moves to the folded face as the capsule merges. A browser popover (`popovertarget`) is
not the dock's to close: hold the dock open while it is up (`keepOpen()` on its open,
`release()` on its close), or hide it when the dock folds.

- While the slot is authored the root carries `data-capsule`, so a host rule can tell a
  dock with a capsule from one without.
- Both bodies are `.dock-plate`s, so a background or a backdrop filter a host writes on
  `.glass-dock .dock-plate` paints both. The child form, `.glass-dock > .dock-plate`,
  reaches the dock's own plate and not the capsule's, which sits in `.dock-controls`.
  Written on `.glass-dock`, it would paint one pill across the pair, gap included.
- The edge is the dock's own: colour it with `--dock-plate-expanded-border` and
  `--dock-plate-collapsed-border`, and size it with `--dock-plate-border-width`, on
  `.glass-dock`. The edges at the seam then fade in with the corners there as the dock
  opens and out as it folds. A `border` or `border-color` on `.dock-plate` overrides
  that fade, and the seam shows as a line at full strength from the first frame of an
  expand to the last frame of a fold.
- Each plate casts the dock's one shadow, the dock's own and the capsule's, and the root
  casts none, so no shadow is drawn around the room the glass sheds. A host's shadow goes on
  `--shadow-dock-override` on the dock, which both plates read, not on `.glass-dock`.
- Where the pair sits is your CSS. Centred, the folded dock and the open pair share one
  centre and the capsule rides the pair's trailing edge out, with no width reserved for
  the open pair.
- The pair is one toolbar: the root takes `role="toolbar"` and the `aria-label` you write
  on `GlassDock`, while every child of the run and of the capsule is a declared seat
  (`data-glass-dock-seat`). One Tab stop serves both, the arrows cross the gap, and
  Escape on a capsule seat folds the dock and moves focus to the folded face.
- A `ScrollProgressRim edge="border"` traces the root's box, which is the pair's.

A dock rests on a finite corner, `--radius-card`, folded and open (`shape="rounded"`, the
default); `shape="card"` rests on `--dock-card-radius` the same way. `shape="pill"` rests as a
capsule: its corner is half its cross extent in every posture and through the morph,
bounded by `--radius-dock` (the stadium), and a host sets `--radius-dock: 1rem` for the bar
corner. A seat follows the dock's corner across its padding, never under the control corner
(`--radius-control`): the dock's corner less `--dock-padding-block`, so 6 px in a 10 px dock
and a circle in a pill. A Select trigger, a segmented control and a
trigger seated in a dock take the same corner, and `--dock-control-radius` on the dock sets
it for all of them. Each persistent region keeps `--dock-layer-gap` toward the run, in both
orientations. A host may read `--dock-expand-t` (0 folded, 1 open) for paint, never to size,
scale, place or offset the dock's own box or its regions: the dock draws those.

## Interaction contracts

- The consumer owns selection state. `DockControl.active` supplies pressed/selected
  paint; richer radio or tab semantics should use `useSelectionGroup`.
- A navigation run marks its destination with `aria-current` (a `RouterLink` sets it) on
  a seat: a child of the run, or a declared seat (`data-glass-dock-seat`, which
  `DockControl` carries) anywhere in the run, or an element inside one.
  The dock then draws one selected plate for the run and glides it between controls on
  the dock spring; a control inside its own scrolling strip keeps its own selected fill,
  and a composite that is not a declared seat, such as `PagerDots`, keeps its own
  marker on its current item.
- What is current in a dock (an `aria-current` seat or tab, an `active` one, the run's
  plate, a segmented control's selected segment) shows by a 1 px inset edge in the dock's
  ink beside its fill, at 3:1 against the dock and a hovered neighbour: 72 % of the ink in
  light, 76 % in dark. A hover, a trigger whose menu is open and a seat given `aria-pressed`
  alone draw none. A word toggle, whose state shows in no glyph, passes `active` beside
  `aria-pressed`, so it draws the edge while on. `--dock-active-shadow` on the dock replaces the edge, and `none` takes it
  off. A seat's fills, ink and edge fade on the control clock, `--duration-control`
  (120 ms).
- Every dock casts one shadow from its glass. Flatten a dock that sits in the page with
  `--shadow-dock-override: 0 0 0 transparent` on it; `none` would drop the dock's rims too.
- A `ScrollProgressRim edge="border"` in the `persistent` slot draws progress on the
  dock's own border, at the plate's border width and corner.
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
  `--exit-curve`, at most 150 ms). It is one plate, so where the two outlines overlap the
  glass holds at full strength. The faces cross-fade in place over 100 ms, a seat a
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
the component tree: a `Popover keep-dock-open` there does not hold the dock, and the
dock does not close it when it folds.

Until such controls have an outlet of their own, drive the dock from the component that
renders them. Take a template ref to the `GlassDock`, call its exposed `keepOpen()`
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
