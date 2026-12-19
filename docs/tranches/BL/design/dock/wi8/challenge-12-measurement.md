# Challenge to RULINGS-12: measurement validity

**Seat.** Adversarial challenger of `RULINGS-12.md`, lens measurement validity. Model claude-opus-5-5 (asserted from its own system identity), on Opus by the owner's order of 2026-11-19. Written 2026-12-19 from 14:01 EST (`date`). I wrote none of the rulings, the wave, the harness, the source, the measure or the verification. I ran no browser and no build, changed no source and staged nothing. This file is my only write.

**Read.** In full: `RULINGS-12.md`, `verify-12.md`, `ORCH-LINES-11.md`. `MEASURE-12.md`: the top line, H1, H4 and its resume, part S, M1 to M4, M8. `RULINGS-11.md`'s final ready list (`:833-865`). The strip `fold/strip-row184-12.chromium.png`. `challenge-12-restraint.md`'s objection headings, to stay apart from it. On `bl/dock/wi8` at `d79caf8cc` (src `5fe1aa045`), read only:
- `constants.ts:55-101`, and v11.3.0's `dockRunReadingOf`;
- `useDockRunMark.ts:55-321`;
- `useDockRun.ts:120-165`, `:560-700`, `:1015-1047`, `:1100-1134`, and v11.3.0's MO callback (`:1003-1004`);
- `useDockBody.ts:16-66`, `:308-314`, `:378-440`, `:799`, `:874-881`, `:1063-1135`, `:1600-1640`;
- `useDockClickIntegrity.ts:40-295`;
- `useDockState.ts:235-245`, `:685-707`;
- `styles/capsule.css:144-200`, `styles/dock.css:90-100`, `:286-318`, `styles/density.css:70-90`, `:230-252`, `styles/layers.css:50-70`, `:138-149`, `styles/index.css:188-198`, `:232-255`, `styles/controls/icon-button.css:50-86`;
- `git diff v11.3.0 v11.3.1 -- src/components/tabs/styles/segmented.css`; `git show 2f2457b20 --stat`;
- the harness's `m12/cells12.mjs:502-517` (vpane), `m10/ink10.mjs:1-20`, `m12/press12.mjs:1-18`, `s8/codelines.mjs:1-40`;
- `logs/m12-cells-m12m-plant-ru209-nohold-vpane.{chromium,webkit}.json`.

**What is a reading.** *Record* quotes a file or log. *Source* quotes code. *Arithmetic* is mine. *Hypothesis* has no reading behind it.

Each objection was made, then judged again against the ruling's text and the evidence. Those that did not survive are at the end.

## The budget arithmetic

The groups sum: 3,259 + 560 + 13 + 225 + 325 + 2,218 = 6,600. 6,893 − 4,741 = 2,152; 6,893 − 6,600 = 293; 560 + 13 + 225 + 325 = 1,123. Those stand. The additions do not; see objection 9.

## Major

### 1. RU-341's cure leaves a second `getClientRects()` in the same callback, and its mark filter rests on a hypothesis.

- *Source.* The run's mutation callback calls `followCurrent()` and then `watchCurrent(run)` on the same records (`useDockRun.ts:1130-1132`). `watchCurrent` calls `currentSeatOf(run)` on its first line, before its `!sizes` guard (`:1021-1022`), and `currentSeatOf` reads `el.getClientRects()` (`:579`).
- *Record.* The stack M1 reads is `:579` from `:664` from `:1131`, the first read in the callback, on a tree the record has just dirtied.
- The ruling names the same mechanism itself: "S1's removal of `:137`'s read exposed it". Take `followCurrent`'s read out and `:1132`'s read becomes the first one in the callback, so it forces the layout instead.
- The ruling's first arm (compare `current` by the declared predicate) does not cure G-11 on its own. Only the second arm does, "A `childList` record that adds or removes only the mark does not call `followCurrent`", and only if it skips `watchCurrent` too and the record is the mark. The ruling labels that a *Hypothesis*, and the twelfth's reading (2 of 5 unfolds) is not explained by it: a mark inserted on every unfold would force on every unfold.
- The first arm also compares two predicates. `current` is set from the rendered test in `centreCurrent` (`:610-611`), and the ruling would compare it against the declared seat. For a current element a page hides with its own CSS (RU-279's case) the two never agree, so every record would call `centreCurrent(true)`.
- **Remedy.**
  - H logs the record and both reads (`:664` and `:1132`) per over-bound frame before S1.
  - The cure removes every box read from the callback's path, or gates the whole branch (`:1130-1133`) on that record.
  - Keep the comparison on one predicate: store the declared seat beside `current`, or compare rendered with rendered outside the callback.
  - The witness reads G-11's stacks for `:1022` as well as `:664`.

### 2. G-11's witness of five unfolds cannot separate a cure from luck at the rate the tip reads.

- *Record.* 2 of 5 w-seat unfolds force a layout on the tip (M1, G-11 row). RU-341's witness: "none forced in the two frames after any of five w-seat unfolds".
- *Arithmetic.* At the tip's rate of 0.4, an uncured build reads clean on five takes with probability 0.6^5 = 7.8 %. The plant ("the tip's form, RED") misses on five takes as often, so its bite is a 92 % event.
- **Remedy.** Twenty unfolds (0.6^20 ≈ 4 × 10⁻⁵), or a per-take read that does not depend on timing: the callback's own forced-layout count across every take, from the trace's stacks.

### 3. RU-344 moves hard cell 5's red bound by one 60 Hz frame without reading why the leg lands early, and the source names a likely cause.

- *Source.* `legFloor` solves the spring for the velocity at which the leg reaches the 0.5 px band at exactly `LEG_FLOOR_S = 0.167` s (`useDockBody.ts:29-44`). S1's message says so: "the leg comes within half a pixel of its rest no sooner than 167 ms". By construction no take should land before 167 ms of spring time.
- *Record.* Five of six Chromium takes land at 152.1 to 162.3 ms from the aim (M1). The 5 to 15 ms gap between the source's intent and the reading is not explained anywhere in RU-344 or the record.
- *Source, a candidate cause (hypothesis).* Hard cell 5 is a retarget mid-glide (H4: "v −1,645"), so the loop is already running. `start` then keeps the previous frame's `last` (`:1080-1083`), and the first `frame` steps the new leg by `now − last` (`:1111`): a full interval, though the leg began at the click.
- That makes the leg's spring clock lead the aim by up to one frame interval, so it lands between 167 − interval and 167 ms after the aim, plus the frame on which landing is seen. On 16.7 ms rows that predicts the 152 to 172 ms the record reads, and H4's pre-S1 141.7 to 148.4 ms has the same lead.
- The new bound, 150.3 ms, is 1.8 ms under the smallest reading. It equals this artefact's largest size at 60 Hz only. The harness's own GPU lane runs at 7.8 ms frames (MEASURE-12, RU-294), and there "one 60 Hz frame" is two frames.
- RULINGS-11's ready list had "5's retarget at 167 ms or more" (`:847`).
- **Remedy.**
  - H logs, per take, the aim's time, the loop's `last` and the first frame's `dt`.
  - If the lead is the cause, take the clock from the loop's own frame before the aim (judge) or start the leg's clock at the aim (source, about 1 line). Keep 167 ms.
  - Otherwise restate the bound with the reading, in the frame interval of the engine read, not a fixed 60 Hz frame.

### 4. RU-345 moves the press variant to device scale 2 on a cause read on the build before S1 cured it.

- *Record.* RU-345 cites H's reading that every residual is "the fraction the engine rounds, within 0.11 px". That reading is in H4, which was taken "on the current build's src (`51be9b238`)" (MEASURE-12, H4's opening line), the eleventh tip, where the halt wrote a fractional offset.
- *Source.* S1 changed the halt to hold the offset the engine shows: `scrollRest = readScroll(r)`, commented "a halt moves nothing" (`useDockBody.ts:1635-1640`; `2f2457b20`, RU-287). The residuals RU-345 rules on (0.52; 0.58 and 0.55) are the twelfth tip's, after that cure. Their cause on this build is not read.
- *Record.* H's RU-288 reading says "WebKit shows the gliding run at a whole pixel … Chromium keeps the fraction". If WebKit's whole pixel is a CSS pixel at any device scale, scale 2 changes nothing in WebKit. Then the clause still reads its reader there, in an engine the ruling claims ("both engines").
- **Remedy.**
  - H reads the post-S1 residual's cause on this build in both engines, with each take's halt written, shown and read.
  - H also reads one WebKit take at scale 2 to see whether the shown offset steps by 0.5 or by 1 CSS px.
  - Only then choose the scale and the bound. If WebKit steps by 1 px, its leg is printed with that reading.

### 5. RU-338 loosens G-3's red bound tenfold where the only reading of a cure's form meets the old bound.

- *Record.* RULINGS-11's ready list: "the staying face on reversals at ± 0.05 px" (`:838`). H4: `ru275-late`, which takes a placed face's counter-translate a frame earlier, takes the staying face to 0.000 px in Chromium and 0.010 in WebKit (from 0.39 to 1.41).
- So a cure on the cause RU-338 names can meet 0.05. The 0.5 bound is not needed by a right cure. It would also pass a cure that leaves half the fault: a reversal frame 0.4 px off would read green.
- The ruling's own reason argues against its number. "The owner sees a face off its glass by a device pixel" (RU-338), yet 0.5 CSS px is one device pixel at scale 2, so the bound passes exactly what the reason says he sees.
- **Remedy.** Keep 0.05 px on the judge's computed positions as the gate, with the 0.5 px reading printed beside. Or read at scale 2 with a bound under one device pixel, and state why the reader's 0.02 agreement no longer sets it.

### 6. RU-329 takes G-10's WebKit overlap off the ready list, even where the ruling itself would call the fault the build's.

- *Record.* RULINGS-11's ready list: "G-10 GREEN in both: … the glass inside the overlap within 1.02 of the rest plate's ink, blur in Chromium" (`:840`). RULINGS-12's: "the glass in the overlap within 1.02 in Chromium, WebKit's frame read for cause".
- The clause can fail in WebKit: `--plate2` reads 1.2898:1 there (MEASURE-12, H1 resume). verify-12 item 7 reads the live open frame over the bound on 2 of 5 takes.
- RU-329's own test: "If it stays over 1.02 it is the build's and is read for cause". As written, a frame the ruling calls the build's still passes the ready list.
- **Remedy.**
  - Keep G-10's overlap in both engines.
  - If the frozen-backdrop read clears WebKit's frame, the clause freezes the backdrop in both engines and stays a gate.
  - If it stays over 1.02, G-10 is RED in WebKit until cured or the owner rules it out.

### 7. RU-342's concentric clause has no default cell once 11.4.0 is merged, and its plant cannot bite that half.

- *Source.* The default dock pads 0.5rem on the block axis (`density.css:77-79`), and a horizontal dock's inline pad follows it (`:249`): 8 px.
- *Record.* RU-324: the rounded dock rests at 16 px on 11.3.x and 10 px once 11.4.0 is merged. The atlas draft: seats are "never under the 4 px mark corner".
- *Arithmetic.* 16 − 8 = 8 ≥ 4, so on 11.3.x the clause applies. 10 − 8 = 2 < 4, so after the merge (ordered before the measure if 11.4.0 tags) "where the dock corner less its padding is at least the mark corner" excludes every default dock. conc's 11 cells are all default docks (M1, G-13 row).
- The default seat then rests at 4 px with its arc's centre 2 px off the dock's, which is the case the ruling's reason names ("neither concentric nor his shape"). The clause would print it green.
- The plant (seats at half their size) bites the "equals the law" half only. On pill cells the law gives that same half-size corner, so the plant cannot bite there either.
- **Remedy.**
  - State in the ready list that the concentric half does not apply to the default dock from 11.4.0, and why.
  - Give that half cells that can fail: card docks, and a host `--radius-card` of 12 px or more.
  - Name a plant that bites concentricity on them, such as the seat's corner off by the padding.

### 8. RU-346's second case has no plant, so by RU-333 it cannot be GREEN.

- RU-346 (2): "where it fits, the root's box is its seats, gaps, reserves and 8 px ends within 0.5 px". Its plant, "the root shrunk to the window (S1's form), RED on (1)", cannot reach (2): where the run fits, the window is every seat, so S1's form and the tip give the same root.
- RU-333: "A line without a plant that bites is not GREEN."
- **Remedy.** A plant for (2), such as the end ghosts given a definite basis (H's `proto-shed` form, which H4 read raising the root to 350 px in 304). Or print (2) "cannot fail on this build" with the reading.

### 9. The ready list's code-line projection is mis-summed, and three different ranges are in circulation, one of them in the owner's question.

- *Arithmetic.*
  - The listed estimates' upper bounds sum to 1 + 3 + 6 + 10 + 40 + 10 + 5 + 6 + 4 + 4 + 4 + 8 + 3 + 0 = 104, not 109. The lower bounds sum to 32, as stated.
  - `capsule.css:161-163` is three code lines by `s8/codelines.mjs`'s rule (a selector line, one declaration, the brace; `:158-160` are comment), so its removal is −3, not −4.
  - The removals then come to −5, and the projection to 6,627 to 6,699.
- Three ranges are given:
  - RU-334: "about 6,610 to 6,710";
  - the budget table: "6,626 to 6,703";
  - question 26, written to go to the owner before the pass (ask 4): "about 6,630 to 6,700".
- No estimate is given for two possible source cures: RU-329's reduced branch "on the reading" and RU-347's "if it is the layout's, it is cured".
- **Remedy.** One range, from the corrected sums, in RU-334, the table and question 26. Name the unestimated items as unestimated.

Severity: major only because ask 4 sends question 26's figure to the owner before the pass; the A/D choice does not change.

## Minor

### 10. RU-355's "± one frame" is tighter than the timer it reads.

- *Source.* The idle window is a `setTimeout` (`useDockState.ts:692-706`), with a 120 ms retry while a press holds (`:701`).
- *Record.* On the tip the same timer's fold lands 4 to 76 ms after its wait across cells: (k) 6,009.2 and 6,004 ms, a held finger 3,020 and 3,011, the leftover pointer 6,060, 6,076 and 6,011 (M1).
- The cells RU-355 names read within one 60 Hz frame today, but the timer's tail is wider than its bound.
- **Remedy.** Bound the fold at the wait to the wait plus 120 ms plus one frame. The plants ("the wait halved", "every open waiting 6 s") still bite by seconds.

### 11. RU-347 restates w-ha's gate on a cause inferred by elimination, and its box form still fails on a second seat.

- *Record.* H4: once the chevron is excluded, "So the tip's 0.5 to 3.1 px is the glyph's and the word's own side bearings against the mark". No reading of the bearings was taken.
- RU-347 asks for the icon's margin, not the word's bearing.
- The box form it adopts already fails on Media (0.57 px against 0.5, "m11's box form"), and the ruling sends only Rooms' 1.12 px for cause.
- **Remedy.** H reads each seat's word ink inside its box and the glyph's drawn margin on the same shot, and sends Media with Rooms.

### 12. RU-343's default-shape twins add tests that cannot fail.

- *Record.* M3: "the curve on what paints, which cannot fail on a 16 px corner with the seats 8 px in", and the corner plants "could not bite" on rounded docks.
- A default-shape twin of a "content inside the curve" test is that case.
- **Remedy.** Each twin is printed "cannot fail" with that reason, or carries a plant that bites on the default shape, or is not added.

### 13. RU-339's clause (1) needs an instrumented build, and (2) can carry the geometry dependence it replaces.

- (1) reads "the first write of the new target". H4 read it on the diag build, since the carrier's target is not visible from outside, so the gate is read on a second build where the ready list asks for one.
- (2) reads one edge's velocity onset within two frames. For an edge whose target moves little (H4: the L edge turned latest, 25.8 to 37.5 ms), the onset is set by the same swap geometry the ruling cites against the position floor.
- **Remedy.** Say which build (1) is read on. Read (2) on the edge with the largest target change, or on any edge, with the expected onset for that change printed beside.

### 14. RU-354's witness reads one of the four properties its token drives.

- *Source.* `--dock-motion-fast` times `background-color`, `color`, `opacity` and `box-shadow` on every dock control (`icon-button.css:72-83`, `tab-button.css:68`, `layer-group.css:168-169`).
- The `box-shadow` leg carries the focus ring and `--dock-active-shadow`, which RU-353 makes the current seat's edge.
- The witness reads the hover fill's alpha alone, and "within 120 ms plus one frame" names no origin. A transition starts on the frame after the pointer event, so measured from the event the clause is short by a frame.
- **Remedy.** Read the fill, the colour and the edge's alpha per frame, from the first frame each changes.

### 15. RU-325 states its cure as keeping what was never set, and its "regression" is unread.

- *Source.* `clear` (`useDockRunMark.ts:190-195`) does not touch the resize observer. A folded mount never observed anything, because `observe(run)` runs only once `sync` finds a destination (`:222-224`).
- "`clear` keeps the run itself observed" read literally changes nothing.
- *Record.* verify-12: "'a regression from v11.3.0' is a reading of the source, not of a run". RU-325 states the regression and that "11.2.2 showed it after a folded mount" as facts.
- **Remedy.** Word the cure as the run observed from mount (or from `clear`). Read `runmark-fold` once on `.m11-1122` (v11.2.2's tree, kept) or call the regression a hypothesis.
- The mechanism holds: the folded face's layer is `display: none` at rest (`layers.css:147-149`), so an observer on the run fires on the open.

### 16. RU-352's form (2) switches which box casts at the shed boundary, and no cell reads that switch.

- The band gate reads rests at 320 to 440 px. Under form (2), a seat-set change or a resize that takes a run from shed to fit moves the cast from the plates to the root.
- That is a change the owner's rule says may not happen in one frame, and no frame of it is read.
- RU-352's record also quotes "1.11 to 1.13:1", whose 1.11 is from the WebKit q31 run RU-328 says is not quoted.
- **Remedy.** If (2) is built, a cell that crosses the boundary, read per frame for the cast's step. Quote the Chromium 1.12 to 1.13 until WebKit is retaken.

### 17. RU-353's 3:1 reader names no statistic over a backdrop that varies under the glass.

- The edge sits over live glass on the grid, field and daraksha grounds, so the colour beside it varies around the perimeter.
- RU-305 showed that the choice of reader (ink9's bins against the median) moved a reading from 1.001 to 1.08.
- WebKit is printed only, though the owner's last look is in Safari.
- **Remedy.** Name the statistic (for example the 5th percentile of edge-to-outside pairs around the perimeter, on the frame read) and print WebKit's figure beside it on each ground.

## Dropped on second judgment

- **RU-340's witness counting the hover tint.** `ink10` reads glyph boxes as well as fills (`ink10.mjs:4-7`), so it is stricter than the ruling's icon clause, not weaker. The strip's tint-free frame shows the icons crossing.
- **RU-327's "cannot fail" for pills whose folded and open cross differ.** I found no cell on record with that shape, so the objection had no reading.
- **RU-324's capsule plant not biting on a pill.** Under 999px the engine scales every corner of a seamed plate down, so the seam paints square (`capsule.css:177-181`). The plant bites there too.
- **RU-325's mechanism.** The run is `display: none` while folded at rest, so a resize observer on it fires on the open. Only the wording and the regression claim survive (objection 15).
- **RU-355 as major.** The cells it names read +9.2 and +4 ms on the tip, inside one 60 Hz frame. Kept as minor (objection 10).
- **"Within 0.5" admitting exactly one device pixel in RU-345.** This is a boundary case that float readings do not land on. The substantive point is objection 4.
