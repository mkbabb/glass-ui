## 12.0.0 (scroll edges, the collapsing bar, the tab strip)

### Changed

- **A FadingScroll's two feathers stand still.** Each side that feathers now does so all the
  time, over room the port makes for it: the port pads itself by `--fade-scroll-width` (1rem)
  and reaches out of its place by as much. Content at rest at an end is whole and stands
  where it stood; content that has scrolled fades as it passes under. A port used to run an
  animation, or a scroll listener and a style write a frame where the browser has no scroll
  timelines. It runs nothing now, so every browser draws the same edge, and so does Reduce
  Motion. A strip that runs right to left feathers the ends it should: its first and last
  items were drawn faded at rest. A port with less padding than its feather is wide fades over
  that padding and no further, so nothing at rest is ever faded. A FadingScroll that is also a
  `card-scroll-host` keeps this feather.
- **`fadeStart` and `fadeEnd` keep their names and what a reader sees.** With one on, content
  fades at that end once it has scrolled past it. With one off, that end is a hard edge and
  the port takes no room there.
- **A FadingScroll's width, height and cap measure its content.** `max-h-80` is 80 of content
  with the feathers outside it. Where a port fills a plate from edge to edge, give it a margin
  of 0 on that side, and `box-sizing: border-box` if its size is 100% of the plate.
  `getBoundingClientRect()`, `clientWidth` and `clientHeight` take in the padding under the
  feathers, so script that brings an item to the port's edge leaves that room;
  `scrollIntoView()` does so by itself.
- **A Command's list and a Select's long list feather over their own inset**, 12 px and 4 px,
  so the first and last rows are whole at rest. A Command's list with padding of its own
  feathers over that padding, up to 12 px.
- **A bar that collapses on scroll turns once.** `useScrollChrome` sets `data-collapsed` on
  the bar when the scroll changes direction or reaches the top, and `.scroll-chrome` plays
  the change on one curve: the bar's scale, and a shadow that fades in. It used to follow the
  scroll and snap when the scroll stopped. The collapsed bar no longer dims or moves up, so its words keep
  their contrast. Under Reduce Motion the bar keeps its size and only the shadow fades, in
  120 ms.

### Removed

- **`useFadingScroll`**, `UseFadingScrollOptions` and `UseFadingScrollControls`, from
  `./fading-scroll`.
- **The SegmentedTabs drag.** A press or the arrow keys choose a tab. The `motion` prop, which
  only chose whether the drag ran, goes with it.
- **`useSelectionIndicator`** and its types, from `./motion-core`. `useSelectionGroup` stays.
- **`useScrollChrome`'s `velocityGate`, `snapMidpoint`, `collapseRangePx`, `scrollStopMs` and
  `respectReducedMotion`**, its `collapseT`, and the properties `--chrome-collapse-t`,
  `--chrome-rise-px` and `--chrome-fade-depth`.
- **`[data-scroll-reveal]`, `.scroll-cascade` and their variants**, with
  `--scroll-reveal-range-end`, `--scroll-cascade-rise`, `--scroll-cascade-range-end`,
  `--scroll-cascade-column-stagger` and `--ease-scroll-spring`. `v-latch` shows a unit as it
  arrives. `--scroll-reveal-rise` stays, as the latch's rise.
