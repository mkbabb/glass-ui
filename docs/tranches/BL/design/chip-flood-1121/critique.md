# The chip flood row: critique

## Round 1

Critic, round 1, 2026-12-07 from 06:30 to 06:50 EST by this Mac's clock. Model `claude-opus-5-5`.
Nothing on any branch was changed, staged or committed.

Read in full: `LANDING.md`, `ROOT.md`, `SITES.md`, `CHANGELOG-11.2.1.md`, `cure.patch`, `rows/0001…`
(the same bytes), `rows-over-rings/0001…`, the rings lane's `cure.patch` (sha256 `6ea3f53a…`, the one
the build seat read; it has not moved) and its round 3 LANDING, the house's `rows.css` on
`apx/ui-r16` (`bb799ca34`), and every consumer's selectable Chips on origin/master.

Base: release/11.2.1 at `fb4c2e290`, read at 06:30 and 06:49 (unmoved). My tree is `trees/c1`, a
`git archive` of it without `docs/`, its own git root, `node_modules` a link to the main checkout's.
Branches:
- `base`;
- `cure`: `git am cure.patch`;
- `rings`: `git am` of the rings cure;
- `rcure`: `rings`, then `rows-over-rings/`;
- `rnoleg`: `rcure` without the `outline-color` leg in the Chip's reduced list, the tree the "this
  row first, then rings, merging the comment" order leaves (B3);
- `cureimg`: my trial for B1, the cure with its wash painted as an image.

Each branch's own build of the witness page (`critic-r1/w`: the build seat's three mounts and my
`words` mount) is read by `critic-r1/probe.mjs` in Chromium 149.0.7827.55 and Playwright WebKit 26.5,
headless, one browser per run, a fresh context per tree, scheme, width and mode, every page, context
and browser closed in `finally`. WebKit ran under `guarded --exclusive webkit`. No run was refused.

`words` draws selected Chips with their words and glyphs, then pictures them again with those
hidden. In each third of the content box it reads the best letter pixel (the largest luminance step
between the two pictures) and the worst one (the lowest contrast among pixels at 0.8 of the Chip's
largest step), each against the ground under it. It carries glass's one-word pill, a `sm` tag chip
in bare text (value.js's TagChipSet), a cell, value.js's easing tile (a selectable icon Chip on the
veil, 44 px, a stroked curve), a long label with a leading icon and a toned plant pill, on the page
and on the dark band.

### Verdict

The geometry holds. The even wash cures the oval in both engines, both schemes, both widths, every
shape and length, across the short axis as well as the long, and the fade under Reduce Motion works.

The base cut (`cure.patch`, `rows/0001…`) cannot land alone. On the 11.2.1 head glass's own Chips
draw their words under the flood, so the even wash takes every letter to the centre's wash in light
(B2). Under forced colours its `background-color` survives where the gradient image did not, and
washes the words from 21:1 to 2.85:1 (B1). The re-cut over the rings rows has neither fault, since
rings' row 145 puts the flood under the words.

Two record claims need correcting, the row-first order (B3) and the consumer census (B4), and one
line of the note to the house (S1).

### Blocking

**B1. Under forced colours the base cut washes a selected Chip's words.** Chromium,
`forcedColors: "active"`, light palette, 390 (`critic-r1/readings/c-words.json`, cell `forced`). Each
cell gives the best / worst letter pixel:

| Chip | base | cure | rings and the re-cut | `cureimg` |
|---|---|---|---|---|
| one-word, cell, long label, toned plant | 21.00 / 4.2-4.5 | 2.85 / 2.1-2.2 | 21.00 / 4.2-4.5 | 21.00 / 4.2-4.5 |
| value.js's easing tile (the curve) | 5.75 / 3.0-3.3 | 1.26 / 1.2 | 5.75 / 3.0-3.3 | 5.75 / 3.0-3.3 |

The dark palette reads 21.00 on every tree.
- The cause: forced colours drop a gradient image, so the base drew no flood there. They keep a
  `background-color` as the system Canvas colour with its alpha, so the cure's wash is Canvas at
  60 % added `plus-lighter` over the words, which lie under the flood on the 11.2.1 head. 0.6 of
  white over black ink is 2.85:1, the figure read.
- Pictures: `critic-r1/readings/shots/words-forced-390-base.png` and `-cure.png`.
- The trial `cureimg` paints the same wash as `background: linear-gradient(wash, wash)` (+108 B over
  the cure). It reads 21.00 again under forced colours and stays even: long-axis d at most 1.2 in
  light and 0.8 in dark at 390 (`c-img.json`, `c-img-profile.json`).
- Not read in WebKit: Playwright WebKit does not force the palette.

**B2. In light the base cut washes every letter of a selected Chip's words to the centre's wash.**
LANDING reads only Home Assistant's words, which the house stands above the flood (`rows.css`,
`z-index: 1`). glass's own Chips on the 11.2.1 head draw their words under it, and the even wash now
reaches every letter at the strength only the middle had. No letter sat at the very centre of the
old oval, so the worst letter falls too.

Light, 390, best letter pixel per third (left, middle, right) / worst (`c-words.json`, `w-main.json`,
cell `words`):

| Chip | base, Chromium | cure, Chromium | cure, WebKit | rings and the re-cut |
|---|---|---|---|---|
| "Lamps" | 3.10 2.38 3.04 / 2.18 | 1.88 / 1.61 | 1.89 / 1.61 | 17.49 |
| long label, leading icon | 3.43 2.49 3.43 / 2.29 | 1.88 / 1.61 | 1.89 / 1.61 | 17.49 |
| cell | 3.00 2.51 3.18 / 2.21 | 1.88 / 1.63 | 1.89 / 1.61 | 17.49 |
| toned plant | 2.20 2.01 2.20 / 1.77 | 1.42 / 1.32 | 1.42 / 1.32 | 5.12 |
| value.js's easing tile | 2.25 1.82 2.31 / 1.84 | 1.59 / 1.45 | 1.60 / 1.45 | 5.75 |

WebKit's base reads within 0.1 of Chromium's. The words were already under 4.5 on the head, which
rings' 145 cures; the row makes the whole label read as its middle did. Pictures:
`shots/words-light-390-base.png` and `-cure.png`.

Either of two paths closes B1 and B2:
- land only the re-cut, over the rings rows: LANDING names that order as the only one and the base
  cut is withdrawn; or
- keep a base cut that can land first: it carries the flood under the words (`z-index: -1` in the
  Chip's isolated context, the half of rings' 145 that touches this rule), and paints the wash as an
  image so forced colours keep the base's behaviour in either order.

**B3. The row-first order cuts the Chip's ring under Reduce Motion, and LANDING does not say so.**
LANDING: "or this row first and then re-cut 145's hunk by the same merge (the conflict is the
comment above the rule only)".
- In that order rings' row 236 also needs the ring's leg in this row's Chip list, and no conflict
  marks it: 236's `.focus-ring` rule sits earlier in the reduced-motion layer than this row's Chip
  rule, which wins on the Chip.
- Read on `rnoleg` (`c-ring.json`, `w-ring.json`), ring frames in / out under Reduce Motion: 0 / 0
  in Chromium and WebKit, light and dark. `rcure` reads 11 / 11 in Chromium and 5-6 / 5 in WebKit.
- LANDING must say the leg goes in with 236 in that order, or name rings first as the only order,
  which B1 and B2 may settle anyway.

**B4. The consumer census misses a selectable Chip.** value.js `b447e4304`,
`demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue:113`: a strip of
selectable icon Chips on the veil, 44 px, each a curve stroked in the specimen's accent when on.
LANDING lists TagChipSet and SearchFilterBar only.
- My replica strokes the curve in `--foreground`, since `--motion-accent` is set by the page.
- Dark, best letter pixel: 3.17 and 3.18 at the ends and 3.01 in the middle on the base, 3.01
  throughout on the cure; 2.14-2.45 on rings and 1.93 on rings with the re-cut. Light and forced
  colours are in B1 and B2.
- value.js pins glass-ui 11.1.0, so it takes this only on a bump. The census line should name the
  strip and these figures.

### Should fix

**S1. The note to the house: "Your words read as they did."**
- That holds for the house's own figure, the brightest pixel under the name's box (plants 4.84,
  lamps 4.92-5.03, unchanged).
- Read letter by letter, a short name at the pill's start ("Fridge", "Shelf 1") sat on the dim end
  of the old oval and now sits on the centre's light. Dark, Chromium, best letter pixel: 5.3-6.6:1
  on the base, 4.84-5.03:1 on the cure (`c-hwords.json`). That is still above the 4.5 the house
  tuned its band for.
- The note should say the names now read everywhere as their brightest point did, 4.84 to 5.03,
  still above 4.5.

**S2. Dark words over the rings rows.** Over rings, the words lie above the flood in the page's ink,
and the even wash puts every letter on the centre's light.

| Chromium, dark, 390 | rings, best letter / worst | rings and the re-cut |
|---|---|---|
| untoned | 4.28-5.33 / 3.5-3.9 | 3.80 / 3.24-3.35 |
| toned plant | 3.63-3.78 / 2.87-2.99 | 3.09 / 2.69 |
| value.js's easing tile | 2.14-2.45 / 1.93-2.08 | 1.93 / 1.75-1.81 |

Rings measured the brightest pixel at 3.83 untoned (its rider 17), and that does not move. It
follows from keeping the centre's strength, as the brief asks. LANDING should state it beside the
house's figures; for the owner it joins rings' rider 17.

**S3. CHANGELOG: "it still fades in just after the fill and out with it".** On the way out the
flood starts 60 ms after the fill and lands at about 345 ms; the fill lands at 200 ms
(`--duration-fast`). "It still fades in and out just after the fill" matches the reads.

### Notes

- N1. The row adds a second `.glass-chip` block to the layer. The reduced list can sit beside the
  Chip's `transition` in the first block, as `control-surfaces.css` and `base.css` place theirs.
- N2. The re-cut's comment says the fill, rim, ink and ring fade "on the control clock"; the ring's
  leg runs on `--duration-instant`.
- N3. `background` became `background-color`, and a longhand no longer resets the other background
  longhands on the Chip's `::after`. No `::after` rule in the built sheet and no consumer sets one
  there today. The image wash in B1 restores the shorthand.
- N4. In light a selected Chip is white to its ends (ROOT rider 1). glass's untoned Chips lose the
  faint tint they kept at their ends; the owner should see `shots/words-light-390-base.png` beside
  `-cure.png`.
- N5. The fade under Reduce Motion is a second change in a one-fix row. The brief asks for it to be
  witnessed and the owner's law forbids the cut, and it has its own CHANGELOG line, so I would keep
  it in the row.

### What held

**The profile** (`c-main.json`, `w-main.json`). My own sampler: the long axis on the centre line (41
samples) and the short axis on the centre column (21 samples), 4 px inside each edge, each sample a
three-row mean. 29 selected Chips per scheme and width, over glass's page, a glass card, the dark
band, the house's card and the demo's stage. d is |middle − ends| in the worst sRGB channel, long /
short.

| Engine | Scheme | Width | base, selected | cure | rings and the re-cut |
|---|---|---|---|---|---|
| Chromium | dark | 1440 | 29 RED: 18.9-27.3 / 12.3-20.2 | ≤ 0.7 / ≤ 0.4 | ≤ 0.7 / ≤ 0.4 |
| Chromium | dark | 390 | 29 RED: 19.3-27.9 / 12.7-20.2 | ≤ 0.7 / ≤ 0.5 | ≤ 0.7 / ≤ 0.5 |
| Chromium | light | 1440 | 16 RED: up to 22.4 / 8.2 | ≤ 1.0 / ≤ 0.6 | 0.0 / 0.0 |
| Chromium | light | 390 | 16 RED: up to 21.1 / 8.4 | ≤ 1.2 / ≤ 0.5 | 0.0 / 0.0 |
| WebKit | dark | 1440 | 29 RED: 18.9-27.1 / 12.3-19.9 | ≤ 0.5 / ≤ 0.3 | ≤ 0.5 / ≤ 0.3 |
| WebKit | dark | 390 | 29 RED: 19.1-27.9 / 12.6-20.2 | ≤ 0.7 / ≤ 0.3 | ≤ 0.7 / ≤ 0.3 |
| WebKit | light | 1440 | 16 RED: up to 22.2 / 8.0 | ≤ 0.7 / ≤ 0.3 | 0.0 / 0.0 |
| WebKit | light | 390 | 16 RED: up to 21.1 / 8.2 | ≤ 1.0 / ≤ 0.3 | 0.0 / 0.0 |

The long-axis figures match LANDING's. The base was uneven across the short axis too, 12 to 20 in
dark, and the cure is even there. At rest the row changes nothing (at most 2.7 in Chromium and 1.8
in WebKit on base and cure).

**The fade** (`fade`, 390). Flood steps strictly between 0 and 1, then the first and last frames in
ms after the click, in and out together:

| Engine | Motion | base | cure | rings and the re-cut |
|---|---|---|---|---|
| Chromium | on | 34, 61-64 → 344-348 | 34, 62-65 → 345-348 | 34, 61-65 → 343-348 |
| Chromium | Reduce Motion | 0: one fill, cut | 12-13, 6-13 → 111-115, 15-16 fills | 12-13, 6-13 → 113-116 |
| WebKit | on | 17-18, 64-78 → 347-364 | 17-18, 62-76 → 349-363 | 17-18, 64-74 → 348-366 |
| WebKit | Reduce Motion | 0: one fill, cut | 6-7, 13-18 → 115-130, 9 fills | 6-7, 9-16 → 116-133 |

With motion on nothing changed, the 60 ms hold included. Under Reduce Motion the fill and the flood
fade together within 133 ms.

**The ring** (`c-ring.json`, `w-ring.json`). Base and cure: 0 / 0 at 0.48 alpha, the head's ring,
which the row does not touch. `rcure`: 11 / 11 in Chromium and 5-6 / 5 in WebKit, motion on and
Reduce Motion, light and dark. Leaving the leg out of the base cut is right for the head.

**Units.** 55 files (`tests/styles`, `tests/gates`, `chip.contract`, `a11y/focus-visible`),
`vitest run --maxWorkers=2`: the same 29 failing cases on base, cure and `rcure` (gates that read
`docs/` or a built demo); 614, 614 and 615 cases pass (`critic-r1/readings/unit-*.log`).

**Apply** (`critic-r1/applycheck.sh`, `readings/applycheck.log`), as recorded:
- the row and the rings cure conflict in either order;
- the re-cut applies over rings;
- sci70's cure applies with the row, and with rings and the re-cut, in either order;
- t17's cure fails alone, at `CHANGELOG.md`.

**Bytes.** The witness sheet runs 347,491 → 347,813 B (+322), 56,299 → 56,321 B gzipped (+22), as
recorded.

**Semver.** No public name. `--_transition-reduced` is the private name the layer already reads. A
patch.

**The house.** Its pills read even in dark at 390 in both engines (19-23 → ≤ 0.7). Its live branch
sets no rule on the Chip's `::after`.

### Trees

- `trees/c1` (34 MB), my tree, remains. A removal was refused by the permission check in this
  session and it will not prompt again, so I did not try the tree. It holds branches `base`, `cure`,
  `rings`, `rcure`, `rnoleg` and `cureimg`, the page builds `w-dist-<branch>` (0.5 MB each), `.vite-w`
  and a scratch index `.git/ck-index`. No process holds it. It is not in `DELETED.tsv`, since it is
  not deleted. To read again: `git archive fb4c2e290` without `docs/`, the branches as above, and
  `critic-r1/build.sh <branch>`.
- `critic-r1/` (2.2 MB) stays: `w/` (the page, with `mounts/words.vue`), `build.sh`, `probe.mjs`,
  `shot.mjs`, `summ.py`, `summ2.py`, `applycheck.sh` and `readings/`.
- The build seat's `trees/t` is its own and untouched.

## Round 2

Critic, round 2, 2026-12-07 from 07:28 EST by this Mac's clock. Model `claude-opus-5-5`.
Nothing on any branch was changed, staged or committed.

Read in full: `LANDING.md`, `ROOT.md`, `SITES.md`, `CHANGELOG-11.2.1.md`, `cure.patch` and
`rows/0001…` (the same bytes, sha256 `820f8097…`), round 1's critique, the build seat's tools
(`probe.mjs`, `hfade.mjs`, the witness page and its six mounts), the rings lane's round 4 LANDING (its
order and its rows), and the rings rows' hunks in the two files this row touches. From the house
(apx/ui-r16 at `53ad85966`; `frontend/src` is unchanged since `bb799ca34`): `tiles/chip.ts`,
`tiles/tile.ts`, `tiles/css/rows.css`, `tiles/css/bubble.css`, `core/sheet.ts`, and the render
`chromium-390/kitchen-lit-fold-el-390-default.png`, where each lit plant pill shows the oval.

**Base.** release/11.2.1 at `3198525fd` (07:14) when the round started. At 08:07 it is `c19ea82d7`
(07:47), whose one commit changes only `CHANGELOG.md` (the capsule corner line). Over it the rings
cure and then the row apply, and sci70 after them; the row alone does not.

**Tree.** `trees/c1`, round 1's critic tree, reused. New branches:
- `h2`: `base` (`fb4c2e290` without `docs/`) and the head's delta outside `docs/` to `3198525fd`,
  committed; its blobs match `git ls-tree -r 3198525fd` less `docs/`, one for one;
- `rings4`: `git am` of the rings cure as it stands (sha256 `e08af06c…`, its twelve rows);
- `row2`: `git am` of the row. Its two files match the build seat's `r2` blob for blob, and
  `rings4` holds them as the rings lane's `r4` branch (`457f874`) does.

**Reads.** `critic-r2/`: the build seat's witness page, `probe.mjs` and `hfade.mjs` pointed at this
tree, and my own `edge` mount with `edge.mjs`, `shot.mjs`, `zoom.mjs`, `arc.mjs` and
`edge-summ.py`. `run.sh` ran them in sequence. Chromium 149.0.7827.55 and Playwright WebKit 26.5,
headless, one browser per run, a fresh context per tree, scheme, width and mode, every page, context
and browser closed in `finally`. WebKit ran under `guarded --exclusive webkit`. `readings/guard.log`
has each step:
- my first WebKit call (07:34) waited on the lock and was withdrawn at 07:36, never admitted, so that
  Chromium could run first and only one of my runs at a time (its `rc=0` line is the withdrawal);
- Chromium ran 07:36-07:39. WebKit queued at 07:39, was admitted after a wait on the lock, and ended
  at 07:51;
- the unit files ran 07:52-07:53 and the Chromium pictures at 07:54.
No run was refused.

### Verdict

The row holds. On the current head every LANDING figure I re-read stands to the hundredth in
Chromium and within 0.1 in WebKit: the profile (RED on v11.2.0's flood and on rings, GREEN with
the row, both engines, both schemes, both widths, every shape and length, glass's grounds and the
house's), the words, the forced-colours and `under` reads, the fade with motion on and under Reduce
Motion, the ring, the units, the bytes and the apply orders. The cure is at the root: one even wash
in the flood's own image, no per-site rule and no fallback added. The order is right: rings first,
the row after, as the rings lane's round 4 LANDING also states. No new public name, so it is a patch.

Two items should be fixed in the record before it lands: the white ground in light (S1) and the
house's icon figure (S2). The CHANGELOG has one nit (N1). Nothing blocks the patch.

### Blocking

None.

### Should fix

**S1. In light the row takes every selected Chip to white to its edge. On a white ground its fill no
longer parts from the ground, and its round ends show a broken outline.**
- ROOT's rider 1 names "white to its ends". It does not name what that does where the ground is white
  too.
- `edge` reads each Chip's fill 5-8 px inside each end against the ground 4-7 px outside it, words
  hidden (`c-edge.json`, `w-edge.json`). Light, WCAG ratio and worst-channel step, selected; the last
  column is the resting Chip on both trees:

| Ground | rings, Chromium / WebKit | rings and the row | resting |
|---|---|---|---|
| white card (255) | 1.00-1.13 (steps 0-25) / 1.00-1.11 | 1.00 (step 0), both | 1.26 (39) |
| glass's page | 1.01-1.11 / 1.00-1.11 | 1.11 (25), both | 1.23-1.24 |
| glass card (`glass-resting`) | 1.30-1.47 / 1.32-1.46 | 1.46-1.47 (54-60) | 1.33-1.43 / 1.17 |
| the house's light card | 1.03-1.08, both | 1.08 (19), both | 1.24 |

- Chromium reads the same at 390 and 1440; WebKit was read at 390.
- On every ground but white the row keeps or raises the end against the ground, since the old
  oval's tinted ends sat closer to it.
- On white a selected Chip's fill is the ground. Beside resting Chips, which keep a tinted fill
  (1.26), the selected ones read hollow: `readings/shots/edge-white-light-390-rings4.png` against
  `-row2.png`.
- **The outline (Chromium).** The capsule's rim is two inset shadows: a light top catch-light, and a
  warm under-shadow with a sideways leg (`--glass-rim-bottom`). So the top and bottom edges show
  no dark rim on either tree. On the round ends the full wash
  now lifts some of the rim's pixels to white.
  - Along the left arc of the "Lamps" pill (60 device-pixel rows), every row on rings has a rim pixel
    at 232 or darker.
  - With the row, 10 rows on the white card and 15 on glass's page have no pixel 8 levels below the
    ground: a dotted outline.
  - `shots/zoom-white-lamps-edge-{rings4,row2}.png` and `zoom-page-lamps-edge-*` show it at six
    times.
  - The WebKit pictures are under "Not run".
- **Where it comes from.** The toned plant pill already reads this way on rings (`zoom-white-plant-edge-rings4.png`), and so
  do the house's lit pills in light on 11.2.0. The row extends that look from toned Chips to every
  selected Chip. It follows from the brief: in light the middle clips to white, so an even wash at
  the middle's strength is white throughout, and no cure inside the brief avoids it. It is not a
  defect of this cure.
- **Ask.** ROOT's rider 1 and LANDING's pictures should name the white ground and the dotted ends,
  and point the owner at `critic-r2/readings/shots/edge-white-light-390-{rings4,row2}.png` beside
  `readings/r2/shots/words-light-390-*`. Today, on glass's own pages and on the house's card, the
  selected light Chip stays distinct, so this is the owner's call, not a hold on the row.

**S2. The note to the house gives an icon figure read from a stand-in glyph.** SITES: "A lit icon
Chip's glyph reads 3.3:1 in dark, where it read 3.6:1." LANDING's `hwords` table has the same
figure.
- The replica's glyph (`house.vue`, `.h-glyph`) is a 20 px rounded square in `currentColor` at
  opacity 0.7.
- The house draws an icon (`.bubble > .glyph`, `z-index: 1`, the Chip's ink at full strength,
  `bubble.css`).
- A lit lamp's icon Chip paints its own disc in the lamp's colour over the flood
  (`.bubble[data-lamp][data-state="on"]::before`, `z-index: 1`, `--bubble-fill: var(--tone)`), so the
  flood does not reach that glyph's ground at all.
- The ratio of the step (3.6 to 3.3 as the ground under the glyph lifts) is likely right for an icon
  Chip that is not a lamp (the car, a power head). The absolute figures are the stand-in's.
- **Ask.** Drop the sentence from the note, or say it holds for an icon Chip that is not a lamp
  and give the figure from a read with an icon in the Chip's ink. The rest of the note's figures (the
  names, 4.9 and 5.0:1; the ends within one level) are the house's own markup and stand.

### Notes

- **N1. The Reduce Motion half reaches every Chip.** `.glass-chip` joins the controls' list, so a
  static, action or removable Chip's fill, rim and ink also fade over 120 ms under Reduce Motion,
  where they cut. keyframes' static telemetry Chips (`fae4b7c4`, three scenes) are the one
  consumer case, and the change is harmless there.
  - The Chip changes no shadow, lift or size on hover or select, so its list loses nothing by
    leaving `box-shadow` out.
  - The CHANGELOG line names a selected Chip only. "A `Chip`'s fill, ink and light fade" with "a
    Chip's fill and ink, and a selected Chip's light, changed in one frame" would match the code.
- **N2. The dark words.** With the row an untoned Chip's words read 3.83 throughout, the toned plant
  3.09 and value.js's tile 1.95, in both engines. I agree with rider 2: it follows from keeping the
  middle's strength, and the owner weighs it with the rings lane's rider 17.
- **N3. The house under Reduce Motion, now read in WebKit.** SITES suggests the house pair glass's
  reduced-motion gate with `:host`; the build seat read that in Chromium only. `hfade` in WebKit
  (`w-hfade.json`):
  - with the row and the pairing, light, in 7 steps by 130 ms and out by 129;
  - dark, in 7 by 127 and out 6 by 114;
  - as the house's sheet stands it cuts;
  - on rings it cuts either way;
  - with motion on it fades as now.
  
  Chromium (`c-hfade.json`) matches LANDING: 13 steps, in by 116-127 ms and out by 114-115. The
  note's "within 130 ms, in light and dark" holds in both engines. Its "Not run" line can go.
- **N4. The base moved during the round**, to `c19ea82d7` (`CHANGELOG.md` only). LANDING's head line
  should name it when the row lands, with the same apply check.
- **N5. One write outside the lane, disclosed.** At 07:31 this session ran `git fetch -q origin` once
  in `~/Programming/hassio-config` while reading the house's live branch. It wrote an empty
  `FETCH_HEAD` and moved no ref. Every other read of a consumer used `git show`, `git grep` and
  `git log` on refs already present.

### What held

Every figure here is on `3198525fd`, as `h2` (v11.2.0's flood), `rings4` and `row2`.

**The profile** (`c-main.json`, `w-main.json`; 29 selected Chips per scheme and width; d long /
short, worst sRGB channel):

| Engine | Scheme, width | h2 | rings4 | row2 |
|---|---|---|---|---|
| Chromium | dark 1440 | 29 RED: 18.9-27.3 / 12.3-20.2 | the same | ≤ 0.7 / ≤ 0.4 |
| Chromium | dark 390 | 29 RED: 19.3-27.9 / 12.7-20.2 | the same | ≤ 0.8 / ≤ 0.6 |
| Chromium | light 1440, 390 | 16 RED: up to 22.4, 21.1 | the same | 0.0 / 0.0 |
| WebKit | dark 1440 | 29 RED: 18.9-27.1 / 12.3-19.9 | the same | ≤ 0.8 / ≤ 0.3 |
| WebKit | dark 390 | 29 RED: 19.1-27.9 / 12.6-20.2 | the same | ≤ 0.7 / ≤ 0.3 |
| WebKit | light 1440, 390 | 16 RED: up to 22.2, 21.1 | the same | 0.0 / 0.0 |

- The house's pills in dark at 390: 19.3-22.6 (Chromium) and 19.1-22.8 (WebKit) on h2 and rings4,
  ≤ 0.2 with the row.
- The demo's stage: 25.4-27.9, then ≤ 0.8.
- At rest the row changes nothing (≤ 3.0 Chromium, ≤ 1.0 WebKit, the same on rings4).

The witness bites on v11.2.0's flood and holds on the cure, in both engines.

**Words** (Chromium, 390, best letter pixel per third / worst):
- light, rings4 and row2 alike: 17.49 / 4.11-4.27 untoned, 5.12 / 2.81 the plant, 5.75 / 2.98 the
  tile;
- dark untoned, rings4 4.28-5.33 → 3.83 / 3.25-3.27 with the row;
- the house's names in dark: plants 5.32-6.19 → 4.91, lamps 5.62-6.63 → 4.97-5.05; 17.49 in light.

WebKit's words are within 0.1 of these. These are LANDING's figures.

**Forced colours** (Chromium): `words` and `under` read the same on rings4 and row2: 21.00 /
4.23-4.35, the tile 5.75 (17.49 in `under`), and the dark palette 21.00 / 17.14. The image is dropped
as the gradient was.

**The fade** (`fade`, 390; flood steps, first → last frame in ms, in / out):

| Engine | Motion | h2 | rings4 | row2 |
|---|---|---|---|---|
| Chromium | on | 34, 62-65 → 345-348 | 34, 62-68 → 346-351 | 34, 64-67 → 347-350 |
| Chromium | Reduce Motion | cut | cut | 12-13, 8-15 → 112-117 |
| WebKit | on | 17-18, 64-66 → 348-363 | 17-18, 62-77 → 349-364 | 17-18, 62-70 → 348-361 |
| WebKit | Reduce Motion | cut | cut | 6-7, 12-16 → 115-132 |

With motion on the 60 ms hold and the landing near 350 ms are unchanged. Under Reduce Motion
the fill, ink and flood fade together where both other trees cut.

**The ring** (frames strictly between rest and full, in / out, motion on and Reduce Motion, light
and dark):
- h2: 0 / 0 at 0.48;
- rings4 and row2: 11 / 11 in Chromium and 5-6 / 5 in WebKit.

The Chip's list carries the ring's leg correctly over 236.

**Apply** (scratch index in the tree):
- over `3198525fd`, and over `c19ea82d7`: the row alone fails; the rings cure, then the row,
  applies;
- the rings rows in order, then the row, applies. Less 145 or less 236 the row fails. Less 141, 143,
  147 or 235 it applies. Less any other row the rings stack fails first;
- sci70 (`6a3d937f…`) applies after the two, or before either;
- t17 (`fd6e6663…`) fails alone at `CHANGELOG.md:1` and touches no Chip file.

**Units.** The 69 files of `readings/unit-files.txt`, `vitest run --maxWorkers=2`, on rings4 and
row2:
- 61 files pass, 2 fail and 4 are skipped;
- 815 cases pass, 3 are expected fails, 13 are skipped and 1 fails;
- the same failset on both (`tests/design/drive-tokens`, one `tests/styles/dissolve` case; both read
  `docs/`).

**Bytes.** The witness sheet runs 359,916 → 360,264 B (+348) and 58,942 → 58,964 B gzipped (+22) on
this head. The build keeps the image as written, after the same no-`color-mix()` form the gradient had.

**Census** (origin/master of each, `git grep`):
- value.js `b447e4304`: the easing strip, TagChipSet and SearchFilterBar are selectable;
- keyframes `fae4b7c4`: static Chips only;
- sci-report `bbcbd503`, fourier `8fa4188`, daraksha `2ae018b` and gaggle `648b2b05`: no Chip;
- Home Assistant's origin/master `a820751bb`: no Chip; its live branch is read above.

The demo's selected Chip is the stage's alone. Nothing in `src/components/chip`, `DESIGN.md` or
`MIGRATION.md` describes the old flood.

**Writing.** LANDING, ROOT, SITES, the CHANGELOG lines and the patch pass the register lint. The patch's
comments carry no ids.

### Not run

- WebKit pictures of the white and page grounds (`ENGINE=webkit critic-r2/shot.mjs`). The call
  waited on the WebKit lock from 07:56, while other sessions' WebKit runs held it, and was withdrawn
  at 08:29, never admitted. Its `rc=0` line in `readings/guard.log` is the withdrawal. So S1's
  dotted outline is read in Chromium only. S1's table, which includes WebKit's own edge read, does
  not depend on it.
- Forced colours in WebKit (Playwright WebKit does not force the palette), a device, Safari, a
  headed browser.

### Trees

- `trees/c1` remains, one tree across both rounds.
  - Round 1's branches and builds are as round 1 left them.
  - This round's branches are `h2`, `rings4` and `row2`, with their builds `w-dist-h2`,
    `w-dist-rings4` and `w-dist-row2` (0.5 MB each), `w-src` (a copy of `critic-r2/w`) and
    `.vite-w`. It is checked out at `row2`, and no process holds it.
  - At 08:30 the permission check refused one `rm -rf` of this round's three builds. It was not
    tried again. Nothing is in `DELETED.tsv`, since nothing was deleted. `critic-r2/build.sh <branch>`
    rebuilds a page.
- `critic-r2/` (tools and `readings/`, with pictures) stays.
- The build seat's `trees/t` is untouched.

## Round 3

Critic, round 3, 2026-12-07 from 09:42 to 10:16 EST by this Mac's clock. Model `claude-opus-5-5`.
Nothing on any branch was changed, staged or committed.

Read in full: `LANDING.md`, `ROOT.md`, `SITES.md`, `CHANGELOG-11.2.1.md`, `cure.patch` and `rows/0001…`
(the same bytes, sha256 `21f804df…`), rounds 1 and 2 above, and the round 3 ask
(`driver/bl-1121-chip-flood.js`, and the 08:31 line in `driver/resume/PAUSE-2026-12-05-zone.md`: every
letter at 4.5:1 or above in dark, with the middle's strength yielding to the words; the rim whole;
the light question named for the owner; S2; the head and rings hashes read again). Also the build
seat's round 3 page and probe, the rings lane's round 5 LANDING and its value.js note, and the "Not
yet" section of the landing's second part. From the house (apx/ui-r16 `dc150766c`, apx/ui-r17
`756f7224f`): `tiles/chip.ts`, `tiles/css/rows.css`, `tiles/sheet_css.ts`, `core/sheet.ts`,
`core/sheet.css`, `core/define.ts`, and the two renders.

**Base.** release/11.2.1 at `63f2dc716` (08:55:32), read at 09:42 and again at 10:15, unmoved. The
rings cure (`40c12c04…`) and this lane's cure (`21f804df…`) were unmoved at 10:15.

**Tree.** `trees/c1`, reused. New branches:
- `h3`: `base` and the head's delta outside `docs/` to `63f2dc716`, committed; its blobs match
  `git ls-tree -r 63f2dc716` less `docs/`, one for one;
- `rings5`: `git am` of the rings cure;
- `row3`: `git am` of this lane's `cure.patch`.

**Reads.** `critic-r3/`: the build seat's round 3 page (`tools/w`), `probe3.mjs` and `hfade3.mjs`,
pointed at this tree, and my own `edge3.mjs`: for every selected Chip and its resting partner, the
device pixels from each edge inward on the middle row and the centre column, and a cell's and an
icon's corner diagonal. `run.sh` ran the reads, one run per engine; `units.sh` the unit files;
`summ.py` makes the tables. Chromium 149.0.7827.55 and Playwright WebKit 26.5, headless, one browser
per run, a fresh context per tree, scheme, width and mode, every page, context and browser closed in
`finally`. `readings/guard.log` has each step:
- Chromium ran 09:49-09:52;
- WebKit queued at 09:52 under `guarded --exclusive webkit`, waited on the lock while two other
  sessions' WebKit runs held it, was admitted at 10:08 and ran to 10:11;
- the unit files ran 10:11-10:12, the house page's edge read at 10:12, and one trial (S1) at 10:13.

No run was refused.

### Verdict

The row holds as a patch. On the current head, over the rings cure as it stands, every LANDING figure
I read again stands in both engines:
- the profile is RED on 11.2.1 and on rings and GREEN with the row, 29 selected Chips per scheme and
  width;
- every letter in dark reads 4.63:1 or more, and the house's names 6.82 to 7.01;
- light, forced colours, the fade with motion on and under Reduce Motion, the ring, the units, the
  bytes and the apply orders read as recorded.

The cure is in the flood's own geometry, and its strength in dark is the one the 08:31 ask allows.
There is no new public name, and the order (rings, then the row) is right.

One claim in the note to the house is wrong (B1): it gives the house the step from rest of glass's
own pills, not of its own. One effect of the inset in dark is not recorded (S1), and a one-line
change avoids it. N1 to N5 are for the record.

### Blocking

**B1. SITES gives the house the step of glass's own pills, not of its pills.**
- SITES: "On a dark band like yours its fill reads about 2 to 2.5:1 against an unlit pill's, where the
  old middle read about 3 to 3.6:1, so lit and unlit still read apart."
- Those are LANDING's `step` figures: glass's own pills at glass's own band in dark (25 %), on a
  ground the colour of the house's card.
- The house holds its band at 12 % in dark (`.dark .chip-form { --accent-band-strength: 12% }`,
  `rows.css:241` on both live branches). Its tile sheet is unlayered (`sheet_css.ts`), so that rule
  wins over glass's layered one, and the `house` page copies it.
- Read on the `house` page: each lit pill's middle, and its ends, against the unlit Porch Light's
  middle, WCAG ratio, dark (`c-profile.json`, `w-profile.json`):

| Tree | Chromium, 390 and 1440 | WebKit, 390 and 1440 |
|---|---|---|
| 11.2.1 (v11.2.0's flood), middle / ends | 2.23-2.30 / 1.68-1.71 | 2.23-2.30 / 1.68-1.72 |
| rings | the same | the same |
| rings and the row, middle and ends | 1.62-1.67 | 1.63-1.67 |

- So on the house's pills a lit pill now stands from an unlit one as 11.2.0's ends did, 1.6 to
  1.7:1, not 2 to 2.5:1. The old middle was 2.2 to 2.3:1, not 3 to 3.6:1.
- The note's closing question asks the house exactly this, so it should answer from its own figure.
- **Ask.** SITES gives the house's figures, and LANDING's `step` adds the house's pills beside
  glass's. The note can add that its names now read 6.8 to 7.0:1, so the 12 % it set against the old
  light has room to rise if a lit pill should stand further from an unlit one. I did not read what
  band that would take.

### Should fix

**S1. In dark the inset turns a selected Chip's lit rim into a darker hairline.**
- The inset cures a light fault: there the wash over the rim clipped it to white. In dark nothing
  clips. The rim's legs in dark are light (8 % white on the top, 6 % and 4 % of the page's light ink
  at the bottom and on the left). On the rings rows the wash lay over them, so a selected Chip's top
  edge read as a catch-light above its fill.
- With the row the outer CSS pixel keeps the band and the legs without the wash, and reads below the
  fill. `edge3`, mean channel, Chromium, 390, dark; the outer CSS pixel, then the pixels 1 to 3 px
  inside:

| Chip | rings | rings and the row |
|---|---|---|
| untoned pill on the page: top edge | 113-114, then 101-104 | 90, then 95-96 |
| the same: left end / right end | 96-102, then 97-99 / 92-95, then 96-98 | 80-82, then 94-96 / 75-76, then 94-96 |
| plant pill on the dark band: left / right end | 97, then 92 / 91, then 91-92 | 78, then 91 / 73, then 91 |
| the house's plant pill (12 % band): left / right end | 72, then 72 / 70, then 73 | 63, then 72 / 57, then 72 |

- Over every selected pill read in dark (27 per width), with the row the round ends' outer pixel
  sits 7 to 14 levels below the fill at the left end and 14 to 21 at the right (no rim leg there),
  at 390 and 1440, in Chromium and WebKit. On rings it sits 0 to 5 below. On the house's pills, 8 to
  12 at the left and up to 18 at the right.
- It is a hairline, and the edge still parts from the ground (LANDING's dark line holds). But in the
  owner's default scheme a lit Chip now carries a darker outline where its glass edge was lit, and
  LANDING, ROOT and SITES name only the light edge. Pictures, at six times:
  `critic-r3/readings/shots/end-band-plant-{rings5,row3}-dark-390.png`.
- **A trial**, injected over the row and not built in the tree (`c-trial-inset0.json`, Chromium,
  dark, 390 and 1440): `inset: 0` in the dark rule that already sets `--_chip-flood: 25%`. The
  pills' outer pixel comes back within 0 to 2 levels of the fill at both ends, and the top edge
  reads 109 over 95-96 again. The wash inside is unchanged, so the profile and the words do not move.
  Light keeps `inset: 1px` and its whole rim.
- **Ask.** Either take the inset in light only, by that one declaration, read again in both engines,
  or record the dark hairline in LANDING, ROOT and the note's list of what the house will see, with
  the pictures, for the owner.

### Notes

- **N1. The rings lane's LANDING names an earlier cut of this row.** It reads this lane's
  `cure.patch` as `77d876e8…` (08:56). The file is now `21f804df…` (09:01), the cut over the rings
  cure `40c12c04…`, which the landing's second part also names. The landing should take the file as
  it stands.
- **N2. The dark step from rest, for glass's own pills.** With the row a selected pill reads 1.82 to
  2.80:1 against its resting partner in both engines (2.53 to 4.11 on rings), under 3:1 for every
  tone on every ground. The words still step from the muted ink to the page's ink. That is the cost
  the 08:31 ask accepts, and LANDING states it. The owner should see it beside rider 1.
- **N3. value.js.**
  - The replica's easing tile reads 2.84:1 in dark with the row (2.77 in WebKit), and 2.08 to 2.45
    on rings.
  - value.js strokes each tile's curve in its own gradient's midpoint (`GradientEasingEditor.vue:150`,
    `--motion-accent`), so no single figure stands for it.
  - ROOT's rider 3 asks value.js's note to carry this. The only value.js note is the rings lane's,
    which still says a dark selected tag reads "under 4:1 where the glow is brightest"; with the row
    it reads 5.60 throughout. That note wants the row's figure and rider 3 once both land.
- **N4. Where the 19 to 23 levels were read.** The note's figure is along the pill's middle line. The
  house's render reads red 84 at the ends and 105 in the middle there (`plantspage-0-390-default.png`,
  device row 67), while its own report read 82 and 91, off that line. "Along the middle of the
  pill" would keep the two from looking at odds.
- **N5. Two edges that hold.** In light every selected Chip read, deep green and the demo's tones
  included, is white inside its rim with the row (mean channel 255), as the CHANGELOG says. A cell's
  and an icon's corner keeps the same unwashed band as its sides (2 device pixels at 390, 1 at 1440),
  so the inherited radius does not widen it.

### What held

All on `63f2dc716`, as `h3` (11.2.1, v11.2.0's flood), `rings5` and `row3`.

**Apply** (scratch index in the tree):
- the row alone over `h3` fails (`glass-chip.css:22`, `a11y-overrides.css:32`);
- the rings cure, then the row, applies; so do the twelve rings rows in order, then the row;
- less 145 or 236 the row fails; less 141, 143, 147 or 235 it applies; less any other row the rings
  stack fails first;
- sci70 (`6a3d937f…`) applies over the row.

**The profile** (29 selected Chips per scheme and width; d long / short, worst sRGB channel):

| Engine | Scheme, width | h3 and rings5 | row3 |
|---|---|---|---|
| Chromium | dark 1440 | 29 RED: 18.9-27.3 / 12.3-20.2 | 0.1-0.5 / ≤ 0.2 |
| Chromium | dark 390 | 29 RED: 19.3-27.9 / 12.7-20.2 | 0.0-0.7 / ≤ 0.3 |
| Chromium | light 1440, 390 | 16 RED: up to 22.4, 21.1 | 0.0 / 0.0 |
| WebKit | dark 1440 | 29 RED: 18.9-27.1 / 12.3-19.9 | 0.1-0.4 / ≤ 0.5 |
| WebKit | dark 390 | 29 RED: 19.1-27.9 / 12.6-20.2 | 0.1-0.5 / ≤ 0.5 |
| WebKit | light 1440, 390 | 16 RED: up to 22.2, 21.1 | 0.0 / 0.0 |

At rest the row changes nothing.

**Words in dark** (lowest best letter pixel over the three grounds and both widths, Chromium /
WebKit):
- untoned 5.60 / 5.58; plant green 4.68 / 4.63, its icon's glyph 4.63 / 4.50 (rider 7's 4.497);
- air 4.73, lamp 4.81, amber 5.00, Legendre 5.60, Fourier 5.93, deep green 6.27 (WebKit within 0.05);
- the easing tile 2.84 / 2.77. On rings: untoned 4.18, plant green 3.39.

Light reads the same on rings and with the row. The house's names in dark: plants 6.82, lamps 6.92
to 7.01, the car 6.86, in both engines; 17.49 in light.

**Forced colours** (Chromium): rings and the row read the same at every Chip, 21.00 best.

**The fade** (`fade`, 390; flood steps, first → last frame in ms):

| Engine | Motion | h3, rings5 | row3 |
|---|---|---|---|
| Chromium | on | 34, 62-76 → 344-359 | 34, 61-64 → 345-347 |
| Chromium | Reduce Motion | cut | 12-13, 6-14 → 112-115 |
| WebKit | on | 17-18, 61-80 → 347-361 | 17-18, 62-66 → 348-362 |
| WebKit | Reduce Motion | cut | 7, 11-15 → 129-131 |

**The house's cards** (`hfade`, a shadow root, Reduce Motion): as built it cuts on both trees.
Paired with `:host`, the row fades in 12-13 steps by 113-118 ms in Chromium and 6-7 steps by 116-129
ms in WebKit, light and dark; rings cuts either way.

**The ring**: `h3` 0 / 0 at 0.48. `rings5` and `row3` 11 / 11 in Chromium and 5-6 / 5 in WebKit,
motion on and Reduce Motion, light and dark.

**Units.** 92 test files (the build seat's list, and every test that reads the Chip, `glass-chip.css`,
`a11y-overrides.css` or the reduced-motion layer), `vitest run --maxWorkers=2`, on `rings5` and `row3`:
- 83 files pass, 5 fail and 4 are skipped;
- 1,159 cases pass, 12 fail, 3 are expected fails and 13 are skipped;
- the same fail set on both (`unit-failset-*.txt`): cases that read a built `dist/`, a built demo
  or `docs/`, none of them in the tree.

**Bytes.** The witness sheet is 347,727 B on `h3`, 357,617 B on `rings5` and 358,064 B with the row
(+447 B); gzipped 57,365 → 57,416 B (+51), as LANDING has it. The built wash sits in
`@supports (color: color-mix(in lab, red, red))` after `linear-gradient(var(--accent-band) 0 0)`, the
form the gradient's fallback had.

**The dark arm in the house.** The house puts `dark` on a box inside each shadow root
(`define.ts:109`), so `.dark .glass-chip[data-mode="selectable"]::after` reaches its pills.

**The house's render.** On the middle row of `plantspage-0-390-default.png` the Shelf 1 pill reads
red 83-84 at its ends and 105 in its middle, as the replica reads 84 and 105 on 11.2.1.

**Semver.** No public name: `--_chip-flood` and `--_transition-reduced` are private. A patch.

**Census** (origin/master):
- value.js `b447e4304`: the easing strip, TagChipSet and SearchFilterBar; it pins 11.1.0;
- keyframes `fae4b7c4`: static Chips only;
- sci-report `bbcbd503`, fourier `8fa4188`, daraksha `2ae018b` and gaggle `648b2b05`: no Chip;
- the house pins 11.2.0 on apx/ui-r16 and 11.1.4 on apx/ui-r17, whose flood is the same radial
  gradient (`v11.1.4:src/styles/glass/glass-chip.css:43`).

**Writing.** LANDING, ROOT, SITES, the CHANGELOG lines and the patch pass the register lint. The patch's
comments carry no ids.

### Not run

- S1's trial in WebKit, with the words, or in the tree's own build: it is a read of one injected
  rule.
- The band in dark that would give the house's pills the old step with its names above 4.5:1 (B1).
- Forced colours in WebKit (Playwright WebKit does not force the palette), a device, Safari, a headed
  browser.
- The full unit suite and the library build.

### Trees

- `trees/c1` remains (39 MB), one tree across three rounds, checked out at `row3`; no process holds
  it. This round's branches are `h3`, `rings5` and `row3`, with the builds `w-dist-h3`,
  `w-dist-rings5` and `w-dist-row3` (0.6 MB each) and `w-src` (a copy of `critic-r3/w`).
- The brief says the permission check refuses `rm -rf` on lane trees, so I did not try it. Nothing is
  in `DELETED.tsv`, since nothing was deleted. `critic-r3/build.sh <branch>` rebuilds a page.
- `critic-r3/` (5.4 MB: tools, `readings/` and pictures) stays.
- The build seat's `trees/t` is untouched.
