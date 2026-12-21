# W-I.8: the thirteenth pass, verified

2026-12-20 20:08 by this Mac's clock (`date`). Seat: adversarial verifier of MEASURE-13. Model: claude-opus-5-5 (asserted from its own system identity), in the seat written for Fable; the owner's order of 2026-11-19 puts every seat on Opus. I built nothing, changed no source and staged nothing.

What I ran:
- My own code-line counter (ORCH line 2's rule, written apart from `s8/codelines.mjs`) on `v11.1.0`, `v11.2.0-rc.5`, `v11.3.1`, `d344b45af` and `da809e2d1`; `harness/m7/names.mjs` on `v11.1.0`, `v11.2.0-rc.5` and `da809e2d1` under `guarded --light`; gzip 6 over both built G-16 fixtures.
- Three Chromium runs on the measured build (`.s13-tree/dist-s13`, the tip `da809e2d1`), each under `~/.claude/guard/guarded --cpu-cores 0` (a browser run, never `--light`), each serving the build inside its own run by `m12/serve12.sh` and stopping it on exit, one browser per run with its context closed in a `finally`. Start loads 7.3 to 13.2.
  - The q21 grid cell (`?c=dock-comp&page=nav&ground=grid`, dark, 1440), opened by a hover, once with `--use-angle=metal --enable-gpu-rasterization` and once without.
  - `m13m/owner13m.mjs --only q21` unchanged, with a preload that adds those two flags back (the inverse of `m13m/nogpu.cjs`).
  - `m9/ink9.mjs` with its own flags (the copy writes its JSON to the scratchpad and nowhere else), `--pages nav,dials --grounds field`: the segment's press rows.
- Read-only `git show`, `git diff`, `git grep`, `git log`, `pmset -g log`, Python over the banked logs and JSON, and every `*-13*` strip in `fold/`, cropped at full size.

Paths starting `logs/` or `harness/` are under `.claude/worktrees/bl/dock/wi8/docs/tranches/BL/design/dock/wi8/measure/`. The strips are in `docs/tranches/BL/design/dock/wi8/fold/`. My one kept artefact is `fold/verify-13-blur.chromium.png` (the grid cell with and without the flags; ignored like every strip). Tip `da809e2d1`, branch pushed at `1ac730457`; `src/` is `d344b45af`'s.

## Verdict

**NOT READY holds.** The code lines (6,658 against 4,741) and G-16 (112,804 B against 104,297) recount exactly. Either one keeps the build out under question 26's default. So do B's 33.3 px glass step, `long`, the reversal's 20 px jump, the seat-set first row and CAPSULE-RADIUS, each confirmed in its log.

What does not hold:
- **The Chromium readings and strips of part M are on a renderer that draws no backdrop blur.** On the build's own page the glass frosts with the twelfth's flags and draws no blur without them. The q21 and q23 strips show page text running under the dock's words, labelled only "Chromium". The owner's page says the glass "was measured in Chrome's engine and in WebKit's test build, which draws no blur".
- **RU-368's "premise false" and the segment's press RED are readings of that renderer.** With the flags on this build, every current word in dark reaches 4.50 at 8 % and Reports reads 4.63 at 7 %. The segment's held press reads 0.005 off nav's in light (bound 0.01).
- **B moves gregg's title under Reduce Motion.** With gregg's own branch in, the title beside the figure dock moves 48 px at 1440 (24 in WebKit) and 35.98 px at 390, where the twelfth read 0 and 11.98. No line of the record names it, and gregg's draft says nothing beside the dock moved.
- **The names line is 80, not 79.** RU-63's method counts documented attributes. The README documents `data-capsule` for host rules, and `names.mjs` does not count it.
- **The published long-press cure's own unit test was turned around** to assert the regression, so the unit suite passes over a cure that `long` reads lost.
- **`ru190-platedock` "does not bite" was read on another plant's build.** Its build was killed at 10 minutes while the Mac slept.
- **Lines GREEN in both engines lack a WebKit plant.** Every earlier plant's WebKit leg went unread, so G-6 to G-9, level8, hard cells 3 and 4, G-1's published cells and G-13's glyph halves are GREEN in Chromium only. The top line's list of such lines omits them.
- **The control clock is GREEN without its edge leg.** On a current tab or trigger seat, the 1 px edge has no transition, so it lands in one frame while the fill fades over 120 ms.
- Smaller: RU-348's re-aim leg never ran in a browser. The q29 strip shows rest frames only and cannot show B's step. gregg's draft gives "about 120 px of 240, with your branch in or out" where the branch-in reading is 216.6.

## Refutations

### 1. Part M's Chromium strips and ink readings draw no backdrop blur (major)

*Record.* MEASURE-13.md:545: "a preload (`m13m/nogpu.cjs`) drops those flags from every run but the cost cell's … So the ink readings here are on the software rasterizer where the twelfth's were on Metal". `m13m/owner13m.mjs:120` launches Chromium with no arguments. Part H's `m13/owner13.mjs:116`, `m12/fivey12.mjs:61`, `m13/edge13.mjs:89` and `m9/ink9.mjs:229` launch with `--use-angle=metal --enable-gpu-rasterization`. The strips' captions say "Chromium" (M5, `strip-q21-13`, `strip-q23-13`), and the WebKit strips say "headless WebKit without blur". `OWNER-READ.md`, the thirteenth's section: "It was measured in Chrome's engine and in WebKit's test build, which draws no blur."

*Reading (mine, the measured build `dist-s13`).* The q21 grid cell, dark, 1440, hovered open:

| launch | renderer | plate's computed `backdrop-filter` | what the frame shows under the glass |
|---|---|---|---|
| `--use-angle=metal --enable-gpu-rasterization` | ANGLE Metal, Apple M5 Max | `blur(11.2px) saturate(1.3) brightness(1.14)` | frosted: the page's sentence hidden, the grid softened |
| none (M's) | SwiftShader | the same | no blur: "and its notes, reads under the dock here. The quarterly report for the north-" readable under Reports, People and Settings; grid lines sharp |

`fold/verify-13-blur.chromium.png` holds both frames (top with the flags). The same sentence reads under the dock in M's `strip-q21-13` (all three steps) and `strip-q23-13` (the white grid page, light and dark). In H's `strip-q21-13h` and `strip-q23-13h` (flags on) it is hidden.

*Consequences.*
- q21 sets the twelfth's 11.0.2 frames (frosted) above this build's (no blur). In this build's frames the owner sees clear glass with page text under its words, and reads that as the redesign losing its frost.
- The current edge on the grid page falls from H's 6.72:1 to 3.98:1 (q23, light) because the 5th percentile lands on unblurred grid lines, the cause M prints for WebKit.
- Items 2 and 3 below.

*Second reading.* The machine law makes the headless shell the norm and keeps full Chrome for a named witness. It does not take the ANGLE flags off the shell. RULINGS-12's order puts the cost cells on the GPU lane and does not move the ink readers off their renderer. The change is printed in M's run paragraph but nowhere on the strips or the owner's page. The refutation stands.

### 2. RU-368's premise and the segment's press RED rest on the no-blur renderer (major)

*Record.* Top line item 10: "at question 21's 8 % it reads 4.43 and at 7 % 4.50 (q21's frames). Neither branch of the line holds"; "In Chromium in light dials' held segment stands 1.048 off its hover against nav's 1.037, 0.011 apart (bound 0.01)". H's G-15 row: "RU-368's premise … is false on this reading". Part S then left RU-368 unbuilt (S3, "Not built"). H's `m13/fivey13.mjs:72` launches with no flags, and so did every M ink run.

*Reading (mine, `owner13m.mjs --only q21` on `dist-s13` with the flags added).*

| step | Reports, warm page (labeller, ink) | 5Y | Lin | M's (no flags) Reports |
|---|---|---|---|---|
| 10 % | 4.26, 4.26 | 4.50, 4.51 | 4.37, 4.38 | 4.20 |
| 8 % | **4.50, 4.50** | 4.76, 4.76 | 4.62, 4.62 | 4.43 |
| 7 % | **4.63, 4.63** | 4.85 | 4.74 | 4.50 |

So on the twelfth's and H's renderer:
- 8 % brings every current word to 4.5. Reports sits at the floor, so the premise RULINGS-12 ruled from holds on this build.
- The default's own fallback, 7 %, clears it at 4.63.
- Even on M's numbers, 7 % reads 4.50 by both readers, so the owner's page line "the default doesn't reach the floor" is not what M's own frames read.

*Reading (mine, `m9/ink9.mjs` with its own flags on `dist-s13`).* The segment's held press against its hover:

| | light: dials / nav | dark: dials / nav |
|---|---|---|
| with the flags | 1.044 / 1.039 (0.005) | 1.040 / 1.041 (0.001) |
| M (no flags) | 1.048 / 1.037 (0.011) | 1.036 / 1.030 (0.006) |

The 0.001 over the bound is the renderer's. The line is still not GREEN: M3 read `ru190-segpress` on G-15's level cells ("not reached"), the form RULINGS-12's REMOVES list retires (RU-374). So no plant was read on its press rows on this build, and it ran during the sleep (item 6).

*Second reading.* The theme toggle's face reads 2.68:1 with the flags (M: 2.45), still under 3:1, so that RED stands. RU-368's line stays not GREEN: it was not built, and the README keeps the names at 10 %. What falls is the reason the source seat gave for not building it.

### 3. B moves gregg's figure title under Reduce Motion, unrecorded; the gregg draft says otherwise (major, new)

*Reading.* `logs/m13m-rails.{chromium,webkit}.txt`, rails12's gregg cells, whose clause is "the title beside it (it moves 0 px in every frame)" (`m12/rails12.mjs:15`):

| gregg's figure dock, Reduce Motion | the twelfth (`m12-b8-rails`) | this build |
|---|---|---|
| branch in, 1440, open | title 0 px | **title 48 px** (WebKit 24); the plate steps 216.62 of 239.42 px in one frame |
| branch in, 390, open | 11.98 | **35.98** (both engines) |
| branch out, 1440, open and fold | 0 | 0; the plate steps 119.72 in one frame |
| branch out, 390, open | 11.98 | 11.98 (both engines) |

*Record.* MEASURE-13 names only the plate's step (top line item 6, M1's G-10 row, M8), never the title. "Branch in" is the form gregg ships today. The gregg draft (MEASURE-13.md:840-841):
- "about 120 px of 240 at 1440, with your branch in or out". With the branch in the step is 216.6 px.
- "on my copy nothing beside it moved". Under Reduce Motion the title moves 48 px.

*Second reading.* The 390 figure of 11.98 px predates this pass, so it is the twelfth's. The 1440 title move with the branch in is new with B (0 on the twelfth). It fails B's own clause, "a dock with a sibling in its row moves nothing beside it", on the dock RULINGS-12 names as B's witness. The refutation stands.

### 4. The names line is 80 by its ruled method (major)

*Record.* M1: "79 … GREEN on the count". The bound is "fewer than 80" (ORCH-LINES-9 item 6, RU-319). RU-63 defines the method (`RULINGS-6.md:145`): "SURFACE.md's method: components, functions, props, slots, emits, exposed members, documented attributes". SURFACE.md's row counts every root attribute the dock writes ("10 written, plus `data-preset` read as an input").

*Source.* The tip's README (`src/components/dock/README.md:243`) documents a host hook: "While the slot is authored the root carries `data-capsule`, so a host rule can tell a dock with a capsule from one without." The tip's root also writes `data-run`, `data-persistent` (`GlassDock.vue:754`, `:757`), `data-summary`, `data-press-race` and `data-dock-lines`. `names.mjs` counts attributes only from v11.0.2's eleven plus two input attributes, so its `attribute: 11` misses all of them.

*Second reading.* With the documented one alone, the tip is 80, not fewer than 80. `data-capsule` came with 11.2.x's `#capsule` and is published, so a minor cannot drop it. The line goes RED or to the owner with question 26; it cannot be GREEN. The undocumented root attributes are a further question for the method; I count only the documented one.

### 5. The published long-press cure's own test was turned around (major)

*Source.* `tests/components/custom/dock/GlassDock.click-integrity.test.ts`:
- v11.3.1: `it("leaves the capsule live in a dock a finger's long press opened", …) expect(capsule.matches(NO_POINTER)).toBe(false)`.
- Tip: `it("takes the capsule off the pointer while a finger's long press opens the dock", …) … .toBe(true)`.

S4 (`a53c70d69`) removed `!flipByPress`, `!!flipAt` and `!pointerAtTouch`. The REMOVES row names only `!flipByPress` (`RULINGS-12.md:625`). RU-348's witness asks "`hold`, `long`, `menupress`, `expandpress` and `pressprobe` as published" (`:214`).

*Reading.* `logs/m13m/w1121sum-x.chromium.txt`, `long`: on the tip every tap on the theme seat after a long press lands on the dock (+124 to +288 ms, opacity 0.62 to 1.00, every context), and with `rex-8ae5c93d2` every tap lands on the seat.

*Second reading.* M reads `long` RED (top line item 13), so the regression is in the record. What the record does not say is that 11.2.1's own unit assertion was inverted in the same commit. "The 61 files 560 pass" and "units … with no failure the matching tag lacks" are clean only because of that inversion.

### 6. `ru190-platedock` "does not bite" was read on another plant's build (major)

*Record.* Top line item 19 and M3: "`ru190-platedock` … **does not bite**: the open root 104 px on the plant as on the tip (the twelfth's plant read 28)".

*Logs.*
- `logs/m13m-plant-ru190-platedock.txt`: `build rc=124`.
- `logs/m13m/build.log:51902-51909`: "applied ru190-platedock … transforming...[guarded] KILLED: timeout after 10 min … reverted".
- vite was killed before it wrote, so `dist-plant13` still held the previous item's build, `ru190-segpress` (`:51345-51901`), and the cells read that.
- `plantrun13m.sh:189` logs the build's code and reads the cells anyway.

*Context.* `pmset -g log`: "Entering Sleep state due to 'Clamshell Sleep' … 15:57:14". Items 3308 to 3319 (`ru190-segpress`, `ru190-platedock`, `ru198-tab0`, `dwell-half`, `ind-flush`, `ha3pitch`, each with its tip side) ran in dark wakes at 141 to 2,719 s an item. M says the Mac slept "from about 16:00" but banks each of their verdicts. The other five built cleanly and their bites are plausible. The platedock plant was never built.

*Second reading.* The line is not GREEN either way. The record should read "not read", not "does not bite". The difference decides whether `ru190-platedock` needs restating.

### 7. GREEN in WebKit with no WebKit plant read (major)

*Record.* M3: "Not read … the WebKit legs of every earlier plant." M1 marks these GREEN with WebKit "the same":
- G-6 to G-9, "GREEN as read" (`g6-flow`, `s6-nogate`, `g7-provide`, `g8-*`, `g9-*`);
- level8 (`g15-baked`, `g15-onestep`, `dark`, `s3-*`, `s4-toggle08`);
- hard cells 3 and 4 (`ru190-snap`, Chromium only; `hc3` printed);
- G-1's published cells (`g1-afterseat`, `g1-presshold`, `g1-lift`);
- G-13's glyph, face and trigger halves (`g13-*`, `iconword`, `facerule`, `s5-*`; only the relay and the corners have WebKit bites).

The ready list asks "a plant that bites its own clause in every engine its gate claims", and RU-333 says a line without one is not GREEN. Top line item 20 lists only the lines the 44 unread Chromium legs witness alone.

*Second reading.* Each of these lines is GREEN in Chromium on this measure and unproven in WebKit. The top line's count of not-GREEN lines is short by these.

### 8. The control clock is GREEN without its edge leg, and the edge snaps on tabs and triggers (major)

*Record.* M1: "the control clock (RU-354, M14) … GREEN; the edge's leg rides the gliding mark and does not fade (printed)". RU-354's witness (H item): "on the fill, the colour and the edge, each from its first changing frame".

*Source (tip).*
- The edge draws on `:is(.dock-icon-button, .dock-tab-button, .dock-trigger, .dock-select-trigger, .dock-dropdown-trigger):is([aria-current], [data-active], .is-active, .active)` (`dock.css:278-280`), and not only under the run's mark.
- `icon-button.css:72-83` fades `box-shadow` on `--dock-motion-fast`.
- `tab-button.css:67` lists `background-color`, `color` and `scale` only.
- `triggers.css:64` lists no `box-shadow`; it adds `box-shadow` only under `:focus-visible` (`:161-166`).

*Consequence.* On an unmarked current tab (H's own carrying cell: a `shape="tab"` seat with `data-active`) or a current trigger, the 1 px edge at 72 % ink appears and goes in one frame while its fill fades over 120 ms. The edge is new in this pass (v11.3.1 declares the token `none`), so the one-frame change is new too.

*Second reading.* This is read from the source, not from frames. CSS animates only the properties a transition lists, and no rule adds `box-shadow` to those seats outside `:focus-visible` and reduced motion. It stands as PLAUSIBLE until a frame reads it, and the GREEN cannot stand without that leg.

### 9. RU-348's re-aim leg never ran in a browser (minor)

RU-348's witness includes "a press re-aimed past 6 px after a press's flip still acts" (`RULINGS-12.md:214`). S4: "Not read in a browser … (the unit reads the lift after a hover's flip)". `menupress`'s `reaim` cell follows a hover's flip (`m12/w1121b/menupress.mjs:13`). M names no reading. The line is RED on `long`, so this changes no verdict.

### 10. The q29 strip cannot show B's one-frame step (minor)

`strip-q29-13` shows four rest moments: folded, open, 1 s after, folded again. Its caption says "the dock opens over its row and the legend does not move". `owner13.m13.chromium.json`'s `q29frames` rows show B's plate stepping 33.32 px between consecutive frames at the open's start (t 83.4 → 111.6 ms, [924.98, 1026.98] → [891.66, 993.66]) and 33.33 px at the fold's start, in light and dark. The owner's page states the step in words, so he is told. The strip he decides question 29 by never shows it.

## What I checked and upheld

- **Budget.** My own counter: v11.1.0 4,741; v11.2.0-rc.5 6,248; v11.3.1 6,893; `d344b45af` and `da809e2d1` 6,658 (44 files), equal to `logs/m13m/codelines.txt`. Names by `names.mjs`: v11.1.0 80, v11.2.0-rc.5 83 (+3: `run`, `hoverIntent`, `#capsule`), tip 79 (+16 −17), as recorded; item 4 is the method's gap.
- **G-16.** The fixture (`m8/g16fix/main.js`, unchanged since `89466c11f`) is one file on both sides, built against each ref's own library with the same dependencies. My gzip 6 over the two built bundles reads 112,804 B (tip, 335,333 raw) and 116,663 B (v11.3.1, 351,171 raw), equal to the record.
- **Loads.** `logs/m13m/q.log`: largest start load 11.1; nothing over 36. My runs started at 7.3 to 13.2.
- **B's glass step** (top line item 5), confirmed per frame (item 10). **G-3's returning face** (item 3): `logs/m13m/g3rev.txt` reads 19.71 to 22.12 px off the plate at 0.27 to 0.50 opacity on six of the eight 25 % cells, on this build and on the twelfth's rows. **`long`** (item 13), as in refutation 5. **Units** (item 15): the tip's failing files are v11.3.1's plus `useSelectionIndicator.layout-measure` and `layout-canon`.
- **G-11's callback clause.** `logs/m13m/g11stacks-4x.txt`: 20 of 20 unfolds at 3 layouts, no stack through the run's observer. The plant (`pg11stacks-4x.txt`) brings back `:579 < :664 < :1131` at 4 layouts.
- **w-atlas-preset.** `logs/m13m/cells12-cells12{,-hc1live}.{chromium,webkit}.txt`: the head row 0 px on 143/146 frames (Chromium) and 119/119 (WebKit); `&reserve=live` bites by 52 px in both.
- **The one-glyph faces.** `cells12-face11`: 56 by 56 at 1440 and 60 by 60 at 390, the glyph 36 and 39.59 px, in both engines; `w-vert` 64 by 64 (68 at 390); figure-tools' 102 by 56 failing and printed (choice 37). The atlas head row's face, read in `m13m-plant-tip-ru190-platedock.txt`, is 52 wide folded.
- **The merges.** v11.3.1 is merged (`5f4048f11`). G-14's four new failures are named in the top line. `:683` and `:732` pass in four projects. The dock test files deleted since v11.3.1 are `DockBackgroundToggle.a11y` and the three `dockMorphMeasure` specs, both removals ruled in earlier passes. Apart from refutation 5, no published 11.0.2, 11.1.x or 11.2.x cure is recorded as superseded while its own test fails.

## Dropped on the second reading

- *gregg's form FAILs in `cells12-cells12`.* RULINGS-12:162 prints it as the site's input; the padding reads 6 px inline, as the draft says.
- *`o427 w-ha&chev=ha` FAIL, 28.60 px.* RULINGS-10:49 prints it as Home Assistant's own chevron.
- *The shadow count without a plant.* `s13-cast`'s band cell counts casts across the root and both plates (root 1 with the plant) in both engines.
- *A box read in the posture observer on the unfold* (`useDockRun.ts:579 < :614 < :696`, `readPosture`). It lies outside the clause's named path and inside the bound of 3.
- *The deleted guard test* ("defers the click of a capsule seat pressed where the pointer stood"). The race rule now holds that path, and RU-351 removed the guard on H's reading.
- *q19's 2.9 s and 3.0 s against 2.4 s.* The frame's label states its own reading.
- *`q29frames`' `frames: 1`.* It counts frames whose legend moved over 0.01 px, not frames read (182 rows each).

## The strips, as the owner would see them

- **q29.** A pushes the legend; B covers "urces" of "sources" with frosted glass in light and smoked glass in dark, and nothing beside it moves at rest. Atlas's header is unchanged. The step B takes in its first frame is not on the strip (refutation 10).
- **q21 and q23.** The current page is a 1 px outlined button with its fill barely there; 10, 8 and 7 % look the same to the eye. On the grid pages the page's own sentence runs under "Reports People Settings" because these frames draw no blur (refutation 1): the dock reads as less glass and the words compete with the page. On the action row the hovered Copy and the pressed Format are 1.04:1 apart in light, so selection there is not distinct from hover (ruled bare, C4, and labelled). The canvas-tools crops cut the hovered Layers' label at their lower edge.
- **q23zpair and q24.** The current Grid's glyph has its own rounded frame inside the 1 px edge, so it reads as a box in a box. The hovered pencil and Layers are distinct from the current one by the edge. The labels match the frame records (40 px, 8 px corner, 0.9).
- **q19 and q20.** Clean; the fold times are each frame's own reading.
- **q31 and cap4.** Whole pages, the current one circled with its edge, flush at the ends. 11.2.2's cut slivers sit beside them for comparison. The sun is a strong orange mark in light and the crescent a blue one in dark. Without blur on a flat ground the dark plates read as outlined pills.
- **q33.** The labels name what each frame shows (A, K and M as Afternoon, Kids and Menu).
- **row184.** No icon crosses another, and the labels are true. At 97 and 121 ms the glass holds an empty stretch where the four buttons faded, which is the seat-set first-row RED, visible.
- **Is the dark plate still glass?** In WebKit and in M's Chromium frames there is no blur to judge by. In the frames with blur (`fold/verify-13-blur.chromium.png`, top; H's `-13h` strips) the dark plate is smoked frosted glass.
