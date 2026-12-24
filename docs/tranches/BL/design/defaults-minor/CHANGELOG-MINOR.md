# The library minor's CHANGELOG section: engagement, weight and defaults

To merge under the minor's own heading. Nothing here is removed or renamed.

These defaults change how a page looks or moves without you doing anything:

- titles, headings and group labels are regular weight, and Metric speaks in one voice;
- a mounted surface fades in with one short rise;
- a `lateral` route crossing always comes in from a side and ends on one clock;
- a good, waiting or active StatusDot is quiet;
- a held NumberField grows by 6 % on its height;
- EasingPicker draws one curve, and each preset beside its name;
- a ToggleGroup item that is off has darker words in light and lighter ones in dark.

### Weight

- **Titles, headings and group labels are weight 400.** Size tells a title from its text. A form
  field's `Label`, a tab and a table's column head stay at 500.

  | what | 11.4.0 | now |
  | --- | --- | --- |
  | `--font-display-weight`, `--type-weight-display` | 600 | 400 |
  | `--type-weight-heading`, `--type-weight-title` | 700 | 400 |
  | `text-subheading`, a Card's title, a disclosure's trigger, a DataTable card's title, a menu's and a Select's group label, an Alert's title, a Toast's title | 600 | 400 |
  | `--configurator-section-weight` | 600 | 400 |
  | a primary Button | 600 | 500 |
  | a Badge, an Avatar's initials | 600 | 500 |

  The four tokens still set each weight, and `--font-display-weight: 600` brings the display
  weight back. A Toast's title takes the body size (it was the small one), and a Select's group
  label takes the muted ink a menu's has.
- **Metric has one voice.** The label is sentence case at 400 with no tracking (it was
  capitals at 550, tracked). The value is the text face at 400 with tabular figures (it was
  Fira Code at 650), and the unit and the delta share the face. The unit sits 0.3em after the
  value whatever its length: a value no longer holds a width of `3ch`, except while it loads.

### Motion

- **`.liquid-enter` is a fade and a rise of 0.5rem.** It no longer starts 6 % wide, 5.5 %
  short and under a 4px blur. `--lq-stretch-x`, `--lq-stretch-y` and `--lq-enter-blur` rest at
  1, 1 and 0px, and a value of yours still paints. The native popover and dialog recipe and
  `--enter-overlay-blur` (6px) and `--enter-menu-blur` (2px) rest at 0px too, and the
  `metric-swap` transition and `dock-in` no longer scale. Under Reduce Motion `dock-in` fades for
  150 ms where it used to cut.
- **A `lateral` crossing comes in from a side.** `--route-direction: -1` comes from the inline
  start. `1`, `0` and an unset direction come from the inline end; 0 and unset used to swap in
  place. A right-to-left page mirrors both. With
  `routeTransition` the window's box no longer travels between two sizes, so a crossing between
  a short page and a tall one no longer arrives from a corner.
- **One page clock.** `--route-page-clock` (370 ms) is the crossing's length and
  `--route-page-exit-clock` (222 ms) is the leaving card's. A site that carries a part of its
  own across reads them, so everything ends together. `--route-lateral-clock` goes from 210 to
  370 ms and `--route-lateral-spring` to the entrance curve, and the arriving card keeps its
  own size (`--route-card-enter-scale` was 0.98).
- **A crossing you run yourself keeps the travelling box.** `routeTransition` tells the sheet
  where the old card stood, so its box can stand still. A site that names `gl-route-window` in
  its own CSS and starts the browser's view transition gets the new side and clock, and its box
  still travels from the old card's size and place to the new one's, now over 370 ms.
- **New: `page` on `routeTransition`.** `routeTransition({ nav: "lateral", page: true })` with
  no `source` slides the page itself. Without it such a crossing still cuts.
- **A second crossing keeps its slide.** `routeTransition` called again before the last
  crossing ends takes over its names, side and place. The first one's end used to clear the
  second's, so a quick next, next crossed with no slide.
- **A thrown body lands at its rest.** A sortable row, a tabs plate and a detented Sheet no
  longer pass where they land, however hard the throw. At 40 times its travel a second a body
  used to go 20 % past. One let go on its rest, or past it and still going, moves no further
  out: a Sheet at its top stop stays there, and a tabs plate turns back from the hand.

### Engagement

- **New: `data-engagement`.** A control says what it is to a hand: `pressed`, `chosen`,
  `disclosed`, `held`, `dragged`, `presented`, `field` or `ambient`. A part nobody presses
  carries nothing. A Constellation or a FourierField with `interactive` says `pressed` and
  `held`; without it, `ambient`.
- **New: `data-press`.** The part under a press carries it, by pointer, Space or Enter, for
  at least 120 ms. The nearest part that answers takes it, so a press in a field inside a
  selectable Card or an ExpandableContainer marks neither, and your own `<button>` or link
  inside one takes the press without a mark. A pager shows it on the dot's pip, as before; the
  pip now holds its press for those 120 ms and answers a key too. Nothing else in glass paints
  by it yet.
- **A NumberField whose step button is held carries `data-held`** and grows to 1.06 of its
  height after 120 ms, and back when the hand leaves. A step button with nothing left to step
  holds nothing. Under Reduce Motion it keeps its size. It
  moves with the page if the layout shifts under it.

### Defaults

- **StatusDot is quiet.** `success`, `online`, `warning` and `active` paint 35 % of their hue
  over the muted ink. `error` keeps its hue. `--feedback-state-strength: 100%`, on the mark or
  a parent, paints them whole; `--feedback-mark-color` still sets your own.
- **EasingPicker draws the mode being edited alone.** The other mode's faint line is gone.
  Each preset has a drawing of its curve beside its name, and `:presets="false"` leaves the
  list out for a page with its own gallery.
- **A ToggleGroup item that is off reads 4.5:1 or more** on its own plate. In light it was
  4.06:1. Its words read `--muted-foreground-strong` where they read `--muted-foreground`, so a
  site that sets only the plain one sets the strong one too to keep its own ink there.
