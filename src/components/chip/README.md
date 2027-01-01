# Chip

The single chip family (`@mkbabb/glass-ui/chip`). Root semantics are explicit and
independent from geometry:

```vue
<Chip>Static label</Chip>
<Chip v-model="selected" selectable>Filter</Chip>
<Chip :model-value="schools" selectable sign @update:model-value="setAll">Schools</Chip>
<Chip action @click="run">Run</Chip>
<Chip removable remove-label="Remove Fourier" @remove="remove">Fourier</Chip>
<Chip v-model="on" selectable removable remove-label="Remove 2024" @remove="remove">2024</Chip>
<Chip shape="icon"><Sparkles aria-hidden="true" /></Chip>
```

## Axes

- What it does is three booleans. A Chip with none is static content. `selectable` is a
  Toggle with `aria-pressed`; `action` is a native button; `removable` adds one separately
  named remove button. `selectable` and `removable` go together: the label is the toggle,
  the remove button stands beside it, and attributes such as `aria-label` go to the toggle.
  `action` stands alone. The root carries `data-selectable`, `data-action` or
  `data-removable`.
- `@remove` comes once the Chip has faded, about 0.12 s after the click, with the click's
  event. Take the item out of the list then. A Chip still in the list a quarter of a
  second later comes back. Key the list by its items: under an index key Vue gives the
  leaving Chip to the next item, which then stands unseen until it comes back.
- `shape: rounded | icon` — geometry only. It never changes role, focus,
  state, or events. `rounded`, the default, takes the control corner
  (`--radius-control`), never past half of its one row, so one row is a capsule; `icon` is a
  square box sized to its glyph, on the control corner, and widens for its remove button where
  it has one.
- `sign` — a selectable Chip that stands for a group: a plus for none of it, a minus for
  some, a tick for all, in a leading seat that is never empty. Its `modelValue` takes
  `"indeterminate"` for some, said as `aria-pressed="mixed"`. Only the owner of the group
  sets it, and a press on it emits `true`.
- `size: xs | sm | md | lg`, `tone`, and `surface` remain orthogonal visual axes.
  `xs` is the static micro-pill rung (4/2px pads, fixed 11px roman type); `md` is the
  default. On a coarse pointer an INTERACTIVE chip still takes the 44px touch floor
  whatever its rung, so `xs` is for the static pill.

An unplated glyph is ordinary DOM. Interactive icon-only chips need an accessible
name on their actual button. Use ToggleGroup or SegmentedTabs when the owner requires
exclusive selection or roving focus rather than coordinating independent chips by hand. An
option of more than one row, such as a picture over a name, is a ToggleGroup's tile
(`shape="cell"` on the group), whether one is chosen or several.

`chipVariants` is the recipe without the part. With `interactive: true` a control of your own
takes the Chip's hover and press; a chosen one writes `data-selectable` and `data-state="on"` for
the band.
