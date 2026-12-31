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
- `DockControl` is the button face. Use `shape="icon"` or `shape="tab"`.
- `DockTrigger` (from `@mkbabb/glass-ui/dock-trigger`) applies the same face to select, dropdown, or popover triggers.
- `DockSeparator` follows the dock's orientation and layout.
- `DockLayerGroup` and `DockLayer` compose consumer-owned selectable panes.
- `DockCrossfade` is the thin controlled face-swap primitive.
- `DockBackgroundToggle` is the pause/resume control for animated backgrounds.

Group related controls with ordinary DOM (`role="group"` and an accessible name) and
place `DockSeparator` between groups. Menus and other transient surfaces should compose
the existing Reka-backed menu, select, or popover families.

## GlassDock props

| Prop | Values | Default |
| --- | --- | --- |
| `orientation` | `horizontal`, `vertical` | `horizontal` |
| `shape` | `pill`, `rounded`, `card` | `pill` |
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

A pointer opens a collapsed dock once it has moved into or inside it and stayed on the
folded face, or the plate around the face, for `hoverIntent` (`HOVER_INTENT_MS`, 60 ms, by
default); a pointer that leaves sooner opens nothing, and focus or a press opens the dock
at once. A page scrolled under a still pointer carries a dock under it with no move, so
that dock stays closed until the pointer moves. A pointer resting on the persistent seats,
or the plate around them, leaves the dock folded, so the first click acts on the seat; a
move from there onto the face starts the wait. A dock whose folded face is its persistent
seats (an empty summary) opens on a hover anywhere on it.
Once the pointer and focus have left a collapsible dock, it waits half the time they
spent inside it since it opened, at least 400 ms and at most `DOCK_COLLAPSE_DELAY_MS`
(6000 ms), then folds: a sweep past folds soon after, and a reader who worked in the
dock finds it waiting. Coming back within the wait cancels it. A pointer resting on the
dock holds it open, and so does keyboard focus in it or in a menu or popover of its own,
which counts as time inside. A press in the dock counts as the pointer resting there. A
leave the pointer did not make starts no wait: when a page lays a view transition's
picture over the dock, or swaps a layer under a still pointer, the engine takes `:hover`
away and sends the dock a leave where the pointer stands, and the dock stays open until
the pointer moves off it. Focus is the keyboard's only where the keyboard put it
since the dock last folded: where Tab, an arrow, Home or End moved it, where another key
moved it on from focus the keyboard already had, or in a field a key has typed into (a
modifier alone or a shortcut is no key here). A key pressed over the focus a click left
holds nothing. Neither does the focus a menu, select or popover that a click opened
hands back to its control when a pick or Escape closes it, unless a key moved focus in
it, or typed in a field of it, first, nor the focus the dock hands its summary or first
persistent seat as it folds, nor the focus the window gives back after an app or tab
switch. A pointer's press ends the keyboard's hold. An open menu, select or popover of
its own keeps the dock open too, however the pointer reached it, but the pointer's time
on it is not counted: once it closes with the pointer off the dock, the dock folds
within one wait. An inline `Command` list in the dock is open for as long as it is
mounted, so it keeps the dock open throughout. A hint holds nothing, neither one the
pointer leaves across nor one that focus handed back to its control opened. A press
outside folds the dock at once, and so does Escape on its seats, the persistent ones
included. A dock mounted `"open"` that no pointer or focus has reached folds on the idle
window: six seconds after mount, or a short grace and six seconds after the `release()`
that lets its last hold go.
The exposed `expand()`, `collapse()`, `keepOpen()` and `release()` drive the
posture from outside.

`expandOn="press"` opens only on a press or Enter/Space on the collapsed summary, pinned;
hover and focus are inert, and Escape, a press outside or focus leaving the dock closes
it. Use it where a page carries many docks (one per figure). Under it, a dock open
without a press folds on the idle window only where the window is armed: one window after
mount for a dock mounted `"open"`, and a short grace and one window after the `release()`
that lets its last hold go. `expand()` arms no window, and `keepOpen()` holds the dock open.
`anchor` is a hook for your own CSS: a value other than `center` is written to the root as
`data-anchor`, and that is all it does. It does not move the dock or change its morph.
The morph grows from the edge your layout lays the dock at, because its origin is
measured when it starts, so a dock your layout centres grows on both sides whatever
`anchor` says. The dock centres itself in its own box with auto inline margins, so to
hold it at an edge, put it in a wrapper sized to its content (a `display: flex` box at
the end of a row, say). `collapsedLabel` names the collapsed summary, e.g. "Tools for
Fund balance by year". A dock whose collapsed face is its persistent seats (below) has
no summary to name.

A run that exceeds its size cap scrolls natively, and the plate's end caps show which way
more seats lie: the leading cap is off at the run's start and the trailing cap at its
end. It rests the seat with `aria-current` in its middle, with the seats on either side
showing, wherever the run can scroll to centre it, when the dock opens, when
`aria-current` moves (a route change, a carousel on the page) and when the dock changes
size, unless the reader has scrolled away from it. The run takes no room at its ends: at
either end it rests flush on its end seat, whole, with no empty plate beside it. A key
brings the seat it focuses to the middle, as does a press on a seat the run cuts, and a
swipe or a wheel stops on the seat nearest the middle, or flush at an end. Its open seat
is at most the run's window less one pitch, so its neighbours show. With no current seat
it opens at its start. A run whose seats sit in one `DockLayerGroup` takes no limit on
its open seat: the group is one child with no rest of its own. The run glides on the dock
spring. A finger on it, or a mouse or pen button held down in it, stops a glide where it
is, and the run waits for the lift, so the glide does not carry a pressed seat away. As
`aria-current` moves, the seat leaving it and the seat taking it exchange lengths, and
the seats between them slide as they do, so a press on one of those while they slide can
choose nothing. A run whose seats all fit is unchanged. `run="plain"` lays the run out as
a plain row instead: it clips on both axes and scrolls nothing, so no layer of the dock
is a scroll container in any posture, the plate keeps its resting corner, and a swipe
that starts on the dock moves the page. Use it for a dock that changes form instead of
scrolling. Seats wider than the dock are cut at its edge, and nothing scrolls a cut seat
into view when it takes focus, so give such a dock seats that fit.
`backdropMode="static"` paints an opaque plate from the dock's veil ink with no backdrop
sampling or filtering (a `"live"` dock samples the painted backdrop by default).

The plate's edge mixes two colours by how far the dock is open. The open colour is
`--dock-plate-expanded-border`, or with it unset `--glass-border-dock`; the folded colour
is `--dock-plate-collapsed-border`, or with it unset `--glass-border-floating`, at 14% at most
in light and 16% in dark (`--glass-edge-dock-folded`). Set them
on `.glass-dock` or an ancestor. A live dock that is held, with no open colour set, takes
that folded colour as its open one, and a static dock with neither set draws
`--glass-border-dock` alone. Glass writes both rings as relative colours of the root's
`--foreground`, so a root `--foreground` that holds a `color-mix()`, as a mix or a
`light-dark()` of mixes does, makes both of them hold one. The WebKit build that
Playwright 1.61.0 and 1.61.1 install (build 2311) crashes the page when both colours the
edge mixes hold a `color-mix()` or `currentcolor`. A colour holds one when it is one, or
when it is a relative colour, a registered `<color>` or a `light-dark()` made from one, so
`rgb(from currentcolor r g b / 0.5)` holds `currentcolor`, and a `light-dark()` holds one
only in a scheme whose arm does; a `light-dark()` of plain colours holds neither. The
builds of Playwright 1.60 and of 1.62 to 1.66 draw it.

## Slots

- `default`: the expanded controls (the run).
- `collapsed`: the folded face's content. One glyph collapses to a circle; a glyph with
  a short reading ("⌁ 12") collapses to a capsule sized to fit it. With no `collapsed`
  slot, the persistent seats are the whole collapsed face (leading, then trailing), with
  no summary disclosure beside them.
- `persistent`: leading controls present in collapsed and expanded states.
- `persistent-end`: trailing controls present in both states.
- `capsule`: trailing seats, any number of them, that stand in a capsule of their own,
  `--dock-capsule-gap` (0.5rem) off the dock's end, while the dock is open, and are hidden
  in the dock while it is folded. A press on them is a press inside the dock.
- `search`: a search field inside the dock's morph; authoring the slot enables it.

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

On an expand the capsule buds out of the folded dock's trailing end: the folded plate's
end cap becomes the capsule's plate, the corners at the seam round over the first part of
the dock spring, and the gap opens and the capsule's seats come in over its last part. A
fold runs the same frames backwards, and the capsule merges into the dock and hides. Open,
the root's box is the pair's box, so you lay out one element. Under reduced motion each
body's glass fades out where it stood and in where it stands, held at full strength
wherever the glass covers the same place before and after, its tint and a static dock's
veil easing across, the pair's shadow fades from its old outline to its new one, and the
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
- The root casts one shadow for the pair, so a host's `box-shadow` goes on
  `.glass-dock`.
- Where the pair sits is your CSS. Centred, the folded dock and the open pair share one
  centre and the capsule rides the pair's trailing edge out, with no width reserved for
  the open pair.
- The pair is one toolbar: the root takes `role="toolbar"` and the `aria-label` you write
  on `GlassDock`, while every child of the run and of the capsule is a declared seat
  (`data-glass-dock-seat`). One Tab stop serves both, the arrows cross the gap, and
  Escape on a capsule seat folds the dock and moves focus to the folded face.
- A `ScrollProgressRim edge="border"` traces the root's box, which is the pair's.

The dock rests as a capsule: its corner is half its cross extent in every posture, open,
collapsed and vertical, and through the morph, bounded by `--radius-dock` (the stadium).
A host sets `--radius-dock: 1rem` for the bar corner. Each persistent
region keeps `--dock-layer-gap` toward the run, in both orientations.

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
  dock lands in its new posture at once and fades over 140 ms: the plate holds its glass
  where its two boxes overlap, its tint (a static plate's veil too) easing across, and
  cross-fades outside it, each box in its own tint, the faces, the persistent
  regions and anything placed in the dock's box (a border rim) fade out where they were
  and in where they are, the run's selected plate fades from the seat it leaves to the
  seat it reaches, and the open seat's width eases on the same clock, as does a run that
  gains its first current seat or loses it, and a run bringing its current seat to the
  middle. The fade leaves the opacity of the plate and
  of each seat to the host: its own strength is an `opacity()` filter after the element's
  own, so a host's fade of the dock (a veil), running at the change or begun during it,
  goes on under the fade, which ends on the host's value. Where a persistent region now
  stands the fade is set on each box its content makes, through a `display: contents`
  wrapper; the region's own background and pseudo-elements, and text placed in it bare,
  show there at once. What fades out at its old place
  is a deep clone, kept for the fade with its ids and names dropped, and taken away with
  every animation set on it. In it glass's own animations
  (a rim's glide) and any not running hold where they stood; the page's running ones run
  on, on the page's clock. A `<canvas>` in it copies blank, an `<iframe>` or `<video>`
  loads again, and a custom element runs its connected callback. Changed back before the
  fade ends, a region back at its old place takes up glass's own animation in it from
  what its copy there showed, or from its start if it began since. The page's own are
  never paused, played, finished or set to a time; the region shows them where the
  page's clock has them, as its copy did. A write the page makes meanwhile is not copied.
  While the fade runs the root carries `data-fading`, and its own shadow stands down by
  a rule (the glass copies carry it), so the dock's `style` is never written: a
  `box-shadow` you give it there is the dock's again when the fade ends, its
  `!important` kept, as is a seat's own `filter` with its `!important`. A `box-shadow`
  given there with `!important` outranks the rule, so it paints on the dock through the
  fade, beside the copies'. One a stylesheet gives the dock stands down with its own and
  rides the copies, `!important` or not, unless its cascade layer comes before glass's.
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
