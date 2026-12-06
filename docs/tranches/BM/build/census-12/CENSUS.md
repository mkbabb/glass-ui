# 12.0.0 removals census

Build seat of `bl-1200-census.js` (lane B24), `claude-opus-5-5`, asserted from its own system identity. Round 1 was written 2026-12-05 from 03:47 EST; round 2, which cures the round-1 critique's seven blocking items, from 23:27 the same day; round 3, which cures the round-2 critique's three, from 00:26 on 2026-12-06, by this Mac's clock. Read-only: no source, branch or consumer was changed, and nothing was staged.

**Base.** release/11.2.0 at `24cb192d1` (2026-12-05 23:33, the rc.5 bundle ratchet), read with `git log` in `~/Programming/.glass-release-1120`. It is two commits past round 2's `3c9481d29`: `f13257fad` (rc.5's version and CHANGELOG entry) and `24cb192d1` (the ratchet), touching `.bundle-ratchet`, `CHANGELOG.md`, `package.json` (the version line) and `package-lock.json`. No `src` line moved, so every definition line of round 2 stands (round 2's own move from round 1: the cut cap's `run.css:760-780` to `:765-785`). The base was taken by `git archive` (`docs/` left out) into `trees/r3-24cb192d1`, made its own git root, `node_modules` a link to the main checkout, and its readings taken. The permission system refused the `rm -rf` of it once they were, as it had refused the critic's of the three critic trees (`trees/c1-544f552aa`, `trees/c2-24cb192d1`, `trees/c2-fourier-f62g`), so all four are still on disk (28 MB, 28 MB, 28 MB and 60 KB) and no deletion line is logged for them; the orchestrator deletes and logs them. 11.3.0's dock carrier, the line 12.0.0's dock deletions land on, is read on `bl/dock/wi8` at `eeda4cc64` with `git show` and `git grep`.

**Sites and refs read.** Each repo was read with `git -C <repo> grep`, `git log` and `git ls-tree` at the pinned sha below, never checked out. Each site's newest ref is read (by commit time), with the refs round 1 read beside it so its citations still resolve. `origin/master` is read where it is recent (value.js, keyframes.js, fourier, daraksha, dns-analysis). The `origin/master` of atlas (2026-07-16), the sci dashboards (2026-09-23), Home Assistant (2026-07-05), gaggle (2026-05-03) and speedtest (2026-06-12), and slides' `origin/main` (2026-06-11), are months behind their live lines and were not read. Atlas's `~/Programming/.u-build/lv-atlas` checkout is absent; its branch `u/lv-atlas` is read instead. `~/Programming/gregg` has no commit and was not read. Round 3 adds the sci dashboards' `u/o68-mapdata-sci` and `u/o68-figs-sci` and the wedding repo's `text-1205`; the wedding repo's `refine` moved to `05e3c16` at 00:33 while round 3 read it, and is read there. The pin column is the `@mkbabb/glass-ui` range in the ref's first `package.json`. RULINGS-6 and the other dock rulings are read on glass's `bl/dock/wi8` (`eeda4cc64`) with `git show`.

| site | repo | ref | sha | commit time | glass pin |
| --- | --- | --- | --- | --- | --- |
| glass | `trees/r3-24cb192d1` | release/11.2.0 | `24cb192d1` | 2026-12-05 23:33 | itself |
| atlas | `~/Programming/atlas` | `u/o65-maps-atlas` | `3c13a9b` | 2026-12-05 04:19 | ^11.2.0-rc.3 |
| atlas | `~/Programming/atlas` | `u/o68-figs-atlas` | `a9e1fae` | 2026-12-05 03:51 | ^11.2.0-rc.3 |
| atlas | `~/Programming/atlas` | `u/rc4-atlas` | `d9981d0` | 2026-12-05 01:45 | ^11.2.0-rc.4 |
| atlas | `~/Programming/atlas` | `u/lv-atlas` | `d581ebb` | 2026-12-02 12:19 | ^10.1.0 |
| sci | `~/Programming/sci-report` | `u/p3-sci` | `721490b7` | 2026-12-05 04:31 | 10.1.0 |
| sci | `~/Programming/sci-report` | `u/o68-int1-sci` | `cd0fce63` | 2026-12-05 04:20 | 11.2.0-rc.3 |
| sci | `~/Programming/sci-report` | `u/o68-mapdata-sci` | `a6169c7c` | 2026-12-05 04:30 | 11.2.0-rc.3 |
| sci | `~/Programming/sci-report` | `u/o68-figs-sci` | `718a53da` | 2026-12-05 04:15 | 11.2.0-rc.3 |
| hassio | `~/Programming/hassio-config` | `apx/home-away-r5` | `afdf4215f` | 2026-12-05 04:25 | 11.1.4 |
| hassio | `~/Programming/hassio-config` | `master` | `9f8ab52e8` | 2026-12-05 03:19 | 11.1.4 |
| hassio | `~/Programming/hassio-config` | `apx/ui-r16` | `a67ecc175` | 2026-12-05 03:51 | 11.1.4 |
| valuejs | `~/Programming/value.js` | `origin/master` | `b447e4304` | 2026-11-29 19:10 | 11.1.0 |
| valuejs | `~/Programming/value.js` | `val-431` | `8d68b2a4f` | 2026-12-04 21:34 | 11.1.0 |
| keyframes | `~/Programming/keyframes.js` | `origin/master` | `fae4b7c4` | 2026-12-04 12:34 | 11.1.0 |
| keyframes | `~/Programming/keyframes.js` | `kf662` | `d1265c38` | 2026-12-04 21:23 | 11.1.0 |
| fourier | `~/Programming/fourier-analysis` | `origin/master` | `8fa4188` | 2026-11-28 21:25 | 11.1.0 |
| fourier | `~/Programming/fourier-analysis` | `f62g` | `fdee343` | 2026-12-04 12:27 | 11.1.4 |
| daraksha | `~/Programming/daraksha` | `origin/master` | `2ae018b` | 2026-12-01 12:22 | 11.0.2 |
| daraksha | `~/Programming/daraksha` | `ship-1204` | `a4f41b2` | 2026-12-05 01:12 | 11.1.4 |
| gaggle | `~/Programming/gaggle` | `site-r-w6` | `b4ebd351` | 2026-12-05 02:44 | 11.1.4 |
| gaggle | `~/Programming/gaggle` | `tranche-c` | `14aa26a2` | 2026-12-04 23:39 | 11.0.0 |
| slides | `~/Programming/slides` | `npig` | `3cec2cb` | 2026-11-09 13:04 | 10.1.4 |
| invitation (`src/`) and tracker (`admin/`) | `~/Programming/wedding` | `text-1205` | `a8d8b1e` | 2026-12-06 00:08 | 11.1.3 |
| invitation (`src/`) and tracker (`admin/`) | `~/Programming/wedding` | `refine` | `05e3c16` | 2026-12-06 00:33 | 11.1.3 |
| invitation (`src/`) and tracker (`admin/`) | `~/Programming/wedding` | `master` | `5f77d43` | 2026-12-02 03:19 | none |
| speedtest | `~/Programming/speedtest` | `glass-10.1` | `4af04ba0` | 2026-11-15 17:17 | 11.0.1 |
| dns | `~/Programming/dns-analysis` | `origin/master` | `da6ed10` | 2026-11-24 10:42 | none |

**Method** (`tools/`; every pass ran under `guarded --light`, and `gen.mjs` writes this file from `notes.mjs` while the tree exists, since section 13 reads it):
- `run.mjs`: per ref, one `git grep -P` with every key of `keys.mjs` over code files (`*.vue`, `*.ts`, `*.js`, `*.css`, `*.html` and kin; `dist/`, `node_modules`, `docs/` and `.claude/` left out), a context grep for the keys that need one, and the whole text of every file that imports `@mkbabb/glass-ui` or holds a parsed component's tag, read with `git grep -n -e "^"` (round 1 used `cat-file`; round 2 keeps to grep, log, show and ls-tree on the sites). From those files it reads the named imports and each tag's attributes. A tag counts as glass's only where the file imports the component from glass. Outputs: `readings/hits.tsv` (key lines), `readings/props.tsv` (tag attributes), `readings/imports.tsv` (every glass import), `readings/refs.tsv`.
- `tags.mjs` (round 2): every tag of a named component at each site's newest ref, one line per mount with all its attributes, `h()` mounts included. Round 3's `r3/tags.mjs` replaces its readings.
- `r3/tags.mjs` (round 3): every mount of 26 components at every ref, in every form: literal tags (a tag whose name ends its line included), `<component :is>` tags, `h()` mounts (wrapped ones, `h(C(Chip), …)`, included), the component imported through a `dist/` path or one relative re-export, and each bound attribute's identifier resolved to the line that declares it (`readings/tags-<Component>.tsv`).
- `r3/props.mjs` (round 3): from those, every mount that passes a removed or changed prop in any form (`readings/r3-props.tsv`).
- `r3/expand-t.mjs` (round 3): can a site read `--dock-expand-t` where it read `--dock-morph-t`, on 11.2.0's rules and on 11.3.0's carrier; one headless browser per run, its context and the browser closed in `finally`; Chromium 149 under `guarded`, Playwright WebKit 26.5 under `guarded --exclusive webkit` (`readings/r3-expand-t-chromium.txt`, `readings/r3-expand-t-webkit.txt`).
- `dockprops.mjs` (round 2): every dock custom property glass declares or reads as a knob, against every site line that names it (`readings/dockprops.tsv`).
- `r2/fourier-pkg.sh` and `r2/fourier-witness.mjs` (round 2): the FourierField maths witness (`readings/fourier-witness.txt`).
- `r2/elide.mjs` (round 2): the readings quote source verbatim, and three quoted phrases that trip the register lint (two glass comments, one speedtest comment) are replaced by `[…]` (`readings/hits.tsv:678`, `:1085`, `:11748` in round 3's readings), so every file in the record passes it.
- `surface.mjs`: every runtime name each of the 64 JS entries publishes, read through the TypeScript checker on the tree (no build): `readings/surface.tsv`.
- `p6.mjs`: each published runtime name joined to its site imports, its demo files and its other `src` files: `readings/p6.tsv`.
- Home Assistant's `www/glass/` bundles and value.js's `bench/paired/sheets/` and `bench/corpus/` hold built copies of glass's CSS and JS. They are counted apart and are not readers.
- A line is quoted once per site, with the refs that carry it in brackets. A line that differs between refs (moved or changed) is quoted per ref.

**Round 2, the critique's seven items and where each is cured** (`critique.md`):
1. Z-12, W-I.8's own 12.0.0 row: section 2b (`--dock-morph-t` and its successor, every DockControl a `.plate`, the lingering press-opened dock, the `beside` slot), each with its MIGRATION row.
2. Z-20 and Z-21: section 7b takes every row of every wave the two rows name, with the base's state and the site lines, and counts the lines that paint through the overridden `rounded-lg` and shadow scales (W-C.4's row).
3. RULINGS-6's 12.0.0 row, read on the wi8 branch: section 2c (the two defaults, `shape`, `fitCurve`, the types, the unused custom properties, the four output names), DockControl's `type` in section 2, and R-339 ruled again in section 2.
4. HandMark: section 4 now carries W-B.16's renames and deletions (`color` to `--mark-ink`, `weight` to `--mark-weight`, `trigger`, `seed` and `play()` deleted) with the mounts that pass them.
5. The FourierField maths table: section 1 gives the package call that equals glass's (`chainAt(…, { order: "frequency" })`, `harmonics = floor(N / 2)`) with a witness at t = 0.37 and 3 terms.
6. DockControl's `asChild` against Z-22's link verb: section 2 surfaces the conflict and gives both forms.
7. The four keep-or-strike proposals: `--spring-press` is kept on glass's own 21 readers (section 9); `as` and `asChild` take item 6's forms (section 2); `./sidebar` (section 11) and MetricStack (section 12) are written as the ruled removals, with the keep as the conditional.

**Round 3, the round-2 critique's three items and where each is cured** (`critique.md`):
1. The `--dock-morph-t` row and the output-width row (section 2b, and section 2c's four output names). Their cause: the rows were written from 11.2.0's derivation, not from the carrier 12.0.0's deletion lands on. 12.0.0 follows 11.3.0, whose carrier writes `--dock-expand-t` on the dock's root `style` as a number at mount, on every frame of a travel and at each rest, and has no size scale. `r3/expand-t.mjs` reads it in both engines: on 11.2.0's rules a script reads `""` and a computed read gives NaN through a fold (the critic's finding, repeated); on 11.3.0's carrier both reads give the number; registered as `<number>`, a computed read gives it on 11.2.0's rules too. The rows now say so, and give each site's change: daraksha reads the token in one line; atlas deletes its size-scale product, which 11.3.0's carrier never enters, and keeps its plate's rest with two constants; gaggle's fold rule reads `calc(1 - var(--dock-expand-t))`, witnessed to give the same opacity as today in every state; the two widths come from the dock's own box.
2. The five sites. `r3/tags.mjs` and `r3/props.mjs` read every mount of the rows' components in every form at every ref. They add the sci dashboards' three `keep-dock-open` lines at three refs, keyframes.js's computed `side`, daraksha's `v-bind` `scroll`, Home Assistant's `h()` Chip `mode`, fourier's six horizontal `LabeledSwitch` rows (`ExportModal.vue:107-112`) and Home Assistant's witness board, which renders `LabeledSwitch` in both layouts. They also name gaggle's eleven sheets that pass `"right"` where the row said "gaggle's sheets", and atlas's `EntityDetail.vue` at its newest line (`:765`). Every other mount the pass reads is already in its row, or passes a value the row leaves alone (the sheets that pass `bottom`, the docks that set today's defaults explicitly, CommandDialog's `update:open` listeners, which keep receiving one event).
3. `.ios` and `[data-control-target]` (section 7b's W-C.4 and W-E.2). keyframes.js writes `ios` on `<html>` (`demo/utils/iosTextEntry.ts:16`, called at `demo/components/instrument/shell/EditorShell.vue:126`), the only site that writes the class, so the row keeps glass's four-selector rule in keyframes.js's own sheet. The `[data-control-target]` row is in MIGRATION.md, with fourier's coarse block in `NotFoundCard.vue:126-130` and its Like button read on the candidate.

The round-2 notes are taken: `resolveTokenColor` moves to `./color` and the `resolveCanvasColor` row names that entry; `stepField`'s unexport gives way to W-C.5's row; R-339 is written as struck at nine; `[data-reserve]` is held out of the published section; the invitation's newest lines; the aurora config's spread; a second form for the dock's prop types; and the small counts.

The round-1 critique's notes are taken too: the conditional reserve row, the focus ring's colour and offset, value.js's ring colour, Home Assistant's `h()` SegmentedTabs, `motion`'s host writes, the aurora as conditional, the deck's `[data-reveal]` hooks, `VAPORIZE_CONSTANTS`, the warp knobs, the dock padding knob, the earlier majors, Z-2's O-211 close, the stale `origin/master`s, fourier's `FullscreenViewer`, the loupe's class and the press transition.

## 0. Every name, and the sites that read it

The third column lists a site where at least one ref carries a line matching the name's key, comments and same-named site code included; the sections separate glass's names from a site's own. The fourth column is the sites whose code changes for the MIGRATION row.

| name | row | sites with a matching line | sites that change a line |
| --- | --- | --- | --- |
| useSpringMount | BM-9 | Home Assistant, keyframes.js | none |
| useSelectionIndicator | BM-9 | none | none |
| useTabDragMorph | BM-9 | none | none (not public) |
| The SegmentedTabs drag (BM-9's `:draggable`) | BM-9 | none | Home Assistant (one import); eight sites lose the drag with no line to change |
| The CTA seat: useDockCtaReceive, useLiquidReveal, cta-seat.css | BM-9 | speedtest | none |
| ./fourier-math and the fourier-field barrel's maths names | BM-9 | fourier | none |
| DockLayerGroup's switcher and `show-switcher` | BM-9 | Home Assistant, value.js, daraksha | value.js, daraksha, Home Assistant |
| --ease-cartoon-punch (Z-16) | BM-9 | value.js, keyframes.js | value.js, keyframes.js |
| The Slider's `loupe` (Z-2) | Z-2 | none | none |
| useScrollChrome and velocityGate (BM-9's changed bar; Z-27) | BM-9 | atlas, Home Assistant | none |
| DockBackgroundToggle, its props `paused`, `pauseLabel`, `playLabel` and its emit `update:paused` | Z-15 | speedtest | none |
| useDockSearch, its types, and its scroll options | Z-15 | gaggle | none |
| The `#search` slot and its field | Z-15 | atlas, Home Assistant, gaggle, invitation and tracker, dns-analysis | gaggle, Home Assistant |
| useDockContext, provideDockContext, DOCK_CONTEXT_KEY as exports | Z-15 | keyframes.js | none |
| DockControl's `as` and `asChild` | Z-15 | atlas, fourier, invitation and tracker | atlas, fourier, invitation (form A or B) |
| DockControl's `type` (RULINGS-6) | RULINGS-6 | value.js | none |
| DockSeparator's `anchor` | Z-15 | none | none |
| Z-15's additions: the collapsed summary's `aspect-ratio`, and R-339's prop count | Z-15 | read in prose | none (R-339 struck at nine, with `pinned` its reason) |
| The exposed `graspHeld` | Z-15 | keyframes.js | keyframes.js (a test) |
| Popover's `keepDockOpen` | Z-15 | sci dashboards, fourier, daraksha, gaggle | sci dashboards, fourier, daraksha, gaggle |
| The dock tokens RULINGS-6 defers to 12.0.0 | Z-15 | atlas, Home Assistant, value.js, fourier, daraksha, slides | atlas, Home Assistant, value.js, daraksha, slides |
| --dock-morph-t and its successor --dock-expand-t (Z-12) | Z-12 | atlas, daraksha, gaggle | atlas, daraksha, gaggle (read from 11.3.0's root write) |
| Every DockControl a `.plate` (Z-12) | Z-12 | Home Assistant, value.js, keyframes.js, daraksha, gaggle, slides | gaggle; daraksha, value.js, the invitation, speedtest and slides read on the candidate |
| A press-opened dock lingers when focus leaves (Z-12) | Z-12 | atlas, fourier, daraksha, gaggle, invitation and tracker | none (six docks read on the candidate) |
| The `beside` slot (Z-12, additive) | Z-12 | read in prose | none (additive) |
| The defaults of `collapse` and `fitContent` (RULINGS-6) | RULINGS-6 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, fourier, daraksha, gaggle, slides, invitation and tracker, speedtest, dns-analysis | daraksha; atlas, slides, speedtest, keyframes.js if they keep today's width |
| `shape`'s two unused values and `shape.css` (RULINGS-6) | RULINGS-6 | atlas, sci dashboards, fourier, gaggle, invitation and tracker, speedtest | fourier; `shape="pill"` deletable at seven sites |
| `fitCurve` (RULINGS-6, question 5) | RULINGS-6 | none | none (not public) |
| The dock's exported types (RULINGS-6's "14 unused types") | RULINGS-6 | read in prose | keyframes.js (a test) |
| The dock's custom properties no site names (RULINGS-6's "about 104") | RULINGS-6 | read in prose | none |
| The four output names (RULINGS-6, RU-35) | RULINGS-6 | atlas, fourier, daraksha | atlas (deletes), daraksha (reads the dock's box) |
| The gliding mark, the seat's material, whole seats on a vertical run (RULINGS-6) | RULINGS-6 | read in prose | none (behaviour) |
| --focus-ring-shadow, --shadow-focus-ring and the `shadow-focus-ring` utility | Z-10 | value.js, keyframes.js, fourier, daraksha, gaggle, speedtest | value.js, keyframes.js, gaggle |
| --dock-ring and --dock-ring-color | Z-10 | Home Assistant, value.js, fourier, daraksha | value.js, daraksha |
| HandMark, `./handmark`, its pen and its tokens | Z-11 | atlas, sci dashboards, value.js, speedtest | atlas, sci dashboards (tag, `trigger`, `color`) |
| `./styles.css` (`dist/component-styles.css`) | Z-8 | value.js | value.js |
| `./styles` becomes the foundation only | Z-8 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, fourier, daraksha, gaggle, slides, invitation and tracker, speedtest | every site that imports `./styles` (eleven) |
| Tailwind `@source` lines over glass's `dist` | Z-8 | Home Assistant, gaggle, slides, invitation and tracker | Home Assistant, gaggle, slides, tracker |
| Stylesheets imported by `dist/` path | Z-8 | Home Assistant, invitation and tracker | Home Assistant, invitation |
| deriveAurora, paletteToCssGradient, resolveRenderMode | Z-8 | atlas, value.js, speedtest | value.js, speedtest |
| [data-reserve] | Z-14 | value.js | none (conditional on M-23) |
| data-reveal becomes data-glass-reveal (Z-19) | Z-19 | atlas, fourier, slides | fourier |
| vReveal (W-L.6's wire or delete) | Z-19 | slides | none |
| DialogContent's `scroll` (Z-19) | Z-19 | value.js, keyframes.js, fourier, daraksha, gaggle, invitation and tracker | value.js, keyframes.js, fourier, daraksha, gaggle, tracker |
| --z-fullscreen and useModalShortcutBarrier (Z-19) | Z-19 | atlas, fourier | none (atlas's fallback holds) |
| The material tokens Z-18 removes | Z-18 | atlas, Home Assistant, value.js, keyframes.js, daraksha, gaggle, slides, invitation and tracker, speedtest | atlas, Home Assistant, value.js, daraksha, gaggle, slides, tracker, invitation |
| GlassDock's `backgroundCanvas` and `backdropMode` (Z-18) | Z-18 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, daraksha, gaggle, invitation and tracker | value.js; `backdropMode` waits on D3's route |
| --radius and controlSizeClass (Z-20, W-C.4) | Z-20 | atlas, Home Assistant, value.js, fourier, slides, invitation and tracker, dns-analysis | fourier |
| Chip's `mode` becomes booleans (Z-21) | Z-21 | value.js, gaggle, speedtest | value.js, gaggle (`tranche-c`), speedtest, Home Assistant (a board's `h()` mount) |
| --radius-panel and --radius-strip (Z-21) | Z-21 | atlas, sci dashboards, Home Assistant, value.js, keyframes.js, fourier, slides | atlas, Home Assistant, value.js, keyframes.js, fourier |
| Command's `open`, `defaultOpen` and `update:open` (Z-21) | Z-21 | fourier | fourier |
| Sheet's `side` takes `start` and `end` (Z-21) | Z-21 | atlas, value.js, keyframes.js, daraksha, gaggle, speedtest, dns-analysis | atlas, value.js, keyframes.js (a computed), daraksha, gaggle, speedtest |
| W-E.7: pads, gaps, one coarse type model (Z-21) | Z-21 | Home Assistant, value.js, keyframes.js, fourier, daraksha | Home Assistant, value.js, keyframes.js, fourier, daraksha |
| W-E.9: SegmentedTabs and LabeledField lay out by their own box (Z-21) | Z-21 | value.js, keyframes.js, speedtest | keyframes.js; nineteen strips take the new default; fourier and Home Assistant read their horizontal fields |
| W-K.2: the Command as a non-modal listbox (Z-21) | Z-21 | atlas, sci dashboards, daraksha | none |
| W-E.6: Chip's composites, its remove and the class merge (Z-21) | Z-21 | value.js | value.js (two tests) |
| W-E.2: a shared rung never overrides a component's geometry (Z-21) | Z-21 | atlas, Home Assistant, value.js, keyframes.js, fourier, gaggle, slides, speedtest, dns-analysis | read on the candidate (rung elements at six sites; fourier's two coarse layouts) |
| W-E.8: `--radius-xl` (Z-21) | Z-21 | atlas, value.js, daraksha, slides, dns-analysis | read on the candidate (value.js, daraksha) |
| W-F.5: direction and writing mode (Z-21) | Z-21 | atlas, sci dashboards, value.js, daraksha, invitation and tracker | read on the candidate (daraksha, invitation) |
| W-C.4: every token declared once and read (Z-20) | Z-20 | atlas, Home Assistant, value.js, keyframes.js, fourier, daraksha, slides, invitation and tracker, speedtest, dns-analysis | daraksha, keyframes.js, value.js, speedtest, fourier; lines read at five more |
| W-C.5: one dark authority, one colour leaf, one randomness source (Z-20) | Z-20 | keyframes.js, fourier, slides | keyframes.js |
| W-D.1: one name per concept, on its owning entry (Z-20) | Z-20 | atlas, value.js | atlas, value.js |
| W-D.2, W-L.3, W-L.4 and W-E.11: the package itself (Z-20) | Z-20 | atlas, Home Assistant, value.js, keyframes.js, fourier, daraksha, gaggle, slides, invitation and tracker, speedtest | speedtest; keyframes.js and fourier read three lines |
| AuroraMedium's values, the atoms helpers, vividness and huePath | Z-23 | atlas, value.js, keyframes.js, daraksha, gaggle, speedtest | value.js, keyframes.js, gaggle, atlas (conditional on Z-23) |
| The specular gleam: vSpecular, createSpecularWriter, useSpecularTracking, .glass-specular-track, --glass-specular-* | Z-7 | atlas, Home Assistant, keyframes.js, gaggle, speedtest | atlas, speedtest, Home Assistant, gaggle |
| The press indent: useLiquidPress, tap-squish, --scale-press*, interactive-item's press | Z-7 | atlas, Home Assistant, value.js, keyframes.js, fourier, daraksha, gaggle, speedtest | atlas, Home Assistant, value.js, keyframes.js, gaggle, speedtest |
| --spring-press and its family (W-R.1 OQ-5) | Z-7 | atlas, sci dashboards, Home Assistant, value.js, fourier, gaggle, invitation and tracker | none (kept on glass's own readers) |
| --scale-hover, the grain, the enter blurs, --lq-stretch-*, the second slide, .is-cel | Z-7 | atlas, Home Assistant, value.js, fourier, daraksha, slides, invitation and tracker, speedtest | Home Assistant, value.js, fourier, daraksha, slides, speedtest |
| .glass-capsule-hover outside a dock | specular | Home Assistant, value.js, keyframes.js | keyframes.js; Home Assistant (a comment) |
| The Button's --glass-btn-press-t write | specular | value.js | value.js |
| ./sidebar | COLO-2 | fourier | fourier |
| --configurator-stage-min | Z-27 | none | none |
| disableTransitions and setDisableTransitions | Z-27 | atlas, fourier, gaggle, invitation and tracker | atlas, tracker |
| WARP_RESPONSE, WARP_ZETA and the warp's response and zeta options | Z-27 | none | none |
| DISSOLVE_DIALECTS, dissolveDialect and their types | Z-27 | none | none |
| SelectTrigger's `w-full` and EasingCurve's `travel` | Z-27 | none | read at the release candidate |
| The cut cap's tokens (W-I.1) | Z-27 | Home Assistant, value.js, gaggle | gaggle (`tranche-c`) |
| R-314: exports removed in earlier majors with no MIGRATION row | Z-27 | none | none |
| R-338: MetricStack and the metric files move to speedtest | Z-27 | atlas, Home Assistant, fourier, gaggle, invitation and tracker, speedtest | gaggle, tracker |
| F-26's dropped picker prop | Z-27 | read in prose | not yet named |

## 1. BM-9's removals

BM-9 names eight removals. Two have changed under them since the wave was written: the SegmentedTabs drag is no longer a `draggable` prop, and two of the cited site lines have moved.

### useSpringMount

**Definition on release/11.2.0.** `src/composables/motion/spring/useSpringMount.ts:160`, published on `./motion` (`src/composables/motion/index.ts:20`). The root index names it only in a comment (`src/index.ts:39`); BM-9's "and the root index" has no export to remove.

Glass readers on the tree, by file: src 7, tests 3. Code lines in `src` (comments left out):

- `src/components/dialog/DialogContent.vue:18` import { useSpringMount } from "../../composables/motion/spring/useSpringMount";
- `src/components/dialog/DialogContent.vue:162` const springMount = useSpringMount({
- `src/components/sheet/SheetContent.vue:10` import { useSpringMount } from "../../composables/motion/spring/useSpringMount";
- `src/components/sheet/SheetContent.vue:152` const springMount = useSpringMount({ open: slideOpen, preset: "bloom" });
- `src/composables/motion/index.ts:20` export * from "./spring/useSpringMount";
- `src/composables/motion/spring/useSpringMount.ts:160` export function useSpringMount(options: UseSpringMountOptions): SpringMountRef {


**Home Assistant** (1 line):

- `frontend/src/core/sheet.css:144` @source "../../node_modules/@mkbabb/glass-ui/dist/useSpringMount-D1VbogrA.js"; [apx/home-away-r5, master, apx/ui-r16]

**keyframes.js** (2 lines):

- `demo/app/dock/menu/KeyboardShortcutsModal.vue:44` 'useSpringMount' entrance, and the dialog's graph already pays for [origin/master, kf662]
- `test/physics/spring-settle-exact.test.ts:8` * 'useSpringMount') never saw the spring arrive. [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `useSpringMount`.

**Reading.** Glass's two callers stay until BM-6 moves them: `DialogContent.vue:162` and `SheetContent.vue:152`. No site imports it. Home Assistant's `frontend/src/core/sheet.css:144` lists the hashed chunk `dist/useSpringMount-D1VbogrA.js` as a Tailwind `@source`. That line names a build file, not the export; it is the `@source` row in section 5.

**MIGRATION.** Removed from `./motion`, no successor. No site changes a line.

### useSelectionIndicator

**Definition on release/11.2.0.** `src/composables/motion/morph/useSelectionIndicator.ts:85`, published on `./motion-core` (`src/composables/motion/core/index.ts:115`). Its glass caller is `useSelectionGroup.ts:2`, reached by SegmentedTabs and DockLayerGroup.

Glass readers on the tree, by file: src 9, tests 6. Code lines in `src` (comments left out), the first 6 of 10:

- `src/components/dock/styles/layer-group.css:328` traveling-indicator writer ('useSelectionIndicator', via 'useSelectionGroup'),
- `src/components/tabs/README.md:74` The writer is 'useSelectionIndicator', the library's ONE traveling-indicator writer,
- `src/components/tabs/README.md:107` 'useSelectionIndicator', not a tabs-local leaf. The 'styles/' pair was on disk and
- `src/components/tabs/README.md:124` - 'useSelectionGroup' / 'useSelectionIndicator'
- `src/components/tabs/styles/segmented.css:99` ('useSelectionIndicator'). A strip whose tabs fit is no scroller: a scroll
- `src/composables/motion/core/index.ts:115` export * from "../morph/useSelectionIndicator";

Site readers: none at any ref read.

*Keys:* `useSelectionIndicator`.

**Reading.** No site imports it.

**MIGRATION.** Removed from `./motion-core`; the selection mark 11.4.0 ships takes its place inside glass. No site changes a line.

### useTabDragMorph

**Definition on release/11.2.0.** `src/components/tabs/composables/useTabDragMorph.ts:47`, called once at `SegmentedTabs.vue:142`. It is not published: no entry exports it (`readings/surface.tsv`).

Glass readers on the tree, by file: src 5. Code lines in `src` (comments left out):

- `src/components/tabs/README.md:96` │ └── useTabDragMorph.ts # the pull/drag-to-morph liquid-tab gesture (useDragMorph)
- `src/components/tabs/README.md:136` - 'useTabDragMorph' — the ':draggable' pull/drag-to-morph liquid-tab gesture,
- `src/components/tabs/SegmentedTabs.vue:30` import { useTabDragMorph } from "./composables/useTabDragMorph";
- `src/components/tabs/SegmentedTabs.vue:142` const { dragEnabled, drag } = useTabDragMorph({
- `src/components/tabs/composables/useTabDragMorph.ts:47` export function useTabDragMorph(
- `src/styles/tokens/scheme-motion.css:131` getters in useSelectionIndicator / useTabDragMorph / useLiquidPress read

Site readers: none at any ref read.

*Keys:* `useTabDragMorph`.

**Reading.** Not a public name, so its removal needs no MIGRATION row. Its bytes go with the drag (next section).


### The SegmentedTabs drag (BM-9's `:draggable`)

**Definition on release/11.2.0.** SegmentedTabs has no `draggable` prop on release/11.2.0. The drag is armed by `motion` (`src/components/tabs/types.ts:95`, documented at `:88-94`): `"full"`, the default, lets the pill follow a pointer, and `"reduced"` and `"off"` give the click-only strip. `SegmentedTabs.vue:147` passes `draggable: () => motionAxis.armed.value` to `useTabDragMorph`. `motion` also writes two things on the host through `useMotionAxis` (`src/components/_shared/useMotionAxis.ts:98-103`): `data-motion` under `reduced` and `off`, and `--motion-weight: 0` under `off`. The tabs' indicator reads neither, so on SegmentedTabs the prop's only effect is the drag. The drag's stylesheet is `src/components/tabs/styles/drag.css` (`.glass-drag-grabbable`, `.glass-drag-lift`), shared with DockLayerGroup's switcher drag.

Glass readers on the tree: none.

Site readers: none at any ref read.

*Keys:* `SegmentedTabs-draggable`.

SegmentedTabs is mounted from glass at eight sites, every one on the default `motion`, so every one drags today (`readings/tags-SegmentedTabs.tsv`, each site's newest ref): atlas (`src/filter/ui/components/YearScrubber.vue:213`), the sci dashboards (five filter bars), Home Assistant (`frontend/src/tiles/schedule/figure.ts:267`, mounted through `h()`, which the template parser does not see; round 1 left it out), value.js (three demo panels), keyframes.js (`EasingCatalogue.vue:64`), fourier (`EquationModeToggle.vue:59`, `GalleryView.vue:479`), the tracker (`admin/App.vue:46` and four more), speedtest (six files). Home Assistant also imports the drag's stylesheet by path: `frontend/src/core/sheet.css:46`, `@import "…/dist/components/tabs/styles/drag.css"`.

**Reading.** No site sets `motion` or `draggable` on SegmentedTabs, so no template line changes; the drag leaves every mounted strip at once. With the drag gone, `motion` on SegmentedTabs chooses nothing that paints (its two host writes have no reader there), so it leaves with it. One point is open for the lane: BM-0's drafted affordance row for the SegmentedTabs mark reads "drag where the host opts in" (`study/pass-10/precepts.md:78`), which keeps an opt-in drag, while BM-9 removes the drag. BM.md's rule ("where a precept and DESIGN disagree, the wave stops") applies before this removal is built.

**MIGRATION.** SegmentedTabs no longer follows a drag; a tap or the arrow keys select. Its `motion` prop is removed. Home Assistant deletes `sheet.css:46`, the `drag.css` import, once DockLayerGroup's switcher also leaves (the stylesheet has no other reader).

### The CTA seat: useDockCtaReceive, useLiquidReveal, cta-seat.css

**Definition on release/11.2.0.** `useDockCtaReceive`: `src/composables/motion/morph/useDockCtaReceive.ts:146`, published on `./motion` (`motion/index.ts:55`, with `DOCK_CTA_RECEIVE_BANDS`) and again on `./dock` (`dock/index.ts:86-90`, one of the dock release's 17 names). `useLiquidReveal`: `src/composables/motion/reveal/useLiquidReveal.ts:63`, on `./motion` (`motion/index.ts:47`). `cta-seat.css`: `src/components/dock/styles/cta-seat.css`, imported by `dock/styles/index.css:84`.

Glass readers on the tree, by file: src 10, tests 3. Code lines in `src` (comments left out), the first 6 of 30:

- `src/components/dock/index.ts:86` useDockCtaReceive,
- `src/components/dock/index.ts:89` type DockCtaReceivePreset,
- `src/components/dock/index.ts:90` } from "../../composables/motion/morph/useDockCtaReceive";
- `src/components/dock/styles/index.css:83` dock cascade — a net-new surface around the byte-untouched useDockCtaReceive morph. */
- `src/components/dock/styles/morph.css:77` (useElementMorph.ts:229, useLiquidReveal.ts:74, useDockCtaReceive.ts:245
- `src/composables/motion/index.ts:55` export * from "./morph/useDockCtaReceive";


**speedtest** (2 lines):

- `src/design/pop-grammar.css:95` --gilt-budget-earned: "dock-cta-forward-edge \| personal-best-garnish"; [glass-10.1]
- `src/design/tokens.css:696` --dock-cta-affordance-delta: 0.14; [glass-10.1]

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `useDockCtaReceive`, `useLiquidReveal`, `cta-seat`.

**Reading.** No site imports either composable or the stylesheet. speedtest's `--dock-cta-*` lines are its own tokens. Home Assistant reaches `cta-seat.css` only through `dock/styles/index.css`, so the import line goes inside glass and Home Assistant's path import is unchanged.

**MIGRATION.** `useDockCtaReceive` (from `./motion` and `./dock`), `DOCK_CTA_RECEIVE_BANDS`, `useLiquidReveal` and their types are removed, no successor. No site changes a line.

### ./fourier-math and the fourier-field barrel's maths names

**Definition on release/11.2.0.** `./fourier-math` (`package.json:275-277`) publishes `src/components/fourier-field/math.ts`: `comp`, `positionsAt`, `partialSumAt`, `dftFromPoints`, `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`, and the types `BasisComponent` and `HarmonicTerm`. The `./fourier-field` barrel re-exports `dftFromPoints`, `partialSumAt`, `positionsAt`, `makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS` and `BasisComponent` (`fourier-field/index.ts:2-11`).

Glass readers on the tree, by file: package.json 1, scripts 1, tests 1, demo 2, src 6. Code lines in `src` (comments left out), the first 6 of 28:

- `src/components/fourier-field/FourierField.vue:12` type BasisComponent,
- `src/components/fourier-field/FourierField.vue:46` spectrum?: readonly BasisComponent[];
- `src/components/fourier-field/index.ts:3` dftFromPoints,
- `src/components/fourier-field/index.ts:4` partialSumAt,
- `src/components/fourier-field/index.ts:5` positionsAt,
- `src/components/fourier-field/index.ts:10` type BasisComponent,


**fourier** (32 lines):

- `packages/fourier/src/index.ts:2` export type { BasisComponent, Spectrum } from "./spectrum.js"; [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:18` export interface BasisComponent { [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:58` export function toComponents(s: Spectrum): BasisComponent[] { [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:59` const out: BasisComponent[] = []; [origin/master, f62g]
- `packages/fourier/src/spectrum.ts:69` export function fromComponents(cs: readonly BasisComponent[]): Spectrum { [origin/master, f62g]
- `web/e2e/unit/one-fourier-engine.vitest.ts:18` it("takes BasisComponent from the package", () => { [origin/master, f62g]
- `web/e2e/unit/one-fourier-engine.vitest.ts:20` /export type \{ BasisComponent \} from "@mkbabb\/fourier";/, [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:159` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:273` const components = computed<BasisComponent[]>(() => { [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.test.ts:11` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.test.ts:25` const COMPONENTS: BasisComponent[] = [ [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.ts:5` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- `web/src/components/equation/composables/useSimplifiedSeries.ts:27` components: MaybeRefOrGetter<BasisComponent[]>, [origin/master, f62g]
- `web/src/components/shared/CoefficientsPanel.vue:4` import type { BasisComponent } from "@/lib/types"; [origin/master, f62g]
- and 18 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `fourier-math`, `fourier-maths-names`.

**Reading.** No site imports `./fourier-math`, and no site imports a maths name from glass. Every fourier line is fourier's own `BasisComponent` (its `@mkbabb/fourier` package, `packages/fourier/src/spectrum.ts:18`, and `web/src/lib/types`). The package is the same at both fourier refs read (`git diff origin/master f62g -- packages/fourier` is empty; version 0.2.0).

**Round 2: the order.** Glass and the package agree on the coefficients and differ on order:

- glass's `dftFromPoints` returns the terms in frequency order, `0, +1, −1, +2, −2, …` up to `N/2`, and leaves out the doubled `−N/2` term when `N` is even (`math.ts:91-119`);
- the package's `spectrumOf(points, harmonics)` stores the same frequency order in a flat `Float64Array` (`spectrum.ts:31`, `slotOf`), with the `−N/2` slot present and zero, and needs `harmonics = floor(N / 2)` for the full spectrum (`transform.ts:68`);
- `toComponents` sorts by amplitude (`spectrum.ts:58`), and `fromComponents` drops whatever order its caller had;
- glass's `partialSumAt` and `positionsAt` truncate in the caller's array order (`math.ts:35-80`); the package's `evaluateAt` always truncates in amplitude order, and `chainAt` does too unless it is passed `{ order: "frequency" }` (`evaluate.ts:79-135`).

So the package call that equals glass's on a frequency-ordered list is `chainAt(spectrumOf(points, floor(N / 2)), t, k, { order: "frequency" })`: its pairs are `positionsAt`'s points, and its last pair is `partialSumAt`. `evaluateAt` equals `partialSumAt` only with every term.

**Witness** (`tools/r2/fourier-witness.mjs`, output in `readings/fourier-witness.txt`; glass's `math.ts` from the census tree against the package's source at fourier `fdee343`, copied by `tools/r2/fourier-pkg.sh`, run under `guarded --light`). The curve is the fixed sum `0.1 + e^{2πiθ} + (0.45 + 0.1i) e^{−2πi·2θ} + (0.6 − 0.2i) e^{2πi·3θ} + (0.2 + 0.05i) e^{−2πi·4θ}`, sampled at 16 points and again at 15, so the amplitude order (`+1, +3, −2, −4, 0`) differs from the frequency order. At `t = 0.37` and 3 terms, at both sample counts:

- `partialSumAt(dftFromPoints(points), 0.37, 3)` = (−0.584547, 0.728969);
- `chainAt(spectrumOf(flat, floor(N / 2)), 0.37, 3, { order: "frequency" })`, last pair = (−0.584547, 0.728969);
- `evaluateAt(fromComponents(dftFromPoints(points)), 0.37, 3)` = (−0.222813, 1.400153), the amplitude-ordered sum, as is `chainAt` without the option;
- `positionsAt(…, 0.37, 3)` against the frequency-ordered `chainAt`: the four points agree to 1.1e−16;
- every coefficient of glass's term `j` equals the package's slot `j` to 4.9e−16; at `N = 16` the package's 17th slot (frequency −8) holds zero;
- with every term both sums are (−0.314969, 1.325481).

Round 1's table (`evaluateAt(fromComponents(…), t, maxTerms)` for `partialSumAt`) gave the amplitude-ordered sum and was wrong for any truncated read. The figure presets (`makeEllipticSpectrum`, `makeHarmonicFigure`, `FOURIER_FIGURES`, `FOURIER_FIGURE_KEYS`) are not BM-9's; they stay on `./fourier-field` unless BM-13 moves them.

**MIGRATION.** `./fourier-math` is removed, and `./fourier-field` no longer exports `dftFromPoints`, `partialSumAt`, `positionsAt` or `BasisComponent`. Import the package's functions from `@mkbabb/fourier`: `spectrumOf(points, floor(N / 2))` for `dftFromPoints` (a `Spectrum` in the same frequency order, with the points as one flat `Float64Array`), and `chainAt(spectrum, t, k, { order: "frequency" })` for `positionsAt` (its pairs) and `partialSumAt` (its last pair). A list kept in another order is summed by the page's own loop. No site changes a line.

### DockLayerGroup's switcher and `show-switcher`

**Definition on release/11.2.0.** `src/components/dock/DockLayerGroup.vue`: `showSwitcher` (`:57`, default `true` at `:70`), `switcherPosition` (`:59`), the switcher's pull-to-switch drag through `motion` (`:67`), `orientation` (`:55`). The switcher's classes are `.dock-layer-switcher*` and its tokens `--dock-layer-switcher-*` (`dock/styles/layer-group.css`).

Glass readers on the tree, by file: src 7, tests-visual 14, tests 2. Code lines in `src` (comments left out), the first 6 of 36:

- `src/components/dock/DockLayerGroup.vue:57` showSwitcher?: boolean;
- `src/components/dock/DockLayerGroup.vue:59` switcherPosition?: "start" \| "end";
- `src/components/dock/DockLayerGroup.vue:70` showSwitcher: true,
- `src/components/dock/DockLayerGroup.vue:71` switcherPosition: "start",
- `src/components/dock/DockLayerGroup.vue:120` const switcherIsTablist = computed(() => props.showSwitcher && layers.value.length > 1);
- `src/components/dock/DockLayerGroup.vue:212` :class="[axis, 'switcher-${switcherPosition}']"


**Home Assistant** (2 lines):

- `frontend/src/styles/scale.css:146` --dock-layer-switcher-gap: 2px; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/scale.css:147` --dock-layer-switcher-padding: 2px; [apx/home-away-r5, master, apx/ui-r16]

**value.js** (2 lines):

- `demo/shell/dock/Dock.vue:306` <DockLayerGroup v-model:active="activeLayer" :show-switcher="false"> [origin/master, val-431]
- `demo/shell/dock/Dock.vue:306` <DockLayerGroup :show-switcher="false"> (imported from glass) [origin/master, val-431]

**daraksha** (4 lines):

- `src/shell/SiteDock.vue:242` <DockLayerGroup v-model:active="layer" :show-switcher="false" class="layers"> [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.ts:25` h(DockLayerGroup, { active, showSwitcher: false }, () => [ [origin/master, ship-1204]
- `test/glass-repro/dock-press-scroll.ts:25` h(DockLayerGroup, { active: active.value, "onUpdate:active": (v: string) => (active.value = v), showSwitcher: false }, () => [ [origin/master, ship-1204]
- `src/shell/SiteDock.vue:242` <DockLayerGroup :show-switcher="false"> (imported from glass) [origin/master, ship-1204]

Built copies of glass, not readers: Home Assistant 4 files, value.js 1 file.

*Keys:* `switcher`, `DockLayerGroup-props`.

**Reading.** Two sites pass `:show-switcher="false"`, at lines moved from BM-9's citations: value.js `demo/shell/dock/Dock.vue:306` (BM-9: `:305`) and daraksha `src/shell/SiteDock.vue:242` (BM-9: `:244`), on both refs of each. daraksha's two repro harnesses pass `showSwitcher: false` through `h()`. Home Assistant sets `--dock-layer-switcher-gap` and `--dock-layer-switcher-padding` (`frontend/src/styles/scale.css:146-147`), which become dead declarations. No site sets `switcherPosition`, `orientation` or `motion` on DockLayerGroup.

**Z-2's O-211 close (the placement gives it to this census, `RELEASE-TRAIN-PLACEMENT.md:136`, `:219`; round 1 handed it to B19).** On the base DockLayerGroup imports the switcher's machinery statically, whatever `showSwitcher` says: `useSelectionGroup` at `DockLayerGroup.vue:13` (which reaches `useSelectionIndicator`) and `useDragMorph` at `:19-22`, called at `:103` and `:154`. So every DockLayerGroup carries it, and daraksha's, which hides the switcher, pays for it (O-211's reading: about 5.8 KB gzip; not re-measured here, since the census builds nothing). The 12.0.0 removal drops both imports from DockLayerGroup. The close: the cost ends with BM-9's removal in 12.0.0; whether 11.3.0's redesign drops the import sooner stays B19's read; daraksha's message says its dock stops loading the switcher in 12.0.0.

**MIGRATION.** DockLayerGroup draws no switcher; `showSwitcher`, `switcherPosition`, `motion` and `orientation` are removed from it (the last three are also among the dock release's 17). value.js and daraksha delete `:show-switcher="false"`; daraksha deletes `showSwitcher: false` from its two harnesses; Home Assistant deletes its two `--dock-layer-switcher-*` lines.

### --ease-cartoon-punch (Z-16)

**Definition on release/11.2.0.** `src/styles/tokens/scheme-motion.css:151` (`var(--spring-panel)`), with its reduced arm at `:268` (`var(--ease-standard)`). Read in glass by `glass/glass-atom.css:51-52` and four more `src` files until BM-3 moves them.

Glass readers on the tree, by file: src 5, tests-visual 1, tests 2. Code lines in `src` (comments left out), the first 6 of 7:

- `src/styles/glass/glass-atom.css:51` translate var(--spring-panel-duration) var(--ease-cartoon-punch),
- `src/styles/glass/glass-atom.css:52` scale var(--spring-panel-duration) var(--ease-cartoon-punch);
- `src/styles/tokens/scheme-motion.css:144` '--ease-cartoon-punch' names the loud arrival (a selectable chip, the slider's
- `src/styles/tokens/scheme-motion.css:151` --ease-cartoon-punch: var(--spring-panel);
- `src/styles/tokens/scheme-motion.css:261` GOO. The fade survives. '--ease-cartoon-punch' re-aliases to the non-overshooting
- `src/styles/tokens/scheme-motion.css:268` --ease-cartoon-punch: var(--ease-standard);


**value.js** (1 line):

- `demo/palettes/inspector/PaletteInspector.vue:531` translate var(--duration-fast) var(--ease-cartoon-punch), [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/scenes/spring/SpringPhysicsFacet.vue:532` scale var(--duration-normal, 240ms) var(--ease-cartoon-punch); [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `--ease-cartoon-punch`.

**Reading.** Two site readers, as BM-9 says, one at a moved line: value.js `demo/palettes/inspector/PaletteInspector.vue:531` and keyframes.js `demo/scenes/spring/SpringPhysicsFacet.vue:532` (BM-9: `:531`), on both refs of each.

**MIGRATION.** Removed. Read `--spring-present` instead. value.js and keyframes.js each change one transition line.

### The Slider's `loupe` (Z-2)

**Definition on release/11.2.0.** `src/components/slider/types.ts:41` (`loupe?: boolean`), default `false` (`Slider.vue:34`). Opt-in since 11.0.2; while a slider with `loupe` is held it mounts the lens and the focus veil (`Slider.vue:591-614`, `loupeRef` at `:577`), and the drag-velocity bridge feeds the lens (`:579-586`). 11.1.2 cured its rendering (train row 204).

Glass readers on the tree: none.

Site readers: none at any ref read.

*Keys:* `Slider-loupe`.

**Reading.** No site sets it on Slider or LabeledSlider. The loupe's class leaves with it (`.glass-loupe`, `Slider.vue:842`): Home Assistant's tests name it (`tests/frontend/component/core/unstyled.component.ts:111`, `:116`; `tests/frontend/e2e/witness/r11/u7/rails_probe.ts:45`), and daraksha's `e2e/dock.spec.ts:121` asserts that none is shown. Each of those lines counts or excludes the loupe and keeps passing once it is gone.

**MIGRATION.** Removed, no successor; the Slider's expanded view, on by default from 11.4.0, is what a held slider shows. No site changes a line.

### useScrollChrome and velocityGate (BM-9's changed bar; Z-27)

**Definition on release/11.2.0.** `src/composables/motion/scroll/useScrollChrome.ts:111`, on `./motion-core` (`core/index.ts:98`); `velocityGate` at `:58`. `src/styles/scroll-chrome.css` keeps its path (BM-9).

Glass readers on the tree, by file: src 10, tests 2. Code lines in `src` (comments left out), the first 6 of 22:

- `src/components/dock/composables/useDockSearch.ts:60` useScrollChrome,
- `src/components/dock/composables/useDockSearch.ts:61` type UseScrollChromeReturn,
- `src/components/dock/composables/useDockSearch.ts:62` } from "../../../composables/motion/scroll/useScrollChrome";
- `src/components/dock/composables/useDockSearch.ts:119` scrollChrome: UseScrollChromeReturn \| null;
- `src/components/dock/composables/useDockSearch.ts:282` let scrollChrome: UseScrollChromeReturn \| null = null;
- `src/components/dock/composables/useDockSearch.ts:284` scrollChrome = useScrollChrome(options.scrollContainer, {


**atlas** (16 lines):

- `src/platform/chrome/background/composables/useAtmosphereActivity.ts:23` // their substitute). The PRM source is injectable (the 'useScrollChrome'/'useAuroraVeil' DI style) so a [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAtmosphereActivity.ts:89` // 'useScrollChrome' DI style). Instantiated ONLY when no override is passed ('??' short-circuit). [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.vue:65` import { useScrollChrome } from "./composables/useScrollChrome.js"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:296` const { atTop } = useScrollChrome({ source: scrollProgress }); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/index.ts:8` export * from "./useScrollChrome.js"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/useDockCollapse.ts:18` // • collapse-on-scroll ('@/platform/chrome/dock/composables/useScrollChrome'): the atlas-LOCAL scroll-edge hook [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useDockCollapse.ts:82` * reactive register bridge, the bloom, the portal pin and the atlas-local 'useScrollChrome' [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:1` // platform/composables/useScrollChrome.ts — THE COLLAPSE-ON-SCROLL EDGE (CD-05 · O-A21). [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:54` export interface UseScrollChromeOptions { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:71` export interface UseScrollChromeReturn { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:97` export function useScrollChrome( [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:98` opts: UseScrollChromeOptions = {}, [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/composables/useScrollChrome.ts:99` ): UseScrollChromeReturn { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.vue:64` import { useScrollChrome } from "./composables/useScrollChrome.js"; [u/lv-atlas]
- and 2 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (4 lines):

- `frontend/scripts/gates/bundle_budget.ts:286` * 'useScrollChrome' and its scroll reader ('tiles/dock_fold.ts', in the dock's chunk). Every [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:41` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/scroll-chrome.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/dock_fold.ts:21` * of round 14's F1). Round 14 read glass-ui's 'useScrollChrome', whose ramp anchors each leg at its [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/dock_fold.ts:59` * chrome's own range ('useScrollChrome''s 'collapseRangePx'), so a control scrolled into view a [apx/home-away-r5, master, apx/ui-r16]

Built copies of glass, not readers: Home Assistant 1 file.

*Keys:* `useScrollChrome`, `velocityGate`.

**Reading.** No site imports glass's `useScrollChrome`. atlas's hits are its own composable of the same name (`src/platform/chrome/dock/composables/useScrollChrome.ts:97`). Home Assistant imports `styles/scroll-chrome.css` by path (`frontend/src/core/sheet.css:41`), which BM-9 keeps, and names the composable in two comments. No site passes `velocityGate`.

**MIGRATION.** `useScrollChrome` sets its state once per change of direction and plays the change on one curve; `velocityGate` is removed, no successor. No site changes a line.

## 2. The dock release's 17 names (Z-15, question 20), and the dock's other 12.0.0 names

The 17 are `MEASURE-7.md:224-231` (the wi8 branch's count, `RULINGS-9.md:712`): `DockBackgroundToggle` with its three props and its emit; `useDockSearch` and `#search`; `useDockCtaReceive` from `./dock` (section 1); `useDockContext`, `provideDockContext`, `DOCK_CONTEXT_KEY`; DockLayerGroup's `orientation`, `switcherPosition`, `motion` (section 1); DockControl's `as` and `asChild`; DockSeparator's `anchor`. All 17 still exist on release/11.2.0. Two of them now have readers that the November reads did not find.

### DockBackgroundToggle, its props `paused`, `pauseLabel`, `playLabel` and its emit `update:paused`

**Definition on release/11.2.0.** `src/components/dock/DockBackgroundToggle.vue` (props `:36-40`, emit `:49`), exported at `src/components/dock/index.ts:37`. Glass's own readers are the Blob README, three demo stories and the 11.0.2 hover harness.

Glass readers on the tree, by file: src 7, tests-visual 1, tests 4. Code lines in `src` (comments left out), the first 6 of 9:

- `src/components/blob/README.md:103` 'DockBackgroundToggle' (or equivalent) pause control per WCAG 2.2.2 (see [Accessibility](#accessibility)).
- `src/components/blob/README.md:123` \| 'paused' \| 'boolean' \| 'false' \| 'v-model:paused' — the declarative WCAG-2.2.2 pause seam. 'true' parks the render loop, 'false' resta
- `src/components/blob/README.md:282` background, wire 'v-model:paused' (or 'pause()'/'resume()') to a 'DockBackgroundToggle' (WCAG 2.2.2).
- `src/components/blob/README.md:368` PRM). Wire 'v-model:paused' (or 'pause()'/'resume()') to a 'DockBackgroundToggle'. This is distinct
- `src/components/blob/README.md:375` import { DockBackgroundToggle } from "@mkbabb/glass-ui/dock";
- `src/components/blob/README.md:388` <DockBackgroundToggle v-model:paused="paused"> (glass)


**speedtest** (2 lines):

- `src/App.vue:392` // The 'DockBackgroundToggle' pause/play control was REMOVED at W14 [glass-10.1]
- `src/components/Dock.vue:376` DDR-AV-PAUSE / D5 (W14) — the 'DockBackgroundToggle' [glass-10.1]

*Keys:* `DockBackgroundToggle`, `DockBackgroundToggle-props`.

**Reading.** No site mounts it. speedtest names it in two comments that record its removal there.

**MIGRATION.** Removed. Wire any button to the Blob's or Aurora's `pause()` and `resume()`, or to `v-model:paused`; in a dock, a `DockControl`. No site changes a line.

### useDockSearch, its types, and its scroll options

**Definition on release/11.2.0.** `src/components/dock/composables/useDockSearch.ts:146`, exported at `dock/index.ts:106`, types `UseDockSearchOptions` and `UseDockSearchReturn` at `composables/index.ts:10`. W-0.8's options: `collapseOnScroll` (`:90`), `scrollContainer` (`:92`), `chromeRef` (`:94`), and the return's `scrollChrome` (`:119`).

Glass readers on the tree, by file: scripts 1, src 6, tests 3. Code lines in `src` (comments left out), the first 6 of 20:

- `src/components/dock/GlassDock.vue:805` shrink-wraps; no second engine). The consumer composes 'useDockSearch'
- `src/components/dock/composables/index.ts:9` export { useDockSearch } from "./useDockSearch";
- `src/components/dock/composables/index.ts:10` export type { UseDockSearchOptions, UseDockSearchReturn } from "./useDockSearch";
- `src/components/dock/composables/useDockSearch.ts:64` export interface UseDockSearchOptions<T extends SearchableItem = SearchableItem> {
- `src/components/dock/composables/useDockSearch.ts:113` export interface UseDockSearchReturn<T extends SearchableItem = SearchableItem> {
- `src/components/dock/composables/useDockSearch.ts:146` export function useDockSearch<T extends SearchableItem = SearchableItem>(


**gaggle** (3 lines):

- `dashboard/scripts/test/report/rw10dock.test.ts:116` expect(s).not.toMatch(/useDockSearch\|useFuzzySearch/); [site-r-w6]
- `dashboard/src/report/find.ts:96` // glass's useDockSearch was the plan's matcher. Its fuzzy engine names its rank with a word the vendor gate bars from [site-r-w6]
- `dashboard/src/report/page/dock/DockSearch.vue:8` // Role-free: no word of either lens is written here. (glass's useDockSearch is not used: its matcher's words are barred [site-r-w6]

*Keys:* `useDockSearch`, `useDockSearch-options`.

**Reading.** No site imports it. gaggle names it in two comments and asserts its absence in a test (`dashboard/scripts/test/report/rw10dock.test.ts:116`).

**MIGRATION.** `useDockSearch` and its types are removed, with its scroll options. A page ranks its own search rows (a command dialog, or its own field). No site changes a line.

### The `#search` slot and its field

**Definition on release/11.2.0.** `src/components/dock/GlassDock.vue:811` (`<div v-if="$slots.search" class="dock-search-field">`), styled by `src/components/dock/styles/search.css` and `--dock-search-*` tokens.

Glass readers on the tree, by file: src 8, tests-visual 5, tests 1. Code lines in `src` (comments left out), the first 6 of 18:

- `src/components/dock/GlassDock.vue:799` [2026-08-12 · BK #47 W1 SURFACE] Rendered when the '#search' slot is
- `src/components/dock/GlassDock.vue:807` '.dock-search-field' surface reads the tint seam (dock/search.css) so
- `src/components/dock/GlassDock.vue:811` <div v-if="$slots.search" class="dock-search-field">
- `src/components/dock/styles/density.css:89` trigger-points: the shrink BEGINS at '--dock-search-shrink-start' of scroll and
- `src/components/dock/styles/density.css:90` reaches the compact form at '--dock-search-shrink-end' (the words
- `src/components/dock/styles/density.css:97` --dock-search-shrink-start: calc(0rem * var(--dock-scale));


**atlas** (8 lines):

- `src/platform/chrome/dock/components/DockSearch.vue:101` class="dock-search-field tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:111` <Search class="dock-search-field__icon" :stroke-width="1.75" aria-hidden="true" /> [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:112` <span class="dock-search-field__word">Search</span> [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:144` .dock-search-field { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:163` .dock-search-field:hover { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:166` .dock-search-field:focus-visible { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:170` .dock-search-field__icon { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:175` .dock-search-field { [u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/styles/scale.css:148` --dock-search-field-gap: 6px; [apx/home-away-r5, master, apx/ui-r16]

**gaggle** (12 lines):

- `dashboard/scripts/test/report/rw10dock.test.ts:106` it("the pill, / and ⌘K arm it; the results are a lazy part in glass's #search slot, ranked by the site (no glass matcher)", () => { [site-r-w6]
- `dashboard/scripts/test/report/rw10dock.test.ts:111` expect(d).toMatch(/<template #search>/); [site-r-w6]
- `dashboard/scripts/test/report/rw10dock.test.ts:120` expect(code(src("page/dock/DockMain.vue"))).toMatch(/<template #search><slot name="search" \/><\/template>/); [site-r-w6]
- `dashboard/scripts/test/report/rw10dock.test.ts:123` expect(src("styles/dock.css")).toMatch(/@media \(min-width: 768px\) \{\s*\.r-dock\[data-searching\] \.dock-search-field \{\s*min-inline-size: 26\.25re [site-r-w6]
- `dashboard/src/report/page/PageDock.vue:312` <template #search> [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:14` // fades the run and lays its field over it, in glass's #search slot. The progress line runs along the lower edge; the [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:182` <template #search><slot name="search" /></template> [site-r-w6]
- `dashboard/src/report/styles/dock.css:317` /* ---- the search bar (DockSearch.vue), laid over the run in glass's #search slot: the capsule's whole width, 420 px or [site-r-w6]
- `dashboard/src/report/styles/dock.css:319` .r-dock .dock-search-field { [site-r-w6]
- `dashboard/src/report/styles/dock.css:326` .r-dock[data-searching] .dock-search-field { [site-r-w6]
- `dashboard/src/report/styles/dock.css:330` .r-dock[data-searching] .dock-search-field { [site-r-w6]
- `dashboard/src/shell/Dock.vue:3` // At 768 px and wider: the lamp, the worded view tabs, Find as a seat in the pill (11.0.1's #search slot renders below the pill, audit/W2/proofs.md), [site-r-w6]

**invitation and tracker** (1 line):

- `vite.config.ts:306` * shipped script either (nor builds one from a prefix) but for 'dock-search-field', which glass-ui's dock keeps [refine]

**dns-analysis** (2 lines):

- `frontend/src/pages/DomainsPage.vue:223` <template #search> [origin/master]
- `frontend/src/pages/InstitutionsPage.vue:232` <template #search> [origin/master]

Built copies of glass, not readers: Home Assistant 4 files.

*Keys:* `search-slot` (lines matching `#search|v-slot:search|slot=["']search|--dock-search|dock-search-field`).

**Reading.** **gaggle's newest line fills the slot.** At `site-r-w6` (`b4ebd351`, 2026-12-05 02:44) `dashboard/src/report/page/PageDock.vue:312` and `dashboard/src/report/page/dock/DockMain.vue:182` render `<template #search>`, `dashboard/src/report/styles/dock.css:317-330` styles `.dock-search-field`, and `rw10dock.test.ts:111` and `:120` assert the template. Question 12's premise (no site uses it) held at the November refs and does not hold today. dns-analysis's two `<template #search>` (`DomainsPage.vue:223`, `InstitutionsPage.vue:232`) sit in a GlassDock its files do not import from glass, and its `package.json` has no glass dependency, so they are not glass's. atlas's search is its own component (`src/platform/chrome/dock/components/DockSearch.vue`), but it reuses the class name `dock-search-field` (`:101`) beside its own rules (`:144-175`); glass's rules for that class leave with the slot, so atlas reads its field once on the release candidate. Home Assistant sets `--dock-search-field-gap` (`frontend/src/styles/scale.css:148`). The invitation's `vite.config.ts:311` lists `dock-search-field` among glass classes its build keeps.

**MIGRATION.** GlassDock has no `#search` slot and no search field. A site moves its field into a seat of its own, or opens its own search panel from a seat. gaggle moves the field its `#search` templates render (`PageDock.vue:312`, `DockMain.vue:182`) and updates the test and `dock.css` rules that name the slot; Home Assistant deletes `--dock-search-field-gap`; atlas checks its own `dock-search-field` without glass's rules.

### useDockContext, provideDockContext, DOCK_CONTEXT_KEY as exports

**Definition on release/11.2.0.** `src/components/dock/composables/dockContext.ts:84` (`DOCK_CONTEXT_KEY`) with its accessors, exported at `dock/index.ts:63-66`. `useOptionalDockContext` stays.

Glass readers on the tree, by file: src 5, tests 4. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/dock/GlassDock.vue:45` import { DockFace, provideDockContext } from "./composables/dockContext";
- `src/components/dock/GlassDock.vue:355` provideDockContext({
- `src/components/dock/composables/dockContext.ts:81` "[glass-ui:dock] useDockContext() called outside <GlassDock>; use useOptionalDockContext() if the primitive may render outside a dock.",
- `src/components/dock/composables/dockContext.ts:84` export const { KEY: DOCK_CONTEXT_KEY } = ctx;
- `src/components/dock/composables/dockContext.ts:86` export function provideDockContext(context: DockContext): void {
- `src/components/dock/composables/dockContext.ts:91` export const useDockContext = ctx.use;


**keyframes.js** (1 line):

- `test/demo/app/dock-context-slot-resolution.test.ts:16` * 'GlassDock', its real 'provideDockContext', its real 'useDockState' collapse [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 3 files.

*Keys:* `dock-context`.

**Reading.** No site imports any of the three. keyframes.js names `provideDockContext` in a test comment (`test/demo/app/dock-context-slot-resolution.test.ts:16`); the test mounts a real GlassDock.

**MIGRATION.** The three exports are removed; inside a dock, read the context with `useOptionalDockContext`. No site changes a line.

### DockControl's `as` and `asChild`

**Definition on release/11.2.0.** `src/components/dock/DockControl.vue:64` (`as`, default `"button"` at `:78`) and `:66` (`asChild`, default `false` at `:79`), both passed to reka's `Primitive`. Glass mounts neither on a DockControl in `src` or the demo.

Glass readers on the tree: none.


**atlas** (1 line):

- `src/charts/frame/PlateReadingDock.vue:106` <DockControl as="a"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**fourier** (2 lines):

- `web/src/components/layout/AppDock.vue:627` <DockControl as="a"> (imported from glass) [origin/master]
- `web/src/components/layout/AppDock.vue:621` <DockControl as="a"> (imported from glass) [f62g]

**invitation and tracker** (1 line):

- `src/parts/SiteDock.vue:272` <DockControl as="a"> (imported from glass) [text-1205, refine]

*Keys:* `DockControl-as` (lines matching `as=|as-child|asChild`).

**Reading.** **`as` has three readers**, each rendering a seat as a link with `as="a"`: atlas `src/charts/frame/PlateReadingDock.vue:106` (all four atlas refs; the tag opens at `:104`), fourier `web/src/components/layout/AppDock.vue:627` (`origin/master`; `:621` at `f62g`), and the invitation `src/parts/SiteDock.vue:272` (`refine`). Each file imports DockControl from `@mkbabb/glass-ui/dock`. No site sets `asChild`. The wi8 count (SURFACE.md:125, "0 uses") is out of date for `as`.

**Round 2: two 12.0.0 rows disagree.** Z-15 removes both props (the dock release's 17, `MEASURE-7.md:224-231`; RULINGS-6's 12.0.0 row lists "`DockControl`'s `type`, `as`, `asChild`"). Z-22 makes `asChild` the 12.0.0 link verb: "The verb is `DockControl as-child` around the consumer's router link; no `useDockLink` is minted" (`W-I.4.md:53`, folded into W-K.6's link row, `W-K.6.md:40`; K6-G9's shell arm renders each destination as `<a href>` with `aria-current="page"`). Removing `asChild` leaves W-K.6 without its verb. Round 1 proposed the reverse of Z-22 (keep `as`, remove `asChild`) on the ground that three sites use `as`, which the owner's 2026-07-16 ruling does not count.

The two forms, for the 12.0.0 lane to rule:

- **A, as Z-22 rules (the census's proposal).** Keep `asChild`, remove `as`. The merit is glass's own: W-K.6's destinations-as-links row needs one typed way to put a router link in a seat, and `asChild` over the site's `<a>` or `<RouterLink>` is that way, a plain link included, so `as="a"` is a second path to the same element. The three sites move their seat's `href` onto an `<a>` inside the control.
- **B, as Z-15 and RULINGS-6 list it.** Remove both. DockControl always renders a button, and W-K.6 needs another verb before it builds (a link seat of the site's own, styled as a seat, which glass then no longer roves or marks current).

Round 1's form (keep `as`, remove `asChild`) is withdrawn: its only reason was the three sites.

**MIGRATION.** Form A: `DockControl`'s `as` is removed; for a link seat, set `as-child` and put the link inside. atlas `PlateReadingDock.vue:104-106`, fourier `AppDock.vue:620-621` (`f62g`) and the invitation `SiteDock.vue:267-272` each change one seat. Form B: both are removed; the same three seats render a link of the site's own.

### DockControl's `type` (RULINGS-6)

**Definition on release/11.2.0.** `src/components/dock/DockControl.vue:55` (`type?: ButtonHTMLAttributes["type"]`, default `"button"` at `:76`). RULINGS-6's 12.0.0 row lists it with `as` and `asChild` (`RULINGS-6.md:196` on `bl/dock/wi8`). Glass's own mounts pass `type="button"`, the default (`demo/shell/BottomDock.vue:92` and four more, `demo/shell/SidebarDock.vue:76`, `:105`, `src/components/dock/DockBackgroundToggle.vue:65`).

Glass readers on the tree, by file: demo 2, src 1. Code lines in `src` (comments left out):

- `src/components/dock/DockBackgroundToggle.vue:65` <DockControl type="button"> (glass)


**value.js** (1 line):

- `demo/shell/dock/layers/SlugEditLayer.vue:124` <DockControl type="submit"> (imported from glass) [origin/master, val-431]

*Keys:* `DockControl-as` (lines matching `type=`).

**Reading.** value.js sets `type="submit"` on a seat inside its slug form (`demo/shell/dock/layers/SlugEditLayer.vue:124`, both refs). With the prop gone the attribute falls through to the rendered `<button>`, so that seat still submits, provided the button keeps `type="button"` as its own default; a button with no `type` inside a form submits on any press, which would turn every other seat in a form into a submit button.

**MIGRATION.** `DockControl` has no `type` prop: the attribute passes through to its button, which stays `type="button"` unless the site sets one. No site changes a line (value.js's `type="submit"` keeps working).

### DockSeparator's `anchor`

**Definition on release/11.2.0.** `src/components/dock/DockSeparator.vue:54` (`anchor?: boolean`, default `false`).

Glass readers on the tree, by file: src 1, tests-visual 1. Code lines in `src` (comments left out):

- `src/components/dock/styles/layer-group.css:68` <DockSeparator anchor> (glass)

Site readers: none at any ref read.

*Keys:* `DockSeparator-anchor`.

**Reading.** No site sets it.

**MIGRATION.** Removed, no successor. No site changes a line.

### Z-15's additions: the collapsed summary's `aspect-ratio`, and R-339's prop count

**Definition on release/11.2.0.** The collapsed summary's square comes from `aspect-ratio: 1` on the summary pane (`src/components/dock/styles/morph.css:100`, cited by `density.css:59`). GlassDock's props on release/11.2.0 are eleven (`DockProps`, `src/components/dock/composables/useDockShellProps.ts:49-160`): `fitContent`, `backdropMode`, `shape`, `orientation`, `collapse`, `expandOn`, `run`, `anchor`, `collapsedLabel`, `hoverIntent`, `backgroundCanvas`.

**Reading.** The `aspect-ratio` is a rule, not a name; rulings-10's Q-10 decides it, and no site reads it (no key hit).

**R-339, ruled again on RULINGS-6's 12.0.0 row (round 2).** Round 1 proposed striking R-339 because "no record names a further prop"; it had not read `RULINGS-6.md:196` (sections 2b and 2c read it now). R-339 asks for "fourteen props to eight". Fourteen was GlassDock's count before 11.0.0; it is eleven on the base. The rows read change these props in 12.0.0:

- `backgroundCanvas` leaves (Z-18, section 7);
- `shape` keeps one value once its two unused values and `shape.css` go (RULINGS-6, section 2c), so it chooses nothing and the census proposes it leaves with them;
- `hoverIntent` (`useDockShellProps.ts:144`) is answered by W-I.8's `--dock-intent` token ("atlas's `hoverIntent` prop is the token", `W-I.8.md`, R-12), which the dock-redesign minor adds; the prop's removal is then a 12.0.0 row;
- the defaults of `collapse` and `fitContent` flip (RULINGS-6, section 2c);
- the dock-redesign minor adds `pinned` with `update:pinned` (W-I.8).

That leaves nine props in 12.0.0: `fitContent`, `backdropMode`, `orientation`, `collapse`, `expandOn`, `run`, `anchor`, `collapsedLabel`, `pinned`. So R-339 is struck at nine: the named removals bring the props to atlas's eight, and `pinned`, new in the dock-redesign minor, makes nine. That is its reason, for its INBOUND row to close on. No record names a further removal (`anchor` gains its job in RU-61), and the census does not invent one. `hoverIntent`'s row is new here and waits on the lane, since R-12 words it as the token's purpose rather than as a removal.


### The exposed `graspHeld`

**Definition on release/11.2.0.** `src/components/dock/GlassDock.vue:620` (`defineExpose`). RULINGS-6 keeps it through 11.2.0 and removes it in 12.0.0 "with the types".

Glass readers on the tree, by file: src 4. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/dock/GlassDock.vue:323` graspHeld,
- `src/components/dock/GlassDock.vue:360` held: graspHeld,
- `src/components/dock/GlassDock.vue:609` watch(graspHeld, (held) => {
- `src/components/dock/GlassDock.vue:613` if (event.propertyName === "opacity" && !graspHeld.value) grasping.value = false;
- `src/components/dock/GlassDock.vue:620` graspHeld,
- `src/components/dock/GlassDock.vue:642` :data-held="graspHeld \|\| undefined"


**keyframes.js** (3 lines):

- `test/demo/app/dock-context-slot-resolution.test.ts:115` // exposed 'graspHeld', lit only by 'keepOpen("grasp")' — and the [origin/master, kf662]
- `test/demo/app/dock-context-slot-resolution.test.ts:120` expect(dock.vm.graspHeld).toBe(true); [origin/master, kf662]
- `test/demo/app/dock-context-slot-resolution.test.ts:125` expect(dock.vm.graspHeld).toBe(false); [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 4 files.

*Keys:* `graspHeld`.

**Reading.** keyframes.js reads it in a test: `dock.vm.graspHeld` at `test/demo/app/dock-context-slot-resolution.test.ts:120` and `:125`, on both refs.

**MIGRATION.** GlassDock no longer exposes `graspHeld`; read `isHeld`. keyframes.js changes its test's two expectations.

### Popover's `keepDockOpen`

**Definition on release/11.2.0.** `src/components/popover/Popover.vue:25`, default `false` (`:64`). RULINGS-6 makes it a no-op in the dock release and deletes it in 12.0.0; on release/11.2.0 it still holds a dock.

Glass readers on the tree, by file: src 6, tests-visual 2, tests 2. Code lines in `src` (comments left out):

- `src/components/dock/README.md:200` the component tree: a 'Popover keep-dock-open' there does not hold the dock, and the
- `src/components/dock/composables/useDockState.ts:632` 'keepOpen'/'release'/'isHeld' ('keepDockOpen'/'dockHeld') contract stands. */
- `src/components/popover/Popover.vue:25` keepDockOpen?: boolean;
- `src/components/popover/Popover.vue:64` keepDockOpen: false,
- `src/components/popover/Popover.vue:101` hold: () => resolvedOpen.value && props.keepDockOpen,
- `src/components/dock/composables/dockContext.ts:39` <Popover keep-dock-open> (glass)


**sci dashboards** (6 lines):

- `dashboards/svf/tool/docks/ChangesPopover.vue:51` <Popover keep-dock-open> [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:294` <Popover v-model:open="findOpen" keep-dock-open> [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:391` <Popover keep-dock-open> [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ChangesPopover.vue:51` <Popover keep-dock-open> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:294` <Popover keep-dock-open> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:391` <Popover keep-dock-open> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]

**fourier** (13 lines):

- `web/src/components/auth/UserSlugBar.vue:45` * does through 'keep-dock-open'; glass's DropdownMenu has no such prop). */ [origin/master]
- `web/src/components/auth/UserSlugBar.vue:377` <Popover v-else keep-dock-open :open="showLogin" @update:open="(open) => (open ? (showLogin = true) : closeLogin())"> [origin/master]
- `web/src/components/equation/EquationTools.vue:63` <Popover keep-dock-open trigger="hover" :open-delay="200" :close-delay="150"> [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:457` * menu with it, under the reader. glass's DropdownMenu has no 'keep-dock-open' [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:716` <Popover keep-dock-open :open="aboutOpen" @update:open="onAboutOpen"> [origin/master]
- `web/src/components/auth/UserSlugBar.vue:44` * does through 'keep-dock-open'; glass's DropdownMenu has no such prop). */ [f62g]
- `web/src/components/auth/UserSlugBar.vue:375` <Popover v-else keep-dock-open :open="showLogin" @update:open="(open) => (open ? (showLogin = true) : closeLogin())"> [f62g]
- `web/src/components/layout/AppDock.vue:713` <Popover keep-dock-open :open="aboutOpen" @update:open="onAboutOpen"> [f62g]
- `web/src/components/auth/UserSlugBar.vue:377` <Popover keep-dock-open> (imported from glass) [origin/master]
- `web/src/components/equation/EquationTools.vue:63` <Popover keep-dock-open> (imported from glass) [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:716` <Popover keep-dock-open> (imported from glass) [origin/master]
- `web/src/components/auth/UserSlugBar.vue:375` <Popover keep-dock-open> (imported from glass) [f62g]
- `web/src/components/layout/AppDock.vue:713` <Popover keep-dock-open> (imported from glass) [f62g]

**daraksha** (5 lines):

- `src/scripture/TextSeat.vue:12` * glass's own 'keep-dock-open' (its popover reaches the enclosing dock through glass's dock context; no hold of the [origin/master, ship-1204]
- `src/scripture/TextSeat.vue:62` <Popover v-model:open="open" keep-dock-open> [origin/master, ship-1204]
- `src/shell/ControlsSeat.vue:22` * 'keep-dock-open' (scripture/TextSeat.vue). [origin/master, ship-1204]
- `src/shell/dockHold.ts:3` * component tree: glass's 'keep-dock-open' and its Slider's own hold never reach the dock (glass, 2026-11-12). [origin/master, ship-1204]
- `src/scripture/TextSeat.vue:62` <Popover keep-dock-open> (imported from glass) [origin/master, ship-1204]

**gaggle** (6 lines):

- `dashboard/src/report/page/DockChapters.vue:28` <Popover v-model:open="open" keep-dock-open> [site-r-w6]
- `dashboard/src/report/page/DockSheets.team.vue:32` <Popover v-model:open="open" keep-dock-open> [site-r-w6]
- `dashboard/src/report/page/dock/DockLevels.vue:37` <Popover v-if="compact" v-model:open="open" keep-dock-open> [site-r-w6]
- `dashboard/src/report/page/DockChapters.vue:28` <Popover keep-dock-open> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/DockSheets.team.vue:32` <Popover keep-dock-open> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/dock/DockLevels.vue:37` <Popover keep-dock-open> (imported from glass) [site-r-w6]

*Keys:* `keepDockOpen`, `Popover-keepDockOpen` (lines matching `keep-dock-open|keepDockOpen`).

**Reading.** Four sites set `keep-dock-open` on glass's Popover: the sci dashboards (`dashboards/svf/tool/docks/ChangesPopover.vue:51`, `ToolDocks.vue:294` and `:391`, at `u/o68-int1-sci`, `u/o68-mapdata-sci` and `u/o68-figs-sci`; the Popover from `@mkbabb/glass-ui/popover`, `ChangesPopover.vue:7`), fourier (`EquationTools.vue:63`, `AppDock.vue:716`/`:713`, `UserSlugBar.vue:377`/`:375`), daraksha (`src/scripture/TextSeat.vue:62`), gaggle (`DockChapters.vue:28`, `DockSheets.team.vue:32`, `dock/DockLevels.vue:37`). Round 2 quoted the sci lines and then counted three sites; round 3's mount reader lists the four (`readings/r3-props.tsv`, row `keepDockOpen`).

**MIGRATION.** Removed. A Popover opened from a dock's seat holds the dock open by itself from the dock release. The sci dashboards, fourier, daraksha and gaggle delete `keep-dock-open` (three, three, one and three lines).

### The dock tokens RULINGS-6 defers to 12.0.0

**Definition on release/11.2.0.** `--dock-plate-collapsed-tier` (`src/components/dock/styles/shell.css:129`), `--dock-open-pitches` (`run.css:123`), `--dock-open-seat` (`run.css:124`), and `--dock-icon-padding`, a knob with no declaration that `controls/icon-button.css:43` reads. RULINGS-6's other 12.0.0 items are read in section 2c.

Glass readers on the tree, by file: demo 1, src 6, tests-visual 2, tests 1. Code lines in `src` (comments left out), the first 6 of 17:

- `src/components/dock/styles/controls/icon-button.css:36` '.glass-dock .dock-icon-button { padding: var(--dock-icon-padding,
- `src/components/dock/styles/controls/icon-button.css:41` standalone icon button (outside a dock) keeps only its '--dock-icon-padding'
- `src/components/dock/styles/controls/icon-button.css:43` padding: var(--dock-icon-padding, 0);
- `src/components/dock/styles/dock.css:119` var(--dock-plate-collapsed-tier) +
- `src/components/dock/styles/dock.css:122` var(--dock-plate-collapsed-tier)
- `src/components/dock/styles/index.css:207` the vertical dock's '--dock-open-pitches: 2' override must reach its own subtree. The


**atlas** (3 lines):

- `src/design/tokens/space.css:31` THE AX.W06 --dock-icon-padding BRIDGE IS RETIRED on the published 4.1.0 cut (J-GLASS arm a). [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:223` --dock-open-pitches: 1; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:176` --dock-open-pitches: 1; [u/lv-atlas]

**Home Assistant** (12 lines):

- `frontend/src/tiles/css/tabs.css:59` (R14-D23): glass-ui's declared count of pitches its open seat spans ('--dock-open-pitches', 3 by [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/css/tabs.css:62` --dock-open-pitches: 1; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/css/tabs.css:69` --dock-open-seat: auto; [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:9` * Variants ('shell.md' section 2): A, five icon seats with '--dock-open-pitches: 1'; B, the [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:42` /** '--dock-open-pitches' for B and C: glass-ui's 3, or G3's 4 when the longest word clips. */ [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:254` o.variant === "A" ? undefined : { "--dock-open-pitches": String(o.pitches) } [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/probe.css:49` --dock-open-pitches: 1; [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/probe.css:51` --dock-open-seat: 56px; [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r12_u1.witness.ts:305` // budget, glass-ui's '--dock-open-pitches'): the longest page name and a short one. [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:91` expect(rule(tabs, ".shell-dock:not([data-worded])")).toMatch(/--dock-open-pitches: 1;/); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:92` expect(tabs).not.toMatch(/--dock-open-pitches: 4;/); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:94` expect(rule(tabs, ".shell-dock[data-worded]")).toMatch(/--dock-open-seat: auto;/); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (3 lines):

- `demo/shell/dock/ActionBarToggle.vue:162` '.glass-dock .dock-icon-button { padding: var(--dock-icon-padding, …) }' [origin/master, val-431]
- `demo/shell/dock/ActionBarToggle.vue:164` the padding a dock seat wears is read from '--dock-icon-padding'; the seat [origin/master, val-431]
- `demo/shell/dock/ActionBarToggle.vue:168` --dock-icon-padding: 0.5rem 0.75rem; [origin/master, val-431]

**fourier** (1 line):

- `web/src/components/layout/AppDock.vue:131` * gives a current seat three pitches of the run ('--dock-open-seat'), which [origin/master, f62g]

**daraksha** (2 lines):

- `src/scripture/HeadDock.vue:192` --dock-icon-padding: calc((var(--hd-seat) - var(--hd-drawn)) / 2); [origin/master, ship-1204]
- `src/shell/SiteDock.vue:376` --dock-icon-padding: 0px; [origin/master, ship-1204]

**slides** (3 lines):

- `src/deck/DeckPager.vue:104` :has([aria-current]) at 'inline-size: var(--dock-open-seat)' (the one-current- [npig]
- `src/deck/DeckView.vue:248` --dock-icon-padding: 0; [npig]
- `src/decks/parkway-lab/theme.css:42` --dock-plate-collapsed-tier: 0.86; [npig]

*Keys:* `dock-12-tokens` (lines matching `--dock-plate-collapsed-tier|--dock-icon-padding|--dock-open-pitches|--dock-open-seat|fitCurve|fit-curve`).

**Reading.** Each token has site writers: `--dock-icon-padding` at value.js (`ActionBarToggle.vue:168`), daraksha (`HeadDock.vue:192`, `SiteDock.vue:376`) and slides (`DeckView.vue:248`); `--dock-open-pitches` at atlas (`Dock.css:223`) and Home Assistant (`tiles/css/tabs.css:62`, its tests); `--dock-open-seat` at Home Assistant (`tabs.css:69`); `--dock-plate-collapsed-tier` at slides (`decks/parkway-lab/theme.css:42`).

**MIGRATION.** Removed. `--dock-plate-collapsed-tier`, `--dock-open-pitches` and `--dock-open-seat` do nothing on the release candidate, and the lines that set them are deleted. `--dock-icon-padding` is different: the three sites that set it (value.js `ActionBarToggle.vue:168`, daraksha `HeadDock.vue:192`, slides `DeckView.vue:248`) set their seats' padding with it, and in 12.0.0 a seat's padding follows the dock's one base size (LF-1, Z-21, `RULINGS-6.md:195`), so each reads its seats on the release candidate and sets the base size if the padding moved. Deleted lines: value.js one, daraksha two, slides two, atlas one, Home Assistant three (and its tests that read them).

## 2b. W-I.8's own 12.0.0 row (Z-12)

Z-12 is "W-I.8's 12.0.0 row: the `beside` slot (R-6), and `.plate` moves" (`RELEASE-TRAIN.md:565`). W-I.8 lists the row in full (`W-I.8.md:36`, its API table at `:221-222`, its files table at `:230`): the fission seat behind R-6's readings; a press-opened dock lingers when focus leaves; every DockControl is a `.plate`; `--dock-morph-t` and the two unread stagger tokens are deleted; Popover's `keepDockOpen` is deleted (section 2). The two stagger tokens are already gone on the base (`layers.css:308`, `shell.css:89-90`), so they need no row. Round 1 had no section for this row.

### --dock-morph-t and its successor --dock-expand-t (Z-12)

**Definition on release/11.2.0.** `--dock-morph-t` is registered at `src/components/dock/styles/index.css:109` (`@property`, `<number>`, inherits) and written on the dock's root by `useDockMorph.ts:102` and `:107` (cleared at `:68`), read back by `dockMorphMeasure.ts:328`. On the base `--dock-expand-t` is neither written by script nor registered: four class rules derive it (`styles/morph.css:51-66`: 1 open, 0 folded, `var(--dock-morph-t)` while opening and `calc(1 - var(--dock-morph-t))` while folding). R-10: "`--dock-morph-t` keeps master's meaning through 11.2.0 and is deleted in 12.0.0", and `--dock-expand-t` "drives paint only" (C-8).

**The line the deletion lands on.** 12.0.0 follows 11.3.0, the dock-redesign minor, which carries W-I.8's carrier (`RELEASE-TRAIN.md:36`; T-1 at `:484`). On `bl/dock/wi8` (`eeda4cc64`) the carrier writes `--dock-expand-t` on the root's `style` as a number (`e.toFixed(4)`, `useDockBody.ts:1005-1009`): at its first layout read (`:714`), on every frame of a travel (`:1019`) and at each rest (`:1180`). It writes `--dock-morph-t` only while a posture travels (`:1022`) and removes it at rest (`:1177`). Its stylesheet keeps the two class values (`styles/morph.css:17-24`) and drops the `[data-morphing]` derivation. It has no size scale and no region shift: no `src` line on the branch names `--dock-size-scale` or `--dock-region-shift`. W-I.8's G-9 reads the root's progress present at rest and through every travel, GREEN in both engines with a plant that removes the root's write (`design/dock/wi8/MEASURE-9.md:23`, `:72`).

Glass readers on the tree, by file: src 22, tests-visual 6, tests 6. Code lines in `src` (comments left out), the first 10 of 80:

- `src/components/dock/GlassDock.vue:369` size is a ratio-FREE blend off '--dock-morph-t' (shape.css), so the unbounded
- `src/components/dock/GlassDock.vue:703` '--dock-morph-t' chrome) but is not part of a face crossfade — it
- `src/components/dock/GlassDock.vue:804` reveal rides the dock's OWN '--dock-morph-t' glide (the box
- `src/components/dock/composables/dockMorphMeasure.ts:328` const t = Number.parseFloat(root.style.getPropertyValue("--dock-morph-t"));
- `src/components/dock/composables/dockMorphMeasure.ts:1585` [root, "--dock-morph-t", "1"],
- `src/components/dock/composables/dockMorphMeasure.ts:1685` : withOverrides([[root, "--dock-morph-t", "1"]], () => span(pane, a));
- `src/components/dock/composables/useDockMorph.ts:68` element.style.removeProperty("--dock-morph-t");
- `src/components/dock/composables/useDockMorph.ts:97` element.style.getPropertyValue("--dock-morph-t"),
- `src/components/dock/composables/useDockMorph.ts:102` element.style.setProperty("--dock-morph-t", '${from}');
- `src/components/dock/composables/useDockMorph.ts:107` root()?.style.setProperty("--dock-morph-t", '${value}');


**atlas** (17 lines):

- `src/platform/chrome/dock/Dock.css:103` J-GLASS owns ONLY the dock's glass SURFACE (the rim light / plate-bg on the '--dock-morph-t' [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:109` --dock-morph-t: 1; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:119` var(--card) calc(62% + 8% * var(--dock-morph-t)), [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:123` --dock-rim-strength: calc(0.5 + 0.5 * var(--dock-morph-t)); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/useRailPosture.ts:10` // The block edge cannot ride it. When a close starts, glass reads its end box with '--dock-morph-t' [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/useRailPosture.ts:39` const m = px(root, "--dock-morph-t"); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:74` J-GLASS owns ONLY the dock's glass SURFACE (the rim light / plate-bg on the '--dock-morph-t' [u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:80` --dock-morph-t: 1; [u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:90` var(--card) calc(62% + 8% * var(--dock-morph-t)), [u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:94` --dock-rim-strength: calc(0.5 + 0.5 * var(--dock-morph-t)); [u/lv-atlas]
- `src/platform/chrome/dock/Dock.css:40` crest: the inline edge on glass's '--dock-expand-t', as the width does (below), and the block [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.css:46` var(--cp-inset, 1.25rem) + (1 - var(--usf-rail-t, var(--dock-expand-t, 1))) * var(--_rail-rest-shift) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**daraksha** (7 lines):

- `src/shell/SiteDock.vue:85` * ('--dock-morph-t', read through the dock's own '--dock-expand-t': 0 folded, 1 open, continuous through a [origin/master, ship-1204]
- `src/shell/SiteDock.vue:100` const m = parseFloat(el.style.getPropertyValue("--dock-morph-t")); [origin/master, ship-1204]
- `src/shell/SiteDock.vue:98` // glass's own reading of its progress (its '--dock-expand-t'): the morph's value while it runs, else 0 or 1. [origin/master, ship-1204]
- `src/shell/SiteDock.vue:581` the plate's own progress (glass's '--dock-expand-t', 0 folded to 1 open, on the dock's spring, continuous [origin/master]
- `src/shell/SiteDock.vue:585` --fold-t: var(--dock-expand-t, 1); [origin/master]
- `src/shell/SiteDock.vue:580` the plate's own progress (glass's '--dock-expand-t', 0 folded to 1 open, on the dock's spring, continuous through a [ship-1204]
- `src/shell/SiteDock.vue:587` --fold-t: var(--dock-expand-t, 1); [ship-1204]

**gaggle** (4 lines):

- `dashboard/scripts/capture/rw6-fold.mjs:56` return { t: Math.round(performance.now()), open: d.classList.contains("expanded"), morph: d.hasAttribute("data-morphing"), mt: d.style.getPropertyValu [site-r-w6]
- `dashboard/src/report/styles/dock.css:79` opacity: clamp(0, calc((0.42 - var(--dock-morph-t)) / 0.12), 1); [site-r-w6]
- `dashboard/src/report/styles/dock.css:89` opacity: clamp(0, calc((0.12 - var(--dock-morph-t)) / 0.12), 1); [site-r-w6]
- `dashboard/src/report/styles/dock.css:82` --child-reveal: clamp(0, calc((var(--dock-expand-t) - 0.26 - var(--dock-stagger-onset) * 0.25) / 0.1), 1); [site-r-w6]

Built copies of glass, not readers: Home Assistant 8 files, value.js 2 files.

*Keys:* `--dock-morph-t`, `--dock-expand-t`.

**Reading.** Three sites read `--dock-morph-t` at their newest refs:

- atlas sets it to 1 on its own dock and paints from it (`src/platform/chrome/dock/Dock.css:109`, `:119`, `:123`) and reads it in script (`src/platform/chrome/dock/composables/useRailPosture.ts:39`), at `u/o65-maps-atlas`, `u/o68-figs-atlas` and `u/rc4-atlas` (`:80`, `:90`, `:94` at `u/lv-atlas`);
- daraksha reads it in script (`src/shell/SiteDock.vue:100`, both refs);
- gaggle fades two children by it (`dashboard/src/report/styles/dock.css:79`, `:89`, `site-r-w6`), and a capture script reads it (`dashboard/scripts/capture/rw6-fold.mjs:56`).

The successor already has readers: atlas (`Dock.css:46`, `:49`, `:84`), daraksha (`SiteDock.vue:587` at `ship-1204`) and gaggle (`dock.css:82`).

**Whether a script can read the successor** (`tools/r3/expand-t.mjs`; Chromium 149 under `guarded`, WebKit 26.5 under `guarded --exclusive webkit`; the two engines read the same in every row):

| rules | state | `style.getPropertyValue` | `getComputedStyle` |
| --- | --- | --- | --- |
| 11.2.0's | collapsed, expanded at rest | `""` | `"0"`, `"1"` |
| 11.2.0's | folding, travel 0.4 | `""` | `"calc(1 - 0.4)"`, NaN to `parseFloat` |
| 11.2.0's | opening, travel 0.35 | `""` | `"0.35"` |
| 11.2.0's, with `--dock-expand-t` registered as `<number>` | folding, travel 0.4 | `""` | `"0.6"` |
| 11.3.0's carrier | collapsed, expanded at rest | `"0.0000"`, `"1.0000"` | the same |
| 11.3.0's carrier | folding at 0.6, opening at 0.35 | `"0.6000"`, `"0.3500"` | the same |

So round 2's successor fails on 11.2.0, as the round-2 critic found in both engines, and holds from 11.3.0: the carrier writes the number on the root's `style`, so the read the two scripts already make works with the name changed. If 12.0.0's carrier derives the token in CSS again, it registers it as `<number>` and the row says to read it with `getComputedStyle` (the fourth row). The row is written for 11.3.0's carrier and says so.

**Each site's change.**

- daraksha's `SiteDock.vue:98-101` already computes the successor's value from the morph value and the posture class, and its comment asks glass to publish the progress as a token (`:88`). From 11.3.0 it reads `parseFloat(el.style.getPropertyValue("--dock-expand-t"))`, one line in place of three.
- atlas's `useRailPosture.ts:37-52` copies the same scalar, and while a collapse holds a region by its shift it multiplies it by glass's size scale (`:43-51`, reading the two widths at `:47-49`). Its header says the block edge cannot ride `--dock-expand-t` because glass's endpoint measure forces `--dock-morph-t` to 1 (`:10-17`). 11.3.0's carrier has none of the three: no endpoint measure (it reads a posture's box only when it rests in it, RU-17), no size scale and no region shift. So the branch at `:44-51` never runs from 11.3.0 (`:45` returns first), and in 12.0.0 atlas deletes it and reads `--dock-expand-t` from the root's style in place of `:38-42`. Whether its block edge can then ride the token in CSS, as its inline edge does (`Dock.css:46-49`), atlas reads on the candidate; W-I.8 has the README tell consumers not to size or shape a box from it (`W-I.8.md:142`).
- atlas also pins `--dock-morph-t: 1` on `.usf-dock` (`Dock.css:109`), so its plate reads `62% + 8% * 1`, 70 % card, and a rim of 1 at every rest (`:119`, `:123`; glass's inline value overrides the pin only mid-travel). A straight swap to `--dock-expand-t` would make its folded rest 62 % card and a half rim. The faithful port deletes `:109` and writes the two at their rest values, 70 % and 1.
- gaggle's two fold rules (`dock.css:79`, `:89`) apply only while the dock morphs. `:79` reads the travel's progress while opening (`:89` wins while folding), and there the progress is `--dock-expand-t`. `:89` reads it while folding, where the progress is `1 - var(--dock-expand-t)`: `opacity: clamp(0, calc((0.12 - (1 - var(--dock-expand-t))) / 0.12), 1)`. The witness reads gaggle's leaving layer under its rules on 11.2.0 and under the rewrite on 11.3.0's carrier: 0.666667 at 0.04 of a fold, 0 at 0.4, 0.583333 at 0.35 of an unfold, the same in both engines. A straight swap at `:89` would hide the leaving face from the first frame. Its capture script (`dashboard/scripts/capture/rw6-fold.mjs:56`) records `--dock-expand-t` instead.

**MIGRATION.** `--dock-morph-t` is removed. Read `--dock-expand-t`: 1 open, 0 folded, moving with the plate. From 11.3.0 the dock writes it on its root's `style` at mount, at every rest and on every frame of a travel, so a script reads it the way it read `--dock-morph-t`, and a rule that read the travel's progress reads `var(--dock-expand-t)` while the dock opens and `calc(1 - var(--dock-expand-t))` while it folds. atlas deletes `Dock.css:109` and writes `:119` and `:123` at their rest values, and in `useRailPosture.ts` reads the token in place of `:38-42` and deletes `:43-51`; daraksha reads it at `SiteDock.vue:100` in place of `:99-101`; gaggle rewrites `dock.css:79` and `:89` and its capture script's `:56`.

### Every DockControl a `.plate` (Z-12)

**Definition on release/11.2.0.** On the base a DockControl paints its face through the shared `.glass-capsule` (`DockControl.vue:15-25`) and the dock's seat fills: `--dock-control-hover-bg` (`src/styles/tokens/sizing.css:225`), `--dock-control-active-bg` (`:226`) and `--dock-control-press-bg` (`:279`), with dark values at `tokens/dark-arm.css:299-301`. W-I.8 and W-B.17 put `.plate` on every DockControl in 12.0.0 (`W-I.8.md:36`; `W-B.17.md:513`, "in the commit that deletes the gleam"; BM.md §8). `.plate` is W-B.17's, on `bl/intent/proto` until the dock-redesign minor; it paints one flat fill on the control's own `::before` (`plate.css:3`, `:14` there), and "the dock seat's rest-fill token and `--plate-tone` are one token" (`W-B.17.md:513`). The 11.3.0 seat values ship through the dock's own fill tokens (T-5, RU-132), so this default change is 12.0.0's alone (T-23, withdrawn).

Glass readers on the tree, by file: src 8, tests-visual 1, tests 1. Code lines in `src` (comments left out), the first 6 of 25:

- `src/components/dock/styles/controls/icon-button.css:116` background-color: var(--dock-icon-hover-bg, var(--dock-control-hover-bg));
- `src/components/dock/styles/controls/icon-button.css:122` glass-darken ('--dock-control-press-bg', a tier below resting) alongside
- `src/components/dock/styles/controls/icon-button.css:124` scale-only). Token-first — a consumer retunes via '--dock-control-press-bg'. */
- `src/components/dock/styles/controls/icon-button.css:126` background-color: var(--dock-control-press-bg);
- `src/components/dock/styles/controls/icon-button.css:195` reads the vertical dock's "selected reads as glass" tier ('--dock-control-active-bg',
- `src/components/dock/styles/controls/icon-button.css:213` --dock-control-active-bg,


**Home Assistant** (1 line):

- `tests/frontend/unit/tiles/views_r11_look.test.ts:79` expect(tokens).not.toMatch(/--dock-control-active-bg/); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (5 lines):

- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:401` background-color: var(--dock-control-hover-bg); [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:404` background-color: var(--dock-control-press-bg); [origin/master, val-431]
- `e2e/smoke/w12-dock.spec.ts:18` * '--dock-control-hover-bg' token, and every corner radius is at least [origin/master, val-431]
- `e2e/smoke/w12-dock.spec.ts:84` probe.style.background = "var(--dock-control-hover-bg)"; [origin/master, val-431]
- `e2e/smoke/w12-dock.spec.ts:464` // view-select trigger open (aria-expanded=true → --dock-control-active-bg) [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/app/dock/ChromeDock.vue:68` // '.glass-dock.vertical .dock-icon-button:is(.is-active, …)::before' — a [origin/master, kf662]

**daraksha** (9 lines):

- `src/scripture/HeadDock.vue:194` --dock-control-hover-bg: var(--hd-hover); [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:196` --dock-control-press-bg: var(--hd-press); [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:197` --dock-control-active-bg: var(--hd-rest); [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:390` --dock-control-hover-bg: color-mix(in oklch, var(--foreground) 8%, transparent); [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:269` .hd :deep(.dock-icon-button) { [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:355` .hd :deep(.dock-icon-button), [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:369` .hd :deep(.dock-icon-button), [origin/master]
- `src/styles.css:126` :is(.glass-dock, .dock-layer-tab, .dock-icon-button, .dock-tab-button, .dock-select-trigger, .dock-dropdown-trigger) { [origin/master]
- `src/styles.css:127` :is(.glass-dock, .dock-layer-tab, .dock-icon-button, .dock-tab-button, .dock-select-trigger, .dock-dropdown-trigger) { [ship-1204]

**gaggle** (5 lines):

- `dashboard/src/report/kit/Switch.vue:221` background: var(--dock-control-active-bg, var(--plate-press)); [site-r-w6]
- `dashboard/src/report/styles/dock.css:54` --dock-control-active-bg: var(--plate-press); [site-r-w6]
- `dashboard/src/App.vue:169` --dock-control-active-bg: var(--dock-active); [tranche-c]
- `dashboard/scripts/test/report/rw4fix.test.ts:149` expect(["page/PageDock.vue", "styles/dock.css"].map((f) => src(f)).join("\n")).toMatch(/\.r-dock-seat :is\([^)]*\.dock-icon-button[^)]*\)::before \{\s [site-r-w6]
- `dashboard/src/report/styles/dock.css:133` .r-dock-seat :is(.dock-icon-button, .dock-tab-button, .dock-select-trigger, .dock-dropdown-trigger)::before { [site-r-w6]

**slides** (1 line):

- `src/deck/DeckView.vue:255` .deck-dock :is(.dock-icon-button, .dock-select-trigger) svg { [npig]

*Keys:* `dock-control-fill`, `dock-seat-paint` (lines matching `--dock-control-|::before|:deep|:is\(`).

**Reading.** What a site sees: the seat's hover, press and current fills come from the plate, drawn on the seat's `::before`. Sites that set the seat fills or paint the seat's `::before` at their newest refs:

- daraksha sets all three fills on its scripture docks (`src/scripture/HeadDock.vue:194`, `:196`, `:197`; `src/scripture/PhraseTray.vue:390`);
- gaggle sets `--dock-control-active-bg` (`dashboard/src/report/styles/dock.css:54`), reads it in its own Switch (`dashboard/src/report/kit/Switch.vue:221`), and paints the seat's `::before` (`dashboard/src/report/styles/dock.css:133`, `.r-dock-seat :is(.dock-icon-button, …)::before`, asserted by `rw4fix.test.ts:149`); its `tranche-c` line sets the token too (`dashboard/src/App.vue:169`);
- value.js reads the hover and press fills outside a dock (`demo/picker/controls/ComponentSliders/ConsoleRail.vue:401`, `:404`) and in an e2e probe (`e2e/smoke/w12-dock.spec.ts:84`);
- daraksha's `:deep(.dock-icon-button)` rules (`HeadDock.vue:269`, `:355`), the invitation's `.dock-tab-button` rules (`src/styles.css:2151`, `:2467`, `:2485`), speedtest's (`src/design/index.css:311-319`) and slides' glyph rule (`src/deck/DeckView.vue:255`) restyle the seat by class; they keep matching, since the classes stay, but they now sit over the plate's paint.

Whether the three `--dock-control-*-bg` tokens stay as the plate's inputs or give way to the plate's own tokens is for the lane to state; W-B.17's one line ("one token") leaves it open.

**MIGRATION.** Every `DockControl` is a `.plate`: its hover, press and current fills are the plate's, drawn on the control's `::before`. A rule of your own on a seat's `::before` now paints over the plate; move it to the plate's tokens. If the lane keeps the dock's fill tokens as the plate's inputs, daraksha's and gaggle's lines keep working; if not, each moves to the plate's token. gaggle rewrites `dock.css:133` and its test; daraksha, value.js, the invitation, speedtest and slides read their seats on the release candidate.

### A press-opened dock lingers when focus leaves (Z-12)

**Definition on release/11.2.0.** On the base a dock with `expandOn="press"` closes at once when focus leaves it and every overlay opened from it (`W-I.8.md:89`: "today. In 12.0.0 it lingers there"; `useDockState.ts:219-222`, `:320`, `:427-443`). In 12.0.0 it folds after its linger, as a hover-opened dock does (`--dock-linger`, 6 s, growing with the visit to `--dock-linger-max`, 12 s; R-2). No name changes; a mounted dock behaves differently.

Glass readers on the tree, by file: demo 5, src 1, tests-visual 5, tests 1. Code lines in `src` (comments left out):

- `src/components/dock/composables/useDockState.ts:597` does a dock under 'expandOn: "press"': hover neither opens it nor starts its


**atlas** (3 lines):

- `src/charts/frame/PlateReadingDock.vue:66` expand-on="press" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/browser/charts/frame/PlateDock.browser.spec.ts:4` // sweep (hover opens nothing) needs glass's 'expandOn: "press"', so it runs once installed glass [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateDock.browser.spec.ts:4` // sweep (hover opens nothing) needs glass's 'expandOn: "press"', so it runs once installed glass [u/lv-atlas]

**fourier** (1 line):

- `web/src/components/shared/StageDock.vue:96` expand-on="press" [origin/master, f62g]

**daraksha** (2 lines):

- `src/scripture/PhraseTray.vue:34` * The fold opens on a press of its ⋯ alone (glass's 'expand-on="press"'): a hover's dwell or a press on Close opened it [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:235` <GlassDock :collapse="canPaste ? 'closed' : false" expand-on="press" backdrop-mode="static" fit-content dir="ltr" aria-label="Phrase" collapsed-label= [origin/master, ship-1204]

**gaggle** (1 line):

- `dashboard/src/report/page/dock/DockMain.vue:141` :expand-on="coarse ? 'press' : 'hover'" [site-r-w6]

**invitation and tracker** (1 line):

- `src/parts/SiteDock.vue:261` :expand-on="coarse ? 'press' : 'hover'" [text-1205, refine]

*Keys:* `expandOn-h`, `ControlsDock-tags` (lines matching `press`).

**Reading.** Six docks open on a press at their newest refs (`readings/tags-GlassDock.tsv`): atlas `src/charts/frame/PlateReadingDock.vue:63` (`expand-on="press"`, folding only on a phone); fourier `web/src/components/shared/StageDock.vue:91`; daraksha `src/scripture/PhraseTray.vue:235`; gaggle `dashboard/src/report/page/dock/DockMain.vue:135` and the invitation `src/parts/SiteDock.vue:257` (both `coarse ? 'press' : 'hover'`); Home Assistant `frontend/src/tiles/shell_dock.ts:243` (`expandOn: expandOnOf(coarse.value)`, through `h()`). On a coarse pointer each of them now stays open up to the linger after the reader moves on. None of them closes the dock itself on focus leaving.

**MIGRATION.** A dock that opens on a press (`expandOn="press"`) no longer folds the moment focus leaves it; it folds after its linger, like a dock opened by hover. To fold at once, call the dock's exposed `collapse()` from your own focus handler. No site changes a line; atlas, fourier, daraksha, gaggle, the invitation and Home Assistant read their press-opened docks on the release candidate.

### The `beside` slot (Z-12, additive)

**Definition on release/11.2.0.** R-6's fission seat with its neck, behind R-6's readings (`W-I.8.md:36`, `:221`: "`GlassDock` slots | `beside` | 12.0.0, behind R-6's crop"). BM-12's goo builds on it (BM.md §8 item (a)).

**Reading.** A new slot removes and renames nothing, so it has no MIGRATION row; the CHANGELOG names it when it lands. M-26's capsule slot (rc.5) is the 11.x split; BM.md §8 asks BL to re-place the goo on it.


## 2c. RULINGS-6's 12.0.0 row, read on the wi8 branch

Read with `git -C ~/Programming/glass-ui show bl/dock/wi8:docs/tranches/BL/design/dock/wi8/RULINGS-6.md` (the branch at `eeda4cc64`, 2026-12-01), never checked out. Its WAITS table holds the row at `:196`: "the defaults of `collapse` and `fitContent`; `shape`'s two unused values and `shape.css`; `fitCurve` (question 5); the switcher itself; `DockControl`'s `type`, `as`, `asChild`; the 14 unused types; about 104 unused custom properties; `--dock-open-pitches`, `--dock-open-seat`, `--dock-plate-collapsed-tier`, `--dock-icon-padding`, the four output names | 12.0.0 | each changes what a mounted dock does or what a site's CSS sets, which a minor release does not do (RU-48, RU-35, RU-28)", and at `:199` "the gliding mark, the seat's material, whole seats on a vertical run | 12.0.0". The counts come from the dock usage audit (`docs/tranches/BL/audit/dock-usage/SURFACE.md`, read at v11.0.2) and RU-35 (`RULINGS-4.md:117-137`). The switcher is section 1; DockControl's three props are section 2; the four tokens are section 2's last row. Round 1 declined the rest ("counted on the wi8 branch, not here"); each is read below on the base.

### The defaults of `collapse` and `fitContent` (RULINGS-6)

**Definition on release/11.2.0.** `collapse` defaults to `"closed"` (`src/components/dock/GlassDock.vue:98`, documented at `useDockShellProps.ts:94-103`) and `fitContent` to `false` (`useDockShellProps.ts:194`). RU-48 (`RULINGS-5.md:108-110`): "The defaults of `collapse` and `fitContent` do not flip in 11.2.0 … They flip in 12.0.0 with the audit's surface." The audit read `collapse` pinned to `false` on 15 of 29 docks and `fitContent` true on 20 of 29 (`INPUT-dock-usage-2026-11-15.md:14`). No record states the new values; the audit's counts point to `collapse: false` and `fitContent: true`, and its COMPOSITIONS.md proposes that `collapse` name what folds the dock (never, idle, press, room, scroll), which would change the prop's values too.

Glass readers on the tree, by file: demo 24, src 2, tests-visual 30, tests 23. Code lines in `src` (comments left out):

- `src/components/dock/README.md:7` <GlassDock :collapse="false"> (glass)


**atlas** (17 lines):

- `src/charts/frame/PlateControls.vue:153` <GlassDock :collapse="false"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateDock.vue:456` <GlassDock collapse="closed"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateDock.vue:461` <GlassDock :collapsed-label="'Tools for ${title}'"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateReadingDock.vue:65` <GlassDock :collapse="phone ? 'closed' : false"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateReadingDock.vue:67` <GlassDock :collapsed-label="'Download and share ${title}'"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/scene/StickyScene.vue:180` <GlassDock :collapse="false"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/interaction/EntityDetail.vue:797` <GlassDock :collapse="false"> (imported from glass) [u/o65-maps-atlas]
- `src/platform/chrome/dock/Dock.vue:597` <GlassDock :collapse="homeRail ? false : 'closed'"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:687` <GlassDock :collapse="false"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateDock.vue:352` <GlassDock collapse="closed"> (imported from glass) [u/lv-atlas]
- `src/charts/frame/PlateDock.vue:357` <GlassDock :collapsed-label="'Tools for ${title}'"> (imported from glass) [u/lv-atlas]
- `src/platform/chrome/dock/Dock.vue:581` <GlassDock :collapse="homeRail ? false : 'closed'"> (imported from glass) [u/lv-atlas]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (25 lines):

- `dashboards/home/hero/HeroStage.vue:96` <GlassDock :collapse="false"> (imported from glass) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/home/hero/HeroStage.vue:99` <GlassDock fit-content> (imported from glass) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/sci/update/parts/UpdateFrontMatter.vue:79` <GlassDock :collapse="false"> (imported from glass) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/sci/update/parts/UpdateFrontMatter.vue:82` <GlassDock fit-content> (imported from glass) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/ToolMap.vue:306` <GlassDock :collapse="false"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/ToolMap.vue:309` <GlassDock fit-content> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/ToolMap.vue:310` <GlassDock :collapsed-label="MAP_DOCK.name"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/YearChart.vue:147` <GlassDock :collapse="false"> (imported from glass) [u/o68-int1-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/YearChart.vue:150` <GlassDock fit-content> (imported from glass) [u/o68-int1-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/YearChart.vue:151` <GlassDock :collapsed-label="CHART_DOCK.name"> (imported from glass) [u/o68-int1-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:207` <GlassDock :collapse="false"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:209` <GlassDock fit-content> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- and 13 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (10 lines):

- `frontend/src/tiles/shell_dock.ts:13` * It stands folded at first ('collapse: "closed"') and never folds on a click or a press (R15-D1, [apx/home-away-r5, master]
- `frontend/src/tiles/shell_dock.ts:248` collapse: "closed", [apx/home-away-r5, master]
- `frontend/src/tiles/shell_dock.ts:251` fitContent: true, [apx/home-away-r5, master]
- `tests/frontend/component/core/blur_block.component.ts:181` { shape: "pill", collapse: false, fitContent: true }, [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:249` collapse: false, [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/u7/dock_app.ts:250` fitContent: true, [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r12/board/parts.ts:50` { shape: "pill", collapse: false, fitContent: true, "data-m": "dock" }, [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/shell_dock.ts:18` * It stands folded at first ('collapse: "closed"') and never folds on a click or a press (R15-D1, [apx/ui-r16]
- `frontend/src/tiles/shell_dock.ts:279` collapse: "closed", [apx/ui-r16]
- `frontend/src/tiles/shell_dock.ts:282` fitContent: true, [apx/ui-r16]

**value.js** (2 lines):

- `demo/shell/dock/Dock.vue:303` <GlassDock :collapse="isDesktop ? 'open' : false"> (imported from glass) [origin/master, val-431]
- `demo/shell/dock/Dock.vue:304` <GlassDock :fit-content="true"> (imported from glass) [origin/master, val-431]

**keyframes.js** (13 lines):

- `demo/app/dock/ChromeDock.vue:457` <GlassDock collapse="closed"> (imported from glass) [origin/master, kf662]
- `demo/app/dock/ChromeDock.vue:458` <GlassDock :fit-content="true"> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/pane/RibbonBar.vue:76` <GlassDock fit-content> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/pane/RibbonBar.vue:76` <GlassDock :collapse="false"> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/timeline/KeyframeTimeline.vue:76` <GlassDock fit-content> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/timeline/KeyframeTimeline.vue:76` <GlassDock :collapse="false"> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/transport/TransportDock.vue:39` <GlassDock :collapse="phoneDock ? false : 'closed'"> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/transport/TransportDock.vue:39` <GlassDock :fit-content="true"> (imported from glass) [origin/master, kf662]
- `test/demo/app/dock-context-slot-resolution.test.ts:81` <GlassDock collapse="open"> (imported from glass) [origin/master, kf662]
- `test/demo/app/mbabb-menu-dialogs.test.ts:62` <GlassDock collapse="open"> (imported from glass) [origin/master, kf662]
- `test/demo/app/mbabb-menu-self-hold.test.ts:76` <GlassDock collapse="open"> (imported from glass) [origin/master, kf662]
- `test/demo/app/mbabb-menu-share-keyboard.test.ts:68` <GlassDock collapse="open"> (imported from glass) [origin/master, kf662]
- and 1 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**fourier** (15 lines):

- `web/src/components/layout/AppDock.vue:616` <GlassDock collapse="closed"> (imported from glass) [origin/master]
- `web/src/components/layout/AppDock.vue:616` <GlassDock fit-content> (imported from glass) [origin/master]
- `web/src/components/paper/PaperTocDrawer.vue:137` <GlassDock fit-content> (imported from glass) [origin/master, f62g]
- `web/src/components/paper/PaperTocDrawer.vue:137` <GlassDock :collapse="false"> (imported from glass) [origin/master, f62g]
- `web/src/components/shared/StageDock.vue:88` <GlassDock :collapse="false"> (imported from glass) [origin/master, f62g]
- `web/src/components/shared/StageDock.vue:88` <GlassDock fit-content> (imported from glass) [origin/master, f62g]
- `web/src/components/shared/StageDock.vue:95` <GlassDock collapse="closed"> (imported from glass) [origin/master, f62g]
- `web/src/components/shared/StageDock.vue:97` <GlassDock fit-content> (imported from glass) [origin/master, f62g]
- `web/src/components/shared/StageDock.vue:99` <GlassDock :collapsed-label="label"> (imported from glass) [origin/master, f62g]
- `web/src/components/visualization/AnimationControls.vue:396` <GlassDock :collapse="false"> (imported from glass) [origin/master, f62g]
- `web/src/components/visualization/AnimationControls.vue:397` <GlassDock fit-content> (imported from glass) [origin/master, f62g]
- `web/src/components/visualization/EditorControlsDock.vue:92` <GlassDock :collapse="false"> (imported from glass) [origin/master, f62g]
- and 3 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**daraksha** (12 lines):

- `src/scripture/HeadDock.vue:86` <GlassDock :collapse="false"> (imported from glass) [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:235` <GlassDock :collapse="canPaste ? 'closed' : false"> (imported from glass) [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:235` <GlassDock fit-content> (imported from glass) [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:235` <GlassDock collapsed-label="Copy or paste"> (imported from glass) [origin/master, ship-1204]
- `src/shell/ControlsSeat.vue:181` <GlassDock :collapse="single() ? false : 'closed'"> (imported from glass) [origin/master, ship-1204]
- `src/shell/ControlsSeat.vue:181` <GlassDock :collapsed-label="label"> (imported from glass) [origin/master, ship-1204]
- `src/shell/SiteDock.vue:234` <GlassDock fit-content> (imported from glass) [origin/master, ship-1204]
- `src/shell/SiteDock.vue:234` <GlassDock :collapsed-label="'${page.label}: open the dock'"> (imported from glass) [origin/master, ship-1204]
- `src/shell/SiteDock.vue:281` <GlassDock :collapse="false"> (imported from glass) [origin/master, ship-1204]
- `src/shell/SiteDock.vue:281` <GlassDock fit-content> (imported from glass) [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.ts:19` { fitContent: true, collapsedLabel: "open the dock", class: "repro-dock" }, [origin/master, ship-1204]
- `test/glass-repro/dock-press-scroll.ts:19` { fitContent: true, collapsedLabel: "open the dock", class: "repro-dock" }, [origin/master, ship-1204]

**gaggle** (31 lines):

- `dashboard/proto/F2/App.vue:512` <GlassDock :collapse="false"> (imported from glass) [site-r-w6]
- `dashboard/proto/F2/App.vue:512` <GlassDock fit-content> (imported from glass) [site-r-w6]
- `dashboard/proto/F3/App.vue:494` <GlassDock collapse="open"> (imported from glass) [site-r-w6]
- `dashboard/proto/F3/App.vue:494` <GlassDock fit-content> (imported from glass) [site-r-w6]
- `dashboard/proto/F3/App.vue:494` <GlassDock collapsed-label="Show the slip controls"> (imported from glass) [site-r-w6]
- `dashboard/proto/F4/App.vue:709` <GlassDock collapse="open"> (imported from glass) [site-r-w6]
- `dashboard/proto/F4/App.vue:709` <GlassDock fit-content> (imported from glass) [site-r-w6]
- `dashboard/proto/F4/App.vue:709` <GlassDock collapsed-label="Show the depth controls"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/kit/KitDock.vue:64` <GlassDock :collapse="false"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/kit/KitDock.vue:64` <GlassDock fit-content> (imported from glass) [site-r-w6]
- `dashboard/proto/R/kit/KitDock.vue:64` <GlassDock collapsed-label="Show the page controls"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/page/PageDock.vue:67` <GlassDock :collapse="false"> (imported from glass) [site-r-w6]
- and 19 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (1 line):

- `src/deck/DeckView.vue:147` <GlassDock :collapse="false"> (imported from glass) [npig]

**invitation and tracker** (5 lines):

- `src/parts/SiteDock.vue:259` <GlassDock fit-content> (imported from glass) [text-1205, refine]
- `src/parts/SiteDock.vue:260` <GlassDock collapse="open"> (imported from glass) [text-1205, refine]
- `src/parts/SiteDock.vue:264` <GlassDock :collapsed-label="'Open the dock. On top: ${top.word}'"> (imported from glass) [text-1205, refine]
- `src/parts/SiteDock.vue:307` <GlassDock :collapse="false"> (imported from glass) [text-1205, refine]
- `src/parts/SiteDock.vue:308` <GlassDock fit-content> (imported from glass) [text-1205, refine]

**speedtest** (4 lines):

- `src/components/Dock.vue:258` <GlassDock :collapse="false"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:17` <GlassDock :collapse="false"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:40` <GlassDock :collapse="false"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:227` <GlassDock :collapse="false"> (imported from glass) [glass-10.1]

**dns-analysis** (12 lines):

- `frontend/src/components/reports/ReportHeader.vue:103` <GlassDock :start-collapsed="false"> (not imported from glass in this file) [origin/master]
- `frontend/src/components/reports/ReportHeader.vue:103` <GlassDock fit-content> (not imported from glass in this file) [origin/master]
- `frontend/src/components/reports/ReportHeader.vue:181` <GlassDock :start-collapsed="false"> (not imported from glass in this file) [origin/master]
- `frontend/src/components/reports/ReportHeader.vue:181` <GlassDock fit-content> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/DomainsPage.vue:215` <GlassDock :start-collapsed="false"> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/DomainsPage.vue:215` <GlassDock fit-content> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/HarvestListsPage.vue:147` <GlassDock :start-collapsed="false"> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/HarvestListsPage.vue:147` <GlassDock fit-content> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/InstitutionsPage.vue:224` <GlassDock :start-collapsed="false"> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/InstitutionsPage.vue:224` <GlassDock fit-content> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/JobsPage.vue:82` <GlassDock :start-collapsed="false"> (not imported from glass in this file) [origin/master]
- `frontend/src/pages/JobsPage.vue:82` <GlassDock fit-content> (not imported from glass in this file) [origin/master]

Built copies of glass, not readers: Home Assistant 4 files.

*Keys:* `GlassDock-props`, `dock-collapse-h` (lines matching `collapse|fit-content|fitContent`).

**Reading.** Every GlassDock mount at each site's newest ref (`readings/tags-GlassDock.tsv`, template tags and `h()` mounts):

- **Docks that leave `collapse` to its default:** daraksha's site dock (`src/shell/SiteDock.vue:234`) and its two repro harnesses (`test/glass-repro/dock-cutcap.ts:17`, `dock-press-scroll.ts:17`). Every other dock sets `collapse`.
- **Docks that leave `fitContent` to its default:** atlas, all seven (`PlateControls.vue:151`, `PlateDock.vue:453`, `PlateReadingDock.vue:63`, `StickyScene.vue:177`, `EntityDetail.vue:795`, `Dock.vue:589`, `:681`); daraksha's `HeadDock.vue:86` and `ControlsSeat.vue:181`; slides' `DeckView.vue:144`; speedtest's `Dock.vue:256` and `SurveyResultDock.vue:38`; and five of keyframes.js's test docks (`test/demo/app/*.test.ts`). Home Assistant, value.js, fourier, gaggle, the sci dashboards and the invitation set it on every dock.

If the flips are `collapse: false` and `fitContent: true`, daraksha's site dock stops folding, and the docks in the second list start fitting their content.

**MIGRATION.** The defaults of `collapse` and `fitContent` change (the lane states the values). A dock that relies on today's defaults says so: `collapse="closed"` and `:fit-content="false"`. daraksha adds `collapse="closed"` to `SiteDock.vue:234` and its two harnesses; atlas (seven docks), daraksha (two), slides (one), speedtest (two) and keyframes.js's five test docks add `:fit-content="false"` where they want today's width.

### `shape`'s two unused values and `shape.css` (RULINGS-6)

**Definition on release/11.2.0.** `shape?: "pill" | "rounded" | "card"` (`useDockShellProps.ts:77`, documented at `:55-76`), default `"pill"`. The two other values paint through `run.css:778-785` (`.glass-dock.shape-rounded`, `.shape-card`), `shell.css:100` (`--dock-card-radius`, from `--radius-dock-card`) and `shell.css:455` (the vertical rounded dock). `shape.css` (`src/components/dock/styles/shape.css`, 183 lines, imported at `styles/index.css:59`) holds no shape value's rules on the base: it is the morph's root scale and the regions' counter-scales, which W-I.8's carrier deletes (`W-I.8.md:230`).

Glass readers on the tree, by file: src 7, tests-visual 3, tests 4. Code lines in `src` (comments left out), the first 6 of 28:

- `src/components/dock/styles/capsule.css:198` .glass-dock[data-capsule].shape-pill[data-morphing]:not(.vertical) > .dock-plate {
- `src/components/dock/styles/capsule.css:204` .glass-dock[data-capsule].shape-pill[data-morphing].vertical > .dock-plate {
- `src/components/dock/styles/layers.css:346` '.layout-grid.shape-card' inner-radius step~~ —
- `src/components/dock/styles/morph.css:189` .glass-dock.collapsed:not([data-morphing]):not(.vertical):not(.shape-pill) {
- `src/components/dock/styles/morph.css:207` .glass-dock.collapsed:not([data-morphing]):not(.vertical):not(.shape-pill)[data-persistent][data-summary][data-summary="filled"] {
- `src/components/dock/styles/run.css:778` .glass-dock.shape-rounded {


**atlas** (9 lines):

- `src/charts/frame/PlateControls.vue:155` <GlassDock shape="pill"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateDock.vue:463` <GlassDock shape="pill"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateReadingDock.vue:69` <GlassDock shape="pill"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/scene/StickyScene.vue:182` <GlassDock shape="pill"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/interaction/EntityDetail.vue:799` <GlassDock shape="pill"> (imported from glass) [u/o65-maps-atlas]
- `src/charts/frame/PlateDock.vue:359` <GlassDock shape="pill"> (imported from glass) [u/lv-atlas]
- `tests/browser/interaction/EntityDetail.dock.browser.spec.ts:112` expect(dock.classList.contains("shape-pill"), "a full stadium").toBe(true); [u/o65-maps-atlas]
- `tests/unit/platform/u-b7-glass-shape-tokens.spec.ts:27` expect(css).not.toMatch(/--dock-card-radius\|shape="card"/); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/u-b7-glass-shape-tokens.spec.ts:27` expect(css).not.toMatch(/--dock-card-radius\|shape="card"/); [u/lv-atlas]

**sci dashboards** (11 lines):

- `dashboards/home/hero/HeroStage.vue:98` <GlassDock shape="pill"> (imported from glass) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/sci/update/parts/UpdateFrontMatter.vue:81` <GlassDock shape="pill"> (imported from glass) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/ToolMap.vue:304` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/YearChart.vue:145` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:205` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:233` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:259` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:325` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:370` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:408` <GlassDock shape="pill"> (imported from glass) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/YearChart.vue:144` <GlassDock shape="pill"> (imported from glass) [u/o68-mapdata-sci]

**fourier** (3 lines):

- `web/src/components/layout/AppDock.vue:616` <GlassDock shape="pill"> (imported from glass) [origin/master]
- `web/src/components/visualization/AnimationControls.vue:395` <GlassDock shape="card"> (imported from glass) [origin/master, f62g]
- `web/src/components/layout/AppDock.vue:610` <GlassDock shape="pill"> (imported from glass) [f62g]

**gaggle** (11 lines):

- `dashboard/proto/F2/App.vue:512` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/proto/F3/App.vue:494` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/proto/F4/App.vue:709` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/kit/KitDock.vue:64` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/page/PageDock.vue:67` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/proto/kit/KitDock.vue:62` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/PageDock.vue:320` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:138` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/dock/DockPills.vue:87` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/src/report/page/dock/DockPills.vue:100` <GlassDock shape="pill"> (imported from glass) [site-r-w6]
- `dashboard/src/shell/Dock.vue:127` <GlassDock shape="pill"> (imported from glass) [site-r-w6]

**invitation and tracker** (2 lines):

- `src/parts/SiteDock.vue:263` <GlassDock shape="pill"> (imported from glass) [text-1205, refine]
- `src/parts/SiteDock.vue:310` <GlassDock shape="pill"> (imported from glass) [text-1205, refine]

**speedtest** (1 line):

- `src/components/Dock.vue:259` <GlassDock shape="pill"> (imported from glass) [glass-10.1]

*Keys:* `GlassDock-props`, `dock-shape-class` (lines matching `shape|--dock-card-radius|--radius-dock-card`).

**Reading.** SURFACE.md (v11.0.2) found no app passing `rounded` or `card`. That no longer holds: fourier passes `shape="card"` on its stage controls (`web/src/components/visualization/AnimationControls.vue:395` on both refs (the tag opens at `:392`)). atlas asserts that it never uses `card` (`tests/unit/platform/u-b7-glass-shape-tokens.spec.ts:27`) and that its entity dock is a stadium (`tests/browser/interaction/EntityDetail.dock.browser.spec.ts:112`, `shape-pill`). `shape="pill"`, the default, is passed explicitly by atlas (six docks), the sci dashboards (ten mounts at `u/o68-int1-sci`, `u/o68-mapdata-sci` and `u/o68-figs-sci`, two at `u/p3-sci`), Home Assistant (`shell_dock.ts:243`), fourier (`AppDock.vue:610`), gaggle (ten), the invitation (two) and speedtest (one). One record pulls the other way: W-I.4 S2 makes `shape="card"` the dock-as-hub's rung (`W-I.4.md:54`), a fold the lane reconciles with this removal before building it. With `rounded` and `card` gone, `shape` has one value and chooses nothing.

**MIGRATION.** `GlassDock`'s `shape` loses `"rounded"` and `"card"`, and with one value left the prop is removed (the census's proposal; the lane may keep it at one value). `--dock-card-radius` and `--radius-dock-card` go with `card`. fourier changes `AnimationControls.vue:395` (its stage dock becomes a stadium, or keeps its corner with a radius of its own); every `shape="pill"` above can be deleted.

### `fitCurve` (RULINGS-6, question 5)

**Definition on release/11.2.0.** Not on the base. `fitCurve` is the prototype carrier's (`useDockBody.ts:575-631` on `bl/dock/wi8`, RULINGS-5's "sixty lines that measure every child against the cap's curve"), the candidate for deletion if the owner answers question 5 with a rounded rectangle for docks of two rows or more.

Glass readers on the tree: none.

Site readers: none at any ref read.

*Keys:* `dock-12-tokens` (lines matching `fitCurve|fit-curve`).

**Reading.** No site reads it, and it is not a public name. Its deletion is source work in the redesign's carrier, with no MIGRATION row.


### The dock's exported types (RULINGS-6's "14 unused types")

**Definition on release/11.2.0.** The `./dock` entry exports eighteen types on the base (`src/components/dock/index.ts:5-11`, `:21-25`, `:52`, `:62-70`, `:85-90`, `:107`). Five leave with their own rows: `UseDockSearchOptions` and `UseDockSearchReturn` (section 2) and the three CTA types (section 1). The rest are `DockAnchor`, `DockCollapse`, `DockExpandOn`, `DockRun`, `DockProps`, `DockFaceDescriptor`, `DockFaceRegistration`, `DockCrossfadeContext`, `UseDockStateOptions`, `UseDockStateReturn`, `DockState`, `DockContext`, `DockOrientation`. RULINGS-6's fourteen are SURFACE.md's seventeen less the three CTA types; `DockRun` came later, with `run` (11.2.0).

**Reading.** One site imports one of them: keyframes.js imports the type `DockContext` in a test (`test/demo/app/dock-context-slot-resolution.test.ts:27`, both refs; `readings/imports.tsv`). Sites type a dock as `InstanceType<typeof GlassDock>` or with their own interfaces (SURFACE.md:69-70). `DockRun` types a prop that stays, so the census proposes it stays exported.

**MIGRATION.** `./dock` no longer exports `DockAnchor`, `DockCollapse`, `DockExpandOn`, `DockProps`, `DockFaceDescriptor`, `DockFaceRegistration`, `DockCrossfadeContext`, `UseDockStateOptions`, `UseDockStateReturn`, `DockState`, `DockContext` or `DockOrientation`. Type a dock's props with `InstanceType<typeof GlassDock>["$props"]`, which needs no package, or with `ComponentProps<typeof GlassDock>` from `vue-component-type-helpers` where a site has it. keyframes.js changes its test's type import.

### The dock's custom properties no site names (RULINGS-6's "about 104")

**Definition on release/11.2.0.** Counted on the base by `tools/dockprops.mjs` (`readings/dockprops.tsv`): every `--dock-*`, `--radius-dock*` and `--shadow-dock*` name glass declares under `src` (a declaration or an `@property` rule), plus every knob it reads with `var()` and never declares. 154 names: 101 declared and 53 knobs. A site counts as naming one if any line at any ref read names it, comments and tests included.

**Reading.** 96 of the 154 are named by some site; 58 by none (SURFACE.md's "about 104" was read at v11.0.2, before 11.x deleted the stagger, the cap's writes and much of the density table). The 58, knobs marked with a star:

- **already removed by another 12.0.0 row:** `--dock-cap-rest` (the cut cap, section 12), `--dock-layer-switcher-active`, `-bg`, `-hover` (the switcher, section 1), `--dock-search-shrink-start`, `-end` (the search slot, section 2), `--radius-dock-card` (`shape`'s `card`, above), and `--dock-morph-origin`, `--dock-pane-shift`, `--dock-morph-max-stretch`, `--dock-punch-stretch` (W-I.8's carrier deletion, `W-I.8.md:230`);
- **written by glass's own script for one part:** `--dock-capsule-clip`*, `--dock-capsule-gap`*, `--dock-capsule-px`*, `--dock-capsule-reach`*, the capsule's, added on the base today (`a3201a55f`) and so not in RULINGS-6's list, which predates them; and `--dock-run-mark-h`*, `-r`*, `-w`*, `-x`*, `-y`*, the run's gliding mark (`useDockRunMark.ts`, since `1263cd5cf`), which leave with that mark when BM-4's one selection mark replaces it;
- **the rest (38):** `--dock-active-color`, `--dock-coarse-scale`, `--dock-collapsed-hover-scale`*, `--dock-compact-control-min-width`*, `--dock-content-safe-inset`, `--dock-control-glyph-size`, `--dock-cross`, `--dock-fade-reduced`, `--dock-fade-window`, `--dock-label-ratio`, `--dock-layer-group-gap`*, `--dock-live`, `--dock-motion-resize`, `--dock-motion-standard`, `--dock-pitch`, `--dock-plate-border-width`, `--dock-plate-collapse-inset`*, `--dock-plate-collapse-inset-block`*, `--dock-plate-inset-block`, `--dock-plate-inset-inline`, `--dock-press-t`, `--dock-resize-spring`, `--dock-run-corner-cut`, `--dock-run-corner-rest`, `--dock-run-cross-half`, `--dock-run-edge-end`, `--dock-run-edge-start`, `--dock-run-inset`, `--dock-run-reserve-block`, `--dock-run-room-block`*, `--dock-run-yield`, `--dock-scroll-gutter`, `--dock-scroll-safe-inset`, `--dock-trigger-gap`*, `--dock-vertical-accent-gap`*, `--dock-vertical-accent-inset`*, `--dock-vertical-accent-width`*, `--dock-vertical-padding`*. Most are derived values the dock writes for its own rules; seven are declared and read by nothing at all (`--dock-content-safe-inset`, `--dock-layer-switcher-hover`, `--dock-morph-max-stretch`, `--dock-punch-stretch`, `--dock-scroll-gutter`, `--dock-search-shrink-start`, `--dock-search-shrink-end`).

**MIGRATION.** The dock's internal custom properties are renamed private (`--_dock-…`) or deleted, and are not part of the public surface: the 38 names in the last group above. No site names any of them, so no site changes a line.

### The four output names (RULINGS-6, RU-35)

**Definition on release/11.2.0.** RU-35 (`RULINGS-4.md:117-137` on `bl/dock/wi8`) keeps four names the dock writes on its root through 11.2.0 "as outputs" and deletes them in 12.0.0: `--dock-expanded-px` and `--dock-collapsed-px` (written by `dockMorphMeasure.ts:510-513`), `--dock-plate-cross-px` (`:636`), and `--dock-cap-rest` (a declared length, `run.css:765`, `:779`, `:784`; the cut cap's row in section 12). On 11.3.0's carrier the root's layout box is the extent of the posture it rests in, set on the frame the posture class changes (the carrier's order, `W-I.8.md:54`), and the plate paints the travel inside it by `inset`. The first three names copy that box (`rectOf(el)`, `useDockBody.ts:674`; `writeOutputs`, `:621-640`), written only for a posture the dock has rested in.

Glass readers on the tree, by file: src 5, tests-visual 18, tests 3. Code lines in `src` (comments left out), the first 6 of 20:

- `src/components/dock/GlassDock.vue:368` ONCE per content change ('--dock-expanded-px'/'--dock-collapsed-px'); the visible
- `src/components/dock/composables/dockMorphMeasure.ts:108` [root, "--dock-expanded-px", "initial"],
- `src/components/dock/composables/dockMorphMeasure.ts:510` root.style.setProperty("--dock-collapsed-px", '${collapsedPx}px');
- `src/components/dock/composables/dockMorphMeasure.ts:513` "--dock-expanded-px",
- `src/components/dock/composables/dockMorphMeasure.ts:636` root.style.setProperty("--dock-plate-cross-px", '${px}px');
- `src/components/dock/composables/dockMorphMeasure.ts:1584` [root, "--dock-expanded-px", "initial"],


**atlas** (2 lines):

- `src/platform/chrome/dock/composables/useRailPosture.ts:47` const open = px(root, "--dock-expanded-px"); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/composables/useRailPosture.ts:49` const shut = Number.isFinite(px(root, "--dock-collapsed-px")) ? px(root, "--dock-collapsed-px") : open; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]

**fourier** (1 line):

- `web/src/components/layout/AppDock.vue:329` // width it reserved for the content it measured ('--dock-expanded-px'), so [origin/master, f62g]

**daraksha** (2 lines):

- `src/shell/SiteDock.vue:73` * widths (glass publishes them on the dock as --dock-expanded-px / --dock-collapsed-px), and a real neck element [origin/master, ship-1204]
- `src/shell/SiteDock.vue:105` const next = { open: px("--dock-expanded-px"), rest: px("--dock-collapsed-px"), seat: seat?.offsetWidth ?? 0, h: seat?.offsetHeight ?? 0 }; [origin/master, ship-1204]

Built copies of glass, not readers: Home Assistant 8 files, value.js 2 files.

*Keys:* `dock-output-px`.

**Reading.** Two sites read the first two in script. atlas reads them at `src/platform/chrome/dock/composables/useRailPosture.ts:47` and `:49` (its three newest refs), only inside the size-scale branch that 11.3.0's carrier never enters (section 2b). daraksha reads them at `src/shell/SiteDock.vue:105` (both refs) and places its fission seat and neck from both widths in every state (`--open-w` and `--rest-w`, `:121`, read at `:620`, `:636` and `:747`). fourier names `--dock-expanded-px` in a comment (`AppDock.vue:329`). No site reads `--dock-plate-cross-px`. On 11.3.0 daraksha's open width is already unknown until the dock first opens, since the carrier writes only a posture it has rested in; that change is 11.3.0's, read on its candidate.

**MIGRATION.** `--dock-expanded-px`, `--dock-collapsed-px` and `--dock-plate-cross-px` are no longer written. The dock's own element takes the size of the posture it rests in on the frame the posture changes, and the plate paints the travel inside it, so a site measures the element (`getBoundingClientRect()` or a `ResizeObserver`) and keeps the open and folded widths itself: through a fold it has the one it kept and the one the element now has. atlas deletes `useRailPosture.ts:43-51` with the scale product (section 2b); daraksha reads `SiteDock.vue:105`'s two widths from the dock's box, keeping the open width while the dock is open and the folded width while it is folded.

### The gliding mark, the seat's material, whole seats on a vertical run (RULINGS-6)

**Definition on release/11.2.0.** `RULINGS-6.md:199`: "the gliding mark, the seat's material, whole seats on a vertical run | 12.0.0 | RU-28, RU-27, unchanged". RU-28 puts "the mark behind the open seat as a small plate" in 12.0.0 with W-R.1's seats; RU-27 puts "whole seats in a vertical run" in 12.0.0 "on a consumer's ask" (`RULINGS-4.md`, its struck-and-moves table).

**Reading.** None removes or renames a name. The seat's material is the `.plate` move (section 2b); the mark is BM-4's one selection mark; whole seats on a vertical run is new behaviour. The CHANGELOG describes each; no MIGRATION row.


## 3. The focus-ring token and its aliases (Z-10)


### --focus-ring-shadow, --shadow-focus-ring and the `shadow-focus-ring` utility

**Definition on release/11.2.0.** `--focus-ring-shadow` at `src/styles/tokens/scale-paper.css:40`; `--shadow-focus-ring` with its utility at `src/styles/theme/bridges.css:343`.

Glass readers on the tree, by file: demo 2, src 17, tests 2. Code lines in `src` (comments left out), the first 14 of 25:

- `src/components/dark-mode-toggle/dark-mode-toggle.css:33` box-shadow: var(--focus-ring-shadow, var(--dock-ring));
- `src/components/data-table/styles.css:317` box-shadow: var(--focus-ring-shadow);
- `src/components/dock/styles/index.css:259` The two-stop '--focus-ring-shadow' this replaces spent its second stop on a
- `src/components/dock/styles/layer-group.css:307` ring register. ~~'box-shadow: var(--focus-ring-shadow); outline: none;'~~ — this
- `src/components/slider/styles.css:375` box-shadow: var(--focus-ring-shadow);
- `src/components/slider/styles.css:458` var(--focus-ring-shadow),
- `src/components/slider/styles.css:505` box-shadow: var(--focus-ring-shadow), var(--shadow-sm);
- `src/components/sortable-list/styles.css:202` box-shadow: var(--focus-ring-shadow);
- `src/components/timeline/Timeline.vue:584` box-shadow: var(--focus-ring-shadow);
- `src/styles/glass/control-surfaces.css:174` --focus-ring-shadow sibling). The byte-identical recipe is now ONE
- `src/styles/glass/overlay-plate.css:178` box-shadow: var(--focus-ring-shadow);'~~ — THE THIRD SITE OF THE ONE-PROPERTY
- `src/styles/theme/bridges.css:332` 'shadow-focus-ring' utility (--focus-ring-shadow register). The
- `src/styles/theme/bridges.css:336` @theme utility, not a 'shadow-[var(--focus-ring-shadow)]' arbitrary wrap.
- `src/styles/theme/bridges.css:339` 'git grep -n shadow-focus-ring HEAD -- src demo' → two hits, both in this


**value.js** (12 lines):

- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:410` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:321` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/picker/debug/PointerDebugOverlay.vue:220` box-shadow: inset var(--focus-ring-shadow); [origin/master, val-431]
- `demo/picker/display/ColorComponentDisplay/ColorComponentDisplay.vue:248` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/shared/ui/ColorSpaceSelector.vue:449` * ring is glass's own token, '--focus-ring-shadow'. It is re-applied here [origin/master, val-431]
- `demo/shared/ui/ColorSpaceSelector.vue:461` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `demo/shared/ui/PaneHeader.vue:79` * '--focus-ring-shadow': a 2px ring + 8px glow) flat along its top. As the [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:89` * 'var(--focus-ring-shadow)'). A bare colour there is an invalid shadow, so the [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:91` * shape of glass's own '--focus-ring-shadow' (the width ring), tinted by [origin/master, val-431]
- `demo/styles/foundation.css:353` * glass-ui's '--focus-ring-shadow' recipe reads ONE retint knob [origin/master, val-431]
- `demo/workbenches/gradient/GradientVisualizer/GradientEasingEditor.vue:376` box-shadow: var(--focus-ring-shadow); [origin/master, val-431]
- `e2e/smoke/od2-first-row-ring.spec.ts:6` * box (glass's '--focus-ring-shadow' then; since o1109 canon V5 the house [origin/master, val-431]

**keyframes.js** (6 lines):

- `demo/components/instrument/timeline/components/SequenceLanes.vue:345` box-shadow: var(--focus-ring-shadow); [origin/master, kf662]
- `demo/scenes/spring/SpringHeatmap.vue:800` box-shadow: var(--focus-ring-shadow); [origin/master, kf662]
- `demo/styles/design-idioms.css:84` box-shadow: var(--focus-ring-shadow)'. The demo's same-named rule sits OUTSIDE [origin/master, kf662]
- `demo/styles/design-idioms.css:113` box-shadow: var(--focus-ring-shadow); [origin/master, kf662]
- `demo/styles/playback-idiom.css:68` declared the '--focus-ring-shadow' ring and 'outline: none'. All FIVE subjects of [origin/master, kf662]
- `test/demo/instrument/playback-ribbon-contract.test.ts:624` } else if (/box-shadow:\s*var\(--focus-ring-shadow\)/.test(body)) { [origin/master, kf662]

**fourier** (2 lines):

- `web/src/style.css:600` \| sort -u' → '--focus-ring-color' · '--focus-ring-shadow' · [origin/master]
- `web/src/style.css:595` \| sort -u' → '--focus-ring-color' · '--focus-ring-shadow' · [f62g]

**daraksha** (9 lines):

- `src/pages/ScripturePage.vue:1828` box-shadow: var(--focus-ring-shadow); [origin/master]
- `src/pages/ScripturePage.vue:1882` box-shadow: var(--focus-ring-shadow); [origin/master]
- `src/shell/Gloss.vue:142` box-shadow: var(--focus-ring-shadow); [origin/master, ship-1204]
- `src/styles.css:123` --focus-ring-shadow: 0 0 0 var(--focus-ring-width, 2px) var(--site-ring); [origin/master]
- `src/veil/film/film.css:210` box-shadow: var(--focus-ring-shadow); [origin/master, ship-1204]
- `src/veil/veil.css:111` box-shadow: var(--focus-ring-shadow); [origin/master, ship-1204]
- `src/pages/ScripturePage.vue:1838` box-shadow: var(--focus-ring-shadow); [ship-1204]
- `src/pages/ScripturePage.vue:1892` box-shadow: var(--focus-ring-shadow); [ship-1204]
- `src/styles.css:124` --focus-ring-shadow: 0 0 0 var(--focus-ring-width, 2px) var(--site-ring); [ship-1204]

**gaggle** (1 line):

- `dashboard/proto/F3/style.css:48` box-shadow: var(--focus-ring-shadow); [site-r-w6]

**speedtest** (1 line):

- `src/design/tokens.css:813` '--focus-ring-color' / '--focus-ring-shadow' token chain; its [glass-10.1]

Built copies of glass, not readers: Home Assistant 4 files, value.js 3 files.

*Keys:* `focus-ring-shadow`.

**Reading.** W-R.1 says no rule reads `--focus-ring-shadow` after 11.1.1; on release/11.2.0 glass still reads it (the code lines above, among them `data-table/styles.css:317` and `dark-mode-toggle/dark-mode-toggle.css:33`), matching the placement's "14 readers". Sites: value.js reads it in six components, keyframes.js in three rules and one test, gaggle in one prototype. daraksha declares its own `--focus-ring-shadow` (`src/styles.css:124` at `ship-1204`, `:123` at `origin/master`) and reads that, so its five readers keep working. No site reads `--shadow-focus-ring` or the utility.

**MIGRATION.** `--focus-ring-shadow`, `--shadow-focus-ring` and `shadow-focus-ring` are removed. Draw the ring as an outline in the focus ring's colour, `outline: var(--focus-ring-width) solid var(--focus-ring-color)`, at the offset W-K.4 settles (it names `--focus-ring-offset`, not declared on the base; `.focus-ring` uses 2 px). On the base `.focus-ring` paints a different colour, `color-mix(in oklab, var(--foreground) calc(var(--ink-perimeter) * 100%), transparent)` (`utilities/base.css:144-151`), so "put `.focus-ring` on the element" and the outline above are one ring only once W-K.4 rewrites `.focus-ring` onto `--focus-ring-color` (`W-K.4.md:64`); the row offers `.focus-ring` only if that rewrite lands with it. value.js changes six rules, keyframes.js three rules and its test's pattern, gaggle one prototype rule; daraksha's own token needs no change.

### --dock-ring and --dock-ring-color

**Definition on release/11.2.0.** `--dock-ring` at `src/styles/tokens/sizing.css:274`; `--dock-ring-color` at `src/components/dock/styles/index.css:263`, beside `--dock-ring-width` and `--dock-ring-offset` (`:261-262`).

Glass readers on the tree, by file: src 5, tests 1. Code lines in `src` (comments left out), the first 6 of 16:

- `src/components/dark-mode-toggle/dark-mode-toggle.css:33` box-shadow: var(--focus-ring-shadow, var(--dock-ring));
- `src/components/dock/styles/index.css:261` --dock-ring-width: var(--focus-ring-width);
- `src/components/dock/styles/index.css:262` --dock-ring-offset: var(--focus-ring-width);
- `src/components/dock/styles/index.css:263` --dock-ring-color: color-mix(in srgb, var(--focus-ring-color) 48%, transparent);
- `src/components/dock/styles/index.css:274` --dock-ring-reserve: calc(var(--dock-ring-width) + var(--dock-ring-offset));
- `src/components/dock/styles/index.css:309` ~~'box-shadow: var(--dock-ring); outline: none;'~~ — 'box-shadow' is ONE property


**Home Assistant** (1 line):

- `tests/frontend/unit/tiles/views_r11_look.test.ts:75` expect(tabs).not.toMatch(/--dock-ring-offset/); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (8 lines):

- `demo/shell/dock/Dock.vue:480` trigger's '--dock-ring' (a geometric ring on a geometric [origin/master, val-431]
- `demo/shell/dock/Dock.vue:560` '--dock-ring-color' hook, the control set its rule names. */ [origin/master, val-431]
- `demo/shell/dock/Dock.vue:572` --dock-ring-color: var(--focus-ring-color); [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:88` * UIA-V-7: glass consumes '--dock-ring' as a whole 'box-shadow' (its default is [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:123` seam ('--dock-ring') is re-wired off the live accent onto the view [origin/master, val-431]
- `demo/shell/dock/DockViewSelect.vue:132` :style="{ '--dock-ring': viewRing }" [origin/master, val-431]
- `e2e/smoke/oracles/o15-dock-register.spec.ts:113` // shared dock focus ring is now an OUTLINE drawn '--dock-ring-offset' [origin/master, val-431]
- `e2e/smoke/oracles/o15-dock-register.spec.ts:115` // var(--dock-ring-width) solid …; outline-offset: … }'), no longer a [origin/master, val-431]

**fourier** (2 lines):

- `web/src/style.css:601` '--focus-ring-width' · '--control-edge-ring' · '--dock-ring' · …, and no [origin/master]
- `web/src/style.css:596` '--focus-ring-width' · '--control-edge-ring' · '--dock-ring' · …, and no [f62g]

**daraksha** (6 lines):

- `src/scripture/HeadDock.vue:205` --dock-ring-width: 1.5px; [origin/master, ship-1204]
- `src/scripture/HeadDock.vue:206` --dock-ring-offset: 2px; [origin/master, ship-1204]
- `src/styles.css:104` rings take the same ink through its own tokens: --focus-ring-color, and the dock's --dock-ring-color whole (glass [origin/master]
- `src/styles.css:127` --dock-ring-color: var(--site-ring); [origin/master]
- `src/styles.css:105` rings take the same ink through its own tokens: --focus-ring-color, and the dock's --dock-ring-color whole (glass [ship-1204]
- `src/styles.css:128` --dock-ring-color: var(--site-ring); [ship-1204]

*Keys:* `dock-ring` (lines matching `--dock-ring(?:-color)?(?![-\w])|--dock-ring-(?:width|offset)`).

**Reading.** value.js writes `--dock-ring` inline (`demo/shell/dock/DockViewSelect.vue:132`) and sets `--dock-ring-color` (`demo/shell/dock/Dock.vue:572`); daraksha sets `--dock-ring-color` (`src/styles.css:128`), and `--dock-ring-width` and `--dock-ring-offset` (`src/scripture/HeadDock.vue:205-206`). W-K.4 removes `--dock-ring` and `--dock-ring-color` and says the dock reads the house ring; it does not say whether `--dock-ring-width` and `--dock-ring-offset` stay. The lane decides, and daraksha's two lines follow. `--dock-ring-reserve` (atlas, fourier, gaggle) is a different token and stays.

**MIGRATION.** `--dock-ring` and `--dock-ring-color` are removed; a dock seat's ring is the house ring, coloured by `--focus-ring-color`. value.js moves its per-view ring colour from the inline `--dock-ring` (`demo/shell/dock/DockViewSelect.vue:132`) to an inline `--focus-ring-color` on the same element, which keeps the view's accent on the ring, and deletes `--dock-ring-color` at `demo/shell/dock/Dock.vue:572`; daraksha deletes its `--dock-ring-color` line (`src/styles.css:128`), since it already sets `--focus-ring-color` to the same ink.

## 4. HandMark (Z-11)


### HandMark, `./handmark`, its pen and its tokens

**Definition on release/11.2.0.** `HandMark` at `src/components/handmark/index.ts:6` (`HandMark.vue`), with props `shape`, `color`, `weight`, `seed`, `draw`, `trigger` and `retrigger` (`HandMark.vue:36-48`) and the exposed `play()` (`:342`, `:419`); the subpath `./handmark` (`package.json:359`); the pen in `stroke.ts`: `SHAPES`, `handBand`, `handLine`, `handRing`, `markDuration`, `minJerk`, `serialize`, `strokeRibbon`; the tokens `--hm-ink` (read at `HandMark.vue:111`) and `--hm-band`; the classes `.hm-*`. TextMark is not on release/11.2.0; it ships in 11.3.0. W-B.16 sets what TextMark keeps and what leaves (`W-B.16.md:108-112`): kept are the underline and highlight shapes, `draw`, `retrigger`, `drawn` and an in-view trigger "at any part in view"; renamed are `HandMark` to `TextMark`, `./handmark` to `./text-mark`, `--hm-band` to `--mark-band`, `color` to the token `--mark-ink`, `weight` to the token `--mark-weight`; deleted in 12.0.0 are the strike and the ring, `trigger`, `seed`, `play()`, the hue-number form of `color`, and the pen.

Glass readers on the tree, by file: demo 2, src 5, tests 7, vite.targets.ts 1, tests-visual 1. Code lines in `src` (comments left out), the first 6 of 61:

- `src/components/easing/EasingCurve.vue:135` THE DRAW-ON, and the mechanism it is NOT. '<HandMark>' draws by
- `src/components/easing/README.md:105` The mechanism is the 'clip-path' WIPE — '<HandMark>''s second draw-on arm — and not
- `src/components/handmark/HandMark.vue:2` HandMark — one pen making four gestures.
- `src/components/handmark/index.ts:6` export { default as HandMark } from "./HandMark.vue";
- `src/components/handmark/HandMark.vue:24` handBand,
- `src/components/handmark/HandMark.vue:25` handLine,


**atlas** (103 lines):

- `src/charts/contract/scene-contract.ts:26` (a picked-out figure, a '<HandMark>'). DISTINCT from the title register ('ChapterTitle', the [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/contract/scene-contract.ts:42` carry a live VNode (a picked-out figure, a '<HandMark>'). */ [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateReading.vue:16` import { HandMark } from "@mkbabb/glass-ui/handmark"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateReading.vue:95` {{ lead.before }}<HandMark v-if="lead.mark" :draw="false">{{ lead.mark }}</HandMark>{{ lead.after }} [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/VizPlate.vue:69` import put its dock's glass DropdownMenu (reka's menu, 48.7 kB), its HandMark and its table in every [u/o65-maps-atlas]
- `src/charts/glyph/EChartOrnament.vue:8` /** The ornament ring around the anchored mark. glass 9 re-cut '<HandMark>' into a pen that marks [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/glyph/InkStroke.vue:5` // glass-ui 9.0.0 re-cut '<HandMark>' into one pen that marks SLOTTED TEXT (it measures the word's [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/glyph/InkStroke.vue:12` import { handLine, handRing, strokeRibbon, type Point } from "@mkbabb/glass-ui/handmark"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/scene/usePaperCallout.ts:19` // The leader's 'd' (tiers ③④) is the arbitrary SVG path the SHIPPED '@mkbabb/glass-ui/handmark' [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/contract/types.ts:397` text and 'HandMark'; every arm paints whole at full opacity (U/B7 · PLAN §4.2). */ [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/contract/types.ts:401` HandMark run; the brackets are literal-stripped for the aria name and for every [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/contract/types.ts:405` run with a HandMark; without a bracket it renders as plain. The illuminated [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/design/tokens/color.css:635` the inherited text colour. Every glass HandMark on the page takes it as '--hm-ink', set here once. */ [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/AnimatedRule.vue:8` // glass 9 re-cut '<HandMark>' into a pen that marks SLOTTED TEXT and retired the free-standing [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:15` // the one HandMark underline in '--hero-ink', the same register DashboardHero sets — U/FOLD A1/2); the 'pill' is the optional [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:17` // sweep its verdict clause with a HandMark). The figure tints via 'colorKind' (the page palette, on [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:36` import { HandMark } from "@mkbabb/glass-ui/handmark"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/CrownFigure.vue:62` prose (a HandMark verdict clause) rather than a plain string. */ [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 85 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (27 lines):

- `dashboards/demand/features/crossover/CrossoverPlate.vue:387` cap-box) + the Newsreader gloss + the verdict HandMark; this only SPACES it above the chart. The [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/home/HomeView.vue:15` import { HandMark } from "@mkbabb/glass-ui/handmark"; [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/home/HomeView.vue:43` <HandMark shape="underline" color="var(--ncsu-red)" trigger="in-view">get online</HandMark>, [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:111` for (const a of tags(src, "HandMark")) [u/p3-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:112` if (/\s(variant\|:?draw-ms\|boil\|progress)=/.test(a)) dead.push('${rel(p)} <HandMark>'); [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:17` // U/OW: glass's rule-and-band HandMark paints the band as the highlight ink's own fill [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:25` // Read the template's elements, never its comments: a comment that quotes '<HandMark ...>' [u/p3-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:28` const marks = template.match(/<HandMark\b[^>]*>/g) ?? []; [u/p3-sci]
- `tests/unit/u-dp5-sci.spec.ts:24` expect(home).toMatch(/How North Carolina's schools and homes\s+<HandMark[^>]*>get online<\/HandMark>,\s+and who pays for it\./); [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-fold-s1.spec.ts:178` expect(src("home/HomeView.vue")).toMatch(/<HandMark shape="underline" color="var\(--ncsu-red\)" trigger="in-view">/); [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:125` for (const a of tags(src, "HandMark")) [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:126` if (/\s(variant\|:?draw-ms\|boil\|progress)=/.test(a)) dead.push('${rel(p)} <HandMark>'); [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:17` // Glass 11.2 ("HandMark holds still"): the mark declares its band as '--hm-band' on '.hm', a [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:28` // Read the template's elements, never its comments: a comment that quotes '<HandMark ...>' [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b8-demand-highlight-band.spec.ts:31` const marks = template.match(/<HandMark\b[^>]*>/g) ?? []; [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/sci/DashboardBody.vue:274` text's own ink through glass's '--hm-ink' hook; its stroke still finds the phrase that carries the number. */ [u/p3-sci]
- `dashboards/sci/DashboardBody.vue:276` --hm-ink: var(--foreground); [u/p3-sci]
- `tests/browser/hf15-r2-design.browser.spec.ts:66` const ink = lead?.querySelector(".hm-ink"); [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- and 9 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (3 lines):

- `demo/shared/ui/watercolor-dot/WatercolorDot.vue:20` * + caches (the HandMark 'texture.ts' idiom) and NEVER re-rasterizes per frame; the [origin/master, val-431]
- `demo/shared/ui/watercolor-dot/WatercolorDot.vue:174` blend to wall (unlike HandMark's highlighter). */ [origin/master, val-431]
- `demo/shared/ui/watercolor-dot/useWatercolorBlob.ts:60` * touching the cached filter — the HandMark static-filter idiom. The wobble is driven [origin/master, val-431]

**speedtest** (1 line):

- `src/features/speedtest/ui/CompleteBadge.vue:40` 'stroke-dashoffset' draw, NOT glass-ui 3.10's HandMark. [glass-10.1]

Built copies of glass, not readers: value.js 1 file.

*Keys:* `HandMark`, `handmark-pen`, `handmark-css`.

**Reading.** Every HandMark mount at each site's newest ref (`readings/tags-HandMark.tsv`):

- atlas, at `u/o65-maps-atlas`: `src/charts/frame/PlateReading.vue:95` (`:draw="false"`), `src/editorial/CrownFigure.vue:150` (`trigger="in-view"`), `src/editorial/DashboardHero.vue:456` (`trigger="in-view"`), `src/editorial/EssayTitle.vue:77` and `:78` (`trigger="in-view"`, each); imported in those four files, with the pen in `src/charts/glyph/InkStroke.vue:12` (`handLine`, `handRing`, `strokeRibbon`, the type `Point`) and `--hm-ink` set at `src/design/tokens/color.css:641`;
- the sci dashboards, at `u/p3-sci`: `dashboards/home/HomeView.vue:43`, `shape="underline" color="var(--ncsu-red)" trigger="in-view"`, with `--hm-ink` set at `dashboards/sci/DashboardBody.vue:276`; their tests read `.hm-ink` and match the template.

Round 1's row renamed only the tag, so a site that followed it would keep two props TextMark does not take: `trigger` on five atlas mounts and the sci mount, and `color` on the sci mount, whose mark would then paint TextMark's default ink rather than its red. No site sets `weight`, `seed` or `retrigger`, or calls `play()`. value.js and speedtest name HandMark in comments only. Atlas's R-322 moves EChartOrnament to TextMark; the pen's three functions still need a home in atlas before the tag.

**MIGRATION.** HandMark and `./handmark` are removed. Use `TextMark` from `./text-mark` with the same `shape` (underline or highlight); the strike and the ring have no successor. `color` becomes the token `--mark-ink`, set on the mark or an ancestor; `weight` becomes `--mark-weight`; `trigger` is deleted (TextMark draws when any part of it comes into view); `seed` and `play()` are deleted; `--hm-ink` becomes `--mark-ink` and `--hm-band` `--mark-band`. The pen has no successor: copy `stroke.ts` into the site. atlas changes its five mounts (dropping `trigger`), `InkStroke.vue` and `color.css:641`; the sci dashboards change `HomeView.vue:43` (dropping `trigger` and moving `color` to `--mark-ink`), `DashboardBody.vue:276` and the tests that match `<HandMark` or `.hm-ink`.

## 5. Stylesheet paths and the aurora's palette maths (W-G.7, Z-8)

W-G.7, as its addendum reconciles it: each component entry gets its own stylesheet, `dist/styles/<entry>.css`, exported as `./styles/<entry>`; `./styles` delivers the foundation only (tokens, theme, typography, glass, base, transitions, utilities, accessibility); `./styles.css` and `dist/component-styles.css` are removed; the `@source "../*.js"` backstop is deleted; `deriveAurora` and `paletteToCssGradient` move to `./aurora-palette`. On the tree, `dist/styles/*` and `dist/components/*` are copies of the `src/` stylesheets in the style closure (`vite.style-fold.ts:421-422`).

### `./styles.css` (`dist/component-styles.css`)

**Definition on release/11.2.0.** `package.json:475`.

Glass readers on the tree, by file: package.json 1, scripts 2, src 1, tests 2. No code line in `src` outside comments.


**value.js** (1 line):

- `demo/styles/foundation.css:70` @import "@mkbabb/glass-ui/styles.css"; [origin/master, val-431]

*Keys:* `styles.css-entry`.

**Reading.** One site imports it: value.js `demo/styles/foundation.css:70`, the line after its `@import "@mkbabb/glass-ui/styles"` (`:69`).

**MIGRATION.** Removed. Import `@mkbabb/glass-ui/styles` once, and `@mkbabb/glass-ui/styles/<entry>` for each part a page renders. value.js deletes `foundation.css:70` and adds its entries' imports.

### `./styles` becomes the foundation only

**Definition on release/11.2.0.** `./styles` (`package.json`, `exports`) delivers every component's stylesheet today (`src/styles/index.css`).

Glass readers on the tree, by file: scripts 1, src 1, tests 1. No code line in `src` outside comments.


**atlas** (27 lines):

- `src/vite/preset.ts:17` // @import "@mkbabb/glass-ui/styles"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `styles/index.css:7` @import "@mkbabb/glass-ui/styles"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/browser/glass-root.css:5` @import "@mkbabb/glass-ui/styles"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/unit/laws/styles-contract.spec.ts:23` const ROOT = '@import "tailwindcss";\n@import "@mkbabb/glass-ui/styles";\n@import "./index.css";\n'; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/vite/fixtures/direct/styles.css:2` @import "@mkbabb/glass-ui/styles"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/vite/fixtures/indirect/styles.css:2` @import "@mkbabb/glass-ui/styles"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- and 21 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (3 lines):

- `dashboards/styles.css:6` @import "@mkbabb/glass-ui/styles"; [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:56` '@import "@mkbabb/glass-ui/styles"', [u/p3-sci]
- `tests/unit/u-b4-plate-chase.spec.ts:58` '@import "@mkbabb/glass-ui/styles"', [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]

**Home Assistant** (1 line):

- `tests/frontend/unit/core/glass_css_route.test.ts:43` expect(sheet).not.toContain('@import "@mkbabb/glass-ui/styles"'); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (1 line):

- `demo/styles/foundation.css:69` @import "@mkbabb/glass-ui/styles"; [origin/master, val-431]

**keyframes.js** (3 lines):

- `demo/app/App.vue:138` // ('view-transition.css', loaded via '@import "@mkbabb/glass-ui/styles"'). The [origin/master, kf662]
- `demo/app/transition/useSceneTransition.ts:17` * (loaded via '@import "@mkbabb/glass-ui/styles"') owns the LOOK of the swap (the [origin/master, kf662]
- `demo/styles/style.css:3` @import "@mkbabb/glass-ui/styles"; [origin/master, kf662]

**fourier** (1 line):

- `web/src/style.css:3` @import "@mkbabb/glass-ui/styles"; [origin/master, f62g]

**daraksha** (2 lines):

- `src/styles.css:3` @import "@mkbabb/glass-ui/styles"; [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.css:5` @import "@mkbabb/glass-ui/styles"; [origin/master, ship-1204]

**gaggle** (12 lines):

- `dashboard/proto/F0/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F1/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F2/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F3/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F4/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- `dashboard/proto/F5/style.css:3` @import "@mkbabb/glass-ui/styles"; [site-r-w6]
- and 6 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (1 line):

- `src/styles/index.css:13` @import "@mkbabb/glass-ui/styles"; [npig]

**invitation and tracker** (1 line):

- `admin/style.css:5` @import "@mkbabb/glass-ui/styles"; [text-1205, refine, master]

**speedtest** (2 lines):

- `src/design/index.css:42` @import "@mkbabb/glass-ui/styles"; [glass-10.1]
- `vite.config.mjs:160` // by '@import "@mkbabb/glass-ui/styles"') declared '@font-face' [glass-10.1]

*Keys:* `glass-styles-import` (lines matching `@import\s+["']@mkbabb/glass-ui/styles["']`).

**Reading.** Every site that renders glass parts imports `./styles` and relies on it for each part's CSS: atlas (`styles/index.css:7`), the sci dashboards (`dashboards/styles.css:6`), value.js (`demo/styles/foundation.css:69`), keyframes.js (`demo/styles/style.css:3`), fourier (`web/src/style.css:3`), daraksha (`src/styles.css:3`), gaggle (`dashboard/src/style.css:3`, `dashboard/src/report/styles/kit.css:3`, and its prototypes), slides (`src/styles/index.css:13`), the tracker (`admin/style.css:5`), speedtest (`src/design/index.css:42`). Home Assistant and the invitation import by `dist/` path instead (next sections).

**MIGRATION.** `@mkbabb/glass-ui/styles` carries the foundation only. Beside it, import `@mkbabb/glass-ui/styles/<entry>` for each part the page renders (for a dock, `@mkbabb/glass-ui/styles/dock`). A part rendered without its stylesheet paints unstyled. Every site above adds its entries' imports under its `./styles` line.

### Tailwind `@source` lines over glass's `dist`

**Definition on release/11.2.0.** Glass deletes its own `@source "../*.js"` backstop (`src/styles/index.css:283-313` as W-G.7 read it; the comment remains at `:295`); component utilities ship compiled in each entry's stylesheet.

Glass readers on the tree: none.


**Home Assistant** (81 lines):

- `frontend/src/core/sheet.css:68` @source "../../node_modules/@mkbabb/glass-ui/dist/DialogContent-CIBSaDRh.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:69` @source "../../node_modules/@mkbabb/glass-ui/dist/DisclosureChevron-of9kGa3i.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:70` @source "../../node_modules/@mkbabb/glass-ui/dist/DotRing-Blh4Mc3Q.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:71` @source "../../node_modules/@mkbabb/glass-ui/dist/DropdownMenuTrigger-uhSXgEfK.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:72` @source "../../node_modules/@mkbabb/glass-ui/dist/Surface-C7wq2j0A.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:73` @source "../../node_modules/@mkbabb/glass-ui/dist/_plugin-vue_export-helper-B3ysoDQm.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:74` @source "../../node_modules/@mkbabb/glass-ui/dist/asElement-CRnm6A2v.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:75` @source "../../node_modules/@mkbabb/glass-ui/dist/badge-l95nEdMg.js"; [apx/home-away-r5, master, apx/ui-r16]
- and 73 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**gaggle** (12 lines):

- `dashboard/proto/F0/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F1/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F2/style.css:5` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F3/style.css:5` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F4/style.css:5` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F5/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/F6/style.css:9` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- `dashboard/proto/M/style.css:8` @source "../../node_modules/@mkbabb/glass-ui/dist"; [site-r-w6]
- and 4 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (1 line):

- `src/styles/index.css:15` @source "../../node_modules/@mkbabb/glass-ui/dist"; [npig]

**invitation and tracker** (1 line):

- `admin/style.css:7` @source "../node_modules/@mkbabb/glass-ui/dist"; [text-1205, refine, master]

*Keys:* `source-over-glass` (lines matching `^\s*@source`).

**Reading.** gaggle (`dashboard/src/style.css:5`, `dashboard/src/report/styles/kit.css:9`, ten prototypes), slides (`src/styles/index.css:15`) and the tracker (`admin/style.css:7`) scan `node_modules/@mkbabb/glass-ui/dist`. Home Assistant lists 81 `dist/*.js` files one by one, most of them content-hashed chunks, (`frontend/src/core/sheet.css:68-148`), checked by its `frontend/src/core/glass_css_route.ts`; those names change on every glass build.

**MIGRATION.** No `@source` line over glass's `dist` is needed, since each entry's stylesheet carries its compiled utilities. gaggle, slides and the tracker delete theirs; Home Assistant deletes its `@source` block and the route check that lists it.

### Stylesheets imported by `dist/` path

**Definition on release/11.2.0.** `dist/` paths sit outside `exports`; a site reaches them through a relative `node_modules` path. The table at the end of this file maps each of Home Assistant's 44 imported paths and the invitation's 10 to the source file it copies on the tree.

Glass readers on the tree: none.


**Home Assistant** (48 lines):

- `frontend/src/core/sheet.css:23` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/tokens.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:24` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/typography.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:25` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/theme.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:26` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/glass.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:27` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/track-well.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:28` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/glass-specular-track.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:29` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/paper.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:30` @import "../../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:31` @import "../../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:32` @import "../../node_modules/@mkbabb/glass-ui/dist/components/card/styles.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:33` @import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/feedback/feedback-tone.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:34` @import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/feedback/dot-ring.css"; [apx/home-away-r5, master, apx/ui-r16]
- and 36 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**invitation and tracker** (10 lines):

- `src/styles.css:5` @import "../node_modules/@mkbabb/glass-ui/dist/styles/tokens.css"; [text-1205, refine]
- `src/styles.css:6` @import "../node_modules/@mkbabb/glass-ui/dist/styles/theme/radius.css"; [text-1205, refine]
- `src/styles.css:7` @import "../node_modules/@mkbabb/glass-ui/dist/styles/theme/bridges.css"; [text-1205, refine]
- `src/styles.css:8` @import "../node_modules/@mkbabb/glass-ui/dist/styles/theme/dark.css"; [text-1205, refine]
- `src/styles.css:9` @import "../node_modules/@mkbabb/glass-ui/dist/styles/glass.css"; [text-1205, refine]
- `src/styles.css:10` @import "../node_modules/@mkbabb/glass-ui/dist/styles/utilities/base.css"; [text-1205, refine]
- `src/styles.css:11` @import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css"; [text-1205, refine]
- `src/styles.css:12` @import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css"; [text-1205, refine]
- `src/styles.css:13` @import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css"; [text-1205, refine]
- `src/styles.css:14` @import "../node_modules/@mkbabb/glass-ui/dist/components/dark-mode-toggle/dark-mode-toggle.css"; [text-1205, refine]

*Keys:* `glass-dist-path` (lines matching `@import`).

**Reading.** Home Assistant imports 44 stylesheets by path (`frontend/src/core/sheet.css:23-66`, the same on `master` and `apx/ui-r16`), the invitation 10 (`src/styles.css:5-14` at `refine`). atlas reads three `dist/` files in tests only. Under W-G.7 the foundation partials keep their paths, the component sheets (`dist/components/…`) and the per-entry Vite sheets (`dist/switch.css` and kin) move into `dist/styles/<entry>.css`, and two of Home Assistant's paths are removed outright: `styles/glass-specular-track.css` (Z-7, section 9) and `components/tabs/styles/drag.css` (section 1). BM.md's rule holds each moved path to a MIGRATION row and a line in Home Assistant's message.

**MIGRATION.** Component stylesheets move from `dist/components/<part>/…` and `dist/<entry>.css` to `dist/styles/<entry>.css`, exported as `./styles/<entry>`. Home Assistant and the invitation replace each component path with its entry's `./styles/<entry>` import (table at the end), keep the foundation paths, and delete the `glass-specular-track.css` and `drag.css` imports.

### deriveAurora, paletteToCssGradient, resolveRenderMode

**Definition on release/11.2.0.** `deriveAurora` and `paletteToCssGradient` on `./aurora` (`src/components/aurora/index.ts`); `resolveRenderMode` at `src/components/aurora/constants/renderMode.ts`, called by `Aurora.vue:116`.

Glass readers on the tree, by file: demo 2, src 12, tests-visual 2, tests 5. Code lines in `src` (comments left out), the first 6 of 16:

- `src/components/aurora/Aurora.vue:11` import { resolveRenderMode, type AuroraRenderMode } from "./constants/renderMode";
- `src/components/aurora/Aurora.vue:116` const resolvedRenderMode = resolveRenderMode(props.renderMode, {
- `src/components/aurora/README.md:13` deriveAurora,
- `src/components/aurora/README.md:18` palette: deriveAurora("#4f46e5", {
- `src/components/aurora/README.md:63` deriveAurora,
- `src/components/aurora/README.md:64` resolveRenderMode,


**atlas** (1 line):

- `src/platform/chrome/background/composables/useAtmosphereTier.ts:7` // WHY THE LADDER IS ATLAS-SIDE NOW (the TREE governs). glass-ui 4.2.0's 'resolveRenderMode' [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**value.js** (29 lines):

- `demo/app/composables/boot/atmosphere-calibration.ts:36` * 'lightnessScheme' → 'deriveAurora''s 'scheme' and 'lBand' → 'lBand', both [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:8` * 'deriveAurora(seed, { scheme: "dark" })' — was the second half of the [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:30` import { deriveAurora, type AuroraAtoms } from "@mkbabb/glass-ui/aurora"; [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:38` export type GroundPalette = ReturnType<typeof deriveAurora>; [origin/master, val-431]
- `demo/app/composables/boot/seeded-ground.ts:105` deriveAurora(seed); // throws iff un-parseable (useAtmosphere's seed gate) [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:9` * atom derives the atmosphere's OKLCh palette via 'deriveAurora' (glass-ui [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:26` deriveAurora, [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:27` resolveRenderMode, [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:28` paletteToCssGradient, [origin/master, val-431]
- `demo/app/composables/boot/useAtmosphere.ts:68` // the palette via 'deriveAurora(seed)', which THROWS on an un-parseable [origin/master, val-431]
- and 19 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**speedtest** (33 lines):

- `playwright.config.ts:164` * PRM makes the library's OWN 'resolveRenderMode("auto")' pick the [glass-10.1]
- `scripts/check-route-weight.mjs:61` // 'deriveAurora' import. A pure derive subpath is an open glass-ui ask; when [glass-10.1]
- `scripts/probes/wc-spectrum-evidence.mjs:22` // glass-ui's color core (deriveSpectrum, a deriveAurora sibling) — emitted into the [glass-10.1]
- `scripts/w16-witness.mjs:98` // authoritative render-mode signal is resolveRenderMode("css")=>"css" [glass-10.1]
- `src/App.vue:370` // The documented harness escape ('?aurora=css'): 'resolveRenderMode''s '"auto"' [glass-10.1]
- `src/App.vue:375` // ASK-GU-AURORA-SWRASTER (a software-raster signal inside 'resolveRenderMode'); [glass-10.1]
- `src/config/auroraConfig.ts:3` import { deriveAurora, type AuroraConfig } from "@mkbabb/glass-ui/aurora"; [glass-10.1]
- `src/config/auroraConfig.ts:64` // shipped 'deriveAurora' root (DDR-AS-RC-2 / §8-H10 promise honored) ────── [glass-10.1]
- `src/config/auroraConfig.ts:67` // compact '{seed, options}' intent via 'deriveAurora' ('@mkbabb/glass-ui/aurora'). [glass-10.1]
- `src/config/auroraConfig.ts:71` // WHY: AS-6's own marker named this: "The GU root ('deriveAurora' + OKLab LUT) [glass-10.1]
- and 23 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `aurora-derive`.

**Reading.** value.js imports all three from `./aurora` (`demo/app/composables/boot/useAtmosphere.ts:26-28`, `seeded-ground.ts:30`), and speedtest imports `deriveAurora` (`src/config/auroraConfig.ts:3`). atlas names `resolveRenderMode` in a comment. W-G.7's MIGRATION says W-G.1 deletes `resolveRenderMode`; W-G.1 is in the blob run (13.0.0, RELEASE-TRAIN §1.7), so in 12.0.0 `resolveRenderMode` stays on `./aurora`.

**MIGRATION.** `deriveAurora` and `paletteToCssGradient` move to `@mkbabb/glass-ui/aurora-palette`, which carries no renderer; `./aurora` no longer exports them. value.js and speedtest change their import lines. `resolveRenderMode` is unchanged in 12.0.0.

## 6. The reserve attribute (Z-14)


### [data-reserve]

**Definition on release/11.2.0.** `src/components/dock/styles/dock.css:260` (`[data-reserve] { … }`), documented at `:255-259`. 11.1.2 narrowed it to wrappers that hold a dock; the dock-owned name is M-23's (the next minor).

Glass readers on the tree, by file: demo 1, src 1. Code lines in `src` (comments left out):

- `src/components/dock/styles/dock.css:255` plate + control run. Opt-in via a class-neutral '[data-reserve]' wrapper a genuine
- `src/components/dock/styles/dock.css:259` plain '[data-reserve]' attribute, never the retired escape frame. */
- `src/components/dock/styles/dock.css:260` [data-reserve] {
- `src/components/dock/styles/dock.css:264` [data-reserve] > .glass-dock,
- `src/components/dock/styles/dock.css:265` [data-reserve] .dock-plate,
- `src/components/dock/styles/dock.css:266` [data-reserve] .dock-controls {


**value.js** (1 line):

- `e2e/smoke/c60s-space-pages.spec.ts:142` // styles a bare '[data-reserve]' with 'pointer-events: none'), the road grew [origin/master, val-431]

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `data-reserve`.

**Reading.** No site sets it. value.js names it in an e2e comment.

**MIGRATION.** Conditional: the dock-owned reserve attribute is M-23's, which is unbuilt and has no name yet, so this row is written when M-23 names it: "`[data-reserve]` is removed; use `<the dock's attribute>`." Z-14 also holds only "if row 128's proposal is taken". No site changes a line.

## 7. The overlay layer, the material and the radius tokens (Z-18, Z-19, Z-20, Z-21)


### data-reveal becomes data-glass-reveal (Z-19)

**Definition on release/11.2.0.** Written by the overlay seam (`src/components/_shared/overlay/content.ts:53`, `:78`) and read by `reveal.css` and `overlay-plate.css`; `vReveal` writes the same attribute for its own entrance (`src/composables/motion/reveal/vReveal.ts:21`). The deck's capture rules read `[data-reveal]` (`deck/styles/capture.css:73-74`).

Glass readers on the tree, by file: demo 1, src 12, tests 4. Code lines in `src` (comments left out), the first 6 of 43:

- `src/components/_shared/overlay/content.ts:53` "data-reveal": "tooltip" \| "menu" \| "overlay";
- `src/components/_shared/overlay/content.ts:78` "data-reveal": ROLE_REVEAL[o.role],
- `src/components/deck/styles/capture.css:73` [data-deck-capture="export"] [data-reveal],
- `src/components/deck/styles/capture.css:74` [data-deck-capture="freeze"] [data-reveal],
- `src/components/deck/styles/capture.css:75` [data-deck-capture="print"] [data-reveal] {
- `src/components/deck/styles/reveal.css:2` The directive deliberately writes only two hooks ('[data-reveal]' and the '--d'


**atlas** (3 lines):

- `src/design/tokens/motion.css:17` '.glass-reveal[data-reveal]' register (the panel row reads '--enter-overlay-spring', the [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/masthead/GalleryMasthead.vue:51` // load-clock draw the mark carried is replaced by the existing [data-reveal] masthead reveal — [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/masthead/GalleryMasthead.vue:58` <div class="masthead__head" data-reveal :style="{ '--d': 0 }"> [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**fourier** (3 lines):

- `web/e2e/f-w14-uia-r2.spec.ts:200` plate: el.classList.contains("glass-overlay-plate") && el.getAttribute("data-reveal") === "menu", [origin/master, f62g]
- `web/src/components/paper/search/PaperSearchDropdown.vue:191` data-reveal="menu" [origin/master, f62g]
- `web/src/components/paper/search/PaperSearchDropdown.vue:253` [data-reveal=menu]': '--radius-card', '--overlay-pad'), which [origin/master, f62g]

**slides** (26 lines):

- `scripts/slide.mjs:103` ' <span class="eyebrow" data-reveal style="--d:0">New deck</span>\n' + [npig]
- `scripts/slide.mjs:106` ' <h1 class="text-display-2 display-clean" data-reveal style="--d:1">${esc(title)}</h1>\n' + [npig]
- `scripts/slide.mjs:108` ' <footer class="slide__footer" data-reveal="fade" style="--d:2">\n' + [npig]
- `src/deck/reveal.ts:3` /* v-reveal — declarative entrance choreography. Sets the [data-reveal] hook plus [npig]
- `src/deck/reveal.ts:5` 'data-reveal style="--d:N"'. Usage: [npig]
- `src/deck/reveal.ts:11` el.setAttribute("data-reveal", binding.arg === "fade" ? "fade" : ""); [npig]
- `src/decks/_parked/til-briefing/slides/SlideExampleInvoice.vue:180` (The deck-global suppressions key off [data-reveal]; these scoped receipt [npig]
- `src/styles/deck-theme.css:7` layout/behavioral rule (the .deck/.slide stage, the cqi ladder, [data-reveal], [npig]
- `src/styles/deck.css:1009` that out-ranked the old bare [data-reveal] still does): glass-ui 9.0+ stamps its [npig]
- `src/styles/deck.css:1010` own 'data-reveal="menu\|overlay\|tooltip"' on every .glass-reveal overlay, and a [npig]
- and 16 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 11 files, value.js 2 files.

*Keys:* `data-reveal`.

**Reading.** fourier writes `data-reveal="menu"` on its own dropdown to take glass's menu register (`web/src/components/paper/search/PaperSearchDropdown.vue:191`) and reads it in an e2e test (`web/e2e/f-w14-uia-r2.spec.ts:200`). slides has its own `[data-reveal]` entrance (`src/deck/reveal.ts:11`, its deck CSS), and atlas its own (`src/platform/chrome/masthead/GalleryMasthead.vue:58`); both are the collision the rename ends.

**The deck's hooks (round 2).** Glass's deck reads `[data-reveal]` too, as a deck entrance and not the overlay register: `src/components/deck/styles/reveal.css:21-37` ("the CSS half of `v-reveal`", scoped to `.deck-stage`) and `deck/styles/capture.css:73-75` (export, freeze and print show every revealed element). They fall on the far side of the rename: the rename moves the overlay register only (`W-0.4.md` §3.2), so the deck keeps `[data-reveal]` with its own values (a step index through `--d`, and `fade`). With `vReveal` gone (next row) a slide writes `data-reveal` on its own elements, and the deck's sheet still answers it.

**MIGRATION.** Glass's overlay register is `data-glass-reveal`, with the same values (`menu`, `tooltip`, `overlay`). An element of your own that took glass's register with `data-reveal` writes `data-glass-reveal`. fourier changes `PaperSearchDropdown.vue:191` and its test; slides and atlas change nothing, and their own `[data-reveal]` rules stop reaching glass's plates.

### vReveal (W-L.6's wire or delete)

**Definition on release/11.2.0.** `src/composables/motion/reveal/vReveal.ts:25`, published on the root (`src/index.ts:515`) and `./motion-core` (`core/index.ts:54`).

Glass readers on the tree, by file: src 5, tests 2. Code lines in `src` (comments left out):

- `src/composables/motion/core/index.ts:54` export * from "../reveal/vReveal";
- `src/composables/motion/reveal/vReveal.ts:25` export const vReveal: ObjectDirective<HTMLElement, number> = {
- `src/index.ts:515` export { vReveal } from "./composables/motion/reveal/vReveal";


**slides** (95 lines):

- `src/deck/reveal.ts:3` /* v-reveal — declarative entrance choreography. Sets the [data-reveal] hook plus [npig]
- `src/deck/reveal.ts:6` v-reveal="1" → rise, step 1 (the default entrance) [npig]
- `src/deck/reveal.ts:7` v-reveal:fade="6" → fade, step 6 [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:44` <header class="slide__header" v-reveal="0"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:66` <h2 class="cta__head balance" v-reveal="1"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:70` <p class="cta__body text-prose pretty" v-reveal="2"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:73` <p class="cta__trust" v-reveal="3"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:76` <p class="cta__terms" v-reveal="4"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:81` <ul class="cta__functions" v-reveal="6"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:93` <div class="ask-callout glass-quiet" v-reveal="5"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:99` <PresenterCard variant="close" tag="Technology Infrastructure Lab" v-reveal="7" /> [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:103` <SlideFooter v-reveal:fade="8" /> [npig]
- `src/decks/_parked/til-briefing/slides/SlideExampleFanin.vue:25` <header class="slide__header" v-reveal="0"> [npig]
- `src/decks/_parked/til-briefing/slides/SlideExampleFanin.vue:33` <h2 class="poster__head balance" v-reveal="1"> [npig]
- and 81 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `vReveal`.

**Reading.** No site imports it and no demo story reads it (`readings/p6.tsv`). slides' 95 `v-reveal` lines are its own directive (`src/deck/reveal.ts`). By W-L.6's rule (a function with no reader and no caller in `src`) the verdict is DELETE, which also leaves the rename one writer fewer. The deck's `[data-reveal]` rules (previous row) stay: they read an attribute any slide can write. atlas already writes it by hand in the deck sheet's own form, `data-reveal` with a `--d` step (`src/platform/chrome/masthead/GalleryMasthead.vue:58`), and keeps working.

**MIGRATION.** Removed, no successor. No site changes a line.

### DialogContent's `scroll` (Z-19)

**Definition on release/11.2.0.** `src/components/dialog/DialogContent.vue:60` (`scroll?: boolean`, default `false`). SheetContent has its own `scroll` (`SheetContent.vue:58`), which Z-19 does not name.

Glass readers on the tree: none.


**value.js** (2 lines):

- `demo/palettes/browser/dialog/FlagReportDialog.vue:14` <DialogContent scroll> (imported from glass) [origin/master, val-431]
- `demo/palettes/browser/dialog/MigratePalettesDialog.vue:14` <DialogContent scroll> (imported from glass) [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/app/dock/menu/KeyboardShortcutsModal.vue:91` <DialogContent scroll> (imported from glass) [origin/master, kf662]

**fourier** (4 lines):

- `web/src/components/gallery/GalleryCardModal.vue:121` <DialogContent scroll> (imported from glass) [origin/master]
- `web/src/components/visualization/ExportModal.vue:93` <DialogContent scroll> (imported from glass) [origin/master, f62g]
- `web/src/components/visualization/FullscreenViewer.vue:119` <DialogContent :scroll="false"> (imported from glass) [origin/master, f62g]
- `web/src/components/gallery/GalleryCardModal.vue:120` <DialogContent scroll> (imported from glass) [f62g]

**daraksha** (1 line):

- `src/portraits/PortraitsGallery.vue:92` <DialogContent scroll> (imported from glass) [origin/master, ship-1204]

**gaggle** (1 line):

- `dashboard/src/report/page/PopupHost.vue:115` <DialogContent scroll> (imported from glass) [site-r-w6]

**invitation and tracker** (1 line):

- `admin/parts/ReplyEditor.vue:67` <DialogContent scroll> (imported from glass) [text-1205, refine, master]

*Keys:* `DialogContent-scroll`.

**Reading.** Seven sites set it: value.js (two dialogs), keyframes.js (`KeyboardShortcutsModal.vue:91`), fourier (`GalleryCardModal.vue:121`, `ExportModal.vue:93`, and `FullscreenViewer.vue:119` with `:scroll="false"`), daraksha (`PortraitsGallery.vue:92`, and `src/veil/pages/Leaf.vue:70`, `<component :is="wide ? DialogContent : SheetContent" v-bind="wide ? { scroll: true, surface: 'opaque' } : { side: 'bottom', surface: 'opaque' }">` with DialogContent from `@mkbabb/glass-ui/dialog`, both refs; round 2's reader read literal attributes only), gaggle (`PopupHost.vue:115`), the tracker (`admin/parts/ReplyEditor.vue:67`). fourier's `FullscreenViewer` is the one that opted out of scrolling; the Dialog's new viewport cap applies to it too, so fourier reads it on the release candidate. atlas's `DataViewerRoute.vue:358` sets `scroll` on a SheetContent, whose `scroll` stays.

**MIGRATION.** Removed: every Dialog is capped to the viewport and scrolls its body. Delete `scroll` (and `:scroll="false"`) from `DialogContent`: value.js two lines, keyframes.js one, fourier three, daraksha two (one of them `scroll: true` in `Leaf.vue:70`'s `v-bind` object), gaggle one, the tracker one.

### --z-fullscreen and useModalShortcutBarrier (Z-19)

**Definition on release/11.2.0.** `--z-fullscreen` at `src/styles/tokens/scheme-motion.css:188`, bridged as `--z-index-fullscreen` (`theme/bridges.css:275`). `useModalShortcutBarrier` at `src/components/_shared/overlay/shortcuts.ts:24`, exported from `_shared/overlay/index.ts:44`, which is not a package entry, so it is not a public name.

Glass readers on the tree, by file: src 8, tests 1. Code lines in `src` (comments left out), the first 6 of 12:

- `src/styles/theme/bridges.css:275` --z-index-fullscreen: var(--z-fullscreen);
- `src/styles/tokens/scheme-motion.css:188` --z-fullscreen: 150;
- `src/components/_shared/overlay/index.ts:44` export { useModalShortcutBarrier } from "./shortcuts";
- `src/components/_shared/overlay/shortcuts.ts:24` export function useModalShortcutBarrier(active: () => boolean): void {
- `src/components/dialog/DialogContent.vue:34` useModalShortcutBarrier,
- `src/components/dialog/DialogContent.vue:98` useModalShortcutBarrier(() => dialogRoot.open.value && dialogRoot.modal.value);


**atlas** (1 line):

- `src/charts/frame/ChartFrame.css:493` z-index: var(--z-fullscreen, 150) !important; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**fourier** (2 lines):

- `web/src/components/visualization/FullscreenViewer.vue:24` * 'FV-1'/'FV-6' — THE Z-TIER WAS A LOCAL INVENTION. '--z-fullscreen' (150) [origin/master, f62g]
- `web/src/components/visualization/FullscreenViewer.vue:165` deleted '--z-fullscreen' backdrop is exactly the local invention 'FV-1' [origin/master, f62g]

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `z-fullscreen`, `useModalShortcutBarrier`.

**Reading.** atlas reads `var(--z-fullscreen, 150)` (`src/charts/frame/ChartFrame.css:493`), whose fallback keeps it working. fourier names the token in comments. No site imports the barrier.

**MIGRATION.** `--z-fullscreen` and `--z-index-fullscreen` are removed; an overlay inside an expanded ExpandableContainer portals into it. atlas may delete its fallback reader. `useModalShortcutBarrier` needs no row.

### The material tokens Z-18 removes

**Definition on release/11.2.0.** `--dock-fg-on-aurora` (`src/styles/tokens/glass.css:149`; `dock/styles/adaptive-legibility.css:47`, `:71`); `--glass-veil-ink` (`tokens/glass.css:34`, `tokens/dark-arm.css:284`); `--glass-backdrop-luma` (`adaptive-legibility.css:82`) with `--glass-backdrop-luma-knee` (`tokens/glass-fx.css:145`); `--control-surface-blur` (`tokens/glass.css:264`); `--input-on-glass` (`tokens/on-glass-fg.css:37`, `dark-arm.css:318`); `--ink-perimeter` (`tokens/color-radius.css:147`), which changes role.

Glass readers on the tree, by file: src 35, tests-visual 10, tests 9. Code lines in `src` (comments left out), the first 6 of 87:

- `src/components/dock/styles/adaptive-legibility.css:26` engages is the FOREGROUND: '--dock-fg-on-aurora' and the muted body register,
- `src/components/dock/styles/adaptive-legibility.css:47` --dock-fg-on-aurora: var(--foreground);
- `src/components/dock/styles/adaptive-legibility.css:60` plate so the warm-dark '--dock-fg-on-aurora' clears ~17:1 over white at the 18%
- `src/components/dock/styles/adaptive-legibility.css:71` --dock-fg-on-aurora: contrast-color(var(--card));
- `src/components/dock/styles/controls/icon-button.css:61` var(--dock-fg-on-aurora, var(--foreground))
- `src/components/dock/styles/controls/icon-button.css:224` color: var(--dock-fg-on-aurora, var(--foreground));


**atlas** (3 lines):

- `src/platform/chrome/background/composables/atmosphere.ts:48` measured backdrop luminance ('--glass-backdrop-luma') and inks its foreground with [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/design/tokens/elevation.css:130` --control-surface-blur: none; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/design/tokens/rc1-blur-register.spec.ts:34` for (const k of ["--glass-blur-floating", "--control-surface-blur", "--liquid-fill-blur"]) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]

**Home Assistant** (9 lines):

- `frontend/src/styles/tokens.css:33` --glass-veil-ink: var(--l-color-veil); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/css/plate.css:22` --glass-veil-ink: var(--l-color-plate-veil); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:54` /--glass-veil-ink: var\(--l-color-plate-veil\);/ [apx/home-away-r5, master, apx/ui-r16]
- `frontend/scripts/gates/library_reach_rows.ts:191` why: '${HOOK}s (\'--glass-blur-floating\', \'--control-surface-blur\'): a button, a field and a control surface draw no lens of their own', [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:56` --control-surface-blur: none; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:84` --control-surface-blur: none; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:27` --input-on-glass: var(--l-color-input-on-glass); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/unit/tiles/views_r11_look.test.ts:130` /--input-on-glass: var\(--l-color-input-on-glass\);/ [apx/home-away-r5, master, apx/ui-r16]
- and 1 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (14 lines):

- `demo/shared/ui/api-status/ApiStatusChip.vue:63` * '--dock-fg-on-aurora' is glass's band-ink seam; Dock.vue hands this seat the [origin/master, val-431]
- `demo/shared/ui/api-status/ApiStatusChip.vue:67` color: var(--dock-fg-on-aurora); [origin/master, val-431]
- `demo/shell/dock/Dock.vue:205` // '.glass-dock' itself ('--dock-fg-on-aurora' and '--muted-foreground' from [origin/master, val-431]
- `demo/shell/dock/Dock.vue:220` "--dock-fg-on-aurora": ink, [origin/master, val-431]
- `demo/color-session/ink.ts:49` * + 'dark-arm.css'): every plate is '--glass-veil-ink' at the rung's alpha [origin/master, val-431]
- `test/ink-real-composite.test.ts:4` * glass 10's veil-ladder recut paints every plate as '--glass-veil-ink' at a [origin/master, val-431]
- `test/ink-real-composite.test.ts:95` ink: token(light, "--glass-veil-ink"), [origin/master, val-431]
- `test/ink-real-composite.test.ts:100` ink: token(dark, "--glass-veil-ink"), [origin/master, val-431]
- and 6 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (1 line):

- `demo/app/dock/ChromeDock.vue:105` // so on the trigger it rides the rest→hover ladder and the '--dock-fg-on-aurora' [origin/master, kf662]

**daraksha** (3 lines):

- `src/scripture/HeadDock.vue:202` --dock-fg-on-aurora: var(--hd-ink); [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:395` --dock-fg-on-aurora: var(--foreground); [origin/master, ship-1204]
- `src/gilt/gilt.css:14` /* A glass veil warmed by the gold, not greyed (glass's --glass-veil-ink). */ [origin/master, ship-1204]

**gaggle** (4 lines):

- `dashboard/proto/F5/style.css:254` background: var(--glass-veil-ink); [site-r-w6]
- `dashboard/proto/R/kit/tokens.css:30` --glass-veil-ink: var(--paper); [site-r-w6]
- `dashboard/proto/kit/tokens.css:39` --glass-veil-ink: var(--paper); [site-r-w6]
- `dashboard/src/report/styles/dock.css:73` --glass-veil-ink: oklch(0.96 0.006 220); [site-r-w6]

**slides** (3 lines):

- `src/decks/parkway-lab/theme.css:39` /* the dock plate is a glass veil (glass-ui dock.css: --glass-veil-ink at [npig]
- `src/decks/parkway-lab/theme.css:41` --glass-veil-ink: light-dark(var(--pk-stock), var(--pk-night-plate)); [npig]
- `src/decks/parkway-lab/theme.css:61` --glass-veil-ink: light-dark(oklch(0.985 0.012 88), oklch(0.255 0.024 212)); [npig]

**invitation and tracker** (6 lines):

- `admin/style.css:114` --glass-veil-ink: oklch(99% 0.006 84); [text-1205, refine, master]
- `admin/style.css:168` --glass-veil-ink: oklch(23% 0.05 356); [text-1205, refine, master]
- `src/styles.css:1645` --control-surface-blur: none; [text-1205]
- `src/styles.css:1689` --control-surface-blur: none; [text-1205]
- `src/styles.css:1787` --control-surface-blur: none; [refine]
- `src/styles.css:1831` --control-surface-blur: none; [refine]

**speedtest** (3 lines):

- `src/components/survey/SurveyStep.vue:46` '--input-on-glass' well rung (A10b) is NOT minted at dispatch — the [glass-10.1]
- `src/components/survey/SurveyStep.vue:165` survey-local color. The deeper A10b '--input-on-glass' rung is the [glass-10.1]
- `src/components/survey/SurveyStep.vue:167` ships (deletion trigger: A10b '--input-on-glass' lands → re-point off [glass-10.1]

Built copies of glass, not readers: Home Assistant 11 files, value.js 2 files.

*Keys:* `--dock-fg-on-aurora`, `--glass-veil-ink`, `--glass-backdrop-luma`, `--control-surface-blur`, `--input-on-glass`, `--ink-perimeter`.

**Reading.** Writers and readers per token: `--dock-fg-on-aurora` at value.js (reads it in `ApiStatusChip.vue:67`, writes it inline in `Dock.vue:220`) and daraksha (`HeadDock.vue:202`, `PhraseTray.vue:395`); `--glass-veil-ink` at Home Assistant (`styles/tokens.css:33`, `tiles/css/plate.css:22`), value.js tests, gaggle (`report/styles/dock.css:73` and prototypes), slides (`parkway-lab/theme.css:41`, `:61`) and the tracker (`admin/style.css:114`, `:168`); `--control-surface-blur` set to `none` at atlas (`design/tokens/elevation.css:130`), Home Assistant (`styles/tokens.css:56`, `:84`) and the invitation (`src/styles.css:1786`, `:1830`); `--input-on-glass` at Home Assistant (`styles/tokens.css:27`) and value.js (`styles/shell.css:367`, `GenerateControls.vue:449`); `--ink-perimeter` read in a `color-mix()` at value.js (`styles/utils.css:166`) and Home Assistant's a11y test. No site reads `--glass-backdrop-luma`. The successors are the route's tokens in D3's converged spec, which B32 builds; until it names them the rows below say what leaves.

**MIGRATION.** The five tokens are removed and `--ink-perimeter` changes meaning; the successor names come with the material's spec. A declaration that sets a removed token becomes dead: Home Assistant, gaggle, slides, the tracker, atlas, the invitation, value.js and daraksha delete or re-point theirs (counts in the finding). value.js re-points its two readers of `--dock-fg-on-aurora` and `--ink-perimeter`.

### GlassDock's `backgroundCanvas` and `backdropMode` (Z-18)

**Definition on release/11.2.0.** `backgroundCanvas` in `DockProps` (`src/components/dock/composables/useDockShellProps.ts:151`), read at `GlassDock.vue:305`. `backdropMode` (`"live" | "static"`) on GlassDock, Surface and Card.

Glass readers on the tree, by file: demo 1, src 9, tests-visual 10, tests 12. Code lines in `src` (comments left out), the first 6 of 24:

- `src/components/dock/GlassDock.vue:305` backgroundCanvas: (): HTMLCanvasElement \| null => {
- `src/components/dock/GlassDock.vue:306` const bc = props.backgroundCanvas;
- `src/components/dock/README.md:46` \| 'backgroundCanvas' \| canvas, getter, selector, or 'null' \| 'null' \|
- `src/components/dock/composables/useDockShellProps.ts:151` backgroundCanvas?:
- `src/composables/glass/useGlassBackdropLuminance.ts:39` backgroundCanvas?: BackgroundCanvasSource;
- `src/composables/glass/useGlassBackdropLuminance.ts:247` if (options.backgroundCanvas != null) return true;


**atlas** (18 lines):

- `src/charts/frame/PlateControls.vue:154` backdrop-mode="static" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/PlateDock.vue:462` backdrop-mode="static" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateReadingDock.vue:68` backdrop-mode="static" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/scene/StickyScene.vue:181` backdrop-mode="static" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/StoryCard.vue:115` <!-- The plate samples no backdrop (glass 'backdropMode: "static"', U/B8 PF P-3). It sits in the [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/StoryCard.vue:137` backdrop-mode="static" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/interaction/EntityDetail.vue:798` backdrop-mode="static" [u/o65-maps-atlas]
- `src/platform/chrome/dock/Dock.css:126` opaque card under a static (unblurred) glass plate (Dock.vue 'backdrop-mode="static"'). Glass's [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- and 10 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (13 lines):

- `dashboards/home/hero/HeroStage.vue:97` backdrop-mode="static" [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/sci/update/parts/UpdateFrontMatter.vue:80` backdrop-mode="static" [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/vft-germination/features/taxonomy/TaxonomyApparatus.vue:9` // MATERIAL — composed, not re-invented: a shipped <Surface tier="resting" backdrop-mode="static"> [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/vft-germination/features/taxonomy/TaxonomyApparatus.vue:74` <Surface tier="resting" backdrop-mode="static" class="taxon__panel"> [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/ToolMap.vue:305` backdrop-mode="static" [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/aside/YearChart.vue:146` backdrop-mode="static" [u/o68-int1-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:206` backdrop-mode="static" [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:234` backdrop-mode="static" [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (25 lines):

- `frontend/src/cards/glass-house/GlassHouse.ts:59` backdropMode: "static", [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/cards/glass-room/GlassRoom.ts:82` backdropMode: "static", [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/chip.ts:9` * ('data-backdrop-mode="static"'): a page of them samples no backdrop. The swap to the real part [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/plate_card.ts:3` * whose cast the library composes), static ('backdropMode': a plate in the page flow over a still [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/plate_card.ts:17` { as: "section", ...attrs, backdropMode: "static", class: 'plate ${attrs.class}' }, [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r11_material.component.ts:43` expect(plate.dataset.backdropMode).toBe("static"); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r11_material.component.ts:49` expect(device.dataset.backdropMode).toBe("static"); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/gates/blur_roots.spec.ts:7` * the page flow and blur nothing ('backdropMode: "static"'). [apx/home-away-r5, master, apx/ui-r16]
- and 17 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (4 lines):

- `demo/app/composables/boot/useAtmosphereBoot.ts:44` * glass surface) auto-discovers THIS canvas as its 'backgroundCanvas' and [origin/master, val-431]
- `demo/shell/dock/Dock.vue:302` :background-canvas="fieldCanvas" [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:238` data-backdrop-mode="static" [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:287` backdrop-mode="static" [origin/master, val-431]

**keyframes.js** (2 lines):

- `demo/app/dock/ChromeDock.vue:259` // D-23 / C-5 handed glass the home hero's Aurora <canvas> ('backgroundCanvas'), [origin/master, kf662]
- `demo/app/dock/ChromeDock.vue:270` // ('HERO_AURORA_OPACITY_CEILING'). 'backdrop-mode="static"' would also stop the [origin/master, kf662]

**daraksha** (3 lines):

- `src/scripture/HeadDock.vue:86` <GlassDock :collapse="false" backdrop-mode="static" dir="ltr" role="group" aria-label="Surah" class="hd" data-testid="head-dock"> [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:235` <GlassDock :collapse="canPaste ? 'closed' : false" expand-on="press" backdrop-mode="static" fit-content dir="ltr" aria-label="Phrase" collapsed-label= [origin/master, ship-1204]
- `src/shell/PageCard.vue:25` <Card v-else :shadow="false" backdrop-mode="static" class="page-card" data-page-card> [origin/master, ship-1204]

**gaggle** (7 lines):

- `dashboard/proto/R/page/PageDock.vue:67` <GlassDock shape="pill" :collapse="false" fit-content backdrop-mode="static" collapsed-label="Show the page controls"> [site-r-w6]
- `dashboard/proto/R/page/Tip.vue:99` <Surface tier="floating" backdrop-mode="static" class="r-tip__surface"> [site-r-w6]
- `dashboard/src/report/page/PageDock.vue:320` <GlassDock v-else class="r-dock" shape="pill" :collapse="false" fit-content backdrop-mode="static"> [site-r-w6]
- `dashboard/src/report/page/Tip.vue:106` <Surface tier="floating" backdrop-mode="static" class="r-tip__surface"> [site-r-w6]
- `dashboard/src/report/page/dock/DockMain.vue:143` backdrop-mode="static" [site-r-w6]
- `dashboard/src/report/page/dock/DockPills.vue:87` <GlassDock class="r-dock r-pill" shape="pill" :collapse="false" fit-content backdrop-mode="static" data-pill="search"> [site-r-w6]
- `dashboard/src/report/page/dock/DockPills.vue:100` <GlassDock class="r-dock r-pill" shape="pill" :collapse="false" fit-content backdrop-mode="static" data-pill="theme"> [site-r-w6]

**invitation and tracker** (3 lines):

- `src/deck/Leaf.vue:29` backdrop-mode="static" [text-1205, refine]
- `src/parts/SiteDock.vue:262` backdrop-mode="static" [text-1205, refine]
- `src/parts/SiteDock.vue:309` backdrop-mode="static" [text-1205, refine]

Built copies of glass, not readers: Home Assistant 15 files.

*Keys:* `backgroundCanvas`, `backdropMode` (lines matching `background-canvas|backgroundCanvas|backdrop-mode=|backdropMode`).

**Reading.** value.js binds `:background-canvas="fieldCanvas"` (`demo/shell/dock/Dock.vue:302`). keyframes.js has dropped its binding (one comment remains at `demo/app/dock/ChromeDock.vue:259`). `backdrop-mode="static"` is set at atlas, the sci dashboards, Home Assistant, daraksha, gaggle, the invitation and keyframes.js; W-H.1's route A renames the values to `"glass" | "opaque"`, routes C to E rename them per their spec, so its rows wait on D3's route.

**MIGRATION.** `backgroundCanvas` is removed: the dock samples no canvas. value.js deletes `:background-canvas`. `backdropMode`'s row is written with the route D3 takes.

### --radius and controlSizeClass (Z-20, W-C.4)

**Definition on release/11.2.0.** `--radius` at `src/styles/theme/radius.css:115` (0.625rem). `--control-pill-h` has no declaration; `glass/control-surfaces.css:41` and `utilities/components.css:33` read it as a knob. `controlSizeClass` is already gone (`src/components/_shared/control.ts:13`), so W-C.4's row for it is met.

Glass readers on the tree, by file: demo 5, src 9, tests 2, tests-visual 1. Code lines in `src` (comments left out), the first 6 of 15:

- `src/components/alert/index.ts:8` '--radius' → 10px). An alert IS a presented plate — the same rank as Card,
- `src/components/tooltip/TooltipContent.vue:74` '--radius-tooltip → --radius-lg → --radius' 0.625rem chain. */
- `src/styles/glass/overlay-plate.css:119` '--radius-panel'; the '--radius-tooltip → --radius-lg → --radius'
- `src/styles/theme/radius.css:51` command) (= --radius) NOT the Input pill
- `src/styles/theme/radius.css:115` --radius: 0.625rem;
- `src/styles/theme/radius.css:137` --radius-lg: var(--radius);


**atlas** (2 lines):

- `src/filter/ui/VizOptionsBand.vue:186` border-radius: var(--radius, 6px); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/EasterEgg.vue:154` border-radius: var(--radius, 6px); [u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/styles/scale.css:119` --radius: 10px; [apx/home-away-r5, master, apx/ui-r16]

**value.js** (3 lines):

- `e2e/smoke/a11y-control-targets.spec.ts:275` * search.js --control-pill-h: var(--control-h-{sm,lg}) [origin/master, val-431]
- `e2e/smoke/a11y-control-targets.spec.ts:293` "--control-pill-h", [origin/master, val-431]
- `e2e/smoke/mobile/a11y-control-targets.spec.ts:257` "--control-pill-h", [origin/master, val-431]

**fourier** (1 line):

- `web/src/components/visualization/ContourEditorCanvas.vue:942` border-radius: var(--radius); [origin/master, f62g]

**slides** (1 line):

- `src/styles/deck.css:86` (--glass-bg/blur/border-*), --radius/--radius-pill, AND a .dark variant — [npig]

**invitation and tracker** (1 line):

- `admin/style.css:119` --radius: 0.875rem; [text-1205, refine, master]

**dns-analysis** (6 lines):

- `frontend/src/components/reports/ReportSidebar.vue:95` border-radius: calc(var(--radius) - 2px); [origin/master]
- `frontend/src/styles/style.scss:72` --radius: 0.5rem; [origin/master]
- `frontend/src/styles/style.scss:73` --radius-xl: calc(var(--radius) * 2); [origin/master]
- `frontend/src/styles/style.scss:74` --radius-lg: var(--radius); [origin/master]
- `frontend/src/styles/style.scss:75` --radius-md: calc(var(--radius) * 0.75); [origin/master]
- `frontend/src/styles/style.scss:76` --radius-sm: calc(var(--radius) * 0.5); [origin/master]

*Keys:* `--radius`, `--control-pill-h` (lines matching `--radius(?![-\w])|--control-pill-h|controlSizeClass`).

**Reading.** fourier reads `var(--radius)` with no fallback (`web/src/components/visualization/ContourEditorCanvas.vue:942`); atlas reads it with a fallback (`src/filter/ui/VizOptionsBand.vue:186`). Home Assistant (`styles/scale.css:119`) and the tracker (`admin/style.css:119`) set their own. dns-analysis declares its own scale. value.js's e2e lists `--control-pill-h`. W-C.4's other rows, among them the Tailwind radius and shadow scales and the lines that paint through them, are section 7b's W-C.4 row (round 1 left them uncounted).

**MIGRATION.** `--radius` is removed; read the role token you mean (`--radius-button`, `--radius-card`). fourier changes `ContourEditorCanvas.vue:942`; atlas's fallback reader and the two sites that set `--radius` change nothing that paints. The scales' rows are in section 7b.

### Chip's `mode` becomes booleans (Z-21)

**Definition on release/11.2.0.** `src/components/chip/types.ts:18-48` (`mode` per variant), `ChipMode` at `:5`, exported at `chip/index.ts:3`.

Glass readers on the tree, by file: demo 1, src 4. Code lines in `src` (comments left out), the first 6 of 8:

- `src/components/chip/Chip.vue:23` <Chip mode="selectable"> (glass)
- `src/components/chip/README.md:8` <Chip mode="selectable"> (glass)
- `src/components/chip/README.md:9` <Chip mode="action"> (glass)
- `src/components/chip/README.md:10` <Chip mode="removable"> (glass)
- `src/components/chip/Chip.vue:13` import type { ChipMode, ChipProps } from "./types";
- `src/components/chip/Chip.vue:34` const mode = computed<ChipMode>(() => props.mode ?? "static");


**value.js** (3 lines):

- `demo/palettes/browser/search/SearchFilterBar.vue:53` <Chip mode="selectable"> (imported from glass) [origin/master, val-431]
- `demo/palettes/browser/search/TagChipSet.vue:21` <Chip mode="selectable"> (imported from glass) [origin/master, val-431]
- `demo/workbenches/gradient/GradientVisualizer/easing/EasingSpecimenStrip.vue:113` <Chip mode="selectable"> (imported from glass) [origin/master, val-431]

**gaggle** (3 lines):

- `dashboard/src/components/ItemFilters.vue:22` <Chip mode="selectable"> (imported from glass) [tranche-c]
- `dashboard/src/components/ItemFilters.vue:32` <Chip mode="selectable"> (imported from glass) [tranche-c]
- `dashboard/src/components/ItemFilters.vue:45` <Chip mode="selectable"> (imported from glass) [tranche-c]

**speedtest** (3 lines):

- `src/components/survey/SurveyField.vue:91` <Chip mode="selectable"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyField.vue:110` <Chip mode="selectable"> (imported from glass) [glass-10.1]
- `src/components/survey/SurveyField.vue:120` <Chip mode="selectable"> (imported from glass) [glass-10.1]

*Keys:* `Chip-mode`, `ChipMode`.

**Reading.** value.js (`SearchFilterBar.vue:53`, `TagChipSet.vue:21`, `EasingSpecimenStrip.vue:113`), gaggle at `tranche-c` only (`dashboard/src/components/ItemFilters.vue:22`, `:32`, `:45`) and speedtest (`SurveyField.vue:91`, `:110`, `:120`) set `mode="selectable"`. Home Assistant mounts glass's Chip through `h()` with `mode: "selectable"` in a witness board (`tests/frontend/e2e/witness/r13/board/u2_marks.ts:131`, at all three refs; `h(C(Chip), { mode: "selectable", … })`, the Chip re-exported from `frontend/node_modules/@mkbabb/glass-ui/dist/chip.js` at `board/lib.ts:13`); round 2's reader read template tags only. W-E.6 wrote "no sibling repo imports `./chip`"; that no longer holds. No site imports `ChipMode`.

**MIGRATION.** `mode` is replaced by booleans: `<Chip mode="selectable">` becomes `<Chip selectable>`, and likewise `removable` and `action`; `data-mode` becomes `data-selectable`, `data-removable` or `data-action`; `ChipMode` is removed. value.js, gaggle (`tranche-c`) and speedtest change three lines each, and Home Assistant one (`mode: "selectable"` becomes `selectable: true` in its board's `h()` mount).

### --radius-panel and --radius-strip (Z-21)

**Definition on release/11.2.0.** `--radius-panel` and its `rounded-panel` utility at `src/styles/theme/radius.css:139`; `--radius-strip` at `:174`.

Glass readers on the tree, by file: demo 2, scripts 1, src 10, tests-visual 5, tests 3, vite.utility-emit.ts 1. Code lines in `src` (comments left out), the first 6 of 17:

- `src/components/command/styles.css:10` take '--radius-panel' 12, which made the one corner a consumer sees at the
- `src/components/configurator/Configurator.vue:236` "glass-floating rounded-panel border border-border/60 overflow-hidden",
- `src/components/configurator/Configurator.vue:334` "--radius-ctx": detached.value ? "var(--radius-card)" : "var(--radius-panel)",
- `src/components/music-staff/styles.css:64` border-radius: var(--radius-panel);
- `src/styles/glass/overlay-plate.css:119` '--radius-panel'; the '--radius-tooltip → --radius-lg → --radius'
- `src/styles/glass/overlay-plate.css:137` --radius-ctx: var(--radius-panel);


**atlas** (4 lines):

- `src/interaction/HoverCard.vue:1191` border-radius: var(--radius-panel); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/VizAppendixDock.vue:389` border-radius: var(--radius-panel, 1rem); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/unit/laws/dp1-dock.spec.ts:96` expect(rule(sfc, ".hover-card-readout")).toMatch(/border-radius:\s*var\(--radius-panel\)/); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/dp1-dock.spec.ts:96` expect(rule(sfc, ".hover-card-readout")).toMatch(/border-radius:\s*var\(--radius-panel\)/); [u/lv-atlas]

**sci dashboards** (1 line):

- `dashboards/ecf/features/districts/DistrictChoropleth.vue:954` which owns its OWN positioning + skin (280px docked glass card, '--radius-panel' 12px). This [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]

**Home Assistant** (2 lines):

- `frontend/src/tiles/css/home.css:49` border-radius: var(--radius-panel); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/scale.css:123` --radius-strip: 12px; [apx/home-away-r5, master, apx/ui-r16]

**value.js** (14 lines):

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:9` radius stays the in-plate panel rung ('rounded-panel' over the [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:29` class="sliders-console rounded-panel" [origin/master, val-431]
- `demo/picker/debug/PointerDebugOverlay.vue:175` border-radius: var(--radius-panel); [origin/master, val-431]
- `demo/scenes/about/SpaceCode.vue:142` border-radius: var(--radius-panel, 0.75rem); [origin/master, val-431]
- `demo/scenes/about/SpaceMix.vue:271` border-radius: var(--radius-panel, 0.75rem); [origin/master, val-431]
- `demo/scenes/about/SpaceRoad.vue:172` border-radius: var(--radius-panel, 0.75rem); [origin/master, val-431]
- `demo/shared/ui/ActionFeedback.vue:8` 'feedback-chip flex items-center gap-2 px-3 py-1.5 rounded-panel text-caption font-mono', [origin/master, val-431]
- `demo/styles/foundation.css:453` border-radius: var(--radius-panel); [origin/master, val-431]
- `demo/styles/utils.css:241` border-radius: var(--radius-panel); [origin/master, val-431]
- `demo/test/extract/image-drop-zone.test.ts:77` expect(w.get("img").classes()).toContain("rounded-panel"); [origin/master, val-431]
- and 4 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (1 line):

- `demo/app/embed/EmbedCube.vue:442` border-radius: var(--radius-panel, 12px); [origin/master, kf662]

**fourier** (12 lines):

- `web/e2e/f-w13-radius.spec.ts:66` expect(panel.radius).toBe(await tokenPx(page, "--radius-panel")); [origin/master, f62g]
- `web/e2e/f-w14u-eq.spec.ts:250` /** The glass popover surface's corner ('.popover-content' → '--radius-panel'), resolved. */ [origin/master, f62g]
- `web/e2e/f-w14u-eq.spec.ts:254` d.style.borderRadius = "var(--radius-panel)"; [origin/master, f62g]
- `web/e2e/f-w14v-u4.spec.ts:285` probe.style.borderRadius = "var(--radius-panel)"; [origin/master, f62g]
- `web/src/components/equation/ConvergencePlot.vue:870` '--radius-panel' corner — instead of a second hand-rolled plate. */ [origin/master, f62g]
- `web/src/components/equation/ConvergencePlot.vue:873` border-radius: var(--radius-panel); [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:994` border-radius: var(--radius-panel); [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:1024` glass's popover canon: the '--radius-panel' corner of '.popover-content'. [origin/master, f62g]
- `web/src/components/equation/EquationView.vue:1029` border-radius: var(--radius-panel); [origin/master, f62g]
- `web/src/components/paper/PaperTocDrawer.vue:333` --radius-ctx: var(--radius-panel); [origin/master]
- and 2 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (2 lines):

- `src/deck/DeckSettings.vue:27` 'glass-floating rounded-panel border' (a frosted plate); this surface lays [npig]
- `src/deck/DeckSettings.vue:171` plate ('glass-floating rounded-panel border p-1'). */ [npig]

Built copies of glass, not readers: Home Assistant 7 files, value.js 2 files.

*Keys:* `--radius-panel`, `--radius-strip`.

**Reading.** `--radius-panel` or `rounded-panel` is read at atlas (`HoverCard.vue:1191`, `VizAppendixDock.vue:389`, a test), Home Assistant (`tiles/css/home.css:49`), value.js (about a dozen components and `foundation.css:453`), keyframes.js (with a fallback, `EmbedCube.vue:442`) and fourier (`ConvergencePlot.vue:873`, `EquationView.vue:994`, three e2e tests). Home Assistant sets `--radius-strip` (`styles/scale.css:123`).

**MIGRATION.** `--radius-panel`, `rounded-panel` and `--radius-strip` are removed. Read `--radius-card` for a plate, `--radius-button` for a panel inside one. atlas, Home Assistant, value.js, keyframes.js and fourier re-point each reader; Home Assistant deletes its `--radius-strip` line.

### Command's `open`, `defaultOpen` and `update:open` (Z-21)

**Definition on release/11.2.0.** `src/components/command/types.ts:9`, `:13`; defaults at `Command.vue:35-36`.

Glass readers on the tree, by file: src 1, tests 2. Code lines in `src` (comments left out):

- `src/components/command/CommandDialog.vue:102` <Command @update:open="emit('update:open', $event)"> (glass)


**fourier** (4 lines):

- `web/src/components/paper/search/PaperSearchModal.vue:92` <Command :open="search.isExpanded.value"> (imported from glass) [origin/master]
- `web/src/components/paper/search/PaperSearchModal.vue:93` <Command @update:open="setOpen"> (imported from glass) [origin/master]
- `web/src/components/paper/search/PaperSearchModal.vue:91` <Command :open="search.isExpanded.value"> (imported from glass) [f62g]
- `web/src/components/paper/search/PaperSearchModal.vue:92` <Command @update:open="setOpen"> (imported from glass) [f62g]

*Keys:* `Command-open`.

**Reading.** fourier binds both on Command (`web/src/components/paper/search/PaperSearchModal.vue:92-93`, `:91-92` at `f62g`).

**MIGRATION.** Removed: a Command is always rendered and its host (a Dialog or Popover) owns open. fourier moves `:open` and `@update:open` to the dialog that holds the Command.

### Sheet's `side` takes `start` and `end` (Z-21)

**Definition on release/11.2.0.** `src/components/sheet/SheetContent.vue:44` (`side`, default `"right"` at `:65`).

Glass readers on the tree, by file: demo 3, src 2, tests 4. Code lines in `src` (comments left out):

- `src/components/sheet/styles.css:5` <SheetContent side> (glass)
- `src/index.ts:305` <SheetContent side> (glass)


**atlas** (9 lines):

- `src/filter/ui/FilterPanel.vue:474` <SheetContent :side="isPhone ? 'bottom' : 'right'"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas]
- `src/interaction/EntityDetail.vue:765` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/o65-maps-atlas]
- `src/platform/provenance/DataViewerRoute.vue:361` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/interaction/EntityDetail.vue:455` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/o68-figs-atlas]
- `src/filter/ui/FilterPanel.vue:473` <SheetContent :side="isPhone ? 'bottom' : 'right'"> (imported from glass) [u/rc4-atlas]
- `src/interaction/EntityDetail.vue:456` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/rc4-atlas]
- `src/filter/ui/FilterPanel.vue:479` <SheetContent :side="isPhone ? 'bottom' : 'right'"> (imported from glass) [u/lv-atlas]
- `src/interaction/EntityDetail.vue:458` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/lv-atlas]
- `src/platform/provenance/DataViewerRoute.vue:358` <SheetContent :side="isBottom ? 'bottom' : 'right'"> (imported from glass) [u/lv-atlas]

**value.js** (2 lines):

- `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6` <SheetContent side="right"> (imported from glass) [origin/master, val-431]
- `demo/palettes/browser/dialog/VersionHistoryDrawer.vue:19` <SheetContent side> (imported from glass) [origin/master, val-431]

**keyframes.js** (3 lines):

- `demo/components/instrument/pane/ControlsPaneWrapper.css:29` <SheetContent side="bottom"> (not imported from glass in this file) [origin/master, kf662]
- `demo/components/instrument/pane/ControlsPaneWrapper.vue:5` <SheetContent side="bottom"> (imported from glass) [origin/master, kf662]
- `demo/components/instrument/pane/ControlsPaneWrapper.vue:253` <SheetContent :side="sheetSide"> (imported from glass) [origin/master, kf662]

**daraksha** (1 line):

- `src/palette/PickerDrawer.vue:95` <SheetContent :side="wide ? 'right' : 'bottom'"> (imported from glass) [origin/master, ship-1204]

**gaggle** (14 lines):

- `dashboard/proto/F0/App.vue:332` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/F1/App.vue:795` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/F5/App.vue:576` <SheetContent :side="narrow ? 'bottom' : 'right'"> (imported from glass) [site-r-w6]
- `dashboard/proto/F6/RecordSheet.vue:26` <SheetContent :side="wide ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/M/App.vue:960` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/kit/Lamp.vue:58` <SheetContent side="bottom"> (imported from glass) [site-r-w6]
- `dashboard/proto/R/page/Page.vue:1132` <SheetContent :side="narrow ? 'bottom' : 'right'"> (imported from glass) [site-r-w6]
- `dashboard/proto/kit/Lamp.vue:69` <SheetContent side="bottom"> (imported from glass) [site-r-w6]
- `dashboard/proto/kit/Specimen.vue:619` <SheetContent :side="wideSheet ? 'right' : 'bottom'"> (imported from glass) [site-r-w6]
- `dashboard/src/App.vue:108` <SheetContent :side="phone ? 'bottom' : 'right'"> (imported from glass) [site-r-w6]
- and 4 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**speedtest** (3 lines):

- `src/components/dashboard/DashboardMapControls.vue:11` <SheetContent side="bottom"> (imported from glass) [glass-10.1]
- `src/components/dashboard/DashboardMapControls.vue:39` <SheetContent side="bottom"> (imported from glass) [glass-10.1]
- `src/components/dashboard/ResultDetailSheet.vue:27` <SheetContent side="right"> (imported from glass) [glass-10.1]

**dns-analysis** (1 line):

- `frontend/src/App.vue:290` <SheetContent side="left"> (not imported from glass in this file) [origin/master]

*Keys:* `Sheet-side`.

**Reading.** `"right"` is passed at atlas (three sheets, in a ternary with `'bottom'`: `src/filter/ui/FilterPanel.vue:474`, `src/interaction/EntityDetail.vue:765` at `u/o65-maps-atlas` and `:455` at `u/o68-figs-atlas`, `src/platform/provenance/DataViewerRoute.vue:361`), value.js (`demo/palettes/browser/dialog/VersionHistoryDrawer.vue:6`), keyframes.js (`demo/components/instrument/pane/ControlsPaneWrapper.vue:252`, `:side="sheetSide"`, where `const sheetSide = computed(() => (isShortLayout.value ? "right" : "bottom"))` at `:672`, both refs; round 2's reader saw the bound name only), daraksha (`src/palette/PickerDrawer.vue:95`), gaggle (`dashboard/src/App.vue:108`, `dashboard/src/parts/ItemSheet.vue:87`, `dashboard/src/shell/FeedSheet.vue:26`, `dashboard/src/views/gaggle/SendsDrawer.vue:108`, and seven prototype sheets: `dashboard/proto/F0/App.vue:332`, `F1/App.vue:795`, `F5/App.vue:576`, `F6/RecordSheet.vue:26`, `M/App.vue:960`, `R/page/Page.vue:1132`, `kit/Specimen.vue:619`) and speedtest (`src/components/dashboard/ResultDetailSheet.vue:27`). atlas's two `<component :is>` dialogs and its appendix pane pass `side: 'bottom'` only, and Home Assistant's two `h()` sheets pass `"bottom"`; none changes. dns-analysis's `side="left"` is on a SheetContent it does not import from glass. The default also changes, from `right` to `end`, the same edge in left-to-right text.

**MIGRATION.** `side="left"` and `side="right"` become `side="start"` and `side="end"`; `top` and `bottom` are unchanged. atlas, value.js, keyframes.js (its computed's `"right"`), daraksha, gaggle and speedtest change each `'right'`.

## 7b. The placement's Z-20 and Z-21: each named wave's MIGRATION table, row by row

Round 1 took four rows of these waves (Chip's `mode`, `--radius-panel` and `--radius-strip`, Command's `open`, Sheet's `side`, all in section 7). Round 2 takes every row of every wave the two placement rows name (`RELEASE-TRAIN-PLACEMENT.md:125-126`): Z-21's W-E.2, W-E.6, W-E.7, W-E.8, W-E.9, W-F.5 and W-K.2, and Z-20's W-C.2, W-C.3, W-C.4, W-C.5, W-D.1, W-D.2, W-L.3, W-L.4, W-E.11 and W-A.5. The waves were written at 10.1.0, and several rows aimed at 11.0.0; each row below states whether the base already meets it (with the line) or it is still a 12.0.0 change. The rows already in section 7 are pointed to, not repeated.

### W-E.7: pads, gaps, one coarse type model (Z-21)

**Definition on release/11.2.0.** W-E.7's table (`W-E.7.md:123-132`), on the base:

- **Plates pad from their corner.** Pending: plates pad `--space-family`, 20 px and 12 px below 768 px (`src/styles/tokens/sizing.css:142`, `:354`); no `--pad-<role>` is declared.
- **Control text on a coarse pointer.** Met: the coarse arm sets `--control-text: max(var(--type-small), 1rem)` (`src/styles/tokens/light-dark.css:17-35`), so coarse control labels read 16 px, not the 1.5-times scale.
- **`--type-display-1`'s floor.** Pending: `clamp(1.618rem, …)` (`src/styles/typography/scale.css:122`), W-E.7 raises it to 2.058rem.
- **`--slider-touch-target` removed.** Pending: declared at `sizing.css:307`, read at `slider/styles.css:134`; the coarse hit area becomes the shared `::after` slop.
- **Menu rows.** Pending: `min-block-size: max(2rem, var(--touch-target, 2.75rem))` on every pointer (`_shared/menu/menu.css:12`); W-E.7 makes the box 32 px on a fine pointer with a 44 px hit area on a coarse one.
- **PagerDots' `windowFit` removed.** Pending: `PagerDots.vue:48`, read at `:141-142`; the dots always window to the seat.

Glass readers on the tree, by file: src 2, tests 2, demo 2. Code lines in `src` (comments left out):

- `src/components/slider/styles.css:134` var(--slider-touch-target, 2.75rem)
- `src/styles/tokens/sizing.css:307` --slider-touch-target: 2.75rem; /* 44px */


**Home Assistant** (10 lines):

- `frontend/scripts/codegen-scale.ts:73` property: "--slider-touch-target", [apx/home-away-r5, master, apx/ui-r16]
- `frontend/scripts/gates/library_reach_rows.ts:100` why: '${HOOK} (--slider-touch-target): a rail's touch region at the owner's 44 on a coarse pointer', [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/scale.css:64` --slider-touch-target: 24px; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/scale.css:169` --slider-touch-target: var(--touch-target); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r12/u8_reads.ts:182` // A slider's coarse floor is the library's own 24 ('--slider-touch-target'), filed [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r13/regions.ts:6` * root: on a coarse pointer the root is its touch region ('--slider-touch-target'), and its thumb [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/unit/r13/shell.test.ts:246` /\/\* The owner's 44 rule:[^*]*\*\/\n\.rail \{\n {4}--slider-touch-target: var\(--touch-target\);\n\}/ [apx/home-away-r5, master]
- `tests/frontend/unit/r13/shell.test.ts:251` "--slider-touch-target" [apx/home-away-r5, master]
- `tests/frontend/unit/r13/shell.test.ts:243` /\/\* The owner's 44 rule:[^*]*\*\/\n\.rail \{\n {4}--slider-touch-target: var\(--touch-target\);\n\}/ [apx/ui-r16]
- `tests/frontend/unit/r13/shell.test.ts:248` "--slider-touch-target" [apx/ui-r16]

**value.js** (12 lines):

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:349` * the picker's channels for its '--slider-touch-target' (theming glass [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:371` --slider-touch-target: 2.875rem; [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:372` margin-block: calc((var(--channel-rail-band) - var(--slider-touch-target)) / 2); [origin/master, val-431]
- `demo/styles/foundation.css:459` * that slider in its touch-target band ('--slider-touch-target', 1.5rem) only [origin/master, val-431]
- `demo/styles/foundation.css:478` /* THE SCALAR SLIDERS' TOUCH TARGET (glass's '--slider-touch-target', theming [origin/master, val-431]
- `demo/styles/foundation.css:489` --slider-touch-target: 2.75rem; [origin/master, val-431]
- `demo/styles/foundation.css:490` min-block-size: var(--slider-touch-target); [origin/master, val-431]
- `demo/styles/foundation.css:491` margin-block: calc((var(--scalar-slider-band) - var(--slider-touch-target)) / 2); [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:493` --slider-touch-target: 2.75rem; [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:494` min-block-size: var(--slider-touch-target); [origin/master, val-431]
- `demo/workbenches/generate/GenerateControls.vue:495` margin-block: calc((var(--slider-track-height) - var(--slider-touch-target)) / 2); [origin/master, val-431]
- `e2e/smoke/mobile/channel-console.spec.ts:48` * '--slider-touch-target', 2.875rem), the targets of two neighbouring rails [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/styles/playback-idiom.css:152` --slider-touch-target: 2.75rem; [origin/master, kf662]

**fourier** (3 lines):

- `web/src/components/shared/FourierTimeline.vue:299` --slider-touch-target: 2.75rem; [origin/master, f62g]
- `web/src/components/visualization/AnimationControls.vue:679` --slider-touch-target: 2.75rem; [origin/master]
- `web/src/components/visualization/AnimationControls.vue:683` --slider-touch-target: 2.75rem; [f62g]

**daraksha** (1 line):

- `src/pages/PortraitsPage.vue:562` <PagerDots :window-fit="cramped ? 3 : narrow ? 5 : undefined"> (not imported from glass in this file) [origin/master, ship-1204]

Built copies of glass, not readers: Home Assistant 4 files, value.js 1 file.

*Keys:* `--slider-touch-target`, `PagerDots-windowFit`.

**Reading.** Site readers:

- `--slider-touch-target` is set by four sites: Home Assistant (`frontend/src/styles/scale.css:64`, `:169`, its codegen at `frontend/scripts/codegen-scale.ts:73`, a gate row and two tests), value.js (`demo/picker/controls/ComponentSliders/ComponentSliders.vue:371-372`, `demo/styles/foundation.css:489-491`, `demo/workbenches/generate/GenerateControls.vue:493-495`), keyframes.js (`demo/styles/playback-idiom.css:152`) and fourier (`web/src/components/shared/FourierTimeline.vue:299`, `web/src/components/visualization/AnimationControls.vue:683` at `f62g`, `:679` at `origin/master`). value.js also lays its rails out by it (`margin-block: calc((… - var(--slider-touch-target)) / 2)`).
- `windowFit` is bound by daraksha on glass's PagerDots, loaded by a dynamic import (`src/pages/PortraitsPage.vue:66`, the tag at `:556`, `:window-fit="cramped ? 3 : narrow ? 5 : undefined"` at `:562`, both refs).
- `--type-display-1` is read by atlas (`src/design/recipes/recipes.css:42`, `:105`; `src/design/tokens/type.css:78`; `src/editorial/DashboardEssay.vue:668`), value.js (`demo/picker/header.css:87`, `demo/shared/ui/PaneHeader.vue:143`) and gaggle (its report kit and prototypes), each of which grows below the old floor.
- `--space-family` is read by atlas, keyframes.js, fourier and daraksha for their own spacing; their plates' padding follows the wave's new pads.

**MIGRATION.** 

- A plate's padding is constant for its role and set from its corner (a Sheet pads 20 px at 390, a toast 12 px). Sites read their plates on the release candidate.
- `--type-display-1` floors at 2.058rem. atlas, value.js and gaggle read their display-1 headings at phone widths on the release candidate.
- `--slider-touch-target` is removed; a slider's coarse hit area is the shared hit slop. Home Assistant deletes `scale.css:64` and `:169` (with its codegen line, gate row and tests); value.js deletes its three blocks and lays its rails out from the slider's own height; keyframes.js deletes `playback-idiom.css:152`; fourier deletes `FourierTimeline.vue:299` and `AnimationControls.vue:683`.
- Menu rows are 32 px tall on a fine pointer, with a 44 px hit area on a coarse one. No site changes a line.
- `PagerDots` always windows its dots to the seat, and `windowFit` is removed; the accessible name carries the count. daraksha deletes `:window-fit` at `PortraitsPage.vue:562`.

### W-E.9: SegmentedTabs and LabeledField lay out by their own box (Z-21)

**Definition on release/11.2.0.** W-E.9's table (`W-E.9.md:81-86`), on the base:

- **SegmentedTabs.** Pending: `responsive` defaults to `false` (`src/components/tabs/SegmentedTabs.vue:41`; the prop at `types.ts:86`, `boolean | SegmentedTabsResponsive`), and a responsive strip folds to its Select below a viewport `breakpoint` (`types.ts:43-47`, default `"640px"`). W-E.9 makes `responsive` default to `true`, folds the strip when it does not fit its own box, and removes `breakpoint`. F-11 (11.4.0) already gains the fold by box (`RELEASE-TRAIN-PLACEMENT.md:115`); the default flip and the removal are 12.0.0's.
- **LabeledField's horizontal arm.** Pending: it stacks below a 36rem viewport (`labeled-field/LabeledField.vue:133-134`); W-E.9 stacks it below a 36rem field.

Glass readers on the tree: none.


**value.js** (1 line):

- `demo/workbenches/gradient/GradientVisualizer/GradientVisualizer.vue:303` <SegmentedTabs :responsive="{ ariaLabel: 'Gradient type', triggerClass: 'text-dropdown h-(--control-h-sm)' }"> (imported from glass) [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/components/EasingCatalogue/EasingCatalogue.vue:69` <SegmentedTabs :responsive="filterResponsive"> (imported from glass) [origin/master, kf662]

**speedtest** (6 lines):

- `src/layouts/AdminDashboardLayout.vue:21` <SegmentedTabs :responsive> (imported from glass) [glass-10.1]
- `src/layouts/AdminDashboardLayout.vue:45` <SegmentedTabs :responsive="true"> (imported from glass) [glass-10.1]
- `src/layouts/PublicDashboardLayout.vue:47` <SegmentedTabs :responsive> (imported from glass) [glass-10.1]
- `src/layouts/PublicDashboardLayout.vue:68` <SegmentedTabs :responsive="true"> (imported from glass) [glass-10.1]
- `src/views/AdminDataView.vue:9` <SegmentedTabs :responsive> (imported from glass) [glass-10.1]
- `src/views/AdminDataView.vue:18` <SegmentedTabs :responsive="{ desktopOptions: desktopTabs }"> (imported from glass) [glass-10.1]

*Keys:* `SegmentedTabs-tags` (lines matching `responsive|breakpoint`).

**Reading.** Every SegmentedTabs mount at each site's newest ref (`readings/tags-SegmentedTabs.tsv`):

- **Sets `breakpoint`:** keyframes.js, `demo/components/EasingCatalogue/EasingCatalogue.vue:301-302` (`breakpoint: filterIsStrip.value ? STRIP_MIN_WIDTH : NEVER`, bound at `:69`).
- **Sets `responsive` already:** value.js (`demo/workbenches/gradient/GradientVisualizer/GradientVisualizer.vue:298`), keyframes.js (above), speedtest (`src/layouts/AdminDashboardLayout.vue:43`, `src/layouts/PublicDashboardLayout.vue:66`, `src/views/AdminDataView.vue:14`).
- **Takes the new default:** atlas (`YearScrubber.vue:213`), the sci dashboards (five filter bars), Home Assistant (`schedule/figure.ts:267`, through `h()`), value.js (two), fourier (two), the tracker (five) and speedtest (three). Each of these strips will fold to a Select wherever it does not fit its box, a narrow card or a filter column at any window width.

**LabeledField's horizontal arm** reaches every field that passes `layout` through LabeledInput, LabeledSwitch or LabeledSlider (`LabeledSwitch.vue:39` and the other two forward it). Round 2 read LabeledField's own tag only. Round 3's mount reader (`readings/r3-props.tsv`, row `layout`) finds two sites: fourier's export dialog sets `layout="horizontal"` on six `LabeledSwitch` rows (`web/src/components/visualization/ExportModal.vue:107-112`, both refs), so inside the dialog those rows stack whenever the dialog is under 36rem, not only on a window under 36rem; and Home Assistant's witness board renders `LabeledSwitch` at both layouts (`tests/frontend/e2e/witness/r13/board/scenes.ts:25`, `:65`, all three refs).

**MIGRATION.** `SegmentedTabs` folds to its Select whenever the strip does not fit its own box, by default; its `responsive` option's `breakpoint` is removed. A strip that must never fold sets `:responsive="false"`. keyframes.js deletes `breakpoint` from `EasingCatalogue.vue:302`; the sites that take the new default read their strips on the release candidate. A horizontal `LabeledField`, and a LabeledInput, LabeledSwitch or LabeledSlider passed `layout="horizontal"`, stacks when the field, not the window, is under 36rem. No site changes a line; fourier reads its export dialog's six rows (`ExportModal.vue:107-112`) and Home Assistant its witness board's horizontal card on the release candidate.

### W-K.2: the Command as a non-modal listbox (Z-21)

**Definition on release/11.2.0.** W-K.2's table (`W-K.2.md:76-84`), on the base:

- **Command's `open`, `defaultOpen`, `update:open`.** Section 7.
- **CommandList's four dismissal emits.** Pending: `escapeKeyDown`, `pointerDownOutside`, `focusOutside`, `interactOutside` are re-emitted from reka's content (`src/components/command/CommandList.vue:50-53`).
- **CommandDialog's second `update:open`.** Pending: the Dialog's (`CommandDialog.vue:70`) and the inner Command's (`:102`) both reach the consumer.
- **An inline Command hides the rest of the page from assistive technology.** Behaviour; the wave makes it hide nothing.
- **An anchored combobox from Command's popper content.** Met: CommandList passes reka no `position` (`CommandList.vue:41-56`), so the popper form is not offered; the composition is a Popover around a Command.

Glass readers on the tree, by file: demo 1, tests 2. No code line in `src` outside comments.


**atlas** (4 lines):

- `src/platform/chrome/dock/components/DockSearchPalette.vue:45` <CommandDialog :open="open"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockSearchPalette.vue:45` <CommandDialog @update:open="emit('update:open', $event)"> (imported from glass) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockSearchPalette.vue:46` <CommandDialog :open="open"> (imported from glass) [u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearchPalette.vue:46` <CommandDialog @update:open="emit('update:open', $event)"> (imported from glass) [u/lv-atlas]

**sci dashboards** (1 line):

- `tests/unit/u-dp1-sci-a.spec.ts:91` <CommandList @value-commit> (not imported from glass in this file) [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]

**daraksha** (2 lines):

- `src/scripture/Contents.vue:61` <CommandDialog v-model:open="open"> (imported from glass) [origin/master, ship-1204]
- `src/scripture/Contents.vue:61` <CommandDialog @update:model-value="(v: unknown) => emit('pick', v)"> (imported from glass) [origin/master, ship-1204]

*Keys:* `Command-tags` (lines matching `@|v-model|:open|escape|outside`).

**Reading.** No site binds any of the four CommandList emits. Two sites listen to CommandDialog's `update:open`: atlas (`src/platform/chrome/dock/components/DockSearchPalette.vue:45`, re-emitting it) and daraksha (`src/scripture/Contents.vue:61`, `v-model:open`); each receives one event per change instead of two, which neither counts. The inline Commands (the sci dashboards' `EcfSearchSelect.vue:48` and `SciFilter.vue:150`, speedtest's `AddressAutocomplete.vue:68`) stop hiding the page from assistive technology. The sci dashboards' test file `tests/unit/u-dp1-sci-a.spec.ts:53-58` is matched by the parser inside a string; it is not a mount.

**MIGRATION.** `CommandList` no longer emits `escapeKeyDown`, `pointerDownOutside`, `focusOutside` or `interactOutside`: the list is not a dismissable layer, and the Dialog or Popover around it emits its own. `CommandDialog` emits one `update:open`, the Dialog's. An inline `Command` no longer hides the rest of the page from assistive technology. No site changes a line.

### W-E.6: Chip's composites, its remove and the class merge (Z-21)

**Definition on release/11.2.0.** W-E.6's table (`W-E.6.md:97-107`), on the base:

- **`mode` becomes booleans; `ChipMode` removed.** Section 7.
- **`data-mode` on the chip root becomes `data-selectable`, `data-removable`, `data-action`.** Pending, with `mode`.
- **`@remove` fires after the leave transition.** Pending: it fires on the click (`src/components/chip/Chip.vue:137`).
- **The class merge.** Pending: `cn("px-2 p-4")` returns `"px-2 p-4"` on the base (`src/components/_shared/class-names.ts`, run under `guarded --light`); W-E.6 makes a later shorthand override an earlier longhand (`"p-4"`).
- **`--glass-fill-tinted` leaves `:root`.** Pending: declared at `src/styles/tokens/glass.css:203`; W-E.6 declares it on `.glass-atom[data-surface="glass"]` and `.glass-chip`, its two readers (`glass/glass-atom.css:83-84`, `glass/glass-chip.css:14-15`).

W-E.6's note "no sibling repo imports `./chip`" does not hold: value.js, gaggle (`tranche-c`) and speedtest mount Chip (section 7).

Glass readers on the tree, by file: src 5, tests-visual 4, tests 1, demo 1. Code lines in `src` (comments left out), the first 6 of 13:

- `src/styles/glass/glass-chip.css:29` .glass-chip[data-mode="selectable"][data-state="on"] {
- `src/styles/glass/glass-chip.css:36` .glass-chip[data-mode="selectable"]::after {
- `src/styles/glass/glass-chip.css:90` .glass-chip[data-mode="removable"] {
- `src/styles/glass/glass-chip.css:94` .glass-chip[data-mode="removable"]::after {
- `src/styles/glass/glass-chip.css:121` .glass-chip[data-mode="selectable"][data-state="on"] {
- `src/components/chip/README.md:10` <Chip @remove="remove"> (glass)


**value.js** (2 lines):

- `demo/test/palettes/checkbox-contract.test.ts:40` const chip = [...document.body.querySelectorAll<HTMLElement>("button[data-mode=selectable]")].find( [origin/master, val-431]
- `demo/test/palettes/ss8-b10-browse.test.ts:217` const chips = [...document.body.querySelectorAll<HTMLElement>("button[data-mode=selectable]")].map( [origin/master, val-431]

Built copies of glass, not readers: Home Assistant 7 files, value.js 2 files.

*Keys:* `data-mode-chip`, `Chip-remove`, `--glass-fill-tinted`.

**Reading.** value.js's tests select chips by `button[data-mode=selectable]` (`demo/test/palettes/checkbox-contract.test.ts:40`, `demo/test/palettes/ss8-b10-browse.test.ts:217`). No site binds `@remove` on Chip, and no site reads `--glass-fill-tinted`. The class merge changes a site's result only where it passes a shorthand after a longhand of the same family to a glass component's `class`; the census cannot read that from the source, so it is read on the release candidate.

**MIGRATION.** 

- A chip root carries `data-selectable`, `data-removable` or `data-action` in place of `data-mode`; re-key CSS and test selectors. value.js changes its two tests.
- `Chip`'s `@remove` fires after the chip's leave transition, up to 0.15 s after the click. No site changes a line.
- In a glass component's `class`, a shorthand passed after a longhand of the same family (`px-2 p-4`) now overrides it. Sites read their components on the release candidate.
- `--glass-fill-tinted` is declared on the glass atom and the chip only; reading it elsewhere reads nothing. No site changes a line.

### W-E.2: a shared rung never overrides a component's geometry (Z-21)

**Definition on release/11.2.0.** W-E.2's table (`W-E.2.md:101-109`), on the base:

- **The rung classes set `position: relative` and a radius.** Pending: `.glass-wash` sets `position: relative` and `border-radius: var(--radius-ctx)` (`src/styles/glass/ladder.css:61-64`), and the other rungs follow it in `ladder.css`; W-E.2 has the rung set neither.
- **`contain: paint` on the content rungs.** Not 12.0.0's: the placement books it to 11.2.1 (row 229, surfaces-1121).
- **The universal reduced-motion carve.** Pending: under `prefers-reduced-motion: reduce` an `!important` block zeroes every animation (`src/styles/utilities/a11y-overrides.css:32`); W-E.2 replaces it with the reduced-motion token table.
- **`[data-control-target]`'s coarse sizes.** Pending: a coarse `min-block-size` and `min-inline-size` (`src/styles/utilities/responsive.css:5`); W-E.2 gives a coarse `::after` hit area instead.
- **`in-data-[state=open]` keys.** Met: no `src` line carries them on the base.

Glass readers on the tree, by file: demo 10, scripts 2, src 52, tests-visual 38, tests 11, vite.utility-emit.ts 1. Code lines in `src` (comments left out), the first 6 of 191:

- `src/components/_shared/class-names.ts:80` "glass-floating",
- `src/components/_shared/class-names.ts:81` "glass-overlay",
- `src/components/_shared/class-names.ts:82` "glass-quiet",
- `src/components/_shared/class-names.ts:83` "glass-resting",
- `src/components/_shared/class-names.ts:84` "glass-wash",
- `src/components/_shared/feedback/feedback-tone.css:7` nothing else, and spends that tone on the glyph and the ink over a neutral '.glass-quiet'


**atlas** (4 lines):

- `src/design/tokens/elevation.css:143` :is(.glass-floating, .glass-overlay):not([data-plate="firm"]) { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/browser/interaction/EntityDetail.browser.spec.ts:20` // The sheet's own position and detent size are glass's (R-INTERACT D-1: '.glass-floating' beat the [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `tests/unit/design/tokens/rc1-blur-register.spec.ts:43` const rule = block.match(/:is\(\.glass-floating, \.glass-overlay\):not\(\[data-plate="firm"\]\)\s*\{([^}]*)\}/); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/interaction/EntityDetail.browser.spec.ts:20` // The sheet's own position and detent size are glass's (R-INTERACT D-1: '.glass-floating' beat the [u/lv-atlas]

**Home Assistant** (6 lines):

- `tests/frontend/cards/glass-space/r11_material.component.ts:48` expect(device.classList.contains("glass-wash")).toBe(true); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/material.ts:7` * - each room plate is a static glass-ui tier ('glass-quiet' or 'glass-resting', sampling no [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/material.ts:8` * backdrop) and each device a static 'glass-wash', none blurring; [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/material.ts:100` element.classList.contains("glass-wash") && [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/material.ts:199` await swap("glass-quiet", "glass-resting"); [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r11/material.ts:202` await swap("glass-resting", "glass-quiet"); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (49 lines):

- `demo/palettes/browser/card/CurrentPaletteEditor.vue:75` <div v-if="isSwatchEditing(i)" class="edit-overlay glass-floating hidden lg:flex"> [origin/master, val-431]
- `demo/shell/PaneSlot.vue:450` // ('… > .glass-resting > *'), each class change restyled the whole card (a [origin/master, val-431]
- `demo/shell/PaneSlot.vue:484` const plate = el.classList.contains("glass-resting") ? el : el.querySelector(":scope > .glass-resting"); [origin/master, val-431]
- `demo/styles/animations.css:359` * children keyed on the root's enter classes, '… > .glass-resting > *'; [origin/master, val-431]
- `demo/styles/foundation.css:1090` .app-layout .glass-resting, [origin/master, val-431]
- `demo/styles/foundation.css:1108` * SFC-scoped rules ('.glass-resting[data-v-*]', specificity 0,2,0) without a [origin/master, val-431]
- and 43 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (5 lines):

- `demo/app/scene/scenes.ts:53` * background. The stage keeps its glass-card register (W11 [origin/master, kf662]
- `scripts/lib/demo-driver.mjs:121` subjectSelector: "[class*=glass-card], [class*=Target], [class*=rail]", [origin/master, kf662]
- `scripts/lib/demo-driver.mjs:127` // also catches the Target root and any glass-card. [origin/master, kf662]
- `scripts/lib/demo-driver.mjs:129` subjectSelector: ".stage-cell [data-surface], [class*=Target], [class*=glass-card]", [origin/master, kf662]
- `scripts/observe/demo/live-session.mjs:807` const sels = ["[data-surface='glass']", ".glass-specular-track", ".dock-icon-button", ".glass-card"]; [origin/master, kf662]

**fourier** (29 lines):

- `web/e2e/f-w14u-paper.spec.ts:86` test("UIA-F-61: the article is glass Card, the rail glass-quiet, one light source, one top line", async ({ page }) => { [origin/master, f62g]
- `web/e2e/f-w14u-paper.spec.ts:98` navQuiet: nav.classList.contains("glass-quiet"), [origin/master, f62g]
- `web/e2e/f-w14u-paper.spec.ts:154` // a glass-quiet chip pinned to the viewport corner, over the running text [origin/master, f62g]
- `web/e2e/f-w14u-paper.spec.ts:167` plate: el.classList.contains("glass-quiet"), [origin/master, f62g]
- `web/e2e/f-w14v-pd.spec.ts:15` * timeline caret, which is its own 'glass-floating' surface shown only while [origin/master, f62g]
- `web/e2e/f-w14v-u4.spec.ts:292` floating: plate.classList.contains("glass-floating"), [origin/master, f62g]
- and 23 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**gaggle** (1 line):

- `dashboard/src/views/GaggleView.vue:71` <div class="cross glass-quiet" role="table" aria-label="Our tier against Gaggle's outcome"> [tranche-c]

**slides** (64 lines):

- `src/deck/DeckSettings.vue:27` 'glass-floating rounded-panel border' (a frosted plate); this surface lays [npig]
- `src/deck/DeckSettings.vue:140` class="deck-settings__lock glass-quiet" [npig]
- `src/deck/DeckSettings.vue:171` plate ('glass-floating rounded-panel border p-1'). */ [npig]
- `src/decks/_parked/til-briefing/components/PresenterCard.vue:20` <div class="presenter glass-resting" :data-variant="variant"> [npig]
- `src/decks/_parked/til-briefing/components/PresenterCard.vue:31` /* ── shared presenter card · red left-spine glass-resting block ───────────── */ [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:69` <div class="cta__lede glass-wash"> [npig]
- and 58 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**speedtest** (112 lines):

- `src/components/dashboard/DashboardMap.vue:40` Lifted out of the post-fetch '.glass-wash' toast that A6 [glass-10.1]
- `src/components/dashboard/DashboardMap.vue:67` class="pointer-events-none absolute inset-0 z-content flex items-center justify-center glass-floating" [glass-10.1]
- `src/components/dashboard/MapEmptyHint.vue:7` empty-data toast ('.glass-wash', 11448 px²) — a SEPARATE surface [glass-10.1]
- `src/components/dashboard/SubnetAddDialog.vue:26` <div v-if="newSubnet.prefix" class="glass-wash rounded-lg px-3 py-2 font-mono text-small"> [glass-10.1]
- `src/components/dashboard/charts/DistributionChart.vue:24` class="glass-floating absolute right-3 top-3 hidden rounded-lg px-3 py-2 text-small sm:block" [glass-10.1]
- `src/components/dashboard/composables/maplibre/composable.ts:113` * post-fetch empty-data toast ('.glass-wash', 11448 px²) — a [glass-10.1]
- and 106 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**dns-analysis** (21 lines):

- `frontend/src/components/analytics/InstitutionComparisonTable.vue:148` <Card class="glass-card cartoon-shadow-sm rounded-2xl overflow-hidden"> [origin/master]
- `frontend/src/components/dashboard/DashboardActivityList.vue:127` <Card class="overflow-hidden cartoon-shadow-sm glass-card"> [origin/master]
- `frontend/src/components/dashboard/DashboardCharts.vue:157` class="overflow-hidden cartoon-shadow-sm glass-card" [origin/master]
- `frontend/src/components/dashboard/DashboardCharts.vue:207` <Card v-else class="flex items-center justify-center overflow-hidden cartoon-shadow-sm glass-card"> [origin/master]
- `frontend/src/components/layout/PageCard.vue:6` <Card variant="page" class="min-w-0 w-full glass-card"> [origin/master]
- `frontend/src/components/reports/MobileReportToc.vue:33` class="glass-card cartoon-shadow-sm rounded-full px-4 py-2 flex items-center gap-2 w-full text-left" [origin/master]
- and 15 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 10 files, value.js 2 files.

*Keys:* `rung-classes`.

**Reading.** Sites put the rung classes on their own elements at their newest refs: speedtest 112 lines, slides 64, value.js 49, fourier 27 (most in e2e), keyframes.js 5, atlas 3, Home Assistant 6 (tests), dns-analysis 21 (its own, not glass's). The census cannot tell which of those elements hold an absolutely positioned child that relies on the rung for its containing block, or set no radius of their own; each site reads them on the release candidate. The carve's change reaches every site animation that reads no motion token: today the library zeroes it under reduced motion, and from 12.0.0 it follows its own `@media (prefers-reduced-motion)` rule.

**`[data-control-target]`.** Glass writes the attribute on its own controls: Button (`button/Button.vue:170`), SelectTrigger (`select/SelectTrigger.vue:57`), SegmentedTabs (`tabs/SegmentedTabs.vue:170`), Timeline (`timeline/Timeline.vue:338`), ExpandableContainer's toggle (`expandable-container/ExpandableContainer.vue:33`) and SortableList's handle (`sortable-list/SortableHandle.vue:29`). On a coarse pointer each box takes a `min-block-size` and `min-inline-size` of `--touch-target` today (`utilities/responsive.css:4-8`); from 12.0.0 it keeps its rung's size, and a centred `::after` of `max(100%, var(--touch-target))` in each axis takes the touch (`W-E.2.md:65`, `:108`). A control sized by the `--control-h-*` tokens stays at least 44 px on a coarse pointer, since those tokens rise there; a box its tokens leave under 44 px now paints at that size. No site writes the attribute. Two sites name the rule, all in comments, at every ref (`git grep` over each ref's code, `node_modules`, `dist/`, `www/glass/` and `bench/` left out): fourier lays out by it twice, keyframes.js once.

- fourier's `web/src/components/shared/NotFoundCard.vue:114` explains a bleed taken from the 44 px coarse box: `--text-link-box` is `--control-h-sm`, set to `var(--touch-target, 2.75rem)` under `@media (pointer: coarse)` (`:126-130`), and the link's negative block margins take half the box's slack (`:120`, `:131-134`). The size tokens rise on a coarse pointer by themselves (`--control-floor` lifts to `--touch-target` and `--ui-scale` to 1.5, `tokens/light-dark.css:17-20`), so what the link's box measures there once the attribute stops sizing it is the candidate's to show; fourier reads `:126-130` on it.
- keyframes.js's `demo/components/CopyButton/CopyButton.vue:6` takes its icon-only copy control's coarse floor from the Button, read on the candidate.

value.js's coarse smoke spec asserts boxes of at least 24 px (`e2e/smoke/mobile/a11y-control-targets.spec.ts:316-342`), which the rung sizes keep. Every site reads its touch layouts on the release candidate.

**MIGRATION.** 

- The glass rung classes (`.glass-wash`, `.glass-quiet`, `.glass-resting`, `.glass-floating`, `.glass-overlay`, `.glass-card`) no longer set `position: relative` or a corner. An element of yours that relied on them adds `position: relative` (and its radius) itself. speedtest, slides, value.js, fourier, keyframes.js and atlas read their rung elements on the release candidate.
- Under reduced motion the library no longer zeroes animations it does not own; an animation of yours that reads no motion token follows your own `@media (prefers-reduced-motion)` rule.
- On a coarse pointer the library's controls keep their own size, and their 44 px target is a hit area around them. fourier reads `NotFoundCard.vue:126-130` and its Like button (`GalleryCardModal.vue:269`), keyframes.js its copy control, and every site its touch layouts, on the release candidate.

### W-E.8: `--radius-xl` (Z-21)

**Definition on release/11.2.0.** W-E.8's table (`W-E.8.md:80-86`): `--radius-panel`, `rounded-panel` and `--radius-strip` are section 7; the third row stops the library declaring `--radius-xl: 12px` (`src/styles/theme/radius.css:119` on the base, pending), so `rounded-xl` paints Tailwind's 0.75rem, the same 12 px.

Glass readers on the tree, by file: demo 1, src 5, tests 2. Code lines in `src` (comments left out):

- `src/components/dock/styles/shell.css:452` drifting on '--radius-xl' — the off-series 12 the proportion settlement
- `src/styles/glass/squircle.css:31` sits AT or ABOVE the ~--radius-xl threshold where the superellipse READS — the
- `src/styles/theme/radius.css:119` --radius-xl: 12px;
- `src/styles/theme/radius.css:139` --radius-panel: var(--radius-xl);
- `src/styles/theme/radius.css:249` ~--radius-xl/12px and up). The SQUIRCLE set = bigdock, sheet, panel
- `src/styles/tokens/manifest.ts:35` "--radius", "--radius-sm", "--radius-xl", "--radius-2xl",


**atlas** (1 line):

- `src/design/tokens/radius.css:4` semantic scale ('--radius-sm 4 · --radius-md 6 · --radius-xl 12 · --radius-2xl 16 · --radius-3xl [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**value.js** (2 lines):

- `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:298` border-radius: var(--radius-xl); [origin/master, val-431]
- `demo/picker/debug/PointerDebugOverlay.vue:174` /* UIA-V-460: the panel role token (was the raw --radius-xl scale step). */ [origin/master, val-431]

**daraksha** (9 lines):

- `e2e/rounding.spec.ts:8` * glass's panel corner, '--radius-xl' at the frame's scale (12 px at the desk, 9 on a phone), and every [origin/master, ship-1204]
- `e2e/rounding.spec.ts:38` /** Every framed plate on view, its corners as the engine computes them, beside glass's --radius-xl (read in the plate). */ [origin/master, ship-1204]
- `e2e/rounding.spec.ts:45` probe.style.cssText = "position:absolute;visibility:hidden;border-top-left-radius:var(--radius-xl)"; [origin/master, ship-1204]
- `e2e/rounding.spec.ts:86` expect(f.xl, '${at}: glass's --radius-xl').toBeGreaterThan(0); [origin/master, ship-1204]
- `e2e/veil-round.spec.ts:77` const xl = await token(page, ready, "--radius-xl"); [origin/master, ship-1204]
- `src/pages/ColourPage.vue:377` border-radius: var(--radius-xl, 1rem); [origin/master, ship-1204]
- `src/palette/GradientBar.vue:238` border-radius: var(--radius-xl, 1rem); [origin/master, ship-1204]
- `src/portraits/frames.css:26` --radius-xl: var(--radius-card, 1rem); [origin/master, ship-1204]
- `src/styles/frame.css:78` --frame-r: var(--frame-radius, calc(var(--frame-w) + var(--radius-xl, 0.75rem) * var(--frame-k))); [origin/master, ship-1204]

**slides** (16 lines):

- `src/decks/_parked/til-briefing/components/PresenterCard.vue:34` border-radius: var(--radius-xl); [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:158` border-radius: var(--radius-xl); [npig]
- `src/decks/_parked/til-briefing/slides/SlideCloser.vue:241` border-radius: var(--radius-xl); [npig]
- `src/decks/_parked/til-briefing/slides/SlideIntro.vue:173` border-radius: var(--radius-xl); [npig]
- `src/decks/_parked/til-briefing/slides/SlideIntro.vue:221` border-radius: var(--radius-xl); [npig]
- `src/decks/_parked/til-briefing/slides/SlideXray.vue:200` border-radius: var(--radius-xl); [npig]
- `src/decks/feedback-coder/slides/Slide01.vue:192` border-radius: var(--radius-xl); [npig]
- `src/decks/feedback-coder/slides/Slide02.vue:173` /* feature card → the softer corner (deck radius rhythm: big idea = --radius-xl) */ [npig]
- `src/decks/feedback-coder/slides/Slide02.vue:174` border-radius: var(--radius-xl); [npig]
- `src/decks/feedback-coder/slides/Slide03.vue:278` border-radius: var(--radius-xl); [npig]
- and 6 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**dns-analysis** (1 line):

- `frontend/src/styles/style.scss:73` --radius-xl: calc(var(--radius) * 2); [origin/master]

Built copies of glass, not readers: Home Assistant 4 files, value.js 3 files.

*Keys:* `--radius-xl`.

**Reading.** Readers of `var(--radius-xl)`: value.js (`demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:298`), daraksha (`src/pages/ColourPage.vue:377` and `src/palette/GradientBar.vue:238`, each with a 1rem fallback; its two e2e probes read glass's value, `e2e/rounding.spec.ts:45`, `:86` and `e2e/veil-round.spec.ts:77`), and slides, which declares its own (`src/styles/deck.css:91`, 1.125rem) and reads it in thirteen places. daraksha also sets its own inside its frames (`src/portraits/frames.css:26`). Where Tailwind's theme supplies `--radius-xl` the value is unchanged; a sheet that reads `var(--radius-xl)` where Tailwind emits no such variable reads its fallback or nothing.

**MIGRATION.** The library no longer declares `--radius-xl`; `rounded-xl` is Tailwind's 0.75rem, unchanged in value. value.js reads `SpectrumCanvas.vue:298` on the release candidate, and daraksha its two e2e probes; slides keeps its own.

### W-F.5: direction and writing mode (Z-21)

**Definition on release/11.2.0.** W-F.5's table (`W-F.5.md:81-90`), on the base:

- **Sheet `side` takes `start` and `end`.** Section 7.
- **A reka root writes `dir="ltr"` by default.** Pending: glass mounts reka's parts with no direction of its own, so reka's default `ltr` holds; W-F.5 has the root take the page's resolved direction.
- **`normalizeHorizontalScrollLeft`.** Not a public name: it is exported from `useFadingScroll.ts:53` but from no package entry (`readings/surface.tsv`), so its replacement by `readInlineOffset` and `writeInlineOffset` needs no row.
- **The carousel's snap axis.** Pending: `.carousel-strip` snaps on `x` (`src/components/carousel/styles.css:23`); W-F.5 snaps on `inline`.

Glass readers on the tree, by file: src 3, tests-visual 8, tests 4. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/skeleton/Skeleton.vue:185` flips to the right edge under 'dir="rtl"' while the travel does not, and the
- `src/components/carousel/CarouselContent.vue:66` :class="cn('carousel-strip', props.class)"
- `src/components/carousel/styles.css:14` .carousel-strip {
- `src/components/carousel/styles.css:26` .carousel-strip::-webkit-scrollbar {
- `src/components/carousel/styles.css:29` .carousel-strip[data-orientation="vertical"] {
- `src/components/carousel/styles.css:46` .carousel-strip[data-projection="travel"] .carousel-item[data-state="prev"],


**atlas** (2 lines):

- `src/editorial/AnimatedRule.vue:165` [dir="rtl"] .animated-rule__seam { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/charts/frame/ChartDrawMask.vue:54` .chart-draw-mask[data-draw-dir="rtl"] { [u/lv-atlas]

**sci dashboards** (1 line):

- `dashboards/styles.css:15` [dir="rtl"] [data-entrance-bar] { [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]

**value.js** (7 lines):

- `demo/app/index.html:6` 'dir' seam so 'dir="rtl"' flips the whole document and the grid/flex layout [origin/master, val-431]
- `demo/picker/controls/SpectrumCanvas/SpectrumCanvas.vue:444` start would sit it on the right edge under dir="rtl" and the transform would [origin/master, val-431]
- `e2e/smoke/a11y-web-modality.spec.ts:11` * (was absent — 'lang' present, 'dir' not) and 'dir="rtl"' flips the [origin/master, val-431]
- `e2e/visual/capture.ts:775` * Apply 'dir="rtl"' POST-load. [origin/master, val-431]
- `e2e/visual/modality.visual.spec.ts:42` * The other four are REAL in this cell: 'reducedMotion' and 'dir="rtl"' are the [origin/master, val-431]
- `e2e/visual/modality.visual.spec.ts:145` note: 'dir="rtl" applied POST-load (MT-F022) — witnesses R54/R-21 physical-inset pins', [origin/master, val-431]
- and 1 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**daraksha** (28 lines):

- `src/pages/NamePage.vue:45` <h1 class="sr-only" :lang="name.lang" dir="rtl">{{ name.ar }}</h1> [origin/master, ship-1204]
- `src/pages/ScripturePage.vue:1528` dir="rtl" [origin/master]
- `src/pages/ScripturePage.vue:1536` <p class="focus-marker" dir="rtl" lang="ar" aria-hidden="true">{{ marker(focusA) }}</p> [origin/master]
- `src/pages/ScripturePage.vue:1573` <p v-if="openingTokens && f.i === 0" class="basmala leaf" dir="rtl" lang="ar" data-testid="basmala"> [origin/master]
- `src/pages/ScripturePage.vue:1582` <p v-if="u[0] === 'page'" class="folio-text page leaf" dir="rtl" lang="ar"> [origin/master]
- `src/pages/ScripturePage.vue:1595` <div class="row-ar leaf" dir="rtl" lang="ar"> [origin/master]
- and 22 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**invitation and tracker** (20 lines):

- `design/mock/index.html:155` <h1 class="sr-only"><span lang="ur" dir="rtl">درخشاں</span> and <span lang="hi" dir="ltr">माइक</span></h1> [text-1205, refine, master]
- `scripts/check-public.mjs:157` if (!/<span lang="ur" dir="rtl">درخشاں<\/span>/.test(html)) fail("index.html: her name without lang/dir"); [text-1205, refine]
- `src/pages/Menu.vue:133` dir="rtl" [text-1205]
- `src/pages/Menu.vue:158` dir="rtl" [text-1205]
- `src/pages/Menu.vue:175` <b>Halal</b> (<span class="menu-word-ar" lang="ar" dir="rtl">{{ WORD.halal }}</span>, “permitted”). Food a Muslim may eat. For meat it [text-1205]
- `src/pages/Menu.vue:204` <span class="menu-note-ar" lang="ar" dir="rtl">{{ shown.ar }}</span> [text-1205]
- and 14 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `dir-rtl`, `carousel-strip`.

**Reading.** Two sites put right-to-left text inside left-to-right pages: daraksha (Arabic throughout its scripture and names pages, `src/scripture/HeadDock.vue:111`, `src/scripture/Contents.vue:67`, `:72` and more) and the invitation (`src/pages/Menu.vue:143`, `:168`, `src/parts/Card.vue:44`). A glass part inside such an island would mirror once reka takes the resolved direction. daraksha already pins its two docks that hold Arabic to `dir="ltr"` (`HeadDock.vue:86`, `PhraseTray.vue:235`). No site overrides `.carousel-strip`'s snap.

**MIGRATION.** 

- Glass's reka-based parts take the page's direction where they are mounted; to keep a part left-to-right inside a right-to-left island, set `dir="ltr"` on a wrapper. daraksha and the invitation read their glass parts inside Arabic and Urdu text on the release candidate.
- `.carousel-strip` snaps on the inline axis; an override of your own on `x` restates it on `inline`. No site changes a line.

### W-C.4: every token declared once and read (Z-20)

**Definition on release/11.2.0.** W-C.4's table (`W-C.4.md:88-99`), on the base:

- **`--radius`.** Section 7.
- **`--radius-lg` overridden.** Pending: `--radius-lg: var(--radius)` (`src/styles/theme/radius.css:137`), so `rounded-lg` paints 10 px; W-C.4 returns it to Tailwind's 0.5rem.
- **The shadow scale overridden.** Pending: `--shadow-sm` to `--shadow-2xl` (`src/styles/tokens/shadow.css:22-26`) mix `--shadow-color`; W-C.4 returns them to Tailwind's. Glass's own role tokens read one of them: `--shadow-card: var(--shadow-md)` (`shadow.css:30`), so the lane re-declares that role with its own value or it changes too.
- **`--control-pill-h` becomes `--control-h-md`.** Pending: a knob with no declaration, read with the size tokens as fallbacks (`glass/control-surfaces.css:41`, `utilities/components.css:33`); `--control-h-md` is declared at `tokens/sizing.css:28`.
- **`controlSizeClass()`.** Met (section 7).
- **The dead classes.** Pending: W-C.4 deletes 49 class selectors it found unemitted (`W-C.4.md:38`) and writes a row for each one a document names. The nine it names all still exist on the base: `.popover-content` (`utilities/base.css:74`), `.ios` (`utilities/base-misc.css:33`), `.input-pill` (`glass/control-surfaces.css:25`), `.glass-top-layer` (`animations.css:290`), `.gold-shimmer` (`utilities/base-misc.css:212`), `.hover-lift` and its sizes (`utilities/components.css:76`), `.liquid-stage` (`tokens/scheme-motion.css:204`), `.motion-calm` (`:245`), `.preserve-3d` (`utilities/base-misc.css:28`).

Glass readers on the tree, by file: src 26, tests-visual 10, demo 3, tests 7. Code lines in `src` (comments left out), the first 6 of 66:

- `src/styles/glass/control-surfaces.css:41` height: var(--control-pill-h, var(--control-h-md));
- `src/styles/utilities/components.css:33` height: var(--control-pill-h, var(--control-h-sm));
- `src/components/dock/styles/run.css:785` --dock-cap-cut: var(--radius-lg);
- `src/styles/theme/radius.css:29` never shadcn's rounded-lg
- `src/styles/utilities/base.css:203` border-radius: var(--radius-lg);
- `src/components/avatar/styles.css:80` box-shadow: var(--glass-material-rim), var(--shadow-sm);


**atlas** (2 lines):

- `src/design/recipes/recipes.css:212` The legacy 'surface-floating' (rounded-lg · bg/85 · shadow-xl) and 'surface-frosted' [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/shell/SiteShell.vue:147` class="skip-link sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:rounded-md focus:bg-background focus:px-3 focus:py-2 focus:shado [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**Home Assistant** (2 lines):

- `frontend/src/tiles/css/slide.css:188` --glass-shadow-capsule: var(--shadow-sm); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:183` --shadow-md: 0 1px 3px color-mix(in oklab, var(--foreground) 18%, transparent); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (10 lines):

- `e2e/smoke/a11y-control-targets.spec.ts:275` * search.js --control-pill-h: var(--control-h-{sm,lg}) [origin/master, val-431]
- `e2e/smoke/a11y-control-targets.spec.ts:293` "--control-pill-h", [origin/master, val-431]
- `e2e/smoke/mobile/a11y-control-targets.spec.ts:257` "--control-pill-h", [origin/master, val-431]
- `demo/palettes/browser/card/CurrentPaletteEditor.vue:342` border-radius: var(--radius-lg); [origin/master, val-431]
- `demo/palettes/browser/search/MiniColorPicker.vue:10` class="sv-canvas relative w-full h-28 rounded-lg cursor-crosshair overflow-hidden border border-border" [origin/master, val-431]
- `demo/workbenches/gradient/GradientVisualizer/GradientCodeEditor.vue:120` class="code-editor hljs text-mono-small leading-relaxed p-3 rounded-lg border min-h-[5rem] whitespace-pre-wrap wrap-break-word outline-none focus-visi [origin/master, val-431]
- `demo/app/embed/EmbedPicker.vue:113` --shadow-card: var(--shadow-sm); [origin/master, val-431]
- `demo/styles/focus-ring.css:30` * var(--shadow-sm); [origin/master, val-431]
- `e2e/smoke/c40-popups-are-glass.spec.ts:118` read["Filters popover"] = await material(page, '[data-slot="popover-content"]'); [origin/master, val-431]
- `e2e/smoke/c40-popups-are-glass.spec.ts:127` read["Generate swatch popover"] = await material(page, '[data-slot="popover-content"]'); [origin/master, val-431]

**keyframes.js** (27 lines):

- `demo/app/dock/menu/MbabbMenu.vue:54` the radius, so the hand-repeated 'flex items-center rounded-lg' [origin/master, kf662]
- `demo/app/dock/menu/MbabbMenu.vue:56` 'rounded-lg' now differs from nothing). [origin/master, kf662]
- `demo/components/instrument/keyframes/CSSCodeEditor.vue:8` by construction; the off-ladder 'rounded-lg' — the demo's one [origin/master, kf662]
- `demo/scenes/cube/CubeTarget.vue:96` 'rounded-lg', [origin/master, kf662]
- `demo/scenes/square/SquareScene.css:218` border-radius: var(--radius-lg); [origin/master, kf662]
- `demo/components/instrument/timeline/composables/useFadeThrough.ts:25` const in3d = (el: Element \| null): boolean => !!el && getComputedStyle(el).transformStyle === "preserve-3d"; [origin/master, kf662]
- `demo/scenes/cube/CubeAxisLines.vue:47` // a cure — the strokes must sit in '.graph''s own 3D context (preserve-3d, [origin/master, kf662]
- `demo/scenes/cube/CubeAxisLines.vue:49` // preserve-3d would flatten every stroke's 3D transform. [origin/master, kf662]
- `demo/scenes/cube/CubeMini.vue:96` transform-style: preserve-3d; [origin/master, kf662]
- `demo/scenes/cube/CubeMini.vue:101` transform-style: preserve-3d; [origin/master, kf662]
- and 17 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**fourier** (19 lines):

- `web/e2e/f-w14-residuals.spec.ts:68` probe.style.borderRadius = "var(--radius-lg)"; [origin/master, f62g]
- `web/e2e/f-w14u-gallery.spec.ts:381` test("no consumer h-8 / rounded-lg / border override; the drawer is glass's plate", async ({ page }) => { [origin/master, f62g]
- `web/src/components/gallery/GalleryAdminBanner.vue:98` 10 px box ('rounded-lg') holding 16 px Metric cells, so the nested [origin/master, f62g]
- `web/src/components/paper/PaperTocBar.vue:436` border-radius: var(--radius-lg); [origin/master]
- `web/src/components/paper/PaperTocTree.vue:190` border-radius: var(--radius-lg); [origin/master]
- `web/src/components/paper/PaperTocTree.vue:204` border-radius: var(--radius-lg); [origin/master]
- `web/src/components/paper/PaperWindowSection.vue:113` class="max-w-full rounded-lg" [origin/master, f62g]
- `web/src/components/paper/PaperTocBar.vue:453` border-radius: var(--radius-lg); [f62g]
- `web/src/components/paper/PaperTocTree.vue:193` border-radius: var(--radius-lg); [f62g]
- `web/src/components/paper/PaperTocTree.vue:207` border-radius: var(--radius-lg); [f62g]
- and 9 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**daraksha** (20 lines):

- `src/styles.css:28` --shadow-dock-override: var(--shadow-sm); [origin/master]
- `src/styles.css:31` --glass-shadow-floating: var(--shadow-sm); [origin/master]
- `src/styles.css:34` --shadow-soft: var(--shadow-sm); [origin/master]
- `src/styles.css:35` --shadow-elevated: var(--shadow-sm); [origin/master]
- `src/styles.css:36` --shadow-modal: var(--shadow-md); [origin/master]
- `src/styles.css:37` --shadow-cartoon-sm: var(--shadow-sm); [origin/master]
- `src/styles.css:38` --shadow-cartoon-md: var(--shadow-sm); [origin/master]
- `src/styles.css:39` --shadow-cartoon-lg: var(--shadow-sm); [origin/master]
- `src/styles.css:36` --shadow-dock-override: var(--shadow-sm); [ship-1204]
- `src/styles.css:39` --glass-shadow-floating: var(--shadow-sm); [ship-1204]
- and 10 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (23 lines):

- `src/deck/DeckSettings.vue:203` border-radius: var(--radius-lg); [npig]
- `src/deck/DeckSettings.vue:382` border-radius: var(--radius-lg); [npig]
- `src/decks/_parked/til-briefing/slides/SlideIdeaBoard.vue:305` border-radius: var(--radius-lg); [npig]
- `src/decks/_parked/til-briefing/slides/SlideSuccessDelivered.vue:148` border-radius: var(--radius-lg); [npig]
- `src/decks/feedback-coder/components/CodedTurnBank.vue:151` border-radius: var(--radius-lg); [npig]
- `src/decks/feedback-coder/slides/Slide01.vue:155` border-radius: var(--radius-lg); [npig]
- `src/decks/feedback-coder/slides/Slide03.vue:233` border-radius: var(--radius-lg); [npig]
- `src/decks/feedback-coder/slides/Slide03.vue:343` border-radius: var(--radius-lg); [npig]
- `src/decks/feedback-coder/slides/Slide05.vue:353` border-radius: var(--radius-lg); [npig]
- `src/decks/feedback-coder/theme.css:305` border-radius: var(--radius-lg) var(--radius-lg) 0 0; [npig]
- and 13 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**invitation and tracker** (2 lines):

- `vite.config.ts:311` /(?:\.(?:dock-(?:select-trigger\|dropdown-trigger\|layer-group\|layer-switcher\|layer-tab\|crossfade\|search-field\|hairline\|spacer\|trigger)\|contro [refine]
- `src/deck/Card.vue:101` transform-style: preserve-3d; [master]

**speedtest** (9 lines):

- `scripts/ae-w3-hardening-accept.mjs:116` /rounded-lg/.test(d.className) && /border-border/.test(d.className) && /\\bp-3\\b\|\\bp-6\\b/.test(d.className)); [glass-10.1]
- `src/components/dashboard/SubnetAddDialog.vue:26` <div v-if="newSubnet.prefix" class="glass-wash rounded-lg px-3 py-2 font-mono text-small"> [glass-10.1]
- `src/components/dashboard/charts/DistributionChart.vue:24` class="glass-floating absolute right-3 top-3 hidden rounded-lg px-3 py-2 text-small sm:block" [glass-10.1]
- `src/components/dashboard/DashboardMapControls.vue:33` class="absolute right-3 top-3 z-controls size-icon-2xl shadow-lg" [glass-10.1]
- `src/components/dashboard/composables/useEChartsTheme.ts:176` "backdrop-filter: blur(var(--glass-blur-quiet-radius)); -webkit-backdrop-filter: blur(var(--glass-blur-quiet-radius)); box-shadow: var(--shadow-md);", [glass-10.1]
- `src/components/survey/SurveyStep.vue:154` reach ('.input-pill' / '.labeled-field-copy' are GLOBAL glass-ui classes, [glass-10.1]
- `src/components/survey/SurveyStep.vue:157` /* (b) On-glass WELLS. The '.input-pill' background reads [glass-10.1]
- `src/components/survey/SurveyStep.vue:172` '.input-pill:focus-visible' border + ring read '--color-accent-opaque' / [glass-10.1]
- `src/views/AdminLoginView.vue:58` the 'required' token field shows the destructive '.input-pill' [glass-10.1]

**dns-analysis** (46 lines):

- `frontend/src/components/analytics/DomainTimelinePanel.vue:298` <div class="rounded-lg border"> [origin/master]
- `frontend/src/components/analytics/InstitutionComparisonTable.vue:169` class="overflow-x-auto overflow-y-auto max-h-[32rem] rounded-lg border" [origin/master]
- `frontend/src/components/dashboard/DashboardActivityList.vue:152` class="group relative flex gap-2.5 py-1.5 transition-colors rounded-lg px-2 -mx-2" [origin/master]
- `frontend/src/components/dashboard/DashboardActivityList.vue:205` class="block rounded-lg border border-border/60 p-2.5 transition-colors hover:bg-muted/40 cursor-pointer" [origin/master]
- `frontend/src/components/dashboard/DashboardActivityList.vue:260` class="block rounded-lg border border-border/60 p-2.5 transition-colors hover:bg-muted/40 cursor-pointer" [origin/master]
- `frontend/src/components/dashboard/DashboardActivityList.vue:329` class="flex items-center gap-3 rounded-lg border border-border/60 p-2.5 text-sm" [origin/master]
- `frontend/src/components/jobs/JobCard.vue:87` <div class="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-muted"> [origin/master]
- `frontend/src/components/layout/HamburgerIcon.vue:7` class="relative flex h-8 w-8 items-center justify-center rounded-lg transition-colors duration-150 hover:bg-accent focus-visible:outline-none focus-vi [origin/master]
- `frontend/src/components/reports/AuditSection.vue:71` class="flex-1 min-w-0 rounded-lg border border-border p-4" [origin/master]
- `frontend/src/components/reports/AuditSection.vue:159` <div class="rounded-lg border border-border p-4"> [origin/master]
- and 36 more lines (`readings/hits.tsv`, `readings/props.tsv`)

*Keys:* `--control-pill-h`, `tw-radius-lg`, `tw-shadow`, `tw-scale-decl`, `dead-classes` (lines matching `--control-pill-h|rounded(?:-\w+)?-lg|--radius-lg|shadow-(?:sm|md|lg|xl|2xl)|popover-content|preserve-3d|input-pill|\.ios`).

**Reading.** **The scales.** Lines at each site's newest ref that paint through `rounded-lg`, `var(--radius-lg)`, `shadow-sm` to `shadow-2xl` or `var(--shadow-*)` (comments, tests and built copies left out):

| site | ref | lines | what changes |
| --- | --- | --- | --- |
| daraksha | `ship-1204` | 8 | its role tokens all rest on glass's `--shadow-sm` and `--shadow-md` (`src/styles.css:36-47`), tinted by its own `--shadow-color`; they would read Tailwind's black shadows |
| fourier | `f62g` | 4 | `PaperTocBar.vue:453`, `PaperTocTree.vue:193`, `:207`, `PaperWindowSection.vue:113` round 2 px tighter; its e2e reads the token too (`web/e2e/f-w14-residuals.spec.ts:68`) |
| value.js | `val-431` | 4 | `CurrentPaletteEditor.vue:342`, `MiniColorPicker.vue:10`, `GradientCodeEditor.vue:120` (radius); `EmbedPicker.vue:113` (`--shadow-card: var(--shadow-sm)`) |
| speedtest | `glass-10.1` | 4 | `SubnetAddDialog.vue:26`, `DistributionChart.vue:24` (radius); `DashboardMapControls.vue:33`, `useEChartsTheme.ts:176` (shadow) |
| keyframes.js | `kf662` | 2 | `CubeTarget.vue:96`, `SquareScene.css:218` (radius) |
| atlas | `u/o65-maps-atlas` | 1 | `SiteShell.vue:147` (`focus:shadow-lg` on the skip link) |
| Home Assistant | `apx/home-away-r5` | 1 | `tiles/css/slide.css:188` (`--glass-shadow-capsule: var(--shadow-sm)`); it declares its own `--shadow-md` (`styles/tokens.css:183`) |
| slides | `npig` | 17, none change | it declares its own `--radius-lg` and `--shadow-md`, `-lg`, `-xl` (`src/styles/deck.css:90`, `:256-258`), and every one of its lines reads one of those |

The critic's count (slides 17, daraksha 8, fourier 7, value.js 5, keyframes.js 5, speedtest 5, atlas 2, Home Assistant 1) counted comment and test lines too; slides' 17 are real lines but read slides' own scale.

**`--control-pill-h`:** value.js's two e2e specs list it (`e2e/smoke/a11y-control-targets.spec.ts:293`, `e2e/smoke/mobile/a11y-control-targets.spec.ts:257`); no site sets it.

**The named dead classes:** keyframes.js puts `preserve-3d` on seven elements of its cube (`demo/scenes/cube/CubeTarget.vue:29`, `:34`, `:49`, `:66`, `:67`, `:70`, `:81`) and declares no rule of its own for it, so glass's `.preserve-3d` is not dead; it is a utility with one reader. fourier's e2e matches `.popover-content` in a `closest()` list beside `[data-slot="popover-content"]` (`web/e2e/f-w14u-gallery.spec.ts:389`; the other sites' `popover-content` lines are the `data-slot` attribute, which stays). speedtest's survey step restyles glass's `.input-pill` (`src/components/survey/SurveyStep.vue:154-172`). `.ios` is not unused either: keyframes.js writes `ios` on `<html>` on an iOS device (`demo/utils/iosTextEntry.ts:16`, `initIOSPlatformClass`, called at `demo/components/instrument/shell/EditorShell.vue:126`, both refs), so glass's `.ios input, .ios select, .ios textarea, .ios [contenteditable] { font-size: max(1rem, 1em) }` (`utilities/base-misc.css:33-37`) is what keeps iOS from zooming on focus into any keyframes.js field under 16 px; keyframes.js's own rule covers `.kf-text-entry` alone (`demo/styles/style.css:300`). Round 2 read that rule as the class's only use and missed the writer. No other site writes the class (`git grep` for a `classList` or `className` write of `ios` at every ref). So two of the nine named classes have a reader, `.preserve-3d` and `.ios`. No site uses `.glass-top-layer`, `.gold-shimmer` (keyframes.js and the sci dashboards assert its absence), `.hover-lift`, `.liquid-stage` or `.motion-calm`.

**MIGRATION.** 

- `rounded-lg` paints Tailwind's 8 px, and `shadow-sm` to `shadow-2xl` paint Tailwind's shadows; the library's own are its role tokens (`--shadow-card`, `--shadow-elevated`, `--shadow-modal`). daraksha points its eight role lines at a shadow of its own (or the library's role tokens); fourier, value.js, speedtest, keyframes.js, atlas and Home Assistant read their lines in the table on the release candidate; slides changes nothing.
- `--control-pill-h` becomes `--control-h-md`. value.js renames it in its two specs.
- These utility classes are removed: `.popover-content`, `.ios`, `.input-pill`, `.glass-top-layer`, `.gold-shimmer`, `.hover-lift`, `.liquid-stage`, `.motion-calm` and `.preserve-3d`. keyframes.js replaces `preserve-3d` with Tailwind's `transform-3d` on its seven cube elements, and keeps the iOS focus-zoom rule in its own sheet, with the four selectors under the `ios` class it writes; speedtest moves its `.input-pill` rules onto its own field class; fourier drops `.popover-content` from its spec's selector.

### W-C.5: one dark authority, one colour leaf, one randomness source (Z-20)

**Definition on release/11.2.0.** W-C.5's table (`W-C.5.md:95-104`), on the base:

- **Browser targets.** Pending: `chrome120`, `edge120`, `firefox114`, `safari16.4`, `ios16.4` (`vite.targets.ts:4-10`); W-C.5 raises them to `chrome123`, `edge123`, `firefox120`, `safari17.5`, `ios17.5`.
- **`:root { color-scheme }`.** Met: `color-scheme: light` (`src/styles/tokens/scheme-motion.css:30`), with `.dark { color-scheme: dark }` (`tokens/dark-arm.css:36`).
- **`useGlobalDark` writes `html.style.colorScheme`.** Pending: `src/composables/dark/useGlobalDark.ts:227`, and the pre-paint script writes it too (`darkModeSyncScript.ts:162`); W-C.5 writes the class only.
- **`resolveCanvasColor` from the root.** Pending: exported at `src/index.ts:481` (defined at `composables/glass/canvas2d/resolveCanvasColor.ts:52`); its successor is `resolveTokenColor` from `./color`.
- **`resolveTokenColor`'s return.** Pending: it returns the engine's serialization (`composables/dom/useResolveTokenColor.ts:48-59`), `oklch(…)` for an oklch token; W-C.5 returns `rgb()` or `rgba()`. On the base it is published from the root and `./dom`, not `./color`.
- **`stepField`'s `rng`.** Pending: defaults to `Math.random` (`src/components/constellation/constellationField.ts:120-127`); W-C.5 makes it required.

Glass readers on the tree, by file: scripts 1, src 20, tests 3. Code lines in `src` (comments left out), the first 6 of 22:

- `src/components/blob/README.md:304` SFC (the single cached 'resolveTokenColor' cascade read) BEFORE the renderer resolves it through the
- `src/components/blob/README.md:399` │ # var()-unwrap (the resolveTokenColor leaf), expose, wrapper shadow
- `src/components/blob/README.md:424` the SFC un-wraps every color via one 'resolveTokenColor' leaf before the renderer resolves the concrete
- `src/components/constellation/README.md:153` \| 'freeze' \| 'boolean' \| — (auto) \| deterministic-capture: a reproducible STATIC frame (no 'stepField', no advance) + a FROZEN 'now' to 
- `src/components/constellation/README.md:248` its rAF) advanced **inside the substrate's single rAF** ('warpStep' is called from 'stepField').
- `src/components/constellation/README.md:263` seeded layout (set 'seed' for a field stable ACROSS runs), no 'stepField', no ripple / warp / wander /


**keyframes.js** (5 lines):

- `demo/scenes/amiga/utils.ts:2` import { resolveCanvasColor } from "@mkbabb/glass-ui"; [origin/master, kf662]
- `demo/scenes/amiga/utils.ts:21` * 'resolveCanvasColor' from the '@mkbabb/glass-ui' root: the producer resolves the [origin/master, kf662]
- `demo/scenes/amiga/utils.ts:39` resolveCanvasColor(color, document.documentElement); [origin/master, kf662]
- `test/demo/scenes/amiga-init-after-paint.test.ts:63` resolveCanvasColor: (color: string) => (color.includes("--amiga-red") ? "rgb(220, 40, 40)" : "rgb(28, 25, 23)"), [origin/master, kf662]
- `test/demo/scenes/amiga-room.test.ts:48` resolveCanvasColor: (color: string) => { [origin/master, kf662]

**fourier** (1 line):

- `web/src/lib/colors.ts:10` * resolved THROUGH the cascade instead: glass-ui's own '/dom' 'resolveTokenColor' [origin/master, f62g]

**slides** (1 line):

- `src/decks/_parked/til-briefing/constellation.ts:167` // autonomous PINNED-ANCHOR drift only fires inside 'stepField' (which the deck never [npig]

*Keys:* `wc5-names` (lines matching `resolveCanvasColor|resolveTokenColor|stepField`).

**Reading.** keyframes.js imports `resolveCanvasColor` from the root (`demo/scenes/amiga/utils.ts:2`, called at `:39`; two tests mock it). No site imports `resolveTokenColor` (fourier names it in a comment, `web/src/lib/colors.ts:10`) or calls `stepField` (slides names it in a comment). Many sites write `document.documentElement.style.colorScheme` in their own pre-paint scripts (the sci dashboards, value.js's embed, keyframes.js, gaggle, slides, speedtest, the invitation's tests) and atlas saves and restores it around print (`src/charts/frame/print-layout.ts:25-31`); none of them relies on glass writing it.

**MIGRATION.** 

- The supported browsers are Chrome and Edge 123, Firefox 120, and Safari and iOS 17.5. No site changes a line; a site that serves older browsers reads the release candidate there.
- Dark mode is the `.dark` class alone: glass no longer writes `color-scheme` on `<html>`. No site changes a line.
- `resolveCanvasColor` is removed from the root; use `resolveTokenColor` from `@mkbabb/glass-ui/color`, which returns `rgb()` or `rgba()`. keyframes.js changes `amiga/utils.ts:2` and `:39` and its two test mocks. Section 14's P-6 table moves `resolveTokenColor` off `.` and `./dom` onto `./color` to match.
- `stepField` requires its `rng`; pass `mulberry32(seed)`. No site changes a line. Section 14's P-6 table proposed unexporting `stepField`; that proposal gives way to this ruled row.

### W-D.1: one name per concept, on its owning entry (Z-20)

**Definition on release/11.2.0.** W-D.1's table (`W-D.1.md:111-122`, written for 11.0.0), on the base:

- **The decoration axis `Surface` type.** `./axes` still exports a `Surface` type; no site imports it as a type.
- **`SurfaceDecoration` from `./surface`.** Pending: exported from `./surface` (`src/components/surface/index.ts:4`), not `./axes`.
- **`ProgressOrientation`, `ScrollProgressRimOrientation`.** Pending: still exported (the root and `./progress`; `./scroll-progress-rim`); `Orientation` is on `./axes`.
- **`SegmentedTabsActivation`.** Pending: still on `./tabs`; no `TabActivation` exists.
- **`AuroraHarmony`.** Pending: still on `./aurora` (and inside the color module); `ColorHarmony` is on `./color` (`composables/color/index.ts:158`).
- **`chartHeights`, `chartMargin`, `chartColors`.** Met: not on the base.

Glass readers on the tree, by file: demo 3, src 13, tests 3. Code lines in `src` (comments left out), the first 6 of 18:

- `src/components/aurora/composables/atoms.ts:38` import { deriveAurora, type AuroraHarmony } from "./color";
- `src/components/aurora/composables/atoms.ts:142` harmony?: AuroraHarmony;
- `src/components/aurora/composables/color.ts:98` export type AuroraHarmony = ColorHarmony;
- `src/components/aurora/composables/color.ts:110` harmony?: AuroraHarmony;
- `src/components/aurora/index.ts:111` AuroraHarmony,
- `src/components/progress/index.ts:3` ProgressOrientation,


**atlas** (2 lines):

- `src/editorial/story-card.ts:1` import type { SurfaceDecoration, SurfaceTier } from "@mkbabb/glass-ui/surface"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/editorial/story-card.ts:7` export const STORY_CARD_SURFACE: Extract<SurfaceDecoration, "opaque"> = "opaque"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**value.js** (5 lines):

- `demo/scenes/atmosphere/AuroraPane.vue:28` AuroraHarmony, [origin/master, val-431]
- `demo/scenes/atmosphere/AuroraPane.vue:67` const HARMONIES: AuroraHarmony[] = [ [origin/master, val-431]
- `demo/scenes/atmosphere/AuroraPane.vue:105` atoms.harmony = String(v) as AuroraHarmony; [origin/master, val-431]
- `demo/scenes/atmosphere/aurora-harmony-stops.ts:25` import type { AuroraHarmony } from "@mkbabb/glass-ui/aurora"; [origin/master, val-431]
- `demo/scenes/atmosphere/aurora-harmony-stops.ts:41` harmony: AuroraHarmony, [origin/master, val-431]

*Keys:* `wd1-types`.

**Reading.** atlas imports `SurfaceDecoration` from `./surface` (`src/editorial/story-card.ts:1`, all refs). value.js imports `AuroraHarmony` from `./aurora` (`demo/scenes/atmosphere/aurora-harmony-stops.ts:25`, and `AuroraPane.vue:27-28`). No site imports `ProgressOrientation`, `ScrollProgressRimOrientation` or `SegmentedTabsActivation`.

**MIGRATION.** 

- `SurfaceDecoration` is imported from `@mkbabb/glass-ui/axes`. atlas changes `story-card.ts:1`.
- `ProgressOrientation` and `ScrollProgressRimOrientation` become `Orientation` from `@mkbabb/glass-ui/axes`; `SegmentedTabsActivation` becomes `TabActivation` from `@mkbabb/glass-ui/tabs`. No site changes a line.
- `AuroraHarmony` becomes `ColorHarmony` from `@mkbabb/glass-ui/color`. value.js changes its two imports.

### W-D.2, W-L.3, W-L.4 and W-E.11: the package itself (Z-20)

**Definition on release/11.2.0.** The four waves' tables, on the base (`package.json` and `src/styles`):

- **W-D.2, a git install builds `dist/`.** Pending: `"prepare": "npm run build"` (`package.json:494`).
- **W-L.3, the theme clears `--text-sm` and `--text-xs`.** Pending: both set to `initial` (`src/styles/theme/bridges.css:28-29`), so a `text-sm` or `text-xs` class inherits its size; W-L.3 returns them to Tailwind's.
- **W-L.3, `tw-animate-css` a peer.** Pending: an optional peer (`package.json:513`, its meta below).
- **W-L.3, `@vueuse/core` required.** Pending: an optional peer.
- **W-L.3, `verify:package`.** Pending: still a script (`package.json:501`); a repository script, no row.
- **W-L.4, the `vue` peer floor.** Pending: `^3.5` (`package.json:514`); W-L.4 raises it to `^3.5.25`.
- **W-L.4, a `typescript` peer.** Pending: none; W-L.4 adds an optional `>=6.0`.
- **W-E.11, the brand face.** Pending: `./styles/fonts` inlines every face as base64 (`src/styles/fonts.css:7`) with `font-display: optional` (`:36`, `:52`); W-E.11 loads faces from `./fonts/*` by URL with `swap` and four per-platform fallback families.
- **W-C.2, W-C.3, W-A.5.** W-C.2's one row is `DISSOLVE_DIALECTS` (section 12); W-C.3 and W-A.5 have none.

Glass readers on the tree, by file: demo 2, index.html 1, src 8, package.json 1, tests-visual 1, tests 1, vite.library.ts 1, vite.utility-emit.ts 1. Code lines in `src` (comments left out), the first 6 of 8:

- `src/fonts/README.md:4` can self-host via the '@mkbabb/glass-ui/styles/fonts' bundle rather than
- `src/styles/tokens/scheme-motion.css:50` "Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif;
- `src/styles/typography/scale.css:15` ('@mkbabb/glass-ui/styles/fonts'), split off the critical entry path so
- `src/styles/typography/scale.css:23` font-family: "Plus Jakarta Sans Fallback";
- `src/styles/typography/scale.css:32` font-family: "Plus Jakarta Sans Fallback";
- `src/styles/typography/scale.css:39` font-family: "Plus Jakarta Sans Fallback";


**atlas** (2 lines):

- `styles/index.css:36` @import "tw-animate-css"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `tests/browser/glass-root.css:4` @import "tw-animate-css"; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/core/sheet.css:22` @import "tw-animate-css"; [apx/home-away-r5, master, apx/ui-r16]

**value.js** (6 lines):

- `e2e/visual/capture.ts:95` createRequire(import.meta.url).resolve("@mkbabb/glass-ui/styles/fonts"), [origin/master, val-431]
- `plugins/vite-defer-glass-fonts.ts:11` * corpus that '@import "@mkbabb/glass-ui/styles/fonts"' inlined into that bundle [origin/master, val-431]
- `plugins/vite-defer-glass-fonts.ts:20` * '@mkbabb/glass-ui/styles/fonts' export, and ships metric-compatible [origin/master, val-431]
- `plugins/vite-defer-glass-fonts.ts:52` const FONTS_SPECIFIER = "@mkbabb/glass-ui/styles/fonts"; [origin/master, val-431]
- `demo/styles/foundation.css:2` @import "tw-animate-css"; [origin/master, val-431]
- `plugins/vite-defer-glass-fonts.ts:15` * utilities, 'tw-animate-css', and the demo's own CSS — is only gzip ~86 KB, i.e. [origin/master, val-431]

**keyframes.js** (3 lines):

- `demo/styles/fonts.css:7` @import "@mkbabb/glass-ui/styles/fonts"; [origin/master, kf662]
- `demo/styles/design-idioms.css:544` slide no longer depends on tw-animate-css's internal 'enter' name. */ [origin/master, kf662]
- `demo/styles/style.css:2` @import "tw-animate-css"; [origin/master, kf662]

**fourier** (2 lines):

- `web/src/style.css:44` "@mkbabb/glass-ui/styles/fonts"'. Measured, not preferred: [origin/master, f62g]
- `web/src/style.css:2` @import "tw-animate-css"; [origin/master, f62g]

**daraksha** (4 lines):

- `src/fonts.css:2` rather than through '@mkbabb/glass-ui/styles/fonts', which inlines every [origin/master, ship-1204]
- `src/styles.css:2` @import "tw-animate-css"; [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.css:2` tw-animate-css beside tailwind), and nothing of daraksha. */ [origin/master, ship-1204]
- `test/glass-repro/dock-cutcap.css:4` @import "tw-animate-css"; [origin/master, ship-1204]

**gaggle** (24 lines):

- `dashboard/proto/F0/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/F1/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/F2/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/F3/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/F4/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/F5/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/F6/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- `dashboard/proto/M/style.css:4` @import "@mkbabb/glass-ui/styles/fonts"; [site-r-w6]
- and 16 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (1 line):

- `src/styles/index.css:12` @import "tw-animate-css"; [npig]

**invitation and tracker** (1 line):

- `admin/style.css:4` @import "tw-animate-css"; [text-1205, refine, master]

**speedtest** (8 lines):

- `index.html:197` '@mkbabb/glass-ui/styles/fonts' (→ 'dist/styles/fonts.css', [glass-10.1]
- `index.html:265` // '@mkbabb/glass-ui/styles/fonts' (~102 KB gz of base64 woff2), [glass-10.1]
- `index.html:274` import fontsHref from "@mkbabb/glass-ui/styles/fonts?url"; [glass-10.1]
- `src/design/tokens.css:57` "Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif; [glass-10.1]
- `src/fonts/loadFonts.ts:7` * export '@mkbabb/glass-ui/styles/fonts' (→ 'dist/styles/fonts.css'). The [glass-10.1]
- `src/fonts/loadFonts.ts:13` * Re-adding '@import "@mkbabb/glass-ui/styles/fonts"' to 'styles/style.css' [glass-10.1]
- `vite.config.mjs:164` // payload faces into the separate '@mkbabb/glass-ui/styles/fonts' [glass-10.1]
- `src/design/index.css:7` @import "tw-animate-css"; [glass-10.1]

*Keys:* `fonts-entry`, `tw-animate` (lines matching `Plus Jakarta Sans Fallback|glass-ui/styles/fonts|tw-animate`).

**Reading.** - `text-sm` and `text-xs` in markup that paints, at each site's newest ref: keyframes.js `demo/components/instrument/keyframes/CSSCodeEditor.vue:59` and fourier `web/src/components/admin/AdminTokens.vue:135`, `:154`. The other matches are tests and comments (atlas, the sci dashboards, fourier, speedtest assert or record their absence).
- `./styles/fonts` is imported by keyframes.js (`demo/styles/fonts.css:7`), gaggle (`dashboard/src/style.css:4`, `dashboard/src/report/styles/kit.css:4` and ten prototypes), speedtest (`index.html:274`, as a URL) and value.js (`plugins/vite-defer-glass-fonts.ts:52`, which rewrites the inlined faces); daraksha and atlas load faces from `./fonts/*` already (`src/fonts.css:10`, `:19`; an atlas test). speedtest names `"Plus Jakarta Sans Fallback"` in its own font stack (`src/design/tokens.css:57`).
- No site imports `tw-animate-css` through glass.

**MIGRATION.** 

- Installing from a git URL no longer builds `dist/`; install from the registry. No site changes a line.
- `text-sm` and `text-xs` are Tailwind's again. keyframes.js and fourier read their three lines on the release candidate (each grows from its inherited size to 14 or 12 px) or move them to the glass type scale.
- `tw-animate-css` is no longer a peer; `@vueuse/core` is a required peer; the `vue` peer is `^3.5.25`; `typescript` is an optional peer at `>=6.0`. Sites install what their lockfile lacks.
- The brand faces load from `@mkbabb/glass-ui/fonts/*` by URL with `font-display: swap`, and the fallback families are per platform. A site that names `"Plus Jakarta Sans Fallback"` names the new families or reads `--font-sans`: speedtest changes `tokens.css:57`; value.js reads its font plugin, which rewrites the inlined faces, on the release candidate.

## 8. The aurora's medium names and atoms (Z-23)


### AuroraMedium's values, the atoms helpers, vividness and huePath

**Definition on release/11.2.0.** `AuroraMedium` at `src/components/aurora/constants/presets.ts:79` (`smooth`, `pastel`, `watercolor`, `oil`, `crayon`, `vangogh`, `oil-pastel`, `kuwahara`, `metal`, `metal-gradient`); the atoms helpers in `src/components/aurora/composables/atoms.ts`.

Glass readers on the tree, by file: demo 5, src 15, tests 3, tests-visual 3. Code lines in `src` (comments left out), the first 6 of 71:

- `src/components/aurora/README.md:62` resolveAtoms,
- `src/components/aurora/README.md:92` 'resolveAtoms()' is the concise authoring door for ordinary consumers. Direct
- `src/components/aurora/composables/atoms.ts:68` export interface AuroraZones {
- `src/components/aurora/composables/atoms.ts:194` zones?: AuroraZones;
- `src/components/aurora/composables/atoms.ts:216` export type AuroraAtoms = AuroraAtomsBase &
- `src/components/aurora/composables/atoms.ts:243` export const DEFAULT_ATOMS: AuroraAtoms = {};


**atlas** (9 lines):

- `src/contract/types.ts:259` 'AuroraHuePath'/value.js 'HueInterpolationMethod', declared here so the contract owns no glass-ui [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:32` type AuroraHuePath, [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:313` get huePath(): AuroraHuePath \| undefined { [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:312` get huePath(): AuroraHuePath \| undefined { [u/lv-atlas]
- `src/platform/chrome/background/Aurora.vue:101` <Aurora :config> (not imported from glass in this file) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:197` <Aurora :config> (not imported from glass in this file) [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:196` <Aurora :config> (not imported from glass in this file) [u/lv-atlas]
- `src/platform/chrome/background/composables/useAuroraConfig.ts:291` ...PAPER_WASH_GROUND, // MOVE 1 — medium:"crayon", granulation .30, canvasGrain .5, strokeAmount .35, … [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- and 1 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (59 lines):

- `demo/app/composables/boot/atmosphere-calibration.ts:35` * 7.0.0 packed bytes that is FALSE: 'resolveAtoms' forwards [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:48` * → seed watch → resolveAtoms) is untouched — the app's best living moment [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:55` resolveAtoms, [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:57` type AuroraAtoms, [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:118` export function seedChroma(seed: AuroraAtoms["seed"]): number { [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:130` * Resolve the atoms over the CALIBRATED base (the 'resolveAtoms(atoms, base)' [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:132` * the atom touch). Throw contract UNCHANGED from bare 'resolveAtoms': the [origin/master, val-431]
- `demo/app/composables/boot/atmosphere-calibration.ts:138` export function resolveCalibratedAtmosphere(atoms: AuroraAtoms): AuroraConfig { [origin/master, val-431]
- and 51 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (4 lines):

- `demo/app/hero/HeroAurora.vue:69` resolveAtoms, [origin/master, kf662]
- `demo/app/hero/HeroAurora.vue:172` ...resolveAtoms({ [origin/master, kf662]
- `test/demo/instrument/aurora-opacity-ceiling.test.ts:58` resolveAtoms: (atoms: unknown) => atoms, [origin/master, kf662]
- `demo/app/hero/HeroAurora.vue:29` <Aurora :config="config"> (imported from glass) [origin/master, kf662]

**daraksha** (1 line):

- `src/palette/HerGround.vue:27` <Aurora :config="aurora"> (not imported from glass in this file) [origin/master, ship-1204]

**gaggle** (5 lines):

- `dashboard/src/field.ts:1` import { resolveAtoms, type AuroraConfig, type AuroraNucleus, type OklchStop } from "@mkbabb/glass-ui/aurora"; [site-r-w6, tranche-c]
- `dashboard/src/field.ts:20` ...resolveAtoms({ motion: "drifting" }), [site-r-w6, tranche-c]
- `dashboard/proto/F5/App.vue:525` <Aurora :config="field"> (imported from glass) [site-r-w6]
- `dashboard/proto/F6/Field.vue:12` <Aurora :config="field"> (imported from glass) [site-r-w6]
- `dashboard/src/App.vue:86` <Aurora :config="field"> (imported from glass) [site-r-w6, tranche-c]

**speedtest** (1 line):

- `src/App.vue:52` <Aurora :config="auroraConfig"> (not imported from glass in this file) [glass-10.1]

*Keys:* `aurora-atoms`, `Aurora-medium`, `aurora-medium` (lines matching `resolveAtoms|configToAtoms|DEFAULT_ATOMS|AuroraHuePath|AuroraAtoms|AuroraZones|DEFAULT_VIVIDNESS|VIVID_TARGET|"(?:pastel|crayon|watercolor|vangogh|oil-pastel|kuwahara|metal-gradient)"|:config`).

**Reading.** W-G.4's MIGRATION removes `resolveAtoms` with the atoms types. `resolveAtoms` is imported by value.js (`demo/app/composables/boot/atmosphere-calibration.ts:55` and more), keyframes.js (`demo/app/hero/HeroAurora.vue:69`, `:172`) and gaggle (`dashboard/src/field.ts:1`, `:20`, both refs); atlas imports `AuroraHuePath` (`useAuroraConfig.ts:32`); value.js lists the medium names in its picker (`demo/scenes/atmosphere/AuroraPane.vue:78-83`). atlas and keyframes.js spread `PAPER_WASH_GROUND`, whose medium is `crayon`. Z-23 is a design-first lane, so its names may change before it builds.

**MIGRATION.** Conditional on Z-23's design, which is design-first (B37), so its names may change before it builds. As W-G.4 writes them: the medium names change, `pastel` and `crayon` becoming `chalk`, `watercolor` `wash`, `oil` and `vangogh` `dab`, `oil-pastel` `stick`, `kuwahara` `knife`, and `metal` and `metal-gradient` taking `{ medium: "knife", finish: "metal" }`. The config is the atoms shape, so `resolveAtoms`, `configToAtoms`, `DEFAULT_ATOMS` and the atoms types are removed, with `vividness` and `huePath`. A config built by spreading `resolveAtoms` lists the atoms in the config itself: `...resolveAtoms({ motion: "drifting" })` becomes `motion: "drifting"` (gaggle `dashboard/src/field.ts:20`, keyframes.js `demo/app/hero/HeroAurora.vue:172`). value.js, keyframes.js, gaggle and atlas change their aurora configs.

## 9. Restraint's removals (Z-7, W-R.1)

Z-7 is a 12.0.0 row with its own deletion list (W-R.1 §2.1 and §2.2). Its names are censused here because they are 12.0.0 removals that share files with the rows above.

### The specular gleam: vSpecular, createSpecularWriter, useSpecularTracking, .glass-specular-track, --glass-specular-*

**Definition on release/11.2.0.** Root exports (`src/index.ts`) from `src/composables/glass/index.ts:9-12`; the class and tokens in `src/styles/glass-specular-track.css` and `src/styles/tokens/property-regs-specular.css`.

Glass readers on the tree, by file: scripts 1, src 17, tests-visual 4, tests 4. Code lines in `src` (comments left out), the first 6 of 76:

- `src/components/dock/styles/controls.css:82` --glass-specular-size: var(--dock-control-specular-size, 22%);
- `src/composables/glass/index.ts:10` useSpecularTracking,
- `src/composables/glass/index.ts:11` createSpecularWriter,
- `src/composables/glass/index.ts:12` } from "./useSpecularTracking";
- `src/composables/glass/index.ts:14` UseSpecularTracking,
- `src/composables/glass/index.ts:15` SpecularWriter,


**atlas** (4 lines):

- `src/platform/chrome/dock/components/DockCrest.vue:74` class="usf-dock__crest glass-specular-track" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockCrest.vue:94` 'glass-specular-track' is glass's material-less hover specular (the '::before' glint), [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockCrest.vue:68` class="usf-dock__crest glass-specular-track" [u/lv-atlas]
- `src/platform/chrome/dock/components/DockCrest.vue:88` 'glass-specular-track' is glass's material-less hover specular (the '::before' glint), [u/lv-atlas]

**Home Assistant** (13 lines):

- `frontend/scripts/gates/library_reach_rows.ts:185` why: '${HOOK}s (\'--glass-specular-intensity-hover\', \'--glass-specular-capsule-hover\') at 0 on the kit's box, which glass-ui sets again under \'.da [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/core/sheet.css:28` @import "../../node_modules/@mkbabb/glass-ui/dist/styles/glass-specular-track.css"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:58` --glass-specular-intensity-rest: 0; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:66` * 'glass-root dark' ('core/define.ts'). '--glass-specular-intensity-active' stays: it is also the [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:71` --glass-specular-intensity-hover: 0; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/tokens.css:72` --glass-specular-capsule-hover: 0; [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r10_fix1.component.ts:100` getComputedStyle(card).getPropertyValue("--glass-specular-intensity-rest").trim() [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/cards/glass-space/r10_fix1.component.ts:106` expect(style.getPropertyValue('--glass-specular-intensity-${state}').trim()).toBe( [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/component/core/blur_block.component.ts:150` getComputedStyle(host).getPropertyValue("--glass-specular-intensity-rest").trim() [apx/home-away-r5, master, apx/ui-r16]
- `tests/frontend/e2e/witness/r14/u3_shell.ts:247` intensity: style.getPropertyValue("--glass-specular-intensity-hover").trim(), [apx/home-away-r5, master, apx/ui-r16]
- and 3 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**keyframes.js** (1 line):

- `scripts/observe/demo/live-session.mjs:807` const sels = ["[data-surface='glass']", ".glass-specular-track", ".dock-icon-button", ".glass-card"]; [origin/master, kf662]

**gaggle** (6 lines):

- `dashboard/proto/R/page/style.css:431` --glass-specular-intensity-rest: 0; [site-r-w6]
- `dashboard/proto/R/page/style.css:432` --glass-specular-intensity-hover: 0; [site-r-w6]
- `dashboard/proto/R/page/style.css:433` --glass-specular-intensity-active: 0; [site-r-w6]
- `dashboard/src/report/styles/page-seats.css:13` --glass-specular-intensity-rest: 0; [site-r-w6]
- `dashboard/src/report/styles/page-seats.css:14` --glass-specular-intensity-hover: 0; [site-r-w6]
- `dashboard/src/report/styles/page-seats.css:15` --glass-specular-intensity-active: 0; [site-r-w6]

**speedtest** (4 lines):

- `src/design/register.css:21` (the WC LIQUIDHOVER consumer; useSpecularTracking is [glass-10.1]
- `src/features/speedtest/ui/CompleteBadge.vue:14` class="complete-badge glass-specular-track" [glass-10.1]
- `src/features/speedtest/ui/CompleteBadge.vue:85` 'glass-specular-track': the medallion carries glass-ui's pointer- [glass-10.1]
- `src/features/speedtest/ui/CompleteBadge.vue:89` '.glass-specular-track' now owns. 'isolation: isolate' keeps the [glass-10.1]

Built copies of glass, not readers: Home Assistant 7 files, value.js 2 files.

*Keys:* `specular`.

**Reading.** No site imports the three functions. `.glass-specular-track` is on atlas's `DockCrest.vue:74` (`:68` at `u/lv-atlas`) and speedtest's `CompleteBadge.vue:14`. Home Assistant sets `--glass-specular-intensity-*` and `--glass-specular-capsule-hover` to 0 (`styles/tokens.css:58`, `:71-72`, with tests and gate rows), as does gaggle (`report/styles/page-seats.css:13-15`, prototypes). Home Assistant imports `styles/glass-specular-track.css` by path (`core/sheet.css:28`).

**MIGRATION.** The gleam is removed: `vSpecular`, `createSpecularWriter`, `useSpecularTracking` and their types, `.glass-specular-track`, every `--glass-specular-*` token, and `dist/styles/glass-specular-track.css`. atlas and speedtest delete the class; Home Assistant and gaggle delete their zeroing lines (and Home Assistant its tests and the stylesheet import).

### The press indent: useLiquidPress, tap-squish, --scale-press*, interactive-item's press

**Definition on release/11.2.0.** `useLiquidPress` on `./motion` (`src/composables/motion/index.ts:26`); `--scale-press`, `--scale-press-sm`, `--scale-press-dock` (`tokens/scale-paper.css:10-26`); `tap-squish` and the press leg of `interactive-item` (`utilities/base.css:255-333`).

Glass readers on the tree, by file: demo 2, scripts 1, src 50, tests-visual 4, tests 11. Code lines in `src` (comments left out), the first 6 of 113:

- `src/components/_shared/menu/menu.css:16` '.interactive-item' (utilities/base.css) and is imported AFTER it by the
- `src/components/_shared/menu/menu.css:21` '.button'/'.tap-squish' already carry against the same trap (see base.css
- `src/components/_shared/menu/menu.css:22` §tap-squish, the live-readback RED that left every button transitioning only
- `src/components/_shared/menu/menu.css:29` spatial vocabulary '.interactive-item:active' writes into. */
- `src/components/_shared/menu/menu.css:69` fill and never keeps it. (It is NOT '.tap-squish:active': not one of the six rows
- `src/components/_shared/menu/menu.css:70` that compose '.interactive-item' composes '.tap-squish'.) The lift is pointer-only


**atlas** (20 lines):

- `src/charts/frame/PlateDial.vue:94` class="plate-dial tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/charts/frame/PlateDock.vue:517` <span class="plate-dock__handle tap-squish" data-plate-dock-handle :data-subject="id"> [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockRoster.vue:36` class="dock-roster__row tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockRoster.vue:54` colour only; the press is glass's tap-squish. The row's colour beats glass's seat ink (a seat [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSavedViews.vue:39` class: face === 'row' ? 'dock-saved dock-saved--row dock-roster__row tap-squish' : 'dock-trigger dock-select-trigger dock-saved', [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSavedViewsLive.vue:59` :class="face === 'row' ? 'dock-saved dock-saved--row dock-roster__row tap-squish' : 'dock-saved'" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockSearch.vue:101` class="dock-search-field tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/ProvenanceBar.vue:172` class="provenance-bar__appendix-link hit-slop tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/ProvenanceBar.vue:186` class="provenance-bar__handle hit-slop tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/provenance/ProvenanceBar.vue:225` class="provenance-bar__appendix-link hit-slop tap-squish" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 10 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (3 lines):

- `frontend/src/core/sheet.css:136` @source "../../node_modules/@mkbabb/glass-ui/dist/useLiquidPress-BJCmJFAG.js"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/chip.ts:7` * sign of on, at the library's band strength. The press is the library's ('tap-squish'), the focus [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/chip.ts:34` class: '${chipVariants({ interactive: true, shape, size: "lg" })} tap-squish chip-form', [apx/home-away-r5, master, apx/ui-r16]

**value.js** (5 lines):

- `demo/palettes/inspector/PaletteInspector.vue:186` import { useLiquidPress } from "@mkbabb/glass-ui/motion"; [origin/master, val-431]
- `demo/palettes/inspector/PaletteInspector.vue:292` const press = useLiquidPress({ [origin/master, val-431]
- `demo/test/palettes/ss8-b12-cures.test.ts:13` * 'useLiquidPress', wrapped only to observe its keyboard leg. [origin/master, val-431]
- `demo/test/palettes/ss8-b12-cures.test.ts:25` useLiquidPress: (...args: Parameters<typeof actual.useLiquidPress>) => { [origin/master, val-431]
- `demo/test/palettes/ss8-b12-cures.test.ts:26` const r = actual.useLiquidPress(...args); [origin/master, val-431]

**keyframes.js** (8 lines):

- `demo/app/dock/menu/MbabbMenu.vue:53` align-items:center' (unlayered) and '.interactive-item' carries [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:40` class="control-surface glass-control-edge glass-capsule-hover tap-squish focus-ring transition-control flex h-(--control-h-md) w-full min-w-0 cursor-p [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:122` 'data-icon-only') and takes glass's CSS press, '.tap-squish' [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:123` ('--scale-press', uniform), the same press the trigger beside it [origin/master, kf662]
- `demo/components/instrument/pane/channel-controls/EasingField.vue:130` class="button tap-squish focus-ring absolute inset-y-0 end-1 my-auto" [origin/master, kf662]
- `demo/components/instrument/transport/composables/usePlayActuation.ts:38` * 'useLiquidPress' releases on blur/pointerleave for the same reason. [origin/master, kf662]
- `demo/styles/playback-idiom.css:84` Button already presses with its own spring scale (useLiquidPress), so the [origin/master, kf662]
- `test/demo/instrument/channel-options-render-edge.test.ts:27` * ('useDragMorph'), and 'number-field' (its stepper 'Button' → 'useLiquidPress' [origin/master, kf662]

**fourier** (2 lines):

- `web/e2e/f-w14v-c3.spec.ts:158` bare.className = "menu__item interactive-item glass-menu-row"; [origin/master]
- `web/e2e/f-w14v-c3.spec.ts:159` bare.className = "menu__item interactive-item glass-menu-row"; [f62g]

**daraksha** (2 lines):

- `src/styles.css:107` rings cut in and out (outline is in none of its transition lists); its .focus-ring, .interactive-item, [origin/master]
- `src/styles.css:108` rings cut in and out (outline is in none of its transition lists); its .focus-ring, .interactive-item, [ship-1204]

**gaggle** (9 lines):

- `dashboard/proto/R/kit/press/plate.css:39` --scale-press: 1; [site-r-w6]
- `dashboard/proto/R/kit/press/plate.css:40` --scale-press-sm: 1; [site-r-w6]
- `dashboard/proto/R/kit/press/plate.css:48` /* The press that resized the row (pass 3 gap 11): glass's Button runs useLiquidPress, which writes an [site-r-w6]
- `dashboard/proto/kit/press/plate.css:39` --scale-press: 1; [site-r-w6]
- `dashboard/proto/kit/press/plate.css:40` --scale-press-sm: 1; [site-r-w6]
- `dashboard/proto/kit/press/plate.css:48` /* The press that resized the row (pass 3 gap 11): glass's Button runs useLiquidPress, which writes an [site-r-w6]
- `dashboard/src/report/styles/plate.css:43` --scale-press: 1; [site-r-w6]
- `dashboard/src/report/styles/plate.css:44` --scale-press-sm: 1; [site-r-w6]
- `dashboard/src/report/styles/plate.css:52` /* The press that resized the row (pass 3 gap 11): glass's Button runs useLiquidPress, which writes an [site-r-w6]

**speedtest** (15 lines):

- `src/components/admin/AdminDataSourceToggle.vue:110` class="text-small tap-squish pointer-coarse:min-h-11 pointer-coarse:min-w-11" [glass-10.1]
- `src/components/survey/AddressAutocomplete.vue:74` class="tap-squish w-full cursor-pointer rounded-xl px-3 py-2 text-left text-prose transition-colors hover:bg-accent/10 data-[highlighted]:bg-accent/10 [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:113` class="result-dock-pill tap-squish" [glass-10.1]
- `src/components/survey/SurveyReview.vue:57` bound via pre-allocated Map (R5: NEVER call useLiquidPress [glass-10.1]
- `src/components/survey/SurveyReview.vue:108` import { useLiquidPress } from "@mkbabb/glass-ui/motion"; [glass-10.1]
- `src/components/survey/SurveyReview.vue:125` // R5 — NEVER call useLiquidPress inside v-for. Pre-allocate one instance [glass-10.1]
- `src/components/survey/SurveyReview.vue:131` // 'useSpringPress' into 'useLiquidPress'); the pill's 5% scale is bound below. [glass-10.1]
- `src/components/survey/SurveyReview.vue:132` const pressMap = new Map<string, ReturnType<typeof useLiquidPress>>(); [glass-10.1]
- `src/components/survey/SurveyReview.vue:135` pressMap.set(step.id, useLiquidPress({ squish: false })); [glass-10.1]
- `src/design/animations.css:327` transform: scale(var(--scale-press, 0.97)); [glass-10.1]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 20 files.

*Keys:* `press` (lines matching `useLiquidPress|tap-squish|--scale-press|interactive-item`).

**Reading.** `useLiquidPress` is imported by value.js (`demo/palettes/inspector/PaletteInspector.vue:186`, its test) and speedtest (`SurveyReview.vue:108`). `tap-squish` is on atlas (several plates and `DockSearch.vue:101`), Home Assistant (`tiles/chip.ts:34`), keyframes.js (`EasingField.vue:40`, `:130`) and speedtest. gaggle sets `--scale-press` and `--scale-press-sm` to 1 in its prototypes. fourier writes `interactive-item` in an e2e fixture.

**MIGRATION.** Controls no longer shrink on press. `useLiquidPress` is removed; `tap-squish` and `--scale-press*` are removed. Delete the class and the import; a press shows in the control's fill. value.js and speedtest delete their `useLiquidPress` calls; atlas, Home Assistant, keyframes.js and speedtest delete `tap-squish`; gaggle deletes its `--scale-press` lines.

### --spring-press and its family (W-R.1 OQ-5)

**Definition on release/11.2.0.** `--spring-press`, `--spring-press-duration`, `--spring-press-exit-duration` and kin, generated from the `press` preset. W-R.1's OQ-5: "the `press` preset row and `--spring-press` go if no reader remains" (`W-R.1.md:187`).

Glass readers on the tree, by file: src 21, tests-visual 1, tests 7. Code lines in `src` (comments left out), the first 6 of 59:

- `src/components/_shared/field/control.css:86` Liquid weight on every channel the field can change. '--spring-press'
- `src/components/_shared/field/control.css:88` clock '--spring-press-duration'. The invalid rung re-points BOTH below.
- `src/components/_shared/field/control.css:95` --field-control-duration: var(--spring-press-duration);
- `src/components/_shared/field/control.css:96` --field-control-ease: var(--spring-press);
- `src/components/dialog/styles.css:136` background-color var(--spring-press-duration) var(--spring-press),
- `src/components/dialog/styles.css:137` scale var(--spring-press-duration) var(--spring-press);


**atlas** (37 lines):

- `src/charts/geo/GeoChoropleth.css:72` transition: opacity var(--spring-press-exit-duration) var(--ease-out); [u/o65-maps-atlas]
- `src/charts/geo/GeoChoropleth.css:124` animation: geo-select-fade var(--spring-press-exit-duration) var(--ease-out) both; [u/o65-maps-atlas]
- `src/design/recipes/affordance.css:55` transition: scale var(--spring-press-exit-duration) var(--ease-out); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/design/recipes/affordance.css:59` transition: scale var(--spring-press-duration) var(--spring-press); [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/design/tokens/motion.css:46` ('--spring-press' on '--spring-press-duration', the release on '--spring-press-exit-duration'), and [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/interaction/EntityDetail.vue:1301` transition: text-decoration-color var(--spring-press-duration) var(--spring-press); [u/o65-maps-atlas]
- and 31 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**sci dashboards** (11 lines):

- `dashboards/demand/features/product-mix/ProductMixPlate.vue:480` transition: transform var(--spring-press-duration) var(--spring-press); [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/vft-germination/features/germination/CensusBrush.vue:298` transform var(--spring-press-duration) var(--spring-press); [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/vft-germination/features/taxonomy/TaxonomyApparatus.vue:518` transition: transform var(--spring-press-duration) var(--spring-press); [u/p3-sci, u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ChangesPopover.vue:131` transition: background-color var(--spring-press-duration, 200ms) var(--spring-press, ease); [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ChangesPopover.vue:141` transition: background-color var(--spring-press-duration, 200ms) var(--spring-press, ease); [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- `dashboards/svf/tool/docks/ToolDocks.vue:556` transition: background-color var(--spring-press-duration, 200ms) var(--spring-press, ease); [u/o68-int1-sci, u/o68-mapdata-sci, u/o68-figs-sci]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**Home Assistant** (14 lines):

- `frontend/src/styles/motion/tokens.css:24` --spring-press: var(--l-motion-spring-press); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/motion/tokens.css:32` --spring-press-settle: var(--l-motion-spring-press-settle); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/styles/motion/tokens.css:69` --spring-press-settle: 0s; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/css/home.css:86` transition: translate var(--spring-press-duration) var(--spring-press); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/css/slide.css:155` clip-path var(--spring-press-duration) var(--spring-press); [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/css/slide.css:199` transition: transform var(--spring-press-duration) var(--spring-press); [apx/home-away-r5, master, apx/ui-r16]
- and 8 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**value.js** (11 lines):

- `demo/picker/controls/ComponentSliders/ComponentSliders.vue:394` transition: transform var(--spring-press-duration) var(--spring-press), [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:394` * scale — a SPATIAL press leg, so it rides '--spring-press' at the [origin/master, val-431]
- `demo/picker/controls/ComponentSliders/ConsoleRail.vue:397` transform var(--spring-press-duration) var(--spring-press); [origin/master, val-431]
- `demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:548` scale var(--spring-press-duration, 120ms) var(--spring-press, ease-out); [origin/master, val-431]
- `demo/workbenches/extract/ImageEyedropper/ImageEyedropper.vue:555` scale var(--spring-press-duration, 120ms) var(--spring-press, ease-out); [origin/master, val-431]
- `e2e/smoke/oracles/o16-computed-cascade.spec.ts:110` * The live rail-item press leg — transform '--spring-press' @ the [origin/master, val-431]
- and 5 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**fourier** (8 lines):

- `web/src/components/equation/EquationResult.vue:259` transition: opacity var(--duration-control) var(--ease-out), transform var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/equation/EquationView.vue:1054` transition: color var(--duration-control) var(--spring-press), background-color var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/equation/convergence/ConvergenceLegend.vue:109` background-color var(--duration-control) var(--spring-press), [origin/master]
- `web/src/components/equation/convergence/ConvergenceTimeline.vue:155` transition: opacity var(--duration-control) var(--ease-out), transform var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/morph/HarmonicLevelGrid.vue:372` transition: color var(--duration-control) var(--spring-press); [origin/master]
- `web/src/components/equation/EquationView.vue:1054` transition: color var(--spring-press-duration) var(--spring-press), background-color var(--spring-press-duration) var(--spring-press); [f62g]
- and 2 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**gaggle** (4 lines):

- `dashboard/proto/F2/style.css:196` fill var(--spring-press-duration, 0.12s) var(--spring-press, ease-out); [site-r-w6]
- `dashboard/proto/F4/style.css:227` background-color var(--spring-press-duration) var(--spring-press); [site-r-w6]
- `dashboard/proto/F4/style.css:342` background-color var(--spring-press-duration) var(--spring-press); [site-r-w6]
- `dashboard/scripts/capture/timings-tsv.mjs:29` if (/^hover/.test(n)) return ["small state: --spring-press / --duration-control", 120, exit]; [site-r-w6]

**invitation and tracker** (20 lines):

- `src/deck/Card.vue:96` transition: transform var(--spring-press-ms) var(--spring-press); [master]
- `src/deck/Card.vue:228` translate 420ms var(--spring-press), [master]
- `src/deck/faces/MenuFace.vue:57` transition: translate 420ms var(--spring-press); [master]
- `src/deck/faces/Reply.vue:411` grid-template-rows 360ms var(--spring-press), [master]
- `src/deck/faces/Reply.vue:412` margin 360ms var(--spring-press), [master]
- `src/deck/faces/Reply.vue:465` scale var(--spring-press-ms) var(--spring-press); [master]
- and 14 more lines (`readings/hits.tsv`, `readings/props.tsv`)

Built copies of glass, not readers: Home Assistant 4 files.

*Keys:* `press` (lines matching `--spring-press`).

**Reading.** **Kept, on glass's own readers (round 2).** Round 1 rested the keep on the sites' use, which the owner's 2026-07-16 ruling does not count. The reason is inside glass: 21 `src` files read `--spring-press` on the base, and most time state changes that are not the press W-R.1 deletes. The ladder's fills and shadows (`src/styles/glass/ladder.css:66-67`, `:92-93`, `:108-109`, `:136-137`, `:155`), the field control's ease (`_shared/field/control.css:96`), the slider's fill (`slider/styles.css:415`), the sortable list's lift and settle (`sortable-list/styles.css:47`, `:144-145`, `:159`, `:176-177`, `:223-226`, `:244`) and the dialog's rebuff (`dialog/styles.css:237`, `:241`) all read it. So after the press deletion readers remain, and OQ-5's own condition keeps the preset. The sites also time their own transitions with it (atlas, the sci dashboards, Home Assistant, value.js, fourier, gaggle, the invitation's `master`), which is not the reason.

**MIGRATION.** Not removed: no row. If the lane finds the curve should be renamed for what it now times (a state change, not a press), that rename is its own row with each site line.

### --scale-hover, the grain, the enter blurs, --lq-stretch-*, the second slide, .is-cel

**Definition on release/11.2.0.** `--scale-hover` (`tokens/scale-paper.css:9`); `--glass-grain-opacity` (`tokens/glass-fx.css:10`) and `--glass-grain-engage-duration` (`:22`); `--lq-enter-blur` (`glass/liquid-enter.css:48`), `--glass-reveal-blur` (`glass/reveal.css`), `--enter-overlay-blur`, `--enter-menu-blur`, `--enter-tooltip-blur` (`tokens/motion-registers.css:73-87`), `--top-layer-enter-blur` (`tokens/scroll-tokens.css:70`); `--lq-stretch-x` and `--lq-stretch-y` (`liquid-enter.css:52-53`, `reveal.css:84-85`); `--enter-overlay-slide` and `--enter-menu-slide` (`motion-registers.css:74`, `:81`); `.is-cel` and `gl-cel-slam` (`liquid-enter.css:122-126`).

Glass readers on the tree, by file: src 23, tests-visual 4, tests 5, demo 4. Code lines in `src` (comments left out), the first 6 of 68:

- `src/components/dialog/styles.css:145` scale: var(--scale-hover);
- `src/components/dock/styles/controls/tab-button.css:76` gleam. It never scales (U/B8r I-2, atlas MO-09): the '--scale-hover-dock'
- `src/components/dock/styles/shell.css:81` instant the morph it preceded began. '--scale-hover-dock' itself is a
- `src/components/timeline/Timeline.vue:73` const raw = getComputedStyle(el).getPropertyValue("--scale-hover").trim();
- `src/components/timeline/Timeline.vue:491` '--scale-hover' and paired reciprocally so the swell preserves volume. It is
- `src/components/timeline/Timeline.vue:675` scale: var(--scale-hover);


**atlas** (1 line):

- `src/design/tokens/color.css:437` glass-ui 4.2.0 RETIRED the old 3.10.0 '--glass-grain-opacity-plate' rung (grep the dist: [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**Home Assistant** (1 line):

- `frontend/src/styles/scale.css:9` --enter-overlay-slide: 8px; [apx/home-away-r5, master, apx/ui-r16]

**value.js** (2 lines):

- `demo/shell/dock/Dock.vue:536` tile at 0.04 alpha, under '--glass-grain-opacity' 0.025): about 0.1 % ink, [origin/master, val-431]
- `demo/shell/dock/Dock.vue:546` --glass-grain-opacity: 0; [origin/master, val-431]

**fourier** (2 lines):

- `web/src/components/visualization/VisualizationView.vue:1373` transform: translateX(var(--enter-overlay-slide, 0.5rem)); [origin/master]
- `web/src/components/visualization/VisualizationView.vue:1375` transform: translateX(var(--enter-overlay-slide, 0.5rem)); [f62g]

**daraksha** (9 lines):

- `src/scripture/HeadDock.vue:181` --glass-grain-opacity: 0; [origin/master, ship-1204]
- `src/scripture/PhraseTray.vue:380` --glass-grain-opacity: 0; [origin/master, ship-1204]
- `src/shell/Gloss.vue:180` --enter-overlay-blur: 0px; [origin/master]
- `src/shell/Gloss.vue:183` --lq-stretch-x: 1; [origin/master]
- `src/shell/Gloss.vue:184` --lq-stretch-y: 1; [origin/master]
- `src/shell/Gloss.vue:180` --lq-stretch-x: 1; [ship-1204]
- and 3 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**slides** (4 lines):

- `src/deck/DeckSettings.vue:159` hover / open growth ('--scale-hover-dock', '--dock-active-scale' on [npig]
- `src/deck/DeckSettings.vue:165` --scale-hover-dock: 1; [npig]
- `src/views/HomeView.vue:126` opacity: var(--glass-grain-opacity, 0.025); [npig]
- `src/views/HomeView.vue:147` opacity: var(--glass-grain-opacity, 0.045); [npig]

**invitation and tracker** (2 lines):

- `src/parts/tokens.css:93` @keyframes glass-reveal-out{from{scale: 1 1;opacity: 1;filter: blur(0);}to{scale: calc(var(--glass-reveal-enter-scale,0.94) * var(--lq-stretch-x,1.06) [text-1205]
- `src/parts/tokens.css:96` @keyframes glass-reveal-out{from{scale: 1 1;opacity: 1;filter: blur(0);}to{scale: calc(var(--glass-reveal-enter-scale,0.94) * var(--lq-stretch-x,1.06) [refine]

**speedtest** (1 line):

- `src/design/index.css:316` scale: var(--scale-hover); [glass-10.1]

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `--scale-hover`, `glass-grain`, `enter-blur`, `--lq-stretch`, `enter-slide`, `is-cel`.

**Reading.** speedtest reads `--scale-hover` (`src/design/index.css:316`). value.js and daraksha set `--glass-grain-opacity: 0`; slides reads it with fallbacks. daraksha sets `--enter-overlay-blur: 0px` at `origin/master` only, and `--lq-stretch-x`/`-y: 1` (`src/shell/Gloss.vue`). Home Assistant sets `--enter-overlay-slide: 8px` (`styles/scale.css:9`), daraksha `4px`, fourier reads it with a fallback. The invitation's `src/parts/tokens.css:96` is a copied keyframe of its own. No site uses `.is-cel`.

**MIGRATION.** Removed: the hover lift's scale, the plate grain, every enter blur, the squish channels, the second slide of an overlay that scales, and `.is-cel`. Each site line above sets or reads a token that no longer exists and is deleted: speedtest one, value.js one, daraksha up to five, slides two, Home Assistant one, fourier one.

## 10. Specular's two deprecations

`design/specular/RULING.md` item 4 left both in place through 11.x as deprecated, and BM-9's list did not carry them.

### .glass-capsule-hover outside a dock

**Definition on release/11.2.0.** Matched only inside a dock, by the dock clip (`src/styles/glass/glass-capsule.css:124`, `.glass-dock .dock-icon-button.glass-capsule-hover`). Glass still writes it on Button (`Button.vue:120`), Chip (`chipVariants.ts:6`), Configurator's preset chips (`Configurator.vue:431`), DockControl (`DockControl.vue:93`) and others.

Glass readers on the tree, by file: src 9, tests-visual 1, tests 5. Code lines in `src` (comments left out), the first 6 of 12:

- `src/components/button/Button.vue:120` interactiveGlass.value && "glass-capsule-hover",
- `src/components/chip/chipVariants.ts:6` "glass-chip--interactive glass-capsule-hover focus-ring cursor-pointer disabled:pointer-events-none disabled:cursor-not-allowed disabled:opa
- `src/components/configurator/Configurator.vue:431` 'configurator-preset-chip glass-capsule glass-capsule-hover shadow-cartoon focus-ring shrink-0 px-3 py-1 text-micro font-medium text-foregro
- `src/components/dock/DockControl.vue:93` "dock-icon-button glass-capsule-hover",
- `src/components/select/SelectTrigger.vue:46` field) + '.glass-capsule-hover' (names a hover-answering capsule; the hover is
- `src/components/select/SelectTrigger.vue:64` 'control-surface glass-control-edge glass-capsule-hover h-(--control-h-md)',


**Home Assistant** (1 line):

- `tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5` * ('.glass-capsule-hover:hover') raises the capsule's specular catch-light, which lifts the band [apx/home-away-r5, master, apx/ui-r16]

**value.js** (1 line):

- `demo/shared/ui/ColorSpaceSelector.vue:320` * '.glass-capsule-hover'). The colour-space TITLE is not a picker plate (the [origin/master, val-431]

**keyframes.js** (1 line):

- `demo/components/instrument/pane/channel-controls/EasingField.vue:40` class="control-surface glass-control-edge glass-capsule-hover tap-squish focus-ring transition-control flex h-(--control-h-md) w-full min-w-0 cursor-p [origin/master, kf662]

Built copies of glass, not readers: Home Assistant 13 files.

*Keys:* `glass-capsule-hover` (lines matching `glass-capsule-hover`).

**Reading.** keyframes.js writes it on a control outside a dock (`demo/components/instrument/pane/channel-controls/EasingField.vue:40`), where it matches nothing. Home Assistant's chips carry it through glass's `chipVariants` (`frontend/src/tiles/chip.ts:34`), and its hover witness's comment names it (`tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5`). value.js names it in a comment.

**MIGRATION.** Glass writes `.glass-capsule-hover` only on a dock seat, and the class means nothing elsewhere. keyframes.js deletes it from `EasingField.vue:40`; Home Assistant corrects its witness's comment.

### The Button's --glass-btn-press-t write

**Definition on release/11.2.0.** Written by Button through `useLiquidPress` (`src/components/button/Button.vue:112`), registered at `src/styles/tokens/property-regs-specular.css:46`, read only under `.glass-specular-track` (`glass/material.css:231`).

Glass readers on the tree, by file: src 5, tests-visual 5, tests 2. Code lines in `src` (comments left out), the first 6 of 8:

- `src/components/button/Button.vue:112` pressVar: "--glass-btn-press-t",
- `src/styles/glass/material.css:220` '--glass-btn-press-t' spring drive, which an armed surface's own press
- `src/styles/glass/material.css:223` rest. '--glass-btn-press-t' defaults 0 (property-regs.css), so an unwritten
- `src/styles/glass/material.css:231` var(--glass-btn-press-t, 0)
- `src/styles/glass/material.css:287` dark arm mirrors the base press-couple 'max()' so the '--glass-btn-press-t'
- `src/styles/glass/material.css:294` var(--glass-btn-press-t, 0)


**value.js** (2 lines):

- `demo/shared/ui/SwatchButton.vue:151` fine pointers only) and glass's press ('--glass-btn-press-t', which the [origin/master, val-431]
- `demo/shared/ui/SwatchButton.vue:175` --watercolor-wet: max(var(--swatch-hover), var(--glass-btn-press-t, 0)); [origin/master, val-431]

Built copies of glass, not readers: Home Assistant 6 files, value.js 2 files.

*Keys:* `--glass-btn-press-t`.

**Reading.** value.js reads it for its swatch's wet look: `var(--glass-btn-press-t, 0)` at `demo/shared/ui/SwatchButton.vue:175`. After the removal the fallback 0 holds, so the swatch keeps its hover wetness and loses its press wetness.

**MIGRATION.** Button no longer writes `--glass-btn-press-t` (it goes with the press and the gleam). value.js reads the press from the Button's `:active` state instead (`SwatchButton.vue:175`), and lists the property the `:active` rule changes in that element's `transition`, so the press eases in rather than landing in one frame.

## 11. The `./sidebar` demotion (COLO-2)


### ./sidebar

**Definition on release/11.2.0.** `package.json:243` publishes `src/composables/sidebar/index.ts`: `useScrollTracker`, `useSidebarFollow`, `useSidebarState`, `useTreeIndex`, `buildTreeIndex`, `isActive`, `isInActiveChain`, `useScrollTo`, `useClickDelegate`, `useLazyLoader`, and their types. No `src` file outside the module imports it (L13's premise holds); the demo's shell is its one other reader.

Glass readers on the tree, by file: demo 2, scripts 1, tests 6. No code line in `src` outside comments.


**fourier** (2 lines):

- `web/src/components/paper/PaperView.vue:12` import { useSidebarState } from "@mkbabb/glass-ui/sidebar"; [origin/master, f62g]
- `web/src/components/paper/paperToc.ts:25` import type { GenericSidebarState } from "@mkbabb/glass-ui/sidebar"; [origin/master, f62g]

*Keys:* `sidebar`.

**Reading.** **fourier imports it**: `useSidebarState` (`web/src/components/paper/PaperView.vue:12`) and the type `GenericSidebarState` (`web/src/components/paper/paperToc.ts:25`), on both refs.

**The ruled removal (round 2).** COLO-2 demotes the whole module to the demo and drops `./sidebar` (`BJ/waves/BAND-COLOCATION.md:261-275`). BJ already met fourier's import and recast the wave under the consumer-updates ruling: "the census can never clear; the precondition recasts" (RU-12 RT11, `REFABLE-RU-12.md:99`), so fourier gets a site row rather than a kept door. Round 1's main row kept `useSidebarState` exported for fourier alone; under the owner's 2026-07-16 ruling that is no reason, and the census finds no merit of glass's own (no `src` reader, no precept, no part that composes it). The removal is the main row, and keeping `useSidebarState` is the conditional, for the owner's word only.

**MIGRATION.** `@mkbabb/glass-ui/sidebar` is removed; its helpers live in glass's demo. Copy `useSidebarState`, its types and the tree index it uses into your source. fourier changes `PaperView.vue:12` and `paperToc.ts:25`.

## 12. Z-27's removal halves


### --configurator-stage-min

**Definition on release/11.2.0.** `src/styles/tokens/sizing-config.css:49`, read at `configurator/styles.css:321`.

Glass readers on the tree, by file: demo 1, src 3. Code lines in `src` (comments left out):

- `src/components/configurator/styles.css:321` minmax(var(--configurator-stage-min, 18rem), auto)
- `src/styles/tokens/sizing-config.css:49` --configurator-stage-min: 18rem; /* 288px — the mobile live-specimen stage floor */

Site readers: none at any ref read.

Built copies of glass, not readers: Home Assistant 4 files, value.js 2 files.

*Keys:* `--configurator-stage-min`.

**Reading.** No site reads or sets it.

**MIGRATION.** Removed: the Configurator's stage yields to its controls. No site changes a line.

### disableTransitions and setDisableTransitions

**Definition on release/11.2.0.** DarkModeToggle's prop at `src/components/dark-mode-toggle/DarkModeToggle.vue:14`; `useGlobalDark().setDisableTransitions` at `src/composables/dark/useGlobalDark.ts:43`, `:171`.

Glass readers on the tree, by file: src 2, tests-visual 1, tests 1. Code lines in `src` (comments left out), the first 6 of 13:

- `src/components/dark-mode-toggle/DarkModeToggle.vue:14` disableTransitions?: boolean;
- `src/components/dark-mode-toggle/DarkModeToggle.vue:19` disableTransitions: false,
- `src/components/dark-mode-toggle/DarkModeToggle.vue:24` const { isDark, toggleDark, setDisableTransitions } = useGlobalDark();
- `src/components/dark-mode-toggle/DarkModeToggle.vue:37` watchEffect(() => setDisableTransitions(props.disableTransitions));
- `src/composables/dark/useGlobalDark.ts:41` disableTransitions: Ref<boolean>;
- `src/composables/dark/useGlobalDark.ts:43` setDisableTransitions: (value: boolean) => void;


**atlas** (26 lines):

- `src/platform/chrome/dock/Dock.vue:100` disableTransitions?: boolean; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:108` disableTransitions: true, [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:663` :disable-transitions="disableTransitions" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:675` <DockThemeToggle hint="right" :disable-transitions="disableTransitions" /> [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:729` :theme="themeInList ? { disableTransitions } : undefined" [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/Dock.vue:762` <DockThemeToggle v-if="!themeInList" data-dock-cell="theme" :disable-transitions="disableTransitions" /> [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas]
- `src/platform/chrome/dock/components/DockFoot.vue:25` const { ctx, disableTransitions } = defineProps<{ [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- `src/platform/chrome/dock/components/DockFoot.vue:29` disableTransitions: boolean; [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]
- and 18 more lines (`readings/hits.tsv`, `readings/props.tsv`)

**fourier** (1 line):

- `web/src/components/layout/DarkModeToggle.vue:66` * "dock") and 'disableTransitions'. That is the WHOLE surface — no slot, no [origin/master, f62g]

**gaggle** (3 lines):

- `dashboard/scripts/test/report/rw5shell.test.ts:10` // 5.1 the theme seat: no word "Theme", an accessible name, and glass's disable-transitions never passed [site-r-w6]
- `dashboard/scripts/test/report/rw5shell.test.ts:183` it("no seat says Theme; the toggle is named and never passes disable-transitions", () => { [site-r-w6]
- `dashboard/scripts/test/report/rw5shell.test.ts:186` expect(code).not.toMatch(/disable-transitions\|disableTransitions/); [site-r-w6]

**invitation and tracker** (2 lines):

- `admin/App.vue:54` <DarkModeToggle size="md" :disable-transitions="false" class="theme" /> [text-1205, refine, master]
- `admin/App.vue:54` <DarkModeToggle :disable-transitions="false"> (imported from glass) [text-1205, refine, master]

Built copies of glass, not readers: Home Assistant 4 files.

*Keys:* `disableTransitions`, `DarkModeToggle-disableTransitions` (lines matching `disable-transitions|disableTransitions|setDisableTransitions`).

**Reading.** atlas passes `:disable-transitions` to glass's DarkModeToggle (`src/platform/chrome/dock/components/DockThemeToggle.vue:29`) and threads a `disableTransitions` prop of its own through its dock (`Dock.vue:100-762`). The tracker passes `:disable-transitions="false"` (`admin/App.vue:54`). fourier names it in a comment; gaggle asserts its absence in a test. The removal waits for BM-1's crossfade (T-27).

**MIGRATION.** Removed: every theme flip is one crossfade; mark an element `data-allow-motion` to keep its own transition through the flip. atlas deletes `:disable-transitions` at `DockThemeToggle.vue:29` and may retire its own prop; the tracker deletes its attribute.

### WARP_RESPONSE, WARP_ZETA and the warp's response and zeta options

**Definition on release/11.2.0.** `src/components/constellation/constants.ts:48-49`, exported from `./constellation`; `ConstellationWarpConfig.response` and `.zeta`.

Glass readers on the tree, by file: src 3, tests 1. Code lines in `src` (comments left out), the first 6 of 11:

- `src/components/constellation/constants.ts:48` export const WARP_RESPONSE = 0.55;
- `src/components/constellation/constants.ts:49` export const WARP_ZETA = 1.0;
- `src/components/constellation/constellationInteraction.ts:19` WARP_RESPONSE,
- `src/components/constellation/constellationInteraction.ts:20` WARP_ZETA,
- `src/components/constellation/constellationInteraction.ts:48` const warp: ConstellationWarpConfig = { response: WARP_RESPONSE, zeta: WARP_ZETA };
- `src/components/constellation/constellationInteraction.ts:59` warp.response = readNum("--constellation-warp-response", WARP_RESPONSE);

Site readers: none at any ref read.

*Keys:* `warp`.

**Reading.** No site reads them. The constellation README documents two knobs that leave with `response` and `zeta`: `--constellation-warp-response` and `--constellation-warp-zeta` (`src/components/constellation/README.md:418-419`). No site sets either.

**MIGRATION.** Removed: `WARP_RESPONSE`, `WARP_ZETA`, `ConstellationWarpConfig`'s `response` and `zeta`, and the `--constellation-warp-response` and `--constellation-warp-zeta` knobs. The warp takes `ConstellationWarpConfig.spring`, a spring preset name. No site changes a line.

### DISSOLVE_DIALECTS, dissolveDialect and their types

**Definition on release/11.2.0.** `src/composables/motion/dissolve/dissolveGrammar.ts:27-52`, on `./motion-core`.

Glass readers on the tree, by file: src 1, tests 1. Code lines in `src` (comments left out):

- `src/composables/motion/dissolve/dissolveGrammar.ts:27` export type DissolveDialect =
- `src/composables/motion/dissolve/dissolveGrammar.ts:40` export interface DissolveDialectRow {
- `src/composables/motion/dissolve/dissolveGrammar.ts:41` readonly dialect: DissolveDialect;
- `src/composables/motion/dissolve/dissolveGrammar.ts:52` export const DISSOLVE_DIALECTS: readonly DissolveDialectRow[] = [
- `src/composables/motion/dissolve/dissolveGrammar.ts:96` export function dissolveDialect(dialect: DissolveDialect): DissolveDialectRow {
- `src/composables/motion/dissolve/dissolveGrammar.ts:97` const row = DISSOLVE_DIALECTS.find((r) => r.dialect === dialect);

Site readers: none at any ref read.

*Keys:* `dissolve-dialects`.

**Reading.** No site reads them.

**MIGRATION.** Removed, no successor; the dismissal glass builds is the toast's vaporize (the `.glass-vaporize` class). Round 1 also pointed readers to `VAPORIZE_CONSTANTS`, which section 14's P-6 pass proposes to stop exporting; the pointer is dropped so the two rows agree. No site changes a line.

### SelectTrigger's `w-full` and EasingCurve's `travel`

**Definition on release/11.2.0.** `w-full` in SelectTrigger's class list (`src/components/select/SelectTrigger.vue:71`); `travel` at `src/components/easing/EasingCurve.vue:48`. Both are W-L.1's 11.0.0 rows, still unbuilt on release/11.2.0.

Glass readers on the tree, by file: src 1. Code lines in `src` (comments left out):

- `src/components/easing/EasingPicker.vue:447` <EasingCurve :travel="travel"> (glass)

Site readers: none at any ref read.

*Keys:* `EasingCurve-travel`.

**Reading.** No site sets `travel`. Every SelectTrigger at every site fills its container today; this census does not read which of them rely on it.

**MIGRATION.** SelectTrigger sizes to its content; add `class="w-full"` where a full-width trigger is meant (a LabeledField still fills). EasingCurve's `travel` is removed; its marker sits on the stroke at `progress`. Each site reads its Select triggers at the release candidate.

### The cut cap's tokens (W-I.1)

**Definition on release/11.2.0.** `--dock-cap-rest` and `--dock-cap-cut` (`src/components/dock/styles/run.css:765-785` on the base, moved five lines by `bd36094db`), the `gl-dock-cap-*` keyframes, the `--dock-run` scroll timeline.

Glass readers on the tree, by file: src 4, tests-visual 3, tests 3. Code lines in `src` (comments left out), the first 6 of 104:

- `src/components/dock/styles/capsule.css:67` --_dock-capsule-corner: var(--dock-cap-rest);
- `src/components/dock/styles/capsule.css:199` border-start-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m))
- `src/components/dock/styles/capsule.css:200` var(--dock-cap-rest);
- `src/components/dock/styles/capsule.css:201` border-end-start-radius: calc(var(--dock-cap-rest) / var(--_dock-capsule-m))
- `src/components/dock/styles/capsule.css:202` var(--dock-cap-rest);
- `src/components/dock/styles/capsule.css:205` border-start-start-radius: var(--dock-cap-rest)


**Home Assistant** (1 line):

- `tests/frontend/unit/tiles/views_r11_look.test.ts:71` expect(tabs).not.toMatch(/--dock-cap-cut/); [apx/home-away-r5, master, apx/ui-r16]

**value.js** (3 lines):

- `e2e/smoke/fixtures/dock.ts:94` // animations (the dock plate's 'gl-dock-cap-inline-*', endTime "100%"), [origin/master, val-431]
- `e2e/smoke/fixtures/dock.ts:218` // animations (the dock plate's 'gl-dock-cap-inline-*', endTime "100%"), [origin/master, val-431]
- `e2e/smoke/oracles/o18-contrast-census.spec.ts:1515` // ('gl-dock-cap-inline-*') run on a scroll/view timeline, whose [origin/master, val-431]

**gaggle** (1 line):

- `dashboard/src/App.vue:175` --dock-cap-cut: var(--radius-dock); [tranche-c]

*Keys:* `cut-cap` (lines matching `--dock-cap-(?:rest|cut)|gl-dock-cap-|--dock-run(?![-\w])`).

**Reading.** gaggle sets `--dock-cap-cut` at `tranche-c` only (`dashboard/src/App.vue:175`); Home Assistant's test asserts its absence; value.js names the keyframes in e2e comments. `--dock-run-gap` and the other `--dock-run-*` tokens are different names and stay.

**MIGRATION.** Removed: the plate is a stadium at every rest. gaggle's `tranche-c` deletes its `--dock-cap-cut` line.

### R-314: exports removed in earlier majors with no MIGRATION row

**Definition on release/11.2.0.** `critical-partition`, `useBloomUp`, `useDockFission`, `useDockContextSilhouette`, `useLiquidSpine` and `docs/canon/primitives.json` are not published on release/11.2.0; glass names some of them in comments only.

Glass readers on the tree, by file: demo 1, src 2, tests 1. No code line in `src` outside comments.

Site readers: none at any ref read.

*Keys:* `earlier-major`.

**Reading.** No site reads any of them. Which major removed each (round 2; `git log -S` on release/11.2.0's history over `src` and `package.json`, and the package's `MIGRATION.md` on the base):

- `useBloomUp` already has its row: `MIGRATION.md:1103` and `:2050` (removed in 8.0.0, no successor). R-314 needs nothing for it.
- `useDockContextSilhouette` has its row too: `MIGRATION.md:4398` records it as never exported. Nothing to add.
- `useDockFission` and `critical-partition` were last touched by `490cc46e3`, "land the Glass 7 component, motion, material, and public-surface cut" (2026-07-16), first contained in `v7.0.0`: their rows go under 7.0.0.
- `useLiquidSpine` and `docs/canon/primitives.json`: no commit on this history names them in `src` or `package.json`, so their major is not found here; each row goes under the earliest major that no longer has it, which the lane reads from the published tarballs.

**MIGRATION.** `useDockFission` and `critical-partition` get a "removed, no successor" line under 7.0.0; `useLiquidSpine` and `docs/canon/primitives.json` get one under the major the lane finds; `useBloomUp` and `useDockContextSilhouette` already have theirs. No site changes a line.

### R-338: MetricStack and the metric files move to speedtest

**Definition on release/11.2.0.** `./metric` (`package.json:379`) publishes `Metric`, `MetricRow`, `MetricStack`, `coalesceMetric`, `metricPolarity` (`src/components/metric/index.ts:1-4`) and `components/metric/styles.css`. `MetricCell`, the "metric-cell" of R-338's wording, left in 8.0.0 (`MIGRATION.md:2133`).

Glass readers on the tree, by file: demo 1, src 6, tests 3. Code lines in `src` (comments left out):

- `src/components/metric/MetricStack.vue:6` defineOptions({ name: "MetricStack" });
- `src/components/metric/README.md:4` '@mkbabb/glass-ui/metric'.
- `src/components/metric/README.md:11` <MetricStack density="compact">
- `src/components/metric/README.md:14` </MetricStack>
- `src/components/metric/README.md:22` 'MetricRow' and 'MetricStack' are pure layout composers: subgrid placement and one
- `src/components/metric/index.ts:3` export { default as MetricStack } from "./MetricStack.vue";


**atlas** (1 line):

- `src/interaction/HoverCard.vue:50` // facility, sourced from 'selectedKeys'; the J-ABSORB MetricStack-absorption residual is UNCHANGED). [u/o65-maps-atlas, u/o68-figs-atlas, u/rc4-atlas, u/lv-atlas]

**Home Assistant** (8 lines):

- `frontend/src/tiles/climate.ts:19` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/detail.ts:19` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/dial.ts:25` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/room_presence.ts:16` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master]
- `frontend/src/tiles/row_reading.ts:10` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/schedule/rings.ts:23` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/zone.ts:14` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/home-away-r5, master, apx/ui-r16]
- `frontend/src/tiles/room_presence.ts:18` import { Metric } from "@mkbabb/glass-ui/metric"; [apx/ui-r16]

**fourier** (5 lines):

- `web/src/components/equation/EquationTools.vue:23` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/gallery/GalleryAdminBanner.vue:7` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/morph/MorphShapePreview.vue:106` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/visualization/EditorControlsDock.vue:14` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]
- `web/src/components/visualization/EquationPanel.vue:15` import { Metric } from "@mkbabb/glass-ui/metric"; [origin/master, f62g]

**gaggle** (6 lines):

- `dashboard/src/App.vue:13` import { Metric } from "@mkbabb/glass-ui/metric"; [site-r-w6]
- `dashboard/src/roles/total/ItemsView.vue:12` import { Metric } from "@mkbabb/glass-ui/metric"; [site-r-w6]
- `dashboard/src/roles/total/NowView.vue:11` import { Metric, MetricRow, MetricStack } from "@mkbabb/glass-ui/metric"; [site-r-w6]
- `dashboard/src/roles/total/NowView.vue:157` <MetricStack v-else-if="split.length"> [site-r-w6]
- `dashboard/src/roles/total/NowView.vue:159` </MetricStack> [site-r-w6]
- `dashboard/src/roles/total/RunView.vue:10` import { Metric } from "@mkbabb/glass-ui/metric"; [site-r-w6]

**invitation and tracker** (6 lines):

- `admin/pages/MessagesPage.vue:10` import { Metric, MetricRow, MetricStack } from "@mkbabb/glass-ui/metric"; [text-1205, refine, master]
- `admin/pages/MessagesPage.vue:77` <MetricStack class="ledger"> [text-1205, refine, master]
- `admin/pages/MessagesPage.vue:80` </MetricStack> [text-1205, refine, master]
- `admin/pages/RepliesPage.vue:9` import { Metric, MetricRow, MetricStack } from "@mkbabb/glass-ui/metric"; [text-1205, refine, master]
- `admin/pages/RepliesPage.vue:96` <MetricStack class="ledger"> [text-1205, refine, master]
- `admin/pages/RepliesPage.vue:99` </MetricStack> [text-1205, refine, master]

**speedtest** (9 lines):

- `src/components/dashboard/ResultDetailSheet.vue:7` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/components/survey/SurveyResultDock.vue:185` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/features/speedtest/ui/ResultStack.vue:147` import { Metric, type MetricSize } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/features/speedtest/ui/SharedResultView.vue:122` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `src/features/speedtest/ui/SpeedtestResults.vue:639` import { Metric } from "@mkbabb/glass-ui/metric"; [glass-10.1]
- `tests/features/speedtest/ui/SharedResultView.test.ts:24` vi.mock("@mkbabb/glass-ui/metric", () => ({ [glass-10.1]
- `vite.config.mjs:500` // AV.W15 — '@mkbabb/glass-ui/metric' (Metric: the running loading plate and the stacked results [glass-10.1]
- `vite.config.mjs:512` include: ["@mkbabb/glass-ui/metric"], [glass-10.1]
- `vite.config.mjs:821` "@mkbabb/glass-ui/metric", [glass-10.1]

*Keys:* `MetricStack` (lines matching `glass-ui/metric|<MetricStack|MetricStack\b|MetricRow`).

**Reading.** **The ruling R-338 cites, read (round 2).** "Per the 2026-06-07 ruling" is the repatriation decision `docs/tranches/AW/audit/repatriation/_DECISION.md`. The owner's policy there: "speedtest-specific items should be REMOVED from glass-ui and placed natively within speedtest", and the test is "GENERIC ATOM vs DOMAIN-SPECIFIC COMPOSITION, not a raw consumer-count". Its verdicts: `metric-stack` (MetricStack and MetricRow), a "metric ledger stack", is a composition and REPATRIATES; `metric-badge` (now `Metric`), a value pill, is a generic atom and stays. So the ruled removal is MetricStack with MetricRow, and `Metric`, `coalesceMetric` and `metricPolarity` stay.

Round 1 proposed striking the move because MetricStack has readers beyond speedtest, which is the count the ruling sets aside and which the 2026-07-16 ruling disallows too. The census finds no merit of glass's own to set against the 2026-06-07 verdict: no `src` file composes MetricStack, and the June audit found no demo story. The removal is the main row. Readers that change: gaggle (`dashboard/src/roles/total/NowView.vue:11`, `:157`, at `site-r-w6`) and the tracker (`admin/pages/MessagesPage.vue:10`, `:77`; `admin/pages/RepliesPage.vue:9`, `:96`). speedtest imports neither at `glass-10.1`. Home Assistant, fourier and speedtest read `Metric` only, which stays.

**A conflict in the train.** T-41 (11.3.0, lane B28) builds a new layout on MetricStack, its rows across one line, for speedtest's ask. That builds on a part the next major removes; B28 should build it in speedtest's own copy, or the owner keeps MetricStack and this row is struck.

**MIGRATION.** `MetricStack` and `MetricRow` are removed from `@mkbabb/glass-ui/metric`; copy them into your source (with their part of `metric/styles.css`). `Metric`, `coalesceMetric` and `metricPolarity` stay. gaggle changes `NowView.vue:11`, and the tracker `MessagesPage.vue:10` and `RepliesPage.vue:9`.

### F-26's dropped picker prop

**Definition on release/11.2.0.** F-26 replaces EasingPicker with keyframes.js's newer picker in 11.4.0, and a prop the new picker drops is Z-27's.

**Reading.** No prop is named until F-26 is built; this census reads it at the next round.


## 13. Home Assistant's and the invitation's stylesheet paths, mapped

Each `dist/` path a site imports, the source file it copies on the tree (`vite.style-fold.ts:421-422`), and where W-G.7 puts it. "Foundation" paths stay (W-G.7 item 3). "Entry" paths move into the entry's `dist/styles/<entry>.css`. "Built" paths are emitted by the build, with no source file of the same name.

| site | line | `dist/` path | source on the tree | under W-G.7 |
| --- | --- | --- | --- | --- |
| Home Assistant | `frontend/src/core/sheet.css:23` | `styles/tokens.css` | `src/styles/tokens.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:24` | `styles/typography.css` | `src/styles/typography.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:25` | `styles/theme.css` | `src/styles/theme.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:26` | `styles/glass.css` | `src/styles/glass.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:27` | `styles/track-well.css` | `src/styles/track-well.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:28` | `styles/glass-specular-track.css` | `src/styles/glass-specular-track.css` | removed with the gleam (Z-7) |
| Home Assistant | `frontend/src/core/sheet.css:29` | `styles/paper.css` | `src/styles/paper.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:30` | `components/dock/styles/index.css` | `src/components/dock/styles/index.css` | entry: `./styles/dock` |
| Home Assistant | `frontend/src/core/sheet.css:31` | `components/dock/styles/controls.css` | `src/components/dock/styles/controls.css` | entry: `./styles/dock` |
| Home Assistant | `frontend/src/core/sheet.css:32` | `components/card/styles.css` | `src/components/card/styles.css` | entry: `./styles/card` |
| Home Assistant | `frontend/src/core/sheet.css:33` | `components/_shared/feedback/feedback-tone.css` | `src/components/_shared/feedback/feedback-tone.css` | shared partial; carried by each entry that needs it |
| Home Assistant | `frontend/src/core/sheet.css:34` | `components/_shared/feedback/dot-ring.css` | `src/components/_shared/feedback/dot-ring.css` | shared partial; carried by each entry that needs it |
| Home Assistant | `frontend/src/core/sheet.css:35` | `styles/transitions.css` | `src/styles/transitions.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:36` | `styles/animations.css` | `src/styles/animations.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:37` | `styles/viz-reveal.css` | `src/styles/viz-reveal.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:38` | `styles/scroll-driven.css` | `src/styles/scroll-driven.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:39` | `styles/scroll-choreography.css` | `src/styles/scroll-choreography.css` | not in W-G.7's foundation list; the lane places it |
| Home Assistant | `frontend/src/core/sheet.css:40` | `components/card/scroll.css` | `src/components/card/scroll.css` | entry: `./styles/card` |
| Home Assistant | `frontend/src/core/sheet.css:41` | `styles/scroll-chrome.css` | `src/styles/scroll-chrome.css` | keeps its path (BM-9) |
| Home Assistant | `frontend/src/core/sheet.css:42` | `styles/utilities.css` | `src/styles/utilities.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:43` | `components/_shared/menu/menu.css` | `src/components/_shared/menu/menu.css` | shared partial; carried by `./styles/menu` and `./styles/select` |
| Home Assistant | `frontend/src/core/sheet.css:44` | `components/button/styles.css` | `src/components/button/styles.css` | entry: `./styles/button` |
| Home Assistant | `frontend/src/core/sheet.css:45` | `components/tabs/styles/segmented.css` | `src/components/tabs/styles/segmented.css` | entry: `./styles/tabs` |
| Home Assistant | `frontend/src/core/sheet.css:46` | `components/tabs/styles/drag.css` | `src/components/tabs/styles/drag.css` | removed with the drag (BM-9) |
| Home Assistant | `frontend/src/core/sheet.css:47` | `components/sheet/styles.css` | `src/components/sheet/styles.css` | entry: `./styles/sheet` |
| Home Assistant | `frontend/src/core/sheet.css:48` | `components/dialog/styles.css` | `src/components/dialog/styles.css` | entry: `./styles/dialog` |
| Home Assistant | `frontend/src/core/sheet.css:49` | `components/slider/styles.css` | `src/components/slider/styles.css` | entry: `./styles/slider` |
| Home Assistant | `frontend/src/core/sheet.css:50` | `styles/components.css` | none | built (compiled component utilities); replaced by each entry's compiled utilities |
| Home Assistant | `frontend/src/core/sheet.css:51` | `styles/accessibility.css` | `src/styles/accessibility.css` | foundation |
| Home Assistant | `frontend/src/core/sheet.css:52` | `index.css` | none (a Vite sheet) | built (the root entry's Vite sheet); entry: `./styles/<entry>` per part |
| Home Assistant | `frontend/src/core/sheet.css:53` | `switch.css` | none (a Vite sheet) | built; entry: `./styles/switch` |
| Home Assistant | `frontend/src/core/sheet.css:54` | `control.css` | none (a Vite sheet) | built (a shared chunk's sheet); carried by each entry that needs it |
| Home Assistant | `frontend/src/core/sheet.css:55` | `toggle-group.css` | none (a Vite sheet) | built; entry: `./styles/toggle-group` |
| Home Assistant | `frontend/src/core/sheet.css:56` | `data-table.css` | none (a Vite sheet) | built; entry: `./styles/data-table` |
| Home Assistant | `frontend/src/core/sheet.css:57` | `collapsible.css` | none (a Vite sheet) | built; entry: `./styles/collapsible` |
| Home Assistant | `frontend/src/core/sheet.css:58` | `checkbox.css` | none (a Vite sheet) | built; entry: `./styles/checkbox` |
| Home Assistant | `frontend/src/core/sheet.css:59` | `radio-group.css` | none (a Vite sheet) | built; entry: `./styles/radio-group` |
| Home Assistant | `frontend/src/core/sheet.css:60` | `separator.css` | none (a Vite sheet) | built; entry: `./styles/separator` |
| Home Assistant | `frontend/src/core/sheet.css:61` | `status-dot.css` | none (a Vite sheet) | built; entry: `./styles/status-dot` |
| Home Assistant | `frontend/src/core/sheet.css:62` | `label.css` | none (a Vite sheet) | built; entry: `./styles/label` |
| Home Assistant | `frontend/src/core/sheet.css:63` | `labeled-field.css` | none (a Vite sheet) | built; entry: `./styles/labeled-field` |
| Home Assistant | `frontend/src/core/sheet.css:64` | `progress.css` | none (a Vite sheet) | built; entry: `./styles/progress` |
| Home Assistant | `frontend/src/core/sheet.css:65` | `number-field.css` | none (a Vite sheet) | built; entry: `./styles/number-field` |
| Home Assistant | `frontend/src/core/sheet.css:66` | `components/metric/styles.css` | `src/components/metric/styles.css` | entry: `./styles/metric` |
| invitation | `src/styles.css:5` | `styles/tokens.css` | `src/styles/tokens.css` | foundation |
| invitation | `src/styles.css:6` | `styles/theme/radius.css` | `src/styles/theme/radius.css` | foundation (a theme partial) |
| invitation | `src/styles.css:7` | `styles/theme/bridges.css` | `src/styles/theme/bridges.css` | foundation (a theme partial) |
| invitation | `src/styles.css:8` | `styles/theme/dark.css` | `src/styles/theme/dark.css` | foundation (a theme partial) |
| invitation | `src/styles.css:9` | `styles/glass.css` | `src/styles/glass.css` | foundation |
| invitation | `src/styles.css:10` | `styles/utilities/base.css` | `src/styles/utilities/base.css` | foundation |
| invitation | `src/styles.css:11` | `components/button/styles.css` | `src/components/button/styles.css` | entry: `./styles/button` |
| invitation | `src/styles.css:12` | `components/dock/styles/index.css` | `src/components/dock/styles/index.css` | entry: `./styles/dock` |
| invitation | `src/styles.css:13` | `components/dock/styles/controls.css` | `src/components/dock/styles/controls.css` | entry: `./styles/dock` |
| invitation | `src/styles.css:14` | `components/dark-mode-toggle/dark-mode-toggle.css` | `src/components/dark-mode-toggle/dark-mode-toggle.css` | entry: `./styles/dark-mode-toggle` |

## 14. W-L.6's whole-surface P-6 pass (proposals only)

**The census.** On release/11.2.0 the 64 JS entries publish 614 entry and name pairs, 477 distinct runtime names (`readings/surface.tsv`; types left out). Joined to every named import at the refs above (`readings/imports.tsv`) and to the demo's files: 200 names are read by a site, 40 by the demo only, and 237 by nobody (`readings/p6.tsv`). W-L.6 read 227 of 468 unread at 10.1.0, over a roster that also held chicago, scaena, bbnf-buddy, muster, words and bbnf-lang; this roster is the brief's ten sites plus the sci dashboards, speedtest and dns-analysis.

**The rule** is W-L.6 §3.2's, by kind: a component a site would mount is WIRED into a demo story; a composable or function is UNEXPORTED if `src` still calls it and DELETED if nothing does; a constant or table is UNEXPORTED; an entry left with no published name leaves `exports`. Read against BM's precepts (restraint, P5's compositor rule, the one selection mark), a few names carry a second reason, given in the last column.

**The names beyond the lists above** (200; the names sections 1 to 12 already remove are left out). The `src` column counts other `src` files that name it, barrels left out.

| entry | name | kind | `src` files | verdict | precept note |
| --- | --- | --- | --- | --- | --- |
| `.` | `alertVariants` | function | 1 | UNEXPORT |  |
| `.`, `./badge` | `badgeVariants` | function | 1 | UNEXPORT |  |
| `.`, `./command` | `CommandSeparator` | component | 2 | WIRE |  |
| `.`, `./menu` | `DropdownMenuGroup` | component | 2 | WIRE |  |
| `.`, `./select` | `SelectScrollButton` | component | 2 | WIRE |  |
| `.`, `./status-dot` | `STATUS_DOT_STATES` | constant | 0 | UNEXPORT |  |
| `.` | `TableEmpty` | component | 1 | WIRE |  |
| `.`, `./toast` | `ToastClose` | component | 2 | WIRE |  |
| `.`, `./toast` | `ToastDescription` | component | 2 | WIRE |  |
| `.`, `./toast` | `ToastTitle` | component | 2 | WIRE |  |
| `.`, `./configurator` | `CONFIGURATOR_SIZE_KEY` | constant | 0 | UNEXPORT |  |
| `.`, `./configurator` | `provideConfiguratorSize` | composable | 1 | UNEXPORT |  |
| `.`, `./configurator` | `useOptionalConfiguratorSize` | composable | 1 | UNEXPORT |  |
| `.`, `./reactive` | `useInterval` | composable | 0 | DELETE |  |
| `.`, `./dom` | `resolveTokenColor` | function | 2 | MOVE to `./color` | W-C.5 publishes it on `./color` (section 7b), and the `resolveCanvasColor` row sends keyframes.js there; it leaves `.` and `./dom` |
| `.`, `./dom` | `useDragVelocity` | composable | 1 | UNEXPORT | its one caller is the Slider's velocity bridge for the loupe (`Slider.vue:579-586`), which leaves with the loupe (Z-2) |
| `.` | `useCanvas2D` | composable | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `useLiquidFlex` | composable | 4 | UNEXPORT | writes `--lq-stretch-*` per frame, a squish; P5 bars a custom property written per frame to drive motion, and W-R.1 keeps it only for the drag morph and the pager worm |
| `.`, `./motion-core` | `useRoutePointer` | composable | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `blobPullMapping` | function | 0 | DELETE |  |
| `.`, `./motion-core` | `auroraCursorMapping` | function | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `constellationWellMapping` | function | 1 | UNEXPORT |  |
| `.`, `./motion-core` | `snapshotField` | function | 2 | UNEXPORT |  |
| `.` | `supportsScrollTimeline` | function | 2 | UNEXPORT |  |
| `./tokens` | `minWidthInputSm` | function | 0 | DELETE |  |
| `./tokens` | `motionStagger` | function | 0 | DELETE |  |
| `./tokens` | `tokenDomains` | function | 0 | DELETE |  |
| `./dark` | `DARK_MODE_STORAGE_KEY` | constant | 0 | UNEXPORT |  |
| `./keyboard` | `suspendShortcuts` | function | 1 | UNEXPORT |  |
| `./keyboard` | `isMac` | function | 0 | DELETE |  |
| `./carousel` | `useCarousel` | composable | 4 | UNEXPORT |  |
| `./carousel` | `useProvideCarousel` | composable | 1 | UNEXPORT |  |
| `./carousel` | `memberDistance` | function | 0 | DELETE |  |
| `./carousel` | `memberScale` | function | 0 | DELETE |  |
| `./carousel` | `memberLag` | function | 0 | DELETE |  |
| `./carousel` | `MEMBER_SCALE_DROP` | constant | 0 | UNEXPORT |  |
| `./carousel` | `MEMBER_LAG_TAU_S` | constant | 0 | UNEXPORT |  |
| `./carousel` | `MEMBER_LAG_CEIL` | constant | 0 | UNEXPORT |  |
| `./motion` | `asElement` | function | 5 | UNEXPORT |  |
| `./motion` | `ENGAGE_ENVELOPES` | constant | 0 | UNEXPORT |  |
| `./motion` | `ENGAGE_ATTACK_CLASS` | constant | 0 | UNEXPORT |  |
| `./motion` | `ACKNOWLEDGE_WINDOW_MS` | constant | 0 | UNEXPORT |  |
| `./motion` | `engageEnvelope` | function | 0 | DELETE |  |
| `./motion` | `engageAttackT90Ms` | function | 0 | DELETE |  |
| `./motion` | `ENGAGE_LADDER` | constant | 0 | UNEXPORT |  |
| `./motion` | `CHANNEL_BUDGET` | constant | 0 | UNEXPORT |  |
| `./motion` | `HOVER_GEOMETRY_BUDGET` | constant | 0 | UNEXPORT |  |
| `./motion` | `LADDER_EXIT_LAW` | constant | 0 | UNEXPORT |  |
| `./motion` | `engageRung` | function | 0 | DELETE |  |
| `./motion` | `rungsForEnvelope` | function | 0 | DELETE |  |
| `./motion`, `./motion-core` | `FRAME_MS` | constant | 2 | UNEXPORT |  |
| `./motion` | `useSpring` | composable | 3 | UNEXPORT |  |
| `./motion` | `useDragMorph` | composable | 2 | UNEXPORT | its callers are the SegmentedTabs drag and the switcher drag, both removed in 12.0.0 (sections 1 and 2) |
| `./motion` | `lockSpatialTransition` | function | 0 | DELETE | part of the same morph machinery |
| `./motion` | `prefersReducedMotion` | function | 9 | UNEXPORT |  |
| `./motion` | `useElementMorph` | composable | 3 | UNEXPORT | the morph machinery of the CTA seat and the drags; after section 1 its readers are internal |
| `./motion-core` | `cascadeStaggerMs` | function | 1 | UNEXPORT |  |
| `./motion-core` | `VIZ_ENTRANCE` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `STAGGER_DEFAULT_MS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `useScrollProgress` | composable | 1 | UNEXPORT |  |
| `./motion-core` | `useIntersectionPause` | composable | 3 | UNEXPORT |  |
| `./motion-core` | `useYieldToMain` | composable | 1 | UNEXPORT |  |
| `./motion-core` | `routeNav` | function | 0 | DELETE |  |
| `./motion-core` | `foregroundCurveToken` | function | 0 | DELETE |  |
| `./motion-core` | `foregroundClockToken` | function | 0 | DELETE |  |
| `./motion-core` | `worldClockToken` | function | 0 | DELETE |  |
| `./motion-core` | `ROUTE_GRAMMAR` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_CONSTANTS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_WINDOW_NAME` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_LABEL_NAME` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_LABEL_ATTR` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `ROUTE_DIRECTION_PROP` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `channelFraction` | function | 0 | DELETE |  |
| `./motion-core` | `inkBlurFraction` | function | 0 | DELETE |  |
| `./motion-core` | `backdropOutlivesPanel` | function | 0 | DELETE |  |
| `./motion-core` | `cornerAffordanceOffset` | function | 0 | DELETE |  |
| `./motion-core` | `VAPORIZE_CONSTANTS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `CORNER_AFFORDANCE` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `BLOB_LEAD_K` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `BLOB_STRETCH_GAIN` | constant | 0 | UNEXPORT | a stretch gain; restraint keeps stretch to the spatial morphs the owner ruled, and the blob run is 13.0.0's |
| `./motion-core` | `BLOB_STRETCH_MAX` | constant | 0 | UNEXPORT | as `BLOB_STRETCH_GAIN` |
| `./motion-core` | `AURORA_CURSOR_RADIUS` | constant | 0 | UNEXPORT |  |
| `./motion-core` | `writeVelocityWeight` | function | 1 | UNEXPORT | writes a motion weight onto an element per frame (P5) |
| `./motion-core` | `motionWeightOf` | function | 1 | UNEXPORT | part of the same per-frame weight writer |
| `./motion-core` | `capAtWeight` | function | 1 | UNEXPORT | part of the same per-frame weight writer |
| `./motion-core` | `effectiveCap` | function | 0 | DELETE | part of the same per-frame weight writer |
| `./motion-core` | `MOTION_WEIGHT_REST` | constant | 1 | UNEXPORT | part of the same per-frame weight writer |
| `./infinite-scroll` | `useInfiniteScroll` | composable | 1 | UNEXPORT |  |
| `./axes` | `SURFACES` | constant | 0 | UNEXPORT |  |
| `./axes` | `BACKDROP_MODES` | constant | 0 | UNEXPORT |  |
| `./axes` | `SURFACE_TIERS` | constant | 0 | UNEXPORT |  |
| `./axes` | `ORIENTATIONS` | constant | 0 | UNEXPORT |  |
| `./axes` | `MOTIONS` | constant | 0 | UNEXPORT |  |
| `./axes` | `PLACEMENTS` | constant | 0 | UNEXPORT |  |
| `./axes` | `TRIGGERS` | constant | 0 | UNEXPORT |  |
| `./axes` | `BACKDROPS` | constant | 0 | UNEXPORT |  |
| `./blob-config`, `./blob` | `BLOB_HERO` | constant | 1 | UNEXPORT |  |
| `./blob-config`, `./blob` | `LIGHTNESS_FLOOR_BRACKET` | constant | 1 | UNEXPORT |  |
| `./blob-config`, `./blob` | `LIGHTNESS_FLOOR_DEFAULT` | constant | 1 | UNEXPORT |  |
| `./blob-config`, `./blob` | `clampLightnessFloor` | function | 1 | UNEXPORT |  |
| `./color`, `./aurora` | `oklchToLinear` | function | 3 | UNEXPORT |  |
| `./color` | `warmCatchLight` | function | 1 | UNEXPORT |  |
| `./color` | `oklchToGammaRgb` | function | 1 | UNEXPORT |  |
| `./color` | `deriveHue` | function | 1 | UNEXPORT |  |
| `./color` | `useAccentTone` | composable | 2 | UNEXPORT |  |
| `./aurora` | `isSoftwareWebGLRenderer` | function | 1 | UNEXPORT | the WebGL tier probe; W-G.1 (13.0.0) removes the tier resolver |
| `./aurora` | `AURORA_SETTLE_MS` | constant | 0 | UNEXPORT |  |
| `./aurora` | `createAurora` | function | 1 | UNEXPORT |  |
| `./aurora` | `IMAGE_BLUR_MIN_DEFAULT` | constant | 2 | UNEXPORT | the aurora's image source, which W-L.6 retires through W-G.4 (Z-23) |
| `./aurora` | `IMAGE_BLUR_MAX_DEFAULT` | constant | 2 | UNEXPORT | as `IMAGE_BLUR_MIN_DEFAULT` |
| `./aurora` | `MAX_NUCLEI` | constant | 11 | UNEXPORT |  |
| `./aurora` | `nucleiPrior` | function | 1 | UNEXPORT |  |
| `./aurora` | `flattenPalette` | function | 2 | UNEXPORT |  |
| `./aurora` | `auroraGroundKey` | function | 1 | UNEXPORT |  |
| `./aurora` | `sampleAuroraField` | function | 0 | DELETE |  |
| `./aurora` | `nucleiFieldStatic` | function | 0 | DELETE |  |
| `./aurora` | `relativeLuminance` | function | 0 | DELETE |  |
| `./badge` | `BADGE_AXIS_DEFAULTS` | constant | 1 | UNEXPORT |  |
| `./blob` | `useBlobMood` | composable | 3 | UNEXPORT |  |
| `./blob` | `useBlobPointer` | composable | 6 | UNEXPORT |  |
| `./blob` | `useBlobSatellites` | composable | 6 | UNEXPORT |  |
| `./constellation` | `stepField` | function | 1 | KEEP | W-C.5's ruled row makes its `rng` required (section 7b); round 2 proposed unexporting it, and the proposal gives way to that row |
| `./constellation` | `refitField` | function | 1 | UNEXPORT |  |
| `./constellation` | `buildEdges` | function | 1 | UNEXPORT |  |
| `./constellation` | `appendPointerWeb` | function | 1 | UNEXPORT |  |
| `./constellation` | `parallaxNodePos` | function | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_K_FLOOR` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PARALLAX` | constant | 1 | UNEXPORT |  |
| `./constellation` | `MAX_NODES` | constant | 1 | UNEXPORT |  |
| `./constellation` | `MAX_DEGREE` | constant | 0 | UNEXPORT |  |
| `./constellation` | `E_MAX` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_WELL_CONFIG` | constant | 2 | UNEXPORT |  |
| `./constellation` | `DEFAULT_WANDER_IDLE` | constant | 2 | UNEXPORT |  |
| `./constellation` | `DEFAULT_WANDER_JITTER` | constant | 2 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_FRAC` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_DUR` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_IDLE` | constant | 1 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PINNED_DRIFT_JITTER` | constant | 1 | UNEXPORT |  |
| `./constellation` | `stepWell` | function | 1 | UNEXPORT |  |
| `./constellation` | `nearestNode` | function | 0 | DELETE |  |
| `./constellation` | `readInteractionConfig` | function | 1 | UNEXPORT |  |
| `./constellation` | `setWarpTarget` | function | 1 | UNEXPORT |  |
| `./constellation` | `warpSettled` | function | 2 | UNEXPORT |  |
| `./constellation` | `pickWanderTarget` | function | 1 | UNEXPORT |  |
| `./constellation` | `stepPinnedDrift` | function | 1 | UNEXPORT |  |
| `./constellation` | `makePinnedDrift` | function | 1 | UNEXPORT |  |
| `./constellation` | `fireBurst` | function | 1 | UNEXPORT |  |
| `./constellation` | `BURST_FIRE_THRESHOLD` | constant | 0 | UNEXPORT |  |
| `./constellation` | `DEFAULT_PALETTE` | constant | 2 | UNEXPORT |  |
| `./deck` | `useDeckSnap` | composable | 2 | UNEXPORT |  |
| `./deck` | `useDeckSwipe` | composable | 0 | DELETE |  |
| `./deck` | `DECK_SWIPE_THRESHOLD_PX` | constant | 0 | UNEXPORT |  |
| `./deck` | `useEdgeZones` | composable | 0 | DELETE |  |
| `./deck` | `useDeckCapture` | composable | 0 | DELETE |  |
| `./deck` | `deckCaptureMode` | function | 0 | DELETE |  |
| `./deck` | `DECK_SETTLED_ATTR` | constant | 0 | UNEXPORT |  |
| `./deck` | `provideDeck` | composable | 1 | UNEXPORT |  |
| `./deck` | `useDeckStage` | composable | 1 | UNEXPORT |  |
| `./deck` | `provideSlideContext` | composable | 2 | UNEXPORT |  |
| `./deck` | `CONTROL_SELECTOR` | constant | 1 | UNEXPORT |  |
| `./easing` | `useEasingPicker` | composable | 1 | UNEXPORT |  |
| `./fading-scroll` | `useFadingScroll` | composable | 1 | UNEXPORT |  |
| `./music-staff` | `engraveMusicStaff` | function | 1 | UNEXPORT |  |
| `./music-staff` | `musicPitchName` | function | 0 | DELETE |  |
| `./music-staff` | `noteEventsFromParsedMidi` | function | 0 | DELETE |  |
| `./pager-dots` | `elongationCeil` | function | 0 | DELETE |  |
| `./pager-dots` | `DEFAULT_DOT_PX` | constant | 0 | UNEXPORT |  |
| `./pager-dots` | `DEFAULT_PITCH_PX` | constant | 0 | UNEXPORT |  |
| `./pager-dots` | `DEFAULT_MAX_STRETCH` | constant | 0 | UNEXPORT | the pager worm's stretch; W-R.1 keeps the worm's flex, so UNEXPORT, not DELETE |
| `./sheet` | `sheetSlideTransform` | function | 1 | UNEXPORT |  |
| `./sheet` | `scrimOpacity` | function | 2 | UNEXPORT |  |
| `./sheet` | `scrimDetentOpacity` | function | 0 | DELETE |  |
| `./sheet` | `settleHorizon` | function | 0 | DELETE |  |
| `./sheet` | `throwDistance` | function | 0 | DELETE |  |
| `./sheet` | `projectRest` | function | 0 | DELETE |  |
| `./sheet` | `nearestRung` | function | 1 | UNEXPORT |  |
| `./sheet` | `resolveRelease` | function | 1 | UNEXPORT |  |
| `./sheet` | `springOmega` | function | 0 | DELETE |  |
| `./sheet` | `useSheetDetents` | composable | 0 | DELETE | the detent engine BM-10's native scroller replaces for detented sheets (Z-3); it stays only if a sheet without detents still runs it |
| `./timeline` | `accentFor` | function | 1 | UNEXPORT |  |
| `./timeline` | `HUE_OFFSET` | constant | 0 | UNEXPORT |  |
| `./timeline` | `HUE_STRIDE` | constant | 0 | UNEXPORT |  |
| `./timeline` | `HUE_STOPS` | constant | 0 | UNEXPORT |  |
| `./typewriter` | `useTypewriter` | composable | 1 | UNEXPORT |  |
| `./typewriter` | `DEFAULTS` | constant | 1 | UNEXPORT |  |
| `./typewriter` | `getAdjacentKeys` | function | 0 | DELETE |  |
| `./typewriter` | `pickTypoChar` | function | 1 | UNEXPORT |  |
| `./typewriter` | `QWERTY_MAP` | constant | 0 | UNEXPORT |  |
| `./typewriter` | `calculateKeyDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `PAUSE_PATTERNS` | constant | 1 | UNEXPORT |  |
| `./typewriter` | `getPauseDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `createCancellationToken` | function | 1 | UNEXPORT |  |
| `./typewriter` | `sleep` | function | 2 | UNEXPORT |  |
| `./typewriter` | `stochasticDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `backspaceDelay` | function | 1 | UNEXPORT |  |
| `./typewriter` | `pickNgramSize` | function | 1 | UNEXPORT |  |
| `./typewriter` | `randomInRange` | function | 1 | UNEXPORT |  |
| `./typewriter` | `createTypoContext` | function | 1 | UNEXPORT |  |
| `./typewriter` | `nextTypoAction` | function | 1 | UNEXPORT |  |
| `./typewriter` | `DEFAULT_TYPO_CONFIG` | constant | 1 | UNEXPORT |  |

**Entries the rule would empty.** none. `./fourier-math` and `./handmark` already leave (sections 1 and 4).

**Each proposal still needs**, before a lane builds it: a re-read at the sites' newest refs on the day; for a component, the demo story that wires it or the owner's word to delete it; and its MIGRATION row, "removed, no successor" for a DELETE and "no longer exported" for an UNEXPORT.

## 15. Open points this census hands to the 12.0.0 lanes

- **The SegmentedTabs drag.** BM-9 removes it; BM-0's drafted affordance row keeps "drag where the host opts in". Settle before building (section 1).
- **`#search`.** gaggle's newest line fills the slot; question 12's "no site uses it" no longer holds (section 2).
- **DockControl's link verb.** Z-15 removes `as` and `asChild`; Z-22 makes `asChild` its link verb. Form A (keep `asChild`, remove `as`) or form B (remove both, and W-K.6 finds another verb) (section 2).
- **R-339.** Struck at nine: the named removals reach atlas's eight, and `pinned`, new in the dock-redesign minor, makes nine; `hoverIntent`'s fold into `--dock-intent` waits on the lane (section 2).
- **The defaults of `collapse` and `fitContent`.** No record states the new values (section 2c).
- **`shape`.** fourier passes `card`, and W-I.4 S2 makes `card` the hub's rung; reconcile with RULINGS-6 before removing it (section 2c).
- **The seat fills under `.plate`.** Whether `--dock-control-*-bg` stay as the plate's inputs (section 2b).
- **`--dock-ring-width` and `--dock-ring-offset`.** W-K.4 does not say whether they stay; daraksha sets both (section 3).
- **The focus ring.** `.focus-ring` paints from `--ink-perimeter` until W-K.4 rewrites it, and `--focus-ring-offset` is not declared (section 3).
- **`[data-reserve]`.** Its row waits on M-23's name (section 6).
- **`resolveRenderMode`.** Its deletion is W-G.1's, which is 13.0.0; it stays on `./aurora` in 12.0.0 (section 5).
- **`--shadow-card`.** It reads `--shadow-md`, so W-C.4 re-declares the role with its own value (section 7b).
- **`.preserve-3d`.** W-C.4 counts it dead; keyframes.js's cube uses it (section 7b).
- **T-41.** 11.3.0 builds a layout on MetricStack, which 12.0.0 removes (section 12).
- **Z-18's successor names and Z-23's medium names.** They come with D3's converged spec (B32) and W-G.4's design (B37); the rows here say what leaves.
- **F-26's dropped prop.** Read at the next round, once F-26 is built.

## The orchestrator's note (2026-12-06 01:24): two corrections open for the 12.0.0 lanes

The census closed after three rounds; its round-3 critic left two record corrections, which each 12.0.0 lane takes when it reads this file:

1. `--dock-plate-border-width` stays public. rc.5's capsule README (`src/components/dock/README.md:124-126`, from `a3201a55f`) tells a host to size the dock's edge with it, and the invitation's capsule line sets it with the two edge colours (`src/styles.css:2014-2016` on capsule-rc5 `a935adf`). It leaves section 2c's private 38, and its MIGRATION row is "kept, documented".
2. R-339's count: the dock-redesign carrier (bl/dock/wi8 at `eeda4cc64`) has no `pinned` (RU-78, `RULINGS-7.md:199`, built in `87176ff17`), so 11.3.0's GlassDock has eleven props (the carrier's nine plus `run` and `hoverIntent`). R-339's strike is re-ruled on that count when the 12.0.0 dock lane reads it.
