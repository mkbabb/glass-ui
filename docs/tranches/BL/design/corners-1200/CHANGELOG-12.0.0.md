## 12.0.0 (corners and the Chip)

### Changed

- **A theme sets three corners and is done.** `--radius-mark`, `--radius-control` and
  `--radius-surface` hold their own values and reach every mark, control and plate, the
  toast's button and the Configurator among them.
- **A control whose label wraps keeps the control's corner**, and with
  `--radius-control: var(--radius-stadium)` it has round ends like the rest. It used to take
  a 12 px corner once its box grew tall or wide, so one button could look different on two
  visits. Nothing measures the box now.
- **`rounded` is 4 px, `rounded-lg` 8 px and `rounded-xs` 2 px**, as Tailwind has them. Glass
  drew 10, 10 and 4. `--shadow-sm` to `--shadow-2xl` are Tailwind's too.
- **`Chip` says what it does with booleans**: `selectable`, `removable`, `action`. One Chip
  can now be both selected and removed, as two buttons side by side with one ring round the
  whole Chip when its label has focus. More contrast and forced colours mark it once too.
- **A removed Chip fades out before it tells you.** It fades and shrinks a little, then
  `@remove` fires, so a list that drops it drops nothing you can see. Under Reduce Motion it
  fades in place. A Chip your list keeps comes back.
- **An icon Chip with a remove button is wide enough for both**, and its glyph is the size it
  is on any other icon Chip. It was squeezed to nothing on a touch screen, and kept its file's
  own size elsewhere. A cell Chip's remove button stands under its label there, where
  it used to lie over it.
- **`Card`'s `corner="room"` is `pad="room"`.** It has set only the padding since 11.4.0, and
  the look is the same.

### Removed

- `--radius`, `--radius-button`, `--radius-tab`, `--radius-badge`, `--radius-dialog`,
  `--radius-bar`, `--radius-strip` and `--radius-panel`, with their `rounded-*` classes.
- `data-shape="bar"` on `Button`, `ToggleGroupItem` and `SegmentedTabs`.
- `Chip`'s `mode`, its `shape="pill"`, `data-mode` on a Chip, and the types `ChipMode` and
  `CardCorner`.

MIGRATION.md has the line to write for each.
