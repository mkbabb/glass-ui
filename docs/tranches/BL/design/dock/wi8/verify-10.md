# W-I.8: the tenth pass, verified

2026-12-08 04:11. Seat: adversarial verifier of MEASURE-10. Model: claude-opus-5-5 (asserted from its own system identity), in the seat written for Fable; the owner's order of 2026-11-19 puts every seat on Opus. I built nothing, changed no source and staged nothing.

I ran no browser cell. What I ran, each under `~/.claude/guard/guarded --light`:
- `harness/s8/codelines.mjs` and `harness/m7/names.mjs` on `v11.1.0`, `fd6dc77cc`, `v11.2.0-rc.5`, `v11.2.0` and `413bf02d4`;
- `cloc` over `git archive` copies of `src/components/dock` (tests left out) in the session scratchpad;
- one vitest run on a `git archive` of `fd6dc77cc` in the scratchpad: v11.2.0's six published dock test files laid beside the tip's own, `--maxWorkers=2`.

I did not rebuild G-16's fixture. The disk had 58 GB free, under the guard's 60 GB clear line, and the fixture's inputs can be checked without a build (below). Paths starting `logs/` or `harness/` are under `.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/`. The strips are in `docs/tranches/BL/design/dock/wi8/fold/`. The branch head is `413bf02d4`, equal to `origin/bl/dock/wi8`.

## Verdict

**NOT READY holds.** Code lines, G-16, the names, G-11, G-2, G-4, hard cell 5, G-13's face and corners, G-14 and G-12 each fail by their logs. None of the refutations below turns the build ready. What does not hold:

- G-15's red on the loose control: RU-155's own witness is met in part M's own logs.
- Five GREEN lines have no plant read on this build, and the top line's list of gates without a biting plant omits them.
- The fit memory is kept on a witness that did not run.
- Question 26 goes to the owner without a line-by-line reading of M0's 671 lines. 108 of `capsule.css`'s code lines read variables nothing on the tip writes.
- ORCH-LINES-9 line 8 is not applied. Hard cell 1 is called GREEN without atlas's films, and the owner's page repeats the premise line 8 refutes.
- 11.1.3's toolbar-resize cure is recorded as carried by the carrier. The carrier does not carry it, and its test went with the measure.
- RU-146's browser witnesses did not run.
- Smaller items:
  - RU-150 is narrowed for per-frame side cells;
  - ORCH line 5's WebKit leg is counted GREEN on a row that cannot fail;
  - S7 broke two published tests, and no record names the cause;
  - one restated 11.2.0 test inverts its expectation;
  - one strip shows the wrong seat as selected;
  - six misstatements on the top line and the owner's page.

## What stands

- **The code lines.** My recount matches MEASURE-10's:

  | ref | the measure's counter | `cloc` | files |
  |---|---|---|---|
  | v11.1.0 | 4,741 | 4,743 | 44 |
  | `fd6dc77cc` (and `413bf02d4`) | **5,771** | 5,773 | 44 |
  | v11.2.0-rc.5 | 6,248 | 6,250 | 45 |
  | v11.2.0 | 6,248 | | 45 |

  The tip is 1,030 over, and outside `src/components/dock` it changes 24 files by +148 −100 against v11.2.0. No dock code was moved out of the counted directory.
- **The names.** `names.mjs` reads 80 on the tip, 80 on v11.1.0 and 83 on v11.2.0-rc.5 and v11.2.0, where rc.5 adds `run`, `hoverIntent` and `#capsule`. A hand check of `GlassDock.vue`'s `<slot>`s and `index.ts`'s exports at the three refs agrees. RED by 2.
- **G-16's fixture, both sides.**
  - `harness/m8/g16fix/main.js` and its config last changed in `89466c11f` (2026-11-17), before v11.1.0's 104,297 B read (`logs/pm-g16-m9-v1110.json`).
  - The main checkout's `node_modules/.package-lock.json` dates from 2026-11-11, so vue 3.5.40 and reka-ui 2.10.1 are the same on both sides.
  - The tip's 106,775 B (`logs/pm-g16-m10m-cand.json`) and v11.2.0's 111,654 B are read by the same script. The unused plant adds 0 B, and the used one 2,580.
- **The loads.** In `logs/m10-load.log`, every run on 7 and 8 December started at 35 or under. The highest are `plant-g13-tabsvg.webkit` at 35 and four at 34. The one take over 36 is H4's own planted reading of 40, which did not count.
- **G-11.** `logs/m10m-hard7.txt` reads as the top line says:
  - arm over one style recalculation in 48 of 48 morphs;
  - hitch 5 of 40, all on w-flow's unfold at 17.56 to 19.00 ms;
  - one trigger frame over the bound at 1x (w-seat's fold);
  - 1 and 5 forced layouts at `useSelectionGroup.js:1:974`.
- **G-14.** `logs/m10m-g14cmp.txt` gives 36 failures on the tip and 10 that master's snapshot lacks, as listed.
- **The units.** 128 files, 1,266 passed and 3 expected failures. The ninth's run had 93 files. The directories in `harness/s10/units10.sh` take in every test file M0 brought under `tests/components/custom/dock`.
- **The plants.** The bite ledger (`logs/m10m-bites.txt`) matches M3's table, line for line, where I compared:
  - G-1's four;
  - G-7, G-8's three and touchcure;
  - G-13's seven;
  - G-15's two, level8's three, xf-outguard, mark, ru127-hold, ru140-out and g4-openseat;
  - facerule, g6-overflow and hc3 not biting.

  M3 reads g1-presshold's tip as one failing unit line, but that line is the regex matching `"heldFoldAtMs":null`. The unit passes on the tip (`logs/m10m-plant-tip-g1-presshold.txt`).
- **atlas's head row.** `logs/m9m-atlashead-m10m.{chromium,webkit}.json`, 20 cells per engine: the folded box is 52 by 52, with 0 px² over the title, the legend, the link and the plot, and a largest shift of 0. The gap on the literal reservation is not logged, as item 15 says. The open dock covers 1,623 to 1,849 px² of the title's text at 375 and 390. atlas's conditions allow that (ORCH-LINES-8: "Open, the dock may grow over the title's row while it stays open").
- **The one-glyph faces.** `logs/m10m-cells-{chromium,webkit}.log`: pill, chrome, w-pill and w-card fold 56 by 56 at 1440 and 60 by 60 at 390, each glyph at 36 and 39.59. w-vert folds 64 by 64 and 68 by 68 at a 12 px pad, concentric. The 56 in RU-140 as amended assumed the horizontal pad, and RU-139's last clause lets 11.1.2's vertical form win. Part S leaves that conflict to the orchestrator, and it stays open.
- **RU-141 on this build.** `logs/m10m-cells-webkit.log:90` and the Chromium line read the same: open, the root spans 222 to 326, and Table (226 to 270) and Filters (278 to 322) lie inside it.

## Refutations, each judged twice

### 1. G-15's red on the loose control does not hold (major)

Part M's own `nofill9` reads, `logs/m9-nofill.m10m.{chromium,webkit}.json` against `logs/m9-nofill.m10m-v11.0.2.{chromium,webkit}.json`:

- The loose Layers seat's computed background is the same string on both builds. In light it is `color(srgb 0.20397 0.148263 0.0829736 / 0.18)`, and in dark `oklab(0.926146 0.00162765 0.00610709 / 0.14)`.
- On the flat ground both builds read 1.418 in light and 1.361 in dark in Chromium, and 1.417 and 1.362 in WebKit.

RU-155: "If they are equal, the two readings differ by ground and the cell reads both builds on one ground … *Witness.* computed fills equal; the contrast on one ground within 0.01." Both conditions hold, to 0.000. The top line's item 11 and the owner's page instead cite the warm-page 1.276 against 1.316, which is the two-ground reading RU-155 sets aside. The owner's page also says the control "stands 1.28 to 1 off the dock", but it is the loose control, outside any dock.

*Second read.* The nofill cells are pixel and style reads on one ground, so RU-150 does not void them in WebKit. The refutation stands. G-15 still has two open items: RU-179's plant (refutation 2), and the w-segpair gap's cause, which part M prints as "not read" although H7 item 8 read it on the ninth tip.

### 2. Five GREEN lines have no plant read on this build (major)

M3's plant list (`logs/m10m-q.log`) holds none of these:

| ruling | plant the ruling names | line the top line counts GREEN |
|---|---|---|
| RU-139 | "end padding back at 12 px, RED by 4 px" | concentric ends, 0 px on 11 cells |
| RU-143 | "the near-and-slow test back, RED on the backward step" | hard cell 4 on the folds |
| RU-179 | "the press layer removed from a segment inside a dock, 1.00, RED" | the segmented press within 0.01 of nav's |
| RU-141 | "the two lines out, 28 px again" | PlateDock's seat holds both seats |
| RU-165 (ready list) | "today's trigger padding and chevron RED" | O-427's HA form |

Each red state was read only on the ninth tip, `a5a4fe546` (H7, H8), which is a different build. The ready list asks for one build with a plant that bites in each engine a gate claims. Item 14's list of gates lacking a plant omits all five. For O-427, MEASURE-10 calls `w-ha&chev=ha`'s 24.60 px "the RED that form is meant to read". That variant adds Home Assistant's own `ChevronDown`, which is not today's trigger padding and chevron.

*Second read.* g4-openseat does bite for O-427 in both engines, so only the HA form's own plant is missing there. The other four lines name no other plant. The refutation stands.

### 3. The fit memory is kept on a witness that did not run (major)

S4 keeps RU-54's fit memory because, without it, "at 4x, 4 forced layouts in the two frames after, against 1", and "The many-dock first frame, the case RU-54 keeps it for, was not read here."

- `logs/s10-s4-hard7.txt`: the 1 and the 4 are all at `(anon)@useSelectionGroup.js:1:974`, the segmented control's indicator, not dock code.
- Part M's tip keeps the fit memory and reads 5 at 4x at the same site (`logs/m10m-hard7.txt`).
- The REMOVES condition is "its removal adds no forced layout in G-11's frames or the many-dock first frame". The difference between 1 and 4 is spread at a site outside the dock, and the many-dock frame was never read with the memory out.

So the 21 lines stay on no reading.

*Second read.* The fit memory does no harm, but RU-130 asks that each block either has a reading or goes. The refutation stands.

### 4. Question 26 goes to the owner with an incomplete reading (major)

H10's line-by-line reading and its projection (about 5,056 to 5,093 lines) are on `a5a4fe546`. M0 then brought +671 lines, and part M reports per-file gains with no removable reading.

- **`capsule.css`** (+212) is the largest of them. 108 of its 212 code lines sit in rules keyed to `[data-morphing]`, and they compute the capsule's parting from five variables: `--dock-capsule-px`, `--dock-capsule-clip`, `--dock-capsule-reach`, `--dock-morph-origin` and `--dock-size-scale`.
- **The five variables.** `git grep` on `fd6dc77cc` finds no write of any of them in `src/`. Each appears only in comments or inside `var()`.
- **M0's own record.** It says "No ruling builds it on the carrier."
- **RU-130.** "What goes is code that carries no asked-for behaviour."

The owner's page, at question 26, says "The list of behaviours, with who asked for each, is in `MEASURE-10.md`", and that list does not cover M0's lines. RU-169 asks for the tenth's completed reading, and part M did not complete it. How many of these lines can go is not read.

*Second read.* Some lines in these rules may still matter. With the capsule's length at 0, `--_dock-main-m` reduces to 1, so the plate's scale computes to 1 and nothing paints differently. The claim is limited to "not read". It stands.

### 5. ORCH-LINES-9 line 8 is not applied (major)

Line 8 (2026-11-28) says: "RU-136's premise is refuted. atlas's production films … show a released page whose dock pushes its row … The tenth pass reads RU-136 and choice 35 again with that fact, and the dock-redesign minor's hard cell (the layout box stays) takes atlas's films as its witness."

- **No citation.** MEASURE-10 never cites line 8, MB-21 or the films.
- **Hard cell 1.** It is counted GREEN on `w-atlas-preset` alone, with every out-of-flow dock printed "cannot fail".
- **q14.** The same build pushes an in-row legend 33.34 px in one frame, on the open and on the fold (`strip-q14-10.chromium.png`).
- **The owner's page, question 14.** It says "atlas has moved its figure docks to the head row, where nothing moves". That is RU-136's premise. The films show production's figure docks in the head row pushing it (`design/dock-frames/inbound/atlas-2026-11-23/README.md`, A1 and A2: the figure 64 px, the charters dock 84 px). Nothing moves only in the ControlsDock form atlas has yet to adopt.

*Second read.* The films show production jumping and holding the row for about 550 ms, not gliding, so this build's one-frame push is not a regression from a glide. I dropped that part. The record still does not read line 8, and the owner's question 14 states a refuted premise. The refutation stands.

### 6. 11.1.3's toolbar-resize cure is not carried (major)

`0e661add3` (first in v11.1.3) says: "A window resize no longer re-measures the dock on every frame. At rest a resize reads nothing."

- **M0 drops it.** It drops the cure as "the toolbar-resize hold in the measure. The carrier owns travel and resize."
- **The carrier.** On `fd6dc77cc`, `useDockBody.ts:1205-1218` schedules `sync("resize")` for the next frame on every resize event, at rest as well. `sync` reads the layer (`readLayer`, `:640`), the fit and `rectOf`, all of which read layout.
- **The test.** The cure's test lived in `dockMorphMeasure.test.ts`, which was deleted with the measure.
- **No cell.** No part M cell resizes the window at rest.

So this published cure is recorded as covered by the carrier, the carrier's code does not carry it, and nothing tests it.

*Second read.* Whether the dock moves on screen during a toolbar resize is unread, and the claim does not depend on it. The cure's stated behaviour, no read at rest, is absent from the source. The refutation stands.

### 7. RU-146's browser witnesses did not run (major)

RU-146's witness: "a dock in an open shadow root keeps a seat press inside, both engines and a unit test; an insertion anywhere on the page restyles no dock (w-rounded, the empty summary); fourier's theme press scrolls 0 px."

- **What part M read.** Fourier's theme press (`s1cells10`), and the unit (`GlassDock.shadow-root-press.test.ts`, 2 cases).
- **What it did not read.** No m10m or s10 log has a shadow-root press in either engine, or an insertion cell.
- **How the record treats it.** S1 records `composedPath()` and the root attributes as "brought by M0, read and left". M8 does not list these cells as unread, and the top line says every cell was read in both engines.

*Second read.* RU-186's tag-present branch asks only that "its cells run on the merged tree". RU-146's own witness names the browser cells, and the ready list cites RU-146. The refutation stands.

### 8. RU-150 is narrowed for per-frame side cells (minor)

Part M says: "The WebKit side cells read the DOM, not row timing, and count." RU-150 says: "Each WebKit cell asserts its row interval and voids itself over 12 ms."

- **mark10.** It times every animation frame with `performance.now()` and asserts no interval (`harness/m10/mark10.mjs:58`). In WebKit it reads 46 to 60 frames in 900 ms, about 18 ms apart (`logs/m10m-cells-webkit.log:57-60`).
- **The clauses.** Law 7's 16.7 ms window and hard cell 4's last-step clause depend on that spacing. H8 says so for the folds: "The steps are larger because the rows are twice as far apart."
- **The effect.** The top line's "mark10 in both", for hard cell 4 on the rail's disc and RU-188 in WebKit, rests on a series RU-150 voids. `ringd`'s 56-frame WebKit series is the same kind.

*Second read.* Hard cell 1's and xfout's 0 px readings do not depend on spacing, and I do not count them here. The refutation stands for the clauses that do.

### 9. ORCH line 5's WebKit leg is counted GREEN on a row that cannot fail (minor)

- **The witness row.** In `logs/m10m-orch5.log`, `noop-barshape-card` has 0 loop errors in 6 of 6 on the tip and in 6 of 6 on the guard-removed control.
- **ORCH-LINES-9 line 2.** "If the positive control (the noop-barshape-card row with RU-38's guard removed) raises no loop error from the dock, the WebKit leg cannot bite. The line then stands on the trace cell alone."
- **Where the control bites.** On another cell, ro-loop's resize-mid-morph unfold, 1 in 3.
- **RU-123.** Its amended text puts that cell in the control, so the two final texts disagree.

H1 reported the disagreement to the orchestrator, but the top line counts the leg GREEN without the note. By RU-145's own rule, a cell that cannot fail on this build is printed so.

*Second read.* Keeping RU-38's guard is right on either reading. Only the GREEN label is refuted.

### 10. S7 broke two published tests, and no record names it (minor)

- **`release-10-1-5.spec.ts:409`** (g5, O-129). It passed in the ninth's G-14 (`logs/m9m-g14-tip-chromium-release-10-1-5.log:12`, `:121`). It now fails in all four projects with "dock trigger gap 0 = menu gap" (received 4), and S7 gave the trigger in a run "no gap".
- **`release-11-0-2.spec.ts:1386`** (formerly `:1332`). It passed in the ninth's WebKit run and now fails in `webkit` on "trigger: the unpainted corner area" (66.94 against 68.67), after S7's change to the trigger.

These are 5 of the 10 failures master lacks. S7's own reading did not run G-14, and neither part S nor the top line names S7 as their cause.

*Second read.* The top line does list them as failures, so the NOT READY verdict is complete. What is missing is the cause, which the next build seat needs. It stays minor.

### 11. One restated 11.2.0 test inverts its expectation, and GM-12's fade is witnessed in Chromium only (minor)

**The published tests on the tip's source.** I ran v11.2.0's six published dock test files on `fd6dc77cc`'s source unchanged. 31 of their 122 cases fail:

| file | fails |
|---|---|
| intent-move | 14 |
| persistent-hover | 9 |
| frame-cap | 3 |
| capsule | 2 |
| hover-intent | 2 |
| run-mark-pager | 1 |

The tip's restated forms pass, 44 of 44 in the two I ran beside them. Most of the 31 dispatch screen-only, non-bubbling events, which RU-3 reads differently, and M0 records that restatement. One restatement changes behaviour, not form. 11.2.0's "a dock opened by focus and folded under the resting pointer is not reopened by a move inside, as before" now asserts the opposite (`expect(expanded(w)).toBe(true)`). M0 records it as "differs in form", and no step-10 draft names it.

**GM-12's fade.** GM-12's reduced-motion fade (`a763218bb`, `6231b371e`) is dropped for R-11's carrier fade.

- **Chromium.** G-10 witnesses it there, with fade tails of about 100 ms (`logs/m10m-read2-chromium.txt`).
- **WebKit.** The void rows read every reduced-motion fold fading over 564 to 599 ms (`logs/m10m-tenth-webkit.txt:109-499`). Rows 15 ms apart rather than 10 cannot stretch a 100 ms fade to 580.
- **The record.** M1 prints this, and the top line does not.

*Second read.* The inversion is the branch's own ruling (C2-13, RU-6), so it is not an unruled change. It is, though, a published behaviour reversed without a line to the owner or the sites. Minor.

### 12. The q23 strip shows the wrong seat as selected (major)

In `strip-q23-10.chromium.png`, canvas tools is labelled "the pointer rests on Layers; Grid is current". In both frames, neither Grid nor Layers shows a fill the eye can find. The one visible disc is on Draw, the pencil.

`logs/m9-nofill.m10m.chromium.json` explains why:

- Grid and Draw are both pressed, each with the 10 % fill clipped to its 32 px content box, behind a glyph 36 px across.
- The grid glyph covers its own fill, and the pencil leaves its disc showing.

So the owner reads Draw as the current seat and sees no hover. The label's "1.12 from the current highlight" measures a fill between the grid's strokes. On an icon seat whose glyph fills the seat, the current and hover fills do not show.

*Second read.* I cropped the two frames at full size, and neither Grid nor Layers carries a visible fill. The refutation stands.

### 13. Misstatements on the top line and the owner's page (minor)

- **The capsule lines.** The owner's page says: "Three lines 11.2.0's capsule brought still scale the dock's plate mid-movement and read the old size values, which the redesign removed everywhere else." Neither part holds:
  - With `--dock-capsule-px` and `--dock-size-scale` unwritten, `--_dock-main-m` is E·1/E = 1, so the plate's `scale` computes to 1. Nothing scales in paint. G-12 is an archive check that the rule is present.
  - The carrier still writes `--dock-expanded-px` (`useDockBody.ts`, `put("--dock-expanded-px", …)`), and daraksha's draft keeps it through the release. So "removed everywhere else" is false.
- **q19.** The first frame's label says "the page behind it is dimmed and the dock is open", but the frame is cropped to the dialog and holds no dock, in both engines.
- **q18.** The title says "How a hovered icon differs", and Home is a worded tab.
- **Top line, item 5.** It says "the arm runs over one frame in 48 of 48 morphs". The clause counts forced style recalculations ("arm over one", "arm forced 3"), not frames.
- **Top line, item 13.**
  - It leaves G-6 and G-9 off the gates unread in WebKit, though M1's own table marks both void there.
  - It also leaves off hard cell 6, which is a unit and was read in no browser.
  - M1's hard cell 4 row reads plain "GREEN" while its WebKit folds are void.
- **seg9's 1.145.** The top line says "Its cause is not read", but H7 item 8 read it on the ninth tip: the ground under the dock is 66 to 70 levels darker on the dev server.

## Dropped on the second read

- **The open dock over atlas's title.** It is allowed by atlas's conditions (ORCH-LINES-8).
- **The in-row push as a regression from a glide.** Production also jumps, then holds the row for about 550 ms.
- **A visible scale from `capsule.css`.** It computes to 1, so this became a misstatement on the owner's page (item 13), not a paint fault.
- **The 31 published cases as behaviour regressions.** All but one are the events' form under RU-3.
- **g1-presshold's failing unit line on the tip.** It is the bite regex matching a null field, and the unit passes.
- **The daraksha strip's missing ornament.** No ornament shows in any frame, but the frames are tight crops and I cannot show that the ground lacks it.

## The strips, as the owner would see them

- **Clean and calm.** Every strip reads clean, with no mess and no ornament. Folded docks are discs, open docks are capsules, and the words are legible.
- **Heavy icons.** The icons at nine tenths of their seat now outweigh the 14 px words beside them, on q10, q18 and q21 (question 24).
- **Glass in dark.** On the dark grid, the default dark step lets 0.10 of the grid through, where today's lets 0.22. In dark the plate reads more as a tinted card than as glass, and on daraksha's near-black ground it stands only 1.08 off, mostly as a rim.
- **Selection.** On worded seats the current page shows as a soft pill. At the build's own steps a hovered seat stands 1.08 to 1.13 from it, so it reads as a second current page (q18, q23). On canvas tools neither the current seat nor the hover shows (refutation 12).
- **One-frame change.** q14 shows a change landing in one frame: the in-row legend jumps 33 px on the open and on the fold.
- **Labels.** They are true except q19's first frame, q23's canvas tools and q18's word "icon".
