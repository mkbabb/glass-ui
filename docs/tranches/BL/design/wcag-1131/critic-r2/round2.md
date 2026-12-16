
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
