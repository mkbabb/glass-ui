# The WCAG colour rows for 11.3.1: the critic

## Round 1

Critic seat, round 1, `claude-opus-5-5` (asserted from its own system identity), from 02:43
to 03:52 on 2026-12-16 (stamps from `date`, in `critic-r1/logs/runs.log`).

**Verdict: does not hold.** Five items block. G-1's edge is under 3:1 on a light glass Card
in Chromium. G-6's census missed the most common destructive text, the destructive
Button's label, which stays under 4.5:1 on the cure. The package grows past
`.bundle-ratchet`, which nothing rebinds. Three outward claims are contradicted by the
readings. And row 2 fails a unit gate that CI and `prepublishOnly` run. The rows apply and
stack as LANDING says, the mixed-`--foreground` cell holds through a theme turn in WebKit
2311, and G-2 holds where I read it. G-3, G-4 and G-5 rest on the seat's readings, which I
checked for consistency in its JSON but did not repeat.

### What I read

- The brief, VEHICLES §2.5 (G-1 to G-6), §4's lane 1 row and §7. LANDING.md, ROOT.md,
  CHANGELOG-11.3.1.md and SITES.md whole. Every row patch and `cure.patch` whole. The
  seat's tools: `wcag-cells.mjs`, the harness, `lib.sh`, `tree.sh`, `builds.sh`,
  `cells.sh`, `sites-read.sh`, and its JSON per engine and state.
- Glass at v11.3.0 by `git show`: `tabs/styles/segmented.css` and `drag.css` whole,
  `SegmentedTabs.vue`'s template, `glass/glass-capsule.css:30-140`, `glass/surfaces.css:1-80`,
  `glass/ladder.css:120-313`, `glass/surface-axis.css:90-200`, `field/control.css` whole,
  `data-table/styles.css:195-240` and `DataTable.vue`'s classes,
  `button/styles.css:36-50, 200-262, 315-386`, `feedback/feedback-tone.css`,
  `alert/index.ts:50-90`, `tokens/glass-fx.css:92-110`, `tokens/color-radius.css:125-150`,
  `tokens/dark-arm.css:125-150`, `DESIGN.md:1785-1800`, the demo's neutral preset,
  `scripts/verify-export-types.mjs:978-1015` and `tests/gates/boot-graph.test.ts`'s ceilings.
  Every `--destructive` reader in `src`.
- The mix-crash lane's row at 01:34 and again at 03:18, its LANDING (round 3).
- value.js `demo/styles/shell.css` at origin/master (its dialog seats), and a census of
  `--input-on-glass`, `--on-glass-muted`, `--destructive`, `--muted-foreground-strong`,
  `--glass-backdrop` and DataTables inside overlays across value.js, keyframes.js,
  fourier, daraksha, gaggle (origin/master), Home Assistant (origin/master is 5 July; the
  seat read HEAD, 15 December, on glass 11.2.1, which is what is deployed), atlas's live
  line `u/o95-w-atlas` and sci-report's origin/master.
- Not found: atlas's `WCAG-AA-1215.md` and `RELAY-GLASS-95.md` are at no path I could
  reach (`~/Programming/.u-build/lv-atlas` does not exist, and neither file is tracked in
  sci-report, atlas or their worktrees). I took atlas's figures from VEHICLES' quotes.

### What I ran

One tree, `trees/c1`: `git archive v11.3.0` without `docs/`, its own git root with an index
and no commit, `node_modules` a symlink to the main checkout's; its `src`, `tests` and
`tests-visual` tree hashes equal v11.3.0's (`critic-r1/logs/tree.log`). All runs went
through `guarded`: two library builds with a pack read (heavy), three page builds (heavy),
one Chromium probe (browser pool), two WebKit probes (`--exclusive webkit`, WebKit 26.5
build 2311, the one Playwright 1.61.1 installs), the contrast unit file twice and the
token-graph file three times (`--light`), a unit subset and then the whole unit suite
(heavy, `--maxWorkers=2`), and `vue-tsc -p tsconfig.test.json` on the cure (`--light`; 0
errors, with the cure's library build in the tree, so the published-name import the seat
saw fail resolves). One browser per run, a new context per cell,
both closed in `finally`; each `vite preview` stopped by the script's trap. The unit subset
was queued at 03:31 while the WebKit probe was queued too; it waited for a heavy slot and
started after the WebKit run had ended, so the two did not overlap.

### Held

- **The rows and the stack.** Each row applies alone on v11.3.0; rows 1 to 7 in order give
  `cure.patch` byte for byte. `cure.patch` applies with `--check` and then `--3way`, no
  conflict, on the mix-crash row of 01:34 and on its re-cut of 03:18 (4,411 B, sha256
  `c99cdaeb…`, still docs only: `CHANGELOG.md` and the dock README, the same `## 11.3.1`
  heading and opening line) (`critic-r1/logs/apply-checks.txt`).
- **The unit rows bite.** The contrast file passes 110 of 110 on the cure; on v11.3.0's
  source with rows 6 and 7 alone, 13 fail. The wider subset (styles, gates, command,
  data-table, tabs, dialog, field, button, a11y, sheet and the badge, labeled-field, input,
  textarea, table, number-field and command contracts): 1,083 pass and 29 fail. 28 of the
  29 come from the tree's makeup: no `docs/` (22 in gate-register, one each in dissolve and
  ci-sparse-checkout), no HEAD commit (one in comment-ratio) and no `dist-demo` (three in
  boot-graph). Boot-graph's byte ceiling counts eager JS, and the cure changes no script.
  The 29th is the cure's (B5). The whole suite (`vitest run`, 388 files) on the cure:
  3,302 pass, 32 fail in 10 files. Beyond the 28 above, three more read `docs/`
  (drive-tokens, consumer-paths-exist, consumer-prose) and one reads a consumer addendum
  under `docs/` (easing.contract). That leaves B5 as the only failure the cure causes
  (`critic-r1/logs/unit.cure.full.txt`).
- **The mixed `--foreground` through a theme turn.** A page whose `--foreground` is a
  `color-mix()` in each scheme, the scheme turned 600 ms after load, both ways, fine and
  coarse. WebKit 2311: 8 cells alive, no crash; on the cure the edge reads 4.24 to 4.34
  after a turn to dark and 3.41 to 3.48 after a turn to light. Chromium: 3.66 to 4.16.
  The seat's static cells did not turn the scheme; this one does, and it holds.
- **G-2 inside a glass Dialog**, where the overlay's bright-backdrop lift reaches the
  phone cards (each a `glass-quiet` plate): on v11.3.0 a card label draws the
  `contrast-color()` ink, 13.0 to 13.2:1 light and 17.7 to 17.9:1 dark; on the cure it
  draws the strong muted rung, 5.50 to 5.58:1 light and 11.5 to 11.7:1 dark, in both
  engines, fine and coarse. LANDING's
  finding 5 holds where I read it. The label goes from full ink to a muted line there,
  which is the hierarchy the row asks for.
- **value.js keeps its own Dialog red.** Its `.glass-floating[role="dialog"]` rule (0-2-0)
  outranks the zero-specificity seat, as SITES.md says.
- **Semver.** No row adds or renames a public name. Row 3 makes placeholders read
  `--on-glass-muted`, an existing token, and the CHANGELOG says so.
- **The register lint** finds nothing in the seat's LANDING, ROOT, CHANGELOG or SITES.

### Blocking

**B1. G-1 reads under 3:1 on a light glass Card in Chromium.** The seat read the pill on
the page and on two page grounds, never on a glass plate. In a `Card`, against the track
1.5 px outside the pill, lowest side (the top, where the track's recess darkens it):

| engine | light, fine 1280 | light, coarse 390 | dark, fine 1280 | dark, coarse 390 |
|---|---|---|---|---|
| chromium | 1.32 → **2.93** | 1.35 → **2.83** | 1.13 → 4.38 | 1.14 → 4.33 |
| webkit | 1.31 → 3.14 | 1.29 → 3.08 | 1.14 → 4.44 | 1.18 → 4.39 |

The unit row "stands at 3:1 against the quiet track on --card" passes by arithmetic while
the drawn pill fails, so the row does not witness what it names. A SegmentedTabs on a
Card is a common placement: value.js's panes, fourier's gallery, keyframes.js's
catalogue. The brief allows a measured scalar for the dark arm; it is the light arm that
needs one here, read on a Card and on the light Dialog's darker plate, in both engines,
fine and coarse. The comment in `segmented.css` ("drawn, it stands at 3:1 or more against
the track in light and dark") and the CHANGELOG and SITES figure ("3.2:1 or more") change
with it.

**B2. G-6 missed the destructive Button's label, and the cure leaves it under 4.5:1.** In
the glass emphases (`secondary`, the default, and `primary`) the label is
`--button-ink: var(--button-tone)`, which is `--destructive` at full chroma over the
red-tinted glass plate (`button/styles.css:41-45`, `:218-237`). Only the quiet and text
arms mix the light ink toward `--foreground` (`:246-250`), and those are the two the seat
read. Glyph contrast, v11.3.0 → cure:

| ground | Chromium secondary | Chromium primary | WebKit secondary | WebKit primary |
|---|---|---|---|---|
| light page | 2.89 → **4.08** | 2.51 → **3.56** | 2.88 → **4.06** | 2.50 → **3.52** |
| light glass Card | 1.93 → **2.71** | 1.78 → **2.50** | 2.27 → **3.19** | 2.00 → **2.81** |
| light glass Dialog (row 5) | 2.80 → 5.82 | 2.64 → 5.52 | 2.56 → 5.32 | 2.43 → 5.07 |
| dark page | **4.33** → **4.33** | **4.49** → **4.49** | **4.32** → **4.32** | **4.47** → **4.47** |
| dark glass Card | 4.62 → 4.62 | 4.74 → 4.74 | **4.49** → **4.49** | 4.62 → 4.62 |

This is the most common destructive text glass draws ("Delete" in a confirm), and
VEHICLES' rule moves G-6 into 11.3.1 on any text reader under 4.5:1 on a glass ground,
with the form "darkens until each text reader holds 4.5:1 on every glass ground". By
arithmetic on the cure's drawn fills, glass's own light mixes do not reach it on a Card:
30% toward `--foreground` reads 3.55 (secondary) and 3.22 (primary), and 50% reads 4.31
and 3.90 (the arithmetic is at the end of this round). The cure needs
a form for the label that holds on the page, a Card and the light Dialog in both schemes,
measured. Otherwise the owner rules the Button's label out of 11.3.1 by name, and the
CHANGELOG stops implying it is cured.

**B3. The package outgrows `.bundle-ratchet`, and nothing rebinds it.** A library build
packed with `npm pack --dry-run`: v11.3.0 is 3,350,697 B unpacked, exactly
`.bundle-ratchet`; the cure is 3,351,113 B, +416 B (`dist/styles/glass/surface-axis.css`
+143, `dist/command.css` +111, `dist/components/tabs/styles/segmented.css` +100,
`dist/data-table.css` +50, `color-radius.css` and `light-dark.css` +7 each, `control.css`
−2; `critic-r1/logs/lib.delta.txt`). `npm run verify:package` (release.yml:66,
release.sh:38) throws on any growth ("bundle ratchet increase forbidden"), so the 11.3.1
release run fails as delivered. `cure.patch` does not touch `.bundle-ratchet`, and
LANDING's "Bytes shipped" reads the harness build (+672 B), not the package. The cure
either carries the rebind at the figure the final committed tree packs to, or LANDING
names the step and the figure for the release seat. Without row 5 the figure moves again.

**B4. Three outward claims the readings contradict.** They go to every site.
- "A destructive Button, Badge, Alert or Toast draws the darker red as its fill, and their
  cream label goes from 4.7:1 to 6.9:1" (CHANGELOG, SITES). Only the Badge has a red fill
  under a cream label. The Button is a red-tinted glass plate with a red label (B2). The
  Alert draws no red plate (`alert/index.ts:52-71`: the neutral quiet plate, the tone on
  the glyph). The Toast is an 18% tinted glass plate (`feedback-tone.css`).
- "draws a 1 px edge inside its rim" (CHANGELOG). The edge is first in the box-shadow
  list, so it paints over the rim's 1 px catch-light and its 1 px shades
  (`glass-fx.css:100-105`). The pill shows the edge where its lit rim was. Say what is
  drawn.
- "stands at 3.2:1 or more against the track in both" (CHANGELOG, SITES): 2.83 on a light
  Card (B1).

**B5. Row 2 fails `tests/styles/token-graph.test.ts`.** "contains no custom-property alias
cycle" reads `--muted-foreground -> --muted-foreground-strong -> --muted-foreground`: row
2's `--muted-foreground: var(--muted-foreground-strong)` meets
`glass/surface-axis.css:139`'s `--muted-foreground-strong: var(--muted-foreground)` (the
light Dialog's and the firm plate's seat). The file passes 2 of 2 on v11.3.0 and fails 1
of 2 with row 2 alone and with the cure (`critic-r1/logs/unit.*.token-graph.txt`). No
element matches both rules, so nothing breaks in paint. But CI runs `npm test`
(`ci.yml:81`) and so does `prepublishOnly`, so 11.3.1 cannot pass CI or publish as
delivered. LANDING's "349 of 349 pass" comes from a 21-file subset whose files the record
does not name, and it left this file out. The row needs a form that is not an alias of
`--muted-foreground` to itself through `-strong`: for example the header cells reading the
strong rung by their own class, rather than the row re-pointing the token they read. The
next round runs the whole unit suite, not a subset: on the cure here it is 3,302 pass and
32 fail, and 31 of the 32 are the tree's makeup (Held); this is the one that is the
cure's.

### Notes

- **N1. Row 5 is the owner's choice, and it departs from VEHICLES' form.** VEHICLES rules
  a token ("the light arm of `--destructive` darkens until each text reader holds"), not
  a seat. The seat reaches past glass. In a light Dialog the Badge's fill goes from
  `#da2424` to `#721311`, and a site's own red is replaced: a rose `#be123c` at the root
  draws as `#721311` in the Dialog on the cure (its error line read 2.94 there on
  v11.3.0, so it did fail). The seat also covers the firm plate, but no reading in the
  record shows a destructive text there that needed it. If B2's cure gives the
  destructive ink its own form, that form may also carry the error line in the light
  Dialog, and the seat can go.
- **N2. Atlas's data plate.** On the tinted ground (`#e5dbd1`) the error line reads 4.08 in
  a Card and 3.78 in a Popover on the cure (LANDING finding 3). SITES tells atlas its
  audit's red row "should read green". That is true of its paper, which the audit
  measured; atlas's paragraph should also say that a field error in a card on the data
  plate still reads 4.1:1.
- **N3. Four new unit rows witness nothing about the change.** G-2's and G-3's numeric arms,
  light and dark, pass on v11.3.0 unchanged: they compute token pairs the cure does not
  move. The source-shape rows pin the CSS text with regexes. LANDING's "The 13 unit rows
  the patch adds or restates fail on v11.3.0" counts 13 of the 18 the patch adds or
  restates.
- **N4.** LANDING states `cure.patch` as "+196 −22"; it is +182 −22.
- **N5. Stale copies of the old light red.** `DESIGN.md:1795`'s token table,
  `tokens/dark-arm.css:138`'s comment ("the light arm's own hue (`hsl(0 72% 50%)`"), and
  the message of `tests-visual/dark-semantic-contrast.spec.ts:260` ("~4.70 at HEAD"; the
  assertion itself still passes). The demo's neutral preset declares the old red in its
  dark block, which is its own choice.
- **N6.** The cure must re-stack on the mix-crash row of 03:18, not the 01:34 one LANDING
  names. It applies cleanly (Held), and the row moves no installed byte, so the witnesses
  stand.
- **N7.** HA's `origin/master` is 5 July and on an older glass; the seat read HEAD of
  15 December, which is the deployed line. SITES names HEAD, which is right; the brief's
  "each from its origin/master" does not fit HA.

### The arithmetic for B2

The label ink `oklch(0.48 0.19 27.5)` is in gamut (`#b00d13`), as is the Dialog seat's
`oklch(0.36 0.13 27.5)` (`#721211`). Mixed in OKLab toward `hsl(24 10% 10%)` and read
against the cure's drawn fills (Chromium): page secondary `#e0baaa` 4.05 (red), 5.50
(30%), 6.68 (50%); page primary `#d2ae9e` 3.54, 4.81, 5.83; card secondary `#b79488` 2.62,
3.55, 4.31; card primary `#af8c7f` 2.37, 3.22, 3.90.

### What remains

- `trees/c1`, about 37 MB, at v11.3.0 + the mix-crash row of 03:18 + `cure.patch`, index at
  v11.3.0. In it, readings all taken: `dist` (5.4 MB, the cure's library build), `dist-cbase`
  and `dist-ccure` (728 KB each, the critic page), `.cache`, and the copies
  `crit.config.ts` and `tests-visual/crit/`. The permission check refused `rm -r` on them
  at 03:45, by variable and then by literal path, so none is deleted and nothing is
  logged in `DELETED.tsv`. All are regenerable and safe to delete.
- `critic-r1/`: `tree.sh`, `pack.sh`, `builds.sh`, `cells.sh`, `probe.mjs`, the harness,
  `vite.crit.config.ts`, and `logs/` (the pack JSON and delta, the probe JSON and text per
  engine and state, the round-1 WebKit run in `logs/r1/`, the unit logs, `apply-checks.txt`,
  the 03:18 mix-crash row as read, `runs.log`). The first WebKit run's turn cells set one
  `--foreground` mix for both schemes, so the turn did not re-resolve the ink; the second
  run fixed the harness, and only its readings are used above.
- No server or browser of this round is left running.

## Round 2

Critic seat, round 2, `claude-opus-5-5` (asserted from its own system identity), from 05:42
to 06:34 on 2026-12-16 (stamps from `date`, in `critic-r2/logs/runs.log`).

**Verdict: holds after fixes.** Round 1's five blocking items are cured, and I read each
cure myself: by pixels in Chromium 149 and Playwright 1.61.1's WebKit (build 2311), light
and dark, fine and coarse; by glass's own `verify:package` on a library build of the cure;
and by the whole unit suite. The code holds. One item blocks, and it is text: SITES.md
tells the wedding that its remove-reply confirm's Remove button takes glass's red on its
plate and your ink in its words. Neither changes, because the admin sets both itself;
what changes is the button's 1 px edge. LANDING's finding 1 prices row 5 with the same
wrong example, so the owner would weigh row 5 against a cost that does not occur.

### What I read

- The brief, VEHICLES §2.5, §4's lane 1 row and §7; round 1 of this file; LANDING.md,
  ROOT.md, CHANGELOG-11.3.1.md and SITES.md whole; every row patch and `cure.patch` whole;
  the seat's harness, its sweep logs and its whole-suite logs.
- Glass at v11.3.0 in the tree, at the lines the rows touch and their neighbours:
  `segmented.css:140-240` and `drag.css:70-90`, `SegmentedTabs.vue:222-240`,
  `glass-capsule.css:25-80`, `surfaces.css:50-80`; `button/styles.css` whole from `:7` to
  `:540`, `Button.vue:100-115`; `TableHead.vue`, `DataTable.vue:500-560`,
  `data-table/styles.css:217-330`, `_shared/class-names.ts` (the colour bucket, `:128-167`),
  `.published-roster`; `field/control.css:120-300`; `surface-axis.css:118-176`;
  `on-glass-fg.css:35-37`, `dark-arm.css:316-318`, `color-radius.css:95`;
  `feedback-tone.css:60-120`, `alert/index.ts:40-95`, `Toast.vue:140-175` and every
  `--destructive` reader in `src`; `scheme-motion.css` (the turn); the package ratchet
  and the name ratchet in `scripts/verify-export-types.mjs` (`:379-420`, `:979-1012`);
  `scripts/gate-register.mjs:70-95` with the roster and seat files it reads at v11.3.0.
- The mix-crash lane's row at its file time, 03:18:52, 4,411 B, sha256 `c99cdaeb…`
  (unchanged since round 1), and its ROOT's table of what crashes build 2311.
- The sites, read only: the wedding at `refine` (`c7fa8a1`, 15 December:
  `admin/style.css`, `parts/RemoveReply.vue`, `parts/ReplyEditor.vue`), value.js, keyframes.js,
  fourier and daraksha at origin/master, Home Assistant at HEAD (`bb4dbe8a6`), atlas at
  `u/o95-w-atlas` (`567a772`), gaggle and sci-report at origin/master. `.u-build/lv-atlas`
  does not exist, as round 1 found.

### What I ran

One tree, round 1's `trees/c1`, reused: its working tree put back to its index (v11.3.0)
with `git -C` on the checked path, then each top-level entry's hash compared with
v11.3.0's (all equal, `docs/` excluded; `critic-r2/logs/tree.log`). After the `--3way`
check a `git reset -q` on the tree's unborn branch emptied the tree's own index; I
reversed the two patches, re-added the tree and compared the hashes again (equal). Nothing
outside the tree's own git was touched. Every run went through `guarded`, one at a time:
two page builds (heavy); three WebKit runs under `--exclusive webkit` (the lock was held
elsewhere for ten minutes once) and two Chromium runs in the browser pool, one browser a
run, a new context a cell, both closed in `finally`, each `vite preview` stopped by the
script's trap; the library build with `verify:package` (heavy); the whole unit suite with
`--maxWorkers=2` and `vue-tsc -p tsconfig.src.json` (heavy). No run was refused.

### Held

- **The rows and the stack.** Each row applies alone on v11.3.0; rows 1 to 9 in order give
  the same tree as `cure.patch`, and `git diff` of that tree is `cure.patch` byte for byte:
  14 files, +181 −39. On the mix-crash row `cure.patch` applies with `--check` and then
  `--3way`, no conflict (`critic-r2/logs/apply-checks.txt`).
- **Every row bites on v11.3.0 and holds on the cure, by pixels.** My own page (the demo
  cascade; glass's page, atlas's paper `#fdf3ea` and `#27201a`, the tinted ground
  `#e5dbd1`), both engines, fine 1280 and coarse 390. The lowest of the cells on glass's
  page and atlas's paper (for the pill, the header and the card label the tinted ground
  too), v11.3.0 → cure:

  | reading | light | dark |
  |---|---|---|
  | pill edge, page (horizontal and vertical) | 1.31 → 5.90 | 1.09 → 4.00 |
  | pill edge, glass Card | 1.23 → 4.23 | 1.13 → 4.16 |
  | pill edge, light and dark glass Dialog | 1.17 → 3.57 | 1.14 → 4.29 |
  | header, sortable and plain, desktop table | 3.29 → 4.99 | 6.31 → 8.42 |
  | phone-card label | 4.03 → 5.43 | 8.36 → 10.54 |
  | placeholder at rest, hovered, focused | 4.62 → 5.60 | 4.55 → 6.02 |
  | placeholder on an invalid field's red-tinted fill | 4.11 → 4.88 | 4.10 → 5.43 |
  | error line on the page | 4.40 → 6.48 | 5.43 (unchanged) |
  | error line on a glass Card | 3.36 → 4.94 | 5.70 (unchanged) |
  | error line in a Popover, glass's page / atlas's paper | 3.13 → 4.61 / 3.16 → 4.65 | 5.70 / 5.86 |
  | error line in a light glass Dialog | 2.27 → 5.36 | 6.07 (unchanged) |
  | destructive Button words, primary and secondary, rest and hovered, page / Card / Dialog | 1.42 → 4.69 | 3.47 → 4.56 |
  | destructive Badge label | 4.69 → 6.91 | 6.09 (unchanged) |

  On the tinted ground the error line in a Card (4.08) and a Popover (3.78), and in
  Chromium the hovered primary words on a Card (4.13), stay under 4.5:1, as LANDING's
  finding 3 says. Hover and focus were engaged in every cell that claims them
  (`:hover`, `:focus-visible` and the well's rung read back), so the equal figures at
  rest, hovered and focused are real: the hover moves only the well's edge ink, and focus
  adds an outline (`control.css:208-232`). The invalid fill and the sortable header are
  cells the record does not have; both hold. Tables: `critic-r2/logs/table.*.txt`.
- **A site whose `--foreground` is a `color-mix()`, in WebKit 2311.** The cure adds no
  crash. With `--foreground` a mix, the edge draws (6.47 light, 4.19 dark) and the dark
  destructive words, the new two-level reader at rest, draw at 5.63 to 5.85, live and
  through a scheme turn. v11.3.0 and the cure crash the same seven of nine cells: every
  cell whose `--destructive` is also a mix crashes at load, on both; and a dark glass
  Button crashes the page when hovered, on both (N5). Chromium draws all nine on both.
- **B1.** Light takes its own share, 0.72, and the pill holds 3:1 on a light Card and in a
  light Dialog in both engines (table above). The seat's sweep shows WebKit's light Dialog
  over the tinted ground sets the share; Chromium would clear at 0.66.
- **B2.** The glass emphases' words are `--foreground` in light and the quiet arm's
  engaged ink in dark, through a private seam only the destructive tone sets. A site's own
  `--button-ink` rule still wins (the wedding's does, below).
- **B3.** A library build of the cure (`vite.config.ts`) and glass's own
  `scripts/verify-export-types.mjs`: `"terminal":"CLEAN"`, unpacked 3,351,397 B, equal to
  row 9's ratchet (`critic-r2/logs/verify-package.cure.txt`). The package ships `dist`
  and `MIGRATION.md` only, so the mix-crash row (`CHANGELOG.md`, the dock README) and the
  CHANGELOG lines move no packed byte, and `11.3.0` → `11.3.1` is the same length. The
  name ratchet counts `@theme` and `@utility` names only, so the two private properties
  do not move it, and `.text-muted-foreground-strong` is scanner output from a rostered
  theme colour (`--color-muted-foreground-strong`, `.published-roster:45`).
- **B4.** The CHANGELOG and SITES now say what each part draws in the red, the edge
  replaces the rim's two legs, and the figures are the measured ones.
- **B5.** No alias cycle; the header cells take the strong rung by a class.
  `_shared/class-names.ts` buckets both `text-muted-foreground` and
  `text-muted-foreground-strong` as text colour, so `cn` in `TableHead.vue` keeps the
  last one, and a column's `headerClass` colour still comes after it. The sort button
  inherits (`data-table/styles.css:285`).
- **The tree's missing `docs/` hides nothing the cure could break.** The tests that fail
  in the tree only for want of `docs/` read the motion and audit docs, the BK and BJ
  records and the easing addenda, none of which these rows touch; the gate register's
  roster has no contrast-computed row, and the G-CONTRAST-COMPUTED seat is unbound.
- **The unit suite and the types.** The whole suite on the cure, `vitest run
  --maxWorkers=2`: 3,298 pass, 31 fail, 5 expected to fail, of 3,334
  (`critic-r2/logs/unit.cure.full.txt`). `contrast-computed` passes 105 of 105 and
  `token-graph` 2 of 2. 30 of the 31 are the seat's list exactly (`docs/` and
  `dist-demo`); the 31st is `comment-ratio`'s committed arm, which runs `git ls-tree HEAD`
  and fails because this tree has no commit. That arm only checks that two censuses of HEAD
  agree, so the cure's comments cannot move it in CI. `vue-tsc --noEmit -p
  tsconfig.src.json`: clean.
- **Semver and laws.** No public name is added, renamed or removed, and no corner, size
  or clock moves. The theme turn goes through the root cross-fade; the cure adds no
  motion, so there is no Reduce Motion cell to read. The register lint finds nothing in
  LANDING, ROOT, CHANGELOG-11.3.1, SITES or the patch's added lines, and the `src`
  comments carry no ids.
- **The sites other than the wedding**, at the lines SITES names: value.js's delete
  Buttons are default-emphasis destructive (`PalettesPane.vue:200`, `:227`, the three
  admin panels) and it sets no `--button-ink`; keyframes.js's "Clear all" item is
  `text-destructive` and its confirm's button primary destructive
  (`MbabbMenu.vue:245`, `:311`); Home Assistant's `theme` script and `gate:theme-drift`
  exist as SITES says; atlas's plate table colours its `thead th` itself
  (`PlateTable.vue:549`, `:642`). Fourier's contrast pairs assert floors, which the darker
  red clears.

### Blocking

**B1. SITES.md's wedding paragraph says the Remove button's plate and words change, and
LANDING's finding 1 prices row 5 on the plate.** SITES: "The remove-reply confirm is a
light glass Dialog, though, where glass now sets its own red: its Remove button's plate
tints with glass's deeper red where it tinted with your rose, and its words draw your ink
where they drew the red. Your `--alert` reads about 3.9:1 as text on glass's Dialog plate,
so I'd let glass's red stand there; to keep yours, set `--destructive` on
`[data-slot="dialog-content"]` too." LANDING finding 1: "the wedding admin's remove-reply
confirm turns its rose `--alert` plate into glass's deeper red". At `refine`:

- The Remove button is `emphasis="primary" tone="destructive"` (`RemoveReply.vue:55`) in a
  `DialogContent` with glass's default surface (`DialogContent.vue:80`), so row 5's seat
  does sit on it. But the admin's own unlayered rules, after its
  `@import "@mkbabb/glass-ui/styles"` (`admin/style.css:5`), set that button's
  `--button-ink: var(--on-solid)` (`:188-190`) and `--glass-capsule-fill: var(--alert)`
  (`:192-193`) on the element itself. The plate is the admin's rose and the words its
  cream, on v11.3.0 and on the cure; they never drew the red. A loading Button gets no
  native `disabled` (`Button.vue:73-78`, `:108`), so the rule holds while it is busy.
- What does change is the button's 1 px edge. Glass draws it from `--destructive` at the
  perimeter share (`button/styles.css:73`, `:228-232`), and the admin sets
  `--destructive: var(--alert)` only on `:root` (`admin/style.css:69`, `:99`). Inside
  the light Dialog row 5's seat replaces it, so the edge turns from rose to glass's
  deeper red, a hairline on a rose plate.
- The confirm's error line is `.error { color: var(--alert) }` (`RemoveReply.vue:52`,
  `:67`), not `--destructive`. Glass's red cannot reach it, so "I'd let glass's red stand
  there" leaves the wedding thinking its 3.9:1 line is cured when it is not.
- The admin's other glass Dialog, the reply editor, has no invalid field, no red badge
  and no destructive Button (`ReplyEditor.vue`).

The fix is to the text. SITES should tell the wedding that the confirm's plate and words
stay its own; that only the Remove button's edge takes glass's red there, which setting
`--destructive` on `[data-slot="dialog-content"]` would keep rose; and that its error
line in a light glass Dialog reads `--alert` at about 3.9:1, which a darker `--alert`
there (or the line reading `--destructive`) would bring to 4.5:1. LANDING's finding 1
should give the wedding's cost as that hairline edge. Its Home Assistant and value.js
sentences hold (N1). The owner's choice on row 5 stands, on that footing.

### Notes

- **N1. Row 5 stays the owner's choice.** On the sites, with B1 corrected: value.js keeps
  its own red, because its `.glass-floating[role="dialog"]` rule sets `--destructive`
  unlayered on the same element (`demo/styles/shell.css:416-422`); Home Assistant's light
  glass Dialog sheets take the deeper red over its theme's red, which is generated from
  glass's tokens (`frontend/src/styles/tokens.css:23`), as SITES says; the wedding's
  confirm takes it on one hairline edge. VEHICLES rules a token, and this is a seat;
  round 1's N1 stands otherwise.
- **N2. The owner should see the two looks before the tag.** In light the pill's edge
  draws `--foreground` at 0.72, 1.5 times a checkbox's edge, and reads 6 to 7:1 against
  the track on a light page: the selected pill wears a near-black ring where it wore a lit
  rim. The destructive glass Button's words go from red to the page's ink over the red
  plate. Both are measured to the bar; neither has an image in the record.
- **N3. Two figures sit on their rounding edge.** The dark hovered destructive words read
  4.55 to 4.59 on the demo cascade's dark ground (both engines, and on a mixed
  `--foreground`), and the Popover's error line 4.61 on glass's page. "4.6:1 or more"
  holds by rounding; "4.5:1 or more" for the dark words would hold with no rounding. The
  seat's figures run higher because its page paints `--background` on the root, which is
  darker in dark than the demo cascade's ground; both are real grounds.
- **N4. The placeholder in a light glass Dialog lightens.** It read the Dialog's seated
  deep muted ink, 9.7:1; it now reads the field's own ink, 5.6:1. It holds, and the
  CHANGELOG's "where it drew the muted ink of the surface around the field" covers it.
- **N5. A WebKit 2311 crash the cure neither adds nor cures.** On a site whose
  `--foreground` is a `color-mix()`, hovering a dark glass Button crashes the page, on
  v11.3.0 and on the cure: `.dark .button:is(primary, secondary):hover` mixes
  `--glass-capsule-rest`, itself a mix, with the host's mix (`button/styles.css:312-324`).
  It is any tone's glass Button, not the destructive one alone. It belongs with the
  mix-crash lane's record and its note to the sites.
- **N6. The wedding's dark pill keeps its gold rim.** Its `:root.dark .segmented-indicator`
  draws a 1 px gold `outline` at offset −1 px (`admin/style.css:177-181`), which paints over
  glass's inset edge; only its light pill shows the edge.
- **N7. The Command field's placeholder I did not mount.** Its rule reads the same strong
  rung I read on the table header over the same ground (6.09 on glass's light page), which
  agrees with the seat's 6.37 to 6.43.
- **N8.** The invalid field's placeholder (4.88 light, 5.43 dark on the cure) is a cell
  worth adding to the record's table: an empty required field shows its placeholder on
  the red-tinted fill.

### What remains

- `trees/c1`, at v11.3.0 again (working tree equal to its index, `git -C` checked), with
  round 2's untracked readings-taken outputs in it: `dist` (5.4 MB, the cure's library
  build), `dist-cbase` and `dist-ccure` (756 KB each, the round-2 page), and the copies
  `crit.config.ts` and `tests-visual/crit/` (round 1's and round 2's harness). The
  permission check refused their removal at 06:31, by variable and then by literal path;
  it was not retried, and nothing is logged in `DELETED.tsv`. All are regenerable and
  safe to delete.
- `critic-r2/`: `builds.sh`, `cells.sh`, `pack.sh`, `suite.sh`, `probe.mjs`, `table.py`,
  `vite.c2.config.ts`, the harness, this round's text, and `logs/` (the probe JSON and
  text per state, engine and set, the tables, the pack and verify readings, the unit and
  type logs, `apply-checks.txt`, `tree.log`, `runs.log`). The `-r0` files are the first
  WebKit mix run (before the probe kept rest readings across a hover crash) and the
  first Popover run (the plate opened off screen); only the later runs are used above.
- No server or browser of this round is left running.

## Round 3

Critic seat, round 3, `claude-opus-5-5` (asserted from its own system identity), from 07:11
to 07:40 on 2026-12-16 (stamps from `date`, in `critic-r3/logs/runs.log`).

**Verdict: holds after fixes.** Round 3 changed no patch, and what it rewrote holds. The two
site sheets in the harness are byte for byte the wedding admin's and atlas's, the wedding
confirm in the harness follows the admin's own template, and the figures in SITES and
LANDING agree with the JSON behind them. The rows re-apply and stack on the dock's row and on
the 11.4.0 stack, and the unit subset and the types pass there. One item blocks, and it is
code: under Reduce Motion, a held press on a destructive glass Button drops its words under
4.5:1 in dark, in both engines, on the page, a Card and a Dialog, and the record has no
Reduce Motion reading of the Button.

### What I read

- The brief, VEHICLES §2.5, §4 and §7; rounds 1 and 2 of this file; LANDING.md, ROOT.md,
  CHANGELOG-11.3.1.md and SITES.md whole; every row patch and `cure.patch` whole.
- Glass at v11.3.0 by `git show`: `light-dark.css` §-1b, `dark-arm.css:1-50`,
  `scheme-motion.css` §-1, `button/styles.css:80-130`, `:186-200` and `:270-470`,
  `surface-axis.css:100-185`, `ladder.css:200-218`, `control-surfaces.css:60-100`,
  `utilities/components.css:55-85`, `feedback-tone.css` and `Toast.vue:140-175`,
  `drag.css:70-90`, `surfaces.css:50-80`, `useGlobalDark.ts`'s toggle; every `--destructive`
  reader, every placeholder rule and every `.segmented-indicator` rule in `src`.
- The mix-crash row at its file time, 03:18:52, 4,411 B, sha256 `c99cdaeb…` (unchanged).
  The 11.4.0 stack's patches and the current `cure.patch` of shape-1140 (07:15:18),
  hint-strip-1140 (05:58:44), latch-1140 (06:57:56) and glide-1140 (07:25:30).
- The sites, read only. The wedding at `refine` (`c7fa8a1`): `admin/style.css`,
  `RemoveReply.vue`, `PersonLine.vue`, `MessageCard.vue`, its destructive parts and its glass
  pin. atlas at `567a772`: `color.css:279-399`, `elevation.css`, `PlateTable.vue`; and its
  newer `u/o95-c-atlas` (`ea06af4`, 22:57 on 15 December) against it. value.js, keyframes.js,
  fourier and daraksha at origin/master, gaggle and Home Assistant at HEAD: every
  destructive Button by emphasis, every `.input-pill` and `.input-bar-field`, and each glass pin.
- The seat's round-3 harness (its wedding mode), its wedding and atlas JSON, its run log
  from 06:34, and the file lists in its pack JSON.

### What I ran

- **The tree.** `trees/c1`, round 1's, reused. Its worktree equalled its index, and its
  `src`, `tests`, `tests-visual` and `scripts` tree hashes equal v11.3.0's
  (`critic-r3/logs/tree.log`). Every git command ran as `git -C` on the checked path.
- **The apply checks** (`critic-r3/apply-checks.sh`). Each row applies alone. Rows 1 to 9
  give `cure.patch` byte for byte: 14 files, +181 −39. On the mix-crash row, `--check` and
  then `--3way` pass with no unmerged entry, and the index then went back to the base tree.
- **The 11.4.0 stack** (`critic-r3/stack-check.sh`), on a scratch index file, with no
  worktree file touched. The stack is v11.3.0, rows-1140, BM-3 without
  `carousel/styles.css`, BM-5, BM-6 and the mix-crash row. On it `cure.patch` passes
  `--check` and `--3way`. The four 11.4.0 lanes' patches each pass `--check` over that stack
  with the colour rows and without them.
- **The unit subset**, heavy, `--maxWorkers=2`, on the mix-crash row with the cure, with
  vitest's cache kept in the tree (`critic-r3/unit.sh`): `tests/styles/` and the button,
  command, dialog, field, input, textarea, number-field, labeled, data-table, table, tabs,
  segmented, badge, toast, alert and select tests. 84 files: 790 pass, 2 expected to fail,
  and 1 fails, `dissolve.test.ts`, which reads a `docs/` record the tree leaves out.
  `contrast-computed` and `token-graph` pass. `vue-tsc --noEmit -p tsconfig.src.json`
  (`--light`): clean.
- **The pixel runs.** My own probe (`critic-r3/press.mjs`) read round 2's critic builds:
  `dist-cbase` (v11.3.0 with the mix-crash row) and `dist-ccure` (with `cure.patch`, the same
  bytes as today's). Each context set `reducedMotion: "reduce"`, and each Button was read at
  rest, hovered (fine) and held down. The cells were the page and a Card, on glass's page
  and atlas's paper, light and dark, and an open light and dark Dialog, at fine 1280 and
  coarse 390. Three runs, one at a time:
  - WebKit 26.5 under `--exclusive webkit`.
  - A WebKit re-run of the Dialog cells, also exclusive. In the first run my probe sent
    Escape after a release, which closed the Dialog. Only the re-run's Dialog readings are
    used.
  - Chromium 149 in the browser pool, with `critic-r3/look.mjs`'s crops.

  One browser a run, a new context a cell, both closed in `finally`, and each `vite preview`
  stopped by its script's trap. No run was refused or stopped.

### Held

- **The rows, the stacks and the bytes**, as above. The pack's top-level files are
  `LICENSE`, `MIGRATION.md`, `README.md` and `package.json`. It holds no `CHANGELOG.md` and
  no component README (`logs/lib.cure.pack.json`), so neither the dock's row nor the
  CHANGELOG lines moves a packed byte, and row 9's 3351397 stands with the dock's row. Row 9
  has the repository's rebind form and author.
- **Round 3's root: the sites drawn with their own sheets.**
  - `tools/harness/wedding-admin.css` after its two-line header is `admin/style.css` at
    `refine` from line 54 to its end, byte for byte.
  - `atlas-sheet.css` after its header is `color.css:279-399` followed by `elevation.css`
    at `567a772`, byte for byte.
  - The harness's confirm follows `RemoveReply.vue`'s template and scoped rules.
- **The wedding paragraph.**
  - The admin's unlayered `.button[data-emphasis="primary"]:not(…)` rule (0-3-0) sets the
    Remove button's `--button-ink` and `--glass-capsule-fill`, and `--destructive:
    var(--alert)` sits on `:root`.
  - The admin's only destructive Buttons are the confirm's primary, whose ink it sets, and
    the reply card's quiet one, so row 8 does not reach the wedding's words.
  - The message card is a glass `Card`, and `ladder.css:205-215` seats `--on-glass-muted`
    on the card element. That beats the admin's root value, so the number field's
    placeholder does not change.
  - The RSVP form has no placeholders.
  - The JSON gives the confirm's error line at 6.62 and 6.68 in light and 7.00 to 7.07 in
    dark, and the words at 7.83 at rest and 6.05 hovered in light, on both states, as SITES
    says.
- **The atlas paragraph.**
  - `PlateTable.vue` is a glass DataTable. Its scoped, unlayered `thead th` rule outranks
    the utility, as finding 4 says.
  - On atlas's paper the hovered destructive words read 4.99 or more, against SITES's
    "4.9:1 or more".
  - `u/o95-c-atlas` does not contain `567a772` and changes neither colour sheet nor
    `PlateTable.vue`, so the paragraph holds on either line.
- **The census behind SITES.**
  - Secondary and primary destructive Buttons appear in value.js (default emphasis, in the
    palette panes and the admin panels), keyframes.js (primary) and fourier (primary), and
    SITES tells each of them. Home Assistant, daraksha, gaggle and atlas draw none.
  - The glass pins are as SITES states them.
  - Glass's only placeholders that are components are `.field-control`'s and the Command
    input's. `.input-pill` and `.input-bar-field` are recipes with no glass component: the
    dock's search seats its own ink, and value.js's `.input-bar-field` reads its own
    certified muted ink.
- **The other readers of the red.**
  - The destructive Toast's body is `--foreground`, its description at 90%, over an 18%
    tint, which the darker red darkens a little. That is no text risk.
  - My card crop draws the error line in `#ad0d13`, where v11.3.0 drew `#d82323`.
- **The light gates.** Glass's scheme is the `.dark` class alone (`scheme-motion.css` §-1
  pins `:root` to `color-scheme: light`). The `:not(.dark *)` gates in rows 1, 5 and 8
  follow the v11.3.0 seats beside them. At a scheme turn the share steps along with every
  other scheme token, so no new instant change is added.
- **The header utility.** It ships in `styles/components.css` beside TableHead's own
  `text-muted-foreground`, and the per-component sheets carry neither, so it adds no
  dependency.
- **Writing.** The register lint finds nothing in LANDING, SITES, CHANGELOG-11.3.1, ROOT,
  this file or the patch's added lines. No id sits in a `src` comment, and the test
  comment's "§8" names that file's own section.

### Blocking

**B1. Under Reduce Motion a held press drops the destructive glass Button's words under
4.5:1, and the record has no Reduce Motion reading of the Button.** Under `prefers-reduced-motion: reduce`,
the glass arms show a press as a fill step past the hover, in place of the squish
(`button/styles.css:410-455` at v11.3.0). In light the plate takes two more veil rungs; in
dark it lifts 16% toward `--foreground`, twice the hover's 8%. Row 8's words do not step
with it. On a coarse pointer, which has no hover, this press is the only engaged state. The
press readings, v11.3.0 → cure, the range over every cell where `:active` engaged
(`critic-r3/logs/table.press.*.md`):

| ground | Chromium | WebKit |
|---|---|---|
| dark: page, Card and Dialog, fine and coarse, glass's page and atlas's paper | 2.80–3.24 → **3.67–4.25** | 2.82–3.13 → **3.70–4.11** |
| light: a glass Card | 1.25–1.38 → **4.09**–4.57 (the primary 4.09–4.15) | 1.38–1.57 → 4.57–5.27 |
| light: the page and a Dialog | 1.62–2.38 → 5.50–7.48 | 1.63–2.24 → 5.49–7.03 |

The same runs read rest and hover as round 2 did: the lowest light words 4.69 (hovered, a
Card, Chromium), the lowest dark 4.59 (hovered, the page). Round 2 wrote that the cure adds
no motion, so there was no Reduce Motion cell to read. But this press is the motion's
Reduce Motion form, and the row's words sit on its paint. The cure raises every cell, and
the outward text, "at rest and hovered", is true. VEHICLES' form for G-6 is a text reader
that holds 4.5:1 on every glass ground, and the held plate is one.

The fix, either of:

- **Cure dark at its root.** The glass arms' words step on the Reduce Motion press, as the
  quiet arm's words already step on its press (`:345-351`), one mix deep. Arithmetic on the
  drawn press plates reproduces the 30% readings to 0.01. On the lowest plate (`#68493e`),
  a 60% share toward `--foreground` reads 4.73 and a 50% share 4.35. Read the share by
  pixels before it lands. `color` is in the Button's transition list, so the step tweens on
  the release clock. In light the words are already `--foreground`, so the primary on a
  glass Card, 4.09 to 4.15 in Chromium, needs a shallower press step for the destructive
  plate. That belongs with finding 7's lighter plate, and LANDING gives it these figures.
- **Or the owner rules the held press out of 11.3.1** by name, and LANDING carries these
  readings as a finding.

### Notes

- **N1. The look, for the owner (round 2's N2).** Crops now exist in `critic-r3/look/`:
  the pill on the page and in a Card, and the destructive Buttons in a Card, light and
  dark, v11.3.0 and cure, in Chromium. In light the selected pill wears a near-black 1 px
  ring in the ink of glass's light focus ring (`--focus-ring-color: hsl(24 10% 10%)`), so a
  selected pill may be taken for a focused one. The destructive glass Buttons' words go
  from red to the page's ink on a dusky red plate.
- **N2.** "4.7:1 or more" in light (CHANGELOG, SITES) rests on 4.69: a hovered primary on a
  Card over the demo cascade, in round 2's Chromium run and in mine. "4.6:1 or more" holds
  with no rounding, as round 2's N3 found for dark.
- **N3.** SITES tells atlas its pill reads "4.4:1 or more in dark". That rests on 4.38 (the
  page and a Card, Chromium), and a pill in atlas's Dialog reads 4.17. "4.1:1 or more" is
  exact.
- **N4.** On atlas's data-plate tint, outside a card, a hovered destructive Button's words
  read 4.32 to 4.33 (`cells.cure.atlas.*.json`, `page.buttonPrimaryHover`). Neither LANDING
  nor SITES states it. SITES's advice (paper or a Dialog) stands, and the figure belongs in
  finding 7.
- **N5.** Row 5's firm-plate arm still has no reading (round 1's and round 2's N1). The
  plate's own comment holds every line on it at 4.5:1 over a black page on the highlighted
  row, which reasons the seat. The cell that would witness it is a destructive menu item at
  390 px, as keyframes.js draws one.
- **N6.** Vitest's default cache is `node_modules/.vite/vitest`, which in a lane tree is
  the main checkout's, through the symlink. Its `results.json` there was rewritten at
  07:35:22, after my run, by a run of another seat. My unit run kept its cache in the tree,
  and a later run in any lane tree can do the same.
- **N7.** In each coarse context, the first press (the page's primary) did not engage
  `:active`. Those four cells a run read rest, and the ranges above leave them out.

### What remains

- `trees/c1`, back at v11.3.0: its worktree equals its index, and the hashes above are
  equal again. It holds round 1's and round 2's untracked outputs as round 2 listed them.
  It also holds mine, `c3-vitest.config.ts` and `.cache/vitest-c3` (12 KB, readings taken).
  The permission check refused their removal at 07:37. It was not retried, and nothing is
  logged in `DELETED.tsv`.
- My scratch copies of the two sites' sheets and the diffs (120 KB, in the session
  scratchpad) are removed and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `critic-r3/` holds `apply-checks.sh`, `stack-check.sh`, `unit.sh`, `cells.sh`,
  `cells2.sh`, `press.mjs`, `look.mjs`, `table.py`, `look/` (12 PNG crops) and `logs/`.
- No server or browser of this round is left running.
