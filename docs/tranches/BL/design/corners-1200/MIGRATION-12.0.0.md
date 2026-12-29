## 12.0.0

### Corners

Three tokens set every corner: `--radius-mark` (4 px, a small mark), `--radius-control`
(6 px, a thing you press or type in) and `--radius-surface` (10 px, a plate). A theme that
sets those three on its root reaches every control, mark and surface.

- **The names for one part's corner are removed.** Each held the value of a role, so read
  the role. A line that only set one of them can go, since setting the role does the same.

  | Removed | Read or set |
  |---|---|
  | `--radius-button`, `rounded-button` | `--radius-control`, `rounded-control` |
  | `--radius-tab`, `rounded-tab` | `--radius-control`, `rounded-control` |
  | `--radius-strip`, `rounded-strip` | `--radius-control`, `rounded-control` |
  | `--radius-bar`, `rounded-bar` | `--radius-control`, `rounded-control` |
  | `--radius-badge`, `rounded-badge` | `--radius-mark`, `rounded-mark` |
  | `--radius-panel`, `rounded-panel` | `--radius-surface`, `rounded-surface` |
  | `--radius-dialog`, `rounded-dialog` | `--radius-surface`, `rounded-surface` |

  A name with a fallback fails quietly: `var(--radius-panel, 0.75rem)` now paints 12 px.
  `--radius-card`, `--radius-media` and `--radius-field` stay.

- **`data-shape="bar"` is gone from `Button`, `ToggleGroupItem` and `SegmentedTabs`.** A
  control whose label wraps draws the control's corner, like any other. If you set
  `--radius-bar` to keep a wrapped button round, set the control's corner on it:

  ```diff
  - .button { --radius-bar: calc(var(--button-size) / 2); }
  + .button { --radius-control: var(--radius-stadium); }
  ```

  A vertical strip under that line is bounded at 16 px, as a field is.

- **`--radius` is removed.** It fed the surface corner, so a theme that set it sets
  `--radius-surface`. A rule that read it reads `var(--radius-surface)`.

- **Tailwind's radius and shadow sizes are Tailwind's again.** Glass had its own values
  under these names, and a site that loads glass's styles now gets Tailwind's:

  | Name | 11.x | 12.0.0 | To keep 11.x |
  |---|---|---|---|
  | `rounded` | 10 px | 4 px | `rounded-surface` |
  | `rounded-xs`, `--radius-xs` | 4 px | 2 px | `rounded-mark`, `--radius-mark` |
  | `rounded-lg`, `--radius-lg` | 10 px | 8 px | `rounded-surface`, `--radius-surface` |
  | `rounded-sm`, `-md`, `-xl`, `-2xl`, `-3xl` | 4, 6, 12, 16 and 24 px | the same | |
  | `--shadow-sm` | glass's | Tailwind's | `--glass-shadow-wash` |
  | `--shadow-md` | glass's | Tailwind's | `--glass-shadow-quiet` |
  | `--shadow-lg` | glass's | Tailwind's | `--glass-shadow-resting` |
  | `--shadow-xl` | glass's | Tailwind's | `--glass-shadow-floating` |
  | `--shadow-2xl` | glass's | Tailwind's | `--glass-shadow-overlay` |

  The classes `shadow-sm` to `shadow-2xl` paint what they painted. Glass's own shadows
  follow `--shadow-color`; Tailwind's do not. Tailwind writes a size's variable only where
  its build sees the size used, so a stylesheet outside that build that reads
  `--radius-md`, `-xl` or `-2xl` or a `--shadow-*` size finds nothing: read a role there.

  Setting one of these sizes no longer moves a glass part. `--shadow-md` on a `.switch` set
  its thumb's shadow; that line is `--glass-shadow-quiet` now.

- **`Card` takes `pad` in place of `corner`.** It set the padding only. The attribute is
  `data-pad="room"`, and the type `CardCorner` is `CardPad`.

  ```diff
  - <Card corner="room" tier="floating">
  + <Card pad="room" tier="floating">
  ```

### Chip

- **`Chip` takes booleans in place of `mode`.** `selectable`, `removable` and `action`; a
  Chip with none is static. `selectable` and `removable` go together: the label is the
  toggle and the remove button stands beside it. The `ChipMode` type is removed.

  ```diff
  - <Chip v-model="recent" mode="selectable">Recent</Chip>
  + <Chip v-model="recent" selectable>Recent</Chip>
  - <Chip mode="removable" remove-label="Remove 2024" @remove="drop">2024</Chip>
  + <Chip removable remove-label="Remove 2024" @remove="drop">2024</Chip>
  - <Chip mode="action" @click="more">3 more</Chip>
  + <Chip action @click="more">3 more</Chip>
  ```

  | In a stylesheet or a test | 12.0.0 |
  |---|---|
  | `[data-mode="selectable"]` | `[data-selectable]` |
  | `[data-mode="removable"]` | `[data-removable]` |
  | `[data-mode="action"]` | `[data-action]` |
  | `[data-mode="static"]` | `:not([data-selectable], [data-removable], [data-action])` |

  A site that draws the recipe on its own element (`chipVariants`) writes the new attribute
  there: `"data-mode": "selectable"` becomes `"data-selectable": ""`.

- **`@remove` comes after the Chip has faded**, about 0.12 s after the click. Take the item
  out of the list then, as before. Four things follow:

  - A list that plays a leave of its own keeps it with one rule, and the event then comes at
    once: `:where(.my-chip[data-leaving]) { opacity: 1; scale: none; }`. Write it outside any
    `@layer`, and keep the `:where()`: the attribute stays on the Chip while your leave plays,
    and a rule with any weight would hold the Chip at full opacity and stop your fade. Use it
    too where your own `transition` on the Chip names no `opacity`, or the Chip vanishes in
    one frame.
  - A handler reads `event.target`. `event.currentTarget` is null by the time it runs.
  - A test in a DOM that runs no transitions (happy-dom, jsdom) has the event after one
    `await nextTick()`. A test in a browser waits for it:
    `await expect.poll(() => drop.mock.calls.length).toBe(1)`.
  - A list is keyed by its items. Under an index key Vue gives the leaving Chip to the next
    item, which then stands unseen for a quarter of a second.

  A Chip still in its list a quarter of a second later comes back.

- **`shape="pill"` is removed from `Chip`.** Delete it for the control's corner. To keep
  round ends, set them on the Chip or on the row that holds it:

  ```css
  .filters { --radius-control: var(--radius-stadium); }
  ```

- **`--glass-fill-tinted` is declared on the Chip and the glass Badge alone.** It never took
  your tint on the root. Set `--glass-fill-tint` and `--glass-fill-strength`, as before.
