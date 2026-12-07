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
- `DockCrossfade` is the thin controlled face-swap primitive. Its `reserve` holds the
  widest face's size only outside a dock; inside one the plate glides to each face.
- An animated background's pause control is any button wired to its `pause()` and
  `resume()`: in a dock, a `DockControl` with `aria-pressed` (the old
  `DockBackgroundToggle` is deleted; no app used it).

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

A collapsible dock folds after one idle window, `DOCK_COLLAPSE_DELAY_MS` (6000 ms),
once the pointer and focus have left it. A dock mounted `"open"` arms that window at
mount. The exposed `expand()`, `collapse()`, `keepOpen()` and `release()` drive the
posture from outside. Give every dock that folds a `collapsed` face: on a pointer that
cannot hover, a dock without one rests open and does not fold on its own (no hover,
focus, idle window or press outside folds it), and `expand()` and `collapse()` still
drive it.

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

While the dock travels (a fold, an open, a change of its seats) its root carries
`data-morphing`, and the attribute goes when it lands. That is the public signal for a
page that waits on the dock's motion; the classes `collapsed` and `expanded` name the
posture it is going to.

A run that exceeds its size cap scrolls natively, and the plate's end caps show which
way more seats lie. `run="plain"` lays the run out as a plain row instead: it clips on both
axes and scrolls nothing, so no layer of the dock is a scroll container in any posture,
the plate keeps its resting corner, and a swipe that starts on the dock moves the page.
Use it for a dock that changes form instead of scrolling. Seats wider than the dock are
cut at its edge, and nothing scrolls a cut seat into view when it takes focus, so give
such a dock seats that fit. `backdropMode="static"` paints an opaque plate from the dock's
veil ink with no backdrop sampling or filtering (a `"live"` dock samples the painted
backdrop by default).

A plate outside a dock that should read as the dock's, such as a neck between two docks
or a bare plate, applies the `glass-plate` utility with
`--glass-veil-tier: var(--glass-veil-dock)` and `--glass-level: var(--glass-level-dock)`.
The dock's level is 1 in light and 0.7 in dark, and it falls to 0 under reduced
transparency and 0.3 under more contrast, so the plate follows the dock in each.

A selected seat's highlight is the faintest that still reads as selected, so on a warm
dark page a selected name can read under 4.5:1. Read in Chromium on the demo's warm dark
ground: the navigation dock's Reports at 4.24:1 resting and 4.25:1 open, and the dials
dock's 5Y at 4.48:1 resting, and Lin at 4.37:1 resting and 4.42:1 open.

## Slots

- `default`: the expanded controls (the run).
- `collapsed`: the folded face's content. One glyph collapses to a circle; a glyph with
  a short reading ("⌁ 12") collapses to a capsule sized to fit it. With no `collapsed`
  slot, the persistent seats are the whole collapsed face (leading, then trailing), with
  no summary disclosure beside them.
- `persistent`: leading controls present in collapsed and expanded states.
- `persistent-end`: trailing controls present in both states.
- `capsule`: trailing seats that sit inside the folded face and stand in a capsule of
  their own, `--dock-capsule-gap` (0.5rem) off the dock's end, while the dock is open. A
  press on them is a press inside the dock.

### The capsule

The root's box is the pair's box, folded and open, so you lay out one element. On an
expand the corners at the seam round over the first part of the dock spring and the gap
opens over its last part; a fold runs the same frames backwards. Under reduced motion
each body's glass fades out where it stood and in where it stands, held at full strength
wherever the glass covers the same place before and after, its tint and a static dock's
veil easing across, and the pair's shadow fades from its old outline to its new one. The capsule's seats stay live through both, so a
focused or pressed seat, a tooltip and a popover anchor survive the split and the merge.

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
- Where the pair sits is your CSS. Centred (the default), the folded dock and the open
  pair are both centred, and the capsule's seats travel with the dock's trailing edge.
  To hold the capsule still, put the dock at the end of a wrapper as wide as the open
  pair (`display: flex` on the wrapper, `margin-inline: auto 0` on `.glass-dock`): the
  folded dock rests at the trailing end of the open footprint, where the capsule stands.
- The pair is one toolbar: the root takes `role="toolbar"` and the `aria-label` you write
  on `GlassDock`, while every child of the run and of the capsule is a declared seat
  (`data-glass-dock-seat`). One Tab stop serves both, the arrows cross the gap, and
  Escape on a capsule seat folds the dock with focus kept on the seat.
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
  gains its first current seat or loses it. The fade leaves the opacity of the plate and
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
