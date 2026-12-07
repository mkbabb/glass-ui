# The chip flood row, round 2: landing

Build seat, round 2, 2026-12-07 from 06:52 EST by this Mac's clock. Model `claude-opus-5-5`.
Nothing on any branch was changed, staged or committed. The cause, the choices, the critic's
items and what remains on disk are in `ROOT.md`; the note to Home Assistant is in `SITES.md`;
the CHANGELOG lines are in `CHANGELOG-11.2.1.md`.

## State

**Ready for review.** One row, cut over the rings lane's twelve rows on release/11.2.1. It is
read RED on the base and on the rings rows and GREEN with the row, in Chromium and Playwright
WebKit, light and dark, at 1440 and 390. No new public name, export or public custom
property: the one custom property it sets, on the Chip and on its flood, is
`--_transition-reduced`, the private one the reduced-motion layer already reads.

Round 1's base cut (`a0be17f9…`, over the 11.2.1 head alone) is withdrawn, and round 1's
re-cut is replaced by this row (ROOT gives why).

## The order: the rings rows, then this row

This is the only order.
- **The row needs rings' rows 145 and 236**, and applies over the rings rows in order.
  Leaving out any other single rings row either still applies or fails inside the rings
  stack itself (`readings/r2/applycheck.log`). It does not apply over the 11.2.1 head
  alone.
- **145** puts the flood under the words. Over the head alone, where the words lie under it,
  the even wash takes every letter to the centre's wash (round 1's B2).
- **236** rests every ring `solid` and clear. The Chip's reduced list replaces the ring's own
  rule on the Chip, so it carries the ring's leg, which is right only over 236 (round 1's
  B3; over the head alone the leg flashed the ink, `readings/r0-ring-flash-chromium.json`).
- If the rings rows go into 11.2.1, this row goes in after them, before the version commit,
  and its CHANGELOG lines join 11.2.1's section. If the rings rows go to 11.2.2, this row
  goes with them, after them. It touches no `CHANGELOG.md`, `package.json` or
  `.bundle-ratchet`; the ratchet is measured again after the build of the committed tree.
- The rings lane is in its round 4 (its open item is a Button's ink). Its `cure.patch` moved
  from `6ea3f53a…` to `e08af06c…` during this round, and its round 4 branch (`trees/cure`
  branch `r4`, `457f874` at 07:25) holds `glass-chip.css` and `a11y-overrides.css` byte for
  byte as this tree's `rings`. The row applies over the new cure (`readings/r2/applycheck.log`).
  If its 145 or 236 change those hunks before it lands, `tools/applycheck.sh` names it and
  the row is re-cut over them.

## Base, and the landing's head

- **The base:** release/11.2.1 at `fb4c2e290`, as it stood when the round started (read at
  06:57): the head the 11.2.1 landing's second part left, the capsule fission and the dock
  lane, 22 commits over `ac9de04cd`. Archived without `docs/` into `trees/t` branch `base`
  (`0e7e12e`); the rings lane's `cure.patch` as it stood then (sha256 `6ea3f53a…`) by
  `git am` as branch `rings` (`6cd1e29`); the row as branch `r2` (`0cfaba7`).
- **The head now:** at 07:25 release/11.2.1 is `3198525fd` (07:14). The landing's second part
  added five commits for its critic's two dock items: a capsule seat pressed while the dock
  opens, a press between seats, a folded dock's cast on its plates' corner, their CHANGELOG
  lines and the ratchet rebind. They touch the dock's files, `CHANGELOG.md` and
  `.bundle-ratchet`; this row touches only `src/styles/glass/glass-chip.css` and
  `src/styles/utilities/a11y-overrides.css`. Over `3198525fd` (its delta outside `docs/`), the
  rings cure and then the row apply; the row alone does not (`applycheck.log`). The reads
  below stand for that head: none of the five commits touches the Chip's files, the focus
  ring's rules or the reduced-motion layer.
- **Beside it:** sci70-1121's cure applies with the rings cure and the row in either order.
  t17-1130's cure does not apply over the head on its own (its `CHANGELOG.md` hunk) and
  touches no Chip file.

## The patch

| Patch | Over | Diffstat | sha256 |
|---|---|---|---|
| `rows/0001-fix-chip-a-selected-Chip-s-flood-is-even-from-end-to.patch` | release/11.2.1 (`fb4c2e290`, and `3198525fd` now) with the rings lane's twelve rows | 2 files, 22 +, 10 − | `820f809725db11d183c45fa54f51d448d48e0e3c68f40e7c778d978e4cbe4913` |
| `cure.patch` (the one row, the same bytes) | the same | the same | the same |

The commit: `fix(chip): a selected Chip's flood is even from end to end, and a selection
fades under reduced motion`.

What it does:
- **The flood** (`.glass-chip[data-mode="selectable"]::after`) paints one even wash, the
  colour the radial gradient had at its centre, as an image:
  `linear-gradient(color-mix(in oklab, var(--accent-band) 60%, clear) 0 0)`. Its blend
  (`plus-lighter`), its opacity (`--chip-flood-t`), its place under the words (`z-index:
  -1`) and its fade (`--duration-normal`, `--ease-out`, 60 ms late) are unchanged. Forced
  colours drop it, as they dropped the gradient.
- **Under reduced motion** the Chip states its list beside its `transition`: fill, rim and
  ink on the control clock (120 ms), the ring's leg on its own clock (`--duration-instant`),
  as with motion on. The flood states its opacity on the control clock with no delay.
  `a11y-overrides.css` adds `.glass-chip` to the controls' list and the selectable Chip's
  `::after` to the same rule, and names both in the layer's lead comment. No new rule.

## The witness

Each tree's own build of `tools/w` (`trees/t/w-dist-{base,rings,r2}`), served by a route on
a fake host (`tools/probe.mjs`, the critic's round 1 probe pointed at this tree). Chromium
149.0.7827.55 and Playwright WebKit 26.5, headless, one browser per run, a fresh context per
tree, scheme, width and mode, every page, context and browser closed in `finally`. 390 at
device scale 2, 1440 at 1. WebKit ran under `guarded --exclusive webkit`. Tables:
`readings/r2/*.summ.txt` (`tools/summ.py`).

Pages: `flood` (glass's own Chips: a one-word pill, a cell, icon Chips at `lg` and `md`, a
pill as wide as its row and a toned one in the house's plant glow, each selected and at rest,
over the page, a glass card and a dark band in the house's card colour), `house` (Home
Assistant's pills as its frontend draws them, from `chipAttrs` and `tiles/css/rows.css`;
its live branch moved from `bb799ca34` to `a38942198` since round 1, with no change under
`frontend/src`), `stage` (the demo's Chip stage), `words` (selected Chips with their words:
glass's one-word pill, a `sm` tag chip in bare text, a cell, value.js's easing tile, a long
label with a leading icon, a toned plant pill, on the page and on the dark band), `under`
(the same Chips with their words put under the flood) and `hfade` (a house capsule in a
shadow root, built as the house's sheet builds it).

### The profile (`profile`)

Words hidden; the colour along the long axis on the centre line from 4 px inside one end to
4 px inside the other (41 samples, each a three-row mean) and across the short axis on the
centre column (21 samples). d is |middle − ends| in the worst sRGB channel (0-255), long /
short; RED is a long d over 1.5. A cell's long axis is its height. 29 selected Chips per
scheme and width (18 glass, 9 house, 2 stage).

| Engine | Scheme | Width | base (v11.2.0's flood) | rings | rings and the row |
|---|---|---|---|---|---|
| Chromium | dark | 1440 | 29 RED: 18.9-27.3 / 12.3-20.2 | 29 RED: 18.9-27.3 / 12.3-20.2 | 29 GREEN: ≤ 0.7 / ≤ 0.4 |
| Chromium | dark | 390 | 29 RED: 19.3-27.9 / 12.7-20.2 | 29 RED: 19.3-27.9 / 12.7-20.2 | 29 GREEN: ≤ 0.8 / ≤ 0.6 |
| Chromium | light | 1440 | 16 RED: up to 22.4 / 8.2 | 16 RED: up to 22.4 / 7.7 | 29 GREEN: 0.0 / 0.0 |
| Chromium | light | 390 | 16 RED: up to 21.1 / 8.4 | 16 RED: up to 21.1 / 7.9 | 29 GREEN: 0.0 / 0.0 |
| WebKit | dark | 1440 | 29 RED: 18.9-27.1 / 12.3-19.9 | 29 RED: 18.9-27.1 / 12.3-19.9 | 29 GREEN: ≤ 0.8 / ≤ 0.3 |
| WebKit | dark | 390 | 29 RED: 19.1-27.9 / 12.6-20.2 | 29 RED: 19.1-27.9 / 12.6-20.2 | 29 GREEN: ≤ 0.7 / ≤ 0.3 |
| WebKit | light | 1440 | 16 RED: up to 22.2 / 8.0 | 16 RED: up to 22.2 / 7.7 | 29 GREEN: 0.0 / 0.0 |
| WebKit | light | 390 | 16 RED: up to 21.1 / 8.2 | 16 RED: up to 21.1 / 7.9 | 29 GREEN: 0.0 / 0.0 |

In all, in each engine: 26 GREEN and 90 RED on the base and on rings, 116 GREEN with the
row (`readings/r2/chromium.summ.txt`, `webkit-a.summ.txt`).

- glass-chip.css is byte for byte the same on v11.2.0 and the 11.2.1 head, so `base` reads
  v11.2.0's flood.
- **Dark, every shape and length**, at 390, Chromium then WebKit: glass's own Chips
  20.3-27.0 and 20.3-26.9 on the base and on rings, 0.0-0.6 and 0.1-0.5 with the row; the
  house's plant and lamp pills 19.3-22.6 and 19.1-22.8, then 0.0-0.2 and 0.1-0.2; the
  demo's stage 25.6-27.9 and 25.4-27.9, then 0.2-0.8 and 0.1-0.7.
- **Light.** The house's pills and the toned Chips clip to white and read even on every
  tree; glass's untoned Chips and the stage's Fourier Chip showed the oval at their ends (up
  to 22 levels in blue). With the row they are white to their ends.
- **At rest** the Chips read the same on rings and with the row (at most 3.0, glass's
  resting rim).

### The words (`words`, round 1's B2, and the dark words)

Chromium, 390. Each selected Chip pictured with its words and glyphs, then without; per
third of its content box the best letter pixel (the largest luminance step between the two
pictures) against the ground under it, then the worst letter pixel (the lowest contrast
among pixels at 0.8 of the Chip's largest step). The page and the dark band read alike
(within 0.05); the page is shown.

| Chip | Light: base | rings | rings and the row | Dark: base | rings | rings and the row |
|---|---|---|---|---|---|---|
| "Lamps" | 3.10 2.38 3.04 / 2.18 | 17.49 / 4.17 | 17.49 / 4.17 | 4.69 4.54 4.69 / 3.85 | 4.82 4.28 4.79 / 3.55 | 3.83 / 3.27 |
| `sm` tag | 3.18 2.61 3.30 / 2.25 | 17.49 / 4.27 | 17.49 / 4.27 | 4.69 4.54 4.75 / 4.02 | 4.89 4.43 4.97 / 3.50 | 3.83 / 3.25 |
| cell | 3.00 2.51 3.18 / 2.21 | 17.49 / 4.11 | 17.49 / 4.11 | 4.75 4.48 4.83 / 4.03 | 4.75 4.37 4.89 / 3.58 | 3.83 / 3.27 |
| long label, leading icon | 3.43 2.49 3.43 / 2.29 | 17.49 / 4.17 | 17.49 / 4.11 | 4.79 4.50 4.79 / 3.93 | 5.33 4.37 5.33 / 3.56 | 3.83 / 3.25 |
| toned plant | 2.20 2.01 2.20 / 1.77 | 5.12 / 2.81 | 5.12 / 2.81 | 3.97 3.94 3.97 / 3.40 | 3.78 3.63 3.78 / 2.87 | 3.09 / 2.65 |
| value.js's easing tile (the curve) | 2.25 1.82 2.31 / 1.84 | 5.75 / 2.98 | 5.75 / 2.98 | 3.17 3.01 3.18 / 2.78 | 2.41 2.14 2.45 / 1.93 | 1.95 / 1.78 |

(One figure where the three thirds read the same.)
WebKit, rings and the row (`readings/r2/webkit-b.summ.txt`), reads the same within 0.1:
light 17.49, 5.75 and 5.12 on both; dark, untoned, 4.75-5.38 at the ends and 4.24-4.41 in
the middle on rings, and 3.83 throughout with the row (3.09 the plant, 1.95 the tile).

- **Light:** the row changes no letter over the rings rows. Round 1's base cut took these to
  1.88 / 1.61 (1.42 / 1.32 for the plant, 1.59 / 1.45 for the tile); it is withdrawn.
- **Dark:** with the row every letter reads the centre's light, as the middle third did. An
  untoned Chip's words read 3.83 throughout, which is the rings lane's own figure for the
  brightest pixel under them (its rider 17); the ends' letters, 4.8 to 5.3 on rings, come
  down to it. It follows from keeping the middle's strength, as the brief asks; for the
  owner it joins rings' rider 17. The easing tile's curve (a graphic, 3:1) reads 1.95 in
  the replica's ink, `--motion-accent` falling back to the page's; value.js strokes it in
  the specimen's accent.

### Forced colours (`forced` and `under`, round 1's B1)

Chromium, `forcedColors: "active"`, 390 (Playwright WebKit does not force the palette).
- `words`: every tree reads the same. The pill, the cell, the label and the plant read
  21.00 / 4.23-4.35 in light and 21.00 / 17.14 in dark; the tile's curve 5.75 / 2.98 and
  8.58 / 7.12. (The `sm` tag reads 1.00 on every tree: forced colours override the transparent
  fill the read hides its bare text with.)
- `under` puts the words under the flood, where a wash that forced colours kept would show.
  Light palette, best / worst letter pixel:

| Chip | rings (the gradient) | rings and the row (the image) | rings and round 1's re-cut (`background-color`) |
|---|---|---|---|
| pill, cell, label, plant | 21.00 / 4.23-4.35 | 21.00 / 4.23-4.35 | 2.85 / 2.12-2.19 |
| the tile's curve | 17.49 / 4.11 | 17.49 / 4.11 | 2.11 / 1.73 |

  The dark palette reads the same on all three (Canvas is black, so a wash adds nothing).
  Forced colours drop the image as they dropped the gradient, so a selected Chip under
  forced colours draws as on 11.2.1 in either place of the words.

### Home Assistant's words (`hwords`)

Chromium, 390, best letter pixel per third / worst, on the house's card.

| Pill | Dark: base | rings | rings and the row | Light, every tree |
|---|---|---|---|---|
| plants (three) | 6.19, 5.65-6.01, 5.32-6.00 / 4.37-4.81 | the same | 4.91 / 4.10-4.11 | 17.49 / 4.17-4.21 |
| lamps (five) | 5.62-5.90, 5.73-5.83, 6.42-6.63 / 4.44-4.65 | the same | 4.97-5.05 / 4.16-4.20 | 17.49 / 4.17 |
| the lit icon Chip's glyph | 3.66 / 3.49 | 3.59 / 3.01 | 3.29 / 2.89 | 1.20 on base, 6.46 on rings and with the row |

WebKit, rings and the row: dark plants 5.38-6.22 at the ends on rings and 4.91 with the
row, lamps 5.62-6.63 and 4.97-5.05; light 17.49; the icon's glyph 3.53 and 3.29 in dark,
6.46 in light.
- The house stands its names above the flood, so they read the centre's light at every
  letter: 4.91 to 5.05, above the 4.5 the house tuned its band for. Round 1's figure, the
  brightest ground pixel under the name's box (4.84 plants, 4.92-5.03 lamps), does not move,
  since the centre's light does not.

### The fade (`fade`, `hfade`)

The `fade` Chip selected and cleared by a click at 390, each frame read for 800 ms: the
flood's opacity, the host's fill. Steps are the flood's distinct opacities strictly between
0 and 1; then the first and last frame in ms after the click; fills are distinct host fills.

| Engine | Motion | base, in / out | rings, in / out | rings and the row, in / out |
|---|---|---|---|---|
| Chromium | on | 34 steps, 63-65 → 347-348, 24 fills / 34, 63-64 → 346-349 | 34, 63 → 345-346 / 34, 65 → 348 | 34, 60-62 → 345 / 34, 65 → 348 |
| Chromium | Reduce Motion | cut: 0 steps, 1 fill / cut | cut / cut | 12 steps, 12-13 → 113, 15 fills / 13, 6 → 115, 16 fills |
| WebKit | on | not read this round (round 1: 17 steps, 68-77 → 350-361) | 17, 76 → 359-360 / 17, 64-66 → 348-349 | 17-18, 62-64 → 347-362 / 17, 66-76 → 349-359 |
| WebKit | Reduce Motion | not read this round (round 1: cut / cut) | cut / cut | 7 steps, 12-14 → 128-131, 9 fills / 6-7, 13-15 → 114-132, 9 fills |

With motion on nothing changes: the flood holds for its 60 ms and lands about 285 ms later,
in and out. Under Reduce Motion the fill, the ink and the flood fade together, within 115
ms in Chromium and 132 ms in WebKit, where rings and the base cut them.

**Home Assistant's cards** (`hfade`, Chromium, 390, a lit capsule in a shadow root that
adopts the sheet with the house's bare-`:root` rewrite, `tools/hfade.mjs`): with motion on
it fades as above on both trees. Under Reduce Motion it still cuts with the row (0 steps),
since glass's reduced-motion rules hang on `:where(:root:not([data-glass-scheme-flip]))`,
which the house's rewrite does not pair with `:host`. With that gate paired with `:host`, as
the rings lane's note to the house suggests, it fades: 12-13 steps, in by 111-126 ms and
out by 115-116, light and dark; rings still cuts there. SITES says so.

### The ring (`ring`, round 1's B3)

Frames strictly between rest and full alpha as Tab (Option-Tab in WebKit) gives the first
selected Chip focus and takes it away, at 390.

| Engine | base | rings | rings and the row |
|---|---|---|---|
| Chromium, motion on and Reduce Motion, light and dark | 0 / 0, cut to 0.48 | 11 / 11 | 11 / 11 |
| WebKit (Option-Tab), motion on and Reduce Motion, light and dark | not read this round (round 1: 0 / 0) | 5-6 / 5 | 5-6 / 5 |

The row's Chip list carries the ring's leg, so the Chip's ring fades under Reduce Motion as
every ring does over the rings rows.

## Units

`readings/unit-files.txt`: the 69 test files that read `src/styles` or the Chip, `vitest
run --maxWorkers=2`. On rings (`readings/r2/unit-rings.log`) and with the row
(`unit-r2.log`): 61 files pass, 2 fail and 4 are skipped; 815 cases pass, 3 are expected
fails, 13 are skipped and 1 fails, the same set on both (`unit-failset-*.txt`): `tests/design/drive-tokens`
and one case of `tests/styles/dissolve`, which read `docs/`, absent from the tree. No unit
case was added: no test reads the flood rule or the controls' list, a source-shape check
would restate the line, and happy-dom paints nothing; the witness is the picture.

## Bytes

- The row: 2 files, 22 +, 10 −.
- The witness page's stylesheet (the library's CSS and the demo's): rings 356,509 B, with
  the row 356,857 B (+348 B); gzipped 57,305 B and 57,327 B (+22 B). The base is 347,491 B
  (56,299 B gzipped). The package ratchet is measured again by the landing after the build
  of the committed tree.
- The build keeps `linear-gradient(<wash> 0 0)` as written, with the same
  no-`color-mix()` fallback the gradient had (`linear-gradient(var(--accent-band) 0 0)`).

## Consumers that select Chips

Each read from its origin/master with `git grep` (`mode="selectable"`, a bound mode,
`data-mode`, `chipVariants`, `glass-chip`); Home Assistant also from its live branch.
- **Home Assistant** (apx/ui-r16 `a38942198`; `frontend/src` unchanged since round 1's
  `bb799ca34`; it pins glass-ui 11.2.0): `frontend/src/tiles/chip.ts` `chipAttrs` puts
  `data-mode="selectable"` on its capsules, its tiles' icon Chips and a sheet head's power
  Chip; `rows.css` sets `.dark .chip-form { --accent-band-strength: 12% }` and stands its
  names above the flood. Read above; nothing to change, one optional line for Reduce Motion
  (SITES). Its origin/master (`a820751bb`, 2026-07-05) has no Chips.
- **value.js** (`b447e4304`, pins glass-ui 11.1.0, so it takes the row only on a bump):
  - `demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue:113`: a
    strip of selectable icon Chips on the veil (`surface="veil"`), 44 px, each a stroked
    curve that inks to the specimen's accent when on. Read as the `easing` tile above: light
    2.25 1.82 2.31 on the base, 5.75 on rings and with the row; dark 3.17 3.01 3.18 on the
    base, 2.14-2.45 on rings, 1.95 with the row; forced colours 5.75 (light) and 8.58 (dark)
    on every tree. The replica strokes in the page's ink (`--motion-accent` is set by the
    page).
  - `demo/palettes/browser/search/TagChipSet.vue:21` and `SearchFilterBar.vue:53`: `sm`
    selectable Chips with no tone, read as the `sm` tag above.
  - `demo/shared/ui/api-status/ApiStatusChip.vue` uses `chipVariants()` for a static pill;
    no flood.
- **atlas** (sci-report `bbcbd503`; the live line `~/Programming/.u-build/lv-atlas` is not
  on disk), **keyframes** (`fae4b7c4`), **fourier** (`8fa4188`), **daraksha** (`2ae018b`),
  **gaggle** (`648b2b05`): no selectable Chip.
- **The demo's Chip stories**: `chip.stage.vue` (five toned `lg` filters, Fourier and
  Legendre selected) is the only selected Chip in them, read before and after as the `stage`
  page (dark 25.6-27.9 RED to 0.2-0.8 GREEN, light up to 6.9 RED to 0.0). `chip.vue`'s
  variants show a disabled selectable Chip, unselected, which the row does not reach.

## Pictures

`readings/r2/shots/words-{light,dark,forced}-390-{rings,r2}.png` (Chromium, the `words`
page's page ground): the oval in every dark Chip on rings and the even wash with the row; in
light the Chips white to their ends with the row (ROOT rider 1); forced colours alike.

## Not run

- No device read, no headed browser, no `screencapture`, no Safari.
- Forced colours in WebKit: Playwright WebKit does not force the palette.
- `hfade` (Home Assistant's capsule in a shadow root) in WebKit, and in the house's own build.
- Prettier: it is not installed in the main checkout's `node_modules`. The added lines keep
  its 88 columns (the longest is 87).
- The library build and `npm pack` (the landing measures the ratchet after the build of the
  committed tree), and the full unit suite (the 69 files that read the styles or the Chip
  ran).
- The base under the `words`, `fade` and `ring` cells in WebKit: round 1 and its critic read
  them there; this round read WebKit's words, fade and ring on rings and with the row.
- The guard refused no run this round (`readings/r2/guard.log`). The first WebKit call
  (06:59:58) waited on the WebKit lock and was withdrawn, never admitted, at 07:02:49, so
  that Chromium could run first and one run at a time. Then, in sequence: Chromium
  07:03-07:05, the pictures, the unit files, WebKit's profile 07:12-07:13 and its words,
  fade and ring 07:23-07:24, each WebKit run after a wait for the lock. The `under` and
  `hfade` reads ran in Chromium 07:06-07:07, while the WebKit profile waited for the lock
  and held no slot.
