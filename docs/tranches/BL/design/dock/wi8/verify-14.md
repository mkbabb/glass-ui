# W-I.8: the fourteenth pass, verified

2026-12-23, 23:27 to 23:50 by this Mac's clock (`date`). Seat: adversarial verifier of MEASURE-14. Model: claude-opus-5-6 (asserted from its own system identity), in the seat written for Fable. I built nothing, changed no source and staged nothing.

What I ran:
- My own code-line counter and part H's names counter on `v11.1.0`, `v11.2.0-rc.5` and the tip; gzip 6 over both built G-16 fixtures.
- Three Chromium runs on the measured build (`.s13-tree/dist-s13`, stamp "BUILT tip 1797849567"), each under `guarded --cpu-cores 0` with the GPU and ANGLE flags, served inside the run, contexts and browser closed in a `finally`. The probe reads every icon's box and opacity in the dock after each frame has painted (a message posted from the frame callback), with nothing frozen. I also ran `m14m/q29first14m.mjs` unchanged at `--w 390`, writing to my scratchpad.
- Every `*-14*` strip opened; the logs and rows named below.

**Not run: WebKit.** My run waited behind other seats' WebKit runs from 23:28 to 23:49 and I withdrew it. Refutation 1 is read in Chromium only.

Paths starting `logs/` or `harness/` are under the worktree's `docs/tranches/BL/design/dock/wi8/measure/`. I kept one picture, `fold/verify-14-icons-390.chromium.png`.

## Verdict

**NOT READY holds.** Code lines (6,667 against 4,741) and G-16 (113,023 B against 104,297) recount exactly, and either is enough. The record is also short of one defect that a visitor sees on every open and fold of a dock in a row (refutation 1), which it reports to the owner as fixed.

## Refutations

### 1. The 33 px jump in a dock in a row is not fixed: it moved from the glass to the icons, and at 390 it is 119.6 px (blocking)

*Record.* Top line item 4: "the 33.3 px step is gone". OWNER-READ, question 29: "The last build's 33 px jump in the first frame is fixed". The atlas draft: "The dock's own glass no longer jumps". RU-384's judge (`m14/cont14.py`) reads the plate's edges and the legend, and `q29first14m.mjs` records the plate and the legend. Neither reads an icon.

*Reading (mine, the bare row `w-atlas`, Chromium, two takes each, the same in every take).*

| width | act | the plate in that frame | the icons, in one frame |
|---|---|---|---|
| 1440 | open, by a hover and by a press | 0 to 0.7 px | the folded sliders icon 981.0 to 947.7: **33.3 px**, at opacity 0.99 to 1 |
| 1440 | fold, by a press outside | 0 px | the three run icons 885, 933, 981 to 918.3, 966.3, 1014.3: **33.3 px**, at opacity 1 |
| 390 | open, both ways | 0 to 4.6 px | the sliders icon 336.0 to 216.4: **119.6 px**, at opacity 0.92 to 1 |
| 390 | fold | 0 px | the three run icons 240, 288, 336 to 359.6, 407.6, 455.6: **119.6 px**, at opacity 1 |

*Control.* Atlas's header (`w-films`), with its own lift and with the lift out: the leaving icons move 0.0 px in every frame I printed, on every open and fold. So the reader does not make the jump.

*Pixels.*
- The measure's own `strip-q29-first-14` shows it. "open, first frame": the sliders icon is cut to its right-hand stubs beside the Table icon, with bare glass to its right. "fold, first frame": the three icons stand to the right of their places and the palette is cut by the glass's end.
- At 390 (`fold/verify-14-icons-390.chromium.png`, open frames 1 and 3, then fold frames 1 and 3): the sliders icon is gone in the open's first frame. In the fold's first frame two of the three icons are gone and the funnel is cut by the edge.

*Cause (a hypothesis from the source, not logged).* A leaving face is held against its region's carry. B's margin write moves the root after that hold is placed on the open, and the fold takes the margins off before `body.exchange` runs (`GlassDock.vue`, the `visualExpanded` watch). S1's re-read gives the plate its painted place back; the leaving face's hold is not re-taken.

*Second reading.* The house rule is that a leaving face is held where it painted (R-4; G-3 asks 0.05 px a row), and the owner's rule is that nothing changes in one frame. RU-384's text names the glass only, so the clause as written stays as read. The claim that the jump is fixed does not stand.

*Under Reduce Motion* at 1440 the always-shown Table icon also moves 100 px in the first frames of an open (once in two frames, 66.6 and 33.3) and 100 px in one frame of a fold, at full opacity, while the glass eases. I did not read v11.3.1 beside it.

### 2. The dials' 2.89:1 is one side of the edge; the owner's strip prints 4.40:1 for the same state (major)

- `m14/edge14.mjs` takes the neighbour before the selected segment: `logs/m14m/edge.chromium.json` reads `nb: "1Y"`, `facing: "left"`, 2.889. The strip hovers the neighbour after it: `owner13.m13.chromium.json` reads `nb: "All"`, `facing: "right"`, 4.401.
- `strip-q23-14`'s dark dials label therefore says "4.40:1 against the hovered button", while question 23 beside it says 2.9. The owner cannot find the failing pair on the strip.
- In the strip's own frame the edge's left side starts on a half-lit device pixel (#A28479, 1.86:1 off the hover fill) before two full ones (#E0D6D3, 4.48:1). The loss looks like the segment's fractional position more than its ink. That is my inference from one row of pixels.
- OWNER-READ gives another cause ("because in dark the selected fill is now a hovered button's fill"). MEASURE-14 itself reads 3.02 at 10 %, so the fill explains about 0.13 of it.

The RED stands by the gate's lowest-side statistic. The record needs both sides and the cause before the edge is made stronger for it.

### 3. The control clock is GREEN without the icon seat's edge leg, or any current fill's (major)

The ready list asks for "fill, colour and the edge's leg on an icon seat, a tab and a trigger". On the tip, in both engines, `logs/m14m/cells13.*.txt` prints "made current w-std-search background: no change", "… edge: no change", and the same for the run's mark. `logs/m14m/edgeclock.*.txt` prints "the fill no change" on the tab and the trigger. So the edge is read on a tab and a trigger only, and no reading shows a fill fading as a button becomes current. M1 prints GREEN in both and names neither gap; the atlas draft says the edge "fades in and out with the fill over 120 ms".

### 4. The atlas draft and the continuity clause say more than the readings (major)

- The draft: "no frame stepped more than twice the frames beside it, at 1440 and 390 … in both browsers". `logs/m14m/q29-cont.txt:33` reads a 7.08 px step beside 2.20 and 2.72, on atlas's own header with its lift, in Chromium. The top line has it; the letter to atlas denies it.
- With gregg's branch in (the form gregg ships), part M prints only the title's 14 px. `logs/m14m/rails-cont.txt` reads the glass going 92 to 114 px the wrong way and then 171 px (Chromium), 223 px (WebKit 2287) and 222 px (2311) back in one frame at 1440. Neither part M, the gregg draft nor the owner's page says so.
- Those rows read GREEN, because the clause compares sizes and not directions: a jump out and back passes. It needs the sign.

### 5. The record is silent on w-atlas-preset and the one-glyph faces (minor)

MEASURE-14 names neither. The logs were read and hold (below), but they include figure-tools' 102 by 56 px faces printing FAIL in both engines, ruled earlier (choice 37), which earlier records printed.

### 6. Labels and figures that are not true (minor)

- "Start loads were 2 to 16" (part M). `logs/m10-load.log` has 27 (`trig9` in WebKit, `g7` in Chromium) and others over 20 on 21 December. None is over 36, so no reading falls.
- `strip-q31-360, -390, -430, -440`: "Left to right: (a) …, (b) …, (c) …". The three run top to bottom; left to right is the current page.
- `strip-q23-14`, last row, right: "on the white grid page … dark" over a black page.
- `strip-q20-14`: "folded to one round button" over a rounded square; `strip-q10-grid-14`: "the round dock" over a square one.

## Checked and upheld

- **Budget.** My counter: v11.1.0 4,741, v11.2.0-rc.5 6,248, v11.3.1 6,893, tip 6,667 (44 files). Names: v11.1.0 80, rc.5 84, tip 80 (+17 −17). G-16: one file a side; 113,023 B (335,965 raw) and v11.3.1's 116,663 (351,171 raw). v11.1.0's 104,297 I took from the rulings.
- **The build.** `src`, `demo` and the tests are unchanged from `ae083394b` to `2abc8c061`, which is pushed.
- **Loads and renderer.** No counted run of part M started over 36 (0609 was queued at 92.9 and started at 5). All 407 renderer lines name ANGLE Metal.
- **Plants.** The WebKit counter reads 56 biting. I compared four of them with their tip side line by line (`g1-lift`, `g8-trigger`, `s3-moresel` differ on their clause; `g2-lane` I did not carry to its verdict line). `s14-lists` prints "no change", but its rows hold the edge at 0.72 from the first frame, so it bites. The record's own list of plants that do not bite is candid.
- **The REDs.** The seat-set route in WebKit (98 to 101 ms, 26 ms), the 390 loop errors in three engines, gregg's 1.54 and q29's 1.19 are in their logs as written.
- **Merges.** v11.3.1's dock tests are carried. The long press's unit case is back to its published assertion. The two run-mark cases were restated to fractional boxes with RU-400, and `:1405` reads with the edge off by its own token, as MEASURE-14 says. I found no cure recorded as superseded whose own test fails. The published specs that fail (`release-10-1-1:51`, the 11.1.1 config, `:1684`) are in the top line; I did not re-run them.
- **w-atlas-preset.** The head row moves 0 px over 152 and 157 frames (Chromium) and 119 and 119 (WebKit); `&reserve=live` bites by 52 px in both.
- **One-glyph faces.** 56 by 56 at 1440 and 60 by 60 at 390, the icon 36 and 39.59 px; `w-vert` 64 and 68; both engines.

## Dropped on the second reading

- *0609 ran at load 92.9.* That was the queue's figure; the run started at 5.
- *`s14-lists` does not bite.* Its rows show that it does.
- *`toggle14.py` crashed (`logs/m14m/toggle14.txt`).* Part M used `tog14m.py`; the crash carries no verdict.
- *11.4.0 is not in the build.* It was not tagged when the source seat started, and the top line says so.

## The strips, as the owner would see them

- **q29.** At rest B is clean: frosted over "urces" in light, smoked in dark, nothing beside it moving. **q29-first** shows a half-cut icon in the open's first frames and icons cut by the glass's end in the fold's.
- **q21, q23.** The current page is plain by its outline and the hover distinct from it; in dark the two fills are the same and the outline does all the work. The page text no longer runs under the words, and the dark plate reads as smoked glass on the grid; on the warm page it reads closer to a brown card. Two grey boxes stand where the light action row would be, and the tooltip under Layers is cut by the crop.
- **q24.** The current grid icon is a box in a box, as the label says.
- **q31.** Whole pages, the current one circled, flush at the ends. **cap4 at 320** is a mess in both engines: an 8 px slice of the current page, with its outline, lies across the dock's round end and pokes past it. The label is honest about the 8 px, not about the overhang.
- **row184, q19, q20, q33, q10.** Clean. In row184 the crop never shows the glass's end closing, only an empty stretch after the fade.
