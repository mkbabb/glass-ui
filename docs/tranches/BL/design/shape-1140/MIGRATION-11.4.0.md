# The corners and surfaces lane's MIGRATION lines for 11.4.0

Theme tokens whose value or reader moves. Each row gives 11.3's value, 11.4.0's, and the
line that keeps 11.3's look at a site's root (an unlayered `:root` rule beats glass's theme
layer). Pixel values are at a 16 px root.

## Radius

| Token | 11.3 | 11.4.0 | To keep 11.3 |
|---|---|---|---|
| `--radius-mark` | (new) | `var(--radius-sm)`, 4 px | (new) |
| `--radius-surface` | (new) | `var(--radius)`, 10 px | (new) |
| `--radius-control` | `var(--radius-pill)`, 16 px | `var(--radius-md)`, 6 px | no one line: 11.3 drew the Button, the icon Button and a toggle item at half their height, which no token reached. `--radius-control: var(--radius-pill);` rounds every control to 16 px, a full pill only up to 32 px tall, and gives the fields their 16 px back |
| `--radius-button` | `var(--radius)`, 10 px | `var(--radius-control)`, 6 px | `--radius-button: var(--radius);` (the `rounded-button` utility only) |
| `--radius-field` | `var(--radius-2xl)`, 16 px | `var(--radius-control)`, 6 px | `--radius-field: var(--radius-2xl);` |
| `--radius-tab` | `var(--radius-pill)`, 16 px | `var(--radius-control)`, 6 px | `--radius-tab: var(--radius-pill);` |
| `--radius-badge` | `var(--radius-pill)`, a stadium | `var(--radius-mark)`, 4 px | `--radius-badge: var(--radius-pill);` |
| `--radius-bar` | `var(--radius-panel)`, 12 px | `var(--radius-control)`, 6 px | `--radius-bar: var(--radius-xl);` (the name leaves in 12.0.0) |
| `--radius-strip` | `0.75rem`, 12 px | `var(--radius-control)`, 6 px | `--radius-strip: 0.75rem;` (the name leaves in 12.0.0) |
| `--radius-card` | `var(--radius-2xl)`, 16 px | `var(--radius-surface)`, 10 px | `--radius-card: var(--radius-2xl);` |
| `--radius-dialog` | `var(--radius-card)`, 16 px | `var(--radius-card)`, 10 px | follows `--radius-card` |
| `--radius-panel` | `var(--radius-xl)`, 12 px | `var(--radius-surface)`, 10 px | `--radius-panel: var(--radius-xl);` |
| `--radius-media` | `var(--radius)`, 10 px | `var(--radius-surface)`, 10 px | no change in value |
| `--radius-floor` | `var(--radius-xs)`, 4 px | `var(--radius-mark)`, 4 px | no change in value |
| `--radius-dock`, `--radius-dock-card`, `--radius-pill`, `--radius-circle`, `--radius-stadium` | | unchanged | |

- **Dialog, Sheet and a room Card read `--radius-surface`**, where they read `--radius-3xl` (24 px). A site that set `--radius-3xl` to round them sets `--radius-surface` (which also moves every other surface), or the plate's own `border-radius`.
- **A menu row (`.interactive-item`)** reads `min(var(--radius-control), max(var(--radius-floor), var(--radius-ctx) - var(--radius-inset)))`, where it read `--radius-lg` (10 px): 4 px in a menu and in the Command's list, the control corner where no plate publishes a relay. The Command (`.command`) now publishes `--radius-ctx` (`var(--radius-card)`) and `--radius-inset` (`var(--overlay-pad)`). An unlayered `.interactive-item { border-radius: var(--radius-lg); }` keeps 11.3's row.
- **A pill dock's scrolled edge and a rounded dock's rest** read `--radius-card` as before, so they follow its new 10 px; `--radius-card: var(--radius-2xl)` on the dock keeps 16 there.
- **The Chip's default shape** is `rounded` (the control corner), where it was the pill. `shape="pill"` (or `chipVariants({ shape: "pill" })`) keeps 11.3's chip, `--radius-pill` (16 px).

## Shadow

| Token | 11.3 | 11.4.0 | To keep 11.3 |
|---|---|---|---|
| `--shadow-card` | `var(--shadow-md)`, one outer layer of three in the Card's cast, and `.glass-card`'s shadow | `var(--glass-shadow-resting)`, read by the Card through `--card-cast-rung`, and `.glass-card`'s shadow | none for the Card: the old cast had three outer layers; `--shadow-card` now sets the one drawn. `--shadow-card: var(--shadow-md);` keeps `.glass-card`'s |
| `--card-cast-rung` | `var(--glass-shadow-resting)`, one outer layer of three in the Card's cast | `var(--shadow-card)`, the Card's one outer layer | a rule that sets it on a Card works as before, and is now the Card's whole shadow |
| `--card-focus-shadow` (`.glass-card`) | `var(--shadow-card)` at rest, `var(--shadow-md)` with keyboard focus inside (the same paint in 11.3) | `var(--shadow-card)` in both | `.x:has(:focus-visible) { --card-focus-shadow: …; }` on a site's own rule lifts on focus |
| `--glass-shadow-floating` | `var(--shadow-xl)` and a 0.5 px ring | `var(--shadow-xl)` | |
| `--glass-shadow-overlay` | `var(--shadow-2xl)` and a 0.5 px ring | `var(--shadow-2xl)` | |
| `--glass-under-shadow-quiet`, `-default`, `-vivid` | drawn under the quiet, resting and floating tiers and the Card | no longer drawn there (the liquid fill still reads them) | set `--glass-shadow-<tier>` to shape a tier's shadow |

## Ink

| Token | 11.3 | 11.4.0 | To keep 11.3 |
|---|---|---|---|
| `--ink-perimeter` | `0.48` everywhere | `0.48` on the page; `0.55` inside `[data-seats]` and a GlassDock, where 0.48 reads under 3:1 against a light glass plate | `[data-seats], .glass-dock { --ink-perimeter: 0.48; }` |

## New attributes

- `data-glass="opaque"` on `<html>`: every glass surface draws as under Reduce Transparency, and no glass surface outside a dock keeps a backdrop filter at rest, the deep rung and the veil included; a dissolving Toast's exit and a `dialog.glass-top-layer`'s `::backdrop` keep theirs, as under Reduce Transparency. Elsewhere it does nothing.
- `data-seats` on a plate: the glass controls inside it draw no plate of their own. The Popover's content carries it; a GlassDock is seated by its own class until the dock redesign gives it the attribute.
