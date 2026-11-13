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

## The travel (`origin`, `inset`, `settle`)

```vue
<ExpandableContainer v-model:open="open" :origin="figureEl" inset="0" @settle="onSettle">
    <template #default="{ fullscreen, phase }">…</template>
</ExpandableContainer>
```

- **`origin`** — an element (read at each transition) or a `DOMRect`. The panel grows
  from it to its final rectangle and returns to it on close. Default: the panel's own
  in-flow box as it opens.
- **`inset`** — `0` (default) is full bleed, and the panel pads by
  `env(safe-area-inset-*)`; a length (`"2rem"`, or px as a number) floats the panel that
  far inside the viewport.
- **`settle`** — emitted once per transition when it comes to rest, with the state
  reached (`"open"` or `"closed"`). An open reversed by a close emits only `"closed"`.

The open is a transform from the origin rectangle on the `bloom` clock (response 0.42,
damping 0.9); the close is the same path reversed on response 0.20, damping 1.0 (done in 200 to 350 ms). The
scrim fades in over 200 ms and out over 150 ms, ease-out. The layer stays mounted until
the close settles: the subtree returns to the page, the scroll lock releases and focus
returns only then, and the slot's `fullscreen` stays `true` until that moment, so content
re-lays once, at the settle. A close during the open reverses from the live position and
velocity, and the other way round. Under reduced motion each way is a 120 ms opacity fade
with no travel. The `panel` preset is not used. `data-phase` on the root reads
`collapsed`, `opening`, `open` or `closing`; the slot also receives `phase`.
