# The WCAG colour rows for 11.3.1: how they land

Build seat, round 2, claude-opus-5-5, 2026-12-16 from 03:57 (stamps from `date`, in
`logs/runs.log`). This replaces round 1's record; round 1's cure is kept as
`logs/r1-cure.patch`. The rows are VEHICLES §2.5's G-1, G-2, G-3 and G-6 on v11.3.0
(`f4f316d1d`), with G-4 and G-5 read once and left alone, and the critic's five blocking
items cured as the first section says. ROOT.md lists the tree and what remains. SITES.md
is the note to the sites. CHANGELOG-11.3.1.md holds the changelog lines.

## The critic's blocking items, and how each is cured

- **B1, the pill's edge on a light card and a light Dialog.** At the perimeter rung (0.48)
  the edge read 2.54 to 3.05 on a light glass Card in Chromium (2.8 to 3.26 in WebKit) and
  1.85 to 2.31 on a light glass Dialog's plate (`logs/sweep.cure.*.txt`). Light takes its
  own share, `--_segmented-edge: 0.72` under `:not(.dark *)`, read in a second sweep of
  0.66 to 0.72 on the page, a Card and the light Dialog, on all three grounds, fine and
  coarse, both engines (`logs/sweep.cure.*.s2.txt`). At 0.72 the lowest reading is 3.34
  (WebKit, the Dialog over the tinted ground, coarse) and 4.06 in Chromium; 0.70 reads
  3.15 there and 0.68 3.02. Dark keeps the perimeter rung, which reads 4.02 or more. The
  witness below reads the edge on the page, in a Card, in the Dialog and Sheet under both
  scrims, and on a site whose `--foreground` is a `color-mix()`. The segmented.css
  comment, the CHANGELOG and SITES state 3.3:1 or more in light and 4.0:1 or more in
  dark, on the page, a card and a glass Dialog, and name the light Sheet under the
  default scrim as the exception (finding 2).
- **B2, the destructive glass Button's words.** A private seam, `--_button-plate-ink`, the
  sibling of the quiet arm's `--_button-tone-ink`: `.button` reads `--button-ink:
  var(--_button-plate-ink, var(--button-tone))`, and only the destructive tone sets it. In
  dark it is the quiet arm's engaged ink, the red 30% toward `--foreground`; in light it
  is `--foreground`. The second sweep read the light words drawn 65% to 100% toward the
  ink: at 90% a hovered plate on a light card read 4.58 on glass's paper and 4.45 on
  atlas's (Chromium), so light takes the ink itself, 4.74 or more there. The chromeless
  arms set their own `--button-ink` and are untouched, and every other tone leaves the
  seam unset, so their words do not move. On the cure the words read 4.74 or more in
  light and 4.67 or more in dark, at rest and hovered, on the page, a Card and a glass
  Dialog, in both engines (the tables). This needs no owner ruling. It is row 8.
- **B3, the package and its ratchet.** `tools/packs.sh` builds the library into the tree
  (`vite.config.ts`, as the package ships it) and reads `npm pack --dry-run --json`. On
  v11.3.0: 3,350,697 B, equal to `.bundle-ratchet`. On the cure: 3,351,397 B, +700 B
  (`logs/lib.delta.txt`): `segmented.css` +187, the Dialog seat in `surface-axis.css`
  +143, `command.css` +111, the Button +109, `components.css` +97, the DataTable chunk
  +34 (its header class), `data-table.css`, `color-radius.css` and `light-dark.css` +7
  each, `control.css` −2. Row 9 rebinds `.bundle-ratchet` to 3351397 in the repository's
  form, "chore(build): bundle-ratchet rebind 3350697 -> 3351397 (+700 B: …; measured by
  npm pack after the build of the committed tree)". Glass's own `ratchetEvidence`, over
  `unpackedContentBytes` of a real `npm pack` of the cure, reads 3351397 against the
  rebound file: equal (`logs/ratchet-verify.txt`). Comments do not ship (the built CSS
  has none), so the comment edits after the pack move no byte. The bytes below are the
  package's.
- **B4, the outward claims.** (a) Only the Badge draws a red fill under a cream label;
  the CHANGELOG and SITES now say what each part draws in the red: the Badge's fill, the
  Alert's glyph, the Toast's tint, rim and glyph, the Button's plate and edge, and the
  quiet and text arms' words. (b) The edge no longer paints over the rim: it replaces the
  rim's two legs (`--glass-rim-top`, `--glass-rim-bottom`), so the rest paint is the
  edge and the recess. (c) The figures are the ones in B1.
- **B5, the alias cycle.** Row 2 no longer re-points `--muted-foreground`. The card labels
  and the header row set `color: var(--muted-foreground-strong)`, and DataTable gives its
  header cells `text-muted-foreground-strong` ahead of the column's `headerClass`, so
  `cn` drops TableHead's own `text-muted-foreground` and a column's colour class still
  wins. `tests/styles/token-graph.test.ts` passes. The whole unit suite runs on the cure
  and on v11.3.0 (Types and units below).

The notes: N1, row 5 is still the owner's choice (finding 1); the Button's seam is the
Button's and does not reach the error line, so it cannot carry the Dialog's red. N2,
atlas's paragraph says an error line in a card on its data plate reads 4.1:1. N3, round
1's numeric arms for G-2 and G-3, which passed on v11.3.0, are gone; the unit rows pin the
forms, and the figures stand on the pixel readings (Types and units). N4, `cure.patch` is
14 files, +181 −39 (`git apply --numstat`). N5, the stale copies of the old light red in
`DESIGN.md`, `tokens/dark-arm.css` and the dark contrast spec's message are restated in
row 4. N6, the cure is re-stacked and re-witnessed on the dock's 03:18 row. N7, SITES names
Home Assistant's HEAD, the line it deploys.

## What lands

Nine rows, each a mailbox patch over v11.3.0, author Mike Babb. Each applies alone on
v11.3.0 (`git apply --check`); applied in order they give `cure.patch` byte for byte
(`logs/apply-checks.txt`). No row touches `CHANGELOG.md`, the dock or a name, size, corner
or clock. The two private properties the rows add, `--_segmented-edge` and
`--_button-plate-ink`, are not published names.

| row | what it changes | files | lines | bytes | sha256 |
|---|---|---|---|---|---|
| `rows/1-pill-edge.patch` | the selected SegmentedTabs pill's rim becomes `inset 0 0 0 1px` of `color-mix(in oklab, var(--foreground) calc(var(--_segmented-edge, var(--ink-perimeter)) * 100%), transparent)`, one mix deep; light sets `--_segmented-edge: 0.72` | `tabs/styles/segmented.css` | +19 −4 | 2,922 | `f1b9202c…` |
| `rows/2-table-ink.patch` | `.data-table-card-label` and `.data-table-header-row` set `color: var(--muted-foreground-strong)`; DataTable's header cells take `text-muted-foreground-strong` before `headerClass` | `data-table/styles.css`, `data-table/DataTable.vue` | +6 −2 | 2,325 | `ef19aa9d…` |
| `rows/3-placeholder.patch` | `.field-control::placeholder` reads `--on-glass-muted`; the Command field's placeholder reads `--muted-foreground-strong` | `_shared/field/control.css`, `command/styles.css` | +13 −1 | 2,589 | `90b2a673…` |
| `rows/4-error-red.patch` | the light `--destructive` is `oklch(0.48 0.19 27.5)` in both declaring files, the claimed figures restated; DESIGN.md's token table, a dark-arm comment and the dark contrast spec's message follow | `tokens/color-radius.css`, `tokens/light-dark.css`, `tokens/dark-arm.css`, `DESIGN.md`, `tests-visual/dark-semantic-contrast.spec.ts` | +19 −13 | 6,814 | `858216de…` |
| `rows/5-dialog-red.patch` | the light glass Dialog and the firm plate seat `--destructive: oklch(0.36 0.13 27.5)` beside their muted ink, in light only | `glass/surface-axis.css` | +7 −0 | 1,626 | `99c9b840…` |
| `rows/6-unit-rows.patch` | the unit rows for 1 to 4, and §2's and §5's rows the cure moves | `tests/styles/contrast-computed.test.ts` | +65 −10 | 8,220 | `3489a532…` |
| `rows/7-unit-dialog-red.patch` | the unit row for 5 | the same file, its own hunk | +18 −0 | 1,941 | `9abb129f…` |
| `rows/8-button-ink.patch` | the destructive glass arms' words take `--_button-plate-ink`: `--foreground` in light, the quiet arm's engaged ink in dark; with its unit row | `button/styles.css`, the test file's own hunk | +33 −8 | 7,272 | `dbd728e3…` |
| `rows/9-ratchet.patch` | `.bundle-ratchet` 3350697 → 3351397 | `.bundle-ratchet` | +1 −1 | 650 | `286a44dd…` |
| `cure.patch` | all nine, `git diff` form | 14 files | +181 −39 | 27,593 | `9bb9dabe…` |

**Bytes shipped.** The package's unpacked content, as `npm pack` reads it after the build:
3,350,697 B on v11.3.0, 3,351,397 B on the cure, +700 B, of which 666 B is CSS (559,060 →
559,726 B) and 34 B the DataTable chunk. A release without rows 5 and 7 measures row 9's
figure again.

**With the dock's row.** The mix-crash lane's row was read at its file time before each
use: 03:18:52, 4,411 B, sha256 `c99cdaeb…`, at 04:24:50 and again at 05:33:50 before the
gate (`logs/mix-crash.0318.patch`). This seat's first own read came three minutes after it
wrote the edge's light share at 04:22; the critique had already named the row and its
content, and the row is docs only (`CHANGELOG.md` and the dock's README), draws no colour
and leaves the perimeter ink alone. On it `cure.patch` applies with `--check` and then
`--3way`, no conflict, and the two unit files pass there (107 of 107). The row changes no
installed byte, so the harness build with it (`dist-mix`) is byte-identical to the cure's
(`diff -rq`, `logs/runs.log` 05:00:04), and the mixed-foreground cells below are read on
that stacked build.

**How it lands.** The release seat applies the dock's row, then `cure.patch` (or rows 1
to 9 in order), on v11.3.0, and merges CHANGELOG-11.3.1.md's two blocks under the
`## 11.3.1` heading the dock's row writes. That heading's line "A patch on 11.3.0. Nothing
is removed or renamed." stays true. Rows 5 and 7 can be left out together (finding 1);
every other row then passes the two unit files (106 of 106), and row 9's figure must be
measured again.

## The readings

Each cell is the drawn colour composited on its real ground, read by pixels: two
screenshots, the text drawn and the text made clear; the glyph pixels are where they
differ, and a cell's figure is the highest ratio of a drawn pixel to the ground under it
(a fully covered pixel is the ink itself). For the pill, the band just inside the pill
against the track 1.5 px outside it, on each side, the lowest side. One browser per run, a
new context per cell, device scale 2, `tools/wcag-cells.mjs` on the harness in
`tools/harness/`. Grounds: glass's own page; atlas's paper (`#fdf3ea` light, `#27201a`
dark, with atlas's muted ink); and in light the audit's tinted ground (`#e5dbd1`, which
puts a card where atlas's audit measured a card on its data plate). Pointers: fine at
1280 and 390, coarse at 390 (`hasTouch`, `isMobile`). The destructive Button's words are
read for the primary and secondary emphases at rest, and hovered where `(hover: hover)`
matches, so the hovered rows are the fine pointer's.

Every row has cells under its bar on v11.3.0: the pill everywhere; the header on glass's
own page and on the tinted ground, the card label on the tinted ground; the Input
placeholder on atlas's dark paper, the Command placeholder on glass's light page and the
tinted ground; the error line on every light card and popover and in the light Dialog;
the destructive Button's words everywhere in light and hovered or on atlas's paper in
dark. On the cure every cell clears its bar in both engines, light and dark, fine and
coarse, on glass's page and atlas's paper, except in the light glass Sheet (finding 2).
On the tinted ground, which stacks a card on a plate, the error line in a card and a
popover, and in Chromium the light Button's words hovered on a card, stay under 4.5:1
(finding 3). The witness ran the three states one engine at a time: Chromium from 05:00
to 05:12, WebKit from 05:16 to 05:28 (`logs/cells.*.txt`, `logs/cells.*.json`,
`logs/table.r2.md`).

