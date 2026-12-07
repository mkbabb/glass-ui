# The rings lane: root

Build seat, round 5, 2026-12-07 from 08:41 EST (round 1 was 2026-12-06; rounds 2, 3 and 4 ran from 02:41, 05:40 and 06:47 on 2026-12-07). Model `claude-opus-5-5`. Nothing on any branch was changed, staged or committed. The rows, their stack and their witnesses are in `LANDING.md`, the notes to the sites in `SITES.md`, and the CHANGELOG lines in `CHANGELOG-11.2.1.md`. The critiques of rounds 1 to 4 are in `critique.md`.

Round 5 is the last. The orchestrator ruled on round 4's critique at 08:41: cure B1 at its root, narrow 145 and book its primary and secondary half for the owner (B2), seat or narrow the light Dialog's line (S1), give a quiet toggle that is on a forced-colours mark (S2), add the touch-press note for three sites (S3), name `--_button-tone-ink` in the Button's header (N2) and record that a loading toggle reads as off (N3). How each was carried out is under "Round 5" below and in LANDING.

## The base

Round 5 builds on release/11.2.1 at `c19ea82d7` (read at 08:41), its head: one CHANGELOG commit over round 4's `3198525fd`. `trees/base` branch `r5` (`0895908`) is `c19ea82d7` without `docs/`, a commit over `r4` that applies the one file it changes outside `docs/`; its tree equals `git ls-tree c19ea82d7` less `docs` (`af734d67`). The cure, `trees/cure` branch `r5` (head `5ad053a`), replays round 4's twelve rows over it, with 144, 147 and 145 changed as below. Every reading this round was taken on these two trees.

Three rows changed: 144, 147 and 145. The other nine carry round 4's diffs (`git range-diff`: `=` for each). Against round 4's cure, round 5's differs in `button/styles.css` and `a11y-overrides.css` only.

The rows go in:
- **11.2.1**, if its landing takes them before it is published. They go before the version commit, and the ratchet is measured again after.
- **11.2.2** otherwise, with the same patches, over 11.2.1 as published. No row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`.

**The landing order**, kept from round 4. The 11.2.1 landing's third part lands this lane with the slider's item 70 and the Chip flood. In order:
1. this lane's `cure.patch` (or its twelve rows in order);
2. the Chip flood's `cure.patch`, cut over this lane's rows; it needs 145 and 236 under it, and does not apply over the head alone, or before this cure. Its lane rewrote it at 08:56 (`77d876e8…`, round 4 read `820f8097…`), and the check read the new one;
3. the slider's item 70, `sci70-1121/cure.patch` (`6a3d937f…`), which applies over the two, or between them.

`tools/r5/applycheck.sh` checks each step over `0895908` (`readings/r5/applycheck.log`), and every step gives what round 4's gave.

## What remains on disk

No tree was made this round; both of this lane's trees were reused.

- `trees/base` (37 MB): its own git root.
  - Branch `r5` at `0895908` is release/11.2.1 at `c19ea82d7` without `docs/`, checked out.
  - Branches `r4` (`fc5e338`, `3198525fd`), `r3` (`3f4ec68`, `fb4c2e290`) and `r2` (`e8514c2`) keep the earlier rounds' bases, and `master` (`41446c7`) round 1's.
- `trees/cure` (29 MB): its own git root, fetching from `trees/base`.
  - Branch `r5` holds the twelve rows over `0895908`, head `5ad053a`, checked out.
  - Branches `r4` (`457f874`), `r3` (`c2b1ac6`), `r2` (`d3a8b2c`), `master` and `r1-final` keep the earlier rounds' rows. A trial branch made this round (`r5-try1`, 144 with a forced-colours rule taken out again, S2 below) was deleted.
- In each tree, `w-src` (a copy of `tools/w`) and `w-dist` (the witness page, built from that tree at 08:49 for the base and 08:56 for the cure) are ignored by the tree's git. `node_modules` links the main checkout's.
- `trees/crit3` (45 MB) is the round 3 and round 4 critics' tree, left as their records say.

The permission check refuses `rm -rf` on lane trees, so the trees stay. This round removed no tree and wrote no line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The build script copies the page over `w-src` and lets vite empty `w-dist`, so nothing is removed by hand. All three trees can go when the lane closes; `tools/r5/build.sh` rebuilds the pages from a tree.

`tools/r5/` holds round 5's scripts:
- `probe.mjs` (cells `tw`, `twc`, `ring` and `fc`; the frame reads are the round 4 critic's, widened), `summ.py` and `spans.py`;
- `build.sh`, `reads.sh`, `reads-c.sh` and `reads-wk.sh`;
- `applycheck.sh`;
- `arith.py`, the candidate inks over the round 4 critic's grounds.

Round 5's mount is `tools/w/mounts/r5.vue`, and its readings are in `readings/r5/`.

**The run order.** The first Chromium read (08:51 to 08:55) ran on a cure page that still held the forced-colours rule S2 took out; it is kept as `*-first.json`. WebKit was queued at 08:55 and stopped at 08:56 while it waited for the lock, before it was admitted (`reads-wk-first.log`), so that Chromium could read the final pages first with nothing of this seat's overlapping. `reads.sh` then ran Chromium (08:56 to 09:00) and queued WebKit at 09:00:36 (`reads.log`). WebKit waited for the lock from 09:00:36, behind other sessions' runs, was admitted at about 09:28 and ended at 09:32:10. No run was refused.

## Round 5: B1, a Button's colours under Reduce Motion

**The cause.** The reduced-motion layer (`a11y-overrides.css`) zeroes every clock and gives a colour fade back only to the members of its two lists: the rings (236) and the controls, each control through the list its own stylesheet states as `--_transition-reduced` (the reduced lane's row 06). `.button` was on neither. Its own `transition` loses to the layer, and the ring rule matches it through `.focus-ring` and sets `outline-color` alone. So under Reduce Motion a Button's fill and words changed in one frame. On the base that already cut its hover and press fills, and this lane added four more such steps: 145's engaged ink (a pointer entering, pressing or leaving, a toggle turning on), 144's on fill, 145's touch-press ink and 147's press step.

**The cure** (row 147, the reduced-motion row):
- `.button` states its own list, as `.glass-menu-row` and `.interactive-item` do: `background-color`, `color`, `border-color` and `box-shadow` on `--duration-control` (120 ms), `outline-color` on `--duration-instant`, the ring's own clock, and no `scale`, so the press keeps its size.
- `a11y-overrides.css` adds `.button` to the controls' list, after `.control-surface`. The controls' rule comes after the ring rule at the same weight, so it replaces the ring rule's `outline-color`-only list on a Button and carries the ring's leg itself, on the same clock.
- The layer's header comment gains a line for the Button. It sits after the lines the Chip flood's hunk reads, so the Chip flood still applies after this cure. It sits inside the comment 142 re-wraps, so 147 now applies on 142 (it was alone).
- 147's subject and CHANGELOG line say the colours fade and the press keeps its size.

**Readings** (`readings/r5/chromium-reduced.json`, `webkit-reduced.json`; `tools/r5/probe.mjs` cells `tw`, `twc` and `ring`; each animation frame's computed ink, fill or ring colour for 700 ms; the figure is the number of frames strictly between the first value and the last, base / cure):
- **Chromium, Reduce Motion** (frames 8 ms apart), light and dark alike. On the cure every step fades:
  - the ink over 12 to 15 frames (98 to 126 ms);
  - the fill over 14 or 15 frames (115 to 126 ms);
  - a quiet Button's keyboard ring over 11 or 12 frames, in and out.
  - On the base every fill step lands in one frame (13 steps per scheme), the ink does not step, and the ring cuts.
  - The steps read: 145's engaged ink as a pointer enters and leaves; 144's on fill and 145's on ink as a destructive and a neutral toggle turn on and off, on the page and on a card; 145's touch-press ink, neutral and destructive, held and released on a coarse pointer; 147's press and release on a secondary and a primary Button; the older fills (a destructive quiet Button hovered, pressed and released, a text Button pressed).
- **Chromium, motion on** (`chromium.json`): as round 4, the fill over 21 or 22 frames and the ink over 17 to 22, on both trees where they step.
- **WebKit, Reduce Motion** (frames 16 or 17 ms apart), light and dark alike. On the cure every step fades: the ink over 6 to 8 frames (98 to 133 ms) and the fill over 7 or 8 (115 to 136 ms). On the base every fill step lands in one frame. The coarse cells ran with `isMobile` and `hasTouch`, and the page matched `(hover: none)` and `(pointer: coarse)`, so the touch press was read in WebKit too. The ring cell read nothing there: Tab in WebKit does not focus a button (the page kept focus on its body), so the Button's ring under Reduce Motion was read in Chromium only.
- **WebKit, motion on** (`webkit.json`): the fill over 10 or 11 frames on both trees where it steps, and the cure's ink over 9 to 11.

## Round 5: B2 and S1, booked for the owner

- **B2.** The destructive primary and secondary Buttons' words read 1.29 to 2.88 in light and 3.45 to 4.96 in dark, the same on the base as on the cure but for the light Dialog, whose plate 141 lightens (the round 4 critic's reads). 145 is narrowed to the quiet and text arms: its subject, its message and its CHANGELOG line. The primary and secondary half is rider 20 below, with the readings and the two options the arithmetic gives.
- **S1.** The light glass Dialog's destructive quiet and text words read 3.26 to 4.40 on the cure. Seating them takes 68 % toward the page's ink by arithmetic, a darker red than on a page or a card, keyed on the plate. The CHANGELOG line, 145's message and the light arm's comment now name the grounds that hold, "on a page or a card", and the Dialog is rider 21.

## Round 5: S2, S3, N2 and N3

- **S2. The forced-colours mark is on the base.** Under forced colours `styles/accessibility.css` (`@layer components`) gives every `[aria-pressed="true"]` a 2px Highlight edge, `!important`. Read in Chromium with forced colours on (`readings/r5/chromium-forced.json`, cell `fc`):
  - on both trees a quiet toggle that is on draws that edge, computed `rgba(5, 0, 73, 0.8)` in light and painting (55, 51, 109) along its top, and `rgba(26, 235, 255, 0.8)` in dark, painting (21, 188, 204);
  - one that is off draws a 1px edge in the button text colour, (0, 0, 0) in light and (255, 255, 255) in dark;
  - disabled, on keeps the Highlight edge and off draws GrayText, (96, 0, 0) and (63, 242, 63).
  - The round 4 critic's crop was inset 4px, so it read the inside of the box, which forced colours paint as Canvas on both (the fill's alpha kept, 0.12). A first try this round added `border-color: Highlight` to 144. The `!important` edge outranked it and the pixels were the same with it and without it (`chromium-forced-first.json`), so it was taken out. 144's comment now says the on mark there is that edge.
- **S3.** SITES gives value.js, keyframes and atlas the touch-press line. value.js has 26 quiet Buttons, keyframes 16 and atlas one, the census brush (the round 4 critic's count).
- **N2.** The Button's header names four hue seams; the fourth is the private `--_button-tone-ink`, the quiet arm's words while hovered, held or on, unset outside the destructive tone.
- **N3.** A quiet toggle that is loading draws neither the on fill nor the on ink, since both rules leave out `[data-loading]`, so while it loads it reads as off. 144's comment and commit message say so; no site sets both today.
- Round 4's N1: the neutral quiet toggle's figure is corrected in LANDING and below (6.24 and up in dark, 7.43 and up in light).

## Round 4: B1, a destructive quiet toggle that is on

**The cause.** 144 lays the tone's fill under a quiet toggle that is on: 0.12 of the tone at rest, 0.17 hovered and 0.24 held, over the 0, 0.05 and 0.12 a toggle that is off takes. 145 sized the destructive words for the bare ground and kept that one ink under every fill. Under a red fill a light ground darkens toward the red and a dark one lifts toward it, so the deeper the fill, the less the same ink reads:
- in light, the 30 % ink read 4.35, 4.08 and 3.71 on a card while on (rest, hovered, held), and 4.31 held while off;
- in dark, the tone has no ink of its own, so the full `--destructive` read 4.57, 4.20 and 3.68 on the page while on.

**The cure: the words step toward the page's ink while the Button is engaged.**
- This is the neutral tone's own grammar. Its quiet words rest in the muted ink and take the full ink while hovered, held or on. The destructive words now do the same: they rest where they were, and while hovered, held or on they take `--_button-tone-ink`, drawn further toward the page's ink.
  - In light: rest at 30 % toward the page's ink (as in round 3), engaged at 50 %.
  - In dark: rest at the full `--destructive` (as on the base), engaged at 30 %.
- Each step is sized against the deepest ground the words sit on, the fill held while on.
- The two engaged inks are each one `color-mix()` of `--destructive` and `--foreground`. They are not mixed from the resting ink, which would nest one `color-mix()` in another; the Button's own comment notes that Safari drops such a declaration.
- `button/styles.css`:
  - `.button[data-tone="destructive"]` declares the engaged ink for both schemes (30 %), with its reason;
  - the light arm keeps the resting 30 % ink and sets the engaged ink to 50 %;
  - the quiet hover arm and the on rule read `var(--_button-tone-ink, var(--button-tone))`, as in round 3.
- **The press on a touch screen.** The quiet arm's `:active` rule set the fill but not the ink. On a coarse pointer no hover rule applies, so a held quiet Button kept its resting ink over the 0.12 fill. The `:active` rule now sets the engaged ink too.
  - For the destructive tone this keeps the step in a held Button on a phone.
  - For the neutral tone a held quiet Button's words go from the muted ink to the full ink, as under a mouse. Its muted words held on a coarse pointer read 3.53 on a light card and 4.35 on a dark page on the base; they read 9.41 and 8.96 now.
- **A disabled toggle that is on (144).** The on rule's ink (0, 4, 0) outranked the disabled ink (0, 2, 0), so a disabled toggle that was on drew the live tone ink. The on rule now keeps its fill for a disabled toggle and sets the ink only for a live one, so the disabled words read as disabled over the on fill. This was round 1's rule, not one of the critic's items; it is the same ink rule, so it is cured here.
- Why not one ink per scheme at every state, as the critic's computed cure reads: a single dark ink at 30 % would lighten every dark destructive text and quiet Button at rest, where the full `--destructive` reads 5.43 and up. The step keeps rest as it is and puts the deeper ink only where the fill needs it.

**Readings** (`readings/r4/chromium.json` and `webkit.json`, mount `r4.vue`, cell `q`; the lowest ratio of the words' ink over every ground pixel under them, base / cure; rest, hovered, held). The base has no on fill, so its toggle that is on reads as one that is off.

Chromium:

| Destructive quiet | Light, page | Light, card | Dark, page | Dark, card |
|---|---|---|---|---|
| off | 4.40 / 6.71, 4.06 / 8.20, 3.66 / 7.39 | 3.34 / 5.10, 3.12 / 6.29, 2.82 / 5.70 | 5.43 / 5.43, 5.10 / 6.68, 4.51 / 5.91 | 5.68 / 5.68, 5.34 / 7.00, 4.69 / 6.15 |
| on | 4.40 / 7.34, 4.06 / 6.85, 3.66 / 6.16 | 3.34 / 5.75, 3.12 / 5.40, 2.82 / 4.90 | 5.43 / 5.99, 5.10 / 5.50, 4.51 / 4.83 | 5.68 / 6.23, 5.34 / 5.72, 4.69 / 5.01 |

WebKit:

| Destructive quiet | Light, page | Light, card | Dark, page | Dark, card |
|---|---|---|---|---|
| off | 4.40 / 6.71, 4.09 / 8.25, 3.65 / 7.37 | 3.36 / 5.12, 3.16 / 6.39, 2.81 / 5.67 | 5.43 / 5.43, 5.07 / 6.65, 4.57 / 5.99 | 5.70 / 5.70, 5.34 / 7.01, 4.77 / 6.25 |
| on | 4.40 / 7.37, 4.09 / 6.87, 3.65 / 6.17 | 3.36 / 5.67, 3.16 / 5.38, 2.81 / 4.93 | 5.43 / 5.99, 5.07 / 5.48, 4.57 / 4.83 | 5.70 / 6.25, 5.34 / 5.75, 4.77 / 5.06 |

- On a coarse pointer (Chromium's mobile emulation, cell `qc`) the destructive toggles read the same at rest and held as on a fine pointer. The base's held off toggle read the resting ink there.
- The lowest figure on the cure is 4.83, a dark toggle held while on, on the page, in both engines. In light it is 4.90 (WebKit 4.93), held while on, on a card. At rest in light the lowest is 5.10 (WebKit 5.12), a toggle that is off on a card.
- The neutral quiet toggle reads 7.43 and up on the cure under every fill in light, and 6.24 and up in dark (6.24 held on the page; the round 4 critic's N1). At rest its muted words read 4.87 on a light page and 4.49 on a light card on both trees (rider 19).
- A disabled toggle that is on: the cure draws the disabled ink, 0.6 of the page's ink, over the on fill, 9.36 to 12.80 in both schemes in Chromium, 8.93 to 13.12 in WebKit. Before this round's change to 144 it drew the live tone ink.

**What the comment and the CHANGELOG line now say.** The light arm's comment: 5.1:1 and up at rest, and 4.9:1 and up on a light card held while on. The engaged ink's comment: 4.8:1 and up on a dark page or card. The CHANGELOG line for 145: 5.1:1 and up at rest in light, and 4.8:1 and up over the fill under the words, on a page or a card, in both schemes; the touch-screen press is named. LANDING's "Not run" no longer lists the on words.

## Round 4: the should-fix items

**S1. The Home Assistant note said a lit capsule's lead glyphs don't change.** They do: the glyph strokes in `currentColor`, which it takes from the Chip, and 145 moves the muted ink off the recipe, so the lit Chip's own ink reaches it. Read again this round (`r4.vue`, cell `ha`, the glyph's ink against the brightest ground pixel under it, base → cure):

| Lead glyph | Light | Dark |
|---|---|---|
| lit lamp | rgb(91 70 51) 8.87 → rgb(28 25 23) 17.49 | rgb(213 208 200) 4.73 → rgb(233 230 226) 5.84 |
| lit fan, no tone | 8.58 → 16.92 | 5.04 → 6.22 |
| lit bubble | 8.85 → 17.46 | 4.41 → 5.45 |
| unlit | 5.60 → 6.44, the same ink | 9.83 → 9.83 |

WebKit reads the same within 0.03. The note now names the step: near-black in light and the page's ink in dark, and an unlit glyph keeps its ink.

**S2. The grow-light edge steps out of the capsule on its way out.**
- `plants.css` draws a 2 px green outline at `-2px` while `data-edge` is set. On the cure the Chip rests with a clear `solid` outline at the ring's offset (2 px) and an `outline-color` leg in its list (236). When `data-edge` goes, the offset returns at once and the colour fades, so the first frame moves the edge to 2 px outside the capsule at full strength.
- Chromium (`ha`, `h-plant`): out, 1 at `-2px`, then 1, 0.98, 0.91 … 0 at `2px` over 12 frames; in, from 0 at `-2px` up to 1 over 11 frames, where the edge belongs. WebKit: out, 1, 0.87, 0.48 … 0 at `2px` (dark 0.94, 0.63 …); in, 0.06 … 1 at `-2px`. The base cuts both ways.
- The site's line, `outline-offset: -2px` on `.plant-room .tile:not(:focus-visible)`, was read on a second grow light (`h-plant-fix`): out, 1, 1, 0.92, 0.76 … 0, all at `-2px`; in, 0 to 1 at `-2px`. WebKit reads the same: out 1, 1, 0.97, 0.69 … 0, all at `-2px`. Near the end of one fade in each Chromium read, one frame read alpha 1: Chromium writes an alpha near 0 in exponent form (5.2e-7, `chromium-2.json`, which records each frame's colour), and the probe's pattern took it for 1. Nothing paints there, and the probe now takes that form.
- The note gives the site that line, or a transition with no `outline-color` leg on the edge if it would rather keep the cut.

## Round 4: the notes

- **N1. 236's stack.** 236 applies on 137, 138, 140, 139, 142 and 144, and needs no other row: `tools/r4/stack.py` drops each earlier row in turn, from the last back, and keeps a drop when the rest still apply. Round 3 named 235 as well. The two share four files (`button/styles.css`, `segmented.css`, `Timeline.vue` and `a11y-overrides.css`) but no hunk, so 236 applies with 235 or without it. LANDING's table now gives each row's smallest stack: 145 on 144, 235 on 137, 138 and 139, and 236 as above.
- **N2. The Chip flood's order.** Named under "The base" above and in LANDING.
- **N3. 140's claim.** 140's CHANGELOG line now reads "Glass's focus rings", and names the three that keep their own ink: the `.input-pill` class's ring, still a 30 % shadow (rider 6); the music staff's window, in the staff's accent; and the Blob's painted ring (rider 7). 137's line no longer says "like every other ring".
- **N4. The `:host` pair was read.** The round 3 critic read it in Chromium (`critic-r3/readings/seat-r3-chromium-reduced-pair.json`): under Reduce Motion with `:host` paired in the reduced gate, the lit and unlit tiles' rings fade in light and dark (8 mid frames each way), and the base cuts. This round read it in WebKit (`readings/r4/webkit-reduced-pair.json`): the cure's rings fade with 4 mid frames each way (17 ms frames), light and dark, and the base cuts to 0.48. The Home Assistant note now says the change was read.
- **N5. `--_value-mark-default`.** Only the Slider sets it, so it stays private. `value-marks.css` documented it as a default "a composer may seat", which read as an invitation to sites. The comment now says the Slider seats it, that it is private to glass, and that a site sets `--value-mark-color`, which wins. No row adds a public name.
- **N6. The correction to specular's record.** This lane writes only in its own folder, so it cannot put the correction in `design/specular/ROOT.md`. The text to append there, under that record's B2, is below ("Corrections to other records"), for whoever keeps that record.

## Round 4: what the 11.2.1 landing asked of this lane

The landing's second part (`driver/release/land-1121-2/LANDING.md`, "Not yet") asked for this lane's ring cells on the dock's toggle and the pager to be read again over its rows. Round 1's ring cell (`tools/probe.mjs`, cell `rings`: every focusable atom's ring, its lowest centreline sample over the page, a card, a tinted card and a glass sheet) was run on this base and this cure (`readings/r4/r1rings-*.json`, `tools/r2/ringsumm.py`):
- DarkModeToggle, Chromium: 1.67-1.76 / 10.16-15.71 in light and 1.55-1.72 / 4.70-8.29 in dark.
- The pager dot, Chromium: 2.25-2.81 / 5.22-11.11 in light and 3.07-4.08 / 5.48-8.85 in dark.
- Every atom, these two included, reads as round 2 read it on round 2's base, to the hundredth (`readings/r2/r1cells-chromium-*.json`). The hue thumb and the Timeline mark are riders 3 and 4.

- WebKit: every atom reads as round 2 read it, to the hundredth. DarkModeToggle reads 1.76-1.84 / 10.22-15.71 in light and 1.62-1.86 / 4.70-8.30 in dark; the pager dot 2.53-2.82 / 7.49-11.18 and 3.05-4.08 / 5.64-8.57.

## Round 3: how each blocking item was cured

**K1. Home Assistant was not read, and SITES had no note for it.**

- **The witness.** `tools/w/mounts/ha.vue` builds Home Assistant's tiles as `frontend/src/tiles/chip.ts` and `capsule.ts` do (hassos/master `e191ce167`, glass 11.1.4). It reads:
  - the recipe `chipVariants({ interactive: true, shape, size: "lg" })`;
  - the inline `--tone`, `--glass-fill-tint` and `--glass-fill-strength: 12%`;
  - the dark band at 12 % (`rows.css:245`);
  - the lit words in `--accent-ink`.

  The page sits in a shadow root that adopts this page's sheet, rewritten with Home Assistant's own pairing of a bare `:root` with `:host` (`core/sheet.ts:31`). The five lamp colours are its evening glows, computed with `glowOf` (`tools/r3/glows.mts`).
- **The tiles: five lit capsules (ha-0 to ha-4) and an unlit one (ha-5).**
  - Lit, in light: 17.49 on both trees.
  - Lit, in dark: the same figures on both trees. The brightest pixel under the words reads 4.92 to 5.03, the 7 px edge 6.61 to 6.69, and the letters' core 6.31 to 6.53, in both engines.
  - The lamp tint paints nothing on a pressable Chip on either tree (below), so 143 does not reach a lit tile. The critic's concern was that it would.
  - Unlit, in light: 5.60 on the base and 6.44 on the cure (WebKit 5.62 and 6.44). The veil steps from the floating rung `calc(.14 + 1 * .04)` to the quiet one `calc(.14 - 1 * .04)`, and the lift gives way to a clear shadow.
  - Unlit, in dark: 9.83 on both.
- **The bubbles.**
  - ha-6 is a bubble that is on and wears a state fill on `::before`. Before 145 its centre read white (255, 255, 255) in light, with the glow over the fill; it now reads the fill (192, 226, 203). In dark it reads (106, 122, 80), then (93, 112, 72).
  - ha-7 is a lamp disc on `::before` at `z-index: 1`. It reads (237, 197, 112) on both trees.
  - These are Chromium reads; WebKit's bubble read was refused.
- **The rings.**
  - With motion on, the tiles' rings in the shadow root cut on the base (0 to 0.48 in one frame, in the page's ink at 48 %).
  - On the cure they tween at full strength in Home Assistant's `--l-color-focus-ring`, rgb(28 25 23) in light and rgb(186 183 171) in dark: 8 mid frames in Chromium and 4 in WebKit, each way.
  - Under Reduce Motion they cut on both trees (Chromium, `chromium-reduced.json`: 0 to 1 in one frame on the cure).
  - The cause is the critic's. The reduced ring layer hangs from `:where(:root:not([data-glass-scheme-flip]))`, which nothing in a shadow root matches. Home Assistant's rewrite pairs only a bare `:root` with `:host`.
  - The paired read (`R3_PAIR=1`) was refused (above). So the Home Assistant note gives the one-selector change and says it has not been read.
- **The note:** SITES' Home Assistant note covers all of this in Mike's voice.

**K2. In dark a selected Chip with a concrete tone lost its words (1.12 and 1.14).**

- **The cause** is the critic's. useAccentTone solves a concrete tone's ink against the light card (`DEFAULT_SURFACE`, at band 0.18), and Chip.vue passes no surface. On the base the recipe's muted ink outranked that solve, so the light-only ink never showed.
- **The per-scheme solve was tried in computation and rejected** (`tools/r3/solve.mts`, `readings/r3/solve.log`).
  - Solved against the dark card, the ink reads 4.5 against the computed band. Against the band as painted it reads 2.64 to 2.93: the flood lifts the band past what the solve works from.
  - The page's ink reads 5.24 (green) and 3.76 (amber) against the same painted pixels.
- **Cure: keep the page's ink in dark.** `.dark .glass-chip[data-mode="selectable"][data-state="on"] { color: var(--foreground) }` in `glass-chip.css`, with its reason in the comment.
- **A second cause the witness found.** The flood (`::after`, `mix-blend-mode: plus-lighter`) had no z-index, so it painted over the words. In light it washed the solved ink from a computed 5.84 and 5.31 to 3.01 and 2.72 in paint. It washed the plain ink from 8.41 to 3.23.
  - Cure: the flood takes `z-index: -1`. The Chip is `isolation: isolate`, so the flood stays above the Chip's own background and under its content.
- **Readings** (`k3.vue`, `readings/r3/chromium.json` and `webkit.json`; the letters' core in paint, base / cure):

| Selected Chip | Light | Dark, core | Dark, 7 px edge | Dark, brightest pixel |
|---|---|---|---|---|
| green tone | 3.01 / 5.84 | 5.69 / 5.65 | 4.79 / 5.91 | 3.53 / 4.36 |
| amber tone | 2.72 / 5.31 | 4.61 / 4.39 | 3.75 / 4.63 | 2.71 / 3.34 |
| `var()` tone | 3.10 / 17.49 | 5.42 / 5.39 | 4.55 / 5.61 | 3.33 / 4.11 |
| no tone | 3.23 / 17.49 | 5.11 / 4.96 | 4.23 / 5.22 | 3.11 / 3.83 |

  - The page and the card read the same, and WebKit within 0.1.
  - The base's dark core read higher because the flood lightened the letters themselves.
  - Against the brightest pixel the dark ink still falls under 4.5 for every tone on both trees. That is the dark flood's own strength, the chip-flood lane's item (rider 17).

**K3. After a pointer opened a Select, the first key cut the row's ring in.**

- **Cure:** the pointer arm writes `outline-color: transparent` where it wrote `outline: none` (`menu.css`). The row keeps its clear resting outline, so the first key fades the ring in from clear. The forced-colours arm below it still writes `2px solid Highlight`.
- **The unit test** names the rule ("clears the row ring only under a pointer open, so a key fades it in").
- **Readings** (`rows`, `readings/r3/chromium.json`, `chromium-reduced.json` and `webkit.json`):
  - After a pointer open the focused row rests `solid` and clear on the cure. On the base it rests `none`, in the words' ink.
  - Shift: the cure fades from 0 to 1 over about 11 frames in Chromium and 6 in WebKit, in the ring's ink, light and dark. The base cuts to 0.48 at once.
  - ArrowDown: the row that had focus stays at 0, and the next one fades in. Chromium under Reduce Motion reads the same.

## Round 3: the should-fix items and notes

- **S1, the destructive quiet Button under the pointer.** (Round 4 replaces this cure; see B1 above.)
  - The light destructive tone now names its ink for the hover and the on state together: `--_button-tone-ink`, which replaces round 2's `--_button-on-ink`.
  - The quiet hover arm and the on rule read `var(--_button-tone-ink, var(--button-tone))`.
  - The ink is drawn 30 % toward the page's ink (25 % in round 2). Against the grounds Chromium painted, 25 % computes to 4.44 on a hovered card, 28 % to 4.63 and 30 % to 4.77 (`tools/r3/dq.mts`, `readings/r3/dq.log`). 30 % was taken for the margin over 4.5.
  - Chromium, light, base / cure: at rest 4.40 / 6.71 on the page and 3.34 / 5.10 on a card; hovered 4.09 / 6.20 and 3.15 / 4.76. Dark is unchanged at 5.07 to 5.68.
  - WebKit was read at 25 % (4.49 hovered on a card). The 30 % ink against WebKit's painted grounds computes to 4.84 to 6.73 (`dq.mts`, LANDING).
- **S2, the outward text.**
  - The CHANGELOG line for 140 says 3:1 and up against paper, cards, tinted cards and glass, and 8.5:1 and up in light.
  - The lines for 236 and the notes to value.js, daraksha and keyframes name the clocks: most rings over 100 ms, the switch family's face over 120 or 200 ms, a field on its own spring. Under forced colours a ring appears at once.
  - 143's line is true as written now: only a static Chip paints its tint (below).
  - value.js's note names its Chips.
  - Home Assistant has its note.
  - The value.js and gaggle notes give the dark figure with its brightest-pixel caveat.
- **143's tint (the critic's K2 note), with N5.**
  - `--glass-fill-tinted` is declared on `:root`, on `.glass-chip:not(.glass-chip--interactive)` and on `.glass-atom`.
  - A Chip a person can press keeps no tint over its band, as before. So a selected Chip, and every Home Assistant tile, reads as on the base.
  - A static toned Chip paints its tint. In light its page plate reads (210, 211, 179) where the base read (222, 203, 179).
  - Its words on a light card read 3.74 / 3.94 in Chromium and 4.55 / 4.73 in WebKit (rider 2).
- **N2 (round 2).** W-R.1's G2 and K2 are met on the base: `TooltipContent.vue:46` sets `collisionPadding: 16`, and `usePicker.ts:276-278` seeds by name. No row builds them.
- **N3 (round 2).** The selected DataTable card's border is `--focus-ring-color` (`data-table/styles.css`, unchanged by the cure). 137's CHANGELOG line names it.
  - Neither site the critic named draws a selected card. value.js has no DataTable at `b447e4304`. atlas has one, in its source data browser (`SourceDataBrowser.vue`), with `responsive` off, so it draws rows, not cards (`e46ec71`).
  - atlas's note says so.
- **N4 (round 2).** 147's comment says the switch: with no host fill, `--glass-capsule-fill` is unset and the mix is invalid. The fallback then paints the capsule's rest fill, so the veil's step shows.
- **N1, N6 and N7 (round 2)** need nothing built. N1's reason holds: the base is release/11.2.1, at `fb4c2e290` for the readings and at `3198525fd` since 07:14.

## The audit's additions (rounds 1 to 3)

- **Row 210's forced-colours half:** met on the base. In `slidefc`, after a keyboard focus and two arrows, the Slider keeps its track's ring and the range keeps its thumb's, on both trees (round 2's reads).
- **Specular round 4's N1:** 147 (correction routed below).
- **G-SD1:** the pill Chip draws no border, so `--accent-edge` and the contrast border paint nothing on it. The comments say so; rider 5.
- **The unselected Chip at 4.09:1 (row 59):** 143. A resting Chip's words on a light card read 4.10 / 4.64.
- **64 (d):** read, not built (rider 1).
- **146's two rings:** 137 and 140 carry both onto the house outline in the ring token.
  - A range's focused end, on the fill side: light 2.82-2.90 / 9.96-12.21, dark 2.70-3.23 / 3.78-5.08.
  - The command field's ring in the light palette: 2.51 / 8.55 in Chromium and 2.46 / 7.44 in WebKit.
- **W-R.1:**
  - G2 and K2 are met on the base (N2).
  - O-225's paint: on the base nine rules read `var(--focus-ring-shadow`, comments excluded; on the cure none does. The token and its aliases stay.
- **O-104:**
  - Row 1, the Slider's ring at 30 %, 1.91:1: now the house outline, 9.85-15.16 in light and 4.61-8.05 in dark.
  - Row 2, the dock ring's 48 % mix: the dock ring now reads `--focus-ring-color` whole (140). It still cuts in (rider 11).

## Decisions taken earlier that hold

- **The rings' ink is `--focus-ring-color` (rows 140 and 234), at full strength.**
  - The token's own comment says every ring reader resolves it, and the manifest lists it as public.
  - value.js and daraksha set it.
  - In light it equals the page's ink; in dark it is the token's mid-tone.
- **The tab's forced-colours offset (235).** The ring steps one more width inside, under forced colours only.
- **143's per-element tint is layered** inside `@layer components`, as the dark arm's per-element glass token is.
- **The marks' figures are solid-pixel reads.**
- **Earlier rounds' cures** carry unchanged in 137, 138, 140, 139, 141, 142, 143, 147, 235 and 236. In 144 and 145 they carry with round 4's changes on top.

## Corrections to other records

**Specular ROOT, the reduced-motion press (its lines 108 and 109; round 3's N6).** That record says a coarse-pointer press reads `rest + one step` "as on v11.1.1", and that a dark press lifts 11 % toward the foreground. This lane's reads confirm specular's round 4 N1, and row 147 replaces both arms. This lane writes only in its own folder, so the text below is for whoever keeps `design/specular/ROOT.md`, to append under its B2:

> Correction, 2026-12-07 (the 11.2.1 rings lane, row 147). Under reduced motion a light press on a coarse pointer carried no hover step: it read 1.9 to 2.4 from rest in oklab ×100. In both schemes a press stood only 1.6 to 2.4 past the hover, too small a step to read when no squish rides with it. Row 147 replaces both arms: in light the press takes the hover's step and two rungs more of the veil, on a fine pointer and a coarse one alike; in dark it lifts 16 % toward the foreground, twice the hover's 8 %. Its readings, hover to press under reduced motion: secondary 2.15-2.40 → 3.58-4.41 in light and 1.96-1.98 → 5.32-5.48 in dark; from rest on a coarse pointer 1.89-2.43 → 10.08-12.83 in light and 7.37-7.74 → 10.89-11.06 in dark (`design/rings-1121/LANDING.md`, round 1's cells).

## Riders and owner questions

1. **Row 64 (d), the selected pill (owner).** The selected SegmentedTabs pill reads 1.03 to 1.21:1 against its track in dark and 1.22 to 1.56:1 in light, on both trees. A pill at 3:1 is a look change. Not built.
2. **A toned Chip's words on a light card (owner).**
   - Static, painting its tint: 3.74 / 3.94 in Chromium and 4.55 / 4.73 in WebKit.
   - Pressable, at rest: 3.74 / 4.24 and 4.55 / 5.21.
   - Either the tone steps down on a light card, or the words take the strong muted rung.
3. **The Timeline ring** and **4. the hue Slider's thumb ring** cross their fills. The lowest arc samples are 2.63 (light) and 1.26 (dark) on the Timeline and 1.00 on the hue thumb; the medians read.
5. **`--accent-edge-strength` (11.3.0).** No Chip draws the edge it sets.
6. **`.input-pill`'s ring**, the last 30 % shadow ring in `src`, composed by nothing.
7. **The Blob's ring** is a painted gradient, which cannot tween.
8. **The range end and the hue thumb under forced colours** cross the Highlight fill (1.55, and 1.00 to 1.25), on both trees.
9. **Slider marks the fill has passed (light)** read 1.30:1 under the amber fill.
10. **Badge type.** `--type-caption` and `--control-label` still compute within 0.2 px at a wide window.
11. **The dock ring** takes the house ring's ink and still cuts in; the dock redesign owns its tween.
12. **The light glass Dialog (141) is a look change.**
13. **The weight of the light ring (owner).** It reads 8.5 to 15.7:1 where 3:1 is owed.
14. **The disabled Button's 0.6** beside the shared `--opacity-disabled`.
15. **Dark tab rings** read 5.41 to 7.43 in Chromium.
16. **The command field under forced colours** draws CanvasText on both trees.
17. **The dark flood under a selected Chip's words (the chip-flood lane).** The cure puts the flood under the words and keeps the page's ink in dark. Against the flood's brightest pixel the words still read 3.34 (amber) to 4.36 (green) on the cure, where the base read 2.71 to 3.53. Home Assistant's 12 % band reads 4.92 to 5.03. A dark flood that stays under the words' 4.5:1 is that lane's cure. 145's flood block (the `z-index: -1`, the dark ink rule) is the block that lane changes; whichever lands second rebases its hunk.
18. **Reduce Motion in a shadow root (Home Assistant, owner).** Glass's reduced-motion ring layer, and the base's `--_transition-reduced` rule, hang from the document root's flip gate.
    - A site that adopts glass's sheet into shadow roots loses the reduced fades unless it pairs the gate with `:host`.
    - Glass could write `:host` into the gate itself. It matches nothing in a document, but the scheme-flip guard would not reach a shadow root.
    - The site note gives Home Assistant the one-selector change; which side owns it is a question.
19. **The neutral quiet Button's muted words on a light card (owner).** At rest they read 4.87 on a light page and 4.49 on a light card, on both trees and in both engines (4.50 in WebKit): `--muted-foreground` on the resting glass card sits on the 4.5:1 line. Hover, press and the on state now draw the full ink (7.43 and up in light, 6.24 and up in dark). The muted rung is a token every quiet arm reads; moving it is a look change across the library, so it is not built here.
20. **A destructive primary or secondary Button's words (owner; booked from 145, round 5's B2).** O-379 (c) asked for them to be measured again off the rim. They are `--destructive` at full chroma over the capsule mixed toward the tone. The round 4 critic's reads (`critic-r4/readings/chromium-3.json`, `webkit-2.json`), rest, hovered and held, on the cure:
    - light: primary 2.49, 1.88, 1.88 on a page, 1.63, 1.29, 1.32 on a card and 2.59, 2.34, 2.36 in the Dialog; secondary 2.84, 2.18, 2.19, then 1.85, 1.48, 1.50, then 2.77, 2.51, 2.51 (Chromium; WebKit 1.54 to 2.88);
    - dark: primary 4.43, 3.57, 3.57, then 4.73, 3.81, 3.81, then 4.96, 3.95, 3.99; secondary 4.28, 3.45, 3.48, then 4.58, 3.72, 3.67, then 4.81, 3.93, 3.93 (WebKit 3.47 to 4.88);
    - the base reads the same but in the light Dialog (1.21 to 1.61), whose plate 141 lightens.
    - By arithmetic over those grounds (`tools/r5/arith.py`), one `color-mix()` toward the page's ink reads 4.5 on every plate at 30 % in dark (4.52 to 6.50) and only at 97 % in light, the page's ink itself (4.60 to 10.28); 50 % reads 2.60 in light.
    - Two options. (1) Dark: the words take `--_button-tone-ink`, a lighter red, as a dark quiet Button's do while engaged; one rule. (2) Light: the words take the page's ink, near-black on the red glass with the plate and edge carrying the red, or they stay red under 3:1. The sites that draw these: value.js's six confirms (secondary), keyframes' menu confirm, fourier's ConfirmDialog and its user list's batch delete (primary).
21. **A destructive quiet or text Button's words on the light glass Dialog (owner; booked from 145, round 5's S1).** On the cure they read 3.46, 4.31, 3.99 (quiet, off), 3.99, 3.80, 3.54 (on) and 3.46, 3.46, 3.26 (text), rest, hovered and held, in Chromium; WebKit within 0.1 (the round 4 critic's `dlg`). On a page or a card they read 4.74 and up (a text Button held on a light card, the round 4 critic's `txt`). By arithmetic, 68 % toward the page's ink reads 4.5 on every Dialog read (70 % reads 4.64 to 6.06). Seating them would key a deeper ink on the plate. No site draws one in a Dialog today. It is the same choice as rider 20: how dark a red word may get in light.
