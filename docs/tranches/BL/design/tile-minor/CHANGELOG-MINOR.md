## The library minor: ToggleGroup's tiles

Nothing here changes a page that doesn't ask for it, and nothing is removed or renamed. A
ToggleGroup with no `shape` draws the same pixels as in 11.4.0, at rest, on hover, with its
focus ring and when invalid.

### Added

- **A ToggleGroup of tiles: `<ToggleGroup shape="cell">`.** An option can hold more than one
  row, such as a name over its settings or a picture over a name. The tile brings a column of
  text, its padding (8 by 12px, 4 by 8 at `size="sm"`), the field corner, one height to a
  row, and an edge in the page's ink at 3:1. The chosen tile draws a 2px perimeter and a light
  fill, and nothing in it moves. The radio or toggle semantics, the roving tab stop and
  `v-model` are the group's own.

  | | an item in 11.4.0 | a tile |
  | --- | --- | --- |
  | corner | `--radius-control`, 6px | the field corner, 6px; 16px at most if you set rounder controls |
  | at rest | a plate with a faint edge | no plate; a 1px edge at 55% ink |
  | hover | the plate a step firmer | a 5% ink fill |
  | chosen | a 20% ink fill and a 55% rim | an 8% fill and a 2px perimeter at full ink |
  | chosen, under the pointer | a 24% ink fill | an 11% fill, the same perimeter |
  | invalid | a red edge | a red edge; the chosen one keeps its 2px of ink inside it |
  | disabled | half opacity | words and edge at full contrast, the edge dashed |
  | muted words inside | `--muted-foreground` | the firmer muted ink, so they hold 4.5:1 on the chosen fill, hovered or not |

- **`--selection-tone`** colours a chosen tile's perimeter and fill. Set it on the group or on
  one item. Glass darkens the colour in light and lightens it in dark so it reads at 3:1. A tile
  with no tone takes a `--toggle-tint` set there.
- **Every arrow key moves among tiles.** Left and Right go in order; Up and Down go to the
  nearest tile in the next row, across headings and wrappers. A tile that is hidden is passed over.
- **A label held to one line: `<ToggleGroup shape="line">`.** A label wider than its row ends in
  an ellipsis. With no `shape` it wraps, as in 11.4.0.
- **`--focus-ring-reach`** (4px) is how far a focus ring stands past its control. A ToggleGroup
  with a `shape` pads itself by it, so a scrolling box around the group cuts no ring.

### Fixed

- **A ToggleGroup's edge fades when the group turns invalid, and back.** It used to turn red in
  one frame. The colours are the same.
- **A Slider or a field standing among a ToggleGroup's items keeps its own keys.** Its arrow
  keys used to move the group's selection and take the focus.
- **After a keyed list of ToggleGroup items is reordered, the arrow keys, Home and End follow
  the new order**, also when the list sits in a component of yours or a TransitionGroup. They
  kept walking the old one.
