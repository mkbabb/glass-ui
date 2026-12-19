# W-I.8: the twelfth pass, verified

2026-12-19 13:06. Seat: adversarial verifier of MEASURE-12. Model: claude-opus-5-5 (asserted from its own system identity), in the seat written for Fable; the owner's order of 2026-11-19 puts every seat on Opus. I built nothing, changed no source and staged nothing.

What I ran:
- `harness/s8/codelines.mjs` and `harness/m7/names.mjs` on `v11.1.0`, `v11.2.0-rc.5`, `v11.2.0`, `v11.2.2`, `v11.3.0`, `v11.3.1`, `51be9b238`, `5fe1aa045` and `d79caf8cc`, each under `~/.claude/guard/guarded --light`;
- my own code-line counter (a line is code if any character outside a comment remains), the same refs, `guarded --light`;
- one Chromium cell, twice, under `guarded` (a browser run, headless shell, one browser, one context per load, closed in `finally`): the q33 page of `.m10-tip/wdist-tip` (the measured build), mounted folded and opened by a hover, and mounted open, reading the run's mark and the current seat;
- read-only `git show`, `git diff`, `git grep`, `git log`, Python over the banked JSON and logs, and crops of every `*-12*` strip in the session scratchpad.

Paths starting `logs/` or `harness/` are under `.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/`. The strips are in `docs/tranches/BL/design/dock/wi8/fold/`. Tip `d79caf8cc`, origin equal; `src/` unchanged since `5fe1aa045`.

## Verdict

**NOT READY holds.** The code lines and G-16 alone keep the build out, and both recount as recorded. Nothing below turns the build ready. Four refutations add a line to the top line or take one off its GREEN list; the rest correct the record.

What does not hold:
- The vertical pane is GREEN, but its plant does not bite on this build in either engine, and RU-256 says it is not GREEN until it does.
- CAPSULE-RADIUS is printed "held" under a hold that ORCH-LINES-11 item 8 lifted at 00:48 on 16 December, five hours before part M began. Its witness never ran.
- A run dock that mounts folded shows no current page after it opens. The q33 strip shows it, my re-run reads it, and no gate reads it.
- q33's "Open, it shows" labels list six pages where the frame shows three, after M5 says every label was checked against its frame.
- Smaller: RU-260's step clause has no plant that bites; the q31 WebKit frames were not taken again; one G-10 WebKit frame over its bound came back on a second run; q21 labels 5Y at 4.51; two plants that bite are missing from M3; G-14's uncounted failures; the top line lists four lines as both failing and GREEN.

## Refutations

### 1. The vertical pane is GREEN without a plant that bites (major)

RU-256 (`RULINGS-11.md:49-51`): "The vertical leaving pane is not GREEN until `ru209-nohold` bites on `vpane`, both engines … If it does not bite, the cell is printed 'cannot fail on this build', with the reason read."

On the measured build the plant does not bite, in either engine:
- `logs/m12-cells-m12m-plant-ru209-nohold-vpane.chromium.json`: `firstMove 0`; the tip's twin `firstMove 0`.
- `logs/m12-cells-m12m-plant-ru209-nohold-vpane.webkit.json`: `firstMove 0`; the tip's twin `firstMove 0`.
- The plant moves the pane later (`crossDriftWhileShown` 8.62 and 9.24 px against the tip's 0), but not in the first frame, the clause RU-256 names.

M1's row says "GREEN; the pane's plant in M3". M3 has no `vpane` row. Its `ru209-nohold` row is G-4's cells. The top line lists "the vertical pane" as GREEN and does not print it.

### 2. CAPSULE-RADIUS is printed held under a lifted hold, and its witness never ran (major)

RU-297 lists CAPSULE-RADIUS in the capsule's witness (`RULINGS-11.md:361`); RULINGS-10 gives it as "the invitation's `border-radius: 999px` on `.glass-dock` leaves the capsule's corner the dock's in every frame, both engines" (`RULINGS-10.md:359`).

ORCH-LINES-11 item 8's last bullet, committed at 00:50 on 16 December (`cb88b5a67`): "The ruling landed … S4 builds to it, and the measure's corner gates judge it shape by shape." VEHICLES §1.3 rules the capsule slot's corner as a look that "takes the dock's folded corner in the dock-redesign minor". Part M started at 05:40.

M1 still prints "CAPSULE-RADIUS held (H)" on the capsule line and on G-12, and M8 lists it as "held with the capsule corners (ORCH-LINES-11 item 8)". In the same attempts M judged the pill's corners, RU-260's three shapes and the corner run, so only this corner was left held. The ready list's G-12 line asks for "the capsule's cells (RU-270, RU-297)". The witness is owed, in both engines.

### 3. A run dock mounted folded shows no current page after it opens (major, new)

The q33 strip's open frames (`strip-q33-12.chromium.png`, `.webkit.png`) show Home, the divider and pages A, K and M. K (Kids) is the current page (`cur=3`), and no page carries a fill. In every q31 frame, which mounts open, the current page has its disc.

My re-run on the measured build (`.m10-tip/wdist-tip`, `n=6&mount=closed&compact=0&cur=3`, 390 px, light):
- Mounted folded and opened by a hover: no `.dock-run-mark` at +1,100 and +2,500 ms. Page 3 carries `aria-current="true"` and a transparent background. The pointer lies on the run between seats, so no hover fill is expected either.
- Mounted open: one `.dock-run-mark`, 40 px, `oklab(0 0 0 / 0.1)`, at opacity 1.

The source shows why:
- `useDockRunMark.ts` syncs on an `aria-current` change, on a resize of the seats it observes, or on a change of the root's run reading.
- Folded, the seats have no box, so `destinationOf` returns null, `clear` runs, and nothing is observed.
- On open, `dockRunReadingOf` (`constants.ts`) no longer changes. At v11.3.0 it read `--_dock-run-port` and `--_dock-run-beside` (`constants.ts:111`), which v11.3.0's measure writes once the run opens. The merge dropped both with `dockMorphMeasure.ts`.

I did not build v11.3.0's page, so "a regression from v11.3.0" is a reading of the source, not of a run.

No gate reads this:
- `m10/mark10.mjs` reads docks that never fold.
- The q31 frames mount open.

The owner opens a folded nav dock and cannot see the current page.

### 4. q33's open labels list pages the frame does not show (major)

Each open label reads "Open, it shows: Home, the divider, Details, Afternoon, Kids, Menu, RSVP, Theme, day and night, the song." The frame shows Home, the divider, A, K and M, then the capsule.

The frame's own reader says so (`logs/m12m-owner/w-chromium/owner12w.chromium.json`): `whole: [2, 3, 4]`, `port: 148`. The cause is in the label: `owner12w.mjs`'s `SHOWS` filters items against the root's box, not the run's port. Under RU-281 (i) the root is wider than the glass, so pages scrolled out of the port pass the filter.

M5 says "I looked at every strip and corrected each title or label that its frame did not show". It renamed these items, but the list still names six pages where the frame shows three.

### 5. RU-260's step clause has no plant that bites on this tree (minor)

RU-260's witness: "Each corner in law 7's form with no one-row step … the plant RED (12 to 14 px, as on v11.2.2)."
- `ru260-arms` on the measured build: every fold and open reads "the leading corner's largest one-frame change 0 px" (`logs/m12m-plant-ru260-arms.txt`), the same as the tip.
- The counter says "does not bite" in both engines (`logs/m12m-bites.txt:359-360`).
- Part H said the same: "v11.2.2's 12 to 14 px step is not reproduced".

M3 records "bite (by hand: the corners change along the run, pill 28 to 16, and the arms' animations run)". That is `h3-arms`' clause, the corner at rest by its token, which VEHICLES §1.5 adds. The per-frame step clause is GREEN with no plant and is not printed "cannot fail on this build".

The 12-cell rounded corner run has no plant read on its rounded corners either. Every corner plant M3 counts was read on pill docks.

### 6. The q31 WebKit frames were not taken again (minor)

M's run notes: "The one start over it (39, the WebKit phone frames at 17:36, which no gate reads) was taken again by the harness's own rule."
- `logs/m10-load.log:4791` shows `m12m-q31.webkit start load 39 … DOES NOT COUNT (over 36)`.
- No other `m12m-q31.webkit` run exists in `m10-load.log` or `m12m-q.log`. The only item is `8302-owner-webkit-q31.item`, once.

The five `strip-q31-*-12.webkit.png` strips and the band's WebKit figures (1.11 to 1.12:1) come from that run.

### 7. G-10's one WebKit frame over 1.02 came back (minor)

M1: "63 of 64 frozen frames within 1.02, over four runs; one live open frame at +122 ms read 1.0221 in the first run and 1:1 in the three taken again".

The plant run `logs/m12m-inv12-plate2.webkit.json` reads the same frame (live, open, +120, frozen at 124) at 1.0221 too. On the open the second plate sits at the folded box, which holds the overlap, so it paints the rest plate's own ink there (part H: "the open's four read 1:1 … no second fill shows there"). The same run's other open frames read 1:1. The plant is therefore unlikely to explain the 1.0221, so the frame reads over its bound on 2 of 5 takes.

By RU-196 as amended a position fail counts at any interval; taking the frame again does not void the first reading. WebKit paints no blur, so the frame is weak evidence either way, but it is not "one of four".

### 8. q21 labels 5Y at 4.51 (minor)

`strip-q21-12.chromium.png`, bottom right: "the selected 5Y; its words read 4.51:1 on its highlight". The same-frame pair H took (RU-285, `logs/m12-b8-fivey.*`) gives the labeller 4.495 to 4.5 and the ink reader 4.477 to 4.523. M1 lists 5Y and the README gives 4.48. The strip shows the owner a pass that the record's own pair does not.

### 9. Two plants that bite are missing from M3 (minor)

- `s12-heldall` (RU-282's plant, the held-size guard answering from sizes no sync read):
  - The plant reads 4 bad widths in each engine (350 to 356 px, "short again: fits false"); the tip reads 0 (`logs/m12m-plant-s12-heldall.txt`, `.webkit.txt`).
  - The counter printed "does not bite" because its key did not match.
  - M3 has no row for it, `m12m-bites-hand.txt` has no section, and M1's `w-pwords` row cites no plant.
  - The GREEN stands, but only on the logs.
- `--plate2` (RU-278 as amended M8) on the measured build: the live fold reads 1.29 to 1.30:1 in both engines (`logs/m12m-inv12-plate2.*.json`). It is not in M3's table.

### 10. G-14's failures with no counterpart are not all webkit-touch (minor)

M2: "66 have no counterpart on it (v11.3.0's configs define no `webkit-touch` project; the same tests as in `webkit`)." `logs/m12m-g14m-compare.txt` gives 64 in webkit-touch and 2 elsewhere: `release-10-1-5.spec.ts:1228` "k3 at 306, unsized tab glyphs" in chromium-headless-new and in webkit, a case v11.3.0 does not have. Both fail on the tip and are in neither the 116 nor the 58.

The 64 webkit-touch failures were not run again with the pill as the default. By the ready list's four projects, they are failures v11.3.0's snapshot lacks. G-14 is RED either way.

### 11. The top line lists four lines as failing and as GREEN (minor)

Item 18 says these have no plant that bites:
- `ringd`;
- the press-glide rest (`ru239-settle`);
- the rest corner after the cross (`s12-crossbefore`);
- three of RU-240's cells (`rev-811cee56e`, `expandpress`, `pressprobe`).

The next paragraph, "Everything else on the list reads GREEN", names `ringd`, "the press-glide rests", "the corners" and "RU-240's other eleven cells" among the GREEN lines. By the ready list a line without a biting plant is not GREEN. M1's press-glide row also gives its verdict as "GREEN in Chromium" where its WebKit column reads 32 of 32.

## What I checked and upheld

- **The budget.**
  - Code lines by the record's counter: v11.1.0 4,741, v11.2.0-rc.5 6,248 (equal to v11.2.0), v11.2.2 6,886, v11.3.0 6,893, v11.3.1 6,893, `51be9b238` 6,548, `5fe1aa045` and `d79caf8cc` 6,600.
  - My own counter gives 2 more on every ref (4,743, 6,250, 6,895, 6,602), so the same 1,859 over the bound and 293 under v11.3.0.
  - Names: 79 on the tip (9 components, 1 function, 31 props, 17 slots, 10 exposed, 11 attributes; +16 −17 on v11.1.0) and 83 on v11.2.0-rc.5 and v11.3.0. I checked the tip's barrel by hand: `useDockHold` and the composables barrel are not on a published subpath.
- **G-16's fixture on both sides.**
  - One file, `harness/m8/g16fix/main.js`, unchanged since its one commit (`89466c11f`), built against each ref's own `dist`.
  - v11.1.0 read 104,297 B on 27 November and on 9 December alike (`logs/pm-g16-m9-v1110.json`, `pm-g16-m11m-v1110.json`). The tip reads 112,225 B and v11.3.0 116,663 B (`pm-g16-m12m-*.json`).
  - The main checkout's `vue` (3.5.40) and `reka-ui` (2.10.1) have not changed since 2 August, and `node_modules/.package-lock.json` since 11 November. Both sides were built on the same dependencies.
- **Loads.** No gate run in part M started over 36. The one start over 36 is refutation 6. The fifth attempt's eight runs started at 7 to 16.
- **The merges.**
  - v11.3.1 is the last tag and is not merged, as recorded.
  - The 11.1.1 config (three spec files, 294 cases) passes in four projects, with one timeout read again.
  - The browser files are 148 of 148. The five cases M0 removed are 11.2.2's open-seat and peek cases (`44fbb2e03`'s message), ruled out by RU-28, RU-239 and RU-224.
  - `:512` and `:564` are reversed in substance by RU-276 as amended ("opens included") and by RU-281 (i) (the plate sheds the leftover). Neither ruling names the tests, so the next round restates them, as M8 says.
  - I did not audit 11.1.2 to 11.2.0's dock commits one by one. The record has no cure-by-cure table for them like RU-320's, and the ready list does not ask for one.
- **w-atlas-preset and the one-glyph faces.**
  - `w-atlas-preset` reads 0 px on 162/161 frames in Chromium and 119/118 in WebKit. `&reserve=live` bites (52 px at 407 and 411 ms).
  - The one-glyph folded faces read 56 by 56 at 1440 and 60 by 60 at 390 in both engines, the glyph 36 and 39.59 px, the corner 16 (24 on `w-card`). The atlas head row's face reads 52 by 52.
  - Printed as recorded: `figure-tools` 102 by 56 (choice 37) and `w-vert` 64 by 64.
  - Not a gate: open at 375 and 390, the head-row dock covers 1,837 and 1,623 px² of the title's words (`logs/m11-atlashead-m12m.*.json`).
- **Recorded REDs I read and found as written.**
  - The README's props table (`README.md:47`, `pill`).
  - `orphan-css-partial` (`a11y-fallback.css:79-83`, inside `@media (forced-colors: active)`, no layer).
  - `dblpress`, the band, G-11 and the swap's turn.

## The strips, as the owner would see them

- **q31 (360 to 440) and q33.** In light the dock wears a pale outer band at both ends, wide enough at 430 and 440 to read as an empty second outline around the glass. The titles name it. With 44 px pages at 360 the current page sits half a pitch off the middle, as RU-243's two-page floor allows. Today's black toggle is still the loudest glyph in every light phone frame, as the titles say.
- **The cap4 strip.** At 320 an 8 px sliver of K is pinched between the divider and the capsule. It is printed, and the README limits a phone dock to two capsule buttons below 390 px.
- **q33's open frames.** No current page shows (refutation 3), and the labels name six pages where three show (refutation 4).
- **q18, q23, q23z and q23zpair.** A hover beside the current page at 6.5 % is close to the current page's fill (1.06 to 1.09:1), the subject of question 23. On canvas tools the grid glyph covers its current disc almost completely, the subject of question 24.
- **q29 and row184.** Both show a change that lands in one frame: the legend moves 33 px in one frame, and the icons cross mid-route. Both are labelled.
- **q10 and q21.** Every dark plate still lets the grid and the warm page show through: smoked glass, not a card. The paper-like static docks in q29 are static by design.
- **q5, q20, q24 and q25.** Each rests on the rounded corner its label names.
- **q19.** The first frame now shows the dialog's title at full strength beside the open dock.
