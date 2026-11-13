# Dock

`GlassDock` is a glass navigation and tool surface with one layout axis, one collapse
state machine, and one motion spine. Import the family from `@mkbabb/glass-ui/dock`.

```vue
<GlassDock orientation="horizontal" always-expanded>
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
| `anchor` | `center`, `start`, `end` | `center` |
| `collapsedLabel` | string | `"Expand dock"` |
| `backdropMode` | `live`, `static` | `live` |
| `fitContent` | boolean | `false` |
| `run` | `scroll`, `plain` | `scroll` |
| `hoverIntent` | ms | `60` |
| `backgroundCanvas` | canvas, getter, selector, or `null` | `null` |

`collapse: false` never collapses. `expandOn="press"` opens only on a press or
Enter/Space on the collapsed summary, pinned; hover, focus and the idle timer are inert,
and Escape, a press outside or focus leaving the dock closes it. Use it where a page
carries many docks (one per figure). `anchor` is a hook for your own CSS: a value other than
`center` is written to the root as `data-anchor`, and that is all it does. It does not move
the dock or change its morph. The morph grows from the edge your layout lays the dock at,
because its origin is measured when it starts, so a dock your layout centres grows on both
sides whatever `anchor` says. The dock centres itself in its own box with auto inline
margins, so to hold it at an edge, put it in a wrapper sized to its content (a
`display: flex` box at the end of a row, say).
`collapsedLabel` names the collapsed summary, e.g. "Tools for Fund balance by year". A
dock whose collapsed face is its persistent seats (below) has no summary to name.
`run="plain"` lays the expanded run out as a plain row instead of a snap scroller:
`overflow: clip` on both axes, no snap and no scroll timeline, so no layer of the dock is a
scroll container in any posture, the full layer behind a collapsed face included. Use it
for a dock that changes form instead of scrolling (a figure dock that folds what does not
fit into a menu); content wider than the dock is clipped, with no scrollbar.
`hoverIntent` is the dwell before a hover opens a collapsed dock. It counts from the first
pointer move inside the dock, so a dock that scrolls under a still pointer stays closed.
A dock opened by hover or focus folds after the dwell linger: half the time the pointer
or focus spent inside since it opened, clamped to 400 to 2,400 ms. Coming back within the
wait cancels it; a press outside or Escape closes at once, through the same eased morph.
`backdropMode="static"` avoids backdrop sampling and filtering (a `"live"` dock samples
the painted backdrop by default).

## Slots

- `persistent`: leading controls present in collapsed and expanded states.
- `default`: expanded controls.
- `collapsed`: compact-state content. One glyph collapses to a circle; a glyph with a
  short reading ("⌁ 12") collapses to a capsule sized to fit it. With no `collapsed`
  slot, the persistent seats are the whole collapsed face (leading, then trailing), with
  no summary disclosure beside them.
- `search`: search-field content when `search` is enabled.
- `persistent-end`: trailing controls present in both states.

The dock rests as a capsule (`--radius-dock` is the stadium): its corner is half its
cross extent in every posture and through the morph. A host sets `--radius-dock: 1rem`
for the bar corner. Each persistent region keeps `--dock-layer-gap` toward the run, in
both orientations.

## Interaction contracts

- The consumer owns selection state. `DockControl.active` supplies pressed/selected
  paint; richer radio or tab semantics should use `useSelectionGroup`.
- A navigation run marks its destination with `aria-current` (a `RouterLink` sets it).
  The dock then draws one selected plate for the run and glides it between controls on
  the dock spring; a control inside its own scrolling strip keeps its own selected fill.
- A `ScrollProgressRim edge="border"` in the `persistent` slot draws progress on the
  dock's own border, at the plate's border width and corner.
- A press on a persistent seat is the seat's own act: it never expands the dock, by any
  pointer. A hover-opened dock the pointer leaves after a seat press collapses at once.
  On a coarse pointer a long press (500 ms, held still) on a
  collapsed seat pins the dock open, and its release presses nothing; Tab onto a seat
  expands it from the keyboard.
- Portaled dropdowns, selects, and popovers keep the dock open through the typed dock
  context and retain their own focus and dismissal semantics.
- Collapse, resize, and layer transitions share the dock spring. Reduced motion seats
  transitions immediately.
- Interactive controls preserve a 44px coarse-pointer target floor and a complete
  focus-visible ring.
