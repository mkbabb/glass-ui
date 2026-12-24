# W-I.8: the fourteenth rulings

2026-12-23, 23:59 by this Mac's clock (`date`). Seat: ruling. Model: claude-opus-5-6 (asserted from its own system identity), in the seat written for Fable, by the owner's order of 2026-11-19. I built nothing, ran no browser, changed no source and staged nothing. RU-432 to RU-481; choices 1 to 51 and RU-1 to RU-431 stand but where a ruling here names them.

Read: MEASURE-14, verify-14, RULINGS-13, ORCH-LINES-13, OWNER-READ, the inbound rows since 20 December, `design/v1200/PLAN.md` section 7, the 11.4.1 rows and landing, the tip's source, every `-14` strip. Counted: a small reader of mine over the banked q29 and gregg rows (RU-434's table), and `git diff` counts of 11.4.0's and 11.4.1's dock lines.

**The fold** (2026-12-24, from 00:14 by `date`; the fold seat, claude-opus-5-6, on Opus by the same order). The three challenges are answered in place: an amendment names its objection as R14-n (restraint), M14-n (measurement) or C14-n (consumers), and `fold-14.md` holds the table of all 22. The order, the ready list, the REMOVES list, the budget, the questions and the drafts below are the folded ones.

**The fold, second round** (2026-12-24, 00:28 by `date`; the fold seat, claude-opus-5-6, on Opus by the same order). A completeness check found twelve items without a disposition. Each is ruled in (i), RU-470 to RU-481, and `fold-14.md` holds their table. An earlier ruling that one of these changes carries a *Second round* pointer; the tables, the order, the ready list, question 26 and one line of atlas's draft are changed to match.

Paths starting `logs/`, `rows/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`; `src/` is `bl/dock/wi8`'s at `2abc8c061` (source `ae083394b`).

**In one paragraph.** The dock that opens over its row (B) goes, and with it the icon jump, the loop warning and gregg's 44 px step; question 29's default becomes A. The dials' edge is read at every pixel position before any source changes for it (R14-1, M14-5). Four capsule buttons at 320 px get no new form (R14-2). The other new reds are read again by a cured harness; WebKit's few milliseconds are printed and not passed (M14-2). H also lays two forms sites have now, atlas's dock of rows in one plate and gaggle's dock that turns into a search bar (C14-1, C14-4). The fifteenth merges 11.4.0 and 11.4.1. After it the lines expected red are the dock's code lines and its bytes, which are question 26, and the neighbour's one-frame move in a bare row, which is question 29 (M14-6).

## The rulings

### (a) A dock in its row

**RU-432. B is retired; question 29's default is A.** B failed in both builds that carried it, the thirteenth and the fourteenth (and in part H's prototype, which is not a third build). It has three separate faults: the leaving icons jump 33.3 px at 1440 and 119.6 px at 390 in one frame at full opacity (verify-14, 1), its own second write raises a loop error on each 390 open, and under Reduce Motion it moves the always-shown icon 100 px. A third cure would pass RU-356's 40 lines. A is the published form: v11.3.1 also takes its open width in the row in one frame, so no published cure is lost, and no site shows a neighbour being pushed (RU-433).
*Reverts* `cb1fa0c0f` whole and, of `8b19683b3`, only the `body.sync("row")` line with its comment; RU-386's returning face in the same commit stays. *Touches* `src/components/dock/GlassDock.vue:422-468` (−33 code lines), `README.md:119-125`. *Witness* RU-434 and RU-435. It supersedes RU-356, RU-384, RU-385's branch-out line and RU-412.

**RU-433. What the sites keep.** atlas keeps its own lift (`src/charts/frame/ChartFrame.css:473-510`, `PlateDock.vue:641`, `StoryCard.vue:391` at `be90b8da`), and is not asked to drop it. gregg keeps `--dock-seat`, the grid track that holds the open dock's width (`Figure.vue`, `readSeat`), and still deletes `onFlip`'s reduce half (`dockFold.ts:334-420`), because glass's reduced open and the branch fight: the glass goes 92 to 114 px the wrong way and 171 to 223 px back at 1440. The README says in one sentence how any other site holds its row still: position the dock absolutely in a holder the size of its folded box, against the edge it grows from, or reserve its open width.
*Witness* the README cell of RU-435; gregg's figure dock with the branch in and out beside v11.3.1. *Touches* the README, the atlas and gregg drafts.

**RU-434. The continuity clause is restated: a jump, a wrong way, and every painted child.** RU-384's clause compared step sizes only, took their absolute value, and read the plate alone. It failed atlas's own lift on a long frame at an even speed (7.08 px over 8.2 ms), and it passed gregg's jump out and back and the icons.

*Amended (M14-1, blocking).* This ruling first asked that a row be over by size **and** by speed, and said a jump the eye sees is over by both. That is false: six of the 64 jump edges of 32 to 37 px, on the thirteenth and the plant `s14-reread`, escape the speed bound, because each lands in a long trigger frame, and a jump spread over two frames (66.6 then 33.3 px) escapes both. The clause is now the act's own clock. On an open or a fold that isn't reversed, a row is RED when any of these holds, where *travel* is that edge's or element's own first-to-last painted distance and *the clock's share* of a time is the largest part of a travel the act's clock covers in it (`judge13.mjs`'s `anyBound`, 1.15 times the dock spring's; under Reduce Motion the same figure from the reduced clock's length and curve):
- **(a) a jump:** its step is over twice the larger neighbouring step plus 0.5 px, **and** over the clock's share of the row's own time, times the travel, plus 0.5 px;
- **(b) a jump over several rows:** its step, whatever its neighbours do, is over the clock's share of the row's time plus one row interval, times the travel, plus 0.5 px;
- **(c) a wrong way:** it moves against the travel by more than 0.5 px;
- **(d) a held thing:** with a travel under 2 px, it leaves its place by more than 0.5 px.

The spring's own overshoot at the end is excluded from (c). The clause reads the glass and every icon, word and always-shown seat painted at 0.1 opacity or more, in page coordinates, after the frame has painted. A reversed act stays with G-3 and judge13.

*Why (b) carries a row interval.* The challenge asked for the row's own time on every row. I ran that over the banked rows: it fails 14 of the fourteenth's 192 q29 edges, every one a row of 1 to 8 ms, on an open in Chromium (2.28 px in 1.1 ms, for one), because the carrier's clock and the painted row's time aren't the same instant. With one row interval added, none fails.

*Counts* (the fold's, plate edges, over the banked rows, the clause as written above):

| rows | edges | over by size alone | RED by this clause |
|---|---|---|---|
| fourteenth, q29, 1440 and 390 | 192 | 1 (atlas's 7.08 px) | 0 |
| B out (`s13-b`), both readings | 96 | 0 | 0 |
| thirteenth, q29 at 390 | 96 | 0 | 0 |
| thirteenth, q29 at 1440 | 96 | 32 | 32, the same edges |
| the plant `s14-reread` at 1440 | 96 | 32 | 32, the same edges |
| gregg on the fourteenth, branch out | 24 | 1 | 1 (the 43.83 px step) |
| gregg on the fourteenth, branch in | 24 | 1 | 21 |
| gregg on v11.3.1 | 48 | 25 | 33 |

The 66.6 and 33.3 px pair of a 100 px travel is RED by (b) on either clock, with either step in a frame of 8 to 33 ms and the first in one of up to 50.

*Plants, each of which must read RED:* all 32 of `s14-reread`'s edges, edge by edge; the 66.6 and 33.3 px pair on an icon; the fourteenth's tip itself for the icons (33.3 and 119.6 px); gregg's branch-in rows for the sign. Atlas's 7.08 px step must read GREEN. *Touches* `harness/m14/cont14.py` (a successor in `harness/m15/`).

**RU-435. A's icons and glass are read before the source seat starts.** The build with B out exists as the plant `s13-b`; its plate rows are clean (0 of 64 edges over). H reads its icons by RU-434 on the bare row and atlas's header, 1440 and 390, both engines; gregg's figure dock with the branch in and out; and one new cell, the README's sentence (a dock positioned absolutely in a holder of its folded size): the neighbours move 0 px and no loop error is raised, in Chromium, WebKit 2287 and 2311. If A's icons jump too, the cause is in the carrier and S cures it there. The B icon jump is not read in WebKit: its code is leaving.
*Amended (M14-6).* The README cell alone can't fail, since a dock out of the flow moves nothing whatever glass does. So it gets a plant, the same page with the dock left in the flow, which must read the neighbour moving 33 px. And the clause RULINGS-13 asked of the row, that a dock with a sibling moves nothing beside it, is recorded as **RED on the bare row by 33.3 px in one frame**, in both engines (`s13-b`, once the plant and now the shipped form), beside v11.3.1's. It stands on question 29, whose default is A. B isn't brought back.
*Amended (C14-1, C14-5).* Two cells on atlas's current branch (`be90b8da`):
- **Its rows in one plate** (`DockPlate.vue`: a dock whose run holds up to three more, all `run="plain"` and static), with its own CSS, at 1440 and 390: the second row in, out and reversed, a phone seat leaving, the shadows counted, the loop-error reader on, read with atlas's own height spring in and with it out. atlas shows this dock on every page but its home, and glass gave it the form (`design/atlas-r12/ANSWER-2-ROWS.md`).
- **Its figure header** gains a seat arriving in the folded dock, since the redesign sets `data-morphing=""` for any change of seats (`useDockBody.ts:1014`) and v11.3.1 only for a fold or an open.
A fault of glass's found in either goes to S.9; one of atlas's own rules goes to its letter.
*Second round.* The bare row and atlas's header are also read under Reduce Motion (RU-472). The plate-of-rows cell counts its loop notices against the published tree's (RU-473).

**RU-436. Nothing says the jump is fixed.** MEASURE-14's top line 4 ("the 33.3 px step is gone") is true of the glass only, and OWNER-READ's line at `:659` and question 29 at `:692` are false as he would read them. *Amended (R14-4):* nor did the claim reach him (`PAUSE-2026-12-05-zone.md:689`; the strips he had went on 19 December), so question 29 no longer says "I told you". The orchestrator replaces both with this file's texts (*The owner questions*, 29), dated, and nothing goes to him or to atlas from the old ones. *Witness* a grep of OWNER-READ and the drafts for "jump" before anything is sent.
*Second round.* Lines `:652`, `:660` and `:667` are corrected too, and RU-474 gives every text.

### (b) Colour and edge

**RU-437. The dials' edge: read at every pixel position first; source only if it still fails.** *Rewritten (R14-1, M14-5).* In dark, 2.89:1 is the dials' left side; the right side reads 4.40. The strip hovers the right side, so the owner cannot see the fault. The first text said the pixel grid cuts the left side and ordered the indicator's box onto whole pixels "as RU-400 did", with a stronger ink behind it. Three things in that were wrong:
- RU-400 rules the opposite, a fractional box, with the whole-pixel form as its plant (`RULINGS-13.md:176-179`).
- The box isn't `segmented.css`'s. `useSelectionIndicator.ts:152-190` writes it inline and keeps the fraction on purpose, for every SegmentedTabs and the dock's switcher.
- The pixel cause is an inference from one row of pixels. The fill step also counts: 3.02 at 10 %, 2.89 at 5 %. **Both causes stay open.**

*The reading.* H reads both sides of the selected segment on dials and paper, light and dark, at device scales 1, 2 and 3, with the segment set at 0, a quarter, a half and three quarters of a device pixel. Each side prints two figures: its strongest pixel column across the line's width, and the present fixed sample.
*The verdict.* If the strongest column holds 3:1 on every side at every position, the line is GREEN, the fixed sample is printed, and there is no source change. If not, S cures where the mark is placed, in `useSelectionIndicator.ts`, with a gate for its other users: on every SegmentedTabs page and the switcher, the mark stays within half a pixel of its tab. **The ink does not change:** the dials' edge colour (225, 214, 210) is the page dock's (225, 215, 213), which reads 4.25 at its lowest, and `--_dock-edge-step` would strengthen every current outline in the dock.
*Gate* G-15's edge, by that verdict. *Plant* the fixed sample's own fault: a 1 px line at half ink, RED; and, if a cure is built, the uncured form at its worst position.

**RU-438. The control clock is not GREEN yet.** No reading shows an icon seat's edge, or any current fill, fading; the reader chose seats in a marked run, where the mark carries both. H aims at an icon seat outside a marked run (a persistent region) and at a tab in dark and light, and reads fill and edge legs. If a leg changes in one frame, S puts it on the 120 ms clock. *Gate* first to last changing frame 120 ms within one row. *Plant* `s14-lists`. Until then no draft says the current fill fades.
*Amended (R14-5).* In dark a current seat's fill is a hovered seat's (both 5 %, `dock.css:253-276`), so a tab the mouse presses rightly shows no fill change. The dark fill leg is read on a seat made current with no pointer on it. On the pressed seat in dark, "no change" is the expected reading and earns no source line.

**RU-439. The dark plate stays at its third step.** On the grid it reads as smoked glass; on the warm page it reads nearer a brown card, in `strip-q21-14`. The step answers "a bit too transparent" (1.44 against 1.01), and a lighter step loses both that and the words' 4.5. So it is his to weigh, and question 10 now says so in those words. No source change. *Witness* the fifteenth's strip with the third and the second step side by side on the warm page.
*Second round.* RU-470 reconciles this step with BM's choice 5.

**RU-440. Format's light frames are read again, on their card.** They drew a blur figure of 0.088 because the patch lay on the card's ground. H lays the patch over the card and re-shoots; the strip then loses its two grey boxes. If the figure still fails, the edge is read on the flat ground and printed so. Harness only.

### (c) Motion readings

**RU-441. WebKit's first row on the seat-set route is printed; Chromium decides.** *Rewritten (M14-2).* The glass's first move is seen at 98 to 101 ms against 94.4, and the fade at 26 ms against 20. The first text granted a row's margin. The bound already holds two rows (`seatset14.py`: `ceil = T01 + 2 * iv`, 74.4 + 20), so that would have been a third, and every take would have passed. RU-196 says what to do: a WebKit time clause within two rows of its bound is printed, not judged, and goes to the owner's Safari look. So the ceiling stays, WebKit's line is printed and joins his Safari list (RU-465), and Chromium decides (87.4 to 89.3 against 91.0, GREEN). *Plant* the exchange clock slowed by a third (its crossing near 99 ms), RED in Chromium. 0 lines.
*Second round.* This plant also stands for the hold lifted at 0.05 and the exchange clock doubled (RU-478).

**RU-442. `p3-swap-xf-dark` is compared with the thirteenth's build.** *Rewritten (M14-3; R14-6 in part).* judge13 asks an edge to leave its path within 34 ms (`FROM_REST_MS`, `harness/m13/judge13.mjs:111`, `:298`). Two takes of six read 34 and 35; the thirteenth had none. No margin is granted: RU-196's is WebKit's, and this is a Chromium line. H takes ten on each build, alternating, and prints every time. It is a fault if the fourteenth passes 34 ms on at least three more takes than the thirteenth, or if its median is later by a row; S then cures it. Otherwise the line closes with both builds' times printed. The 82 and 92 ms reversal readings are another cell's and are not its plant; a build with the turn delayed by one row (8.3 ms) is.

**RU-443. `p3-swap-xf-rm`'s early landing is printed and closed.** *Amended (R14-6, M14-3).* One take of one build lands two 3.5 px edges 79 ms from the mark on a 100 ms clock, with 119 to 127 ms on every other edge. Nobody sees 3.5 px arriving 20 ms early. No further takes; the record says printed, not met.

**RU-444. The Reduce Motion press is read late.** `inv11.mjs`'s press cell reads "up" by a call made after the mouse-up returns (`:180`). The lift chooses the page and the run starts its reduced glide to it, so a few milliseconds of glide read as 1.32 and 3.09 px; the hold itself reads 0.00. H reads the seat's place inside the page, in the `pointerup` event and before the choice, and then the glide by RU-434. RED only if the seat moves over 0.5 px while the button is down. *Plant* a run that starts its glide on the down. If the in-page read still moves, S cures it.

**RU-445. G-10 under Reduce Motion, gregg's branch out.** *Rewritten (M14-7).* The 43.83 px step is the 390 open's. B multiplied it by a longer travel (214.6 px against 35.88); the rest of the cause is the reduced clock's first frame, which counts the long trigger frame (up to 33 ms, `8b19683b3`'s message), and that clock stays. The twelfth's figures are printed by width and judge nothing: at 1440 its plate stepped 10.3 px at most (11.9 in WebKit); at 390, 2.92 and 3.18.
- *The plate* is decided by RU-434 on the reduced clock. If its first frame is still over with B out, S cures the clock's first step in the carrier.
- *The title* moves 0 px within 0.5 at 1440 **and at 390**, read on `m14/gpage`. This is stricter than the challenge asked. v11.3.1 reads 0 there at both widths in every engine (`logs/m14/rails-v1131.*`), and MEASURE-14:151 finds that the 11.98 px at 390 was the measure page's own layout. So a title that moves on `gpage` is a fault.
The branch-in rows are printed and go to gregg's draft.

### (d) Tests, plants and owed witnesses

**RU-446. G-14's 36 failures are read against v11.3.1 in one sitting.** Thirty-two are film and fade timings whose count fell from 32 to 22 on a second reading of the same tree; `:51` fails twice on the thirteenth's tip, which the thirteenth's bisect read 50 of 50, and passes on v11.3.1's snapshot, so part S didn't cause it and the redesign may have (*amended M14-4*: its cause is open until these runs); `:1684` is a 40 s case that part H saw pass on both. H lays v11.4.1 (or v11.4.0) and the tip as two clean trees and runs only these specs alternating, five times each, at a start load of 6 or under, with the GPU flags on both. A test that fails on the tip more often than on the published tree by two or more of five is a fault, and S cures it; any other is printed with both counts. *Added (M14-4):* the totals are judged too, since 32 tests could each fail once more and none be a fault. All failures of all specs are summed per round, and it is RED if the tip's mean round is higher than the published tree's worst round; the tests that carry the excess are then named and S cures their cause. No bound moves.

**RU-447. The measure's pages leave `demo/`.** `demo/__anim/` (24 files, tracked since `eeda4cc64`) moves by `git mv` into `harness/pages/`, and the page server reads it from there. That cures `layout-canon`'s two kills and lets RU-428's tree-layout plant be laid. First commit of H. 0 lines of `src`.
*Second round.* The other two files that failed on the clean tree are RU-480's.

**RU-448. A plant that has not bitten in two passes is replaced by one that bites, or goes with its line.** By name:

| plant or line | ruling |
|---|---|
| `s13-race` (`dblpress`) | replaced by the form that bit on the thirteenth (6 of 24): the race term out together with `a53c70d69`'s other hunks. If it reads 0 of 24 again, the line is printed as unwitnessed, not GREEN |
| `hc3` (hard cell 3, the plate's edge off the root while nothing travels) | replaced by the carrier's re-place on a change of the root's box taken out, read on `p10-edge-fine` and `-390` and on the toolbar cell. If neither moves, the line is printed as unwitnessed, not GREEN |
| `ru214-2pct`, `s12-tabclip` (the held step) | the reader writes the pressed step itself. H presses with the mouse and reads the painted fill; `ru214-2pct` must then bite |
| `s13-guard` (`6414dddec`'s guard back) | dropped: `expandpress` cannot fail on this build (RU-351), so its line is printed with that reason |
| `g2-curve`, `g4-scroll`, `g6-overflow`, `touchcure`, `ru190-ends12`, `ha3pitch`, `ru194-atrest`, `ru195-hasempty`, `ru213-cross`, `ru224-keep`, `ru237-ignore`, `ru273-squarefill`, `ru273-squaremark`, `ru311-mixtokens`, `s12-crossbefore`, `s12-facesunset`, `s12-halt`, `s12-legcross`, `s12-rects`, `s4-cureqhover` | retired. Each one's line has another plant that bites on this build; H writes that pairing in one table, and a line left with none is printed as unwitnessed, not GREEN |
| `g8-nohold` and `ru255-noportal`, each alone | kept as the pair, which bites in both |
| `ru239-settle`, `ru260-arms` (Chromium) | WebKit decides their two clauses, where they bite |

*Second round.* `ru346-ghosts`, `ru324-nomin`, `s14-arm` and `s4-cureqhover` are RU-475's; the lines `s13-guard` was laid for are RU-479's.

**RU-449. The four lines with no WebKit plant are GREEN in Chromium and printed in WebKit.** Hard cell 5, the current word's carriage (`fill1`), the glide to a tabbed seat (`ru239-stand`) and the dark words. The first three are timings under WebKit's 10 to 14 ms rows, where the plant's change is smaller than a row; the fourth is ink, which WebKit draws with no blur. The ready list says "Chromium decides" on those four. The owner's Safari look covers what they mean.

**RU-450. The witnesses owed since RU-399 are built once in H or dropped here.**

| owed | ruling |
|---|---|
| the centre-aimed press variant (RU-399) | replaced by `inv11`'s `pressglide`, aimed at the page read in the frame of the down: ten takes an engine, every one chosen and within 0.5 px while held. v11.2.2 on the same reader is its RED control (46.8 px, not chosen). RU-399's halt is not built unless a take misses |
| `ringd`'s plant | built: the run's reserve at 0 |
| the plain-seat press-glide scene | the same `pressglide` cell; closed |
| `w-pillgrow` with `s12-crossbefore` | dropped: the round option leaves in 12.0.0, and the pill host's one-row rule is GREEN in both |
| the swipe settle at 390, coarse | replaced by 11.4.1's own swipe cells, merged with it |
| the positioned box on value.js's composition | it is RU-435's README cell |
| the re-keyed label with the switcher shown | dropped: 12.0.0 removes the switcher; RU-458's cancel cell reads it until then |
| the CSS tour's added samples | dropped: `readme13` and `orphan-css-partial` read the same rules |

*Second round.* The re-aim leg's +90 ms take is RU-476's; the coverage read of the resize path is RU-477's.

### (e) The dock on a phone

**RU-451. Four capsule buttons at 320 px get no new form; the README's sentence is the answer.** *Rewritten (R14-2).* The first text hid the run where no whole page fits. No site has four capsule buttons (the invitation has two, Home Assistant one on a phone), and the README already says two at most under 390. RU-289 ruled the case and stands: the run keeps today's scroll. A hidden run would also leave a dock with no page to reach and no current mark, for a pointer or a key. *Witness* the README's sentence; the cap4 cell at 320 is printed, not judged, and its strip leaves question 31. 0 lines.

### (f) The size

**RU-452. The names are 79.** `graspHeld` leaves the dock's exposed members now (`GlassDock.vue:736`, −1 line). Every ruling since RULINGS-6 removes it in 12.0.0, and the redesign now ships in 12.0.0, so its reason to wait is gone. One use exists: keyframes's test (`dock-context-slot-resolution.test.ts:115-125`), and its draft names the change. `data-capsule` stays documented; Home Assistant's tests read it. "Fewer than 80" is met and leaves question 26. The orchestrator tells dock-names-1200 that this row is taken. *Witness* `m14/names14.mjs` reads 79, and no internal reader breaks (types and units).

**RU-453. The size bound is not moved here.** With B and `graspHeld` out the dock is 6,633 code lines before the merges (the budget below). It stays far over 4,741, and no deletion left on the list closes that. The orchestrator sends question 26 as worded below (*second round*: with B and C in it, RU-471). Default A, the release waits; recommendation D. When he answers D, the bound is the published dock the redesign replaces at its merge, 11.4.1's if tagged.

**RU-454. The dock grows for nothing else.** The fifteenth adds lines only for the merges, the cures named here and atlas's inert seat (RU-460). Each source commit prints its count. A cure that would pass its estimate by 10 lines stops and comes back.

### (g) The releases

**RU-455. v11.4.0 is merged by its tag** (`380ec2b57`), whether or not npm has it. My diff finds no code line of `src/components/dock/` changed between v11.3.1 and v11.4.0, so its cost is RU-409's: the `--radius-control` relay re-pointed, `--radius-dock-card` on the surface rung, R-21's dock half (+2 to +4), the README's R-21 line. `ownAnimation.ts` stays: 11.4.0's `ScrollProgressRim` reads it, so the redesign's deletion of it is dropped in the merge. *Gate* 11.4.0's own dock and rim tests, the corners by token at 10 and 6 px, solid mode's plate.

**RU-456. 11.4.1 is merged if it is tagged when S starts.** At this writing its branch holds the release commit and tests, and no tag. It adds about 54 code lines in the dock (+74 −20 in `GlassDock.vue` and `useDockRun.ts`). If there is no tag, S takes rows 1 and 2 as patches, hand-ports row 3 onto the carrier's run and row 4 outside the dock, and ports the landing's rest read ("read once nothing owns the run", `8a549c0f5`) with its three cells. *Gate* 11.4.1's cells in both engines, with `critic4/plant-rest-waits.patch` biting. A later tag is then merged for its record only.

**RU-457. The 11.5.0 minor is not merged.** `release/12.0.0` brings the two together (PLAN section 7, 8). Nothing is taken from its lanes.

**RU-458. The switcher gets a cancel cell.** 11.5.0's defaults lane found that a cancelled drag chooses a tab in its own version of `useDragMorph.ts`; 11.4.0's does not. `DockLayerGroup.vue:154`'s switcher drags through the same file, so the minor's cure reaches it at the merge. The cell drags the switcher's plate toward the second layer and sends a `touchcancel` at 0.7 and 0.9 of the way, both engines, with and without Reduce Motion: the first layer stays. *Plant* the lane's faulty form. 0 lines here.

**RU-459. The redesign ships in 12.0.0.** Its removals are breaking changes with no aliases. The changelog and the drafts say 12.0.0. It tags nothing: its close is the commit the fifteenth records as ready. In this pass:
- `DockControl.vue:63`'s comment ("no app passed them") is corrected; the `as` path stays (`:116-119`, `:151-153`), and no letter mentions `as`.
- `--dock-search-shrink-start` and `-end` (`styles/density.css:54-55`) go, whatever RU-469's cell reads: no line of code reads them at v11.3.1 or on this branch, and no site's source does (gaggle, atlas, the dashboards, fourier, daraksha, speedtest, slides, keyframes, Home Assistant; value.js's two hits are built sheets banked in its benchmark), so they are not the slot's (R14-3, that part rejected).
- The theme's crossfade does not depend on the `color-scheme` write (`useGlobalDark.ts:310-320`): one unit case with that write out.
- `hoverIntent`, the four state tokens and the switcher stay for the 12.0.0 lanes.
- Edits outside the dock stay at what these rulings name.

**RU-460. atlas's dock rows from 21 December.** Taken now: the README's first example keeps its controls in the run (0 lines), and an inert seat leaves the arrow keys' set (+1 to +2, `useDockRun.ts`). Already so in the redesign: no current seat is three pitches wide. The rest go to the minor after 12.0.0, since each is new behaviour or touches the record 11.4.1 has just rewritten: a focus moving the Tab stop, rows in one plate, the run's toolbar named, the notice for a dock seated in another's run, and WebKit's press between seats. *Gate* a unit case for the inert seat, with a plant.
*Second round.* Until the minor cures it, the notice for a dock seated in another's run is held to the published count, not to 0 (RU-473).

**RU-461. G-11's one flush on `w-flow` is accepted.** The published landing of the selection indicator (`useSelectionIndicator.ts:209`) forces one layout two frames after an unfold; no trigger frame passes 3 layouts and none is dropped. RU-396 chose the published landing. The gate's clause excepts that one named read. No change.

### (h) The record, and what goes out

**RU-462. The strips' labels are corrected when the fifteenth shoots them.** The generator writes each label from the cell's data: `q31-*` say top to bottom, and that their dock keeps round ends by its corner token, with one row shot at the default 10 px corner (*R14-7*); `q23`'s last row names its real ground and its hovered side; `q20` and `q10-grid` name the shape drawn; the Layers tooltip is in the crop; `row184` has a frame with the glass's end closing; `q29`'s "first" strip is A's. *Witness* a check that each label's ground, shape and side equal the cell's own fields.

**RU-463. The record's omissions.** In MEASURE-15's corrections: `w-atlas-preset` was read and holds (0 px over 119 to 157 frames; `&reserve=live` bites by 52); the one-glyph faces are 56 by 56 and 60 by 60; figure-tools' 102 by 56 face prints FAIL by an old clause that choice 37 replaced, and the clause goes from the reader; the start loads reached 28, not 16, and none passed 36.

**RU-464. The drafts are rewritten below.** They drop every line that rested on B, the false search line for gaggle, "through 11.x", and the current fill's fade. None says that no frame stepped more than twice its neighbours. `--radius-dock` as every dock's corner and the end of `shape="pill"` come from dock-names-1200 after this redesign, so land-1200's second part reads those sentences against the merged build before anything is sent.
*Amended (C14-1 to C14-8).* The drafts are re-read, line by line, at each site's ref on the day they are sent, and MEASURE-15's census takes the refs `challenge-14-consumers.md` names. The step-10 grep adds `box-shadow` on `.glass-dock` or on a site's own dock class, at every site, since a shadow on the root of a dock is now a second one. parkway has two docks with `shape="pill"` on glass 10.1.4 (`KeyDock.vue:75`, `ParkDock.vue:128`, `npig/v3`): it takes the attribute out when it next moves, and gets no letter until then.

**RU-465. The owner's Safari look stands as listed** (RU-363, RU-431), and is asked on the fifteenth's build, not the fourteenth's. It adds two acts: open and fold a dock beside other things on a phone, and take a page's buttons out of the row (RU-441's WebKit timing, M14-2). It blocks the tag, not the ready commit.

**RU-466. After the fifteenth.** *Amended (M14-6, R14-1).* Expected red: the code lines and G-16, both on question 26, and the neighbour's 33.3 px move in a bare row, on question 29. Question 29's default is A, today's behaviour, so that line doesn't hold the ready commit unless he answers otherwise. No other line is expected red. If RU-434 finds A's icons jumping, or RU-437's cure doesn't hold 3:1, the line goes to him with a strip, in one sentence, and not into a sixteenth source pass.

**RU-467. The logs already modified in the worktree** (the `m12m-plant` logs, `m13m/habuild.log`, `m14/renderer.log`, `rows/m11m-g6`) are the measure's own; H commits them first with that reason, so its diffs start clean. The two plants' reused directories stay.

**RU-468. Every GREEN line of MEASURE-14 stands** on its reading and is read once more in the fifteenth's whole measure, since both merges touch the run. No GREEN line is carried across a build.

**RU-469. gaggle's search bar is his own ask, so the slot stays out only with a form that keeps it.** RULINGS-13's gaggle draft said its search never used `#search`. It does: `DockSearch.vue` (`fde26852`) mounts in the slot, and its header quotes the owner, on 4 December, that search should transform the dock into a search bar. Question 12 named the wedding tracker alone.
*Amended (R14-3).* The slot is already out of this branch (`668e02a82`), so the first text's "its removal waits" meant building it back, with no price, step or ready line.
*Amended (C14-4).* The first text's step, one more face of the site's crossfade, can't work as given: that crossfade sits inside the wrapper gaggle fades to nothing and makes inert while the search is up (`DockMain.vue:145-146`; `PageDock.vue:82`).
- *The cell* copies gaggle's `DockMain` and `PageDock`: the wrapper, the fade, the lazy part, the hold, the capsule button that turns to a close. It then makes the bar a face of the crossfade, with `inert`, `aria-hidden` and the two `fadeRun` calls off the wrapper and the slot's `Transition` gone. The glass eases to the bar's width by RU-434, the bar takes focus on open and gives it back on close, Escape closes it, both engines. The same cell counts the dock's shadows with gaggle's root shadow as it is and moved to `--shadow-dock-override`, and reads that value's change between folded and open easing (C14-3).
- *If it holds,* the slot stays out and gaggle's draft gives those steps.
- *If it doesn't,* S puts the slot back in this pass, in its smallest form: the three template lines of v11.3.1 (`GlassDock.vue:870-872`) and `search.css`'s first rule, seven lines. gaggle uses none of its other rules' classes. That is +10 code lines and one name, so the names read 80, over their bound, and both go into question 26. The ready commit then needs the same cell GREEN with the slot.
H reads this before S starts. *Touches* gaggle's draft, question 12, and on the failing branch `GlassDock.vue` and one partial.

### (i) The fold's second round

Twelve items the completeness check named, in its order. None adds a line of source by itself.

**RU-470. The third-step dark plate and BM's choice 5 C still hold together on the dock's own seats; on the dials' segment the question stays open with RU-437.** Choice 5 C sets the seats' fills: a hover at 6.5 % in light and 5 % in dark, the current at 10 %, which the AA order brings to 5 % in dark (RU-382). RU-419 then rests the difference between a current seat and a hovered one in dark on the edge, at 3:1. MEASURE-14 (H2's table) reads that edge against the hovered neighbour at 4.25 to 9.82 on nav's four grounds and at 4.26 on paper. So RU-419 stands for every seat it was written for. The dials' selected segment reads 2.89 on one side, so there it is neither confirmed nor withdrawn until RU-437's reading:
- *the strongest pixel column holds 3:1:* RU-419 holds for the segment too, by that statistic;
- *it fails and S cures the mark's placement:* RU-419 holds on the cured reading;
- *the cure fails:* the segment's line goes to him alone (RU-466).
In all three the plate keeps its third step and the hovers keep choice 5 C's values: the seats hold 3:1 on that same plate, so the segment's fault isn't shown to be the plate's. If he picks another step under question 10, the words, the hover and the edge are read again on that plate (RU-369).
*Witness* G-15's edge on nav, paper and dials, in dark; the hover against the dock at 1.131 or more, as RU-419 has it. *Plant* `s13-edge`, which reads 1.00 to 1.01 against the neighbour. 0 lines.

**RU-471. Question 26's B and C stay open to him, and the question says so in one sentence.** He was sent A to D on 19 December and may answer with any of them, so a rewrite that shows only A and D would drop a choice he already has. Neither B nor C is recommended, because neither reaches 4,741 alone: B gives back about 90 lines of the 1,943 to 1,952 the fifteenth is projected over, and C a few hundred. RU-411's terms for each stand:
- *B's list* is unchanged: `DockCrossfade` outside a dock (about 84 lines), the current-page mark's right-to-left branch and its percentage-corner branch (about 3 each), and a layer's id re-key (a few). Each part he names is one removal commit with its hunks and a strip. The crossfade row brings the README line and daraksha's (RU-424). The right-to-left branch brings Home Assistant's one line.
- *C* is counted at each site's current ref only if he picks it.
The italic notes above the Home Assistant and daraksha drafts therefore stand, and each is used only if he names its part. If he names parts before S ends, S takes them (S.11). If he names them later, they are commits of their own on the ready build, and the cells they touch are read again.
*Witness* before the crossfade row is taken, no site has a `DockCrossfade` or `DockLayerGroup` inside a `DockOutlet` (RU-424's grep). 0 lines unless he picks B.

**RU-472. The bare row is read under Reduce Motion, on A, beside the published tree.** verify-14 read the always-shown Table icon moving 100 px on B: in one or two of an open's first frames, and in one frame of a fold. RU-432 lists that among B's faults, but no one has read the same act with B out, or on v11.3.1. H reads the bare row and atlas's header on `s13-b` under Reduce Motion: 1440 and 390, both engines, an open and a fold by a hover and by a press, two takes each, with v11.3.1 (or the published tree S merges) beside it. The clause is RU-434's on the reduced clock, on the glass and every painted icon, the always-shown one included.
- *A step over the clause is a fault, whatever the published tree reads.* v11.3.1 may well step too: on gregg's cell with the branch out it draws its whole reduced travel in one frame (MEASURE-14, H4). But the redesign gives Reduce Motion a short ease, and an icon that leaves it breaks his rule that nothing changes at once. S cures it in the carrier, under S.9.
- The neighbour's own move in the bare row is question 29's, as with full motion, and is printed.
*Plant* the fourteenth's tip (B in), RED at 1440 by the 100 px icon. *Touches* RU-435's cells, the ready list's row.

**RU-473. A dock seated in another's run may raise the notice as often as the published dock does, and no more; every other cell keeps 0.** RU-460 defers the cure and the ready line asked for 0, which can't both hold. RU-460 stands. `ANSWER-2-ROWS.md` reads the published form raising one "ResizeObserver loop" notice at load in both engines (its "Page errors" row). Its correction 7 adds a second on the second row's first arrival: 8 of 8 page loads in WebKit, and 6 of 9 in Chromium after a press. Nine later arrivals and ten leaves raised none. The browser delivers the late notification in the next frame and nothing is lost on screen. The cost is a line in an error reporter. The clause, on RU-435's plate-of-rows cell only:
- *at load and at the second row's first arrival:* over ten page loads an engine, alternating with the published tree on the same page, no more notices than the published tree raises;
- *at every later arrival, every leave, a reversal and a phone seat leaving:* 0.
More than that is a fault of the redesign's, and S cures it. The bare row, atlas's header, the README cell and gregg's dock seat no dock in another, so they keep 0. The cure of the notice itself stays with the minor after 12.0.0, and atlas's draft says what stays.
*Plant* the fourteenth's tip on the bare row at 390, which raises one an open, so the reader is shown to count.

**RU-474. Five lines of OWNER-READ are corrected, not two.** The orchestrator replaces them in place, each dated 24 December, before anything goes to him:
- `:652`, "the dock's glass no longer jumps when a dock in a row opens or folds" becomes: "when a dock in a row opens or folds its glass no longer jumps, but the icons that leave it still do, by 33 px in one frame at desktop width and 120 px at phone width". In the same line, "the current page's edge fades with its fill on tabs and menus" becomes "the current page's edge fades in and out on tabs and menus", since no reading shows the fill fading (RU-438).
- `:659` becomes: "**A dock in a row.** Its glass eases from the first frame, but the icons that leave it jump, by 33 px at desktop width and 120 px at phone width. Each open at phone width also raises one browser warning in both browsers, and on a copy of gregg's figure dock under Reduce Motion, with gregg's own code out, the glass jumps 44 px in Chrome at phone width. So this form goes; question 29 says what the dock does instead."
- `:660` becomes: "**In dark, the dials' selected segment.** On the warm page one side of its edge reads 2.9 to 1 against a hovered neighbour, under the 3 to 1 I ask, and the other side reads 4.4. I don't know the cause yet; it may be where a thin line lands between two pixels. I'm reading that before I change anything."
- `:667`, "Nothing beside a dock in its row moves" gains "in the form this build carried, which is now dropped (question 29)".
- Question 29 at `:692`, and questions 10, 12, 23, 24, 26 and 31, take this file's texts.
*Witness* RU-436's grep, widened to "jump", "is gone", "is fixed", "fades with its fill" and "because in dark", over OWNER-READ's part of 22 December and the drafts.

**RU-475. Four more plants are disposed of by name.**

| plant | ruling |
|---|---|
| `ru346-ghosts` | retired. RU-346 already said what follows if it doesn't bite: part (2) of the root's clause, a fitting run's root is its content and its 8 px ends, is printed "cannot fail on this build" with its reading, and isn't GREEN. Part (1), the root where the run sheds, stays GREEN: `ru346-window` bites it in both engines |
| `ru324-nomin` | retired. `ru324-nomin2` replaces it and bites in both engines, 12 and 14 px |
| `s14-arm` | retired. It puts back the pinned arm that S took out, and "nothing changes" is the reading that let the arm go (RU-407). The arm stays out; no line rests on this plant |
| `s4-cureqhover` | retired as a plant. At 5 % in dark it is the build's own form (RU-419); its light figure is printed |

**RU-476. The re-aim leg stands on +160 and +240 ms; the +90 ms take is dropped.** RU-348 asks that a press aimed again after the opening press still acts. At +160 and +240 ms it does, in both engines, and the control, a press where the pointer already was, clicks no capsule seat. At +90 ms the seat had moved on from the place read a frame before, so the press met a page seat. That take reads the travel, not the leg, and nobody aims at a seat still travelling 90 ms after opening the dock. The other half of the rule, that nothing hidden acts that early, is `dblpress`'s at +30, +90 and +160 ms. The +90 take is printed "does not read the leg" and leaves `reaim14.mjs`'s list. 0 lines.

**RU-477. The coverage read of the resize path is dropped, because its plant reads the same lines by what they do.** RU-422 wanted proof that `onWindowResize`'s resting branch and `readStale` run (`useDockBody.ts:1493-1512` at `2abc8c061`, `:1484-1506` when it was written). H3 built the two acts, a resize at rest while folded and while open, each followed by a travel. `ru422-nostale` takes `readStale`'s read out, and the travel then steps 130 px in its first frame, in both engines. A line whose removal shows can't have been skipped. The branch through a travel was read running in the thirteenth's coverage (RU-422's record). The two acts and their plant stay in the whole measure.

**RU-478. The seat-set's plant "the hold lifted at 0.05" is dropped: it can't bite.** By the judge's own spring, the leaving icons cross 0.1 at 74.3 ms and 0.05 at 78.0 ms (computed here, no browser). That is 3.7 ms, under half a Chromium row, and the clause allows two rows. The clause keeps two plants: `s13-route`, where the glass moves at 14 ms against icons at 80, RED for starting early; and RU-441's exchange clock slowed by a third, RED on the ceiling, which bounds a late start. The slowed clock also stands for the doubled one H didn't build. It must slow the dock's exchange in the plant's tree only, since the judge reads its ceiling from the tip's preset. 0 lines.

**RU-479. `pressprobe`'s six timeouts are its expected reading, and the lines `s13-guard` was laid for are placed.** In those six cells a mouse press stays down past the idle window, and the cell waits for a fold. A held press holds the dock, so none comes ("no fold in 9 s"), as on the thirteenth; RU-351 already said these cells can't fail. They are printed as "a held press holds the dock", not as timeouts, and there is nothing to cure. `s13-guard` puts back a guard that holds nothing on any path read, so it goes. Its four lines:

| line | what witnesses it |
|---|---|
| `menupress` | `rex-8ae5c93d2` (the race rule out) bites in both engines, 9 and 10 menus against 4: GREEN |
| `dblpress` | RU-448's stronger `s13-race`, or printed as unwitnessed |
| `expandpress` | printed, with RU-448's reason |
| `pressprobe`, its cells that fold the dock | no plant bites. Printed as unwitnessed, not GREEN, with the reading: the click lands exactly when the seat is under the pointer at the release |

**RU-480. The clean tree is laid in an empty directory and builds its own `dist/`.** `dev-warnings` reads the built package and `orphan-css-partial` reads `src/`. `cleantree14.sh` lays a ref over the last one and removes nothing, so the first read v11.3.1's `dist/` and the second v11.3.1's `search.css`. Both pass on the one tree, 11 of 11, so neither is a fault of the source. Leaving them as known failures would hide a real one. For the fifteenth, each ref that RU-446 or the units need is laid by `git archive` into its own empty directory, and `dist/` is built there before the units run. Nothing is excluded, and `.leftover` goes. The trees are banked and freed by the disk rules. *Gate* the ready list's units line, with both files passing on the tip's clean tree. *Plant* the old lay (the published `search.css` left in `src/`), on which `orphan-css-partial` must fail. Harness only.

**RU-481. WebKit 2336 is not owed.** RU-395's own witness names 2370 in its place, because 2336 isn't on this Mac. M1 has the reading: 66 of 66 cells drawn in 2370, and in 2311 the same 26 crashes as v11.3.1 and no other. The fifteenth reads 2287, 2311 and 2370, names them, and drops 2336 from the list of what was not read.

## verify-14, by name

| item | ruling |
|---|---|
| 1. the icons' jump, the Reduce Motion icon | RU-432, RU-434, RU-435, and RU-472 for the row under Reduce Motion; the "fixed" claims RU-436, RU-474 |
| 2. dials 2.89 against 4.40, the half-lit pixel, the wrong cause | RU-437, RU-470; the owner's line RU-474; the label RU-462 |
| 3. the clock's icon seat and current fills | RU-438 |
| 4. the atlas draft and the 7.08 px step | RU-434, RU-464 |
| 4. gregg's branch-in jump, the clause without a sign | RU-433, RU-434 |
| 5. `w-atlas-preset`, the one-glyph faces, 102 by 56 | RU-463 |
| 6. start loads | RU-463 |
| 6. the strips' labels | RU-462 |
| not run: WebKit for refutation 1 | RU-435 (A is read in WebKit; B leaves) |
| cap4 at 320 | RU-451 |
| the brown card; the two grey boxes; the cut tooltip; row184's crop | RU-439, RU-440, RU-462 |
| q24's box in a box | question 24, unchanged |
| checked and upheld; dropped on its second reading | stand |

## MEASURE-14's top line, item by item

| item | who meets it | ruling |
|---|---|---|
| 1 code lines | nobody sees it; every site loads it | RU-453, question 26 |
| 2 G-16 | the same | RU-453, question 26 |
| 3 names 80 | a site's use | RU-452: 79 |
| 4 the row, the loop error, the 7.08 px step | the owner would see the icons; the 7.08 is the reader's; the neighbour's move is question 29 | RU-432, RU-434, RU-435 |
| 5 gregg's 43.83 px and title | gregg's visitors under Reduce Motion | RU-433, RU-445 |
| 6 dials 2.89 | perhaps nobody; read first | RU-437, RU-470 |
| 6 Format in light not judged | the reader's | RU-440 |
| 7 WebKit's first row | printed; Chromium decides; his Safari look | RU-441 |
| 8 `xf-dark`, the press, `xf-rm` | compared with the thirteenth; read in the page; closed as printed | RU-442, RU-444, RU-443 |
| 9 G-14 | to be told apart | RU-446 |
| 10 units | the branch's layout; the clean tree's leftovers | RU-447, RU-480 |
| 11 plants | the harness | RU-448, RU-449, RU-475, RU-479 |
| 12 owed | the harness | RU-450, RU-476, RU-477 |
| 13 11.4.0 and R-21 | the merge | RU-455 |

## MEASURE-14's parts H, S and M

| reading | ruling |
|---|---|
| H1 flags, blur figure, sleep rule, build check, clean tree, names, comparator, loop reader | stand; the clean tree is laid by RU-480; the loop reader moves to RU-435's cells |
| H2 face14, probe14, g10t14, cost14 | stand; `cont14` RU-434, `seatset14` RU-441 and its unbuilt plants RU-478, the press variant RU-450, `edge14` RU-437 |
| H3 cells not built | RU-450 |
| H3 the re-aim leg; the resize path's coverage read | RU-476; RU-477 |
| H3 the pinned arm, the long press, the pill host | stand; RU-475 for their plants |
| H4 B's held layout, gregg's rails | closed with B (RU-432) |
| H4 the returning face, long press, capsule corner, `:1405`, toggle face, trigger legs, 2311, layout-measure, dark step, pinned arm | cured in S1 to S6 and GREEN; RU-468 |
| H4 G-10's frame, G-11's folds | no cure named; stand |
| H5 census | stands; `graspHeld` RU-452 |
| S1 | its returning face stays; its row sync goes (RU-432) |
| S2 to S7 | stand; S7's paragraph on the row goes (RU-432) |
| S's "not built": the halt, R-21 | RU-450, RU-455 |
| S's open readings | RU-432, RU-445, RU-437, RU-461, RU-452 |
| M1 lines GREEN | RU-468; the control clock is not among them (RU-438) |
| M1 `ringd`, the press variant, hard cell 3 | RU-450, RU-448 |
| M1 `pressprobe`'s timeouts; the units' leftovers | RU-479; RU-480 |
| M2 | RU-446, RU-447 |
| M3 | RU-448, RU-449, RU-475, RU-479 |
| M4 | the budget below |
| M5 strips and page | RU-436, RU-462 |
| M6 the pack | repacked from the fifteenth's build |
| M7 | RU-464 |
| M8 what was not read | RU-450, RU-447, RU-440; WebKit 2336 RU-481; his Safari look RU-465 |

## Inbound since RULINGS-13

ORCH-LINES-13: 1 and 5 stand; 2 is met (RU-452); 3, 4 and 6 stand, with the strips' second sending on the fifteenth's build. PLAN section 7: 1 to 3 and 5 to 9 are RU-459, RU-457 and RU-460; 4 is gaggle's draft, corrected by RU-469. The 11.4.1 rows are RU-456. The 11.5.0 rows (the Slider's label, the Select's height, the sheets) are not the dock's.

## The fifteenth pass's order

On `bl/dock/wi8` from its tip when the seat starts. Every run under `guarded`, one heavy run at a time, WebKit under `--exclusive webkit`, Chromium with the GPU flags. It is the last source pass before his answer on the size.

**H. The harness, no source.** Its readings decide S.4, S.5, S.8 and S.9, so all of H.3 is read before S starts.
1. RU-467's logs; RU-447's move out of `demo/`.
2. Readers: RU-434's clause, with its four plants and atlas's 7.08 px step GREEN; RU-441's plant, its ceiling unchanged; RU-444's in-page press; RU-437's two sides, four pixel positions and three scales; RU-438's seats, the dark fill leg with no pointer on the seat; RU-440's patch; RU-448's painted press; RU-462's label check; RU-463's old clause out; RU-473's notice count by act; RU-476's take, RU-479's printed lines and RU-475's plants out; RU-480's clean trees, each in an empty directory with its own `dist/`.
3. Readings on banked or built pages. Each ends in one line: a fault with its cause, or closed.
   - RU-435: A's icons, the README cell with its plant, gregg's dock on `m14/gpage`, atlas's rows in one plate with its notices beside the published tree's (RU-473), atlas's header with a seat arriving folded.
   - RU-472: the bare row and atlas's header under Reduce Motion, beside the published tree.
   - RU-469: gaggle's search bar on gaggle's own structure, and its shadow.
   - RU-437's edge; RU-438's legs.
   - RU-442, ten and ten, and RU-444, alternating with the thirteenth's build.
   - RU-446 against the published tree, by test and pooled.
   - RU-450's `pressglide` and `ringd`.
4. RU-448's pairing table, with RU-475's and RU-479's rows.

**S. Source, one commit each, each with its line count.**
1. Merge v11.4.0 (RU-455), then 11.4.1 or its four rows (RU-456).
2. B out (RU-432), with the README's sentence (RU-433).
3. `graspHeld` out of the exposed members (RU-452).
4. The mark's placement in `useSelectionIndicator.ts`, **only if** RU-437's reading fails, with its fit gate.
5. The control clock, **only** on a leg H finds missing (RU-438).
6. The inert seat, and the README's first example (RU-460).
7. RU-459's comment, two tokens and unit case; the cancel cell (RU-458).
8. The `#search` slot back in its smallest form, **only if** gaggle's cell fails without it (RU-469).
9. Only what else H.3 proves a fault of glass's.
10. The changelog as 12.0.0's.
11. The parts he names under question 26's B, one commit each, **only if** he has named them by then, before the changelog (RU-471).

**M. One whole measure** on that one build: every cell in both engines (WebKit 2287, with 2311 and 2370 where a cell names them; RU-481), the kept plants, G-11 on the GPU lane, G-14 against the published tree it merges, units on a clean tree, names, code lines and G-16 with v11.4.1's or v11.4.0's beside; the census at the sites' refs of the day; then the strips, the owner's page with this file's questions, the pack, and the drafts with the final figures. A verifier follows. Then the ready commit, or question 26.

## The ready list

*Ready* means the commit that land-1200's second part merges. RULINGS-13's ready list stands, on one build that contains master, 11.4.0 and 11.4.1 (or its rows), with these changes and no others:
- *The row* (replaces RU-384's line): RU-434's clause GREEN on the bare row, atlas's header with its lift (a seat arriving folded included), the README cell and gregg's dock with its branch out, glass and icons, both engines, 0 loop errors; the README cell's neighbours at 0 px, its plant reading 33. "A dock with a sibling moves nothing beside it" is printed RED on the bare row by 33.3 px, beside v11.3.1's, and stands on question 29 (M14-6). The bare row and atlas's header are GREEN by the same clause under Reduce Motion, the always-shown icon included, with the published tree printed beside (RU-472).
- *atlas's rows in one plate*: RU-434's clause and one shadow, both engines, in the form its letter asks for (C14-1); no more loop notices than the published tree at load and at the second row's first arrival, and 0 at every other act (RU-473).
- *gaggle's search bar*: RU-469's cell, without the slot or with it (R14-3, C14-4).
- *The first row*: Chromium's ceiling as it is, with the slowed plant; WebKit's line printed (RU-441).
- *judge13's path clause*: `p3-swap-xf-dark` no worse than the thirteenth's by RU-442's comparison; `p3-swap-xf-rm`'s landing printed (RU-443).
- *The press under Reduce Motion*: RU-444.
- *G-10, gregg's branch out*: the plate by RU-434 on the reduced clock; the title 0 px within 0.5 at 1440 and 390 (RU-445).
- *G-15's edge*: both sides of every segment at every pixel position, by RU-437's verdict, which also settles RU-419 for the segment (RU-470). Format in light by RU-440.
- *The control clock*: an icon seat's edge and a current fill among its legs (RU-438).
- *G-14*: no fault by RU-446's five and five, by test and pooled. *Units*: none that the published tree lacks, on a clean tree with its own `dist/`, `dev-warnings` and `orphan-css-partial` among those that pass (RU-447, RU-480).
- *Plants*: RU-448's, RU-475's and RU-479's tables, with each unwitnessed line named (the fitting run's root, `expandpress` and `pressprobe` among them); "Chromium decides" on RU-449's four.
- *The press in a glide* and `ringd`: RU-450. `w-pillgrow`, the switcher label and the CSS tour leave the list.
- *The phone*: 320 to 440 with two capsule buttons, as before; cap4 is printed (RU-451).
- *11.4.0 and 11.4.1*: their dock cells and tests (RU-455, RU-456); the switcher's cancel cell (RU-458).
- *Names* 79, under "fewer than 80" (RU-452); 80 only if the search slot comes back, and then with question 26.
- *Code lines and G-16*: his answer to question 26.

Before the 12.0.0 tag, not of the ready commit: his answers or their defaults, his look at the strips and in Safari (RU-465), daraksha's and the invitation's caps on the release build, the grep of each site at its current ref with RU-464's root shadows added, and the letters.

## The REMOVES list

RULINGS-6's to RULINGS-13's lists stand but for `ownAnimation.ts`, which stays (RU-455).

| what | names | code lines | reverts |
|---|---|---|---|
| B, the dock that opens over its row (`GlassDock.vue:422-468`), and the README's paragraph | 0 | −33 | `cb1fa0c0f`; of `8b19683b3`, the `body.sync("row")` line and its comment |
| `graspHeld` among the exposed members (`GlassDock.vue:736`) | −1 | −1 | none (published; 12.0.0) |
| `--dock-search-shrink-start`, `--dock-search-shrink-end` (`density.css:54-55`) | 0 | −2 | none (published; no code reads them) |
| `demo/__anim/`, moved to the harness | — | — | `eeda4cc64`'s placement |
| harness: RU-384's clause by size alone; the press read after the mouse-up; the reader that writes the pressed step; RU-448's retired plants; figure-tools' old face clause; RU-450's four dropped cells | — | — | none |

**Struck in the fold, so not built:** the hidden run at 320 px (R14-2), the segment mark on whole pixels and the stronger edge ink (R14-1), the row margins on the 34 and 94.4 ms bounds (M14-2, M14-3).

**Not removed:** the returning face of `8b19683b3`; `data-capsule`; `as`; `hoverIntent`; the switcher and `shape="pill"` (12.0.0's own lanes); any published cure of 11.0.2 to 11.4.1.

## The budget arithmetic

**Names.** 80 − 1 = **79**. Nothing here adds one, unless the search slot comes back (80, RU-469). Every name added since v11.1.0 keeps the site line RU-426's table cites; the README cell and the inert seat use none.

**Code lines** (`src/components/dock`, ORCH line 2's rule; the 11.4.x figures are my diff's estimate):

| | code |
|---|---|
| the fourteenth tip | 6,667 |
| B out; `graspHeld` out | −33; −1 → 6,633 |
| the two search tokens | −2 → 6,631 |
| 11.4.0's R-21 half | +2 to +4 |
| 11.4.1's rows and rest read | about +50 to +54 (measurement's counter; mine) |
| the inert seat | +1 to +2 |
| the control clock, only if a leg is missing | 0 to +2 |
| **the fifteenth tree, projected** | **6,684 to 6,693** |
| the search slot, only if gaggle's cell fails without it | +10 → 6,694 to 6,703 |

Low 6,631 + 2 + 50 + 1 + 0 = 6,684; high 6,631 + 4 + 54 + 2 + 2 = 6,693. Over v11.1.0's 4,741 by 1,943 to 1,952; under v11.3.1's 6,893 by 200 to 209; under 11.4.1's own dock, 6,943 to 6,947, by 254 to 259. The 320 px row's 0 to +3 is gone (R14-2). A cure for the dials' edge would sit outside the dock's count, in `useSelectionIndicator.ts`, and is printed on its own line. B's retirement gives back 33 lines, and 11.4.1's fixes take about 50. The second round adds none. If he names every part of question 26's B, about 90 more go (RU-471); "B" there is his choice, not the dock that opened over its row.

**G-16** (gzip 6): 113,023 B now, against 104,297 (8,726 over) and v11.3.1's 116,663 (3,640 under). B out is an estimated −150 to −300 B and 11.4.1's rows +200 to +450, so 112,900 to 113,200. Not a reading.

## The owner questions

Each has a default, and the work goes on with it. 19, 20, 27, 28, 32 and 33 stand as RULINGS-13 words them; 21 stays a notice. BM's choice 5 C stands with the third dark step on the dock's seats, and on the dials' segment it waits on RU-437 (RU-470). These are rewritten, and go to him with the fifteenth's strips; question 26 can go now.

10. **A firmer dock in dark.** The dock takes the third of five steps, because you found it a bit too transparent: 1.44 to 1 off the warm page where today's is 1.01. On a page with something behind it, it reads as smoked glass. On the plain warm page it reads closer to a brown card, and the second step reads more like glass there but fainter; the strip shows both. Default: the third step.

12. **The dock's search slot.** The new dock has already dropped it. Two of your sites use it: the wedding tracker, and gaggle, whose dock turns into a search bar as you asked on 4 December. I'm testing that gaggle's bar works as another face of the dock. If it does, you'll see no difference there. If it doesn't, the slot goes back in before the release. The tracker's live site keeps working either way, and its desk gets the steps for its next rebuild. Default: the slot stays out once gaggle's bar is proven.

23. **A hover beside the current page.** In light a hovered button stands about 1.1 from the current page's fill, and the current page also has a thin outline. In dark the two fills are the same and the outline alone tells them apart. On the dials' selected segment in dark, one side of that outline read 2.9 to 1 where I ask 3, and the other side 4.4. It may only be where a thin line lands between two pixels, so I'm reading that before I change anything. Default: 6.5 % in light and 5 % in dark.

24. **Icons at nine tenths in a rounded-square button.** 40 px buttons with 11.4.0's 6 px corner. The grid icon draws its own frame, so where it's current you see a box in a box. The ways out are an icon without a frame for that button, or no outline. Default: both stay.

26. **The dock's size.** The new dock is 6,667 lines of code against 4,741 in 11.1.0, the limit you set, and 6,893 in the 11.3.1 you have today. Taking out the form that opened over its row gives back 33 lines, and 11.4.1's fixes add about 50, so it'll land near 6,690. A page that uses it loads 113 KB, 8.7 KB over 11.1.0 and 3.6 KB under 11.3.1. I recommend D, which makes the dock you have today the limit, so the new one passes and can't grow past it. B and C are still yours to pick: B drops parts no app uses, about 90 lines, and C counts the few hundred lines your apps can delete, but neither closes the gap alone. Default: A, the release waits.

29. **A dock beside other things in its row.** I tried having the dock open over its row, and it isn't good enough: in the last build its icons jumped 33 px at desktop width and 120 px on a phone in one frame. So it goes, and the dock does what it does today: it takes its open width in the row, which moves what's beside it at once. None of your sites shows that, since atlas lifts its dock out of the row and gregg keeps the room for it, and the dock's guide now says how. Default: A, as today.

31. **The dock on a phone.** The strips show your row of pages at 320 to 440 px with two buttons in the capsule. They're drawn as a dock that keeps round ends, which a site gets by setting one corner token; one row shows the default 10 px corner. Default: 44 px buttons, the largest odd number of whole pages that fits, the glass as long as what it shows.

VEHICLES 7. **The round dock as an option.** Today these sites ask for round ends: gregg, gaggle's newer line, speedtest, Home Assistant, fourier, the invitation, parkway and atlas's dashboards. Since the redesign ships in 12.0.0, the option goes with it, and their docks go from round ends to the 10 px corner, with rounded-square buttons, unless a site sets one corner token to stay round. atlas's own docks already ask for the 10 px corner. That follows your order of 15 December, "pills not fully rounded". Default: removed.

## Asked of the orchestrator

1. Replace OWNER-READ's lines at `:652`, `:659`, `:660` and `:667`, and its questions, with RU-474's texts before anything is sent (RU-436).
2. Tell dock-names-1200 that `graspHeld` is taken (RU-452), and land-1200's second part that `ownAnimation.ts` stays (RU-455).
3. If H finds that gaggle's search bar needs the slot, change questions 12 and 26 (the size +10 lines, the names 80; RU-469). If 26 has already gone, tell him the new figures.
4. Once H.3 has read the dials' edge, replace question 23's last two sentences on it with the result (RU-437).
5. If he answers question 26 with B or C, pass on the parts he names (RU-471).
6. Confirm that D's bound, if he picks it, is 11.4.1's dock and not 11.3.1's; the projected tree is under both.

## The step-10 messages

Drafts for 12.0.0, not sent. A heading is the record's and is never sent; an italic line is an instruction to the step-10 seat. Figures from "my last test" are the fourteenth build's and are replaced by the fifteenth's. RU-464's two sentences on corners are read on the merged 12.0.0 build first. Removals that 12.0.0's other lanes make are added by land-1200's second part.

#### atlas

*Written from `be90b8da`; every line is re-read at atlas's ref of the day. The bullet on the plate of rows and the seat arriving folded take their figures from the fifteenth's two atlas cells (RU-435), and go only with them.*

Hi,

Here's what the dock redesign changes in the docks atlas mounts and what I found on your own layouts. It's part of glass 12.0.0, and it comes after 11.4.0, which brings the new corners for buttons, cards and hints.

- **Corners.** A dock now rests on the card's corner by default, open and folded, at any height: 10 px on 11.4.0's corners. Your docks already ask for `shape="rounded"` (`PlateDock.vue:441`, `PlateControls.vue:161`, `PlateReadingDock.vue:69`, `StickyScene.vue:211`, `EntityDetail.vue:988`, `Dock.vue:326` and `:368`, and the four in `DockPlate.vue`), so they take it as they are. Your recipes layer still sets each dock's corner from `--radius-dock` (`recipes/containers.css:45-47`), and that equals your `--radius-card` (both `--radius-surface`, `tokens/radius.css:28` and `:31`), so their corners don't change. In my last test the dock held its corner in every frame of a fold and an open; I'll read your docks with the counter-scaled corner in `recipes/containers.css:54-59` taken out and tell you whether it can go.
- **The dashboards.** 12.0.0 has no `shape="pill"` any more, and the dashboards ask for it on 18 docks in 13 files. None of them folds, so it's one attribute out of each: `HeroStage.vue:136`, `UpdateFrontMatter.vue:81`, `ReportBody.vue:239`, and under `svf/tool`, `ToolBody.vue:371`, `ChangesSection.vue:265` and `:301`, `ChecksSection.vue:234` and `:269`, `ToolDocks.vue:253`, `:280` and `:337`, `OverridesView.vue:159` and `:172`, `TableDock.vue:58`, `ChangeTable.vue:309`, `YearChart.vue:274`, `ToolMap.vue:789` and `YearDock.vue:166`. Your recipe sets the corner there too, but I haven't read those pages, so please look at one.
- **Buttons follow the dock's corner.** A button's corner is the dock's less its padding, never under the 6 px control corner, so with your 10 px docks and 4 px padding the buttons are 6 px: the value your `--dock-control-radius` and `--dock-layer-tab-radius` set (`recipes/containers.css:49-50`, and `DockPlate.vue:170`). They can go when you take the release. Selects and segmented controls set in a dock take the same corner.
- **The current button** carries a thin edge at 3:1 beside its fill, the form 11.3.1 gave the selected segment, so the current page reads without relying on colour. It fades in and out over 120 ms. A hover, a button whose menu is open and a switch whose icon shows its own state get none; a word button that switches on and off can pass `active` to carry it. Your recipe already takes the edge off a segmented control in a dock (`recipes/containers.css`, section 3), and that stays. Glass's edge would still show on PlateDock's Table button (`:467`) and on any seat with `aria-current`. Your own rule is that what sits in a dock draws no edge, so if you want none there either, `--dock-active-shadow: none` on `.glass-dock` in the same recipe takes it off everywhere. In dark that leaves a current button and a hovered one with the same fill, so your heavier stroke and 2 px rule would have to tell them apart.
- **Hovers** fade in over 120 ms instead of 200; in my last test they settled in 117 to 127 ms, and the current button's edge faded in and out over 117 to 123 ms on a tab and on a select trigger.
- **How long a dock waits.** A dock a hover opened, like PlateDock outside a panel, folds 2.4 s after the pointer and focus leave it. A dock opened by a press, mounted open, or opened by your own `expand()` (`PlateDock.vue:139`, `useDockCollapse.ts:110`) keeps 6 s, and 3 s for the controls preset. In my last test those were 2.41 s, 6.0 s and 3.0 s, in both browsers I test.
- **Your figure headers as production has them.** In my last test nothing beside the dock moved in any frame at 1440 and at 390, light and dark, opened by hover or by a press and closed by a press outside, a pick or Escape, in both browsers I test. Please keep the lift that takes the open dock out of its row (`ChartFrame.css:473-510`, with `PlateDock.vue:641` and `StoryCard.vue:391`): a dock laid in a row still takes its open width there, as it does today, and your lift is what keeps the title and the legend still. I tried having glass do the lifting and dropped it, because the icons jumped as the dock opened. The dock's guide now describes your way as the one to use.
- **`data-morphing` means a little more now.** It stays the signal to key on, with one empty value for every travel: a fold, an open, and also a change of the dock's buttons. The separate `"resize"` value you were expecting isn't coming. So a folded figure dock whose Table button arrives with the data now matches your lift for as long as the glass glides. I'm reading that on a copy of your header and will tell you if a rule needs to change.
- **Your home rail as it folds and as its rows change.** The dock carries its own glass through a fold and through a change of its buttons, the resize morph your `useRailResize.ts` header waits for. In my last test, on the home rail at 900 and 1024 px, and on an open rail taking and losing a row, the glass moved the same with your code in or out. So please delete all four in one commit with the bump: the width ride (`Dock.css:77-83`), the inset ride (`:46-49`), the home rail's ride (`:91-100`), and `useRailResize` with its rules (`:184-211`). Your `Dock.home.browser.spec.ts` "rail morph" cases are the check. Reading `--dock-expand-t` for paint stays fine; the size, scale, place and margin of the dock's own box and regions should be the dock's alone.
- **Your plate of rows** (`DockPlate.vue`). Each piece of glass now draws its own shadow and rims, and your rule on the root (`:177-180`) would draw them a second time on every page but the home. Please take that `box-shadow` out and set `--shadow-dock-override: var(--dock-paper-shadow)` on the same dock instead. The dock also glides a change of its own height now, which `DockPlate.vue:15` says it didn't at 11.3.1. With your spring on the second row running as well, the glass may trail your content. I'm reading it with your spring in and out, on a desk and on a phone, and will tell you whether the spring can go.
- **Shadows.** Every dock keeps its one shadow. A dock that sits in the page is flattened by `--shadow-dock-override: 0 0 0 transparent` on it, as your sheet dock does (`EntityDetail.vue:1895`); `none` would drop the dock's rims too. Your sentinel can set or clear it on a stuck dock. `data-glass="opaque"` on `<html>` turns the dock solid with every other surface.
- **The ends.** In a horizontal dock the padding at each end follows the padding at the sides: 8 px where the ends had 12. The cockpit preset your figure docks use goes from 6 px at each end to its 4 px sides. Wherever you set the inline padding yourself, your value stays.
- **On a touch tablet.** A dock with nothing in `#collapsed` rests open on a device that can't hover. Your home rail is that kind of dock from 768 to 1023 px; one `collapse()` once the rail binds rests it folded as today.
- **Button fills.** Hovered and current buttons are light steps of the dock's own text colour: 6.5 % on hover in light and 5 % in dark; the current button a little stronger in light and a hover's fill in dark, so every current word reads at AA's 4.5 to 1 on a warm dark page, pressed or not, where today's step left a few at 4.3 (in my last test 4.8 at rest and 4.6 pressed, the lowest, with the glass's blur). In dark its thin edge is what tells it from a hovered button. A press adds 2 %, more under Reduce Motion, where a press doesn't shrink the button. If you set `--dock-control-hover-bg` or `--dock-control-active-bg`, please set them on the dock itself, as `DockPlate.vue` does with its 7 %.
- **Icons.** An icon you haven't sized fills nine tenths of its button, about 40 px in your 2.75rem buttons. A size of your own stays, so PlateDock's More handle keeps its 18 px.
- **Your dials.** A dock trigger's word is drawn at full ink, so the colour in `PlateDial.vue:172-176` can go. Your own well and edge on the dials stay the way to draw them. `--scale-press-dock: 1` stays your opt-out from the press's squish.
- **Focus.** A figure dock you opened by keyboard, which then folded under a still pointer, opens again when the pointer moves inside it.
- **The controls preset** folds once it holds two or more controls. Folded it's a 52 px square, 16 px in from its corner.
- **Not in this release:** the paper option (your interim rule stays right), the scroll fold (your own scroll rule stays), and most of your dock rows of 21 December: rows in one plate as a form of glass's own, a focus moving the Tab stop, the run's toolbar named, the notice for a dock seated in another's run, and Safari's press between seats. So please keep `useRowStops`, and expect an error reporter to log that ResizeObserver notice up to twice a page load, as on 11.3.1. One of them is in: a button you make inert now leaves the arrow keys' path.
- **Search.** The dock's search helper and its `#search` slot are deleted in the redesign. atlas calls neither.
- **The search bar and the control bar.** In glass, the order's "the search bar and control bar should be better" reaches the docks they're built from, through the changes above: the corners, a segmented control seated in a dock with its edge, the hover clock and the waits. The Command field took the 6 px control corner in 11.4.0. How the bar folds and what it holds stay yours; tell me if it needs a part glass doesn't have.
- **The theme toggle.** Your rail and phone bar now mount your own `DockThemePicker`, so glass's new toggle face doesn't reach them; nothing to change.

Thanks,
Mike

#### fourier

Hi,

Here's what the dock redesign, part of glass 12.0.0, lets fourier delete, what to keep, and how the docks will look.

- The scroll fold comes in a later release, so please keep folding the app dock on scroll in your own code for now.
- The three lines that set `--dock-trigger-min-height: var(--dock-control-size)` can go: `AppDock.vue:820` (`:817` on `f62g`), `StageDock.vue:130` and `AnimationControls.vue:540`. A trigger in a dock is at least one button square, so your trigger-width check should pass at 390.
- The `keepOpen()` and `release()` calls around your menus can go, in `AppDock.vue`, `UserSlugBar.vue` and `AnimationControls.vue`, with the `keep-dock-open` on your three Popovers. A menu, popover, dialog or sheet opened from a dock button holds the dock on its own.
- `StageDock.vue` can give way to the controls preset: one `ControlsDock` with `corner="top-end"` and `within="parent"`, passing `expand-on="press"` through, with the folded icon in `#collapsed` and Edit contour in `#persistent-end`. Its `fold` prop, the counted hold and the collapse after an outside press (lines 45 to 76) go. `EditorControlsDock` never folds, so it's best left a `GlassDock`.
- The `ScrollProgressRim` you teleport into the app dock can sit in the dock's `#rim` slot and follow the glass's outline in every frame.
- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your app dock asks for it (`AppDock.vue:610`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it. `AnimationControls.vue:395`'s `shape="card"` dock never folds (`:collapse="false"`, `:396`), so only its open corner changes.
- **The current button** carries a thin edge at 3:1 beside its fill, and hovers fade in over 120 ms. Your theme seat sets `aria-pressed` as an attribute rather than `active` (`DarkModeToggle.vue:36-46`), so it gets no edge, and neither does a button whose menu is open; in my last test both stayed bare in both browsers I test.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened, or one your `expand()` calls open (`AppDock.vue:531`, `:578`), keeps 6 s.
- When the app dock's buttons change, its glass glides to its new width, and a fold or an open ends without a small step back. A row that just fits no longer scrolls, so your theme press moves the row 0 px at each width where it used to.
- On a phone the app dock's row keeps scrolling as today; the new carousel is for a row of buttons of one size with no divider in it.
- **The look.** In dark the glass is firmer (1.44 to 1 off a warm dark page instead of 1.01, the page still showing through) and blurs 11.2 px where light blurs 16. Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark; the current one is a little stronger in light and takes a hover's fill in dark, so its words read at AA's 4.5 to 1, and its edge tells it from a hovered one. In the animation and editor docks an unsized icon fills nine tenths of its button; the stage dock's icons are half their button once it's the controls preset; the app dock keeps your 24 px.
- **The theme toggle.** Your theme seat is your own `DarkModeToggle.vue`, a `DockControl` that draws your morph, so glass's new toggle face doesn't reach it; nothing changes there.
- **Not in this release:** the overflow button you asked for (please keep your own measure), and a ceiling for menus over a live stage.

Thanks,
Mike

#### Home Assistant

*Only if the owner takes the mark's right-to-left branch out (question 26's B), add: "**Right-to-left languages.** The current-page mark's right-to-left branch goes. Your dock takes its direction from each user's language, so please set `dir="ltr"` on `nav.shell-nav` in `shell_dock.ts`'s render, one line."*

Hi,

Several changes in the dock redesign touch the Home Assistant dock, a few of your lines can go, and one thing you asked for isn't in it. It's part of glass 12.0.0.

- **Your dock's shape.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Yours asks for it (`shell_dock.ts:303` on `design/real-card`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **The current tab** carries a thin edge at 3:1 beside its fill, so it reads without relying on colour; a hover has none, and the edge and a hover each fade over 120 ms. `--dock-active-shadow: none` on `.shell-dock` takes the edge off.
- **The selected fill around a short word.** The fill now takes the tab's exact width rather than whole pixels. In my last test, read by the boxes of the icon and the word, it sat within half a pixel on every tab (Rooms and Media included, where the last build left 1.1 and 0.6 px), also with the dock scaled, with the current tab held pressed and with the dock blooming in, in both browsers I test. Read on the ink, the rest is the space inside your icon's drawing and the word's spacing.
- **Icons and words.** Your worded tabs keep the 4 px between icon and word. A tab sizes its direct `svg` at one and a half times the word; your kit's unlayered icon base in `tiles/css/marks.css` still wins unless `.shell-dock .dock-tab-button > .glyph` takes `1.5em`.
- **The icon buttons.** Your rules in `tiles/css/tabs.css` read `--dock-icon-glyph`, nine tenths of the button in the redesign, so those icons grow from 20 px to about 36 in a 40 px button. `--dock-icon-glyph-ratio: 0.5` on `.shell-dock` keeps today's size.
- **The capsule** with your faces and gear parts from the dock as it opens and merges back as it folds, hidden while folded. It moves as two plates with nothing scaled, and each plate now draws its own shadow instead of one shadow around the whole dock: in my last test, inside a shadow root like yours, no pale strip showed beside the glass at any phone width. If you draw a shadow on `.glass-dock` yourself, please move it to `--shadow-dock-override` on the dock. On a tablet, a tap on a capsule button just after a long press opened the dock lands on that button, as it has since 11.2.1; the last build lost that, and in my last test it held again in both browsers I test. People holding the fold while its sheet is open keeps working.
- **Inside your shadow root**, focus on a capsule button goes to the folded face as the dock folds, and a press on a dock button inside the shadow root folds nothing.
- **On a phone** your row needs nothing: under 600 px the five page tabs stand whole (`shell_dock.ts:14-17`). If a row of tabs of one size ever scrolls, it shows whole tabs only, an odd number, the current one in the middle, flush at either end. In my last test, on a copy of your dock, the dock's box at 390 px matched 11.2.2's, and at 1000 px and wider it was its tabs and 8 px ends, 19 to 53 px narrower than 11.2.2's, which widens the current tab; `dock_fit.ts` should need no change.
- **Your worded row from 1104 to 1216 px** keeps scrolling as today, with the word at its edge cut. Your glyph dock below 1232 px stays the way out.
- **Tab height.** On a desktop, worded tabs grow to the button height, 40 px, where they measure 38 today.
- **Lines that can go:** `--dock-open-pitches` and `--dock-open-seat` in `tiles/css/tabs.css`, the trigger rule in `styles/scale.css`, `--dock-search-field-gap` in the same file (`:155`; only the dock's deleted search read it), and the `data-dock-glyph` attribute in `tiles/dock_parts.ts`.
- **Your `@source` list.** The redesign removes or renames some of the dock's dist chunks; I'll send the list from the release's own build against the one you pin.
- **Folding.** Your dock keeps a hold on glass's fold for as long as it's mounted and folds itself (`tiles/dock_fold.ts`), so glass's new waits don't reach it. Your `IDLE = 6000` (`dock_fold.ts:76-79`) copies glass's old single wait; glass now waits 2.4 s after a hover and 6 s otherwise, if you'd like the house to match. Folding only on scroll and idle isn't in this release.
- **Still to come:** an avatar stack for the faces, the overflow menu, and one base size in px, which I plan for 12.0.0 as well.

In dark the glass is firmer, so the dock stands off a busy page more and still shows it through, and it blurs 11.2 px against 16. In dark the current tab takes a hovered tab's fill, so its word reads at AA's 4.5 to 1, and its thin edge tells the two apart.

Thanks,
Mike

#### speedtest

Hi,

Not much changes for speedtest in the dock redesign, part of glass 12.0.0, but a few things are worth a look in both themes.

- **From 11.0.1.** Moving also brings the docks of 11.0.2 to 11.4. Yours never fold, so the main change is that in dark a hovered, pressed or selected button is drawn lighter than the glass.
- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your app dock asks for it (`Dock.vue:259`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **The fills.** Hovered, current and pressed fills are steps of the dock's text colour (6.5 % on hover in light and 5 % in dark; the current one a little stronger in light and a hover's fill in dark, so its words read at AA's 4.5 to 1), and the current button also carries a thin edge at 3:1; your settings button gets none while its menu is open. Hovers fade in over 120 ms. Inside a dock glass no longer reads `--dock-control-safe-inset`, so `design/tokens.css:996` and `SurveyResultDock.vue:244` can go.
- **Icons.** Back, Stop and Retake fill nine tenths of their button, nearly twice today's size. `--dock-icon-glyph-ratio: 0.5` on `.dock-signature .glass-dock` keeps today's sizes. A tab sizes its direct `svg` at one and a half times the word, so your `.dock-glyph` rule can go from the tabs.
- **The plate.** `design/register.css` sets the glass's veil itself, so yours keeps `--material-bg-dock`; I'll read whether the dark blur's drop to 11.2 px reaches it on your composition.
- **The theme toggle** in your settings panel gets a warm sun and a cool crescent; `--toggle-tone` on an ancestor sets one colour for both.

`--dock-scale` keeps working. `DockBackgroundToggle` is deleted, which you'd already dropped.

Thanks,
Mike

#### gregg

Hi,

A few deletions open up in gregg with the dock redesign, part of glass 12.0.0, and three things you asked for didn't make it.

- **Reduce Motion.** Under Reduce Motion the dock's glass now eases to its new width on the dock's own short clock while the two faces cross-fade in place, which is what your reduce branch in `dockFold.ts` does. With both running, the title beside the dock moved about 14 px at desktop width and 4 px at 390 in my last test, and the glass itself went the wrong way and jumped back. Your comment at `dockFold.ts:32-37` says to delete the branch once glass keeps the fade and the ease, so please delete `onFlip`'s reduce half (`dockFold.ts:334-420`) in the commit that takes the release. If it stays, 12.0.0 will look worse there than 11.3.1 does.
- **A dock in its row.** Please keep the room your grid holds for the open dock (`--dock-seat` in `Figure.vue`, measured by `readSeat`). A dock beside other things still takes its open width in the row, and that room is what keeps your title still as it opens. In my last test, with your reduce branch out, the title moved 0 px at 1440 and at 390, in both browsers I test.
- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your three docks ask for it (`PageDock.vue:540`, `Figure.vue:1297`, `HeroPlate.vue:1217`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **The gliding mark stays**, painted in the dock's current fill, and the current button carries a thin edge at 3:1 beside it. Hovers fade in over 120 ms.
- **The fills.** You set `--dock-fg-on-aurora` on `.glass-dock`, so hovered, current and pressed fills follow your ink: 6.5 % on hover in light and 5 % in dark, and the current one a little stronger in light and a hover's fill in dark, so its words read at AA's 4.5 to 1, with its edge telling it from a hover. Your own current fill (`style.css:513-523`, 9 % in light and 24 % in dark) still wins over glass's while it's there, so that dark step doesn't reach your docks yet. Its comment says to delete it once the library's active fill steps off the plate in both schemes, which it now does, so it can go with the bump. Words in a dock stay at full ink whether or not their button is current; that's my answer to your note about the muted labels.
- **The touch reset.** Could you remove the `(hover: none)` rule in `style.css` that clears a hovered dock button's background? Under a finger a pressed button also counts as hovered, so while it stays gregg's buttons show no press on touch.
- **PageDock's row.** A `role="group"` child of the row is a frame whose buttons are the snap targets, so your `scroll-snap-align` rules can go, and `--dock-open-seat: max-content` no longer does anything.
- **Tabs** grow to the button height, 40 px on desktop and 44 on touch, and a worded tab with an icon is 4 px wider.
- **Icons.** An unsized icon fills nine tenths of its button, including the theme's sun and moon through `.page-dock__glyph`.
- **The ends.** With your 4 px block and 6 px inline padding, the ends rest at 6 px. Set the inline padding to 4 px if you want the ends to match the sides.
- **The folded face** is as wide as its words and never narrower than it is tall, so in `style.css:1097-1108` the `aspect-ratio` and `inline-size` lines can go.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened keeps 6 s.
- **Not built:** a compact density option (`--dock-padding-block: 0.25rem` on a dock gives it), trailing always-shown buttons that give way on a narrow screen, and a dock that doesn't fold on a press outside it.

Thanks,
Mike

#### value.js

Hi,

Nine notes for value.js on the dock redesign, part of glass 12.0.0: colour, corners, the width jumps from your four-site study, folding, the crossfade in your top dock, the glass, the overflow menu, tooltips and bytes.

- **Colour.** Inside a dock, hovered, current and pressed fills follow your `--dock-fg-on-aurora`: 6.5 % on hover in light and 5 % in dark, the current one a little stronger in light and a hover's fill in dark so its words read at AA's 4.5 to 1, 2 % for a press and a stronger step under Reduce Motion. The current button also carries a thin edge at 3:1, which in dark is what tells it from a hovered one, and a hover and the edge each fade over 120 ms. A `DockControl` outside any dock keeps today's fills.
- **Corners.** A dock now rests on the card's corner, and `shape="pill"` is gone in 12.0.0. Its buttons follow that corner as rounded squares; your view select (`DockViewSelect`) becomes a rounded rectangle on the same corner. Docks with the default padding get 8 px shorter along their row.
- **The width jumps.** When a dock's buttons change, its glass glides to the new width at all four sites. A dock that floats over the page changes nothing in the layout while it glides. Your top dock, centred alone in its band, keeps growing on both sides: in my last test a copy of it folded 78 px a side with nothing beside it moving. A dock that sits beside other things in a row still pushes them as it opens; to keep them still, position the dock absolutely in a holder the size of its folded box, against the edge it grows from.
- **Folding.** Your top dock mounts open on a desk (`Dock.vue:303`) and keeps 6 s after mount, as now; a dock a hover opened folds 2.4 s after the pointer leaves.
- **The crossfade in your top dock.** Inside a dock, `DockCrossfade` no longer reserves or measures. The `reserve="inline"` and `:key="kept"` in `ActionBarLayer.vue` can both go.
- **The glass in dark** is firmer, about 43 % card colour where 11.1.0's is 18 %, and blurs 11.2 px against 16. `--glass-level-dock: 0.1` beside the `--glass-level: 0.1` in your more-contrast block keeps your docks there.
- **The overflow menu** isn't in this release, so the priority measure in `ActionBarLayer.vue` stays.
- **Tooltips.** The tooltip work comes later, so fourier's workaround and keyframes' `useDockTip` stay.
- **First-load size.** In my last test our page of the dock parts you use and their menus loaded 113,023 bytes compressed: 8,726 more than on 11.1.0 and 3,640 fewer than on 11.3.0 and 11.3.1. A packed build of that test is ready (`glass-ui-dock14.tgz`) if you'd like to run it on daraksha's heaviest page, each route against its cap (125 KB, and 130 for Scripture) and the total against 490 KB; I'll send the release build's figure when it ships.

Thanks,
Mike

#### daraksha (through value.js)

*If the owner takes question 26's crossfade row (RU-424), add to the `DockOutlet` bullet: "Keep any `DockCrossfade` or `DockLayerGroup` in the dock itself rather than in an outlet: through `DockOutlet` it would swap its faces in one frame."*

Hi,

Could you pass these along to daraksha?

- **From 11.1.4.** The dock redesign is part of glass 12.0.0. Moving to it also brings the docks of 11.2 to 11.4, whose notes cover them; the redesign keeps the gliding mark, the progress rim and the folded face of always-shown buttons.
- **Corners.** A dock now rests on the card's corner by default, open and folded. daraksha's site dock asks for no shape, so its round ends become the 10 px corner 11.4.0 brought, and its buttons follow as rounded squares. The round option is gone in 12.0.0; `--radius-dock: 999px` on the dock keeps round ends.
- **The theme button, and question 6 of my earlier letter.** There's now a third route beside your own split and the corner dock: `#capsule`, a slot whose buttons part from the dock's end as it opens and merge back as it folds. A capsule is hidden while the dock is folded, where daraksha's theme button shows at rest. If that suits you, `#capsule` could replace your own button, the neck and `follow()` now; if not, keep your split for now. I plan a joined button of glass's own for 12.0.0 too, and I'll write once it's in.
- **The current button** carries a thin edge at 3:1 beside its fill, and hovers fade in over 120 ms. Your `.pages` ring (`SiteDock.vue:520-530`) sets the same token, so it replaces glass's edge on the pages; keep it, or drop it for glass's 1 px edge. `HeadDock.vue:199` keeps the reader's dock bare. A dock a hover opened folds 2.4 s after the pointer leaves.
- **Width and frames.** When the site dock's buttons change, its glass glides (298 to 348 px today), and an insertion elsewhere on the page no longer restyles the dock.
- **The ends.** Your site dock's sides are 6 px, so on a desk its ends go from 12 to 6 px; `--dock-padding-inline: 0.75rem` on the desk dock keeps today's ends if the Portraits' wide control needs the room.
- **Glyphs.** Your icons sit in `.seat`, so `--site-glyph-fill` still sizes them. Until the controls dock moves to the preset, `.seat-glyph` reads `--dock-icon-glyph`, nine tenths of the button where 11.1.4's is half.
- The two `--glass-veil-dock: var(--glass-veil-base)` lines in `SiteDock.vue` and `ControlsSeat.vue` equal the default and can go. Adding `--glass-level: var(--glass-level-dock)` beside the neck's `--glass-veil-tier` keeps the neck reading with the two plates in dark.
- The controls dock can become the controls preset (`dockHold.ts` can go), and the reader's Focus, Verses and Page can be one `SegmentedTabs`.
- The `Teleport`s that put page buttons into the site dock (`NameDock.vue:93`, `ColourPage.vue:235`, `MotionPage.vue:154` and `:164`) can become `DockOutlet`. It names the dock by its `id` in `to` and the part in `region`, so the dock's parts need no ids of their own and appear when an outlet asks for them, and it gives its buttons the dock's context, which a `Teleport` doesn't carry.
- On daraksha's near-black ground the firmer glass stands 1.08 to 1 off the page (today's 1.02); in light 1.31 (today's 1.21). On the site dock, in dark, the current button takes a hovered button's fill, so its word reads at AA's 4.5 to 1, and its edge (your ring on the pages) tells the two apart; the reader's dock keeps its own fill (`HeadDock.vue:197`).
- **Size.** On my last test page the dock is 8,726 bytes over 11.1.0's and 3,640 under 11.3.0's. Before the release I'll build daraksha's heaviest page on it with the deletions it allows and read each route against its cap, or tell you if the site has to stay on 11.1.4 for now.

Thanks,
Mike

#### slides

Hi,

There's one visual change for slides in the dock redesign, part of glass 12.0.0, and a few smaller ones. slides is on 10.1, so the move also brings the changes of 11.0 to 11.4, which their notes cover.

In dark the dock's glass is firmer, about 43 % card colour where 11.1.0's is 18 %, and hides more of the slide while still showing it through; it blurs 11.2 px against 16. That includes the deck dock on a dark slide in a light deck. Light takes one more step of ink, which reaches the frosted plate `decks/parkway-lab/theme.css` gives a light deck dock.

The dock now rests on the card's corner rather than round ends, and its buttons follow that corner as rounded squares. Button fills are steps of the dock's own text colour (6.5 % on hover in light and 5 % in dark; the current one a little stronger in light and a hover's fill in dark), and the current button carries a thin edge as well, which in dark is what tells it from a hovered one; the settings button gets none while its menu is open. The theme toggle gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour for both. Icons are nine tenths of each button: about 32 px in your 2.25rem buttons on a desktop, and on a phone your 23 px rule in `DeckView.vue` still sets them.

Would you mind opening a deck in dark mode once the release is out? A quick look would settle it.

Thanks,
Mike

#### keyframes

Hi,

Here's what the dock redesign, part of glass 12.0.0, changes for keyframes.

- The dock no longer exposes `graspHeld`. One of your tests reads it (`test/demo/app/dock-context-slot-resolution.test.ts`). Please delete its two assertions, lines 120 and 125, and the clause about `graspHeld` in the comment at 114 to 116. The `isHeld` assertion under each one stays, and `seen.held` above still covers the grasp.
- **Play under the pointer.** In my last test Play moved 0 px as the transport opened and folded. Your transport sits alone in its row, so it keeps growing on both sides as today (97 px a side on my copy), and nothing beside it moves. ChromeDock, centred in its fixed bar, keeps growing on both sides too.
- **On a phone** the transport rests open, since it has nothing in `#collapsed`, so a tap on Play plays.
- The `keepOpen()` and `release()` calls around the scene and channel Selects can go, and MbabbMenu's hold can shrink to the moment between its menu closing and a dialog opening. The RibbonBar stays a `GlassDock` with `:collapse="false"`.
- **Corners.** A dock now rests on the card's corner by default, and its buttons follow it as rounded squares; the scene select becomes a rounded rectangle on the same corner. Your critical CSS sets `--radius-card: 1rem` outside any layer (`scripts/build/vite/critical-css.ts:47`), so your docks keep 16 px, and their buttons 8 px, until that line goes.
- **The look.** In dark the glass is firmer and blurs 11.2 px against 16. Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms; the current button carries a thin edge beside its fill, and in dark, where its fill is a hovered button's, the edge tells them apart. The docks are 8 px shorter along their row. The Apply CSS tab grows to 40 px on desktop and 44 on touch.
- **Folding.** ChromeDock, opened by a hover, folds 2.4 s after the pointer leaves; a dock opened by a press or by your `expand()` calls (`ChromeDock.vue:387`, `:403`, `:421`; `TransportDock.vue:311`) keeps 6 s.
- When ChromeDock's buttons change, its glass glides, and a fold or an open ends without a step back.
- **Focus.** A dock you opened by keyboard that folded under a still pointer opens again when the pointer moves inside it.
- ChromeDock's unsized icons and the scene list's icons grow to nearly twice today's size; TransportDock's Play and the RibbonBar's icons keep their size classes.
- The theme toggle in ChromeDock gets a warm sun and a cool crescent, at a step that reads against the dock's glass; nothing to change on your side.
- /cube's open dock at 390 still waits on the button that splits off, which I plan for 12.0.0 too; I'll write once it's in. ChromeDock's row has dividers and a worded trigger, so on a phone it keeps scrolling as today. Please keep `useDockTip` until the tooltip work.

Thanks,
Mike

#### gaggle, the report and site line (`site-r-w6`)

*The search bullet is sent only once RU-469's cell holds, with that cell's own steps. If the slot comes back instead, the bullet becomes one sentence: "The `#search` slot stays, so your search bar needs no change."*

Hi,

A few changes reach gaggle's report and site docks in the dock redesign, part of glass 12.0.0, and a few of your lines can go or need a look. I'm writing about the line on glass 11.2.2; tell me if another line takes the release first.

- **Corners.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Your three docks ask for it (`shell/Dock.vue:127`, `report/page/PageDock.vue:172`, `report/page/dock/DockMain.vue:124`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **Your report docks' own fills.** `report/styles/dock.css:38-40` sets `--dock-control-active-bg: var(--plate-press)` on the dock itself, and `report/page/ViewBar.vue:82` sets `var(--paper)`, so those docks keep your current fills. Glass's fainter dark step for the current button, and its AA reading, don't reach them: keep your lines and check the current word's contrast in dark on your side, or delete them to take glass's step.
- **The crossfade in the report dock.** Inside a dock `DockCrossfade` no longer reserves or measures, so the `reserve="inline"` on your faces (`DockMain.vue:146`) can go.
- **Your capsule** (`DockMain.vue:169`) still parts from the dock as it opens and merges back as it folds. A second press just after the press that opened the dock no longer lands on a capsule button that hasn't appeared yet (none of 24 in my last test, in both browsers I test). A tap on a capsule button just after a long press opened the dock still lands on that button, as since 11.2.1.
- **Your shadow.** Each of the dock's two plates now draws its own shadow. You draw yours on the root (`report/styles/dock.css:101-113`), which would be a second one around the whole pair, and in my last test on another site that form brought a pale strip of page back beside the glass. Please move both values to `--shadow-dock-override` on `.r-dock-seat .r-dock.glass-dock`: `var(--elev)`, and in light the folded dock's ring and deeper shadow. `rw13dock.test.ts:86-87` checks the rule on the root, so it changes too.
- **Your hand-over between the two faces.** The rules that time the faces on `--dock-morph-t` (`report/styles/dock.css:60-87`) do nothing any more, because glass now writes each face's opacity itself, and they can go with the test that reads them (`rw13d.test.ts:33-34`). Please look at one opening: your rule was that no two dates stand at once, and glass's cross-fade is its own.
- **The fills.** Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms; where you don't set your own, the current one is a little stronger in light and a hover's fill in dark, with a thin edge beside it that tells the two apart.
- Every tab grows to the button height, 40 px on desktop and 44 on touch.
- **Folding.** Your site dock mounts open and keeps 6 s after mount, as do the docks your `expand()` calls open; a dock a hover opened folds 2.4 s after the pointer leaves. The hold `shell/Dock.vue` takes while a dock menu is open can go; the top-of-page and Find holds are yours and stay.
- **The theme.** Glass's toggle in the site dock (`shell/Dock.vue:222`) gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour if you'd rather. The report dock's theme is your own button wearing glass's class (`ThemeButton.vue:17`). The toggle's new colours apply only to glass's own toggle, so your Lucide sun and moon keep their ink, and the class still sizes them as it does today.
- In dark the glass is firmer and blurs 11.2 px.
- **Your search.** The dock's `#search` slot is gone, and your report dock fills it (`report/page/dock/DockMain.vue:159`, fed from `report/page/PageDock.vue:165`), so without a change the search bar would vanish from the dock. This one is a small rewrite, not one line. I've built it on a copy of your dock:
  - `DockSearch.vue` becomes one more face of the `DockCrossfade` your dock already has (`DockMain.vue:146`), and the crossfade carries the change both ways.
  - That crossfade sits inside the wrapper you fade out and make inert while the search is up (`:145`), so `:inert`, `:aria-hidden` and the two `fadeRun` calls (`PageDock.vue:82`, `:92`) come off it, or the bar would be invisible and take no focus. The slot's own `Transition` goes too.
  - Your capsule button that turns into a close, the page's hold on the dock and Escape stay as they are.
  - The slot's rules (`report/styles/dock.css:306-326`) move to that face, and five test lines change: `rw10dock.test.ts:111`, `:120` and `:123`, and `rw13dock.test.ts:94-95`.

Thanks,
Mike

#### gaggle, the dashboard line (`tranche-c`)

Hi,

If the dashboard line on glass 11.0.0 takes the dock redesign, part of glass 12.0.0, here's what changes for it, and one line can go.

- **From 11.0.0.** Moving also brings the docks of 11.1 to 11.4, whose notes cover them.
- **Corners.** A dock now rests on a 10 px corner by default, and `--radius-dock` is what sets it. Your dashboard dock already sets `--radius-dock: 28px` (`App.vue:172`), so it keeps its 28 px, and its buttons follow it across the dock's padding at 20 px. `--dock-cap-cut: var(--radius-dock)` (`:175`) does nothing any more, since a scrolled end is no longer cut, and can go.
- **The fills.** Hovered buttons are 6.5 % of the dock's text colour in light and 5 % in dark and fade in over 120 ms, and the current one carries a thin edge beside its fill. Your dock sets its own current fill (`App.vue:169`, `var(--dock-active)`), so glass's fainter dark step for it, and its AA reading, don't reach your dock: keep the line and check the current word's contrast in dark on your side, or delete it to take glass's step.
- Every tab grows to the button height, 40 px on desktop and 44 on touch.
- The theme toggle (`App.vue:152`) gets a warm sun and a cool crescent, at a step that reads against the dock's glass; `--toggle-tone` sets one colour if you'd rather.
- In dark the glass is firmer and blurs 11.2 px.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves; one a press opened, mounted open or opened by your own `expand()` keeps 6 s.

Thanks,
Mike

#### the invitation (through its desk)

Hi,

Here's what the dock redesign, part of glass 12.0.0, does for the invitation's dock.

- **Your shape.** Today Home comes first, then a divider and your reel of cards with `run="plain"`, with day and night and the song in `#capsule` and your own folded face (`SiteDock.vue` on `gallery-paper-1219`). That is all four sections I asked for, and the folded dock shows your own card alone.
- **On a phone glass's row can be your carousel, at a cost I'm still deciding.** Glass's row holds buttons of one size with no divider inside it, so it can't take your divider. Home can sit in the row as one more card and the divider goes, or Home and the divider sit in the always-shown part and the folded dock then shows them beside your card. I'm deciding whether the folded dock should show a site's own folded face alone, which would keep both; until then your own reel keeps all four sections. With your buttons all one size and without `run="plain"`, glass shows an odd number of whole cards with the current one in the middle, resting flush at either end. In my last test, with two capsule buttons and 44 px cards, three whole cards showed at 390 to 440 px, two at 360 and one at 320, none cut, and the open dock at least 8 px from the screen's sides.
- **Two things an earlier test showed wrong are fixed.** Each piece of glass now draws its own shadow, so no pale strip of page shows between the glass and the shadow: in my last test the page beyond the shadow matched the page itself at every width from 320 to 440 px, light and dark. And a dock that starts folded shows its current card once it opens, by a hover, a press or the keyboard.
- **Day and night after a long press.** On a phone, a tap on day and night just after a long press opened the dock lands on that button, as 11.2.1 fixed. The last build lost that; in my last test it held again, nine taps of nine, in both browsers I test.
- **Your shadow.** You draw `box-shadow: var(--dock-shade)` on `.glass-dock` (`styles.css:2879` on `gallery-paper-1219`, `:2932` on `notes-1223`). With the dock's shadow on its two plates, yours on the root is a second shadow around the whole pair, and in my last test it brought the pale strip back. Please move it to `--shadow-dock-override: var(--dock-shade)` on the dock with the bump; the plates read it.
- **Its corner.** A dock now rests on the card's corner, open and folded, and 12.0.0 has no `shape="pill"` any more. Yours asks for it (`SiteDock.vue:783`), so please take it out. The ends then become the 10 px corner 11.4.0 brought, and the round buttons become rounded squares. To keep round ends, set `--radius-dock: 999px` on the dock; the buttons follow it.
- **Your seats** draw their own corner, fill and transition (`styles.css:2965-2973`) and your own current edge (`.home-seat::before`, `:3096-3104`), so glass's new current edge and its 120 ms hover clock don't reach them; both stay yours. Your card, sky and song glyphs are your own markup inside each button, so glass sizes none of them. Home and your linked cards stay links.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves, and one that starts open or that your code opens keeps 6 s. Your own `IDLE` of 6 s (`SiteDock.vue:344-346`) copies glass's old single wait; your hold at mount and the song's links hold stay yours.
- **The capsule** still parts from the dock as it opens and merges as it folds, hidden while folded, as two plates with nothing scaled. A `border-radius` on `.glass-dock` doesn't reach the plates of a dock with a capsule: in my last test, with your 999px on the root, each plate rested on its shape's corner at 1440 and 390, in both browsers I test.
- **The theme toggle** no longer folds the open dock (from 11.2.2), so the turn's hold can go.
- **Under Reduce Motion** a press shows a stronger fill, and the row eases to its page over about 125 ms.
- **Size.** On my last test page the dock loads about 3.6 KB less than 11.3.0's, compressed. I'll send the figure on your own build against your cap before the release.

Thanks,
Mike

#### the wedding tracker (through its desk)

*If RU-469's cell puts the slot back, the first bullet is rewritten: `useDockSearch` still goes and `#search` stays.*

Hi,

Here's what the dock redesign changes for the tracker, and one thing it takes away that the tracker uses. It's part of glass 12.0.0. Your live site keeps working as it is, since its glass is built in; this matters when you next rebuild on the new release.

- **The dock's search goes.** The redesign deletes `useDockSearch` and the `#search` slot. Your own sweep found the slot's height jumping in one frame, the dock staying open after `disarmSearch()`, and a helper that asks for a `dockState` no app can give. The matcher 11.3.0 sharpened for you stays, exported as `fuzzyMatch(pattern, text)`. A `DockTrigger` that opens a `CommandDialog` beside the dock, fed your 265 things and ranked by `Command`'s matcher or by `fuzzyMatch` with `ignore-filter`, takes the slot's place, and your `grid-template-rows: 0fr` wrapper and the forwarded `expand`, `keepOpen` and `release` can go with it.
- **Words cut at the row's edge.** With words on every button the row still scrolls below about 1100 px and cuts the last word at its edge; your icon buttons below 1120 px stay the way out.
- **Corners and fills.** The dock rests on the card's corner rather than round ends, its buttons follow that corner, and the current page carries a thin edge beside its fill.
- **Folding.** A dock a hover opened folds 2.4 s after the pointer leaves.
- There's no widened current tab any more, so nothing changes width when the current page changes.

Thanks,
Mike
