# The rings lane: root

Build seat, round 3, 2026-12-07 from 05:40 EST (round 1 was 2026-12-06, round 2 from 02:41 on 2026-12-07). Model `claude-opus-5-5`. Nothing on any branch was changed, staged or committed. The rows, their stack and their witnesses are in `LANDING.md`, the notes to the sites in `SITES.md`, and the CHANGELOG lines in `CHANGELOG-11.2.1.md`. Both rounds' critiques are in `critique.md`.

## The base moved again

release/11.2.1 moved from `ac9de04cd` to `fb4c2e290` (05:02) by 22 commits: the dock lane's fixes, the capsule fission, a LabeledSwitch fix, the CHANGELOG lines for them, a boot-graph ceiling and a ratchet rebind. It is still not tagged or published. Round 3 builds on `fb4c2e290` without `docs/`.

Three of the cure's files moved under it: `dark-mode-toggle.css`, the dock's `styles/index.css` and `PagerDots.vue`. Rows 137, 138, 140, 139, 141, 142, 144 and 235 carry the same diff as in round 2 (`git range-diff`). Only 138's and 140's contexts moved, so 138 now applies on 137, not alone. Rows 143, 145, 147 and 236 changed for the critic's items below.

The rows go in:
- **11.2.1**, if its landing takes them before it is published. They go before the version commit, and the ratchet is measured again after.
- **11.2.2** otherwise, with the same patches, over 11.2.1 as published. No row touches `CHANGELOG.md`, `package.json` or `.bundle-ratchet`.

## What remains on disk

No new tree was made; both trees were reused again.

- `trees/base` (35 MB): its own git root.
  - Branch `r3` at `3f4ec68` is release/11.2.1 at `fb4c2e290` without `docs/`; its tree equals `fb4c2e290`'s outside `docs/`. It is checked out.
  - Branch `r2` (`e8514c2`) keeps round 2's base, and `master` (`41446c7`) keeps round 1's.
- `trees/cure` (27 MB): its own git root, fetching from `trees/base`.
  - Branch `r3` holds the twelve rows over `3f4ec68`, head `c2b1ac6`, and is checked out.
  - Branch `r2` (`d3a8b2c`) keeps round 2's rows; `master` and `r1-final` keep round 1's.
- In each tree, `w-src` (a copy of `tools/w`) and `w-dist` (the witness page built from that tree) are ignored by the tree's git. `node_modules` links the main checkout's.

The permission check refuses `rm -rf` on lane trees, so both stay. Nothing was deleted, so this lane has written no line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Either tree can go once the critic has read it; `tools/build.sh` rebuilds the pages from a tree.

`tools/r3/` holds round 3's scripts:
- `probe.mjs`, with the cells `inks`, `tint`, `rows` and `ha`;
- `summ.py`;
- `reads.sh` and `wk.sh`;
- `applycheck.sh` and `remsg.py`;
- `solve.mts`, `glows.mts` and `dq.mts`, computed solves run in node.

Round 3's mounts are `tools/w/mounts/k3.vue` and `ha.vue`, and its readings are in `readings/r3/`. `chromium-zflood.json` there is the trial read that found the flood over the words; `chromium.json` is the final read. Rounds 1 and 2 keep theirs (`tools/`, `tools/r2/`, `readings/`, `readings/r2/`, `rows-r1/`, `cure-r1.patch`).

## A run the guard refused

At 06:04:50 the guard refused the rest of `tools/r3/reads.sh`: "disk low (free=39G (set below 40G; clears above 60G))". At 06:06 the disk had 50 GB free, still under the 60 GB the guard needs before it clears. This lane's trees hold 62 MB, so freeing them would not clear it. The runs were stopped there, not retried. They are:

- Chromium: Home Assistant's cards under Reduce Motion with the paired gate (`chromium-reduced-pair.json`);
- Chromium: round 2's ring cells on this base, with motion on, under Reduce Motion and under forced colours (`r2rings-chromium*.json`);
- WebKit: the final ink and Home Assistant cells (`webkit-final.json`) and the rows and Home Assistant cells under Reduce Motion (`webkit-reduced.json`).

What each gap leaves unread is in LANDING's "Not run". The WebKit ink cells were read at 05:58 on this base, before two of the last changes:
- the destructive ink's step from 25 % to 30 %;
- the bubble cells.

Every other WebKit cell matches the cure as it stands.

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

## The should-fix items and notes

- **S1, the destructive quiet Button under the pointer.**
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
- **N1, N6 and N7 (round 2)** need nothing built. N1's reason holds: the base is release/11.2.1, now at `fb4c2e290`.

## The audit's additions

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
- **Rounds 1 and 2's cures for B1 to B5, S1 to S6 and N3 to N7** carry unchanged in 137, 138, 140, 139, 141, 142, 144 and 235. In 145, 147 and 236 they carry with this round's changes on top.

## Corrections to other records

**Specular ROOT, the reduced-motion press (lines 108 and 109).** That record says a coarse-pointer press reads `rest + one step` "as on v11.1.1", and that a dark press lifts 11 % toward the foreground. This lane's reads confirm specular's N1:
- in light a coarse press carried no hover step;
- in both schemes the press stood only 1.6 to 2.4 past the hover.

Row 147 replaces both arms. The specular lane's record should carry this correction; this lane does not write there.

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
