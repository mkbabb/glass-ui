# Dock and rail: root

Round 2 (build), 2026-12-02, Opus 5.5 (`claude-opus-5-5`). It answers the critic's round 1 (`critique.md`). Round 1's record, patches and ports are kept under `r1/` (`r1/cure.patch` is `f654aed3…`).

**Base.** The cure tree and the browser witness are built on an archive of `release/11.2.0` at `2ffa97b9e` (11.2.0-rc.2), docs/ left out, made its own git root (`trees/r2-base`). Dock-frames is in it: the landed commit `0f76cef5b` and dock-frames' `cure-release-11.1.2.patch` have the same patch-id. The phone lane's `landing-1112.patch` reverse-applies on it, so it is in it too (`readings/r2/stack.txt`).

During the round `release/11.2.0` moved to `d515ec44b`: rc.3's version commit `e595e20db`, then its bundle-ratchet rebind. It was not tagged when this was written. On an archive of that head (`trees/r3-base`), and with the cure on it (`trees/r3-cure`):

- every patch applies (`readings/r2/stack-rc3.txt`);
- the src type-check is clean;
- the whole unit suite fails where rc.2's base fails, and in three tests that timed out under load and pass alone;
- the token generator writes nothing.

Between rc.2 and rc.3, the browser witness reads three things that changed. None of them changes what the witness sees:

- `dock/styles/run.css`: the plain run's rules, which the default scroll run does not match;
- `dock/README.md`;
- the hover intent (`useDockState.ts`, `GlassDock.vue`, `constants.ts`): the witness opens and closes its docks with `expand()` and `collapse()`, not hover.

So the readings on rc.2 stand for rc.3.

**Cure tree.** `trees/r2-cure` holds the base, then round 1's cure, then round 2's commits. `cure.patch` and `rows/*.patch` are its diff against the base, split by file (`tools/r2/cut.sh`). Every file is in exactly one row.

**Witness.** `tools/r2/slim` is round 1's slim page, built from each tree's own source. Its rail mount takes three parameters:

- `run=group` puts the five seats in a `display: contents` group, as round 1 did;
- `run=direct` makes them the run's own children, the library's default;
- `bg=1` puts a striped page behind the docks, for the pixel reading.

`tools/r2/probe.mjs` reads every animation frame. It runs one browser per run and a context per tree and cell, and closes all of them in `finally`. `analyze-rim.mjs`, `analyze-rail.mjs` and `analyze-pix.mjs` turn the frames into the figures below; `table-rail.py` prints the rail's tables.

The page is 1440 × 900 at device scale 2, light. The engines:

- Chromium: Playwright's headless shell 149.0.7827.55 with `--use-angle=metal`. Its frames came about every 8 ms (the median, 7.6 to 8.3 ms).
- WebKit: Playwright's WebKit 26.5, through `guarded --exclusive webkit`. Its frames came every 16 ms at the median.

The machine's load ran at 27 to 69 through the round. On a loaded machine a long frame carries more of any motion, so the rail tables give each cell's longest frame, and the rim tables say where load reached them.

The trees:

- `r2-base`: rc.2;
- `r2-r1`: round 1's cure on rc.2;
- `r2-cure`: this round's cure;
- `r2-turns`: a reading-only build, not a patch. It is the cure with the plate's two fades put in turn, built for the owner's choice (GM-12).

## The critic's round 1, item by item

| item | what round 2 did |
| --- | --- |
| B1 | **Cured.** The rim no longer sorts changes by time. A change bigger than a frame's scroll glides on a transition of a registered lag. A later change either leaves that glide running (a scroll step) or restarts it from where the ring stands (a jump), so nothing cuts the ring. RED on round 1 and GREEN on the cure in both engines (GM-5). |
| B2 | **Not cured; put to the owner** with a pixel reading of the overlap in both engines, and with the in-turn schedule the critic offered built and read beside it (GM-12, "The overlap"). |
| B3 | **Read and cured.** On a run of direct-child seats, a seat change under Reduce Motion exchanged the open seat's width in one frame on the base, in both engines; round 1 left that rule as it was. The exchange now eases over the reduced fade's 140 ms on `--exit-curve`, which M-2's ruling allows for a size (GM-12). |
| S1 | The base is restated above. Dock-frames is in it, so nothing here stacks on its patch any more. |
| S2 | The copies go after the plate. In 151 frames with copies (Chromium), the first `.dock-plate` in the root is always the plate. |
| S3 | The leaving copy keeps the plate's painted background, border colour and backdrop filter as inline styles, so a host rule keyed on the new posture's class does not restyle it. Not read on such a rule: the witness page has none. |
| S4 | For the owner (GM-8). |
| S5 | The root README's tokens line names the arrival clocks. docs/ is outside this lane's tree: `docs/design/tunable-anim.md`'s clock table and `docs/canon/motion-system.md` are for the landing seat to write. SITES asks atlas to move only the gate. |
| S6 | SITES is narrowed. `DockCrossfade` still swaps at once under Reduce Motion (value.js, daraksha). The figures are given per engine and frame rate. Home Assistant is added. |
| S7 | Refused again (below, "Trees"). |

## The rows

| row | cause | cure | base | cure |
| --- | --- | --- | --- | --- |
| GM-5 | Every change to the rim's value starts a fresh clip-path glide on the dock spring (0.43 s), so a scroll that changes it every frame restarts the glide every frame. | A scroll is drawn in its frame. A change larger than a frame's scroll is held where the ring stood by a lag, which runs to 0 on the dock spring (on the control clock under Reduce Motion). A change during a glide leaves the lag running or restarts it from where it stands. | Trails by 2.85 % of its sweep and runs on 155 ms (Chromium); 3.10 % and 214 ms (WebKit). Under Reduce Motion a jump cuts. | 0 behind, 0 ms run-on. A jump glides in both modes. A write 16 or 50 ms after a jump moves the ring by its own size. |
| GM-12 | Under Reduce Motion the dock spring snaps the morph in one frame: the plate, the root's shadow, the leaving face's box and the open seat's width all change in that frame. | No morph under Reduce Motion. Two copies of the plate cross-fade between the two painted boxes, the leaving face is held where it painted, the seat's paint fades, and the open seat's width eases on the reduced clock. | One frame carries the whole plate change, the whole seat change and, on a direct run, the whole width exchange. A leaving face moves up to 341 px while it shows. | No frame carries more than 0.123 of any change in Chromium; WebKit below. No face moves while it shows. |
| GM-4b | The clocks the tokens publish run to 0.1 % of the end, so a page that waits on a motion waits out its last 1 %. | `--spring-<name>-arrival-duration`, the time to within 1 %, generated beside the other clocks, and named in the README. | none | six tokens, each 0.5 to 9 ms past the sampled curve's last time outside 1 % |
| GM-8 | The dock trigger shrinks to 0.96 on a press, and the list placed against it moves with the shrink. | The trigger family does not scale on a press; a press darkens it. | The list moves up to 2 px with the press (Chromium); 1 px in WebKit (the DropdownMenu). | The list does not move. |

G-HF-CAR-1 is a reading, at the end.

## GM-5: the rim draws the scroll in its frame, and a jump never cuts

**Cause.** `scroll-progress-rim/styles.css` puts `transition: clip-path var(--spring-dock-duration) var(--spring-dock)` on the inset fill and on the border stroke. A page that ties the rim to its scroll gives it a new value on every scroll frame, and each one restarts a 0.43 s glide from wherever the ring stands. So the ring is always behind the page while it moves, and keeps moving after the page has stopped.

**Round 1's cure and why it cut.** Round 1 drew a value that changed within 100 ms of the last one with no transition (`data-follow`). The critic's B1 stands: a change within 100 ms of a jump set `transition: none`, which cancels the jump's running glide (CSS Transitions §3), so the ring cut to the value. The readings below show it on round 1.

**Cure.** Two changes.

First, the clip has no transition. Each clip's cut is `100% − fill − lag`, where `--scroll-progress-rim-lag` is a registered `<number>` (`@property`) in % of the sweep. The root carries `transition: --scroll-progress-rim-lag var(--spring-dock-duration) var(--spring-dock)`.

Second, `ScrollProgressRim.vue` sorts each change by its size, not its time. A change glides when it is larger than one frame's scroll. A frame's scroll is at most 2 % of the sweep, or twice the step drawn within the last 100 ms, so a page painting at 30 Hz still counts as a scroll. A step that glided sets no such size.

For a change that glides, the rim:

1. reads where a running glide stands (the computed lag);
2. sets the lag to that value plus the change, with `transition: none !important` inline, so the ring is held exactly where it stood;
3. reads style;
4. drops the inline transition and sets the lag to 0, so it runs on the root's transition.

What a change during a glide does:

- A scroll step leaves the lag running, so the ring moves by the step on top of the glide.
- A second jump restarts the glide from where it stands, so the ring does not move in that frame.

Either way the ring never cuts.

Under Reduce Motion the root's transition is `--scroll-progress-rim-lag var(--duration-control) var(--exit-curve) !important`. That is 120 ms on the even curve glass's reduced fades take. `!important` is needed because the reduced-motion fallback is a later layer that zeroes every unmarked transition.

The first build of this round ran the glide as an additive WAAPI animation (`composite: "add"`). WebKit drew a new animation a frame late on an element with none running, so the jump showed for one frame (readings below). `tools/r2/cap2.mjs` reads it on a bare page: in WebKit the first jump on an element is drawn whole, whether or not the start time is set or style is read, and later jumps glide. `cap3.mjs` reads the held transition the cure uses: no frame draws the jump in either engine, and a jump 50 ms into a glide continues from where the ring stands. The cure is the held transition.

**Readings, `rim` cell.** Twelve wheel notches of 100 px, 50 ms apart, from the top of the page. Then, after a second at rest, a jump to 80 % of the page with `scrollTo({ behavior: "instant" })`.

- "Behind" is the largest gap between the value the rim was given (`aria-valuenow`) and the fraction its clip draws, in % of the sweep. It is measured from the first notch to the page's last scroll frame.
- "Runs on" is the time from the page's last scroll frame to the ring's last moving frame (a step over 0.05 % of the sweep).

The border stroke and the inset fill read the same in every cell.

| Chromium (`chromium-rim.json`; the cure re-read in `chromium-rim2.json`) | behind | runs on | jump: frames to within 1 % | jump: most of it in one frame |
| --- | --- | --- | --- | --- |
| base, motion allowed | 2.848 % | 155 ms | 32 | 0.070 |
| round 1, motion allowed | 1.235 % | 0 | 33 | 0.077 |
| cure, motion allowed | 0 | 0 | 31 | 0.074 |
| base, Reduce Motion | 0 | 0 | 2 | 1.00 (a cut) |
| round 1, Reduce Motion | 1.235 % | 0 | 17 | 0.094 |
| cure, Reduce Motion | 0 | 0 | 16 | 0.091 |

| WebKit (`webkit-rim.json`; the cure in `webkit-rim2.json`) | behind | runs on | jump: frames to within 1 % | jump: most of it in one frame |
| --- | --- | --- | --- | --- |
| base, motion allowed | 3.104 % | 214 ms | 16 | 0.141 |
| round 1, motion allowed | 1.235 % | 0 | 15 | 0.155 |
| this round's additive build, motion allowed | 0 | 0 | 2 | **1.00** (the jump drawn for a frame, then the glide from the old value) |
| cure, motion allowed | 0 | 0 | 17 | 0.149 |
| base, Reduce Motion | 0 | 0 | 2 | 1.00 (a cut) |
| round 1, Reduce Motion | 1.235 % | 0 | 8 | 0.202 |
| this round's additive build, Reduce Motion | 0 | 0 | 9 | 0.178 |
| cure, Reduce Motion | 0 | 0 | 10 | 0.180 |

Round 1's 1.235 % is the stream's first notch: it came after a pause, so it glided, and the next notch landed it. In WebKit the frames came every 15 to 16 ms at the median, the longest 20 to 24 ms.

**Readings, `rimx` cell: the critic's cases.**

- `j16`: a jump to 80 % in one animation frame, then a 40 px write in the first frame at least 16 ms later. This is a route that resets its scroll and measures its page a frame later.
- `j50`: the same, 50 ms later.
- `jw`: a jump to 50 %, then twelve wheel notches from 110 ms in, inside the jump's glide.

The figure is the largest share of the jump one frame carries, from the jump to the end. A cut carries most of it in one frame.

| Chromium (`chromium-rim.json`; the cure re-read in `chromium-rim2.json`) | j16 | j50 | jw |
| --- | --- | --- | --- |
| base, motion allowed | 0.076 | 0.060 | 0.070 (and trails the notches by 3.2 %) |
| round 1, motion allowed | **0.964** | **0.744** | 0.150 |
| cure, motion allowed | 0.149 | 0.166 | 0.166 |
| base, Reduce Motion | 1.00 | 1.00 | 1.00 |
| round 1, Reduce Motion | **0.911** | **0.654** | 0.102 |
| cure, Reduce Motion | 0.320 | 0.281 | 0.243 |

The cure's re-read ran with the machine at load 30 to 37. Its rimx frames reached 39 to 50 ms, and each cell's largest share falls in its longest frame. On the 120 ms control clock, a 50 ms frame carries about a third of an even glide. The first build, read in calmer frames (longest 23 to 37 ms), carried at most 0.069 to 0.111 in these cells. That build had the same clock and curve; it differs only in WebKit's first frame.

| WebKit (`webkit-rim.json`; the cure in `webkit-rim2.json`) | j16 | j50 | jw |
| --- | --- | --- | --- |
| base, motion allowed | 0.156 | 0.127 | 0.147 (and trails the notches by 3.4 %) |
| round 1, motion allowed | **0.968** | **0.758** | 0.151 |
| this round's additive build, motion allowed | **1.00** | **1.00** | **1.00** |
| cure, motion allowed | 0.119 | 0.126 | 0.133 |
| base, Reduce Motion | 1.00 | 1.00 | 1.00 |
| round 1, Reduce Motion | **0.914** | **0.667** | 0.175 |
| this round's additive build, Reduce Motion | 0.151 | **1.00** | **1.00** |
| cure, Reduce Motion | 0.155 | 0.158 | 0.151 |

So B1 is RED on round 1 in both engines and GREEN on the cure in both. The additive build's WebKit cells are the frame-late first animation, which is why the cure holds the ring with a transition instead. `cap3.mjs` on its bare page (`readings/r2/webkit-cap3.txt`, `chromium-cap3.txt`) reads the same in both engines: four jumps 500 ms apart, then a jump 50 ms into a running glide. The frame each jump arrives in draws the ring where it stood, and the last lands on its value.

**Unit tests.** `ScrollProgressRim.test.ts` replaces round 1's follow test with two tests.

- "is a border-width stroke at the host radius, clipped along the axis, with no transition" checks the cut, the registered lag, that no clip transitions, the root's clock and the reduced-motion carve.
- "draws a scroll in its frame, glides a jump, and joins a change to a running glide" steps through these cases:
  - twelve notches and a 30 Hz double step write no lag;
  - a jump holds the lag at −52 (with `transition: none !important`), then sets it to 0, and leaves no inline transition;
  - a re-measure a frame later writes nothing;
  - a second jump with the glide at −30 sets −30 + 71;
  - a scroll that starts during the glide writes nothing.

`typed-track-seam.test.ts`'s "the fill transform and the rim's glide both ride --spring-dock" now names the lag's transition instead of the clip's.

| rim source under the tests (`readings/r2/rim-bite.txt`) | failing, of 45 (the rim's file and the seam file) |
| --- | --- |
| rc.2 | 3 |
| round 1 | 3 |
| this round's additive build | 1 (the glide test) |
| the cure | 0 |

**What is not run or not cured.** A phone's touch scroll and Safari are not read. A jump that lands while the page's own scroll is mid-stream is sorted by its size, so a jump smaller than twice the stream's step is drawn as a scroll step.

## GM-12: a dock never cuts under Reduce Motion

**Cause.** `useDockSpring` arms the dock spring with `respectReducedMotion: true`, which jumps the morph scalar from 0 to 1 in one frame. Under Reduce Motion the layers already cross-fade their faces in place over `--dock-fade-reduced` (0.14 s). But in the frame the posture changes:

- the plate takes its new box;
- the root's shadow redraws at that box;
- the leaving face, now placed in the new box, jumps there and fades out from it.

The selected seat's paint had no reduced fade on a seat inside a group. On a run of direct-child seats (the library's default), the seat change also exchanges the open seat's width: the current seat spans `--dock-open-pitches` (3 in a row, 2 in a column), and the seats between travel. The reduced-motion layer zeroes that width transition, so the exchange lands in one frame (B3).

**Cure.** Under Reduce Motion `useDockMorph` runs no spring. It lands the dock in its new posture at once and calls `fade()` (`dockMorphMeasure.ts`). `first()` keeps each painted box, the root's radius, shadow and `--dock-expand-t`, and, this round, the plate's computed background colour, border colour and backdrop filter.

What `fade()` does:

- **Two copies of the plate** cross-fade over `--dock-fade-reduced` on `--exit-curve`. They run as WAAPI animations, which the reduced-motion layer does not stop.
  - One copy is at the old box, in the old look and that look's frozen paint, fading out.
  - One is at the new box, in the new look, fading in.
  - Both go after the plate (S2). The copy with the larger box is drawn on top.
- **The plate and the root's shadow** stand down until the new copy has landed.
- **The face that left** is held at the box it painted while it fades.
- **A change while a fade runs** fades every copy out from the strength it shows.

In `run.css`'s reduced-motion block:

- the seat's background fade reaches every seat;
- for B3, the open seat's width (`inline-size` in a row, `block-size` in a column) eases over `--dock-fade-reduced` on `--exit-curve`, `!important` over the fallback layer.

That is a size easing on the control clock, which M-2's ruling allows. The dock README says so.

**Readings** (`chromium-rail.json`, `webkit-rail.json`). Under `reducedMotion: "reduce"`: open, a seat change (first seat to third) and close, on a vertical rail and a horizontal row, each with its seats in a group and as the run's own children. Each figure is the most of a change any one frame carries:

- "plate" is over the plate's painted silhouette: a 41 × 41 grid over every plate box seen. A point's alpha is one minus the product of one minus each covering plate's opacity; only points whose alpha changes by more than half count.
- "faces" is each face's opacity.
- "seat paint" is each changed seat's background alpha.
- "seat boxes" is each seat's start and extent along the axis, read in seat changes only. Open and close lay out the hidden face anew, which nobody sees.
- "overlap" is the plate's lowest alpha, through the change, at the centre of the region both postures' boxes cover.
- "moves" is the largest one-frame move of a face while its opacity is above 0.05.

| Chromium | plate | overlap | faces | moves | seat paint | seat boxes | longest frame |
| --- | --- | --- | --- | --- | --- | --- | --- |
| base, group, vertical open | 1.00 | 1.00 | 0.150 | 13.5 px | | | 27 ms |
| base, group, vertical seat | | | | | 1.00 | | 12 ms |
| base, group, vertical close | 1.00 | 1.00 | 0.082 | 243 px | | | 23 ms |
| base, group, horizontal open | 1.00 | 1.00 | 0.073 | 210 px | | | 22 ms |
| base, group, horizontal seat | | | | | 1.00 | | 11 ms |
| base, group, horizontal close | 1.00 | 1.00 | 0.085 | 245 px | | | 19 ms |
| base, direct, vertical open | 1.00 | 1.00 | 0.080 | 13.5 px | | | 19 ms |
| base, direct, vertical seat | | | | | 0.058 | **1.00** | 22 ms |
| base, direct, vertical close | 1.00 | 1.00 | 0.076 | 291 px | | | 23 ms |
| base, direct, horizontal open | 1.00 | 1.00 | 0.075 | 282 px | | | 18 ms |
| base, direct, horizontal seat | | | | | 0.056 | **1.00** | 11 ms |
| base, direct, horizontal close | 1.00 | 1.00 | 0.079 | 341 px | | | 18 ms |
| cure, group, vertical open | 0.088 | 0.751 | 0.088 | 0 | | | 17 ms |
| cure, group, vertical seat | | | | | 0.078 | | 19 ms |
| cure, group, vertical close | 0.075 | 0.751 | 0.075 | 0 | | | 15 ms |
| cure, group, horizontal open | 0.068 | 0.750 | 0.068 | 0 | | | 17 ms |
| cure, group, horizontal seat | | | | | 0.080 | | 13 ms |
| cure, group, horizontal close | 0.087 | 0.751 | 0.087 | 0 | | | 12 ms |
| cure, direct, vertical open | 0.085 | 0.751 | 0.085 | 0 | | | 16 ms |
| cure, direct, vertical seat | | | | | 0.090 | 0.092 | 11 ms |
| cure, direct, vertical close | 0.081 | 0.751 | 0.081 | 0 | | | 11 ms |
| cure, direct, horizontal open | 0.123 | 0.750 | 0.123 | 0 | | | 15 ms |
| cure, direct, horizontal seat | | | | | 0.083 | 0.083 | 11 ms |
| cure, direct, horizontal close | 0.080 | 0.750 | 0.080 | 0 | | | 11 ms |

The mark reads `display: none` in every frame under Reduce Motion, as before. On the cure the seats inside the leaving face move only after it has faded to 0; on the base they jump while it shows at full opacity. The group run has no width exchange, so its seat boxes do not change on either tree, as the critic found.

In WebKit the machine was loaded through both runs. The first (`webkit-rail.json`) overlapped this seat's own whole-suite run on rc.3, against the one-heavy-run rule. The second (`webkit-rail2.json`) ran alone, admitted at load 36, which rose to 69 around it. The frames came every 15 to 16 ms at the median, but some ran 25 to 206 ms. A long frame carries more of a 140 ms fade, so each WebKit figure is given twice: over any frame, and in brackets over the frames that came on time (within 20 ms of the one before). A cut carries all of a change in whatever frame it lands.

| WebKit | first run: any frame (on time) | longest frame, frames over 20 ms | second run: any frame (on time) | longest frame, frames over 20 ms |
| --- | --- | --- | --- | --- |
| cure, group, vertical open | plate 0.394 (0.130), faces 0.394 (0.130) | 62 ms, 3 | plate 0.283 (0.138), faces 0.283 (0.138) | 44 ms, 2 |
| cure, group, vertical seat | paint 0.153 (0.153) | 50 ms, 1 | paint 0.153 (0.153) | 36 ms, 1 |
| cure, group, vertical close | plate 0.390 (0.133), faces 0.390 (0.133) | 57 ms, 3 | plate 0.386 (0.139), faces 0.386 (0.139) | 54 ms, 6 |
| cure, group, horizontal open | plate 0.173 (0.135), faces 0.173 (0.135) | 42 ms, 2 | plate 0.259 (0.139), faces 0.259 (0.139) | 45 ms, 3 |
| cure, group, horizontal seat | paint 0.130 (0.130) | 25 ms, 1 | paint 0.147 (0.147) | 32 ms, 1 |
| cure, group, horizontal close | plate 0.176 (0.132), faces 0.176 (0.132) | 34 ms, 3 | plate 0.268 (0.123), faces 0.268 (0.123) | 44 ms, 3 |
| cure, direct, vertical open | plate 0.175 (0.137), faces 0.175 (0.137) | 35 ms, 2 | plate 0.378 (0.120), faces 0.378 (0.120) | 57 ms, 3 |
| cure, direct, vertical seat | paint 0.300 (0.015), boxes 0.300 (0.015) | 44 ms, 7 | paint 0.717 (0.031), boxes 0.717 (0.031) | 95 ms, 4 |
| cure, direct, vertical close | plate 0.195 (0.146), faces 0.195 (0.146) | 30 ms, 3 | plate 0.450 (0.148), faces 0.450 (0.148) | 64 ms, 3 |
| cure, direct, horizontal open | plate 0.152 (0.152), faces 0.152 (0.152) | 41 ms, 1 | plate 0.259 (0.143), faces 0.259 (0.143) | 55 ms, 5 |
| cure, direct, horizontal seat | paint 0.365 (0), boxes 0.366 (0) | 47 ms, 7 | paint 0.500 (0), boxes 0.500 (0) | 86 ms, 6 |
| cure, direct, horizontal close | plate 0.217 (0.122), faces 0.217 (0.122) | 36 ms, 3 | plate 0.235 (0.130), faces 0.235 (0.130) | 36 ms, 3 |

On the base, in both runs:

- every open and close carries the whole plate change in one frame (1.00), and a leaving face moves up to 341 px while it shows;
- the group seat change carries the whole paint change in one frame (1.00);
- the direct seat change carries the whole width exchange in one frame. In the second run, the horizontal one did that in a 24 ms frame.

On the cure, no face moves while it shows, and the overlap reads 0.750 to 0.767 at mid-fade.

In the frames that came on time, no cure frame carries more than 0.153 of any change, in either run. In the late frames, some cure cells read over a third: 0.38 to 0.45 in 54 to 64 ms frames, and the direct seat changes 0.50 and 0.72 in 86 and 95 ms frames.

The width exchange is a layout change, and every frame of it ran late: the run lays out anew each frame. The ease took four to six frames, 154 ms in all in the first run, where the base took one. Under the dock spring with motion allowed, the same exchange runs as the same kind of size transition.

Round 1's WebKit run, at 17 ms frames with the longest 31 ms, read at most 0.200 for the same fades (`r1/ROOT.md`). So in WebKit the claim "no frame carries more than a third" stands for frames that come on time, and is unread on an unloaded machine this round.

**The overlap (B2), for the owner.** Where both postures' boxes overlap, the two copies composite as `a + b − ab`. At mid-fade that is 0.75: the "overlap" column above, in both engines. The critic's option runs the fades in turn on the same clock: the new copy in over the first 70 ms, then the old one out over the next 70 ms. `r2-turns` is that build. Both were read in pixels.

**How the pixels were read** (`tools/r2/analyze-pix.mjs`). On the striped page with the docks' faces hidden:

- every animation is paused in the frame after the change and seeked through the 140 ms;
- a screenshot is taken at each eighth;
- O is the region both boxes cover, inset 6 px from each edge (46 × 46 px on the rail, 44 × 44 on the row).

Against a straight cross-fade of the two rest frames, each frame gives two figures:

- **mean deviation**: per channel, out of 255;
- **toward the page**: the share of the way to the bare page (the dock hidden). 1 is no plate at all; a negative share is a plate heavier than either rest.

For scale, the plate against the bare page in O is also given.

| at mid-fade (70 ms), in O | Chromium: mean deviation | Chromium: toward the page | WebKit: mean deviation | WebKit: toward the page |
| --- | --- | --- | --- | --- |
| the plate against the bare page, at rest | 73 to 79 | | 8 to 13 | |
| the cure (both fades at once) | 18.7 to 19.2 | +0.22 to +0.25 | 1.1 to 1.2 | −0.00 to +0.05 |
| in turn (`r2-turns`) | 6.4 to 8.0 | −0.01 to −0.02 | 9.9 to 10.0 | −0.22 to −0.38 |
| the base (a cut at 0 ms; its deviation at 0 ms) | 11.6 to 24.4 | | 10.1 to 21.3 | |

In Chromium, which draws the plate's backdrop blur, both fades at once thin the overlap by about a quarter of the way to the bare page at mid-fade. In turn, the overlap stays within 2 % of the cross-fade along that axis, and deviates a third as much, as a slightly heavier plate (the two inks and saturations stacked). Playwright's WebKit draws the plate here barely apart from the page (8 to 13 against 73 to 79). There both fades at once read clean (1.2), and in turn reads heavier (10, and up to 0.38 of the way from the cross-fade away from the page). WebKit's engine build is not Safari, which is not read.

The in-turn build's frames, in Chromium:

- the plate's largest one-frame share is 0.131 to 0.232;
- the overlap holds at 1.00;
- seats are unchanged (0.066 to 0.075).

Each half runs in 70 ms, so at 60 Hz the plate's edges outside the overlap take about a quarter to a third of their change a frame, against an eighth now (`chromium-turns.json`). The change is a few lines in `fade()` (`tools/r2/variant-turns.sh` shows them): the copies' timing, and which animation ends the fade.

The choice is the owner's:

- **keep both fades at once**: the overlap thins by a quarter for about 70 ms in an engine that draws the backdrop;
- **put them in turn**: the overlap holds, the glass there is briefly heavier, and the edges fade twice as fast.

A third way keeps one plate in the overlap: clip each copy to its own box less the other's, with evenodd paths. It needs a path per frame and is an 11.2.x design, not built.

**What is not run or not cured.**

- A persistent region whose box differs between the two postures still takes its new box at once (none is on the witness page).
- `DockCrossfade`'s face swap and the run's scroll glide (`useDockRun`) still snap under Reduce Motion. The first belongs to the layer group, and the second is a scroll position, which reduced motion may set at once.
- No unit test covers `fade()`, because jsdom has no `Element.animate`.
- Safari, a phone, dark, and a host rule keyed on the posture class (S3) are not read.

## GM-4b: the 1 % arrival token

Unchanged since round 1, but for the README line (S5).

Each spring row publishes:

- `-settle`: its clock to 0.1 % of the end;
- `-duration`: that clock times `--motion-tempo`;
- `-exit-duration`.

A page that gates work on a motion's end can only wait on `-duration`. On the dock row, 44 % of that clock goes to the last 1 % of the travel.

`springArrivalSeconds` (`springProjection.ts`) is the last time the spring is outside 1 % of its end, rounded up to 10 ms. `regen-spring-tokens.mjs` generates `--spring-<name>-arrival-duration: calc(var(--spring-<name>-settle) * <arrival ÷ settle> * var(--motion-tempo))` beside the exit block. `scheme-spring.css` documents it as a length to wait, never a curve's length. The root README's tokens line now names it beside the other clocks.

Readings (`readings/arrival.txt`, round 1):

| row | -settle | factor | token | sampled | token past sampled |
| --- | --- | --- | --- | --- | --- |
| press | 0.28 s | 0.7500 | 0.210 s | 0.2020 s | 8.0 ms |
| present | 0.33 s | 0.7273 | 0.240 s | 0.2320 s | 8.0 ms |
| dock | 0.43 s | 0.5581 | 0.240 s | 0.2310 s | 9.0 ms |
| panel | 0.67 s | 0.6269 | 0.420 s | 0.4195 s | 0.5 ms |
| bloom | 0.58 s | 0.6034 | 0.350 s | 0.3425 s | 7.5 ms |
| world | 0.72 s | 0.7083 | 0.510 s | 0.5070 s | 3.0 ms |

On rc.3 with the cure, the generator's second run writes nothing, and `springTokenMirror.test.ts` passes in the whole suite.

**Not run.** No consumer is switched to the token; SITES asks atlas. `docs/design/tunable-anim.md`'s clock table and `docs/canon/motion-system.md` are outside this lane's tree; the landing seat writes them. The changelog line is the release's to write.

## GM-8: a pressed trigger's list stays at its rest box

Unchanged since round 1.

**Cause.** `.dock-trigger:active` set `scale: var(--scale-press-dock)` (0.96) on the press spring. The list, menu or popover that opens on the press is placed against the trigger's box, so it follows the trigger in and out.

**Cure.** The trigger does not scale on a press. `:active` darkens it (`--dock-control-press-bg`), and the `scale` leg leaves both transition lists.

**Readings.** These were re-read on rc.2, because the phone lane's landing (`cec95c8e5`) touched the trigger files. Each trigger is on a fresh page:

1. opened from the keyboard, which gives the placement against the trigger at rest;
2. opened by a press: a mouse held 160 ms, and in Chromium also a touch held 240 ms through CDP;
3. closed by Escape.

| | trigger's smallest scale | list off its rest placement: held / released / Escape |
| --- | --- | --- |
| Chromium, base, Select, mouse | 0.96 | 2 px / 2 px / 0 |
| Chromium, base, DropdownMenu, mouse | 0.96 | 1 px / 1 px / 0 |
| Chromium, cure, both, mouse and touch | 1.00 | 0 / 0 / 0 |
| WebKit, base, Select, mouse | 0.959 | 0 / 0 / 0 |
| WebKit, base, DropdownMenu, mouse | 0.960 | 1 px / 1 px / 0 |
| WebKit, cure, both, mouse | 1.00 | 0 / 0 / 0 |

In this round's Chromium run, the base's touch cells read scale 1.00: the CDP touch did not take `:active`. So the touch cells show nothing on either tree. Round 1's touch reading (2 px and 1 px after the lift on the base, 0 on the cure) is in `r1/ROOT.md`.

**For the owner (S4).** The cure drops the press squish on `DockTrigger`. That sits within the brief's parenthesis, as an extension of `b32eb36b8`'s removal under Reduce Motion. Atlas's row reads "the press scale is not part of the anchor", which keeps a squish. In dark on a hover device the press is 11 % foreground over hover's 8 %, a weak acknowledgement.

The alternative keeps the squish and anchors the list to the rest box: reka's `SelectTrigger` and `PopperAnchor` take a `reference`. It is not built. SITES offers it to the sites.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

Unchanged since round 1 (`r1/ROOT.md`): two reversals a turn in WebKit, 21 and 29 px. No carousel file changed between `27a8330cf` and `d515ec44b`, so the reading stands for rc.3. The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. The archive `trees/r2-o29` (its own git root) runs on the line's own install, `~/Programming/.u-build/sp-integ-glass/node_modules`, read only.

| | src type-check | test type-check | unit tests | failing |
| --- | --- | --- | --- | --- |
| the line as it stands (round 1's run, `readings/suites/o29-base.vitest.json`) | 0 errors | 2 errors (`FourierField.smoke.test.ts`) | 2677 | 39 |
| the line with both ports (`readings/r2/o29-ports.vitest.json`) | 0 errors | the same 2 | 2679 | 38 |

- **New failure:** one, `docs/consumer-paths-exist.test.ts`. It opens `docs/audits/overfitting-audit.md`, which this round's archive leaves out; round 1's archive left out `tests/docs/` too.
- **Passing now:** `comment-ratio.test.ts`'s two tests, which read git. This archive is a git root.
- **Bite:** on the line's own source, the ports' tests fail 4 of 51: the rim's two, the seam's one, and the run mark's one (`readings/r2/o29-bite.txt`).

**`o29/GM-5.patch`: sound to port.** The line's rim and its tests are byte-identical to rc.2's, so this is `rows/GM-5.patch` without the reduced-motion rule. On the line, the fallback's zero clock reaches the lag, so a jump under Reduce Motion is drawn in its frame, as it is there today. The browser witness ran on the release, on the same code.

**`o29/GM-6.patch`: sound to port.** Unchanged since round 1 (byte-identical): `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. Not read in a browser on the line.

## Unit suites on the release

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| rc.2 (`r2-base`) | clean | the 2 `FourierField.smoke.test.ts` errors | 2598 | 39 |
| rc.2 with the cure (`r2-cure`, the additive build) | clean | the same 2 | 2601 | 40 |
| rc.3 with the cure (`r3-cure`, the final cure) | clean | the same 2 | 2668 | 42: the 39, and three in `glass-subtlety.test.ts` that timed out at 5 s with the machine at load 40 and pass 36 of 36 run alone |

The 39 are the same by name on each: the built `dist/` and `dist-demo/`, the docs/ the archive leaves out, the published roster, and value.js's selector.

The 40th on the additive build was `typed-track-seam.test.ts`'s pin of the rim's clip transition. Its test now names the lag's transition, and the rim's and the seam's files pass 45 of 45 on rc.2 and on rc.3 with the final cure.

## Where this lane meets the others

LANDING.md has the stacks. By lane:

- **m1-ports' critic** found that round 1's cure (`f654aed3…`) applies on either side of m1-ports' six patches. Over the landed tree that holds: `r1/cure.patch` and this round's patches apply on rc.3. Of the patches the rc.3 stack was proved with, seven reverse-apply on rc.3. M-10 (`M-10.over-dock-frames.patch`) applies neither way, so it landed in another form.
- **The dock hover lane** (11.1.4, merged forward after rc.3):
  - its `cure.patch` (`5545b990…`) does not apply on rc.3 as it stands (`useDockState.ts:66`). Its merge into rc.3 is resolved in `design/dock-hover/merge/`.
  - over those four resolved files every patch here applies. The one shared file is `dock/README.md`: on rc.3 this lane writes lines 122 to 123, and the merge writes lines 55 to 70.
  - `press-idle.patch` (`5d5173cf…`) shares no file with this lane and applies on rc.3 before or after `cure.patch`.

## Trees and readings

**Trees.** The permission system refused `rm -rf` of `trees/df` by its absolute path (once, this round). Round 1's trees were refused the same way. So no tree was removed and none was logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. All are left for the owner; none holds anything the record needs.

| trees | sizes | whose |
| --- | --- | --- |
| `base`, `cure`, `df`, `o29`, `o29-base` | 34, 35, 35, 25 and 16 MB | round 1's |
| `r2-base`, `r2-r1`, `r2-cure`, `r2-o29`, `r3-base`, `r3-cure` | 28, 17, 28, 25, 27 and 28 MB | this round's |
| `r2-fixA`, `r2-fixB`, `r2-turns` | about 1 MB each, slim pages only | this round's |
| `cr1-base`, `cr1-cure`, `cr1-o29` | 27, 27 and 25 MB | the critic's |

node_modules are symlinks and are not counted. The pixel frames are in the session's scratchpad: about 8 MB, regenerable with `tools/r2/probe.mjs`.

**Runs that did not give the reading.**

- `webkit-rimfix.log`: the two variant builds of the additive glide (`r2-fixA`, start time set; `r2-fixB`, style read). I stopped it while it waited for the lock, once `cap2` had shown that both draw the first jump.
- `chromium-rimfix.json`: the same two builds in Chromium. They read as glides, under load.

## Not run

- The removal of any tree (refused; above).
- Safari, a phone, dark, and a held touch in WebKit. Chromium's CDP touch did not take `:active` this round.
- A browser reading of either port on atlas's line.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- `DockCrossfade` and the run's scroll glide under Reduce Motion.
- A whole-suite run of rc.3 without the cure. Its failures with the cure are rc.2's base failures by name.
