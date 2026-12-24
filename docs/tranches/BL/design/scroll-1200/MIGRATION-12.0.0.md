## 12.0.0

### Scroll edges, the collapsing bar and the tab strip

- **`useFadingScroll` is removed from `@mkbabb/glass-ui/fading-scroll`**, with
  `UseFadingScrollOptions` and `UseFadingScrollControls`. The feather needs no script. Use
  `<FadingScroll>`, or put its classes and attributes on the element:

  ```html
  <!-- before: useFadingScroll(el, { axis: "x" }) on this element -->
  <ul class="fading-scroll fading-scroll--x" data-fade-start data-fade-end>…</ul>
  ```

  Nothing writes `--fade-start` and `--fade-end` as a port scrolls. A script or test that read
  them to learn whether content is hidden reads `scrollLeft` and `scrollWidth`, or
  `scrollTop` and `scrollHeight`.

- **`<FadingScroll>` makes room for its feather.** On each side that feathers the port has a
  padding of `--fade-scroll-width` and a margin of minus as much. `fadeStart` and `fadeEnd`
  mean what they meant to a reader: content fades at that end once it has scrolled past it,
  and is whole at rest. `false` now also gives up the room on that side. In a padded card, or
  a column whose `gap` is at least the feather, change nothing. Otherwise:

  | Where your port | Write |
  |---|---|
  | fills a plate to its edge, or has a neighbour closer than the feather | `margin-inline: 0` on an `x` port, `margin-block: 0` on a `y` port. Its content rests one feather further in |
  | has a height or width of 100% (`h-full`, `w-full`) on the axis it scrolls, in a plate that clips | that margin of 0 and `box-sizing: border-box`; without both, the plate cuts the feather off |
  | stands in a plate that clips closer than the feather is wide, such as a `ConfiguratorLayer`'s body (8 px) | `--fade-scroll-width` on the port, set to that room: `0.5rem` |
  | sets padding of its own on the axis it scrolls | that padding on the content; or keep it at `--fade-scroll-width` or more, with the margin at 0. Over less, the feather stops where the padding does |
  | holds a block whose text or columns run past its own box (a `<pre>`, a formula, a grid) | `width: max-content; min-width: 100%` on that block |
  | sits under a sticky header inside the port | `:fade-start="false"` |
  | has its height or cap written by a script from `clientHeight` or `offsetHeight` | `box-sizing: border-box` on the port |
  | takes a margin of your own on the axis it scrolls, or stands in a `space-y-*` or `space-x-*` column, which sets one | `gap` in place of `space-y-*`, or a plain `<div>` around the port. For a margin of 1rem on the port alone, `calc(1rem - var(--fade-scroll-width))`. As it is, the content moves by a feather and what follows by two |
  | has a set size and padding or a border on the other axis: `w-full px-4` on a `y` port, a height with block padding on an `x` port | delete the `w-full`; or `box-sizing: border-box`, and then a size or cap on the axis it scrolls counts the feathers too. As it is, the port is larger by that padding |
  | is measured by script for what is in clear view, with `getBoundingClientRect()`, `clientWidth` or `clientHeight` | the box less the port's padding, on each side. `scrollIntoView()` needs nothing: the port sets `scroll-padding` |

  ```diff
    const port = el.getBoundingClientRect();
  - const start = port.left, end = port.right, clear = el.clientWidth;
  + const { paddingLeft, paddingRight } = getComputedStyle(el);
  + const start = port.left + parseFloat(paddingLeft);
  + const end = port.right - parseFloat(paddingRight), clear = end - start;
  ```

  A **`CommandList`** has the same feather, 12 px wide, over its own 12 px of padding. If you
  set the list's padding, nothing breaks: its rows are whole at rest, and it fades over the
  padding you gave, up to 12 px. For the full feather keep 12 px above and below the rows. With
  no padding the list has a hard edge.

- **`useScrollChrome` changes state once per change of scroll direction.** It sets
  `data-collapsed` on `chromeRef`, and `.scroll-chrome` plays the change. Reaching the top counts as a turn up, so the
  bar collapses again only once the scroll has gone down `flipDeltaPx` from there.

  | Before | Now |
  |---|---|
  | `velocityGate`, `snapMidpoint`, `collapseRangePx`, `scrollStopMs` | delete the option: direction alone decides, after `flipDeltaPx` (8 px) |
  | `respectReducedMotion` | delete the option: the stylesheet answers Reduce Motion |
  | `collapseT` | `collapsed`, a boolean |
  | `var(--chrome-collapse-t)` in your CSS | a rule on `[data-collapsed]`, with a transition |
  | `.scroll-chrome--native` | `useScrollChrome` with `collapseOnScroll: true` |
  | `--chrome-rise-px`, `--chrome-fade-depth` | delete them. For a bar that also dims, write `.scroll-chrome[data-collapsed] { opacity: … }` and check its text's contrast |

  The bar's shadow is drawn on its `::after`; a bar with an `::after` of its own moves it to
  another element. `styles/scroll-chrome.css` keeps its path.

- **`SegmentedTabs` no longer follows a drag**; a press or the arrow keys choose. Delete its
  `motion` prop.

- **`useSelectionIndicator` is removed from `@mkbabb/glass-ui/motion-core`**, with
  `UseSelectionIndicatorParams` and `UseSelectionIndicatorReturn`. Use `useSelectionGroup`,
  which places the mark as part of the group. `SelectionOption` stays.

- **`[data-scroll-reveal]` and `.scroll-cascade` are removed.** Put `v-latch` on each unit that
  should appear as it arrives:

  ```vue
  <script setup lang="ts">
  import { vLatch } from "@mkbabb/glass-ui/motion-core";
  </script>

  <!-- before: <div data-scroll-reveal><Row /><Row /></div>, or class="scroll-cascade" -->
  <div><Row v-latch /><Row v-latch /></div>
  ```

  | Removed | Now |
  |---|---|
  | `.scroll-reveal--inline`, `.scroll-cascade--inline`, `.scroll-cascade--columns` | `v-latch` on each unit |
  | `--scroll-cascade-rise` | `--scroll-reveal-rise` (6 px), the latch's rise |
  | `--scroll-reveal-range-end`, `--scroll-cascade-range-end`, `--scroll-cascade-column-stagger` | delete them |
  | `--ease-scroll-spring` | `--spring-world`, the curve it named |
