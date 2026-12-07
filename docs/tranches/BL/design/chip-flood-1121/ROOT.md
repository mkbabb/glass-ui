# The chip flood row: root

Build seat, round 3, 2026-12-07 from 08:31 EST by this Mac's clock. Model `claude-opus-5-5`.
The row, its order, its witness and its bytes are in `LANDING.md`; the note to Home Assistant
is in `SITES.md`; the CHANGELOG lines are in `CHANGELOG-11.2.1.md`.

## The report

Home Assistant, 04:57 (`../../audit/INBOUND.md`, HA-CHIP): in dark a selected Chip is
brighter in its middle than at its ends; the house reads red 82 at the ends and 91 in the
middle at 390, in Chromium and WebKit, and light reads even. It is the owner's note of
12-04, "strange shading on the plant lights". The house's renders
(hassio-config `docs/restart/apotheosis/safety/witness/UI-R16-FIX5-EYES/chromium-390/`,
`plantspage-0-390-default.png` and `kitchen-lit-fold-el-390-default.png`) show an oval of
light centred in every lit pill.

## The cause

The flood over a selected Chip, `.glass-chip[data-mode="selectable"]::after` (glass-chip.css
36-50 on v11.2.0, byte for byte the same on the 11.2.1 head), was

    radial-gradient(120% 140% at 50% 50%, color-mix(in oklab, var(--accent-band) 60%, clear), clear 72%)

blended `plus-lighter`. Its size is a share of the box, so along the long axis the light
falls from the band at 60 % in the middle to nothing at 0.72 × 1.2 = 0.86 of the box's
width from the centre, whatever the length. Inside the ends of a pill as wide as a phone's
row (326 px), the ends get 0.26 of the band and the middle 0.60. `plus-lighter` adds that in
each channel, so the gap is 0.34 of the band. In dark the ground under the flood is dark,
nothing clips, and the gap shows: 19 to 28 levels (out of 255), on the house's pills 19 to
23. In light the sum clips to white wherever the band is pale enough: the house's pills and
the toned Chips read even there, while glass's untoned Chips still showed the oval at their
ends. The same falloff runs across a round icon Chip and a cell, and across the short axis
of every Chip (12 to 20 levels in dark). It is a property of the gradient, not of length or
of the house's CSS.

## The cure

**The flood is one even wash** of the band, painted as an image:
`linear-gradient(color-mix(in oklab, var(--accent-band) var(--_chip-flood), clear) 0 0)`.
The light is the same at every point of every shape and length. Its blend, its opacity, its
place under the words and its fade are untouched.

**It lies inside the capsule's rim** (`inset: 1px`, where it was `inset: 0`). The capsule's
rim is its inset pair, a light top leg and a warm bottom leg with a sideways one on the left,
each 1px. A wash over the rim adds light to it as to the band, and in light the sum clips to
white, so a selected Chip's round ends lost their rim on some rows (round 2's critic, S1).
Inside the rim the wash never reaches it: the outer pixel keeps the band and the rim's legs,
and the rim reads on every row in light, in both engines (LANDING, `rim`). The focus ring is
an outline 2px outside the box, so the three do not meet.

**Its strength is set per scheme**, through one private custom property on the flood,
`--_chip-flood`:
- **light, 60 %**, the strength the old gradient had at its centre. Light reads as round 2
  read it, every letter and every tone, to the hundredth.
- **dark, 25 %**, a quarter of the band. The words in dark take the page's ink
  (`--foreground`, the lightest ink the library has; rings' row 145 sets it), so the ink
  cannot rise: the flood is the light under them, and its strength is the root. At the
  centre's 60 % an untoned Chip's words read 3.83:1 and a pale green one's 3.09:1 at every
  letter. A sweep over the strength (`readings/r3/c-sweep.json`, Chromium, 390) puts the
  palest tone read, the house's plant green `oklch(0.85 0.15 135)`, at 4.5:1 near 28 %;
  25 % gives it 4.68 and every other tone more. 25 % is also about what the old gradient gave
  a long Chip's ends (0.26 of the band), so a dark selected Chip now reads from end to end
  about as its ends did on 11.2.0: the house's plant pill at red 83 throughout, where 11.2.0
  read 84 at its ends and 105 in its middle (the replica, `c-profile.json`).

**The step from rest, in dark.** The selected Chip still reads lit beside a resting one: its
fill sits 1.8 to 2.8:1 above the resting fill, 14 to 25 points of oklab lightness (× 100),
over eight tones on glass's page, a glass card and the house's dark band, and its words step
from the muted ink to the page's ink. At the centre's 60 % the fill sat 2.6 to 4.2:1 and 23 to
35 points above; the band alone, with no flood, sits 1.4 to 2.0:1 and 8 to 18 points above
(`readings/r3/c-sweepstep.json`; LANDING, `step`).

Weighed and set aside:
- **A brighter ink in dark** (white). It lifts an untoned Chip's words to about 4.8:1 at 60 %,
  but a pale green one only to about 3.9:1, so it does not reach the floor, and it leaves the
  page's ink.
- **A lower band in dark** (`--accent-band-strength`, which the house lowers to 12 %). It
  lowers the selected fill itself, the step from rest, as well as the flood; the brief names
  the flood's strength or the ink.
- **The rim above the wash** (a second layer drawing the rim's legs over the flood). It needs
  a `::before` on every selectable Chip, which Home Assistant already uses for its lamp disc,
  and it would draw the rim twice in dark.
- **`background-clip` or a transparent border on the flood**, for the inset. They paint the
  same pixels as `inset: 1px` (read at a half-pixel position, below), and a border takes the
  system colour under forced colours.
- Round 2's set-asides stand: a gradient sized from the short side or across the block axis
  keeps some shading; no blend makes a falling alpha read even.

**Under reduced motion the selection fades**, unchanged from round 2: glass-chip.css states
the Chip's list beside its `transition` (`--_transition-reduced`: fill, rim and ink on the
control clock, the ring on its own clock) and the flood's beside the flood's (its opacity on
the control clock, no delay); a11y-overrides.css adds `.glass-chip` to the controls' list and
the selectable Chip's `::after` to the same rule.

## Round 3's items

From the orchestrator (08:31), with the critic's round 2 notes.

1. **Words in dark.** Cured at the root, the flood's strength in dark (above). Every letter of
   an untoned and a toned selected Chip reads 4.63:1 or more in Chromium and Playwright WebKit,
   at 1440 and 390, on glass's page, a glass card and the house's dark band (LANDING, `words`).
   An icon Chip's glyph reads 4.68 or more at 390 in both engines and at 1440 in Chromium; in
   WebKit at 1440, which never draws a 2px stroke's core at the full ink, the plant green
   Chip's glyph reads 4.497:1 at its lowest pixel and the air tone's 4.54 (rider 7). The step
   from rest is stated above and in LANDING. Light reads as round 2 read it.
2. **S1, the rim in light.** Cured by the inset: with the row, every device row of every
   selected Chip's round ends and every column of its top and bottom edges holds a rim pixel
   8 or more levels below a white card, glass's page and the house's light card, in Chromium
   and WebKit, at 1440 and 390. Round 2's row lost it on 7 to 92 rows of each end and on every
   column of the top and bottom edges (LANDING, `rim`). The one exception is the pale green
   pill's right end at 1440, whose rim is the pale band one device pixel wide with no shade
   leg: 4 of 38 rows on glass's page in Chromium and 5 in WebKit, and 1 on the house's card in
   Chromium (18 to 25 on the rings rows alone). On a glass card in light the pale green Chip sits lighter than the card, so its
   rim reads as a lighter edge, 8 or more levels from the card on every row.
   - **The owner's question.** In light the flood still clips a selected Chip's fill to white,
     now to its rim: it is white inside a whole rim of its band's colour, where the rings rows
     alone keep a faint tint at its ends. Whether a selected Chip in light should be white
     inside its rim, or keep a tint (a lighter wash in light, which changes the light reading
     this round keeps), is the owner's call. Pictures: the critic's
     `critic-r2/readings/shots/edge-white-light-390-{rings4,row2}.png` and
     `zoom-white-lamps-edge-{rings4,row2}.png` (rings alone; round 2's row), beside this round's
     `readings/r3/shots/edge-white-light-390-{rings3,r2b,r3}.png`,
     `edge-page-light-390-*.png`, `zoom-{white,page}-light-lamps-edge-*.png` and
     `tones-page-light-390-*.png` (rings alone; round 2's row; this row).
3. **S2, the icon figure in the note to the house.** The replica's icon Chip now draws the
   house's own car glyph (`glyph("car")`, 24 px, stroke 2 in the Chip's ink, above the flood as
   `.bubble > .glyph` stands it) in the air tone the house gives the car
   (`oklch(0.84 0.11 180)`, theme_house.ts). Its glyph reads 6.86:1 in dark with the row, 5.27
   on the rings rows alone and 4.28 on 11.2.1's head; 17.66 in light on the rings rows and with
   the row. SITES gives those figures and says a lit lamp's disc covers the flood, so a lamp's
   glyph does not move.
4. **The head line.** LANDING names release/11.2.1 at `c19ea82d7` as this round read it (08:33),
   and `63f2dc716` as it stood at 08:56, which the landing's second part moved by three dock
   commits (none touches a file the row or the witness reads); the row applies over it, and
   its tree with the row differs from the one read only in those five files. It names the
   rings rows by their `cure.patch` as it stands at this round's end, sha256 `40c12c04…`
   (08:56). That cure moved from `e08af06c…`, which this round read, by adding `.button` to
   the shared reduced-motion rule this row also edits, and a Button's own list; the row is
   re-cut over it (`trees/t` branch `r4`). Its Chip rules build to the same bytes as the ones
   read, apart from `.button` in that one selector list, which no Chip carries.

The critic's round 2 notes:
- **N1, the Reduce Motion half reaches every Chip.** The CHANGELOG's reduced-motion line now
  says a Chip's fill and ink, and a selected Chip's light, fade.
- **N2, the dark words.** Item 1.
- **N3, the house under Reduce Motion in WebKit.** Read again this round in both engines; the
  "not run" line is gone.
- **N4, the head.** Item 4.
- **N5.** The critic's own disclosure; nothing in this lane.

## Why the row is cut over the rings rows, and only there

Unchanged from round 2. The row needs rings' row 145 (the flood under the words, the page's
ink in dark) and row 236 (every ring rests `solid` and clear, so the Chip's reduced list
carries the ring's `outline-color` leg). Over the 11.2.1 head alone the even wash took every
letter in light to the centre's wash (round 1's B2), and the leg flashed the ring
(`readings/r0-ring-flash-chromium.json`). The row applies over the rings rows in order and not
over the head alone (`readings/r3/applycheck.log`). If the rings rows go to 11.2.2, this row
goes with them, after them.

## Riders (not built)

1. **In light a selected Chip is white inside its rim.** Item 2's question, for the owner.
2. **The pale tone's rim at 1440.** A pale toned Chip's rim is its pale band, one device pixel
   at 1440; on glass's cream page 4 of 38 rows at its right end (which has no shade leg) sit
   within 8 levels of the page. A rim leg on the right, or a tone-mixed rim, is the capsule
   register's, not this row's.
3. **value.js's easing tile in dark.** Its curve is a graphic (3:1), stroked in the specimen's
   accent. The replica's purple curve reads 2.85:1 with the row, 2.14 on the rings rows, 3.01
   to 3.18 on 11.2.1's head and 1.95 with round 2's row; with no flood at all it reads 3.74.
   value.js picks each accent and pins glass-ui 11.1.0; its note should ask it to read its
   accents over a lit tile in dark when it moves.
4. **The rings lane may move its cure again** (its round 5). The rule this row edits is the
   one its last move touched. `tools/r3/applycheck3.sh` says whether the row still applies
   over the rings cure as it stands; if not, the row is re-cut over it, as this round did.
5. **Home Assistant's cards under Reduce Motion.** Glass's reduced-motion rules hang on
   `:where(:root:not([data-glass-scheme-flip]))`, which the house's sheet rewrite does not
   pair with `:host`, so inside its cards a selection still cuts under Reduce Motion (read in
   `hfade`, both engines). The house's one-line pairing, which the rings lane's note already
   suggests, cures it there. Glass could pair the gate with `:host` itself; that is a change
   to the whole reduced-motion layer, not to this row.
6. **t17-1130's cure** does not apply over the 11.2.1 head on its own (its `CHANGELOG.md`
   hunk); it touches no Chip file.
7. **An icon Chip's glyph in WebKit at device scale 1.** A glyph is a graphic, whose floor is
   3:1; the pale green Chip's reads 4.497:1 at its lowest pixel there, because WebKit draws a
   2px stroke's core 3 levels short of the ink (in light too). Holding a glyph to the words'
   4.5 there takes a little less light in dark: the sweep reads the plant's letters at 4.97 at
   20 % in Chromium, so a strength near 22 % would likely clear it, read again in both
   engines. This round keeps 25 %, the old ends' level, for the step from rest.

## What remains on disk

- `trees/t`, one tree across all three rounds (its own git root; `node_modules` links the
  main checkout's). It is checked out at `r4`. Branches:
  - this round: `base3` (`046a25b`, release/11.2.1 `c19ea82d7` without `docs/`, its blobs
    checked one for one), `rings3` (`a66edf3`, the rings cure `e08af06c…` by `git am`), `r2b`
    (round 2's row over `rings3`, for comparison), `r3` (`818aa9b`, this row as read),
    `rings4` (`41eb901`, the rings cure `40c12c04…`) and `r4` (`b5b5e20`, this row over it, the
    cut in `rows/`), and `base3h` and `r3h` (with the head's delta to `63f2dc716`, made on a
    scratch index, not checked out);
  - earlier rounds: `base`, `rings`, `r2`, `cure`, `rcure`.
- In it, ignored by its git: `w-src` (a copy of `tools/w`), this round's page builds
  `w-dist-{base3,rings3,r2b,r3,rings4,r4}` and earlier rounds' `w-dist-{base,rings,r2,r2h,ringsh,rcure,
  rcureh,cure}` (0.5 MB each), and `.vite-w`. No process holds it.
- The permission check refuses `rm -rf` on lane trees, so the tree and its builds stay; none
  of it is in `DELETED.tsv`, since none of it is deleted. `tools/build.sh <branch>` rebuilds a
  page from any branch. The tree can go once the critic has read it.
- The critic's `trees/c1` is its own and untouched.

`tools/r3/`: `probe3.mjs` (round 2's probe with the `tones` words page at both widths and the
`step`, `rim`, `sweep` and `sweepstep` cells), `hfade3.mjs`, `shot3.mjs` (the pictures),
`rimdump.mjs` (one Chip's edge pixels, the check below), `summ3.py` (the tables),
`applycheck3.sh`, `run3.sh` (this round's Chromium reads and unit files in sequence) and
`wk3.sh` (its WebKit reads, in one run under the WebKit lock). `tools/w/mounts/` gains
`tones.vue` and `edge.vue` (the round 2 critic's mount, copied), and `house.vue`'s icon Chip
draws the car's glyph. `readings/r3/` holds this round's reads and pictures.

**A note on full-page captures.** The `rim` cell first read one Chip's bottom rim as lost on
the house's light card at 390. `rimdump.mjs` found that Playwright's full-page capture in
Chromium, which redraws the page in a taller viewport, set that Chip's band and its flood two
device rows apart; drawn in a viewport tall enough to hold the page, the rim is whole (and on
the rings rows the same capture moved the band too). The `rim` cell reads in a 3000 px
viewport for that reason. The other cells read 4 px or more inside the Chip, where the shift
does not reach.
