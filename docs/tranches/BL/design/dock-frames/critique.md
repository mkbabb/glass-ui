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

# Second challenge, round 3

Written 2026-11-29 by a critic seat (claude-opus-5-5). It judges this round's `cure-11.1.2.patch`, the `ROOT.md` section "Second challenge, round 3" and the third-round blocks of `SITES.md` against the brief and against round 2's critic (R1, R2, N1, N2 and minors 1 to 7). The brief asks for:

- R1's rate-relative cap, with the estimate kept across motions and a 30 Hz case;
- R2's rule that an element fades only when everything in it arrived;
- N1;
- the owner's rulings on M1 and M2, with each site's lines named;
- the patch applying beside the four lanes;
- the end seat's ring kept whole in a squeezed run;
- the exit clocks on one helper.

The owner's laws apply throughout: nothing changes instantly, no masking fallback, cure at the root.

**Read.**

- The patch in full, `ROOT.md`'s round-3 section and the sections it amends, `SITES.md`, `STUDY.md` and this file.
- `tools/round3/`: `probe.mjs`, `build-all.sh`, `batch.sh` and `stack.sh`, with `tools/root/slim/`.
- Consumers, read-only with `git show` and `git grep`:
  - fourier-analysis 8fa4188, value.js ad3a4df63, keyframes.js 9ede803f, daraksha c2d0bb8 and gaggle 648b2b0, each at `origin/master`;
  - atlas at its live line, `.u-build/lv-atlas` (`u/lv-atlas`, da0528f), since its `origin/master` (e46ec71) is July's package line and has no `src/motion/`;
  - Home Assistant at hassio-config `hassos/master` (0185da0d7).

**My trees.**

- `trees/c5-base` holds `git archive v11.1.1 -- . ':(exclude)docs'`. `trees/c5-cure` is a copy of it with the patch, which applied with `patch -p1` (no fuzz, no offset) and with `git apply --check` (clean, with git held to the copy).
- `node_modules` is a symlink to the main checkout. Each tree was built with `tools/round3/build-all.sh` under `guarded`.
- The stack check ran on scratch copies (`trees/c5-x`), each made and removed by its pass.
- Every browser run went through `guarded`, one browser per run, with a context per cell and everything closed in `finally`. Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`, painting at 120 Hz. WebKit is Playwright's build under `guarded --exclusive webkit`, which is not Safari.
- The load average was 12 to 33 through the runs. No reading depends on backdrop blur.

## The verdict

Holds after fixes. On my trees the round's cures hold where its own witnesses read them, in both engines (*What checks out*):

- the rate-relative cap on a fresh page;
- the exit clocks on an 80 ms page;
- the reversal from inside a frame;
- R2's text cases;
- the squeezed run's end seat.

Four things block, each found by a cell or a check this round did not run:

1. **The kept frame estimate has no age.** On the first motion after a slow stretch, a lone long frame covers 80 ms again. With the long task in the arm or in the motion's first frame, the dock's largest face step is then 0.91 to 0.98 in Chromium and 0.98 to 1 in WebKit, against 0.13 to 0.26 on a fresh page. In WebKit, with the task in the arm, that is worse than v11.1.1's 0.33 to 0.47. The exit clocks do worse than v11.1.1: a Dialog's fade jumps 0.40 to 0.45 in one frame and a side Sheet 109 to 118 px, where v11.1.1 moves 0.07 to 0.11 and 19 to 29 px, in both engines.
2. **The patch does not apply beside overflow's with `git apply`,** in either order. The record's clean stack was read through a check that passes without applying anything.
3. **A value written as a keyed element strobes in the folded face:** lowest 0, 15 dips under 0.5 in 1.5 s, in both engines. R2 claims a live value never fades.
4. **Two site notes are wrong.** atlas's note leaves out eleven script lines that put delays and fades on spring clocks. Home Assistant's note describes a reduced-motion change that does not happen, and advises a setting that would turn every exit into a cut.

One major and seven minor items follow. The fixes are small: an age on the estimate, a rebased hunk, one rule in `arrivals()`, and note text.

## Blocking

### B1. The kept estimate never ages, so one slow stretch hands its cap to the next motion

**What the patch does.** `framePace.ts` keeps the page's last three frame intervals in one module. `frameStep` caps each frame of the dock spring and of `runExitClock` at `max(1000 / 60, min(the longest of the three, twice the shortest))`, and `useSpringMount` notes an entrance's frames into the same three. The intervals carry no age. They are noted only while something glass clocks is moving, so after a motion on a page painting every 80 ms the three stay at 80 ms through any stretch of rest. The next motion's first long frame, the arm's layout frame in fourier's repro, then covers up to 80 ms of the spring, which is what v11.1.1 let it cover.

**My cells** (`tools/critique4/probe.mjs`).

- `stale`, the fourier repro at 1440: an 80 ms task in the arming task, or in the motion's first or second flagged frame, so that its second or third frame is long. Each placement runs once on the fresh page. It runs twice more after one open and one close on a page painting every 80 ms, with that load stopped 1.2 s before.
- `stalexit`: a Dialog and a side Sheet closed with the exit's second frame held 80 ms, twice on a page with no load, then twice after the surface was opened on a page painting every 80 ms, with the load stopped 1 s before the close.

| Chromium | v11.1.1 | this patch, fresh page | this patch, first motion after a slow stretch |
| --- | --- | --- | --- |
| dock open: largest change of a face in one frame | 1 (all nine) | 0.13 to 0.24 | 0.93, 0.94 (arm); 0.98, 0.91 (first frame); 0.24, 0.98 (second frame) |
| dock open: largest share of the plate's travel in one frame | 0.57 to 0.62 | 0.07 to 0.13 | 0.50 to 0.60, five of six |
| Dialog close: largest change of opacity in one frame | 0.071 | 0.071, 0.086 | 0.40, 0.42 |
| Sheet close: largest step (px) | 19 | 19 | 109, 118 |

| WebKit | v11.1.1 | this patch, fresh page | this patch, first motion after a slow stretch |
| --- | --- | --- | --- |
| dock open: largest change of a face in one frame | 0.33 to 0.47 (arm); 1 (first frame); 0.95 to 1 (second frame) | 0.21 to 0.26 | 0.98, 0.98 (arm); 1, 0.99 (first frame); 0.36, 0.48 (second frame) |
| dock open: largest share of the plate's travel in one frame | 0.13 to 0.19 (arm); 0.59 to 0.67 | 0.11 to 0.14 | 0.54 to 0.56 (arm and first frame) |
| Dialog close: largest change of opacity in one frame | 0.104, 0.105 | 0.107, 0.114 | 0.44, 0.45 |
| Sheet close: largest step (px) | 29 | 30, 31 | 115, 115 |

In WebKit, with the task in the arming task, the first motion after a slow stretch is worse than v11.1.1's. v11.1.1 covers a fixed 16.7 ms in its first frame, and this patch covers the time since set-out, capped at the stale 80 ms.

The closes after the open read 0.13 to 0.20 in Chromium and 0.22 to 0.26 in WebKit, since the open's own frames have refreshed the three by then. The unit cases say the same without a browser (`tools/critique4/frame-pace.critic.test.ts`, copied into each tree; `readings/units-critic*.txt`):

- After a motion at 80 ms frames and 1.6 s of rest, a 120 Hz page's lone 88 ms second frame covers 80 ms of the dock spring, where on a fresh page it covers 16.67 ms.
- After the same slow motion, an exit's lone 88 ms frame covers 80 ms. On v11.1.1 it covers 16.67 ms.
- After it, an exit whose close task ran 100 ms covers 80 ms in its first frame. On v11.1.1 it covers 0, and on a fresh page this patch's cap holds it to 16.67 ms.

**What the record says.** ROOT, R1: "The intervals are the page's, kept from one motion to the next." The brief asked for that, to spare a 30 Hz page its seed on every motion. No cell or unit case runs a motion after a slow stretch has ended.

**First judgment.** The round's subject is the long first frame of a dock's motion. The cut it cures comes back whole on the first motion after any dock motion or glass entrance that ran while the page was slow. Any page that paints slowly for a while is such a page, the brief's 80 ms lane among them, and a dock or a Dialog moving then sets the estimate for later. The exit clocks are worse than v11.1.1 there: a Dialog's fade jumps 0.40 in one frame and a Sheet 110 px, where v11.1.1 moved them 0.071 and 19 px (Chromium; 0.44 and 115 px against 0.105 and 29 px in WebKit). That is a regression this patch adds, in every consumer of Dialog and Sheet. It blocks.

**Second judgment.** Is this the brief's design, so not the build's fault? The brief asked that the estimate be kept across motions; it did not ask that it outlive the page's rate. Is it rare? It needs a slow stretch during a motion and a long frame at the start of the next. The long first frame is the round's own subject, and every Dialog opened during a slow stretch notes its frames. The block holds.

**The fix.** Give the three an age. When the last noted frame is older than a few frames of the page (say 250 ms, or four times the longest of the three), reseed them at 1000 / 60 before reading the cap. A 30 Hz page then loses at most 33 ms on a motion after rest: its first two frames are held to 16.7 ms, and one 33 ms interval brings the cap back to 33 ms. The 30 Hz motion-after-motion case the brief protects keeps its rate. Add `stale` and `stalexit`, or their unit forms, to the witness.

### B2. The patch and overflow's do not apply together, and the stack check that said they do passes without reading

**My check** (`tools/critique4/stack.sh`; `readings/stack.txt`). This is round 3's stack check with two changes. First, git is held to the scratch copy (`GIT_CEILING_DIRECTORIES`). Inside this repository's work tree, `git apply --check` in a subdirectory skips every path of a `diff --git` patch and reports success, so round 3's check and my own first pass passed without applying anything. Second, `patch` runs with `--verbose`, which is what prints fuzz and offsets.

- This patch after overflow's `cure.patch` fails `git apply` at `src/components/dock/styles/run.css:439`, and `patch -p1` lands it only with fuzz 1 (hunk 2, offset −1).
- Overflow's after this patch fails `git apply` at `run.css:436`, and `patch` needs fuzz 1 (hunk 3).
- After colour-mix, scrim and overflow together, and after colour-mix, phone-scroll and overflow, this patch fails the same way.
- Beside phone-scroll's `cure.patch` the pair applies in either order, with offsets of 1 to 12 lines.

The conflict is one context line. This patch's new `data-run-fits` block is anchored on `margin-inline-start: calc(-1 * var(--dock-run-gap));`, which overflow's patch rewrites to `margin-inline: calc(-1 * var(--dock-run-gap)) calc(-1 * var(--dock-run-reserve-inline));`.

**What the record says.** ROOT: "this patch applies with `git apply --check` clean and `patch -p1` with no fuzz and no offset alone, before and after each of the four, after colour-mix, scrim and overflow together, …".

**First judgment.** The brief names this item, the release train stacks the lanes' patches for 11.1.2, and `git apply` refuses this one beside overflow's. The record's claim was read through a check that cannot fail. It blocks.

**Second judgment.** `patch` with fuzz 1 gives a run.css with both edits, and the two rules do not touch the same selector, so the result may be right. But the squeeze rows for "overflow's patch and this one" were read on a tree made that way, and nobody reviewed the fuzzed hunk. Both patches change the run's overflow at its end (this patch's `overflow: visible` on a fitting run, overflow's reserve margins), so the stacked tree is the one whose squeeze counts. The block holds.

**The fix.** Rebase the `run.css` hunk onto overflow's patch, or drop its anchor on the rewritten line. Rerun the stack with git held to the copy and `patch --verbose`, and read the squeeze cell on the stacked tree in both engines.

### B3. A keyed live value strobes in the folded face (R2's claim "a live value never fades")

**What the patch does.** `arrivals()` (`GlassDock.vue:168-198`) adds every added element to what fades: `node instanceof Element` skips the `filled` test that a text must pass. When Vue swaps an element, it removes the old one and adds a new one in the same batch, so the new element fades from 0 while the old one is already gone. Vue swaps elements for `:key` on a value, for `<component :is>`, and for an icon component whose icon changes.

**My cell** (`keyed`, the fold page folded at rest): a word beside the summary is replaced by a new element every 100 ms for 1.5 s, and the word on show is read per frame.

| Chromium | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 202 | 0 | 0 |
| this patch | 0 | 135 of 202 | 15 | 1 |

| WebKit | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 101 | 0 | 0 |
| this patch | 0 | 73 of 101 | 15 | 0.86 |

**What the record says.** ROOT, R2, and every site note: "a word or a count that changes in place changes in place, as on 11.1.1, and a live value, a timer or a progress figure, never fades." The witness's `ticker` and `badge` change text, never an element.

**First judgment.** Round 2's R2 blocked on a live value dropping from 1 to 0 in one frame, change after change, and set the bar at "a value rewritten every 100 ms never drops more than 0.4 in one frame". This is the same defect for a value written as an element, and the claim sent to seven sites says it cannot happen. It blocks.

**Second judgment.** Does a site hit it? None of the folded faces I read holds a fast keyed value. Fourier's folded faces are its mark and an Ellipsis with a `v-if` dot, and Home Assistant's is a glyph in a mark box with its dot in a `<Transition>`. But Home Assistant's glyph is `tabIcon(path)` (`frontend/src/tiles/dock_parts.ts:95-96`, `:68-81`). A page change while the dock is folded swaps that icon's svg, so on this patch the old glyph leaves in one frame and the new one fades in from nothing over about 190 ms. On v11.1.1 the glyph swaps at full strength. Round 2 blocked the ticker with no site hitting it, so by the same rule the block holds.

**The fix.** Treat an added element as a text is treated: it arrives only when its parent lost nothing in the batch, or the parent arrived too. A swap (an element added where one left) then changes in place, as a rewritten text does. A dot added beside a glyph, or a seat filled from empty, still fades in. Whether a swapped glyph should cross-fade is the owner's call; the patch should not dip it through 0. Add `keyed` to the witness.

### B4. Two site notes are wrong where the M2 ruling binds them

**(a) atlas's note names none of atlas's script readers of the clocks.** atlas reads glass's spring clocks from script through `surfaceClock()` and `motionClock()` (`src/motion/rule.ts:105-128`, which read `--spring-<row>-duration` through `springClock.ts`). These lines put a delay, a linear fade or a bezier fade on a spring clock, and are of the kind the note's "At the bump, change" list names in CSS:

- `src/charts/scene/PeriodControl.vue:88`, `:97`, `:140`: the play timer and its cap, on the bloom clock (0.37 to 0.58 s);
- `src/charts/frame/PlateDial.vue:70`: the hover intent before a seat unfolds, on the press clock (0.12 to 0.28 s);
- `src/platform/chrome/dock/Dock.vue:361`, `:384`, `:500`: the swap's timer, its landing wait and the bar's return window, on the dock clock (0.21 to 0.43 s);
- `src/editorial/DashboardHero.vue:228-230` and `src/editorial/CrownFigure.vue:118-121`: linear fades on the present clock (0.20 to 0.33 s);
- `src/interaction/HoverCard.vue:693-694`: a linear fade on the press clock (0.12 to 0.28 s);
- `src/motion/Presence.vue:41-47`: the popover's opacity on the present clock with glass's ease-out (0.20 to 0.33 s).

The note names twenty lines, one of them in script (`useGeoEntrance.ts:126`), and none of these eleven. At the bump atlas's period play would rest 57 % longer between steps and its hover intent would more than double, with no word to atlas. The ruling is "SITES names each site's lines". The note's spring-curve lines are right to say nothing (`HoverCard.vue:621-631`, `:700`, the charts' ECharts options, `StoryNumeral.vue:90-98`).

**(b) Home Assistant's reduced-motion paragraph is false, and its advice breaks the owner's law.** `SITES.md:327` says that in Home Assistant's cards under reduced motion "a menu's and an overlay's fades (0.20 and 0.45 s), the disclosure chevron's turn (0.20 s) and a press's scale on the calm curve (0.12 s) now play, as they do on glass's own pages under reduced motion". It then advises `--motion-tempo: 0`, under which the exits "would then end at once". ROOT's M2 bullet says the same of glass's pages.

glass's own fallback (`styles/utilities/a11y-overrides.css:20-30`, `@layer reduced-motion`) zeroes every layered transition under reduced motion, and only its `!important` carves (the reveal, the Toast's dissolve, the Vue fade classes) keep a fade. Home Assistant's sheet imports glass's `accessibility.css`, which carries that layer (`frontend/src/core/sheet.css:49`), after every other glass layer, so the same rule holds in its cards. My `prm` and `prmoff` cells read the computed clocks on glass's page (Chromium):

| | overlay fade | menu fade | press under `.motion-calm` |
| --- | --- | --- | --- |
| no reduced motion, both trees | 0.45 s | 0.222 s | 0.12 s |
| reduced motion, both trees, as glass ships | 0.20 s | 0.20 s | 0 s |
| reduced motion, both trees, every `-settle` zeroed (Home Assistant's arm) | 0.20 s | 0.20 s | 0 s |

WebKit reads the same on both trees, cell for cell.

Nothing that plays under reduced motion changes between the two trees, with or without Home Assistant's arm, so the paragraph describes a change that does not happen. Its remedy turns every exit into a cut, which the owner's law forbids and Home Assistant's own arm avoids ("the fades stay", `frontend/src/styles/motion/tokens.css:17-18`).

**First judgment.** Both notes go out as the owner's word to the sites, and the M2 ruling says what they must hold. One leaves out eleven lines that change at the bump. The other tells a site to make its exits instant, to undo a change that is not there. It blocks.

**Second judgment.** Are atlas's script readers outside the ruling, since the ruling's examples are CSS? The ruling's class is "a bezier, a linear fade or a delay" on a spring clock, and a `setTimeout` on `surfaceClock(...).inMs` is a delay on a spring clock. The fixes are text only. The block holds.

**The fix.** (a) Add the eleven lines to atlas's list, with the length each wants (0.12, 0.20, 0.21 or 0.37 s times the tempo, or atlas's own constant). (b) Cut the paragraph. Home Assistant changes nothing for reduced motion. Correct ROOT's M2 bullet to the lengths read: under reduced motion an overlay's and a menu's fade are the reveal carve's 0.20 s, and a calm press is 0.

## Major

### M1. One dropped frame doubles what a lone long frame may cover at 60 Hz

The cap reads the longest of the last three intervals, held to twice the shortest. ROOT gives the reason this departs from the brief's shortest-of-three: on a page alternating 17 and 25 ms frames, the brief's cap ran the motion at 80 % of the wall clock. But one dropped frame among the three before a long frame raises the cap to 33 ms at 60 Hz. My `mid` and `middrop` cells put an 80 ms task in the morph's fourth frame, with frames held near 60 Hz. In `middrop` the second frame is also 20 ms long.

| Chromium, largest change of a face in one frame | `mid` | `middrop` |
| --- | --- | --- |
| v11.1.1 | 0.45 to 0.48 | 0.44 to 0.68 |
| this patch | 0.25 to 0.37 | 0.47 to 0.50 |

| WebKit, largest change of a face in one frame | `mid` | `middrop` |
| --- | --- | --- |
| v11.1.1 | 0.46 to 0.53 | 0.54 to 0.65 |
| this patch | 0.25 to 0.29 | 0.25 |

In WebKit the frame after the dropped one came 7 or 8 ms later, so twice the shortest of the three held the cap at 16.7 ms. In Chromium it came 16 to 18 ms later, and the cap rose to 31 to 35 ms. The unit form (`drop`) says the same: a lone 100 ms frame covers 33.33 ms. An engine-free run of the dock spring (`tools/critique4/sim.mjs`, `readings/sim.json`) shows that the second longest of the last six, held to twice their shortest and at least 1000 / 60, keeps the fourth frame at 16.7 ms and a 0.25 face step. On the alternating 17 and 33 ms page it lands the plate in 308 ms, as this patch does, and on 17 and 25 ms frames it lands 25 ms later than this patch. I would take that window, or another that does not let one dropped frame double the cap, and add `middrop` to the witness.

## Minor

1. **The exit paragraph names a menu.** Every site note's third-round block says "glass's exit fades, a Dialog's, a Sheet's, a menu's, take the same pace" and that they moved "at most one 60 Hz frame of the exit per frame". `runExitClock` serves Dialog, Sheet and the sheet's detents (`DialogContent.vue`, `SheetContent.vue`, `sheet/detents/use.ts`). A menu leaves by a CSS transition (`glass/reveal.css`), which runs on the wall clock on both trees. Drop "a menu's".
2. **The squeeze table's range column.** ROOT's Chromium rows for this patch give a sideways range of 0 at 1 to 4 px narrower. On my trees the probe's `range` (`run.scrollWidth − run.clientWidth`) reads 1, 2, 3 and 4 px there, on a run whose overflow is `visible`. The run does not scroll, the end seat's ring is cut by 0 and the run moves 0 on the key's reach, so the behaviour holds and the column misreports what it measures. Report it as overflow painted into the padding, or drop it for a visible run.
3. **A moved node counts as an arrival.** A node removed and re-added in one batch, as a keyed list's reorder or an `insertBefore` does, is in `addedNodes`, so it fades from 0 (from code; not run). B3's fix covers it.
4. **An arrival that rests below 1 and carries its own opacity transition** (a hover fade, say) is taken by `entersByTransition` for a `<Transition>`'s enter and appears at once (from code; not run). Round 2's minor 1 is cured for an arrival with no such transition, which is what the `rest` cell reads (0 to 0.8 over 59 frames, Chromium).
5. **A second reversal before the first one's first frame** finds `lastTick` at 0 and sets out from the call, so the frame after it covers only the time since the second call (from code; not run).
6. **`useSpringMount`'s entrance** is still uncapped: it runs on keyframes' loop and only notes its frames into the estimate. A Dialog's open under a long first frame takes it whole, as on v11.1.1 (from code; not run). It is outside the brief, but B1's fix should not leave the entrance as the one clock that feeds the estimate without reading it.
7. **The trees on disk.** Round 3's five trees (`trees/c4-base`, `c4-cure`, `c4-ovf`, `c4-stack`, `c4-ps`) are still there, as its record says. Mine (`trees/c5-base` and `c5-cure`, 18 MB each) were removed once their readings were taken, and the stack check's scratch copy (`trees/c5-x`) by each pass; all three are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## What checks out

- **The patch alone** applies to v11.1.1 with `git apply --check` (git held to the copy) and with `patch -p1`, no fuzz and no offset. It also applies cleanly beside colour-mix's `cure.patch` and phone-scroll's `scrim.patch`, in either order. On the cure, `vue-tsc --noEmit -p tsconfig.src.json` is clean, and `tests/components/custom/dock`, `tests/components/dock` and `tests/composables` give 571 passing, 1 expected failure and 1 skip (vitest, `--maxWorkers=2`).
- **The frame-cap unit file** passes 10 of 10 on the cure and fails 9 of 10 on v11.1.1 (copied there). The one pass is the exit clock's lone-long-frame case, which is v11.1.1's own, as ROOT says.
- **R1 on a fresh page.**
  - Round 2's `cpu` cell, Chromium under a 4x CPU throttle: the cure's largest face step is 0.23 to 0.25 over 6 opens and 6 closes, with the plate's largest share 0.14 or less. v11.1.1 reads 0.34 to 0.88. That is a little above the notes' 0.13 to 0.23.
  - `mid`, frames near 60 Hz with an 80 ms task in the fourth frame: 0.25 to 0.37 in Chromium and 0.25 to 0.29 in WebKit, against v11.1.1's 0.45 to 0.53.
  - Round 3's `steady` at four rates: the cure lands the plate in 292 to 350 ms in Chromium (v11.1.1 258 to 317) and 291 to 339 in WebKit (265 to 309). That is the one first frame plus the end on the next frame, a little wider than the notes' ranges. `data-morphing` clears within two frames of the landing, where on v11.1.1 it outlasts it by about 300 ms.
- **The exit clocks on an 80 ms page** (round 3's `exit` and `exitreduced`):

  | | clock | Chromium | WebKit | v11.1.1 (Chromium, WebKit) |
  | --- | --- | --- | --- | --- |
  | Dialog gone, with and without reduced motion | 180 ms | 237 to 240 ms | 245 to 249 ms | 866 to 890 ms |
  | Sheet gone | 250 ms | 313 to 317 ms | 329 to 331 ms | 1270 to 1313 ms |
  | Sheet gone, reduced motion | 200 ms | 235 to 243 ms | 245 to 250 ms | 1035 to 1062 ms |

  Each is within its clock and one frame. A lone 80 ms frame on a fresh page (`exitlong`) delays an exit by about what it overran on both trees.
- **N1** (`inframe`). After a reversal from inside a frame callback the cure moves in the next frame: 45.7, 34.7, 21.8 px in Chromium and 95.0, 51.4, 8.9 px in WebKit. v11.1.1 stands still for that frame (0 px) in both engines.
- **R2's text cases.** `ticker` (a word rewritten every 100 ms and every 1000 ms) and `badge` stay at 1 in both engines. `rest`'s glyph fades in to 0.8, from 0 in Chromium and from 0.14 in WebKit.
- **The squeezed run.** On this patch, at 0 to 4 px narrower, the run's overflow is visible, the key's reach moves it 0 and its ring is cut by 0 in both engines; on v11.1.1 the reach moves the row 4 to 8 px. At 8 px both trees scroll 12 px to the seat, which does not fit.
- **Reduced motion on the dock** (`rm`). `data-morphing` is set and cleared in one task on both trees, and the plate's width changes in one frame on both, as on v11.1.1. The faces trade by a fade of 141 to 142 ms in Chromium (v11.1.1 200 ms) and 144 to 185 ms in WebKit (201 to 285), so the notes' "about 140 ms" holds.
- **Frame keying.** A frame callback's timestamp equals `document.timeline.currentTime` in every frame read in Chromium (24 per tree). In WebKit the first frame after the page loaded read 1 ms apart in three of four runs, and every later frame equal. So the dock and the exit clock, which key a frame by its callback's time, and `useSpringMount`, which keys it by the timeline's, see one frame as one, except in WebKit's first frame after a load.
- **The other site notes.** fourier's, value.js's, keyframes', daraksha's and gaggle's name the clock readers I found in each site's source. Home Assistant's `hassos/master` moved from 062c6f134 to 0185da0d7 since the record, with no change to the files its note cites.
- **Record hygiene.** No ids in the patch's added source lines. The register lint finds nothing in `ROOT.md`, `SITES.md`, `STUDY.md` or this file.

## Not run

- **The squeeze on a stacked tree.** I did not build one, since `git apply` refuses the pair (B2). Round 3's "overflow's patch and this one" rows were read on a tree that `patch` made with fuzz.
- **The fold visual spec.** The archive carries the specs but no Playwright config at its root.
- **The disclosure chevron's clock.** My `prm` and `prmoff` selector found no transition on it in any state on either tree (0 s throughout), so that column is unread.
- **A CPU throttle in WebKit.** It is not available there. Round 2's `cpu` cell ran in Chromium only.
- **M1's ruling in a browser.** The dock's words and theme glyph changing on the frame the page's ink changes were not re-read.
- **Minors 3 to 6.** Read from the code, not run.
- **Real Safari, headed browsers and Low Power Mode.** Not allowed here.
- **Live sites with the patch.** Read-only, from source. Home Assistant's page-glyph swap (B3) is read from its source only.

## Files

- `tools/critique4/probe.mjs`: the critic's cells (`stale`, `stalexit`, `mid`, `middrop`, `rm`, `keyed`, `prm`, `prmoff`). It routes each tree's `slim-dist` through `page.route`, with one browser per run, a context per cell and everything closed in `finally`.
- `tools/critique4/batch.sh <engine>`: one guarded call per engine, running the critic's cells, round 3's probe and, in Chromium, round 2's `cpu` cell.
- `tools/critique4/stack.sh <patch>`: the stack check, with git held to the scratch copy and `patch --verbose`.
- `tools/critique4/frame-pace.critic.test.ts`: the unit cases `fresh`, `stale`, `drop` and the two exit cases. It is copied into a tree's `tests/components/custom/dock/` to run.
- `tools/critique4/sim.mjs`: the dock spring stepped engine-free under this patch's cap, the brief's and the six-interval one.
- `tools/critique4/readings/`:
  - `probe-chromium.json`: the first Chromium run (`mid`, `middrop`, `rm`, `keyed`, and `stale` and `stalexit` in a first form this section does not use);
  - `probe2-chromium.json`: `prm`, `prmoff`, and `stale` and `stalexit` as above;
  - `probe-webkit.json` (every critic cell) and `round3-probe-webkit.json` (round 3's probe);
  - `round3-probe-chromium.json` and `round2-cpu-chromium.json`;
  - `stack.txt`, `sim.json`, `units-cure.txt`, `units-critic.txt` (the critic's unit cases on both trees), `units-critic-cure-values.txt` (their values on the cure), and each run's log.

**To rerun:** make `trees/c5-base` and `trees/c5-cure` as above and build them with `tools/round3/build-all.sh c5-base c5-cure`. Then run `guarded -- bash tools/critique4/batch.sh chromium` and `guarded --exclusive webkit -- bash tools/critique4/batch.sh webkit`, and `bash tools/critique4/stack.sh cure-11.1.2.patch` for the stack.

# Second challenge, round 4

Written 2026-11-29 by a critic seat (claude-opus-5-5). It judges this round's `cure-11.1.2.patch`, the `ROOT.md` section "Second challenge, round 4" and the round-4 text of `SITES.md` and `STUDY.md`. It reads them against the brief and against round 3's critic (B1 to B4, M1 and minors 1 to 7). The brief asks for:

- R1's rate-relative cap, the estimate kept across motions, a 30 Hz case, and the plate landing in about v11.1.1's time at 30, 45, 60 and 120 Hz;
- R2's rule that an element fades only when everything in it arrived;
- N1;
- the rulings on M1 and M2, with each site's lines named;
- the patch applying beside the four lanes;
- the end seat's ring kept whole in a squeezed run;
- the exit clocks on the one helper, a Dialog's and a Sheet's exit on an 80 ms lane ending within their clock and one frame.

The owner's laws apply throughout: nothing changes instantly, no masking fallback, cure at the root.

**Read.**

- The patch in full, `ROOT.md`'s round-4 section and the sections it amends, `SITES.md`, `STUDY.md` and this file.
- `tools/round4/` (probe, batch, stack, sim, tables) and its readings.
- The scope's O-442 section, "The exit clocks" (`driver/glass-11.1.1-scope.md:404`), and the release train's rows on the cap (`driver/RELEASE-TRAIN.md` row 40, M-5 and Q-6).
- Consumers, read-only with `git show` and `git grep`, at the refs round 3 read:
  - fourier-analysis 8fa4188, value.js ad3a4df63, keyframes.js 9ede803f, daraksha c2d0bb8 and gaggle 648b2b0, each at `origin/master`;
  - atlas at its live line, `.u-build/lv-atlas` (da0528f);
  - Home Assistant at hassio-config `hassos/master` (0185da0d7).

**My trees.**

- `trees/c6-base` holds `git archive v11.1.1 -- . ':(exclude)docs'`.
- `trees/c6-cure` is a copy of it with this patch. `patch -p1 --verbose` applied it with no fuzz and no offset, and `git apply --check` was clean with git held to a copy. A negative control (the patch with one `run.css` context line changed) fails `git apply --check` at `run.css:404` on the same copy, so the check reads.
- `trees/c6-ship` is the archive with colour-mix's `cure.patch`, phone-scroll's `cure.patch` (11-29 04:29), overflow's `cure.patch` and this patch, each applied with `git apply` held to the tree. That is the stack the release train ships.
- `node_modules` is a symlink to the main checkout. Each tree was built with `tools/round3/build-all.sh` under `guarded`.
- Every browser run went through `guarded`, WebKit under `--exclusive webkit`, one browser per run, with a context per cell and everything closed in `finally`. Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`, painting at 120 Hz. WebKit is Playwright's build, which is not Safari.
- The load average was 16 to 43 through the runs. No reading depends on backdrop blur.

## The verdict

Holds after fixes. On my trees, in both engines, this round cures what round 3's critic blocked on, where that critic read it (*What checks out*):

- the kept intervals after a rest;
- the stack beside overflow's patch;
- the keyed value in the folded face;
- the two site notes;
- the dropped frame before a long one.

One thing blocks, found by a cell no round ran:

1. **The quarter second the kept intervals outlive their last frame.** Inside it, a lone long frame at the start of the next motion covers the slow stretch's frame again. With an 80 ms task in a dock close's arming task, a face then changes by 0.77 to 1 in one frame, where v11.1.1 changes it by 0.19 to 0.49. A Sheet's exit with its first frame held 80 ms steps 107 to 117 px in one frame, where v11.1.1 steps 19 to 29. Eight site notes and the study say a slow stretch that has ended hands nothing to the next motion.

Two majors follow: one needs the orchestrator's ruling, and one is note text. Six minor items follow them. The blocking fix is small: keep the intervals current while they are trusted, or state the window.

## Blocking

### C1. For a quarter second after a slow stretch's last frame, a lone long frame covers that stretch's pace

**What the patch does.** `framePace.ts` drops the intervals when a quarter second passes with none noted (`STALE_MS = 250`). Only glass's own clocks note them, and only while they run. So for a quarter second after the last frame a clock noted, the intervals still give the slow stretch's pace, whatever the page paints at now: no one reads the frames it paints in between. A motion that starts then takes its own long first frame for the page's pace. That long frame is the arm's work (round 1's B2) or an exit's first restyle. The motion covers up to the stretch's frame in it.

**My cells** (`tools/critique5/probe.mjs`).

- `quarter` uses the fourier repro at 1440. The dock opens on a page whose every frame is kept busy for 78 ms, and in the frame it lands the load stops. 20 ms later the dock closes by Escape, with an 80 ms task in the arming task (arm) or in the close's first flagged frame (first). The close's first frame then comes about 190 ms after the last frame a clock noted: the landing frame's 78 ms, the 20 ms and the task.
  - Each placement runs once on a page with no load (fresh), twice at 20 ms, and twice at 400 ms, past the quarter second.
  - Per close, it reads each face's largest change in one frame and the plate's largest share of its travel in one frame.
- `quarterexit` uses the exit page. A Sheet opens, then a Dialog over it. The Dialog closes on a page painting every 80 ms, and in the frame it leaves the load stops. 20 ms later the Sheet closes, either with its first frame held 80 ms or after an 80 ms close task. The placements are the same; the cell reads the Sheet's largest step in one frame.

The dock's close (largest change of a face in one frame / the plate's largest share of its travel in one frame):

| Chromium | the task in | fresh page | 20 ms after a slow open lands | 400 ms after |
| --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | 0.19 / 0.07 | 0.19 to 0.20 / 0.08 | 0.19 to 0.28 / 0.07 to 0.11 |
| v11.1.1 | the first frame | 0.88 / 0.66 | 0.88 / 0.57 to 0.62 | 0.88 / 0.62 |
| this patch | the arming task | 0.15 / 0.08 | 0.77 to 0.97 / 0.42 to 0.53 | 0.13 to 0.21 / 0.07 to 0.11 |
| this patch | the first frame | 0.14 / 0.08 | 0.91 to 0.99 / 0.50 to 0.55 | 0.13 to 0.15 / 0.07 to 0.08 |

| WebKit | the task in | fresh page | 20 ms after a slow open lands | 400 ms after |
| --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | 0.31 / 0.14 | 0.39 to 0.49 / 0.16 to 0.20 | 0.45 to 0.49 / 0.18 to 0.20 |
| v11.1.1 | the first frame | 0.88 / 0.67 | 0.88 / 0.63 to 0.73 | 0.88 / 0.71 to 0.72 |
| this patch | the arming task | 0.22 / 0.12 | 0.99 to 1 / 0.54 to 0.55 | 0.25 / 0.14 |
| this patch | the first frame | 0.27 / 0.15 | 1 / 0.56 | 0.25 / 0.14 |

The Sheet's close, its first frame held 80 ms (largest step in one frame, px):

| | fresh page | 20 ms after the Dialog left a slow page | 400 ms after |
| --- | --- | --- | --- |
| Chromium, v11.1.1 | 19 | 19 to 22 | 19 |
| Chromium, this patch | 21 | 107 to 110 | 19 |
| WebKit, v11.1.1 | 29 | 29 | 29 |
| WebKit, this patch | 31 | 116 to 117 | 30 to 31 |

With the task in the close's first frame, the window brings back the fault round 1 cured: a face changes by 0.91 to 1 in one frame, where this patch changes it by 0.14 to 0.27 on a fresh page and v11.1.1 by 0.88.

With the 80 ms close task the Sheet steps 16 to 19 px in Chromium and 29 to 33 in WebKit on both trees in every placement. The task runs before the exit sets out, so it is no frame of the exit's. My probe's first form waited 100 ms in place of 20 (`readings/try-chromium.json`). Its close's first frame came about 270 ms after the last noted frame, the quarter second had passed, and this patch read 0.13 to 0.14.

The unit form (`tools/critique5/frame-pace.window.critic.test.ts`, copied into each tree; `readings/units-window.txt`) needs no browser. A dock motion runs at 80 ms frames to 1400, and the page then paints at 120 Hz with no clock of glass's running.

- A dock motion set out at 1500, whose first frame comes at 1588, paints 0.537 in that frame: the spring 80 ms in. v11.1.1 paints 0.0497, 16.7 ms in.
- An exit set out at 1500 with a lone 88 ms second frame covers 80 ms of its run in that frame, where v11.1.1 covers 16.67.
- Set out at 1700, past the quarter second, the exit covers 16.67 on both trees.

**What the record says.** ROOT, B1's heading: "A slow stretch hands nothing to the next motion". STUDY's item 1 and the eight site notes: glass "forgets them after a quarter second with none, so a slow stretch that has ended hands nothing to the next motion." Round 4's `stale` and `stalexit` start the next motion 1.2 s and 1 s after the stretch, past the window.

**First judgment.** Round 3's B1 blocked on a kept estimate handing a slow stretch's cap to the next motion, with the exits worse than v11.1.1. Round 4 narrows that to a quarter second, and tells eight sites and the owner that it is gone. Inside the quarter second the arm's long frame changes a face by 0.77 to 1 in one frame. v11.1.1 changes it by 0.19 to 0.49. A Sheet steps 107 to 117 px where v11.1.1 steps 19 to 29. Both are regressions in the round's own subject, the first frame of a motion, in both engines. It blocks.

**Second judgment.** Is the window rare enough to accept? It needs a slow stretch that ends within a quarter second of a glass motion's last frame, and a long frame at the start of the next motion. A motion whose own cost made the page slow ends that way, since the stretch ends with it. On a phone, a Dialog's exit may be the expensive stretch, and the Sheet or the dock under it moves next. A dock morph may land as the work that slowed it finishes. And the claim sent out has no condition. Could any rule close the window? A stretch that ends in the very frame the next motion starts cannot be told from one that goes on. But a quarter second is three frames of an 80 ms page, and the twice-the-shortest rule already drops a stale cap at the first fast interval it is shown. The block holds.

**The fix.** Either:

- keep the intervals current while they are trusted. After the last clock stops, note the page's frames for the quarter second the intervals are kept: a frame callback for at most that long after each motion, never at rest. A page that turns fast then shows its first fast interval, and the twice-the-shortest rule drops the cap to a 60 Hz frame there. In both cells and the unit form, the page paints 8 ms frames before the next motion starts, so the cap would be a 60 Hz frame (from code; not built). Add `quarter` and `quarterexit`, or the unit form, to the witness;
- or keep the rule and say what it does, in ROOT, STUDY and the eight notes: the intervals are forgotten a quarter second after the last frame one of glass's motions painted, and within that quarter second a long frame at the start of the next motion can still cover the earlier pace.

## Major

### N1. The age's price is the brief's exit bound and its 30 Hz bound, and the release train states a rule the helper no longer has

**The bounds.** The scope's O-442 section and the brief set a witness: "on a lane painting steadily at about 80 ms a Dialog's and a non-detented Sheet's exit end within their clock plus one frame". R1's is "the plate lands in about v11.1.1's time at 30, 45, 60 and 120 Hz". On my trees, round 3's cells (each surface opened, left 1.6 s and closed from a task, three times) read:

| ms from the close until `role="dialog"` leaves (past its clock) | Dialog, 180 ms | Sheet, 250 ms | Dialog, reduced motion | Sheet, reduced motion (200 ms) |
| --- | --- | --- | --- | --- |
| Chromium, v11.1.1 | 868 to 871 (688 to 691) | 1266 to 1268 (1016 to 1018) | 864 to 870 | 1029 to 1033 |
| Chromium, this patch | 391 to 402 (211 to 222) | 472 to 483 (222 to 233) | 390 to 398 (210 to 218) | 390 to 475 (190 to 275) |
| Chromium, the shipping stack | 472 to 475 (292 to 295) | 548 to 554 (298 to 304) | 469 to 470 (289 to 290) | 473 to 552 (273 to 352) |
| WebKit, v11.1.1 | 877 to 885 (697 to 705) | 1288 to 1304 (1038 to 1054) | 876 to 889 | 1051 to 1068 |
| WebKit, this patch | 324 to 325 (144 to 145) | 406 to 412 (156 to 162) | 325 to 329 (145 to 149) | 404 to 411 (204 to 211) |
| WebKit, the shipping stack | 411 to 417 (231 to 237) | 494 to 498 (244 to 248) | 411 to 413 (231 to 233) | 414 to 420 (214 to 220) |

The page's frames are 82 to 83 ms in Chromium and 80 to 83 in WebKit. Past its clock, an exit ends 1.8 to 3.6 of the page's frames late on this patch, and 2.6 to 4.3 on the stack. The bound is one.

`steady`, the plate within 0.5 px of its end (frame callback busy for 31 / 20 / 14 / 10 ms):

| | 30 Hz | 45 Hz | 60 Hz | 120 Hz screen, light load |
| --- | --- | --- | --- | --- |
| Chromium, v11.1.1 | 283 to 316 | 275 to 292 | 265 to 275 | 258 to 267 |
| Chromium, this patch | 358 to 376 | 317 to 333 | 291 to 308 | 283 to 300 |
| WebKit, v11.1.1 | 283 to 298 | 272 to 296 | 269 to 283 | 262 to 270 |
| WebKit, this patch | 355 to 384 | 313 to 340 | 303 to 326 | 294 to 319 |

**What the record says.** ROOT, B1, "What it costs" says so and why. After a rest, three frames are held to 60 Hz ones while the page's pace is read again, since one interval cannot be told from a lone long frame. Meeting the bound after a 1.6 s rest needs a frame source while glass is at rest, which is not built. Its reasoning holds: on a page whose intervals have aged out, the first long interval after a close is either the page's pace or a lone long frame, and nothing in the clock tells them apart.

**Judgment.** The brief's bound and round 3's B1 cannot both be met on the brief's own lane without a frame source at rest. The build seat chose B1 and said so. The choice is the orchestrator's before 11.1.2 closes, and none of these options is built:

- accept the price and restate the bound: after a rest, an exit ends within its clock and about four of the page's frames, and within one when another clock ran in the quarter second before; the dock at 30 Hz lands up to about 100 ms after v11.1.1's time;
- read the page's frames while a surface that will exit is open (a Dialog, a Sheet), which meets the bound for those two at a frame callback per frame while one is open;
- trust one interval, as ROOT describes, which ends each exit a frame sooner. Two long frames at a fast page's motion start then cover the first's length (ROOT: a face step of 0.60 against 0.22, engine-free).

**The release train.** It still gives the round-3 brief's rule to every lane that takes this helper. Row 40, M-5 and Q-6 each name "max(1000/60 ms, the shortest of the last three intervals)"; M-5 reads "Every `useSpring` and the detent engine take the paint-rate cap from dock-frames' shared helper". The helper now takes the second longest of six intervals, held to twice the shortest, with a quarter-second age and three held frames after a rest. The atlas minor's detent engine and every `useSpring` would take C1's window and the after-rest price with it. ROOT does not say the rows need changing; the orchestrator's ruling above should change them.

### N2. The notes give this patch's exit lengths; the stack that ships ends each exit a frame later

Round 3's ROOT recorded the cause: phone-scroll's patch runs `done` on the frame after the last, so beside it an exit ends one frame later. Round 4's eight notes give this patch's own figures: "a Dialog closed 1.6 s after it opened leaves 391 to 401 ms after its close and the Sheet 471 to 478 ms in Chromium (324 to 326 and 404 to 410 ms in WebKit)". On the shipping stack they are 472 to 475 and 548 to 554 ms in Chromium, and 411 to 417 and 494 to 498 in WebKit (N1's table). The notes' "up to three and a half of the page's frames" is this patch's too (up to 3.6, Chromium's reduced-motion Sheet); on the stack an exit ends up to 4.3 of the page's frames past its clock. Quote the stack's figures, or say that 11.1.2 ends each exit a frame later than they read, and give the phone-scroll lane the same line.

## Minor

1. **The chevron column.** ROOT's `prm` and `prmoff` tables read the disclosure chevron at 0 s on v11.1.1 and 0.2 s on this patch, without reduced motion. My builds read 0 s on both trees (`readings/try-prm-chromium.json`), and the `clockrule` cell finds no transition rule for the probe's span on this patch. `transition-disclosure` is a Tailwind utility, which a build emits only where a scanned source names it, and neither of my slim builds emits it. The 0.2 s on `r4-cure` is that build's, not the change's. v11.1.1's utility reads `--spring-present-duration`, 0.2 s at v11.1.1, and this patch's reads `--duration-fast`, 0.2 s. Drop the column, or read the utility from a build that emits it.
2. **`useSpringMount`'s note** says the entrance "neither reads the page's frame nor notes its own frames into it". Under reduced motion the entrance is the fade and runs on `runExitClock` (`tween(0)`, `useSpringMount.ts:177-196`), so there it does both. The detent engine's reduced-motion fade does too (`sheet/detents/use.ts:142-160`). It is harmless, but the note is wrong in that case.
3. **The deck's flat-push arm.** `deck/styles/turn.css:174` plays the world curve on the panel clock, which item 6 takes from 0.45 to 0.67 s, so every turn on a phone runs half again as long. ROOT calls it outside the ruling. The ruling's words cover a spring's clock read for something that is not that spring, and the panel's clock read for the world's curve fits them. Keep 0.45 s there (`--duration-slow` times the tempo), or say why the arm is outside.
4. **An arrival with an endless animation of its own** (a pulse on a status dot, say) is left to that animation by `fadeIn`'s test `getAnimations().some((run) => run.playState !== "finished")`, so it appears at full strength in one frame (from code; not run). No folded face I read carries one: fourier's dot is `motion="off"`, and Home Assistant's dot blooms in once. Counting only an animation with an end, or one begun in the same change, would let a pulsing dot fade in.
5. **`middrop`, once.** In one of three opens in Chromium a face stepped 0.375, where the others stepped 0.25. Two of the six intervals before the long frame were 25 and 34 ms, so the second longest was 25. That is within the 0.4 bound, but the record's "0.25 to 0.26" is narrower than the rule gives.
6. **The trees.** Mine (`trees/c6-base`, `c6-cure` and `c6-ship`, 18 MB each) were removed once their readings were taken, as was the stack check's scratch copy (`trees/c6-x`) after each pass. All four are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/` holds only its `.gitignore`.

## What checks out

Every cell below ran on my trees in both engines, and reproduces round 4's tables within a few ms or hundredths.

- **The stack (B2).** My copy of round 4's stack check (`tools/critique5/stack.sh`, `readings/stack.txt`) reads as round 4's: clean with `git apply --check` alone, beside each lane in either order, and after colour-mix's, scrim's and overflow's or after colour-mix's, phone-scroll's and overflow's. `patch` needs offsets only. The one failure is the lanes' own: scrim's patch after phone-scroll's.
- **B1 past the window.** In `stale`, after 1.2 s of rest, a face's largest change in one frame is 0.13 to 0.24 in Chromium and 0.22 to 0.25 in WebKit, the same as on a fresh page. v11.1.1 reads 0.75 to 1 and 0.29 to 1. In `stalexit`, the Dialog's fade steps 0.071 in Chromium and 0.108 to 0.114 in WebKit, and the Sheet 19 px and 29 to 32 px. v11.1.1 reads 0.071 to 0.085 and 0.105, and 19 and 29 px.
- **M1.** In `middrop`, a face's largest change is 0.25 to 0.375 in Chromium and 0.25 to 0.26 in WebKit, against v11.1.1's 0.45 to 0.84 and 0.57 to 0.66.
- **B3 and its minors.** `keyed` stays at 1 on both trees in both engines. `moved` and `swapglyph` stay at 1. In `hoverfade`, a glyph that rests at 0.8 with its own opacity transition fades in to 0.8, from 0 in Chromium and from 0.10 in WebKit.
- **R1, R2 and N1 of round 3.**
  - `ticker` (every 100 ms and every 1000 ms) and `badge` stay at 1.
  - In `inframe`, the plate moves in the frame of the reversal: 36.64 px in Chromium and 52.42 in WebKit, where v11.1.1 moves 0 in both.
  - `steady` is in N1's table; `data-morphing` lasts until the plate lands or a frame after.
- **Under load.** Under Chromium's 4x CPU throttle (`cpu`), a face's largest change in one frame is 0.23 to 0.25 on this patch over 6 opens and 6 closes, none over 0.4. v11.1.1 reads 0.34 to 0.88, with 11 of 12 over 0.4. The plate moves at most 0.035 of its travel in the first three frames. In WebKit as the machine was, this patch reads 0.24 to 0.26 and v11.1.1 0.25 to 0.51. With an 80 ms task in the arm or in the second frame (`long`), this patch reads 0.13 to 0.21 in Chromium and 0.21 to 0.25 in WebKit, where v11.1.1 reaches 1 in both.
- **The exits.** Both are red on v11.1.1 (N1's table). A lone 80 ms frame on a fresh page (`exitlong`) delays an exit by about what it overran on both trees: 59 to 67 ms past its clock in Chromium (v11.1.1 53 to 62) and 74 to 96 in WebKit (81 to 100).
- **The squeeze.** On this patch, a run 1 to 4 px narrower than it asks has visible overflow, no scroll, a key's reach that moves it 0 and a ring cut by 0, in both engines; its seats pass the port by the squeeze. On the shipping stack, they pass it by 0 at 1 to 4 px and by 4 at 8 px, where the run still fits. On v11.1.1 the reach moves the row 4 to 8 px.
- **B4.** atlas's note lists the eleven script lines with their lengths. Home Assistant's reduced-motion paragraph is gone, and its note now says a zeroed `-settle` keeps its exits at 0.12 s, which the exit factor gives (`clamp(0.12s, 0 × factor, 0.25s)`).
- **The M2 sweep.** I read every line of glass's `src/` on this patch that reads a `--spring-<row>-duration` without its own curve, and the aliases that carry one (`--enter-*-clock`, `--reveal-clock`, `--route-*-clock`, `--turn-dur`, `--tab-indicator-duration`, `--dock-motion-resize`). Each was moved or plays that row's own spring. The `display` and `overlay` legs flip on an entrance whatever their length. The kept lines keep their reason, except minor 3. The script readers I found (`HandMark.vue:367`, the exit clock's probe) read a spring curve on its own clock, or an exit clock.
- **Units.** On this patch, `useDockSpring.frame-cap.test.ts` passes 15 of 15. Of the round-3 critic's five cases, the four written to show its faults fail on this patch, as they should, and the fresh-page case passes. `tests/components/custom/dock`, `tests/components/dock`, `tests/composables`, `tests/styles`, `tests/components/sheet` and `tests/components/dialog` (vitest, `--maxWorkers=2`) fail the same 2 tests on both trees, the dist-bytes pair and `dissolve.test.ts`'s read of a docs file, with 1135 passing on v11.1.1 and 1155 here. `vue-tsc --noEmit -p tsconfig.src.json` is clean.
- **Record hygiene.** The patch's added source comments carry no ids. The register lint finds nothing in this section.

## Not run

- **Real Safari, headed browsers, a device at 30 Hz or in Low Power Mode.** Not allowed here. The slow rates and stretches are made by a busy frame callback, and the stretch in `quarter` ends in one frame.
- **A CPU throttle in WebKit.** Playwright's WebKit has none.
- **C1's fixes.** Neither the noted tail nor the restated claim was built or read.
- **The fold visual spec and the first round's witness.** Not rerun, as in round 4.
- **glass's springs outside the dock and the exit clock** (`useSpring`, the detent spring, sortable-list, the drag morph, the scroll scene), as round 4 says.
- **Live sites with the patch.** Read-only, from source.

## Files

- `tools/critique5/probe.mjs`: the critic's cells (`quarter`, `quarterexit`, and `clockrule`, which lists the style rules that give the probe's chevron span a transition). It serves each tree's `slim-dist` through `page.route`, with one browser per run, a context per cell and everything closed in `finally`.
- `tools/critique5/batch.sh <engine>`: one guarded call per engine. It runs the critic's cells, the round-3 critic's (`stale`, `stalexit`, `middrop`, `keyed`) and round 3's (`steady`, `inframe`, `ticker`, `badge` and the exits), the exits and the squeeze on the shipping stack, the squeeze, round 2's `cpu` and `long`, and round 4's `hoverfade`, `moved` and `swapglyph`.
- `tools/critique5/stack.sh <patch>`: round 4's stack check on `trees/c6-base`.
- `tools/critique5/tables.py <engine>`: prints every table above from the readings.
- `tools/critique5/frame-pace.window.critic.test.ts`: C1's unit form. Copy it into a tree's `tests/components/custom/dock/` to run it.
- `tools/critique5/readings/`:
  - each engine's runs (`critic5-*.json`, `critic4-*.json`, `round3-*.json`, `ship-*.json`, `squeeze-*.json`, `round2-*.json`, `round4-*.json`) and their tables (`tables-*.md`);
  - `stack.txt`, `units-frame-cap-cure.txt`, `units-window.txt` and `units-suites.txt`;
  - `try-chromium.json` (the probe's first form, with the next motion 100 ms after the stretch, past the window) and `try-prm-chromium.json` (the round-3 critic's `prmoff` on my trees);
  - each run's log.

**To rerun:**

1. Make `trees/c6-base`, `trees/c6-cure` and `trees/c6-ship` as above, and build them with `tools/round3/build-all.sh c6-base c6-cure c6-ship`.
2. Run `guarded --timeout 60 -- bash tools/critique5/batch.sh chromium` and `guarded --exclusive webkit --timeout 75 -- bash tools/critique5/batch.sh webkit`.
3. Run `bash tools/critique5/stack.sh cure-11.1.2.patch` for the stack.

# Second challenge, round 5

Written 2026-11-29 by a critic seat (claude-opus-5-5). It judges this round's `cure-11.1.2.patch`, the `ROOT.md` section "Second challenge, round 5" and the round-5 text of `SITES.md` and `STUDY.md`. It reads them against two things: round 4's critic (C1, N1, N2 and minors 1 to 6), and the orchestrator's ruling on the frame clock, as stated in the brief (`driver/bl-dock-frames-r5.js`), the scope's O-442 paragraph and the release train's amendment of 2026-11-29 07:00. The ruling, in short:

- cut the estimate;
- each frame advances a motion by its real interval, held to one 30 Hz frame, from one shared function that the dock spring, `runExitClock` and `useSpringMount` take;
- restate the exit bound to match;
- witness the steady rates, the load cells, the exits on the 80 ms lane and under reduced motion, and the stale cells, in Chromium and Playwright's WebKit;
- report every face step over 0.4 with its frame, and add no state to hide one.

The owner's laws apply throughout: nothing changes instantly, no masking fallback, cure at the root.

**Read.**

- The patch in full, with a file-by-file diff against round 4's (`tools/round4/cure-r4.patch`).
- `ROOT.md`'s round-5 section and the sections it amends, `SITES.md`, `STUDY.md` and this file.
- `tools/round5/`: its probes, `run.sh`, `stack.sh`, `sim.mjs`, `tables.py` and the readings the reset left.
- The scope's amended O-442 paragraph and the release train's rows 40, M-5 and Q-6, with the train's 07:00 amendment.
- phone-scroll's current `cure.patch` (sha256 `7a11849e…`: its round 7, which is round 6's cure without the slide), with its own `exit-clock.test.ts`.
- repin-leave's `cure.patch`, which touches neither the exit clock nor the dock.
- release/11.1.2's head in `~/Programming/.glass-release-1112`. It has moved to c61bad04b since round 5 read 952126cf2. The five new commits touch Command, the Sheet's close button, a detented Sheet's taps and Slider drags, and a range Slider's ends.
- Consumers, read-only with `git show` and `git grep`, each ref checked against `git ls-remote`:
  - fourier-analysis 8fa4188, value.js ad3a4df63, keyframes.js 9ede803f, daraksha c2d0bb8 and gaggle 648b2b0, each at `origin/master`, all unchanged since round 4;
  - atlas at its live line, `.u-build/lv-atlas` (`u/lv-atlas`), now at 0adfdff. Its reflog shows it fast-forwarded there from da0528f at 12:09 today (`merge u/s24-atlas`, 68 commits made from 11-24 to 11-29);
  - Home Assistant at hassio-config `hassos/master`, now at 06d4dc40c. Since 0185da0d7 it has changed only docs.

**My trees.**

- `trees/c7-base` holds `git archive v11.1.1 -- . ':(exclude)docs'`.
- `trees/c7-cure` is a copy of it with this patch.
  - `patch -p1 --verbose` applied it with no fuzz and no offset.
  - `git apply --check` was clean, with git held to the copy (`GIT_CEILING_DIRECTORIES`).
  - A negative control (one `exitClock.ts` context line changed) fails that check, so the check reads.
- `trees/c7-ship` is `git archive` of release/11.1.2's head (c61bad04b) with phone-scroll's `cure.patch` and then this patch. Each was checked with `git apply --check` held to the tree (clean) and applied with `patch -p1` (offsets only, no fuzz). That is the stack 11.1.2 ships, short of repin-leave's patch (*What checks out*, the stack).
- `trees/c7-rel` (the head alone) for the stack check, and the check's scratch copies.
- `node_modules` is a symlink to the main checkout.
- The slim witness page no longer builds as the record gives it (D3). I built it with my own copy of the build script (`tools/critique6/build.sh`). That copy uses the animation harness's `anim.css`, recovered from its compiled form, and a stand-in for the harness's dock page, which no cell here opens.
- Every browser run went through `guarded`, with one batch per engine and WebKit under `--exclusive webkit`. Each run used one browser and a context per cell, and closed everything in `finally`.
  - Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`, painting at 120 Hz.
  - WebKit is Playwright's build, which is not Safari. The WebKit batch waited an hour for the shared lock, then ran.
- The load average was 11 to 44 through the runs. No reading depends on backdrop blur.

## The verdict

Holds after fixes. The clock is the one the ruling asks for, and it does what the record says.

- `framePace.ts` is gone. `frameStep(now, last)` in `exitClock.ts` is `min(max(0, now − last), 1000 / 30)` and keeps nothing.
- The dock's springs and `runExitClock` step by it, and `useSpringMount` takes it through the exit clock.
- On my trees every cell the brief names reproduces the round's tables, in both engines, within the spread between runs (*What checks out*).
- C1's window is gone. Each reading of `quarter`, `quarterexit`, `stale` and `stalexit` is the same on a fresh page as 20 ms, 400 ms and 1 s after a slow stretch. Where it differs, the difference is the frames the page painted, since the clock keeps no state.
- I added a cell the round ran only as unit cases: the exits on steady 30, 40, 60 and 120 Hz lanes (`exitsteady`). On this patch every exit there leaves within its clock and one frame, in both engines, as the restated bound says.

One thing blocks. It is note text, found by reading a consumer at its live line:

1. **atlas's note is written against the ref its live line left at 12:09 today.** One of its items names a timer that no longer exists there. If atlas followed it, it would undo atlas's own fix, which holds a dial's pick until its list has finished leaving.

Two majors follow. One needs the orchestrator to take a restated bound. The other is the round's witness, which can no longer be rebuilt from the record. Six minor items follow them.

## Blocking

### D1. atlas's note is read at da0528f, and atlas's live line has moved past it

**What the note says.** Under "At the bump, change", `SITES.md`'s atlas note lists the script readers of glass's spring clocks that round 3's critic asked for (B4), as they stood at da0528f. Two of its items:

- "The hover intent before a seat unfolds, `charts/frame/PlateDial.vue:70`, on the press clock: 0.12 s, where it would wait 0.28 s."
- "The period play's step and its cap, `charts/scene/PeriodControl.vue:88`, `:97` and `:140`".

**What atlas's live line holds.** `u/lv-atlas` stood at da0528f (11-24 05:30) until 12:09 today, when it fast-forwarded to 0adfdff. That merge brought in the lanes' 68 commits, among them the dropdowns lane (14842d3).

- The hover intent is gone. The dropdowns lane rewrote `PlateDial.vue` (3450ab8, 40a0f2f and ac0b7cc: 103 lines in, 292 out), and a figure dial is now glass's Select.
- Line 70 is now `pending = { value: v, timer: setTimeout(flush, surfaceClock("popover", reduced.value).outMs) }`. ac0b7cc added it as its fix, "a dial's pick changes the figure after the list's exit, so the exit keeps its frames". The timer waits out the popover's exit clock (`outMs`, `motion/rule.ts:123-127`).
- The note itself says the exit clocks keep their lengths in 11.1.2, so this line needs nothing. Set to 0.12 s, as the note asks, it would change the figure while the list is still leaving: the fault ac0b7cc cured.
- `PeriodControl.vue`'s three timers are now at `:89`, `:98` and `:142`.
- One script reader added since is not in the note. `charts/frame/reading-export.ts:76` waits one `chartChange` clock (the bloom row) for the charts to repaint before an export. It waits for the chart change's own spring, like `Dock.vue:384`, which the note already says needs nothing, and the note could say the same of it.
- The note's other lines hold at 0adfdff: `Dock.vue:361`, `:384` and `:500`, `PlateDock.vue:250-256`, `:343` and `:414`, and the files that have not changed. The only other reader added since is a `background-color` transition on `--transition-control`. The note's line for `design/tokens/motion.css:58` covers it.

**What the record says.** ROOT, round 5, *Not run*: "the sites were read from source at the refs round 4 lists: … atlas's live line da0528f". That ref was right for rounds 1 to 4. Round 5 ran after the live line moved, and kept round 4's ref.

**First judgment.** The note goes out under the owner's name and tells atlas which lines to change at the bump. One of its items names a timer that atlas's live line no longer holds. The line there now is atlas's own cure for a dial's pick cutting its list's exit short, and the note's change would undo it. Round 3's critic blocked because atlas's note left out eleven lines (B4). A line that is wrong does more harm than one left out, if someone follows it. It blocks.

**Second judgment.** Would atlas's session see the mismatch and stop? The note's words ("the hover intent before a seat unfolds") no longer match the line, so a careful reader would. But the note is the instruction, and the fix is a few lines of text. Is it outside this round, since round 4 settled M2's list? That list was right at da0528f. But the live line moved four hours before this round read the sites, and the brief asks for each consumer to be read at its live state. The block holds.

**The fix.** Re-read atlas at its live line and correct the note:

- drop the `PlateDial.vue:70` item, or say that it waits on an exit clock and needs nothing;
- move the `PeriodControl.vue` lines to `:89`, `:98` and `:142`;
- name `reading-export.ts:76` beside `Dock.vue:384` as a wait that needs nothing;
- give the ref read in the round's text.

## Major

### D2. The brief's steady bound fails as worded at 60 and 120 Hz; the restated one holds, and the orchestrator has to take it

The brief asks that "the steady cells at 30, 45, 60 and 120 Hz land within v11.1.1's time plus one frame". ROOT says the bound holds only as "within v11.1.1's time, its 17 ms first step and one frame". It adds that the brief's form could be met only by putting the fixed first step back, which is item 1's fault. My `steady` cell (round 3's probe, 3 opens and 3 closes per rate; `tools/critique6/steady.py`):

| frame callback busy for | engine | median frame (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | past v11.1.1's latest (the page's frames) | the same, less v11.1.1's 16.7 ms first step |
| --- | --- | --- | --- | --- | --- | --- |
| 31 ms | Chromium | 33.4 | 308 to 309 | 308 to 342 | 1.0 | 0.5 |
| 31 ms | WebKit | 35 | 279 to 313 | 314 to 330 | 0.5 | 0.0 |
| 20 ms | Chromium | 25 | 274 to 292 | 292 to 325 | 1.3 | 0.6 |
| 20 ms | WebKit | 24 | 276 to 292 | 289 to 315 | 1.0 | 0.3 |
| 14 ms | Chromium | 16.7 | 267 to 276 | 291 to 309 | 2.0 | 1.0 |
| 14 ms | WebKit | 17 | 265 to 277 | 282 to 304 | 1.6 | 0.6 |
| 10 ms | Chromium | 16.3 | 258 to 276 | 283 to 300 | 1.5 | 0.5 |
| 10 ms | WebKit | 17 | 264 to 274 | 281 to 291 | 1.0 | 0.0 |
| nothing | Chromium | 8.3 | 258 | 275 | 2.0 | 0.0 |
| nothing | WebKit | 17 | 264 to 278 | 283 to 290 | 0.7 | −0.3 |

- Read as the brief words it, the bound fails:
  - in Chromium at 60 Hz (2.0 frames past v11.1.1's latest), at 120 Hz (2.0), at 40 Hz (1.3), and with a 10 ms callback (1.5);
  - in WebKit at 60 Hz with a 14 ms callback (1.6).
- ROOT's sentence "it holds in Chromium at 60 Hz (a 14 ms callback)" does not reproduce. My 60 Hz row in Chromium lands 291 to 309 ms, against v11.1.1's 267 to 276. The notes' figures for that rate (283 to 292, against 258 to 275) are within the spread of a loaded machine, but the sentence should go.
- With v11.1.1's 16.7 ms first step taken out, every rate lands within one frame: 0.0 to 1.0 frames in Chromium, and 0.6 or less in WebKit.

**Judgment.** ROOT is right about the cause.

- v11.1.1 credits its first frame with 16.7 ms of the spring, whatever time has passed. On a page painting at 60 Hz or faster, that runs the motion up to 17 ms ahead of the wall clock.
- This patch credits the time that has passed, so it lands on the spring's own time: at most one frame later, where the end falls between two frames.
- The scope's own words, "at 30 Hz or faster every motion runs at its own clock", hold.
- The brief measures against a baseline that runs ahead of time, and its bound cannot be met without putting that fault back.

Taking the restated bound is the orchestrator's call before 11.1.2 closes, in the scope's O-442 paragraph and in the release train's rows, in the form ROOT gives it.

The same goes for the exits. The scope's "a 250 ms exit near 600 ms on an 80 ms lane" is this patch's own figure: 630 to 636 ms in Chromium and 644 to 645 in WebKit. On the stack 11.1.2 ships, the exit's last frame comes there, and `role="dialog"` leaves one 80 ms frame later: 708 to 716 ms in Chromium and 726 to 733 in WebKit. ROOT and the notes say so, and the scope's figure should give the stack's.

### D3. The round's browser readings are lost, and its witness page no longer builds from the record

ROOT says the 16:00 reset removed every raw reading of the round's browser cells, and that "`run.sh` reruns any cell on trees built as *Files* says". As the record stands, it cannot:

- `tools/root/slim/build.sh` copies `anim.css` and the dock page from `audit/animation/harness/app/`;
- that folder was never committed, and the reset's `git clean` removed it;
- on a fresh tree the build stops at its first `cp`.

I recovered `anim.css` from the harness's compiled CSS (`audit/animation/harness/tree-11.1.0-acd8db1eb/dist-demo/assets/entry-VBEBvBsZ.css`, which holds all six of its rules) and stood in for the dock page, which none of the brief's cells opens. My readings are now the round's browser witness, and they reproduce its tables (*What checks out*). The record should:

- point `build.sh` at a copy it holds (`tools/critique6/slim/anim.css` will do);
- say that the harness's dock page, and the cells that need it (the first round's witness and the vertical dock), are not rebuilt;
- cite these readings for its round-5 tables.

## Minor

1. **The exit clock's doc comment.** On this patch alone and on the stack, `runExitClock`'s doc comment still says "It advances by at most one 60 Hz frame per frame", while its body, and the inline comment above `last`, step one 30 Hz frame. ROOT explains why the patch leaves the comment alone (phone-scroll's patch rewrites the same lines) and says that "at landing it should read one 30 Hz frame". That instruction is only in this record. It belongs in the line ROOT writes for the phone-scroll lane, or in the release train's landing row; otherwise 11.1.2 ships a function whose two comments disagree.
2. **The list of steps over 0.4 is one run's.** On my trees, with the task in the second frame:
   - `long` steps three Chromium opens 0.40 to 0.41 (0.413, 0.403 and 0.402), where ROOT's table reads 0.38 to 0.39 and its list names none. In WebKit it steps six morphs 0.41 to 0.44.
   - `stale` gives four steps over 0.4 in Chromium (0.42, 0.407 and 0.412 on opens, 0.404 on a close), where ROOT lists one.

   Each is read in frame 4, after the 75 to 88 ms frame, so the list's rule still holds: every step over 0.4 crosses a frame of 31 ms or more. The text should say that these readings run 0.38 to 0.47 there, and that the list is one run's.
3. **The one placement where v11.1.1 reads less** also moves the plate more. ROOT gives the face's figure: with the close's own 80 ms task before its first frame (`quarter`, the arming task), v11.1.1 steps a face 0.17 to 0.19 in Chromium, and this patch 0.29. The plate's largest share of its travel in its first three frames is 0.05 to 0.06 on v11.1.1 and 0.16 on this patch. In WebKit, v11.1.1 steps the face 0.30 to 0.43 and the plate 0.06 to 0.17, and this patch steps them 0.29 to 0.36 and 0.16 to 0.20, so this placement is not worse there. The ruling sets no bound on the plate, and nothing here changes instantly, so this is a figure, not a fault. The notes could give the plate's figure beside the face's.
4. **release/11.1.2's head has moved** to c61bad04b since round 5 read 952126cf2. On the new head, the stack check, the stack's unit files and the stack's exits read as the record's (*What checks out*), so nothing changes, but ROOT should name the new head.
5. **An exit at steady 30 Hz or faster** is in ROOT's *Not run* ("read by the unit cases"). `exitsteady` reads it in both engines (*What checks out*), and the witness can take it.
6. **This patch depends on phone-scroll's end frame.** On this patch alone, `runExitClock` runs `done` in the same frame as its end. Since each frame now covers up to 33 ms, the frame before the end can fall well short of it.
   - At 30 Hz a side Sheet's last painted frame is 28.5 to 35.4 px short of its end in Chromium and 15.3 to 19 px short in WebKit. The strip then goes in one frame. On the 80 ms lane it is 19 and 16.5 px short.
   - v11.1.1 ends those exits 0 px short, and so does the stack, where phone-scroll's patch paints the end before `done`.
   - The train already lands phone-scroll's patch first. ROOT should say that this patch ships only with that change, since alone it adds an instant change to every Sheet's exit at 30 Hz.

## What checks out

Every cell below ran on my trees in both engines, unless it says otherwise. The readings are in `tools/critique6/readings/`, and `tools/critique6/tables.py <engine>` prints them (`tables-chromium.md`, `tables-webkit.md`).

- **The clock** is the ruling's.
  - `framePace.ts`, the flag in each clock and the estimate's window cases are gone.
  - Against round 4's patch, the round changes only `useDockSpring.ts`, `exitClock.ts`, `useSpringMount.ts` (its note), the frame-cap test, `GlassDock.vue` (`entersByAnimation`), `deck/styles/turn.css` and one comment in `crossfade.css`.
  - `frameStep` is on no barrel: `useSpringMount` exports only its own names, and only the dock spring imports `frameStep`.
  - `tickDt` takes milliseconds (keyframes.js 6.0.0's `SpringProgress`), as the patch passes them.
- **The frame-cap unit file** passes 12 of 12 on this patch and on the stack.
  - Copied into v11.1.1, it fails 11 of 12. The 45 Hz case passes there, as ROOT says, so it guards against a regression and does not bite.
  - It keeps the cases the brief names: the cap at 30 Hz and at 45 Hz, one 80 ms frame, and an 80 ms lane.
- **The engine-free model.** `tools/round5/sim.mjs`, rerun here, prints `readings/sim.json` byte for byte.
- **The stack.** `tools/critique6/stack.sh` is round 5's check on my trees (`readings/stack.txt`).
  - Over v11.1.1, and over release/11.1.2's moved head, it reads as round 5's: clean with `git apply --check`, and `patch` needs offsets only, alone and before or after each lane.
  - The only failures are the lanes' own, with or without this patch: repin-leave's patch after phone-scroll's (`DialogContent.vue`) and over the head (`SheetContent.vue`).
  - The negative control fails, so the check reads.
- **The stack's units and types.** These ran on `c7-ship`, one vitest file per guarded light run (`readings/units-ship.txt`).
  - All pass: the frame-cap file; phone-scroll's `exit-clock.test.ts`, `sheet-motion`, `sheet-reach`, `overlay-outside` and `root-scroll-lock`; and the head's `sheet-detents`, `sheet-close-rung` and `sheet-gesture`.
  - phone-scroll's exit-clock test starts its frames at 0 and does not mock `performance.now()`, which this patch now reads at the call. Its frames advance by 0 until they pass the call's time, so it still passes.
  - `vue-tsc --noEmit -p tsconfig.src.json` is clean on `c7-cure` and on `c7-ship`.
- **C1's window is gone.** In `quarter` and `stale`, this patch reads the same on a fresh page as 20 ms, 400 ms and 1.2 s after a stretch at 80 ms frames. The figures are each face's largest change in one frame, with the plate's largest share of its travel in one of its first three frames in brackets; each range covers all the placements:

  | cell | the 80 ms task in | Chromium, v11.1.1 | Chromium, this patch | WebKit, v11.1.1 | WebKit, this patch |
  | --- | --- | --- | --- | --- | --- |
  | `quarter` (a close) | the arming task | 0.17 to 0.19 (0.05 to 0.06) | 0.29 (0.16) | 0.30 to 0.43 (0.06 to 0.17) | 0.29 to 0.36 (0.16 to 0.20) |
  | `quarter` (a close) | the first frame | 0.88 (0.57 to 0.71) | 0.29 (0.16) | 0.88 (0.65 to 0.72) | 0.29 to 0.32 (0.16 to 0.18) |
  | `stale` (opens and closes) | the arming task | 0.88 to 1 (0.56 to 0.62) | 0.29 to 0.33 (0.16 to 0.18) | 0.27 to 0.37 (0.05 to 0.10) | 0.29 (0.16) |
  | `stale` | the first frame | 0.88 to 1 (0.56 to 0.62) | 0.29 to 0.34 (0.16 to 0.18) | 0.88 to 1 (0.62 to 0.66) | 0.29 to 0.32 (0.16 to 0.18) |
  | `stale` | the second frame | 0.75 to 1 (0.05) | 0.30 to 0.42 (0 to 0.02) | 0.66 to 1 (0.06 to 0.10) | 0.39 to 0.47 (0.01 to 0.07) |

  In WebKit, `quarter` with the task in the arming task reads 0.33 to 0.36 at the 20 ms placement, against 0.29 on a fresh page. There the page's second frame came 22 to 24 ms after the first, and the step crosses that frame at the face's steepest point. The clock keeps no state that could differ.
- **The exit's long frame** (`quarterexit`, `stalexit`). A long frame inside an exit covers 33 ms of it, the same at every placement.
  - The Sheet steps 41.1 to 41.4 px in Chromium and 41.6 to 43.7 in WebKit, where v11.1.1 steps 19 to 22.1 and 29 to 29.3.
  - The Dialog's fade steps 0.156 and 0.158 to 0.159, where v11.1.1 steps 0.071 and 0.105 to 0.106.
  - With an 80 ms close task before the exit, the Sheet steps 14.8 to 16.2 px on this patch and 15.1 to 19 on v11.1.1 in Chromium, and 29.8 to 33.2 against 29.1 to 29.2 in WebKit.

  That is the step a 30 Hz page takes on this patch, as ROOT says.
- **Under load.**
  - Under Chromium's 4x CPU throttle (`cpu`, 6 opens and 6 closes), a face's largest step in one frame is 0.13 to 0.25 on this patch. v11.1.1 reads 0.18 to 0.88, with 9 of 12 over 0.4. On this patch the plate moves at most 0.01 of its travel in each of its first three frames.
  - In WebKit, as the machine was, this patch reads 0.24 to 0.28 and v11.1.1 0.33 to 0.37.
  - With an 80 ms task in the arming task (`long`), this patch reads 0.29 to 0.34 in Chromium and 0.29 in WebKit. v11.1.1 reads 0.88 to 1 in Chromium and 0.33 to 0.39 in WebKit.
- **The steps over 0.4 on this patch** each cross a frame of 33 ms or more, and cover 33 ms of the spring there:

  | cell | Chromium: this patch (v11.1.1) | WebKit: this patch (v11.1.1) | read in, after |
  | --- | --- | --- | --- |
  | `mid` | 0.47 to 0.49 (0.45 to 0.48) | 0.43 to 0.50 (0.46 to 0.53) | frame 6, after an 85 to 100 ms frame |
  | `middrop` | 0.39 to 0.44 (0.45 to 0.83) | 0.39 to 0.49 (0.55 to 0.65) | frame 4 or 6, after a 33 to 41 ms or an 82 to 86 ms frame |
  | `long` and `stale`, the task in the second frame | 0.30 to 0.42 (0.75 to 1) | 0.39 to 0.47 (0.66 to 1) | frame 4, after the 80 ms frame |

  No state is added to hide them.
- **The exits on the 80 ms lane** (ms from the close until `role="dialog"` leaves, three closes each):

  | engine | tree | Dialog, 180 ms | Sheet, 250 ms | Dialog, reduced motion | Sheet, reduced motion (200 ms) | one 80 ms frame on a fast page: Dialog / Sheet |
  | --- | --- | --- | --- | --- | --- | --- |
  | Chromium | v11.1.1 | 866 to 875 | 1262 to 1268 | 866 to 867 | 1033 to 1036 | 235 to 241 / 311 to 317 |
  | Chromium | this patch | 470 to 476 | 630 to 636 | 473 to 476 | 475 to 478 | 229 to 231 / 296 to 298 |
  | Chromium | the stack | 550 to 555 | 708 to 716 | 549 to 554 | 551 to 556 | 236 to 240 / 303 to 308 |
  | WebKit | v11.1.1 | 883 to 887 | 1291 to 1300 | 875 to 880 | 1044 to 1046 | 255 to 273 / 330 to 339 |
  | WebKit | this patch | 477 to 479 | 644 to 645 | 479 to 480 | 484 to 486 | 241 to 244 / 307 to 309 |
  | WebKit | the stack | 563 to 572 | 726 to 733 | 561 to 573 | 573 to 576 | 257 to 262 / 321 to 326 |

  Each row reproduces ROOT's within about 10 ms. Under reduced motion `role="dialog"` leaves with the surface, as it does without.
  - The probe's frame callback is queued before the exit clock's, which `useSpringMount` starts from a watcher after the close, so "gone" is the first frame painted without the surface.
  - On the stack, the frame before it shows the surface at its end: off the screen, or at opacity 0.
- **`exitsteady`**: a lane's frame callback busy for 31, 20, 14 or 0 ms, three closes per surface per lane. The figures are how far past its clock `role="dialog"` leaves, in the page's frames:

  | tree | Chromium | WebKit |
  | --- | --- | --- |
  | v11.1.1 | 2.1 to 7.9 at 30 and 40 Hz; −0.5 to 0.5 at 60 and 120 Hz | 2.6 to 8.5 at 30 and 45 Hz; 0.9 to 1.5 at 60 Hz |
  | this patch | 0.07 to 0.99 | 0.12 to 1.0 |
  | the stack | 0.87 to 2.04 | 1.09 to 2.0 |

  - On this patch every exit at 30 Hz or faster leaves within its clock and one frame, as the restated bound says.
  - On the stack it leaves on the frame after its last. The last frame comes within its clock and one frame, to within a millisecond, and shows the surface at its end.
  - v11.1.1 at 30 Hz leaves 5 to 8.5 frames past its clock.
- **What the rounds settled** holds on my trees:
  - `inframe`: a reversal from a frame callback moves in that frame (45.15, 36.41, 18.48 px in Chromium; 83.5, 53.23, −22.08 in WebKit), where v11.1.1 stands still for a frame (45.29, 0, 55.42; 89.36, 0, 53.61).
  - `reverse`: a reversal from a task glides. A face's largest step is 0.127 to 0.133 in Chromium and 0.256 to 0.286 in WebKit, where v11.1.1 steps 0.458 to 0.484.
  - `keyed`, `ticker`, `badge`, `moved` and `swapglyph` stay at 1.
  - `insert`: what stayed stays at 1, and the arrival fades in over 192 to 200 ms.
  - `rest` and `hoverfade` fade a glyph in to 0.8, from 0 in Chromium and from 0.07 in WebKit.
  - `pulse`: the dot with an endless pulse fades in from 0.06 (Chromium) and 0.13 (WebKit), where v11.1.1 shows it whole. `bloom` keeps its own bloom on both trees.
  - `rm`: the faces trade by a fade of 141 to 152 ms in Chromium and 147 to 219 in WebKit (v11.1.1: 200, and 199 to 266), and the plate's width changes in one frame on both trees.
  - `squeeze`: a run 1 to 4 px narrower than it asks has visible overflow, scrolls 0, moves 0 on the key's reach, and has its ring cut by 0. That holds on this patch and on the stack, which still fits at 8 px. v11.1.1 moves the row 4 to 12 px.
- **The notes' figures.** Every note's exit bullet gives the stack's figures, and my stack reads them within about 10 ms. Each note's dock bullets give this patch's figures. The stack's code does not change those, since phone-scroll's patch touches the exit clock's end and not `frameStep`. The steady figures differ from mine by the spread between runs (D2).
- **Round 4's minors.**
  - The chevron column is dropped, with its reason.
  - `useSpringMount`'s note is corrected.
  - The deck's flat push plays 0.45 s.
  - An endless animation no longer counts as an entrance (`entersByAnimation`). `fadeIn`'s one keyframe at 0 ends on the element's live opacity, so a pulse that animates opacity takes over with no jump.
- **The release train** carries the 07:00 amendment for rows 40, M-5, Q-6 and B13, and ROOT says that restating the rows' own text is the orchestrator's job.
- **Record hygiene.**
  - The patch's added comments carry no ids.
  - The register lint finds nothing in ROOT's round-5 section, `SITES.md`, `STUDY.md` or this section.
- **Consumers.** No consumer imports `exitClock`, `runExitClock`, `useDockSpring` or the old `framePace`, whether at its `origin/master` or, for atlas and Home Assistant, at its live line. The files Home Assistant's note cites have not changed.

## Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** None is allowed here. The slow rates come from a busy frame callback.
- **A CPU throttle in WebKit.** Playwright's WebKit has none.
- **The harness's dock page and the cells that need it**: the first round's witness, the vertical dock and the fold spec. They are not rebuilt (D3).
- **glass's springs outside the dock and the exit clock**: `useSpring`, `useSpringMount`'s entrance spring and the detent spring. They run on keyframes.js's loop, as on v11.1.1, and the scope's amendment moves them to 11.2.0. By the code, a Dialog's entrance under a long first frame behaves as on v11.1.1.
- **The whole unit suite on the stack.** I ran the files the stack's lanes touch, listed above, one at a time.
- **Live sites with the patch.** These were read only, from source.

## Files

- `tools/critique6/build.sh`: the slim page's build, with the recovered `anim.css` (`tools/critique6/slim/anim.css`) and a stand-in for the dock page (`slim/dock.vue`).
- `tools/critique6/batch.sh <engine>`: one guarded call per engine. It runs:
  - round 5's copies of the critics' probes (`tools/round5/critic5.mjs` and `critic4.mjs`);
  - round 3's probe, and this critic's copy of it (`tools/critique6/probe.mjs`, which adds `exitsteady` and keeps every exit frame);
  - the squeeze;
  - round 2's, round 4's and round 5's probes.
- `tools/critique6/stack.sh <patch>`: round 5's stack check on `trees/c7-base` and `trees/c7-rel`.
- `tools/critique6/tables.py <engine>`: every table from a run. `tools/critique6/steady.py <engine>`: D2's table.
- `tools/critique6/readings/`:
  - each engine's runs (`critic5-*.json`, `critic4-*.json`, `round3-*.json`, `exits-*.json`, `squeeze-*.json`, `round2-*.json`, `round4-*.json` and `round5-*.json`) and their tables (`tables-*.md`);
  - `stack.txt`, `units-ship.txt`, `typecheck.txt` and `sim-rerun.json`;
  - each run's log.
- `trees/c7-rel` was removed after the stack check, and the check's scratch copy (`trees/c7-x`) after each pass; `trees/c7-rel` is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
- `trees/c7-base`, `c7-cure` and `c7-ship` (18 MB each) and `trees/c7-cure-apply.log` are still on disk. Their readings are taken, but this session's permission check refused their removal. They are gitignored, each holds only a `node_modules` link into the main checkout, and they are left for the owner or a later seat to delete. Nothing is logged as deleted for them.

**To rerun:**

1. Make `trees/c7-base`, `trees/c7-cure` and `trees/c7-ship` as above.
2. Build each with `bash tools/critique6/build.sh trees/<tree>` under `guarded`.
3. Run `guarded --timeout 75 -- bash tools/critique6/batch.sh chromium` and `guarded --exclusive webkit --timeout 85 -- bash tools/critique6/batch.sh webkit`.
4. For the stack, make `trees/c7-rel` (`git archive` of release/11.1.2's head) and run `bash tools/critique6/stack.sh cure-11.1.2.patch`.

# Second challenge, round 6

Written 2026-11-29 by a critic seat (claude-opus-5-5). It judges round 6: `cure-11.1.2.patch`, `ROOT.md`'s section "Second challenge, round 6", and the round-6 text of `SITES.md` and `STUDY.md`. It reads them against the round-5 critic (D1, which blocked; the majors D2 and D3; minors 1 to 6) and against the orchestrator's ruling on the frame clock, as round 5's critic set it out above. The owner's laws apply throughout: nothing changes instantly, no masking fallback, cure at the root.

**Read.**

- The patch in full. It is round 5's byte for byte (sha256 `3536bc14…`, the same as `tools/round5/cure-r5.patch`), as ROOT says.
- `ROOT.md`'s round-6 section and the sections it points into, `SITES.md` and `STUDY.md` in full, and this file.
- `tools/round6/` (`stack.sh`, `units.sh`, `notes.py`, `root.py` and its readings), `tools/root/slim/build.sh` with its two new files, and `tools/round3/build-all.sh`.
- The lanes' patches, hashed before and after my stack check (`tools/critique7/readings/lane-hashes.txt`): phone-scroll's `cure.patch` (`7a11849e…`), overflow's (`32e67d9e…`), colour-mix's (`bbcb2460…`), and repin-leave's `cure.patch` and release variant as rewritten at 18:48 (`5634d59c…` and `f4a287ae…`), three minutes after round 6 hashed them at 18:45.
- release/11.1.2's head in `~/Programming/.glass-release-1112`, read only: 980ecba68, as ROOT names it.
- Consumers, read only with `git show` and `git grep`, each ref checked against `git ls-remote` at 19:20:
  - fourier-analysis 8fa4188, gaggle-site 648b2b0 and Home Assistant's `hassos/master` e98bc82f8, as round 6 read them;
  - atlas at its live line, `.u-build/lv-atlas` (`u/lv-atlas`), still at 0adfdff;
  - value.js, keyframes.js and daraksha, which each merged a `ship-1129` pull request between 19:10:48 and 19:10:58 today, after round 6 read them: value.js ad3a4df63 → b447e4304 (70 commits), keyframes.js 9ede803f → 67654b86 (43) and daraksha c2d0bb8 → b32d598 (163). I read each note's lines at both refs (E2).

**My trees.**

- `trees/c8-base` holds `git archive v11.1.1 -- . ':(exclude)docs'`.
- `trees/c8-cure` is a copy of it with this patch: `git apply --check` clean with git held to the copy (`GIT_CEILING_DIRECTORIES`), and `patch -p1 --verbose` with no fuzz and no offset.
- `trees/c8-ship` is `git archive` of release/11.1.2's head with phone-scroll's `cure.patch` and then this patch, each checked the same way and applied with offsets only. That is the stack 11.1.2 ships, short of repin-leave's patch.
- `trees/c8-rel` (the head alone) and scratch copies (`trees/c8-x`) for the stack check.
- `node_modules` is a symlink to the main checkout, never installed into.
- All three trees built with `tools/round3/build-all.sh c8-base c8-cure c8-ship` under `guarded`, which runs the record's own `tools/root/slim/build.sh` (D3).
- Every browser run went through `guarded`, one batch per engine (`tools/critique7/batch.sh`), WebKit under `--exclusive webkit`. Each run used one browser and a context per cell, and closed both in `finally`. Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`, painting at 120 Hz. WebKit is Playwright's build, which is not Safari. The WebKit batch waited 15 minutes for the shared lock, then ran from 19:26 to 19:44.
- The load average was 18 to 38 through the runs. Free disk was 51 GB at the start, and the kernel zone read about 18.7 thousand elements.

## The verdict

Holds after fixes. The clock is the ruling's, and every cell the brief names reproduces the round's figures on my trees, within the spread between runs (*What checks out*). D1 and D3 are cured as ROOT says, and D2's quote is ready for the orchestrator, with one exception it leaves out (minor 1).

Two things block. The first is a glass line and the notes' text; the second is note text:

1. **E1. Item 6 speeds up every spring curve played on a clock that is not its own.** The record says that two of glass's own lines of this kind play as on v11.1.1. One of them, the sortable ghost's landing fade, now moves up to 0.49 of its travel within 16.7 ms in Chromium, past the house's 0.4, and 0.36 in one WebKit frame. Five of fourier's lines cross the same bound in Chromium. No note names a line of this kind except value.js's colour picker.
2. **E2. daraksha's master moved at 19:10 today, and its note is now wrong there.** Its first item asks daraksha to hold its dock still, which daraksha's master now does, and its lines point at other code.

Six minor items follow.

## Blocking

### E1. Spring curves on clocks not their own play faster, and the record says glass's play as before

**What changes.** Item 6 samples each spring curve to its 0.1 % horizon and makes that horizon the row's clock. A `linear()` curve stretches over whatever length it is given. Played on its own clock, it moves as it did, which is what every note says ("A transition that rides a spring on its own clock moves as it did until the end"). Played over a fixed length, the spring inside it now runs faster by the ratio of the new horizon to the old: press 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57 and world 1.26. Over another row's clock, which grows too, it runs faster by its own row's ratio over the other's. The record and the notes do not say so.

I measured it two ways:

- Engine-free (`tools/critique7/curves.py`, `readings/curves.md`): each curve parsed from the tokens on both trees and stepped at 60 Hz. On its own clock each row reads the same on both trees to within 0.001, which confirms the record's claim for that case.
- In the browser (`foreign`, `tools/critique7/probe.mjs`): on the slim page of each tree, one element per rule, written as the lines below write it, read every frame, three runs each. The figures are the largest change of the value within 16.7 ms, and the time to 0.9 of its travel.

| rule, as written | where | Chromium, v11.1.1 | Chromium, this patch | WebKit, v11.1.1 | WebKit, this patch |
| --- | --- | --- | --- | --- | --- |
| `opacity var(--spring-press-exit-duration) var(--spring-press)` | glass's sortable ghost | 0.20 to 0.21; 96 to 100 ms | 0.35 to 0.49; 42 to 47 ms | 0.19 to 0.21; 103 to 105 ms | 0.36; 45 ms |
| `transform var(--duration-control) var(--spring-press)` | fourier's five lines | 0.21 to 0.22; 96 to 103 ms | 0.41 to 0.48; 41 to 49 ms | 0.19 to 0.22; 104 to 108 ms | 0.36 to 0.40; 43 to 44 ms |
| `… var(--duration-slow) var(--spring-dock)` | fourier's dock, the page seats' slot | 0.06 to 0.07; 340 to 354 ms | 0.12 to 0.14; 170 ms | 0.06 to 0.07; 345 to 353 ms | 0.12 to 0.13; 171 to 178 ms |
| `… var(--duration-normal) var(--spring-present)` | glass's `.gl-list-item` default, atlas's focus rim | 0.11 to 0.12; 205 to 209 ms | 0.18 to 0.20; 127 to 129 ms | 0.10 to 0.11; 208 to 210 ms | 0.14 to 0.17; 133 ms |
| `… var(--duration-fast) var(--spring-panel)` | keyframes' lane drop | 0.24 to 0.25; 82 to 87 ms | 0.31 to 0.36; 51 to 55 ms | 0.23 to 0.25; 88 to 91 ms | 0.28 to 0.37; 59 ms |
| `… var(--duration-fast) var(--spring-present)` | Home Assistant's rise and avatar fade | 0.16 to 0.17; 140 to 149 ms | 0.26 to 0.27; 83 to 94 ms | 0.17 to 0.18; 148 to 150 ms | 0.24 to 0.27; 87 to 91 ms |
| `… var(--spring-press-duration) var(--spring-press)`, for reference | the press on its own clock | 0.22; 96 to 102 ms | 0.19 to 0.20; 95 to 100 ms | 0.18 to 0.21; 104 to 108 ms | 0.20; 105 to 108 ms |

WebKit painted every 12 to 18 ms here, so its 16.7 ms window holds one frame. There the press's first frame alone moves 0.33 to 0.36 of its travel, and its first two 0.69 to 0.73, where v11.1.1 moves 0.06 to 0.09 and 0.24 to 0.27.

**The lines.**

- glass:
  - `sortable-list/styles.css:226`, the ghost's landing fade: the press curve on the press exit clock. That clock is 0.12 s on both trees. On v11.1.1 it was also the curve's own length (press `-settle` 0.12 s), so the fade played the spring at its own speed. On this patch the curve is 0.28 s long and plays in 0.12 s. ROOT's round-3 M2 bullet "Kept" says "`sortable-list/styles.css:226`, a spring curve on an exit clock, as on v11.1.1". It is not as on v11.1.1, and it crosses the 0.4 bound in two of three Chromium runs.
  - `deck/styles/turn.css:174`, the flat push: the world curve over `--duration-slow`. ROOT's round 5 keeps its 0.45 s (round 4's critic, minor 3). The world spring inside it ran at 1.27 times its own speed on v11.1.1 and now runs at 1.6 (half its travel at 101 ms on v11.1.1, 80 ms now; engine-free). It stays inside the bound, and no consumer uses the deck's turn.
  - `styles/tokens/scroll-tokens.css:72` and `:81`, the `.gl-list-item` view transition's default: the present curve over `--duration-normal`, 0.3 s. `view-transition.css:39-42` says the default "rides the arrival row's OWN settle clock", but its fallback never applies, since the root sets `--vt-duration`. The spring played at 0.67 of its own speed on v11.1.1 and now at 1.1, half its travel at 88 ms then and 54 ms now. Inside the bound.
- fourier, at `origin/master` 8fa4188:
  - five lines play the press curve over `--duration-control`, 0.12 s: `web/src/components/equation/EquationResult.vue:259` and `convergence/ConvergenceTimeline.vue:155` (a transform each), `EquationView.vue:1054` (colour and background), `convergence/ConvergenceLegend.vue:109` (background) and `web/src/components/morph/HarmonicLevelGrid.vue:372` (colour). On v11.1.1 that length was the press curve's own, so each played its spring as glass does. At 11.1.2 each moves 0.41 to 0.48 of its travel within 16.7 ms and reaches 0.9 of it in 41 to 49 ms.
  - `web/src/components/layout/AppDock.vue:846`, the page seats' slot (`inline-size var(--duration-slow) var(--spring-dock)`), on the owner's dock. It reaches 0.9 of its width change at 170 ms where it reached it at 340 to 354 ms. Inside the bound, but it is a change on the dock the owner asked to refine, and fourier's note does not mention it.
- keyframes.js, at both refs: `demo/scenes/sequence/SequenceTarget.css:192`, the lane drop, the panel curve over `--duration-fast`. It ran its spring 2.25 times its own speed and now runs it 3.35 times.
- value.js, at both refs: `demo/app/composables/boot/overture.css:160` (the dock curve) and `:192` (the present curve), both over `--overture-plate-land`, the panel clock. Both lengths grow, so the change is small: half the travel at 161 → 117 ms and 132 → 120 ms (engine-free). The note names the plate's own landing (`:96`, `:128`) and the picker's press (`demo/picker/ColorPicker.vue:589`), which is this same case, but not these two.
- atlas, at 0adfdff: `src/charts/frame/VizPlate.css:65-66`, the focus rim's travel, the present curve over `--duration-normal`, as the `.gl-list-item` row above.
- Home Assistant, at e98bc82f8: `frontend/src/core/arrive_view.ts:64-67` (a view's rise) and `frontend/src/cards/glass-house/Resident.ts:134` (the avatar's fade), the present curve over `--l-motion-show`, which is glass's `--duration-fast`, 0.2 s (`frontend/src/styles/motion/tokens.css:39`). The theme is generated from glass's published styles (`frontend/scripts/codegen-theme.ts`), so the new curve reaches these lines when the theme is regenerated at the bump.
- daraksha and gaggle play no spring on a clock not its own, at either of daraksha's refs.

**First judgment.** This patch takes glass's own sortable ghost past the house's bound, and the record says the line plays as it did. Five of fourier's lines cross the same bound at the bump, on the site whose dock started this work. Nothing changes in one frame, but 0.9 of a press in 41 ms is close to the instant change the owner's law rules out, and the brief's 0.4 is the house's test for it. The notes say a spring on its own clock needs nothing and say nothing of the converse, though round 6 knew the case: value.js's note asks for the picker's press to move to its own clock. Round 3's critic blocked on eleven lines left out of atlas's note (B4), and round 5's on a wrong one (D1). This blocks.

**Second judgment.** Is this outside the M2 ruling? The ruling says spring curves keep their horizons, and what is not the spring keeps its length. A spring curve on a fixed length is both, and the ruling does not say which wins; round 5 chose the length for the flat push, and round 3 left the ghost alone on a claim that does not hold. Either choice is open to the orchestrator, but the record has to say which it takes and what the other costs. Are the consumers' lines theirs to fix? They are, and the notes are how glass tells them. The block holds.

**The fix.**

- `sortable-list/styles.css:226`: either the press spring on its own clock (`opacity var(--spring-press-duration) var(--spring-press)`, 0.28 s), or the exit clock with a bezier (`var(--spring-press-exit-duration) var(--exit-curve)`, 0.12 s). Either fits the ghost's removal, which waits for its first `transitionend` behind a 400 ms fence (`sortable-list/drag.ts:367-373`). Correct ROOT's "Kept" bullet.
- ROOT and every note: say that a spring curve over a fixed length, or over another row's clock, now plays its spring faster by its row's factor (press 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26), and that the two cures are the row's own clock, which keeps the motion and lengthens it, and a bezier, which keeps the length.
- Name each line above in its site's note, with its factor and the two choices. fourier's five press lines cross the bound, so they need one of them at the bump. State the flat push's and the `.gl-list-item` default's speeds in ROOT.

### E2. daraksha's master moved at 19:10, and its note is wrong there

value.js, keyframes.js and daraksha merged their `ship-1129` pull requests at 19:10 today, after round 6 read them. I read each note's lines at both refs, and every script and style reader of glass's spring and duration tokens, compared as text (file and line):

- **value.js** (b447e4304). Every line its note cites reads the same: `demo/shell/flipRegions.ts:47`, `overture.css:25`, `:96` and `:128`, `ColorPicker.vue:589` and `ImageEyedropper.vue:548` and `:555`. The new readers are fixed durations with beziers (`demo/scenes/about/fade.ts`, `SpaceMix.vue`, the gradient workbench, the seal's ink in `demo/shell/dock/Dock.vue`), which need nothing. The note holds.
- **keyframes.js** (67654b86). Every line its note cites reads the same: `ChannelOptions.vue:420`, `:421`, `:479`, `:484-485`, `:489-490`, `:494-495`, and `src/animation/physics/playback.ts:242`, whose loop is unchanged (the library change is in `src/animation/compile/emit/selector.ts`). The new readers are fixed durations with beziers. The note holds.
- **daraksha** (b32d598). `src/shell/SiteDock.vue` gained 354 lines, `src/scripture/Folio.vue` 300, and `ControlsSeat.vue` and `PortraitsPage.vue` changed:
  - **The note's first item is done.** It says the whole dock moves 58.95 px sideways on each open and close, from the fission row's centring, and asks daraksha to "Centre the pair at rest and hold it still while the dock moves". daraksha's master now does that. The fission block's comment (`src/shell/SiteDock.vue:599-610`) says "The row rests centred and holds still (…, glass's dock-frames study): the main plate grows and folds in place (its centre moves 0 px) and only the seat travels, wherever the open pair fits its band. It moved by half the seat and the gap with t (58.95 px with the "i")". On an upright phone, where the open pair would pass the band's end, the plate now gives up to half the seat and gap to its left as it opens (`:624-636`). The commits are 4838dcd (11-28 11:37) and later, all after c2d0bb8. I did not read it in a browser.
  - **The lines have moved.** At b32d598: the Folio delay is at `Folio.vue:544` (the note says `:444`, now `--panel-crest: 9px;`), the colour and shadow at `:837-838` (the note says `:547-548`, now a comment and a selector), the room itself at `:535` and `:543` (the note: `:435`, `:443`), the portraits at `PortraitsPage.vue:993-994` (`:968-969`), the root rule at `ControlsSeat.vue:273` (`:238`), and the fission block at `SiteDock.vue:611` (`:476-488`). `PagesMark.vue:46` and `HerGround.vue:27` hold.
  - **Two of the "needs nothing" citations are gone.** `src/scripture/PhraseTray.vue` no longer reads a spring token, and `correspond.ts:97`'s reader of the panel spring is gone (its exit at `:177` reads `--spring-panel-exit-duration`, which keeps its length). Two new lines play the panel spring on its own clock and need nothing: `Folio.vue:683` and `:700`.

**First judgment.** This is D1's case: a note, sent under the owner's name, that asks a site to make a fix the site has already made, and whose lines now point at other code. daraksha's session would find the delay it is told to change at `:444` as a custom property. It blocks, though the fix is text.

**Second judgment.** The master moved after round 6 read it, so round 6 is not at fault, and a careful reader would see the mismatch. But the brief asks for each consumer to be read at its `origin/master`, D1 blocked on the same ground, and the note cannot go as it stands. The block holds.

**The fix.** Re-read daraksha's note at b32d598: thank daraksha for the still dock and say what it still does on an upright phone, or that it was not read there; move every line as above; drop `PhraseTray.vue` and `correspond.ts:97`; and name `Folio.vue:683` and `:700` beside the room as needing nothing. Give the read's date in the note and the refs in ROOT. Before the notes go out, check each consumer's `origin/master` against the ref its note was read at.

## Minor

1. **D2's quote leaves out round 5's one exception, and one figure.** ROOT's D2 text says that with v11.1.1's first step taken out every rate lands within one of the page's frames "except round 5's one light-load row, where one morph's end fell after a 25 ms frame (1.9)". The quote for the orchestrator drops that clause. My `steady` run has no exception: with the 16.7 ms taken out, every rate lands within 0.4 of a frame of v11.1.1's latest in Chromium and within 0.8 in WebKit (`steady.py`). The quote can keep its words if ROOT says that one row in three runs falls outside, or it can say "within about one of the page's frames". Its "where 11.1.1 took 1.26 to 1.30 s" reads up to 1.31 s in my WebKit run (1295 to 1309 ms).
2. **The figures and the rule for steps over 0.4.**
   - The notes give 0.29 to 0.42 in Chromium and 0.29 to 0.47 in WebKit for an 80 ms task at a motion's start. With the task in the morph's second frame my `long` stepped two Chromium opens 0.441 and 0.455, and three WebKit opens 0.415 to 0.485, each read in frame 4 after the 80 ms frame. The notes could give 0.29 to 0.46 and 0.29 to 0.49.
   - ROOT says every step over 0.4 crosses a frame of 31 ms or more. One of mine does not: in WebKit's `quarter`, with the close's own 80 ms task 400 ms after an open that ran at 80 ms frames, a face stepped 0.434 across the 29 ms between the motion's first two frames. Across 21 to 26 ms there it stepped 0.31 to 0.39. That is the step ROOT already describes, 33 ms or a little less of the spring at the face's steepest point, about what a page painting near 30 Hz shows in every frame. The rule should say a frame of about 29 ms or more, and the list should carry this step. No state is owed to hide it.
3. **"under reduced motion too".** Each note's exit bullet ends its figures for the 80 ms page with "under reduced motion too". That holds for the Dialog. A side Sheet's reduced exit is a 0.20 s clock, and it leaves 549 to 557 ms after its close on the stack in Chromium and 564 ms in WebKit, not 708 to 716. The sentence can say so.
4. **The witness's new files are untracked.** `tools/root/slim/anim.css` and `dock.vue`, `tools/round6/` and `tools/critique6/` are untracked, and `tools/root/slim/build.sh`'s change is uncommitted. A `git clean` before the checkpoint loses D3's cure again. They go in with the checkpoint commit, with `tools/critique7/`.
5. **repin-leave rewrote both its patches at 18:48**, after round 6's stack check hashed them at 18:45. On the rewrite the stack reads as round 6 says (*What checks out*), so nothing changes, but ROOT should name the hashes it checked against and the ones now in the lane.
6. **atlas's settle bound and the panel clock part.** `src/charts/composables/useEChart.ts:299-303` says a figure's settle bound covers its entrance, which it takes as twice the panel row's analytic settle (`springSettleMs("panel")`, 475 ms, from glass's presets). Each mark's bound adds a 250 ms frame allowance to that (`SETTLE_BOUND_MS`, 1.2 s). The entrance itself runs on the panel clock read from glass's tokens (`springClock("panel").ms`), after a stagger of 24 ms a point held to that clock. On v11.1.1 that is at most 0.90 s. At 11.1.2 the clock is 0.67 s, so the entrance runs up to 1.34 s: past the span for a figure of more than 12 points, and past the bound for more than 23. atlas's spec page loads no glass tokens, so its specs fall back to the analytic clock and still pass, and nothing at run time reads the bound. The atlas note could tell it.

## What checks out

Every cell below ran on my trees in both engines, unless it says otherwise. The readings are in `tools/critique7/readings/`, and `tools/critique7/tables.py <engine>` prints them (`tables-chromium.md`, `tables-webkit.md`).

- **The clock** is the ruling's. `frameStep(now, last)` is `min(max(0, now − last), 1000 / 30)` and keeps nothing. The dock spring ticks by it and takes the later of the two times as its last; with no spring live, a motion's start sets `last` to now. `runExitClock` sets `last` at the call, so its first frame covers the time since the call, capped. The morph settles at its first crossing while the spring is live. No state hides a step.
- **D1 is cured.** atlas's script readers of glass's clocks (`springClock`, `motionClock`, `surfaceClock`, `springProgress`, `springSettleMs`, `opacityInMs`, `opacityOutMs`, specs left out), listed at da0528f and 0adfdff, differ only at `PlateDial.vue:70` and `reading-export.ts:76`, as ROOT says. Every line atlas's note cites reads at 0adfdff as the note says, its CSS lines among them, and `Dock.vue:375` and `DockSearchPalette.vue:37` are waits on an exit clock. Of DockCrest's press (`DockCrest.vue:36-48`): atlas changed it on 11-09 (48af882), before the film; the film's fault, the pointer's arrival opening the rail before the press lands, reads the same at 0adfdff.
- **D3 is cured.** `tools/round3/build-all.sh` builds the slim page on all three of my trees from the record's own files.
- **The stack.** `tools/critique7/stack.sh` is round 6's check on my trees, with repin-leave's rewritten patches (`readings/stack.txt`).
  - On v11.1.1 this patch applies alone, and before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's patches, and in the chains round 6 names: every `git apply --check` of it is clean, and `patch -p1 --verbose` gives offsets only, no fuzz.
  - Over release/11.1.2's head (980ecba68) it applies the same way, alone, before and after phone-scroll's, and before and after repin-leave's release variant.
  - The failures are the lanes' own, with or without this patch: repin-leave's `cure.patch` after phone-scroll's (`dialog/DialogContent.vue`, hunk 1) and over the head (`sheet/SheetContent.vue`), and its release variant after phone-scroll's (`DialogContent.vue`).
  - The negative control (one `run.css` context line changed) fails `git apply --check`, so the check reads.
- **Units and types.** The frame-cap file passes 12 of 12 on `c8-cure` and `c8-ship`, and fails 11 of 12 copied into `c8-base` (`readings/units-frame-cap-*.txt`). `vue-tsc --noEmit -p tsconfig.src.json` is clean on `c8-ship` (`readings/typecheck-ship.txt`).
- **Under load** (a face's largest change in one frame, with v11.1.1 in brackets). In Chromium:
  - Chromium's 4x CPU throttle (`cpu`, 6 opens and 6 closes): 0.13 to 0.22 (0.27 to 0.88). The plate moves at most 0.01 of its travel in each of its first three frames.
  - An 80 ms task in the arming task (`long`): 0.29 to 0.37 (0.88 to 1); in the first frame (`stale`): 0.29 to 0.36 (0.88 to 1); in the second frame: 0.33 to 0.46 (0.72 to 1), the steps over 0.4 read in frame 4, after the 80 ms frame (minor 2).
  - `mid`, the task in the fourth frame: 0.39 to 0.49 (0.46 to 0.51), each step over 0.4 read in frame 6 after a 96 to 103 ms frame. `middrop`: 0.37 to 0.44 (0.51 to 0.76), read in frame 4 after a 36 to 37 ms frame.
  - In WebKit, as the machine was (`cpu`): 0.21 to 0.28 (0.27 to 0.41). An 80 ms task in the arming task: 0.29 (0.29 to 0.39); in the first frame: 0.29 to 0.31 (0.88 to 1); in the second: 0.40 to 0.49 (0.65 to 1), each step over 0.4 read in frame 4 after the 80 ms frame. `mid`: 0.46 to 0.50 (0.47 to 0.58), read after an 86 to 89 ms frame. `middrop`: 0.40 to 0.47 (0.54 to 0.59), read after a 33 to 34 ms or an 84 to 87 ms frame.
- **C1's window stays gone.** In Chromium `quarter` reads 0.29, with the plate at 0.16 of its travel, at every placement and in both of the close's tasks, and `stale` reads the same on a fresh page and after a stretch at 80 ms frames. v11.1.1 reads 0.17 to 0.28 where its task comes before the motion's first frame, and 0.88 where it comes in it. In WebKit this patch reads 0.29 to 0.32 on a fresh page and 0.31 to 0.43 after a slow open, the difference being the 21 to 29 ms frame that followed the motion's first (minor 2); v11.1.1 reads 0.27 to 0.61 and 0.88 there.
- **The exits' long frame** (`quarterexit`, `stalexit`) covers 33 ms: the Sheet steps 41.1 px in Chromium and 41.6 to 42.3 in WebKit (v11.1.1: 19 to 21.6 and 28.3 to 29.3), and the Dialog's fade 0.156 and 0.158 to 0.159 (0.071 and 0.100 to 0.105).
- **The exits on the 80 ms lane** (ms from the close until `role="dialog"` leaves, three closes each):

  | engine | tree | Dialog, 180 ms | Sheet, 250 ms | Dialog, reduced motion | Sheet, reduced motion (200 ms) | one 80 ms frame: Dialog / Sheet |
  | --- | --- | --- | --- | --- | --- | --- |
  | Chromium | v11.1.1 | 863 to 868 | 1256 to 1261 | 861 to 864 | 1023 to 1026 | 240 to 245 / 303 to 313 |
  | Chromium | this patch | 471 to 472 | 629 to 633 | 469 to 475 | 469 to 472 | 223 to 227 / 293 to 298 |
  | Chromium | the stack | 550 to 555 | 707 to 711 | 553 to 556 | 549 to 557 | 235 to 243 / 306 to 310 |
  | WebKit | v11.1.1 | 882 to 890 | 1295 to 1309 | 879 to 888 | 1046 to 1050 | 254 to 262 / 330 to 336 |
  | WebKit | this patch | 485 to 490 | 647 to 654 | 484 to 488 | 486 to 487 | 231 to 242 / 305 to 313 |
  | WebKit | the stack | 558 to 566 | 723 to 729 | 558 to 560 | 564 | 246 to 257 / 316 to 324 |

  Each row reproduces ROOT's and the notes' within about 10 ms. D2's quote holds: on this patch a 250 ms Sheet's last frame comes 629 to 654 ms after its close, and on the stack it leaves 707 to 729 ms after.
- **`exitsteady`** (how far past its clock `role="dialog"` leaves, in the page's frames): this patch 0.09 to 1.12 in Chromium, the stack 0.88 to 2.47 (ROOT: 0.07 to 0.99 and 0.87 to 2.04). The two tops are the cap and the frames as painted:
  - this patch's 1.12 is a Sheet on the 31 ms lane, whose frames ran 32 to 34 ms, at the cap;
  - on the stack, counting the probe's one-frame lag as round 5's critic set it out, every exit paints its end within its clock and one frame of the close and leaves on the next frame, except one Dialog on the 31 ms lane whose end frame took 38 ms, past the cap, and came 4 ms late. The 2.47 is a Sheet at 120 Hz whose last frames came 10 ms apart against an 8 ms median.

  In WebKit: this patch 0.05 to 0.94, the stack 1.12 to 2.06. v11.1.1 leaves 2.1 to 8.7 frames past at 30 and 45 Hz in Chromium, and up to 8.8 in WebKit.
- **`steady`** (the plate lands, in ms, v11.1.1 in brackets). Chromium: a 31 ms callback 325 to 330 (298 to 308), 20 ms 304 to 312 (270 to 293), 14 ms 283 to 303 (264 to 281), 10 ms 282 to 296 (254 to 274), none 271 to 274 (254 to 259). WebKit: 31 ms 322 to 338 (284 to 296), 20 ms 289 to 314 (270 to 289), 14 ms 281 to 306 (262 to 284), 10 ms 276 to 300 (260 to 270), none 289 (273 to 274). Each sits within the notes' ranges or the spread between runs, and `data-morphing` lasts until the plate lands or a frame after. WebKit's 31 ms lane painted every 36 ms, slower than 30 Hz.
- **What the rounds settled** holds:
  - `inframe`: a reversal from a frame callback moves in that frame (43.36, 34.88, 19.55 px in Chromium; 115.24, 47.72, −38.8 in WebKit), where v11.1.1 stands still for a frame (49.93, 0, 53.48; 71.46, 0, 50.61).
  - `reverse`: a reversal from a task glides; a face's largest step is 0.13 to 0.17 in Chromium and 0.24 in WebKit (v11.1.1: 0.50 to 0.51 and 0.43 to 0.48).
  - `keyed`, `ticker`, `badge`, `moved` and `swapglyph` stay at 1. `rest` and `hoverfade` fade the glyph in, from 0 in Chromium and from 0.06 to 0.08 in WebKit. `pulse` fades its dot in from 0.08 and 0.14, and `bloom` keeps its own bloom.
  - `rm`: no frame carries `data-morphing`, and the faces trade by a fade of 140 to 147 ms in Chromium and 140 to 221 in WebKit (v11.1.1: 202 to 207, and 200 to 266).
  - `squeeze`: a run 1 to 4 px narrower than it asks has visible overflow, scrolls 0, moves 0 on the key's reach, and its ring is cut by 0, on this patch and on the stack, in both engines; v11.1.1 moves the row 4 to 12 px.
- **Consumers' refs.** fourier, gaggle, Home Assistant and atlas's live line are where round 6 read them; value.js and keyframes.js moved, and their notes hold at the new refs (E2). No consumer imports `exitClock`, `runExitClock` or `useDockSpring` at either ref.
- **Record hygiene.** The register lint finds nothing in ROOT's round-6 section, `SITES.md`, `STUDY.md` or this section. The patch's comments carry no ids.

## Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** None is allowed here. The slow rates come from a busy frame callback.
- **A CPU throttle in WebKit.** Playwright's WebKit has none.
- **The consumers' own pages.** E1's lines were read from source and measured as glass's slim page plays the same rules; daraksha's still dock at b32d598 was read from its source and comments only.
- **The whole unit suite on the stack.** Only the frame-cap file and the typecheck ran on my trees; round 6's stack units (`tools/round6/readings/units-ship.txt`) were not rerun.

## Files

- `tools/critique7/batch.sh <engine>`: one guarded call per engine on `trees/c8-base`, `c8-cure` and `c8-ship`, running the earlier critics' probes and round 2's to 5's (as `tools/critique6/batch.sh` did), and `foreign`.
- `tools/critique7/probe.mjs`: the `foreign` cell, glass's spring curves on clocks not their own, written as the lines in E1 write them. One browser per run, a context per tree, both closed in `finally`.
- `tools/critique7/curves.py`: the same pairings, engine-free, from each tree's tokens (`readings/curves.md`).
- `tools/critique7/stack.sh`: round 6's stack check on `trees/c8-base` and `trees/c8-rel`.
- `tools/critique7/tables.py <engine>` and `steady.py <engine>`: the tables from a run.
- `tools/critique7/readings/`: each engine's runs and logs, `tables-*.md`, `curves.md`, `stack.txt`, `lane-hashes.txt`, `units-frame-cap-*.txt` and `typecheck-ship.txt`.
- `trees/c8-rel` was removed after the stack check, and `trees/c8-base`, `c8-cure` and `c8-ship` (17 MB each) after the browser batches, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Their apply logs are in `readings/` (`c8-cure-apply.log`, `c8-ship-ps.log`, `c8-ship-cure.log`).

**To rerun:** make the three trees as above, run `tools/round3/build-all.sh c8-base c8-cure c8-ship` under `guarded`, then `guarded --timeout 75 -- bash tools/critique7/batch.sh chromium` and `guarded --exclusive webkit --timeout 85 -- bash tools/critique7/batch.sh webkit`. For the stack, make `trees/c8-rel` from release/11.1.2's head and run `bash tools/critique7/stack.sh cure-11.1.2.patch`.

# Second challenge, round 7

Written 2026-11-29 by a critic seat (claude-opus-5-5). It judges round 7: `cure-11.1.2.patch` (sha256 `ed2e5cf3…`), its release variant `cure-release-11.1.2.patch` (`e1d25aca…`), `ROOT.md`'s section "Second challenge, round 7" and the pointers it put into the earlier sections, and the round-7 text of `SITES.md` and `STUDY.md`. It reads them against the round-6 critic (E1 and E2, which blocked; minors 1 to 6) and the orchestrator's ruling on item 6, as ROOT quotes it. The owner's laws apply throughout: nothing changes instantly, no masking fallback, cure at the root.

**Read.**

- The patch. v11.1.1 with round 6's patch and v11.1.1 with this one differ in seven files (`tools/critique8/readings/c9-r6-to-r7.diff`): `sortable-list/drag.ts` and `styles.css`, `deck/styles/turn.css`, `styles/scroll-choreography.css`, `styles/tokens/scroll-tokens.css`, `styles/view-transition.css` and `tests/styles/spring-authority.test.ts`. I read each in full around its change, with `sortable-list/ghost.ts` and `motion.ts`, `motion-registers.css` and the reduced-motion layer. The other 66 files are round 6's, which the round-6 critic read in full. The release variant adds and removes the same lines, file for file, as the patch.
- `ROOT.md`'s round-7 section and its pointers in rounds 3, 5 and 6; `SITES.md` and `STUDY.md` in full; this file's round 6, round 3's B4, and the fold's head.
- `tools/round7/`: `sweep.py`, `sites.py`, `fit.py`, `probe.mjs` with its two pages, `stack.sh`, `units.sh`, and the readings.
- release/11.1.2 in `~/Programming/.glass-release-1112`, read only, its log first: still 697e7b750 (20:59), as ROOT names it.
- Consumers, read only with `git show` and `git grep` at each `origin/master`, each ref checked against `git ls-remote` at 21:15 and again at 22:03: fourier-analysis 8fa4188, value.js b447e4304, keyframes.js 67654b86, daraksha b32d598, gaggle-site 648b2b05, Home Assistant's `hassos/master` 57467e924, and atlas's live line `.u-build/lv-atlas` (`u/lv-atlas`, no remote) at 0adfdff. Each matches ROOT's table.
- The lanes' patches, hashed before and after my stack check (`readings/lane-hashes.txt`): repin-leave's `481f0d74…` and `2da5a406…`, phone-scroll's `6bc97806…`, overflow's `32e67d9e…`, colour-mix's `bbcb2460…`, the same as ROOT's last check.

**My trees.**

- `trees/c9-base` holds `git archive v11.1.1 -- . ':(exclude)docs'`.
- `trees/c9-cure` is a copy with this patch: `git apply --check` clean with git held to the copy (`GIT_CEILING_DIRECTORIES`), and `patch -p1 -E --verbose` with no fuzz and no offset (`readings/c9-cure-apply.log`).
- `trees/c9-rel` is `git archive` of the release head, and `trees/c9-ship` a copy of it with phone-scroll's `cure.patch` and then `cure-release-11.1.2.patch`, each checked the same way and applied with offsets only, no fuzz (`c9-ship-ps.log`, `c9-ship-cure.log`).
- `trees/c9-r6`, v11.1.1 with round 6's patch, for the diff above; removed once it was read.
- `node_modules` is a symlink to the main checkout, never installed into.
- The three page trees were built with `tools/round3/build-all.sh c9-base c9-cure c9-ship` under `guarded` (`readings/build.txt`).
- Every browser run went through `guarded`, one call per engine (`tools/critique8/batch.sh`), WebKit under `--exclusive webkit`. Each run used one browser and a context per cell, and closed both in `finally`. Chromium is Playwright's headless shell with `--use-angle=metal --enable-gpu-rasterization`; WebKit is Playwright's build, which is not Safari.
- The load average was 15 to 61 through the runs. Free disk was 48 GB, and the kernel zone read about 20.5 thousand elements.

## The verdict

Holds after fixes. The code holds. The four lines play as ROOT says in both engines. The ghost's new removal is load-bearing: in one of three drops under Chromium's 4x throttle, the lift's legs ended 0.6 ms into the fade, where any `transitionend` would have taken the plate at full strength, and the plate left on its opacity's end with nothing showing. The clock fence bites on v11.1.1 and passes on the cure and the stack, and both variants of the patch apply as ROOT says. The dock's first frames under load read as round 6's.

Two things block. Both are note text, and both come from one gap: the sweeps of the sites read glass's curves and clocks by their own names (`var(--spring-<row>)`, `--spring-<row>-duration`), never through glass's aliases of them, and two sites reach them only that way.

1. **F1. daraksha's note says none of its lines plays a spring easing over another length.** Its pages, views, turns and dock group play glass's world spring, through `--route-world-spring`, over 382 ms and less, and at 11.1.2 each runs 1.26 times as fast.
2. **F2. keyframes' note leaves out its scene swap's fades, delays and fold trades**, which read the dock clock through `--vt-duration`, so they double at 11.1.2. The fold's trade then runs well past the glide it was set across.

Six minor items follow.

## Blocking

### F1. daraksha plays glass's world spring over its own clocks, and its note says it plays none

**What it is.** daraksha's master (b32d598) sets its one motion language in `src/styles.css:50-52`:

```css
--page-clock: 382ms;
--page-exit-clock: calc(var(--page-clock) * 0.6);
--page-ease: var(--route-world-spring);
```

glass's `--route-world-spring` is `var(--spring-world)` (`styles/tokens/motion-registers.css:105`, on both trees). So every line on `--page-ease` plays the world spring over 382 ms, 229 ms or less. None of those is the world spring's own clock, 0.57 s on v11.1.1 and 0.72 s at 11.1.2, so by ROOT's own rule each runs 1.26 times as fast at the bump:

- `src/App.vue:68-69`, the arriving page's fade and slide (382 ms, after 229 ms), and `:78-79`, the leaving page's (229 ms);
- `src/App.vue:99`, the dock's own view-transition group (382 ms). Its comment says the page clock "keeps every step near a tenth";
- `src/styles.css:236` and `:240`, the crossing's `dk-page-out` (229 ms) and `dk-page-in` (382 ms, after 229 ms);
- `src/pages/ScripturePage.vue:1692` and `:1729`, and `src/scripture/PhraseTray.vue:272` (382 ms);
- `src/scripture/reader.css:526`, the folio number's and the surah name's fade (191 ms);
- in script: `src/shell/lateral.ts:29`, a view's arrival (382 ms); `src/scripture/turn.ts:191`, the words' waves, through `--turn-ease` (`reader.css:552`; 180 and 191 ms); and `src/pages/PortraitsPage.vue:188`, the portraits' glide (382 and 229 ms).

Engine-free, with round 7's own fit (`tools/critique8/fit_daraksha.py`, which calls `tools/round7/fit.py`; `readings/fit-daraksha.md`):

| length | v11.1.1: in 16.7 ms; 0.9 at | 11.1.2 as it stands: in 16.7 ms; 0.9 at; gap | own clock, 0.72 s: gap | `--ease-out` at the length: gap (mean) |
| --- | --- | --- | --- | --- |
| 382 ms | 0.12; 200 ms | 0.15; 158 ms; 0.126 | 0.214 | 0.135 (0.020) |
| 229 ms | 0.20; 120 ms | 0.25; 95 ms; 0.126 | 0.462 | 0.135 (0.012) |
| 191 ms | 0.24; 100 ms | 0.29; 79 ms; 0.126 | 0.538 | 0.135 (0.010) |
| 180 ms | 0.25; 94 ms | 0.31; 75 ms; 0.126 | 0.562 | 0.135 (0.009) |

None crosses the house's 0.4. The world row's factor is the smallest of the six, so here the line as it stands is about as close to its 11.1.1 path as the best bezier, and the own clock is the farthest of the three, since it would almost double each length. daraksha's own bezier for the world spring's shape (`cubic-bezier(0.22, 1, 0.36, 1)`, `reader.css:547`, the turn's fallback) is 0.246 off.

**What the record says.** daraksha's note: "None of your lines plays a spring easing over another length." ROOT, under the E1 site table: "daraksha and gaggle play no spring curve over another length." STUDY's item 4 lists the sites' lines of this kind without daraksha. The round-6 critic said the same, which is where this began. `tools/round7/sites.py` greps `var(--spring-<row>)` and `--transition-liquid-spatial` only. My sweep (`tools/critique8/sites.py`) follows glass's curve aliases and the site's own aliases of them through any number of hops (`readings/sites-*.txt`). At every other site it finds no line of this kind that its note leaves out.

**First judgment.** The ruling's own subject is "in every site note, … name each of the site's own lines". This note tells daraksha the opposite of what the bump does, for every page crossing, every view's arrival, the scripture's turn and the dock's own group. daraksha tuned the clock for its steps ("near a tenth"), and at 11.1.2 they are 0.15 at the page clock and up to 0.31 in the turn's waves. D1 and E2 blocked on a note that told a site the wrong thing. This blocks.

**Second judgment.** Is it outside the ruling, since the round-6 critic did not list daraksha? The ruling asks the notes for the critic's lines, but this note goes further and says daraksha has none. That claim is round 7's own, and it is false. Since nothing crosses 0.4 and leaving the lines is as close as a bezier, is the harm small? The notes name lines of the same size elsewhere: value.js's overture card at 1.11 (0.056 off as it stands) and atlas's focus rim at 1.65. A site cannot weigh a choice it is not told of. The block holds.

**The fix.** In daraksha's note, replace that sentence with the lines above, the factor 1.26, and the two cures with their costs: the world spring's own clock, which nearly doubles each length; or a bezier at the line's length, `--ease-out` within 0.135. Then say that, as the lines stand, each is 0.126 off its 11.1.1 path, its steps grow by a quarter, and leaving them is daraksha's call. Add daraksha to ROOT's E1 site table and STUDY's item 4, and to STUDY's daraksha entry. Make the sites sweep follow glass's aliases (`--route-*-spring`, `--enter-*-spring`, `--reveal-spring`, `--vt-ease`, `--ease-scroll-spring`, `--dock-resize-spring`, `--field-control-ease`, `--dock-press-spring`) and each site's own.

### F2. keyframes' scene swap reads the dock clock through `--vt-duration`, and its note names none of those lines

**What it is.** keyframes sets the view-transition pair for its scene swap to glass's lateral route row (`demo/app/App.vue:537-538`, inside `:root:active-view-transition-type(kf-page)`): `--vt-duration: var(--route-lateral-clock)`, which is `var(--spring-dock-duration)`, 0.21 s on v11.1.1 and 0.43 s at 11.1.2, and `--vt-ease: var(--route-lateral-spring)`. The glides on that pair (`demo/styles/dock-swap.css:204`, `:226`, `:239`, `:246`, `:253`) are the dock spring on its own clock and need nothing, as the note says of the pills. Beside them, these lines put a bezier, a linear trade or a delay on the same clock:

| line | what | v11.1.1 | 11.1.2 |
| --- | --- | --- | --- |
| `dock-swap.css:96`; `:102-103` | a seat with no partner leaves over 0.4 of the clock; one arrives after 0.4, over 0.6 | 84 ms; 126 ms after 84 | 172 ms; 258 ms after 172 |
| `:108`; `:112` | the traded seat leaves over 0.4 on `--ease-out`; its successor arrives over 0.75 after 0.25 | 84 ms; 158 ms after 53 | 172 ms; 323 ms after 108 |
| `:135`, `:140`, `:245`, `:252` | a fold's trade: linear over the clock, the old image out from 25 % to 65 % of it, the live dock in from 30 % to 70 % | out 53 to 137 ms, in 63 to 147 ms | out 108 to 280 ms, in 129 to 301 ms |
| `demo/styles/page-swap.css:65`; `:69` | the page parts leave over 0.45 on `--ease-out`; they arrive over 0.7 after 0.3 | 95 ms; 147 ms after 63 | 194 ms; 301 ms after 129 |

The dock spring reaches 0.9 of its glide 159 ms in on both trees (`readings/curves-dock.md`). On v11.1.1 the fold's trade sits across the glide's middle, as its comment (`dock-swap.css:127-132`) says it must: "the open dock's words go before the capsule is a circle". At 11.1.2 the trade has hardly begun when the glide is at its middle (76 ms), and the open dock's words are at about half strength at 194 ms, when the capsule is a circle. The comment says this is the frame it was set to avoid ("Held to the end, the circle was its middle seat cut to "@mba" for the glide's last frames").

**What the record says.** keyframes' note, "At the bump, change", names `ChannelOptions.vue`'s drill and the lane drop, and its seventh-round block says the pills "ride your own pair (…), which needs nothing". STUDY's keyframes entry names only the drill. These are round 3's class (a bezier, a linear fade or a delay on a spring's clock), which glass took to fixed lengths on its own route grammar: the cut's fade and the world's on `--route-route-fade-clock` and `--route-world-fade-clock`, the lateral card's handover on `--route-inhale-clock`. The lines stand at both of keyframes' refs (9ede803f and 67654b86), so every round since the third missed them, the same way as F1. My clock sweep (`tools/critique8/clocks.py`: glass's custom properties that resolve to a spring row's clock, and each site's aliases of them) finds no other reader at any site, apart from two settings of daraksha's (minor 6).

**First judgment.** Round 3's B4 blocked on eleven lines left out of atlas's note under the same ruling. These are ten lines on keyframes' two docks, the docks this study is about, and at 11.1.2 one of them brings back the frame its comment was written against. This blocks.

**Second judgment.** Is keyframes' scene swap its own business? The lines are keyframes' to change. glass's note is how keyframes learns that the clock under them doubles, and the note says what keyframes must change. The block holds.

**The fix.** Name the lines in keyframes' note with their lengths, and the cure glass took: a clock of keyframes' own at the dock clock's 11.1.1 length, set beside the pair, for example `--kf-swap-clock: calc(0.21s * var(--motion-tempo))` at `App.vue:537`, read in place of `--vt-duration` on these lines, while the glides keep `--vt-duration`. Add them to ROOT's site lines and STUDY's keyframes entry.

## Minor

1. **keyframes' pills.** The note names five `gl-list-item` lines. Two more carry the class: `demo/components/instrument/transport/TransportDock.vue:454`, the transport dock's traded seat, and the die, `demo/scenes/cube/CubeTarget.css:62`. Both are named only in the scene swap and ride keyframes' pair there, so the note's sentence holds for them.
2. **The cascade's columns.** `.scroll-cascade--columns` adds `--scroll-cascade-column-stagger` (6 %) a column to the range end (`scroll-choreography.css:149-155`), and the stagger did not grow. Column c's build plays the world spring 1.263 × (45 + 6c) / (57 + 6c) times its 11.1.1 speed: 1.00 for the first column, 1.06 for the fourth and 1.09 for the sixth. No glass page and no site takes the variant (only `demo/capture/capture.css:58` names it). The stagger could grow by the factor (7.6 %), or the comment could say it stays. The comment above it still quotes `calc(45% + 60ms * 0)` (`:143`).
3. **A short line.** The reflowed comment in `scroll-tokens.css:44-46` leaves "column-stagger delay is" on a line of its own.
4. **The landing order is not stackable yet.** Over the release head, repin-leave's release variant fails after phone-scroll's `cure.patch` (`dialog/DialogContent.vue`, hunk 1), so the order the brief names (phone-scroll, repin-leave, then this) has not been built with all three. This patch's variant applies after each of the two alone. It shares two files with repin-leave's patches (`popover/PopoverContent.vue`, `styles/glass/reveal.css`) and none with phone-scroll's. When repin-leave cuts its patch again over phone-scroll's, this variant wants the check again. ROOT's "a later move of the head" covers a moved head, not this.
5. **daraksha's route cut.** `src/styles/phi.css:31` sets `--route-route-clock: 382ms`, which on v11.1.1 is the route cut's fade. At 11.1.2 the cut reads `--route-route-fade-clock` (`view-transition.css:98`), so the setting reaches nothing. daraksha crosses pages with `lateral` (`src/shell/pageTransition.ts:83`), which has no root fade, so nothing it shows changes. The note could tell daraksha the line can go. `Gloss.vue:185-186` sets the reveal register to `--ease-out` over 220 ms of its own and needs nothing.
6. **Untracked.** `tools/round7/` and this critic's `tools/critique8/` are untracked, and `tools/root/slim/build.sh` and `main.ts` carry three uncommitted lines. The checkpoint commit should take them, as round 6's minor 4 asked.

## What checks out

The readings are in `tools/critique8/readings/`.

- **The ghost** (round 7's `ghost` cell on my three trees; nine drops a tree):

  | engine | tree | in one frame | within 16.7 ms | 0.9 at | seen to end | leaves, after the fade begins | showing then |
  | --- | --- | --- | --- | --- | --- | --- | --- |
  | Chromium | v11.1.1 | 0.11 | 0.21 to 0.22 | 99 to 100 ms | before it leaves | 124 to 125 ms | 0.026 to 0.028 |
  | Chromium | this patch | 0.11 to 0.12 | 0.21 to 0.22 | 99 to 101 ms | 132 to 133 ms | 283 to 284 ms | 0 |
  | Chromium | the stack | 0.11 to 0.12 | 0.21 to 0.22 | 100 ms | 132 to 134 ms | 283 to 284 ms | 0 |
  | WebKit | v11.1.1 | 0.21 to 0.23 | 0.20 to 0.22 | 98 to 101 ms | before it leaves | 132 to 134 ms | 0.020 to 0.028 |
  | WebKit | this patch | 0.21 to 0.24 | 0.19 to 0.22 | 98 to 100 ms | 132 to 147 ms | 281 to 285 ms | 0 |
  | WebKit | the stack | 0.21 to 0.24 | 0.20 to 0.22 | 98 to 102 ms | 132 to 149 ms | 281 to 286 ms | 0 |

  The flights took 308 to 318 ms in Chromium and 315 to 335 in WebKit, on every tree.

  The landing fade plays the press spring on its own clock: the same path as v11.1.1's for 0.12 s, then the spring's last 2 % under 0 opacity, so it is seen to end at 132 to 134 ms in Chromium and leaves on its opacity's end with nothing showing. v11.1.1 left at 124 to 126 ms with 0.026 to 0.028 still showing, a small step to gone that the cure takes away.
- **The ghost's removal** (`tools/critique8/probe.mjs`):
  - `ghostcpu`, under Chromium's 4x throttle: in one of three drops, the radius, shadow, backdrop and the row's scale ended 0.6 ms after the fade began. Round 6's listener, the first `transitionend` of any kind, would have taken the plate there at full strength. This patch waited for its opacity, 292 to 293 ms after the fade began, with 0 showing (v11.1.1: 133 ms, 0.026 to 0.028 showing).
  - `ghostzero`, a drop with no flight (the row taken down 40 px and brought back): the lift's legs, the row's scale and the fade all end together, at 292 ms in Chromium and 297 to 301 in WebKit, and the plate leaves on the opacity's end with 0 showing. v11.1.1 retired it on another leg's end, the row's scale (a child's `transitionend`) at 133 to 134 ms in Chromium and the backdrop's at 150 to 152 in WebKit, with 0.025 to 0.046 showing.
  - `ghostlong`, an 80 ms task in the fade's second frame: the fade steps 0.78 across the 75 ms frame in Chromium and 0.62 to 0.67 across the 80 ms frame in WebKit, on both trees alike, as read on the main thread. The fade's path is v11.1.1's for its first 0.12 s, so this step is v11.1.1's too.
  - Under reduced motion glass's layer runs every transition on a zero clock, so no `transitionend` comes and the 400 ms fence retires a plate already at 0, as on v11.1.1.
- **The other three lines**, Chromium (and WebKit), reproduce ROOT's table: the `.gl-list-item` default reaches 0.9 at 192 ms in Chromium and 198 to 202 in WebKit (v11.1.1: 208 to 209 and 215 to 218), at most 0.14 within 16.7 ms on any tree; the flat push reaches 0.9 at 300 ms and 302 to 315 ms and ends at 702 to 714 ms (v11.1.1: 0.9 at 241 to 258 and 235 to 237, the end at 450 to 467), at most 0.08 within 16.7 ms (v11.1.1: 0.10); the cascade's child is half built at 0.0789 of its entry and at 0.9 at 0.2306, on the cure and the stack in both engines, against 0.0791 and 0.2307. Under Chromium's 4x throttle the default and the push read as without it (`vtcpu`, `turncpu`).
- **The dock's first frames under load**, Chromium (round 2's, the round-3 critic's and the round-4 critic's cells, on v11.1.1 and this patch; v11.1.1 in brackets): the 4x throttle 0.13 to 0.25 (0.31 to 0.88); an 80 ms task in the arming task 0.29 to 0.35 (0.88 to 1); in the first frame 0.29 to 0.34 (0.88 to 1); in the second 0.33 to 0.42 (0.73 to 1), the four steps over 0.4 (0.402 to 0.421) each read in frame 4 after a 75 to 83 ms frame; in the fourth 0.48 to 0.49 (0.44 to 0.50); `quarter` 0.29 at every placement (0.17 to 0.88). In WebKit, as the machine was: 0.24 to 0.29 (0.25 to 0.38); the arming task 0.29 (0.23 to 0.35); the first frame 0.29 to 0.31 (0.88 to 1); the second 0.41 to 0.45 (0.61 to 1), each step over 0.4 read in frame 4 after the 80 ms frame; the fourth 0.48 to 0.50 (0.46 to 0.57); `quarter` 0.29 to 0.36 (0.22 to 0.88). Each sits within the notes' ranges.
- **The clock fence.** The cure's `spring-authority.test.ts`, copied into `c9-base`, fails one case and names one line, the ghost's (`readings/units-fence-on-base.txt`). It passes 15 of 15 on `c9-cure` and `c9-ship`.
- **Units and types** (`readings/units.txt`, one guarded light run a file): `spring-authority` (15), the sortable list's battery (30), `useViewTransition` (13), `route-motion` (22), `glass-subtlety` (36) and the frame-cap file (12) pass on `c9-cure` and `c9-ship`. `vue-tsc --noEmit -p tsconfig.src.json` is clean on `c9-ship`.
- **Glass's own lines.** My sweep of `src/` and `demo/` (`tools/critique8/aliases.py`, through aliases of any depth) finds the lines round 7's sweep finds, and every curve read without a length of its own in its segment sits beside its own clock in its rule. The release head and phone-scroll's patch add no such line: round 7's sweep reads the same on `c9-cure` and `c9-ship` (`readings/sweep-*.txt`). Script readers need nothing: HandMark's re-ink reads the press settle with the press curve, and `useElementMorph` samples keyframes.js's own spring over its own span.
- **The four choices.** The ghost on its own clock (0.019 off) and the `.gl-list-item` default on `--ease-apple` (0.033 off, no overshoot, `cubic-bezier(0.25, 0.1, 0.25, 1)`) each keep their look. The flat push and the cascade on their own clocks are within 0.13 and 0.005. For the push, ROOT states its cost: 0.9 at 300 ms where v11.1.1 reached it at 233 to 258, the end at 708 ms where it was 450. The bezier's mean gap is the smaller there, and either cure is the ruling's to allow.
- **The stack** (`tools/critique8/stack.sh`, round 7's check on my trees, `readings/stack.txt`) reads as ROOT says. On v11.1.1 the patch applies alone and before and after each lane's patch, in each chain, 0 fuzz and 0 failures. Over the head, the release variant applies alone, before and after phone-scroll's `cure.patch`, and before and after repin-leave's release variant. The failures are the lanes' own. The negative control fails `git apply --check` and applies with fuzz 1.
- **The minors.**
  - D2's quote (minor 1) and the rule over 0.4 (minor 2) are restated as asked. The reduced Sheet (minor 3) is in each note. The checkpoint commit faa4a8313 of 19:50 took round 6's tools (minor 4). Both sets of repin-leave hashes are named (minor 5), and atlas's span is in its note, its lines read at 0adfdff (minor 6).
  - E2's lines all read at b32d598 as the note now gives them: `Folio.vue:535`, `:543`, `:544`, `:683`, `:700` and `:837-838`, `PortraitsPage.vue:993-994`, `ControlsSeat.vue:181` and `:273`, `SiteDock.vue:584`, `:599-611` and `:624-636`, `PagesMark.vue:46`, `HerGround.vue:27` and `correspond.ts:177`.
  - fourier's two icon swaps are `out-in` transitions (`EquationResult.vue:91`, `ConvergenceTimeline.vue:89`), as its note says. value.js's overture and picker lines read as its note gives them.
- **Record hygiene.** The register lint finds nothing in ROOT's round-7 section, `SITES.md`, `STUDY.md`, the patch's added lines or this section, and the notes carry no internal ids.

## Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** None is allowed here.
- **A CPU throttle in WebKit.** Playwright's WebKit has none.
- **The consumers' own pages.** F1's and F2's lines were read from source, and their figures fitted engine-free from each tree's tokens.
- **The exits, the squeeze, the steady rates and the folded-seat cells.** This round changes none of that code. Round 6's critic read them on round 6's patch, and the patch differs from it only in the seven files above.
- **The whole unit suite.**
- **The stack in the landing order with all three lanes** (minor 4).

## Files

- `tools/critique8/batch.sh <engine>`: one guarded call per engine on `trees/c9-base`, `c9-cure` and `c9-ship`: round 7's probe, this critic's, and the earlier rounds' dock cells under load (round 2's `cpu` and `long`, the round-3 critic's `stale` and `mid`, the round-4 critic's `quarter`).
- `tools/critique8/probe.mjs`: `ghostcpu`, `ghostlong`, `ghostzero`, `turncpu` and `vtcpu`. One browser per run, a context per tree and cell, closed in `finally`; the throttle cells run in Chromium only.
- `tools/critique8/sites.py <repo> <ref>`: every line at a site's ref that names a glass spring curve, through glass's aliases and the site's own. `tools/critique8/clocks.py <glass-tree> <repo> <ref>`: every reader of glass's aliases of a spring clock at a site's ref. `tools/critique8/aliases.py <tree>`: glass's own lines, through aliases of any depth.
- `tools/critique8/fit_daraksha.py <base> <cure>` and `curves.py <base> <cure> <row> <ms>...`: the engine-free fits above.
- `tools/critique8/stack.sh`: round 7's stack check on `trees/c9-base` and `trees/c9-rel`. `tools/critique8/tables.py <engine>`: the dock tables from a run (the round-6 critic's, on my trees).
- `tools/critique8/readings/`: each engine's runs and logs, `sites-*.txt`, `clocks-*.txt`, `aliases-*.txt`, `sweep-*.txt`, `fit-daraksha.md`, `curves-*.md`, `stack.txt`, `lane-hashes.txt`, `units.txt`, `units-fence-on-base.txt`, `typecheck-ship.txt`, `build.txt`, the apply logs and `c9-r6-to-r7.diff`.
- `trees/c9-r6` was removed once its diff was taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/c9-base`, `c9-cure`, `c9-ship` and `c9-rel` (17 to 18 MB each) are still on disk: this session's permission check refused their removal, so they are left for the owner or a later seat to delete. Each holds only a `node_modules` link into the main checkout. Round 7's `trees/r7-*` are there too, as ROOT says.

**To rerun:** make the trees as above, run `tools/round3/build-all.sh c9-base c9-cure c9-ship` under `guarded`, then `guarded --timeout 60 -- bash tools/critique8/batch.sh chromium` and `guarded --exclusive webkit --timeout 85 -- bash tools/critique8/batch.sh webkit`. For the stack, `RELTREE=$PWD/trees/c9-rel CUREREL=$PWD/cure-release-11.1.2.patch bash tools/critique8/stack.sh cure-11.1.2.patch`.

# Second challenge, round 8

Written 2026-12-01 by a critic seat (claude-opus-5-5). It judges round 8: `cure-11.1.2.patch` (sha256 `89d20ea8…`), its release variant `cure-release-11.1.2.patch` (`b4e78f6f…`), `ROOT.md`'s section "Second challenge, round 8" and the pointers it put into the earlier sections, and the round-8 text of `SITES.md` and `STUDY.md`. It reads them against the round-7 critic (F1 and F2, which blocked; minors 1 to 6) and the orchestrator's ruling on item 6, as round 7 quotes it. The owner's laws apply throughout: nothing changes instantly, no masking fallback, cure at the root.

**Read.**

- The patch. Against round 7's (`tools/round7/cure-r7.patch`, `ed2e5cf3…`) it changes two files, `styles/scroll-choreography.css` and `styles/tokens/scroll-tokens.css` (`tools/critique9/readings/r7-to-r8-patch.diff`); the other 71 files' hunks are round 7's byte for byte, which the round-7 critic read in full. I read the two files in full around their change, with the cascade's other arms (the inline variant, the `@supports` and reduced-motion gates). The release variant adds and removes the same lines as the patch in all 73 files (`r7-to-r8-release.diff`).
- `ROOT.md`'s round-7 and round-8 sections and the pointers into them; `SITES.md`'s keyframes and daraksha notes in full, atlas's from its seventh-round block on, and the other notes' changed passages (`tools/round8/readings/notes2.diff`); `STUDY.md`'s item 4 and its keyframes and daraksha entries; this file's rounds 6 and 7; the first challenge's verdict and the fold's head.
- `tools/round8/`: `sweep.py`, `fold_trade.py`, `fit.py`, `probe.mjs`, `tables.py`, `stack.sh`, `units.sh`, `suite.sh`, and the readings.
- release/11.1.2 in `~/Programming/.glass-release-1112`, read only, its log first: still 697e7b750 (29 November, 20:59), as ROOT names it.
- Consumers, read only with `git show` and `git grep`, each ref checked against `git ls-remote` at 11:40: fourier-analysis 8fa4188, value.js b447e4304, keyframes.js 67654b86, daraksha b32d598 and gaggle-site 648b2b05, each as ROOT's table gives it. `git ls-remote hassos` times out (`homeassistant.local` does not resolve), as ROOT says; the remote-tracking `hassos/master` is 55eeb0351, its reflog's last entry the push of 29 November at 22:16, and `git diff 57467e924 55eeb0351 -- frontend` is empty. atlas's live line, `.u-build/lv-atlas` (`u/lv-atlas`), is 13f7c6e, its reflog's last entry the fast-forward of 30 November at 08:18. (atlas's `u/n30-atlas` stands 40 commits past it, at 10:59 today; it is not the live line.)
- The lanes' patches, hashed before and after each of my two stack checks (`readings/lane-hashes.txt`): repin-leave's `481f0d74…` and `2da5a406…`, phone-scroll's `6bc97806…`, overflow's `32e67d9e…` and colour-mix's `bbcb2460…`, the same as ROOT's.

**My trees.**

- `trees/c10-base` holds `git archive v11.1.1 -- . ':(exclude)docs'`.
- `trees/c10-cure` is a copy with this patch: `git apply --check` clean with git held to the copy (`GIT_CEILING_DIRECTORIES`), and `patch -p1 -E --verbose` with no fuzz and no offset (`readings/c10-cure-apply.log`).
- `trees/c10-rel` is `git archive` of the release head, and `trees/c10-ship` a copy of it with phone-scroll's `cure.patch` and then `cure-release-11.1.2.patch`, each checked the same way and applied with offsets only, no fuzz (`c10-ship-ps.log`, `c10-ship-cure.log`).
- `node_modules` is a symlink to the main checkout, never installed into. `tools/critique9/trees.sh` makes all four.
- The three page trees were built with `tools/round3/build-all.sh c10-base c10-cure c10-ship` under `guarded` (`readings/build.txt`).
- Every browser run went through `guarded`, one call per engine (`tools/critique9/batch.sh`), WebKit under `--exclusive webkit`, which waited about four and a half minutes for the shared lock. Each run used one browser and a context per tree or cell, and closed both in `finally`. Chromium is Playwright's headless shell with `--use-angle=metal --enable-gpu-rasterization`; WebKit is Playwright's build, which is not Safari.
- The load average was 13 to 35 through the runs. Free disk was 45 to 46 GB, and the zone log read about 2.3 million elements, far below the guard's 16 million.

## The verdict

Holds after fixes, and nothing blocks. F1 and F2 are cured as the round-7 critic asked. daraksha's note names its twelve lines with the factor, both cures, their costs and the figures, and keyframes' names its ten with both lengths and a cure that is sound as written. The patch's one change, the cascade's column stagger, reads as ROOT says in both engines, on the patch and on the shipping stack. Both variants apply as ROOT says, and the landing order waits only on repin-leave's own patch. The dock's first frames under load read within the notes' rule in both engines. atlas's moved live line and Home Assistant's moved master are read again correctly.

Six minor items follow. Four are note text and figures that want folding before the notes go out: one stated cost is wrong for the shorter lines (1), one frame rate is missing (2), one site writes a glass spring's name with a curve of its own (3), and one measured range is narrower than a run under heavier load reads (4). The other two are the block heads' internal terms (5) and the untracked files (6). None changes what the patch does, and the patch can land as it stands.

## What checks out

The readings are in `tools/critique9/readings/`.

- **F1, daraksha.** Every line the note names reads at b32d598 as the note gives it: `src/styles.css:50-52` (382 ms, its exit at 0.6, `--page-ease: var(--route-world-spring)`), `src/App.vue:68-69`, `:78-79` and `:99` with the comment at `:94-96`, `src/styles.css:236` and `:240`, `src/pages/ScripturePage.vue:1692` and `:1729`, `src/scripture/PhraseTray.vue:272`, `src/scripture/reader.css:526`, `:547` and `:552`, `src/shell/lateral.ts:29`, `src/scripture/turn.ts:191`, `src/pages/PortraitsPage.vue:188`, `src/styles/phi.css:31`, `src/shell/pageTransition.ts:83` and `src/shell/Gloss.vue:185-186`. The round-7 critic's `fit_daraksha.py` on my trees reproduces `tools/round8/readings/fit-daraksha.md` byte for byte, so the note's figures (0.12 to 0.15 at the page clock, 0.20 to 0.25 at the exit clock, 0.25 to 0.31 in the waves, 0.126 off as they stand, `--ease-out` 0.135, the own clock 0.21 to 0.56 off, daraksha's bezier 0.246) hold. The note says the call is daraksha's and why; the ruling asks no more of a site's note. ROOT's and STUDY's struck claims carry their pointers.
- **F2, keyframes.** The ten lines read at 67654b86 as the note gives them, with the lengths in its table (0.4, 0.6, 0.75, 0.25, 0.45, 0.7 and 0.3 of the clock; the fold's keyframes at 25 %, 65 %, 30 % and 70 %). `fold_trade.py` on my trees reproduces `fold-trade.md` byte for byte. The cure the note asks for is sound as written: every pseudo-element these lines style is named only under `:root:active-view-transition-type(kf-page)` (the docks' and seats' names, `ChromeDock.vue:727-742`, `TransportDock.vue:441-455`; the page parts', `page-swap.css:26-56`; the die's, `CubeTarget.css:60-63`), the same rule that would set `--kf-swap-clock`, so the property is set wherever it is read and no line falls back to an undefined clock. Every other `--vt-duration` and `--vt-ease` reader at that ref is a glide on the dock spring on its own clock, or a comment (`git grep` over `demo/` and `src/`). Glass's `.gl-list-item` only-child slide inherits the group's pair, so the die's lone arrival plays the dock spring on its own clock and needs nothing, as the note says.
- **The sweep.** `tools/round8/sweep.py` on `c10-cure` reproduces round 8's output for all seven sites, line for line (`readings/sweep-*.txt`). A looser pass of my own (`tools/critique9/wide.sh`: any line naming a spring, a route, entrance or reveal register, the liquid press, the field control, the dock's resize and press, the tab indicator, the view-transition pair or glass's script clocks, printed where the sweep printed nothing; `readings/wide-*.txt`), which I read in full for daraksha, finds there daraksha's own springs (`src/motion/springs.ts`, solved by keyframes.js from glass's preset rows, which 11.1.2 leaves as they are), their readers, and one name built at run time (minor 3). At every site I also searched for glass's spring names declared by the site and for names built at run time (`--spring-${…}`, `--${…}`): apart from Home Assistant's theme bridge (`frontend/src/styles/motion/tokens.css`), which its note covers, and daraksha's, there are two, keyframes' `useStageSlide.ts:206-210` and atlas's `motion/springClock.ts:65`, each a spring read with its own clock. Every line the sweep marks as off its own clock is named in its site's note, directly or through the alias the note names (atlas's ten `--transition-control` readers; value.js's FLIP, `demo/shell/flipRegions.ts:47`, and its overture delay, `overture.css:25`).
- **atlas at 13f7c6e.** I read the cited lines again: `charts/legend/VizTextOverlay.vue:248-249` and `charts/scene/ChapterStage.vue:347-348` (the bloom clock on `--ease-standard`), `platform/chrome/dock/Dock.vue:366`, `:380`, `:389` and `:518`, `Dock.css:314` and `:360`, `motion/rule.ts:63-64`, `editorial/DashboardHero.vue:247-249`, `editorial/CrownFigure.vue:114-117`, `charts/frame/VizPlate.css:65-66`, `:88` and `:94`, `charts/geo/GeoChoropleth.css:22-23`, `charts/composables/useEChart.ts:299-303` and `design/tokens/motion.css:58`. Each reads as the note gives it.
- **The cascade's columns.** ROOT's claim reproduces on my trees in both engines (`tools/round8/probe.mjs`, `readings/columns-*.json`; `tools/round8/tables.py` prints them):

  | column | v11.1.1: half, 0.9, 0.995 of its build at (entry) | this patch and the stack |
  | --- | --- | --- |
  | 0 | 0.064, 0.231, 0.450 | 0.064, 0.231, 0.450 |
  | 3 | 0.103, 0.320, 0.620 | 0.103, 0.320, 0.629 |
  | 6 | 0.142, 0.421, 0.800 | 0.142, 0.420, 0.809 |

  Every column 0 to 6 reaches half and 0.9 within one 1 % step of v11.1.1's, its largest change between two 1 % steps is v11.1.1's (0.034 to 0.051), and its largest gap from v11.1.1's opacity at the same scroll is 0.005. The three runs a tree agree to the fourth place, and Chromium and WebKit read the same (`readings/columns-tables.md`). The page reads the stagger 6 % and the range 45 % on v11.1.1, and 7.6 % and 57 % on the patch and the stack.

  The fallbacks (`57%`, `7.6%`) equal the tokens, no test pins either value (`git grep` over `tests/`, `tests-visual/`), and no site takes the cascade at all (Home Assistant sets only its rise, `frontend/src/styles/scale.css:90`). Column 6's range end, 102.6 % of the entry, lies past the entry's end; both engines run it, and its build is seen to land at 81 % as on v11.1.1.
- **Glass's four lines** (round 7's probe on my trees, `readings/round7-*.json`, `tools/critique9/tables_r7.py`):

  | cell | engine | v11.1.1 | this patch | the stack |
  | --- | --- | --- | --- | --- |
  | `ghost`: within 16.7 ms; 0.9 at; leaves after its fade begins, showing | Chromium | 0.21 to 0.22; 100 to 101 ms; 125 to 126 ms, 0.024 to 0.028 | 0.20 to 0.22; 99 to 100; 282 to 288, 0 | 0.22; 99 to 101; 283 to 287, 0 |
  | | WebKit | 0.21 to 0.22; 99 to 101; 132 to 135, 0.025 to 0.030 | 0.19 to 0.22; 100 to 102; 283 to 284, 0 | 0.19 to 0.22; 99 to 101; 282 to 285, 0 |
  | `vt`: within 16.7 ms; 0.9 at | Chromium | 0.12; 208 to 209 | 0.13; 191 to 192 | 0.13; 191 to 192 |
  | | WebKit | 0.12; 216 to 217 | 0.13; 199 to 200 | 0.13; 200 to 201 |
  | `turn`: within 16.7 ms; 0.9 at; end | Chromium | 0.10; 241 to 242; 450 | 0.08; 313 to 317; 721 to 725 | 0.08; 300 to 317; 708 to 724 |
  | | WebKit | 0.10; 245 to 248; 462 to 464 | 0.08; 303 to 312; 703 to 712 | 0.08; 309 to 313; 710 to 712 |
  | `cascade`: half, 0.9 at (entry) | both | 0.0791, 0.2307 | 0.0789, 0.2306 | 0.0789, 0.2306 |

  The ghost's flights took 308 to 318 ms in Chromium and 315 to 334 in WebKit on every tree. No step over 0.4 in any cell.

- **The four lines under load** (the round-7 critic's probe, `readings/load-*.json`): under Chromium's 4x throttle, the ghost left 291 to 296 ms after its fade began with nothing showing (v11.1.1: 132 to 134 ms, 0.025 showing), and in one of three drops the lift's legs ended 0.6 ms into the fade, so the removal's wait for the plate's own opacity still does work. With no flight it left on its opacity's end in both engines (Chromium 291 to 293 ms, WebKit 299 to 300), where v11.1.1 retired it on a child's scale (Chromium) or the backdrop (WebKit) with 0.026 to 0.028 showing. An 80 ms task in the fade's second frame steps it 0.78 to 0.79 in Chromium and 0.65 to 0.66 in WebKit on both trees alike. Under the throttle the `.gl-list-item` default reaches 0.9 at 192 ms (v11.1.1: 216 to 218) and the flat push at 300 to 317 ms (258).
- **The dock's first frames under load** (round 2's `cpu` and `long`, the round-4 critic's `quarter`, on v11.1.1 and this patch; `readings/tables-*.md`; v11.1.1 in brackets):

  | cell: the largest face step in one frame | Chromium | WebKit |
  | --- | --- | --- |
  | `cpu` (Chromium's 4x throttle; WebKit as the machine was) | opens 0.24 to 0.38, closes 0.14 to 0.29 (0.28 to 0.88, 0.63 to 0.88) | 0.24 to 0.26 (0.28 to 0.37) |
  | an 80 ms task in the arming task | 0.29 to 0.33 (0.88 to 1) | 0.29 (0.23 to 0.35) |
  | an 80 ms task in the morph's second frame | 0.29 to 0.41 (0.74 to 1) | opens 0.45 to 0.48, closes 0.41 to 0.44 (0.65 to 1) |
  | `quarter`, the task in the arming task | 0.29 at every placement (0.15 to 0.21) | 0.29 to 0.42 (0.31 to 0.47) |
  | `quarter`, the task in the first frame | 0.29 to 0.34 (0.88) | 0.31 (0.88) |

  Every step over 0.4 on the patch is the notes' kind. Chromium's one (0.405) and WebKit's six in the second-frame cell are each read in frame 4, after the task's frame (75 ms in Chromium, 88 to 91 ms in WebKit), and WebKit's `quarter` step (0.419) crosses 28 ms between the close's first two frames, 20 ms after a slow open. Each is within the notes' ranges for an 80 ms task, 0.29 to 0.46 in Chromium and 0.29 to 0.49 in WebKit. The throttle's row is not, which is minor 4.

- **The stack** (`tools/critique9/stack.sh`, round 8's check on my trees, `readings/stack.txt`) reads as ROOT says. On v11.1.1 the patch applies alone and before and after each lane's patch, in each chain, 0 fuzz and 0 failures over `patch`'s whole output. Over the head the release variant does the same alone, before and after phone-scroll's `cure.patch`, and before and after repin-leave's release variant. In the landing order, repin-leave's release variant fails six hunks in four files after phone-scroll's (`dialog/DialogContent.vue` 1, `popover/Popover.vue` 1, `popover/PopoverContent.vue` 2, `sheet/SheetContent.vue` 2), and with those set aside this variant applies after it with offsets only. The negative control fails `git apply --check` and applies with fuzz 1. The same check run first without `CUREREL` (`readings/stack-no-variant.txt`) shows why the variant is needed: the v11.1.1 patch over the head fails `button/styles.css` and `slider/styles.css`, as round 7 found.
- **Round 7's minor 4, corrected.** ROOT is right and the round-7 critic was wrong: this patch shares `popover/PopoverContent.vue` and `composables/motion/spring/exitClock.ts` with phone-scroll's `cure.patch`, whose headers are `---`/`+++` with no `diff --git` line, so a count by `diff --git` finds none. It shares `popover/PopoverContent.vue` and `styles/glass/reveal.css` with repin-leave's two.
- **Units and types** (`readings/units-cure.txt`, `units-ship.txt`, one guarded light run a file): `spring-authority` (15), `route-motion` (22), `glass-subtlety` (36), the frame-cap file (12), the sortable list's battery (30) and `useViewTransition` (13) pass on `c10-cure` and `c10-ship`, and phone-scroll's `exit-clock` (2) on `c10-ship`. `drive-tokens.test.ts` fails on both for the `docs/` file an archive leaves out. `vue-tsc --noEmit -p tsconfig.src.json` exits 0 on both. Round 8's whole-suite readings say what ROOT says: the same 13 files fail on all three trees.
- **The other minors.** Round 7's minor 1 (all seven `gl-list-item` lines named, each scoped to `kf-page`), minor 2 (the stagger grows by the range's factor; the stale `calc(45% …)` reads 57 %), minor 3 (no short line; the id went with the reflow) and minor 5 (daraksha's route cut) are taken as asked.
- **Record hygiene.** The register lint finds nothing in ROOT's round-8 section, `SITES.md`, `STUDY.md`, the patch's added lines or this section. The patch's two changed comments carry no ids.

## Minor

1. **"Nearly double each length."** daraksha's note says the world spring's own clock "would nearly double each length, to 0.72 s", and STUDY's daraksha entry says the same. That holds for the 382 ms lines (1.9 times). The exit lines (229 ms) would grow 3.1 times, the folio's fade (191 ms) 3.8 times and the waves (180 ms) 4 times. The gaps the note gives beside it (0.21 to 0.56 off) are right. "would take each line to 0.72 s, 1.9 to 4 times its length" says it.
2. **A frame at 30 Hz.** The note gives each length's largest move within 16.7 ms and says none reaches 0.4 there, which holds. Across one 33 ms frame (engine-free, `tools/critique9/steps33.py`, `readings/steps33.md`):

   | length | v11.1.1 | 11.1.2 as it stands | `--ease-out` at the length |
   | --- | --- | --- | --- |
   | 382 ms | 0.235 | 0.293 | 0.273 |
   | 229 ms | 0.380 | 0.466 | 0.401 |
   | 191 ms | 0.447 | 0.543 | 0.456 |
   | 180 ms | 0.471 | 0.570 | 0.474 |

   The exit lines, the leaving page's fade and slide and `dk-page-out`, cross 0.4 at 30 Hz at 11.1.2 where they did not on 11.1.1, and the bezier keeps them at 0.40. The shorter lines crossed it already. Where these run on the compositor a busy main thread does not lengthen their frames, so this bites only a page or a screen painting at 30 Hz. daraksha weighs its steps (`App.vue:94-96`), so the 33 ms row belongs beside the 16.7 ms one in its note.
3. **daraksha's `--spring-present`.** daraksha writes its own springs as custom properties named `--spring-${name}` (`src/motion/springs.ts:95-101`), on `:root` through `virtual:springs.css` (`vite.config.ts:36-45`, imported after glass's styles at `src/main.ts:10`) and inline on the root from the scripture page (`src/pages/ScripturePage.vue:1382`). One of its names, `present`, is glass's present row, so on daraksha `--spring-present` is daraksha's curve, about 225 ms long, while glass's `--spring-present-duration` goes from 0.20 s to 0.33 s at 11.1.2. Every glass line that plays the present spring on its own clock therefore plays daraksha's curve 1.65 times slower than it does today. Of the glass surfaces daraksha uses, none moves on that row: the menu's present legs carry no change (its open state moves only its clip, on the bloom spring, `reveal.css:301-313`), and daraksha takes no Slider loupe, disclosure, pane swap or `animate-fade-in`. So nothing it shows changes now, but the note's "A transition that rides a spring on its own clock moves as it did until the end" does not hold on daraksha for that row, and a sentence would tell it (a name of its own for that spring, or its own clock with it). The round-8 sweep reads literal names, so it cannot see a name built at run time.
4. **The 4x throttle's figure.** The notes give 0.13 to 0.27 for the largest face step in one frame under Chromium's 4x throttle. My run read 0.14 to 0.38 on this patch (0.28 to 0.88 on v11.1.1), its throttled frames up to 58 ms at a load near 30, and `quarter`'s first-frame placement 0.29 to 0.34 where the notes give 0.29 to 0.33. Each is under 0.4 and each is the same 33 ms cap at work; round 7 widened the 80 ms task's range to the union of the runs, and these want the same.
5. **"Second round", "third round", "seventh round."** The notes' block heads name the record's challenge rounds, which mean nothing to a site, and two of them share 29 November. A date and a time of day, or one block a date, says the same without the record's terms.
6. **Untracked and on disk.** Round 8's later files (`tools/round8/suite.sh`, `notes2.py`, `root.py`, `root-section.md`, the readings of 1 December) and this critic's `tools/critique9/` are untracked; the next checkpoint takes them. The earlier seats' 27 trees and bare indexes under `trees/` (`c9-*`, `r7-*`, `r8-*`, 392 MB) are still on disk, with three of mine (below), which matters only while free disk sits near the guard's 40 GB browser floor.

## Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** None is allowed here; minor 2's figures are engine-free.
- **A CPU throttle in WebKit.** Playwright's WebKit has none.
- **The consumers' own pages.** F1's and F2's lines were read from source and fitted engine-free from each tree's tokens, as round 8 fitted them.
- **The exits, the squeeze, the steady rates and the folded-seat cells.** This round changes none of that code; the patch differs from round 7's only in the cascade's two files.
- **The whole unit suite.** Round 8's readings were read; my runs cover the files the frame clock, the four lines and the stack touch.
- **The landing order with all three lanes.** It waits on repin-leave's patch cut over phone-scroll's, as ROOT says.

## Files

- `tools/critique9/trees.sh`: this critic's trees and their apply logs. `tools/critique9/stack.sh`: round 8's stack check on them (`readings/stack.txt`, `stack-no-variant.txt`, `stack-force-repin-leave-rel.log`, `lane-hashes.txt`).
- `tools/critique9/batch.sh <engine>`: one guarded call per engine on `trees/c10-base`, `c10-cure` and `c10-ship`: round 8's column probe, round 7's probe, the round-7 critic's load cells, round 2's `cpu` and `long`, and the round-4 critic's `quarter`. `tools/critique9/tables.py <engine>` and `tables_r7.py <engine>` print the dock tables and round 7's cells from those runs.
- `tools/critique9/wide.sh <repo> <ref> <sweep.txt>`: the looser pass beside round 8's sweep (`readings/wide-*.txt`; keyframes' with its `bench/` files left out). `tools/critique9/steps33.py <base> <cure>`: minor 2's figures. `tools/critique9/units.sh <tree> <out>`: the unit files and the typecheck.
- `tools/critique9/readings/`: the runs and their logs, `columns-*.json`, `round7-*.json`, `load-*.json`, `round2-*.json`, `critic5-*.json`, `tables-*.md`, `columns-tables.md`, `round7-tables.md`, `sweep-*.txt`, `wide-*.txt`, `fit-daraksha.md`, `fit-columns.md`, `fold-trade.md`, `steps33.md`, `units-*.txt`, `build.txt`, the apply logs, `release-head.txt`, `patch-hashes.txt` and the two `r7-to-r8-*.diff`.
- `trees/c10-rel` (16 MB) was removed after the stack check and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/c10-base`, `c10-cure` and `c10-ship` (18 MB each) are still on disk: this session's permission check refused their removal once their readings were taken, so they are left for the owner or a later seat to delete. Each holds its archive, its page build and a `node_modules` link into the main checkout, with nothing installed.

**To rerun:** `bash tools/critique9/trees.sh`, then `tools/round3/build-all.sh c10-base c10-cure c10-ship` under `guarded`, then `guarded --timeout 40 -- bash tools/critique9/batch.sh chromium` and `guarded --exclusive webkit --timeout 60 -- bash tools/critique9/batch.sh webkit`. For the stack, `CUREREL=$PWD/cure-release-11.1.2.patch bash tools/critique9/stack.sh cure-11.1.2.patch` with `trees/c10-rel` in place.
