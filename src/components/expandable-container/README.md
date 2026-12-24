# ExpandableContainer

The expand-to-fullscreen container (`@mkbabb/glass-ui/expandable-container`, off the root
barrel). One content subtree moves between its in-flow position and a fullscreen
overlay through a disabled/enabled Teleport.

```vue
<ExpandableContainer v-model:open="open">
    …panel content…
</ExpandableContainer>
```

## Export

- **`ExpandableContainer`** — owns the scroll lock (on the root element, so `body` never becomes a scroll container and sticky ancestors hold; the root keeps a stable gutter), Escape exit, direct Reka focus
  containment/restoration, and the fullscreen ~~`glass-overlay` tier
  (`surface="opaque"` opts into a solid wall)~~ [struck 2026-08-10, BK #52: the
  expanded root is the WORLD SCRIM and the scrim takes no rung on the glass ladder.
  It paints `--overlay-scrim` with `backdrop-filter: none`; a blurred root put every
  expanded subtree — live GPU stages included — inside a filtered compositing group.
  The `surface` prop reads no rule at HEAD and is dead surface awaiting its own clean
  break.]

## Chrome hooks

Use `data-part="trigger|panel"`, `data-mode="expand|collapse"`, and the
`#expand-trigger`/`#fullscreen-chrome` slots to repaint or replace chrome. These hooks
share the same `v-model:open`; Teleport, locking, Escape, and focus remain component-owned.
The `#fullscreen-chrome` slot renders inside `[data-part="panel"]`, ahead of the content,
so a plate painted on the panel holds the head row and the content as one, and the chrome
enters and leaves with the panel. A head row in the slot (anything but a positioned
`data-part="trigger"`) makes the expanded panel a column: the row keeps its own height,
and content sized to the panel (`block-size: 100%`) takes the rest, its foot at the
viewport's foot. The panel's direct children are then the column's items, so one with no
width of its own spans the panel and their margins do not collapse. With the default
button, or a site's own `data-part="trigger"`, the panel stays a block. The default
collapse button is positioned over the panel's corner and stays above the content.

## The origin, the settle and the phase

```vue
<ExpandableContainer v-model:open="open" :origin="frameEl" :moved="redraw" @settle="onSettle">
    …panel content…
</ExpandableContainer>
```

- **`origin`** is where the panel grows from and returns to: an element, read at the open
  and again at the close, or a rect in viewport coordinates. The rule and the frame are
  the ones a Dialog's `origin` uses (`_shared/overlay/origin.ts`): the panel's resting box
  is laid over the origin's rect and carried home, its centre and size each moving by a
  fixed share of their travel, and its opacity is `1 − p` on the same `p`. The panel is
  laid out at the layer's size, so on its origin it is that layout scaled down; it is
  seen only as it nears its own size, and on the way back it is gone by the time it
  reaches the origin. The close goes back to the element where it is then, or to the rect
  read at the open if the element has left the page. Reduce Motion is read at the open and
  again at the close: when it is on, the origin is set aside and the panel fades in place.
  Without an origin the panel grows in place as before.
- **`moved`** is called once the content is in the layer, before the panel comes in. When
  it returns a promise, the panel holds unseen where its entrance starts (on its origin,
  when it has one) until the promise settles and one frame has been shown, so a canvas or
  a map that redraws at its new size enters drawn. The scrim comes in meanwhile. A hook
  that throws or rejects still lets the panel in.
- **`@settle`** fires once per transition, when its motion has finished, with `"open"` or
  `"closed"`. An open turned round by a close emits only `"closed"`.
- **`data-phase`** on the root reads `collapsed`, `opening`, `open` or `closing`.
