# The 11.3.1 landing

The build seat, round 1 from 07:41 and round 2 from 10:14 to 10:47 and again from 12:28,
on 16 December 2026.

`release/11.3.1` (the worktree `/Users/mkbabb/Programming/.glass-release-1131`, cut from
v11.3.0 at `f4f316d1d`) is at `6d061ebb1`: 15 commits on v11.3.0. Nothing is pushed, tagged
or published. The branch carries the dock edge note (`design/mix-crash-1131/`), the WCAG
rows 1 to 8 (`design/wcag-1131/`), the press step the WCAG ruling asks for, the version, the
ratchet, one test fix, and round 2's cure of the critic's B1 (commit 15, docs only).

## The commits

| # | commit | row | witness | state |
|---|---|---|---|---|
| 1 | `16f78c837` docs(dock): name the colours the edge mixes, and the WebKit build that crashes on two mixes | mix-crash row 1, `rows/01-dock-edge-mix-warning.patch` (sha256 `c99cdaeb…`, 4,411 B) | `git am` clean: `CHANGELOG.md` +23 (the `## 11.3.1` heading, the opening line and `### Dock`), `src/components/dock/README.md` +12 | landed |
| 2 | `fbb0b72af` docs(dock): what holds a mix names a relative colour of currentcolor and a light-dark() of mixes | the mix-crash critic's B2, as the ruling takes it | the diff (CHANGELOG bullet and README paragraph), linted; the dock cells below | landed; see the note on its body |
| 3 | `f0dfb36d1` fix(tabs): edge the selected pill so the choice shows at 3:1 | WCAG row 1 | `git am` of the row; every file's blob equals `cure.patch`'s post-image (`tools/am-rows.sh`); the colour cells below | landed |
| 4 | `4da7b5904` fix(data-table): the card labels and the header cells take the strong muted ink | WCAG row 2 | the same | landed |
| 5 | `2f195e439` fix(field): placeholders take the on-glass muted ink | WCAG row 3 | the same | landed |
| 6 | `2721608f9` fix(tokens): darken the light error red so it reads at 4.5:1 on glass | WCAG row 4 | the same | landed |
| 7 | `3a208c319` fix(dialog): seat the error red beside the light plate's muted ink | WCAG row 5 | the same; N5's firm-plate reading below | landed |
| 8 | `fc7daabbe` test(styles): hold the colour rows' forms and the red on the resting plate | WCAG row 6 | the same; the whole unit suite | landed |
| 9 | `c42afd0e1` test(styles): hold the seated red against the seated muted ink | WCAG row 7 | the same; the whole unit suite | landed |
| 10 | `9fa168b88` fix(button): the destructive glass arms' words take an ink set for the plate | WCAG row 8 | the same; the press tables' rest and hover columns | landed |
| 11 | `c897e1ab7` fix(button): a held destructive glass Button's words step with its plate under Reduce Motion | the WCAG ruling's B1 | the press tables below, red on commit 10 and green here, in Chromium and Playwright WebKit | landed |
| 12 | `4dab8abb7` chore(release): 11.3.1 — version and CHANGELOG entry | the version | `package.json` and `package-lock.json` (its top and its root package) at 11.3.1; the `## 11.3.1 — 2026-12-16` section; verify:package reads 11.3.1 | landed |
| 13 | `c5f8d67d1` chore(build): bundle-ratchet rebind 3350697 -> 3351839 | the ratchet (supersedes WCAG row 9) | `npm pack --dry-run` of the build of `4dab8abb7` against v11.3.0's listing (`readings/head/ratchet-diff.txt`); verify:package at the head, the ratchet equal | landed |
| 14 | `c403bf10c` test(button): the toned arm's check counts the held-down inks as rules of their own | the fix to commit 11's one broken test | the whole unit suite at the head, 388 of 388 files | landed |
| 15 | `6d061ebb1` docs(dock): a light-dark() holds a mix only in a scheme whose arm does | the critic's round-1 B1 (round 2) | the critic's eleven `dockx.mjs` cells and this round's eleven `dockx-r2.mjs` cells at the head, in Chromium, WebKit 2311 and WebKit 2370; the diff (two Markdown files), linted; no installed byte changes (below) | landed |

WCAG row 9 (`.bundle-ratchet` 3350697 → 3351397, +700 B) is not applied: commit 13 measures
the committed tree, which carries the press step's +442 B in the Button's sheet as well (the
head's pack against the lane's cure listing: `dist/components/button/styles.css` +442 alone,
`readings/head/ratchet-diff-vs-cure.txt`).

**Two notes on the commits.**

- Commit 2's body reads only "The note on the dock edges". An apostrophe in the message
  ended a shell quote; the diff is the intended one. It stays as it is (no amend on the
  branch), and every later message went through a file (`tools/msgs/`).
- Commit 11 broke one unit test, and commit 14 fixes it. Commit 11's own check ran three
  files (`logs/unit.fix.txt`); the whole suite at commit 13 failed `Button.test.ts`'s
  "the toned arm paints no background, border or shadow of its own" (3 matches, 2
  expected), because the check closed each rule at four spaces and the two held-down rules
  nest in the Reduce Motion block, so one match ran from them to the block's close
  (`readings/head/vitest-full.c5f8d67d1.txt`). Commit 14 bounds each rule by its braces and
  counts four. Commits 11 to 13 carry that one failing test.

## The press step (the WCAG ruling's B1)

Under `prefers-reduced-motion` a glass Button's press is a fill step past the hover: two veil
rungs in light, 16% toward `--foreground` in dark. Row 8's words stayed at the hover's ink,
so held down they read under 4.5:1. Commit 11 adds two rules in the first Reduce Motion
block of `button/styles.css`, on the destructive tone's primary and secondary arms while
`:active` and not disabled. Each sets `--_button-plate-ink`, the carrier row 8 added, so a
site's own `--button-ink` still wins:

- dark: `color-mix(in oklab, var(--destructive), var(--foreground) 60%)`, drawn `#f7b7ad`;
- light (`:not(.dark *)`): `color-mix(in oklab, var(--foreground), black 45%)`, drawn
  `#060505`.

Both mixes pass the colour-mix gate (one mixed end at most; the dark one has the shape of the
published `--_button-tone-ink`). The words tween on the Button's colour leg. No corner, size,
clock or public name changes. A unit test in `contrast-computed.test.ts` holds the two
rules.

**The sweep that chose the inks** (`tools/sweep.mjs`, `logs/sweep.table.md`). On the rows
build, under Reduce Motion, each candidate set on the held-down Button: 12 contexts per
engine (the page and a Card on glass's page and on `#fdf3ea` or `#27201a`, and a glass
Dialog, at fine 1440 and coarse 390), 20 held-down reads per scheme. Every press engaged
`:active` (the critic's N7: a first press on the page warms the pointer).

| scheme | held-down ink | Chromium lowest | under 4.5 | WebKit 2311 lowest | under 4.5 |
|---|---|---|---|---|---|
| dark | the red 30% toward the ink (row 8) | 3.67 | 20 | 3.70 | 20 |
| dark | the red 50% | 4.35 | 3 | 4.38 | 4 |
| dark | the red 55% | 4.53 | 0 | 4.56 | 0 |
| dark | **the red 60%** | **4.72** | 0 | **4.76** | 0 |
| dark | the red 65% | 4.92 | 0 | 4.96 | 0 |
| dark | the red 70% | 5.13 | 0 | 5.17 | 0 |
| light | the ink (row 8) | 4.09 | 4 | 4.57 | 0 |
| light | the ink 30% toward black | 4.60 | 0 | 5.13 | 0 |
| light | **the ink 45% toward black** | **4.76** | 0 | **5.32** | 0 |
| light | the ink 60% toward black | 4.86 | 0 | 5.42 | 0 |
| light | black | 4.91 | 0 | 5.49 | 0 |

The lowest dark read is the secondary on the page at coarse 390; the lowest light read is
the primary in a Card at coarse 390. 60% and 45% are the first steps that clear 4.5:1 in
both engines with a margin past rounding (4.72 and 4.76), and they keep the dark words red
and the light words the page's ink.

**The witness** (`tools/press.mjs`, `readings/table.press.{chromium,webkit}.md`): the
critic's press cells (light and dark; fine 1440 and coarse 390; the page and a Card on
glass's page and on a site's paper; a glass Dialog), on the rows build (commit 10) and on the
head's src (commit 11 on), by pixels. Each figure is the highest ratio of a drawn glyph
pixel to the ground under it, the text shot drawn and then made transparent.

12 cells per build and engine, none crashed or errored; Chromium 149.0.7827.55 and Playwright
1.61.1's WebKit (build 2311, which names itself 26.5). Each row gives the lowest read and how
many of the reads fall under 4.5:1. Every press engaged `:active`.

| engine | scheme | state | reads | rows build: lowest | under 4.5 | head: lowest | under 4.5 |
|---|---|---|---|---|---|---|---|
| Chromium | dark | held down | 20 | 3.67 | **20** | 4.72 | 0 |
| Chromium | light | held down | 20 | 4.09 | **4** | 4.76 | 0 |
| Chromium | dark | at rest | 20 | 5.68 | 0 | 5.68 | 0 |
| Chromium | dark | hovered (fine) | 10 | 4.59 | 0 | 4.59 | 0 |
| Chromium | light | at rest | 20 | 5.93 | 0 | 5.93 | 0 |
| Chromium | light | hovered (fine) | 10 | 4.69 | 0 | 4.69 | 0 |
| WebKit 2311 | dark | held down | 20 | 3.70 | **20** | 4.76 | 0 |
| WebKit 2311 | light | held down | 20 | 4.57 | 0 | 5.32 | 0 |
| WebKit 2311 | dark | at rest | 20 | 5.67 | 0 | 5.67 | 0 |
| WebKit 2311 | dark | hovered (fine) | 10 | 4.56 | 0 | 4.56 | 0 |
| WebKit 2311 | light | at rest | 20 | 6.81 | 0 | 6.81 | 0 |
| WebKit 2311 | light | hovered (fine) | 10 | 5.22 | 0 | 5.22 | 0 |

The lowest held-down reads are the secondary on the page at coarse 390 in dark and the
primary in a Card at coarse 390 in light, in both engines and on both builds. The head draws
`#f7b7ad` held down in dark and `#060505` in light in every cell. At rest and hovered the
head reads what the rows build reads, to the hundredth. The light rows build fails held
down in Chromium only, as the ruling found; WebKit's light plate there reads 4.57.

## The critic's notes N2 to N5

- **N2.** The light floor for the destructive glass Button's words is "4.6:1 or more" in the
  CHANGELOG and SITES.md (4.69 on a hovered primary on a Card was the old figure's floor).
- **N3.** atlas's letter says its pill reads "4.1:1 or more" in dark (4.17 in its Dialog).
- **N4, in finding 7.** The WCAG lane's finding 7 (a site's own veil) reads, with N4: a site
  that raises `--glass-veil-base` darkens every glass plate and the destructive glass
  Button's red-tinted plate with it. On atlas's sheet (0.18 in light) the light words of a
  destructive glass Button in a glass card read as low as 4.49:1 at rest and 3.31 to
  3.93:1 hovered, and 2.95 to 3.46:1 hovered in a card over its data plate's tint; on the
  data plate's tint itself, outside a card, a hovered one reads 4.32 to 4.33:1
  (`design/wcag-1131/logs/cells.cure.atlas.*.json`, `page.buttonPrimaryHover`). On its
  paper they read 4.99 or more, and in its Dialog 7.52 or more. What clears the card and
  the tint is a lighter plate, which is the Button's shape and goes to 11.4.0. atlas's
  letter now gives the 4.3:1 as well.
- **N5, the firm plate's red** (`tools/firm.mjs`, `readings/table.firm.md`). A dock menu at
  390 (`GlassDock` with a `DropdownMenu` open, an "Export" item and a "Clear all" item in
  `text-destructive`, as keyframes.js draws one) and a Select at 390 with a
  `text-destructive` item, at coarse and fine 390, light and dark, on v11.3.0 and the head.
  Every cell read `data-plate="firm"`. Each figure is v11.3.0 → the head.

Chromium 149.0.7827.55 and WebKit 2311, 8 cells each on each build, none crashed or errored.
Coarse and fine 390 read the same in every cell, so the table gives each once. In light
v11.3.0 draws the published red there (`light-dark(#db2424, …)`); the head seats
`oklch(0.36 0.13 27.5)`. Dark is the published red on both.

| widget | scheme | engine | plain item | red item at rest | red item highlighted |
|---|---|---|---|---|---|
| dock menu | light | Chromium | 14.57 → 14.57 | **4.07** → 9.61 | **3.39** → 8.01 |
| dock menu | light | WebKit | 14.57 → 14.57 | **4.08** → 9.67 | **3.40** → 8.06 |
| Select | light | Chromium | 11.85 → 11.85 | **3.99** → 9.41 | **3.32** → 7.83 |
| Select | light | WebKit | 11.89 → 11.89 | **3.99** → 9.45 | **3.33** → 7.88 |
| dock menu | dark | Chromium | 11.69 → 11.69 | 5.06 → 5.06 | 5.33 → 5.33 |
| dock menu | dark | WebKit | 11.82 → 11.82 | 5.12 → 5.12 | 5.39 → 5.39 |
| Select | dark | Chromium | 11.64 → 11.64 | 4.71 → 4.71 | 5.04 → 5.04 |
| Select | dark | WebKit | 11.67 → 11.67 | 4.81 → 4.81 | 5.05 → 5.05 |

On v11.3.0 a red item on the light firm plate read under 4.5:1 (bold); row 5's seat takes it
to 7.8:1 and up. The head draws the item `#721311` (WebKit `#721211`) on grounds from
`#f4e6d2` (a Select item at rest) to `#ddd6cb` (a menu item highlighted).

## The dock row

The text is round 3's with B2 (commit 2) and the landing critic's B1 (commit 15): "holds a
mix" covers a relative colour, a registered `<color>` or a `light-dark()` made from one, so
`rgb(from currentcolor r g b / 0.5)` holds `currentcolor`, and a `light-dark()` holds one
only in a scheme whose arm does, so the crash comes on load in that scheme or at the turn
to it; a `light-dark()` of plain colours holds neither. The ink sentence names a root
`--foreground` that holds a mix, "as a mix or a `light-dark()` of mixes does". It names
build 2311 (Playwright 1.61.0 and 1.61.1) and says the builds of 1.60 and of 1.62 to 1.66
draw. SITES takes N2's "with nothing set", and says the same scheme rule in its own words.
No installed byte changes: the row touches `CHANGELOG.md` and the dock's README only (the
round-2 build below).

**The ruling's N1, restated.** `bl/dock/wi8` merged v11.3.0 at `515e7c059` (03:26) and is
at `01bbb68e7` (05:34) now. Its CHANGELOG tops with `## Unreleased` and then `## 11.3.0`,
so the 11.3.1 section comes in when wi8 merges v11.3.1. Its dock README holds the
`backdropMode="static"` paragraph at `:156-157` and "A plate outside a dock" at `:159`
(three lines on from round 3's `:153` and `:156`); the paragraph goes in by hand between
them. Neither hunk applies to wi8's tip as a patch (`logs/wi8-apply.txt`, on an archive of
the two files outside any work tree).

**The dock cells** (`tools/dock-cells.mjs`, the mix-crash critic's round-3 cells on the
head's src, `readings/dock.fix.*.json`). Each cell sets the dock's knobs or the root ink as
named and reads the page alive or crashed, with the edge's colour where it draws.

Each of the 14 cells is read four ways (light and dark, at 1440 with a mouse and at 390
with touch; the critic's copy read 1280 and mostly light): 56 pages per engine, in Chromium
149.0.7827.55, WebKit 2311 (Playwright 1.61.1, glass's own) and WebKit 2370 (Playwright
1.64.1's driver, read-only from gregg's `node_modules`, as the critic drove it).

| cell | mode | variants | Chromium | WebKit 2311 | WebKit 2370 | edge at t = 0.5 where both draw |
|---|---|---|---|---|---|---|
| none | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| e+c mix (control) | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e+c light-dark() of plain colours | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| e+c relative colours of currentcolor | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e relative of currentcolor, c mix | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e+c light-dark() holding mixes | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| e mix, c light-dark() of plain colours | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| e+c system colours | live | 4 | draws 4 | draws 4 | draws 4 | differ |
| root fg light-dark() of mixes, no knob | live | 4 | draws 4 | **crashes 4** | draws 4 | the same within 0.005 |
| d red, f blue | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue | static | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue, c green | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue, e yellow | live | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |
| d red, f blue, e yellow | static | 4 | draws 4 | draws 4 | draws 4 | the same within 0.005 |

Build 2311 crashes the page in every cell where both colours hold a `color-mix()` or
`currentcolor`, at both widths and in both schemes: the mix control, two relative colours of
`currentcolor`, a relative colour of `currentcolor` beside a mix, two `light-dark()`s holding
mixes, and a root `--foreground` that is a `light-dark()` of mixes with no knob set. It draws
the cells the text says hold neither: `light-dark()` of plain colours, a mix beside one, and
system colours. Each cell that crashes in 2311 was read again in 2370, which draws all 56,
with the edge Chromium draws. The system colours' edge differs by engine, not by build
(`GrayText` is an opaque grey in Chromium and a translucent black in WebKit; 2311 and 2370
agree). The cells read the row's text exactly; the full table is `readings/table.dock.md`.

**One arm of a `light-dark()` (round 2, the landing critic's B1).** Commit 2 said a
`light-dark()` holds a mix "when either arm does", and the cells above read only
`light-dark(mix, mix)`. The critic read one arm a mix and the other plain: in 2311 the page
draws in the scheme whose arm is plain and crashes in the mix's. Commit 15 replaces the
clause in the CHANGELOG with "a `light-dark()` holds one only in a scheme whose arm does,
so the crash comes on load in that scheme or at the turn to it", and adds the same rule to
the dock's README, which never had the "either arm" clause. SITES says it as "a
`light-dark()` holds one only in a scheme whose arm does. With a mix in its dark arm alone,
it holds a mix in dark and nothing in light." The ink sentence ("as a mix or a
`light-dark()` of mixes does") stays, as the critic allowed: both forms it names hold a mix
in either scheme.

The witness, at the head (`readings/r2/table.dockx.md`): the critic's eleven cells
(`critic-r1/dockx.mjs`, run unchanged) and eleven more (`tools/dockx-r2.mjs`: an arm that is
a relative colour of `currentcolor`; the two knobs with their mixes in opposite arms, so
only one end holds a mix in either scheme; and turns, loaded in the scheme whose arm is
plain and then turned by the page's class), live, fine 1440, each read alive or crashed
with the edge where it draws.

| cell | scheme | Chromium | WebKit 2311 | WebKit 2370 |
|---|---|---|---|---|
| none | light; dark | draws | draws | draws |
| e+c `light-dark(mix, plain)` | dark (plain drawn) | draws | draws | draws |
| e+c `light-dark(plain, mix)` | light (plain drawn) | draws | draws | draws |
| root fg `light-dark(mix, plain)`, no knob | dark (plain drawn) | draws | draws | draws |
| root fg `light-dark(plain, mix)`, no knob | light (plain drawn) | draws | draws | draws |
| e+c mix (control) | light | draws | **crashes at load** | draws |
| e+c `light-dark(mix, plain)` | light (mix drawn) | draws | **crashes at load** | draws |
| e+c `light-dark(plain, mix)` | dark (mix drawn) | draws | **crashes at load** | draws |
| root fg `light-dark(mix, plain)`, no knob | light (mix drawn) | draws | **crashes at load** | draws |
| root fg `light-dark(plain, mix)`, no knob | dark (mix drawn) | draws | **crashes at load** | draws |
| e+c `light-dark(relative of currentcolor, plain)` | dark (plain drawn) | draws | draws | draws |
| e+c `light-dark(relative of currentcolor, plain)` | light (relative drawn) | draws | **crashes at load** | draws |
| e `light-dark(mix, plain)`, c `light-dark(plain, mix)` | light; dark | draws | draws | draws |
| none, turned | light → dark; dark → light | draws | draws | draws |
| e `light-dark(mix, plain)`, c `light-dark(plain, mix)`, turned | light → dark | draws | draws | draws |
| e+c `light-dark(mix, plain)`, turned to the mix | dark → light | draws | **crashes at the turn** | draws |
| e+c `light-dark(plain, mix)`, turned to the mix | light → dark | draws | **crashes at the turn** | draws |
| root fg `light-dark(mix, plain)`, no knob, turned to the mix | dark → light | draws | **crashes at the turn** | draws |
| root fg `light-dark(plain, mix)`, no knob, turned to the mix | light → dark | draws | **crashes at the turn** | draws |

All 22 pages in each engine (the table folds the pairs that read alike). In 2311 a page
whose two ends hold a mix or `currentcolor` in the same arm, or whose root `--foreground`
holds a mix in one arm, draws in the other scheme and crashes in that arm's own: at load,
or at the turn into it after drawing the plain arm. Knobs with their mixes in opposite arms
draw in both schemes and across the turn. Chromium and 2370 draw all 22. Where 2311 draws,
its readings (the edge at load, after the turn and after the fold) equal 2370's as strings.
The critic's eleven cells read at the head equal the critic's own reading
(`critic-r1/logs/dockx.tip.*.txt`) line for line in all three engines.

## The head's readings

In the worktree, each step a guarded run under this seat's lock (`tools/head.sh`), the
library build first and typecheck after it (`readings/head/`).

| reading | at | result |
|---|---|---|
| build (`npm run build`) | `4dab8abb7` | exit 0; 69 public declaration entries projected |
| `npm pack --dry-run` of that build | `4dab8abb7` | 954 files, 3,351,839 B unpacked: +1,142 B on v11.3.0's 3,350,697, every byte in CSS and the DataTable chunk (`ratchet-diff.txt`; the ratchet commit's message lists the files) |
| typecheck (`vue-tsc` on the sources and on the tests) | `c5f8d67d1`, `c403bf10c` | exit 0 at both |
| demo build (`demo:dist:build`) | `c5f8d67d1` | exit 0; the eager graph 59 files (58 modulepreloads and the entry), 517,246 B, the same as 11.3.0's, under the gate's 506 KiB (518,144 B) (`eager.txt`) |
| the whole unit suite (`vitest run --no-cache --maxWorkers=2`) | `c5f8d67d1` | 1 failed (commit 11's count, above), 387 of 388 files passed |
| the same | `c403bf10c` | 388 of 388 files, 3,336 passed and 5 expected failures |
| verify:package | `c403bf10c` | terminal CLEAN at 11.3.1: 212 claims, 480 declarations, 157 CSS files, the roster 295 of 295, the packed tarball's install and type resolution, the ratchet equal at 3,351,839 |
| regen-exports | `c5f8d67d1` | exact: 75 of 75 export keys, 68 JS subpaths, no drop and no add; fail-closed and fidelity pass |
| the surface (`surface.txt`) | `c403bf10c` | unchanged from v11.3.0: `.published-roster` 295 entries, `exports` 75 keys and `typesVersions` 68, each equal; no index file or public-surface spec changed; `package.json` differs in `version` alone |

Commit 14 changes one test file, which the package does not carry (`files` is `dist` and
`MIGRATION.md`), so the build, the pack, the ratchet and regen-exports read at commits 12 and
13 hold at the head; verify:package was read again at the head.

In the scratch tree at `land-final` (= the head; tree hashes of `src`, `tests` and
`tests-visual` equal), each engine in its own guarded run:

| reading | Chromium 149.0.7827.55 | WebKit |
|---|---|---|
| test:browser (`vitest run` on `vitest.browser.config.ts` with the tree's own cache, `tools/vitest.land.config.ts`, `--maxWorkers=1`) | 14 of 14 files, 271 of 271 tests (08:56 to 09:04) | `GLASS_BROWSER=webkit`, build 2311: 14 of 14 files, 271 of 271 tests (08:35 to 08:43) |
| the 11.2.1 release's exits gate, part 4 (`release-11-1-1.config.ts` through the private-cache wrappers, `-g "(site\|fade\|fold\|mark\|press\|still) · "`, `--workers=1`, the cache in `trees/vite-cache`) | chromium-phone 17 passed, 1 skipped; chromium-desktop 18 passed | webkit-phone 16 passed, 2 skipped; webkit-desktop 18 passed (the gate drives build 2287 by its own config) |

Both read as at 11.3.0's landing. Glass's own Playwright stays 1.61.1. No browser test met
build 2311's abort, so none needed a second read in 2370; the cells that did are the dock
cells above.

**The colour rows' cells at the head** (`tools/wcag-cells.mjs`, set `all`: glass's page and
paper, atlas's paper and the audit tint, light and dark, fine 1440, fine 390 and coarse 390,
and the overlays; `readings/table.cells.md`). Each cell is the WCAG lane's cure → the head,
the lowest of the three pointers. The head's src is the lane's rows plus the press step,
which no resting or hovered reading here sees, so the two should read alike.

47 cells in each engine, every one alive, none errored (Chromium 149.0.7827.55, WebKit
2311). Of the 290 paired readings in each engine (26 readings on five grounds, and ten in
each of four overlays on four), none moves by more than 0.05; the largest are a pill edge
under a Sheet's default scrim (WebKit) and a hovered primary on atlas's paper (Chromium),
both antialiased edges, read at fine 1440 here and fine 1280 in the lane. Every bar the
lane met holds at the head, and the three things the lane routed to 11.4.0 read as the
lane found them (the light Sheet under the default scrim; its error line under the strong
scrim, 3.9:1; an error line on a card or popover on the tinted ground, 4.08 and 3.78). The
whole table is `readings/table.cells.md`.

**The two sites' own sheets** (the same cells, sets `wedding` and `atlas`: the wedding
admin's stylesheet and atlas's sheet over glass, `tools/sites_diff.py`). Chromium: the
wedding set's 12 cells and atlas's 10, all alive; the wedding admin's 34 readings equal the
lane's cure's, and atlas's 178 sit within 0.07 of it (a Command placeholder in atlas's
Dialog, 8.52 → 8.45). atlas's lowest is the lane's finding 7: a hovered primary in a glass
card on its data plate, 2.95. WebKit 2311: the same cells, all alive; the wedding admin's
readings within 0.01 of the lane's, atlas's within 0.13 (a dark pill edge,
4.46 → 4.59, antialiased, read at 1440 here and 1280 in the lane); atlas's lowest is the
same card on its data plate, 3.46. atlas's pill reads 3.36:1 or more in light and 4.12:1 or
more in dark across both engines, as its letter says (3.3 and 4.1).

### Round 2, at `6d061ebb1`

Commit 15 changes two Markdown files, so the head was read again to show that nothing
installed moved and nothing drawn moved. In the worktree (`tools/head.sh` with its output
in `readings/r2/head/`, each step guarded under this seat's lock, every step at
`6d061ebb1` with a clean tree):

| reading | result |
|---|---|
| build | exit 0; 69 public declaration entries; the build's generation hash `1f734caa…`, round 1's |
| `npm pack --dry-run` of that build | 954 files, 3,351,839 B, shasum `21dc9cba…`, each equal to round 1's at `4dab8abb7`; the pack carries the root README only, no CHANGELOG and no component README |
| `dist/` and `dist-demo/` | each file's sha256 equal to round 1's builds (`readings/r2/dist*.r{1,2}.sha256`: 950 and 447 files), so the demo's eager graph is round 1's |
| typecheck, after the build | exit 0 |
| demo build | exit 0 |
| the whole unit suite (`--no-cache --maxWorkers=2`) | 388 of 388 files, 3,336 passed and 5 expected failures |
| verify:package | CLEAN at 11.3.1: 212 claims, 480 declarations, 157 CSS files, the roster 295 of 295, the packed tarball's install and types; the tarball's sha256 `04721fbd…` (1,204,693 B), round 1's; the ratchet equal at 3,351,839 |
| regen-exports | exact: 75 of 75 export keys, 68 JS subpaths, no drop and no add; fail-closed and fidelity pass |
| the surface (`tools/surface.py`, `surface.txt`) | unchanged from v11.3.0: no roster, public-surface spec or index file changed; the roster 295, `exports` 75 and `typesVersions` 68, each equal; `package.json` differs in `version` alone |

On the scratch tree at `r2head` (its `src`, `tests`, `tests-visual`, `package.json`,
`CHANGELOG.md` and `.bundle-ratchet` equal to `6d061ebb1`'s), the witness pages built again
(`dist-head`), each engine in one guarded batch (`tools/batch-r2.sh`, WebKit under
`--exclusive webkit`), each reading set paired with round 1's by `tools/r2_compare.py`:

| reading | Chromium 149.0.7827.55 | WebKit 2311 | WebKit 2370 |
|---|---|---|---|
| the press witness, 12 cells | 100 of 100 readings equal | 100 of 100 equal | |
| the firm plate, 8 cells | 24 of 24 equal | 24 of 24 equal | |
| the colour rows' cells, set `all`, 47 cells | 47 alive; 1,437 of 1,442 equal, 5 moved by 0.12 at most (below) | 47 alive; 1,442 of 1,442 equal | |
| the dock row's cells, 56 pages | 56 draw; 168 edge colours equal | 36 draw, 20 crash, as round 1; 108 edge colours equal | 56 draw; 168 edge colours equal |
| B1's 22 dock pages | 22 draw | 12 draw, 10 crash (above) | 22 draw |
| test:browser | 14 of 14 files, 271 of 271 tests | 14 of 14 files, 271 of 271 tests | |
| the exits gate, part 4 | chromium-phone 17 passed, 1 skipped; chromium-desktop 18 passed | webkit-phone 16 passed, 2 skipped; webkit-desktop 18 passed | |

The five Chromium readings that moved are one side (left or right) of the selected pill's
1 px edge in a glass Dialog at fine 1440, by 0.05 to 0.12 (the largest 4.65 → 4.53 on
atlas's paper in dark): antialiasing of a vertical hairline in a centred box. Each cell's
lowest side, the figure the 3:1 bar reads, is equal. No browser reading met build 2311's
abort outside the dock pages, which were read in 2370 as well.

## The landing critic's round 1

`critique.md` found one blocking item and four notes.

- **B1, cured by commit 15** (the dock row, above). The "either arm" clause is replaced in
  the CHANGELOG and in SITES by the arm the page draws, and the README gains the same rule.
  The packed tarball is byte for byte round 1's (round 2's build, above). The critic's
  eleven cells and eleven more read the text exactly in Chromium, 2311 and 2370. Lint
  clean: the commit message, the CHANGELOG section, the README's added lines, SITES.
- **N1, taken.** SITES's opening reads "Nobody has to change anything for 11.3.1 beyond
  what your own paragraph below names" (Home Assistant's theme run is what its paragraph
  names).
- **N2, kept as it is.** Commit 2's body and the one test commits 11 to 13 fail stay (no
  amend on the branch); "Two notes on the commits" above tells the release seat. A
  `git bisect` across commits 11 to 13 meets `Button.test.ts`'s toned-arm count, a fault in
  the test's reading of the sheet, not in the sheet.
- **N3, for the release seat.** The heading reads `## 11.3.1 — 2026-12-16`. If the tag is
  cut on another day, re-date it at the release, as 11.3.0's `f4f316d1d` did.
- **N4, read.** The landing's dock cells now read one arm of a `light-dark()` alone and the
  turns (the B1 table). The press witness's mixed-ink pages were read by the critic in
  2311 and 2370 (`critique.md`, "a site whose `--foreground` is a `color-mix()`"); this
  round did not read them again, since commit 15 changes no drawn byte.

## For the owner

1. **N1, the crops before the tag** (`crops/index.html`): the selected pill beside a
   focused one, and the destructive glass Buttons at rest, hovered and held down, on the
   page and in a Card, light and dark, at 1440 and 390, v11.3.0 beside the head (Chromium,
   under Reduce Motion). In light the pill's 1 px edge takes about the focus ring's ink,
   inside the pill where the ring is drawn outside. The destructive Buttons' words go from
   red to the page's ink on a dusky red plate in light, and to a lighter red in dark; held
   down, a near-black in light and a paler red in dark. The crops' "after" pages were
   built at commit 11 (`c897e1ab7`), whose `src` differs from the head's in the dock's
   README alone, which no build reads, so they show the head. *Default: ship as built.*
2. **Row 5, a light glass Dialog's red over a site's root red.** The Dialog seats
   `oklch(0.36 0.13 27.5)` on itself, which stands over a `--destructive` a site sets at
   its root wherever glass reads `--destructive` inside it (the wedding admin's confirm
   edge, Home Assistant's Dialog sheets). *Default: ship it.* A site keeps its red by
   setting `--destructive` on `[data-slot="dialog-content"]`, as the letters say.
3. **Safari, optional.** Open `design/mix-crash-1131/safari-look.html` in Safari to read
   the shipping browser. *Default: not needed for 11.3.1.* The installed Safari is 26.4,
   the line of build 2287, which draws, and the row changes no drawing.

## Runs

Every build, test, probe and preview went through `~/.claude/guard/guarded` (browser runs
never `--light`; vitest at `--maxWorkers=2`, test:browser at 1, Playwright at
`--workers=1`), one at a time under this seat's lock (`tools/seat.sh`), each step stamped in
`logs/runs.log`. Each probe launched one headless browser, opened a new context per cell and
closed both in `finally`; each preview server was stopped on exit (`tools/serve-run.sh`).
No run was refused or stopped. The guard warned on every run that the kernel zone watch is
armed, a warning only.

- 07:45 to 07:49: the rows by `git am`, the scratch tree, the rows build.
- 07:50 to 07:55: the press sweep in WebKit (`--exclusive webkit`, the lock at once);
  07:55 to 08:00 in Chromium. 08:01 commit 11; 08:02 the base and fix builds; 08:03 a
  firm-plate smoke run in Chromium.
- 08:04 to 08:13: commits 12 and 13 and the head's readings in the worktree; 08:10 commit 14
  and the Button tests; 08:11 to 08:13 the head read again.
- 08:03:56 the WebKit batch queued; the guard waited on the WebKit lock (held by another
  run) until 08:15:23, then on this seat's lock until Chromium's press step ended (08:18:29);
  it ran 08:18:29 to 08:45:09 (press, firm, the colour cells, the dock cells in 2311 and
  2370, test:browser, the exits gate).
- 08:14 to 08:18 and 08:45 to 09:07: the Chromium steps, each its own guarded run, each
  yielding to the WebKit batch once the guard admitted it. The first crop run (08:55)
  failed before any shot: `look.mjs` waited on `[role=tab][aria-selected=true]`, and the
  pill's options carry `aria-pressed` (its toggle semantics). With the selector fixed the
  crops were taken at 09:07.
- 09:07 to 09:10: the wedding admin's and atlas's sets in Chromium. 09:07:46 the same sets
  queued in WebKit; another session's WebKit run held the lock until 09:23:46; they ran
  09:23:46 to 09:25:50.
- 09:26: the scratch trees deleted (ROOT.md).

Round 2:

- 10:17 the manifests of round 1's `dist/` and `dist-demo/` in the worktree; 10:18:55
  commit 15 (`tools/b1-text.py`, its message in `tools/msgs/b1-dock.txt`); 10:20 the scratch
  tree imported again (`v11.3.0`, then `r2head` = `6d061ebb1`) and the witness pages built
  (`dist-head`).
- 10:20:33 the WebKit batch queued under `--exclusive webkit`; the guard admitted it at
  once and it ran to 10:47:08 (B1's pages and the dock cells in 2311 and 2370, the press
  witness, the firm plate, the colour cells, test:browser, the exits gate). The seat's
  record of that attempt ends there.
- 12:28 the seat continued from the record: the branch still at `6d061ebb1`, the tree's
  hashes equal to it, no lock or server left. 12:30:04 to 12:52:44 the Chromium batch, one
  guarded browser run (`tools/r2-rest.sh`); 12:52:52 to 12:56:38 the worktree's readings at
  the head and the manifests.
- The scratch tree deleted once the readings were taken (ROOT.md).

## The record

- `LANDING.md` (this file), `SITES.md` (the letters), `ROOT.md` (the trees and what
  remains), `crops/` (the owner's crops and `index.html`).
- `readings/`: `head/` (the worktree's build, pack, typecheck, demo build and eager graph,
  the whole suite, verify:package, regen-exports, the surface), `base/` (v11.3.0's and the
  WCAG lane's pack listings), and the browser readings by engine (`press.*`, `firm.*`,
  `cells.fix.{all,wedding,atlas}.*`, `dock.fix.*`, `look.*`, `test-browser-*`,
  `exits-*-4.*`) with their tables (`table.press.*`, `table.firm.md`, `table.cells.md`,
  `table.dock.md`).
- `logs/`: `runs.log` (every step, stamped), the builds, the sweep, the unit checks, the
  guard's output, `wi8-apply.txt`.
- `tools/`: `am-rows.sh` (rows 1 to 8 by sha), `b2-text.py` and `rewrap.py` (commit 2),
  `tree.sh` (the scratch tree), `build.sh`, `serve-run.sh`, `seat.sh` (this seat's lock),
  `batch.sh` and `chromium-steps.sh` (the browser readings), `head.sh` (the worktree's
  readings), `sweep.mjs` and `sweep_table.py`, `press.mjs` and `press_table.py`, `firm.mjs`
  and `firm_table.py`, `wcag-cells.mjs`, `cells_table.py`, `cells_diff.py` and
  `sites_diff.py`, `dock-cells.mjs` (widened to 1440 and 390, light and dark, by
  `dock-widths.py`) and `dock_table.py`, `look.mjs` and `crops_index.py`, `changelog.py`
  and `version.sh` (commit 12), `tone-test.py` and `tone-test-wrap.py` (commit 14),
  `vitest.land.config.ts`, `harness/` (the probe pages and their Vite config), `msgs/` (the
  commit messages).
- Round 2: `readings/r2/` (`head/`, the worktree's readings at `6d061ebb1`; `dockx.*` and
  `dockx-r2.*` with `table.dockx.md`; the head's `dock.head.*`, `press.head.*`,
  `firm.head.*`, `cells.head.all.*`, `test-browser-*` and `exits-*-4.*`; the build
  manifests `dist*.r1.sha256` and `dist*.r2.sha256`), and in `tools/` `b1-text.py`
  (commit 15), `batch-r2.sh`, `r2-rest.sh`, `dockx-r2.mjs`, `dockx_table.py`,
  `r2_compare.py` and `surface.py`. The critic's `critic-r1/dockx.mjs` ran unchanged.

## The orchestrator's ruling at the close (2026-12-16 13:24)

The landing (`wf_80114b56-2ec`) closed clean in round 2. `release/11.3.1` is at `6d061ebb1`, 15 commits on v11.3.0. Its packed tarball (shasum `21dc9cba`, 3,351,839 B) equals the size ratchet, and round 2's commit changed no installed byte.

**For the release seat:**
- No commit needs adding before the battery.
- The CHANGELOG heading is dated 2026-12-16; re-date it if the tag is cut on another day.
- The unit suite runs in the worktree, which has the docs the suite reads.
- Commit 2's body is a fragment, and commits 11 to 13 carry one failing test that commit 14 fixes. Both are recorded, not rewritten.

**SITES.md:** Home Assistant's line now says 16 December, since its HEAD moved this morning (`5c943ecec`; no dock colour, ink, destructive Button or SegmentedTabs change). The letter otherwise holds.

The three owner questions stand with their defaults: the crops (ship as built), row 5's Dialog red over a site's root red (ship it), and the Safari read (not needed for 11.3.1).

**Next:** release/11.4.0 is cut from `6d061ebb1` for the 11.4.0 landing.
