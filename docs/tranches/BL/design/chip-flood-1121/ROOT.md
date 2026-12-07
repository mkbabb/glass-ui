# The chip flood row: root

Build seat, round 2, 2026-12-07 from 06:52 EST by this Mac's clock. Model `claude-opus-5-5`.
The row, its order, its witness and its bytes are in `LANDING.md`.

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
width from the centre, whatever the length. Inside the ends of a pill as wide as a phone's row
(326 px), the ends get 0.26 of the band and the middle 0.60. `plus-lighter` adds that in
each channel, so the gap is 0.34 of the band. In dark the ground under the flood is dark,
nothing clips, and the gap shows: 19 to 28 levels (out of 255), on the house's pills 19 to
23. In light the sum clips to white wherever the band is pale enough: the house's pills and
the toned Chips read even there, while glass's untoned Chips still showed the oval at their
ends. The same falloff runs across a round icon Chip and a cell, and across the short axis
of every Chip (12 to 20 levels in dark). It is a property of the gradient, not of length or
of the house's CSS.

## The cure

**The flood is one even wash**, the colour the gradient had at its centre:
`linear-gradient(color-mix(in oklab, var(--accent-band) 60%, clear) 0 0)`. The middle keeps
its strength, the ends come up to it, and the light is the same at every point of every
shape and length. The blend, the opacity, the `z-index` and the fade are untouched.

It is painted as an image, not as `background-color` (round 1's cut). Forced colours drop a
gradient image, as they dropped the old flood, but keep a `background-color` as the system
Canvas colour with its alpha: round 1's wash added Canvas at 60 % over the Chip under forced
colours. The image also keeps the `background` shorthand the rule had, so no other
background longhand on the Chip's `::after` is left standing. `linear-gradient(<colour> 0 0)`
is one stop with two positions, so the wash is written once; the build keeps it as written,
with the same no-`color-mix()` fallback the old gradient had.

Weighed and set aside:
- A gradient sized from the short side, or one that falls only across the block axis. It
  keeps some shading, which is what the owner saw, and across the block axis it draws a bar
  through a round icon Chip.
- A lighter wash at the mean of the old profile. The brief keeps the middle's strength.
- A change of blend. No blend makes a falling alpha read even; the unevenness is the
  geometry's.

**Under reduced motion the selection fades.** The brief keeps "its delayed fade in and out
(nothing changes instantly)" and asks for the fade to be witnessed under Reduce Motion. The
reduced-motion layer zeroes every transition and the Chip was not one of the controls that
run their own list, so a selection changed its fill, ink and light in one frame (0 steps in
both engines). The row puts the Chip on the controls' own mechanism:
- glass-chip.css states the Chip's list beside its `transition` (`--_transition-reduced`:
  fill, rim and ink on the control clock, the ring on its own clock, as with motion on), and
  the flood's beside the flood's (its opacity on the control clock, no delay);
- a11y-overrides.css adds `.glass-chip` to the controls' list and the selectable Chip's
  `::after` to the same rule, and names both in the layer's lead comment. No new rule.

## Why the row is cut over the rings rows, and only there

Round 1 cut the row twice: once over the 11.2.1 head and once over the rings lane's twelve
rows. The critic found the first cannot land (B1, B2), and that the order "this row first,
then rings" loses the Chip's ring under Reduce Motion with no conflict to mark it (B3). This
round keeps one row, cut over the rings rows, and names one order: the rings rows, then this
row. The base cut is withdrawn. The reasons, each read:

- **The words lie under the flood on the 11.2.1 head** (rings' row 145 moves them above it).
  An even wash at the centre's strength takes every letter to the centre's wash: in light
  glass's own Chips went from 2.4-3.4 to 1.88 at the best letter pixel (critic, round 1).
  The cure for that is 145's `z-index: -1` and its dark ink rule, which belong to the rings
  lane. Carrying them in this row as well would put the same change in two lanes.
- **The ring's leg.** Rings' row 236 rests every ring `solid` and clear and fades its ink.
  The Chip's reduced list replaces the ring's rule on the Chip, so it must carry the ring's
  leg once 236 is in, and must not carry it before: over the 11.2.1 head a ring rests at
  `none` in the words' ink, and the leg drew a full-ink outline that faded down to the ring
  over 100 ms (`readings/r0-ring-flash-chromium.json`). One cut over 236 has one right list.
- **Textually** the row needs 145 and 236 and applies over the rings rows in order
  (`readings/r2/applycheck.log`); it does not apply over the head alone.

If the rings rows go to 11.2.2, this row goes with them, after them.

## The critic's items, round 1

- **B1 (forced colours).** Cured at the cause: the wash is an image, which forced colours
  drop, so a selected Chip under forced colours draws as on the base. Read in LANDING
  (`forced`, and `under`, which puts the words under the flood: the image reads 21.00 as the
  gradient did, round 1's `background-color` 2.85).
- **B2 (light words).** Cured by the order: the row lands only over 145, where the flood lies
  under the words. Read in LANDING (`words`).
- **B3 (the ring under Reduce Motion).** Cured by the order: rings first is the only order,
  and the row carries the ring's leg. Read in LANDING (`ring`).
- **B4 (the census).** value.js's `EasingSpecimenStrip.vue:113` is named, read as a replica
  and given its figures (LANDING, consumers).
- **S1.** The note to the house says its names now read everywhere as their brightest point
  did.
- **S2.** LANDING states the dark words over the rings rows beside the house's figures.
- **S3.** The CHANGELOG line says the light fades in and out just after the fill.
- **N1.** The Chip's reduced list sits beside its `transition` in the first block; the
  second `.glass-chip` block is gone.
- **N2.** The comment says the fill, rim and ink fade on the control clock and the ring on
  its own.
- **N3.** The image restores the `background` shorthand.
- **N4.** The pictures for the owner are `readings/r2/shots/` (light, forced colours and
  dark, over the rings rows and with the row).
- **N5.** The fade under Reduce Motion stays in the row.

## Riders (not built)

1. **In light a selected Chip is white to its ends.** The flood clips a selected Chip to
   white in light: in the middle on 11.2.0, and now to its ends. A lighter wash in light
   would change the middle's strength, which this row keeps. The note to the house asks
   whether it reads too white; the owner should see `readings/r2/shots/words-light-390-*.png`.
2. **The dark words read the centre's light everywhere** (LANDING, `words`, dark). It
   follows from keeping the middle's strength, and joins the rings lane's rider 17 (the dark
   flood's own strength) for the owner.
3. **The rings lane is in its round 4.** Its `cure.patch` was sha256 `6ea3f53a…` when this
   round started (the `rings` branch here) and `e08af06c…` at 07:25; its round 4 branch holds
   the two files this row touches as they were, and the row applies over the new cure. Its
   open item is a Button's ink, not the Chip. If its 145 or 236 change their Chip or
   reduced-motion hunks, `tools/applycheck.sh` says so and the row is re-cut.
4. **t17-1130's cure** does not apply over the 11.2.1 head on its own (its `CHANGELOG.md`
   hunk); it touches no Chip file.
5. **Home Assistant's cards under Reduce Motion.** Glass's reduced-motion rules hang on
   `:where(:root:not([data-glass-scheme-flip]))`, which the house's sheet rewrite does not
   pair with `:host`, so inside its cards a selection still cuts under Reduce Motion (read in
   `hfade`). The house's one-line pairing, which the rings lane's note already suggests,
   cures it there. Glass could pair the gate with `:host` itself; that is a change to the
   whole reduced-motion layer, not to this row.

## What remains on disk

- `trees/t` (its own git root; `node_modules` links the main checkout's). Branches:
  - `base` (`0e7e12e`): release/11.2.1 `fb4c2e290` without `docs/`;
  - `rings` (`6cd1e29`): the rings lane's twelve rows (`git am` of its `cure.patch`, sha256
    `6ea3f53a…`);
  - `r2` (`0cfaba7`): this round's row over `rings`;
  - `cure` (`5ee8546`) and `rcure` (`87be852`): round 1's two cuts, withdrawn and superseded.
- In it, ignored by its git: `w-src` (a copy of `tools/w`); this round's page builds
  `w-dist-base`, `w-dist-rings`, `w-dist-r2` and, with the `under` and `hfade` mounts,
  `w-dist-ringsh`, `w-dist-r2h`, `w-dist-rcureh` (0.5 MB each); round 1's `w-dist-cure` and
  `w-dist-rcure`, superseded; and `.vite-w` (vite's cache). No process holds the tree.
- The permission check refused `rm -rf` of round 1's two superseded page builds at 07:15
  (by variable and by literal path), so they and the tree stay, one tree reused across both
  rounds; none of it is in `DELETED.tsv`, since none of it is deleted. The tree can go once
  the critic has read it; `tools/build.sh <branch>` rebuilds a page from any branch.
- Deleted this round, in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `rows-over-rings/`, round
  1's re-cut, superseded by `rows/0001`.

`tools/`: `w/` (the witness page, with the `words`, `under` and `hfade` mounts), `build.sh`,
`run.sh` (this round's reads in sequence), `probe.mjs` (the profile, words, forced, fade and
ring reads; the critic's round 1 probe pointed at this tree, its words mount set by
`W_MOUNT`), `hfade.mjs` (the house's capsule in a shadow root), `summ.py` (the tables),
`shot.mjs` (the pictures), `applycheck.sh`. `readings/r2/` holds this round's reads;
`readings/` above it holds round 1's. The critic's `trees/c1` and `critic-r1/` are its own
and untouched.
