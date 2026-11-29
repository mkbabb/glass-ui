# Dock frames: the O-420 roots and cures

Rooted 2026-11-23 by a workflow seat (claude-opus-5-5), from `RECORD.md` and its series in `record/`, and folded the same day against `critique.md` (`fold.md` gives each objection's verdict). The owner, 2026-11-23 10:42, on fourier.babb.dev's top dock:

> the dock needs a bit of refinement in animations at the begin and end--it should not shift around in flow of the page horizontally in animation, too; hovering the darkmode toggle or toggling it should not shift it around; the last few frames of the collapse animation shift and are buggy--communicate this with all docks in a design study, too

**Refs read.**

- glass `v11.1.0` (d19e12559), which fourier, keyframes, color and Home Assistant serve.
- glass `release/11.1.1` (4f1fa667e) with the phone-scroll row's `cure.patch` (`docs/tranches/BL/audit/phone-scroll/cure.patch`) applied: 11.1.2's base, called **base** below.
- The redesign tip `bl/dock/wi8` (d48c19ec8), read with `git show`.
- fourier-analysis `origin/master` (266bd67); keyframes.js `origin/master` (f37740c8) and its 6.0.0 dist, which glass's lockfile holds; value.js (color) `origin/master` (243d0b364); daraksha `origin/master` (61b36f0); Home Assistant's glass cards (hassio-config `master`, 0f73a6a8).
- atlas's own film of its docks (`inbound/atlas-2026-11-23/README.md`, glass 10.1.2) and gaggle's (`inbound/gaggle-report-dock-1123/`, glass 11.1.0).

Line numbers are at those refs unless a line says otherwise. glass lines are at `release/11.1.1`; its dock source is v11.1.0's except `layers.css` (lines after 148 move down 9), the end of `run.css`, `DockControl.vue` and `TooltipContent.vue`.

**Engines.**

- **Chromium** is Playwright 1.61.1's headless shell, launched with `--use-angle=metal --enable-gpu-rasterization`. Its frames ran at about 8.3 ms.
- **WebKit** is Playwright's WebKit build 2311. It is not Safari.

No reading here depends on backdrop blur.

## The verdicts

| item | reproduces | root | whose | cure | release |
| --- | --- | --- | --- | --- | --- |
| 1. Rough first and last frames | The open's first frame: yes, for a seat in a `display: contents` group. Two faces at strength in one frame: yes, on every open and close. The fixed first step: yes. Long frames at a morph's start: yes, and a long frame there turns into one large step. The close's last frames: yes (item 4). | The entering seats' reveal is authored on the pane's direct children, over 55 ms (`layers.css:277-376`); the leaving pane fades on `1 − p` (`:202-204`), so it is still at 0.7 when the entering face is at 0.6. The arm's style work (`useDockMorph.ts:108-132`) lands in the morph's first frames. keyframes' managed loop takes a fixed 16.667 ms first step (`playback.ts:242`). | glass; keyframes.js | Both faces on one window, out then in (W-I.8's R-3), on the panes. The arm's cost is a hard cell of 11.2.0. keyframes.js starts the clock at the first painted frame (withdrawn in the second challenge's round 2: the dock's spring runs on a clock capped at one 60 Hz frame per frame). | 11.1.2; keyframes.js; 11.2.0 |
| 2. Sideways drift | The plate: no on glass's docks (centre held to 0.01 to 0.23 px); yes on daraksha, by daraksha's own fission row. The content: yes, 4 to 15.6 px. The layout box: yes, in one frame. | The pad lerp (`morph.css:119-123`, `:150-154`) under once-read origins. The reveal's 0.82 scale about each child's centre (`layers.css:315`). The reserve (`layers.css:127-132`). daraksha: `SiteDock.vue:476-488`. | glass; daraksha | The pad takes each posture's value. The pop is deleted. daraksha centres its pair at rest. | 11.1.2. daraksha now. The layout box and a seat that rides the edge are hard cells of 11.2.0. |
| 3. The theme seat on hover, press and key | Hover: no. Press and a key's reach: yes, 4 px at 1440 and 12 to 14 px at 390, in one frame. | Reach counts the ring's room for a press that draws no ring (`useDockRun.ts:217-229`, `:401-406`). A fitting run still overflows its port by up to twice the ring's reach (`run.css:386-440`), so a key's reach scrolls it. The glide writes into a `mandatory` snap port (`useDockRun.ts:268-273`, `run.css:260`), which snaps every write. | glass | Reach counts the ring's room only where a ring paints. A fitting horizontal run is no scroll port. The glide holds the snap while it runs. | 11.1.2. wi8's 390 jump is a hard cell of 11.2.0. |
| 4. The collapse's last frames jump | Yes. | The spring's default settle thresholds (`useDockSpring.ts:95-104`) give 280 to 300 ms of tail nobody sees. Endpoints are read as whole pixels (`dockMorphMeasure.ts:7-11`, `:316-320`, `:772`). The pad lerp (item 2). | glass | Settle at the scalar's first crossing. Read sizes to the fraction. Pin the pad. | 11.1.2. wi8's end snap is a hard cell of 11.2.0. |
| 5. The theme seat's tooltip at the screen's left edge | fourier: not read (its tooltip is the browser's own, from `title`). Related, in glass: a tooltip opened from the collapsed seal stays open through an open and follows the hidden seal, in both engines. | fourier: not rooted. glass: overlays from `#collapsed` are never closed on the expand (`participation.ts:124-130`), and `TooltipContent.vue` passes no `close`. | fourier (unrooted); glass | glass closes an overlay on the posture edge that hides its trigger. fourier's own reading is owed. | glass: 11.1.2. fourier: the owner's reading first. |

The patch is `cure-11.1.2.patch`, against `release/11.1.1`; it applies with phone-scroll's `cure.patch` on top or without it (`git apply --check` and `patch -p1 --dry-run`). It touches thirteen source files, one visual spec and one unit file, and deletes one test. In both engines, at 1440 and 390, in both schemes, its witness reads RED on base and GREEN with the patch for items 1 to 4 and for glass's half of item 5, with two exceptions: the long first frames (item 1, not cured here) and, in WebKit, a fractional seal's last step on the grouped page (*The witness*). On 11.1.1 WebKit's press at 1440 already reads GREEN on base; its key's reach there reads RED.

## 1. Rough first and last frames of open and close

### What paints

The record's "pop" is the pane's own `opacity`: the run pane goes from 0 to 1 at the open's first frame, and the summary pane at the close's. To see what paints, the witness reads each seat's **effective** opacity, the product of `opacity` over its ancestors, skipping any `display: contents` element. Read per frame on live fourier (Chromium, `tools/root/live-chromium.json`) and on the witness pages:

- **Open.** At the first morph frame every seat is at 0 except the **Log in** seat, which is at **1**. Log in sits in `<div class="contents" role="group" aria-label="Account">` (fourier `AppDock.vue:461`), a child with no box. The other seats then go from 0 to 1 in 53 to 60 ms (Chromium), with steps of 0.31 to 0.58 within 17.5 ms.
- **Two faces at once.** The leaving face fades on `1 − p` over the whole morph, so in the frame where the entering face reaches 0.6 the leaving one still stands at 0.7: min(seal, strongest seat) is 0.63 to 1 on every base cell, both engines.

glass's own demo authors the same `display: contents` shape: on glass.babb.dev/dock/chrome at 390 the bottom dock's run holds a `div.contents` with 2 seats.

### Root, glass

- `layers.css:277-376` authors the reveal and its 0.82 → 1 scale on `.dock-layer.is-active > :not(.dock-run-mark)`, the pane's direct children, on a 0.4 window. A `display: contents` child has no box, so its `opacity` and `scale` paint nothing. The stagger ladder counts children, so it can only ever stagger what the host made a child.
- `layers.css:202-204` fades the leaving pane on `calc(1 − var(--dock-morph-t))`, over the whole morph.

The same per-child selector also causes item 2's largest drift (below).

### Cure (11.1.2)

The two faces trade on one window, out then in, as the redesign's R-3 rules (`waves/W-I.8.md:92-95`): with `p` the per-swap scalar `--dock-morph-t` and `w = --dock-fade-window = 0.55`,

```css
.glass-dock[data-morphing] .dock-layer.is-leaving {
    opacity: clamp(0, calc(1 - var(--dock-morph-t) / var(--dock-fade-window)), 1);
}
.glass-dock[data-morphing] > .dock-controls > .dock-layers > .dock-layer.is-active {
    opacity: clamp(0, calc(1 - (1 - var(--dock-morph-t)) / var(--dock-fade-window)), 1);
}
```

- The leaving face is gone by 55 % of the travel (about 82 ms on the dock spring) and the entering face starts at 45 % (about 68 ms). Each is 0.09 at the middle, so they are never at strength together.
- On the dock spring (response 0.3 s, damping 0.88) the largest 60 Hz step is 0.25 for the leaving face and 0.21 for the entering one (computed), inside W-I.8's fade bound (`:271`: at least 75 ms, at most 0.4 between samples 16.7 ms apart) and BM's law 7.
- The entering face is the pane, the one box every seat it brings is in, whatever the host authored inside it.
- Deleted with the per-child reveal: the stagger ladder, its two knobs `--dock-stagger-window-size` and `--dock-stagger-step`, and the ladder's test `GlassDock.stagger.browser.test.ts`. The one other reader, `tests-visual/release-11-0-2.spec.ts:1466`, now reads `--dock-fade-window`. value.js names the old knobs only in `bench/paired/sheets/*.css`, copies of glass's built sheets.
- Under reduced motion the scalar lands in one frame and 11.1.1's pane crossfade carries the change, as before (witness: 200 to 205 ms, steps of at most 0.1, on both trees, Chromium).

**Read** (witness, Chromium, the three horizontal pages): the entering face goes from its last 0 to its first 1 in 174 to 185 ms with steps of 0.20 to 0.22 within 17.5 ms, the leaving face in 74 to 77 ms with steps of 0.25 to 0.27, and the two faces together peak at 0.07 to 0.09 on the fourier repro and the grouped page (base: 0.63 to 1; on the harness page a persistent seat stands in the seal's place and reads 1 on both trees). Two readings break the step bound, both in a morph with a long frame at its start: the leaving face on the fourier repro's first hover open after the page loads at 1440, 0.45 in each scheme after a 25 ms second frame. The witness's earlier runs of the patch read up to 0.91 there after 59 to 66 ms frames, and 0.41 to 0.91 on three closes after 24 to 75 ms frames. They are the long frames' (below). WebKit (its loaded run): 171 to 201 ms in steps of 0.18 to 0.35, 78 to 98 ms in steps of 0.10 to 0.33, the two faces together at 0 to 0.09 (base 0.57 to 1), and no reading over the bound.

### The first step: keyframes.js

**Withdrawn (second challenge, round 2).** A first step of 0 does not bound the step after a long frame; 11.1.2's dock spring runs on a capped clock instead (*Second challenge, round 2*, S1).

Every open's first step is a fixed distance whatever the frame's length (record: 32.8 px at 1440 in both engines). keyframes.js's managed loop takes its first step as 16.667 ms:

```ts
const dt = this._lastFrameT ? now - this._lastFrameT : 16.667;   // keyframes.js src/animation/physics/playback.ts:242 (origin/master)
```

In glass's 6.0.0 dist this is `sequence-BvpIpCGp.js:119-121`. At 120 Hz the first frame paints the spring's 16.7 ms state 8 ms early, so the start has no ease-in; after a long first frame the next frame catches up in one step (below).

**The cure is keyframes.js's: the first painted frame is the spring's start (a first step of 0), and the clock runs from there.** wi8's own loop does this (`useDockBody.ts:949`) and eases in. The earlier draft of this cure, the time from `drive()` to the first frame, would make the step after a long first frame larger, not smaller. glass declares keyframes.js `^6.0.0` and its lockfile holds 6.0.0: a keyframes.js release reaches glass's build when glass's lockfile moves, and each site when its own lockfile moves, with no glass release needed.

### Long frames

**They come at a morph's start.** Counted again from the record's morph segments (a segment whose plate travels more than 40 px), a long frame (over 25 ms) lands on a morph's second frame in 16 % of Chromium's 163 morphs, against 1.2 % on its first and third, and on its first frame in 27 % of WebKit's 164. Load lengthens frames, but it does not choose a frame index. The earlier verdict, "no dock work fills those frames", rested on four traced closes and is withdrawn.

**What fills them, read.** `tools/root/trace-frames.mjs` traces the fourier repro at 1440 light in Chromium, marking every rendered frame of 8 opens and 8 closes in the timeline, and sums the main thread's events per frame interval.

- **Under a 4x CPU throttle** (`trace-cure-x4.json`, the patched tree), the interval that ends in the first frame with `[data-morphing]` lasts 24 to 86 ms on all 16 morphs, against 8 to 15 ms for the frames after it. 15 to 55 ms of it is style recalculation of the dock's own subtree inside the task that arms the morph: two to three full recalcs of 66 to 72 elements on an open (six to seven on a close, whose task also holds the trace's focus and key event), forced by the arm's reads (the posture's new layout in `measure`, `dockMorphMeasure.ts`, then the panes' boxes in `anchor` once `[data-morphing]` and the scalar are set, `useDockMorph.ts:80-93`). A steady morph frame restyles the same 66 elements in 4 to 10 ms, since `--dock-morph-t` is registered `inherits: true` (`styles/index.css:105-109`) and written on the root every frame.
- **Unthrottled** (`trace-cure-x1.json`, the same tree and repro), the arm's interval lasts 10 to 27 ms on 15 of the 16 morphs and 56 ms on the first open after the page loads, against a median of 7.3 ms for the frames after it (1.5 to 11 ms, and one of 42 ms); its style recalculation is 5 to 18 ms against 0.7 to 4.4 ms. The witness's long frame (59 to 66 ms) and the seal series' (36 ms) are that first open after a load: every witness cell loads the page fresh.
- **Which frame.** The trace stamps a frame when its callback runs, so the arm ends the interval before the first frame with the flag. A Chromium frame's time is the moment the frame was begun, which can come before a main thread still busy with the arm, so on the clock the spring and the record read, the same cost falls in the second interval. That fits the record's 16 % on Chromium's second frame; it was not traced.

**Why a long frame shows as a jump.** The spring's clock runs on wall time. The fourier repro's open at 1440 (`tools/fold/seal-series.mjs`, Chromium, the patched tree) paints the first spring frame at `p = 0.05` (the fixed 16.7 ms step), then waits 36 ms, then paints `p = 0.32`: the leaving face falls from 0.91 to 0.41 and the plate covers a quarter of its travel in one frame. That is the 0.45 to 0.91 step above, and the record's 47 to 363 px steps.

**Placement.** The arm's cost is not a patch: it is the shape of `measure` and `anchor` (read, write, read again, in one task) and of a scalar that restyles the whole subtree each frame. It is a hard cell of 11.2.0 (*Hard cells*, 7). keyframes.js's first-step cure bounds the jump that follows a long first frame; it does not shorten the frame. (Withdrawn in the second challenge's round 2: it does not bound that jump; the capped clock does.)

### wi8's end snap

The record has wi8's last frame stepping 0.5 to 0.66 px against the direction of travel. The cause is in `useDockBody.ts:38-39` and `:956`: each edge lands when it is within `SNAP_PX` 0.25 px and slower than `SNAP_V` 8 px/s. A close undershoots and creeps back, then both edges land in one frame, so the width steps up to twice 0.25 px backwards. This is a hard cell of 11.2.0.

## 2. The plate drifts sideways while it animates

The plate holds its centre on glass's own docks (0.01 to 0.23 px, both engines). What drifts is the content, and on a page with flow siblings, the layout box.

### Content drift, root 1: the pad lerp (glass)

`morph.css:119-123` (horizontal) and `:150-154` (vertical) interpolate the root's inline pad on `--dock-expand-t`, 8 px collapsed to 12 px open at the house density.

The morph's visible size is the root's `scale` over a box reserved at the open width (`layers.css:127-132`, `shape.css:105`). So the pad does not size the plate; it only moves the content inside the reserved box. `anchorPanes` reads the origins and the pane shift once, at the arm (`dockMorphMeasure.ts:656-774`), and every seat and the seal then slides by the pad's change:

- **Seats and seal.** 3.8 to 3.9 px on every base open and close, in both faces: the entering seats, the leaving seal on an open and the leaving seats on a close (witness).
- **Persistent regions.** A region's origin holds the box laid at the arm, so it lands `s` × 4 px off its rest and steps at the settle: +0.97 px on the harness page (Chromium).

### Content drift, root 2: the reveal's scale (glass)

`layers.css:315` scales each direct child of the active pane from 0.82 to 1 about its own centre. When the child is a group with a box, each of its seats slides along the dock by 0.18 times its distance from the group's centre:

- **color.** The run's child is a `DockLayerGroup`, 460 px and 6 seats (value.js `demo/shell/dock/Dock.vue:306`): seat 0 moves −32 px and seat 5 +28 px (the record's 31.6 px).
- **glass's bottom dock.** A 10-seat `fading-scroll` group: 49.6 px.
- **fourier.** The `.page-seats` group (`AppDock.vue:447-459`, 3 seats): 8.5 to 9.9 px at 1440, the pad's 4 px included.

### Cure (11.1.2)

- **The pad.** It takes each posture's own value, `--dock-padding-inline` open and `--dock-pad-collapsed` under `.collapsed`, with no lerp. The posture class is the end state from a morph's first frame, and the visible size is the `scale`'s, so nothing at rest changes. The vertical dock's block pad is pinned the same way.
- **The pop.** Deleted with item 1's cure.
- **The persistent regions.** Pinning the pad moved a persistent region's laid box at a close's arm: a close from rest starts unscaled, where no origin moves a region, so the first frame painted the collapsed posture's layout, a pad's difference from the box it painted (4 px in one frame on the harness page, `tools/fold/pers-series-chromium.txt`). `anchor` now writes that difference as `--dock-region-shift` when the morph starts unscaled, and `shape.css` translates the region by it times `1 − --dock-morph-t`: the box it painted at the first frame, its rest at the end. An open starts scaled, where the region's origin already holds the box it painted, so it writes none.

**Read** (witness): every seat and the seal travel 0 to 0.02 px while visible, on the fourier repro, the grouped page and the harness page, and so do the vertical dock's entering seats, against 3.8 to 15.6 px on base, in both engines; in WebKit the grouped page's seal on a close is the exception, item 4's fractional step. The harness's persistent seat moves 0.09 to 0.13 px at the settle (Chromium), against 0.97 px. In WebKit it moves 0.19 to 0.21 px at the settle.

A persistent seat still rides the plate's moving edge, as on base: 83.5 px on the harness page, in steps of up to 6.5 px at 120 Hz. With the region's shift its step into the first frame of an open and of a close is 0 px in both engines (`tools/fold/pers-series-chromium-shift.txt`, `pers-series-webkit.txt`), and the vertical dock's persistent seat slides its 4 px with steps of at most 0.7 px. Riding the edge is hard cell 2 of 11.2.0.

### The layout box changes in one frame

On 11.1.x the root reserves the open width from the open's first frame (`layers.css:127-132`) and drops it at the settle. Anything beside the dock in the page's flow moves by the change in one frame.

- **fourier.** The dock stands alone in a centred flex header (`AppDock.vue:386-387`, `:540-547`) with a fixed block size, so nothing on fourier moves.
- **atlas** (its own film, glass 10.1.2). A closing figure dock gives its row the open tray's width (33 to 104 px) until glass's settle frame, 275 to 292 ms after the dock looks closed, then takes it back in one frame. At 390 that wraps the row, and the figure drops 64 px for about 500 ms. 11.1.2's settle at the first crossing takes out the 280 to 300 ms tail, so the hold ends when the dock is seen to close, but the step stays. atlas can avoid it now by holding its dock out of the row's flow until glass's morph has landed (*Sites*).
- **glass.** No cure fits a patch: the box has to stop changing, not change more slowly (P5 forbids animating layout). This is BM's capsule window (DESIGN.md §6, §9: the layout box stays and nothing is written per frame), and a hard cell of 11.2.0, with atlas as its witness.

### daraksha

daraksha's plate drift is its own. daraksha at 61b36f0 draws its theme seat as a second, never-folding dock beside the main plate (the fission row), and translates the whole row, the main dock included, to keep the pair centred as the seat pulls out:

```css
.fission { translate: calc(-0.5 * (var(--seat-w) * var(--a) + var(--seat-gap) * var(--g))) 0; }   /* src/shell/SiteDock.vue:476-488 */
```

That runs on glass's `--dock-morph-t`, mirrored onto the row each frame (`SiteDock.vue:69-115`). A plate that grows about its own centre by Δ inside a row that moves by X moves its left edge by −Δ/2 − X and its right edge by +Δ/2 − X. The record's edges give X = 58.95 px at 1440 (−180.1, +62.2) and at 390 (−154.6, +36.7): the same at both widths, as a fixed seat width and gap would give, with no remainder for glass. The bump does not cure it. daraksha's own cure is to centre the pair at rest and not re-centre it while the dock moves; glass's 11.2.0 fission seat carries it as a hard cell.

### wi8

- **Seats.** wi8's seats ride the plate's edge: 145 to 168 px at 1440. Its seat and region translates are written per frame (`useDockBody.ts:1089-1102`). BM §6 has the seats stand still while the edge cuts them.
- **WebKit edge.** The start-aligned dock's left edge jumps 15.3 px in the open's first frame.

Both are hard cells of 11.2.0.

## 3. Hovering, pressing or reaching the theme seat moves the dock or the seat

Hover moves nothing on any site, in either engine (record).

### The press, live fourier (Chromium, both widths and schemes)

| time after the press | event |
| --- | --- |
| 13.7 ms | `pointerdown`, then `focusin` on the theme seat |
| 22 ms | `click` |
| 27 ms | the scheme flips |
| 86 ms | one `scroll` event, `scrollLeft` 0 → 4; `scrollend` 0.9 ms later |

The run is flagged `data-run-fits`, but its content is 4 px wider than its port (`scrollWidth` 696 against `clientWidth` 692), because the yielded reserves stop at the ring's reach (`run.css:386-440`). Every seat moved 4 px left in that one frame.

### The key

A key's reach goes the same way. With About focused, ArrowRight moves focus to the theme seat, which matches `:focus-visible`: on base every seat moves 4 px at 1440 and 14 px at 390, in one frame, in both engines (witness, `key`).

### Root (glass)

1. **Reach counts the ring's room for a press that draws no ring.**
   - The run calls `reach` on every `click` and `focusin`, in capture (`useDockRun.ts:401-406`, `:449-450`).
   - `occluded` (`:217-229`) counts a seat as cut when its box enters the run's reserve, the room kept for its focus ring. The theme seat is whole in the port, but its ring's room at the run's end is cut. A pointer press draws no ring, yet it reached.
2. **A run that fits is still a scroll port.** Its yielded reserve boxes stop at the ring's reach, so a fitting run can overflow its port by up to twice that reach, and a reach for a ring (a key's, rightly) scrolls the whole row to show it.
3. **The glide is not a glide.** `reach` writes `scrollLeft` frame by frame from a spring (`:268-273`) into a `scroll-snap-type: x mandatory` port (`run.css:260`). The engine snaps every offset written into a mandatory container, so the glide's writes snap back to 0 until one passes the midpoint, which snaps to the far end: the whole travel lands in one frame, 75 to 134 ms in, across both engines. At 390 the repro's run does not fit (12 to 14 px over), so the seat's own box is cut and the reach is right, but it too lands in one frame.

gaggle's report put its own one-frame jump (its G1) on the engine's focus scroll, with `reach` giving way to it. The 390 press and key cells below glide with the patch over 8 to 14 frames, which a native one-frame focus scroll could not produce: the jump was the glide's own writes, snapped.

### Cure (11.1.2), `useDockRun.ts` and `run.css`

- **`occluded(run, seat, ring)`.** It counts the reserve only when `ring` is set. `onActivate` sets `ring` for a `focusin` whose target matches `:focus-visible`, a key's focus; a click, a tap and a pointer's focus get none. The keyboard path (`moveTo`) keeps `ring`.
- **A fitting horizontal run is no scroll port.** `run.css` gives `.glass-dock[data-run-fits]:not(.vertical) :where(.dock-layers) > .dock-run` `overflow: visible`: every seat stands where it rests, and the end seat's ring paints into the dock's own padding. `occluded` is false on a run that is no port. This is wi8's RU-52 (`run.css:524-529` there) on one axis. The vertical run keeps its port: its reserve yields as padding, so a fitting vertical run has nothing to scroll, and a non-scroller with `pan-y` would hand a swipe on the column to the page.
- **`holdSnap`.** The glide sets `scroll-snap-type: none` inline on the run for its length and removes it in `onSettle`. It lands on `anchorFor`'s snap position, so handing the snap back moves nothing.
- **One glide at a time.** A reach whose seat a running glide will land in view leaves that glide alone, so the snap is handed back only where a glide ends, on a snap position; a reach whose seat the glide would leave out of view takes the travel over. The first draft stopped any glide when a seat was in view, which could hand the snap back mid-way.

**Read** (witness, both engines): at 1440 the press and the key move no seat (0 px, 0 frames); at 390 both glide 14 px: over 14 frames of at most 1 px in Chromium (8 to 9 ms apart at the largest step), and over 8 to 10 frames of at most 2 to 3 px in WebKit's loaded run (7 to 16 ms at the largest step). One earlier Chromium run of the same run code read the key's glide at 390 dark in 7 frames with an 8 px step; that run did not record frame lengths, so whether a long frame inside the glide (a spring on the clock) made that step is not read. The witness now records the frame length at the largest step. The `data-run-fits` flag reads the same on both trees in every cell. On base, WebKit's press at 1440 already moves nothing on 11.1.1; its key moves the row 4 px in one frame.

### wi8

- **1440: cured.** RU-52 leaves a fitting run nothing to scroll.
- **390: carried, 16 px.** wi8's `useDockRun.ts` has the same `occluded` (`:243`), the same glide (`:316`) on the same mandatory port, and the same activation (`:489`, `:538-539`). The 390 jump is a hard cell of 11.2.0.

## 4. The collapse's last frames jump

### Root (glass)

1. **A tail nobody sees.**
   - `useDockSpring.ts:95-104` builds the `SpringProgress` without settle thresholds, so keyframes.js's defaults hold: 1e-3 on position and 1e-3/s on velocity, for a 0→1 scalar.
   - Every channel the scalar drives clamps at 1: the size blend (`layers.css:92-105`) and both faces' fades.
   - The spring first crosses 1 at about 266 ms. Then 280 to 300 ms pass with nothing visible moving, the reserved box and the `scale` held, until `settle` (`useDockMorph.ts:61-73`) drops both in one frame, 548 to 558 ms in.
2. **Endpoints read as whole pixels.**
   - `getSize` reads `offsetWidth`/`offsetHeight` (`dockMorphMeasure.ts:7-11`), which round.
   - On live fourier at 1440 (Chromium) the measure writes `--dock-collapsed-px: 57px` for a 56.6875 px dock and `--dock-expanded-px: 712px` for 712.438 px (`:316-320`): the plate's −0.31 px at the close's settle and +0.44 px at the open's.
   - The pane shift is a percentage of the pane's size, read the same way (`:772`). fourier's seal is 40.6875 px and was read as 41, so the seal stepped +2.52 px at the settle (Chromium; the record's WebKit +4.01 px).
   - The diagnostic log is `tools/root/diag-close-fourier-1440.json`, from `tools/root/diag-close.mjs`.
3. **The pad lerp** (item 2) moves a persistent region at the settle: +0.97 px on the harness page.

### Cure (11.1.2)

- **`useDockMorph.ts`.** `settle()` runs on the frame where the live spring first reaches 1. Nothing it drives moves after that frame. Under reduced motion the spring has already settled, and `onSettle` lands it as before. A reversal after the landing starts fresh from 0, since the morph has landed.
- **`dockMorphMeasure.ts`.** `getSize` reads the used size from `getComputedStyle`, adding padding and border for a `content-box` element. It keeps `offset*` only where the computed size is not a length. The rest port that sets `data-run-fits` mid-morph (`expandedPx − chrome − runEdge`) now reads all three terms to the fraction, so they cancel as before; at rest the flag still compares `offset*` seats with `clientWidth`.

**Read** (witness, Chromium): an open or a close ends at 258 to 267 ms instead of 550 to 558 ms; the seal moves 0 px at the settle on the fourier repro and the grouped page (base: 0.02 and 0.83 px); the last of the plate's last five width steps is the smallest in every cell (fourier at 1440 light: open +2.73, +2.17, +1.72, +1.30, +0.94; close −1.97, −1.97, −1.26, −0.89, −0.06). On base the last steps are 0, 0, 0, 0, then the settle frame's. WebKit: 268 to 300 ms instead of 554 to 592 ms, in its loaded run with 26 to 51 ms frames in every 1440 close; the fourier repro's seal 0 px at the settle; the last step the smallest of five in every cell; the grouped page's seal 0.49 px at 1440 (base 1.31 px), the fractional step hard cell 4 carries.

### wi8

- There is no separate settle frame, so the tail is gone.
- The 0.5 to 0.66 px end snap (item 1) is carried.

## 5. The theme seat's tooltip anchors at the screen's left edge

### fourier: not rooted

fourier's theme seat has no DOM tooltip. "Switch to dark mode" is its `title` attribute (fourier `DarkModeToggle.vue:35`, a `DockControl` with `:title`), and the bundle fourier.babb.dev serves binds it and draws the phrase nowhere else (the critic's read of `/assets/index-C1BDtyX4.js`). The browser draws that tooltip outside the page, and neither headless engine draws one, so the record holds no reading of it. A native tooltip is placed at the pointer, so the owner's frame, the tooltip at the screen's far left with the pointer on the seat at the right, is not explained by "the browser's own tooltip".

The reading owed is the owner's: the browser and its version, the page's zoom, and which display the window was on. Replacing the native `title` with glass's `Tooltip`, as keyframes and daraksha do, is a recommendation to fourier, not a cure: their tooltips sit on the seat, 0 to 0.4 px off centre in both engines (record).

### glass: an overlay from the collapsed face outlives the open

keyframes' `#collapsed` seat keeps its tooltip open through a hover open, and the tooltip then follows the hidden seal 142 to 145 px along the open dock (record, WebKit; Chromium did not open that tooltip, a race between the tooltip's delay and the hover open).

- **Root.** `participation.ts:124-130` closes an overlay from the face on the collapse edge only, and `TooltipContent.vue` takes part with no `close`. Nothing closes an overlay opened from `#collapsed` when the expand hides its trigger. The root is no engine's: on the witness page (`tools/root/slim/tip-dock.vue`, the seal in a glass tooltip with no delay) base keeps the tooltip open 1.5 s after the open and carries it 112 px with the hidden seal, in Chromium.
- **Cure (11.1.2).**
  - `dockContext.ts`: `DockFace` takes `collapsed`; `GlassDock.vue` renders `#collapsed` in `<DockFace collapsed>`; `useDockFace()` names the face a descendant was authored in.
  - `participation.ts`: an overlay closes on the posture edge that hides its trigger, the collapse for the face and the expand for `#collapsed`. `data-glass-dock-face` still marks the face alone.
  - `TooltipContent.vue` passes `close: () => tooltipRoot.onClose()`, reka's own close (reka-ui 2.10.1 `Tooltip/TooltipRoot.js:111`), so a face's tooltip also closes on the collapse.
- **Read.** With the patch the tooltip closes 57 to 60 ms (Chromium) and 59 to 61 ms (WebKit) after it opened, as the dock opens, and does not move; on base it is still open 1.5 s later and has travelled 112 px, in both engines. Two unit cases (`GlassDock.collapse-closes-overlays.test.ts`: a popover and a tooltip in `#collapsed`) fail on base and pass with the patch.
- **wi8 carries the fault** (wi8 `participation.ts:129-133`, the same): a hard cell of 11.2.0.

## The patch

`cure-11.1.2.patch`, against `release/11.1.1`, made with `git diff` from the witnessed tree.

| file | change | items |
| --- | --- | --- |
| `src/components/dock/styles/layers.css` | The two faces on one window, on the panes; the per-child reveal, its 0.82 pop and the stagger ladder deleted; the active-pane and single-owner notes rewritten. | 1, 2 |
| `src/components/dock/styles/shell.css` | `--dock-stagger-window-size` and `--dock-stagger-step` replaced by `--dock-fade-window: 0.55`. | 1 |
| `src/components/dock/styles/morph.css` | The pad takes each posture's value, horizontal and vertical; the summary's scalar note rewritten. | 2, 4 |
| `src/components/dock/styles/run.css` | A fitting horizontal run is no scroll port. | 3 |
| `src/components/dock/composables/dockMorphMeasure.ts` | `getSize` reads the fraction; `anchor` writes a persistent region's start shift for a morph that starts unscaled. | 2, 4 |
| `src/components/dock/styles/index.css`, `src/components/dock/styles/shape.css` | `--dock-region-shift` registered; a persistent region carries it scaled by `1 − --dock-morph-t`. | 2 |
| `src/components/dock/composables/useDockMorph.ts` | Settle at the scalar's first crossing. | 4 |
| `src/components/dock/composables/useDockRun.ts` | Ring-aware `occluded`, false on a run that is no port; snapping held for the glide; one glide at a time. | 3 |
| `src/components/dock/composables/dockContext.ts`, `src/components/dock/GlassDock.vue` | `DockFace collapsed` around `#collapsed`; `useDockFace()`. | 5 |
| `src/components/_shared/overlay/participation.ts` | Close on the edge that hides the trigger. | 5 |
| `src/components/tooltip/TooltipContent.vue` | Passes its close. | 5 |
| `tests-visual/release-11-0-2.spec.ts` | The fold spec reads `--dock-fade-window`. | 1 |
| `tests/components/custom/dock/GlassDock.collapse-closes-overlays.test.ts` | Two cases for `#collapsed`. | 5 |
| `tests/components/custom/dock/GlassDock.stagger.browser.test.ts` | Deleted with the stagger. | 1 |

### Placement

Every cure above is a shipped 11.1.x defect. It goes in 11.1.2, after the phone-scroll row; 11.1.1's list stays as it is.

### Hard cells for 11.2.0's measure (wi8 carries these)

1. **Layout box.** Through an open and a close the dock's layout box does not change, and nothing beside it in flow moves (item 2). Witness: atlas's figure docks at 390.
2. **No seat rides the edge.** No seat, seal or persistent region moves along the dock while the plate opens or closes: 0 px against wi8's 145 to 168 px, atlas's end-anchored figure docks' 104 px and 11.1.2's 4 px persistent seat (item 2, BM §6).
3. **No edge jump, both engines.** A start-aligned dock's fixed edge moves 0 px in the first frame in WebKit too (item 2).
4. **End steps.** The last frame of an open or a close steps in the direction of travel and is no larger than the median of the three steps before it; no edge lands against its travel (wi8's 0.5 to 0.66 px snap); no seal steps at the settle in either engine (11.1.2 leaves a fractional seal's step in WebKit, *The witness*).
5. **A press does not move the row.** A pointer press on a seat whose box is whole moves no seat. A reach on a run that does not fit glides: at least five frames, none over 2/5 of the travel (wi8's 16 px at 390).
6. **Overlays outlive no face.** An overlay opened from a face closes on the edge that hides its trigger: the expanded face on collapse, `#collapsed` on expand (item 5).
7. **The arm costs one frame's work.** Under a 4x CPU throttle in Chromium, no frame among a morph's first three is longer than twice the median of the rest, and the arm forces at most one style recalculation of the dock (item 1).
8. **The fission seat holds the plate.** The main plate stays where it rests while the seat leaves it and while it returns (daraksha, item 2).

## The witness

`tools/root/witness.mjs` builds no server. It serves each tree's `slim-dist` through `page.route`, with one browser per run and a context per cell, closing everything in `finally`.

**The trees.** Each came from `git archive release/11.1.1` with `docs/` left out, with phone-scroll's `cure.patch` applied (base) and `npm ci --ignore-scripts`; the cure tree is base with this patch. Each built `tools/root/slim/`: fourier's repro mount (`tools/mounts/fourier-dock.vue`), the harness dock page (`dock-h-closed`, and `dock-v-closed` for the vertical cell), a grouped run with a fourier-sized seal (`group-dock.vue`) and the collapsed seal in a tooltip (`tip-dock.vue`).

**What is read.**

| reading | meaning |
| --- | --- |
| pop | The largest effective opacity of any run seat at the open's first morph frame. |
| fade | A face's fade: ms from its last sample at one end to its first at the other, and the largest change between two samples at most 17.5 ms apart. |
| both | The largest min(seal, strongest run seat) in any frame. |
| drift | The largest travel of a seat's centre while it is visible (effective opacity over 0.02): the entering seats on an open, the leaving seal on an open and the leaving seats on a close. |
| seal | The seal's travel over a close while visible, then its move in the settle frame. |
| pers | The harness's persistent seat's move in the settle frame. |
| tail | ms from the scalar's first reaching 1 to the settle frame. |
| press, key | The first seat's largest move in 1.3 s after a press on the theme seat, or after a key's reach of it from About; its largest single step; frames moved. |
| tip | Whether a tooltip opened from the collapsed seal is still open 1.5 s after the hover that opened it and the dock, and how far it travelled. |
| last | The plate width's last five steps, the settle frame last. |

The full readings are `tools/root/witness-chromium-11.1.2.json` and `tools/root/witness-webkit-11.1.2.json` (both trees, the patch before the region's shift), with `witness-chromium-11.1.2-cure.json` and `witness-webkit-11.1.2-cure.json` (the patch as it stands); the tables take base from the first and the patch from the second. `python3 tools/fold/tables.py <json> [<rerun json>]` prints the tables below. The v11.1.0 readings the first witness took are kept in `tools/root/witness-chromium.json` and `witness-webkit.json`.

### Chromium

**Faces and landing** (the fourier repro, and the grouped page's seal at the settle)

| cell | tree | pop | entering fade, open: ms / largest 17.5 ms step | leaving fade, open | entering fade, close | leaving fade, close | both faces, open / close | seal at the settle (fourier / group) | tail (open / close) | open, close (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | base | 1 | – | 234 / 0.46 | 58 / 0.58 | 237 / 0.23 | 1 / 0.7 | 0.02 / 0.83 | 283 / 295 | 550, 558 |
| 1440 light | cure | 0 | 183 / 0.21 | 75 / 0.45 | 184 / 0.22 | 74 / 0.26 | 0.09 / 0.07 | 0 / 0 | – / – | 258, 267 |
| 1440 dark | base | 1 | – | 233 / 0.45 | 57 / 0.37 | 240 / 0.15 | 1 / 0.7 | 0.02 / 0.83 | 296 / 296 | 554, 553 |
| 1440 dark | cure | 0 | 182 / 0.21 | 75 / 0.45 | 176 / 0.22 | 76 / 0.25 | 0.09 / 0.08 | 0 / 0 | – / – | 258, 258 |
| 390 light | base | 1 | – | 239 / 0.15 | 58 / 0.45 | 237 / 0.21 | 1 / 0.63 | 0.02 / 0.02 | 287 / 292 | 550, 554 |
| 390 light | cure | 0 | 184 / 0.20 | 74 / 0.25 | 184 / 0.22 | 75 / 0.25 | 0.09 / 0.08 | 0 / 0 | – / – | 258, 267 |
| 390 dark | base | 1 | – | 237 / 0.15 | 55 / 0.45 | 235 / 0.18 | 1 / 0.7 | 0.02 / 0.02 | 292 / 291 | 553, 557 |
| 390 dark | cure | 0 | 182 / 0.20 | 74 / 0.25 | 183 / 0.20 | 74 / 0.26 | 0.09 / 0.09 | 0 / 0 | – / – | 258, 267 |

**Drift, press and key**

| cell | tree | entering seats' drift, open (fourier / group / harness) | leaving face's drift (seal on open / seats on close, fourier) | seal's drift, close (fourier / group) | harness persistent seat at the settle | press: move, largest step, frames | key: move, largest step, frames | run fits / overflow |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | base | 4.16 / 14.69 / 3.85 | 3.91 / 3.93 | 3.82 / 3.81 | 0.97 | -4, 4, 1 | -4, 4, 1 | True / auto |
| 1440 light | cure | 0.02 / 0 / 0 | 0 / 0 | 0 / 0 | 0.13 | 0, 0, 0 | 0, 0, 0 | True / visible |
| 1440 dark | base | 4.15 / 14.69 / 3.85 | 3.91 / 3.91 | 3.82 / 3.81 | 0.97 | -4, 4, 1 | -4, 4, 1 | True / auto |
| 1440 dark | cure | 0.02 / 0 / 0 | 0 / 0 | 0 / 0 | 0.09 | 0, 0, 0 | 0, 0, 0 | True / visible |
| 390 light | base | 4 / 15.64 / – | 3.89 / 6.63 | 3.82 / 3.82 | – | -14, 14, 1 | -14, 14, 1 | False / auto |
| 390 light | cure | 0 / 0 / – | 0 / 0 | 0 / 0 | – | -14, 1, 14 (8.4 ms) | -14, 1, 14 (8.1 ms) | False / auto |
| 390 dark | base | 4 / 15.64 / – | 3.89 / 6.55 | 3.82 / 3.82 | – | -14, 14, 1 | -14, 14, 1 | False / auto |
| 390 dark | cure | 0 / 0 / – | 0 / 0 | 0 / 0 | – | -14, 1, 14 (9.2 ms) | -14, 1, 14 (8.4 ms) | False / auto |

**The harness page's persistent seat** (its step into the first frame, and its largest step, in px)

- 1440 light cure: open 0, largest 6.49; close 0, largest 5.83
- 1440 dark cure: open 0, largest 6.34; close 0, largest 6.04

**Last five plate-width steps into the settle frame** (fourier repro)

- 1440 light base: open [0, 0, 0, 0, 0.03]; close [0, 0, 0, 0, 0]; long frames in the close []
- 1440 light cure: open [2.73, 2.17, 1.72, 1.3, 0.94]; close [-1.97, -1.97, -1.26, -0.89, -0.06]; long frames in the close []
- 1440 dark base: open [0, 0, 0, 0, 0.03]; close [0, 0, 0, 0, 0]; long frames in the close []
- 1440 dark cure: open [2.28, 2.53, 1.57, 1.36, 1.12]; close [-2.6, -2.1, -1.65, -1.24, -0.72]; long frames in the close []
- 390 light base: open [0, 0, 0, 0, 0]; close [0, 0, 0, 0, 0]; long frames in the close [25]
- 390 light cure: open [1.05, 1.19, 0.78, 0.66, 0.42]; close [-1.03, -0.78, -0.61, -0.39, -0.04]; long frames in the close []
- 390 dark base: open [0, 0, 0, 0, 0]; close [0, 0, 0, 0, 0]; long frames in the close []
- 390 dark cure: open [1.28, 0.96, 0.76, 0.62, 0.5]; close [-1.02, -0.8, -0.6, -0.38, -0.04]; long frames in the close []

**The collapsed seal's tooltip** (tip page, 1440)

- 1440 light base: opened True, open 1.5 s later True, last open at 1507.4 ms, travel 112 px
- 1440 light cure: opened True, open 1.5 s later False, last open at 59.1 ms, travel 0 px
- 1440 dark base: opened True, open 1.5 s later True, last open at 1503.6 ms, travel 112 px
- 1440 dark cure: opened True, open 1.5 s later False, last open at 59.9 ms, travel 0 px

**Extra cells** (1440 light)

- reduced motion base: width steps open [671.03] close [-671.03]; fades open in 202 / 0.10 out 202 / 0.10, close in 205 / 0.10 out 205 / 0.10; frames with the morph flag 0 / 0
- reduced motion cure: width steps open [671.03] close [-671.03]; fades open in 201 / 0.09 out 201 / 0.10, close in 200 / 0.10 out 200 / 0.10; frames with the morph flag 0 / 0
- vertical base: pop 0.124, entering seats' drift 4.07, leaving seal's drift on open 4.01, seal's drift on close 5.27, leaving seats' drift on close 1.57, seal at the settle -1.27, entering fade 73 / 0.88, leaving fade on close 240 / 0.27, open 556.2 ms, close 557 ms, last steps [0, 0, 0, 0, 0] / [0, 0, 0, 0, 0]
- vertical cure: pop 0, entering seats' drift 0, leaving seal's drift on open 4, seal's drift on close 4, leaving seats' drift on close 0, seal at the settle 0, entering fade 183 / 0.21, leaving fade on close 74 / 0.25, open 266.9 ms, close 266.2 ms, last steps [0.4, 0.43, 0.27, 0.19, 0] / [-0.38, -0.43, -0.26, -0.17, -0.02], persistent seat first / largest step open 0 / 0.7, close 0 / 0.37

### WebKit (under `guarded --exclusive webkit`)

**Read.** Base is `witness-webkit-11.1.2.json`; the patch as it stands is `witness-webkit-11.1.2-cure.json`, a run taken under machine load (load average 33 to 42), its frames often 20 to 50 ms, so its 17.5 ms step readings count fewer pairs. WebKit agrees with Chromium on every cured reading, with three differences. No cure reading breaks the 0.4 step bound (the largest is 0.35). On 11.1.1 a press at 1440 already moves no seat in WebKit, while a key's reach moves the row 4 px in one frame as in Chromium; v11.1.0's press moved it 4 px (`witness-webkit.json`). The grouped page's seal still steps 0.49 px at the close's settle at 1440 (base 1.31 px), under one device pixel at the witness's 2x scale; it is not rooted here, and hard cell 4 carries it. Under reduced motion the loaded run read no two frames within 17.5 ms; the run before it, of the patch without the region's shift (which a reduced-motion change never writes, since it never sets `[data-morphing]`), read both trees crossing over 197 to 213 ms in steps of at most 0.09.

**Faces and landing** (the fourier repro, and the grouped page's seal at the settle)

| cell | tree | pop | entering fade, open: ms / largest 17.5 ms step | leaving fade, open | entering fade, close | leaving fade, close | both faces, open / close | seal at the settle (fourier / group) | tail (open / close) | open, close (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | base | 1 | – | 243 / 0.16 | 76 / 0.00 | 246 / 0.19 | 1 / 0.57 | 0 / 1.31 | 298 / 325 | 560, 592 |
| 1440 light | cure | 0 | 185 / 0.35 | 97 / 0.10 | 197 / 0.19 | 89 / 0.22 | 0.09 / 0.09 | 0 / 0.49 | – / – | 276, 300 |
| 1440 dark | base | 1 | – | 237 / 0.09 | 55 / 0.33 | 251 / 0.14 | 1 / 0.7 | 0 / 1.31 | 287 / 317 | 554, 579 |
| 1440 dark | cure | 0 | 183 / 0.21 | 85 / 0.22 | 182 / 0.20 | 82 / 0.24 | 0 / 0 | 0 / 0.49 | – / – | 268, 292 |
| 390 light | base | 1 | – | 240 / 0.17 | 72 / 0.30 | 245 / 0.15 | 1 / 0.68 | 0 / 0 | 299 / 287 | 561, 568 |
| 390 light | cure | 0 | 186 / 0.21 | 96 / 0.33 | 184 / 0.22 | 95 / 0.27 | 0.03 / 0.06 | 0 / 0 | – / – | 280, 284 |
| 390 dark | base | 1 | – | 242 / 0.24 | 69 / 0.37 | 236 / 0.16 | 1 / 0.66 | 0 / 0 | 291 / 300 | 554, 568 |
| 390 dark | cure | 0 | 173 / 0.27 | 84 / 0.24 | 183 / 0.21 | 93 / 0.24 | 0 / 0.08 | 0 / 0 | – / – | 279, 282 |

**Drift, press and key**

| cell | tree | entering seats' drift, open (fourier / group / harness) | leaving face's drift (seal on open / seats on close, fourier) | seal's drift, close (fourier / group) | harness persistent seat at the settle | press: move, largest step, frames | key: move, largest step, frames | run fits / overflow |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | base | 8.64 / 12.65 / 3.82 | 3.86 / 3.99 | 3.79 / 3.78 | 0.97 | 0, 0, 0 | -4, 4, 1 | True / auto |
| 1440 light | cure | 0 / 0 / 0 | 0 / 0 | 0 / 0.49 | 0.19 | 0, 0, 0 | 0, 0, 0 | True / visible |
| 1440 dark | base | 9.86 / 14.64 / 3.82 | 3.91 / 3.99 | 3.79 / 3.78 | 0.97 | 0, 0, 0 | -4, 4, 1 | True / auto |
| 1440 dark | cure | 0 / 0 / 0 | 0 / 0 | 0 / 0.49 | 0.21 | 0, 0, 0 | 0, 0, 0 | True / visible |
| 390 light | base | 4 / 15.59 / – | 3.89 / 6.96 | 3.79 / 3.78 | – | -14, 14, 1 | -14, 14, 1 | False / auto |
| 390 light | cure | 0 / 0 / – | 0 / 0 | 0 / 0 | – | -14, 3, 8 (7 ms) | -14, 2, 10 (16 ms) | False / auto |
| 390 dark | base | 4 / 15.59 / – | 3.86 / 6.95 | 3.79 / 3.78 | – | -14, 14, 1 | -14, 14, 1 | False / auto |
| 390 dark | cure | 0 / 0 / – | 0 / 0 | 0 / 0 | – | -14, 2, 10 (9 ms) | -14, 2, 10 (16 ms) | False / auto |

**The harness page's persistent seat** (its step into the first frame, and its largest step, in px)

- 1440 light cure: open 0, largest 31.5; close 0, largest 16.35
- 1440 dark cure: open 0, largest 11.76; close 0, largest 12.95

**Last five plate-width steps into the settle frame** (fourier repro)

- 1440 light base: open [0, 0, 0, 0, -0.37]; close [0, 0, 0, 0, 0]; long frames in the close [60, 25, 25, 26, 46]
- 1440 light cure: open [12.34, 6.09, 5.35, 2.54, 0.75]; close [-14.29, -6.25, -4.57, -2.97, -1.46]; long frames in the close [45, 45]
- 1440 dark base: open [0, 0, 0, 0, -0.37]; close [0, 0, 0, 0, 0]; long frames in the close [45, 32]
- 1440 dark cure: open [14.46, 8.24, 6.27, 3.91, 2.13]; close [-9.81, -6.43, -4.03, -2.26, -0.04]; long frames in the close [51, 26]
- 390 light base: open [0, 0, 0, 0, 0]; close [0, 0, 0, 0, 0]; long frames in the close [48, 25]
- 390 light cure: open [4.86, 3.21, 1.93, 1.4, 0.02]; close [-5.33, -3.14, -2.14, -1.29, -0.23]; long frames in the close [38]
- 390 dark base: open [0, 0, 0, 0, 0]; close [0, 0, 0, 0, 0]; long frames in the close [59, 26]
- 390 dark cure: open [4.62, 3.29, 1.99, 1.29, 0.23]; close [-4.7, -3.8, -2.27, -1.31, -0.41]; long frames in the close [41]

**The collapsed seal's tooltip** (tip page, 1440)

- 1440 light base: opened True, open 1.5 s later True, last open at 1510 ms, travel 112 px
- 1440 light cure: opened True, open 1.5 s later False, last open at 59 ms, travel 0 px
- 1440 dark base: opened True, open 1.5 s later True, last open at 1500 ms, travel 112 px
- 1440 dark cure: opened True, open 1.5 s later False, last open at 61 ms, travel 0 px

**Extra cells** (1440 light)

- reduced motion base: width steps open [671.63] close [-671.63]; fades open in 203 / 0.09 out 213 / 0.09, close in 201 / 0.07 out 201 / 0.07; frames with the morph flag 0 / 0
- reduced motion cure: width steps open [671.63] close [-671.63]; fades open in 233 / 0.00 out 233 / 0.00, close in 333 / 0.00 out 224 / 0.00; frames with the morph flag 0 / 0
- vertical base: pop 0.124, entering seats' drift 6.97, leaving seal's drift on open 4.01, seal's drift on close 5.27, leaving seats' drift on close 1.64, seal at the settle -1.27, entering fade 57 / 0.36, leaving fade on close 241 / 0.17, open 557 ms, close 564 ms, last steps [0, 0, 0, 0, 0] / [0, 0, 0, 0, 0]
- vertical cure: pop 0, entering seats' drift 0, leaving seal's drift on open 4, seal's drift on close 4, leaving seats' drift on close 0, seal at the settle 0, entering fade 200 / 0.00, leaving fade on close 101 / 0.00, open 301 ms, close 303 ms, last steps [16.84, 9.68, 4.66, 2.02, 0.51] / [-16.58, -9.3, -4.66, -2.06, -0.47], persistent seat first / largest step open 0 / 1.07, close 0 / 1.47

## Sites at 11.1.2

| site | glass | must change at the bump | its own to cure now |
| --- | --- | --- | --- |
| fourier.babb.dev | 11.1.0 | Nothing. The Account `div.contents` fades with the face, the `.page-seats` group no longer scales, the seal lands on its rest, and the theme press and a key's reach move nothing at 1440. | Item 5 needs the owner's reading first. Moving the theme seat's `title` (`DarkModeToggle.vue:35`) to glass's `Tooltip` is recommended. |
| color.babb.dev (value.js) | 11.1.0 | Nothing; its `DockLayerGroup` no longer scales open from its centre. | – |
| keyframes.babb.dev | 11.1.0 | Nothing; its collapsed seal's tooltip now closes as the dock opens. | keyframes.js's first frame step, `src/animation/physics/playback.ts:242` (item 1). |
| daraksha.babb.dev | 11.0.2 | The bump from its 11.0.2 pin brings items 1, 3, 4 and glass's half of 2. | Its fission row's re-centring, `SiteDock.vue:476-488`: 58.95 px of the plate's drift (item 2). |
| glass.babb.dev | master | Nothing; the bottom dock's `div.contents` group fades with the face. | – |
| atlas | 10.1.2 | These cures land on the 11 line; atlas has them when it moves to 11.1.2. | Its figure dock's lift out of the row ends when the close starts (`PlateDock.vue:343`, `ChartFrame.css:441-473`): hold it until glass's morph has landed. Its rail's crest, its disc press and its pick-then-mount long frames are its own (`inbound/atlas-2026-11-23/README.md`, R1, R3, L1). |
| gaggle | 11.1.0 | Nothing; its dock never folds. A run a few px over its port (gaggle's at 320 px) now glides to a pressed seat. | Its G1 is fixed on its side (the row fits at 390 and 360). |
| Home Assistant (glass-ha) | 11.1.0 | Nothing; its dock never folds (`collapse: false`), so the fold's cures do not reach it, and its `--dock-collapsed-padding` (`frontend/src/styles/scale.css:60`) is read only by a folding dock. The press and fitting-run cures do. | – |

A site that set `--dock-stagger-window-size` or `--dock-stagger-step` would set nothing after the bump, and none at its main ref does. The window's knob is now `--dock-fade-window`.

## Checks

On the patched tree:

- `vue-tsc --noEmit -p tsconfig.src.json` is clean.
- Each unit file that reads what the patch changes passed alone (vitest, happy-dom), on the patch as it stands:

  | file | tests |
  | --- | --- |
  | `GlassDock.collapse-closes-overlays.test.ts` | 8 of 8 (the two new cases fail on base) |
  | `dockMorphMeasure.test.ts` | 28 of 28 |
  | `g-dock-lattice.test.ts` | 33, plus 1 expected fail |
  | `DockLayerSwitcher.a11y.test.ts` | 14 of 14 |
  | `GlassDock.run-mark.test.ts` | 9 of 9 |
  | `GlassDock.click-integrity.test.ts` | 8 of 8 |
  | `GlassDock.motion-parity.test.ts` | 5 of 5 |
  | `GlassDock.scroll-overflow.test.ts` | 5 of 5 |
  | `GlassDock.press-keepalive.test.ts` | 3 of 3 |

- `tests-visual/release-11-0-2.spec.ts -g "fold · a"`, the fold cells that bound each face's step by `--dock-fade-window`: 5 of 5 pass in headless Chromium (`chromium-headless-new`); in Playwright's WebKit (`webkit-2311`) 4 pass and the fifth is skipped by the spec, which counts layouts over CDP.

The browser suite (`vitest.browser.config.ts`) was not run.

## Not run

- **No real Safari or headed Chrome.** fourier's native tooltip (item 5) cannot be read here; the machine law forbids safaridriver and headed browsers.
- **A capsule seat's frost while its pane fades.** A pane's opacity below 1 makes it the backdrop root for a capsule seat's `backdrop-filter` inside it, so the capsule's frost can land when the fade ends. 11.1.x's leaving pane already did this on every close. Neither headless lane draws backdrop blur; it needs the GPU lane or Safari.
- **The harness page at 390.** It is wider than the viewport, and its tap did not open it.
- **Live sites with the patch.** Live sites are read-only, so the patch was witnessed on the repro, the harness page, the grouped page and the tooltip page.
- **A fast key traverse of a run that does not fit.** The one-glide rule is read on single reaches only.
- **The arm's cost on wi8.** Not traced.
- **A reversal mid-morph with a persistent region.** The region's shift is written only for a morph that starts unscaled; a reversal starts scaled and holds its painted box by its origin, as before. No cell reverses a morph.
- **WebKit on an idle machine after the region's shift.** Its last run was taken under load (frames often 20 to 50 ms); the run before it, of the patch without the shift, is kept beside it for the readings the shift does not touch.

## Second challenge, round 1 (2026-11-28)

Built by a workflow seat (claude-opus-5-5) from the fold's accepted list: value.js's items 2, 6, 8, 9, 10, 11(b), 11(d), 13 and 15 (`inbound/value-js-2026-11-24-four-sites.md`), the owner's rail end (`inbound/owner-2026-11-23-rail-end.md`) and LF-56.

**Base.** `v11.1.1` itself: `git archive v11.1.1 -- . ':(exclude)docs'`, nothing applied, `node_modules` a symlink to the main checkout. The phone-scroll patch is no longer under the base. `cure-11.1.2.patch` is the cure tree's `git diff` against it: `git apply --check` is clean on a fresh archive, and `patch -p1` applies it with no fuzz and no offset.

### What changed

| item | change | files |
| --- | --- | --- |
| 2 | The face content's clip reads the directional `--dock-expand-t`, as the panes do; it read `--dock-morph-t`, which runs 0 to 1 both ways. | `dock/styles/crossfade.css` |
| 6 | Each spring easing is sampled until its spring is within 0.1 %, and its clock is that horizon: the last out-of-band time × 49/48 (the last stop sits at 48/49 of the clock), rounded up to 10 ms. `--spring-<name>-settle`, and so `-duration`, is that horizon. The exit clocks keep their values: each is 0.6 × the row's band settle, written as its seconds. The header mirror gains a `clock` column; LAW 0's text now says what the band gates (whether a peak is visible), since every curve now carries its physical peak. The entrance register's engine-free solve follows the horizon; the field control's press curve is put on its own clock (`--spring-press-duration`; it rode `--duration-control`, 0.12 s, which matched the old horizon by chance). | `scripts/regen-spring-tokens.mjs`, `motion/spring/springProjection.ts`, `springPresets.ts`, `tokens/scheme-spring.css` (regenerated), `motion/reveal/entranceRegister.ts`, `_shared/field/control.css` |
| 8 | Under reduced motion the faces trade on `--dock-fade-reduced` (0.14 s), in place. | `dock/styles/shell.css`, `layers.css` |
| 9 | The scheme flip stamps `data-glass-scheme-flip` on the root for two frames, and in that window the dock controls' colour clock (`--dock-motion-fast`) is 0 s, so their words and glyph change on the frame the page does. | `composables/dark/useGlobalDark.ts`, `dock/styles/index.css` |
| 10 | GlassDock stamps `data-summary` from a MutationObserver on the summary, and fades new content in (`--duration-fast`, WAAPI opacity) when it arrives on the folded face at rest; an arriving morph cancels the fade. | `dock/GlassDock.vue` |
| 11(b) | `PopoverContent` places against its own root's trigger when no `reference` or `PopoverAnchor` names another: a trigger wrapped in a Tooltip registers with the Tooltip's popper root, and the popover's own root was left with no anchor. | `popover/PopoverContent.vue` |
| 11(d) | Witnessed only: glass's tooltips pass from seat to seat on both trees and in both engines (the next seat's tooltip opens 46 to 78 ms after the pointer reaches it), so nothing is built. | – |
| 13 | (a) `useAurora` releases its runtime once the canvas has left the page (at once without a leave transition, at the leave's end with one). (b) The root fades in from clear on mount over `--duration-slow`; reduced motion drops it. | `aurora/composables/useAurora.ts`, `aurora/Aurora.vue` |
| 15 | The seven summary-emptiness rules read `[data-summary]` and `[data-persistent]`, stamped on the root by GlassDock; the run's five `:has(> .dock-run-mark)` rules read `[data-marked]`. Each attribute rule names `data-summary` twice to keep the specificity of the `:has()` it replaces; at one less, run.css's region margin won and the empty-summary pill was 6 px wider (witnessed, then fixed). | `dock/GlassDock.vue`, `dock/styles/morph.css`, `run.css` |
| rail end | A vertical dock's `--dock-padding-block` defaults to its `--dock-padding-inline` (density.css), so the end pad equals the side pad. A page that sets its own block pad keeps it. The first version wrote the vertical rule's `padding-block` from the inline token, which would have overridden atlas's own `--dock-padding-block: 0.875rem` (`platform/chrome/dock/Dock.css:52`, inline 0 px); the token default leaves it alone. | `dock/styles/density.css`, `morph.css` |
| LF-56 | The press-outside test, the seat-press test and the touch gate read `event.composedPath()`; `isTeleportedTarget` takes the event and walks its path. | `dock/composables/useDockState.ts`, `_shared/overlay/isTeleportedTarget.ts`, `composables/dom/useTouchGate.ts` |
| – | `useInDockFace` (added by the first round, read nowhere) is deleted: the export-reach gate named it. | `dock/composables/dockContext.ts` |

Tests changed with them: `GlassDock.shadow-root-press.test.ts` (new; 1 of 2 fails on v11.1.1), a last-step case in `springProjection.test.ts` (fails on v11.1.1: press steps 2.4 %), the exit-clock readers in `dissolve.test.ts` and `route-motion.test.ts` (the world:foreground figure for `zoom` is now 1.075, 0.72 s over 0.67 s), and the selector readers in `GlassDock.run-mark.test.ts`, `dock-hover-corner.test.ts`, `collapsed-rim-fills-pill.test.ts` and `forms-seam.test.ts`.

`data-morphing` stays the public landing signal; nothing here renames or retimes it.

### The probe

`tools/second/probe.mjs` (mounts in `tools/second/mounts/`, built into each tree's `slim-dist` by `tools/root/slim/build.sh`; one browser per run, a context per cell, everything closed in `finally`; `tools/second/summary.py` prints a run). Readings: `tools/second/readings/probe-chromium.json` and `probe-webkit.json`. 1440 × 900, light.

| cell | what is read | v11.1.1, Chromium | cure, Chromium | v11.1.1, WebKit | cure, WebKit |
| --- | --- | --- | --- | --- | --- |
| 2 | the active face's visible share through a fold | starts 0, ends 1, rises 24 times | starts 1, ends 0.001, rises 0 times | starts 0, ends 1, rises 15 times | starts 1, ends 0, rises 0 times |
| 9 | after the page's theme flips: plate, a word seat, the glyph reach their final colour | plate 0 ms, word 207 ms, glyph 0 ms | plate 0 ms, word 0 ms, glyph 0 ms | plate 0 ms, word 205 ms, glyph 0 ms | plate 0 ms, word 0 ms, glyph 0 ms |
| 10 | folded summary filled after empty: its opacity | first frame 1, full at once | first frame 0, full after 185 ms | first frame 1, full at once | first frame 0, full after 195 ms |
| 10 | folded summary's content swapped | stays at 1 | drops to 0, fades in | stays at 1 | drops to 0, fades in |
| 8 | reduced motion: each face's fade; the plate | open 202 ms, fold 207 ms; width in 1 step | open 140 ms, fold 146 ms; width in 1 step | open 215 ms, fold 208 ms; width in 1 step | open 151 ms, fold 152 ms; width in 1 step |
| 11(b) | Tooltip-wrapped popover trigger pressed: the content | off screen at (0, -144) | 4 px below, end 0 px | off screen at (0, -144) | 4 px below, end 0 px |
| 11(d) | seat to seat at 700/300 ms: the second seat's tooltip | opens after 46 ms | opens after 54 ms | opens after 73 ms | opens after 78 ms |
| rail end | vertical dock, current seat's disc: px from the end / from the side | pill 12/16, rounded 12/16, own pad 18/16 | pill 16/16, rounded 16/16, own pad 18/16 | pill 12/16, rounded 12/16, own pad 18/16 | pill 16/16, rounded 16/16, own pad 18/16 |
| rail end | horizontal dock, the same (measured, not cured) | 16/12 | 16/12 | 16/12 | 16/12 |
| 13(a) | Aurora in a 600 ms leave: the context's release | released at 0 ms, canvas in the page; canvas left at 615 ms | released at 619 ms, canvas out of the page; canvas left at 617 ms | released at 0 ms, canvas in the page; canvas left at 634 ms | released at 630 ms, canvas out of the page; canvas left at 622 ms |
| 13(b) | Aurora shown: the root's opacity | first frame 1 | first frame 0, full after 402 ms | first frame 1 | first frame 0, full after 401 ms |
| LF-56 | dock in an open shadow root | seat press: folded, menu open; outside press: folded | seat press: open, menu open; outside press: folded | seat press: folded, menu open; outside press: folded | seat press: open, menu open; outside press: folded |
| 15 | eight folded docks' boxes, v11.1.1 against the cure | 8 of 8 docks identical | | 8 of 8 docks identical | |

"own pad" is a rail that sets `--dock-padding-block: 0.875rem` itself, as atlas's does; it keeps that pad on both trees. In both engines a press on the shadow-rooted dock's seat opened its menu on v11.1.1 too, but the dock folded under it.

`probe-chromium.json` ran on a cure build whose spring clocks were split across two tokens, a version taken back (below); every clock and curve it reads had the same values. The cure page was then rebuilt from the final tree, and `probe-chromium-final-spring.json` re-reads its springs, its ends and its folded boxes there, to the same figures. The WebKit probe and both witness runs used the final build.

The springs, read by seeking each paused transition (157 px glide; px; WebKit reads the same figures to 0.001 px):

| spring | clock, v11.1.1 | step into the end | largest change in 16.7 ms, last quarter | clock, cure | step into the end | largest change in 16.7 ms, last quarter | peak past the end |
| --- | --- | --- | --- | --- | --- | --- | --- |
| press | 120 ms | 3.80 | 11.19 | 280 ms | 0.12 | 0.47 | 2.38 |
| present | 200 ms | 3.85 | 5.22 | 330 ms | 0.16 | 0.37 | 0 |
| dock | 210 ms | 4.21 | 6.21 | 430 ms | 0.14 | 0.16 | 0.47 |
| panel | 450 ms | 0.96 (from above) | 1.16 | 670 ms | 0.14 | 0.15 | 6.60 |
| bloom | 370 ms | 0.88 | 1.84 | 580 ms | 0.15 | 0.15 | 0.24 |
| world | 570 ms | 0.87 | 0.93 | 720 ms | 0.16 | 0.19 | 0 |

The press, dock and bloom curves now carry their physical peaks (1.5 %, 0.3 %, 0.15 %), each inside its row's band, so LAW 0's "lands dead" still holds at each row's amplitude.

**Item 15's trace.** On the probe's page alone, no dock rule invalidates a subtree on either tree: an insertion outside a dock reaches no `:has()` subject. With one site-style root rule added (`:root:has(.r2-flag[data-on]) .glass-dock`, the shape of daraksha's `ControlsSeat.vue:238`), the root becomes a `:has()` subject and every insertion reaches it. Then, over 12 insertions and 12 removals:

| tree | subtree invalidations from a dock rule | elements restyled per insertion (page: 192) |
| --- | --- | --- |
| v11.1.1 | 24, from `.glass-dock.collapsed:has(.dock-layer--summary:empty) .dock-persistent > *` and the two `.dock-run:has(> .dock-run-mark)` rules ending in `> *` and `[data-glass-dock-seat] *` | 214 to 215 |
| cure | 0 | 11 to 12 |

On the cure the trace names no dock rule; what each insertion still restyles is the inserted node, its ancestors and rules that end in their own subject.

**The sweep** (`:has()` in `src/`). The criterion: an argument made of classes, attributes and tags is narrowed by Chromium's features, so an insertion reaches it only when the inserted node carries one; `:empty`, the other structural pseudo-classes and `:not()` inside the argument cannot be narrowed; a universal after the `:has()` spreads the restyle to a subtree.

| rule | verdict |
| --- | --- |
| `morph.css`, the seven summary rules | cured (attributes) |
| `run.css`, the five `:has(> .dock-run-mark)` rules | cured (`data-marked`) |
| `run.css`, `.dock-run:has(> :not(.dock-run-mark))` and its `::before`/`::after` | stays: the subject is the run, with nothing after it, so an insertion restyles the run's own box |
| `run.css`, `.dock-layers:has(+ .dock-persistent-end)` | stays: a class argument on a sibling |
| `shell.css`, `:not(:has(.is-press-keepalive))` | stays: a class argument |
| `grasp.css`, `glass/dock.css` plate carriers; card, configurator, number field, slider, sheet, dialog, tabs drag, surfaces | stay: class and attribute arguments |
| `sortable-list`, `:not(:has(…)) > :not(…)` | stays: bounded to a row's children, class arguments |
| `glass-atom`, `.badge-atom--bare > :not(svg, :has(svg))` | stays: a tag argument, ending in its subject's children |
| `deck/styles/capture.css`, `:root:has([data-slot="deck-stage"])` | stays: an attribute argument, inside the print capture block; it is also the kind of root rule that exposes the rules above |

**Apply with the colour-mix lane.** The plate's host colour-mix arm is the colour-mix lane's, and this patch carries none of it: the two patches share no file. On a fresh v11.1.1 archive the cure applies alone, before and after `design/colormix-crash/cure.patch`, and with the colour-mix patch and each of `audit/phone-scroll/cure.patch`, `audit/phone-scroll/scrim.patch` and `design/overflow/cure.patch`. Those three conflict among themselves (phone-scroll with scrim, phone-scroll with overflow, in the sheet), without this patch.

### The first round's witness, re-read on v11.1.1

`tools/root/witness.mjs` on the new base and the cure, built from the same trees as the probe (`tools/second/readings/witness-chromium.json`, `witness-webkit.json`). The fourier repro:

| cell | tree | pop | leaving fade, open | entering fade, close | both faces, open / close | tail, open / close (ms) | open, close (ms) | entering seats' drift, open | press: move | key: move | tooltip open at the end |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | base | 1 | 238 / 0.24 | 60 / 0.3 | 1 / 0.68 | 292 / 295 | 553, 556 | 8.3 | -4 | -4 | True |
| 1440 dark | base | 1 | 239 / 0.23 | 61 / 0.32 | 1 / 0.67 | 292 / 295 | 553, 556 | 8.87 | -4 | -4 | True |
| 390 light | base | 1 | 234 / 0.14 | 58 / 0.33 | 1 / 0.68 | 294 / 290 | 552, 554 | 4 | -14 | -14 | – |
| 390 dark | base | 1 | 237 / 0.14 | 58 / 0.29 | 1 / 0.66 | 296 / 296 | 557, 555 | 4 | -14 | -14 | – |
| 1440 light | cure | 0 | 74 / 0.47 | 187 / 0.19 | 0 / 0.04 | – / – | 262, 262 | 0.02 | 0 | 0 | False |
| 1440 dark | cure | 0 | 75 / 0.49 | 179 / 0.22 | 0.06 / 0.08 | – / – | 260, 257 | 0.02 | 0 | 0 | False |
| 390 light | cure | 0 | 72 / 0.24 | 179 / 0.2 | 0.09 / 0.08 | – / – | 258, 259 | 0 | -14 | -14 | – |
| 390 dark | cure | 0 | 77 / 0.27 | 176 / 0.19 | 0.04 / 0.09 | – / – | 261, 258 | 0 | -14 | -14 | – |

The grouped page: the entering seats' drift on an open is 14.69 px at 1440 and 15.64 px at 390 on v11.1.1, 0 on the cure, and the close lands in 257 to 265 ms against 549 to 555. The harness page's persistent seat steps 0.97 px at the settle on v11.1.1 and 0.07 to 0.08 px on the cure. At 390 the row is wider than the dock, so a press on the theme seat still brings it 14 px: on v11.1.1 in one frame, on the cure over 13 to 14 frames of at most 2 px. Under reduced motion both trees land the width in one step and cross the faces, v11.1.1 over 197 to 205 ms, the cure over 143 to 147 ms. The readings match the first round's, which ran on 11.1.1 with the phone-scroll patch under it.

In Playwright's WebKit:

| cell | tree | pop | leaving fade, open | entering fade, close | both faces, open / close | tail, open / close (ms) | open, close (ms) | entering seats' drift, open | press: move | key: move | tooltip open at the end |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | base | 1 | 243 / 0.18 | 59 / 0.27 | 1 / 0.64 | 287 / 310 | 559, 582 | 8.65 | -4 | -4 | True |
| 1440 dark | base | 1 | 256 / 0.2 | 63 / 0.25 | 1 / 0.67 | 295 / 294 | 566, 567 | 9.68 | -4 | -4 | True |
| 390 light | base | 1 | 243 / 0.11 | 62 / 0.26 | 1 / 0.7 | 296 / 297 | 569, 566 | 4 | -14 | -14 | – |
| 390 dark | base | 1 | 254 / 0.14 | 61 / 0.28 | 1 / 0.71 | 296 / 283 | 564, 556 | 4 | -14 | -14 | – |
| 1440 light | cure | 0 | 83 / 0.26 | 192 / 0.18 | 0.09 / 0.08 | – / – | 281, 276 | 0 | 0 | 0 | False |
| 1440 dark | cure | 0 | 88 / 0.23 | 194 / 0.19 | 0.09 / 0.08 | – / – | 267, 272 | 0 | 0 | 0 | False |
| 390 light | cure | 0 | 91 / 0.23 | 191 / 0.23 | 0.08 / 0.06 | – / – | 271, 280 | 0 | -14 | -14 | – |
| 390 dark | cure | 0 | 86 / 0.27 | 193 / 0.2 | 0.08 / 0.03 | – / – | 265, 282 | 0 | -14 | -14 | – |

The grouped page's drift is 14.64 and 15.59 px on v11.1.1 and 0 on the cure; its seal steps 1.31 px at the settle at 1440 on v11.1.1 and 0.49 px on the cure. The harness page's persistent seat steps 0.97 px on v11.1.1 and 0.10 to 0.25 px on the cure. At 390 the cure glides the theme seat's 14 px over 10 to 11 frames of at most 3 px. Under reduced motion the cure crosses the faces over 139 to 162 ms (v11.1.1: 224 to 268 ms), with the width in one step on both.

### Item 6 reaches every reader of a spring's clock

The item asks for each spring's sampled duration to run until it settles within 0.1 %, in the generator. That clock is `--spring-<name>-settle` and its tempo reader `-duration`, so every reader of either moves with it: press 0.12 → 0.28 s, present 0.20 → 0.33, dock 0.21 → 0.43, panel 0.45 → 0.67, bloom 0.37 → 0.58, world 0.57 → 0.72. A transition that replays a spring on its own clock moves as before until its end, where it no longer steps. A bezier, a linear animation or a delay on one of those clocks runs longer:

- in glass: `glass/grasp.css:202,206`; `utilities/btn.css:87` (the disclosure chevron); `slider/styles.css:318,524`; `dialog/styles.css:252` (the rebuff flash, 0.12 → 0.28 s); `expandable-container/styles.css:17,58`; `dock/styles/cta-seat.css:65,75`; `glass/reveal.css`'s fade and blur legs on the register clock (overlay 0.45 → 0.67 s, menu 0.20 → 0.33 s); HandMark's per-line delay; `liquid-enter.css`'s 0.618 overlap; the viz cascade's cap; and the press scale under `.motion-calm`, a bezier on the press clock;
- at the sites: named in `SITES.md`.

A second set of tokens, the band settle tempo-scaled, would keep those readers' lengths, but each reader would then have to be moved to it, glass's and the sites'. A version that made `-settle` the band settle and added a horizon token for the curve was built and taken back: Home Assistant re-declares `--spring-<name>-settle` from its theme and zeroes it under reduced motion (`frontend/src/styles/motion/tokens.css:32-37`, `:52-60`), and with `-duration` reading another token its springs would have kept running for reduced-motion users. As built, Home Assistant's chain holds once its theme is regenerated. This is left to the owner.

### Checks

- `vue-tsc --noEmit -p tsconfig.src.json`: clean.
- Unit files on the cure (vitest, happy-dom, `--maxWorkers=2`): `tests/components/custom/dock` and `tests/components/dock` (269 tests; the only failures are the two selector readers above, then fixed), `tests/composables/motion`, `tests/styles`, `tests/components/custom/aurora`, `tests/composables/dark`, `useTouchGate`, dialog, menu, `_shared`, handmark, select, the popover, tooltip and theme-toggle contracts. The failures left are the same on v11.1.1 and read files the archive leaves out or a build it does not make: `docs/` (`dissolve.test.ts`'s reduced-motion case), `dist/` (`backdrop-prefix-normalization`, `public-surface`'s built-artifact rows), `dist-demo` and git (`tests/gates`: boot-graph, gate-register, ci-sparse-checkout, the lightningcss polyfill).
- `GlassDock.shadow-root-press.test.ts`: 1 of 2 fails on v11.1.1, 2 of 2 pass on the cure. happy-dom does not retarget a composed event at the document, so the press is dispatched on the host with the path the engine gives; the browser probe presses a real shadow-rooted dock.

### Not run

- **Reduced motion's band in WebKit.** The faces cross on a 0.14 s clock; measured from the last frame at one end to the first at the other, the probe reads 140 to 146 ms in Chromium and 151 to 152 ms in WebKit, whose frames came further apart. Nothing travels on either tree.
- **Item 15's trace in WebKit.** The trace reads Chromium's invalidation tracking over CDP; WebKit has no such record. The folded boxes were read in both engines.
- **Real Safari, headed browsers.** Not allowed here.
- **Live sites with the patch.** Read-only; the sites were read from source (`SITES.md`).
- **atlas and gaggle at `origin/master`.** atlas's `origin/master` (e46ec71) still pins glass `^6.0.0`, and gaggle-site's (648b2b0) has no page dock. atlas was read at its deployed commit `f79d949` (glass `^10.1.0`), gaggle at `origin/site-redesign` (576762d).
- **The horizontal dock's ends.** Measured, not cured: the end seat's disc sits 16 px from the end and 12 px from the sides on both trees, so it is 4 px inward of the round end's centre. Matching it means a wider row on every horizontal dock, which this list does not ask for.
- **Daraksha's ring room in the clip** (O-437), scoped with item 2, is not in this seat's list and was not built.
- **keyframes' `useDockTip`.** glass's own tooltips pass seat to seat; keyframes' hover-only wrapper was not read in a browser.
- **The Springs lab** (`demo/stories/motion/springs/curve.ts`) keeps its own 2 % settle for arbitrary pairs; it is a demo surface, not a token.
- **The first-frame `.no-transition` in `toggleDark`.** It is removed one frame after it is set, before the flip's style pass, so it likely masks nothing; not changed.
- **Item 9 under a site's own colour transitions.** fourier's `EditorControlsDock` sets `--btn-hover-color: var(--tool-ink)`; the flip window zeroes only the dock controls' clock, so a site's own colour transition on its own clock still eases.

## Second challenge, round 2 (2026-11-28)

Built by a workflow seat (claude-opus-5-5) against the round-1 critic's two blocking items (`critique.md`, "Second challenge, round 1", S1 and S2), on the patch round 1 left. What round 1 built and read still holds except where this section says otherwise.

**Trees.** Three plain directories under `trees/`, each `git archive v11.1.1 -- . ':(exclude)docs'` with `node_modules` a symlink to the main checkout:

- `r2-base`: v11.1.1 as published.
- `r1-cure`: v11.1.1 with round 1's patch (`tools/round2/round1.patch`), kept to read S1 and S2 as round 1 left them.
- `r2-cure`: v11.1.1 with this patch. `cure-11.1.2.patch` is its `git diff` against v11.1.1 (a git index in the tree, the base committed from the archive).

Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`; WebKit is Playwright's build 2311, under `guarded --exclusive webkit`, which is not Safari. The machine's load average was 13 to 44 through the runs. No reading depends on backdrop blur.

### S1. The dock's spring runs on a frame-capped clock

**Root.** `useDockSpring.ts` played every dock spring on keyframes.js's managed loop (`SpringProgress.play`). That loop's step is the whole time since the previous frame, and 16.667 ms for the first (keyframes.js `src/animation/physics/playback.ts:242`; glass's 6.0.0 dist `sequence-BvpIpCGp.js:119-121`). A long frame at a morph's start, the arm's restyle stretched by load, was covered in one step, so the morph skipped that stretch of its travel. The critic's figures for keyframes.js's first-step change hold (computed again here from the dock spring and the 0.55 window): the leaving face's step across one long second frame.

| long frame | today (first step 16.7 ms) | first step 0 | the capped clock |
| --- | --- | --- | --- |
| 25 ms | 0.33 | 0.18 | 0.20 |
| 36 ms | 0.49 | 0.33 | 0.20 |
| 50 ms | 0.70 | 0.54 | 0.20 |
| 80 ms | 0.91 | 0.98 | 0.20 |
| 92 ms | 0.91 | 1.00 | 0.20 |

The capped clock's column is the step across that frame when the first frame has covered a full 60 Hz frame; with a sooner first frame it is smaller. So the first-step change does not bound the step. Round 1's placement of it (*The first step: keyframes.js* and *Placement* above, STUDY item 1, and the fourier and keyframes notes) is withdrawn.

**Cure** (`useDockSpring.ts`). The dock's spring factory ticks the spring itself, on each animation frame, by the time since the frame before, capped at 1000/60 ms. This is the bound glass's exit clock already ships (`src/composables/motion/spring/exitClock.ts:70`). A long frame then delays the motion by what it overran.

- **The first frame** covers the time since the spring set out, capped the same way. A frame begun before the spring set out (one begun while the arming task still ran) paints the start.
- **A reversal.** A re-based episode carries the live one's value and velocity as of its last frame, so its clock runs on from that frame. Starting it from the arm's own time left one painted frame where the plate stood still at the turn (read before this was changed).
- **Unchanged.** Under reduced motion the spring lands in the call, and so does one with nowhere to go, as `play` did. `retarget` re-seats the live spring as before. `data-morphing` is set and cleared where it was.
- **Reach.** Every dock spring is made by this factory: the morph, the run's glide, the run mark and `DockCrossfade`'s face swap. On steady frames the clock is the wall clock (the unit case); the first frame now paints the start, so a morph lands about a frame later than round 1's (the re-read witness below). Glass's springs outside the dock (`useSpring`, the sheet's detent spring, sortable-list, the drag morph, the scroll scene) still run on keyframes.js's loop; they are not this item's.
- **The bound, computed.** The clock never runs ahead of the wall clock, so between two frames 17.5 ms apart the spring covers at most 17.5 ms of its curve: at most 0.27 for the leaving face, 0.23 for the entering face and 0.15 of the plate's travel.

**Witness.** `tools/round2/probe.mjs`, cells `cpu` and `long`, on the fourier repro at 1440 light, a freshly loaded page per tree. Per morph it reads the largest change in one painted frame of the strongest and the weakest run seat and of the seal ("face"), the plate's largest one-frame share of its travel, and the two faces together (the smaller of the seal and the strongest seat). The bound is the one the cure cites: no face step over 0.4 in a frame, and no plate step over a fifth of its travel in the first three frames.

- `cpu` is the critic's cell: 6 opens and 6 closes, Chromium under a 4x CPU throttle; WebKit as the machine was.
- `long` runs in both engines with no throttle: an 80 ms task inside the task that arms each morph, then an 80 ms task in the morph's second frame, 3 opens and 3 closes each. This is the WebKit witness the throttle cannot give.

A unit file, `useDockSpring.frame-cap.test.ts`, holds the clock to one 60 Hz frame for a 100 ms frame, to the time since the spring set out for its first frame, to the reversed spring's last frame for a reversal, and to the wall clock on steady 120 Hz frames. All four cases fail on v11.1.1 and pass on the cure.

**`cpu`, Chromium under a 4x CPU throttle**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.3 to 1 (5 of 6 over 0.4) | 0.05 to 0.52 | 0.13 to 0.52 | 0.43 to 0.68 | 14 to 67 | 558 to 578 |
| v11.1.1 | close | 0.88 (6 of 6 over 0.4) | 0.39 to 0.52 | 0.39 to 0.52 | 0.43 to 0.56 | 50 to 68 | 574 to 587 |
| round 1 | open | 0.23 to 0.91 (3 of 6 over 0.4) | 0.09 to 0.53 | 0.12 to 0.53 | 0 to 0.08 | 14 to 69 | 264 to 283 |
| round 1 | close | 0.45 to 0.91 (6 of 6 over 0.4) | 0.25 to 0.61 | 0.25 to 0.61 | 0 to 0.07 | 33 to 83 | 274 to 293 |
| round 2 | open | 0.18 to 0.25 (0 of 6 over 0.4) | 0 to 0.05 | 0.1 to 0.14 | 0 to 0.07 | 12 to 54 | 298 to 320 |
| round 2 | close | 0.2 to 0.25 (0 of 6 over 0.4) | 0 to 0.01 | 0.11 to 0.14 | 0.03 to 0.09 | 21 to 53 | 312 to 344 |

**`cpu`, WebKit as the machine was**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.29 to 0.51 (1 of 6 over 0.4) | 0.09 to 0.2 | 0.12 to 0.2 | 0.64 to 0.71 | 16 to 28 | 578 to 595 |
| v11.1.1 | close | 0.27 to 0.31 (0 of 6 over 0.4) | 0.09 to 0.12 | 0.12 to 0.13 | 0.65 to 0.7 | 27 to 41 | 603 to 618 |
| round 1 | open | 0.22 to 0.27 (0 of 6 over 0.4) | 0.09 to 0.13 | 0.12 to 0.16 | 0 to 0.09 | 16 to 30 | 284 to 300 |
| round 1 | close | 0.21 to 0.3 (0 of 6 over 0.4) | 0.09 to 0.12 | 0.12 to 0.17 | 0 to 0.08 | 33 to 41 | 306 to 325 |
| round 2 | open | 0.23 to 0.25 (0 of 6 over 0.4) | 0.02 to 0.05 | 0.12 to 0.14 | 0.05 to 0.09 | 15 to 31 | 289 to 325 |
| round 2 | close | 0.21 to 0.25 (0 of 6 over 0.4) | 0.03 to 0.04 | 0.12 to 0.14 | 0 to 0.08 | 21 to 42 | 322 to 342 |

**`long`, an 80 ms task inside the arming task, Chromium**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.56 to 0.7 | 0.56 to 0.7 | 0.24 to 0.39 | 74 to 100 | 560 to 565 |
| v11.1.1 | close | 0.88 (3 of 3 over 0.4) | 0.62 to 0.65 | 0.62 to 0.65 | 0.3 to 0.33 | 83 to 89 | 558 to 563 |
| round 1 | open | 0.91 (3 of 3 over 0.4) | 0.59 to 0.73 | 0.59 to 0.73 | 0 | 79 to 106 | 267 to 274 |
| round 1 | close | 0.91 (3 of 3 over 0.4) | 0.59 to 0.61 | 0.59 to 0.61 | 0 | 79 to 82 | 263 to 268 |
| round 2 | open | 0.15 to 0.24 (0 of 3 over 0.4) | 0.05 | 0.08 to 0.14 | 0.04 to 0.08 | 74 to 96 | 342 to 359 |
| round 2 | close | 0.13 to 0.23 (0 of 3 over 0.4) | 0.05 | 0.07 to 0.13 | 0.04 to 0.08 | 78 to 91 | 343 to 352 |

**`long`, the same, WebKit**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.27 to 0.33 (0 of 3 over 0.4) | 0.09 to 0.11 | 0.13 to 0.14 | 0.65 to 0.7 | 92 to 100 | 662 to 668 |
| v11.1.1 | close | 0.25 to 0.29 (0 of 3 over 0.4) | 0.1 to 0.12 | 0.12 to 0.13 | 0.66 to 0.67 | 116 to 128 | 689 to 703 |
| round 1 | open | 0.21 to 0.28 (0 of 3 over 0.4) | 0.06 to 0.1 | 0.11 to 0.15 | 0.02 to 0.07 | 87 to 98 | 354 to 373 |
| round 1 | close | 0.21 to 0.27 (0 of 3 over 0.4) | 0.08 to 0.1 | 0.12 to 0.15 | 0.01 to 0.09 | 105 to 122 | 391 to 405 |
| round 2 | open | 0.22 to 0.25 (0 of 3 over 0.4) | 0.06 to 0.08 | 0.12 to 0.14 | 0 to 0.06 | 90 to 94 | 363 to 371 |
| round 2 | close | 0.21 to 0.24 (0 of 3 over 0.4) | 0.06 | 0.12 to 0.13 | 0.03 to 0.07 | 96 to 105 | 371 to 382 |

**`long`, an 80 ms task in the morph's second frame, Chromium**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.05 | 0.56 to 0.61 | 0.3 to 0.34 | 74 to 83 | 560 to 564 |
| v11.1.1 | close | 0.68 to 0.76 (3 of 3 over 0.4) | 0.05 to 0.08 | 0.59 to 0.66 | 0.25 to 0.33 | 79 to 92 | 560 to 563 |
| round 1 | open | 0.77 to 0.84 (3 of 3 over 0.4) | 0.05 to 0.08 | 0.57 to 0.62 | 0 | 76 to 84 | 262 to 264 |
| round 1 | close | 0.83 to 0.84 (3 of 3 over 0.4) | 0.05 | 0.61 to 0.65 | 0 | 83 to 90 | 264 to 274 |
| round 2 | open | 0.12 to 0.15 (0 of 3 over 0.4) | 0 to 0.01 | 0.07 to 0.08 | 0.06 to 0.07 | 75 to 81 | 347 to 348 |
| round 2 | close | 0.13 to 0.16 (0 of 3 over 0.4) | 0 | 0.07 to 0.09 | 0.04 to 0.08 | 76 to 83 | 344 to 349 |

**`long`, the same, WebKit**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.97 to 1 (3 of 3 over 0.4) | 0.08 to 0.12 | 0.63 to 0.65 | 0.32 to 0.43 | 92 to 93 | 581 to 586 |
| v11.1.1 | close | 0.63 to 0.66 (3 of 3 over 0.4) | 0.1 to 0.13 | 0.63 to 0.66 | 0.37 to 0.45 | 93 to 96 | 611 to 621 |
| round 1 | open | 0.7 to 0.76 (3 of 3 over 0.4) | 0.09 to 0.12 | 0.62 to 0.64 | 0 | 90 to 91 | 287 to 297 |
| round 1 | close | 0.71 to 0.78 (3 of 3 over 0.4) | 0.07 to 0.11 | 0.63 to 0.64 | 0 | 90 to 91 | 305 to 311 |
| round 2 | open | 0.23 to 0.24 (0 of 3 over 0.4) | 0.07 to 0.09 | 0.12 to 0.13 | 0 to 0.08 | 87 to 90 | 366 to 372 |
| round 2 | close | 0.22 to 0.24 (0 of 3 over 0.4) | 0.02 to 0.06 | 0.12 to 0.13 | 0.04 to 0.09 | 87 to 89 | 377 to 402 |

**Read.** Under Chromium's throttle no face steps over 0.4 in a frame on round 2 (0.18 to 0.25), against 9 of 12 morphs over it on round 1 and 11 of 12 on v11.1.1, and the plate's first three frames move at most 0.05 of its travel. With the 80 ms task round 2 holds 0.12 to 0.25 in both engines, where round 1 and v11.1.1 reach 0.63 to 1. In WebKit only the task in the second frame does that on the older trees: there the arm's task delays the first frame, and keyframes.js's first step is fixed. A motion with a long frame lands later by what the frame overran: in Chromium, 298 to 344 ms under the throttle (round 1: 264 to 293) and 342 to 359 ms with the 80 ms task (round 1: 262 to 274).

### S2. What arrives on the folded face fades in, and what stayed is left alone

**Root.** Round 1's item 10 observed the summary with `{childList, characterData, subtree}` and, on any change at rest, faded the whole summary pane from 0 by WAAPI. A node added or removed beside content that did not change took that content to near 0 in one frame and back over about 190 ms.

**Cure** (`GlassDock.vue`). The observer's records name what arrived, and each arrival fades in on its own element. An arrival is a node added to the summary, or the element whose text changed; only the outermost arrival in a nested set fades.

- **The fade's keyframes.** The fade has one keyframe, opacity 0 at offset 0, so its end is the element's own opacity, read live. It multiplies into the pane's opacity, and a morph that starts during it fades over it with no step. The pane is never animated, so round 1's cancel at the arm, and the jump up it caused (the critic's minor 7), are gone.
- **A text that is the pane's own child** has no element of its own. It fades with the pane only when nothing else in the pane stayed (an empty seat filled); otherwise it changes in place, as on v11.1.1.
- **An arrival with an entrance of its own** is left to it: one that lands below full strength, as a `<Transition>`'s enter-from does (colour's seal hands its glyph over through `vj-morph`, value.js `demo/shell/dock/Dock.vue:501-512`, `demo/styles/animations.css:109-128`), one that runs an animation of its own (Home Assistant's not-working dot blooms in by a CSS animation, hassio-config `frontend/src/tiles/css/tabs.css:129-141`), or one still fading from an earlier change. While a morph runs the pane's own opacity is the morph's, so for the pane only its animations count.
- **Arrivals while the summary is the entering face** fade too. The fade multiplies into the face's own, so content that lands mid-fold, as keyframes' does 120 to 200 ms into a fold, no longer appears at the face's current strength in one frame.
- **The posture's own patch.** Round 1 stamped `data-summary` only from the observer, which runs after the arm's `measure`, so a posture patch that also changed what the summary holds was measured under the stale attribute. The dock now takes the observer's pending records and restamps the summary before `measure`; those records fade nothing, since they belong to the entering face.

**Witness.** `tools/round2/probe.mjs`, cell `insert`, on the fold page (`tools/second/mounts/r2-fold.vue`) folded at rest, reading the opacity each frame paints (the element's own times its ancestors'): a node added beside the summary's text and removed again; the text changed; the summary emptied, then filled; a node added and the dock opened 60 ms later; a node that brings its own entrance (a scale animation, as Home Assistant's dot); a node that fades itself in as a `<Transition>` does (colour's seal).

**At rest, Chromium: what the folded summary paints after a change (opacity)**

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| round 1 | first frame 0.083, full after 186.7 ms, largest rise 0.073 | first frame 0.083, full after 186.7 ms, largest rise 0.073 | first frame 0.062, full after 189.3 ms, largest rise 0.071 | first frame 0.073, full after 190.9 ms, largest rise 0.075 | first frame 0.067, full after 190.3 ms, largest rise 0.072 |
| round 2 | stays at 1 | first frame 0.068, full after 189.6 ms, largest rise 0.101 | stays at 1 | first frame 0.068, full after 186.4 ms, largest rise 0.117 | first frame 0.012, full after 190.5 ms, largest rise 0.079 |

**At rest, WebKit**

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| round 1 | first frame 0.153, full after 198 ms, largest rise 0.17 | first frame 0.153, full after 198 ms, largest rise 0.17 | first frame 0.098, full after 188 ms, largest rise 0.13 | first frame 0.106, full after 195 ms, largest rise 0.115 | first frame 0.114, full after 190 ms, largest rise 0.136 |
| round 2 | stays at 1 | first frame 0.122, full after 193 ms, largest rise 0.129 | stays at 1 | first frame 0.098, full after 196 ms, largest rise 0.131 | first frame 0.106, full after 190 ms, largest rise 0.129 |

**The rest, Chromium**

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.076 | stays at 1 / stays at 1 | first frame 0, full after 204.6 ms, largest rise 0.099 / stays at 1 |
| round 1 | first frame 0.074, largest rise 0.197, largest fall 0.12 | first frame 0.058, full after 190.6 ms, largest rise 0.077 / first frame 0.058, full after 190.6 ms, largest rise 0.077 | first frame 0, full after 206.4 ms, largest rise 0.065 / first frame 0.059, full after 185.8 ms, largest rise 0.077 |
| round 2 | first frame 0.057, largest rise 0.076, largest fall 0.119 | stays at 1 / stays at 1 | first frame 0, full after 210.8 ms, largest rise 0.081 / stays at 1 |

**The rest, WebKit**

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.117 | stays at 1 / stays at 1 | first frame 0, full after 222 ms, largest rise 0.137 / stays at 1 |
| round 1 | first frame 0.191, largest rise 0.273, largest fall 0.242 | first frame 0.145, full after 198 ms, largest rise 0.17 / first frame 0.145, full after 198 ms, largest rise 0.17 | first frame 0, full after 220 ms, largest rise 0.128 / first frame 0.106, full after 190 ms, largest rise 0.136 |
| round 2 | first frame 0.145, largest rise 0.16, largest fall 0.218 | stays at 1 / stays at 1 | first frame 0, full after 223 ms, largest rise 0.121 / stays at 1 |

**Read.** On round 2 the text beside an added or removed node stays at 1 in both engines (round 1: down to 0.06 to 0.15 for about 190 ms). What arrived fades in over 186 to 196 ms in steps of at most 0.13. A node with its own entrance keeps it, as on v11.1.1, where round 1 faded it and the text beside it from 0.06 to 0.15. A node that fades itself in does so as on v11.1.1 (205 to 223 ms), with the text beside it left alone. A node added just before an open fades in and then leaves with the summary, its largest one-frame fall 0.12 in Chromium and 0.22 in WebKit; on round 1 the cancelled fade jumped it up by 0.20 and 0.27 at the arm.

### The reversal (the critic's M5)

The `reverse` cell reverses an open (Escape once the scalar passes 0.35) and a close (a press on the seal at 0.35), fired from a task, as a key or a press arrives; the critic's cell fired them inside a frame callback, which is where its still frame came from. The fourier repro at 1440 light; Chromium's frames came about 8 ms apart, WebKit's 6 to 36 ms:

**Chromium**

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 55.23, 47.97, 1.55, -4.94, -13.71 | 0.494 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -44.16, -49.18, -2.81, 3.54, 11.32 | 0.514 |
| round 1 | an open, by Escape at 0.35 | 50.39, 51.23, 3.51, -3.61, -10.35 | 0.419 |
| round 1 | a close, by a press on the seal at 0.35 | -42.3, -52.08, -3.14, 10.27, 16.45 | 0.141 |
| round 2 | an open, by Escape at 0.35 | 27.26, 31.34, 18.01, 6.35, -1.78 | 0.157 |
| round 2 | a close, by a press on the seal at 0.35 | -34.99, -33.47, -13.61, -2.7, 9.27 | 0.135 |

**WebKit**

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 75.52, 39.19, -3.76, -21.88, -43.26 | 0.444 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -32.69, -51.24, -1.8, 6.33, 39.17 | 0.519 |
| round 1 | an open, by Escape at 0.35 | 88.03, 35.3, -3.43, -17.13, -45.98 | 0.238 |
| round 1 | a close, by a press on the seal at 0.35 | -67.93, -36.08, 11.68, 34.56, 42.6 | 0.248 |
| round 2 | an open, by Escape at 0.35 | 61.24, 41.69, -1.45, -10.72, -33.47 | 0.249 |
| round 2 | a close, by a press on the seal at 0.35 | -74.3, -35.25, 6.98, 29.72, 50.93 | 0.221 |

The dock spring stops the speed a reversal inherits at 0.35 to 0.45 of its travel in 23 to 27 ms (computed). In Chromium, v11.1.1 and round 1 run on at full speed for two frames and then stop in one (48 to 52 px, then 1.6 to 3.5 px). Round 2's reversed episode starts from the live one's last frame, and the plate slows over four frames before it turns (31, 18 and 6 px on the open; 33, 14 and 3 px on the close). In WebKit every tree slows over two frames and turns in the third; v11.1.1's close steps further in its second frame after the reversal than in its first (33, then 51 px), and round 2's does not (74, then 35 px). The faces' largest step after the reversal is 0.13 to 0.16 on round 2 in Chromium and 0.22 to 0.25 in WebKit, against 0.49 to 0.51 and 0.44 to 0.52 on v11.1.1. Hard cell 9 is added for 11.2.0 (below).

### The first round's witness, re-read

`tools/root/witness.mjs`, `tools/second/probe.mjs` and the fold spec on `r2-base` and `r2-cure`, from the same builds as the round-2 probe (`tools/round2/readings/witness-*.json`, `second-probe-*.json`, `log-fold-spec-*.txt`). The fourier repro, Chromium:

| cell | tree | pop | leaving fade, open | entering fade, close | both faces, open / close | tail, open / close (ms) | open, close (ms) | entering seats' drift, open | press: move | key: move | tooltip open at the end |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | v11.1.1 | 1 | 236 / 0.21 | 58 / 0.37 | 1 / 0.67 | 293 / 296 | 551, 552 | 8.69 | -4 | -4 | True |
| 1440 dark | v11.1.1 | 1 | 238 / 0.17 | 59 / 0.32 | 1 / 0.67 | 300 / 297 | 559, 557 | 8.75 | -4 | -4 | True |
| 390 light | v11.1.1 | 1 | 240 / 0.16 | 53 / 0.32 | 1 / 0.68 | 287 / 289 | 550, 549 | 4 | -14 | -14 | – |
| 390 dark | v11.1.1 | 1 | 240 / 0.14 | 54 / 0.32 | 1 / 0.71 | 293 / 296 | 554, 557 | 4 | -14 | -14 | – |
| 1440 light | round 2 | 0 | 75 / 0.24 | 179 / 0.19 | 0.07 / 0.09 | – / – | 293, 282 | 0.02 | 0 | 0 | False |
| 1440 dark | round 2 | 0 | 79 / 0.29 | 178 / 0.2 | 0.05 / 0.06 | – / – | 283, 284 | 0.02 | 0 | 0 | False |
| 390 light | round 2 | 0 | 83 / 0.25 | 182 / 0.2 | 0.06 / 0.05 | – / – | 284, 286 | 0 | -14 | -14 | – |
| 390 dark | round 2 | 0 | 82 / 0.26 | 182 / 0.19 | 0.08 / 0.07 | – / – | 282, 288 | 0 | -14 | -14 | – |

In Playwright's WebKit:

| cell | tree | pop | leaving fade, open | entering fade, close | both faces, open / close | tail, open / close (ms) | open, close (ms) | entering seats' drift, open | press: move | key: move | tooltip open at the end |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1440 light | v11.1.1 | 1 | 258 / 0.13 | 62 / 0.28 | 1 / 0.71 | 297 / 300 | 567, 569 | 8.06 | -4 | -4 | True |
| 1440 dark | v11.1.1 | 1 | 253 / 0.12 | 65 / 0.31 | 1 / 0.67 | 292 / 296 | 562, 570 | 7.77 | -4 | -4 | True |
| 390 light | v11.1.1 | 1 | 246 / 0.14 | 72 / 0.35 | 1 / 0.63 | 280 / 301 | 559, 573 | 4 | -14 | -14 | – |
| 390 dark | v11.1.1 | 1 | 251 / 0.13 | 79 / 0.17 | 1 / 0.61 | 298 / 282 | 563, 562 | 4 | -14 | -14 | – |
| 1440 light | round 2 | 0 | 91 / 0.25 | 176 / 0.17 | 0.04 / 0.01 | – / – | 297, 289 | 0 | 0 | 0 | False |
| 1440 dark | round 2 | 0 | 101 / 0.22 | 191 / 0.19 | 0.05 / 0.01 | – / – | 287, 292 | 0 | 0 | 0 | False |
| 390 light | round 2 | 0 | 90 / 0.25 | 176 / 0.2 | 0.04 / 0 | – / – | 320, 316 | 0 | -14 | -14 | – |
| 390 dark | round 2 | 0 | 99 / 0.24 | 203 / 0.22 | 0.07 / 0.04 | – / – | 320, 315 | 0 | -14 | -14 | – |

Against round 1's re-read (*Second challenge, round 1*), what moved:

- **The morph's length.** Opens and closes land in 282 to 293 ms in Chromium (round 1: 257 to 265 ms) and 287 to 320 ms in WebKit (round 1: 265 to 282 ms). The first frame no longer covers 16.7 ms of the spring before it paints, and the arm's frame (24 to 30 ms on Chromium's 1440 opens) counts as 16.7 ms. WebKit's frames came 9 to 32 ms apart here, and each one past 16.7 ms delays the motion by its excess, which is why its 390 cells land at 315 to 320 ms.
- **The first open after a load.** The leaving face's step on it at 1440, 0.47 and 0.49 on round 1 in Chromium, is 0.24 and 0.29 (WebKit: 0.26 and 0.23 on round 1, 0.25 and 0.22 now).

The rest reads as round 1's did, in both engines: no pop; the two faces together at 0.09 or less on the fourier repro and the grouped page; no drift on the fourier repro or the grouped page; at 1440 no press or key moves the theme seat, and at 390 the cure glides its 14 px over 14 frames of at most 1 px in Chromium and 11 to 12 of at most 2 px in WebKit; under reduced motion the width lands in one step and the faces cross over 138 to 146 ms in Chromium and 146 to 148 ms in WebKit; the vertical dock's persistent seat holds at the settle. The second probe's rows read as round 1's, its spring and folded-box cells to the same figures, and item 15's trace (Chromium) again names no dock rule on the cure (v11.1.1: 24 subtree invalidations from the same three rules). The shadow-rooted dock stays open on a seat press and folds on an outside press on the cure, and folds under its own seat press on v11.1.1, in both engines. The fold spec (`tests-visual/release-11-0-2.spec.ts -g "fold · a"`) passes 5 of 5 on the cure in Chromium; the config's `webkit` project matches only the 10.1.x release specs, so it does not run there.

### The critic's other items

| item | this round |
| --- | --- |
| M1, the scheme flip is now one frame | Not changed. The law (nothing changes instantly) and the placement (the words change on the plate's clock, which in a flip is one frame) disagree; the flip as one tween is the dock-redesign minor's. Open for the owner before 11.1.2 ships. |
| M2, item 6 lengthens glass's own bezier and delay readers | Not changed. The readers round 1 listed run 1.3 to 2.3 times longer. Open for the owner: rule it, or move those readers to the band settle, before the release closes. |
| M3, every vertical dock grows 8 px | The sites are told: fourier's `StageDock` in a phone's column (`web/src/components/shared/StageDock.vue:98`) and daraksha's `ControlsSeat` at 430 px and under (`src/shell/ControlsSeat.vue:161`) set no block pad of their own (both at `origin/master`). Each note says how to keep today's ends. |
| M4, the stack | Read again on a fresh v11.1.1 archive with the lanes' patches as they stand (phone-scroll's `cure.patch` of 16:14, `scrim.patch`, overflow's `cure.patch` of 18:29, colour-mix's `cure.patch`). Each applies before and after this patch with `git apply --check` clean and `patch -p1` with no fuzz and no offset. Phone-scroll's patch no longer touches `PopoverContent.vue`; overflow's shares `dockMorphMeasure.ts` and `run.css` with this one, in hunks that do not overlap. |
| M5, a reversal holds the plate and then lurches | Read with reversals fired from a task (above). The still frame the critic read came from firing inside a frame callback; v11.1.1 still stops in one frame, and round 2 slows into the turn, its reversed episode starting from the live one's last frame. Hard cell 9 is added. |
| minor 1, `data-summary` is stamped on mount | Not built. Rendering it from the template needs the slot's emptiness from its vnodes, which differs from `:empty` for a component that renders nothing. No consumer prerenders a dock whose summary is empty: daraksha's prerendered docks author `#collapsed`. |
| minor 2, specificity by repetition | Not changed. |
| minor 3, the two token notes in comments | Not changed. |
| minor 4, Aurora's entrance under reduced motion | Not changed: it still appears in one frame. A fade of 150 ms or less fits the house's reduced-motion rule; it was not built or witnessed here. |
| minor 5, item 10's witness page | The insertion cells run on the fold page at 1440, as round 1's did; keyframes' 390 repro was not built. |
| minor 6, the sweep table | Two rules stay that the table left out: `run.css`'s `[data-glass-dock-seat]:has([aria-current]…)` rules (the subject is the seat, with nothing after it) and the table cells' `[&:has([role=checkbox])]` (an attribute argument). sortable-list's rule stays because its subject is a sortable item's content, and its argument is `:not([data-sortable-handle])` alone. |
| minor 7, a fade cancelled by a morph | Cured with S2: no fade is cancelled, and a morph fades over a running one. |
| minor 8, two scope items in no patch | Unchanged. Daraksha's ring room in the clip (O-437) is not in this seat's list. The dock plate's host colour-mix arm (O-436 item 1) is the colour-mix lane's by the brief, and its `cure.patch` (as it stands, 11-24) touches only `glass.css`, `shadow.css` and a test, so neither patch carries that arm yet. |
| minor 9, the rail end's other cells | Unchanged: the horizontal end seat stays 4 px inward of the round end, and the folded posture was not read. |
| minor 10, 11 (d) has no red | Unchanged: nothing is built for it. |
| minor 11, the keyframes note's tooltip timing | The note now reads 46 to 78 ms, Chromium and WebKit. |

### Hard cell for 11.2.0's measure

9. **A reversal turns the plate in place.** A morph reversed mid-travel by a key or a press slows to its turn over at least three frames at 120 Hz, and its faces step no more than 0.4 in a frame, in both engines. In Chromium v11.1.1 runs on for two frames and stops in one (48 to 1.6 px); 11.1.2 slows over four.

### Checks

- `vue-tsc --noEmit` on the cure: clean. With `-p tsconfig.test.json`: two errors, the same on v11.1.1 (`FourierField.smoke.test.ts` imports `@mkbabb/glass-ui/fourier-math`, the built package, which an archive does not build).
- Unit files on the cure (vitest, happy-dom, `--maxWorkers=2`, one file per guarded call; `tools/round2/readings/units-r2-cure.txt`): `tests/components/custom/dock`, `tests/components/dock`, `tests/composables/motion` and `tests/styles`, 79 files: 792 tests pass, 3 are expected fails and 14 skip. Two fail, the same two on v11.1.1, and both read what an archive does not hold: `backdrop-prefix-normalization`'s shipped-dist case (`dist/`) and `dissolve.test.ts`'s reduced-motion case (`docs/`).
- `useDockSpring.frame-cap.test.ts`: 4 of 4 pass on the cure and 4 of 4 fail on v11.1.1.
- The fold spec (`tests-visual/release-11-0-2.spec.ts -g "fold · a"`, `CI=1`, one worker) on the cure: 5 of 5 in Chromium. The config's `webkit` project does not match this spec, so it was not run there. The demo server's dependency scan fails on a 10.1.5 visual file that imports a gitignored tree the archive leaves out; the server skips pre-bundling and serves the spec's pages.
- The patch applies to a fresh v11.1.1 archive (`src`, `tests`, `tests-visual`, `scripts`) with `git apply --check` clean and `patch -p1` with no fuzz and no offset, alone and before and after each of colour-mix's `cure.patch`, phone-scroll's `cure.patch` and `scrim.patch`, and overflow's `cure.patch`. The colour-mix arm stays that lane's; the two patches share no file.
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, the round-2 tools and the patch's added lines: no hits. The patch's added comments carry no ids.

### Not run

- **A CPU throttle in WebKit.** Playwright's WebKit has none; the `long` cell stands in for it in both engines.
- **The arm's own cost.** The long frame is still there; this round bounds what the spring does across it. Shortening it is hard cell 7, for 11.2.0.
- **Glass's springs outside the dock** (`useSpring`, the sheet's detent spring, sortable-list, the drag morph, the scroll scene) still run on keyframes.js's uncapped loop; none was read under load.
- **keyframes' 390 repro** for the insertion cells (minor 5): not built; the cells ran on the fold page at 1440.
- **Real Safari, headed browsers.** Not allowed here.
- **Live sites with the patch.** Read-only; the sites were read from source: fourier (89337ad), value.js (561137225), keyframes.js (2a11fb1f) and daraksha (c2d0bb8) at `origin/master`. atlas's `origin/master` (e46ec71) still pins glass `^6.0.0`, so its figure docks and rail were read at its checkout's HEAD (da0528f); gaggle's `origin/master` has no page dock, so it was read at `origin/site-redesign` (576762d); Home Assistant at hassio-config `hassos/master` (9ca7f5be5), since its `origin/master` (a820751bb) is July's.
- **The owner's open rulings** (M1, M2): not changed here.
- **Deleting the round-2 trees.** Refused by this session's permission check; not retried (*Files*).

## Files

- `ROOT.md`: this file. `fold.md`: the fold of `critique.md`.
- `cure-11.1.2.patch`: the patch against `release/11.1.1`.
- `tools/root/slim/`: the witness pages, their build script and the mounts.
- `tools/root/witness.mjs` and `tools/root/summarize.py`: the witness and a one-line reader; `tools/fold/tables.py`: the tables above.
- `tools/root/witness-*-11.1.2*.json`: this fold's readings; `tools/root/witness-chromium.json` and `witness-webkit.json`: the first witness's, on v11.1.0.
- `tools/root/trace-frames.mjs`, `trace-cure-x4.json` and `trace-cure-x1.json`: the morphs' first frames in the Chromium timeline.
- `tools/fold/seal-series.mjs`: one open's scalar and seal per frame. `tools/fold/pers-series.mjs`: the harness page's persistent seat per frame through an open and a close, with its readings `pers-series-chromium.txt` (base and the patch before the region's shift), `pers-series-chromium-shift.txt` and `pers-series-webkit.txt` (base and the patch). `tools/fold/ranges.py`: the ranges the prose quotes. `tools/fold/run-all.sh`: the fold's browser runs in sequence.
- `tools/root/live-probe.mjs`, `live-chromium.json`, `diag-close.mjs`, `diag-close-fourier-1440.json`, `diag-press.mjs`: the first rooting's live readings.
- `trees/`: the archive trees, gitignored. The first round's were deleted by the second challenge's seat (`~/.dev-logs/disk-reclaim/DELETED.tsv`), which made its own there and deleted them after its readings.
- `cure-11.1.2.patch` is now against `v11.1.1` (second challenge).
- `tools/second/probe.mjs`, `tools/second/mounts/`: the second challenge's probe and its pages (built by `tools/root/slim/build.sh`, whose page map now names them); `tools/second/summary.py` and `tools/second/tables.py` read a run; `tools/second/place-root.py` places that round's section here.
- `tools/second/readings/`: the second challenge's readings (`probe-chromium.json`, `probe-chromium-final-spring.json`, `probe-webkit.json`, and the first round's witness re-read on v11.1.1, `witness-chromium.json` and `witness-webkit.json`).

- `tools/round2/probe.mjs`: round 2's probe (cells `cpu`, `long`, `reverse` and `insert`, on the slim pages `tools/root/slim/build.sh` builds; one browser per run, a context per cell, everything closed in `finally`). `tools/round2/summary.py` prints a run and `tools/round2/tables.py` gives that section's tables. `tools/round2/run-all.sh` and `batch.sh` ran the round's other browser runs as two guarded batches, one per engine.
- `tools/round2/readings/`: `probe-chromium.json` (`cpu` and `long` on v11.1.1 and round 1; its `r2-cure` cell is an earlier build of this patch and is not read), `probe-chromium-reverse.json` (the reversal on v11.1.1 and round 1), `probe-chromium-cure.json` (every cell on this patch), `probe-chromium-insert.json` (the insertion cells on v11.1.1 and round 1), `probe-webkit.json` (every cell on the three trees), the first round's witness and the second probe re-read (`witness-*.json`, `second-probe-*.json`), `units-r2-cure.txt` (one line per unit file), and each step's log (`log-*.txt`).
- `tools/round2/round1.patch`: round 1's patch, which `r1-cure` carried.
- `trees/r2-base`, `trees/r1-cure` and `trees/r2-cure` (17, 17 and 28 MB): their readings are taken and their `node_modules` links removed, but this session's permission check refused their removal, so they are still on disk for the owner or a later seat to delete. The stack check's scratch tree (`trees/r2-stack`) was removed by each pass (`~/.dev-logs/disk-reclaim/DELETED.tsv`).

**To rerun the witness:**

1. `git archive release/11.1.1 -- . ':(exclude)docs'` into `trees/base`, apply `docs/tranches/BL/audit/phone-scroll/cure.patch` with `patch -p1`, and run `npm ci --ignore-scripts`.
2. Clone that tree (`cp -cR`) to `trees/cure` and apply this patch with `patch -p1`.
3. Run `tools/root/slim/build.sh trees/<tree>` for each tree.
4. Run `guarded -- node tools/root/witness.mjs chromium <out> base,cure`. For WebKit, run `guarded --exclusive webkit -- node tools/root/witness.mjs webkit <out> base,cure`.

From the second challenge on, step 1 is `git archive v11.1.1 -- . ':(exclude)docs'` with nothing applied and `node_modules` a symlink to the main checkout, and step 2 applies this patch to a copy. Its probe runs as `guarded -- node tools/second/probe.mjs chromium <out> base,cure` and `guarded --exclusive webkit -- node tools/second/probe.mjs webkit <out> base,cure`.

From round 2 on, the trees are `r2-base` (the archive), `r1-cure` (the archive with `tools/round2/round1.patch`, round 1's patch as it left it) and `r2-cure` (this patch), each built by `tools/root/slim/build.sh trees/<tree>`. The probe runs as `guarded -- node tools/round2/probe.mjs chromium <out> r2-base,r1-cure,r2-cure` and `guarded --exclusive webkit -- node tools/round2/probe.mjs webkit <out> r2-base,r1-cure,r2-cure`; `tools/round2/run-all.sh` runs the witness, the second probe and the fold spec after it.
