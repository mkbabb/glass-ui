# Challenge to RULINGS-14: measurement validity

**Seat.** An adversarial challenger, `claude-opus-5-6` (asserted from its own system identity), on Opus by the owner's order of 2026-11-19. Written 2026-12-24, 00:07 (`date`). I wrote none of RULINGS-14, the harness, the source or the measure. I ran no browser and no build, changed no source and staged nothing. This file is my only write.

**Read.** In full: `RULINGS-14.md`, `verify-14.md`, `challenge-14-restraint.md`, `ORCH-LINES-13.md`. In part: MEASURE-14 (top line, H1, H2, H5, M1 to M4), RULINGS-10 (RU-196), RULINGS-13 (RU-384 to RU-387, RU-400, RU-419). Harness: `cont14.py`, `seatset14.py`, `edge14.mjs`, `inv11.mjs`'s press cell, `judge13.mjs`'s path clause. Source at `2abc8c061`: `GlassDock.vue:405-475`, `useDockBody.ts:640-675`, `density.css`.

**Counted by me** over banked files, with a short reader of my own: RU-434's clause over q29, the plants and gregg's rows; the WebKit rows before each seat-set first move; code lines at v11.3.1, v11.4.0, release/11.4.1 and the tip. Not opened: the strips (the restraint challenge covers them).

Paths starting `logs/`, `rows/` or `harness/` are under the worktree's `measure/`.

## Objections

### 1. RU-434: requiring both measures lets the 33 px jump pass, on the clause's own plant. Blocking.

- **The claim.** "This is no widening: a jump the eye sees is over by both measures."
- **Its own table says otherwise.** The plant `s14-reread` is 32 over by size and 30 by both; the thirteenth is 32 and 28. The banked rows give me the same counts. The lost edges are the 33.3 px jump:

| rows (w-atlas, start edge, open) | step | its frame | neighbours |
|---|---|---|---|
| `s14-reread`, 1440, hover, dark | -33.32 px | 30.1 ms | 0.00 in 8.2 ms; -1.02 in 1.6 ms |
| `s14-reread`, 1440, press, light | -34.28 px | 27.2 ms | 0.00 in 6.7 ms; -5.97 in 7.6 ms |
| thirteenth, 1440, press, light | -36.68 px | 31.8 ms | 0.00 in 6.3 ms; -2.80 in 1.5 ms |
| thirteenth, 1440, press, dark | -34.25 px | 26.2 ms | 0.00 in 8.3 ms; -5.81 in 8.1 ms |
| thirteenth, 1440, hover, light | -33.32 px | 26.7 ms | 0.00 in 8.3 ms; -0.91 in 1.4 ms |

- **Why.** The jump lands in the long trigger frame. The speed bound multiplies the next frame's speed by that long frame, so it allows 35 to 119 px there. None of the five edges is a wrong way either. Each record still reads RED, but only through the plate's other edge. An icon has one place and no other edge to save the verdict.
- **A jump over two frames passes too.** verify-14, refutation 1: under Reduce Motion the always-shown Table icon moves 100 px, "once in two frames, 66.6 and 33.3", at full opacity. 66.6 is under 2 x 33.3 + 0.5 = 67.1, so part (1) is GREEN at any frame times. The two steps go one way, so part (2) is GREEN. The named plants (33.3 and 119.6 px in one frame, gregg's sign) do not test this.
- **Remedy.** Keep the sign and the icons. Replace "and" with an absolute test: a row that is over by size is excused only if its step is also within what the act's own clock can move in that time. `judge13.mjs` has that bound already (`anyBound(dt)`, 1.15 times the dock spring's largest progress in dt, times the travel); under Reduce Motion use the reduced clock's. Apply it to every row, whatever its neighbours do. Plants: every one of `s14-reread`'s 32 edges RED edge by edge, and the 66.6 and 33.3 px pair RED. Atlas's 7.08 px step in 8.2 ms must still pass.

### 2. RU-441 adds a third row to a ceiling that already holds two, and turns "printed" into GREEN. Major.

- **The margin is already in the bound.** *Source*, `seatset14.py`: `ceil = T01 + 2 * iv`. In WebKit 94.4 = 74.4 + two 10 ms rows. The fade's 20 ms is two rows as well. RU-441 asks that the row before the first move be past the ceiling, which is a third row.
- **What it does.** On the fourteenth's rows the row before the first move is at 87 to 91 ms, so every take passes. The first move can now be seen up to a row past 94.4.
- **The precedent says something else.** RU-196: a time clause within the margin "is printed, not judged", and "goes to the owner's Safari look". It does not become a pass. The ready list takes "RU-441's margin in WebKit" as the line's verdict.
- **The plant is too coarse.** The exchange clock doubled puts the crossing near 149 ms. It reads RED with or without the new margin, so it cannot show the margin is sound.
- **Remedy.** Leave the ceiling. WebKit's line is printed by RU-196 and put on the owner's Safari list; Chromium decides (87.4 to 89.3 against 91.0). Add a plant near the bound, the exchange clock slowed by about a third, RED in Chromium.

### 3. RU-442 and RU-443 set the pass line past the readings that were red, so the ten takes cannot find the regression they are ordered for. Major.

- **RU-442.** 34 and 35 ms were RED against 34; the new line is 34 plus one row, about 42 ms. Both readings now pass, and ten takes that all read 35 would close it. The signal was a difference between builds: 2 of 6 takes here, none on the thirteenth. The ruling's test never compares the two.
- **The margin is borrowed from WebKit.** RU-196 grants it to WebKit clauses and says "Chromium still decides every time clause". This is a Chromium line.
- **The plant.** The 82 and 92 ms readings are in `logs/m14m-plant-g3-hold*`, on `p3-rev-fold-25-ptr`. They miss by 48 ms or more, on another cell, and say nothing about a margin of 8 ms.
- **RU-443.** The reading, 79 ms, is already under its new floor (100 less two rows, about 83). It passes only because the ruling now asks for two such takes in ten. No plant is named.
- **Remedy.** Print each take's time for both builds. RU-442 is a fault if the fourteenth is over 34 ms on three or more takes of ten beyond the thirteenth's count, or if its median is later by a row. RU-443 is judged the same way, or closed now as printed with its reason and no gate. If neither is worth a comparison, say the clause is retired; do not restate it as met.

### 4. RU-446: five and five, judged test by test, can pass a tree that fails far more often. Major.

- **The arithmetic.** M2: 32 failures on the tip in the 11.1.1 config, 22 on a second reading, and v11.3.1's snapshot "passes each". Under "two or more of five", each of 32 tests could fail once more on the tip than on the published tree, 32 extra failures in one sitting's worth of five, and no test would be a fault.
- **The cause of `:51` is stated without a reading.** The ruling: "the machine or the tree changed and not the source". *Record*: M2 reads it failing twice on the clean tree at the thirteenth tip, S1 to S4 and the tip, while v11.3.1's snapshot, read later on the same machine and clean-tree path, passes. That clears part S. It does not clear the redesign, which is what the comparison with v11.3.1 is for.
- **Remedy.** Keep the per-test rule and add a pooled one: total failures over all the specs and five rounds, tip against published, RED if the tip's total is higher by more than the published tree's own round-to-round spread. Strike the cause for `:51` until the alternating runs are in.

### 5. RU-437 states a cause that is still an inference, and its gate reads one pixel phase. Major.

- **The cause.** The ruling: "2.89:1 is the side the pixel grid cuts." verify-14, refutation 2: "That is my inference from one row of pixels", taken in the strip's frame, which hovers the other neighbour. Its half-lit column reads 1.86 and its full columns 4.48. The gate's 2.889 is neither, so the hypothesis does not yet give the number.
- **The other cause is struck too fast.** "The fill explains about 0.13 of the loss, so OWNER-READ's cause is wrong." *Record*: MEASURE-14 reads 3.02 at the 10 % step and 2.89 at 5 %. That 0.13 is what takes the line from pass to fail. Both causes stand until H reads.
- **It is not only dark.** `logs/m14m/edge.chromium.json`, the same left side in light: dials 3.16 off the hovered neighbour with a median of 6.85 off the dock; paper 3.70 with a median of 9.79. The run's mark shows no such gap on the field (7.05 and 7.05). This supports a fault of the side and not of the ink, and light passes by 0.16.
- **The gate.** `edge14.mjs` reads device scale 2 at 1440 only. A segment's fraction changes with its words, the width and the scale. A GREEN there shows one phase was good.
- **S4 is unconditional.** The order lists "the dials' edge" as a source commit, where S5 (the clock) waits on H.
- **Remedy.** S4 waits on H's offsets, like S5. The gate reads both sides with the segment at offsets of 0, a quarter, a half and three quarters of a device pixel, at scales 1, 2 and 3, light and dark. The plant is the uncured form at its worst offset. Restraint's objection 1 covers the wrong precedent and the wrong file; I found the same.

### 6. RU-435 and the ready list replace the owner's clause with a cell that cannot fail. Major.

- **What the line asked.** RULINGS-13's ready list: "A dock with a sibling in its row moves nothing beside it". His words: "hovering over cards/dashboard items should not shift the main cards or vizzes around, too".
- **What it asks now.** The README cell's neighbours at 0 px. The dock there is positioned absolutely in a holder of its folded size, so it is out of the flow and nothing beside it can move, whatever glass does. No plant is named for it. The real move under A is "printed beside v11.3.1's, not judged".
- **The build it ships was the plant.** M3: `s13-b` (B out) "bites: the legend moves 33.34 px in one frame", 33.33 in WebKit. That RED is now the shipped form.
- **I do not ask for B back.** Its faults are worse, and question 29 tells him plainly that the neighbour moves at once.
- **Remedy.** Say so in the record: the clause is RED on the bare row by 33.3 px and stands on his answer to question 29, as the code lines stand on question 26. RU-466's "no other line is expected red" then names it. Give the README cell a plant, the same page with the dock left in the flow, which must read 33 px.

### 7. RU-445's new standard would accept a 12 px title move, on a misquoted figure. Major.

- **The figure.** The ruling: "the twelfth's build, before B, eased the same open with 10.3 px at most (11.9 in WebKit) and the title at 0". The 43.83 px step is the 390 open. 10.3 and 11.9 are the twelfth's 1440 open. *Record*, `logs/m12m-rails.chromium.txt:19-20`, 390, branch out: the plate steps 2.92 px at most on the open and 3.18 on the fold, and **the title moves 11.98 px** on both.
- **What that loosens.** The fourteenth holds that title at 0 px in every frame (M1). "RED only if it is worse than the twelfth's form", and the ready list's "no worse than the twelfth's form", would pass a title that moves 11.98 px again once B is out. That is the shift beside the dock that his words rule out. RU-385 as amended asked 0 within 0.5 px, or 390's 11.98 printed with its cause.
- **Two judges.** The cell is also read "by RU-434". The ruling does not say which wins when a row is over RU-434 and no worse than the twelfth.
- **The cause is half of it.** `8b19683b3`'s message, from the carrier's per-frame log, puts the step on "the reduced clock's first frame, which counts the long trigger frame by the rAF clock (up to 33 ms)". B multiplies it by a longer travel (214.6 px against 35.88). The clock stays when B goes, so a smaller first step may remain.
- **Remedy.** RU-434 as cured by objection 1 decides the plate, on the reduced clock's bound. The title keeps its own clause: 0 within 0.5 px at 1440; at 390 its move is printed with its cause beside v11.3.1's and named in gregg's draft. The twelfth's figures are quoted by width and only printed.

## Checked and upheld

- **The budget.** B is 33 code lines by its two commits' own counts (+32 and +1); `graspHeld` at `GlassDock.vue:736` is one; the two search tokens are two lines in `src/components/dock/styles/density.css`, so they count. v11.4.0's dock counts the same as v11.3.1's. My counter reads 11.4.1's branch 50 over 11.4.0, against "about 54". The projection and question 26's "near 6,690" hold. The G-16 figure says it is not a reading.
- **RU-444's cause.** `inv11.mjs` does read "up" by a call after `mouse.up()` returns, and the hold reads 106.50 px down and held in both readings I opened. The thirteenth read 0.00 at the lift with the same reader, so the alternating takes H runs are needed, as ordered.
- **RU-432 on the plate.** `s13-b`'s rows are 0 over by either measure. RU-435 is right that its icons are unread.
- **RU-448 and RU-449.** A line without a biting plant is printed as unwitnessed and not GREEN, and "Chromium decides" is limited to four named lines.

## Dropped on the second reading

- *RU-438 has no reading behind it.* It says so itself, and restraint's objection 5 covers the pressed tab in dark.
- *RU-451's gate passes because the run is hidden.* True, but restraint's objection 2 already asks that it not be built.
- *RU-452 moves the names bound.* It does not; 79 meets "fewer than 80".
- *RU-450 swaps the press variant for an easier cell.* It keeps ten takes an engine, all chosen and within 0.5 px, with v11.2.2 as a red control.
