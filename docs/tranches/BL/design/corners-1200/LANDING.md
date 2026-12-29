# Landing: corner names and the Chip (12.0.0)

Build seat, model claude-opus-5-6, rounds 1, 2 and 3, 2026-12-24, finished on 2026-12-28 and 29.

Base: v11.4.0 (the newest tag) with upkeep-minor's `cure.patch` of 03:40:52, `docs/` left out. In `trees/t` that is the tag `base`, and this lane is `master` over it.

## What to apply

| File | Over | sha256 | Bytes |
|---|---|---|---|
| `cure.patch` | base | `59428864417c…` | 174,875 |
| `cure-on-ahead.patch` | base, then paths-1200, names-1200 (`cure-on-paths.patch`) and scroll-1200, laid down as `tools/newpaths.sh` does it. **This is the one for the merge order** | `71ab5616aee8…` | 174,249 |
| `cure-on-1150.patch` | `release/11.5.0` at `222fe6487` (2026-12-28 22:52:51, a README commit over the one that cuts 11.5.0); no tag yet | `1f4878a6a50e…` | 176,894 |
| `rows/1` to `rows/8` | base, in order | | see `readings/rows.txt` |

`tools/rows.sh` writes them all, and checks that the rows in order rebuild the same tree as `cure.patch`. They were written again on 2026-12-28 at 22:56, and each came out byte for byte as on 24 December. All patches leave out `docs/`.

The patches ahead, as read: paths-1200 2026-12-29 00:22:32, names-1200's `cure-on-paths.patch` 2026-12-24 11:43:31, scroll-1200 2026-12-24 06:57:04. No line of this lane goes into `scripts/lib/part-sheets.mjs`.

**paths-1200's new cut puts every rule of glass's in `@layer components.glass`.** names-1200's and scroll-1200's cuts are older, and no longer lie on it: `HandMark.vue` (names-1200 takes it out), `configurator/styles.css`, `control-edge.css`, `scroll-choreography.css`, `scroll-chrome.css` and `scroll-driven.css` conflict. Each keeps the later lane's text with the new layer name. The Configurator's two root tokens are in `tokens/sizing-config.css` now, so of its block only the `@property` that names-1200 added stays. This lane then meets it in `accessibility.css` and `tokens/glass.css`, and its Chip's tint is in the new layer too. `tools/newpaths.sh 8 9` does all of it, and a second run gave the same two trees. The rule in MIGRATION that keeps a site's own leave works over the new layer as it did over the old.

## Round 3: the two things that blocked

1. **The rule that keeps a site's own leave.** `data-leaving` stays on the unmounted Chip, so a rule with any weight outranked a leave that fades the Chip itself. The rule is `:where(.my-chip[data-leaving]) { opacity: 1; scale: none; }` now, in MIGRATION and in the atlas and sci letters, each saying why to keep the `:where()` and to write it outside any `@layer`. It still beats glass's own rule, which is in a layer. In a scoped block Vue compiles it to `:where(.x[data-leaving][data-v-…])`, still without weight (atlas's place for it; compiled with 3.5.39 and 3.5.40).
   The witness has a new cell, `own`. It takes the three rules out of MIGRATION-12.0.0.md and SITES.md as they are printed, and reads every frame after the click for four lists: sci's dock and search field with their own leave blocks, a plain one on a Chip that is both, and atlas's, whose leave is on the seat round the Chip. `@remove` comes 1 ms after the click, the Chip is whole, then it fades through and goes. With round 2's rule (`--own old`) 8 of 8 are red, on the three lists that fade the Chip (`readings/ahead7-own-old-chromium.json`).
2. **One mark on a selected Chip that is both.** `src/styles/accessibility.css` leaves the toggle inside out of both media, and gives the root the 6 px double ring when the toggle has the keyboard. The exclusion under more contrast is in a `:where()`, so the rule weighs what it did and an invalid control's red edge still wins. A third thing the new cell found: under forced colours the ring on an unselected Chip that is both was the system's text colour, where every other Chip's is `Highlight`. `glass-chip.css` keys it.
   The new cell, `marks`, reads both media with each shape off, off with the keyboard, on, and on with the keyboard, against a plain selectable Chip: the same edge, ring and growth on the root, and nothing on the toggle. On round 2's Chip 8 of 8 are red. The unit test in `chip.contract.test.ts` matches both marking rules against the root and the toggle; it fails on round 2's sheet.

Also done from the critic's notes: `tools/ahead.sh` and `tools/onahead.sh` stop on a file with markers left in it (the old test did not), and settle paths-1200's meeting with scroll-1200 in `tabs/styles/drag.css` by keeping paths-1200's file. Its two rules match nothing once scroll-1200 has ended the strip's drag, so that landing may delete the file and its line in `scripts/lib/part-sheets.mjs`. A disabled Chip that is both shows the page's cursor by `pointer-events: none`; its computed cursor is still `pointer`.

## Round 2: the four things that blocked

1. **atlas's `[data-mode]` with no value.** The census now has two more patterns: a selector or a read that names `data-mode` alone, and a remove button named in a test. It found `PlateFilterChips.vue:393` and nothing else of the Chip's; Home Assistant's five hits are its own climate choices. The letter has the line. `tools/covered.py` is new and reads the other way from `tools/letters.py`: each line the census finds under a removed name, at the ref its letter was read at, must be cited. 
2. **sci's two assertions.** Cured in the Chip: with no fade to wait for, it no longer waits, so `@remove` comes inside the one `nextTick` the test gives it. `tools/sci-remove.sh` runs sci's own `owed`, `polish`, `repair-s1` and `repair-r1` specs, read-only at `u/school-grades-sci`, on this Chip: 79 of 79, and again on 2026-12-29 at its new commit. On round 1's Chip `owed.spec.ts:355` was red, as the critic said. The letter names `:356` and `:365` (`:354` and `:363` then) and says they need no change. No other site's tests press a Chip's remove button: atlas's read its markup, and value.js's "Remove selected stop" is a button of its own.
3. **The glyph of an icon Chip with a remove button.** The rule reaches the glyph inside `.glass-chip__content`, and that box lines it up. The contract test matches the rule against all five kinds and is red for two of them on round 1's sheet. The witness's icon cells hold an svg now, and compare its box with the static Chip's.
4. **The merge order's build.** Built and witnessed on the newest cuts (paths-1200 10:57:39, names-1200 11:43:31, scroll-1200 06:57:04) once the disk flag cleared at 11:47: demo and library both build with no line added, the built sheets are clean, and the 52 cells and the 4 new ones are green in Chromium and in WebKit. If paths-1200 alone is cut again, `tools/newpaths.sh 9 11 && tools/merge-gate.sh 11` lays it down, builds it and reads the 72 cells in both engines; if names-1200 and scroll-1200 are cut again on it, `tools/onahead.sh 11` does the first part. Name the branch in `tools/rows.sh` before writing the patches.

Also done from the critic's notes: a disabled Chip that is both takes no press, so the page's cursor shows; the README and MIGRATION say to key a list by its items; the witness's `leave` cell reads the Chip that is both; the invitation's letter speaks from 11.2.2, the version it runs; and the doubled line in `tools/resolve.py` is gone.

## What changed, per row

**1. The bar.** `useBarShape` and its test are deleted, with `data-shape` on Button, ToggleGroupItem and SegmentedTabs, the three rules and `--radius-bar`. 11.4.0 had already set the token to 6 px, so the default look is the same; under the stadium line a wrapped control was a 12 px box and is round now. On `release/11.5.0`, `baseSize.ts` had useBarShape as its one reader and goes with it.

**2. Strip, panel, 12 px.** `--radius-strip`, `--radius-panel`, `rounded-panel` and glass's `--radius-xl` are gone. A vertical strip reads `min(var(--radius-control), var(--radius-pill))`: 6 px, and under the stadium line half its tab, up to 16 px, where 11.4.0 drew 12. The Configurator, the music staff and the popover's content read the surface.

**3. The aliases.** `--radius-badge`, `-tab`, `-button` and `-dialog` are gone, and no part declares or reads a corner named for a part. `--radius-dock-card` is untouched.

**4. The scales.** `--radius` is gone and each role holds its own value. Glass declares none of Tailwind's shadow sizes, and none of its radius sizes but four: `--radius-xs`, `-sm`, `-lg` and `-3xl` at Tailwind's own values, because the dock's sheets read them and reach a site outside its Tailwind build. **They go when the dock redesign lands**; its tree read `sm` and `--radius-dock-card` when this was checked. Whoever takes them out has two sites to write to about `--radius-3xl`: keyframes.js reads it at `demo/styles/page-swap.css:51`, and fourier at `web/src/components/morph/FourierMorphDemo.vue:259`, `web/src/components/paper/PaperView.vue:612` and `web/src/styles/workspace.css:114`. Home Assistant sets its own. Until the redesign lands, Tailwind's values move two dock cuts (`dock/styles/run.css:816` and `:821`): a `rounded` dock's from 4 to 2 px and a `card` dock's from 10 to 8 px. The five `--glass-shadow-*` tokens hold the values themselves. `controlSizeClass` had left before v11.4.0.

**5. The Card.** `corner` is `pad`, `data-corner` is `data-pad`, `CardCorner` is `CardPad`. The value is `room`, owner question 9's default. No site passes it.

**6. The pill.** `shape="pill"` is gone from the Chip. `cell` stays.

**7. The booleans.** Props are a union: static, `selectable`, `removable`, `selectable` with `removable`, and `action`, which takes neither. The type fixture holds the four refusals. A Chip that is both is a `<span>` with a toggle and a remove button beside each other, since a button can't hold a button; attributes go to the toggle, and the root carries `data-state`.

`@remove` fires after the fade, 130 ms after the click. The Chip waits for its own `opacity` transition and nothing else, so an endless animation of a site's can't hold it, and with no such transition it doesn't wait. A Chip dropped during the fade says nothing. One its list keeps comes back after 250 ms: the first cut brought it back in the next tick, and a list that answers through a route would have shown it again on its way out.

The tint (`--glass-fill-tinted`) leaves the root and is declared on the Chip and the glass Badge. The base had the static Chip's own (`e04362622`) and upkeep-minor the class merge. A new test, `tests/styles/per-instance-composite.test.ts`, refuses any such mix on a root; it is red on the base.

Two defects the gate's cells found, cured here: an icon Chip's remove button covered its whole glyph on a coarse pointer, and a cell Chip's lay over its label.

**8. The roster and the docs.** `.published-roster` loses eleven names. The build reads MIGRATION.md for a name that leaves, so land the MIGRATION section with this. DESIGN.md's corner and shadow tables follow.

Left alone, and why: the selected Chip's fill, flood and pads. They are 11.4.0's tuned values, and the fill is material-1200's.

## The gate

`tools/witness.mjs` serves one built demo and reads 72 cells: 44 of `parts`, 8 of `own`, 8 of `marks`, 4 of `theme`, 4 of `open`, 4 of `twelve`, over light and dark, 390 and 1440, and for the wrapped controls, the Chip and the Card a fine and a coarse pointer.

| Cell | What it reads |
|---|---|
| `wrap`, `stadium` | a wrapped Button and toggle, a strip and a vertical strip, at the default and under `--radius-control: var(--radius-stadium)` |
| `chips` | rounded, icon and cell, each static, selectable off and on, action, removable, and both off and on: corner, attributes, pressed state, no button in a button, the content clear of the remove button, the tint; from round 2, the glyph's box in each icon Chip against the static one's |
| `cards`, `shadows` | the room's pad by `data-pad`; the five elevation shadows and `--shadow-card` |
| `leave` | a removable Chip, one its list keeps and, from round 2, one that is both: said once for two clicks, at opacity 0, with frames between; gone from its list, or back; no size moves under Reduce Motion |
| `own` | round 3: the printed rule on four lists that keep a leave of their own: `@remove` at once, then every frame of that leave, with and without Reduce Motion |
| `marks` | round 3: more contrast and forced colours, each shape off and on, with and without the keyboard, against a plain selectable Chip |
| `theme` | all 80 pages of the demo under roles of 3, 9 and 17 px: about 370 controls, 53 marks, 60 surfaces and 155 rows a pass |
| `open` | new in round 2: the same theme with each page's plates open. A Dialog, a Sheet, a Popover, a Menu, the Select lists of five pages, a hint and a toast draw the surface's 17 px |
| `twelve` | all 80 pages: no 12 px corner outside a dock, but a round end 24 px tall |

| Build | Chromium | WebKit |
|---|---|---|
| base (`dist-base-2`, round 1's cells) | 34 of 44 `parts` red, and `theme` and `twelve` red | 42 of 52 red |
| round 1's cure over the lanes ahead (`dist-round1`) | 8 of 44 `parts` red, the icon Chip's glyph in each | not run |
| round 2's cure over the lanes ahead (`dist-round2`) | 8 of 8 `marks` red; with round 2's rule, 8 of 8 `own` red | not run |
| **over the newest lanes ahead (`dist-ahead-9`)** | 72 of 72 green | 72 of 72 green |
| over them with paths-1200 of 24 December (`dist-ahead-8`) | 72 of 72 green | 72 of 72 green |
| over the base (`dist-cure-8`) | 60 of 60 `own`, `marks` and `parts` green | 60 of 60 green |
| over 11.5.0 (`dist-on1150-8`) | 60 of 60 green | 60 of 60 green |

These builds hold the code of the patches as they stand; 11.5.0's later commit changed its README alone. The log of the round is `readings/r3.log`, where each line gives the time a run started, and the readings are `readings/r3-*.json`. The log counts red cells, so `GREEN 0 of 44` is a full pass. `theme`, `open` and `twelve` were not run again over the base and over 11.5.0: rounds 2 and 3 changed no corner, and round 1 read `theme` and `twelve` green in Chromium on each.

One `leave` cell was red once, in Chromium on 24 December at 13:54: a Chip its list keeps was not back at full opacity 600 ms after the click, in a run the Mac slept through or was slowed in. The same build was green at 16:53 and again on 28 December. The Chip takes about 510 ms to go and come back, so the cell now watches for 900 ms.

Commands: `~/.claude/guard/guarded --timeout 20 -- node tools/witness.mjs --engine chromium --dist trees/dist-ahead-9 --label ahead9`; for WebKit, `guarded --exclusive webkit --timeout 25` and `--engine webkit`; for the base, `--dist trees/dist-base-2 --api old`.

**The shadow cell** (`readings/shadows.txt`): all six shadows compute to the same string on the base, on this lane, on the lanes ahead and on 11.5.0, in light and dark at both widths. Re-run it with `--cells parts` and `python3 tools/shadows.py`.

**The built sheets** (`tools/dist.py`, `readings/dist-*.txt`): no removed name, class or attribute is declared or read anywhere in dist/, in each of the builds (`dist-ahead-9.txt`, `dist-cure-8.txt`, `dist-on1150-8.txt`). The base has fifteen kinds.

**A site's sizes** (`tools/scale.mjs`, `tools/reads.mjs`): what `rounded`, `rounded-lg`, `--radius-xl` and the rest resolve to in a site's own build, before and after. MIGRATION's table is read from it.

**Types and units** (`readings/r3-unit-*.txt`): the whole unit suite ran on the final code of all three trees on 2026-12-29. 3,571 pass over the base, 3,568 over the newest lanes ahead (3,556 there without this lane) and 3,759 over 11.5.0. The 44, 43 and 44 that fail are, title for title, the ones that fail on each tree without this lane (`unit-base.txt`, `r3-unit-ahead9.txt`, `unit-r1150.txt`); they read `docs/` or `dist/`, which the tree leaves out. `vue-tsc` is clean on all three for the package and its tests, but for two lines of `FourierField.smoke.test.ts`, which asks for a built package and fails the same on the base.

**Bytes**, every sheet and every script in dist/, gzipped:

| | css | js |
|---|---|---|
| base | 175,070 | 357,021 |
| this lane | 175,043 | 357,073 |
| the lanes ahead (paths-1200 of 10:57:39) | 75,842 | 342,825 |
| with this lane (paths-1200 of 24 December, 13:04:18) | 75,936 | 342,865 |
| with this lane (paths-1200 of 29 December, 00:22:32) | 75,992 | 342,908 |

## Meeting the other lanes

- **paths, names, scroll (ahead).** What paths-1200's new cut adds is at the top. Under it six files conflict: `chipVariants.ts`, `SegmentedTabs.vue`, `ToastAction.vue`, `glass.css`, `manifest.ts` and `vite.utility-emit.ts`. `tools/resolve.py` settles them, changes one example name in paths-1200's test, and points the Chip's test at the sheet where paths-1200 keeps it, `src/components/chip/glass-chip.css`. paths-1200's build now refuses a class string with two utilities for one property, so the icon Chip's box is written with `not-data-removable:`.
- **overlay (behind), its 11:52:22 cut.** It meets one file of this lane, `overlay-plate.css`: keep its `data-glass-reveal` selector and this lane's `--radius-surface`. The other three conflicts are there without this lane. Its `cure-on-1150-names-scroll-corners.patch` lies over this lane's 11.5.0 patch of 11:19:38, which is still the current one.
- **`release/11.5.0`.** `cure-on-1150.patch` is settled over it. Laying this lane down again, seventeen files conflict (`readings/on1150.txt`), settled by `tools/on1150.sh` and `tools/resolve1150.py`, and `accessibility.css` takes both lists of what is left out. `git rm` both files in `_shared/shape/`, and take 11.5.0's side of the two `useHydrating` files.
- **tile-1200** takes the Chip's `cell`. **tokens-1200** takes the four sizes left for the dock if the redesign has not.

## Census

Lines of code and tests at the busiest ref of each site, comments left out. gregg has none. Every line is in `readings/census.tsv`. Read again on 2026-12-29 at 03:20, at the refs in `tools/refs.txt`. Three repositories are being worked in, so run `tools/census.py`, `tools/letters.py` and `tools/covered.py` once more on the day of the landing:

- **sci**: the letter is read at `u/school-grades-sci`, now `3dc96fe61`. It moved two lines the letter cites. It and the two newer branches took `u/o95-r12-sci` in and dropped FilterColumn, so the letter's lines for that branch are gone.
- **atlas**: the letter is read at `u/o95-r12-atlas`; `u/o95-r13-atlas` has the same lines. Of its round 13 branches, `u/r13-f-atlas` moves the drawer's lines by 8 to 101, and `u/r13-g-atlas` has already taken `radius.css:29` and `:35` out. That second one also brings a test (`u-b7-glass-shape-tokens.spec.ts`, "the installed glass holds the marks, buttons, cards, panels and dialogs") that looks for `--radius-button`, `--radius-panel` and `--radius-dialog` in Glass's own sheet. Once it merges, the letter needs a line for it: those three leave the test's list.
- **Home Assistant**: `apx/press-w9` holds the same lines as `master`.

**Three misses in the letters, found in this pass.** The census reads names, and a test that builds a name from its parts has none to read. atlas's `radius-audit.spec.ts:89` wants a line the letter deletes, and its `:95` refuses the `--radius-control` line the letter asked for, which it never needed, since both are 6 px. sci's School Grades `tokens.spec.ts` holds the seven names in a table of its own. The letters have all three. Every other site's tests and scripts were searched for a name built that way, and hold none.

| Name | atlas | sci | value.js | keyframes.js | fourier | daraksha | gaggle | home-assistant | slides | invitation | speedtest | parkway |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `--radius-bar` | 5 | 2 | · | · | · | · | · | · | · | 1 | · | · |
| `useBarShape` | · | · | · | · | · | · | · | 1 | · | · | · | · |
| `--radius-strip` | 2 | 2 | · | · | · | · | · | 1 | · | · | · | · |
| `--radius-panel` | 3 | 2 | 6 | 1 | 8 | · | · | · | · | · | · | · |
| `rounded-panel` | · | · | 7 | · | · | · | · | · | · | · | · | · |
| `--radius-xl` | · | 7 | 1 | · | · | 7 | · | · | 14 | · | · | · |
| `rounded-xl` | · | · | 2 | · | · | · | · | · | · | · | 2 | · |
| `--radius-badge` | 2 | 3 | · | · | 1 | · | · | · | · | · | · | · |
| `--radius-tab` | 2 | 2 | · | · | · | · | · | · | · | · | · | · |
| `--radius-button` | 3 | 2 | 1 | · | 2 | · | 17 | 3 | · | · | · | · |
| `--radius-dialog` | 2 | 2 | 1 | · | · | · | · | · | · | 1 | · | · |
| `--radius` | 5 | · | · | · | 1 | · | · | 1 | · | 1 | · | · |
| `rounded (bare)` | 13 | 9 | 1 | · | 7 | 3 | 10 | 3 | · | 3 | · | · |
| `--radius-lg` | · | 3 | 3 | 2 | 7 | · | · | · | 12 | · | 3 | · |
| `--radius-xs` | · | 3 | · | 2 | 4 | · | 7 | · | · | · | · | · |
| `--radius-sm/md/2xl/3xl` | 11 | 19 | 7 | 1 | 4 | 12 | 8 | 13 | 6 | · | · | · |
| `shadow-scale` | 2 | 1 | 1 | · | · | 8 | · | 5 | 9 | · | 2 | · |
| `data-mode chip` | 7 | 7 | 2 | · | · | · | · | 1 | · | · | · | · |
| `data-mode bare` | 1 | · | · | · | · | · | · | 5 | · | · | · | · |
| `h-mode` | · | · | · | · | · | · | · | 1 | · | · | · | · |
| `Chip tag mode` | 7 | 3 | 3 | · | · | · | 3 | · | · | · | 3 | 2 |
| `Chip tag shape` | · | · | 1 | · | · | · | · | · | · | · | 3 | · |
| `Chip tag @remove` | 1 | 3 | · | · | · | · | · | · | · | · | · | · |
| `glass-chip--pill` | · | · | 1 | · | · | · | · | 5 | · | · | · | · |
| `Card corner` | 7 | 1 | · | · | · | 2 | · | · | · | · | · | · |

`rounded (bare)` counts prose and `shape="rounded"` too: the class itself is on one line in value.js and two in fourier, of which one compiles against Tailwind alone and does not change. The `Card corner` counts are the sites' own `corner`; none passes `room`.

The `data-mode bare` row is atlas's one line, and five in Home Assistant that are its own. `rounded (bare)` also counts prose in two Python files each of sci and Home Assistant.

`tools/letters.py` read each of the 188 lines the letters cite at its ref: none is wrong. `tools/covered.py` read the 145 lines the census finds under a removed name at those refs: each is cited, or is one of 13 read and left, with the reason in the script. The wedding tracker answers 401, so its note asks the desk to search.

## Not run

- `theme`, `open` and `twelve` over the base alone and over 11.5.0, as above.
- No site was built. For the landing: atlas's plate chips and sci's three chip rows with the rule their letters give, and Home Assistant's scale script.
- These older visual specs name what is gone, or pin corners from before 11.4.0, so they look stale already: `w1-radius-redress` (both), `sheet-radius`, `config-right`, `config-in-sheet`, `viz-configurator-suite`, `_wdelta0-capture`. `release-10-1-5-critic-8` and `-9b` list `--shadow-sm` to `--shadow-2xl`. That is from reading them: none was run or changed.
- The dock's redesign was not merged. Its files were not edited.
