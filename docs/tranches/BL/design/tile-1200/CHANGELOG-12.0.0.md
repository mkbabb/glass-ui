## 12.0.0

### Options, tiles and strips

- **A strip that chooses a value is a radio group.** A `SegmentedTabs` with no panels is read
  out as a set of radio buttons, with each option's place in the set, and all four arrow keys
  move and choose. It was a group of pressed buttons. A strip whose options each name their
  panel in `controls` is a tablist, as before.
- **A chosen ToggleGroup item draws a 2px perimeter**, at 3:1 or more on the page and on a
  glass plate over any ground, in light and dark, in any tone. The fill under it is
  decoration, so a background of your own no longer has to say which item is chosen, and the
  perimeter fades in over a border of your own. `--selection-tone` colours
  an item of one line as well as a tile. Under more contrast the item keeps its size.
- **A chosen item inside a Tooltip or Popover trigger keeps its look.** The trigger's own
  state used to take it off.
- **A Card is never an option.** `selected` is removed, with the role, the tab stop and the
  fills it brought. A set where one is chosen is a ToggleGroup of tiles.
- **A Card keeps the `role` and `tabindex` you give it.** Glass dropped both.
- **The Chip's `shape="cell"` is removed.** A picture over a name is a tile.
- **A Chip's props are checked in a template.** They were typed as anything.
