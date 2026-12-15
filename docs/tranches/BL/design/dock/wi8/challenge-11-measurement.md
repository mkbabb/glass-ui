# W-I.8: the eleventh rulings, challenged on measurement validity

2026-12-15 15:54 EST by this Mac's clock. Seat: adversarial challenger of `RULINGS-11.md`, lens measurement validity. Model: claude-opus-5-5 (asserted from its own system identity), in a seat written for Fable; the owner's order of 2026-11-19 puts every seat on Opus. I wrote none of the rulings, the measure, the verification or the source. I ran no browser and no build, changed no source and staged nothing. Every read below was a file read, a `git show`, `git log -S` or `grep` on the worktree.

**Read.** `RULINGS-11.md` in full. `MEASURE-11.md` in full but the step-10 drafts. `verify-11.md` in full. `ORCH-LINES-10.md`. `RULINGS-10.md` RU-210, RU-211, RU-219, RU-240. `RULINGS-9.md:100`, `:433`. `RULINGS-8.md:243`. `challenge-11-restraint.md` (to keep apart from it). On `bl/dock/wi8` at `56e443d95` (src `51be9b238`, `git diff --stat` empty between them): `useDockBody.ts:20-60`, `:230-260`, `:400-470`, `:560-720`, `:780-870`, `:920-935`, `:1150-1275`, `:1325-1360`, `:1370-1460`, `:1520-1602`; `useDockRun.ts:118-140`, `:296-300`, `:490-500`, `:580-725`, `:800-845`; `GlassDock.vue:355-440`; `styles/run.css:440-470`, `:596-612`, `:660-705`; `styles/shape.css:1-25`; `styles/dock.css:140-170`, `:255-265`; `springPresets.ts:84-92`; `v11.2.2:src/components/dock/composables/useDockRun.ts` (`openIndexOf`, `currentSeatOf`); `tests-visual/release-10-1-5.spec.ts:1280-1345`; `tests-visual/ro-loop.spec.ts:1-40`. In the measure folder (`.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/`): `harness/m10/ink10.mjs:1-25`, `harness/m10/corner10.mjs:1-14`, `:70-92`, `harness/m11/cells11.mjs:1-60`, `:93`, `:134`, `:430-451`, `harness/m11/dock-wi8.vue` (w-speedtest, w-ha), `harness/m11m/plant11m.py:25-40`, `harness/m11m/w1121.sh`, `harness/scenarios-m3/p3-seat-long-coarse.json`, `harness/scenarios-m5/p5-many-lift-fine.json`, `logs/m11m-ink-chromium.txt:1-45`, `logs/m11m-bites.txt:191-192`. `design/reduced-1121/tools/r3/verdict.py:1-60`. The demo page `demo/__anim/mounts/dock-wi8.vue:373-392`. Strip opened: `strip-q23-11.chromium.png`.

**What is a reading.** *Record* quotes a log or a document. *Source* quotes code. *Arithmetic* is mine. *Pixels* is my look at a strip. *Hypothesis* has no reading behind it.

Each objection was made, then judged again against the ruling's text and the evidence. Those that did not survive are at the end.

**The budget arithmetic** checks against the rulings' own figures: the additions sum to +47 and +162; 6,548 + 47 − 2 − 8 − 80 − 80 = 6,425 and 6,548 + 162 − 2 − 8 = 6,700; 1,684 to 1,959 over 4,741; 193 to 468 under 6,893; the fallback 25 to 55 fewer; 6,893 − 4,741 = 2,152; 116,665 − 111,736 = 4,929. Objection 21 is about what the range rests on, not its sums.

## Blocking

### 1. RU-277 clears a red by changing the quantity its threshold reads, and the new quantity blinds the overlap clause to every fill the dock paints

RU-277: "ink10 counts every ink ... The harness reads as ruled; this is the harness's red." RU-210, which it applies: "Under 0.1, the clause reads inks above 0.1 opacity, as corner10 does."

- *Source*, corner10's form: "opacity through the root over 0.1" (`harness/m10/corner10.mjs:8`; `op(e)`, `if (o <= 0.1) continue`, `:85-86`). That is an element's effective opacity.
- *Source*, ink10 already reads it that way: `paints = (e) => ... && !(num(e.eop) <= 0.1)` (`harness/m10/ink10.mjs:19`). RULINGS-8's clause is the same quantity: "no two seats above 0.1 overlap" (`RULINGS-8.md:243`).
- *Record*: the ink over seat 5's glyph is "seat#4 ... at opacity 1 with its background at 5.5 % of the ink" (`MEASURE-11.md:177`). At opacity 1, seat 4 counts under RU-210 as written. The red is the build's, read as ruled.
- To clear it, the 0.1 has to apply to the fill's own alpha. *Source*: inside a dock the hover fill is 6.5 % (5 % in dark) and the current fill 10 % (`styles/dock.css:261-262`); the run mark paints the current fill at 10 % (`styles/run.css:607-608`). Every hover and current fill is at or under 0.1. Only a pressed current seat goes over.
- RU-277's plant, "a fill at 0.15 opacity", is above any fill the dock paints at rest or on hover, so its bite says nothing about the dock's own fills.
- The judge changed is ink10 itself ("its m11 copy"). It also reads RU-276's 14 px overlap ("seat 0's fill over seat 1's glyph", `MEASURE-11.md:483`, `:593`) and fill1's overlap, which is the mark at 10 % ("ink overlap 22.15", M3). Read on the fill's alpha, both can turn green with no source change, and `ru210-nodip` ("RED once the overlap is cured") can then never bite.

**Remedy.** Strike RU-277. ink10 stays as it reads, and the 184 px route's overlap stays G-4's red. If the ruling seat thinks the owner cannot see a 5.5 % fill crossing a leaving glyph for a row, RULINGS-8's own route applies: "If the strip shows that the overlap paints nothing the owner can see, the next ruling round takes it with the strip, and nothing is built on a guess." If a fill bound is wanted, state it as the step the fill makes on the glyph's pixels, and plant it at the dock's own hover fill (6.5 %), not above every fill it paints.

## Major

### 2. RU-272's hypothesis is contradicted by the source: the leaf walk never runs on a dock that has not changed posture

RU-272: "*Hypothesis*: the flag is decided once, from a face not yet laid out or from the first face, and is never read again." Its two branches are "`readLines` runs on every sync where `changed` holds" and a restated sentence for a tall leaf. Its plant is "lines read on posture changes alone (the tip's form), RED on w-xf and speedtest".

- *Source*: `readLines` reads `const face = open ? openFace : closedFace; if (!face) return;` (`useDockBody.ts:691-692`). Both start `null` (`:236`, `:256`) and are set only by `postureFaces` (`:1528-1530`).
- *Source*: `postureFaces` has one caller, `GlassDock.vue:426`, inside `watch(visualExpanded, …, { flush: "pre" })`, which is not immediate. `visualExpanded` is `alwaysExpanded || expanded` (`:361`).
- w-xf is `:collapse="false"` (`dock-wi8.vue:380`), and the harness's speedtest strip is `:collapse="false"` (`harness/m11/dock-wi8.vue:1265`). Their posture never changes, so `openFace` stays `null` and the walk returns before reading a leaf, on every sync.
- *Source*: both faces are more than one line by the tip's own sentence. w-xf's face is a header row over `text-micro` rows (`dock-wi8.vue:383-388`). Speedtest's is a pill row over a progress row. Each has a leaf wholly below the tallest, which `:713` classes as more than one line, once the walk runs.
- So the record's "The leaf walk classes these faces as one line" (`MEASURE-11.md:13`, M8) is wrong: the walk never walked them. Neither branch cures it, since the face is still `null`. The plant, "the tip's form", stays RED after branch 1's cure, so it cannot separate cure from tip.
- The same holds for any folding dock that mounts open (R-2's rest-open dock on touch): its open face's lines are not read until its first fold.

**Remedy.** Rule the cause from source. The walk reads the face that shows from mount (the posture faces registered at mount, or the face read from the posture), not only after a posture change. Add a dock mounted open with two lines that never folds, and a coarse-pointer dock that rests open, to corner10's cells. The plant is the posture faces left unset until the first posture change. Keep H's per-sync log, which should also print whether `face` was `null`. Re-estimate the lines on that cause.

### 3. RU-270's restated archive line admits a value the carrier reads back before it writes it, a candidate cause for G-4's swap corners

RU-270 restates G-12's archive as "every `--dock-*-px` a rule reads is written in `src`", 15 of 15, since the carrier writes `--dock-plate-cross-px`.

- *Source*: a one-line pill rests at `--dock-cap-rest: calc(var(--dock-plate-cross-px, …) / 2)` (`run.css:702`), the root's `border-radius` (`shape.css:13`).
- *Source*: in each sync the carrier reads that corner first. `const rNext = restRadius(el, w, h)` (`useDockBody.ts:799`) reads `getComputedStyle(el).borderTopLeftRadius`. Only later does it write the new cross: `writeOutputs(el, next, posture)` at `:818` (first sync) and `:932` (a change).
- *Arithmetic*: on a sync whose cross grows, `rNext = min(newCross / 2, oldCross / 2) = oldCross / 2`, and `rTo = rNext` (`:835`). The travel targets the old corner. At rest the plate's inline `border-radius` is removed (`:1329-1330`) and the CSS corner, now `newCross / 2`, takes over in one frame. A shrinking cross clamps to `h / 2` and is right.
- *Record*: "The swap cells' pill corner leaves half the cross on 3 to 48 rows (worst 11 to 12.23 px)" (`MEASURE-11.md:12`). w-xf's four faces rest at corners of 32.36 to 49.64 px (`:607`), so a swap that grows the face moves the rest corner by up to 17.28 px. RU-272 puts these corners on the line sentence. The read-before-write order is a second cause that is not on the list.
- RU-35's line ("no rule reads … `--dock-plate-cross-px`") would have kept this loop out. The restatement keeps the written-ness half and drops the rest.

**Remedy.** H logs, per swap sync, the corner `restRadius` read, the `--dock-plate-cross-px` it read through, and the box's cross that sync holds. The archive line adds: no carrier read in a sync depends on a value that sync writes later. Or the carrier takes a one-line pill's rest corner from the box it reads (`h / 2`) and the rule stays for paint at rest. The corner clause's plant is the tip's read-before-write order, RED on a growing swap.

### 4. RU-279 places the forced layout in 11.2.2's published code. It came with S1, and the cure changes the published centring's predicate

RU-279's REMOVES row: "the open-seat predicate's `getClientRects` | … | none (it came with M0, published in 11.2.2)". `MEASURE-11.md` M8: "`useDockRun.ts:137` from `:823`, the run's own read, which M0 brought with 11.2.2's centring."

- *Source*: `git log -S "getClientRects().length > 0" -- src/components/dock/composables/useDockRun.ts` gives one commit, `a8eeea00e` (S1). Its diff adds `&& marked!.getClientRects().length > 0` to `openIndexOf`, and moves `currentSeatOf` onto `openIndexOf`.
- *Source*, v11.2.2: `openIndexOf` (`useDockRun.ts:104`) reads no box. The rendered test lived in `currentSeatOf` (`:523-525`, from `57e24e864`, the centring), which runs when the run centres, not in `rove`.
- So the read in `rove`'s mutation path (`:823`) is S1's, not M0's, and G-11's red is a regression S1 made. The REMOVES row's "reverts none" and "published" are wrong.
- RU-279's cure replaces the rendered test with "no inactive `DockLayer` ancestor" for both the tab stop and the centring. 11.2.2's centring skipped any current element with no box, hidden by any means. A current link hidden by a page's own `display: none` outside a `DockLayer` would now be centred on. The witness lists 11.2.2's units (PagerDots, a seat around a current link), none of which hides a current element outside a layer.

**Remedy.** Correct the record and the REMOVES row: it reverts that line of S1, `a8eeea00e`. Then either restore 11.2.2's split (`rove` reads no box; the centring keeps its rendered test, read only when it centres), which is 0 lines and published behaviour kept exactly; or, keeping RU-239's one predicate, add a witness with a current element hidden outside any `DockLayer`, read against 11.2.2's centring.

### 5. RU-282 builds a cure on an unread cause, and the source contradicts its premise

RU-282: "A region delivery at rest is a box change the carrier observes … and the fit reads that delivery's entry sizes … not only trigger frames. About +3 to +10." Plant: "the fit decided on trigger frames alone (the tip's form)".

- *Record*: "`w-pwords` regressed from MEASURE-10's GREEN … (cause not read)" (`MEASURE-11.md`, M8). H's order (`RULINGS-11.md:438-455`) has no item that reads it.
- *Source*: every sync decides the fit. `sync` calls `fitRun` near its head, whatever the reason (`useDockBody.ts:741-768`). An observer delivery at rest calls `sync("ro")` (`onResize`, `:1393-1397`), unless every entry matches its held size (`:1396`). So "trigger frames alone" does not describe the tip, and the plant has no form distinct from it.
- *Record*: RULINGS-9 let the fit memory go "only if its removal adds no forced layout … on fit7 and w-pwords" (`RULINGS-9.md:100`). H5 read only the many-dock frame, S7 removed the memory, and w-pwords regressed in the same pass. S1 (the window and the parent observation) and S3 (a resize at rest marks the box stale and reads nothing) also touch it.

**Remedy.** Add w-pwords to H.4: per sync, the reason, whether `onResize` returned at `:1396`, `fitRun`'s port, span and fit, and the window written. Read it on M0, S1, S3 and S7's builds. If S7 caused it, RULINGS-9's condition failed and the memory comes back. The cure and its plant follow the reading. RU-281 (i) may cure it as well, since a root that keeps the host's room is told when the room changes.

### 6. The toolbar's forced-layout clause is printed "cannot fail", but the plant's bite is in the same reading, and RU-259's positive control is ordered nowhere

RU-259: "11.1.3's cure was the forced layouts, and those are Chromium's to judge once a positive control bites (RU-293)." RU-293: "The toolbar's forced layouts: printed. The at-rest sync back reads 119 layouts and none forced, so on this build the at-rest sync forces nothing."

- *Record*: the tenth tip, whose at-rest sync is the plant's state, traces "120 layouts (three a step) and none with a stack" (`MEASURE-11.md:145`). The eleventh tip traces 80 over the same 40 steps, and the plant 119 (M1, the toolbar row). The at-rest sync adds one layout a step, which is the work 11.1.3's cure took out.
- *Source*: the clause counts only a `Layout` with `beginData.stackTrace` (`harness/m11/cells11.mjs:443`). The plant's extra layouts carry none, so the clause discards the one difference the plant makes.
- RU-293 orders no positive control, and H.2's plant list has none for this cell. RU-259 points to a control that does not exist.

**Remedy.** State the clause on layouts per height step, with `ru194-atrest` as its plant (119 and 120 against 80 is a bite). Keep the stack clause beside it, with a positive control (a box read after a style write in the resize handler at rest) that shows the reader can label a forced layout in this cell.

### 7. RU-262 judges rows 09 and 12 by equality with v11.2.2, whose form is the deleted copies and which fails three of the five variants

RU-262: "v11.2.2's build as the base … and the merged build as the cure. A row passes where the merged build holds what v11.2.2 holds."

- *Source*: `verdict.py` prints "`base | cure` for light and for dark, each in sum.py's words" per cell, step, element and property (`reduced-1121/tools/r3/verdict.py:1-6`). It prints no verdict. Equality is a reader's judgement.
- Rows 09 and 12 ride on GM-12's plate cross-fade. On v11.2.2 that is the plate copies under `data-fading` (H5: "up to 10 plate copies"). RU-278 deletes them and draws a second plate instead. The elements `verdict.py` lines up do not exist on both trees.
- *Record*: v11.2.2 fails `rmvar`'s shadow, filter and shadow-off variants by its copies (`MEASURE-11.md:289`). "Holds what v11.2.2 holds" would fail the merged build wherever it is better than the base, and pass it where it shares the base's faults.

**Remedy.** Judge rows 09 and 12 by their published clauses on the merged build (a page's `box-shadow` shown once and keeping its `!important`; a seat's own `filter` stays the page's; a page's inset ring fades out with the old outline and in with the new), with v11.2.2 printed beside. `rmvar` already reads these. Equality with v11.2.2 stays for rows whose mechanism M0 carried unchanged (row 06's cells).

### 8. G-10's witness for the reduced fold reads the outline and not the glass inside the overlap, which the published entry promises

RU-278's form: "inside the overlap the glass holds at full strength, with no doubled tint." The published entry (RU-240's record, `CHANGELOG.md:800-815` at v11.2.1): "Where its closed and open shapes overlap the glass holds at full strength."

- RU-278's witness: "the outline outside the overlap passes from old to new over the reduced clock, never in one row; `rmvar`'s five variants." No clause reads the glass inside the overlap.
- Two translucent plates over one region can double the tint and the blur, or dip if both fade. That is what the owner would see ("why is this dock so transparent"; "NO overuse of shading"), and the outline clause cannot see it.
- WebKit runs without blur here, so a blur clause is Chromium's alone; tint can be read in both engines.

**Remedy.** Whichever form the orchestrator rules (`challenge-11-restraint.md` objection 1 argues for RU-276's ease), add a per-row clause: the plate's ink inside the overlap stays at the rest plate's ink within a stated step, in both engines, with blur read in Chromium. Plant: both plates painting at full strength inside the overlap, RED.

### 9. RU-305 sends the owner a 1.00 reading whose cause is unread and which the same log contradicts

RU-305: "on the white grid page in light a hovered Home reads 1.001 against the current Reports … Question 23 gives the 1.00 reading and the q23 strip again." This agrees with `challenge-11-restraint.md` objection 2. My reading adds one line.

- *Record* (`logs/m11m-ink-chromium.txt:17-24`): on the grid page in light, the mark Reports reads 1.299 off the plate, more than the flat page's 1.245, where hover against current is 1.078. *Arithmetic*: with the same fills, a stronger current step should stand further from the hover, not equal to it. The 1.001 is inconsistent with its own cell.
- *Pixels*: `strip-q23-11.chromium.png` is the warm figure page, labelled 1.06 to 1.09. No strip holds the grid cell.

**Remedy.** Read the 1.001 for cause before question 23 quotes it (the samples' sites, the ground under each, the hover settled). Compare each fill's step against its own local ground, as the mark and hover lines already do, rather than two raw pixels over a ground that varies. Quote it only with a frame of the same ground.

### 10. RU-268 (c) measures "lines no cell runs" with the drive RULINGS-9 found misleading, and V8 cannot see the CSS the budget counts

RU-268 (c): "V8 coverage over the 53 unit files and 11.2.2's four browser files … a line with no asker and no cell goes."

- *Record*: RULINGS-9 on H12's coverage: "'Never run' is the drive's count, not the measure's: G-14's ancestor-zoom tests, G-10's reduced-motion cells and g4-scroll's cell run three of `useDockBody.ts`'s groups" (`RULINGS-9.md:433`). The same drive is ordered again.
- The code-line counter counts `styles/*.css` (S2's "`capsule.css` −113", S5's "`dock.css` +5"). V8 coverage does not cover CSS, so every CSS line reads "no cell runs".
- It is a deletion criterion. A line reached only by a G-14 spec or a harness cell, whose blamed commit is a merge or a refactor, can read "no asker and no cell".

**Remedy.** Take coverage over the gates the ready list reads: Playwright's JS coverage on G-14's specs and the harness cells (Chromium), beside the units. Leave CSS out of the coverage table and read it by selector use. A line is a candidate only if none of them runs it.

## Minor

### 11. RU-286 lists a cause of the wrong sign, and the floor and the judge measure different events

- *Source*: the scenario marks `retarget`, then clicks (`scenarios-m3/p3-seat-long-coarse.json`, the last three steps). A mark before the aim makes the measured leg longer than the aimed one, so "the leg measured from a mark before the aim" cannot explain a leg 20 to 30 ms short.
- *Source*: `legFloor` solves x(T) = 0 at T = 0.167 s (`useDockBody.ts:32-44`), so it floors the first zero crossing. The judge ends the leg where it lands. With the dock spring (response 0.3, damping 0.88, `springPresets.ts:87-89`), a floored leg crosses with speed and comes within any landing band before 167 ms.

**Remedy.** Drop the wrong-sign cause. State the leg as one event in the source and the judge: either the floor solves for the judge's landing band, or the judge reads the first crossing.

### 12. RU-285 takes a median of three runs to settle a gap between two readers

*Record*: 5Y reads 4.49 in the ink log and 4.51 on the q21 strip (verify-11, item 14). These are two readers on the same build, not two runs of one. Three runs of the ink reader on a still page will likely repeat 4.49. **Remedy.** Read 5Y with one reader on one frame, print both readers' figures, and state the rule for a reading within their spread of 4.5 (for example, listed if either is under).

### 13. RU-291's 0.5 px bound on ink is at the instrument's resolution

*Source*: `cells11.mjs` opens its contexts with no `deviceScaleFactor` (`:134`), so each ink edge is read on whole device pixels, and the clause differences two rooms. `band11` reads at device scale 2. The fault the clause guards (LF-14's three-pitch seat, its content at its start) is tens of pixels. **Remedy.** Read `hasym` at device scale 2 with coverage-weighted ink edges, or bound it at one device pixel.

### 14. RU-264's label form still names a corner it has not checked

"'a full capsule' where they agree within 0.5 px, else 'a one-row corner, N px'." A corner that is neither half the cross nor the one-row corner (`min(--radius-dock, --dock-cross / 2)`) is labelled "a one-row corner". **Remedy.** "A one-row corner" only where it equals that value within 0.5 px; otherwise "a corner of N px".

### 15. RU-273's judge reads each seat's border radius, but the current fill is painted by the run mark

*Source*: in a marked run the current fill is `.dock-run-mark`, with its own `border-radius: var(--dock-run-mark-r)` and `background: var(--dock-control-active-bg)` (`run.css:600-610`); ink10 names "the run's mark (the current seat's fill)". The plant (a seat at `border-radius: 0`) bites on geometry even where the seat paints nothing. **Remedy.** The curve reads what paints at the corner: a seat's own background, the mark, and glyph ink. The plant is a square mark or a filled square seat.

### 16. RU-254's single-knob witness covers the static dock only

The one-level rewrite changes `--_dock-edge-by-expanded` for every dock (`dock.css:156-160`), and RU-254 says a live dock's folded end "stays `--glass-border-floating`". No cell reads that. **Remedy.** Add the live single-knob cell, both engines and themes.

### 17. RU-293 prints g4-scroll's "from rest" and ru140-out's head row with no reason, against RU-255's own rule

RU-255: "A plant must remove the behaviour its clause names." g4-scroll bit G-4's "from rest" line on the tenth tip (`RULINGS-10.md:343`) and does not on this build (`logs/m11m-bites.txt:191-192`). Its re-anchored form disables one `centreCurrent` call (`plant11m.py:31-32`, `useDockRun.ts:658`). The line guards the centring's glide, which the owner flagged on 7 December. **Remedy.** Read why each stopped biting (another path that centres, or the plant's site), and plant every path, as RU-255 does for G-1.

### 18. RU-281's line that Home Assistant "reads the same box as on 11.2.2" has no witness

The Home Assistant draft promises it ("I'll confirm it"). Under (i) the glass is shorter than the root by up to one pitch, centred, so a host that aligns by the box sees the glass inset from where it placed it. **Remedy.** A cell: the root's box against v11.2.2's on the invitation-form page and on Home Assistant's composition, ±0.5 px, with the glass's inset beside it.

### 19. RU-292 names no plant

"*Witness.* `ringd` whole on every frame that paints the ring at 0.1 or more" has no plant, against the ready list's "each with a plant that bites its own clause". **Remedy.** The tip's region clip, with no room for the ring's reach, read as the plant.

### 20. RU-263's label from the DOM should read effective opacity in the shot's frame

The fault it cures was a frame taken before the dialog's entry finished. A title's own computed opacity can be 1 while its dialog is mid-fade. **Remedy.** Read the title's opacity through its ancestors (as ink10's `eop` does) in the frame the shot is taken, or check that the title's ink is in the crop.

### 21. Question 26's projection rests at its low end on 160 lines of unread removals, and two ordered cures have no estimate

6,425 assumes the walker (−80) and `useDockRun`'s duplicate reads (−80), neither read. Without them the low end is 6,585. RU-274's lane cure and RU-276's overlap cure carry no estimate. **Remedy.** Print the projection with the read and unread removals apart, and give the two cures a range, before question 26 quotes it.

## Dropped on the second reading

- *RU-271's cure covers only regions read on the first sync.* A region an outlet mounts later at rest changes the root's box, the carrier glides it, and that travel's settle clears `fresh` (`useDockBody.ts:1353-1356`). The four witness cells cover the case that fails.
- *RU-280's mechanism is stated as source without a reading.* The ruling's reason (a dock cannot observe a box its own writes resize) stands on its own, and H.4 reads ro-loop with the observation out alone. The source gives a second mechanism that supports the same cure: `heldOf` returns `null` for the parent (`:1381-1386`), so any delivery that carries the parent passes RU-38's guard (`:1396`). That fits the record's "as the guard-removed control does".
- *RU-281's cause (c) is confounded with the run's scroll position.* MEASURE-11 reads `:1319` failing with the run scrolled and `p5-many-lift-fine` passing at its start. The scenario caps the stage, an ancestor (`scenarios-m5/p5-many-lift-fine.json`), while `:1319` caps `.glass-dock` itself (`release-10-1-5.spec.ts:1324-1326`). The source supports RU-281's reading.
- *RU-276's lower bound of 100 ms.* No reading shows it misjudges a cell.
- *RU-260's arms plant may not bite on the merged tree.* It is read on the build, and the ruling gives the readings that follow.
