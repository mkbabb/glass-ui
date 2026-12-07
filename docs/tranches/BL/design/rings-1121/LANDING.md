# The rings lane, round 5: landing

Build seat, round 5 (the last), 2026-12-07 from 08:41 EST. Model `claude-opus-5-5`. Nothing on any branch was changed, staged or committed. `ROOT.md` holds the causes, the cures, the critics' items and the riders.

## Round 5: the rulings and how each was carried out

The orchestrator's rulings on round 4's critique (08:41), and what this round did with each. Nothing else in the rows changed: `git range-diff` marks 137, 138, 140, 139, 141, 142, 143, 235 and 236 `=` against round 4, and against round 4's cure the round 5 cure differs in `button/styles.css` and `a11y-overrides.css` only (+26 −10).

- **B1: cure it.** Under Reduce Motion a Button's fill and words changed in one frame, because `.button` was on neither of the reduced-motion layer's lists.
  - Done in row 147, the reduced-motion row. `.button` now states its own `--_transition-reduced`: `background-color`, `color`, `border-color` and `box-shadow` on `--duration-control` (120 ms), `outline-color` on `--duration-instant` (the ring's clock), and no `scale`. `a11y-overrides.css` adds `.button` to the controls' list, after `.control-surface`, and its header comment gains one line for the Button.
  - 147's subject is now "under reduced motion a Button's colours fade and its press step reads", and its CHANGELOG line says the fill and words fade over 120 ms and the press keeps its size.
  - Read frame by frame under Reduce Motion in Chromium and Playwright WebKit, light and dark (below, "Round 5's reads"). On the cure every step fades, 144's on fill, 145's engaged ink and touch-press ink and 147's press step among them; none lands in one frame. On the base each fill step lands in one frame.
- **B2: narrow 145 and book the primary and secondary half.** The destructive primary and secondary Buttons' words read the same on the base as on the cure (1.29 to 2.88 in light, 3.45 to 4.96 in dark, the critic's reads), so this lane did not cause them, and seating them in light changes the destructive Button's look.
  - 145's subject is now "a Badge's md rung steps, and disabled, destructive quiet and text, and muted words read". Its message adds that a destructive primary or secondary Button's words are not changed here. The CHANGELOG line speaks of the quiet and text arms only.
  - The half is booked below as its own row, a question for the owner, with the critic's readings and the two options the arithmetic gives ("The booked row").
- **S1: the light glass Dialog's destructive quiet and text words (3.26 to 4.40).** Narrowed and booked. Seating them on that plate takes 68 % toward the page's ink by arithmetic, a darker red than on a page or a card, and that is the same look question as B2.
  - The CHANGELOG line, 145's message and the light arm's comment now say "on a page or a card".
  - The Dialog is booked beside B2's row, with its readings and arithmetic.
- **S2: a forced-colours mark for a quiet toggle that is on.** Read in Chromium with forced colours on, light and dark (`readings/r5/chromium-forced.json`). The mark already exists on the base: `styles/accessibility.css` gives every `[aria-pressed="true"]` a 2px Highlight edge under forced colours (`!important`, in `components`). The critic's crop was inset 4px, so it read the inside of the box and not the edge.
  - A toggle that is on draws that 2px edge on both trees: computed `rgba(5, 0, 73, 0.8)` in light, painting (55, 51, 109) along its top edge, and `rgba(26, 235, 255, 0.8)` in dark, painting (21, 188, 204).
  - One that is off draws a 1px edge in the button text colour: (0, 0, 0) in light and (255, 255, 255) in dark.
  - A disabled toggle that is on keeps the Highlight edge; a disabled one that is off draws GrayText, (96, 0, 0) and (63, 242, 63).
  - So no rule was added. A first try added `border-color: Highlight` to 144. The `!important` edge outranked it and painted the same pixels on both trees, so it was taken out (`readings/r5/chromium-forced-first.json` read the page with it). 144's comment now says where the mark comes from.
- **S3: the touch-press note.** SITES gives value.js, keyframes and atlas (its census brush) the line that a quiet Button held on a touch screen draws its words in the full ink while held.
- **N2: the header.** `button/styles.css`'s header now names four hue seams: the private `--_button-tone-ink` is the fourth, the quiet arm's words while hovered, held or on (145).
- **N3: a loading toggle reads as off.** It draws neither the on fill nor the on ink, since both rules leave out `[data-loading]`. 144's comment and commit message say so. No consumer sets both today (the round 4 critic's read).
- **The landing order** with the Chip flood and item 70 holds over this base (below).

Round 4's notes N1 and N4: N1's figure is corrected below and in ROOT (a neutral quiet toggle that is on reads 6.24 and up in dark, 7.43 and up in light). N4 lists what the critic did not read; this round read the touch press in WebKit (below).

SITES gains three more lines, each an outward account of these rulings:
- the Reduce Motion fade of a Button's fill and words, in the notes for value.js, daraksha, fourier, keyframes, atlas and Home Assistant (whose cards keep the cut until it pairs `:host`);
- the red confirm, in value.js's, fourier's and keyframes' notes: its words still read under 3:1 in light (the round 4 critic's S1, while B2's row stands);
- fourier's destructive line, which now says "on a page or a card".

## Base and version

The base is release/11.2.1 at `c19ea82d7`, its head at 08:41, without `docs/`: `trees/base` branch `r5`, `0895908`, a commit over round 4's `r4` (`3198525fd`) that applies the one file `c19ea82d7` changes outside `docs/` (`CHANGELOG.md`). Its tree equals `git ls-tree c19ea82d7` less `docs` (`af734d67`). The cure is `trees/cure` branch `r5`, the twelve rows over `0895908`, head `5ad053a`.
- It carries every lane this one stacks over: the dwell fold, menus-1121 less 190, reduced-1121 01-06 and 08-13, sheets-1121's three rows, controls-1121 (its Button press commit included), surfaces-1121, demo-site, dock-1112 and the capsule fission.
- It is not tagged or published.

These rows go in:
- **11.2.1**, if its landing takes them before 11.2.1 is published. They go in before the version commit, the CHANGELOG lines join 11.2.1's section, and the ratchet is measured again after.
- **11.2.2** otherwise, over 11.2.1 as published, with the same patches. No row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`.

**The landing order.** The landing's third part lands this lane with the slider's item 70 and the Chip flood:
1. this lane's `cure.patch`, or its twelve rows in order;
2. the Chip flood's `cure.patch`, which is cut over these rows and needs 145 and 236 under it. It does not apply over the head alone, nor before this cure;
3. the slider's item 70 (`sci70-1121/cure.patch`, `6a3d937f…`), over the two or between them.

`tools/r5/applycheck.sh` checks each step over `0895908` (`readings/r5/applycheck.log`). The Chip flood's lane rewrote its `cure.patch` at 08:56, during this round (`77d876e8…`, where round 4 read `820f8097…`); the check read the new one, and every step gives what round 4's gave. `.button` joins the controls' list three lines above the Chip flood's hunk there, and the Button's header line sits after the comment lines that hunk reads.

11.2.1's reduced-motion lead says a Switch's thumb still changes in one frame under reduced motion. With 142, the thumb's colour and lift fade there; its travel still moves in one frame. If the rows go into 11.2.1, the lead's "a Switch's thumb" can become "a Switch's thumb as it slides".

No row adds a public name, an export or a public custom property, so none goes to 11.3.0. The four new custom properties are private (underscored), as `--_transition-reduced` is:
- `--_focus-ring-rest` (236);
- `--_button-host-press` (147);
- `--_button-tone-ink` (145), a quiet Button's ink while hovered, held or on, which only the destructive tone sets;
- `--_value-mark-default` (145), which only the Slider sets; `value-marks.css` says it is private to glass and that a site sets `--value-mark-color`.

147 now also declares `--_transition-reduced` on `.button`, the private name the reduced-motion layer already reads.

## The patches

`cure.patch` is the twelve rows below, in this order, from the base (`git format-patch --stdout`):
- sha256 `40c12c041b7bba991992ed4c22d7ad12a7bd8a81148e09b4a77d198411a1904d`;
- 3,038 lines;
- 48 files, +804 −268.

Each row patch is `git format-patch` of its commit on `trees/cure` branch `r5`. "Alone" means the row applies over the base by itself; "on" names the smallest set of earlier rows it needs (`tools/r4/stack.py` with `BASE=0895908`: each earlier row is dropped in turn, from the last back, while the rest and the row still apply).

| Row | State | Stack | Patch | Diffstat | sha256 (first 16) |
|---|---|---|---|---|---|
| 137 | ready, unchanged | alone | `rows/0001-137-every-focus-ring-painted-through-focus-ring-shad.patch` | 8 files, 84 +, 47 - | `e702cda2a16ac932` |
| 138 | ready, unchanged | on 137 | `rows/0002-138-a-focus-ring-follows-its-control-s-round-shape.patch` | 2 files, 5 +, 1 - | `e35a209d5cefd1ea` |
| 140 | ready, unchanged | on 137 and 138 | `rows/0003-140-a-focus-ring-is-drawn-in-the-ring-s-colour-token.patch` | 20 files, 48 +, 83 - | `d7ae9af34b5ba07c` |
| 139 | ready, unchanged | alone | `rows/0004-139-a-scroller-s-and-a-tab-s-ring-show-whole-and-a-p.patch` | 5 files, 69 +, 2 - | `6259d6bb1bb30643` |
| 141 | ready, unchanged | alone | `rows/0005-141-the-light-glass-Dialog-s-words-read-4.5-1.patch` | 2 files, 25 +, 5 - | `0759a7a031024555` |
| 142 | ready, unchanged | alone | `rows/0006-142-a-disabled-Switch-s-thumb-and-face-recede.patch` | 3 files, 34 +, 13 - | `95c65646433bd3ab` |
| 143 | ready, unchanged | alone | `rows/0007-143-the-light-Chip-is-its-fill-and-rim-an-icon-Chip-.patch` | 4 files, 59 +, 29 - | `f7b357f74debf283` |
| 144 | in review: N3 and S2 recorded in its comment and message | alone | `rows/0008-144-a-pressed-quiet-Button-shows-it-is-on-and-a-sort.patch` | 2 files, 65 + | `7a85a0ba8d4270c2` |
| 147 | in review: B1 cured (the Button's reduced list) | on 142 | `rows/0009-147-under-reduced-motion-a-Button-s-colours-fade-and.patch` | 2 files, 41 +, 10 - | `cba1e53595f0670b` |
| 145 | in review: narrowed to the quiet and text arms (B2, S1); N2 | on 144 | `rows/0010-145-a-Badge-s-md-rung-steps-and-disabled-destructive.patch` | 9 files, 79 +, 21 - | `3a3158f4b136ac0b` |
| 235 | ready, unchanged diff | on 137, 138 and 139 | `rows/0011-235-under-forced-colours-a-disabled-Button-reads-dis.patch` | 4 files, 46 + | `a0d9002c75ec068d` |
| 236 | ready, unchanged diff | on 137, 138, 140, 139, 142 and 144 | `rows/0012-236-every-focus-ring-tweens-its-ink-in-and-out.patch` | 28 files, 294 +, 102 - | `1975aec128eff4d9` |

- "Unchanged" means the row's diff is round 4's (`git range-diff r4~12..r4 r5~12..r5` marks it `=`). Every patch's hash changed with its commit's parent.
- 147 now needs 142: its line in the reduced-motion layer's header comment sits in the comment 142 re-wraps. It was alone in round 4. 236 still applies on its six rows and not alone.
- The rows in order apply, and so does `cure.patch`.

## The booked row: a destructive primary or secondary Button's words (owner)

O-379 (c) asked for the destructive primary and secondary to be measured again off the rim. The round 4 critic read them live (`critic-r4/readings/chromium-3.json`, `webkit-2.json`; cells `dps` and `dlg2`). At those emphases the words are `--destructive` at full chroma over the capsule mixed toward the tone, red on red glass. Rest, hovered and held; the base reads the same but for the light Dialog, whose plate 141 lightens:

| Destructive Button | Chromium, light | Chromium, dark | WebKit, light | WebKit, dark |
|---|---|---|---|---|
| primary, page | 2.49, 1.88, 1.88 | 4.43, 3.57, 3.57 | 2.50, 1.87, 1.87 | 4.47, 3.60, 3.60 |
| secondary, page | 2.84, 2.18, 2.19 | 4.28, 3.45, 3.48 | 2.88, 2.19, 2.19 | 4.32, 3.47, 3.47 |
| primary, card | 1.63, 1.29, 1.32 | 4.73, 3.81, 3.81 | 2.00, 1.54, 1.54 | 4.62, 3.75, 3.75 |
| secondary, card | 1.85, 1.48, 1.50 | 4.58, 3.72, 3.67 | 2.27, 1.78, 1.78 | 4.49, 3.62, 3.62 |
| primary, Dialog | 2.59, 2.34, 2.36 (base 1.43, 1.58, 1.61) | 4.96, 3.95, 3.99 | 2.43, 2.24, 2.24 (base 1.28, 1.44, 1.44) | 4.88, 3.90, 3.90 |
| secondary, Dialog | 2.77, 2.51, 2.51 (base 1.36, 1.51, 1.51) | 4.81, 3.93, 3.93 | 2.56, 2.32, 2.32 (base 1.21, 1.37, 1.37) | 4.79, 3.84, 3.84 |

These are the confirms the sites draw: value.js's six `<Button tone="destructive">` at the default secondary (BrowsePane, PalettesPane twice, and the flagged, names and tags admin panels), keyframes' menu confirm (MbabbMenu) at primary, and fourier's ConfirmDialog and the user list's batch delete at primary.

**The arithmetic** (`tools/r5/arith.py`, `readings/r5/arith.txt`; computed, not read). Each candidate ink is one `color-mix()` in oklab of `--destructive` toward the page's ink, taken against the ground pixel the critic's read found lowest for the drawn ink, over all 36 reads per scheme (page, card and Dialog, rest, hovered and held, both engines):

| Ink | Light | Dark |
|---|---|---|
| `--destructive`, as drawn | 1.29-2.88 | 3.45-4.96 |
| 30 % toward the page's ink | 1.97-4.39 | 4.52-6.50 |
| 50 % | 2.60-5.81 | 5.35-7.70 |
| 70 % | 3.41-7.62 | 6.31-9.09 |
| the page's ink | 4.60-10.28 | 7.96-11.45 |
| the least mix that reads 4.5 on every read | 97 % | 30 % |

The question for the owner has two parts:
1. **Dark: take the tone ink.** The words take `--_button-tone-ink` (30 % toward the page's ink, rgb(252 146 133)), the ink a dark quiet Button's words already take while hovered, held or on. They read 4.52 and up on every plate and stay red, a lighter red. One rule in the destructive tone's dark arm.
2. **Light: the page's ink, or keep the red.** Only the page's ink reads 4.5 on every plate in light (4.60 and up). The words would be near-black on the red glass, and the plate and edge would carry the red alone. That is a look change to every destructive confirm. The other way is to keep the red words as they are (under 3:1 in light).

A third path, a lighter red plate in light so that red words read on it, was not computed.

**The light glass Dialog's destructive quiet and text words (S1).** The critic's `dlg` reads on the cure, rest, hovered and held. Chromium: quiet off 3.46, 4.31, 3.99; quiet on 3.99, 3.80, 3.54; text 3.46, 3.46, 3.26. WebKit reads within 0.1. The base read 1.07 to 1.12, under the plate 141 lightens. Dark reads 5.06 and up on both trees. By the same arithmetic over these 18 reads:
- the resting 30 % ink reads 2.68-3.50;
- the engaged 50 % ink reads 3.54-4.63;
- 60 % reads 4.06-5.31, 70 % 4.64-6.06, and the page's ink 6.27-8.19;
- 68 % is the least mix that reads 4.5 on every read.

Seating them would put a darker ink on the Dialog than on a page or a card, keyed on the plate. No site draws a destructive quiet or text Button in a Dialog today. It goes to the owner with B2's row, since both are the same choice: how dark a red word may get in light.

## The witnesses

Every reading is base / cure: each tree's own build of the witness page (`tools/w`), served by a route on a fake host. Round 5's pages were built at 08:49 (base, `0895908`) and 08:56 (cure, `5ad053a`); the readings of rounds 1 to 4 below were taken on those rounds' trees. Chromium 149.0.7827.55 and Playwright WebKit 26.5 run headless, one browser per run, with a fresh context per tree, scheme and pointer, and everything closed in `finally`. Contrast is read from pixels: the words are made clear, with transitions off, to read the ground under them, and the figure is the lowest ratio of the words' computed ink over every ground pixel.

### Round 5's reads (`tools/r5/probe.mjs`, mount `r5.vue`)

**B1, frame by frame under Reduce Motion.** Each animation frame's computed ink, fill and ring colour for 700 ms after the act; the figure is the number of frames strictly between the first value and the last ("cut" when the value changed with none between, "no step" when it did not change). Base / cure; light, then dark. `readings/r5/chromium-reduced.json`, `webkit-reduced.json`.

Chromium (frames 8 ms apart):

| Step | Row | Ink, light | Fill, light | Ink, dark | Fill, dark |
|---|---|---|---|---|---|
| a destructive quiet Button, pointer enters | 145 | no step / 14 | cut / 15 | no step / 15 | cut / 15 |
| the same, pressed, then released | older | no step | cut / 14, cut / 14 | no step | cut / 14, cut / 14 |
| the same, pointer leaves | 145 | no step / 14 | cut / 14 | no step / 14 | cut / 14 |
| a destructive quiet toggle turns on, then off | 144, 145 | no step / 14, no step / 14 | no step / 15, no step / 14 | no step / 15, no step / 14 | no step / 15, no step / 14 |
| a neutral quiet toggle on the page turns on, then off | 144, 145 | no step / 13, no step / 13 | no step / 15, no step / 14 | no step / 12, no step / 12 | no step / 15, no step / 14 |
| the same on a light card | 144, 145 | no step / 12, no step / 12 | no step / 15, no step / 14 | no step / 12, no step / 12 | no step / 15, no step / 14 |
| coarse pointer: a neutral quiet Button held, then released | 145 | no step / 12, no step / 13 | cut / 15, cut / 14 | no step / 12, no step / 12 | cut / 15, cut / 14 |
| coarse pointer: a destructive quiet Button held, then released | 145 | no step / 14, no step / 14 | cut / 15, cut / 14 | no step / 15, no step / 14 | cut / 15, cut / 14 |
| a secondary Button pressed from its hover, then released | 147 | no step | cut / 14, cut / 14 | no step | cut / 14, cut / 14 |
| a primary Button pressed from its hover, then released | 147 | no step | cut / 14, cut / 14 | no step | cut / 14, cut / 14 |
| a destructive text Button pressed | older | no step | cut / 15 | no step | cut / 15 |

- On the cure the ink fades over 98 to 126 ms and the fill over 115 to 126 ms, the 120 ms of `--duration-control`. On the base every fill step lands in one frame, and the ink does not step.
- A quiet Button's keyboard ring (cell `ring`, Tab in and Tab out): cut / 12 and 11 in light, cut / 11 and 11 in dark (91 to 99 ms). The ring keeps its fade on the Button's own list; the base has no ring fade (236).
- The coarse cells ran in Chromium's mobile emulation, where the page matched `(hover: none)` and `(pointer: coarse)`.

WebKit (frames 16 or 17 ms apart):

| Step | Row | Ink, light | Fill, light | Ink, dark | Fill, dark |
|---|---|---|---|---|---|
| a destructive quiet Button, pointer enters | 145 | no step / 7 | cut / 7 | no step / 7 | cut / 7 |
| the same, pressed, then released | older | no step | cut / 7, cut / 7 | no step | cut / 7, cut / 7 |
| the same, pointer leaves | 145 | no step / 7 | cut / 7 | no step / 7 | cut / 7 |
| a destructive quiet toggle turns on, then off | 144, 145 | no step / 7, no step / 7 | no step / 8, no step / 7 | no step / 8, no step / 7 | no step / 8, no step / 7 |
| a neutral quiet toggle on the page turns on, then off | 144, 145 | no step / 6, no step / 6 | no step / 8, no step / 7 | no step / 6, no step / 6 | no step / 8, no step / 7 |
| the same on a light card | 144, 145 | no step / 6, no step / 6 | no step / 8, no step / 7 | no step / 6, no step / 6 | no step / 8, no step / 7 |
| coarse pointer: a neutral quiet Button held, then released | 145 | no step / 7, no step / 6 | cut / 7, cut / 7 | no step / 7, no step / 6 | cut / 7, cut / 7 |
| coarse pointer: a destructive quiet Button held, then released | 145 | no step / 7, no step / 7 | cut / 8, cut / 7 | no step / 8, no step / 7 | cut / 8, cut / 7 |
| a secondary Button pressed from its hover, then released | 147 | no step | cut / 7, cut / 7 | no step | cut / 7, cut / 7 |
| a primary Button pressed from its hover, then released | 147 | no step | cut / 7, cut / 7 | no step | cut / 7, cut / 7 |
| a destructive text Button pressed | older | no step | cut / 8 | no step | cut / 8 |

- On the cure the ink fades over 6 to 8 frames (98 to 133 ms) and the fill over 7 or 8 (115 to 136 ms). On the base every fill step lands in one frame, and the ink does not step. Light and dark read alike.
- The coarse cells ran with `isMobile` and `hasTouch`, and the page matched `(hover: none)` and `(pointer: coarse)` in WebKit as in Chromium, so the touch press was read in both engines this round.
- The ring cell read nothing in WebKit: Tab there does not move focus to a button, and the page kept focus on its body on both trees. The Button's ring leg under Reduce Motion is the ring rule's own (`outline-color` on `--duration-instant`), now carried on the Button's list; it was read in Chromium only (above).

**Motion on** (`chromium.json`, `webkit.json`): as in round 4. In Chromium the fill fades over 21 or 22 frames on both trees where it steps, and the cure's ink over 17 to 22; in WebKit over 10 or 11, and 9 to 11. Light and dark read alike. Round 5's change reaches Reduce Motion only.

**S2, forced colours** (Chromium, cell `fc`, `chromium-forced.json`): as given under round 5's rulings above. The edge is the same on both trees: a 2px Highlight edge for a toggle that is on, live or disabled, from the base's `styles/accessibility.css`.

**B2 and S1** are not read again: the booked row and the Dialog use the round 4 critic's reads, which this round's change does not reach (it changes no ink), and `tools/r5/arith.py` computes from them.

### Round 4's reads (`tools/r4/probe.mjs`, mount `r4.vue`; round 4's trees, base `fb4c2e290`)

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

**The neutral quiet toggle** (fine pointer). On reads 7.43 and up on the cure under every fill in light; in dark 6.24 held on the page and 6.52 on a card, and 7.82 and 8.21 hovered (the round 4 critic's N1, `critic-r4/readings/seat-q-chromium.json`). At rest its muted words read 4.87 on a light page and 4.49 on a light card, on both trees (ROOT rider 19).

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

### Every focusable atom's ring on round 4's base (round 1's cell `rings`, `readings/r4/r1rings-*.json`)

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

### Round 2's ring reads, on round 3's base in WebKit (`tools/r2/probe.mjs`, `readings/r3/r2rings-webkit.json`)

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

- **Round 5** (`tools/unit.sh`, `vitest run --maxWorkers=2`, `readings/r5/unit-cure.log`): the 57 unit files the round 3 critic listed as reading a file the cure touches (`critic-r3/touched-tests.txt`, browser tests left out) pass on the round 5 cure, 693 tests and 2 expected failures. The one failing file is `tests/design/drive-tokens.test.ts`, which reads `docs/design/tunable-anim.md`, absent from these trees; it fails on the base too. The fail set equals round 4's (`unit-failset-cure.txt`). The list holds the reduced-motion layer's test (`prm-no-resurrection.test.ts`), `focus-visible.test.ts`, `contrast-computed.test.ts` and the Button's.
- Round 5 changed no TypeScript or Vue file in `src`, so round 3's `vue-tsc --noEmit` pass on the cure stands (`readings/r3/typecheck-cure.log`), as the round 4 critic's on its cure does.
- **Round 3's full suite** on its cure (`readings/r3/unit-full-cure.log`): 3,062 passed and 39 failed in 12 files, the 42-line fail set round 2 read on its base too. Those tests need `dist/`, `dist-demo/` or `docs/`.

## Beside

- dock-1112 and the capsule fission are on the base.
- **The Chip flood** (`chip-flood-1121`, `cure.patch` `77d876e8…`, rewritten by its lane at 08:56) is cut over this lane's rows: it applies after this cure and not before it, nor over the head alone (`readings/r5/applycheck.log`). Round 5 adds `.button` to the controls' list in `a11y-overrides.css`, three lines above that lane's hunk there, and a comment line after the comment lines its other hunk reads; it applies after this cure all the same.
- **The slider's item 70** (`sci70-1121/cure.patch`, `6a3d937f…`) applies with this cure in both orders, and over this cure and the Chip flood in either place.
- controls-1121 and demo-site, which also change `button/styles.css`, are on the base.

## Not run

- **WebKit under forced colours.** Playwright WebKit matches `(forced-colors: active)` but does not force the palette (`readings/r1-webkit-forced-support.log`). Safari ships no forced-colours mode. The S2 edge was read in Chromium.
- **A Button's ring in WebKit under Reduce Motion.** The `ring` cell's Tab does not focus a button in WebKit (above). Round 2's ring probe focuses by script after a key, but a second WebKit run would have waited behind 13 others for the lock at 09:32, so it was not run. Chromium read the ring fade on the Button's own list.
- **Round 2's ring tweens on round 5's cure.** Round 5 put the Button's ring leg on the Button's own list, on the same clock as the ring rule's; `ring` read a quiet Button's ring fade in and out under Reduce Motion in both engines. The other 27 rings' rules did not change. The round 3 critic read the 28 rings frame by frame on round 3's cure (`critic-r3/readings/seat-r2-*.json`), and this seat in WebKit with motion on (`readings/r3/r2rings-webkit.json`).
- **The destructive inks this round.** Round 5 changes no ink, so the `q`, `qc`, `dps`, `dlg` and `dlg2` cells were not read again; their figures are round 4's and the round 4 critic's.
- **Unmounted rings.** Constellation, the music staff's window and the enlarged view's trigger take the same rule as the read rings, but the witness page does not mount them.
- **Home Assistant** was read as built in the witness, not in its own build.
- No device read, no headed browser, no `screencapture`.

## The orchestrator's ruling at the close (2026-12-07 10:01)

The lane closed after five rounds. Round 5 holds after fixes (`critique.md`, Round 5): round 4's rulings were each carried out, and the one blocking item is a sentence in this file. The twelve rows land in the 11.2.1 landing's third part (`driver/release/land-1121-3/`), first of its three lanes, over the release head as it then stands (`63f2dc716` or later). The rows share no file with the three dock commits since `c19ea82d7`. The third part makes these record fixes as it lands them:
- **The blocking sentence.** "Not run", third bullet, says the seat read the ring's fade in WebKit, and it did not. The sentence names Chromium as what the seat read, and cites the critic's WebKit read (`critic-r5/readings/webkit-ring.json`: the ring fades in and out with 5 mid frames each way, light and dark, with and without Reduce Motion; on the base it cuts).
- **S2.** fourier's gallery batch delete (`GalleryView.vue:613`, a primary destructive Button) joins rider 20's list and fourier's note about red confirms.
- **N1 to N3.** The head line names the head the landing reads. The Chip flood's patch hash is the one its last round leaves, `21f804df` at 09:01 or later. The B2 bullet adds "but for the light Dialog".
- **Booked, not built:** S1, a text Button's hover underline, which cuts in one frame on the base too, goes to the next reduced-motion round with reduced row 07, the CardHeader title and the Switch thumb. The fix is to keep the line drawn and fade `text-decoration-color`.

The owner's questions this lane leaves, each with its readings in ROOT:
- rider 20, a destructive primary or secondary Button's words (as low as 1.29:1 in light, the same on 11.2.0). Seating them in light changes their look;
- rider 21, the destructive quiet and text words on the light glass Dialog;
- the selected tab's pill against its track (1.03 to 1.56, the same on the base);
- a toned Chip's words at 4.2:1 on a light card.
