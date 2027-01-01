# Chip

The single chip family (`@mkbabb/glass-ui/chip`). Root semantics are explicit and
independent from geometry:

```vue
<Chip>Static label</Chip>
<Chip v-model="selected" mode="selectable">Filter</Chip>
<Chip :model-value="schools" mode="selectable" sign @update:model-value="setAll">Schools</Chip>
<Chip mode="action" @click="run">Run</Chip>
<Chip mode="removable" remove-label="Remove Fourier" @remove="remove">Fourier</Chip>
<Chip shape="icon"><Sparkles aria-hidden="true" /></Chip>
```

## Axes

- `mode: static | selectable | action | removable` — `static` is the noninteractive
  default; selectable uses Toggle and `aria-pressed`; action is a native button;
  removable is static content with one separately named remove button.
- `shape: rounded | pill | cell | icon` — geometry only. It never changes role, focus,
  state, or events. `rounded`, the default, takes the control corner
  (`--radius-control`); `pill` keeps `--radius-pill`, 16 px, round ends up to 32 px
  tall; `icon` is a square box sized to its glyph, on the control corner; `cell` is a
  column chip on the card corner (`--radius-card`).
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
exclusive selection or roving focus rather than coordinating independent chips by hand.
