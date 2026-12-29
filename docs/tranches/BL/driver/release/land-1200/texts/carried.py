import sys; sys.path.insert(0, "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1200/tools")
from settle import *
k = sys.argv[1]
if k == "gates":
    edit("scripts/gate-register.mjs", ('''// so both semantic-class digests stand.
export const PINNED_ROSTER_SHA256 =
    "d7321c8200ffdb2366d0faffb8201dce899dcd1cd44e5f0961da08872368bd7f";''', '''// so both semantic-class digests stand.
//
// [2026-12-29 · 12.0.0, corners and the Chip] Moved `d7321c82…` → `d0cb57af…` by two rows:
// `radius.dialog.card-bind` and `behavior.chip.mode-transition-clears-semantics`. The dialog's
// corner has no name of its own and the Chip takes booleans in place of `mode`, so their two
// checks carry new titles. The ids are kept, so both semantic-class digests stand.
export const PINNED_ROSTER_SHA256 =
    "d0cb57af7414e7737c8e74cd1b1d99fd5bcf3ece550dd9c9ce352bfb57ea020a";'''))
if k == "layers":
    edit("MIGRATION.md", ('''script, which is often after your stylesheet. So every rule of a part, and every component
  class in `styles`, sits in `@layer components.glass`, inside your `components`. A rule of
  yours in `@layer components`, in `utilities` or in no layer wins at any weight, and your
  overrides stay as they are.''', '''script, which is often after your stylesheet. So every rule in a part's stylesheet, and every
  component class in `styles`, sits in `@layer components.glass`, inside your `components`. A
  rule of yours in `@layer components`, in `utilities` or in no layer wins over it at any
  weight.

  What a part sets with a utility class of its own (a Badge's weight, a SelectTrigger's side
  padding) sits in `@layer utilities.glass`, over all of `components`, so a rule of yours in
  `@layer components` loses to it, as it has since 10.0.0. Change such a value with a class on
  the part or with a rule in no layer.'''))
    edit("README.md", ("So a rule of yours in `@layer components`, in `@layer utilities` or in no layer beats a library rule at any specificity, whichever sheet loads first.",
        "So a rule of yours in `@layer components` beats every rule of a part's stylesheet and every component class of `./styles`, at any specificity and whichever sheet loads first. What a part sets with a utility class of its own, such as a Badge's weight or a SelectTrigger's side padding, stands over all of `components`: change it with a class on the part, or with a rule in no layer, which beats both."))
    edit("CHANGELOG.md", ("- **Your rules win over a part's.** Every rule of a part, and every component class of `styles`, is in `@layer components.glass`, so a rule of yours in `@layer components` or in no layer wins at any weight, before the part's sheet or after it.",
        "- **Your rules win over a part's stylesheet.** Every rule in it, and every component class of `styles`, is in `@layer components.glass`, so a rule of yours in `@layer components` or in no layer wins at any weight, before the part's sheet or after it. What a part sets with a utility class of its own, such as a Badge's weight, still beats `@layer components`, as it did: change it with a class on the part or a rule in no layer."))
    edit("src/styles/index.css", ('''Every rule of a part and
 * every component class here is in `components.glass`, so a site's rule in
 * `@layer components`, or in no layer, wins at any weight and in any order.''', '''Every rule a part's
 * file writes and every component class here is in `components.glass`, so a site's rule in
 * `@layer components`, or in no layer, wins over them at any weight and in any order. A part's
 * own utility classes are in `utilities.glass`, over all of `components`.'''))
if k == "slider":
    edit("src/components/slider/styles.css", tuple(open("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1200/texts/slider.txt").read().split("=====\n")))
if k == "corners":
    section("MIGRATION.md", """### Every theme name and utility that leaves

One row a name: these are the names Tailwind knew from `@mkbabb/glass-ui/styles`. The sections
above say more.

| Removed | Write |
|---|---|
| `--radius` | `--radius-surface` |
| `--radius-md` | `--radius-control`; your Tailwind has its own, 6 px |
| `--radius-xl` | `--radius-surface`; your Tailwind has its own, 12 px |
| `--radius-2xl` | your Tailwind's own, 16 px |
| `--radius-badge` | `--radius-mark` |
| `--radius-bar` | `--radius-control` |
| `--radius-button` | `--radius-control` |
| `--radius-strip` | `--radius-control` |
| `--radius-tab` | `--radius-control` |
| `--radius-dialog` | `--radius-surface` |
| `--radius-panel` | `--radius-surface` |
| `--shadow-focus-ring` | the `focus-ring` class, or an outline (_Focus rings_) |
| `--z-index-fullscreen` | 150, or `var(--z-modal)` |
""")
    edit("src/components/alert/index.ts", ('''/* Alert wears the CARD role, not shadcn's `rounded-lg` (= `--radius-lg` →
   `--radius` → 10px). An alert IS a presented plate — the same rank as Card,
   Popover and Toast — and it was the one raw shadcn radius-scale class left in
   `src`, reading 10px against the 16px card canon. The owner's rounding register
   says it plainly: "Alerts are not rounded like our cards—they should be the
   same." `rounded-card` resolves `--radius-card`, so a consumer retuning the card
   corner moves the alert with it. */''', '''/* Alert wears the card's corner, since it is a presented plate of the same rank as a Card, a
   Popover and a Toast. `rounded-card` reads `--radius-card`, the surface role, so a site that
   sets the card's corner moves the alert with it. */'''))
    edit("src/components/tooltip/TooltipContent.vue", ('''codex stills measured) plus a corner off the dead
   `--radius-tooltip → --radius-lg → --radius` 0.625rem chain. */''', '''codex stills measured) plus a corner of its own, where the hint now takes the
   surface role from its plate. */'''))
    edit("docs/design/design-idioms.md", ("(`rounded-panel`,", "(`rounded-surface`,"), ("(`composables/glass/vSpecular.ts`, the `vReveal`\n  `ObjectDirective` playbook)", "(`composables/glass/vSpecular.ts`, an\n  `ObjectDirective`)"))
if k == "scroll":
    edit("src/components/fading-scroll/README.md", ('''An inline box does the same in Safari, which leaves the port's end padding out past an
`inline-flex`, `inline-grid` or `inline-block` child that overflows. Give such a row
`display: flex` or `grid` and `width: max-content`, or make the port itself a flex row.

''', ""), ('''### Margins, sizes and padding of your own
''', '''### Set each side once

`fadeStart` and `fadeEnd` say which ends have a feather, for as long as the port is on the
page. Leave both on where the content scrolls past both. A side takes its room with its
feather, so switching one as the port scrolls moves the rows and what stands beside the port
by that width in one frame, and there is nothing to gain by it: a feather lies over empty
padding at rest and fades content only once it has scrolled past that end.

### Margins, sizes and padding of your own
'''))
    edit("MIGRATION.md", ('''  | is measured by script for what is in clear view,''', '''  | switches `fadeStart` or `fadeEnd` as it scrolls | delete the switch and leave both on. A feather already waits over empty room until content has scrolled past that end, and a side that comes or goes takes its room with it, so the rows jump by the feather's width |
  | is measured by script for what is in clear view,'''))
if k == "overlay":
    edit("MIGRATION.md", ('''  one meant to fill the screen sets
  `max-height: none`. `SheetContent` keeps its `scroll`.''', '''  one meant to fill the screen sets
  `max-height: none`. A plate that scrolls also crops what a site hangs outside it, a mark at
  its corner for one. Where the Dialog is short enough to fit the screen by itself, set
  `overflow: visible` on its `DialogContent`. `SheetContent` keeps its `scroll`.'''))
    edit("CHANGELOG.md", ('''are larger. It had no limit, and a tall one ran off the screen. `DialogContent`'s `scroll`
  is removed.''', '''are larger. It had no limit, and a tall one ran off the screen. A mark hung outside the plate
  is cropped by it now; `overflow: visible` on a `DialogContent` that fits the screen shows it.
  `DialogContent`'s `scroll` is removed.'''))
if k == "names":
    edit("MIGRATION.md", ('''  text's colour, and goes in one. The same holds wherever the element's `transition` covers
  `outline-color`, as `all`, Tailwind's `transition-colors` and Glass's own slider track do.
''', '''  text's colour, and goes in one. The same holds wherever the element's `transition` covers
  `outline-color`, as `all`, Tailwind's `transition-colors` and Glass's own slider track do.
  For a ring drawn inside the box, put the inset offset on the element at rest too, so the ring
  does not travel. Glass's own `CollapsibleTrigger` already rests as a clear outline, 2 px
  outside its box: a class of yours that draws its ring inside sets
  `outline-offset: calc(-1 * var(--focus-ring-width))` at rest.
'''))
