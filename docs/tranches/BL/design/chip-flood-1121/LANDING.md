# The chip flood row, round 3: landing

Build seat, round 3, 2026-12-07 from 08:31 EST by this Mac's clock. Model `claude-opus-5-5`.
Nothing on any branch was changed, staged or committed. The cause, the choices, round 3's
items and what remains on disk are in `ROOT.md`; the note to Home Assistant is in
`SITES.md`; the CHANGELOG lines are in `CHANGELOG-11.2.1.md`.

**The head this row stacks over:** release/11.2.1 as this round read it, `c19ea82d7` (07:47,
read 08:33), and as it stands at the round's end, `63f2dc716` (08:55:45), then the rings
lane's rows as its `cure.patch` stands at the round's end, sha256
`40c12c041b7bba991992ed4c22d7ad12a7bd8a81148e09b4a77d198411a1904d` (its round 5, 08:56;
both read again at 09:41), then this row.

## State

**Ready for review.** One row, cut over the rings lane's twelve rows on release/11.2.1. Read
RED on 11.2.1 (v11.2.0's flood) and on the rings rows and GREEN with the row, in Chromium and
Playwright WebKit, light and dark, at 1440 and 390. In dark every letter of an untoned and a
toned selected Chip now reads 4.63:1 or more (an icon Chip's glyph 4.50 or more, 4.497 at
WebKit's lowest pixel at 1440), and in light the capsule's rim reads whole round a selected
Chip. No new public name, export or public custom property: the row sets
`--_transition-reduced`, the private property the reduced-motion layer already reads, and
`--_chip-flood`, a private one on the flood itself.

Round 2's row (`820f8097…`) is replaced by this one.

## The order: the rings rows, then this row

This is the only order.
- **The row needs rings' rows 145 and 236**, and applies over the rings rows in order and over
  their combined cure. Leaving out 145 or 236 fails at the row; leaving out any other single
  rings row either still applies or fails inside the rings stack itself
  (`readings/r3/applycheck.log`). It does not apply over the 11.2.1 head alone.
- **145** puts the flood under the words and gives dark selected words the page's ink. Over
  the head alone, where the words lie under the flood, the even wash takes every letter in
  light to the wash's own colour (round 1's B2).
- **236** rests every ring `solid` and clear. The Chip's reduced list replaces the ring's own
  rule on the Chip, so it carries the ring's leg, which is right only over 236 (round 1's B3;
  over the head alone the leg flashed the ink, `readings/r0-ring-flash-chromium.json`).
- **The rings cure moved during this round**, from `e08af06c…` (read at 08:33) to `40c12c04…`
  (08:56): its row 147 now puts `.button` on the shared reduced-motion rule this row adds
  `.glass-chip` and the flood's `::after` to, and gives a Button its own list. The row merges
  over it with no conflict and is re-cut there (`trees/t` branch `r4`): the two cuts differ
  only in the `a11y-overrides.css` hunk's index line and line numbers. The tree with the row
  over the new cure differs from the one read only by the rings lane's own change, and its
  Chip rules build to the same bytes, apart from `.button` in that one selector list
  (`w-dist-r3` against `w-dist-r4`); no Chip carries `.button`. Chromium read `rings3` and
  `r3` (over `e08af06c…`); WebKit read `rings4` and `r4` (over `40c12c04…`).
- If the rings rows go into 11.2.1, this row goes in after them, before the version commit,
  and its CHANGELOG lines join 11.2.1's section. If they go to 11.2.2, this row goes with
  them, after them. It touches no `CHANGELOG.md`, `package.json` or `.bundle-ratchet`; the
  ratchet is measured again after the build of the committed tree.

## Base, and the landing's head

- **The base read:** release/11.2.1 at `c19ea82d7`, archived without `docs/` into `trees/t`
  branch `base3` (`046a25b`), its blobs checked one for one against the release tree.
- **The head now:** `63f2dc716`. The landing's second part added three commits at 08:55 for a
  press where a hover opened the dock: `useDockClickIntegrity.ts`, the capsule's
  `capsule.css`, a dock test, their CHANGELOG line and the ratchet rebind (5 files). None is a
  Chip file, the focus ring's rules or the reduced-motion layer. Over its delta outside
  `docs/` (`trees/t` branches `base3h` and `r3h`, made on a scratch index), the rings cure and
  then the row apply; the row alone does not (`applycheck.log`). The reads below stand for it.
- **Beside it:** sci70-1121's cure (`6a3d937f…`) applies with the rings cure and the row in
  either order. t17-1130's cure (`fd6e6663…`) does not apply over the head on its own (its
  `CHANGELOG.md` hunk) and touches no Chip file.

## The patch

| Patch | Over | Diffstat | sha256 |
|---|---|---|---|
| `rows/0001-fix-chip-a-selected-Chip-s-flood-is-even-from-end-to.patch` | release/11.2.1 (`c19ea82d7`, and `63f2dc716` now) with the rings lane's twelve rows (`40c12c04…`) | 2 files, 36 +, 11 − | `21f804dfdd7e4eeb8200593bdf38ede0d587d68e434fe45859335950c2388c84` |
| `cure.patch` (the one row, the same bytes) | the same | the same | the same |

The commit: `fix(chip): a selected Chip's flood is even from end to end, and a selection
fades under reduced motion`.

What it does, in `src/styles/glass/glass-chip.css` and
`src/styles/utilities/a11y-overrides.css`:
- **The flood** (`.glass-chip[data-mode="selectable"]::after`) paints one even wash as an
  image, `linear-gradient(color-mix(in oklab, var(--accent-band) var(--_chip-flood), clear)
  0 0)`, so forced colours drop it as they dropped the gradient.
- **It lies inside the rim**: `inset: 1px`, where it was `inset: 0`.
- **Its strength:** `--_chip-flood` is 60 % (the old gradient's centre) and 25 % under
  `.dark`.
- Its blend (`plus-lighter`), its opacity (`--chip-flood-t`), its place under the words
  (`z-index: -1`) and its fade (`--duration-normal`, `--ease-out`, 60 ms late) are unchanged.
- **Under reduced motion** the Chip states its list beside its `transition`: fill, rim and
  ink on the control clock (120 ms), the ring's leg on its own clock (`--duration-instant`).
  The flood states its opacity on the control clock with no delay. `a11y-overrides.css` adds
  `.glass-chip` to the controls' list and the selectable Chip's `::after` to the same rule,
  and names both in the layer's lead comment. No new rule.

## The witness

Each tree's own build of `tools/w` (`trees/t/w-dist-<branch>`), served by a route on a fake
host (`tools/r3/probe3.mjs`, round 2's probe with this round's cells). Chromium
149.0.7827.55 and Playwright WebKit 26.5, headless, one browser per run, a fresh context per
tree, scheme, width and mode, every page, context and browser closed in `finally`. 390 at
device scale 2, 1440 at 1. Chromium's reads ran in nine guarded runs, 08:39-08:54 (the `rim`
cell in its own run, `c-rim.json`); WebKit's in one run under `guarded --exclusive webkit` (`tools/r3/wk3.sh`). Every start, end and exit code
is in `readings/r3/guard.log`; the tables come from `tools/r3/summ3.py`
(`readings/r3/*.summ.txt`).

Trees: `base3` (11.2.1, v11.2.0's flood), `rings3` / `rings4` (the rings cure), `r2b` (round
2's row over the rings cure, for comparison), `r3` / `r4` (this row).

Pages: `flood`, `house`, `stage` and `fade` as in round 2, and `tones`: for eight tones (none;
the house's plant green `oklch(0.85 0.15 135)`; an amber `oklch(0.82 0.14 80)`; the house's
desk lamp `oklch(0.840 0.113 84.2)` and its air tone `oklch(0.84 0.11 180)`; a deep green
`oklch(0.62 0.17 150)`; the demo's Fourier and Legendre tones) a selected pill with words, its
resting partner and a selected icon Chip with a glyph, and with no tone also a `sm` tag, a
cell, value.js's easing tile and a long label with a leading icon, over three grounds:
glass's page, a glass card (`glass-resting`) and the house's dark band. The `house` page's
icon Chip now draws the house's car glyph in the car's air tone (ROOT, item 3).

### The profile (`profile`)

Words hidden; the colour along the long axis on the centre line from 4 px inside one end to
4 px inside the other (41 samples, each a three-row mean) and across the short axis (21
samples). d is |middle − ends| in the worst sRGB channel (0-255), long / short; RED is a long
d over 1.5. 29 selected Chips per scheme and width (18 glass, 9 house, 2 stage).

| Engine | Scheme | Width | 11.2.1 (v11.2.0's flood) | rings | rings and the row |
|---|---|---|---|---|---|
| Chromium | dark | 1440 | 29 RED: 18.9-27.3 / 12.3-20.2 | 29 RED: the same | 29 GREEN: 0.1-0.5 / ≤ 0.2 |
| Chromium | dark | 390 | 29 RED: 19.3-27.9 / 12.7-20.2 | 29 RED: the same | 29 GREEN: 0.0-0.7 / ≤ 0.3 |
| Chromium | light | 1440 | 16 RED: up to 22.4 / 8.2 | 16 RED: up to 22.4 / 7.7 | 29 GREEN: 0.0 / 0.0 |
| Chromium | light | 390 | 16 RED: up to 21.1 / 8.4 | 16 RED: up to 21.1 / 7.9 | 29 GREEN: 0.0 / 0.0 |
| WebKit | dark | 1440 | 29 RED: 18.9-27.1 / 12.3-19.9 | not read this round | 29 GREEN: 0.1-0.4 / ≤ 0.5 |
| WebKit | dark | 390 | 29 RED: 19.1-27.9 / 12.6-20.2 | not read this round | 29 GREEN: 0.1-0.5 / ≤ 0.5 |
| WebKit | light | 1440 | 16 RED: up to 22.2 / 8.0 | not read this round | 29 GREEN: 0.0 / 0.0 |
| WebKit | light | 390 | 16 RED: up to 21.1 / 8.2 | not read this round | 29 GREEN: 0.0 / 0.0 |

(Round 2 read the rings rows in both engines and found them the same as 11.2.1 here; the
row's change to the flood is what moves these figures.)

- At 390 in dark, glass's own Chips read 20.3-27.0 on 11.2.1 and on rings and 0.0-0.6 with the
  row; the house's plant and lamp pills and the car 19.3-22.4, then 0.0-0.3; the demo's stage
  25.6-27.9, then 0.1-0.7 (Chromium). WebKit: 20.3-26.9 then 0.1-0.3; 19.1-22.4 then 0.1-0.2;
  25.4-27.9 then 0.3-0.5.
- The house's plant pill in dark reads red 83 from end to end with the row, where 11.2.1 read
  84 at its ends and 105 in its middle; its lamps 80-93 throughout, where 11.2.1 read 82-95 at
  the ends and 101-118 in the middle.
- At rest the Chips read the same on rings and with the row (at most 3.0 in light, glass's
  resting rim; 0.8 in dark).

### The words in dark (`words`, item 1)

Each selected Chip pictured with its words and glyphs, then without; per third of its content
box the best letter pixel (the largest luminance step between the two pictures) against the
ground under it, then the worst letter pixel (the lowest contrast among pixels at 0.8 of the
Chip's largest step, a letter's anti-aliased edge). Below, per tone, the lowest best letter
pixel over its pill and icon Chip, the three grounds and both widths / the lowest worst
pixel. The three grounds read alike (within 0.03): the selected Chip's fill is its own band.

Chromium, dark:

| Tone | rings | round 2's row (60 %) | this row (25 %) |
|---|---|---|---|
| none (pill, icon, tag, cell, label) | 4.16 / 3.47 | 3.80 / 3.25 | 5.58 / 4.64 |
| plant green, oklch 0.85 | 3.39 / 2.84 | 3.09 / 2.65 | 4.63 / 3.90 |
| air, 0.84 | 3.43 / 2.92 | 3.12 / 2.68 | 4.67 / 3.94 |
| desk lamp, 0.84 | 3.50 / 2.99 | 3.20 / 2.76 | 4.79 / 4.01 |
| amber, 0.82 | 3.66 / 3.08 | 3.31 / 2.85 | 4.93 / 4.16 |
| Fourier | 4.46 / 3.70 | 4.09 / 3.49 | 5.90 / 4.95 |
| Legendre | 4.16 / 3.47 | 3.80 / 3.25 | 5.58 / 4.64 |
| deep green, 0.62 | 4.75 / 3.92 | 4.36 / 3.70 | 6.19 / 5.15 |
| value.js's easing tile (a graphic, 3:1) | 2.08-2.45 | 1.95 | 2.84-2.85 |

On rings the ends of a pill read higher than its middle (the oval): untoned 4.8-5.3 at the
ends, 4.2-4.4 in the middle. With the row every third reads the same.

WebKit, dark (the lowest best letter pixel over the Chips with words, then over the icon
Chips' glyphs in brackets / the lowest worst pixel):

| Tone | rings | this row |
|---|---|---|
| none | 4.22 (4.11) / 3.53 | 5.58 (5.43) / 4.64 |
| plant green | 3.39 (3.35) / 2.80 | 4.63 (4.50) / 3.90 |
| air | 3.47 (3.38) / 2.93 | 4.73 (4.54) / 3.94 |
| desk lamp | 3.54 (3.50) / 3.00 | 4.81 (4.68) / 4.04 |
| amber | 3.66 (3.61) / 3.12 | 4.98 (4.84) / 4.16 |
| Fourier | 4.48 (4.41) / 3.79 | 5.93 (5.73) / 4.92 |
| Legendre | 4.22 (4.11) / 3.53 | 5.60 (5.43) / 4.64 |
| deep green | 4.75 (4.68) / 4.03 | 6.27 (6.08) / 5.15 |
| value.js's easing tile | 2.10-2.45 | 2.77-2.85 |

- **Every letter reads 4.63:1 or more** in both engines, at both widths, on the three grounds:
  the lowest is the plant green pill's middle third at 1440 on a glass card or the band.
- **An icon Chip's glyph** is a 2px stroke. At 390 (device scale 2) it reads as its Chip's
  words in both engines, and in Chromium at 1440 too. In WebKit at 1440 (device scale 1) the
  stroke's core never reaches the full ink: (230, 227, 222) where the ink is (233, 230, 226),
  in light too (4.97 where Chromium reads 5.12). So the plant green Chip's glyph reads
  4.497:1 at its lowest pixel there, and the air tone's 4.54. A glyph is a graphic, whose
  floor is 3:1; ROOT's rider 7 says what holding it to 4.5 would take.

- **The sweep** (`readings/r3/c-sweep.json`, Chromium, 390, the flood's dark strength set by
  an injected rule): the lowest letter over every tone is 6.34 with no flood, 4.97 at 20 %,
  4.68 at 25 %, 4.37 at 30 %, 3.89 at 40 % and 3.09 at 60 %, always the plant green; the
  untoned pill 7.37, 5.90, 5.60, 5.30, 4.75 and 3.83.
- **Light** reads the same on rings, on round 2's row and with this row, to the hundredth at
  every best letter pixel, both widths, every ground: untoned 17.49, the toned pills 5.12
  (plant) to 5.84 (deep green), the easing tile 5.75; worst pixels 2.81-4.52 (one label's
  worst pixel moves from 4.17 to 4.11 at 390 with either row). WebKit reads the same on rings
  and with the row (its icon glyphs at 1440 4.97-16.76, as above).

### The step from rest in dark (`step`, item 1)

The selected pill's fill at its centre against its resting partner's: WCAG ratio / oklab
lightness × 100.

| Engine | Width | Pill | rings | round 2's row | this row |
|---|---|---|---|---|---|
| Chromium | 390 | none, on page / glass / band | 3.17 / 29.1, 3.33 / 30.7, 2.93 / 26.6 | 3.22-3.38 / 26.9-31.0 | 2.20 / 20.4, 2.31 / 22.0, 2.03 / 17.9 |
| Chromium | 390 | plant, on page / glass / band | 3.92 / 33.2, 4.11 / 34.8, 3.61 / 30.7 | 3.68-4.16 / 31.1-35.1 | 2.64 / 23.8, 2.77 / 25.4, 2.45 / 21.4 |
| Chromium | 1440 | none and plant, three grounds | 2.91-4.08 / 26.4-34.7 | 2.98-4.19 / 27.0-35.3 | 2.04-2.80 / 18.0-25.7 |
| WebKit | 390 and 1440 | eight tones, three grounds | 2.56-4.07 / 22.3-34.5 | not read | 1.82-2.75 / 14.5-25.1 |

Over all eight tones (`c-sweepstep.json`, Chromium, 390): 1.82-2.77 / 14.4-25.4 with the row;
2.60-4.16 / 22.6-35.1 at 60 %; 1.41-2.03 / 8.4-18.1 with no flood at all. The words step
from the muted ink at rest to the page's ink. In light the step is unchanged: 1.37-1.38 on
the page, 2.00-2.09 on a glass card (1.70 in WebKit), 9.41-9.45 on the dark band.

### The rim in light (`rim`, item 2)

Read in a 3000 px viewport (ROOT, on full-page captures). For each selected Chip, the device
rows of its round ends (left / right) and the columns of its top and bottom edges that hold
no pixel 8 or more levels below the ground beside them. Grounds: a white card, glass's page,
the house's light card and a glass card.

| Engine | Width | Ground | rings | round 2's row | this row |
|---|---|---|---|---|---|
| Chromium | 1440 | white | plant 14/15 rows; untoned Chips' top edge partly lost (8-450 columns) | 7-39 rows each end, every column | 0 everywhere |
| Chromium | 1440 | glass's page | 0-32 rows, plant 20/24; untoned edges partly lost | 11-45 rows each end, every column | 0, but plant right 4 of 38 |
| Chromium | 1440 | house card | 0-23 rows, plant 19/20; untoned edges partly lost | 9-42 rows, every column | 0, but plant right 1 of 38 |
| Chromium | 390 | white | plant 23/25; untoned edges partly lost | 9-74 rows, every column | 0 everywhere |
| Chromium | 390 | glass's page | 0-64 rows, plant 38/41; untoned edges partly lost | 14-78 rows, every column | 0 everywhere |
| Chromium | 390 | house card | 0-44 rows, plant 33/38; untoned edges partly lost | 10-75 rows, every column | 0 everywhere |
| WebKit | 1440 | white | plant 15/18 rows; untoned Chips' top edge partly lost (8-450 columns) | not read | 0 everywhere |
| WebKit | 1440 | glass's page | 0-32 rows, plant 20/25; untoned edges partly lost | not read | 0, but plant right 5 of 38 |
| WebKit | 1440 | house card | 0-25 rows, plant 18/20; untoned edges partly lost | not read | 0 everywhere |
| WebKit | 390 | white | plant 25/28; untoned Chips' top edge partly lost | not read | 0 everywhere |
| WebKit | 390 | glass's page | 0-64 rows, plant 37/46; untoned edges partly lost | not read | 0 everywhere |
| WebKit | 390 | house card | 0-44 rows, plant 31/39; untoned edges partly lost | not read | 0 everywhere |

- On a glass card in light (a mid-tone ground) an untoned selected Chip's rim reads below the
  card on every row with the row, but for 2 of 46 rows at the right end of WebKit's icon Chip
  at 1440, where the edge reads lighter than the card instead. The pale green Chip sits
  lighter than the card, so its rim is a lighter edge, 8 or more levels from the card on
  every row, but one row at each end in WebKit at 390.
- In dark every selected Chip sits lighter than its ground, and every row and column of its
  edge reads 8 or more levels from it, on every tree.
- The rim's own pixel on the middle row reads (191, 184, 176) against a white fill with the
  row ((191, 185, 177) in WebKit), where the rings rows alone read (241, 233, 223) beside
  (255, 251, 241) and round 2's row white on white.
- The pale green pill's right end at 1440 is its pale band one device pixel wide, with no
  shade leg on that side (ROOT, rider 2).

### Home Assistant's words (`hwords`)

Best letter pixel per third (or one figure where the thirds read the same) / worst, on the
house's card, at 390 then 1440.

| Pill | 11.2.1 | rings | round 2's row | this row |
|---|---|---|---|---|
| plants (three), dark | 5.32-6.19 / 4.37-4.81 | the same | 4.91 / 4.10-4.11 | 6.82 / 5.59-5.65 |
| lamps (five), dark | 5.62-6.63 / 4.43-4.65 | the same | 4.97-5.05 / 4.16-4.21 | 6.92-7.01 / 5.73-5.80 |
| the car's glyph, dark | 4.20-4.33 / 3.46-3.51 | 5.18-5.34 / 4.20-4.28 | 4.89-4.95 / 4.18-4.22 | 6.86 / 5.69-5.75 |
| names, light | 17.49 / 4.17-4.39 | the same | the same | the same |
| the car's glyph, light | 8.91-9.00 / 3.50-3.67 | 17.66 / 4.46-5.28 | the same | the same |

WebKit, rings then the row: dark plants 5.38-6.72 / 4.37-5.58, then 6.82 / 5.59-5.76; lamps
5.62-6.63 / 4.38-4.64, then 6.92-7.01 / 5.68-5.85; the car 5.18-5.34 / 4.33-4.54, then 6.86 /
5.74-5.80. In light the names read 17.49 and the car 17.49 on both.

A lit lamp draws its disc (`bubble.css`, `.bubble[data-lamp]::before`, its tone, `z-index:
1`) over the flood and under its glyph, so a lamp's glyph does not read the flood.

### Forced colours (`forced`)

Chromium, `forcedColors: "active"`, 390 (Playwright WebKit does not force the palette). Rings
and the row read the same at every Chip: 21.00 best, 4.23-4.35 worst in light and 17.14
worst in dark; the easing tile 5.75 / 2.98 and 8.58 / 7.12. (The `sm` tag's bare text reads
3.52-5.84 on both: the read cannot hide it under forced colours.) Forced colours drop the
wash as they dropped the gradient.

### The fade (`fade`, `hfade`)

The `fade` Chip selected and cleared by a click at 390, each frame read for 800 ms: the
flood's opacity and the host's fill. Steps are the flood's distinct opacities strictly
between 0 and 1; then the first and last frame in ms after the click; fills are distinct host
fills.

| Engine | Motion | rings, in / out | rings and the row, in / out |
|---|---|---|---|
| Chromium | on | 34 steps, 64-76 → 347-359 / 34, 63-65 → 346-348 | 34, 65-69 → 348-352 / 34, 64-65 → 348 |
| Chromium | Reduce Motion | cut: 0 steps, 1 fill / cut | 12-13 steps, 14-19 → 114-127, 15-16 fills / 13, 6 → 115, 16 fills |
| WebKit | on | not read this round (round 2: 17, 76 → 359-360 / 17, 64-66 → 348-349) | 17-18, 65-74 → 357-365, 14 fills / 17, 65-66 → 349, 13-14 fills |
| WebKit | Reduce Motion | not read this round (round 2: cut / cut) | 6-7 steps, 13-16 → 116-130, 9 fills / 6, 15 → 114-115, 9 fills |

With motion on nothing changes: the flood holds for its 60 ms and lands about 285 ms later,
in and out. Under Reduce Motion the fill, the ink and the flood fade together, within 127 ms
in Chromium and 130 ms in WebKit, where the rings rows cut them.

**Home Assistant's cards** (`hfade`, a lit capsule in a shadow root that adopts the sheet
with the house's bare-`:root` rewrite, `tools/r3/hfade3.mjs`), 390: with motion on it fades
as above. Under Reduce Motion it cuts as the house builds it (glass's reduced-motion rules
hang on `:where(:root:not([data-glass-scheme-flip]))`, which the house's rewrite does not
pair with `:host`); with the gate paired with `:host` it fades.

| Engine | Reduce Motion, as built | Reduce Motion, paired with `:host` |
|---|---|---|
| Chromium, rings | cut | cut |
| Chromium, the row | cut | 12 steps, in 13-15 → 112-114, out 13 → 113, light and dark |
| WebKit, the row | cut | 6-7 steps, in 11-20 → 120-129, out 16-17 → 117, light and dark |

### The ring (`ring`)

Frames strictly between rest and full alpha as Tab gives the first selected Chip focus and
takes it away, at 390, motion on and Reduce Motion, light and dark.

| Engine | rings | rings and the row |
|---|---|---|
| Chromium | 10-11 / 11 | 11 / 11 |
| WebKit (Option-Tab) | not read this round (round 2: 5-6 / 5) | 5-6 / 5 |

## Units

`readings/unit-files.txt`: the 67 test files that read `src/styles` or the Chip, `vitest run
--maxWorkers=2`, on `rings3` and `r3`. Both: 61 files pass, 2 fail and 4 are skipped; 815
cases pass, 3 are expected fails, 13 are skipped and 1 fails, the same set
(`readings/r3/unit-failset-*.txt`): `tests/design/drive-tokens` and one case of
`tests/styles/dissolve`, which read `docs/`, absent from the tree. No unit case was added:
no test reads the flood rule or the controls' list, a source-shape check would restate the
line, and happy-dom paints nothing.

## Bytes

- The row: 2 files, 36 +, 11 −.
- The witness page's stylesheet (the library's CSS and the demo's): rings 357,510 B, with the
  row 357,957 B (+447 B); gzipped (`-9`) 57,353 B and 57,404 B (+51 B). 11.2.1 is 347,620 B
  (56,309 B). Over the earlier rings cure the row adds the same (357,190 → 357,637 B). The
  package ratchet is measured again by the landing after the build of the committed tree.
- The build keeps `linear-gradient(<wash> 0 0)` as written, with the no-`color-mix()`
  fallback `linear-gradient(var(--accent-band) 0 0)`.

## Consumers that select Chips

Each read from its origin/master with `git grep` (`mode="selectable"`, a bound mode,
`data-mode`, `chipVariants`, `glass-chip`); Home Assistant from its live branches.
- **Home Assistant**: apx/ui-r16 (`dc150766c`, 09:02) pins glass-ui 11.2.0; a newer branch,
  apx/ui-r17 (`756f7224f`, 09:12), pins 11.1.4, whose flood is the same radial gradient. On
  both, `frontend/src/tiles/chip.ts`, `tiles/css/rows.css`, `bubble.css`, `marks.css` and
  `core/sheet.ts` are as at `bb799ca34`, which the `house` page copies: `chipAttrs` puts
  `data-mode="selectable"` on its capsules, its tiles' icon Chips and a sheet head's power
  Chip; `rows.css` sets `.dark .chip-form { --accent-band-strength: 12% }` and stands its
  names above the flood. Nothing to change; one optional line for Reduce Motion (SITES). Its
  origin/master (`a820751bb`, 2026-07-05) has no Chips.
- **value.js** (`b447e4304`, pins glass-ui 11.1.0, so it takes the row only on a bump):
  `EasingSpecimenStrip.vue:113`, a strip of selectable icon Chips on the veil, each a stroked
  curve inked to the specimen's accent when on: read as the easing tile (dark 3.01-3.18 on
  11.2.1, 2.08-2.45 on rings, 2.84-2.85 with the row; ROOT rider 3). `TagChipSet.vue:21` and
  `SearchFilterBar.vue:53`: `sm` selectable Chips with no tone, read as the `sm` tag.
  `ApiStatusChip.vue` uses `chipVariants()` for a static pill; no flood.
- **atlas** (sci-report `bbcbd503`), **keyframes** (`fae4b7c4`), **fourier** (`8fa4188`),
  **daraksha** (`2ae018b`), **gaggle** (`648b2b05`): no selectable Chip.
- **The demo's Chip stories**: `chip.stage.vue` (five toned `lg` filters, Fourier and
  Legendre selected) is the only selected Chip in them, read as the `stage` page and by its
  tones on `tones`. Its Hermite tone reads as the amber above; Chebyshev, darker than any tone
  read, reads higher. `chip.vue`'s variants show a disabled selectable Chip, unselected.

## Pictures

In `readings/r3/shots/`, at 390, device scale 2:
- `tones-{page,band}-dark-390-{rings3,r2b,r3}.png`: every tone, selected beside resting, in
  dark; the oval on rings, round 2's brighter even wash, this row's.
- `tones-page-light-390-*.png`, `edge-{white,page}-light-390-*.png`,
  `zoom-{white,page}-light-lamps-edge-*.png`: the selected Chips in light, white inside a
  whole rim with this row (item 2's question).
- `edge-page-dark-390-*.png`, `zoom-page-dark-lamps-edge-*.png`: the edges in dark.
- The same in WebKit over `rings4` and `r4`: `*-{rings4,r4}-webkit.png`.

## Not run

- No device read, no headed browser, no `screencapture`, no Safari.
- Forced colours in WebKit: Playwright WebKit does not force the palette.
- The base (11.2.1) under `words`, `step`, `rim`, `fade` and `ring` this round: round 2 and
  its critic read it there, and those cells' Chip rules on 11.2.1 are unchanged since.
- `hfade` in the house's own build.
- Prettier: not installed in the main checkout's `node_modules`. The added lines keep its 88
  columns.
- The library build and `npm pack` (the landing measures the ratchet after the build of the
  committed tree), and the full unit suite (the 67 files that read the styles or the Chip
  ran).
- Round 2's row (`r2b`) in WebKit: Chromium reads it beside this row for comparison.
- The guard refused no run this round (`readings/r3/guard.log`). Chromium ran 08:39-08:54 in
  nine runs and the unit files 08:54-08:55. The WebKit reads, queued at 08:55 as five runs,
  waited on the WebKit lock, which other sessions held, until 09:17; they were withdrawn
  there, never admitted, and queued again as one run (`tools/r3/wk3.sh`) so that the lock is
  taken once. It was admitted at 09:36 and ran 09:36-09:38.

## The orchestrator's ruling at the close (2026-12-07 10:17)

The lane closed after three rounds. Round 3 holds after fixes (`critique.md`, Round 3). Every letter of a selected Chip reads 4.63:1 or above in dark, and the flood is even along the long axis in both engines. Forced colours and light read as on rings. The fade holds with and without Reduce Motion. The row (`cure.patch`, sha256 `21f804df…`) lands in the 11.2.1 landing's third part, after rings' rows 145 and 236, which it needs. The third part makes these fixes as it lands it:
- **B1, the house's figures.** SITES gives Home Assistant its own figures, read on its 12% dark band (`rows.css:241`). A lit pill against the unlit Porch Light reads 1.62 to 1.67:1 with the row, where 11.2.1 read 2.23 to 2.30 at the middle and 1.68 to 1.72 at the ends. The names read 6.8 to 7.0:1. LANDING's step section adds the house's pills. N4: the 19 to 23 levels are named as read along the middle of the pill.
- **S1, the dark rim.** The dark rule sets the wash at `inset: 0`, as the critic's trial did, so a lit Chip keeps its top catch-light and its round ends match the fill (within 0 to 2 levels). Light keeps `inset: 1px` and its whole rim. It is read again on the head in both engines, light and dark.
- **N1:** the landing takes the file as it stands. **N3:** the rings lane's value.js note takes the row's dark tag figure (5.60:1) in place of "under 4:1".
- **Rider 7:** a pale icon Chip's 2 px glyph reads 4.50:1 at its lowest WebKit pixel at 1440, above a graphic's 3:1 floor. It is recorded, not built.

The owner's questions this lane leaves, with their readings and pictures in ROOT:
- rider 1, a selected Chip in light white to its edge;
- N2, glass's own dark step from rest at 1.8 to 2.8:1, under 3:1, the cost of reading the words at 4.5:1;
- N3, value.js's easing tile at 2.84:1 in dark against a graphic's 3:1.
