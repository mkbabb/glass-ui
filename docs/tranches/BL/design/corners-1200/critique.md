# Critique: corner names and the Chip (12.0.0)

## Round 1

Critic seat, model claude-opus-5-6, 2026-12-24, 11:03 to 11:11. Own tree `trees/c1`: v11.4.0's archive without `docs/`, upkeep-minor's `cure.patch` of 03:40:52, then this lane.

**Verdict: holds after fixes.** Four things block.

### Read and run here

- `cure.patch` applies to the base. The eight rows in order rebuild the same tree, and it equals the seat's `master`. The three patches' hashes match LANDING.
- `cure-on-1150.patch` applies to `release/11.5.0` at `517321067`, still the newest.
- `cure-on-ahead.patch` applies clean over the newest cuts ahead: paths-1200 10:57:39, names-1200 `cure-on-paths.patch` 10:58:52, scroll-1200 06:57:04.
- Types, which LANDING lists as not run on the last edit: `vue-tsc --noEmit` is clean on `cure.patch`. With `-p tsconfig.test.json` only the two `FourierField.smoke.test.ts` lines remain, as LANDING says. Over the newest lanes ahead both are clean.
- The five changed or new test files, 82 tests: all pass on the cure, 28 fail on the base. With `utility-layer.test.ts`, 112 pass over the newest lanes ahead.
- **No browser ran in this round.** The disk flag was up from 11:02 (27 GB free), so the guard refuses browser runs and builds. The Chromium and WebKit results were read from the seat's `readings/*.json`, not reproduced. Those files do show what LANDING's table says: 52 of 52 in both engines over the lanes ahead, 34 of 44 `parts` red on the base in Chromium, 42 of 52 red on the base in WebKit.

### Blocking

1. **The atlas letter misses a line.** `src/charts/frame/PlateFilterChips.vue:393` on `u/o95-r12-atlas` is `.plate-chips__chip[data-mode] { min-block-size: var(--plate-chip-height); }`, inside the coarse-pointer block. `data-mode` leaves the Chip, so the rule matches nothing. The letter names `:311` and stops. The cause is `tools/census.py`: its pattern wants `data-mode` with one of the four values, so a bare `[data-mode]` is never found. Widen the pattern, run the census again, and add the line to the letter. A search of the other sites for bare `data-mode` found no other Chip line.

2. **The sci letter leaves two assertions red.** `tests/unit/eddiediff/owed.spec.ts:353-355` and `:362-364` on `u/school-grades-sci` click a remove button, wait one `nextTick`, and expect the place to be gone. Measured on this Chip with no animation to wait for: no call after one `nextTick`, one call after two. The letter says the event "comes at once" and names no test. Name those lines with the wait they need. Look at each other site's tests that click a remove button for the same shape.

3. **An icon Chip with a remove button does not size its glyph.** The rule is `.glass-chip--icon > svg:not([class*="size-"])` (`glass-chip.css`). In a removable Chip the glyph sits inside `.glass-chip__content`, so the child selector misses it. Mounted with an `svg` in the slot, the rule matches for static, `selectable` and `action`, and does not match for `removable` or for both. The glyph then draws at its own size, 24 px for a Lucide icon, and not the `--ui-glyph` rung. The gap was there on the base, but this lane rebuilt that box, and the CHANGELOG says it is wide enough for both. The witness missed it because its icon cells hold the letter "A" (`tools/harness/Page.vue`). Extend the selector to the content seat, put an `svg` in the icon cells, and compare its box across the kinds.

4. **The tree in merge order has not been built.** paths-1200 and names-1200 were cut again at 10:57:39 and 10:58:52, after `cure-on-ahead.patch` (10:54:20) and after the build the witness read (10:43). The patch applies and the unit files pass, but the build is what refused twice before: a part sheet not listed, and two utilities for one property. On the newest cuts `scripts/lib/part-sheets.mjs` still has no `surface` line without `tools/ahead.sh`. When the flag clears, build it and run the 52 cells in both engines, or hand that to the landing as a named step.

### Notes

- **The four sizes kept for the dock.** LANDING hands their removal to tokens-1200 without naming who reads them. `--radius-3xl` is read by Home Assistant at `frontend/src/tiles/css/plate.css:18`, `rows.css:101` and `sheet.css:20`, by keyframes.js at `demo/styles/page-swap.css:51`, and by fourier at `web/src/styles/workspace.css:114`. If the four leave in the same major, MIGRATION's "the same" for `-3xl` needs a second look and those sites need a line.
- **The dock moves on this lane.** `dock/styles/run.css:816` and `:821` read `--radius-xs` and `--radius-lg`, so the cap cut of a `rounded` dock goes from 4 to 2 px and of a `card` dock from 10 to 8 px. It ends with the redesign, but LANDING should say it.
- **What `theme` reads.** The cell loads each page and opens nothing, so a Dialog, Sheet, Popover, menu, Select list, hint and toast are not judged under the three-token theme. Only the source test covers them. Open one of each, or say so.
- **What `leave` reads.** Only a `removable` Chip. The Chip that is both has the extra `focus-ring` and interactive classes on its root. From the source its transition still holds, but no cell reads it.
- **A list keyed by index.** Vue reuses the leaving Chip for the next item, which then wears `data-leaving`: it is unseen for a quarter of a second and a press on its remove button is dropped (two quick removals took one item). One line in the README, key by the item, is enough.
- A disabled Chip that is both keeps `cursor-pointer` on its root, since `disabled:` classes do not reach a `<span>`.
- SITES says slides sets its sizes on `.deck`. It sets them on `:root` (`src/styles/deck.css:22`, `:89-92`, `:256-258`). No letter is still right: the deck sets the three tier shadows it uses itself, at `:190-192`.
- The invitation is on 11.2.2, where a panel reads 12 px and a dialog its own 28 px. "They'd drop from 14 px to 10 px" describes 11.4.0. Say what they will see from the version they run.
- `tools/resolve.py` ends with the same replacement twice, with two different names. The second does nothing.
- Lint is clean on the five record files. No lane or plan ids were found in the lines the patch adds, beyond one comment in `scripts/lib/subpath-policy.mjs` that was there already.

### Held under attack

- `@remove` fires once for two clicks, at opacity 0, 128 to 135 ms after the click in the WebKit readings, with frames between, and with no scale under Reduce Motion.
- sci's `removeChip` does not use `currentTarget`, so the null after the wait does not reach it.
- atlas's `radius.css` reads `--radius-sm` and `--radius-md` from `:root`. The seat's own reading shows Tailwind still writes a size read that way.
- Semver: the new names are `CardPad`, `pad`, `data-pad` and the Chip's booleans, all in the brief.

### Left on disk

`trees/c1` (39 MB), this seat's own tree, is no longer needed. The permission check refused its delete, so it was not tried again and `DELETED.tsv` has no line for it.

## Round 2

Critic seat, model claude-opus-5-6, 2026-12-24, 12:58 to 13:35. Own tree `trees/c1`, base rebuilt from the tag's files (they match v11.4.0 without `docs/`) and upkeep-minor's `cure.patch`.

**Verdict: holds after fixes.** The names, the scales, the Card and the pill hold. Two things block: the rule the letters and MIGRATION give a site to keep its own leave, and the marks on a selected Chip that is both, under more contrast and forced colours. Round 1's four are met.

### Blocking

1. **The rule that keeps a site's own leave cancels it when that leave fades the Chip.** MIGRATION gives `.my-chip[data-leaving] { opacity: 1; scale: none; }`, and the sci letter gives the same behind `:is(.edd-place__chip, .svf-search__chip, .svf-docks__chips .glass-chip)`. `data-leaving` stays on the Chip through the site's leave, because the Chip has unmounted and nothing takes it off. The sci rule weighs (0,3,0). sci's `.svf-chip-leave-to` (`dashboards/svf/tool/docks/ToolDocks.vue`) and `.svf-search-chip-leave-to` (`dashboards/svf/tool/docks/SearchField.vue:367`) sit on the Chip itself and weigh (0,2,0) with their scope. So `opacity: 1` wins over their `opacity: 0`.
   - Measured with the docks' leave block and the letter's rule: opacity is 1 and scale `none` in every frame, then the Chip is gone at about 130 ms, in Chromium and in WebKit. That is a cut, where sci fades today, and the letter says "please keep yours with this rule".
   - `:where(.row .glass-chip[data-leaving]) { opacity: 1; scale: none; }` has no weight, still beats glass's layered rule, and lets the site's leave win: opacity ran 1, 0.95, 0.75, 0.51, 0.28, 0.07 in Chromium and the same shape in WebKit.
   - `readings/ownleave.txt` stops at the event and never reads the leave after it, which is why this passed. atlas's leave is on the seat around the Chip and eddiediff's is on `.edd-place__pick`, so those two play. Change the rule in MIGRATION and in the letters, and add a cell that reads the frames after the event for a list whose leave fades the Chip.

2. **A selected Chip that is both is marked twice.** `src/styles/accessibility.css` marks `[data-state="on"]` and `[aria-pressed="true"]`. This Chip carries the first on its root and the second on the toggle inside it.
   - `prefers-contrast: more`: the root and the label each take a 2 px border, so a second box stands round the words, and the Chip grows 8 px wide on selection where a selectable Chip grows 4 (115.9 to 123.9 px, against 50.8 to 54.8).
   - `forced-colors: active`: two `Highlight` outlines, the inner one drawn over the label's letters and over the icon's glyph. With the keyboard on it the toggle takes the 6 px double ring round the words, and the root keeps a plain 2 px edge, so the ring is not round the Chip as it is elsewhere.
   - That sheet's own comment says an indicator inside a marked part takes no second mark. Mark the root alone, put the focused double ring there, and read both media in the witness. Read in Chromium, light and dark. The WebKit run was still waiting for the lock and was stopped.

### Read and run here

- The rows in order equal `cure.patch`, and equal the seat's `master`. `cure-on-ahead.patch` over the cuts LANDING names gives the seat's `onahead6` tree.
- On my own build of that tree: `parts` 44 of 44 in Chromium and in WebKit, and `theme`, `open` and `twelve` green in WebKit at 390 dark. On the base, 34 of 44 `parts` are red in Chromium.
- Types are clean. `tests/components` and `tests/styles`: 2,728 pass, and the 3 that fail are the ones LANDING describes.
- `tools/letters.py`: 199 lines, none wrong. `tools/covered.py`: 176 lines, none without a letter. Each ref in the census is still the newest commit of its branch.
- A size read in a scoped `<style>` or in a `.css` file that Tailwind scans is written out: `--radius-md`, `--radius-xl`, and in a scoped style `--radius-2xl` and `--shadow-md` too. So gaggle's, fourier's, sci's and value.js's reads of those need no letter.
- The leave: once for two presses of Enter, 130 ms, no scale under Reduce Motion, in both engines. A list that answers 150 ms later shows nothing in between.
- The Chip that is both: every size, cell, icon, right to left and a wrapped label. A press at its edges reaches the toggle and a press on the cross the remove button, at a fine and a coarse pointer, in both engines.

### Notes

- **paths-1200 was cut again at 13:04:18**, after LANDING. `cure-on-ahead.patch` still applies clean over it. With paths-1200's side taken in one conflict, the demo and the library build, `tools/dist.py` is green, the same 3 unit tests fail and no more, and 28 of 28 cells are green in Chromium at 390. WebKit was not run on it.
- **That conflict is between paths-1200 and scroll-1200**, in `src/components/tabs/styles/drag.css`, and `tools/ahead.sh` commits it with its markers in. `! grep -rl '<<<<<<<'` does not stop a script under `set -e`; the same line is in `tools/onahead.sh`. So LANDING's `onahead.sh 7 && merge-gate.sh 7` would build a tree with markers. Write the test as `if grep …; then exit 1; fi` and settle the file.
- The overlay lane's cut meets this one in `overlay-plate.css` alone, as LANDING says.
- LANDING says a disabled Chip that is both shows the page's cursor. It does, by `pointer-events: none`; its computed cursor is still `pointer`.

### Left on disk

`trees/c1` (40 MB), `trees/dist-c2-ahead`, `-base`, `-newest` and `-probe` (3.6 MB each) and `trees/lib-c2-newest` (5.2 MB). None is needed after this round. The permission check refused a clean-up in round 1, so none was tried. The probes are in `tools/critic-2/` and the readings are `readings/c2-*.json`.

## Round 3

Critic seat, model claude-opus-5-6, 2026-12-29, 03:29 to 04:38. Own tree `trees/c1`.

**Verdict: holds after fixes.** The code holds: I found no fault in the patches. Two lines of the record block, one in the Home Assistant letter and one in MIGRATION. Neither needs a build. Round 2's two are met.

### Blocking

1. **The Home Assistant letter misses a line.** `tests/frontend/e2e/witness/r13/board/u2_marks.ts:155` on `master` is `libraryChip(k, on, "icon"), libraryChip(k, on, "pill")`. The letter changes that function's type at `:127` to `"icon" | "rounded"` and stops, so the call at `:155` no longer typechecks, and Glass's own Chip on that board would be handed a shape it no longer has. `"pill"` there becomes `"rounded"`. `tools/census.py` finds `chipAttrs("pill"` and `chipVariants(` only, so a call through a helper has no hit, and `tools/covered.py` can't report what the census lacks. Add the line, and add a bare `"pill"` to the census for any file that names a Chip. I searched the twelve sites with refs for a bare `"pill"`: every other hit is a dock's, a tab strip's, or cited already.

2. **Four names leave with no row in MIGRATION, and LANDING says the build checks for one.** The package's rule (`scripts/verify-export-types.mjs`, `rosterRatchetFailures`, and the comment over its test in `tests/public-surface.spec.ts`) is that a name leaves `.published-roster` only with a table row whose first cell is that name alone. `--radius`, `--radius-md`, `--radius-xl` and `--radius-2xl` have no such row, in this section or in the older ones, and `--radius-xl` and `--radius-2xl` are not written out anywhere in it. The other seven pass on rows of older releases; this section's first cells hold two names each, so none of its own rows count.
   Row 8 also takes the eleven names out of the roster, so the check has nothing left to compare and passes in silence. LANDING's "The build reads MIGRATION.md for a name that leaves" is not so for these. Give each name its own row, at the least those four, and correct the sentence. To prove it, run the check with the base's roster and the new MIGRATION: it should name nothing. (I ran the row pattern alone over both texts, not the whole verifier.)

### Read and run here

- The base is v11.4.0 without `docs/`, with nothing changed that upkeep-minor's cut does not name. `cure.patch` and the eight rows give one tree, the seat's `master`. `cure-on-ahead.patch` gives `onahead9`, and `cure-on-1150.patch`'s base is `release/11.5.0` at `222fe6487`, still the newest. The three hashes match LANDING, and the cuts ahead are the newest there are.
- names-1200's and scroll-1200's lines are all in `ahead9` but for comments, among them the `drag.css` ones LANDING explains.
- Over the lanes ahead: `vue-tsc -p tsconfig.test.json` is clean, and the Chip, Card and corner tests pass, 126 of 126. With round 2's `accessibility.css` rules put back, "is marked once" fails.
- Chromium, run again on `dist-ahead-9`: 60 of 60 `parts`, `own` and `marks`. On the base 34 of 44 `parts` are red. On round 2's Chip 8 of 8 `marks` are red, and with round 2's rule 8 of 8 `own`.
- A new probe, `tools/critic-3/probe.mjs`, in Chromium, light and dark, with and without Reduce Motion: Enter pressed twice on a Chip its list keeps says `remove` once, the focus stays on its button, it comes back whole, and a second press later works. With `transition: none` on everything the event comes within one frame. A `--radius-control` set after load reaches a wrapped Button, a wrapped toggle and an icon Chip.
- The 80-page `theme`, `open` and `twelve` cells were read from the seat's files, not run again: 12 of 12 green in each engine, 80 pages a pass.
- The roster of `lib-ahead-9`, read from its sheets, is the committed one, name for name.
- `tools/letters.py`: 188 lines, none wrong. `tools/covered.py`: 145, none without a letter. A fresh census differs from `census.tsv` only on `u/school-grades-p3`, which has moved again; no letter is read at that ref.
- WebKit: the new probe ran and gave the same readings as Chromium, 4 of 4. My second WebKit run (`own` and `marks` at 390) was still waiting for the lock at 04:38, so I stopped it. Those cells were read from the seat's file, 60 of 60 at 02:53, and not run again.

### Notes

- `u/eddiediff-readers` in sci (2026-12-29 02:05) is not in `tools/refs.txt`. It holds the same Chip lines as `u/school-grades-sci`. `u/school-grades-p3` and atlas's `u/r13-k-atlas` have moved since the census. LANDING already asks for one more pass on the day.
- Two comments still tell the old chain: `src/components/alert/index.ts:8` (`--radius-lg` to `--radius` to 10 px) and `src/components/tooltip/TooltipContent.vue:196`.
- `ahead9` can only be rebuilt from `trees/t`: `tools/newpaths.sh` merges its branches, and names-1200's cut no longer applies to paths-1200's by itself. Until names-1200 and scroll-1200 are cut again, keep `trees/t`, or write `ahead9` over the base as a patch beside the others.
- LANDING names the readers of `--radius-3xl` for whoever takes out the dock's four sizes. `--radius-sm` has one that needs a look then: value.js `demo/shared/ui/color-chips/chip.css:27`, a `.css` file, where that site has Tailwind read only `.vue`, `.ts` and `.html`.
- value.js and keyframes.js run 11.1.0, where a panel is 12 px. Their letters give sizes from 11.4.0, so what they see is 12 to 10 px at each `--radius-panel` line.
- Lint is clean on the record files and on the lines the three patches add.

### Left on disk

`trees/c1` (41 MB), not needed after this round. The permission check refused a clean-up in round 1, so none was tried, and `DELETED.tsv` has no line for it. The readings are `readings/c3-*.json` and `readings/c3.log`.
