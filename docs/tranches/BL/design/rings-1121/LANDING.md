# The rings lane, round 4: landing

Build seat, round 4, 2026-12-07 from 06:47 EST. Model `claude-opus-5-5`. Nothing on any branch was changed, staged or committed. `ROOT.md` holds the causes, the cures, the critics' items and the riders.

## Base and version

The readings were taken on release/11.2.1 at `fb4c2e290`, without `docs/` (`trees/base` branch `r3`, `3f4ec68`), as in round 3.

At 07:14:12 the branch moved to `3198525fd` by five dock commits: the capsule fixes in `GlassDock.vue`, `useDockClickIntegrity.ts` and `capsule.css`, two dock tests, their CHANGELOG lines and a ratchet rebind. No file of theirs is in this cure. Over `3198525fd` without `docs/` (`trees/base` branch `r4`, `fc5e338`) every apply check gives what it gave over `fb4c2e290`: each row's stack, the rows in order, `cure.patch`, and the landing orders below (`readings/r4/applycheck-3198525fd.log`).
- It carries every lane this one stacks over: the dwell fold, menus-1121 less 190, reduced-1121 01-06 and 08-13, sheets-1121's three rows, controls-1121 (its Button press commit included), surfaces-1121, demo-site, dock-1112 and the capsule fission.
- It is not tagged or published.

These rows go in:
- **11.2.1**, if its landing takes them before 11.2.1 is published. They go in before the version commit, the CHANGELOG lines join 11.2.1's section, and the ratchet is measured again after.
- **11.2.2** otherwise, over 11.2.1 as published, with the same patches. No row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`.

**The landing order.** The landing's third part lands this lane with the slider's item 70 and the Chip flood:
1. this lane's `cure.patch`, or its twelve rows in order;
2. the Chip flood's `cure.patch` (`820f8097…`), which is cut over these rows and needs 145 and 236 under it. It does not apply over the head alone, nor before this cure;
3. the slider's item 70 (`sci70-1121/cure.patch`, `6a3d937f…`), over the two or between them.

Each step is checked in `readings/r4/applycheck.log`, and over `3198525fd` in `applycheck-3198525fd.log`.

11.2.1's reduced-motion lead says a Switch's thumb still changes in one frame under reduced motion. With 142, the thumb's colour and lift fade there; its travel still moves in one frame. If the rows go into 11.2.1, the lead's "a Switch's thumb" can become "a Switch's thumb as it slides".

No row adds a public name, an export or a public custom property, so none goes to 11.3.0. The four new custom properties are private (underscored), as `--_transition-reduced` is:
- `--_focus-ring-rest` (236);
- `--_button-host-press` (147);
- `--_button-tone-ink` (145), a quiet Button's ink while hovered, held or on, which only the destructive tone sets;
- `--_value-mark-default` (145), which only the Slider sets; `value-marks.css` now says it is private to glass and that a site sets `--value-mark-color` (round 3's N5).

## The patches

`cure.patch` is the twelve rows below, in this order, from the base (`git format-patch --stdout`):
- sha256 `e08af06ce37ce51f4473001615aa4f196b8461956e0554ca473a15cbaa0cc316`;
- 2,980 lines;
- 48 files, +783 −263.

Each row patch is `git format-patch` of its commit on `trees/cure` branch `r4`. "Alone" means the row applies over the base by itself; "on" names the smallest set of earlier rows it needs (`tools/r4/stack.py`: each earlier row is dropped in turn, from the last back, while the rest and the row still apply). The checks are `tools/r4/applycheck.sh`, logged in `readings/r4/applycheck.log`.

| Row | State | Stack | Patch | Diffstat | sha256 (first 16) |
|---|---|---|---|---|---|
| 137 | ready, unchanged | alone | `rows/0001-137-every-focus-ring-painted-through-focus-ring-shad.patch` | 8 files, 84 +, 47 - | `369f06d4615c6d41` |
| 138 | ready, unchanged | on 137 | `rows/0002-138-a-focus-ring-follows-its-control-s-round-shape.patch` | 2 files, 5 +, 1 - | `690ef1b5ee47a1b7` |
| 140 | ready, unchanged | on 137 and 138 | `rows/0003-140-a-focus-ring-is-drawn-in-the-ring-s-colour-token.patch` | 20 files, 48 +, 83 - | `591724ca86760360` |
| 139 | ready, unchanged | alone | `rows/0004-139-a-scroller-s-and-a-tab-s-ring-show-whole-and-a-p.patch` | 5 files, 69 +, 2 - | `3979d228b5616cc4` |
| 141 | ready, unchanged | alone | `rows/0005-141-the-light-glass-Dialog-s-words-read-4.5-1.patch` | 2 files, 25 +, 5 - | `a2e997e5d9a89542` |
| 142 | ready, unchanged | alone | `rows/0006-142-a-disabled-Switch-s-thumb-and-face-recede.patch` | 3 files, 34 +, 13 - | `f9cfd6b80da23c23` |
| 143 | ready, unchanged | alone | `rows/0007-143-the-light-Chip-is-its-fill-and-rim-an-icon-Chip-.patch` | 4 files, 59 +, 29 - | `484c8d8a9858397b` |
| 144 | in review: a disabled toggle that is on keeps the disabled ink | alone | `rows/0008-144-a-pressed-quiet-Button-shows-it-is-on-and-a-sort.patch` | 2 files, 63 + | `3b0ae3b6a4998cc9` |
| 147 | ready, unchanged diff (new parent) | alone | `rows/0009-147-under-reduced-motion-a-pressed-Button-s-fill-ste.patch` | 1 file, 28 +, 9 - | `c89a921a6f492d7a` |
| 145 | in review: B1 cured (the engaged ink), N5 cured (the comment) | on 144 | `rows/0010-145-a-Badge-s-md-rung-steps-and-disabled-destructive.patch` | 9 files, 72 +, 16 - | `443ab6d5585efd4c` |
| 235 | ready, unchanged diff | on 137, 138 and 139 | `rows/0011-235-under-forced-colours-a-disabled-Button-reads-dis.patch` | 4 files, 46 + | `f582e70699351e35` |
| 236 | ready, unchanged diff; its stack corrected (N1) | on 137, 138, 140, 139, 142 and 144 | `rows/0012-236-every-focus-ring-tweens-its-ink-in-and-out.patch` | 28 files, 294 +, 102 - | `3e19ff559969dead` |

- "Unchanged" means the row's diff is round 3's (`git range-diff r3~12..r3 r4~12..r4` marks it `=`). 147, 235 and 236 sit on new parents, so their patches' index lines and hashes changed with their diffs unchanged.
- 236 does not need 235 (round 3 named it). The two share four files but no hunk, so 236 applies with or without it.
- The rows in order apply, and so does `cure.patch`.

## The witnesses

Every reading is base / cure: each tree's own build of the witness page (`tools/w`, built into `trees/<tree>/w-dist` at 06:56), served by a route on a fake host. Chromium 149.0.7827.55 and Playwright WebKit 26.5 run headless, one browser per run, with a fresh context per tree, scheme and pointer, and everything closed in `finally`. Contrast is read from pixels: the words are made clear, with transitions off, to read the ground under them, and the figure is the lowest ratio of the words' computed ink over every ground pixel.

### Round 4's reads (`tools/r4/probe.mjs`, mount `r4.vue`)

The reads are `readings/r4/chromium.json` (fine and coarse pointer) and `webkit.json` (fine pointer), motion on, light and dark.

**144 and 145, a quiet toggle's words (B1).** A destructive and a neutral quiet Button, off and on (`aria-pressed="true"`), on the page and on a light card (`.glass-resting`). Each is read at rest, hovered (the pointer at its far end, 600 ms) and held (the pointer down, 600 ms). Base / cure; rest, hovered, held:

| Destructive quiet | Light, page | Light, card | Dark, page | Dark, card |
|---|---|---|---|---|
| off, Chromium | 4.40 / 6.71, 4.06 / 8.20, 3.66 / 7.39 | 3.34 / 5.10, 3.12 / 6.29, 2.82 / 5.70 | 5.43 / 5.43, 5.10 / 6.68, 4.51 / 5.91 | 5.68 / 5.68, 5.34 / 7.00, 4.69 / 6.15 |
| on, Chromium | 4.40 / 7.34, 4.06 / 6.85, 3.66 / 6.16 | 3.34 / 5.75, 3.12 / 5.40, 2.82 / 4.90 | 5.43 / 5.99, 5.10 / 5.50, 4.51 / 4.83 | 5.68 / 6.23, 5.34 / 5.72, 4.69 / 5.01 |
| off, WebKit | 4.40 / 6.71, 4.09 / 8.25, 3.65 / 7.37 | 3.36 / 5.12, 3.16 / 6.39, 2.81 / 5.67 | 5.43 / 5.43, 5.07 / 6.65, 4.57 / 5.99 | 5.70 / 5.70, 5.34 / 7.01, 4.77 / 6.25 |
| on, WebKit | 4.40 / 7.37, 4.09 / 6.87, 3.65 / 6.17 | 3.36 / 5.67, 3.16 / 5.38, 2.81 / 4.93 | 5.43 / 5.99, 5.07 / 5.48, 4.57 / 4.83 | 5.70 / 6.25, 5.34 / 5.75, 4.77 / 5.06 |

- The base has no on fill, so its toggle that is on reads as one that is off.
- The cure's inks: light rest rgb(158 42 36), engaged rgb(119 41 34); dark rest rgb(253 104 92), the full `--destructive`, engaged rgb(252 146 133).
- The lowest figure on the cure is 4.83 (dark, on, held, on the page, in both engines). In light it is 4.90 (on, held, on a card; 4.93 in WebKit). At rest in light it is 5.10 (off, on a card; 5.12 in WebKit).
- Round 3's cure read 4.35, 4.08 and 3.71 for a light toggle that is on, on a card, and 4.57, 4.20 and 3.68 for a dark one on the page (the critic's figures).

**The same toggles on a coarse pointer** (Chromium's mobile emulation, cell `qc`; `(hover: hover)` false, `(pointer: coarse)` true). Rest and held:
- Destructive: the same figures as on a fine pointer, rest and held, in both schemes. On the base a held toggle that is off kept its resting ink (2.82 on a light card).
- Neutral, held: 3.81 / 12.30 on a light page, 3.53 / 9.41 on a light card, 4.35 / 8.96 on a dark page and 6.05 / 9.40 on a dark card. The base held the muted ink over the 0.12 fill.

**The neutral quiet toggle** (fine pointer). On reads 7.43 and up on the cure under every fill, in both schemes. At rest its muted words read 4.87 on a light page and 4.49 on a light card, on both trees (ROOT rider 19).

**A disabled toggle that is on (144).** The base draws no on fill; the cure draws the on fill under the disabled ink, 0.6 of the page's ink: 12.80 and 10.03 (destructive, page and card) and 12.03 and 9.36 (neutral) in light; 10.52, 10.93, 9.07 and 9.50 in dark. WebKit reads within 0.35: 13.12, 10.08, 12.37 and 9.44 in light, 10.51, 10.97, 8.93 and 9.36 in dark.

**Home Assistant's lead glyphs (S1)** (cell `ha`; the glyph's stroke against the brightest ground pixel under it):

| Lead glyph | Light | Dark |
|---|---|---|
| lit lamp | rgb(91 70 51) 8.87 / rgb(28 25 23) 17.49 | rgb(213 208 200) 4.73 / rgb(233 230 226) 5.84 |
| lit fan, no tone | 8.58 / 16.92 | 5.04 / 6.22 |
| lit bubble | 8.85 / 17.46 | 4.41 / 5.45 |
| unlit | 5.60 / 6.44, the same ink | 9.83 / 9.83 |

WebKit reads the same within 0.03 (`readings/r4/webkit.json`).

**The grow-light edge (S2)** (cell `ha`, the edge's outline alpha and offset each frame as `data-edge` goes and comes back):

| | Base | Cure | Cure with the site's line |
|---|---|---|---|
| out, Chromium | 1 at `-2px`, then none | 1 at `-2px`, then 1, 0.98, 0.91 … 0 at `2px` | 1, 1, 0.92, 0.76 … 0, all at `-2px` |
| in, Chromium | none, then 1 at `-2px` | 0, then 0.09 … 1 at `-2px` | 0, then 0.02 … 1 at `-2px` |
| out, WebKit | 1 at `-2px`, then none | 1 at `-2px`, then 1, 0.87, 0.48 … 0 at `2px` (dark: 0.94, 0.63 …) | 1, 1, 0.97, 0.69 … 0, all at `-2px` |
| in, WebKit | none, then 1 at `-2px` | 0, then 0.06 … 1 at `-2px` | 0, then 0.03 … 1 at `-2px` |

In Chromium the light and dark frames match within 0.02. Chromium's first read (`chromium.json`) showed one frame at alpha 1 near the end of the fade on the tile with the site's line, in both schemes. A second read that records each frame's colour (`chromium-2.json`) found the same kind of frame on the other tile: an alpha of 5.2e-7, which Chromium writes in exponent form and the probe's pattern read as 1. Nothing paints there; the probe now takes the exponent form. Its fine and coarse cells read the same as the first read, to the hundredth.

**The `:host` pair in WebKit (round 3's N4 and N7).** Home Assistant's tiles under Reduce Motion with glass's reduced gate paired with `:host` (`tools/r3/probe.mjs`, `R3_PAIR=1`, mount `ha`; `readings/r4/webkit-reduced-pair.json`):
- the cure's lit and unlit tiles' rings fade in and out with 4 mid frames each way (17 ms frames), light and dark, in Home Assistant's ring ink, rgb(28 25 23) and rgb(186 183 171);
- the base cuts them to 0.48 in one frame.

The round 3 critic read the same in Chromium (8 mid frames each way). The note to Home Assistant now says the change was read in both engines.

### Every focusable atom's ring on this base (round 1's cell `rings`, `readings/r4/r1rings-*.json`)

The 11.2.1 landing's second part asked for the ring cells on the dock's toggle and the pager to be read again over this base. The cell reads each atom's ring by keyboard focus, as its lowest centreline sample over four grounds: the page, a card, a tinted card and a glass sheet (`tools/r2/ringsumm.py`).
- Chromium: every atom reads as round 2 read it on round 2's base, to the hundredth, in light and dark. DarkModeToggle reads 1.67-1.76 / 10.16-15.71 in light and 1.55-1.72 / 4.70-8.29 in dark; the pager dot 2.25-2.81 / 5.22-11.11 and 3.07-4.08 / 5.48-8.85.
- WebKit: every atom reads as round 2 read it on round 2's base, to the hundredth, in light and dark. DarkModeToggle reads 1.76-1.84 / 10.22-15.71 in light and 1.62-1.86 / 4.70-8.30 in dark; the pager dot 2.53-2.82 / 7.49-11.18 and 3.05-4.08 / 5.64-8.57.
- Round 1's table below gives every atom's figures.

### Round 3's reads (`tools/r3/probe.mjs`)

The reads are `readings/r3/chromium.json` (motion on), `chromium-reduced.json` (Reduce Motion; the `rows` and `ha` cells) and `webkit.json` (motion on, read at 05:58, before round 3's last two changes). The rows these cells read (143, 145's Chip half and 236) are unchanged in round 4. The round 3 critic read WebKit's final cells (`critic-r3/readings/seat-r3-webkit*.json`).

**145 and 143, a selected Chip's words (K2).** Mount `k3.vue`: selected Chips in green `oklch(0.62 0.17 150)`, amber `oklch(0.82 0.14 80)`, `var(--viz-fourier)` and no tone, each on the page and on a resting card.

| Selected Chip | Light, core | Dark, core | Dark, edge | Dark, brightest pixel |
|---|---|---|---|---|
| green tone | 3.01 / 5.84 | 5.69 / 5.65 | 4.79 / 5.91 | 3.53 / 4.36 |
| amber tone | 2.72 / 5.31 | 4.61 / 4.39 | 3.75 / 4.63 | 2.71 / 3.34 |
| `var()` tone | 3.10 / 17.49 | 5.42 / 5.39 | 4.55 / 5.61 | 3.33 / 4.11 |
| no tone | 3.23 / 17.49 | 5.11 / 4.96 | 4.23 / 5.22 | 3.11 / 3.83 |

- **Chromium.** The page and the card read the same. In light the base's ink was 8.4 to 8.9 as computed, but the flood painted over it.
- **WebKit:**
  - light: 3.09, 2.73, 3.10, 3.25 / 5.84, 5.31, 17.49, 17.49;
  - dark core: 5.72, 4.62, 5.42, 5.11 / 5.74, 4.41, 5.40, 4.96;
  - dark brightest pixel: 3.53, 2.71, 3.33, 3.11 / 4.36, 3.34, 4.11, 3.83.
- **The dark brightest pixel stays under 4.5 for every tone** on both trees. That is the dark flood's own strength (ROOT rider 17).

**143, a toned Chip's tint (`tint`).**

| Cell | Chromium, base / cure | WebKit, base / cure |
|---|---|---|
| A static toned Chip paints its tint (`--glass-fill-tinted`) | transparent / `oklab(0.62 -0.147 0.085 / 0.12)`, light and dark | the same |
| Its page plate in light | (222, 203, 179) / (210, 211, 179) | (221, 203, 183) / (207, 211, 182) |
| Its words on a light card | 3.74 / 3.94 | 4.55 / 4.73 |
| A toned pressable Chip at rest | no tint on either tree | no tint on either tree |
| That pressable Chip's words on a light card | 3.74 / 4.24 | 4.55 / 5.21 |

Dark words read 8.61 to 10.49 on every tree and engine.

**145, the light destructive quiet Button (round 3's S1).** Superseded by round 4's reads above: round 3 read only a Button that is off, at rest and hovered, with one ink for every state.

**236, a pointer-opened list's row (K3).** Cell `rows`: open a Select with the pointer, then press Shift (moves nothing) or ArrowDown. Each frame reads the focused row's outline alpha.

| | Base | Cure |
|---|---|---|
| The row at rest after the pointer open | `none`, in the words' ink | `solid`, clear |
| Shift, Chromium | 0.48 from the first frame | 0, 0.02, 0.08, 0.24, 0.44, 0.65, 0.77, 0.86, 0.91, 0.96, 0.98, 1 |
| Shift, WebKit | 0.48 from the first frame | 0, 0.07, 0.42, 0.76, 0.91, 0.98, 1 |
| ArrowDown | the next row at 0.48 from the first frame | the next row fades in the same way; the row that had focus stays at 0 |

These hold light and dark, and in Chromium under Reduce Motion. The colour fades from clear to the ring's ink, rgb(28 25 23) in light and rgb(186 183 171) in dark.

**Home Assistant (K1).** Mount `ha.vue`, in a shadow root as Home Assistant draws its tiles (ROOT gives the build).

| Cell | Chromium, base / cure | WebKit, base / cure |
|---|---|---|
| Five lit capsules, light | 17.49 / 17.49 | 17.49 / 17.49 |
| The same, dark, brightest pixel | 4.92-5.03 / 4.92-5.03 | 4.92-5.03 / 4.92-5.03 |
| The same, dark, edge and core | 6.61-6.69 and 6.31-6.53, both trees | 6.61-6.69 and 6.29-6.53, both trees |
| An unlit capsule, light | 5.60 / 6.44 | 5.62 / 6.44 |
| An unlit capsule, dark | 9.83 / 9.83 | 9.84 / 9.84 |
| An on bubble with a state fill, centre, light | (255, 255, 255) / (192, 226, 203) | not read |
| The same, dark | (106, 122, 80) / (93, 112, 72) | not read |
| A lamp disc (`::before`, z-index 1) | (237, 197, 112) on both | not read |
| A tile's ring, motion on | cuts to 0.48 / 8 mid frames each way, at full alpha | cuts to 0.48 / 4 mid frames each way |
| A tile's ring, Reduce Motion | cuts to 0.48 / cuts to 1 | not read |

- The lit tiles' tint reads transparent on both trees: no lamp tint paints on a pressable Chip.
- The unlit capsule's veil steps from `calc(.14 + 1 * .04)` to `calc(.14 - 1 * .04)`.

### Round 2's ring reads, on this base in WebKit (`tools/r2/probe.mjs`, `readings/r3/r2rings-webkit.json`)

**236, every ring.** The witness reads 28 rings frame by frame after a keyboard focus and again after the blur, and `tools/r2/tally.py` counts a ring as tweening when two or more frames fall between rest and full both ways.
- The rings: Button, quiet Button, Chip, Switch, Checkbox, Radio, Input, Select, the Slider's track, a range's end, the sortable handle, a Timeline mark, a tab, an underline tab, ToggleGroup, FadingScroll, DarkModeToggle, a selectable Card, the command field, the popover plate, a ring on a glass rung, the disclosure trigger, the menu trigger, the input bar, `.interactive-item`, a sort header, a DataTable card, and the Dialog's close.
- WebKit, motion on, on this base: 0 / 28 in light and 0 / 28 in dark.
- The other cells in the same read hold round 2's figures on this base:
  - `selectedCard` changes 1,676 / 1,692 px under focus in light and 1,676 / 1,688 in dark. An unselected card changes 1,680 / 1,692 and 1,676 / 1,688. The selection band reads 2.95 in light and 3.54 in dark.
  - `disable`: 1 / 13 distinct thumb values each way.
  - `quietOn`: fill alpha 0.12, 0.17 and 0.24 at rest, hovered and held. In oklab ×100, rest to hover is 3.21 and 3.53, and hover to press 4.73 and 5.11, light and dark.

### Round 2's reads, on round 2's base (`readings/r2/`)

These cover rows 137, 138, 140, 139, 141, 142, 144 and 235, whose diffs are unchanged. Of the files this cure touches, the base moved only `dark-mode-toggle.css`, the dock's `styles/index.css` and `PagerDots.vue`.

**236, every ring, all engines and preferences.**

| Engine | Motion | Light, base / cure | Dark, base / cure |
|---|---|---|---|
| Chromium | on | 0 / 28, then 0 / 27 | 0 / 27, then 0 / 28 |
| Chromium | Reduce Motion | 0 / 28 | 0 / 28 |
| WebKit | on | 0 / 28 | 0 / 28 |
| WebKit | Reduce Motion | 0 / 28 | 0 / 28 |

- In each Chromium read with motion on, the Dialog's close missed one scheme. That page's frames come about 40 ms apart under the plate's blur, so its fade showed one step on the way in (0, 0, 0.88, 1).
- A Button's ring reads 0, 0, 0.02, 0.09, 0.24, 0.46, 0.61, 0.78 … 1 in Chromium (frames 8 ms apart). In WebKit it reads 0, 0, 0.09, 0.50, 0.78, 0.92 … 1 (17 ms apart).

**235 and 236 under forced colours** (Chromium, `chromium-forced.json`).
- Every one of the 27 rings on the r2 page rests at `none` and draws `solid` Highlight under focus, light and dark.
- On the base the sortable handle, the Timeline mark and the popover plate drew no ring. The tabs and FadingScroll drew the browser's `auto` ring.

**147, the press under Reduce Motion, with a host fill.** In oklab ×100, hover to press, light then dark:

| | Chromium base / cure | WebKit base / cure |
|---|---|---|
| secondary | 2.40 and 1.96 / 4.41 and 5.48 | 2.20 and 2.05 / 4.39 and 5.47 |
| host-filled primary | 0 and 1.34 / 2.83 and 3.40 | 0 and 1.34 / 2.83 and 3.40 |

**236, an invalid control's ring** (`invalid`).
- At rest the face's outline is `none` on the base and `solid`, clear, on the cure.
- Under focus it is `solid` in the destructive ink on both trees, light and dark, in both engines.

### Round 1's cells, read on round 2's base (`readings/r2/r1cells-*.json`)

A ring's figure is the lowest centreline sample over four grounds: the page, a card, a tinted card and a glass sheet (`tools/r2/ringsumm.py`).

**137, 138, 140, 234 and 146's two rings, the rings at 3:1.** Chromium, then WebKit:

| Ring | Light, base / cure | Dark, base / cure |
|---|---|---|
| Button, quiet, Chip, Switch, Checkbox, Radio, Input, Select, ToggleGroup, disclosure | 2.62-3.23 / 8.54-15.71; 2.59-3.18 / 8.59-15.71 | 3.03-4.24 / 4.58-8.32; 3.04-4.23 / 4.59-8.32 |
| Slider track (O-104 row 1) | 1.97-2.11 / 9.85-15.16; 1.96-2.10 / 9.91-15.14 | 1.74-2.04 / 4.61-8.05; 1.78-2.10 / 4.63-8.05 |
| sortable handle | 1.99-2.11 / 10.16-15.71; 1.99-2.11 / 10.22-15.71 | 1.74-2.06 / 4.70-8.29; 1.78-2.10 / 4.70-8.30 |
| DarkModeToggle | 1.67-1.76 / 10.16-15.71; 1.76-1.84 / 10.22-15.71 | 1.55-1.72 / 4.70-8.29; 1.62-1.86 / 4.70-8.30 |
| sort header | 2.74-2.93 / 10.16-12.95; 2.76-2.93 / 10.22-12.95 | 3.27-4.11 / 5.35-8.29; 3.25-4.11 / 5.29-8.30 |
| a range's end (146) | 2.82-2.86 / 9.96-12.12; 2.83-2.90 / 10.01-12.21 | 2.70-3.23 / 3.80-5.08; 2.70-3.12 / 3.78-4.84 |
| the command field (146, `palette`) | 2.51 / 8.55; 2.46 / 7.44 | 6.25 / 8.47; 6.34 / 7.45 |
| pager dot (138) | 2.25-2.81 / 5.22-11.11; 2.53-2.82 / 7.49-11.18 | 3.07-4.08 / 5.48-8.85; 3.05-4.08 / 5.64-8.57 |

- The Timeline mark's and the hue thumb's arcs cross their fills (riders 3 and 4).
- O-225's census: on the base nine rules read `var(--focus-ring-shadow`, comments excluded; on the cure none does.

**137, the selected card (B1).** A keyboard focus on the selected card changes 1,699-1,703 px in Chromium and 1,688-1,692 in WebKit, as on an unselected card. The selection's band reads 2.93-2.95:1 against the selected fill in light and 3.54-3.55 in dark. The border, in `--focus-ring-color`, carries the 3:1 in light.

**139.**
- SegmentedTabs: 1.60-3.42 / 4.52-7.81 in light and 5.02-8.12 / 5.41-7.43 in dark in Chromium; 1.65-1.94 / 6.69-9.07 and 1.96-2.55 / 5.01-6.93 in WebKit.
- FadingScroll: 1.00 / 9.72-14.76 and 1.00 / 4.37-7.66 in Chromium; 1.00 / 9.81-14.90 and 1.00 / 4.44-7.76 in WebKit.
- `pick`: after a pointer pick, the Select trigger and the dock's Select draw the ring on the base, and not on the cure. A key pressed in the list brings it back, in both engines and both schemes.

**141.** Light words 3.36-3.39 / 8.12-8.19, the muted line 1.27 / 5.34, a labelled Separator's word 1.26 / 5.30. Dark unchanged at 9.05-14.10. WebKit is within 0.15.

**142.**
- `states`: a disabled off Switch moves 5.5 % of its pixels on the base and 10.9-25.3 % on the cure, and an on one 25.8 % and 38.3 %.
- `disable`: 1 / 13-16 distinct thumb values each way, in both engines, with and without Reduce Motion (8-9 in WebKit under Reduce Motion).

**143 and 145's Chip half** (light, Chromium).
- A resting Chip's words on a card: 4.10 / 4.64 (row 59's 4.09). On the page: 5.61 / 6.46.
- An icon Chip at `lg` drew an 8x24 px glyph in a 48 px box. It now draws a 16 px glyph with no pad.

**144 and 147, the press cells.** In oklab ×100, Chromium:

| Cell | Light, base / cure | Dark, base / cure |
|---|---|---|
| a quiet Button on against off | 0 / 7.24-8.02 | 0 / 9.44-9.76 |
| an on toggle, rest to hover and hover to press | — / 3.21 and 4.73 | — / 3.42 and 5.21 |
| a sort header's hover, fine pointer | 0 / 2.84-3.15 | 0 / 4.03-4.25 |
| secondary press past the hover, Reduce Motion | 2.15-2.40 / 3.58-4.41 | 1.96-1.98 / 5.32-5.48 |
| secondary press from rest, coarse pointer, Reduce Motion | 1.89-2.43 / 10.08-12.83 | 7.37-7.74 / 10.89-11.06 |

**145.**
- Badge `md` is 24 / 28 px tall (`sm` 24, `lg` 34).
- A disabled Button's words: light 2.57-3.14 / 3.14-4.05, dark 3.71-4.24 / 4.63-5.48.
- LabeledField's description in light: 4.50-4.87 / 6.08-7.39.
- A Slider's marks, solid pixels: 2.12 / 15.76 in light and 2.70 / 13.09 in dark.

**235** (`r1cells-chromium-light-forced.json`).
- A Button disabled through `aria-disabled` drew its words in LinkText on the base and draws them in GrayText on the cure.
- The rings with no forced arm on the base read 1.00 there and 11.31 on the cure.
- `slidefc` (row 210's forced-colours half): the Slider keeps its track's ring and the range its thumb's after a focus and two arrows, on both trees.

**Row 64 (d)** is read, not built (rider 1).

## Units and types

- **Round 4** (`tools/unit.sh`, `vitest run --maxWorkers=2`, `readings/r4/unit-cure.log`): the 57 unit files the round 3 critic listed as reading a file the cure touches (`critic-r3/touched-tests.txt`, browser tests left out) pass on the round 4 cure, 693 tests and 2 expected failures. The one failing file is `tests/design/drive-tokens.test.ts`, which reads `docs/design/tunable-anim.md`, absent from these trees; it fails on the base too. The fail set equals the critic's on round 3's cure (`unit-failset-cure.txt`).
- Round 4 changed no TypeScript or Vue file, so round 3's `vue-tsc --noEmit` pass on the cure stands (`readings/r3/typecheck-cure.log`).
- **Round 3's full suite** on its cure (`readings/r3/unit-full-cure.log`): 3,062 passed and 39 failed in 12 files, the 42-line fail set round 2 read on its base too. Those tests need `dist/`, `dist-demo/` or `docs/`.

## Beside

- dock-1112 and the capsule fission are on the base.
- **The Chip flood** (`chip-flood-1121`, round 2, `cure.patch` `820f8097…`) is cut over this lane's rows: it applies after this cure and not before it, nor over the head alone (`readings/r4/applycheck.log`). Round 4 touches none of the hunks it rests on (`glass-chip.css`, `a11y-overrides.css`). Its round 1 base cut and its re-cut over rings are withdrawn.
- **The slider's item 70** (`sci70-1121/cure.patch`, `6a3d937f…`) applies with this cure in both orders, and over this cure and the Chip flood in either place.

## Not run

- **WebKit under forced colours.** Playwright WebKit matches `(forced-colors: active)` but does not force the palette (`readings/r1-webkit-forced-support.log`). Safari ships no forced-colours mode. Round 4's ink changes do not reach forced colours, where a Button's words take the system's colours (235).
- **A coarse pointer in WebKit.** The touch-screen press is read in Chromium's mobile emulation only.
- **Round 2's ring tweens on round 4's cure.** Round 4 changed only the Button's words and one comment, which no ring reads. The round 3 critic read the 28 rings frame by frame on round 3's cure on this base, in Chromium with motion on, under Reduce Motion and under forced colours, and in WebKit under Reduce Motion (`critic-r3/readings/seat-r2-*.json`); this seat read WebKit with motion on (`readings/r3/r2rings-webkit.json`).
- **Unmounted rings.** Constellation, the music staff's window and the enlarged view's trigger take the same rule as the read rings, but the witness page does not mount them.
- **Home Assistant** was read as built in the witness, not in its own build.
- No device read, no headed browser, no `screencapture`.
