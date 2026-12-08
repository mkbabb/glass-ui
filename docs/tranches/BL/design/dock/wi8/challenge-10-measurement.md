# W-I.8: the tenth rulings, challenged on measurement validity

2026-12-08 05:20 by this Mac's clock. Seat: adversarial challenger of `RULINGS-10.md`, lens measurement validity. Model: claude-opus-5-5 (asserted from its own system identity), in a seat written for Fable; the owner's order of 2026-11-19 puts every seat on Opus. I wrote none of the rulings, the measure, the verification or the source. I ran no browser and no build, changed no source and staged nothing. Every read below was a file read or a `git show` / `git grep` on `fd6dc77cc`.

**Read.** `RULINGS-10.md` in full. `verify-10.md` in full. `MEASURE-10.md`: the top line, H1, H3, H4, H5's RU-182 table, H7, H8, M1's ORCH line 5 paragraph, M3. `RULINGS-9.md`: RU-128 to RU-130, RU-143 to RU-158. `ORCH-LINES-9.md`. `INPUT-glyph-ratio-2026-11-15.md`, `INPUT-daraksha-2x-2026-11-15.md`. `driver/release/land-1122/LANDING.md:40-70`, `:240-270`; `design/run-centre-1121/LANDING.md:185-195`. On `fd6dc77cc`: `styles/capsule.css` (whole), `styles/dock.css:54-60`, `styles/run.css:105-130`, `:715-760`, `styles/density.css:90-100`, `:156-166`, `styles/controls/icon-button.css:20-60`, `styles/controls/triggers.css:70-95`, `composables/useDockBody.ts:528-592`, `:1190-1240`, the clip writes (`git grep clipPath`), `GlassDock.vue:820-835`, `src/composables/motion/morph/useSelectionIndicator.ts:180-240`, `tests-visual/release-11-1-1-reduce.spec.ts:370-480`. In the measure folder (paths starting `logs/` or `harness/` are under `.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/`): `harness/scenarios-m3/p3-seat-long-coarse.json`, `harness/m10m/q/run1/done/1121-probe-chromium-p3-seat-long-coarse.item`, `harness/m10/plant10.py:126-142`, `harness/m10/ink10.mjs:1-20`, `harness/seat3.mjs:1-60`, `logs/m10m-plant-g4-scroll.txt`, `logs/m10m-plant-g4-scroll.webkit.txt`, `logs/m10m-plant-tip-g4-scroll.webkit.txt`, `logs/m10-plant-g4-scroll.webkit.txt`, `logs/m10-plant-tip-g4-scroll.webkit.txt`, `logs/m10-r30b-m10m-g3-return2.webkit.txt`, `logs/m10m-tenth-webkit.txt:100-130`, `logs/m10m-owner/owner10.build.chromium.json` (its four `q14frames` series).

Each objection was made, then judged again against the ruling's text and the evidence. Those that did not survive are listed at the end.

## Blocking

### 1. RU-211 defers hard cell 5 to 11.2.2's press hold, but the cell's reaches are not presses

RU-211: "Under 11.2.2's published rule a press during a glide stops the run and the next reach is a whole leg from rest, so this cell is read on the rule that ships, not cured twice." B1, as RU-211 quotes it: "a mouse or pen button down in the run holds it as a finger does".

- Part M read hard cell 5's reach from `harness/scenarios-m3/p3-seat-long-coarse.json` (`harness/m10m/q/run1/done/1121-probe-chromium-p3-seat-long-coarse.item`). Its four reaches are `{"do": "eval", "js": "document.querySelector('[data-testid=w-long-N]').click()"}`: an element's `click()`, with no pointer down, no button and no finger. Only the step that opens the dock is a pointer click.
- So B1 cannot engage on the "twice" and "retarget" marks that fail (Chromium tip: legs 82 and 150 ms against 167, `logs/m10m-plant-tip-g4-scroll.txt`). They are the same input as a keyboard activation or a route change mid-glide. 11.2.2 handles that input as "a turn mid-glide" (RU-222's record), on a leg the carrier will own after RU-222.
- The plant "B1's hold removed" cannot bite this cell for the same reason, and "11.2.2's press-glide scene 16 of 16" witnesses a different input.

The ruling defers a red gate to a rule that does not touch it, and no cure is ordered. The eleventh measure would read the same 92 ms and 150 ms legs.

**Remedy.** Restate RU-211: hard cell 5 is read on non-pointer reaches (the scenario's `click()`, and an arrow-key move on a focused run) as it stands, and the cure is the carrier's retarget. A reach asked mid-glide runs one leg of 167 ms or more from the current place and velocity, and lands on its seat. Add a pointer-press variant of the cell for B1, with B1's plant on that variant only.

## Major

### 2. RU-211's g4-scroll plant does not bite hard cell 5's clause on this build, in either engine

M3 counts g4-scroll as biting hard cell 5 in Chromium ("bites") because `bites10m.py` counts any failing line the tip lacks (M3's header: "A plant bites when it adds a failing line the tip's read on the same server lacks").

- On `fd6dc77cc` (`logs/m10m-plant-g4-scroll.txt`, `.webkit.txt`; "698 src files equal fd6dc77cc"), the planted far reach passes law 7 in both engines: Chromium 14.3 % with a 209 ms leg, WebKit 13.8 % with a 217 ms leg. The "twice" and "retarget" legs fail on the tip as well (tip/plant: Chromium 82/85 ms and 150/148 ms; WebKit 83/84 ms and 166/168 ms, the plant's retarget passing where the tip's fails), so the plant adds no hard-cell-5 failure.
- What it adds is `seat3.mjs`'s "from rest" line (3.4 % > 1.8 % Chromium, 7.4 % > 5.9 % WebKit), a "last 8.00 px" line, and a 3.30 px curve overflow. These are G-4's open-seat clause and G-2's outline, not hard cell 5's "every leg 167 ms or more and none short of its seat" (RU-211's witness).

So the reach half of hard cell 5 has no plant that bites its own clause, against the ready list's "each with a plant that bites in every engine its gate claims".

**Remedy.** `bites10m.py` counts a bite only on the clause of the gate the plant claims, and prints other added lines apart. Rebuild hard cell 5's reach plant on the carrier, for example the retarget's leg floor taken out so a mid-glide reach runs one short leg, and read it on the build in both engines.

### 3. RU-219's table judges the void plants on readings from the ninth tip, against the wrong bound, and past the margin RU-196 sets

- **g4-scroll.** "law 7's share, 20.7 % against the tip's 13.7 % on the same rows: counts: a fail far past the margin". The 20.7 % is H8's reading (`logs/m10-plant-g4-scroll.webkit.txt`, "tree clean: 677 src files equal HEAD", the ninth tip). Law 7's share bound is 40 % (RU-144 as folded: "at most two fifths of the travel"; the judge prints "bound 40 %"), so 20.7 % passes it. That run failed on its leg, 153 ms against 167. That is 14 ms short, less than one of its 17 ms rows, so RU-196's margin rule prints it. On this build the planted far reach passes law 7 in WebKit (item 2). RU-196 also gives no rule for a fail on a share ("a fail there takes the margin rule", whose margin is in row intervals). RU-196's pass rule is "rows 16.7 ms or longer", but 285 of part M's 312 WebKit rows files are at 15 ms (top line item 13).
- **g3-return2.** "a turn late by 5 rows (81 to 99 ms) against 2 or 3: counts: more than two intervals past its bound". In part M's 20 WebKit runs (`logs/m10-r30b-m10m-g3-return2.webkit.txt`), 3 have bound 2 and turn at 5 rows (counts), 3 have bound 3 and turn at 6 (counts), and 14 have bound 3 and turn at 5 rows. That is exactly two intervals past, not more than two, so RU-196 prints them. The plant still bites, on 6 of 20, not 20 of 20.
- **g3-hold.** It is given g3-return2's reading, but r30m does not see it: "g3-hold: turn at 2 rows, bound 3, all 20: no late turn" (MEASURE-10 H5, RU-182's table). Its WebKit bite in M3 is on its own posture-travel cell, whose clause class the table does not state.

**Remedy.** Re-judge RU-219 from part M's rows only (the 698-file tree), with each plant's bite named by its clause and bound. g4-scroll goes with item 2. g3-return2 counts 6 of 20 and prints 14. g3-hold's cell is classed by its own clause. RU-196 states how a share's fail is judged, and its pass rule covers 15 ms rows (interpolated windows on frame-dense rows), or says why not.

### 4. RU-196's "position counts at any interval" includes per-row displacement bounds, whose verdicts change with the interval, and its witness cannot show otherwise

RU-196 counts "where a box, an edge or an ink lies in a row … a step against the travel" in WebKit at any interval. RU-209, RU-210 and RU-218 class first-row moves and the held carriage ("carriage ≤ 0.5 px") as position clauses.

- MEASURE-10 H7 item 5, on judge8's first-row clause (≤ 0.5 px), says: "Chromium: 0.28 to 0.49 px … It passes the 0.5 px bound only because its rows come 8 ms apart". The same faces read 0.87 to 1.31 px on WebKit's 16 to 17 ms rows. A bound on how far something moves between two rows is a velocity times the interval. The same holds for `seat3.mjs`'s `last` clause (a last step over 1 px fails) and law10's "last step no larger than the median of the three before" (H8: "The steps are larger because the rows are twice as far apart").
- The class is judged on the median interval (`clock10.mjs`: "the median gap"). Position passes depend on the largest gap: one cell prints "median 17 p90 18 max 22 ms" (`logs/m10m-plant-g4-scroll.webkit.txt`). A one-frame overlap or cut can fall in a long gap.
- The witness, "the ninth's 10 ms rows (`rows/m9m-wk10`) judged both ways agree", runs the same judges on the same 10 ms rows. Position verdicts there are identical by construction, so the witness cannot fail on the claim it is meant to test.

**Remedy.** Make a third class. A bound on a displacement between rows (first-row moves where the thing is meant to move, `last`, the last step against the median, any px-per-row figure) is a rate clause: per ms, or under the margin rule. A position clause that expects 0 (a leaving face, the held carriage) stays a position clause. Position passes count where the largest row gap is under 1.5 frames, and the cell prints it. The witness thins `rows/m9m-wk10` to every second row (about 20 ms) and shows each position verdict unchanged against the 10 ms verdict.

### 5. RU-197 counts ORCH line 5's WebKit leg on the ninth tip's reading; on this build the evidence is one bite in three, three tip reps, on the dev server

RU-197's record: "the control raises the error in each of 3 reps, read twice (6 of 6), its first delivery the dock's own observer (`useDockBody.ts:1286`); the tip raises none (24 of 24, and 0 in 3 attributed)".

- The 6 of 6 and the 24 of 24 are H1's, on the ninth tip (`a5a4fe546`; H1 names the observer at `useDockBody.ts:1304`). On `fd6dc77cc`, part M reads "the tip 0 errors in 3, the control 1 in 3, attributed to `useDockBody.ts:1286`" (MEASURE-10:1385; top line line 53: "1 in 3").
- With a control that bites one time in three, a tip read three times with no error is 30 % likely when the guard does nothing ((2/3)³ ≈ 0.30). That does not separate the tip from the control.
- Both readings ran on the dev server (MEASURE-10:1385, "webkit-touch unfold, dev server"; H1: "on the dev server"). RU-202 closes RU-177: "the build decides, and the dev-server reading is the page's." By the ruling's own rule, the leg has no build reading.
- RU-190's own principle is: "A plant read on another build witnesses that build."

**Remedy.** The leg counts on the eleventh build's preview, in webkit-touch, with enough reps that the control's rate makes the tip's zero mean something: at a one-in-three control, 12 or more tip reps with none (about 0.008). Otherwise it is printed with the numbers. RU-38's guard stays either way, as verify-10 says.

### 6. RU-218's touchcure "new form" is the plant part M already read, and the REMOVES row's condition can be met by cells that pass with no cure at all

RU-218: "M0 brought 11.2.0's own touch close (ModalScrim's `answerTap` …), so taking out the branch's cure leaves the tag's, and the four touch cells pass … The plant becomes both forms out together".

- `harness/m10/plant10.py:128-130`: touchcure already removes both: `ModalScrim.vue`'s `@click="answerTap"` (11.2.0's form) and `DockTrigger.vue`'s `onSelectPointerdown` and `onSelectPointerup` (the branch's). MEASURE-10 top line item 14: "With both touch cures removed its four touch cells pass, read twice (start loads 34 and 8)". So the restated plant has been read, and it does not bite in WebKit or Chromium.
- RU-218's own fallback then applies: "If it bites in neither form, G-8's touch leg is printed 'cannot fail on this build'". The lines stay.
- The REMOVES list and the budget disagree with that. The REMOVES row takes out "the branch's touch close in `DockTrigger.vue` … about −12" on the condition "11.2.0's form alone holds the four touch cells". Cells that pass with neither form meet that condition. The budget's projection subtracts "the touch duplicate about −12".

Taking out RU-72's touch close on a witness that cannot fail could ship the fault RU-72 cured in Safari, which Playwright WebKit does not reproduce.

**Remedy.** Correct RU-218's record. Strike the REMOVES row and the −12 from the projection. G-8's touch leg is printed "cannot fail on this build" and owed to the owner's Safari look, or to a Safari WebDriver cell if one can be built, before either form's lines are judged duplicate.

### 7. RU-192's "it carries no behaviour on this branch" is a hypothesis the source contradicts, and the removal has no paint witness

RU-192 removes "every rule of `capsule.css` that reads `--dock-capsule-px`, `--dock-capsule-clip`, `--dock-capsule-reach`, `--dock-morph-origin` or `--dock-size-scale`". The REMOVES condition is "none". The ruling cites verify-10's second read for "nothing paints differently". That read covered only the plate's scale and said "The claim is limited to 'not read'".

On `fd6dc77cc` these rules compute live values that hold today's paint:
- `capsule.css:43-44`: K falls back to 0, so `--_dock-capsule-on` is 0.
- `:223`: `opacity: var(--_dock-capsule-on)` holds the capsule's plate at 0.
- `:226`: `inset-inline-start: calc(100% - K)` gives that plate zero width. That plate is a full `.dock-plate` (`GlassDock.vue:829`; `dock.css:54-56`, `position: absolute; inset: 0`). The carrier never writes it: `useDockBody.ts` has no "capsule".
- `:160` and `:171`: under `:is(.expanded, .always-expanded, [data-morphing])` they write the dock plate's trailing inset, trailing radii and seam edge colour.
- `:286-294`: under `[data-morphing]` they clip the run's trailing side by `G·part + --dock-run-inset`. `--dock-run-inset` is written at `run.css:746`, so the clip is not 0.

Taking out the rules that hold the capsule's plate at opacity 0 and zero width would let a second material plate paint over the root's box, or not, depending on which lines go and how the cascade falls. Under the ruling's broad wording, rules that read the private `--_dock-capsule-*` variables also go, which is more than the "about 108" lines. The witness is G-12's archive grep, which reads no paint.

"Computes a scale of 1" also holds only after the dock has rested open once. RU-202 has it written onto the owner's page as "on this build they compute a scale of 1 and nothing scales on screen".
- `useDockBody.ts:612-617` writes `--dock-expanded-px` only for a posture the dock rests in: "A posture the dock has never rested in has no name". So on the first unfold of a capsule dock mounted folded, `capsule.css:83-102` falls back to `0px`. That makes `--_dock-main-m` = max(0, 0px / max(1px, 0px)) = 0, and `:188` gives the dock's plate `scale: 0 1`.
- The carrier writes the plate's `inset` and `border-radius` inline (`useDockBody.ts:986-987`) but no `scale`, so nothing overrides this rule.
- Whether an engine resolves `px / px` there or drops the declaration is unread.

This is a *hypothesis* from source, and it cuts against both the ruling and the owner's page.

**Remedy.** "Go now" stays for the declarations that carry the deleted measure's parting, named by line: the two `scale` rules on the dock's plate (`:187-197`) and the capsule plate's `scale`, `transform-origin` and `translate` (`:260-271`). Everything else moves into RU-223's commit and carries a paint witness: computed style and a crop of a capsule dock folded, open and mid-morph, before and after, both engines. Before RU-202's line goes on the owner's page, read the plate's computed `scale` through the first unfold of a capsule dock that mounted folded, in both engines.

### 8. RU-193's plant for the films' composition assumes 10.1.2's mechanism, which this build's own frames do not have

RU-193's plant is "the lift keyed on `[data-expanded]` alone, as on 10.1.2, which must bring the wrap back". The films' fault is that "the lift lets go when the close starts while glass holds the open width until it settles".

- On `fd6dc77cc`, the q14 series (`logs/m10m-owner/owner10.build.chromium.json`, `q14frames`, fold) reads the legend at 610.05 at t 0.2 ms (no morph), and at 643.39 from t 14 ms, the fold's first morph frame, in light and in dark. The dock's box in the row takes its folded width on the fold's first frame. It does not hold the open width until the plate settles.
- So with the lift on `[data-expanded]` alone, the dock re-enters the row at its rest width, and nothing wraps. The bite is at most a single frame, and only if the attribute drops a frame before the box changes, which no reading orders.

**Remedy.** Read the plant on the tenth tip before it is the cell's plant. If it does not bite, the plant holds the dock's box at its open width until landing, which is 10.1.2's mechanism, and must wrap the 390 row for about the films' 500 ms. If nothing on this build can raise the wrap, hard cell 1's films cell is printed "cannot fail on this build" with the q14 series beside it.

### 9. RU-194's toolbar cell claims both engines for a clause that only Chromium can read, and its edge clause cannot fail under its plant

The witness reads: "both engines: no layout forced under `useDockBody` in those frames, and the plate's bottom edge 0 px off the root's in every frame. Plants: the at-rest resize sync back (the tip's form), RED on the forced layouts".

- Forced layouts are read from Chromium's trace. MEASURE-10 H3: "G-11's trace is Chromium's alone (no trace in WebKit)". RU-233 ratifies "G-11's trace" as an engine limit.
- The at-rest sync (`useDockBody.ts:1205-1218`) reads the box and writes back what it read. A bottom-fixed root that moves without resizing carries its plate by layout, so the edge clause reads 0 px with or without the plant.

In WebKit the cell cannot fail on its plant.

**Remedy.** The toolbar cell claims Chromium for its forced-layout clause, and the WebKit leg is printed "cannot fail in this engine" and owed to the Safari look. Or the WebKit leg counts the dock's layout reads by instrumenting `getBoundingClientRect`, `getComputedStyle` and `offsetParent` on the dock's elements in those frames, with the plant RED on that count.

### 10. RU-201's witness reads the fill on four 2 px slivers, which measures neither what the owner sees nor anything stable

RU-201: the icon seat's fill takes the whole seat, "2 px past a nine-tenths glyph on each side". Its witness: "the fill read on the ring outside the glyph's box: current against the dock at the mark bound (1.2), hover at 1.1".

- *Arithmetic.* The glyph's box is a 36 px square and the fill a 40 px disc. The part of the disc outside the square is four caps, each at most 2 px deep, about 94 px² together (7.5 % of the disc; 2.2 px and about 114 px² at 44). It is not a ring. Every one of those pixels lies within 2 px of the disc's antialiased edge, so a contrast read there is mostly edge pixels.
- *Arithmetic*, on the assumption that the canvas-tools icons draw inside units 2 to 22 of 24, as lucide's do: their ink stops about 3 px inside the 36 px box. The band where a seated fill shows beside the ink is about 5 px at each side's middle, and the clause reads the outer 2 px of it.
- value.js measured this geometry on daraksha (`INPUT-daraksha-2x-2026-11-15.md`, items 6 and the second note's 2): "at 40 in 44 the fill hugs the glyph", "there is no room for the hover fill or an under-mark". RU-138 set the 1.2 bound on worded seats' pills, not on a sliver.
- verify-10's refutation 12 was a look: no fill "the eye can find". A luminance ratio on 94 px² does not read that.

**Remedy.** Read the fill on the band between the glyph's ink hull and the disc's edge less 1 px, printing the band's area in px² beside the ratio. Keep the strip look as the owner's question 24, which is where "can the current seat be found" is decided. If the band is under a stated area, it is printed, not judged.

### 11. RU-207 names the indicator's site but builds its cure for a different read

RU-207: "every one under `useSelectionIndicator.ts:209` … The indicator reads its box from its observer's entry sizes (RU-103's form) or at its own rest, never in a frame it did not cause."

- *Source*, `src/composables/motion/morph/useSelectionIndicator.ts:209` on `fd6dc77cc`: `void indicatorRef.value?.offsetWidth; // commit the un-transitioned frame`. It runs in `nextTick` on the landing path (`if (!placed || !inView || landing)`, `:191`). It is a deliberate flush that commits a `transition: none` frame, not a box read. Entry sizes do not replace it.
- The flush carries a published behaviour (`:192-199`): "THE FIRST PLACEMENT LANDS. It used to glide from the `0px` seed, so every strip in a drawer grew its pill as the drawer opened". Every SegmentedTabs in the library uses it. RU-207's witness has no cell for it.
- Which branch w-flow's entering face takes is not read: `!placed`, `!inView` (the strip unplaced while its face was hidden) or `landing`. Its counts vary from 1 to 5 forced at one site with the same code (RU-191's record: S4 1 and 4, part M 5), which fits a path that depends on observer timing.

**Remedy.** H reads which branch fires on w-flow's unfold, with the stack, before a cure. The cure commits the landing without a synchronous flush (the transition restored a frame later), or keeps a strip whose face is hidden placed. The witness adds the published landing: a strip in a drawer and in an entering dock face places its pill with no glide from 0 px, both engines.

### 12. Question 26 mixes two instruments and compares the tip to a release whose behaviours it lacks

RU-203 and question 26 tell the owner that "11.1.1 to 11.2.2 published about 1,300 more lines of dock you asked for" ("706 already in this build by blame, 605 more in 11.2.1 and 11.2.2 outside the measure"), and that the redesign is "1,115 under the 11.2.2 it replaces".

- The 706 is a blame attribution: lines whose last commit is a published one and that the branch's 1,737 never touched. The 605 is a net diff between tags. By the counter the bound is read with, 11.1.1 to 11.2.2 published 6,886 − 4,741 = 2,145 lines, and 11.1.1 to 11.2.0 alone published 1,507. Blame undercounts published lines the branch rewrote.
- "1,115 under" compares 5,771, a tree without 11.2.1's and 11.2.2's behaviours, to 6,886. The ruling's own projection after the merge is 636 to 836 under. Question 26 then says "still about 1,300 over 11.1.0's" for 6,050 to 6,250, which is 1,309 to 1,509 over.
- The bytes have the same problem: 106,775 B is the tip's, and 11.2.2 alone adds 2,155 B gzipped to `dist/dock.js` (`land-1122/LANDING.md`, quoted by RU-204).

The owner closes ORCH line 2 on these figures.

**Remedy.** Give the counter's figures by tag (4,741; 6,248; 6,492; 6,886), the projection after the merge as a range (6,050 to 6,250: 1,309 to 1,509 over the bound, 636 to 836 under 11.2.2), and the blame split labelled as attribution. Drop "1,115 under". Give the bytes as the tip's, with 11.2.x's increment named as still to come.

## Minor

### 13. RU-209 prints the face that stays instead of judging it

"a face that stays moves by the plate's step ± 0.05 px, printed." Choice 39 and RU-144 rule that a staying face rides the plate's edge. A staying face that moves by more or less than the plate's step is the jump the first-row clause exists to catch. H7 item 5 read the agreement to 0.02 px, so a judged ± 0.05 px clause costs nothing if the reading holds. *Remedy:* judge it, in both engines (it is a difference between two boxes in one row, so it does not depend on the interval).

### 14. RU-190's O-427 plant predicts the wrong reading once RU-198 lands

The plant is "S7's run-trigger rule removed (`triggers.css:78-90`)", wanted "the chosen seat 2.75 px wider". H7 item 2's parts are padding −8, gap +4, glyph −0.59, word +6.4 to +7.4. After RU-198 gives the tab the trigger's 4 px gap, the gap term is 0, and the plant reads about 1.2 to 2.2 px *narrower*. It still bites (≠ 0), but a judge written to the stated figure would not see it. *Remedy:* state the plant's expected reading as "any change over 0.5 px", or recompute it on the eleventh build.

### 15. RU-214 picks the press step as the weakest that passes a pixel test's threshold

`:443`'s `changedShare` counts a pixel changed when its summed RGB difference is over 12 of 765, and asks for 25 % of the crop (`release-11-1-1-reduce.spec.ts:370-378`, `:478`). "The weakest of 4, 6 and 8 % that passes `:443`" tunes the step to that instrument, on that test's quiet ground, with an area that RU-201 changes. *Remedy:* choose the reduced-motion press step by a contrast reading against the hover step on the warm and dark grounds (the hover bound 1.1 is the nearest ruled one), and keep `:443` as the published check.

### 16. Question 23's text states a conclusion from readings RU-201 changes

Question 23 says "the one reading that kept light at 6.5 % no longer holds". RU-217 says canvas tools' readings "are taken again for the strip" after RU-201, and verify-10 shows the icon seats' fills were hidden when they were read. *Remedy:* hold that sentence until the eleventh build's readings, or limit it to the worded seats.

### 17. RU-224's "three pages at 360, 390 and 430" is an estimate stated as a fact

The figure comes from 11.2.2's windows (149 px at 360, 167 at 390; `run-centre-1121/LANDING.md:192`) plus RU-139's 8 px. With `--dock-run-gap: 0.5rem` (`run.css:111`), three 44 px seats take 148 px against about 157 at 360. That leaves about 9 px, or about 1 px if the 4 px end reserves sit inside the window. The odd rule's next step down is one page. Question 31 promises "three on a phone". *Remedy:* mark it as an estimate until `ends.mjs` reads the invitation's form at 360, and say in question 31 what the default gives if three do not fit.

### 18. RU-200's comparator is a different fade, read on a different WebKit

"Where GM-12's published fade reads about 160 ms there": the 157 to 171 ms is the capsule's controls reaching rest on an *open*, on "WebKit 26.5" (`land-1122/LANDING.md:259`). The 564 to 599 ms is the fold's full and summary faces on Playwright's WebKit 2287. The landing's fold row reads "over 7 to 8 frames", not a duration. *Remedy:* compare like with like: the fold's fade, on the same WebKit build, from 11.2.2's tag.

### 19. RU-205's widening admits one name and no other

ORCH-LINES-9 line 6 ("fewer than 80") is restated to "80 or under" because two published names cannot go. With `controlCount` out the count is 79, which meets the stricter line. The widening's only effect is to admit the API lane's `data-dock-reserve`, which the ruling cites by no site line. *Remedy:* say so in the ask to the orchestrator, and cite `data-dock-reserve`'s asking site, as the ruling requires of every other addition.

### 20. RU-212's restated clause reads squareness, not how much of the disc the icon fills

face10's w-vert clause is "square ± 0.5 px, its side the layer height plus twice its pad". Any pad passes it, and the plant bites only on squareness. The folded vertical disc holds a 36 px glyph in 64 px (0.56) where the horizontal disc holds it in 56 (0.64), against "not so much padding around the icon". *Remedy:* print the folded glyph's share of each disc beside the clause, so question 24's strip shows the vertical case.

### 21. RU-202 closes RU-177 while the plants stay on the dev server

"RU-177 closes: the build decides." Yet every M3 plant is judged on the dev server, which differs from the build in three named ways, none read for cause: the ground under the dock is 66 to 70 levels darker; hard cell 3's edge moves 83.5 px; trig8's select-touch fails. A tip that already fails a cell on the dev server hides a plant's bite there (M3: "touchcure, g8-hold and g8-exempt read 3 failing lines on their tip"). *Remedy:* read why the dev server's page differs (RU-194 orders this for the edge only). Plants whose clauses depend on ground, timing or touch run on builds, as g3-return2 and hc3 already do.

## What I checked and found sound

- The budget sums: 3,328 + 706 + 1,737 = 5,771; 6,886 − 6,248 = 638, and the per-file breakdown sums to 638 (605 without the measure's 33); 5,771 − 4,741 = 1,030. The projection's range is reproducible from the listed estimates. It is about 6,065 with the largest removals and the smallest additions, about 6,225 with the arrival walker kept, and about 6,258 with the fit memory, the touch close and the walker all kept (objection 6 keeps the touch close).
- RU-189 meets RU-155's witness as written.
- RU-196's "Chromium still decides every time clause": Chromium's probe rows are 7.7 ms and law10's 8.3 ms (the logs above), so the asymmetry has a reading.
- RU-200 orders the reading before the cure and names what is read per row.
- RU-198's gap arithmetic for O-427: with both gaps at 4 px, choosing a seat changes 0 px by H7 item 2's parts.

## Dropped on the second read

- **The many-dock first frame as a vacuous condition for the fit memory (RU-191).** If the cell cannot fail, the memory goes, which is RU-130's default for code with no reading. No fault follows.
- **Hard cell 4's backward steps of 0.015 to 0.047 px as layout noise.** A ζ 0.88 spring overshoots by about 0.3 % of its travel, so these are real steps back, which RU-143 rules out by design.
- **The 1x trigger frame printed under G-11 (RU-207).** RU-129 as folded already printed the 1x frames. It is not new in this ruling.
- **RU-195's insertion cell has no named instrument.** No harness exists yet to read, so this is taste.
- **The start load of 36 for time clauses.** RU-151 is RULINGS-9's, and H4 read the WebKit interval unchanged from load 9 to 28.
