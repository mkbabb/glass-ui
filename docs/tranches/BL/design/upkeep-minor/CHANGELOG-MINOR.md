## The library minor: upkeep

Nothing is removed or renamed. These looks change without a line of yours:

| | in 11.4.0 | now |
| --- | --- | --- |
| a selected part under forced colours (a tab, a Chip, a Card, a Button, a table row, a menu row, a toggle) | a 2px border, so the part grew by up to 4px and its words moved | a 2px edge inside the part's own box; no size changes |
| a checked Checkbox, Switch or radio button under forced colours | a square border round its 44px target | its filled face, and no square |
| the selected item of a ToggleGroup under forced colours | its word drawn on a plate of the page's colour, unreadable | its word on the filled item |
| a focused selected part under forced colours | a border and a ring 2px outside it | one double line, the edge and the ring together |
| a dialog or popover wearing `glass-top-layer` in Safari and Firefox | opened with no motion, over the browser's own backdrop | fades in as in Chrome, over glass's backdrop. It closes at once there, as before |
| a part given a class that sets a side it already sets (`p-4` on a part with `px-2`, `flex-1` on one with `shrink-0`) | both classes stayed, and the stylesheet's order chose | yours wins: `p-4`, `flex-1` |
| a part given an important class and then a plain one of the same family (`!px-2 px-4`) | the plain one replaced it: `px-4` | both stay, and the important one wins: `!px-2` |

### Added

- **`--focus-ring-offset`**, `2px`, beside `--focus-ring-width` and `--focus-ring-color`. The ring drawn
  by `.focus-ring` reads it. Set it on `:root` or on one part.

### Changed

- **A lazy part that hydrates and takes the theme as a prop is drawn anew on a dark page.** The theme turns as
  its parent mounts, and Vue throws away the server markup of a `defineAsyncComponent` part whose props
  change before its chunk is in. 11.4.0 kept the markup, and with it the server's light values. To keep the
  markup, call `useGlobalDark()` inside the lazy part, or pass the theme on once the part has mounted. The
  same goes for a value from `useBreakpoint` or `useReducedMotion`.

### Fixed

- **A page rendered on a server and hydrated keeps its attributes right.** The first render in the browser
  now repeats what the server drew, and the visitor's theme, pointer and motion setting land as each part
  mounts. In 11.4.0 a dark page kept `aria-pressed="false"` on its DarkModeToggle, and the Aurora's ground,
  the SegmentedTabs mark, the Timeline's fills, a Dialog and a Sheet could keep the server's class or style.
  `useGlobalDark`, `useReducedMotion` and `useBreakpoint` follow the same rule in your own components, so
  while one hydrates they give the server's answer: a hook that you register before `useReducedMotion()` in
  the same setup reads `false` under Reduce Motion, and one registered after reads `true`. Beside a slow
  awaited part in the same `<Suspense>`, they give it until that part is in.
- `useGlobalDark` can be called on a server. It wrote to `document` there and threw.
- A FourierField no longer calls `getPalette` on a server.
- **A class of yours that sets a whole family replaces the part's own classes for its sides.** The families:
  `p-*`, `m-*`, `gap-*`, `size-*`, `rounded-*`, `overflow-*`, `overscroll-*`, `scroll-m-*`, `scroll-p-*`,
  `border` and `border-*` by width and by a numbered colour, `inset-*`, `flex-1` and its kin, `translate-*`,
  `line-clamp-*`, and `text-lg/7` over `leading-*`. The other way round, `p-4 px-2`, both stay, as before.
- **An important class gives way only to a later important one**, in every family: `!px-2 px-4` and
  `!leading-6 leading-4` keep both, and `!px-2 !px-4` gives `!px-4`. The mark counts at either end, so
  `text-lg!` is read as a size and no longer drops a part's text colour.
- A part given `border-t` and `border-b` keeps both. The last used to drop the first.
- Left as they were: a size alone after a line height (`leading-6 text-lg`) keeps both, since Tailwind's own
  sheet lets `leading-6` win in either order. `border-spacing-*`, `touch-*`, `@container` and the
  `tabular-nums` family aren't merged, nor are colours by name (`border-primary`).
