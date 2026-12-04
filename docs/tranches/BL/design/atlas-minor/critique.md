# DataTable and Dialog for atlas: the critiques

Rounds 1 to 4 are in `critique-sci.md`. From round 5 the critic appends here.

## Round 5, the critic (2026-11-29): holds after fixes, four items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `driver/RELEASE-TRAIN.md` §1.2, §2, §5 (B13), §6.2, §7 and §8 with its two amendments, round 2 of `RELEASE-TRAIN-CHECK.md`, `DESIGN.md`, `ROOT.md`, `NOTE-atlas.md`, `SITES.md`, `LANDING.md`, round 4 of `critique-sci.md`, every patch in `rows/` (the six rows, the stand-in and both over-phone cuts) and `cure.patch`'s index. It read on the cure tree `useSpring.ts`, the detent engine, `DialogContent.vue`, `useDataTableFit.ts` and `data-table/styles.css`, keyframes.js 6.0.0's `SpringProgress` and `RAFPlayback`, and the motion canon's P0, P2, P5 and P6. No file on any branch was changed, and nothing was staged or committed.

### The base this round read

release/11.2.0 is not cut. release/11.1.2 stood at **c61bad04b** when this round began: five commits past the builder's base 952126cf2, ports' early five (9d02f4ae9, a91a0fcfa, 07b6dbe3f, fded56da7, c61bad04b), two of which edit `sheet/detents/use.ts`. A `git archive` of it without `docs/` is `trees/c5-base`, made its own git root, `node_modules` linked to the main checkout.

### What this seat ran

- **Applies.** Every row applies on c61bad04b in its order with `git apply`; M-5's detent hunks land 6 lines down (the early five). The rows cut there in the order M-6, M-1, M-3, stand-in, M-5, M-4, M-2 rebuild `cure.patch`'s `src` and `tests` file for file. `cure.patch` is sha256 3e028057…8938, as ROOT says.
- **Over the other lanes on c61bad04b** (each lane's patch as it stands: the phone's `cure.patch` of 10:20, dock-frames' `cure-11.1.2.patch` of 10:49, repin-leave's `cure-release-11.1.2.patch` of 12:55):
  - dock-frames, then M-6 to M-2 without the stand-in: every row with `git apply`.
  - the phone, then the stand-in and the rows with both over-phone cuts: every row with `git apply`.
  - the phone and dock-frames, then the rows with the over-phone cuts: every row with `git apply`.
  - repin-leave alone: its patch no longer applies on the head (one of two hunks in `sheet/detents/use.ts` fails after the early five). Over what does apply, the rows apply, M-5 with fuzz.
  - the phone and repin-leave together, in section 8's L3 order or section 2.3's: repin-leave fails over the phone in `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue` and `detents/use.ts`. The tree the rows must land on (the three lanes landed) does not exist yet, as LANDING says.
- **Units** (vitest, two workers, under the guard). Each row on the one before it on c61bad04b type-checks clean (`vue-tsc -p tsconfig.src.json`) and passes the row suites: 97, 100, 103, 107, 117 and 122 tests. On the final tree the builder's 60 suites with `public-surface.spec.ts`, `classNames.test.ts` and `springTokenMirror.test.ts`: 664 pass, 7 fail, all seven in `public-surface.spec.ts` and all for want of a built `dist/`; the same seven fail on the base. The cure's `useSpring.test.ts` and `sheet-detent-clock.test.ts` on the base's source fail the three frame-clock tests and pass the rest: the clock tests bite.
- **Browsers**, Playwright 1.61.1, one browser per run and a new context per cell, both closed in `finally`, every run under `guarded`, WebKit under `--exclusive webkit`. Trees: `c5-base` and `c5-cure` (the head with `cure.patch`), `c5-tb` and `c5-tc` (the same two with this seat's page), and `c5-m3` (M-6, M-1 and M-3 alone on the head). Harness: `trees/c5-harness`, the builder's round-5 harness copied unchanged, with this seat's `C5Page.vue`, `c5-probe.mjs`, `c5-foldlist.mjs` and three chain scripts. Readings in `tools/data-c5/`, logs in `tools/logs-c5/`.
  - Chromium, the headless shell: this seat's tint and caption cells, light and dark (13:45); the blur probe on the GPU lane at 1, 1.25 and 2 device pixels per CSS pixel; the grow at the display's rate and near 30 Hz on the GPU lane, base and cure; round 3's fold cells and this round's reduced cells on the cure; the builder's 13 cells on base and cure (13:45 to 13:49); the builder's table cells and atlas's phone route on `c5-m3` (13:50 to 13:52).
  - WebKit: round 5's reduced and resize fold cells, the fold's cost, the grow near 30 Hz and atlas's first open at 390 on base and cure, and the builder's 13 cells on base and cure, in one hold (below). A second hold for this seat's tint cell and the rows-alone tree was queued at 14:01; its outcome is under "WebKit".

### Verdict

R4-1 holds: with the hint gone the plate is as sharp as a fresh raster through the grow on Chromium's GPU lane at 1, 1.25 and 2. R4-2's cost is now read over the frames that move and stated for the owner; the text leaves out the stall after the first frame and gives one run's range (below). M-5 takes dock-frames' `frameStep` as it lands and its tests bite, and atlas's first open at 390 is GREEN on the cure in WebKit and RED on the head. Hunk 4 is rebuilt and every row applies on the head as it now stands, ports' early five included. M-6, M-1 and M-3 alone on the head hold their own table cells and atlas's cards from the first frame in Chromium.

Four items block:

- **R5-1 (M-1).** A row's hover and selection tint reaches the stuck first cell in one frame while the rest of the row takes it over 200 ms, and leaves it in one frame, whenever the table is scrolled sideways. M-1 is marked ready to land.
- **R5-2 (SITES.md).** It tells Home Assistant and gaggle that neither depends on glass. Both do, and the release train has both read the 11.2.0 candidate.
- **R5-3 (M-2, R4-3).** The reduced fold still ends well past its 120 ms clock in WebKit (about 0.2 s on glass's table, about 0.3 s on atlas's layout, in four steps up to 127 ms apart), over P6's 150 ms. The way out DESIGN §9 puts to the owner, stopping the widths, is unmeasured.
- **R5-4 (M-5, M-4).** The rows that will land are the over-phone cuts, and no browser cell has read them over the phone's patch, which changes the detent path and `DialogContent.vue`. LANDING already marks both "in review"; this item names what they need before they leave it.

### Blocking

**R5-1. The stuck first cell takes a row's tint in one frame (M-1).**

Claim: DESIGN §2, "The ground and the rule tween in on `--duration-fast` … A selected or hovered row's tint is laid over the stuck cell's ground." P0: nothing changes between two frames.

Evidence: `styles.css` gives `.data-table-row-interactive` `transition: background-color var(--duration-fast)` and its tint as `background`; M-1 gives the stuck first cell an opaque `--card` ground while `data-scrolled-inline` is set, and lays the row's tint over it as `background-image: linear-gradient(var(--surface-tint-8), …)`, which no transition carries (a gradient image does not interpolate from `none` in any case). This seat's cell (`c5-probe.mjs`, `?am=c5-tint`: a selectable table of twelve 120 px columns in a 344 × 400 region, scrolled 100 px sideways; each frame read after its rendering update):

| tree, scheme | hover in | hover out | selection made in a task | scrolled back to 0 with the row selected |
| --- | --- | --- | --- | --- |
| head, light | the row's tint alpha 0 to 0.06 over 95 ms and on to 0.08; the first cell is transparent and shows it | the same back down | the same | nothing moves |
| cure, light | the first cell's tint layer whole in the hover's first frame (12 ms); the row's alpha from 0.0002 up over 200 ms | the layer gone in the first frame (6 ms); the row still at 0.08 and easing down | the layer whole at 9 ms; the row from 0.0003 | the layer gone at 7 ms; the cell's ground fading from 1 to 0.25 over the next 100 ms, so the cell loses its tint and then regains it through the fading ground |
| cure, dark | the layer whole at 6 ms; the row from 0.0003 | gone at 2 ms | whole at 8 ms | gone at 7 ms; the ground from 1 down over 100 ms |

(`tools/data-c5/c5-chromium-light.json`, `c5-chromium-dark.json`.) On the head the whole row tweens. On the cure the first cell of a hovered or selected row changes tint between two frames while its neighbours ease, in both schemes. Every site with a selectable table wider than its region meets it: gaggle's Ledger is one (R5-2).

The cure: carry the stuck cell's tint on a property its own transition carries (its background colour, or a shadow layer beside the rule it already eases), so it eases with the row, and read the cell again in both engines and schemes, with Reduce Motion where the transition runs.

**R5-2. SITES.md says Home Assistant and gaggle do not depend on glass.**

Claim: SITES.md, "Home Assistant and gaggle. Neither of you depends on glass, so nothing changes."

Evidence:
- Home Assistant. `hassio-config`'s `origin` (the config repository, a820751bb, July) has no glass, but its deploy line, `hassos/master` at 06d4dc40c (today), builds `frontend/` as `glass-ha` on `@mkbabb/glass-ui` 11.1.0. `frontend/src/tiles/sheet.ts` opens every thing's sheet on glass's `Dialog` and `DialogContent`, or on a phone on `SheetContent` with `detents: ladder.value`. M-5's frame clock reaches its detented sheet's rise and rung changes and its dialogs' springs. The live state promises Home Assistant the 11.1.2 candidate, and §1.2 of the release train has it read 11.2.0's.
- gaggle. `origin/master` (648b2b0, May) has no glass, but its live branches do: `origin/site-r-w5` (today) pins `@mkbabb/glass-ui` 11.1.1 in `dashboard/`, whose `parts/Ledger.vue` is a selectable, responsive DataTable with `#row-actions`, `aria-row-count` and `get-row-index`, and whose `App.vue` opens a `SheetContent` at `detents [0.5, 0.92]` on a phone. M-6 changes Ledger's card markup and its cards' role (a `listbox` of `option`s becomes a `grid` of rows), puts its rows in the table's own viewport, and adds 0.25 rem inside the cards; M-1 gives its first column a sticky ground and R5-1's cut; M-5 reaches its sheet. §1.2 has gaggle's vendor build read the 11.2.0 candidate.

The cure: rewrite both lines from what each line ships today, and read Ledger's cards and its sheet as fourier's tables are read.

**R5-3. The reduced fold still ends past its clock in WebKit, and the alternative put to the owner is unmeasured (M-2, R4-3).**

Claim: B13's R4-3, "the reduced fold ends within its 120 ms clock in WebKit". P6: "each fade runs 150 ms or less". DESIGN §9: stopped widths "should end within its 120 ms in WebKit too (not measured)".

Evidence: the builder's own WebKit file (`tools/data-r5/fold-webkit-cand2-y.json`, read again with its `r5-rm-read.mjs`): on glass's table the fold takes 5 moving frames over 193 ms (gaps 57, 30, 43, 47 ms) and the return 4 over 194 ms (gaps 87, 41, 46); on atlas's layout 4 over 281 ms (gaps 82, 66, 117) and 4 over 317 ms (gaps 96, 74, 127). This seat's WebKit run on the head with the cure reads the same: glass's table 223 and 214 ms from the change, atlas's layout 356 and 280 ms, four moving frames each, gaps up to 121 ms (below). So on atlas's layout a reader who asks for reduced motion sees the column close in four steps of about a quarter each, about ten a second. The Chromium cells on this seat's cure tree read 125 to 150 ms. ROOT names the cause (a layout per frame, each frame covering at most 33 ms), and LANDING keeps M-2 "in review". The question in §9 rests on one measured option and one guessed one.

The cure: read the stopped-width delivery (the leaving column's cells fading over 120 ms with the widths at their end state) in WebKit on glass's table and atlas's layout, from a harness switch rather than the patch, so the owner rules between two readings; or cure the per-frame cost under the reduced-motion layer. Either way the note's sentence follows the reading.

**R5-4. The over-phone rows are unread in a browser over the phone's patch (M-5, M-4).**

Claim: LANDING, "If the phone lands before this lane, M-5 and M-4 land as their over-phone patches"; §2.3 and §8's L3 land the phone first, and the freeze waits for it.

Evidence: `4-M-5.over-phone.patch` and `5-M-4.over-phone.patch` were type-checked and unit-tested over the phone (ROOT, Stacking). Every browser reading in ROOT, and this seat's, ran without the phone. The phone's round-5 patch replaces the detented Sheet's rise with its compositor slide (`detents/travel.ts`) and adds its scrim and outside-press handling to `DialogContent.vue`, so atlas's phone route (the R3-1 cell: the rise, the close, the stalls), the held Sheet close and the Dialog's grow and held close are each a different motion over it. repin-leave's patch, required for the freeze, no longer applies on the head and conflicts with the phone's in `DialogContent.vue` and `detents/use.ts`; the tree these rows land on is still to be made by those two lanes.

The cure: in round 6, read the builder's Dialog cells, `sheet-390`, `sheet-heavy-390` and the held closes over the phone's patch with the over-phone rows, in both engines, and over repin-leave's once it applies on the head; LANDING then names the tree each row was read on.

### Reproduced

- **R4-1** (`tools/data-c5/blur-chromium-gpu-cure-a.json`, the builder's `r5-blur.mjs`, the GPU lane, "ANGLE Metal Renderer: Apple M5 Max"). No plate carries `will-change` at any stop. The drawn plate over a fresh raster's sharpness, at x scales 0.70 to 0.99: the 512 px plate 0.89 to 1.03 at 1, 0.99 to 1.00 at 1.25, 1.00 at 2; atlas's plate 1.00 to 1.01 at 1, 0.99 to 1.01 at 1.25, 0.99 to 1.01 at 2. The one low cell is the builder's own (the 512 px plate at 1 and 0.98, x scale 0.994): 0.89 here against 0.92 in ROOT, still far from the hint's 0.48. ROOT's range should read 0.89.
- **The grow** (`r5-chromium-gpu-a.json`, the builder's `r5-read.mjs`). At 120 Hz the cure's 512 px plate lands 628 ms after its first frame and atlas's 710, every gap under 17 ms. With the page held near 30 Hz (frames 30 to 31 ms at the median, up to 45 and 50 ms) they land 670 and 745 ms after it: 42 and 35 ms behind, about the excess of their five and seven frames over 34 ms. The head's bloom lands 297 and 301 ms after its first frame near 30 Hz.
- **The builder's 13 cells** in Chromium's software lane: on the cure sticky, fit, both card cells and `vcards-390` GREEN and the control RED; the six Dialog cells read RED by the probe's 60 Hz judge and GREEN on the 30 Hz clock (`builder-read.mjs`), the four origin cells' first frames at 0.000 to 0.001 of the travel, worst steps 0.49 to 0.99 of the allowance. On the head every table cell and the four origin cells are RED, the deep-link and reduced cells GREEN.
- **Round 3's fold cells and the reduced cells** in Chromium on the cure: all held (`fold-read.mjs`): no overflow, worst 0.40 to 0.84; the reduced change in 125 to 150 ms.
- **M-6, M-1 and M-3 alone** (`c5-m3`): sticky, both card cells and `vcards-390` GREEN, the control RED; atlas's phone route paints the cards from the first visible frame with no table frame, the cards' viewport 390 × 655 at 169 with a range of 111,440 px, and the 4,000 px wheel lands at 4,000 with rows 9 to 17 mounted and no overlap. Its rise and close steps read RED there, as they should without M-5 (279 px across a 118 ms frame up, 361 px down).
- **R4-2.** Read again from the builder's WebKit file frame by frame (`c5-foldlist.mjs`): on the final, every moving frame after the first costs 9 to 13 ms on glass's table and 3 to 21 ms on atlas's, as DESIGN says.

### WebKit

One hold of the lock, 13:58:57 to 14:00:40, after 45 minutes waiting for it; WebKit 26.5, "Apple GPU", on `c5-base` and `c5-cure` (`tools/data-c5/*-webkit-*-a.json`).

- **The builder's 13 cells.** On the cure the six table cells hold their verdicts (sticky, fit, both card cells and `vcards-390` GREEN, the control RED), and the six Dialog cells are GREEN on the 30 Hz clock (worst 0.80 to 0.96 of the allowance on the opens, 0.89 to 0.99 on the closes). On the head every cell is RED but the reduced one. The four origin cells' first painted frame sits at 0.035 to 0.039 of the way from the button at opacity 0.035 to 0.039, where the builder's run read 0.009 to 0.014 and Chromium reads under 0.001; the note's "the plate's first frame is exactly the button's box at zero opacity" is Chromium's reading.
- **atlas's first open at 390** (`sheet-heavy-390`). The head: RED, the table on 63 frames, 334 px in one 105 ms frame up and 537 px across 130 ms down. The cure: GREEN, the cards from the first visible frame, no table frame, the rise's worst step 0.997 of its allowance, its largest 142 px across a 152 ms frame, the close's largest 232 px across 161 ms, the cards' viewport 390 × 655 at 169.
- **The grow near 30 Hz** (`grow-*-busy25-1440`, frames 27 to 28 ms at the median, up to 75 and 77 ms). The cure's plates land 696 and 752 ms after their first frame, against 626 and 713 ms in the builder's 60 Hz run. The head's bloom lands 340 and 329 ms after its first.
- **The fold's cost while a width moves** (`foldcost-*`, read frame by frame with `c5-foldlist.mjs`). Glass's 120-row table: the first moving frame 38 and 63 ms, the gap after it 61 and 76 ms, then 22 ms for the second frame of the fold and 11 to 16 ms for the rest. atlas's table: first 31 and 32 ms, gap after it 59 and 46 ms, then 4 to 17 ms. Round 4's critic read 13 to 20 ms on glass's table, the builder 9 to 13; this run, on the same source plus ports' early five at a load of 27, reads 11 to 22.
- **The reduced fold** (`fold-rm-*`, `r5-rm-read.mjs`). Glass's table: 4 moving frames over 169 ms (223 ms from the change), gaps 68, 35, 50; back 4 over 214 ms, gaps 89, 45, 50. atlas's layout: 4 over 302 ms (356 from the change), gaps 94, 71, 121; back 4 over 280 ms, gaps 86, 65, 112. With the layer only: 10 and 9 frames over 304 and 333 ms. With the script only: 5 and 5 over 182 and 176 ms. These agree with ROOT's, and R5-3 stands on them.
- **One false RED.** The judge fails the script-only fold (`fold-js-rm-1440`), the leaving column read at 4.94 px (opacity 0.03) and then gone. The probe's frame counter goes from 13 to 15 there: frame 14, the one the end frame paints in, was not read. This seat does not count it against the cure.
- **The resize cell and the other reduced cells** in the same file hold: no overflow, worst 0.88 and 0.94 on the resize (its fold over 281 ms, its return over 301), 0.66 to 0.93 on the reduced phases.
- **The second hold did not run.** Queued at 14:01 (`tools/harness-c5/c5-wk2.sh`) for the stuck-cell tint and the caption on the head and the cure, light and dark, and for the builder's table cells and `sheet-heavy-390` on M-6, M-1 and M-3 alone. At 14:24 it was still waiting for the lock, behind three other sessions' WebKit runs that had waited 54 to 66 minutes, so this seat stopped it and its servers. It was not refused, and it was not retried. So R5-1 is read in Chromium only, and the rows alone are read in Chromium only.

### Should fix, not blocking

- **The frame after the fold's first, and the range.** In the builder's WebKit file the first moving frame (30 to 61 ms of main-thread time on glass's table) is followed by a gap of 47 to 73 ms in all four phases on glass's table (54 and 73 ms on the final) and of 32 to 58 ms on atlas's; this seat's run reads 61 and 76 ms on glass's and 59 and 46 on atlas's. So every fold in WebKit starts with a stall of three or four 60 Hz frames, which the P5 text in DESIGN §9 and the note leave out: they give the first frame's cost only. And the P5 text's "9 to 13 ms … under one 60 Hz frame" is one run's: this seat's reads 11 to 22 ms for the frames after the first (median 13). The text the owner rules on should give both runs' range.
- **No unit test reads the reduced clock.** ROOT's M-2 "Unit tests" bullet lists "the reduced clock", but no test calls `readReducedClock` or runs a fold under reduced motion; only the browser cells read it. Add the test or strike the words.
- **A plate first measured at under a pixel never shows.** `restRect` returns null for a box under 1 px, the post-flush watch reads only once per open, and the resize observer returns while `rest` is null, so a plate laid out at 0 × 0 at the open (a teleport target not yet laid out, content behind a `v-if` with no padding) paints at opacity 0 for as long as it is open. Seed `rest` from the observer's entry when it is null, so the motion works or fails where it can be seen.
- **P2 names "dialog in".** P2 keeps overshoot off a dialog's entrance and gives it to the ruled spatial morphs only. The origin grow rides `panel`'s one rebound, 46 × 33 px on atlas's plate. The scope's placement asks for "the panel in, no overshoot out", so this is the orchestrator's ruling, but DESIGN §9's question on the panel row should cite P2.
- **The cards' caption shows only while they hold rows.** The table projection renders `#caption` in every state; the cards render it only with rows (this seat's caption cell: with rows the caption is there, 23 px tall; with none it is absent). A visible name then appears and goes with the rows.
- **The stuck ground cuts under Reduce Motion.** glass's reduced-motion layer runs every transition on a zero clock on this head (`a11y-overrides.css`, `transition-duration: 0s`), so the ground and rule M-1 eases in arrive in one frame there. The shared shortfall is O-350's, which L5 routes to B11 in 11.2.1; the record could say M-1 meets it.
- **LANDING's base.** It names 952126cf2; the head is c61bad04b. Every row applies and passes there (above). LANDING should name the head it was last read on, and say what M-5, M-4 and M-2 wait for if dock-frames misses the freeze and lands on release/11.2.0 after this lane (the stand-in is "never from this folder").
- **M-7** is read in Chromium only; its state should say so in the table, as its row's note does.

### What holds

- **Semver.** Every new public name is a minor's: `viewportRef` (`DataTableViewportRef`), `fit`, `fold`, `#caption`, `width`, `rowHeader`, `DialogOrigin`, `origin` widened to an element, and `preset` widened to a getter. `frameStep` and `readReducedClock` live in `exitClock.ts`, which no barrel exports. The card markup change is named for the CHANGELOG (M-6). Nothing is renamed or removed. The published roster lists theme tokens and utilities, which the lane does not touch.
- **M-5 against keyframes.js.** `useSpring` no longer arms the engine's `play`; `drive()` runs from the target watch, `snap` and `reset` stop the loop, and a reset leaves the spring as keyframes.js's own `reset` did (stopped), so no path that moved before stops moving now. The detent engine's loop reads the live spring each frame, so a re-seated leg runs on, and a reduced-motion snap still lands through `onFrame`.
- **The stand-in** is dock-frames' `frameStep` and `useSpringMount.ts` note line for line, and over dock-frames' patch every row applies with no stand-in.
- **Consumers at origin/master.** fourier's four admin tables and the spec line SITES names (`web/e2e/f-w14-uia.spec.ts:523`, `.data-table-card-title, dd`) are as stated; value.js and daraksha mount sheets and keyframes.js a detented controls pane, which SITES's frame-clock line covers; atlas's origin/master has no data view and pins 7.0.0.

### Housekeeping

- The trees `trees/c5-base`, `c5-cure`, `c5-stack`, `c5-rows`, `c5-tb`, `c5-tc`, `c5-m3`, `c5-read-m3`, `c5-read-wk` and `c5-harness` (about 150 MB) are not deleted: the permission check refused `rm -rf` of `trees/c5-stack` by its literal path, and this seat did not look for another way. So no line was written to `~/.dev-logs/disk-reclaim/DELETED.tsv`, and they wait for the owner, with the builder's round-5 trees. The harness is copied to `tools/harness-c5/`, so the trees can be rebuilt from it and the patches.
- No server was left running; each chain stopped its own.

## Round 6, the critic (2026-11-29): holds after fixes, five items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `driver/RELEASE-TRAIN.md` §1.2, §2, §5 (B13), §6.2 and §8 with its amendments, round 2 of `RELEASE-TRAIN-CHECK.md`, `DESIGN.md`, `ROOT.md`, `LANDING.md`, `SITES.md`, `NOTE-atlas.md`, round 4 of `critique-sci.md`, round 5 above, every row patch in `rows/` and `cure.patch`'s index. It read the over-phone cut against its row line by line. Nothing was committed or staged, and no branch was changed. But this seat did change the main checkout's working tree, as R6-1 says.

### R6-1 comes first: this seat erased the main checkout's uncommitted work

At about 16:00 a `cd` into a scratch worktree that was never created failed, and the two commands after it ran in `/Users/mkbabb/Programming/glass-ui` itself: `git checkout -q -- .` and `git clean -qfd`. Every tracked file with uncommitted changes there went back to HEAD, and every untracked file that `.gitignore` does not cover was deleted, across the whole repository and every lane's folder, not only this one. Ignored `trees/` folders, commits and branches are untouched. `tmutil` shows no local snapshot and no backup destination, and `~/.claude/file-history` holds none of the files. The main session was told at once, and the owner was notified.

What this seat restored in this folder, and how each was checked:

| file | source | check |
| --- | --- | --- |
| `rows/0-stand-in.patch` to `rows/6-M-2.patch` (seven) | `git diff` of each commit in the builder's `trees/r6-rows`, as `cut-rows.sh` cuts them | sha256 and size equal to the originals, read before the loss (b4aa6d13, f59a7216, 0a12c69f, 48df809f, 569916d4, 4fbb4cad, f1519c47) |
| `rows/5-M-4.over-phone.patch` | `trees/r6-phone`: its M-4 commit and its later zero-plate commit, put together at the M-5 stage | sha256 0206a3df, equal |
| `cure.patch` | the index the builder wrote, and the diff of `r6-rows` from its base to M-2 | sha256 b92fcefb, 154,502 bytes, equal |
| `DESIGN.md`, `ROOT.md`, `LANDING.md`, `SITES.md`, `NOTE-atlas.md`, `critique.md` (round 5's text) | this seat's own reading of each in full, written back | byte size and line count equal to the originals (58,018, 27,161, 8,895, 6,414, 18,954 and 23,923 bytes) |

Still lost from this folder: `rows/4-M-5.over-slide.patch` (no tree holds it); `tools/DESIGN-r4.md`, `DESIGN-r5.md`, `ROOT-r4.md`, `ROOT-r5.md`, `LANDING-r5.md`, `NOTE-atlas-r5.md`, `SITES-r5.md`, `cure-r4.patch`, `cure-r5.patch` and `rows-r5/`; and `tools/data-r5`, `data-r6`, `data-c5`, `logs-r5`, `logs-r6`, `logs-c5`, `harness-r5`, `harness-r6`, `harness-c5`, with this seat's own `harness-k6`, `data-k6` and `logs-k6`. Some can be rebuilt: round 4's patch and record are in commit 5b6ca8cb6, the round-6 and round-5 harnesses survive as `trees/r6-harness` and `trees/c5-harness`, and the builder's other trees hold the round-5 rows as commits. The readings ROOT and LANDING cite (`tools/data-r6/*.json`, `tools/logs-r6/*.log`) cannot be re-read until they are run again.

The cure is the main session's and each lane's: pause the seats that write under `docs/tranches/BL` until each lane has rebuilt its files from its own context and trees, so no round lands on a reverted base. Right after the loss, several patches the train stacks on were older versions or gone: `audit/phone-scroll/cure.patch` (sha256 468189f6) and `slide.patch` (gone), dock-frames' `cure-11.1.2.patch` (bcb0cd31), repin-leave's two patches (reverted), specular's `cure.patch` (reverted) and `cure-release-11.1.2.patch` (gone). Their lanes put them back by 16:09: the phone's two (7a11849e, dacdf50b), dock-frames' (3536bc14) and repin-leave's two (7bb2c062, becc700e) match the hashes this seat read at the round's start; specular's two are back as 1276a73a and 604f505c, which this seat cannot compare, since it took no hash of them before.

### What this seat ran

- **The base.** release/11.1.2 at **c61bad04b**, its head when this round began and the builder's base. release/11.2.0 is not cut. `trees/k6-base` is a `git archive` of it without `docs/`, made its own git root, `node_modules` linked; `trees/k6-cure` is the same with `cure.patch`. Making `k6-cure` first extracted the whole archive, `docs/` included (5.3 GB), before the same job removed it.
- **Applies.** Every row applies on the head in its order, and the rows end at `cure.patch` exactly. In the orders §2.3 and §8's L3 give:
  - dock-frames, the phone, the rows (M-4 as its over-phone cut): every row applies, with no stand-in;
  - the phone first, then dock-frames: both apply;
  - dock-frames, the phone, `slide.patch`, the rows with the over-slide cut: every row applies;
  - specular's `cure-release-11.1.2.patch` (13:56), then dock-frames: dock-frames does not apply (`button/styles.css` at 102, `slider/styles.css` at 309), so M-5 has no `frameStep`; over specular and the phone with the stand-in, every row applies;
  - repin-leave (14:02): it does not apply on the head or over the phone, as LANDING says.
- **Types and units.** `vue-tsc -p tsconfig.src.json` on the cure: clean. The whole vitest suite, two workers under the guard, on the base and on the cure: on both, the same 37 tests fail in the same 12 files, all for want of `docs/` or a built `dist/`, and the cure passes 31 tests more (2,477 against 2,446). These were meant as the row suites alone; zsh did not split the list, so each run took the whole suite.
- **Consumers**, read-only: fourier, value.js, keyframes.js and daraksha at `origin/master`, Home Assistant at `hassos/master` (06d4dc40c), gaggle at `origin/site-r-w5` (333f763 when read; d573d10 since 15:57, with the same glass pin), atlas at sci-report's and lv-atlas's `origin/master` and at `u/n30-atlas` (now fe02e0b; no data view file has changed since f59768c).
- **Browsers: none ran.** This seat built its two trees and queued Chromium and WebKit cells: the stuck cell's tint on a scroll into a selected row, a hover reversed after 80 ms, a deselection and a scroll back under a hover, the same in RTL, and the zero-size plate with a body 0, 300 and 1,200 ms late. Chromium waited in the guard's browser queue and WebKit for its lock. Meanwhile the kernel zone passed the guard's 16M line (16.17M at 15:59). This seat stopped both runs after R6-1. Neither was refused, and neither was retried.

### Verdict

M-6 holds as a row. The cure type-checks, its suites add no failure anywhere in the suite, the stack applies where LANDING says it does, and the SITES lines hold against each site's line. Five items block:

- **R6-1**, above: the record this round reviewed was erased by this seat and is rebuilt in part; the over-slide cut and every rounds-5 and 6 reading under `tools/` are gone.
- **R6-2 (M-3, LANDING).** M-3 is marked ready to land, and LANDING says M-6 and M-3 can land alone, but M-3 does not apply without M-1, which is in review.
- **R6-3 (M-4).** The zero-size plate's grow is claimed and unread in a browser. By the code, a body that arrives late cuts the plate in mid-grow instead of growing it from its opener.
- **R6-4 (M-1).** R5-1's cure has no critic's read in a browser, and its readings are among the files R6-1 lost.
- **R6-5 (M-2).** R4-3 is not met by either delivery, and the owner's question on the reduced widths has no date and no default ruling, so the default ships over P6 in WebKit.

### Blocking

**R6-2. M-3 is marked ready to land and does not apply without M-1.**

Claim: LANDING, "So M-6 and M-3 can land alone on the head, and M-1 once its review closes"; M-3's state "ready to land"; its "stacks with: M-1".

Evidence: on the head with M-6 applied, `git apply --check rows/3-M-3.patch` fails in `data-table/styles.css` at 110 (its hunk sits after M-1's tint rule) and in `tests/components/ui/data-table/DataTable.test.ts` at 453; its other files apply. The builder's "the three alone" reading is M-6, M-1 and M-3 together, not M-3 without M-1.

The cure: cut M-3 over M-6 alone so it can land while M-1 is in review, or mark it "waits for M-1" and correct the sentence.

**R6-3. A plate laid out under a pixel does not grow from its opener when its body arrives; it cuts in at the spring's current position (M-4).**

Claim: DESIGN §5.2 and ROOT, M-4, "the plate's ResizeObserver reads it once the plate has a size, and the grow plays from there". The owner's law: nothing changes instantly.

Evidence, by reading the cure: the mount spring starts at the open whether or not the plate has a box (`useSpringMount`'s open watch sets the target at once); while `rest` is null `springStyle` writes opacity 0; when the observer later sets `rest`, the next render writes the frame for wherever `p` stands. A body 300 ms late finds `panel` most of the way to rest, so the plate goes from opacity 0 to most of its opacity, and from no transform to nearly its resting box, in one frame. A body later than the spring's settle makes it appear whole. The unit test that bites ("measures a plate first laid out at under a pixel once it has a size") stubs `requestAnimationFrame` to never run, so `p` stays at 1 and the test cannot see this. ROOT says no browser cell lays a plate out under a pixel. This seat's cell for it (`zero-300`, `zero-1200`) did not run (above).

The cure: when the plate's box is first read after the open, start the grow from its opener there: seat the spring at the dismissed end and set it going again, or hold the target until the box is read. Then read it in a browser with a late body, in both engines, on the 30 Hz judge.

**R6-4. M-1's tint cure is unread by a critic, and its readings are lost (M-1).**

Claim: LANDING marks M-1 in review, "has not had a critic's read".

Evidence: by reading, the cure is sound: the body row's first cell keeps the same two-layer `box-shadow` in every state; `--data-table-stuck-tint` is set only for `.data-table-row-interactive` under `data-scrolled-inline`, which is the only row the base tints; its transition is `--duration-fast` on `--ease-standard`, the row's own; the RTL rules out-rank the LTR ones in each state. This seat's cells for it did not run, and the builder's readings (`tools/data-r6/tint-*.json`) went with R6-1.

The cure: run the tint cells again in both engines, light and dark: the builder's (hover in, hover out, a selection, the scroll back) and the ones this seat queued (a scroll into a selected row, a reversed hover, a deselection, RTL).

**R6-5. The reduced fold's default breaks P6 in WebKit, and its question has no date (M-2).**

Claim: B13's R4-3, "the reduced fold ends within its 120 ms clock in WebKit"; P6, "each fade runs 150 ms or less"; DESIGN §9, "the patch keeps the eased widths until the owner rules".

Evidence: ROOT's own WebKit readings: the eased widths end 173 to 340 ms after the change in three painted steps of up to 75 px; the stopped widths fade within 120 ms once they start, but start 77 to 127 ms late and cut 34.5 to 37.8 px. D7 dates P5's naming (Dec 3); nothing dates this question or gives it a default, so the eased widths ship.

The cure is the orchestrator's: give §9's reduced-widths question a date and a default in the release train, and keep M-2 in review until it is ruled. The lane's part stands: its numbers are the measured ones.

### Should fix, not blocking

- **LANDING's stack table leaves out specular.** §2.3 lands specular before this lane, and dock-frames' patch does not apply over specular's (above). That is a conflict between those two lanes; LANDING should say the tree it lands on needs it resolved.
- **gaggle's reach row.** `dashboard/src/report/styles/page.css:328` (d573d10) gives the reach row's cells `position: relative` outside any layer, which beats glass's `@layer components`, so in a report table scrolled sideways that row's first cell scrolls away while the rest hold. SITES could tell gaggle.
- **M-6 alone carries an unused parameter.** `cardCellRole(col?)` reads `col` only from M-3 on.
- **The over-phone M-4 cut** changes only context lines against `5-M-4.patch`, as LANDING says. The over-slide M-5 cut applied over dock-frames, the phone and `slide.patch` before R6-1; this seat did not read its body, and it is now lost.

### What holds

- **Semver.** No barrel exports `frameStep`, `readReducedClock` or `useDataTableFit`; the new names are a minor's, as round 5 read.
- **The stand-in** is dock-frames' `frameStep` line for line.
- **SITES.** fourier wraps each admin DataTable in its own labelled region and passes the table no label, so the cards' new label duplicates nothing, and `f-w14-uia.spec.ts:523` reads titles only once the `dd`s go, as SITES says. Home Assistant's deploy line pins 11.1.0 and has `LONGEST_EXIT = 1200` and an `opener` prop. gaggle's Ledger is selectable and responsive with `get-row-index`, and `.data-table-card-fields` still exists for its reach-row rule. value.js and keyframes.js pin 11.1.0 and daraksha 11.0.2, with no DataTable; keyframes.js's pane is a detented sheet. sci-report's `dashboards/` pins 7.0.0 (lv-atlas's `origin/master` pins 6.0.0) and `u/n30-atlas` pins 10.1.0.

### Housekeeping

- `trees/k6-base` and `trees/k6-cure` (about 60 MB) are not deleted: the permission check refused `rm -rf` of `trees/k6-cure`, and this seat did not look for another way. The 5.3 GB `docs/` extract inside `k6-cure` was removed by the same command that made it; its line is now in `DELETED.tsv`.
- The scratch copies used for the restore are in the session scratchpad. No server or browser of this seat's is running.

## Round 7, the critic (2026-11-29): holds after fixes, one item blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `driver/RELEASE-TRAIN.md` §1.2, §2, §5 (B13), §6.2, §7 and §8 with its amendments (the 16:25 ruling on the reduced fold among them), round 2 of `RELEASE-TRAIN-CHECK.md`, `DESIGN.md`, `ROOT.md`, `LANDING.md`, `SITES.md`, `NOTE-atlas.md`, rounds 5 and 6 above and round 4 of `critique-sci.md` (rounds 1 to 3 for their open items), and every patch in `rows/` with `cure.patch`. It read the round-7 source line by line where it differs from round 6's (`data-table/styles.css`'s stuck cells, `DialogContent.vue`'s edge watcher and `hold`, `useSpringMount.ts`), and beside them `useLeaveFinished`, `ModalOverlay.vue`, `scrimOpacity`, `useDataTableFit.ts`'s frame writer and the `DialogContent.vue` hunk of repin-leave's patch. No file on any branch was changed, and nothing was staged or committed. Every git command that moves files ran as `git -C` on a tree's absolute path after a check that its `.git` exists, and every script that `cd`s starts with `set -e` or chains the `cd`; nothing ran `checkout`, `restore`, `reset`, `clean` or `stash` in the main checkout.

### The base this round read

release/11.2.0 is not cut. release/11.1.2 stood at **980ecba68** (the carousel's fix on top of c61bad04b) when this round began. A `git archive` of it without `docs/` is `trees/c7-base`, made its own git root, `node_modules` linked to the main checkout. The other lanes' patches were the ones ROOT cites, unchanged: the phone's `cure.patch` 7a11849e and `slide.patch` dacdf50b, dock-frames' `cure-11.1.2.patch` 3536bc14, repin-leave's `cure-release-11.1.2.patch` 7bb2c062 and `cure.patch` becc700e, specular's `cure-release-11.1.2.patch` 604f505c.

### What this seat ran

The harness is `tools/harness-c7/`: the builder's round-7 probes copied unchanged, with this seat's `app/C7Page.vue`, `c7-probe.mjs`, `apply-check.sh`, `units.sh`, `units-alone.sh`, `stack-units.sh`, `m63.sh` and `c7-chain.sh`. Readings are in `tools/data-c7/`, logs in `tools/logs-c7/`.

- **Applies** (`apply-check.sh`, `logs-c7/apply-check.log`), each on a fresh copy of the head:
  - the rows in their order with the stand-in: every row applies, and `cure.patch` there equals the rows' tree file for file;
  - over dock-frames (its `src` and `tests`) with no stand-in: every row; the stand-in's `exitClock.ts` and `useSpringMount.ts` equal dock-frames' byte for byte;
  - the phone, then dock-frames (and in the other order), then the rows with M-4's over-phone cut: every row; `5-M-4.patch` fails there (`DialogContent.vue:83`), as LANDING says;
  - the phone, dock-frames and `slide.patch`, then the rows with both cuts: every row;
  - specular, then the rows with the stand-in: every row; specular, then dock-frames: dock-frames fails (`button/styles.css:102`, `slider/styles.css:309`), as round 6 read;
  - repin-leave's two patches fail on the head (`detents/use.ts:76`; `cure.patch` also `SheetContent.vue:199`) and over the phone (five files), as LANDING says;
  - M-6 alone, then M-3: both apply. M-3 without M-6, M-1 without M-3, M-2 without M-1 and M-4 without M-5 do not. The table chain (stand-in, M-6, M-3, M-1, M-2) and the motion chain (stand-in, M-5, M-4) each apply alone.
  - The rows share files with repin-leave's patch only in M-4's `DialogContent.vue` and M-5's `detents/use.ts`. The table's rows share none.
- **Types and units**, vitest with two workers, every run under `guarded`:
  - `vue-tsc -p tsconfig.src.json` is clean on the head with the rows and on the phone tree with the rows. M-6 alone and M-6 with M-3 on the head type-check clean and pass the table suite (36 and 39 tests).
  - The whole suite on the head and on the head with the rows: the same 39 tests fail in the same 12 files on both, all for want of `docs/` or a built `dist/`; the rows pass 34 tests more (2,507 against 2,473).
  - The cure's suites on round 6's source: the three hold tests fail and the other 78 pass. On the head 27 fail. So the hold's tests bite.
  - The stack's suites (data table, dialog, sheet, `useSpring`, `useSpringMount`): 203 pass on the head with the phone, dock-frames and the rows, and 169 without the rows, as ROOT says.
- **Browsers**, Playwright 1.61.1, headless, one browser per run and a new context per cell, both closed in `finally`: Chromium's headless shell in its software lane, and WebKit 26.5 under `--exclusive webkit`. The trees were built with the builder's `build-tree.sh`: `c7-base` (the head), `c7-r6` (the head with `tools/cure-r6.patch`, round 6's source), `c7-cure` (the head with the rows), `c7-pbase` (the head with the phone's cure and dock-frames') and `c7-phone` (`c7-pbase` with the rows, M-4 as its over-phone cut), and later `c7-m63` (M-6 and M-3 alone). Each guarded run served its own trees, and the guard stopped them with it.
  - Chromium, in three guarded runs from 18:25: the builder's late-plate cells on four trees; this seat's held-plate cells on four trees, with and without Reduce Motion; the builder's tint cells, light and dark, on three trees; the reduced fold and a resize fold on the cure; five of the builder's cells and two held closes over the phone; the card cells on M-6 and M-3 alone.
  - WebKit: one hold, queued at 18:24:47. It waited 46 minutes and held the lock from 19:11:02 to 19:14:51, for the same cells as Chromium's first run. No run was refused or stopped, and none was retried. The kernel zone read 18,000 to 19,000 elements in `zone.log` throughout, and free disk was 55 GB.

### Verdict

M-6 and M-3 hold as rows and can land, as LANDING says. Each applies on the head in its order with no stand-in, type-checks and passes its suites. With M-6 and M-3 alone, Chromium's accessibility tree reads the cards as a `table` (and a `grid`) named by the caption, with a header row of five column headers and a row header first in each row. The head reads RED there.

R6-4 holds in both engines. M-1's tint and the corner's single shadow list read as ROOT says in Chromium and WebKit, light and dark, LTR and RTL, so M-1 can leave review.

M-2's reduced fold reads as the 16:25 ruling's premises say, in both engines, with the ranges below. So M-2 can land after M-1, on `frameStep`.

R6-3's cut is cured in both engines and over the phone's cure. A plate laid out late now grows from its opener, and a close or a reopen before the body arrives paints nothing whole.

One item blocks:

- **R7-1 (M-4).** While the plate waits for its box, the scrim waits with it. The page is modal and shows nothing: focus sits in a plate no one can see, and a second press on the opener lands on the invisible scrim and dismisses the dialog. On the head and on round 6 the scrim shows at once.

M-5 stays in review for the reason LANDING gives (repin-leave's patch applies neither on the head nor over the phone), which is not this seat's item.

### Blocking

**R7-1. While a late plate waits at its opener, the page is modal behind an invisible scrim (M-4).**

What the record claims:
- DESIGN §5.2 and ROOT, M-4: "a body that arrives 300 ms or 1.2 s late still grows the plate from its opener".
- NOTE: "the plate waits at the button and grows from there once it has a size; it doesn't appear whole".
- The owner's laws: every component always shows that it is engaged, and a primary works in paint or fails loud.

Evidence: the hold keeps `useSpringMount`'s position at 1, and the scrim reads the same position (`scrimAlpha = scrimOpacity(position)`, the co-termination comment), so it waits with the plate. Meanwhile reka has opened the dialog: focus moves into the plate, the page stops taking presses, and the scrim takes every press at opacity 0. This seat's cells run on `?am=c7-zero`, the builder's late-plate page with the body rendered by the probe (`c7-probe.mjs`; `c7-chromium.json`, `c7-chromium-press.json`, `c7-webkit.json`):

| cell | head | round 6 | cure | cure over the phone |
| --- | --- | --- | --- | --- |
| `scrimhold` (no body for 1.2 s, then the body), every frame of the wait | the scrim at 1, so the page dims at once; focus in the plate | the scrim at 1; focus in the plate | the scrim and the plate at 0 on every frame (Chromium 150, WebKit 75); focus in the plate on every one | the same (150, 78) |
| the same under Reduce Motion | the scrim at 1 | the scrim at 1 | the scrim at 0 (151, 74 frames), focus in the plate | the scrim at 0 (156, 75) |
| `secondpress` (no body; at 600 ms the pointer presses the opener again) | the press lands on the scrim (`.bg-overlay-scrim`), visible at 1, and the dialog closes | the same | the press lands on the same scrim at opacity 0 and the dialog closes; no frame showed anything (Chromium 75 frames, WebKit 37) | the same (WebKit 37) |

So the cure trades round 6's cut for a dead interval as long as the body's delay. Through it the page shows nothing and takes no press, and the reader's two presses open and close a dialog they never saw. A body that never renders (a failed fetch) leaves the page modal with nothing on it. On the head and on round 6 the scrim shows at once.

It reaches only a plate with no box of its own: no padding, border or gap, with all of its content late. No surveyed site passes an `origin` today. atlas will, and its plate has padding, so atlas does not meet this. Any host that puts a bare `DialogContent` around async content does. Neither DESIGN, ROOT nor the note says what the page shows while the plate waits.

The cure, at the root: let the page show that the press took while the plate waits. The scrim's entrance can run from the open on its own clock while the plate is held, and hand over to the shared position once the grow starts. The exit keeps the co-termination, and a close while held fades the scrim out on the exit clock. Then read `scrimhold` and `secondpress` again in both engines, with and without Reduce Motion, and say in §5.2 and the note what a reader sees while a body is late.

### Reproduced

- **R6-3 (M-4), the late plate.** The builder's `r7-zero.mjs` (`zero-chromium.json`, `zero-webkit.json`):
  - The head blooms in place, so every head cell reads RED by design: a body 300 ms late appears whole at opacity 0.999 in both engines.
  - Round 6: with the body at the open, GREEN. 300 ms late, RED: first visible at opacity 1, at 1.04 of the travel, 4.37 times the allowance in Chromium and 8.72 in WebKit. 1.2 s late, RED (8.39 in both). 300 ms late under Reduce Motion, RED: whole at opacity 1 (5.18 and 8.14).
  - The cure, all four cells GREEN. The first visible frame sits at 0.016, 0.008 and 0.004 of the travel in Chromium and 0.004, 0.025 and 0.022 in WebKit, at the same opacity; under Reduce Motion it is at opacity 0.023 and 0.044. The worst steps are 0.60 to 0.98 of the allowance opening and 0.85 to 0.99 closing.
  - Over the phone, all four cells GREEN: first visible at 0.005 to 0.015 of the travel in Chromium and 0.003 to 0.028 in WebKit, and at opacity 0.019 and 0.056 under Reduce Motion.
- **The hold's own edges** (`c7-probe.mjs`), in both engines, with and without Reduce Motion:
  - A close before the body arrives (`closeheld`): the cure, round 6 and the phone tree paint no frame of the plate, and announce one `leave-finished`. In Chromium the head paints the plate whole at opacity 0.40 when the late body lands during its exit.
  - A close, then a reopen, both before the body (`reopenheld`): the cure's first visible frame is at 0.003 of the travel in Chromium and 0.028 in WebKit (the phone tree 0.014 and 0.032). One `leave-finished` comes for the two closes, since the reopen reversed the first. Round 6 appears whole at opacity 1.
  - A body that leaves during the grow and comes back (`collapse`): a cut on every tree (should fix, below).
- **The builder's Dialog cells over the phone** (`builder-{chromium,webkit}-phone.json`, judged by `builder-read.mjs` on the 30 Hz clock):
  - `dialog-1440`, `dialog-heavy-1440`, `dialog-deep-1440` and `dialog-rm-1440` are GREEN in both engines. The origin cells' first painted frame sits at 0.000 of the travel at opacity 0. The probe's own 60 Hz verdicts read RED, as ROOT says.
  - `dialog-held-escape-1440` and `dialog-held-back-1440` are GREEN and monotone. Each ends on the button at opacity 0 with one `leave-finished`. The worst steps are 0.989 to 0.993.
  - `sticky-1440` is GREEN in both engines: the header and the corner sit at the region's top and left edges, both grounds at alpha 1, and the header's ground is `rgba(0, 0, 0, 0)` at rest.
- **M-6 and M-3 alone** (`m63-chromium.json`): `cards-table-390` and `cards-grid-390` are GREEN and the control is RED. `sticky-1440` reads RED, as it should without M-1. On the head both card cells are RED.
- **R6-4 (M-1), the tint and the corner** (the builder's `r7-tint.mjs` on the head, round 6 and the cure, LTR and RTL, light and dark; summed with `r7-tint-sum.mjs`):
  - On the cure, the tint the first cell shows moves with the row on every frame of a hover in, a hover out, a reversed hover, a selection and a deselection: the largest step is 0.009 to 0.011 in Chromium and 0.017 to 0.023 in WebKit, still by 175 to 187 ms and 197 to 208 ms, with a gap of 0 to the row.
  - On a scroll back and a scroll into a selected row the gap is at most 0.002.
  - The corner's shadow keeps its shape on every frame. On round 6 it changes shape on 26 to 29 frames of each corner phase in Chromium and on 13 to 15 in WebKit. On the head the first cell does not stick.
- **R6-5 (M-2), the reduced fold, eased**, measured from the change to the last moving frame (`fold-{chromium,webkit}-cure.json`, `r6-rm-read.mjs`):

  | engine | glass's table, fold and back | atlas's layout, fold and back | largest one-frame width step |
  | --- | --- | --- | --- |
  | Chromium | 129 and 125 ms, 13 to 15 frames | 140 and 129 ms | 23.5 to 26.1 px |
  | WebKit | 183 and 195 ms, 3 frames | 304 and 323 ms, 3 frames | 72.6 to 74.8 px |

  ROOT gives 125 to 134 ms for Chromium and 164 to 304 ms for WebKit. The Chromium cells stay inside P6's 150 ms. In WebKit the time is a reading, not a gate, by the ruling. In both engines `fold-rm-1440`, `fold-rm-atlas-1440` and `fold-resize-1440` hold on the 30 Hz clock as `fold-read.mjs` judges them (worst 0.44 to 0.93), with no overflow.

### Should fix, not blocking

- **A body that leaves while the dialog is open divides by zero, then cuts back in (M-4, in round 6's code).**
  - The cause: the resize observer writes its entry's size into `rest` without the under-a-pixel check that `restRect` makes. A plate whose body goes away (a loading state swapped out) gets a resting height of 0, the frame's `scale(…, hₒ/0)` is not a number, and the browser keeps the last valid transform.
  - In `collapse` (the body gone at 150 ms into the grow, back at 450 ms), the cure's plate freezes 0 px tall. When the body returns it shows at once at opacity 1 at nearly its full box: its centre 143 px from where it froze in Chromium, 114 px in WebKit. Round 6 does the same. The head grows from 0 to 184 px tall in one frame.
  - A plate with padding never reaches 0. It grows by the body's height times 1 − p, as §5.2 says.
  - The fix: give the observer `restRect`'s rule (a box under a pixel is no box), so that a plate that loses its box holds again, and say in §5.2 what a body that leaves and returns does.
- **The 2^25 width, again.**
  - In WebKit the probe's own verdicts read RED on glass's 120-row table: `fold-rm-1440` and `fold-resize-1440` here; `fold-resize`, `fold-grain`, `fold-drag` and `fold-rm` in the builder's own `data-r7/fold-webkit-cure.json`.
  - On the frames of the fold's end (and through the spring's sub-pixel tail), WebKit reports the leaving column's header cell as 33,554,432 px wide at opacity 0, while the viewport's `scrollWidth` equals its `clientWidth`. Chromium never does this, nor does atlas's fixed layout.
  - `judge-fold.mjs`'s `clean()` rewrites any width wider than the viewport as the viewport less the other columns, which is why ROOT reads those phases as held with no overflow. Round 3's ROOT stated this (`tools/ROOT-r3.md:133`). Round 7's ROOT does not, and it reports the WebKit fold cells as held without saying that the probe reads them RED.
  - ROOT should carry the line again, and should say whether WebKit hit-tests or paints that cell on those frames.
- **atlas's `check:boxes`.** B13 asks for it "at its origin/master, equal to round 4's at rest", but atlas's `origin/master` has no such script (neither sci-report's `dashboards/package.json` nor lv-atlas's `package.json`). atlas's newest line has it: `u/n30-atlas` at b05ad8c (today), `"check:boxes": "node scripts/box-identity/run.mjs"`, on glass 10.1.0, its data-view files unchanged since f59768c. ROOT gives a different reason for not running it. ROOT should give this one, and LANDING should route the reading to 11.2.0's G-4, where atlas runs it on the candidate.
- **M-2's name in P5.** LANDING marks M-2 "ready to land once M-1 lands", and under D7 `fit` ships named in P5 unless the owner says otherwise by Dec 3. The P5 edit is a commit to the precepts repo plus a submodule bump, and no brief owns it (LANDING says so). Until it lands, M-2 on the branch animates layout against P5 as written. LANDING should say that the tag waits for that commit and name who makes it. The 11.2.0 close is the natural owner.
- **ROOT's ranges for the reduced fold.** This seat reads Chromium at 125 to 140 ms (atlas's fold at 140) and WebKit at 183 to 323 ms (atlas's return at 323), where ROOT gives 125 to 134 and 164 to 304. The note's "about 0.3 s with your layout" still holds.
- **`hold` is a public name.** `useSpringMount` is exported from `@mkbabb/glass-ui/motion`, so `UseSpringMountOptions.hold` joins `viewportRef`, `fit`, `@fold`, `#caption`, `width`, `rowHeader`, `DialogOrigin` and the getter `preset` in 11.2.0's CHANGELOG. DESIGN §1 lists it, and a minor allows it.

### What holds

- **Semver.** Every new name belongs to a minor, and DESIGN §1 lists each one, `hold` included. Nothing is renamed or removed. No barrel exports `frameStep`, `readReducedClock` or `useDataTableFit`.
- **R6-1.** The rows, `cure.patch` and the record are rebuilt. The over-slide cut applies where LANDING says, and its `+`/`-` lines differ from `4-M-5.patch` only in the detent engine's half. The over-phone M-4 cut has the same `+`/`-` lines as `5-M-4.patch`.
- **R6-2.** M-3 sits on M-6 alone, and both apply, type-check and pass on the head with no stand-in.
- **R6-3**: the cut is cured in both engines (above). R7-1 is what the hold itself does to the page.
- **R6-4** is read above. **R6-5** is ruled, and its readings are taken again.
- **The stand-in** is dock-frames' `frameStep` and note, byte for byte.
- **Consumers**, read-only:
  - fourier at `origin/master` (8fa4188, glass 11.1.0): `f-w14-uia.spec.ts:523` reads `.data-table-card-title, dd`, as SITES says.
  - value.js (ad3a4df63, glass 11.1.0): no DataTable and no `origin`.
  - keyframes.js (9ede803f): the instrument pane is a detented sheet, as SITES says.
  - daraksha (c2d0bb8).
  - Home Assistant's deploy line (`hassos/master` e98bc82f8): `glass-ha` on 11.1.0, `LONGEST_EXIT = 1200`, and a detented `SheetContent` at `ladder.value`, as SITES says.
  - gaggle's site branch (`origin/site-r-w5`, now 41ccc9f): glass 11.1.1, the three sheets at `[0.5, 0.92]`, and the reach row's rule at `page.css:328`, as SITES says.
  - atlas's `origin/master` (no data view, glass 7.0.0) and `u/n30-atlas` (b05ad8c, glass 10.1.0).
  - No surveyed site passes an `origin`. SITES's lines hold against each site.

### Housekeeping

- The permission check refused `rm -rf` of this seat's scratch trees by their literal paths (`trees/c7-cp`, `c7-df`, `c7-si`), and this seat did not look for another way. So these trees are still there, about 350 MB together, each made from the patches and `tools/harness-c7/`, and each can go with no loss: `trees/c7-base`, `c7-r6`, `c7-cure`, `c7-pbase`, `c7-phone`, `c7-m63`, `c7-alone`, `c7-base-tests`, `c7-r6-tests`, `c7-cp`, `c7-df` and `c7-si`, with `trees/r6-to-r7-src.diff` and `r6-to-r7-tests.diff`.
- `apply-check.sh` removed its own scratch copy, `trees/c7-apply` (16 MB), after its readings, and that deletion has its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- No server, browser or marker file of this seat's is left. The guard stopped each run's servers with it.

## Round 8, the critic (2026-11-29): holds after fixes, one item blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `driver/RELEASE-TRAIN.md` §1.2, §2, §5 (B13), §6.2, §7 and §8 with every amendment, round 2 of `RELEASE-TRAIN-CHECK.md`, `DESIGN.md`, `ROOT.md`, `LANDING.md`, `SITES.md`, `NOTE-atlas.md`, rounds 5 to 7 above, and every patch in `rows/` with `cure.patch`'s index. It read the round-8 source line by line where it differs from round 7's (`useSpringMount.ts`'s `lead`, `wait`, hold watch and handover; `DialogContent.vue`'s scrim and observer), and the new unit tests. No file on any branch was changed, and nothing was staged or committed. Every git command that moves files ran as `git -C` on a tree's absolute path after a check that its `.git` exists; the scratch applies ran with `--cached` into scratch index files; nothing ran `checkout`, `restore`, `reset`, `clean` or `stash` in the main checkout.

### The base this round read

release/11.2.0 is not cut. release/11.1.2 stood at **980ecba68** when this round began (20:50), the builder's base. At 20:59:42 specular landed on it as **697e7b750**, after this round began; the 21 files the rows touch are the same there (`git diff --stat 980ecba68 697e7b750` over them is empty), and every row and `cure.patch` apply on it (below). The other lanes' patches when this round began: the phone's `cure.patch` 6bc97806 and `slide.patch` f2b57944, dock-frames' `cure-11.1.2.patch` 3536bc14, repin-leave's `cure-release-11.1.2.patch` f4a287ae, specular's `cure-release-11.1.2.patch` bf67e5b8. During the round dock-frames' patch moved to ed2e5cf3 (20:59:57) and repin-leave's to 2da5a406 (21:06:44).

### What this seat ran

The harness is `tools/harness-c8/`: the builder's round-8 harness copied unchanged, with this seat's `c8-trees.sh`, `c8-apply.sh`, `c8-units.sh`, `c8-one.sh`, `c8-heavy.sh`, `c8-chain.sh` and `c8c-probe.mjs`. Readings are in `tools/data-c8/`, logs in `tools/logs-c8/` (the run log is `runs.log`).

- **Trees** (`c8-trees.sh`), each a `git archive` of 980ecba68 without `docs/` (the script stops if `docs/` appears), made its own git root, `node_modules` linked: `c8-base` (the head), `c8-cure` (the rows in order, stand-in first), `c8-r7` (round 7's `cure.patch`), `c8-pbase` (the phone's 6bc97806 and dock-frames' 3536bc14, `src` and `tests`; made, never built or read), `c8-phone` (`c8-pbase` with the rows, M-4 as its over-phone cut, no stand-in), `c8-r7t` (round 7's source with round 8's `useSpringMount.test.ts` and `dialog-spring.test.ts`), and `c8-fix` (this seat's trial for R8-1, below; not a patch of this lane's).
- **Applies** (`c8-apply.sh`, `logs-c8/apply.log`, each stack in a scratch index over `c8-base`):
  - The rows in order with the stand-in apply, and `cure.patch` there gives the same tree object as the rows (14b4e1a9), which is `cure.patch` d8b0a0e3 as ROOT names it. The table chain (stand-in, M-6, M-3, M-1, M-2) and M-6, M-3 and M-1 alone apply.
  - The phone's 6bc97806, dock-frames' ed2e5cf3, then the rows with M-4's over-phone cut: every row, no stand-in. With `slide.patch` and M-5's over-slide cut as well: every row.
  - repin-leave's 2da5a406 alone, then the rows with M-5's over-repin cut: every row, with the stand-in and with dock-frames' patch in its place. repin-leave over the phone fails (`DialogContent.vue`, `Popover.vue` and `PopoverContent.vue` first), and the phone over repin-leave fails in the same files, as LANDING says.
  - On 697e7b750 (the head with specular landed): the rows, `cure.patch`, the phone's patch, repin-leave's, and the rows over either apply. Dock-frames' patch does not (`button/styles.css:102`, `slider/styles.css:309`), as it did not over specular's patch before it landed.
  - The stand-in's `exitClock.ts` and `useSpringMount.ts` equal dock-frames' ed2e5cf3 blob for blob. ed2e5cf3 differs from 3536bc14 in seven files (`deck/styles/turn.css`, `sortable-list/drag.ts` and `styles.css`, `scroll-choreography.css`, `scroll-tokens.css`, `view-transition.css`, `spring-authority.test.ts`), none of the rows' files and none of the Dialog's or the Sheet's.
  - The `+` and `-` lines of `4-M-5.over-repin.patch` equal `4-M-5.patch`'s, and those of `5-M-4.over-phone.patch` equal `5-M-4.patch`'s.
- **Types and units**, vitest with two workers, under `guarded`:
  - `vue-tsc -p tsconfig.src.json` is clean on `c8-cure` and on `c8-phone`.
  - The stack's suites: 110 tests in 9 files pass on the cure; 121 in 9 files on the phone tree, and with its `exit-clock.test.ts` (2) 123, as ROOT gives for the phone's newer patch.
  - Round 8's two test files on round 7's source (`c8-r7t`): 3 of 20 fail in `useSpringMount.test.ts` and 3 of 10 in `dialog-spring.test.ts`, the six new ones. They bite.
- **Browsers**, Playwright 1.61.1, headless, one browser per run and a new context per cell, both closed in `finally`: Chromium 149's headless shell in its software lane, and WebKit 26.5 under `--exclusive webkit`. Each guarded run served its own trees and the guard stopped them with it.
  - The first run served the builder's built `r8-base`, `r8-r7` and `r8-cure`: their `src` tree objects equal `c8-base`'s, `c8-r7`'s and `c8-cure`'s (9d18c933, f751343f, 3e596eea), nothing in their `src` is modified, and their `demo/__am` equals `tools/harness-c8/app`. So no build was spent on them. Cells: `c8c-probe.mjs`'s late-body cells (a body 120, 170 and 220 ms after the press, timed in the page, with and without Reduce Motion) on the three, and four cells with the context's colour scheme dark on the cure. WebKit held the lock 21:30:03 to 21:30:55; Chromium ran 21:31 to 21:32.
  - `c8-phone` was built under `guarded` (21:43:15) and read with the late-body cells, the builder's `c8-probe.mjs` (the held plate's ten cells), `r7-zero.mjs` (the late plate), `probe.mjs` (the six Dialog cells, judged by `builder-read.mjs` on the 30 Hz clock), `r6-fold.mjs` (the eight held closes) and `r5-probe.mjs` (atlas's phone route, `sheet-390` and `sheet-heavy-390`). The builder read none of these over the phone's 20:18 patch. Chromium ran 21:43 to 21:46; WebKit queued at 21:43:27 and held the lock 21:50:53 to 21:52:31.
  - `c8-fix` was built (21:57:18) and read with the late-body cells and the held plate's ten cells in Chromium (21:57 to 21:58:37) and in WebKit (queued at 21:58:37, the lock held 22:06:02 to 22:06:44).
  - No run was refused or stopped by the guard, and none was retried. The kernel zone read about 20,500 to 21,500 elements in `zone.log` throughout, and free disk was 44 to 59 GB.

### Verdict

R7-1 is cured at the root, as ROOT says, and it holds over the phone's newer cure, which no browser had read the rows over. In both engines the page dims from the press through a late body's wait, the scrim never falls while the dialog is open, a second press lands on a scrim at 1 and closes the dialog, a close before the body fades the scrim out with no frame of the plate, and a body that leaves and returns grows the plate from its opener again. The six new unit tests fail on round 7's source. Over the phone's 6bc97806 with dock-frames' patch every cell ROOT reads on the cure holds in both engines: the late plate, the builder's six Dialog cells on the 30 Hz clock, the eight held closes, and atlas's phone route with no table frame.

M-6, M-3, M-1 and M-2 are byte for byte round 7's, their files are the same on 697e7b750, and they apply there; the round-7 critic's readings stand, and LANDING's states for them hold. M-5 stays in review for the reason LANDING gives (repin-leave and the phone still do not stack).

One item blocks:

- **R8-1 (M-4).** When the body lands while the scrim is still coming in (120 to 220 ms after the press), the scrim stops where it stands for 6 to 11 frames in WebKit (99 to 183 ms) and 4 to 8 frames in Chromium (175 to 327 ms), then goes on with the plate. It reaches full dim 100 to 200 ms later than the head's scrim, which is what any dialog whose plate has a box shows, and under Reduce Motion its fade runs to about 0.4 s with a stop in it. ROOT's cells put the body at the open, 300 ms or 1.2 s late, so none of them lands while the scrim is coming in.

### Blocking

**R8-1. A late body stops the scrim in mid-fade (M-4).**

What the record claims:
- DESIGN §5.2: "when the body lands the scrim stays where it stood and the plate grows from the opener beneath it ... So the scrim never steps back and never jumps, whatever the body's delay."
- NOTE-atlas: "While it waits, the page behind dims from the click, as it does for any dialog."
- The owner's law of 2026-11-12: every state change is tweened from its beginning to its end, and items have weight and momentum.

Evidence: `useSpringMount`'s hold watch calls `stopLead()` when the hold lets go, so the lead stops at the value it had reached, and `lead` is `min(that value, position)` until the plate's spring passes it. The spring starts from the dismissed end at rest, so the scrim waits while the plate's position travels from 1 down to where the lead stopped. By the curves (the `panel` spring, the 250 ms exit clock on `--exit-curve`), a body 133 ms late stops the scrim at about 0.54 for about 97 ms, and one 200 ms late at about 0.83 for about 151 ms. Under Reduce Motion the position's fade runs on the same clock as the lead, so the stop lasts as long as the body was late. The unit test "comes in while the open is held, stays where it stood when the hold lets go" asserts the stop.

`c8c-probe.mjs`, `?am=c7-zero` (the round-7 critic's page: a plate with no padding, border or gap), the body rendered N ms after the press; the scrim read on every frame after its rendering update. "Stops" is the longest run of frames over which the scrim moves by 0.002 or less while it is between 0.03 and 0.97. `data-c8/late-webkit.json`, `late-webkit-phone.json`, `late-chromium.json`, `late-chromium-phone.json`:

| cell, WebKit 26.5 | head: the scrim at 0.99 | round 7 | the cure: stops at, for, then 0.99 at | over the phone's cure |
| --- | --- | --- | --- | --- |
| body 120 ms late | 246 ms, no stop | 347 ms | 0.51 for 99 ms (6 frames); 350 ms | 0.48 for 98 ms (6); 344 ms |
| body 170 ms late | 247 ms | 391 ms | 0.72 for 132 ms (8); 398 ms | 0.72 for 130 ms (8); 395 ms |
| body 220 ms late | 248 ms | 447 ms | 0.92 for 182 ms (11); 447 ms | 0.92 for 183 ms (11); 448 ms |
| 120 ms, Reduce Motion | 214 ms | 332 ms | 0.65 for 132 ms (8); 349 ms | 0.61 for 133 ms (8); 327 ms |
| 170 ms, Reduce Motion | 213 ms | 381 ms | 0.90 for 181 ms (11); 382 ms | 0.89 for 182 ms (11); 398 ms |
| 220 ms, Reduce Motion | 213 ms | 430 ms | no stop (the lead had ended); 218 ms | no stop; 213 ms |

In WebKit, a body 170 ms late: the scrim reads 0.43 at 114 ms, 0.58 at 147, 0.72 at 182, then 0.7245 on every frame to 281 ms while the plate fades in beneath it from 0.10 to 0.55, then 0.75 at 314 and 0.89 at 347 with the plate. In Chromium's software lane the stops read 0.49 to 0.79 for 194 to 291 ms (4 to 7 frames) on the cure and 175 to 269 ms over the phone, and 181 to 327 ms under Reduce Motion; there the frames during the plate's first frames come 40 to 100 ms apart, so a stop lasts longer. On the head and on round 7 no cell stops. No frame cuts and no frame falls on any tree: the stop is the defect, not a jump.

So for a body that lands while the scrim comes in, the lead shows a part of the dim early and then holds it; the page reaches full dim no sooner than round 7's did (447 ms on both for a body 220 ms late in WebKit), 100 to 200 ms after the head's scrim. Under Reduce Motion the scrim's fade runs 327 to 398 ms in WebKit with a stop of 8 to 11 frames, against 213 ms on the head and glass's shared 200 ms hold. A body a tenth or a fifth of a second late (a cached fetch, a lazy chunk) meets it; ROOT's held-plate cells bring the body at 300 ms or later (the late plate at 300 ms and 1.2 s, `reopenheld` at 500 ms, `collapse`'s return at 450 ms, after the lead has ended), so none of them reads it. It reaches only a plate with no box of its own, which no surveyed site passes today; atlas's plate keeps glass's padding (`DataDialog.vue` overrides only `padding-block-end`).

The cure, at the root: when the hold lets go, leave the lead's clock running, and stop it at the handover, so the scrim keeps coming in on its own clock while the plate grows beneath it and the plate takes it back once its position passes the lead's. In `useSpringMount.ts` that is two lines: the hold watch's release branch no longer calls `stopLead()`, and the handover calls it before it clears `leadPosition`. This seat built that as a trial (`trees/c8-fix`, read only from a harness tree; the lane's patch is the builder's to write). Its readings:

- In WebKit no late-body cell stops: the scrim reaches 0.99 at 259 to 262 ms (the head 246 to 248) and under Reduce Motion at 213 to 214 ms (the head 213 to 214), with no fall and a largest one-frame step of 0.08 to 0.11. A body 170 ms late reads 0.40 at 111 ms, 0.56 at 144, 0.71 at 179, 0.84 at 211, 0.96 at 244 and 1 at 277, while the plate fades in beneath it from 0.10 at 211 ms.
- In Chromium no late-body cell stops either: the scrim at 0.99 at 336 to 403 ms (the cure 610 to 685 ms in the same lane, the head 241 to 369) and under Reduce Motion at 258 to 312 ms (the cure 483 to 553, the head 257 to 345); no fall, the largest one-frame step 0.14 to 0.16, as on the cure.
- The held plate's ten cells read as on the cure in both engines: no fall while open, no rise after a held close, the plate never painted before its body, a second press on a scrim at 1 that closes the dialog, and a body that returns grows the plate from 0.031 (WebKit) and 0.05 (Chromium) of the way.
- Of the 39 unit tests in `useSpringMount.test.ts`, `dialog-spring.test.ts` and `dialog-held-close.test.ts`, one fails: the assertion that the lead stays where it stood.

Then read the late-body cells again in both engines, with and without Reduce Motion, and correct DESIGN §5.2's and the note's sentences to what is read.

### Reproduced

- **R7-1's cure over the phone's 6bc97806** (`c8-{chromium,webkit}-phone.json`, the builder's `c8-probe.mjs`):
  - `scrimhold`: the scrim at 0.5 at 144 to 145 ms and 0.99 at 260 ms in WebKit and 371 ms in Chromium, no fall, the plate at opacity 0 on every frame of the wait with focus in it (69 and 102 frames); under Reduce Motion 0.99 at 208 and 224 ms.
  - `secondpress`: the press lands on `.bg-overlay-scrim` at 1 and the dialog closes, in both engines, with and without Reduce Motion; one `leave-finished`.
  - `closeheld`: the scrim falls from 0.44 (Chromium) and 0.56 (WebKit) to 0 with no rise, and the plate never paints; under Reduce Motion from 0.71.
  - `collapse`: the plate at 0 while the body is gone, the scrim no lower than 0.81; the first frame back at 0.019 (Chromium) and 0.028 (WebKit) of the way from the opener.
  - `reopenheld`: first visible at 0.035 and 0.109 of the way, one `leave-finished`.
- **The late plate over the phone** (`zero-{chromium,webkit}-phone.json`): all four cells GREEN in both engines; first visible at 0.003 to 0.035 of the way in WebKit and 0.004 to 0.106 in Chromium (the 0.106 is within one 30 Hz frame of the spring from rest, and the judge holds it).
- **The builder's Dialog cells over the phone** (`builder-{chromium,webkit}-phone.json`, `builder-read.mjs`): the six GREEN on the 30 Hz clock in both engines; worst steps 0.50 to 0.80 opening and 0.88 to 0.99 closing in Chromium, 0.88 to 0.98 and 0.86 to 0.99 in WebKit; the origin cells first painted at 0.000 of the travel at opacity 0. The probe's own 60 Hz verdicts read RED, as ROOT says.
- **The held closes over the phone** (`held-{chromium,webkit}-phone.json`, `r7-held-sum.mjs`): the four Dialog closes GREEN, monotone, ending on the button at opacity 0, worst steps 0.987 to 0.994, one `leave-finished` each; the four sliding Sheet closes GREEN and monotone to 844 px.
- **atlas's phone route over the phone** (`r5-{chromium,webkit}-phone.json`): `sheet-390` and `sheet-heavy-390` GREEN in both engines with no table frame; the rise's worst step 0.77 to 0.996 of its allowance, the close's 0.97 to 0.99.

### Should fix, not blocking

- **LANDING's and ROOT's other lanes.** They name dock-frames' 3536bc14 and repin-leave's f4a287ae; both moved during this round (above), and the readings hold over both by the applies and the file lists. Specular has landed as 697e7b750, so LANDING's specular paragraph now describes the head: until dock-frames' patch is rebuilt over 697e7b750, the head has no `frameStep`, and M-2, M-5 and M-4 wait for it. LANDING's base line can name 697e7b750 and say that the rows' files are unchanged there.
- **M-2's apply check passes without `frameStep`.** On the head, M-6, M-3, M-1 and M-2 apply with no stand-in and no dock-frames (`m2-without-frameStep` in `apply.log`), and M-2 imports `frameStep` from `exitClock.ts`. So `git apply --check` does not catch landing M-2 ahead of dock-frames; only the type-check does. LANDING can say that M-2's landing type-checks.
- **Every open whose plate is not mounted yet waits for a tick.** The plate is measured in a post-flush watch, after `useSpringMount`'s open watch has run, so on any open from an origin whose plate is not mounted (a first open, or one after a full close) `hold` is true there and `wait()` runs: it reads the exit clock through a probe in the body (a style read) and arms a frame, both undone by the release in the same tick. No frame shows it (read from the code). Reading the clock in the wait's first frame instead would drop the work.
- **SITES.** Home Assistant's deploy line now builds `glass-ha` on glass 11.1.1 (`hassos/master` 57467e924, the bump at 452337966), where SITES says 11.1.0. On gaggle's site branch (now 4f55305) the reach row's rule is at `report/styles/page.css:329`, where SITES says 328, and `shell/FeedSheet.vue` also opens at detents [0.5, 0.92] on a phone, where SITES names three sheets.
- **The dark cells read no dark page.** The `c7-zero` page does not follow the context's colour scheme: its scrim's computed colour is the same in the light and dark contexts, so this seat's four dark cells read the scrim's opacity only (as the light cells do). Neither seat has read M-4's held plate on a dark page. The scrim's opacity has no scheme branch (`scrimOpacity(lead)`), so this is a gap in the witness, not a claim the record makes.

### What holds

- **Semver.** `hold` and the returned `lead` are new names on `useSpringMount`, which `@mkbabb/glass-ui/motion` exports; both are in DESIGN §1 and LANDING's list for 11.2.0's CHANGELOG. Nothing is renamed or removed. No barrel exports `frameStep`, `readReducedClock` or `useDataTableFit`.
- **The stand-in** equals dock-frames' newest patch (ed2e5cf3) in both files.
- **Consumers**, read-only, at the lines SITES names: fourier (8fa4188), value.js (b447e4304), keyframes.js (67654b86), daraksha (b32d598), Home Assistant's deploy line (57467e924), gaggle's site branch (4f55305), and atlas (`sci-report` bbcbd503, lv-atlas e46ec71 and `u/n30-atlas` b05ad8c). No source line calls `useSpringMount`, reads `scrimOpacity`, or passes `origin` to glass's `Dialog`, so no site meets `hold` or `lead`, as ROOT says. atlas's `DataDialog.vue` keeps glass's plate padding, so the note's "neither case reaches it" holds for atlas's view as it stands.
- **Round 7's should-fix items** are taken: the observer's under-a-pixel rule (the `collapse` cells), the 2^25 width line, `check:boxes` routed to G-4, the P5 commit's owner, the reduced fold's ranges, and `hold` and `lead` listed.

### Housekeeping

- This seat's trees (`trees/c8-base`, `c8-cure`, `c8-r7`, `c8-r7t`, `c8-pbase`, `c8-phone`, `c8-fix`, about 30 MB each, `c8-phone` and `c8-fix` with their builds) are not deleted: the permission check refused `rm -rf` of `trees/c8-pbase` by its literal path, and this seat did not look for another way. So no line was written to `~/.dev-logs/disk-reclaim/DELETED.tsv`. Each can go with no loss: every one is made from the patches by `tools/harness-c8/c8-trees.sh`, and `c8-fix` is `c8-cure` with the two lines R8-1 names.
- Two runs of this seat were stopped while they waited for a heavy slot, before they started: a units run queued from about 21:08 and stopped at 21:19, and `c8-heavy.sh` (units on the phone tree, round 7's and the head, and four builds) queued at 21:19 and stopped at 21:29. In their place this seat ran single unit files under `--light`, built only `c8-phone` and `c8-fix`, and served the builder's built trees for the other three; the whole stack's suites on round 7's source and on the head were not run this round (round 7's critic and this round's builder ran them on the same source). A trial build queued at 21:52 was stopped the same way, so it would not run beside the WebKit hold, and ran after it. None was refused, and none ran twice.
- `c8-chain.sh` was edited while its WebKit run was in flight; bash read the edited file after that run ended and printed two stray lines in `runs.log` (21:52:38, "chromium rc=0" and a syntax error). No Chromium run started then (no log was written), and the WebKit run's readings were complete before it.
- No server, browser or marker file of this seat's is left. The guard stopped each run's servers with it.

## Round 9, the critic (2026-12-04): holds after fixes, one item blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `LANDING.md`, `ROOT.md`, `DESIGN.md` §1 and §5, `NOTE-atlas.md`, `SITES.md`, round 8 above, the train's rows for M-4, M-5 and M-11, the audit's items for `atlas-minor-r9` in `driver/resume/totality/TOTALITY.md`, and every patch in `rows/` with `cure.patch`'s index. It read the cure's source where the rows change it (`useSpring.ts`, `useSpringMount.ts`, `detents/use.ts`, `detents/travel.ts`, `DialogContent.vue`, `Dialog.vue`, `dialog/origin.ts`, `_shared/overlay/origin.ts`) and keyframes.js 6.0.0's `SpringProgress` and `RAFPlayback`, which the rows now drive by hand. No file on any branch was changed, and nothing was staged or committed. Every git command that moves files ran as `git -C` on a tree's absolute path after a check that its `.git` exists; the stacking checks ran with `apply --cached` into scratch index files; nothing ran `checkout`, `restore`, `reset`, `clean` or `stash` in the main checkout.

### The base this round read

release/11.2.0 at **b172fbfed** (read at 16:55 and again at 17:17 from `~/Programming/.glass-release-1120` with `git log` and `git archive` only; rc.4 not tagged either time), with the sheet lane's MB-08 (`sheet-rows/cure.patch`, 5d200f87) applied first. The patches read: `rows/4-M-5.patch` e127c7d9, `rows/5-M-4.patch` 6aa2aa68, `rows/7-M-11-dialog.patch` 44b9892f, `cure.patch` 418da694, dock-rail's `rows/GM-12.patch` 5c45888f, the capsule slot's `rows/M-26.patch` 6af83e43, m1-ports' `M-11-dialog.patch` 310d8f8d, round 8's `4-M-5.over-repin.patch` c20f845d and `5-M-4.c8-fix.diff` 14d74ddd. None moved during the round. The shas LANDING and ROOT name on the head (cec95c8e5, c55b2add5, 0f76cef5b, 816751aab, 0b0db9b70, 0db4bdf0d, 553a43b7b, the table's four rows, 0c8e590a6) are ancestors of b172fbfed.

### What this seat ran

The harness is `tools/harness-k9/`: `k9-trees.sh`, `k9-red.sh`, `one.sh`, `k9-units.sh`, `build-tree.sh`, `k9-chain.sh`, `k9-chain2.sh`, this seat's probe `k9-reopen.mjs` and unit tests `tests/lead-reopen.test.ts` and `tests/opener-gone.test.ts`, and the builder's witness page (`app/`), `r9-late.mjs`, `r9-rung.mjs`, `probe.mjs`, `builder-read.mjs`, `r6-fold.mjs`, `judge-fold.mjs` and `r7-held-sum.mjs`, copied unchanged from `harness-r9`. Readings are in `tools/data-k9/`, logs in `tools/logs-k9/` (the run log is `runs.log`).

- **Trees**, each a `git archive` of b172fbfed without `docs/`, made its own git root, `node_modules` linked: `k9-base` (MB-08), `k9-cure` (MB-08, then the three rows as commits), `k9-m5` and `k9-m4` (the landing stages, from `k9-cure`'s commits), `k9-m5red` (M-5's tests alone on `k9-base`), `k9-r8` (`k9-cure` with round 8's lead put back by text), `k9-q9red` (`k9-cure` with the room-sized row taken out, so an origin always rides `panel`), and `k9-fix` (`k9-cure` with this seat's trial for K9-1, below; not a patch of this lane's).
- **Types and units**, vitest with two workers, under `guarded`. `vue-tsc -p tsconfig.src.json` is clean on `k9-base`, `k9-m5`, `k9-m4`, `k9-cure` and `k9-fix`. On `k9-cure` the dialog and sheet folders, `useSpring`, `useSpringMount`, the expandable container, `held-leave`, the timeline and `public-surface.spec.ts`: 389 of 398 pass; the nine that fail are the seven `public-surface` tests that read a built `dist/` (the same seven fail on `k9-base`, 361 of 368) and this seat's two reopen tests (K9-1). The red trees: M-5's tests on the base fail 5 of 29, the five new ones; with round 8's lead put back, 2 of 32 fail, the two lead tests; with the room-sized row out, 1 of 12 fails, the room-sized test. So each of M-4's three changed or new tests bites on its own cause.
- **Browsers**, Playwright 1.61.1, headless, one browser per probe run and a new context per cell, both closed in `finally`: Chromium 149.0.7827.55's headless shell in its software lane, and WebKit 26.5 under `--exclusive webkit`. `k9-base` and `k9-cure` were built under `guarded` (17:05:30 to 17:05:52) and served inside each browser run. First pass (`k9-chain.sh`): WebKit queued and held the lock 17:06:06 to 17:07:42; Chromium waited for it on a marker and ran to 17:09:19. Second pass (`k9-chain2.sh`, on `k9-cure`): WebKit held the lock 17:12:30 to 17:13:01; Chromium ran to 17:13:39. No run was refused or stopped by the guard, and none was retried. The kernel zone read about 2.2 million elements in `zone.log`; free disk was about 106 GB.

### Verdict

R8-1 is cured as round 8's trial put it, and it holds in both engines, with and without Reduce Motion, on light and dark pages: a body 120, 170 or 220 ms late no longer stops the scrim, and in WebKit the page reaches full dim 260 to 264 ms after the press (211 to 220 ms under Reduce Motion), against 244 to 253 (194 to 200) on the head. M-5 holds on this base: across a 120 ms stall a rung change moves the sheet 85.8 px in Chromium and 92.3 px in WebKit, where the base moves it 327.2 and 364 px, and the five new tests bite. Q-9's room-sized row lands with a rebound under 2 px in both engines. M-11-dialog's `+` and `-` lines are m1-ports' 310d8f8d. The stacking, the semver list and the consumers read as LANDING says.

One item blocks, in M-4:

- **K9-1.** A dialog whose plate waited for a late body, closed while the scrim's lead is still ahead of the plate and opened again before the close ends, stops the scrim in mid-fade: 3 to 8 frames (48 to 133 ms) in WebKit and 3 to 5 frames (173 to 232 ms) in Chromium, with and without Reduce Motion. The head and the control cell (the body there from the open) never stop. This is R8-1's defect on the reopen path, which DESIGN §5.2's "it never stops ... whatever the body's delay" covers and no cell of the builder's read.

### Blocking

**K9-1. A reopen in mid-close stops the scrim when the close carried a lead ahead of the plate (M-4).**

What the record claims: DESIGN §5.2, "the scrim comes in on one clock from the press whatever the body's delay: it never stops, never steps back and never jumps"; DESIGN §1's `lead`, "it comes in by itself on the row's exit clock ... so it never falls behind the surface"; the owner's law of 2026-11-12 (every change tweened from its beginning to its end, with weight and momentum).

Evidence, from the code: a close with the lead ahead (`tween(1)`) carries `leadPosition` toward 1 on the exit clock beside the plate. A reopen in mid-close runs `enter()`, whose `stopExit()` stops that clock and leaves `leadPosition` where it stood; nothing runs it again. `lead` is `min(leadPosition, position)`, and the plate's spring sets out from its exit position, which is past the lead, so the scrim holds at the frozen lead until the plate's position passes it, and only then follows the plate. With no late body `leadPosition` is null at the close and the scrim reverses with the plate.

`k9-reopen.mjs`, `?am=c7-zero` (the round-7 critic's page: a plate with no padding, border or gap), every step timed in the page from the press; `grow-close` is the body at 150 ms, the close at 200 ms (the plate growing under the lead), the reopen at 270 ms; `held-close` is the close at 150 ms, the body at 220 ms (during the close), the reopen at 280 ms; `control` is the body at the press, the close at 400 ms, the reopen at 470 ms. "Stops" is round 8's measure, the longest run of frames over which the scrim moves 0.002 or less between 0.03 and 0.97, read after the reopen (`data-k9/reopen-{chromium,webkit}.json`):

| cell | WebKit, head | WebKit, cure | Chromium, head | Chromium, cure |
| --- | --- | --- | --- | --- |
| `grow-close` | no stop | 0.628 for 7 frames (116 ms) | no stop | 0.442 for 3 frames (173 ms) |
| `grow-close`, Reduce Motion | no stop | 0.698 for 8 frames (133 ms) | no stop | 0.551 for 4 frames (199 ms) |
| `held-close` | no stop | 0.277 for 3 frames (48 ms) | no stop | 0.486 for 4 frames (213 ms) |
| `held-close`, Reduce Motion | no stop | 0.265 for 4 frames (65 ms) | no stop | 0.571 for 5 frames (232 ms) |
| `control`, with and without | no stop | no stop | no stop | no stop |

In WebKit's `grow-close` the scrim reads 0.784 at 196 ms, falls with the close to 0.628 at 262 ms, then reads 0.628 on every frame from 280 to 380 ms while the plate fades in beneath it from 0.078 to 0.621, then 0.709 at 396 ms with the plate. On the head the scrim turns at the reopen (0.657 at 266 ms, 0.685 at 281, 0.746 at 298). No cell falls after the reopen and none jumps: the stop is the defect. The unit test `tests/lead-reopen.test.ts` reads the same on 30 Hz frames by hand (the scrim at 0.391 for three frames in the first case, 0.32 for three in the second) and passes its control.

Reach: only a plate with no box of its own while its body is late, closed and reopened inside the exit (about a quarter of a second). No surveyed site meets it today: no site passes `origin`, and atlas's `DataDialog` plate (`u/svf-tool-t0-atlas` 2a548b3) has a fixed inline and block size, so its open is never held and its lead never runs ahead.

The cure, at the root: when a reopen finds the close's lead ahead of the plate, the lead comes in again on its own clock from where it stands, as `wait()` starts it, and the handover takes it back once the plate passes it. This seat built that as a trial (`trees/k9-fix`, `data-k9/k9-fix-trial.diff`, seven lines in `useSpringMount.ts`: `wait()`'s lead start becomes a helper, and `enter()` calls it when `exitPosition` and `leadPosition` are both set). On it both reopen tests pass, the type-check is clean, and the dialog and sheet folders with `useSpring` and `useSpringMount` pass (242 tests). It was not read in a browser; the next build round reads `k9-reopen.mjs`'s cells and the late-body cells on it in both engines, and DESIGN §5.2 and §1 say what is read.

### Reproduced

- **The late body** (`r9-late.mjs` as the builder ran it; `data-k9/late-{chromium,webkit}.json`): on the cure no cell stops, none falls while open, and no close rises. In WebKit the scrim reaches 0.99 at 260, 263 and 260 ms for a body 120, 170 and 220 ms late, and at 220, 212 and 211 ms under Reduce Motion; the head reaches it at 253, 245, 245 (195, 195, 200). The largest one-frame step is 0.080 to 0.086 (0.103 to 0.121 under Reduce Motion), and the plate's first visible frame sits 0.025 to 0.035 of the way from the opener. On the dark page the root carries `.dark`, the rested plate's ground reads `color(srgb 0.093 0.050 0.009 / 0.22)` against `color(srgb 0.204 0.148 0.083 / 0.18)` on the light one, and the 170 ms cell reads 0.99 at 264 ms (211 under Reduce Motion), the head 244 (194). In Chromium's software lane the cure reaches 0.99 at 432 to 532 ms (258 to 394 under Reduce Motion), the head at 248 to 369 (218 to 341), with no stop; ROOT gives the reason (the plate's first rasters come 40 to 100 ms apart, and the lead's clock covers at most 33 ms of each), and the note gives atlas only WebKit's times.
- **The rung change** (`r9-rung.mjs`; `data-k9/rung-{chromium,webkit}.json`; the `dock` spring covers at most 114.3 px of this travel in 33.3 ms): across the 120 ms stall the base moves the sheet 327.2 px in a 116.6 ms frame in Chromium and 364 px in a 147 ms frame in WebKit; the cure moves it 85.8 px in a 116.7 ms frame and 92.3 px in a 151 ms frame, and the change takes 374 and 371 ms against 250 and 248. On the cure the largest step in any cell is 113.8 to 114.1 px in a 35 to 36 ms WebKit frame and 109.7 px in a 33.3 ms Chromium frame.
- **The builder's six Dialog cells** (`probe.mjs` on `k9-cure`, judged by `builder-read.mjs` on the 30 Hz clock): GREEN in both engines. Worst steps 0.56 to 0.98 opening and 0.88 to 0.99 closing in Chromium, 0.68 to 0.98 and 0.85 to 0.99 in WebKit; the origin cells first paint at 0.000 of the travel in Chromium and 0.003 to 0.006 at opacity under 0.006 in WebKit. The probe's own 60 Hz verdicts read RED, as ROOT says.
- **Q-9** (the same files): `dialog-heavy-1440` rebounds 1.66 × 1.20 px in Chromium and 1.65 × 1.19 px in WebKit, `dialog-heavy-390` 0.20 × 1.11 px; `dialog-1440` stays on `panel` at 14.5 × 3.8 and 14.8 × 3.8 px, `dialog-390` 8.0 × 3.9. The spring table gives the same: `bloom`'s ζ 0.9 overshoots 0.15 % of the 1,088 px it grows in width, 1.65 px, and `panel`'s ζ 0.71 4.2 %, 45.7 px.
- **The four held Dialog closes** (`r6-fold.mjs` on `k9-cure`, atlas's structure, judged on `bloom`'s clock): GREEN in both engines, monotone, ending on the button at opacity 0, worst steps 0.988 to 0.990 in Chromium and 0.992 to 0.994 in WebKit, one `leave-finished` each.
- **Stacking** (scratch indexes over b172fbfed): MB-08, GM-12, M-5, M-4, M-11-dialog and MB-08, the rows, GM-12 give one tree (9571dd03); `cure.patch` over MB-08 gives the rows' tree (23dda487, `r9-work`'s); M-5 without MB-08, M-4 without M-5 and M-11-dialog without M-4 fail where LANDING says; M-26 6af83e43 applies neither on the head nor over GM-12 (`dockMorphMeasure.ts`); GM-12's eleven files share none with the rows.

### Should fix, not blocking

- **An opener that leaves the page while the plate waits.** The entrance's row reads the opener live (`readOrigin()`), while the frame reads the rect taken at the open (`from`). When the opener leaves between the open and the late body (a menu item whose menu closes), the plate grows from the open's rect on `present`, the in-place row, and goes back to it on `present`'s 180 ms exit: `tests/opener-gone.test.ts` reads `present` with the frame `translate(-616px, -370px) scale(0.25, 0.1)`. DESIGN §5.3 says such a plate rides `present` in place. Reading the row from `from` (`!from.value ? "present" : …`) keeps the row with the frame and drops a layout read per call.
- **DESIGN §5.2's reopen sentence.** "On a reopen ... the hold is never true" holds for a plate with a box; a reopen in mid-close before a late body lands holds. Correct it with K9-1's record.
- **NOTE-atlas's "Still open".** "it ships that way unless I change it by December 3" goes to atlas with rc.5, after that date. Say what ships.
- **LANDING's M-4 state** reads "ready to land after M-5"; it is in review until K9-1 is read cured. M-5 can land after MB-08 alone, and M-11-dialog waits for M-4.

### What holds

- **M-5's re-cut.** The `useSpring.ts`, `useSpringMount.ts` and README hunks carry c20f845d's lines; the detent hunks are rebuilt on MB-08's engine. No `.play(` and no `spring?.stop()` is left in `detents/use.ts`; every stop is the loop's, and `unmount` stops both loops. `frameLoop` reads the live spring each frame, and `RAFPlayback`'s generation guard means a restart cannot leave two loops. The floor's `Math.max(s.target, x)` equals round 8's captured aim, since nothing re-seats the floor spring's target after `playFloor` sets it. Under Reduce Motion the settled branch hands the snapped value once, as `play` did. `playPath`'s first frame is the base's (`FIRST_FRAME_MS` from the edge, the time since its start otherwise) and its hold is unchanged. `useSpring` drives every target change through its watch, as `play`'s auto-resume did, and `reset` and `snap` stop the loop as they stopped `play`'s. Each landing stage type-checks (`k9-m5`, `k9-m4`).
- **R8-1's cure** equals 14d74ddd's two changes, and the handover still fires in the same flush on a first open whose plate has a box, so atlas's open shows no lead of its own.
- **Semver.** `origin` is widened from `DOMRectReadOnly | null` to `Element | DOMRectReadOnly | null`, `preset` from a name to a name or getter, and `DialogOrigin`, `hold` and `lead` are added; all are on LANDING's list for 11.2.0's CHANGELOG, and nothing is renamed or removed. `OriginSource` stays private, so `DialogOrigin` is its one public name. `.published-roster` holds CSS names only, so the rows add no roster line.
- **Consumers**, read-only: atlas's newest line (`u/svf-tool-t0-atlas` 2a548b3, on 11.2.0-rc.3), fourier 8fa4188, value.js b447e4304, keyframes.js fae4b7c4, daraksha 2ae018b, Home Assistant's deploy line (`hassos/master` e191ce167, on 11.1.4) and gaggle's `site-r-w6` (e76a0294, on 11.1.1). No source line calls `useSpring` or `useSpringMount` or passes `origin` to glass's `Dialog`; atlas's `:origin` is on `ExpandableContainer` (M-11, landed). SITES' facts read as written: Home Assistant's 11.1.4 and its 1.2 s `LONGEST_EXIT`, gaggle's 11.1.1, the reach row's rule at `report/styles/page.css:364`, and its sheets at [0.5, 0.92].
- **Writing.** SITES and NOTE-atlas pass the register lint, carry no internal ids and are signed. No `+` line in `src/` carries an id.
- **The owner's questions** sit on their defaults as the brief gives them: Q-9 `bloom` for a room-sized plate, Q-10 no guard, Q-7 the shared 200 ms hold.

### Housekeeping

- This seat's trees (`trees/k9-base`, `k9-cure`, `k9-m5`, `k9-m4`, `k9-m5red`, `k9-r8`, `k9-q9red`, `k9-fix`, 28 to 32 MB each, `k9-base` and `k9-cure` with their builds) are not deleted: the permission check refused `rm -rf` of `trees/k9-m5red` by its literal path, and this seat did not look for another way. Each is logged as NOT DELETED in `~/.dev-logs/disk-reclaim/DELETED.tsv` (17:18:24) and can go with no loss; `k9-trees.sh` and `k9-red.sh` remake them.
- No server, browser or marker file of this seat's is left; the guard stopped each run's servers with it.

## Round 9, the critic, round 2 (2026-12-04): holds, nothing blocking

Seat: claude-opus-5-5, asserted from its own system identity. It did not build this lane. It read in full `LANDING.md`, `ROOT.md`, `DESIGN.md` §1, §5, §8 and §9, `NOTE-atlas.md`, `SITES.md`, round 9's critique above, the train's rows for M-4, M-5 and M-11, the audit's items for `atlas-minor-r9` and `rc5-release` in `driver/resume/totality/TOTALITY.md`, and every patch in `rows/` with `cure.patch`'s index. It read the cure's `useSpringMount.ts` and `_shared/overlay/origin.ts` in full, and the `+` and `-` lines of this round's rows against the first build round's (`tools/rows-r9a/`): M-5 is unchanged, M-4 adds `runLead`, the reopen's line in `enter()`, the row read from `from`, and five tests. No file on any branch was changed, and nothing was staged or committed. Every git command that moves files ran as `git -C` on a tree's absolute path after a check that its `.git` exists; the stacking checks ran with `apply --cached` into scratch index files; nothing ran `checkout`, `restore`, `reset`, `clean` or `stash` in the main checkout.

### The base this round read

release/11.2.0 at **b172fbfed**, read from `~/Programming/.glass-release-1120` with `git log`, `git rev-parse` and `git archive` only, at 17:49 and again at 18:17 (rc.4 not tagged either time), with the sheet lane's MB-08 (`sheet-rows/cure.patch`, 5d200f87) applied first. The patches read: `rows/4-M-5.patch` e127c7d9, `rows/5-M-4.patch` d19c1a2f, `rows/7-M-11-dialog.patch` cf6dbb29, `cure.patch` 20a8344d, dock-rail's `rows/GM-12.patch` 1275225c, the capsule slot's `rows/M-26.patch` 6af83e43, m1-ports' `M-11-dialog.patch` 310d8f8d, surfaces' `r64c.patch` c69c8c52 and slider-press's `cure.patch` 47d01a5f (rc.4's pending row). None moved during the round, and no record file of the lane changed after 17:48. The shas LANDING and ROOT name on the head (cec95c8e5, c55b2add5, 0f76cef5b, 816751aab, 0b0db9b70, 0db4bdf0d, 553a43b7b, the table's four rows, 0c8e590a6) are ancestors of b172fbfed.

### What this seat ran

The harness is `tools/harness-c9b/`: `c9b-trees.sh`, `c9b-apply.sh` (its readings in `apply.log`), `one.sh`, `c9b-units.sh`, `c9b-chain.sh`, `c9b-phone.sh` and `c9b-phone-sum.mjs`; this seat's page `app/C9Page.vue` (`?am=c9-zero`: the round-7 critic's bare plate with an opener the probe can take off the page, and with `wide=1` a plate of atlas's width whose block size is its late body's, 1,248 × 828 at 1440); its probes `c9b-leave.mjs` and `c9b-reopen.mjs` (the round-9 critic's `k9-reopen.mjs` with six more cells); its unit tests `tests/lead-walk.test.ts` and `tests/dialog-reopen.test.ts`; and, copied unchanged, `k9-reopen.mjs`, `r9-late.mjs`, `r9-rung.mjs`, `r5-probe.mjs`, `judge-fold.mjs`, `build-tree.sh`, `serve.sh` and the rest of `harness-r9b/app`. Readings are in `tools/data-c9b/`, logs in `tools/logs-c9b/` (the run log is `runs.log`).

- **Trees**, each a `git archive` of b172fbfed without `docs/`, made its own git root, `node_modules` linked: `c9b-base` (MB-08), `c9b-cure` (MB-08, then the three rows as commits; tree 82221aba, `r9b-work`'s and `r9b-cure`'s), `c9b-r9a` (MB-08 and the first build round's rows) and `c9b-stack` (MB-08, GM-12 1275225c, then the rows; tree 53d07cb4).
- **Types and units**, vitest with two workers, under `guarded` (18:11:17 to 18:12:43; two single files under `--light` at 17:58). `vue-tsc -p tsconfig.src.json` is clean on `c9b-cure` and `c9b-stack`.
- **Browsers**, Playwright 1.61.1, headless, one browser per probe run and a new context per cell, both closed in `finally`: Chromium 149.0.7827.55's headless shell in its software lane, and WebKit 26.5 under `--exclusive webkit`. The three trees were built under `guarded` at 17:59 and again at 18:01:30, after the wide page's plate was sized as atlas's; every reading below is on the second builds. Chromium ran 18:01:43 to 18:07:32; WebKit queued at 18:01:35 and held the lock 18:07:33 to 18:11:03; atlas's phone route ran in Chromium 18:15:43 to 18:16:03 and in WebKit 18:16:08 to 18:16:31. A Chromium smoke run of the two new probes at 18:00 read the first builds, and none of its readings is cited. No run was refused or stopped by the guard, and none was retried. The kernel zone read about 2.9 to 3.2 million elements in `zone.log`; free disk was 110 GB.

### Verdict

K9-1 is cured at the root, as ROOT says, and the cure holds on every reopen path this seat reached. In WebKit no reopen cell of the round-9 critic's probe stops on the cure, with or without Reduce Motion, where the first cut stops the scrim for 4 to 8 frames (66 to 134 ms); after each reopen the scrim rises on every frame. Six cells the builder did not read (a second close and reopen before the first reopen's lead is taken back, a reopen one frame into the close, one near its end, a reopen whose body leaves 30 ms later and comes back, and the critic's two cells on a dark page) read no stop and no fall in WebKit, with and without Reduce Motion. A random walk of 600 runs of opens, closes, holds and releases on `useSpringMount` keeps the lead's laws on the cure and breaks them on the first cut.

The row read from `from`, which no browser had read, holds in both engines: a plate whose opener leaves while it waits grows and returns on the row the open's rect gives, exactly as when the opener stays, and on the first cut it rode `present`. R8-1's cure holds again on light and dark pages. M-5 holds on this base, and atlas's phone route reads the same with and without the rows. M-11-dialog's `+` and `-` lines are 310d8f8d's. The stacking, the semver list, the owner's three questions on their defaults, the consumers and the writing read as the record says.

Nothing blocks. M-4 can land after M-5, and M-11-dialog right after M-4, as LANDING orders them.

### Blocking

None.

### Reproduced

- **The reopen in mid-close** (`k9-reopen.mjs`, the round-9 critic's probe unchanged, `?am=c7-zero`; `data-c9b/reopen-{webkit,chromium}.json`). "Stops" is round 8's measure, the longest run of frames over which the scrim moves 0.002 or less between 0.03 and 0.97, read after the reopen:

  | cell | WebKit: head; first cut; cure | WebKit: 0.99 at, cure (head) | Chromium: head; first cut; cure |
  | --- | --- | --- | --- |
  | `grow-close` | none; 0.628 for 6 frames (101 ms); none | 498 ms (462) | none; 0.551 for 4 (258 ms); none |
  | `grow-close`, Reduce Motion | none; 0.704 for 8 (134 ms); none | 465 ms (455) | none; 0.644 for 7 (253 ms); none |
  | `held-close` | none; 0.283 for 4 (66 ms); none | 496 ms (512) | none; 0.477 for 4 (248 ms); none |
  | `held-close`, Reduce Motion | none; 0.264 for 4 (67 ms); none | 483 ms (464) | none; 0.375 for 3 (171 ms); none |
  | `control`, with and without | none on all three | 664 and 682 ms (647, 648) | none; none; none, and 0.928 for 2 (51 ms) under Reduce Motion |

  No cell on any tree falls after the reopen. In WebKit on the cure the scrim rises on every frame from the first frame after the reopen to 0.97, by 0.011 to 0.048 a frame at the least; in `held-close` it falls with the close's last frame to 0.283 at 281 ms and turns there, as ROOT reads. The Chromium `control` cell under Reduce Motion has no lead (the body is there from the press, so the scrim is the plate's position on the fade): the plate and the scrim both read 0.928 from 425 to 524 ms, across the close's last frames and the reopen, so no frame advanced either clock there. The head reads stills of the same kind in this lane (below), and WebKit none, so this seat reads it as the lane's.
- **The six new reopen cells** (`c9b-reopen.mjs` on the head and the cure; `reopen2-{webkit,chromium}.json`): `bounce` (the body at 150 ms, closes at 200 and 330, reopens at 270 and 400), `early` (the reopen at 217, the close's first frame), `late` (the reopen at 420, the 250 ms close nearly done), `collapse` (`grow-close`, then the body leaves at 300 ms and returns at 520), and `grow-close` and `held-close` with the context's colour scheme dark (the root carries `.dark`). In WebKit no cell on either tree stops or falls after the last reopen, with or without Reduce Motion, nor between `bounce`'s first reopen and its second close. In `bounce` the scrim reads 0.634, 0.654, 0.677, 0.703 after the first reopen, falls with the second close to 0.546 at 397 ms, and turns at the second reopen (0.560, 0.586, 0.614 ...). In `early` it turns at 0.778; in `late` it rises from 0.094. In Chromium the cure's cells read no stop except `collapse` (0.489 for 2 frames, 97 ms; 0.593 for 3, 39 ms, under Reduce Motion); the head reads 2-frame stills in `bounce` and `late` under Reduce Motion (49 and 42 ms), and WebKit reads none in any cell, so this seat reads Chromium's as the lane's (but see the should-fix item on `wait()`).
- **The walk** (`tests/lead-walk.test.ts`): 300 seeded runs of 70 frames each, with and without Reduce Motion, on 30 Hz frames run by hand and the row's exit clock 250 ms on a linear curve; an open, a close, a hold or a release on about one frame in four. Each run keeps four laws: no event alone moves the lead as shown (clamped to 0 to 1), the lead never goes back toward the dismissed end while open (by more than the panel spring's second ring, 0.005), never comes in while closed, and never stands still for two frames between 0.03 and 0.97 while open. All 600 runs keep them on the cure. On the first cut both cases fail, among them seed 18, whose lead stands at 0.3644 after a reopen.
- **The opener that leaves while the plate waits** (`c9b-leave.mjs`, `?am=c9-zero`: the opener taken off the page 40 ms after the press, the body at 200 ms, the close at 1,600 ms; `stay` keeps the opener on the page; `data-c9b/leave-{webkit,chromium}.json`). In WebKit:

  | plate | first cut, opener leaves: rebound; half the width at; 95 % at; close to `leave-finished` | cure, opener leaves | cure, opener stays |
  | --- | --- | --- | --- |
  | 512 px (`panel` when the rect is read) | 0 px; 48 ms; 166 ms; 212 ms | 14.82 px; 82 ms; 182 ms; 277 ms | 14.82 px; 83 ms; 183 ms; 282 ms |
  | 1,248 × 828 (`bloom`) | 0 px; 50 ms; 150 ms; 214 ms | 1.66 px; 100 ms; 265 ms; 246 ms | 1.66 px; 99 ms; 264 ms; 245 ms |

  So on the first cut the plate rode `present` (no rebound, the 180 ms exit), and on the cure it rides the row the open's rect gives. On both trees the plate's first visible frame sits on the open's rect (0.019 to 0.031 of the way on the cure, 0.077 to 0.086 on the first cut, whose `present` spring moves further in a frame), and its last frame before `leave-finished` lies on the opener's rect at the press, 160 × 40 with its centre within 0.2 px, at opacity 0. Chromium reads the same rows: rebounds of 0 px on the first cut, 14.78 and 1.51 px on the cure (14.4 and 1.1 px with the opener staying).
- **The late body and the dark page** (`r9-late.mjs`, `late-*.json`, `dark-*.json`): no stall, no fall while open and no rise on the close in any cell on either tree, in either engine. In WebKit the cure's scrim reaches 0.99 at 263, 262 and 266 ms for a body 120, 170 and 220 ms late (211, 215 and 212 under Reduce Motion), the head's at 243 to 246 (195); the largest one-frame step is 0.084 (0.099 to 0.108), and the plate's first visible frame sits 0.022 to 0.031 of the way from the opener. On the dark page (the root `.dark`) `scrimhold` reaches 0.99 at 260 ms (210 under Reduce Motion) and `late170` at 262 (217); `closeheld` fades the scrim out with no rise and no frame of the plate. In Chromium's software lane the cure reaches 0.99 at 315 to 448 ms (250 to 334), the head at 290 to 361 (232 to 254).
- **The units** (`logs-c9b/units.log`): the stack's suites (the dialog and sheet folders, `useSpring`, `useSpringMount`, the expandable container, `held-leave`, the timeline) with the round-9 critic's two files and this seat's two: 309 tests pass on `c9b-cure`, and the suites with this seat's files 305 on `c9b-stack`. On the first cut's source (`c9b-r9a`) the cure's `dialog-spring.test.ts` and `useSpringMount.test.ts` with this seat's two files: 10 of 42 fail, the builder's five new tests (the four K9-1 tests, the opener test) and this seat's five (the walk with and without Reduce Motion, the Dialog reopen under Reduce Motion in both of the builder's cases, and a second close and reopen).
- **M-5's rung change** (`r9-rung.mjs`, `rung-*.json`; the `dock` spring covers at most 114.3 px of this travel in 33.3 ms): across the 120 ms stall the head moves the sheet 363.1 px in a 146 ms frame in WebKit and 327.4 px in a 116.7 ms frame in Chromium; the cure moves it 80.4 px in a 135 ms frame and 79 px in a 117 ms frame. On the cure the largest step in the steady and 30 Hz cells is 100 px in a 29 ms WebKit frame and 88.1 px in a 31.8 ms Chromium frame.
- **atlas's phone route** (`r5-probe.mjs`, `sheet-390` and `sheet-heavy-390` on the head and the cure; `phone-*.json`, read by `c9b-phone-sum.mjs`): on both trees in both engines the cards show from the first visible frame (with the heavy body the Sheet's first frames are empty, then the cards), no frame shows the table, the scroller is 699 px over 112,012 px, a 4,000 px wheel lands at 4,000 with ten cards mounted and none overlapping, the close takes 0.38 to 0.42 s and sends one `leave-finished`, and the page logs no error. The probe's judge reads RED on every cell but `sheet-390` on the cure in WebKit, which it reads GREEN, as the first build round read the judge: it judges the Sheet's box on the page's frames, and the rise and the close are MB-08's compositor slide.
- **Stacking** (`harness-c9b/apply.log`, scratch indexes over b172fbfed): the rows over MB-08, `cure.patch` over MB-08, and M-5 and M-4 with m1-ports' 310d8f8d give one tree, 82221aba; MB-08, GM-12 and the rows, and MB-08, the rows and GM-12, give 53d07cb4. M-26 applies neither on the head (`dockMorphMeasure.ts:182`) nor over MB-08 and GM-12, with or without the rows (`dockMorphMeasure.ts:807`). M-5 without MB-08 (`travel.ts` is not in the index), M-4 without M-5, M-11-dialog without M-4, and M-4 before M-5 fail where LANDING says. GM-12's eleven files and M-26's thirteen share none with the rows; M-5 shares `detents/travel.ts` and `detents/use.ts` with MB-08 and needs it under it.

### Should fix, not blocking

- **LANDING's stack line can name surfaces' `r64c.patch`** (c69c8c52), which `rc5-release` lands in rc.5 if the orchestrator rules on LF-9 before the cut. It shares no file with the rows, and the rows and r64c apply over MB-08 in either order (tree 3d8edefa), and with GM-12 under both (4d662f05). Likewise rc.4's pending slider-press row (47d01a5f) shares no file with the rows or MB-08, so its landing does not move the rows' cut.
- **ROOT's "Not measured" and the opener test.** The opener that leaves is now read in a browser (above); ROOT can cite this critique for it. The unit test asserts `toValue(spy.mock.calls.at(-1)![0].preset)`, which calls the getter at the assertion, so it reads the row the state gives now, not the row the mount rode at the release; a spy on `useSpring`, as `useSpringMount.test.ts`'s row test has, would read the spring the entrance built. The test does bite on the first cut, and the browser cells read the ridden row.
- **`wait()` restarts a lead that is already on its own clock.** When the hold comes back while the scrim is still coming in (the body leaves in mid-fade, as in `collapse`), `wait()` calls `runLead(from)`, which starts the exit clock again at its start, where `--exit-curve` (`cubic-bezier(0.3, 0.2, 0.7, 0.8)`) moves at two-thirds of its mean speed. In WebKit that frame's step reads 0.015 against 0.017 to 0.021 around it, and no frame stands still; in Chromium's software lane, where the restart can land on a frame whose timestamp gives it almost no time, the cure's `collapse` cells read the scrim still for 2 or 3 frames. The restart has been in `wait()` since round 8; it is not this round's change. Leaving a lead whose own clock runs (one not carried by an exit) alone in `wait()` would drop it.
- **DESIGN §8's R8-1 bullet** gives the first build round's WebKit times (260 to 265 ms, 210 to 214 under Reduce Motion); §5.2, ROOT and this seat read 261 to 273 ms (207 to 215).
- **NOTE-atlas's "Still open"** says that 11.2.0 adds the fold to the named cases, which holds once `close-1120` commits P5's text before the tag, as LANDING's D7 line says. The note leaves with rc.5, so if that commit does not come, the sentence changes with it.

### What holds

- **The K9-1 cure is parsimonious and at the root.** `runLead` is the code `wait()` had, and `enter()` gains one line, which runs only when an exit carries a lead (`exitPosition` and `leadPosition` both set) and in the same synchronous call as the entrance, so no frame runs between. With no lead set, `enter()` is the old entrance line for line, and the close branch's added `stopLead()` and `leadPosition = null` do nothing, so the Sheet, which passes no `hold`, is unchanged (its suites pass). Under Reduce Motion the reopen's lead and the plate's fade run on the same 200 ms clock and curve from their own places, so the plate never passes the lead before both end, and the two land together. At a `held-close` reopen the open watch and the hold watch both call `enter()` in one flush; the second call changes nothing a frame can show.
- **The row from `from`** changes the row only when the opener leaves after the open. An opener gone by the open still gives no rect, and the plate presents in place (the builder's "presents in place" test passes on the cure). It also drops a layout read per call.
- **M-11-dialog.** Its `+` and `-` lines equal 310d8f8d's; the shared `readOrigin` is the rule the Dialog had (connected, at least a pixel each way), and `originFrame` the same frame.
- **Semver.** This round adds no public name. 11.2.0's list stands as LANDING gives it: `origin` widened to `Element | DOMRectReadOnly | null`, `preset` a name or a getter, `DialogOrigin`, `hold` and `lead` added; `OriginSource` stays private; nothing is renamed or removed.
- **The owner's questions** sit on their defaults as the brief gives them: Q-9 (`bloom` for a room-sized plate: 1.66 px of rebound on the 1,248 px plate, the panel's 14.8 px on the 512 px one), Q-10 (`readOrigin` has no guard against `document.body`), and Q-7 (the reduced fades reach 0.99 at 210 to 217 ms in WebKit, on the shared 200 ms hold).
- **Writing.** LANDING, ROOT, DESIGN, NOTE-atlas and SITES pass the register lint; NOTE-atlas and SITES carry no internal ids and end "Thanks," then "Mike". No `+` line in `src/` carries an id or trips the lint (`MOTION-CANON` and `CO-TERMINATION` are names the base's comments already used).
- **Consumers**, read-only: atlas's newest line (`u/svf-tool-t0-atlas` 2a548b3, on 11.2.0-rc.3), fourier 8fa418825, value.js b447e4304, keyframes.js fae4b7c45, daraksha 2ae018bf6, Home Assistant's deploy line (`hassos/master` e191ce167) and gaggle's `site-r-w6` (e76a0294), none moved since round 9's critic read them. No source line calls `useSpring` or `useSpringMount` or passes `origin` to glass's `Dialog`. atlas's `DataDialog` plate has a fixed inline and block size (`DataDialog.vue:198-199`), so its open never holds, its lead never runs ahead, and neither K9-1's path nor the opener's reaches it. SITES' facts read as written.
- **Round 9's should-fix items** are taken: LANDING's states, DESIGN §5.2's reopen sentence and §5.3's row, NOTE-atlas's "Still open", and the row read from `from`.

### Housekeeping

- This seat's trees (`trees/c9b-base`, `c9b-cure`, `c9b-r9a`, `c9b-stack`, 29 to 32 MB each, the first three with their builds) are not deleted: the permission check refused `rm -rf` of `trees/c9b-stack` by its literal path, and this seat did not look for another way. Each is logged as NOT DELETED in `~/.dev-logs/disk-reclaim/DELETED.tsv` (18:16:53) and can go with no loss; `c9b-trees.sh` remakes them and `build-tree.sh` builds them.
- The brief names atlas's live line as `~/Programming/.u-build/lv-atlas`, which does not exist; atlas's lines are worktrees of the atlas repo under `~/Programming/.u-build/` (`n30-atlas` holds the refs read here).
- No server, browser or marker file of this seat's is left; the guard stopped each run's servers with it, and no listener is on the seat's ports (5881 to 5895).
