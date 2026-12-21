# Challenge to RULINGS-13: measurement validity

**Seat.** Adversarial challenger of `RULINGS-13.md`, lens measurement validity. Model claude-opus-5-5 (asserted from its own system identity), on Opus by the owner's order of 2026-11-19. Written 2026-12-20 from 21:01 EST (`date`). I wrote none of the rulings, the harness, the source, the measure or the verification. I ran no browser and no build, changed no source and staged nothing. Three Python reads over banked JSON went to the session scratchpad and nowhere else. This file is my only write.

**Read.** In full: `RULINGS-13.md`, `verify-13.md`. `MEASURE-13.md`: the top line, part H (both sessions), part S, M1 to M5. `RULINGS-12.md` RU-338 to RU-340 and MEASURE-12's G-10 row (`:651`). `challenge-13-restraint.md`'s headings and its objections 6 to 11, to stay apart from it. The strip `fold/strip-row184-13.chromium.png`.

On `bl/dock/wi8` at `1ac730457` (src `d344b45af`), read only:
- `GlassDock.vue:405-480` (B);
- `useDockBody.ts:195`, `:318-337`, `:780-905`, `:1335-1380`, `:1386-1410`;
- `useDockState.ts:465-505`, `:590-608`, `:738-756`, and `git show 01bbb68e7` / `5fe1aa045` of the same lines;
- `useDockRunMark.ts:110-132`;
- `styles/dock.css:130-165`, `:270-292`, `styles/adaptive-legibility.css:125-145`, `styles/capsule.css:76-84`, `:166-180`, `styles/controls/tab-button.css:55-75`, `styles/controls/triggers.css:1-24`, `:55-70`;
- `git show c0bd3a0ad` (its dock and adaptive-legibility hunks), `git show cb1fa0c0f` (B's code lines, counted by `s8/codelines.mjs`'s rule: 32);
- `demo/__anim/mounts/dock-comp.vue`, `comp/{nav,chrome,rail}.stage.vue` (the toggle's seats);
- the harness's `m13/judge13.mjs` (the response, fade and staying-face clauses), `m13/inv13.mjs` (g10f), `m13/hasym13.mjs`, `m12/w1121b/longpress.mjs`, `m9/ink9.mjs` (launch, icon reader), the launch lines of `m13/fivey13.mjs`, `m13/owner13.mjs`, `m13/edge13.mjs`, `m13m/owner13m.mjs`.

Logs read (under the worktree's `measure/logs/`): `m13m-plant-s13-b.q29.{chromium,webkit}/owner13.proto.*.json`, `m13m/owner/owner13.m13.chromium.json`, `m13m/q29-{1440,390}-*/owner13.proto.*.json`, `m13m/cells12-ink-{p1..p4,cstep7,cstep8}.{chromium,webkit}.txt`, `m13m/g3rev.txt`, `m13-turn-xlate.txt`, `m13-press-halt{,-dpr2}.*.json`, `m13-node-press-halt.chromium.txt`, `m13m-rails.chromium.txt`, `m12m-rails.{chromium,webkit}.txt`, `m12-b8-rails.{chromium,webkit}.txt`.

**What is a reading.** *Record* quotes a file or log. *Source* quotes code. *Arithmetic* is mine over recorded figures. *Pixels* is my look at a strip. *Hypothesis* has no reading behind it.

Each objection was made, then judged again against the ruling's text and the evidence. Those that did not survive are at the end.

## The budget arithmetic

It holds against the source. Cures +6 to +31 (1+0+1+3+1+0+0+0+0 and 3+4+6+4+3+4+2+2+3), the dark step +0 to +3, 11.4.0's +2 to +4, removals −1 to −4: 6,658 + 6 − 4 = 6,660 and 6,658 + 38 − 1 = 6,695. B is 32 code lines in `cb1fa0c0f` by the counter's rule, so 33 to 39 with RU-384 and RU-385. The removals' lines are code lines: `adaptive-legibility.css:137` is one, and the pinned arm is three (at `useDockState.ts:750-752` on this source, see objection 9). The names: the tip's README documents `data-morphing`, `data-glass-dock-seat`, `data-anchor` and `data-capsule`; `names.mjs` counts the first three (`SURFACE_ATTRS`), so 80 by RU-63's method stands.

## Blocking

### 1. RU-384's witness bound fails a correct cure, and the dock at 390 already fails it. A failing cell sends question 29 back to the owner on a false reading.

- **The ruling.** "Every plate edge moves at most the largest per-frame step of the same open with B out (4.7 px at 1440, M3's `s13-b`) plus 0.5 px … 1440 and 390, both engines." The ready list repeats it: "its glass steps no more than the same open with B out, in every frame". RU-412: "If the cure does not hold every cell … the question goes back to him."
- *Record* (`m13m-plant-s13-b.q29.chromium/owner13.proto.chromium.json`, painted rows only). With B out the start edge travels 924.98 → 858.33 (66.65 px) with a largest step of 4.67 (light) and 4.94 px (dark); the end edge travels 33.35 px with 2.35 and 2.47. The steps are in proportion to each edge's travel.
- *Arithmetic.* With B cured, the plate keeps its folded box and grows from one edge only: the start edge travels 924.98 → 825, about 100 px, on the same spring. Its largest step is then about 4.67 × 100 / 66.65 ≈ 7.0 px (7.4 in dark), over the 5.2 px bound in every frame of the spring's peak.
- *Record* (`m13m/q29-390-hover.chromium/owner13.proto.chromium.json`). At 390 B already opens from one edge with no jump ("No step at 390", top line item 5): the start edge travels 280 → 180 and its largest step is 6.66 to 8.94 px in Chromium. That is what a correct B looks like, and it reads RED under this bound today.
- *Record* (`m13m-plant-s13-b.q29.webkit/owner13.proto.webkit.json`). In WebKit, A itself, with B out, steps 5.98 to 6.65 px on its rows (median row 10 ms, up to 20 ms). The 4.7 px figure is Chromium's at 8.3 ms rows; applied to "both engines" it fails the reference it is taken from.
- **Remedy.** Bound each edge by its own travel and the engine's row interval: an edge's step in a row at most (its travel ÷ A's start-edge travel) × A's largest step × (the row's interval ÷ A's row interval) + 0.5 px, per engine; or a continuity clause (no row's step over twice the mean of the rows either side, plus 0.5 px). Use the tip's 390 B cells as the GREEN reference and the tip's 1440 rows (33.3 px) as the plant. RU-412's return then reads a real failure.

### 2. RU-393 cures the crescent in dark only. The record reads the toggle's face under 3:1 in light too, on two docks in both engines, and on a third dock in dark. The ready list asks only the crescent.

- **The ruling.** "*Record*: M1's G-15 row: … 2.75 and 2.85 on the chrome dock in dark." "S writes it … for a toggle inside `.glass-dock` in dark." Ready list: "the toggle's crescent at 3:1 (RU-393)".
- *Record* (MEASURE-13 top line item 10): "2.75 on the chrome dock in dark and 2.85 in light". The ruling's Record puts both in dark.
- *Record* (`m13m/cells12-ink-p1.chromium.txt`). The toggle is the only icon the reader names `svg` (`ink9.mjs:145` names a Lucide icon by its class), and nav, chrome and rail each seat a `DarkModeToggle` in the dock (`comp/nav.stage.vue:72`, `chrome.stage.vue:106`, `rail.stage.vue:69`):
  - nav dark 2.45; chrome dark 2.75, **chrome light 2.85**; **rail dark 2.99**; **rail light 2.62**, folded and open.
- *Record* (`m13m/cells12-ink-p1.webkit.txt`): **nav light 2.89, chrome light 2.66 and 2.67, rail light 2.62 and 2.72**. M1's WebKit column says "the toggle 2.89"; the file's own summary line reads `minIcon 2.62`.
- The twelfth's glyphs read 5.03 or more (`m12m-ink-chromium.txt`). Every reading above is the new face. The Chromium figures are no-blur, but verify-13's one flagged read moved nav dark only from 2.45 to 2.68. Light was not read with the flags by anyone.
- So the cure as ruled leaves the sun under 3:1 inside light docks. Either the witness ("G-15's toggle cells") reads the light cells RED with no cure ordered, or the ready list's crescent line lets the light face through. WCAG 1.4.11, which the ruling's own Reason invokes, holds both.
- **Remedy.** H reads the toggle's face in both schemes on nav, chrome and rail, five grounds, with the flags. S writes the step each scheme needs inside a dock. The ready list reads "the toggle's face at 3:1 in both schemes on every dock that seats it". MEASURE-14 corrects M1's WebKit figure to 2.62 and names the rail. atlas's draft asks about the toggle in the rail, so the rail reading reaches a site.

## Major

### 3. RU-385's bound is Chromium's and fails WebKit's eased reference, and its baseline for "may not get worse" is the twelfth, an unpublished build whose shipped form already stepped.

- **The ruling.** "B holds gregg's figure dock under Reduce Motion with gregg's own branch in and out." Witness: "no frame stepping more than the reduced clock's largest step on the twelfth (10.3 px of 119.7) scaled to the travel", both engines. Reason: "a published site's shipped form may not get worse under a minor".
- *Record* (`m12m-rails.webkit.txt`, the twelfth's measured build, branch out at 1440): the eased plate steps 11.9 and 10.98 px of 119.71. The bound, 10.3 px of 119.7, fails the twelfth's own eased form in WebKit. Scaling by travel alone leaves the row interval out (WebKit's rows run about 10 to 20 ms, Chromium's 8.3).
- *Record* (`m12m-rails.chromium.txt`; MEASURE-12 `:651`): on the twelfth, gregg's shipped form (branch in) already stepped 112.63 of 119.7 px on the open and 108.67 on the fold (WebKit 147.76 and 83.81). The thirteenth's 216.6 of 239.4 is the same fraction. The plate step with the branch in is not new with B; the 48 px title move is.
- *Record* (`m12-b8-rails.{chromium,webkit}.txt`), which verify-13 cites as "the twelfth": its branch in eases (26.7 px) and its branch out steps (119.7), the reverse of `m12m-rails`. Which run is the baseline is itself unsettled.
- "Published" names v11.3.1. No seat has read rails12's gregg cells on v11.3.1's tree (`.m13-1131` is in the worktree).
- **Remedy.** H reads rails12's gregg cells on v11.3.1, branch in and out, 1440 and 390, both engines, and the witness bounds the tip against that release: the title and the plate per frame no worse than v11.3.1's, and eased where v11.3.1 eases. The plate's per-row bound scales by travel and the engine's row interval. If v11.3.1's branch-in plate steps too, it is printed as the host's, and the draft to gregg says so.

### 4. RU-387 restates a RED first-row clause into a relative one with no ceiling. A slower leaving fade would hold the glass as long as it likes and still pass.

- **The ruling.** "The glass and the seats start within two frames of the last leaving icon passing under 0.1." Plants: `s13-route` (the hold out) and the hold lifted at 0.05.
- *Source* (`judge13.mjs:654-655`). The 34 ms response clause was the one absolute bound on when the glass answers a route. On non-reduced cells the judge holds a fade to a floor (66.7 ms, `:416`) and to no ceiling; its 144 ms ceilings are the reduced branch's (`:596`, `:633`).
- So the restated clause is relative to the fade's end, and the fade's end is bounded by nothing. Neither plant lengthens the fade, so the gate cannot show that it would catch a 200 ms hold.
- *Record* (S1, `MEASURE-13.md:422`): the leaving seats pass under 0.1 at 79 to 89 ms; the glide then runs to 257 ms. *Pixels* (`strip-row184-13.chromium`): at 97 and 121 ms the right of the dock is empty glass with nothing moving. The hold is already the longest still span on the strip.
- **Remedy.** Keep an absolute ceiling beside the relative clause: the last leaving icon under 0.1, and the glass's first move, within the exchange window's own 0.1 crossing on the dock's clock plus two frames, in ms per engine (about 90 ms in Chromium on S1's reading). Add a plant that slows the leaving fade (the exchange clock doubled), RED on the ceiling.

### 5. RU-386 names two bounds for the face that comes back, 0.05 px and the plate edge's largest step, and the witness takes the looser by about a hundredfold without saying so.

- **The ruling.** (1) "judge13's staying-face clause reads from the reversal's first row on." (4) "The returning face keeps its painted offset and the counter-translate eases out with the plate's spring." Witness: "no face at 0.1 or more changes its offset against the plate's start edge between consecutive rows by more than that edge's own largest change between consecutive rows in the travel". Ready list: "no face at 0.1 or more stepping against the plate's start edge".
- *Source* (`judge13.mjs:557`). The staying-face clause is 0.05 px. The face that comes back ends its segment above 0.1, so judge13 calls it staying.
- *Record* (`RULINGS-12.md`, RU-338 as amended M5): the bound stays 0.05 px, because "at 0.5 px a cure that left a reversal frame 0.4 px off would read green".
- *Record* (`m13m/g3rev.txt`): the plate's start edge moves +3.92 to +4.92 px a row around the reversal. The witness's bound is therefore about 4 to 5 px a row.
- So (1) holds the face to 0.05 px and the cure in (4) moves it against the plate by design. The witness then admits a 4.5 px step in a single row at 0.4 opacity, with nothing reading continuity.
- **Remedy.** One clause, stated once: the face's offset against its region's carry follows the plate's spring with no row's change more than 0.5 px over the spring's own change that row (a continuity clause, so one-row pops fail), and a face meant to ride keeps 0.05 px. The plant set gains a cure that drops a fifth of the carry in one row, RED.

### 6. RU-399's cause is not what the per-take readings show. The pressed seat moves up to three times the fraction the halt drops, so the cure leaves takes over the witness's 0.05 px.

- **The ruling.** "At a halt the seats' counter-translate keeps the dropped fraction." Witness: "each pressed seat within 0.05 px computed". H's order has no cause read for it.
- *Record* (`m13-press-halt.{chromium,webkit}.json`, `|loop − written|` against `pressedMove`, per take on a seat):
  - Chromium take 4: moved 0.13 px, fraction 0.041 (248.959 → 249); take 8: 0.16 against 0.070; take 7: 0.35 against 0.262.
  - WebKit take 6: 0.17 against 0.069; take 7: 0.14 against 0.043.
  - Scale 2, WebKit take 1: 0.04 against 0.143.
- H3's "by about the loop's fraction" is the range's agreement, not the takes'. With the fraction kept, *Arithmetic* leaves 0.09 to 0.10 px on several takes, over 0.05. Something else moves the seat between the down and the up, for example the glide between the down's frame and the halt's write. That is unread.
- **Remedy.** H logs, per take, the seat's computed position and the loop's offset at the down, at the halt's write and at the up, and splits the move into the dropped fraction and the travel before the halt. S cures what the split names. Without that log the cure is built on a hypothesis.

### 7. RU-404's clause by frame reads the tip itself late on one Chromium take, and the ruling does not say how a take is judged.

- **The ruling.** "Clause (1) is the new target's first write in the first frame after the `pointerup`, by the rows' frame stamps." Witness: "the three swap cells, five takes, both engines". Plant: `ru339-xlate1`, "RED by frame".
- *Record* (`m13-turn-xlate.txt:29-36`): "turn-tip chromium: 8 takes write in the press's own frame, 1 later". The plants: `xlate1` Chromium 0 of 6 on time, WebKit 2 of 6; `xlate2` 0 of 6 and 1 of 6.
- The tip writes 1.0 to 3.5 ms after the `pointerup` (M1). Whether such a write lands before the next frame depends on where in the frame the `pointerup` arrives. So the per-take verdict carries the event's phase, and both the tip and the plants straddle it.
- On fifteen takes a rule of "every take" reads the tip RED on its own phase. A rule by count is not written.
- **Remedy.** Judge (1) by the build's path, not the phase: the write happens before the first frame callback that runs after the `pointerup`'s dispatch, read from the marks against the rAF stamp in the same task. Or name a count rule with the tip's rate beside it (for example, at most one late take in fifteen and the plant at four or more of six). Either way the tip's late take is read for cause and printed.

### 8. RU-390 compares computed values between the engines "at that frame", but the two engines are at different points of the open at the same wall time.

- **The ruling.** "H reads every painting layer of the plate … at that frame and at rest, computed, in both engines. If a computed value differs from Chromium's at that frame, S cures it."
- *Record.* M1's G-10 row: Chromium's ease starts 3 to 7 ms after the posture flip, WebKit's 21 ms after. H3 (`MEASURE-13.md:308`): the flip comes 123 to 153 ms after the pointer's entry, and the outline lands in 96 to 123 ms (Chromium) against 136 to 143 ms (WebKit).
- *Source* (`inv13.mjs:263-272`). g10f freezes each take at a fixed time after the act (0, 40, 80, 120 ms).
- So at +120 ms the two engines are at different values of the hover intent's flip and of `--dock-expand-t`. Their computed edge mix, face opacities and insets differ by phase alone, and the rule would send S to cure a difference that is only the timeline.
- **Remedy.** Compare at matched phase: record each frozen frame's flip time and `--dock-expand-t`, and compare WebKit's computed layers with the build's own values at that `t` (Chromium frozen at the same `t`, or WebKit's own frame at the same `t` from a second take). Only a difference at equal `t` goes to S. A pixel difference at equal computed values goes to the owner's Safari list as ruled.

### 9. RU-388's second branch keys the exemption on lines that are not the long press's open, and the `long` cell never runs them. RU-407's lines are stale the same way.

- **The ruling.** "The exemption keys on the long press's own open (the long-press path, `useDockState.ts:489-491`) and nothing else." RU-407: "The pinned arm (`useDockState.ts:743-745`) … (`:595-598`)."
- *Source.* On H's tree (`01bbb68e7`) `:489-491` is the `contextmenu` arm's `fireLongPress(); swallowLongPressRelease(e);`. On the measured source (`d344b45af`) the same numbers are the `pointercancel` and `dragstart` listeners and a comment. The long press's own open is `fireLongPress` (`:429`), armed by `setTimeout(fireLongPress, DOCK_LONG_PRESS_MS)` (`:445`).
- *Record* (H2's coverage, `MEASURE-13.md:275`): "Chromium's CDP touch raises no context menu, so `useDockState.ts:489-491` is unrun". `longpress.mjs:6-10` holds 600 ms by CDP touches in Chromium and by dispatched pointer events in WebKit, neither of which raises `contextmenu`. So the `long` cell opens by the timer.
- An exemption keyed where the ruling points would be exercised by no cell, and `long` would stay RED after it.
- *Source* (RU-407). On `d344b45af` the pinned arm is `:750-752` and `syncDerived`'s re-pin `:603-606`. `:743-745` is inside `collapse()`: `clearHoverIntent()`, `dismissedUnderPointer = …`, `setState("collapsed")`. The numbers are the census's, from the twelfth's source.
- **Remedy.** Key the exemption on `fireLongPress` (`:429`), whichever arm calls it. The `long` cell prints which arm opened the dock. Re-cite RU-407 at `:750-752` and `:603-606`. A ruling that cites source by line cites the ref it claims to have read.

## Minor

### 10. RU-381's witness logs a value that does not tell the renderers apart, and its list of readings not quoted omits G-10's frames.

- *Record* (verify-13's table, `:38-41`): the plate's computed `backdrop-filter` is `blur(11.2px) saturate(1.3) brightness(1.14)` under both launches. Logging it witnesses nothing. The renderer string does, but only at the moment it is read; a GPU process that falls back mid-run would not show.
- *Source* (`inv13.mjs:366`): g10f launches Chromium with no arguments, in H and in M. G-10 reads the plate's ink in frozen frames, a reading of the glass's look, yet the parts table keeps "G-10 frozen | stand", and RU-390 takes Chromium's no-blur 16 of 16 as its reference. The plate levels in the ink cells (`cells12-ink-p1`, "plate nav field dark open Site 1.492") are no-blur too.
- **Remedy.** Replace the computed filter in the witness with an in-frame check: the variance of a known high-contrast patch under the plate against the same patch beside it, which a blur lowers. Every strip and ink log carries that figure. G-10's frames and the plate levels join the readings not quoted.

### 11. RU-382 decides between 8 and 7 % by the median, where the chosen step's reading sits exactly on the floor.

- *Record*: Reports at 8 % reads 4.50 by both readers on one frame with the flags (verify-13). H's no-flag spread across runs and scales was 0.018 to 0.025 (`MEASURE-13.md:256`). A median of three at 4.50 allows a run at 4.49.
- This is the statistic, not the margin or the press, which `challenge-13-restraint.md` objection 1 raises.
- **Remedy.** The step holds if its lowest reading over runs, scales and readers is 4.5 or more; otherwise 7 %. The README and the drafts then say what every render reads.

### 12. RU-395 says it reverts `c0bd3a0ad`'s hunk but removes one line of it.

- *Source*: `c0bd3a0ad` added `adaptive-legibility.css:137` and also changed `dock.css:161` from `var(--dock-plate-collapsed-border, var(--glass-border-floating))` to a nested `var(--_dock-edge-collapsed-ink, …)`, with the comment at `:150-152`. v11.3.1 has no `--_dock-edge-collapsed-ink` (`git grep`).
- The ruling's Touches name only `adaptive-legibility.css:137` and the README. The fallback would then reference a property nothing sets, and the comment would describe a partner that is gone. The 2311 reader still decides the crash.
- **Remedy.** Touches add `dock.css:150-152` and `:161`, back to v11.3.1's form. Lines stay −1.

## Dropped on the second reading

- *RU-384's cause is a hypothesis.* Its arithmetic matches the recorded frame to 0.01 px, the carrier's `painted()` is `layout` plus each edge's `d` (`useDockBody.ts:318-327`), and a margin write moves the root without resizing it, so no ResizeObserver of the carrier's sees it. H logs it before S builds. It stands.
- *RU-400's cause does not explain 1.13 px.* `hasym13` reads the two gaps' difference (`room before` against `room after`), so a mark 0.40 px early and 0.34 px short gives 0.40 + 0.74 = 1.14 px. It stands.
- *RU-398 meets the bound by editing the README.* By RU-63's method a documented attribute is a public name, and the owner ratified deleting names no site uses (question 12). If the census finds none, the hook is private. It stands.
- *RU-394 misses the select and dropdown triggers.* Their base rule is `triggers.css`'s, and the ruling's lists cover it.
- *RU-392's `:1405` cure reads a test's reader around the edge.* An inset ring cannot paint outside the curve, so counting outside the ring keeps the test's subject. It is ordered on H's reading.
- *RU-386 rules RED before the two readers agree.* Its step (2) reconciles them before either is used.
- *RU-389's plant bites a different mechanism from the tip's failure.* The tip's own reading is RED at the open rest on the same cells, so the cell is shown to catch it.
