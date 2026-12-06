# 11.2.1 changelog lines, from the controls lane

One line per row, in landing order.

- DarkModeToggle keeps the pointer, key and blur handlers a wrapper sets on it (a `TooltipTrigger as-child`, say): they run first, then the toggle's press, where before the press overwrote them.
- A Slider takes a value from the main button only. A right or middle press on it, or a Control-click on a Mac, no longer moves the value, and in WebKit no longer leaves a slide running that never ends.
- `useDragVelocity`'s header describes what reads its two variables today: the Slider's loupe reads `--flex-vel`, and `--atom-drag-v` is left for sites.
- A static Chip passes a `role` that claims no control, so a status chip can carry `role="status"`. A role that names a control (`button`, `checkbox`, `combobox`, `tab` and the like) is still dropped.
- A Button's press is a uniform shrink, the same on both axes, written by script alone: the stylesheet's `scale` leg no longer chases the spring during a press and trails the release. A press starts from the scale the Button is drawn at, so a site's own `scale` on it (a hover's, say) shrinks with the press and eases back after, where before the press cut it.
- A Timeline mark's hover swell and fill ease in and out on the control clock, where they changed in one frame. Under Reduce Motion the mark keeps its size and its fill still fades.
- A draggable SegmentedTabs pill, and the indicator of DockLayerGroup's layer switcher, follow the hand one to one while held. On release the pill stays where it lands until the model selects that tab, then rests there with no glide back from the old one; an owner that writes the model late still sees no jump, and one that declines the choice gets the pill back on the spring.
- A mouse click on a tab of DockLayerGroup's layer switcher selects that tab, where with motion on it selected nothing (a finger's tap already did), and the switcher's indicator no longer vanishes after such a click or a small nudge.
- A SegmentedTabs or layer-switcher drag ended by `pointercancel` returns the pill to the tab it started on and selects nothing. A dragged pill stays in its strip, with a 4 px give at either end.
- A choice made while a flung SegmentedTabs pill is still flying (a click on another tab, or the model written by script) wins: the pill goes to that tab and the fling selects nothing, where before the fling then selected its own tab over that choice.
- A drag or a double press that starts on GlassDock or on a SegmentedTabs strip, its padding included, selects no text. A field inside the dock keeps its own selection.
- A SortableList drop lands each row in its new slot, in its own list or in another list of the same group; the rows below the drop no longer jump a further row and glide back.
- Input's `enterkeyhint` type holds under every Vue 3.5 release the peer range allows, where before it failed the type check under Vue 3.5.24 and earlier.
- On a screen that both hovers and takes touch, a finger's tap on a Slider leaves no hover paint on it; the hover returns once a mouse or pen moves over it.
- A primary or secondary Button whose host gives it its own fill through `--glass-capsule-fill` answers a hover in light, its fill stepping 8 % toward the foreground as it does in dark.
- A bare `<SortableHandle />` shows a vertical grip. A glyph slotted into it takes the grip's place.
- The sidebar's hierarchy type no longer names a demo path that was removed.
- Timeline's detail pane fades out under the next one when the current mark changes, and InfiniteScroll's end line fades in. Under Reduce Motion the two panes cross-fade in place over 150 ms, where the new one cut in.
- A Timeline whose progress falls drains its fill with the travelling front, where the span cut back in one frame.
- PagerDots' window slide carries each dot on from where it is drawn, in the direction the window moves, and a hop made while the last one still travels no longer stalls or jumps the dots.
- A HandMark under an ancestor's `scale` draws as long as its words, where it drew short by the ancestor's scale.
- A block slotted into InfiniteScroll's `loading` slot (a site's skeleton rows) takes the list's full width and sits where the page it stands for lands, so the rows that replace it land on it. Before, the loading row shrank it to its narrowest width, centred it and padded it 16 px above and below. The default ring is centred and spaced as before.
