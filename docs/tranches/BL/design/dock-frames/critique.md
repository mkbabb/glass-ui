# Dock frames: critique of the record, the roots and the 11.1.2 patch

Written 2026-11-23 by a critic seat (claude-opus-5-5). It judges `RECORD.md`, `ROOT.md` and `cure-11.1.2.patch` in this folder against the owner's O-420 words, his standing law (nothing changes instantly; motion with weight and inertia; anchored, growing in place; cure at the root, no workaround, no masking fallback), the redesign's rulings (BL `waves/W-I.8.md`, wi8) and BM's study laws (`BM/study/DESIGN.md` §1, §6).

**Read.** glass `v11.1.0` (d19e12559), `release/11.1.1` (4f1fa667e) and `bl/dock/wi8` (d48c19ec8), all with `git show`. fourier-analysis `origin/master` (266bd67), with the bundle fourier.babb.dev serves now (`/assets/index-C1BDtyX4.js`, fetched read-only). daraksha `origin/master` (61b36f0). value.js 243d0b364. keyframes.js HEAD and its installed 6.0.0 dist. The record's own rows in `record/*.json` and the witness's in `tools/root/witness-*.json`.

**My own cells** ran on an archive tree of `v11.1.0` and a clone with the patch applied, built with `tools/root/slim/build.sh`, through `guarded`. The probe is `tools/critique/probe.mjs`, and its readings are `tools/critique/probe-*.json`. Every number below names its engine. Both engines come from the tree's own Playwright 1.61.1. Chromium is its headless shell with `--use-angle=metal --enable-gpu-rasterization`, and none of my readings depends on backdrop blur. WebKit is its WebKit build 2311, which is not Safari.

## The verdict

The roots of items 2, 3 and 4 are shown at file and line, and they check out at v11.1.0. The cures for the content drift (the pad pinned per posture, the per-child pop deleted), for the collapse's tail (settle at the scalar's first crossing), for the endpoint rounding (`getSize` to the fraction) and for the press (no ring room without a ring, snapping held for the glide) are at the root, and none of them hides motion. The patch applies cleanly to `v11.1.0` and also to `release/11.1.1`, which is 11.1.2's base (`patch -p1 --dry-run`, both exit 0).

Three things block, each judged twice below:

1. Item 1's cure keeps the entering face's fade short and over the leaving face. The ROOT cites wi8's R-3 for it, but the fade breaks R-3's window and phase.
2. Item 1's long first frames are dismissed with "no dock work fills those frames". The record's own rows contradict that.
3. daraksha's 58.95 px plate drift is attributed to its 11.0.2 pin. It is daraksha's own fission row, so the bump does not cure it.

Five major and nine minor items follow.

## Blocking

### B1. The face still fades in about 55 ms over the leaving face; R-3, which the ROOT cites, rules both out

**What the patch does.** `layers.css` (patched): `opacity: clamp(0, calc(var(--dock-expand-t) / var(--dock-reveal-window)), 1)` with `--dock-reveal-window: 0.4` on the entering pane, from the morph's first frame. The leaving pane keeps v11.1.0's `opacity: calc(1 - var(--dock-morph-t))` (`layers.css:193-195`).

**What R-3 rules.** `waves/W-I.8.md:92-95`: one window, `w(x) = clamp(1 − x / 0.55, 0, 1)`. The summary reads `w(e)` and the run `w(1 − e)`, with `e` the dock's openness. So on either posture change the leaving face is gone by 55 % of the travel and the entering face starts at 45 %. The content goes out, then in (P0a's rule 4): "never two things at strength". The window was widened to 0.55 because the earlier windows "gave a fade 2 to 3 samples at 60 Hz against P0a's 'a leg is at least five frames long'". W-I.8's fade bound (`:271`) says a fade lasts at least 75 ms and no two samples 16.7 ms apart differ by more than 0.4. BM law 7 (`DESIGN.md` §1) sets a floor of the same kind: no leg shorter than 83 ms, and none lands more than two fifths of its travel in 16.7 ms.

The ROOT says "This is the redesign's choice too: wi8's R-3 … fades the face as one." R-3 does fade the face as one, but on a different window and in the other phase.

**The numbers** come from the ROOT's own witness rows (`tools/root/witness-*.json`, `raw.open`, fourier repro, 1440 light, cure):

| engine | first morph frame | +8 to 10 ms | +16 to 19 ms | the seal (leaving) in that frame |
| --- | --- | --- | --- | --- |
| Chromium | 0.124 | 0.406 | 0.573 | 0.771 |
| WebKit | 0.124 | 0.412 | 0.614 | 0.754 |

- Every run seat rises 0.45 in 16.7 ms (Chromium), over the 0.4 bound, and 0.49 in 19 ms (WebKit). Part of that is keyframes' fixed first step (item 1's other root), so the step clause fails only where a frame or the first step jumps. The length and the overlap below fail on every cell.
- The spring (`dock` preset, response 0.3, ζ 0.88) reaches 0.4 of its travel at about 62 ms, so the whole face lands in about 60 ms. That is under both the 75 ms and the 83 ms floors.
- In the same frame the seal stands at 0.77 at the dock's centre, inside the uncovered plate, while the seats around it are at 0.57. Those are two faces at strength in one place: what R-3 calls "v11.0.1's look and the thing the owner called not well defined".

**My cells** (1440 light; `tools/critique/probe-*.json`) read the same on every page. With the patch:

- the entering face's fade runs from its last 0 to its first 1 in 46 to 62 ms in Chromium and 54 to 73 ms in WebKit (fourier, the grouped page, the vertical dock, opens and closes);
- its largest change within 17.5 ms is 0.31 to 0.38 in Chromium (0.70 where a frame came late) and 0.12 to 0.48 in WebKit;
- min(seal, strongest seat) peaks at 0.66 to 0.70 in Chromium and 0.63 to 0.70 in WebKit, on every open and every close.

v11.1.0 reads much the same: 50 to 67 ms, and 0.65 to 0.71, with 1 on the open (the Log in seat). So the patch cures the pop and keeps the short, overlapping fade.

The witness's item 1 reading ("pop") is the largest opacity in the first morph frame alone, so it reads GREEN with the rest of the fade unread.

**First judgment.** Item 1 is the owner's "rough first and last frames". A face that goes from 0 to 1 in about 55 ms, over the other face at 0.7, is a rough first frame by the house's own bound. The cure cites R-3 and leaves exactly what R-3 changed. It blocks.

**Second judgment.** Could the 0.4 window stand as 11.1.0's shipped value, outside the redesign's measure? The ROOT itself grounds the cure in R-3, and P0a and BM law 7 are house law, not wi8's private gate. A cure for "rough first frames" that leaves the first frames' fade unread and failing is incomplete. The block holds.

**The fix.** Take R-3's pair on the one scalar in 11.1.2, both panes:

- with `p` the per-swap progress `--dock-morph-t` (0 → 1 in both directions), the entering pane reads `clamp(0, 1 − (1 − p) / 0.55, 1)`;
- the leaving pane reads `clamp(0, 1 − p / 0.55, 1)`, in place of today's `1 − p`;
- or a window that the ROOT shows meets the 75 ms and 0.4-per-17-ms bound with no overlap.

Then add the fade's length, its largest 17 ms step and the overlap to the witness, and drop the frame-1 "pop" as the item's only reading.

### B2. "No dock work fills those frames" is past its evidence, and the record's rows say the opposite

**The ROOT** (*Long frames*): four closes traced on live fourier in Chromium showed no long frame, so "No dock work fills those frames, and nothing here cures them". The record's long frames are put down to machine load.

**The record's rows** (`record/*.json`, every morph segment, `longFrames`, counted by frame index and divided by the number of segments reaching that index):

| engine | frame 1 | frame 2 | frame 3 | frames 4 to 7 | frame 8 and later |
| --- | --- | --- | --- | --- | --- |
| Chromium | 0.008 | **0.088** | 0.008 | 0.008 to 0.028 | 0.003 |
| WebKit | **0.185** | **0.090** | 0.031 | 0.020 to 0.046 | 0.013 |

- Load does not choose a frame index. These frames cluster at a morph's start: 30 times the late rate in Chromium's second frame, and 14 times in WebKit's first.
- They also came on the repro, a page that holds nothing but the dock: 3 of 4 closes at 1440 in Chromium, 25 to 42 ms, one 213 px step (`RECORD.md` item 1 table).
- At Chromium's per-close rate, four traced closes expect about 0.35 long frames, so finding none is no evidence of absence.

So the long first frames are tied to the morph's start, and the work that starts there is the dock's:

- `will-change: transform` arming on the root and on both `.dock-controls` children at `[data-morphing]` (`layers.css:106`, `shape.css:137`), which promotes layers and rasterises them at the first frame;
- the post-flush `measure` and `anchor` reads (`useDockMorph.ts:116-124`, `dockMorphMeasure.ts:656-774`);
- the ResizeObserver set on every pane and seat (`dockMorphMeasure.ts:394-405`).

These are candidates, not roots, and the ROOT has to read which one it is.

**First judgment.** These frames are the owner's item 1 at its plainest: 25 to 82 ms frames with 47 to 363 px steps in the first frames of opens and closes, on every site, in both engines. The verdict sends him an all-clear the rows do not support. It blocks.

**My cells** (Chromium, 4x CPU throttle, the fourier repro, 6 opens and 6 closes per tree; `probe-chromium.json`, `cpu`) give the same answer. The second frame of a morph is the long one, while the median frame from the eighth on is 8 to 15 ms:

| | opens, second frame | closes, second frame |
| --- | --- | --- |
| v11.1.0 | 29 to 38 ms, 6 of 6 | 53 to 62 ms, 6 of 6 |
| with the patch | 13 to 53 ms, 5 of 6 over 20 ms | 33 to 61 ms, 6 of 6 |

The frame is there on both trees, so the patch does not touch it. WebKit shows it unthrottled. The first frame of a close arrives 26 to 37 ms after the frame before it in 12 of 14 closes, on both trees (18 ms in the other two, one per tree, both on the vertical dock), against 8 to 12 ms frames after it (`probe-webkit.json`, `closeDt`).

**Second judgment.** Could the clustering come from the probe itself, from an input dispatched at the start of the route? The idle-timer closes have no input at their start, and the repro's dock-only page shows the same frames. My cells close by a synthetic `keydown`, with no input dispatched through the driver. My sampler reads the same boxes every frame, so it cannot single out the second one. The block holds.

**The fix.** Under the load the record had, or under Chromium's CPU throttle, trace enough closes to catch the frame (20 or more), read what fills it, and place the cure. Until then the verdict reads "reproduces; not rooted".

### B3. daraksha's 58.95 px drift is its own fission row, so the bump does not cure it

**What the record and the ROOT say.** "daraksha's plate drift (58.95 px) is its 11.0.2 pin. No 11.1.0 dock shows it, so the bump cures it." The sites table repeats it ("That cures its plate drift").

**What daraksha does.** daraksha at 61b36f0 draws its theme seat as a separate fission dock beside the main plate. It translates the whole row, the main dock included, by half the seat's width and gap as the seat pulls out:

```css
.fission { translate: calc(-0.5 * (var(--seat-w) * var(--a) + var(--seat-gap) * var(--g))) 0; }   /* src/shell/SiteDock.vue:476-488 */
```

That runs on glass's `--dock-morph-t`, mirrored each frame (`SiteDock.vue:69-115`).

**The record's numbers fit it exactly.** A plate that grows about its own centre by Δ, inside a row that moves by X, moves its left edge by −Δ/2 − X and its right edge by +Δ/2 − X:

- at 1440: −180.1 and +62.2, so Δ = 242.3 and X = 58.95;
- at 390: −154.6 and +36.7, so Δ = 191.3 and X = 58.95.

X is the same at both widths, as a fixed seat width and gap would give. No glass version enters it.

**First judgment.** The site row tells daraksha that a bump cures a 59 px sideways drift that the bump cannot touch. That drift is the owner's item 2, "it should not shift around in flow of the page horizontally", on a site he reads. It blocks the sites table.

**Second judgment.** Could 11.0.2's morph origin also contribute? The arithmetic leaves no remainder at either width (to 0.01 px), so there is nothing left for glass to contribute. The block holds.

**The fix.** Root it to `SiteDock.vue:476-488`, the pair centring. Place it:

- on daraksha now: centre the pair at rest, and do not re-centre it while the dock animates;
- on the 11.2.0 fission seat as a hard cell: the main plate stays anchored while the seat leaves it, as the owner's anchor law and BM §6.3's window imply.

## Major

### M1. A shipped visual spec reads the deleted knob

`tests-visual/release-11-0-2.spec.ts:1447,1466` (at v11.1.0 and at `release/11.1.1`) reads `--dock-stagger-window-size`, with a fallback of 0.55, to bound each frame's opacity step through a fold, horizontal and vertical, at 1440 and 390.

- After the patch the token is gone. The spec bounds a step at `dt / 0.55 + 0.05` while the face moves `dt / 0.4`, so it fails at any expand frame where `dt` exceeds about 0.07, and the spring's early frames move `dt` 0.11 to 0.13 at 60 Hz.
- The ROOT says "No site and no other test sets or reads them". That is false.
- The checks ran `tests/components/custom/dock`, `tests/styles` and `tests/gates`, but not `tests-visual`.

The patch must carry the spec onto the face's real window, whichever B1 settles on. This spec is also the vertical-dock fold witness the ROOT lists as not run (*Not run*, "Vertical docks").

### M2. The keyboard route is missed, and the smaller root for a fitting run is set aside

Neither the record nor the witness reaches the theme seat by keyboard.

- With the patch, a key's focus still counts the ring's room (`ring` is true for `:focus-visible`). So on fourier at 1440, a run flagged `data-run-fits` and 4 px over its port still glides the whole row 4 px when the theme seat takes keyboard focus. The owner's "toggling it should not shift it around" names no input.
- wi8's RU-52 is one rule: `.glass-dock[data-run-fits] :where(.dock-layers) > .dock-run { overflow: visible; }` (wi8 `run.css:524-529`). A run whose seats all show is then no scroll port, so neither a press nor a key moves it, and the ring paints into the visible overflow.
- The ROOT notes RU-52 and the first draft's different rule (snapping off for a fitting run) but reads neither on the keyboard route.

**My keyboard cell** (Chromium and WebKit, 1440 light, the fourier repro, About focused, then ArrowRight to the theme seat, which matched `:focus-visible`):

- v11.1.0 moves every seat 4 px in 1 frame;
- with the patch, every seat moves 4 px over 4 frames, at most 1 px a frame.

Both engines read the same. The row still moves, in fewer frames than the five the ROOT's hard cell 5 asks of a reach's glide.

For 11.1.2:

- keep `ring` for a run that does not fit (390), where it is right;
- add RU-52's rule, or show why it cannot ship in a patch;
- add a keyboard cell to the witness.

### M3. keyframes' tooltip is placed against the ROOT's own rule

The ROOT's placement rule: "Every cure above is a shipped 11.1.0 defect. It goes in 11.1.2." The keyframes tooltip that outlives the open and follows the hidden seal 142 to 145 px is a shipped 11.1.0 defect, and the record placed it in 11.1.2. The ROOT moves it to 11.2.0 for three reasons, and none of them holds as given:

- **"It needs a mark for the `#collapsed` face."** That mark is the cure itself: a `provide` around the `#collapsed` slot like `DockFace` (`dockContext.ts:105-118`, six lines), and a watch on the expand edge beside the one at `participation.ts:126-129`.
- **"It needs a tooltip close through reka's root."** `release/11.1.1` already injects reka's `TooltipRoot` context in `TooltipContent.vue` (`injectTooltipRootContext`, read as `tooltipRoot.open`), and that context carries `onClose` (reka-ui 2.10.1, `Tooltip/TooltipRoot.js`), so the close is `() => tooltipRoot.onClose()` passed as `close`.
- **"It reproduces only in Playwright WebKit."** Chromium never opened that tooltip at all (`RECORD.md` item 5). The open is a race between the tooltip's delay and the hover open, not an engine trait, and the root (`participation.ts:124-130`) is engine-agnostic. wi8 carries it.

Place it in 11.1.2, or say which reason survives.

### M4. Item 5's verdict reads "not on fourier", but it was not read

The record could not draw a native tooltip, which is a different thing from not reproducing it. I confirmed the source claim: the bundle fourier.babb.dev serves now binds `title: u(t) ? "Switch to light mode" : "Switch to dark mode"` on the `DockControl`, and "Switch to dark mode" appears nowhere else in the bundle.

Why a native tooltip lands at the screen's far left is not shown. AppKit places a native tooltip at the pointer, so the owner's frame is itself unexplained. "The browser's own tooltip, which no glass code places" is an inference, and fourier adopting glass's Tooltip is a substitution, not a root.

Mark item 5 as unrooted, with the owner's own reading owed: the browser, its version, and whether the page was zoomed or on a second display. Keep the fourier change as a recommendation.

### M5. The patch is witnessed on v11.1.0, and 11.1.2 builds on 11.1.1

The phone-scroll row, 11.1.2's first row, applies to `release/11.1.1` at 4f1fa667e. 11.1.1 changes three files the patch's cells depend on:

- `layers.css`: the reduced-motion pane crossfade, an `opacity` transition on `.dock-layer.is-active`;
- `DockControl.vue`: the press now rides `useLiquidPress` defaults;
- `TooltipContent.vue`.

The patch applies there, but no cell has run there. Re-run the witness on 4f1fa667e with phone-scroll's patch and this one, including one reduced-motion cell, before the build takes it.

## Minor

1. **Stale contract text.** The patch leaves `layers.css:166-177` ("ZERO opacity authority on the active pane … never faded") and `:228-233` ("the entering pane revealed by the clip aperture + child stagger") standing over a rule that now fades the active pane.
2. **"The plate's last steps decrease into the settle frame in every cure cell."** The ROOT's own example is −4.22, −3.03, −1.16, −1.74, −0.37 (WebKit), and the harness page in WebKit reads −0.56, −0.58. Say "the last step is the smallest", which is what hard cell 4 asks.
3. **A keyboard reach that stops a glide mid-way hands snapping back off a snap point.** `reach` calls `stopGlide` for a ring reach to a seat already in view, mid-glide (a fast arrow traverse). Removing the inline `scroll-snap-type: none` there makes the engine re-snap from an unsnapped offset in one frame. Hold the snap until the glide's own settle, or retarget the glide.
4. **Mixed precision.** `getSize` is now fractional, but `extentOf` and `publishYield` still read seat extents from `offset*` (`useDockRun.ts:181-191`, `dockMorphMeasure.ts:364-374`), and `runEdge` mixes the two. A run within a pixel of fitting can flip `data-run-fits`, and with it the reserve yield, at the bump. No cell covers it.
5. **The pane becomes a backdrop root while it fades.** An `opacity` below 1 on the run pane makes it a backdrop root for any `[data-active]` capsule seat that is a direct child of the run (`.glass-capsule` with its `backdrop-filter`, `controls/icon-button.css:224-237`). That is the lens the #47 fence names (`morph.css:67-76`). The leaving pane already does this on v11.1.0, so it is not new in kind, but the frost lands in one frame when the fade reaches 1. Neither headless lane can read it; it needs the GPU lane or Safari.
6. **Sites not listed.** Home Assistant's dock (hassio-config sets `--dock-collapsed-padding`, `frontend/src/styles/scale.css:60`, which the pinned collapsed pad reads) and atlas's docks are not in the sites table. The owner asked for all docks.
   - Atlas's own film arrived after the ROOT (`inbound/atlas-2026-11-23/README.md`, glass 10.1.2). It is the first site where the layout-box cell shows. A closing figure dock holds its open width in the row through the close and the tail, then gives it back in one frame. At 390 that wraps the row, and the figure drops 64 px for about 500 ms and snaps back.
   - The 11.1.2 settle at the first crossing halves that hold but keeps the jump. The 11.2.0 cell should name atlas as its witness, and the sites table should carry atlas's row.
7. **The first step's release.** glass declares keyframes.js `^6.0.0`, so a keyframes 6.0.x patch reaches every site on install without a glass release. "glass picks it up at its next keyframes.js bump" is only true for the lockfile.
8. **gaggle's G1.** gaggle's report puts G1 on the engine's own focus scroll, with `reach` giving way to it (`README.md:102`). The ROOT says G1 "is item 3's root" without answering that. The witness's 390 tap, which glides with the patch, is the answer; say so.
9. **A claim about wi8 with no reading.** "wi8 has no reserve-and-scale seal for it to snap" (item 4, the WebKit residue) is stated without a reading. Either read wi8's seal at the settle in WebKit, or drop the clause; hard cell 4 already carries the residue.

## What checks out

- **Item 1:** the pop of a `display: contents` group (`layers.css:286-314`; fourier `AppDock.vue:461`). The per-child selector cannot reach a box the host did not make.
- **Item 2:** the pad lerp (`morph.css:119-123`, `:150-154`), with origins read once at the arm (`dockMorphMeasure.ts:656-774`). It is also a P5 breach (`docs/design/motion-canon.md`, P5: never animate `padding`), which the ROOT could cite. The 0.82 pop about each child's centre (`layers.css:306`) checks out too, on color (value.js `Dock.vue:305`) and fourier (`AppDock.vue:447-459`).
- **Item 3:** reach counts the reserve for a pointer press (`useDockRun.ts:217-229`, `:402-406`), and glide writes are snapped in a `mandatory` port (`run.css:260`). Both engines land in one frame, and the 390 tap glides with the patch.
- **Item 4:** `useDockSpring.ts:95-104` passes no thresholds, so keyframes' 1e-3 defaults hold (dist `sequence-BvpIpCGp.js:219-227`). The dock preset's `settleBand: 0.02` is dropped too, and the first crossing is the right cut, since a 0.02 band would land 13 px early. Every channel the scalar drives clamps at 1, so settling at the first crossing hides no motion. `dispose()` inside `onFrame` stops the loop without a second `onSettle` (`playback.ts`'s generation guard; `dispose` does not set `settled`).
- **The rounding:** `offset*` rounds the endpoints (`dockMorphMeasure.ts:7-11`, `:316-320`, `:772`), and `k` (`:675`) carried the same error.
- **The fixed first step:** `playback.ts:242`, dist `sequence-BvpIpCGp.js:119-121`.
- **Item 5:** `participation.ts:124-130`, and TooltipContent passes no `close` at v11.1.0.
- **The pins:** fourier serves 11.1.0 (`web/package.json:22`), and daraksha pins 11.0.2.
- **The pad pin, on the paths the witness did not read** (my cells, 1440 light, both engines). The leaving faces hold: the seal on an open and the run seats on a close travel 3.87 to 3.99 px on v11.1.0 and 0 with the patch. On the harness's vertical dock (`dock-v-closed`) the entering seats travel 4.1 to 4.16 px on v11.1.0 and 0 with the patch, and the leaving seats 1.57 to 1.64 px and 0. The vertical pin and the leaving faces are clean. The witness should carry these cells, but they do not change the cure.
- **The WebKit residue.** The grouped page's seal steps 1.31 px at the settle on v11.1.0 and 0.49 px with the patch (WebKit, mine as well as the witness's); fourier's repro steps 0 in both trees.

## My readings

`tools/critique/probe.mjs` on the two archive trees, 1440, light, at device scale factor 2. It covers the fourier repro (three open and close cycles, closed by Escape), the grouped page (two), the harness's vertical dock (two, closed by a press outside) and one keyboard reach. In Chromium it also ran six cycles under a 4x CPU throttle. One browser and one context per tree, closed in `finally`.

**Chromium** (`probe-chromium.json`):

| reading | v11.1.0 | with the patch |
| --- | --- | --- |
| entering seats' travel, open (fourier / group / vertical) | 8.68 to 9.32 / 14.69 / 4.1 px | 0.02 / 0 / 0 px |
| leaving seal's travel, open (fourier / group) | 3.89 to 3.91 / 3.91 px | 0 / 0 px |
| leaving seats' travel, close (fourier / group / vertical) | 3.91 to 3.93 / 3.92 / 1.57 px | 0 / 0 / 0 px |
| seal's settle jump, close (fourier / group) | 0.02 / 0.83 px | 0 / 0 px |
| open and close, ms | 549 to 559 | 257 to 265 |
| entering face's fade, last 0 to first 1 | 50 to 61 ms | 46 to 62 ms |
| its largest change within 17.5 ms | 0.30 to 0.47 | 0.31 to 0.38, 0.70 once |
| two faces at strength, min(seal, strongest seat), open / close | 1 on fourier (the Log in seat), 0.68 to 0.70 on the grouped page / 0.67 to 0.71 | 0.66 to 0.70 / 0.66 to 0.69 |
| keyboard reach of the theme seat (first seat's move, frames, largest step) | −4 px, 1 frame, 4 px | −4 px, 4 frames, 1 px |
| second frame of a morph under 4x throttle, opens / closes | 29 to 38 / 53 to 62 ms | 13 to 53 / 33 to 61 ms |
| median frame from the eighth on, same runs | 8 to 11 ms | 8 to 15 ms |

**WebKit** (`probe-webkit.json`, under `guarded --exclusive webkit`; no throttle in this engine):

| reading | v11.1.0 | with the patch |
| --- | --- | --- |
| entering seats' travel, open (fourier / group / vertical) | 9.29 to 9.85 / 14.64 / 4.1 to 4.16 px | 0 / 0 / 0 px |
| leaving seal's travel, open (fourier / group) | 3.87 to 3.89 / 3.90 to 3.91 px | 0 / 0 px |
| leaving seats' travel, close (fourier / group / vertical) | 3.99 / 3.97 / 1.61 to 1.64 px | 0 / 0 / 0 px |
| seal's settle jump, close (fourier / group) | 0 / 1.31 px | 0 / 0.49 px |
| open and close, ms | 554 to 575 | 264 to 284 |
| entering face's fade, last 0 to first 1 | 55 to 67 ms | 54 to 73 ms |
| its largest change within 17.5 ms | 0.23 to 0.46 | 0.12 to 0.48 |
| two faces at strength, open / close | 1 on fourier, 0.67 on the grouped page / 0.65 to 0.71 | 0.66 to 0.70 / 0.63 to 0.70 |
| keyboard reach of the theme seat | −4 px, 1 frame, 4 px | −4 px, 4 frames, 1 px |
| interval before a close's first morph frame | 18 to 36 ms (26 or more in 6 of 7) | 18 to 37 ms (26 or more in 6 of 7) |

## Files

- `critique.md`: this file.
- `tools/critique/probe.mjs`: the critic's cells (the leaving faces, the fade, two faces at strength, the keyboard reach, the vertical dock, and Chromium's CPU-throttled frame intervals).
- `tools/critique/probe-chromium.json` and `tools/critique/probe-webkit.json`: its readings.
- `trees/`: the archive trees, gitignored and deleted when this seat finished.

**To rerun the probe:**

1. Make `trees/v11.1.0` and `trees/cure` as the ROOT's *To rerun the witness* steps 1 to 3 do: `git archive v11.1.0 -- . ':(exclude)docs'` keeps the 6.7 GB `docs/` out.
2. Run `~/.claude/guard/guarded -- node tools/critique/probe.mjs chromium tools/critique/probe-chromium.json`.
3. Run `~/.claude/guard/guarded --exclusive webkit -- node tools/critique/probe.mjs webkit tools/critique/probe-webkit.json`.

# Second challenge, round 1

Written 2026-11-28 by a critic seat (claude-opus-5-5). It judges this round's `cure-11.1.2.patch`, the `ROOT.md` section "Second challenge, round 1" and the 2026-11-28 blocks of `SITES.md` against the brief (the owner's item 1, rough first frames when a dock opens or closes, on every site; value.js's items 2, 6, 8, 9, 10, 11 (b) and (d), 13 and 15; the rail end; LF-56) and the owner's law (nothing changes instantly; no masking fallback; cure at the root).

**Read.** The patch in full; `ROOT.md`, `STUDY.md`, `RECORD.md` (as the first round left them), `SITES.md`, the first challenge and its fold; `inbound/value-js-2026-11-24-four-sites.md` and `inbound/owner-2026-11-23-rail-end.md`; queue item 5 and the scope sections it names. Consumers from `origin/master` with `git show` and `git grep` (refs checked against `git ls-remote`, all current): fourier-analysis 89337ad8, keyframes.js 2a11fb1f, value.js 56113722, daraksha c2d0bb82; atlas's live line `~/Programming/.u-build/lv-atlas` at da0528f (the round's f79d949 is its ancestor); gaggle at `origin/site-redesign`; Home Assistant at hassio-config `master` (9f2c11602).

**My trees.** `git archive v11.1.1 -- . ':(exclude)docs'` into `trees/c2-base`, a clone with the patch into `trees/c2-cure`, `node_modules` a symlink to the main checkout, each built with `tools/root/slim/build.sh`. Once these readings were taken I tried to delete them, with `trees/c2-x` (a scratch copy for the stack checks in M4), and the session's permission check refused the removal. They are still there (17, 18 and 18 MB), gitignored, and need removing by hand; nothing was logged as deleted. Every browser run went through `guarded` (WebKit under `--exclusive webkit`), one browser per run, a context per cell. Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`; WebKit is its build 2311, which is not Safari. The machine's load average was 28 to 37 through every run. No reading depends on backdrop blur.

## The verdict

The round builds what the brief lists, and the build seat's readings reproduce on my own trees in both engines (*What checks out*). Two things block:

1. Under load, the first frames of an open and a close still cut, and the round did not read them. The placement that leaves them to 11.2.0 and keyframes.js rests on a bound keyframes.js's change does not give, and glass already ships the clock that would give it.
2. Item 10's fade drops content that did not change to near 0 in one frame whenever anything is added to or removed from the folded face.

Five major and eleven minor items follow.

## Blocking

### S1. Under load the first frames still cut, and the stated path to curing them does not bound the cut

The brief names this round's subject as the owner's item 1, "rough first frames when a dock opens or closes, on every site", and asks the critic to read the first frames under load and under Chromium's CPU throttle. The round's ROOT section has a reading of neither.

**My cells** (`tools/critique2/probe.mjs`, cell `cpu`; the fourier repro at 1440 light, a freshly loaded page, 6 opens and 6 closes per tree; per morph, the largest change in one frame of the strongest run seat, the weakest, and the seal):

| | v11.1.1 | cure |
| --- | --- | --- |
| Chromium, 4x CPU throttle: the morph's second frame interval | 21 to 110 ms | 24 to 92 ms |
| its largest face step in one frame, opens | 0.37 to 0.88 (5 of 6 over 0.4) | 0.31 to 0.91 (4 of 6 over 0.4) |
| the same, closes | 0.72 to 0.88 (6 of 6) | 0.48 to 0.91 (6 of 6; in 4 of 6 the leaving seats go from 0.91 to 0 in one frame) |
| the plate's largest share of its travel in one frame | 0.15 to 0.75 | 0.17 to 0.67 |
| the two faces together, min(seal, strongest seat) | 0.20 to 0.68 | 0 to 0.06 |
| WebKit, as the machine was: largest face step, opens / closes | 0.27 to 0.49 / 0.29 to 0.33 (1 of 12 over 0.4) | 0.22 to 0.27 / 0.21 to 0.32 (0 of 12) |

The round's own re-read on v11.1.1 (`ROOT.md`, "The first round's witness, re-read on v11.1.1") shows the same cut unthrottled: the cure's leaving face on the open steps 0.47 (1440 light) and 0.49 (1440 dark) within 17.5 ms in Chromium, over the 0.4 bound the cure cites, on the first open after a page load. The section does not mention it.

So the cure takes away the overlap and the pop (good, and it holds under the throttle), but the jump moves from the entering face to the leaving one. Under a phone-class CPU the leaving face is gone in one frame on most closes.

**The placement does not hold as written.** The ROOT and the fourier note say that keyframes.js's change (the first painted frame is the spring's start, a first step of 0) "bounds the step after a long first frame" and "will make the step after it smaller". The long interval falls on the spring's second frame, so the step after it is set by that interval's length, not by the first step. Computed on the dock spring (response 0.3 s, ζ 0.88) with the cure's window (0.55), the leaving face's step across one long frame:

| long frame | today (first step 16.7 ms) | with a first step of 0 |
| --- | --- | --- |
| 25 ms | 0.33 | 0.18 |
| 36 ms | 0.49 | 0.33 |
| 50 ms | 0.70 | 0.54 |
| 80 ms | 0.91 | 0.98 |
| 92 ms | 0.91 | 1.00 |

The keyframes.js change helps frames up to about 40 ms and makes the step larger past about 70 ms, which is where the throttled arm sits.

**glass already has the bound.** `src/composables/motion/spring/exitClock.ts:58-82` (v11.1.1): "It advances by at most one 60 Hz frame per frame, so a long frame ... slows the run rather than skipping a stretch of it" (`elapsed += Math.min(now - last, 1000 / 60)`, `:70`). The sheet's detents and `useSpringMount` run on it. The dock's morph spring does not, so a long frame skips a stretch of the morph.

**First judgment.** The round's subject is the owner's item 1. Under a 4x CPU throttle, Chromium's stand-in for a phone, every morph on the cure still has a one-frame face step of 0.31 or more, ten of twelve over the bound the cure cites, and four of six closes cut the leaving face from 0.91 to 0 in one frame. The round re-read the first round's witness on v11.1.1 but not its throttled trace (`tools/root/trace-frames.mjs`). It blocks.

**Second judgment.** Could the fold's placement stand (the arm's cost is 11.2.0's hard cell 7)? The arm's cost is 11.2.0's, but the cut is the spring skipping time across the long frame, and the house's own exit clock already caps that in a few lines. The keyframes.js reason does not hold past about 70 ms. The block holds.

**The fix.** Either:

- drive the dock's morph scalar on a clock that advances at most one 60 Hz frame per frame, as `exitClock.ts` does, so a long arm frame delays the morph rather than skipping its first fifth, and add the throttled cell to the witness (no face step over 0.4 within 17.5 ms, no plate step over a fifth of its travel, in the first three frames);
- or return the placement to the orchestrator with the corrected keyframes.js figure, and tell the sites that a long frame at a motion's start still cuts the leaving face in 11.1.2.

### S2. A change in the folded face blinks the content that did not change

**What the patch does.** `GlassDock.vue` observes the summary with `{ childList: true, characterData: true, subtree: true }`. On any mutation at rest on the folded face it runs `fadeSummaryIn()`, a WAAPI fade of the whole summary pane from opacity 0.

**My cell** (`insert`; the fold page folded at rest; one node appended beside the summary's own text, then removed, as a site's `v-if` mark is; the text that did not change):

| | v11.1.1 | cure |
| --- | --- | --- |
| Chromium, node added: the text's lowest opacity, time under 0.99 | 1, 0 ms | 0.06, 177 ms |
| Chromium, node removed | 1, 0 ms | 0.04, 177 ms |
| WebKit, added / removed | 1 / 1 | 0.15, 161 ms / 0.14, 162 ms |

The round's own `fold` cell shows the same for a swap of the text: "drops to 0, fades in".

**Where it lands.** Any folded face whose content is partly live: a status dot or badge beside a glyph, a count or a name that updates. Of the sites read, none hits the insertion case today. atlas declares a dot beside its folded handle's Ellipsis (`<span v-if="dirty">`, lv-atlas `src/charts/frame/PlateDock.vue:414`), but no parent passes `dirty` on its live line; fourier's plot tools seal toggles a `StatusDot` (`PlotToolsDock.vue:50-55`) from a menu that holds the dock open. A content swap at rest (keyframes' seal at 390, daraksha's `PageIcon` on a route change while folded) gets the empty frame, which is item 10's own case.

**First judgment.** Value.js's item 10 is a seal that sits empty for 120 to 200 ms and then appears at full strength; the placement asks for the content to fade in. The cure also takes a glyph that is already at full strength to 0.04 to 0.15 in one frame, which is a new instant change on content that did not change, written into the library's own path for every dock. No site read hits it yet, and the fix is a few lines. It blocks.

**Second judgment.** Is the dip the fade-in seen from the other side, so no worse than 11.1.1's swap? On a swap the old glyph leaves in one frame on both trees, and the cure adds an empty frame. On an insertion beside unchanged content, 11.1.1 changes nothing that was there, and the cure blinks it. The block holds for the insertion and removal case.

**The fix.** Fade what arrives, not the pane: animate the added nodes (the observer's `addedNodes`) from 0, and leave the pane's opacity alone; or fade the pane only on the empty-to-filled edge, which is value.js's case; and add the insertion cell to the witness (unchanged content stays at 1).

## Major

### M1. Item 9 turns the only tween in a scheme flip into a cut

The cure zeroes `--dock-motion-fast` for two frames under `data-glass-scheme-flip`, so the dock's words change in the frame the ground and plate do: `word` 202 ms on v11.1.1, 0 ms on the cure, in both engines (my re-run). The placement asked for this ("the words and the glyph change on the plate's clock"), and the plate's clock in a flip is one frame, so the whole flip is now an instant change. The owner's standing law is that nothing changes instantly. The placement defers the flip as one tween to the dock-redesign minor. The law and the placement disagree; the owner should rule before 11.1.2 ships. A hover or press fill on the theme seat that changes inside those two frames also lands at once.

### M2. Item 6 lengthens glass's own bezier and delay readers, and the decision is left open while the patch ships it

The ROOT lists them: the disclosure chevron and the dialog's rebuff flash on the press clock (0.12 to 0.28 s), the press scale under `.motion-calm`, `reveal.css`'s fade and blur legs (overlay 0.45 to 0.67 s, menu 0.20 to 0.33 s), HandMark's per-line delay, `liquid-enter.css`'s 0.618 overlap, the viz cascade's cap, slider, grasp, expandable-container and CTA-seat transitions. A spring replayed on its own clock moves as before until its end; a delay or an overlap that is a fraction of the clock does not, so those choreographies play 1.3 to 2.3 times slower. The ROOT ends "This is left to the owner." It needs that ruling, or those readers moved to the band settle, before the release close. `route-motion.test.ts` now records 1.075 for zoom's world over its foreground (was 1.267); that is a ratio of horizons, while the test's name ("the world outlives the foreground") is about the seen ends, whose ratio the patch does not change.

### M3. Every vertical dock grows 8 px, and two sites are not told

`density.css`'s new `.glass-dock.vertical { --dock-padding-block: var(--dock-padding-inline) }` applies to every vertical dock that does not set its own block pad. The round's rail cell reads the open rail at 365 px on v11.1.1 and 373 px on the cure, pill and rounded, in both engines. fourier's `StageDock` turns vertical in a phone's column (`StageDock.vue:98`, used by `PlotToolsDock`), and daraksha's `ControlsSeat` does the same at 430 px and under (`ControlsSeat.vue:161`). Neither site's note says so; only glass's demo note does. atlas keeps its pad (its `--dock-padding-block` sits on the dock root, unlayered).

### M4. The stack with phone-scroll and overflow does not apply as the ROOT says

The ROOT: the cure applies "with the colour-mix patch and each of `audit/phone-scroll/cure.patch`, `audit/phone-scroll/scrim.patch` and `design/overflow/cure.patch`". On a fresh v11.1.1 archive:

- after `audit/phone-scroll/cure.patch` (as committed, and as it now stands in the working tree, rewritten at 16:14), `git apply --check` of the cure fails at `PopoverContent.vue:156`; `patch -p1` takes the working-tree version's hunk with fuzz 2 and an offset of 8;
- after `design/overflow/cure.patch` (both versions), it fails at `run.css:439`; `patch -p1` takes the working-tree version with fuzz 1;
- with the cure first, both other patches fail on the same files;
- the colour-mix patch (either order) and the scrim patch stack cleanly.

phone-scroll's patch is 11.1.2's first row. The cure has to be re-based onto the stack it will ship in, and that stack's witness taken there.

### M5. A reversal holds the plate one frame and then lurches (both trees)

No cell had reversed a morph. My `reverse` cell reverses an open (Escape once the scalar passes 0.35) and a close (a press on the seal at 0.35). In both engines and on both trees the plate's width step at the reversal is 0 px for one frame, then 52 to 56 px in the old direction in the next, then 0.5 to 5 px, then it turns. In the frames from the reversal on, the faces' largest one-frame step is 0.14 to 0.26 on the cure and 0.53 to 0.59 on v11.1.1, so the patch improves the faces; the plate's stall and lurch are 11.1.1's, and no hard cell for 11.2.0 names a reversal. Add one.

## Minor

1. **`data-summary` is stamped in `onMounted`**, so prerendered HTML (daraksha builds with vite-ssg) carries none, and the empty-summary and bar-corner rules do not apply until hydration; the `:has()` rules did from the first paint. No consumer's dock hits it today (daraksha's docks author `#collapsed` and are pills), but rendering the attribute from the template, as `data-persistent` and `data-marked` are, removes it.
2. **Specificity by repetition.** `[data-summary][data-summary="empty"]` keeps the replaced `:has()`'s specificity so run.css's region margin keeps losing. Ordering the two rules would say the same without the repeated attribute.
3. **Two new token obituaries in comments** (`layers.css:297`, `shell.css:90` on the cure), the class the comment-ratio gate convicts. That gate and the dead-declaration gate read `git ls-files`, so on an archive they pass with nothing read. I ran the census's own classifier over the patched files: 0 dead declarations on both trees, prose hits 87 to 89.
4. **Item 13 (b) under reduced motion** sets `animation: none`, so the aurora appears in one frame; item 8's way (a fade of 150 ms or less, in place) fits the house's reduced-motion rule better.
5. **Item 10's witness** is the fold page at 1440, not the keyframes repro at 390 the placement names.
6. **The sweep table** leaves out `run.css:555` and `:564` (`[data-glass-dock-seat]:has([aria-current]…)`) and the table cells' `[&:has([role=checkbox])]`; both stay by its own rule. sortable-list's reason ("class arguments") is wrong: its argument is `:not([data-sortable-handle])` alone. It stays because its subject is a sortable item's content.
7. **A fade cancelled by a morph** stops at its current opacity, and the morph's first frame then paints the leaving face at 1, a jump up. It needs a content change and a hover within 200 ms of each other.
8. **Two scope items are in no patch.** The scope joins daraksha's ring room in the clip (O-437) to this round with item 2; the ROOT lists it as not built. The dock plate's host colour-mix arm (O-436 item 1) is the colour-mix lane's by the brief, but `design/colormix-crash/cure.patch` touches only `glass.css`, `shadow.css` and a test, and its ROOT defers the dock edge lerp to a later item.
9. **The rail-end note asks for both orientations and both postures.** The horizontal end seat stays 4 px inward of the round end (16 px from the end, 12 from the sides, both trees), and the folded posture was not read. The brief scoped the cure to the vertical rail; the note's other cells are open.
10. **11 (d) has no red.** keyframes' `useDockTip` is `useMediaQuery("(hover: hover) and (pointer: fine)")` gating glass's own Tooltip, so the round's witness is keyframes' configuration under a fine pointer; value.js's failing case still needs its own repro.
11. **The SITES keyframes note** says the next seat's tooltip opens 45 to 50 ms after the pointer reaches it; the ROOT and my runs read 43 to 78 ms across the two engines.

## What checks out

- **The patch** applies to v11.1.1 with `git apply --check` and with `patch -p1` (no fuzz, no offset), alone and before or after `design/colormix-crash/cure.patch`; the two patches share no file.
- **The generator.** `node scripts/regen-spring-tokens.mjs` on the cure tree rewrites `scheme-spring.css` byte for byte. Every curve's last step into 1 is 0.1 % or less, and the curves carry their physical peaks (press +1.5 %, dock +0.3 %, bloom +0.2 %).
- **Unit files** on the cure (vitest, `--maxWorkers=2`): `tests/composables/motion`, `tests/styles`, `tests/components/custom/dock`, `tests/components/dock`, `forms-seam`, `overfit-structure`: 809 pass. The two failures (the dist-bytes backdrop pair; `dissolve.test.ts`'s read of a docs file) fail the same on v11.1.1; with that one docs file supplied, `dissolve.test.ts` passes 22 of 22 on both trees. The new shadow-root case and the last-step case fail on v11.1.1. `tests/gates` fails the same 29 cases on both trees, all on git, dist or docs.
- **The fold visual cells** (`release-11-0-2.spec.ts -g "fold · a"`, `chromium-headless-new`, its dev server on a private port with `CI=1` so no running server was reused): 5 of 5 on both trees.
- **The round's probe on my trees** reproduces its figures in both engines: the face clip on a fold (starts 1, never rises, against 16 to 27 rises), the springs' end steps (0.12 to 0.16 px of 157 against 0.87 to 4.21), the flip (word 0 ms against 202 to 207), the reduced-motion faces (140 to 148 ms), the Tooltip-wrapped popover (4 px below its trigger against off screen), the rail (16/16 against 12/16; atlas's own pad 18/16 on both), the aurora's release after its canvas leaves (620 to 637 ms) and its entrance (389 to 403 ms from 0), the shadow-rooted dock (open after a seat press, folded after an outside press), and item 15 (in Chromium's trace, 0 dock subtree invalidations and 11 or 12 elements per insertion against 24 and 214 or 215, with a root `:has()` rule; in both engines, eight folded docks identical).
- **Item 15's attributes** follow the same conditions as what they replace: `data-persistent` the two regions' `v-if`s, `data-marked` the mark's (`GlassDock.vue:521`, `:594`, `:648`, `:653`, `:705` on the cure).
- **LF-56.** The dock's window and document press tests now read the composed path; its other containment tests run in listeners inside the shadow tree, where events are not retargeted.
- **Item 13 (a).** Only the intersection observer is disposed before unmount; the runtime's own loop draws until the canvas leaves, so the leave fades a live field.
- **Item 11 (b).** reka-ui 2.10.1's `PopperContent` places on `reference ?? anchor`, and both the popover and hover-card roots carry `triggerElement`.
- **Item 9's hook.** `useColorMode`'s `onChanged(mode, defaultOnChanged)` is called with the mode, so `apply(next)` is right; every consumer flips its scheme through glass's `useGlobalDark`.
- **The two faces under the throttle** never stand together (0 to 0.06), and the open's first frame shows no seat, on every throttled morph.
- **The SITES reader lists** ("At the bump, check") match each site's `origin/master`; I found no bezier or delay on a spring clock at fourier, value.js, keyframes or daraksha that a note leaves out.
- **No ids** in the patch's added source lines.

## Files

- `tools/critique2/probe.mjs`: the critic's cells (`cpu`, `reverse`, `insert`); `tools/critique2/summary.py` prints a run.
- `tools/critique2/probe-chromium.json`, `probe-webkit.json`: their readings.
- `tools/critique2/second-probe-chromium.json`, `second-probe-webkit.json`: the round's `tools/second/probe.mjs` on my trees.

**To rerun:** make `trees/c2-base` and `trees/c2-cure` as above and build each with `tools/root/slim/build.sh`; then `guarded -- node tools/critique2/probe.mjs chromium <out> c2-base,c2-cure` and `guarded --exclusive webkit -- node tools/critique2/probe.mjs webkit <out> c2-base,c2-cure`.

# Second challenge, round 2

Written 2026-11-28 by a critic seat (claude-opus-5-5). It judges this round's `cure-11.1.2.patch`, the `ROOT.md` section "Second challenge, round 2" and the second-round blocks of `SITES.md`, against the brief (the owner's item 1, rough first frames when a dock opens or closes, on every site), round 1's critic (S1, S2, M1 to M5, minors 1 to 11) and the owner's laws (nothing changes instantly; no masking fallback; cure at the root).

**Read.** The patch in full; `ROOT.md` (rounds 1 and 2, and the sections they amend), `SITES.md`, `STUDY.md`'s item list, `fold.md`, this file; `inbound/value-js-2026-11-24-four-sites.md` and `inbound/owner-2026-11-23-rail-end.md`; queue item 5. keyframes.js 6.0.0's `SpringProgress` (the dist glass resolves: `tickDt`, `reset`, `set target`, `snap`) and glass's `exitClock.ts` at v11.1.1. Consumers read-only from `origin/master` with `git show` and `git grep`: fourier-analysis 89337ad, keyframes.js 2a11fb1f, value.js 561137225, daraksha c2d0bb8; atlas at its live line `~/Programming/.u-build/lv-atlas` (da0528f), whose `origin/master` still pins glass `^6.0.0`; Home Assistant at hassio-config `hassos/master` (9ca7f5be5), since its `origin/master` (a820751bb) is July's.

**My trees.** `git archive v11.1.1 -- . ':(exclude)docs'` into `trees/c3-base`, an APFS clone of it with the patch into `trees/c3-cure` (`patch -p1`: no fuzz, no offset; `git apply --check` clean), and a clone of the cure with one change to `useDockSpring.ts` into `trees/c3-fix` (R1), `node_modules` a symlink to the main checkout, each built with `tools/root/slim/build.sh` under `guarded`. Every browser run went through `guarded`, one browser per run, a context per cell, everything closed in `finally`. Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`. No WebKit run got the lock (*Not run*). The load average was 9 to 34 through the runs. No reading depends on backdrop blur.

## The verdict

Round 2 cures what round 1's critic blocked on, as far as round 1's critic read it, and its Chromium readings reproduce on my trees (*What checks out*). Two things block, each found by a cell this round did not run, read in Chromium (no WebKit run got the lock; both are the dock's own script and do not depend on the engine):

1. The capped clock is the wall clock only at 60 Hz and above. On a page that paints at 30 Hz every dock motion runs at half speed: the plate lands in 564 to 582 ms where v11.1.1 lands in 275 to 311 ms. The seven site notes say "On steady frames it runs as before".
2. The folded face's fade still takes content that did not change toward 0 in one frame when a changed text shares an element with it, and a text that keeps changing drops from 1 to 0 in one frame, change after change.

Two major and seven minor items follow.

## Blocking

### R1. The capped clock slows every dock motion on a page that paints below 60 Hz

**What the patch does.** `useDockSpring.ts` ticks each dock spring by `min(now − last, 1000 / 60)` per frame. That bounds one long frame among short ones, which is the case round 1's critic and this round read. It also bounds every frame of a page whose frames all come further apart than 16.7 ms, so the spring then runs slower than the wall clock for the whole motion, by the ratio of the two. The factory drives the morph, the run's glide, the run mark and `DockCrossfade`'s face swap.

**My cell** (`tools/critique3/probe.mjs`, cell `steady`; the fourier repro at 1440 light; a frame callback keeps each frame busy for 20 ms, then for 31 ms, so frames come steadily about 22 and 33 ms apart; 3 opens by hover and 3 closes by Escape at each; the time from the first flagged frame until the plate's width is within 0.5 px of its end):

| Chromium: frames come | v11.1.1: the plate lands | cure: the plate lands |
| --- | --- | --- |
| about 8 ms apart (no load) | 256 ms | 268 to 278 ms |
| 22 to 23 ms apart (45 Hz) | 273 to 285 ms | 379 to 414 ms |
| 30 to 37 ms apart (30 Hz) | 275 to 311 ms | 564 to 582 ms |

`data-morphing` lasts with it on the cure (564 to 582 ms at 30 Hz). A first run of the 45 Hz rate read the same (v11.1.1 263 to 289 ms, cure 384 to 414 ms). WebKit was not read (*Not run*). The cap is the dock's own arithmetic and the same in either engine: at 30 Hz each frame covers 16.7 ms of spring time in a 33.3 ms interval.

On a page that paints at 30 Hz the cure doubles the time every dock motion takes, and at 45 Hz it takes it 1.4 times. v11.1.1 keeps the wall clock at both. A page paints at those rates in ordinary use: iOS Safari in Low Power Mode holds animation frames to 30 Hz, as WebKit does for a cross-origin frame the reader has not touched, and a phone under heat or a loaded laptop can hold a lower rate for seconds.

**What the record says.** ROOT, *S1*: "On steady frames the clock is the wall clock (the unit case)", and every site note: "On steady frames it runs as before, except that its first frame now shows where it starts". The unit case is 120 Hz; no cell or test runs steady frames below 60 Hz. `useDockSpring.frame-cap.test.ts`'s steady case fails on v11.1.1 only through the first frame (v11.1.1 covers 108.3 ms in twelve 120 Hz frames, the cure 100 ms), so it does not test a steady rate at all.

**First judgment.** The round's subject is the motion of every dock on every site. The cure trades one cut frame under load for a motion that runs at half speed for its whole length on a phone in Low Power Mode, which is the device class the owner's "on every site" includes. The claim sent to the sites is false below 60 Hz and was not read there. It blocks.

**Second judgment.** Is this the house's accepted shape, since `exitClock.ts` caps the same way? The exit clock runs fades of 0.12 to 0.25 s that leave; the dock's morph is the motion the owner is judging, and the record does not say the exit clock was read below 60 Hz either. Does a half-speed motion break a law? Nothing changes instantly, so no; but the fix bounds the same long frame without it, so the trade is not needed. The block holds.

**The fix.** Cap one frame relative to the rate the page is painting at, not to 60 Hz. I built one form of it on a third tree of my own (`trees/c3-fix`: the cure with each frame held to `max(1000 / 60, the shortest of the episode's last three intervals)`, the three seeded at 16.7 ms and the first interval, from the arm, not counted) and read it in Chromium:

| Chromium | cure | rate-relative cap |
| --- | --- | --- |
| 4x CPU throttle, largest face step in one frame, 6 opens and 6 closes | 0.14 to 0.25 | 0.12 to 0.20 |
| the same, the plate's first three frames | at most 0.05 of its travel | at most 0.05 |
| 80 ms task in the arm / in the second frame, largest face step | 0.12 to 0.14 / 0.12 to 0.19 | 0.12 to 0.15 / 0.13 to 0.17 |
| the plate lands, frames 8 ms apart | 268 to 278 ms | 273 to 279 ms |
| the plate lands, 45 Hz | 379 to 414 ms | 349 to 373 ms |
| the plate lands, 30 Hz | 564 to 582 ms | 385 to 395 ms |

It keeps the bound and cuts the loss at 30 Hz from about 290 ms to about 100 ms against v11.1.1. The rest of the loss is the three seeded frames and the first frame, which now paints the start; an estimate of the page's interval kept across motions (the dock springs' recent intervals, held by the module) would start a later motion at the page's own rate. Add the `steady` cell (both rates, both engines: the plate lands within 10 % of the unloaded time) and a 30 Hz case to the unit file beside the 100 ms one, keep the `cpu` and `long` cells, and correct the sentence in the seven notes. The keyframes note's suggestion (the same cap in keyframes.js's `drive`, for every spring on its loop) would carry the 30 Hz loss to every site's springs; it takes the same form. `exitClock.ts` has the same shape (outside this patch; minor 5).

### R2. A changed text still blinks what stayed beside it, and a live text drops to 0 again and again

**What the patch does.** `arrivals()` fades, for each added node or changed text, its nearest element (`node.parentElement` for a text). Only the pane itself is spared when other content in it stayed. A text that changes inside an element that also holds content that did not change fades that whole element from 0. A text that is replaced (Vue writes an element's only text child as `textContent`) fades its element from 0 on every change; a change while a fade still runs is skipped, so a value that updates faster than the fade drops to 0, climbs, and drops again.

**My cells** (`badge` and `ticker`; the fold page folded at rest; per frame, the effective opacity):

| fold page, folded at rest | v11.1.1 | cure |
| --- | --- | --- |
| Chromium, `badge`: the svg beside a count whose text changes in place | stays at 1 | 0.08 in the frame after the change, back over about 190 ms |
| Chromium, `ticker`: a word rewritten every 100 ms for 1.5 s | stays at 1 | falls from 1 to 0 in one frame 6 times; under 0.5 in 59 of 223 frames |
| Chromium, `ticker`: rewritten every 1000 ms for 3 s | stays at 1 | falls from 1 to 0 in one frame at each of the 3 changes |

WebKit was not read (*Not run*); the fade is the dock's own WAAPI call on the arriving element in either engine.

**Where it lands.** A count or status word beside a glyph in one element (`<span><Icon/>{{ n }}</span>`, the shape a badge takes), and any folded face that shows a live value (a timer, a progress figure, a playhead). Of the sites read, none hits either today: fourier's plot tools dot and Home Assistant's not-working dot arrive as elements of their own, value.js's seal glyph hands over through its own `<Transition>`, and keyframes' scene seal swaps an element.

**First judgment.** Round 1's S2 blocked on content that did not change dropping toward 0 in one frame, written into the library's path for every dock. The round's cure answers it for a node added or removed beside the content and states "what stayed is left alone"; the badge cell is the same defect one level down, read in neither round. The ticker drops from 1 to 0 in one frame on each change that finds no fade running, which v11.1.1 does not do (it changes the text in place). It blocks.

**Second judgment.** Is the ticker's dip item 10 working as placed ("the collapsed face fades its content in whenever the content changes")? For one change, a fade in of the new text is the placement. A value that changes several times a second is not content arriving; the placement's case is a seat that sat empty and then popped in. The block holds for the badge, and for the ticker as written.

**The fix.** Apply the pane's rule to every element: fade an element only when everything in it arrived in the batch, and otherwise change a text in place, as v11.1.1 does. Then a text that replaces the whole of an element's content fades once; to keep a live value from strobing, change a text in place in an element that already showed text (item 10's case, an empty seat filled, still fades), or skip a fade for an element that faded within the last fade window. Add the `badge` and `ticker` cells to the witness: what stayed stays at 1; a value rewritten every 100 ms never drops more than 0.4 in one frame.

## Major

### N1. A reversal fired inside a frame callback still stands still for a frame and lurches (round 1's M5)

The round reads round 1's still frame as the cell's: "The still frame the critic read came from firing inside a frame callback", and re-fires the reversal from a task. The frame callback is where the still frame comes from, but a page reverses a dock from one whenever it batches a scroll or pointer handler into `requestAnimationFrame` and calls the dock's `collapse()` or `expand()` there. `playTo` cancels the pending frame of the live spring and requests a new one; when the caller's callback runs before the spring's in that frame, the spring writes nothing in it.

| an open reversed by Escape inside the frame the scalar passes 0.35 | the plate's width step in each frame from that frame (px) |
| --- | --- |
| Chromium, v11.1.1 | 44.82, 0, 53.19, 4.81, −2.61 |
| Chromium, cure | 36.4, 0, 54.65, 7.71, 0, −6.74 |
| Chromium, rate-relative cap (R1) | 49, 0, 49.2, 6.94, −3.01 |

Fired from a task, the cure slows into the turn (my reading of round 2's `reverse` cell on my trees: open 33.96, 46.03, 28.65, 18.29, 6 px; close −42.37, −41.85, −31.02, −15.8, −2.58 px in Chromium), as the round says. Fired from inside a frame, it stands still and lurches as v11.1.1 does. The fix is small: keep one frame request per handle and hand it to the re-based episode, so a re-base never cancels the frame it was asked for in; or tick the new episode once, synchronously, when its predecessor has not yet ticked in this frame. Hard cell 9 should name both ways a reversal arrives.

### N2. The two owner rulings round 1 opened are still open

The scheme flip (round 1's M1: the dock's words cut in the frame the ground does, where v11.1.1 eased them over about 200 ms) and item 6's lengthened bezier and delay readers (M2: 1.3 to 2.3 times longer in glass, and at each site's "At the bump, check" lines) are unchanged and marked "Open for the owner". Both have to be ruled before the release closes; the first is a frame that changes instantly, written by this patch, against the law the brief repeats.

## Minor

1. **An arrival whose own rest opacity is below 1 is taken for one that brings its own entrance**, so it appears at once (`rest`: a glyph at 0.8 shows 0.8 from its first frame on both trees, Chromium). Item 10's fade does not reach it. A `<Transition>`'s enter-from is told apart by its running transition, which `getAnimations()` already reads; the opacity test is not needed for it.
2. **`useDockSpring.frame-cap.test.ts`** has no case below 60 Hz (R1), and its steady case fails on v11.1.1 only by the first frame's 8.3 ms.
3. **The seven site notes** repeat R1's sentence. They go out with R1's fix and its readings.
4. **Home Assistant's reduced-motion exits.** With the exit clocks written as seconds, Home Assistant's reduced-motion arm (`-settle: 0s`) no longer shortens them: its bloom exit (`frontend/src/tiles/css/tabs.css:134`) goes from 0.12 to 0.22 s under reduced motion, past the 150 ms the patch's own reduced-motion note sets. The note says so; it could also say how to keep 0.12 s (declare its own `--spring-<name>-exit-duration` in the reduced-motion arm).
5. **`exitClock.ts`** caps at 1000 / 60 in the same way, so at 30 Hz glass's exit fades and the sheet's detents also run at half speed. Outside this patch; it takes R1's fix.
6. **Round 1's minors 1, 2, 3, 4, 5, 8, 9 and 10** stand as the round left them (*The critic's other items*). Minor 1's reason (a slot's vnodes are not its `:empty`) is sound, and no consumer prerenders a dock with an empty summary.
7. **The build seat's trees** (`trees/r1-cure`, `r2-base`, `r2-cure`, 17, 17 and 28 MB) are still on disk, as the round says. Mine (`trees/c3-base`, `c3-cure` and `c3-fix`, 17 MB each) are too: their readings are taken, but this session's permission check refused their removal, so they need removing by hand. Only the stack check's scratch clone (`trees/c3-x`) was removed, and it is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## What checks out

- **The patch** applies to a fresh v11.1.1 archive (`git apply --check` clean, `patch -p1` with no fuzz and no offset), and with each lane before or after it: colour-mix's `cure.patch`, phone-scroll's `cure.patch` and `scrim.patch`, overflow's `cure.patch`, and colour-mix with phone-scroll and scrim, with overflow, and with scrim and overflow. The one failure in the stack is phone-scroll's patch against overflow's (`sheet/styles.css`), without this patch. The colour-mix arm stays that lane's; the two patches share no file.
- **S1 under load**, round 2's probe on my trees, Chromium under a 4x CPU throttle: the largest face step in one frame on the cure is 0.21 to 0.25 on 6 opens and 0.14 to 0.23 on 6 closes (0 of 12 over 0.4), the plate's first three frames move at most 0.05 of its travel, and the two faces together stay at 0.09 or less; v11.1.1 reads 0.28 to 1 and 0.43 to 0.88 (10 of 12 over 0.4). With an 80 ms task inside the arm, the cure's face steps are 0.12 to 0.14 (v11.1.1: 0.88 to 1); with it in the morph's second frame, 0.12 to 0.19 (v11.1.1: 0.75 to 1). WebKit was not re-read (*Not run*).
- **S2 at rest**, same probe: the text beside an added or removed node stays at 1; the added node fades in from 0.04 over 188 ms; a changed text from 0.08 over 189 ms; a node with its own entrance (a scale) and the text beside it stay at 1, and a node that fades itself in does so as on v11.1.1 (210 ms).
- **The frame-cap unit file** passes 4 of 4 on the cure and fails 4 of 4 on v11.1.1 (copied there).
- **Unit files on the cure** (vitest, `--maxWorkers=2`): `tests/components/custom/dock`, `tests/components/dock`, `springProjection`, `route-motion`, `dissolve`, `forms-seam`: 304 pass, 1 expected fail, 1 skip; the one failure is `dissolve.test.ts`'s read of a docs file the archive leaves out. `vue-tsc --noEmit -p tsconfig.src.json` is clean.
- **The generator.** `scripts/regen-spring-tokens.mjs` on the cure tree rewrites `scheme-spring.css` byte for byte.
- **No ids** in the patch's added source lines; the dated struck notes carry a date and a version only. The register lint finds nothing in `ROOT.md`, `SITES.md`, `STUDY.md`, `fold.md` or this file.
- **The site notes' reader lists** match each site's `origin/master` where I checked them (value.js `demo/shell/flipRegions.ts:47`, Home Assistant's `tokens.css` arm and `tabs.css:134`, atlas's `data-morphing` lift in `ChartFrame.css:439-473`). No consumer source names `--dock-stagger-window-size`, `--dock-stagger-step`, `useInDockFace` or `.dock-layer--summary:empty`; the folded faces read (`AppDock`, `PlotToolsDock`, `StageDock`, keyframes' `ChromeDock`, value.js's `Dock`, daraksha's `SiteDock` and `ControlsSeat`) carry no live text.

## Not run

- **Every WebKit run.** My batch (`tools/critique3/batch-webkit.sh`: the critic's cells on both trees, the steady cell on `c3-fix`, round 2's `long` and `insert`) waited on the WebKit lock from 20:08 to 20:55 behind other sessions' runs, while the kernel zone rose to 15.87M (the guard refuses browser runs at 16M). I stopped it there and did not retry. No reading here is WebKit's, and round 2's WebKit figures are not re-read by me.
- **Real Safari, headed browsers, Low Power Mode.** Not allowed here; the 30 Hz rate is made by a busy frame callback, in Chromium.
- **The fold visual spec and the first round's witness on my trees.** The round's own runs of them are in `tools/round2/readings/`; I re-ran round 2's probe instead (`cpu`, `long`, `reverse`, `insert`), in Chromium only.
- **Round 1's items in a browser** (2, 6, 8, 9, 11 (b), 13, 15, the rail end, LF-56). Round 2 changes none of their code except the folded face's (item 10); round 1's critic reproduced their readings, and I did not re-read them.
- **Live sites with the patch.** Read-only, from source.

## Files

- `tools/critique3/probe.mjs`: the critic's cells (`steady`, `ticker`, `badge`, `rest`, `inframe`); `tools/critique3/summary.py` prints a run; `tools/critique3/batch-webkit.sh` ran the WebKit runs in one guarded call.
- `tools/critique3/readings/`: `probe-chromium.json` and `probe-chromium-steady.json` (the critic's cells; the second adds the 30 Hz rate), `probe-chromium-fix.json` and `round2-probe-chromium-fix.json` (the rate-relative cap on `c3-fix`), round 2's probe on my trees (`round2-probe-chromium.json`), `units-c3-cure.txt`, and each run's log.

**To rerun:** make `trees/c3-base` and `trees/c3-cure` as above and build each with `tools/root/slim/build.sh`; then `guarded -- node tools/critique3/probe.mjs chromium <out> c3-base,c3-cure` and `guarded --exclusive webkit -- bash tools/critique3/batch-webkit.sh` for WebKit. For `c3-fix`, clone `c3-cure` and replace the frame step in `useDockSpring.ts` as R1 describes.
