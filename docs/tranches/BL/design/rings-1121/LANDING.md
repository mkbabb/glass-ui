# The rings lane, round 3: landing

Build seat, round 3, 2026-12-07 from 05:40 EST. Model `claude-opus-5-5`. Nothing on any branch was changed, staged or committed. `ROOT.md` holds the causes, the cures, the critic's items and the riders, and the one run the guard refused.

## Base and version

The base is release/11.2.1 at `fb4c2e290`, without `docs/` (`trees/base` branch `r3`, `3f4ec68`).
- It is round 2's base (`ac9de04cd`) plus 22 commits: the dock lane's fixes, the capsule fission, a LabeledSwitch fix and their CHANGELOG, ceiling and ratchet commits.
- It carries every lane this one stacks over: the dwell fold, menus-1121 less 190, reduced-1121 01-06 and 08-13, sheets-1121's three rows, controls-1121 (its Button press commit included), surfaces-1121, demo-site, dock-1112 and the capsule fission.
- It is not tagged or published.

These rows go in:
- **11.2.1**, if its landing takes them before 11.2.1 is published. They go in before the version commit, the CHANGELOG lines join 11.2.1's section, and the ratchet is measured again after.
- **11.2.2** otherwise, over 11.2.1 as published, with the same patches. No row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`.

11.2.1's reduced-motion lead says a Switch's thumb still changes in one frame under reduced motion. With 142, the thumb's colour and lift fade there; its travel still moves in one frame. If the rows go into 11.2.1, the lead's "a Switch's thumb" can become "a Switch's thumb as it slides".

No row adds a public name, an export or a public custom property, so none goes to 11.3.0. The four new custom properties are private (underscored), as `--_transition-reduced` is:
- `--_focus-ring-rest` (236);
- `--_button-host-press` (147);
- `--_button-tone-ink` (145), which replaces round 2's `--_button-on-ink`;
- `--_value-mark-default` (145).

## The patches

`cure.patch` is the twelve rows below, in this order, from the base:
- sha256 `6ea3f53a41bca25c74b8dea5912beb066ad2fdeb8b2d24e58ce4752922ff9564`;
- 2,948 lines;
- 48 files, +767 −262.

Each row patch is `git format-patch` of its commit on `trees/cure` branch `r3`. "Alone" means the row applies over the base by itself; "on" names the rows it needs first. The checks are `tools/r3/applycheck.sh`, logged in `readings/r3/applycheck.log`.

| Row | State | Stack | Patch | Diffstat | sha256 (first 16) |
|---|---|---|---|---|---|
| 137 | ready, unchanged | alone | `rows/0001-137-every-focus-ring-painted-through-focus-ring-shad.patch` | 8 files, 84 +, 47 - | `369f06d4615c6d41` |
| 138 | ready, unchanged | on 137 (the dock lane moved its context) | `rows/0002-138-a-focus-ring-follows-its-control-s-round-shape.patch` | 2 files, 5 +, 1 - | `690ef1b5ee47a1b7` |
| 140 | ready, unchanged | on 137 and 138 | `rows/0003-140-a-focus-ring-is-drawn-in-the-ring-s-colour-token.patch` | 20 files, 48 +, 83 - | `591724ca86760360` |
| 139 | ready, unchanged | alone | `rows/0004-139-a-scroller-s-and-a-tab-s-ring-show-whole-and-a-p.patch` | 5 files, 69 +, 2 - | `3979d228b5616cc4` |
| 141 | ready, unchanged | alone | `rows/0005-141-the-light-glass-Dialog-s-words-read-4.5-1.patch` | 2 files, 25 +, 5 - | `a2e997e5d9a89542` |
| 142 | ready, unchanged | alone | `rows/0006-142-a-disabled-Switch-s-thumb-and-face-recede.patch` | 3 files, 34 +, 13 - | `f9cfd6b80da23c23` |
| 143 | in review: only a static Chip paints its tint (K2, S2) | alone | `rows/0007-143-the-light-Chip-is-its-fill-and-rim-an-icon-Chip-.patch` | 4 files, 59 +, 29 - | `484c8d8a9858397b` |
| 144 | ready, unchanged | alone | `rows/0008-144-a-pressed-quiet-Button-shows-it-is-on-and-a-sort.patch` | 2 files, 55 + | `6c5e51ac69771587` |
| 147 | ready: the comment names the switch (N4) | alone | `rows/0009-147-under-reduced-motion-a-pressed-Button-s-fill-ste.patch` | 1 file, 28 +, 9 - | `3d370820a8ede0af` |
| 145 | in review: K2 cured (the flood under the words, the page's ink in dark), S1 cured (30 %, the hover keeps the ink) | on 144 | `rows/0010-145-a-Badge-s-md-rung-steps-and-disabled-destructive.patch` | 9 files, 64 +, 15 - | `28d2079004681d8f` |
| 235 | ready, unchanged | on 137, 138 and 139 | `rows/0011-235-under-forced-colours-a-disabled-Button-reads-dis.patch` | 4 files, 46 + | `9a6438027d65d29f` |
| 236 | in review: K3 cured (a pointer-opened row rests clear) | on 137, 138, 140, 139, 142, 144 and 235 | `rows/0012-236-every-focus-ring-tweens-its-ink-in-and-out.patch` | 28 files, 294 +, 102 - | `7cbcb929ac1a5082` |

- "Unchanged" means the row's diff is round 2's (`git range-diff r2~12..r2 origin/r3..r3` marks it `=`).
- "In review" marks a row this round changed for a blocking or should-fix item.
- The rows in order apply, and so does `cure.patch`.

## The witnesses

Every reading is base / cure: each tree's own build of the witness page (`tools/w`, built into `trees/<tree>/w-dist`), served by a route on a fake host. Chromium 149.0.7827.55 and Playwright WebKit 26.5 run headless, one browser per run, with a fresh context per tree and scheme and everything closed in `finally`. Contrast is read from pixels: the words made clear to read the ground, then the words' ink against the ground under them.
- "Brightest pixel" is the minimum over every ground pixel under the words.
- "Edge" is the ground 7 px inside the element's edge.
- "Core" is the painted letters' core against the ground.

### Round 3's reads (`tools/r3/probe.mjs`)

The reads are `readings/r3/chromium.json` (motion on), `chromium-reduced.json` (Reduce Motion; the `rows` and `ha` cells) and `webkit.json` (motion on, read at 05:58; see Not run).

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

**145, the light destructive quiet Button (S1).** Mount `k3.vue`, cells `dq-page` and `dq-card`, at rest and hovered.

| Light | Chromium, base / cure | WebKit, base / cure at 25 % | 30 % against WebKit's grounds, computed |
|---|---|---|---|
| page, rest | 4.40 / 6.71 | 4.40 / 6.24 | 6.73 |
| page, hovered | 4.09 / 6.20 | 4.09 / 5.80 | 6.25 |
| card, rest | 3.34 / 5.10 | 3.36 / 4.77 | 5.13 |
| card, hovered | 3.15 / 4.76 | 3.16 / 4.49 | 4.84 |

- Dark is unchanged: 5.07 to 5.68 on both trees, in both engines.
- The computed column takes the 30 % ink against the ground pixels WebKit painted. The same computation against Chromium's grounds gives Chromium's painted figures within 0.02 (`readings/r3/dq.log`).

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

- **The full unit suite on the cure** (`vitest run --maxWorkers=2`, `readings/r3/unit-full-cure.log`): 3,062 passed and 39 failed in 12 files.
  - The fail set (`unit-failset-cure.txt`, 42 lines with the three files that fail to load) is round 2's line for line.
  - Round 2 read that set failing on its base too. Those tests need `dist/`, `dist-demo/` or `docs/`, which these trees do not have.
- **After this round's last changes**, the 14 test files they touch were run again: 346 passed and 2 expected failures (`unit-late-cure.log`).
- **`vue-tsc --noEmit`** passes on the cure (exit 0, empty `typecheck-cure.log`).

## Beside

- dock-1112 and the capsule fission are on the base now. Round 2's checks against them are spent.
- sci70-1121's `cure.patch` (`6a3d937f8654`, over release/11.2.1) applies with this cure in both orders.
- chip-flood-1121 had no patch at 06:10; its tree sits at the base with no change. Its item is the dark flood under a selected Chip (ROOT rider 17). 145 changes the same flood block in `glass-chip.css`: the flood's `z-index: -1` and the dark ink rule above it. Whichever lands second rebases its hunk there.

## Not run

- **Refused by the guard at 06:04:50** (disk under its line; ROOT gives the message):
  - Chromium's ring cells on this base, with motion on, under Reduce Motion and under forced colours. Round 2's Chromium reads above stand for those rows, whose diffs are unchanged; WebKit's motion-on ring cells were read on this base.
  - Home Assistant's cards under Reduce Motion with the `:host` pair. The site note says it has not been read.
  - WebKit's final ink and Home Assistant cells, and its rows and Home Assistant cells under Reduce Motion. WebKit's ink cells were read at 05:58, before two changes:
    - the destructive ink went from 25 % to 30 % (its 30 % figures above are computed against WebKit's painted grounds);
    - the bubble cells were added (Chromium only).
- **WebKit under forced colours.** Playwright WebKit matches `(forced-colors: active)` but does not force the palette (`readings/r1-webkit-forced-support.log`). Safari ships no forced-colours mode.
- **The coarse-pointer press and the destructive toggle's on words** are read in Chromium only, in round 2 at 25 %. The on rule reads the same `--_button-tone-ink`, which is darker at 30 %.
- **Unmounted rings.** Constellation, the music staff's window and the enlarged view's trigger take the same rule as the read rings, but the witness page does not mount them.
- **Home Assistant** was read as built in the witness, not in its own build.
- No device read, no headed browser, no `screencapture`.
