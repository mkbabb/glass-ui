## 11.4.0

A minor: nothing is removed or renamed, and no step below is needed to build. Each line is
a default that moved, with the line that keeps 11.3's. A line set on an unlayered `:root`
rule beats glass's theme layer. Pixel values are at a 16 px root.

### Dependencies

- **`@mkbabb/keyframes.js` 6.6.1 or later.** Glass's settle player samples its springs with
  it. A site that pins keyframes.js lower bumps it first; 6.6.1 brings
  `@mkbabb/value.js` 4.3.0.
- **`@mkbabb/fourier` ^0.2.0** is a new dependency of glass, kept external in its build. A
  site that mounts `FourierField` bundles it; one that does not, does not.

### Corners

| Token | 11.3 | 11.4.0 | To keep 11.3 |
|---|---|---|---|
| `--radius-mark` | (new) | `var(--radius-sm)`, 4 px | (new) |
| `--radius-surface` | (new) | `var(--radius)`, 10 px | (new) |
| `--radius-control` | `var(--radius-pill)`, 16 px | `var(--radius-md)`, 6 px | `--radius-control: var(--radius-stadium);` brings back the round-ended Buttons, icon Buttons, toggle items, touch Buttons and the Dialog's close button, and keeps every field at 16 px (the parts below still differ) |
| `--radius-button` | `var(--radius)`, 10 px | `var(--radius-control)`, 6 px | `--radius-button: var(--radius);` (the `rounded-button` utility only) |
| `--radius-field` | `var(--radius-2xl)`, 16 px | `min(var(--radius-control), var(--radius-pill))`, 6 px | `--radius-field: var(--radius-2xl);` (no glass field reads it now; it is the field corner for a field of your own) |
| `--radius-tab` | `var(--radius-pill)`, 16 px | `var(--radius-control)`, 6 px | `--radius-tab: var(--radius-pill);` |
| `--radius-badge` | `var(--radius-pill)`, a stadium | `var(--radius-mark)`, 4 px | `--radius-badge: var(--radius-pill);` |
| `--radius-bar` | `var(--radius-panel)`, 12 px | `min(var(--radius-control), var(--radius-xl))`, 6 px | `--radius-bar: var(--radius-xl);`; under the stadium line it is 12 px already (the name leaves in 12.0.0) |
| `--radius-strip` | `0.75rem`, 12 px | `min(var(--radius-control), var(--radius-xl))`, 6 px | `--radius-strip: 0.75rem;`; under the stadium line it is 12 px already (the name leaves in 12.0.0) |
| `--radius-card` | `var(--radius-2xl)`, 16 px | `var(--radius-surface)`, 10 px | `--radius-card: var(--radius-2xl);` |
| `--radius-dialog` | `var(--radius-card)`, 16 px | `var(--radius-card)`, 10 px | follows `--radius-card`; no part reads it |
| `--radius-panel` | `var(--radius-xl)`, 12 px | `var(--radius-surface)`, 10 px | `--radius-panel: var(--radius-xl);` |
| `--radius-media` | `var(--radius)`, 10 px | `var(--radius-surface)`, 10 px | no change in value |
| `--radius-floor` | `var(--radius-xs)`, 4 px | `var(--radius-mark)`, 4 px | no change in value |
| `--radius-dock`, `--radius-dock-card`, `--radius-pill`, `--radius-circle`, `--radius-stadium` | | unchanged | |

- **The parts the stadium line leaves different from 11.3.** Under
  `--radius-control: var(--radius-stadium);` a Button, toggle item or SegmentedTabs past
  its rung (a wrapped label, a tall box, or one wider than 20rem) and a vertical strip keep
  12 px, as 11.3 drew them, since their corners are bounded at `--radius-xl`. Each of these
  takes a corner 11.3 did not draw; the line after each gives 11.3's back.
  - A Badge reads `--radius-mark`, 4 px, where 11.3 drew a stadium:
    `--radius-badge: var(--radius-pill);`.
  - A menu row and a Select's option stay inside their plate, 4 px in a menu and 6 px in a
    Select's list, where 11.3 drew 10 px:
    `.interactive-item { border-radius: var(--radius-lg); }`.
  - `.glass-well` takes round ends, where 11.3 drew 6 px:
    `.glass-well { border-radius: var(--radius-md); }`.
  - A DataTable's sort button takes round ends, where 11.3 drew 4 px:
    `.data-table-sort { border-radius: var(--radius-xs); }`.
  - A Toast's action button (`rounded-button`) takes round ends, where 11.3 drew 10 px:
    `--radius-button: var(--radius);`.
- **Fields.** The Input, the Textarea, the NumberField, the Select trigger, the Command's
  field, `.input-pill` and `.input-bar` read `min(var(--radius-control), var(--radius-pill))`
  at their element. A Textarea read `--radius-field` in 11.3; it now reads the one name an
  Input reads, so a `--radius-field` set for the Textarea alone reaches no glass field. Set
  `--radius-control` on the part of the page, or the Textarea's own `border-radius`.
- **Dialog, Sheet and a room Card read `--radius-surface`**, where they read
  `--radius-3xl` (24 px). A site that set `--radius-3xl` to round them sets
  `--radius-surface` (which also moves every other surface), or the plate's own
  `border-radius`.
- **A menu row (`.interactive-item`)** reads
  `min(var(--radius-control), max(var(--radius-floor), var(--radius-ctx) - var(--radius-inset)))`,
  where it read `--radius-lg` (10 px): 4 px in a menu and in the Command's list, the control
  corner where no plate publishes a relay. A Select's option reads the same against its
  list's corner and 4 px inset. The Command (`.command`) publishes `--radius-ctx`
  (`var(--radius-card)`) and `--radius-inset` (`var(--overlay-pad)`), and a Select's list
  `--radius-ctx` (`var(--radius-card)`) and `--radius-inset` (4 px). An unlayered
  `.interactive-item { border-radius: var(--radius-lg); }` keeps 11.3's row.
- **A pill dock's scrolled edge and a rounded dock's rest** read `--radius-card` as before,
  so they follow its new 10 px; `--radius-card: var(--radius-2xl)` on the dock keeps 16
  there.
- **The Chip's default shape** is `rounded` (the control corner), where it was the pill.
  `shape="pill"` (or `chipVariants({ shape: "pill" })`) keeps 11.3's chip, `--radius-pill`
  (16 px).

### Shadow

| Token | 11.3 | 11.4.0 | To keep 11.3 |
|---|---|---|---|
| `--shadow-card` | `var(--shadow-md)`, one outer layer of three in the Card's cast, and `.glass-card`'s shadow | `var(--glass-shadow-resting)`, read by the Card through `--card-cast-rung`, and `.glass-card`'s shadow | none for the Card: the old cast had three outer layers; `--shadow-card` now sets the one drawn. `--shadow-card: var(--shadow-md);` keeps `.glass-card`'s |
| `--card-cast-rung` | `var(--glass-shadow-resting)`, one outer layer of three in the Card's cast | `var(--shadow-card)`, the Card's one outer layer | a rule that sets it on a Card works as before, and is now the Card's whole shadow |
| `--card-focus-shadow` (`.glass-card`) | `var(--shadow-card)` at rest, `var(--shadow-md)` with keyboard focus inside (the same paint in 11.3) | `var(--shadow-card)` in both | `.x:has(:focus-visible) { --card-focus-shadow: …; }` on a site's own rule lifts on focus |
| `--glass-shadow-floating` | `var(--shadow-xl)` and a 0.5 px ring | `var(--shadow-xl)` | |
| `--glass-shadow-overlay` | `var(--shadow-2xl)` and a 0.5 px ring | `var(--shadow-2xl)` | |
| `--glass-under-shadow-quiet`, `-default`, `-vivid` | drawn under the quiet, resting and floating tiers and the Card | no longer drawn there (the liquid fill still reads them) | set `--glass-shadow-<tier>` to shape a tier's shadow |

### Ink

| Token | 11.3 | 11.4.0 | To keep 11.3 |
|---|---|---|---|
| `--ink-perimeter` | `0.48` everywhere | `0.48` on the page; `0.55` inside `[data-seats]` and a GlassDock, where 0.48 reads under 3:1 against a light glass plate | `[data-seats], .glass-dock { --ink-perimeter: 0.48; }` |

### New attributes

- `data-glass="opaque"` on `<html>`: every glass surface draws as under Reduce
  Transparency, and no glass surface outside a dock keeps a backdrop filter at rest, the
  deep rung and the veil included; a dissolving Toast's exit and a
  `dialog.glass-top-layer`'s `::backdrop` keep theirs, as under Reduce Transparency. A flip
  at run time eases over 200 ms, but for the two small steps the CHANGELOG names. glass
  sets `transition` on `<html>` (zero weight, in `components`) for `--glass-level` and
  `--glass-grain-opacity`; a `transition` of your own on `<html>` replaces it, so list
  those two in yours to keep the ease. `--glass-grain-opacity` is now a registered
  `<number>`: a value that is not a plain number (`3%`) falls back to 0.025. Elsewhere the
  attribute does nothing.
- `data-seats` on a plate: the glass controls inside it draw no plate of their own. The
  Popover's content carries it; a GlassDock is seated by its own class until the dock
  redesign gives it the attribute.
- `data-latch` and `data-latch-from` on a `v-latch` unit, and `data-latch-live` on one that
  is out while your own `pointer-events: auto` keeps it live. An element of your own that
  carries `data-latch="out"` for another purpose is hidden by glass's sheet; rename yours.

### Hints and strips

- **A hint opens after 300 ms** (700 in 11.3): `<TooltipProvider :delay-duration="700">`
  keeps 11.3's.
- **A hint takes no pointer** unless it reaches its height limit or covers another hint's
  trigger. A hint that holds a link or a button for the pointer to reach moves to a
  Popover.
- **A SegmentedTabs strip's tabs sit in `.segmented-tabs__port`.** A rule that selects a
  tab or the indicator as a direct child of `.segmented-tabs`
  (`.segmented-tabs > .segmented-tab`) no longer matches; select them as descendants
  (`.segmented-tabs .segmented-tab`). `--fade-scroll-width: 0` keeps the hard edge.

### Motion

- **`--ease-cartoon-punch` is read nowhere in glass.** It stays declared for your own lines;
  12.0.0 removes it.
- **Under Reduce Motion glass no longer sets every transition to zero.** A transition your
  own stylesheet sets keeps its clock there, so a move you want stopped under Reduce Motion
  needs a `motion-reduce:` rule of your own. A fade you time on a `--spring-*-duration` now
  lands at once there; time it on `--duration-normal` or a `--spring-*-exit-duration` to
  keep it.
- **An entrance rides `bloom`.** `useSpringMount` with no row named rides `bloom` (it rode
  `panel`); name `panel` to keep the overshoot.

### Slider

- **A single value draws no knob**: `knob` draws one.
- **A slider in use floats and grows**: `:expand="false"` keeps it at its resting size.
- **`loupe` does nothing** and is deprecated; the name goes in 12.0.0. Remove it.
- **A rule that sets `transition` on `.slider-thumb` or `.slider-range`** replaces the
  Slider's list for that part: add `translate var(--slider-step-duration)
  var(--slider-step-curve)` to it, or drop the rule. Entries for `left` or `right` reach
  nothing.
- **A test that presses a thumb by its role** (`getByRole("slider")`) waits on the
  slider's own box, since the floating track takes no pointer; press by coordinates.

### Touch, Carousel and Select

- **`--ui-coarse-scale` is 1.25** (1.5 in 11.3): `:root { --ui-coarse-scale: 1.5; }` keeps
  11.3's size.
- **`CarouselContext` gains `moving`.** A page that builds the context object itself adds
  the field.
- **A Select of seven options or fewer opens at its trigger on a phone**, where it rose as
  a sheet. There is no switch in 11.4.0.

