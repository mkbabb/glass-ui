# W-I.8: the fifteenth pass, verified

2026-12-29, 20:36 to 21:00 by this Mac's clock (`date`). Seat: adversarial verifier of MEASURE-15. Model: claude-opus-5-6 (asserted from its own system identity), in the seat written for Fable. I built nothing, changed no source and staged nothing.

What I ran:
- My own code-line counter on v11.1.0, v11.3.1, v11.4.0, v11.4.1 and the tip; part H's names counter on v11.3.1, v11.4.1 and the tip; gzip 6 over both built G-16 fixtures.
- `cont15.py` again on gregg's banked rows, and a reader of mine over every icon in the banked row and Reduce Motion files, both engines.
- Six Chromium runs and one WebKit 2287 sitting (`--exclusive webkit`) on the pages the measure built (`.s13-tree/rdist15b` and `gdist15b`, and v11.4.0's `.m15-1140/rdist15`), under `guarded --cpu-cores 0` with the ANGLE flags, one browser a run, closed in a `finally`. The recorder is `row15.mjs`'s own (each box read after the frame has painted), judged by `cont15.py`. The machine's load read 11 to 17 around them.
- All 28 `*-15*` strips opened.

WebKit read gregg's cell and the 40 px cell on this build. The sticky row, and v11.4.0 beside it, are read in Chromium only.

Paths starting `logs/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`.

## Verdict

**NOT READY holds**, on the code lines and G-16 alone. The list of what stands in the way is short of one regression that glass causes (refutation 1), and one line it calls GREEN was not read as the ready list asks (refutation 2).

## Refutations

### 1. A change of the dock's buttons throws the whole dock to its old place in one frame, if the page has moved it since (blocking)

*The record.* Part S leaves one sentence on it (S.9, 1, "Left"). Part M does not read it, and it is in neither the top line, M1, M8 nor OWNER-READ. M1 prints "the bare row after the page has moved it" GREEN, which reads an open and a fold only. The atlas draft says of a button arriving folded: "the glass glided and nothing jumped".

*The reading.* Atlas's header (`r-films`, a seat arriving in or leaving the folded dock). The 40 px rows read the same in Chromium and WebKit; the sticky row and v11.4.0 are Chromium's:

| the page before the change | this build, the glass and every icon | v11.4.0, the dock's place |
|---|---|---|
| untouched, 1440 | no jump | still |
| a 40 px block put above the row, 1440, arriving and leaving, full and Reduce Motion | **40 px up in one frame**, then it eases back | still |
| the same at 390 | 40 px the wrong way, beside the title's own 60 px wrap | only the 60 px |
| the row made sticky, the page scrolled 900 px, 1440 | **280 px up in one frame**, off the top of the screen, then back | still |

In the 40 px take the glass goes from y 187.9 to 147.9 in one frame at full opacity while its layout box stays at 187.9. v11.4.0's width does step its 48 px at once on this act; its place never moves. So this is a regression, in a new form.

*Cause, from the source.* The carrier keeps its box in page coordinates from the last sync. `readStale` (`useDockBody.ts:1533-1544`) compares it only where a travel is asked, by a fold or an open. A change of seats comes through `sync("ro")`, `sync("content")` or a crossfade's `sync("exchange")` (`DockCrossfade.vue:156`), which test only the `stale` flag that a window resize sets (`:800`). A sticky dock changes its page coordinates with every scroll, and only `position: fixed` is excepted (`:187-191`). I read the seat change; the crossfade's path I take from the source.

*Why it counts.* Its two parts are ordinary: content or a font loads above a dock, or a dock is sticky, and then its buttons change. The act the atlas draft describes, a Table button arriving with its data, is one where the page is still loading. No site was read for it.

*Second reading.* It stands. I also read a dock turned `position: fixed` (900 px) and dropped that: my probe set it after mount, and glass reads it once.

### 2. gregg's dock is GREEN on its glass alone; its words and icons were never read, and one of them is RED (major)

- The ready list asks for RU-434's clause on "gregg's dock with its branch out, glass and icons, both engines". Part M's "8 tracks GREEN" are the plate's start and end edges, four records an engine, Reduce Motion only. `rails14.mjs` stores no icon. M1's first row drops gregg from the line without saying so, and M8 does not list it.
- Its page log, `logs/m15m/rails-cont.txt`, was written by `cont14.py`, the clause RU-434 replaced. It prints GREEN on all eight of WebKit's branch-in records (2287 and 2311), in which the glass jumps up to 148 px in one frame. MEASURE's own figures (6 and 5 of 8 RED) come out only of `cont15.py`, which I ran again; no log in `logs/m15m/` holds that run.
- My reading, branch out: the word "Week" and its chevron, on the leaving face, **step 1.00 px in one frame on every open**, 20 of 20 in Chromium and 8 of 8 in WebKit (1440 and 390, with Reduce Motion and without). By clause (d), over 0.5 px, that is RED. The folds are GREEN, the other words and icons keep to the glass, the title moves 0 px and there is no loop error.
- It is 1 px at 0.75 to 0.92 opacity, so few would see it. The fault is the GREEN.

### 3. `strip-q29-15` does not show atlas's header as production builds it (major)

The caption says "atlas's figure header as production builds it". The dock drawn there has round ends. The cell (`w-films`, `harness/m13/dock-wi8.vue:1544`) sets `shape="pill"` and is taken from an older branch. Production asks for `shape="rounded"` at 10 px, which part H's newer cell (`r-films.vue:34`, `:54`) has, and which the atlas draft and OWNER-READ's own paragraph on round docks both say. He would see a round dock beside his order of 15 December and take it for today's atlas.

### 4. Question 31's default is not what the 360 px strip shows (minor)

The default reads "the largest odd number of whole pages that fits". At 360 px every row of this build shows two, with the current page at the side; at 390 the 48 px rows show two as well. The labels say two, and the invitation's draft says "an odd number" and "two at 360" in one paragraph. The sentence needs its exception.

### 5. Small slips (minor)

- `strip-q24-15`'s last row is captioned as 11.4.0's 10 px corner "set on the page". That corner is now this build's default, so the row repeats `strip-q23zpair-15`.
- `strip-q21-15` and both `q10` strips call 11.0.2 "today's dock". 11.4.1 is published, and question 26 on the same page uses "today" for it.
- M8 leaves v11.4.1's names unread. No build is needed: the counter reads 85.

## Checked and upheld

- **Budget.** My counter runs two lines over the measure's on every ref (4,743, 6,895, 6,895, 6,954, 6,721), so 4,741, 6,893, 6,952 and 6,719 stand. Names 79 against 85. G-16: 113,325 B (336,544 raw) and v11.4.0's 118,533 (355,996), one file a side, the same fixture source.
- **The build.** The tip is pushed; nothing in `src/` or `demo/` changes between `cd92c1b31` and `ff630cb33`.
- **The icons, frame by frame.** On the bare row and atlas's header, full and Reduce Motion, 1440 and 390, no icon jumps: the largest step in Chromium is 9.0 px in a 17 ms frame. verify-14's blocking find is cured. With the README's cell, WebKit's largest is 10.8 px of a 100 px travel in 13 ms. I read the banked rows in both engines, with both motions.
- **The row's lines.** 0 of 1,120, 0 loop errors; Reduce Motion 10 and 11 RED, all the 390 wrap; the header leaving at 390 is the page's wrap, and my own take reads the same 60 px on both builds.
- **gaggle.** The figures, both motions, are in its logs as written.
- **The dials' edge.** 4.38 at the natural place and 4.34 at 390, no side under 3:1.
- **The merges.** 11.4.1's dock rows are in the run (the resting seat, the focused seat, the last seat). v11.4.1's `src/` equals `9898ed065`. `release-11-1-1.spec.ts:86` fails 5 of 5 against 0 of 5, and the cause is the test's fixed point: a tap at 60 or 700 closes the list on both builds. I found no cure recorded as superseded whose own test fails.
- **Loads.** No run of 24 to 29 December started over 36.
- **w-atlas-preset.** 0 px over the open and the fold in both engines (119 to 159 frames); its `&reserve=live` plant bites by 52 px. **One-glyph faces.** 56 by 56 and 60 by 60, `w-vert` 64 and 68, figure-tools 102 by 56 and 110 by 60, all pass in both.
- **Plants.** 62 bite by the counter in Chromium, as said. The 77 WebKit plants not read are declared, and the top line says those lines are GREEN in Chromium only.

## Dropped on the second reading

- *gregg's glass jumps 13 to 28 px in the first frame under Reduce Motion* (Chromium, 1440, eight opens). The frame before it was long, about 35 to 45 ms. On the time each frame painted, all twelve opens I re-judged are GREEN on the glass.
- *The atlas draft's "light and dark" and "Escape" have no reading.* `logs/m15m-films.*.txt` has them.
- *Icons pass over each other.* They overlap by up to 26 px at 0.3 to 0.5 opacity for a few frames under Reduce Motion. That is the crossfade as ruled.

## The strips, as the owner would see them

- **q21, q23.** The current page is plain by its outline and the hover is a fainter patch with none. In dark the fills match and the outline does all the work. On the grid the dark plate is smoked glass; on the warm page it is close to a brown card, as question 10 says. Two grey boxes still stand where the light action row would be.
- **q29.** Clean at rest. In the first fold frame the glass touches "sources", as the record says.
- **q24.** The current grid icon is a box in a box.
- **q31.** Whole pages, flush at the ends, the sun much larger than the other marks. **cap4 at 320** is still a mess in both engines: a cut slice of the current page lies across the dock's round end. It is out of the question, but OWNER-READ still links it.
- **row184, q19, q20, q33, q10.** Clean. row184 now shows the glass's end closing.
- No strip shows refutation 1.
