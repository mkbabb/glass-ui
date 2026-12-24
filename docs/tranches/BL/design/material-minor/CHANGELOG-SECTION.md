### Glass and colour

Nothing is removed or renamed. These looks change without you doing anything:

- **Light glass is warm.** A plate in light is the theme's own `--card`, painted at the rung's
  alpha, where it was a dark ink at 6 to 22%. Over paper a card, a menu or a dock now reads as
  paper instead of a grey pane. `--glass-veil-ink` goes from `oklch(0.28 0.035 70)` to
  `var(--card)`, and `--glass-veil-base` from `0.14` to `0.972`. The rungs go from `.06`, `.10`,
  `.14`, `.18`, `.22` (wash, quiet, resting, floating, overlay) to `.892`, `.932`, `.972`, `.892`,
  `.932`. The dock goes from `.10` to `.892`, the crown from `.18` to `.892`, the chassis rung
  (`--glass-veil-chassis`) from `.06` to `.892`, a Sheet from `.22` to `.932`, and a Dialog from
  `.18` to solid. Blur radii are unchanged, and so are the dark rungs.
- **A base of your own.** A page that sets only a thin `--glass-veil-base` keeps the five rungs it
  had. One that raises it to `1` for solid glass has solid menus, popovers, hints and docks too, as
  before. The rungs are worked out at the page's root, so on one element set the rung it reads
  (`--glass-veil-resting` on a Card, say) and not the base.
- **A `.dark` section inside a light page is the dark page's glass**, and so is a `.dark` box in a
  shadow root. Both took the light page's alphas with the dark ink (`.14` on a Card, where a dark
  page has `.18`). They work the rungs out again on that element, so a rung you set at `:root` or
  on the shadow host (`--glass-veil-dock: .5`, say) no longer reaches them. Set it on the section
  too, `:root, .dark { --glass-veil-dock: .5 }`. A `--glass-veil-base` set only at the root never
  reached one, since `.dark` has its own.
- **Glass's own words on a light plate read 4.5:1 or more over any ground**: the page's ink, its
  quieter inks and the error red. A control's edge reads 3:1. On 11.4.0 the muted words fell as low
  as 1.3:1 over a saturated field. An accent of your own is yours to check.
- **The light card is one point lighter.** `--card` and `--popover` go from `hsl(30 85% 96%)` to
  `hsl(30 85% 97%)`.
- **A Select trigger and an Input are one field.** The trigger's fill goes from
  `var(--glass-plate-quiet)` to `var(--input-on-glass)`, read at the control, so an
  `--input-on-glass` you set on a panel reaches both. The trigger draws the Input's edge, and a
  ToggleGroup item stands on the same fill. `--control-surface-bg` still replaces it on the trigger
  and the item, on any element round them; glass no longer gives it a value at the root, so a rule
  of yours that reads it needs a fallback, `var(--control-surface-bg, var(--input-on-glass))`. The
  hover, `--control-surface-bg-hover`, is now the
  page's ink at 8%.
- **A control's edge is a little stronger.** `--ink-perimeter` goes from `0.48` to `0.55`.
- **Menus, popovers, hints and a Select's list are denser in dark**: the floating and overlay
  rungs, `.22` and `.26`, become `.77`, so glass's own words read over any ground. The error red is
  lighter there, `oklch(0.8 0.12 27.5)` where the page has `oklch(0.702 0.184 27.5)`, and
  `oklch(0.87 0.08 27.5)` on a highlighted row. A red of your own keeps its hue and is lifted to
  the same lightness. `--primary` is not lifted: glass's violet reads 3.8:1 in a dark popover over
  pure white, and 4.7:1 and up over black, tan and three saturated grounds.
- **A highlighted menu row is a warm amber tint at 12%**, in both themes. It was a grey bar in
  light and could hardly be seen in dark. A press under Reduce Motion takes 24%. The row's quieter
  words, a shortcut or an option's description, ease from `--muted-foreground` to
  `--muted-foreground-strong` while the row is highlighted, and to the row's own ink while it is
  pressed that way, so they read 4.5:1 there too. The list a phone raises from the foot of the
  screen goes from `.26` to `.77` in dark.
- **A dark card holds its words over a bright field.** Where a page sets `--glass-backdrop-luma`,
  the dark plate now stays at OKLab lightness 0.40 or under. It used to add 8% of ink and stop.
- **A primary Button in light is a tan plate**, one step under the secondary's cream. A fill of your
  own in `--glass-capsule-fill`, on the Button or on anything round it, still replaces it. A primary
  destructive Button takes 32% of the red in light and a secondary one 18%, where both took 18%.
- **Hovers and presses on glass Buttons step 12% and 24% toward the page's ink in light**, as they do
  by 8% and 16% in dark. `--button-hover-veil` still adds to a light plate's alpha on hover, and its
  default goes from `calc(var(--glass-veil-resting) * 1.1)` to `0`.
- **A pressed ToggleGroupItem keeps its fill in `background-color`**, 20% of the page's ink over the
  field fill and 24% hovered, so a `background-color` of yours replaces it as before. Inside a
  Popover or a dock in dark the fill is 15% and 19%, and its words are a shade lighter.
- **The two tier colours can be read as words in light.** `--tier-featured` goes from
  `oklch(0.841 0.173 84.2)` to `oklch(0.500 0.103 84.2)`, and `--tier-saved` from
  `oklch(0.676 0.176 252.3)` to `oklch(0.500 0.150 252.3)`.
- **Other plates that stand on the page are warm paper in light too**: a Table's container, a Metric
  cell, an Avatar with no photo, an empty slot and the search bar. Each keeps its edge.
- **Fills that borrowed a plate's colour are drawn in ink in light**, at about the weight they had:
  the SegmentedTabs track (8%), the dock's hover, active and press fills (12%, 16% and 18%), the
  configurator's chosen preset (12%), a Sheet's seams (8%) and the focus veil's dim (10%). The
  dock's chosen layer, `--dock-layer-switcher-active`, goes from `var(--glass-plate-floating)` to
  the page's ink at 16%. A MusicStaff's folio is its cream paper.
- **A checked Checkbox, Radio or Switch is one flat colour.** `--control-checked-bg` goes from
  `--primary` at 88% over the floating plate to `--primary` at 90%, in both themes.
- **Two colours of yours that are each a `color-mix()` can end the page in one test browser.** The
  WebKit that Playwright 1.61.0 and 1.61.1 install (build 2311) stops the page when it draws a mix
  whose two arms each hold a mix. Glass now makes two such mixes from your colours. A light plate
  mixes `--glass-veil-ink`, which is your `--card`, with `--card`, so a page whose light `--card` is
  a `color-mix()` stops there. A pressed ToggleGroupItem mixes your field fill with
  `--toggle-tint`, or with `--foreground` when no tint is set, so it stops when both are mixes. The
  later build we read (2370, Playwright 1.64.1) draws them all, as Chromium does. Move Playwright past
  1.61, or write one of the two as a plain colour: in light, a plain `--glass-veil-ink` is enough.
  No CSS of ours avoids it, since a registered colour that holds a mix stops that build too.

New:

- **`--toggle-tint`** on a ToggleGroupItem or its group colours an item while it is on: the fill,
  the rim and the words. The words keep the colour's hue and read 4.5:1 or more for any colour,
  hovered too, on the page and inside a Popover. Unset, a pressed item takes the page's ink, held to the same
  bounds (OKLCH lightness 0.36 at most in light, 0.90 at least in dark).
- **`--glass-bound`** (`0.892` in light, `0.77` in dark) is the least alpha at which glass's own
  words on a plate read over any ground. It rises with a base you set above it. Set
  `--glass-veil-tier: var(--glass-bound)` on glass of your own that carries text over a picture or
  a chart, and check any accent you write in.
- **`glassPowerSyncScript()` and `confirmGlassPower()`**, from `./dark`, paint glass as solid cards
  in a browser that has neither WebGL nor WebGPU, where each blur is drawn by the CPU. They do
  nothing until you add them. `GLASS_POWER_ATTRIBUTE` names the mark, `data-glass-power`. The mark
  does not reach a shadow root; `--glass-level: 0` on the page or the host does.
