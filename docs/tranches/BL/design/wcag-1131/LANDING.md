# The WCAG colour rows for 11.3.1: how they land

Build seat, round 3, claude-opus-5-5, 2026-12-16 from 06:34 (stamps from `date`, in
`logs/runs.log`); round 2's record, from 03:57, follows round 3's section and stands
except where that section says otherwise. Round 1's cure is kept as `logs/r1-cure.patch`.
The rows are VEHICLES §2.5's G-1, G-2, G-3 and G-6 on v11.3.0 (`f4f316d1d`), with G-4 and
G-5 read once and left alone. Round 3 changes no patch: it cures the critic's one blocking
item, a text error, at its root. ROOT.md lists the tree and what remains. SITES.md is the
note to the sites. CHANGELOG-11.3.1.md holds the changelog lines.

## Round 3: the critic's blocking item, and how it is cured

**B1, the wedding's remove-reply confirm.** Round 2's SITES told the wedding that the
confirm's Remove button takes glass's deeper red on its plate and the page's ink in its
words, and that `--alert` reads about 3.9:1 on the Dialog's plate; finding 1 priced row 5
on that plate. The admin's own unlayered rules set the button's `--glass-capsule-fill:
var(--alert)` and `--button-ink: var(--on-solid)` on the element (`admin/style.css:188-193`
at `refine`, `c7fa8a1`), so its plate and words are the admin's on v11.3.0 and on the
cure. The confirm's error line reads `--alert` (`RemoveReply.vue:52`, `:67`), which
glass's red cannot reach.

**The root.** Round 2 wrote each site's paragraph from a census of its source
(`tools/sites-read.sh`: the parts it mounts and the tokens it sets) and priced it on
glass's defaults, with at most the site's root colours. No site was drawn with its own
sheet, so a rule a site sets on an element, and a veil it sets, never entered a figure.
The 3.9:1 is `--alert` on glass's own light Dialog plate (`#b9b2aa`). The admin sets its
veil near white (`--glass-veil-ink: oklch(99% 0.006 84)`, `--glass-veil-base: 0.5`), so
its Dialog's plate is `#eae7e2`.

**The cure.** The harness draws a site with its own sheet over glass, unlayered after
glass as the site has it. `site=wedding` carries the admin's `style.css` from its colour
registrations to its end, verbatim (`tools/harness/wedding-admin.css`), with the confirm's
scoped rules, and mounts the admin's page tabs, a message card's number field, the
remove-reply confirm and the reply editor's answer tabs as the admin does. `site=atlas`
carries atlas's recolour blocks (`color.css:279-399`) and its whole `elevation.css` from
its live line (`567a772`, `tools/harness/atlas-sheet.css`), on the main page, over its
data plate's tint and in an open Dialog. atlas is the other site whose paragraph quotes
figures, and it sets its own veil (0.18 in light and 0.22 in dark, where glass's are 0.14
and 0.18) and paints its floating plates as paper. Both sets ran on v11.3.0 and on the
cure, and the wedding set also on the mix-crash row with the cure, in Chromium and in
WebKit, light and dark, fine 1280 and coarse 390 (`tools/witness-r3.sh`,
`tools/witness-r3-atlas.sh`; the tables are under The readings). Then:

- SITES's wedding paragraph is rewritten to its readings. The confirm's plate (`#961c4e`)
  and words (7.83:1 at rest and 6.05:1 hovered in light, 7.59:1 and 8.82:1 in dark) are
  the same on v11.3.0 and on the cure. Only the Remove button's 1 px edge changes, in
  light, from the rose `#911d4c` to `#851730` (`#851831` in WebKit); setting
  `--destructive: var(--alert)` on `[data-slot="dialog-content"]` keeps it rose. The error
  line reads 6.62:1 (6.68 in WebKit) in light and 7.00:1 in dark on the admin's own plate,
  on both states. It holds, so SITES does not ask the wedding for a darker `--alert`, as
  the critic's text, written from the 3.9:1, would have. Two more of round 2's wedding
  lines fall to the same root and are corrected. The number field sits in a glass card,
  which already seats `--on-glass-muted` on v11.3.0 (`ladder.css:205-215`), so its
  placeholder does not change (5.60:1 light, 6.02:1 dark, on both). And the admin's gold
  rim does not hide the dark pill's edge, as the critic's N6 had it: the rim is an outline
  at 55 % over the same band, glass's edge shows through it, and the rim reads 3.24 to
  3.82 on v11.3.0 and 5.30 or more on the cure. The light pill reads 1.23 to 1.40 on
  v11.3.0 and 6.50 or more on the cure, on the page and in the reply editor.
- Finding 1 prices the wedding at that hairline.
- SITES's atlas paragraph takes atlas's own readings. Two figures move: an error line in
  a glass card on its data plate reads 3.80:1 on the cure (2.59 on v11.3.0), not 4.1:1;
  and the plate table's own header ink reads 3.40:1 there, against glass's strong rung at
  4.64:1, not about 3.7 and 5.0. Two are new: an error line in a glass card on atlas's
  paper reads 4.65:1 (3.16), and a destructive glass Button in a glass card, which atlas
  does not draw, reads as low as 4.49:1 at rest and 3.31:1 hovered in light (finding 7).
  The rest of atlas's paragraph holds as written: the pill's edge 3.36:1 or more in light
  and 4.38:1 or more in dark, the placeholder 4.35 → 6.02 in dark, the error line on its
  paper 4.47 → 6.59.
- The other sites were read for the same root: a rule setting `--button-ink`,
  `--glass-capsule-fill`, `--button-edge`, `--glass-veil-ink`, `--glass-veil-base` or the
  selected pill, in value.js, keyframes.js, fourier, daraksha and sci-report at
  origin/master and gaggle, Home Assistant, slides and Packboard at HEAD. value.js,
  keyframes.js, fourier, daraksha, gaggle and sci-report set none; value.js's own dialog
  red is in SITES already (`shell.css:416-422`). Packboard's primary-capsule rule skips
  the destructive tone (`src/style.css:43`). slides' veil is one deck's
  (`parkway-lab/theme.css:41`, `:61`), on glass 10. Home Assistant's veil, muted inks and
  field fill come from glass's own tokens (`frontend/src/styles/tokens.css:15-33`). Their
  paragraphs stand on round 2's readings.

**The critic's notes taken up.** N3: the outward floor for the dark destructive words is
now 4.5:1, in the CHANGELOG and SITES; the critic read 4.55 to 4.59 on the demo's own dark
ground, and this record's cells read 4.67 and up over `--background`. The CHANGELOG's and
SITES's Button lines now say their figures are at glass's own veil (finding 7). N6 gives
way to the wedding reading above. N8, the invalid field's placeholder, is the critic's
reading (4.88 light, 5.43 dark on the cure) and is not repeated here. The rows and
`cure.patch` are round 2's, byte for byte (`cure.patch` sha256 `9bb9dabe…`).

**With the dock's row, again.** At 06:39 the mix-crash row was still 4,411 B, sha256
`c99cdaeb…`, file time 03:18:52. `tools/apply-checks.sh` ran again
(`logs/apply-checks.r3.txt`): each row and `cure.patch` apply alone on v11.3.0, rows 1 to 9
give `cure.patch` byte for byte, `cure.patch` applies on the mix-crash row with `--check`
and then `--3way` with no conflict, and the two unit files pass there (107 of 107). The
harness page built on that stack is identical, file by file, to the cure's at 06:40 and at
06:54 (`logs/dist-mix-vs-cure.r3*.txt`), and the wedding set read on it gives the cure's
figures in both engines (`logs/cells.mix.wedding.*`).

## Round 2: the critic's blocking items, and how each is cured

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
atlas's paragraph says an error line in a card on its data plate reads 4.1:1 (3.8:1 on
atlas's own sheet, round 3's section). N3, round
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

**chromium** (149.0.7827.55); each cell is v11.3.0 → cure, the lowest of the three pointers.

| reading | light glass | light atlas-paper | light audit-tint | dark glass | dark atlas-paper |
|---|---|---|---|---|---|
| G-1 pill edge vs track, on the page (3:1) | 1.51 → 7.17 | 1.49 → 6.90 | 1.42 → 6.01 | 1.15 → 4.43 | 1.11 → 4.02 |
| G-1 pill edge vs track, in a glass Card (3:1) | 1.34 → 5.05 | 1.32 → 4.83 | 1.24 → 4.21 | 1.15 → 4.42 | 1.13 → 4.18 |
| G-1 pill fill vs track, on the page | 1.57 → 1.57 | 1.53 → 1.53 | 1.45 → 1.45 | 1.09 → 1.09 | 1.03 → 1.03 |
| G-2 card label (4.5:1) | 5.21 → 7.03 | 4.95 → 6.68 | 4.03 → 5.43 | 10.17 → 12.83 | 8.60 → 10.84 |
| G-2 header cell (4.5:1) | 4.27 → 6.48 | 4.54 → 6.20 | 3.66 → 4.99 | 7.71 → 10.29 | 6.21 → 8.66 |
| G-3 Input placeholder, rest | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Input placeholder, hover | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Input placeholder, focus | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Textarea placeholder | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Command field placeholder | 4.20 → 6.37 | 4.50 → 6.14 | 3.78 → 5.15 | 7.54 → 10.07 | 6.16 → 8.59 |
| G-6 error line on the page | 4.69 → 6.91 | 4.47 → 6.59 | 3.59 → 5.28 | 6.89 → 6.89 | 5.59 → 5.59 |
| G-6 error line on a glass Card | 3.58 → 5.28 | 3.42 → 5.03 | 2.77 → 4.08 | 6.87 → 6.87 | 5.84 → 5.84 |
| G-6 error line in a Popover | 3.31 → 4.88 | 3.16 → 4.65 | 2.57 → 3.78 | 6.84 → 6.84 | 5.86 → 5.86 |
| G-6 quiet destructive Button words | 7.16 → 9.44 | 6.83 → 8.99 | 5.47 → 7.21 | 6.89 → 6.89 | 5.59 → 5.59 |
| G-6 text destructive Button words | 7.16 → 9.44 | 6.83 → 8.99 | 5.47 → 7.21 | 6.89 → 6.89 | 5.59 → 5.59 |
| G-6 destructive Badge label on its fill | 4.69 → 6.91 | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 | 6.09 → 6.09 |
| G-6 destructive Button words, primary, page | 2.64 → 9.10 | 2.53 → 8.72 | 2.13 → 7.34 | 5.61 → 7.35 | 4.60 → 6.03 |
| G-6 destructive Button words, secondary, page | 3.05 → 10.46 | 2.91 → 9.98 | 2.43 → 8.28 | 5.52 → 7.24 | 4.41 → 5.78 |
| G-6 the same, primary hovered, page (fine) | 1.98 → 6.75 | 1.90 → 6.46 | 1.65 → 5.54 | 4.56 → 5.98 | 3.70 → 4.85 |
| G-6 the same, secondary hovered, page (fine) | 2.33 → 7.94 | 2.23 → 7.62 | 1.90 → 6.47 | 4.52 → 5.93 | 3.60 → 4.72 |
| G-6 destructive Button words, primary, glass Card | 1.80 → 6.18 | 1.75 → 6.01 | 1.52 → 5.11 | 5.50 → 7.22 | 4.81 → 6.31 |
| G-6 destructive Button words, secondary, glass Card | 1.99 → 6.78 | 1.92 → 6.54 | 1.64 → 5.56 | 5.46 → 7.17 | 4.69 → 6.15 |
| G-6 the same, primary hovered, glass Card (fine) | 1.46 → 4.87 | 1.43 → 4.74 | 1.28 → 4.13 | 4.48 → 5.88 | 3.88 → 5.09 |
| G-6 the same, secondary hovered, glass Card (fine) | 1.61 → 5.44 | 1.55 → 5.24 | 1.37 → 4.53 | 4.42 → 5.80 | 3.78 → 4.96 |
| G-4 Select rim vs page | 1.60 → 1.60 | 1.60 → 1.60 | 1.50 → 1.50 | 1.43 → 1.43 | 1.43 → 1.43 |
| G-5 checkbox edge vs page | 3.34 → 3.34 | 3.29 → 3.29 | 3.11 → 3.11 | 4.17 → 4.17 | 3.89 → 3.89 |

Overlays, alone on the page (the lowest of fine 1280 and coarse 390): an open glass Dialog or bottom Sheet holding a field with its error line, a Command field, a SegmentedTabs and the destructive Button and Badge; the title for scale.

| overlay | reading | light glass | light atlas-paper | dark glass | dark atlas-paper |
|---|---|---|---|---|---|
| dialog, default scrim | error line | 2.31 → 5.45 | 2.29 → 5.41 | 6.59 → 6.59 | 6.17 → 6.17 |
| dialog, default scrim | Command placeholder | 6.13 → 6.13 | 6.11 → 6.11 | 9.55 → 12.04 | 9.17 → 11.56 |
| dialog, default scrim | pill edge vs track (3:1) | 1.18 → 4.04 | 1.19 → 4.00 | 1.19 → 4.42 | 1.17 → 4.33 |
| dialog, default scrim | destructive Button words, primary | 2.64 → 8.35 | 2.64 → 8.35 | 5.26 → 6.91 | 5.02 → 6.59 |
| dialog, default scrim | destructive Button words, secondary | 2.80 → 8.80 | 2.80 → 8.80 | 5.20 → 6.82 | 4.90 → 6.43 |
| dialog, default scrim | the same, primary hovered (fine) | 2.38 → 7.48 | 2.38 → 7.48 | 4.32 → 5.67 | 4.06 → 5.32 |
| dialog, default scrim | the same, secondary hovered (fine) | 2.53 → 7.92 | 2.53 → 7.92 | 4.20 → 5.51 | 3.98 → 5.22 |
| dialog, default scrim | quiet destructive Button words | 3.53 → 6.30 | 3.50 → 6.25 | 6.59 → 6.59 | 6.17 → 6.17 |
| dialog, default scrim | destructive Badge label | 4.69 → 11.08 | 4.69 → 11.08 | 6.09 → 6.09 | 6.09 → 6.09 |
| dialog, default scrim | title | 8.27 → 8.27 | 8.18 → 8.18 | 15.23 → 15.23 | 14.21 → 14.21 |
| dialog, strong scrim | error line | 2.64 → 6.23 | 2.65 → 6.25 | 6.43 → 6.43 | 6.24 → 6.24 |
| dialog, strong scrim | Command placeholder | 7.31 → 7.31 | 7.31 → 7.31 | 9.42 → 11.88 | 9.26 → 11.67 |
| dialog, strong scrim | pill edge vs track (3:1) | 1.14 → 4.39 | 1.14 → 4.39 | 1.18 → 4.39 | 1.18 → 4.32 |
| dialog, strong scrim | destructive Button words, primary | 3.14 → 9.97 | 3.14 → 9.97 | 5.18 → 6.79 | 5.07 → 6.65 |
| dialog, strong scrim | destructive Button words, secondary | 3.25 → 10.28 | 3.25 → 10.28 | 5.08 → 6.66 | 4.96 → 6.51 |
| dialog, strong scrim | the same, primary hovered (fine) | 2.94 → 9.32 | 2.94 → 9.32 | 4.24 → 5.56 | 4.14 → 5.43 |
| dialog, strong scrim | the same, secondary hovered (fine) | 3.06 → 9.65 | 3.06 → 9.65 | 4.12 → 5.40 | 4.02 → 5.27 |
| dialog, strong scrim | quiet destructive Button words | 4.03 → 7.19 | 4.04 → 7.21 | 6.43 → 6.43 | 6.24 → 6.24 |
| dialog, strong scrim | destructive Badge label | 4.69 → 11.08 | 4.69 → 11.08 | 6.09 → 6.09 | 6.09 → 6.09 |
| dialog, strong scrim | title | 9.52 → 9.52 | 9.44 → 9.44 | 14.84 → 14.84 | 14.47 → 14.47 |
| sheet, default scrim | error line | 1.18 → 1.56 | 1.15 → 1.52 | 6.59 → 6.59 | 6.12 → 6.12 |
| sheet, default scrim | Command placeholder | 1.41 → 1.90 | 1.39 → 1.88 | 9.59 → 12.09 | 9.23 → 11.63 |
| sheet, default scrim | pill edge vs track (3:1) | 1.03 → 2.06 | 1.02 → 2.02 | 1.15 → 4.36 | 1.15 → 4.24 |
| sheet, default scrim | destructive Button words, primary | 1.40 → 2.50 | 1.41 → 2.47 | 5.26 → 6.91 | 4.98 → 6.54 |
| sheet, default scrim | destructive Button words, secondary | 1.32 → 2.62 | 1.35 → 2.56 | 5.20 → 6.82 | 4.88 → 6.40 |
| sheet, default scrim | the same, primary hovered (fine) | 1.55 → 2.23 | 1.58 → 2.20 | 4.32 → 5.67 | 4.06 → 5.32 |
| sheet, default scrim | the same, secondary hovered (fine) | 1.48 → 2.35 | 1.50 → 2.32 | 4.20 → 5.51 | 3.94 → 5.17 |
| sheet, default scrim | quiet destructive Button words | 1.57 → 2.05 | 1.52 → 1.99 | 6.59 → 6.59 | 6.12 → 6.12 |
| sheet, default scrim | destructive Badge label | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 | 6.09 → 6.09 |
| sheet, default scrim | title | 3.87 → 3.87 | 3.76 → 3.76 | 15.25 → 15.25 | 14.04 → 14.04 |
| sheet, strong scrim | error line | 2.66 → 3.92 | 2.65 → 3.90 | 6.44 → 6.44 | 6.24 → 6.24 |
| sheet, strong scrim | Command placeholder | 7.31 → 7.31 | 7.31 → 7.31 | 9.50 → 11.98 | 9.32 → 11.74 |
| sheet, strong scrim | pill edge vs track (3:1) | 1.13 → 4.34 | 1.13 → 4.35 | 1.16 → 4.31 | 1.15 → 4.28 |
| sheet, strong scrim | destructive Button words, primary | 3.14 → 10.64 | 3.14 → 10.64 | 5.20 → 6.82 | 5.07 → 6.65 |
| sheet, strong scrim | destructive Button words, secondary | 3.25 → 10.98 | 3.25 → 10.98 | 5.10 → 6.68 | 4.96 → 6.51 |
| sheet, strong scrim | the same, primary hovered (fine) | 2.94 → 9.95 | 2.94 → 9.95 | 4.20 → 5.51 | 4.12 → 5.40 |
| sheet, strong scrim | the same, secondary hovered (fine) | 3.06 → 10.29 | 3.06 → 10.29 | 4.14 → 5.42 | 4.02 → 5.27 |
| sheet, strong scrim | quiet destructive Button words | 4.06 → 5.35 | 4.04 → 5.32 | 6.44 → 6.44 | 6.24 → 6.24 |
| sheet, strong scrim | destructive Badge label | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 | 6.09 → 6.09 |
| sheet, strong scrim | title | 9.53 → 9.53 | 9.53 → 9.53 | 14.86 → 14.86 | 14.32 → 14.32 |

Cells: 47 on v11.3.0 and 47 on the cure; 0 crashed, 0 errored.
`(pointer: coarse)` matched in 21 of 21 coarse cells.

The mixed `--foreground` on `dist-mix` (chromium): the pill edge vs track, on the page and in a Card; a turn cell turns the scheme 600 ms after load and is read in the scheme it turned to.

| cell | scheme read | page | Card | crashed |
|---|---|---|---|---|
| light site-fg-mix fine-1280 | light | 6.98 | 4.95 | False |
| light site-fg-mix+turn fine-1280 | dark | 4.51 | 4.51 | False |
| light site-fg-mix coarse-390 | light | 6.76 | 4.78 | False |
| light site-fg-mix+turn coarse-390 | dark | 4.38 | 4.37 | False |
| dark site-fg-mix fine-1280 | dark | 4.51 | 4.51 | False |
| dark site-fg-mix+turn fine-1280 | light | 6.98 | 4.95 | False |
| dark site-fg-mix coarse-390 | dark | 4.38 | 4.37 | False |
| dark site-fg-mix+turn coarse-390 | light | 6.76 | 4.78 | False |

**webkit** (26.5); each cell is v11.3.0 → cure, the lowest of the three pointers.

| reading | light glass | light atlas-paper | light audit-tint | dark glass | dark atlas-paper |
|---|---|---|---|---|---|
| G-1 pill edge vs track, on the page (3:1) | 1.40 → 7.17 | 1.38 → 6.91 | 1.31 → 5.96 | 1.14 → 4.64 | 1.13 → 4.25 |
| G-1 pill edge vs track, in a glass Card (3:1) | 1.31 → 5.94 | 1.29 → 5.75 | 1.23 → 4.96 | 1.16 → 4.68 | 1.15 → 4.36 |
| G-1 pill fill vs track, on the page | 1.38 → 1.38 | 1.36 → 1.36 | 1.29 → 1.29 | 1.08 → 1.08 | 1.04 → 1.04 |
| G-2 card label (4.5:1) | 5.21 → 7.03 | 4.95 → 6.68 | 4.03 → 5.43 | 10.17 → 12.83 | 8.60 → 10.84 |
| G-2 header cell (4.5:1) | 4.30 → 6.52 | 4.54 → 6.20 | 3.69 → 5.04 | 7.68 → 10.24 | 6.21 → 8.66 |
| G-3 Input placeholder, rest | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Input placeholder, hover | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Input placeholder, focus | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Textarea placeholder | 4.62 → 5.60 | 5.14 → 5.60 | 5.14 → 5.60 | 4.55 → 6.02 | 4.35 → 6.02 |
| G-3 Command field placeholder | 4.24 → 6.43 | 4.53 → 6.18 | 3.77 → 5.15 | 7.49 → 10.00 | 6.12 → 8.53 |
| G-6 error line on the page | 4.69 → 6.91 | 4.47 → 6.59 | 3.59 → 5.28 | 6.89 → 6.89 | 5.59 → 5.59 |
| G-6 error line on a glass Card | 3.58 → 5.28 | 3.42 → 5.03 | 2.77 → 4.08 | 6.87 → 6.87 | 5.84 → 5.84 |
| G-6 error line in a Popover | 3.31 → 4.88 | 3.16 → 4.65 | 2.57 → 3.78 | 6.84 → 6.84 | 5.86 → 5.86 |
| G-6 quiet destructive Button words | 7.16 → 9.44 | 6.83 → 8.99 | 5.47 → 7.21 | 6.89 → 6.89 | 5.59 → 5.59 |
| G-6 text destructive Button words | 7.16 → 9.44 | 6.83 → 8.99 | 5.47 → 7.21 | 6.89 → 6.89 | 5.59 → 5.59 |
| G-6 destructive Badge label on its fill | 4.69 → 6.91 | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 | 6.09 → 6.09 |
| G-6 destructive Button words, primary, page | 2.62 → 8.98 | 2.53 → 8.64 | 2.11 → 7.20 | 5.58 → 7.32 | 4.59 → 6.02 |
| G-6 destructive Button words, secondary, page | 3.02 → 10.36 | 2.91 → 9.98 | 2.40 → 8.21 | 5.52 → 7.24 | 4.41 → 5.78 |
| G-6 the same, primary hovered, page (fine) | 1.96 → 6.68 | 1.90 → 6.45 | 1.63 → 5.48 | 4.52 → 5.93 | 3.67 → 4.82 |
| G-6 the same, secondary hovered, page (fine) | 2.31 → 7.88 | 2.23 → 7.61 | 1.87 → 6.37 | 4.49 → 5.90 | 3.56 → 4.67 |
| G-6 destructive Button words, primary, glass Card | 2.10 → 7.14 | 2.03 → 6.90 | 1.72 → 5.81 | 5.54 → 7.26 | 4.72 → 6.19 |
| G-6 destructive Button words, secondary, glass Card | 2.39 → 8.16 | 2.30 → 7.84 | 1.93 → 6.57 | 5.50 → 7.21 | 4.58 → 6.00 |
| G-6 the same, primary hovered, glass Card (fine) | 1.63 → 5.47 | 1.57 → 5.27 | 1.38 → 4.56 | 4.51 → 5.91 | 3.82 → 5.01 |
| G-6 the same, secondary hovered, glass Card (fine) | 1.85 → 6.31 | 1.81 → 6.14 | 1.55 → 5.21 | 4.46 → 5.85 | 3.69 → 4.84 |
| G-4 Select rim vs page | 1.61 → 1.61 | 1.59 → 1.59 | 1.52 → 1.52 | 1.43 → 1.43 | 1.44 → 1.44 |
| G-5 checkbox edge vs page | 3.30 → 3.30 | 3.24 → 3.24 | 3.06 → 3.06 | 4.14 → 4.14 | 3.89 → 3.89 |

Overlays, alone on the page (the lowest of fine 1280 and coarse 390): an open glass Dialog or bottom Sheet holding a field with its error line, a Command field, a SegmentedTabs and the destructive Button and Badge; the title for scale.

| overlay | reading | light glass | light atlas-paper | dark glass | dark atlas-paper |
|---|---|---|---|---|---|
| dialog, default scrim | error line | 2.34 → 5.54 | 2.31 → 5.48 | 6.59 → 6.59 | 6.12 → 6.12 |
| dialog, default scrim | Command placeholder | 5.20 → 5.20 | 5.16 → 5.16 | 9.55 → 12.03 | 9.07 → 11.43 |
| dialog, default scrim | pill edge vs track (3:1) | 1.33 → 3.64 | 1.35 → 3.57 | 1.17 → 4.59 | 1.17 → 4.44 |
| dialog, default scrim | destructive Button words, primary | 2.43 → 7.64 | 2.43 → 7.64 | 5.31 → 6.96 | 4.94 → 6.48 |
| dialog, default scrim | destructive Button words, secondary | 2.56 → 8.03 | 2.56 → 8.02 | 5.22 → 6.85 | 4.79 → 6.28 |
| dialog, default scrim | the same, primary hovered (fine) | 2.26 → 7.09 | 2.24 → 7.03 | 4.24 → 5.56 | 3.96 → 5.19 |
| dialog, default scrim | the same, secondary hovered (fine) | 2.34 → 7.35 | 2.32 → 7.29 | 4.17 → 5.48 | 3.86 → 5.06 |
| dialog, default scrim | quiet destructive Button words | 3.56 → 6.37 | 3.53 → 6.30 | 6.59 → 6.59 | 6.12 → 6.12 |
| dialog, default scrim | destructive Badge label | 4.69 → 11.12 | 4.69 → 11.12 | 6.09 → 6.09 | 6.09 → 6.09 |
| dialog, default scrim | title | 8.34 → 8.34 | 8.26 → 8.26 | 15.23 → 15.23 | 14.14 → 14.14 |
| dialog, strong scrim | error line | 2.68 → 6.31 | 2.68 → 6.32 | 6.44 → 6.44 | 6.24 → 6.24 |
| dialog, strong scrim | Command placeholder | 5.79 → 5.79 | 5.76 → 5.76 | 9.38 → 11.82 | 9.18 → 11.58 |
| dialog, strong scrim | pill edge vs track (3:1) | 1.44 → 3.75 | 1.44 → 3.75 | 1.18 → 4.55 | 1.17 → 4.48 |
| dialog, strong scrim | destructive Button words, primary | 2.94 → 9.26 | 2.94 → 9.26 | 5.18 → 6.79 | 5.03 → 6.59 |
| dialog, strong scrim | destructive Button words, secondary | 3.03 → 9.62 | 3.03 → 9.62 | 5.03 → 6.59 | 4.91 → 6.44 |
| dialog, strong scrim | the same, primary hovered (fine) | 2.81 → 8.83 | 2.81 → 8.83 | 4.12 → 5.40 | 4.03 → 5.29 |
| dialog, strong scrim | the same, secondary hovered (fine) | 2.88 → 9.04 | 2.88 → 9.04 | 4.05 → 5.32 | 3.95 → 5.18 |
| dialog, strong scrim | quiet destructive Button words | 4.06 → 7.25 | 4.07 → 7.27 | 6.44 → 6.44 | 6.24 → 6.24 |
| dialog, strong scrim | destructive Badge label | 4.69 → 11.12 | 4.69 → 11.12 | 6.09 → 6.09 | 6.09 → 6.09 |
| dialog, strong scrim | title | 9.51 → 9.51 | 9.52 → 9.52 | 14.86 → 14.86 | 14.41 → 14.41 |
| sheet, default scrim | error line | 1.18 → 1.57 | 1.15 → 1.52 | 6.59 → 6.59 | 6.12 → 6.12 |
| sheet, default scrim | Command placeholder | 1.61 → 2.17 | 1.58 → 2.13 | 9.54 → 12.03 | 9.07 → 11.43 |
| sheet, default scrim | pill edge vs track (3:1) | 1.01 → 2.41 | 1.01 → 2.33 | 1.16 → 4.59 | 1.15 → 4.44 |
| sheet, default scrim | destructive Button words, primary | 1.23 → 2.76 | 1.26 → 2.72 | 5.31 → 6.96 | 4.94 → 6.48 |
| sheet, default scrim | destructive Button words, secondary | 1.14 → 2.95 | 1.18 → 2.89 | 5.22 → 6.85 | 4.79 → 6.28 |
| sheet, default scrim | the same, primary hovered (fine) | 1.40 → 2.43 | 1.43 → 2.39 | 4.24 → 5.56 | 3.96 → 5.19 |
| sheet, default scrim | the same, secondary hovered (fine) | 1.31 → 2.61 | 1.33 → 2.55 | 4.17 → 5.47 | 3.86 → 5.06 |
| sheet, default scrim | quiet destructive Button words | 1.58 → 2.06 | 1.52 → 2.00 | 6.59 → 6.59 | 6.12 → 6.12 |
| sheet, default scrim | destructive Badge label | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 | 6.09 → 6.09 |
| sheet, default scrim | title | 3.92 → 3.92 | 3.80 → 3.80 | 15.14 → 15.14 | 14.02 → 14.02 |
| sheet, strong scrim | error line | 2.71 → 3.96 | 2.71 → 3.95 | 6.42 → 6.42 | 6.20 → 6.20 |
| sheet, strong scrim | Command placeholder | 5.80 → 5.80 | 5.80 → 5.80 | 9.36 → 11.80 | 9.18 → 11.58 |
| sheet, strong scrim | pill edge vs track (3:1) | 1.36 → 3.78 | 1.36 → 3.78 | 1.15 → 4.54 | 1.15 → 4.50 |
| sheet, strong scrim | destructive Button words, primary | 2.94 → 9.98 | 2.94 → 9.98 | 5.16 → 6.76 | 5.03 → 6.59 |
| sheet, strong scrim | destructive Button words, secondary | 3.04 → 10.30 | 3.03 → 10.29 | 5.03 → 6.59 | 4.87 → 6.39 |
| sheet, strong scrim | the same, primary hovered (fine) | 2.82 → 9.47 | 2.81 → 9.47 | 4.12 → 5.40 | 4.03 → 5.29 |
| sheet, strong scrim | the same, secondary hovered (fine) | 2.88 → 9.75 | 2.88 → 9.75 | 4.05 → 5.32 | 3.92 → 5.14 |
| sheet, strong scrim | quiet destructive Button words | 4.10 → 5.40 | 4.10 → 5.40 | 6.42 → 6.42 | 6.20 → 6.20 |
| sheet, strong scrim | destructive Badge label | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 | 6.09 → 6.09 |
| sheet, strong scrim | title | 9.61 → 9.61 | 9.60 → 9.60 | 14.73 → 14.73 | 14.30 → 14.30 |

Cells: 47 on v11.3.0 and 47 on the cure; 0 crashed, 0 errored.
`(pointer: coarse)` matched in 21 of 21 coarse cells.

The mixed `--foreground` on `dist-mix` (webkit): the pill edge vs track, on the page and in a Card; a turn cell turns the scheme 600 ms after load and is read in the scheme it turned to.

| cell | scheme read | page | Card | crashed |
|---|---|---|---|---|
| light site-fg-mix fine-1280 | light | 6.75 | 5.68 | False |
| light site-fg-mix+turn fine-1280 | dark | 4.58 | 4.64 | False |
| light site-fg-mix coarse-390 | light | 6.76 | 5.60 | False |
| light site-fg-mix+turn coarse-390 | dark | 4.63 | 4.63 | False |
| dark site-fg-mix fine-1280 | dark | 4.58 | 4.64 | False |
| dark site-fg-mix+turn fine-1280 | light | 6.75 | 5.68 | False |
| dark site-fg-mix coarse-390 | dark | 4.63 | 4.63 | False |
| dark site-fg-mix+turn coarse-390 | light | 6.76 | 5.60 | False |

**The mixed `--foreground` cells.** A page whose `--foreground` is
`color-mix(in oklab, var(--site-ink) 90%, var(--site-tint))`, one mix in `:root` and
another in `:root.dark`, light and dark, fine 1280 and coarse 390, on `dist-mix` (the
dock's 03:18 row with the cure). The pill's edge is one level of `color-mix()` over that
mix and `transparent`. Four cells turn the scheme 600 ms after load and are read in the
scheme they turned to. Chromium: 8 cells alive, no crash; the edge reads 4.78 or more in
light and 4.37 or more in dark, page and Card. WebKit 26.5 (the build Playwright 1.61.1
installs): 8 cells alive, no crash; 5.60 or more in light, 4.58 or more in dark.

**G-4 and G-5, read once.** The Select trigger's rim reads 1.43 to 1.66 against the page:
no criterion asks more of a labelled trigger with a chevron, and the cure leaves it alone.
The checkbox's edge (`control-bit__face`) reads 3.06 to 4.17 against the page, at or over
3:1, and no glass control draws its only boundary in `--border` or `--input`. No change.

### Round 3: two sites drawn with their own sheets

The wedding admin's sheet (`site=wedding`) and atlas's recolour and elevation
(`site=atlas`), each over glass as the site has it; the method above. The wedding set
reads the admin's page tabs, a message card's number field, the remove-reply confirm (its
title, its error line, which reads `--alert`, the Remove button's words, and its 1 px
edge by its left side against the plate 5 px inside), and the reply editor's answer tabs.
The atlas set reads the main page on atlas's page and over its data plate's tint, and an
open glass Dialog. The edge row gives the drawn colours, as the edge has no bar of its
own. The wedding set on `dist-mix` reads the cure's figures exactly, in both engines
(`logs/cells.mix.wedding.*.txt`). Readings from 06:40 to 06:51 and 06:54 to 07:07
(`logs/cells.*.wedding.*`, `logs/cells.*.atlas.*`, `logs/table.r3.md`,
`tools/table_r3.py`).

**chromium** (149.0.7827.55), the wedding admin's sheet over glass; v11.3.0 → cure.

| reading | light | dark |
|---|---|---|
| page tabs, pill edge vs track (3:1) | 1.23 → 6.50 | 3.24 → 5.37 |
| reply editor tabs, pill edge vs track (3:1) | 1.35 → 7.29 | 3.64 → 6.20 |
| number field placeholder, in a glass card | 5.60 → 5.60 | 6.02 → 6.02 |
| confirm, error line (reads `--alert`) | 6.62 → 6.62 | 7.00 → 7.00 |
| confirm, Remove words at rest | 7.83 → 7.83 | 7.59 → 7.59 |
| confirm, Remove words hovered (fine) | 6.05 → 6.05 | 8.82 → 8.82 |
| confirm, title | 13.48 → 13.48 | 14.23 → 14.23 |
| confirm, Remove edge (left side) on its plate | #8f1b4b/#911d4c on #961c4e → #851730 on #961c4e | #f97fa4/#f981a6 on #fa7ba3 → #f97fa4/#f981a6 on #fa7ba3 |

Cells: 24; crashed or errored: 0.

**webkit** (26.5), the wedding admin's sheet over glass; v11.3.0 → cure.

| reading | light | dark |
|---|---|---|
| page tabs, pill edge vs track (3:1) | 1.29 → 6.72 | 3.39 → 5.30 |
| reply editor tabs, pill edge vs track (3:1) | 1.32 → 6.63 | 3.71 → 6.02 |
| number field placeholder, in a glass card | 5.60 → 5.60 | 6.02 → 6.02 |
| confirm, error line (reads `--alert`) | 6.68 → 6.68 | 7.05 → 7.05 |
| confirm, Remove words at rest | 7.83 → 7.83 | 7.59 → 7.59 |
| confirm, Remove words hovered (fine) | 6.05 → 6.05 | 8.82 → 8.82 |
| confirm, title | 13.60 → 13.60 | 14.29 → 14.29 |
| confirm, Remove edge (left side) on its plate | #911d4c/#911d4d on #961c4e → #851831 on #961c4e | #fa80a6/#fa80a7 on #fa7ba3 → #fa80a6/#fa80a7 on #fa7ba3 |

Cells: 24; crashed or errored: 0.

**chromium** (149.0.7827.55), atlas's recolour and elevation over glass; v11.3.0 → cure.

| reading | light, atlas page | light, data-plate tint | dark, atlas page |
|---|---|---|---|
| pill edge vs track, page (3:1) | 1.46 → 6.06 | 1.38 → 5.25 | 1.14 → 4.39 |
| pill edge vs track, glass Card (3:1) | 1.21 → 3.80 | 1.15 → 3.36 | 1.14 → 4.38 |
| DataTable card label | 4.59 → 6.19 | 3.71 → 5.01 | 9.50 → 11.97 |
| DataTable header cell | 4.18 → 5.70 | 3.40 → 4.64 | 6.86 → 9.56 |
| Input placeholder, rest | 5.14 → 5.60 | 5.14 → 5.60 | 4.35 → 6.02 |
| Input placeholder, focus | 5.14 → 5.60 | 5.14 → 5.60 | 4.35 → 6.02 |
| Command field placeholder | 4.18 → 5.70 | 3.51 → 4.79 | 6.84 → 9.54 |
| error line, page | 4.47 → 6.59 | 3.59 → 5.28 | 6.30 → 6.30 |
| error line, glass Card | 3.16 → 4.65 | 2.59 → 3.80 | 6.40 → 6.40 |
| error line, Popover | 4.75 → 7.00 | 4.75 → 7.00 | 5.59 → 5.59 |
| destructive Badge label | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 |
| destructive Button words, primary, Card | 1.48 → 4.49 | 1.30 → 3.89 | 5.18 → 6.74 |
| the same, primary hovered, Card (fine) | 1.16 → 3.31 | 1.09 → 2.95 | 4.20 → 5.47 |
| the same, secondary hovered, Card (fine) | 1.25 → 3.66 | 1.16 → 3.24 | 4.12 → 5.36 |

An open glass Dialog, default scrim:

| reading | light | dark |
|---|---|---|
| error line | 4.75 → 11.22 | 5.59 → 5.59 |
| pill edge vs track (3:1) | 1.05 → 5.53 | 1.15 → 4.17 |
| destructive Button words, primary | 3.13 → 9.09 | 4.60 → 5.98 |
| quiet destructive Button words | 6.92 → 12.41 | 5.59 → 5.59 |
| title | 15.45 → 15.45 | 12.67 → 12.67 |

Cells: 20; crashed or errored: 0.

**webkit** (26.5), atlas's recolour and elevation over glass; v11.3.0 → cure.

| reading | light, atlas page | light, data-plate tint | dark, atlas page |
|---|---|---|---|
| pill edge vs track, page (3:1) | 1.46 → 6.03 | 1.38 → 5.19 | 1.15 → 4.46 |
| pill edge vs track, glass Card (3:1) | 1.33 → 4.75 | 1.25 → 4.09 | 1.16 → 4.54 |
| DataTable card label | 4.59 → 6.19 | 3.71 → 5.01 | 9.50 → 11.97 |
| DataTable header cell | 4.21 → 5.74 | 3.41 → 4.65 | 6.86 → 9.56 |
| Input placeholder, rest | 5.14 → 5.60 | 5.14 → 5.60 | 4.35 → 6.02 |
| Input placeholder, focus | 5.14 → 5.60 | 5.14 → 5.60 | 4.35 → 6.02 |
| Command field placeholder | 4.21 → 5.74 | 3.54 → 4.82 | 6.81 → 9.50 |
| error line, page | 4.47 → 6.59 | 3.59 → 5.28 | 6.30 → 6.30 |
| error line, glass Card | 3.16 → 4.65 | 2.59 → 3.80 | 6.40 → 6.40 |
| error line, Popover | 4.75 → 7.00 | 4.75 → 7.00 | 5.59 → 5.59 |
| destructive Badge label | 4.69 → 6.91 | 4.69 → 6.91 | 6.09 → 6.09 |
| destructive Button words, primary, Card | 1.83 → 5.61 | 1.57 → 4.76 | 5.07 → 6.60 |
| the same, primary hovered, Card (fine) | 1.31 → 3.93 | 1.19 → 3.46 | 4.14 → 5.39 |
| the same, secondary hovered, Card (fine) | 1.50 → 4.55 | 1.32 → 3.93 | 4.12 → 5.36 |

An open glass Dialog, default scrim:

| reading | light | dark |
|---|---|---|
| error line | 4.75 → 11.26 | 5.59 → 5.59 |
| pill edge vs track (3:1) | 1.06 → 5.50 | 1.15 → 4.23 |
| destructive Button words, primary | 3.14 → 9.12 | 4.59 → 5.98 |
| quiet destructive Button words | 6.92 → 12.41 | 5.59 → 5.59 |
| title | 15.45 → 15.45 | 12.67 → 12.67 |

Cells: 20; crashed or errored: 0.

## Types and units

- `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean (`logs/unit.cure2.tsc-src.txt`).
  `-p tsconfig.test.json`: the same two errors on v11.3.0 and on the cure, both in
  `tests/components/fourier-field/FourierField.smoke.test.ts`, which imports
  `@mkbabb/glass-ui/fourier-math` by its published name and needs an installed package.
- The whole unit suite, `vitest run --maxWorkers=2`, heavy, on the cure and then on
  v11.3.0 in the same tree (`logs/unit.cure2.full.txt`, `logs/unit.base2.full.txt`):

  | state | files | tests passed | failed | expected to fail | total |
  |---|---|---|---|---|---|
  | v11.3.0 | 380 of 388 | 3,293 | 30 | 5 | 3,328 |
  | cure | 380 of 388 | 3,299 | 30 | 5 | 3,334 |

  The same 30 tests and 2 whole files fail on both (`logs/unit.failing.r2.txt`), and each
  needs what the tree leaves out: `docs/` (gate-register 22, consumer-prose 2,
  ci-sparse-checkout 1, the easing contract's addendum 1, dissolve's motion record 1, and
  the drive-tokens and consumer-paths files, which fail to load), or a built `dist-demo`
  (boot-graph 3). The cure fails nothing v11.3.0 passes; it adds 7 tests and folds one
  row out of §2's table, +6 net. The alias cycle round 1 caused is gone.
- The unit rows on v11.3.0's source (rows 6 and 7 and row 8's test alone,
  `logs/apply-checks.txt`): 12 of the 107 tests in the two files fail there. They are the
  six restated figures for the light red, the four new form rows (the pill's edge and its
  light share, the table's strong rung, the placeholders' inks, the Button's plate ink),
  the light arm of "--destructive clears 4.5:1 as ink on the resting plate", and the
  seated red. The dark arm of that row passes on v11.3.0, since the dark red does not
  move; it holds that it stays put. The form rows pin the CSS text; the figures stand on
  the pixel readings above, not on arithmetic.

## Decisions and findings for the owner

1. **Row 5, the light Dialog's red, reaches past glass.** The token alone (row 4) leaves
   an error line in a light glass Dialog at about 3.4:1 (from 2.3:1; arithmetic on the
   measured plate, `#b9b2aa`), because the scrim makes that plate darker than the page.
   Glass already seats a deeper muted ink there; row 5 seats a red beside it, no lighter
   than that ink, the same way, and it reads 5.4:1 or more in both engines. VEHICLES
   asks for a token, and this is a seat. Because it sits on the Dialog element, it stands
   over a `--destructive` a site sets at its root, wherever glass reads `--destructive`
   inside the Dialog. Home Assistant's light Dialog sheets take the deeper red over its
   theme's, which is generated from glass's tokens. The wedding admin's remove-reply
   confirm takes it on one hairline: the Remove button's 1 px edge turns from its rose
   (`#911d4c`) to `#851730` on the rose plate, in light. The admin sets that button's
   plate and words on the element, which the seat does not reach, and the confirm's error
   line reads `--alert`, at 6.6:1 on the admin's own plate, which its white veil keeps
   light (round 3's section). value.js seats its own red on
   `.glass-floating[role="dialog"]`, which outranks the seat. The seat also covers the
   firm plate, where no reading in this record shows a red text that needed it. Row 8's
   seam is the Button's own and cannot carry the error line, so the choice stands as in
   round 1. The other route is one darker token, `oklch(0.41 0.155 27.5)`, which holds on
   the Dialog without a seat (4.6:1 by arithmetic) but darkens every destructive fill to a
   deep crimson. The seat's recommendation: ship row 5. To leave it, drop rows 5 and 7,
   re-measure row 9, drop the last bullet of each block in CHANGELOG-11.3.1.md and SITES.md's
   Dialog paragraph and its wedding and Home Assistant sentences; the Dialog then goes to
   11.4.0's shape lane, which edits `dialog/styles.css` and `surface-axis.css` anyway.
2. **The light glass Sheet, found and not cured.** Under the default scrim over a blank
   page its plate is about `#75726c`: its title reads 3.8 to 3.9:1, an error line 1.5 to
   1.6:1, the pill's edge 2.0 to 2.4:1, the destructive Button's words 2.2 to 3.0:1 and
   the quiet arm's 2.0:1. That is the plate, not the inks. Under the strong scrim every
   reading holds but the error line, 3.9:1 (2.7 on v11.3.0); its cure is a red on the
   sheet's registered carriers, which tween with the scrim's weight, and that is a new
   property. Both are 11.4.0's, for the lane that edits `sheet/styles.css`.
3. **Stacked grounds.** On the tinted ground, a glass Card or Popover sits on a plate on
   the paper. There the error line reads 4.08:1 in the card and 3.78:1 in the popover
   (2.77 and 2.57 on v11.3.0), and the light Button's words hovered on a card read 4.13:1
   in Chromium (4.56 in WebKit; 1.28 and 1.38 on v11.3.0). VEHICLES names the page, the
   card, the resting plate and a site's paper, and on those every reading holds. Clearing
   the stacked card's error line too needs the token at about `oklch(0.44 0.17 27.5)`
   (4.8:1 by arithmetic).
4. **A site's own header rule.** Row 2 colours the header cells by a utility, so a rule a
   site writes on its header cells still wins. atlas's plate table colours its `thead th`
   with `var(--muted-foreground)`, and keeps that ink: 3.40:1 over its data plate's tint
   on atlas's own sheet, where glass's strong rung reads 4.64:1 (round 3). SITES.md asks
   atlas to point that rule at the strong ink. Round 1 re-pointed
   the token instead, which reached such rules but made the alias cycle.
5. **The dark Command field.** Its placeholder takes the strong muted rung in both
   schemes. In dark that reads 10:1 on the page (7.5:1 on v11.3.0) and 12:1 in a dark
   Dialog, whose title reads about 15:1, so it stays lighter than the text.
6. **The bright-backdrop plates.** Inside a plate where `@container
   style(--glass-backdrop: light)` lifts the muted ink to the foreground, the table's
   header cells now read the strong rung rather than the lifted ink; the strong rung is
   not lifted. It still clears 4.5:1 on such a plate, which is light; it is a step lighter
   than the foreground there.
7. **A site's own veil (round 3).** A site that raises `--glass-veil-base` darkens every
   glass plate, and the destructive glass Button's red-tinted plate with it. On atlas's
   sheet (0.18 in light) the light words of a destructive glass Button in a glass card
   read as low as 4.49:1 at rest (primary, Chromium; 5.61 in WebKit) and 3.31 to 3.93:1
   hovered, and 2.95 to 3.46:1 hovered over its data plate's tint. On its paper they read
   4.99 or more, and in its Dialog, which atlas paints as paper, 7.52 or more. The words
   are already the page's darkest ink, and the hovered plate there is a mid tone
   (`#8c6b5c`), on which no ink reaches much past 4.6:1. What clears it is a lighter plate,
   which is the Button's shape and goes to 11.4.0 beside finding 3's stacked card. atlas
   draws no destructive part today (no reader of the red in its `src` at `567a772`), so
   SITES tells it in a sentence where a destructive Button belongs. The CHANGELOG's and
   SITES's figures for the words are now stated at glass's own veil.

## The record

- `rows/`, `cure.patch`, CHANGELOG-11.3.1.md, SITES.md, ROOT.md, this file.
- `tools/`: `tree.sh` (the tree), `lib.sh` (state, build, serve), `builds.sh`, `cells.sh`
  and `wcag-cells.mjs` (the witness), `sweep.sh` and `sweep.mjs` (the edge and ink
  sweeps), `witness-r2.sh` (round 2's witness, one engine after the other), `table.py`
  (the tables above), `pack.sh`, `packs.sh` and `lib.config.ts` (the library build and
  pack), `suite.sh` (the whole unit suite), `rows.py` (cuts the rows),
  `apply-checks.sh`, `tsc-base.sh`, `sites-read.sh` (the sites' census), the harness and
  its Vite config, and `landing.*.md` (round 2's two hand-written halves of this file;
  round 3 edited this file in place). Round 3 added `harness/wedding-admin.css` and
  `harness/atlas-sheet.css` (the two sites' sheets, verbatim with a two-line header),
  their modes in the harness and their sets in `wcag-cells.mjs`, `witness-r3.sh` and
  `witness-r3-atlas.sh` (round 3's witnesses), and `table_r3.py`; `lib.sh` copies the two
  sheets into the tree, and `apply-checks.sh` takes its log's path from `APPLY_OUT`.
- `logs/`: `runs.log` (every state, build, run, refusal and stop, stamped); the cells'
  and sweeps' text and JSON per label, set and engine; `table.r2.md` and `table.r3.md`;
  the pack readings (`lib.*.pack.json`, `lib.bytes.txt`, `lib.delta.txt`,
  `ratchet-verify.txt`); the unit and type logs; `apply-checks.txt` and
  `apply-checks.r3.txt`; `dist-mix-vs-cure.r3.txt` and `.r3a.txt`; `sites-read.r2.txt`;
  `mix-crash.0318.patch`; `r1-cure.patch`.
- In round 2 the first witness runs in the two engines were queued together and
  overlapped from 04:32 for about 12 minutes; both were stopped by this seat at 04:43,
  when a harness slot was found to drop the Card's error line, and every state was
  rebuilt and read again one engine at a time from 05:00. The permission check refused
  one removal (`trees/t/dist`, 05:38); it was not retried. No run was refused by the
  guard in round 2.
- In round 3 every run went one at a time: the apply checks (heavy, 06:39), the wedding
  witness (builds heavy at 06:39, Chromium 06:40 to 06:41, WebKit 06:49 to 06:51 after
  eight minutes on the exclusive lock) and the atlas witness (builds heavy at 06:54,
  Chromium 06:54 to 06:57, WebKit 07:03 to 07:07 after six minutes on the lock). No run was
  refused or stopped. The guard warned that the kernel zone watch is armed, a warning
  only.

## The orchestrator's ruling at the close (2026-12-16 07:40)

The run (`wf_368757ff-162`) ended after three rounds. Rounds 2 and 3 each held after fixes, and round 3 changed only text, which holds. `cure.patch` (sha256 `9bb9dabe…`, rows 1 to 9) stacks on the mix-crash row and in the 11.4.0 stack, and the four owner-95 lanes' patches apply over it. Round 3's one blocking item is built at the 11.3.1 landing (`driver/release/land-1131/`, on `release/11.3.1`):

- **The destructive glass Button's words step with its press under Reduce Motion.**
  - **Today:** under `prefers-reduced-motion` the glass arms show a press as a fill step past the hover (`button/styles.css:410-455` at v11.3.0): two veil rungs in light, 16% toward `--foreground` in dark. Row 8's words stay at the hover's ink, so held down they read under 4.5:1: in dark everywhere, and in Chromium on a light glass Card. On a coarse pointer this press is the only engaged state.
  - **Cure:** the words take a measured ink for the pressed step in both arms.
  - **Witness:** the critic's press tables (`critic-r3/logs/table.press.*.md`), red on this cure and green on the fix, by pixels, in Chromium and Playwright WebKit, light and dark, fine and coarse, on the page, a Card and a Dialog.

**The critic's notes, also taken at the landing:**
- N2: "4.6:1 or more".
- N3: atlas's "4.1:1 or more".
- N4: atlas's data-plate tint, hovered destructive words at 4.32, goes in finding 7.
- N5: a pixel reading of row 5's firm-plate arm, from a destructive menu item at 390.

**For the owner, with defaults:**
- **N1, the crops before the tag:** light and dark, the selected pill's new 1 px edge beside the focus ring, and the destructive glass Buttons before and after.
  - The edge shares the light focus ring's ink, though not its shape: an inset 1 px edge against an outset ring.
  - The destructive Buttons' words go from red to the page's ink on a dusky red plate.
  - *Default: ship as built.* The landing puts the crops in its folder.
- **Row 5:** a light glass Dialog's red overrides a `--destructive` a site sets at its root, inside that Dialog (the wedding admin's and Home Assistant's). *Default: ship it.* A site keeps its own red by setting `--destructive` on `[data-slot="dialog-content"]`.

**Routed to 11.4.0:** the light glass Sheet under the default scrim (its plate), the Sheet's error line under the strong scrim, and the error line on a card or popover stacked on a tinted ground.
