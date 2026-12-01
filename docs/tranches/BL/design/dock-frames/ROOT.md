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
| 1. Rough first and last frames | The open's first frame: yes, for a seat in a `display: contents` group. Two faces at strength in one frame: yes, on every open and close. The fixed first step: yes. Long frames at a morph's start: yes, and a long frame there turns into one large step. The close's last frames: yes (item 4). | The entering seats' reveal is authored on the pane's direct children, over 55 ms (`layers.css:277-376`); the leaving pane fades on `1 − p` (`:202-204`), so it is still at 0.7 when the entering face is at 0.6. The arm's style work (`useDockMorph.ts:108-132`) lands in the morph's first frames. keyframes' managed loop takes a fixed 16.667 ms first step (`playback.ts:242`). | glass; keyframes.js | Both faces on one window, out then in (W-I.8's R-3), on the panes. The arm's cost is a hard cell of 11.2.0. keyframes.js starts the clock at the first painted frame (withdrawn in the second challenge's round 2: the dock's spring runs on a clock capped at one 60 Hz frame per frame; from round 5, one 30 Hz frame per frame, with nothing kept from frame to frame). | 11.1.2; keyframes.js; 11.2.0 |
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
| atlas | 10.1.2 | These cures land on the 11 line; atlas has them when it moves to 11.1.2. | Its figure dock's lift out of the row ends when the close starts (`PlateDock.vue:343`, `ChartFrame.css:441-473`): hold it until glass's morph has landed (atlas has since done this: *Second challenge, round 6*, D1). Its rail's crest, its disc press and its pick-then-mount long frames are its own (`inbound/atlas-2026-11-23/README.md`, R1, R3, L1). |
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

The item asks for each spring's sampled duration to run until it settles within 0.1 %, in the generator. That clock is `--spring-<name>-settle` and its tempo reader `-duration`, so every reader of either moves with it: press 0.12 → 0.28 s, present 0.20 → 0.33, dock 0.21 → 0.43, panel 0.45 → 0.67, bloom 0.37 → 0.58, world 0.57 → 0.72. A transition that replays a spring on its own clock moves as before until its end, where it no longer steps. (Round 7: a spring curve played over any other length now runs its spring faster, by its row's factor; *Second challenge, round 7*, E1.) A bezier, a linear animation or a delay on one of those clocks runs longer:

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

**Cure** (`useDockSpring.ts`). The dock's spring factory ticks the spring itself, on each animation frame, by the time since the frame before, capped at 1000/60 ms. This is the bound glass's exit clock already ships (`src/composables/motion/spring/exitClock.ts:70`). A long frame then delays the motion by what it overran. (Rounds 3 and 4 read the cap from the page's own intervals; round 5 holds it at one 30 Hz frame, with nothing kept: *Second challenge, round 5*.)

- **The first frame** covers the time since the spring set out, capped the same way. A frame begun before the spring set out (one begun while the arming task still ran) paints the start.
- **A reversal.** A re-based episode carries the live one's value and velocity as of its last frame, so its clock runs on from that frame. Starting it from the arm's own time left one painted frame where the plate stood still at the turn (read before this was changed).
- **Unchanged.** Under reduced motion the spring lands in the call, and so does one with nowhere to go, as `play` did. `retarget` re-seats the live spring as before. `data-morphing` is set and cleared where it was.
- **Reach.** Every dock spring is made by this factory: the morph, the run's glide, the run mark and `DockCrossfade`'s face swap. On steady frames ~~the clock is the wall clock (the unit case)~~ at 60 Hz and faster the clock is the wall clock (the unit case is 120 Hz); below 60 Hz it ran slower for the whole motion, which round 3 cures (*R1. The clock runs at the page's own frame*); the first frame now paints the start, so a morph lands about a frame later than round 1's (the re-read witness below). Glass's springs outside the dock (`useSpring`, the sheet's detent spring, sortable-list, the drag morph, the scroll scene) still run on keyframes.js's loop; they are not this item's.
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

## Second challenge, round 3 (2026-11-29)

Built by a workflow seat (claude-opus-5-5) against the round-2 critic (`critique.md`, "Second challenge, round 2": R1, R2, N1, N2 and minors 1 to 7), the owner's rulings on round 1's M1 and M2, and two items the release train adds: the dock's end seat in a squeezed run, and the exit clocks. What rounds 1 and 2 built and read still holds except where this section says otherwise.

**Trees.** Plain directories under `trees/`, each `git archive v11.1.1 -- . ':(exclude)docs'` with `node_modules` a symlink to the main checkout:

- `c4-base`: v11.1.1 as published.
- `c4-cure`: v11.1.1 with this patch. `cure-11.1.2.patch` is its `git diff` against v11.1.1 (a git index in the tree, the base committed from the archive).
- `c4-ovf`: v11.1.1 with overflow's `cure.patch`. `c4-stack`: `c4-ovf` with this patch. `c4-ps`: v11.1.1 with phone-scroll's `cure.patch` and this patch.
- `c4-r2`: round 2's patch, a worktree of `c4-cure`'s index, read by the unit file only.

Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`; it paints at 120 Hz. WebKit is Playwright's build 2311, under `guarded --exclusive webkit`, which is not Safari. The machine's load average was 18 to 37 through the runs. No reading depends on backdrop blur.

### R1. The clock runs at the page's own frame

**Root** (the critic's). Round 2 held each frame of the dock's spring to one 60 Hz frame. On a page that paints slower than 60 Hz every frame is held, so the spring runs slower than the wall clock for the whole motion: at 30 Hz the plate landed in 564 to 582 ms, where v11.1.1 lands in 275 to 311 (the critic's cell). `exitClock.ts` held its frames the same way (minor 5).

**The cap the critic proposed, built and read.** With each frame held to the longer of a 60 Hz frame and the shortest of the last three intervals, and the intervals kept across motions, the plate still landed in 375 ms on a page whose frame callback is busy for 20 ms, where v11.1.1 landed in 267 to 292 in the same run (`readings/probe-chromium.json`; the Chromium table's middle column, which is from that run). That page's frames come 17 and 25 ms apart in turn, about 45 Hz: Chromium paints at 120 Hz, so each frame lasts two refreshes or three. Among any three such intervals the shortest is 17 ms, so every 25 ms frame was held to 17 ms and the motion ran at about 80 % of the wall clock, motion after motion; keeping the intervals across motions did not help, since the loss was not the seed. A 45 Hz page on a 60 Hz screen alternates 17 and 33 ms frames in the same way.

**Cure** (`src/composables/motion/core/framePace.ts`, new). One module holds the page's last three frame intervals, and every clock glass ticks itself reads one cap from them: a frame advances a clock by at most the longest of the three intervals before that frame, held to twice the shortest of them, and never less than a 60 Hz frame. (Round 4 reads the second longest of the last six, and drops them after a quarter second with none noted: *Second challenge, round 4*, B1. Round 5 cuts the estimate: each frame advances by its interval, held to one 30 Hz frame, *Second challenge, round 5*.)

- A lone long frame is longer than each of the three before it, so it is held to the page's frame, and the motion is delayed by what it overran.
- A page whose frames alternate between two lengths has the longer among any three, and a steady page's longer interval is at most twice its shorter (two refreshes against one, three against two), so the page keeps the wall clock.
- Twice the shortest bounds a frame that follows an uneven run: under the 4x throttle, where intervals run 9 to 42 ms, no frame advances a clock by more than twice the shortest of the three before it.
- A frame's cap is read once, from the intervals before it, and its interval is noted once, whichever clock ticks first in it.
- The intervals are the page's, kept from one motion to the next (round 4: only while one was noted in the last quarter second, B1). A fresh page seeds them at 60 Hz, so the first motion on a page that paints at 30 Hz covers two of its frames at 17 ms (33 ms behind), and every motion after runs at 30 Hz from its first frame.
- The dock's springs (`useDockSpring.ts`) and the exit clock (`exitClock.ts`) step by it. The spring mount (`useSpringMount.ts`) runs its entrance on keyframes.js's loop, so it notes that spring's frames by the frame's own time (`document.timeline.currentTime`), and an exit that follows starts at the page's rate. (Round 4: the entrance no longer notes them, since it does not read the cap; the round-3 critic's minor 6.)

**Witness.** The critic's `steady` cell at five rates (`tools/round3/probe.mjs`): the fourier repro at 1440, a frame callback busy for 10, 14, 20 or 31 ms, then no load; 3 opens by hover and 3 closes by Escape at each; the time from the first flagged frame until the plate is within 0.5 px of its end. The frames column is this patch's frame intervals, to the nearest refresh.

**Chromium**

| frame callback busy for | frames (this patch's morphs) | v11.1.1: the plate lands (ms) | the shortest of the last three (ms) | this patch (ms) |
| --- | --- | --- | --- | --- |
| 10 ms | 8 ms (52 %), 17 ms (47 %) | 257 to 277 | 283 to 292 | 282 to 300 |
| 14 ms | 17 ms (80 %), 8 ms (12 %) | 267 to 276 | – | 292 to 316 |
| 20 ms | 25 ms (62 %), 17 ms (36 %) | 275 to 283 | 375 to 376 | 302 to 333 |
| 31 ms | 33 ms (80 %), 25 ms (12 %) | 283 to 308 | 324 to 334 | 325 to 341 |
| nothing | median 8.1 to 8.4 ms | 257 to 258 | 275 to 276 | 274 to 275 |

**WebKit** (with no load its frames come 17 ms apart, so the 10 ms cell is a steady 60 Hz there)

| frame callback busy for | frames (this patch's morphs) | v11.1.1: the plate lands (ms) | this patch (ms) |
| --- | --- | --- | --- |
| 10 ms | 17 ms (94 %) | 261 to 269 | 281 to 312 |
| 14 ms | 17 ms (77 %), 25 ms (20 %) | 264 to 279 | 287 to 301 |
| 20 ms | 25 ms (96 %) | 272 to 292 | 303 to 316 |
| 31 ms | 33 ms (89 %) | 280 to 310 | 307 to 320 |
| nothing | median 16.0 to 17.0 ms | 260 to 277 | 287 to 298 |

**Read.** At every rate, in both engines, this patch lands the plate 17 to 50 ms after v11.1.1. The 17 ms is the first frame: since round 2 a motion's first frame, begun before the motion was armed, paints its start, where v11.1.1 covers a fixed 16.7 ms of the spring in it (item 1's fixed first step). The end then falls on the page's next frame, up to one of its frames later. Past that the motion keeps the page's pace: at 120 Hz it lands 17 ms after v11.1.1 (274 to 275 ms against 257 to 258, Chromium), at 30 Hz 17 to 42 ms after (325 to 341 against 283 to 308), and at about 45 Hz, the rate the shortest-of-three cap lost 100 ms on, 302 to 333 ms against 275 to 283. In WebKit, whose frames come 17 ms apart with no load, it lands 281 to 320 ms against 260 to 310.

The load cells keep their bound (round 2's probe, `cpu` and `long`, rerun on v11.1.1 and this patch; `readings/round2-tables-*.md`):

**`cpu`, Chromium under a 4x CPU throttle**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.28 to 0.45 (1 of 6 over 0.4) | 0.06 to 0.18 | 0.11 to 0.18 | 0.69 to 0.7 | 16 to 25 | 557 to 567 |
| v11.1.1 | close | 0.45 to 0.78 (6 of 6 over 0.4) | 0.18 to 0.31 | 0.18 to 0.31 | 0.64 to 0.7 | 25 to 41 | 557 to 574 |
| this patch | open | 0.13 to 0.21 (0 of 6 over 0.4) | 0 to 0.01 | 0.07 to 0.12 | 0.04 to 0.09 | 9 to 27 | 290 to 310 |
| this patch | close | 0.14 to 0.23 (0 of 6 over 0.4) | 0 to 0.01 | 0.07 to 0.13 | 0.04 to 0.09 | 18 to 41 | 308 to 334 |

**`long`, an 80 ms task inside the arming task, Chromium**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.56 to 0.57 | 0.56 to 0.57 | 0.38 to 0.39 | 75 | 567 to 568 |
| v11.1.1 | close | 0.88 (3 of 3 over 0.4) | 0.62 | 0.62 | 0.33 | 83 to 84 | 558 to 567 |
| this patch | open | 0.14 (0 of 3 over 0.4) | 0.05 to 0.06 | 0.07 | 0.08 to 0.09 | 76 to 83 | 341 to 351 |
| this patch | close | 0.14 to 0.15 (0 of 3 over 0.4) | 0.05 | 0.07 to 0.08 | 0.07 to 0.09 | 83 to 84 | 349 to 351 |

**`long`, an 80 ms task in the morph's second frame, Chromium**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.05 | 0.57 | 0.33 | 75 to 76 | 557 to 559 |
| v11.1.1 | close | 0.73 to 0.75 (3 of 3 over 0.4) | 0.05 to 0.06 | 0.6 to 0.61 | 0.28 to 0.29 | 82 to 84 | 557 to 567 |
| this patch | open | 0.16 to 0.17 (0 of 3 over 0.4) | 0.01 to 0.02 | 0.09 | 0.06 to 0.09 | 74 to 82 | 340 to 350 |
| this patch | close | 0.13 to 0.22 (0 of 3 over 0.4) | 0 | 0.07 to 0.12 | 0.06 to 0.08 | 75 to 84 | 349 to 358 |

**`cpu`, WebKit as the machine was** (Playwright's WebKit has no CPU throttle)

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 to 0.39 (0 of 6 over 0.4) | 0.08 to 0.12 | 0.13 to 0.16 | 0.64 to 0.71 | 17 to 23 | 583 to 585 |
| v11.1.1 | close | 0.26 to 0.33 (0 of 6 over 0.4) | 0.08 to 0.1 | 0.13 to 0.16 | 0.62 to 0.7 | 19 to 42 | 583 to 602 |
| this patch | open | 0.24 to 0.26 (0 of 6 over 0.4) | 0.04 to 0.05 | 0.13 to 0.14 | 0 to 0.03 | 17 to 21 | 301 to 318 |
| this patch | close | 0.23 to 0.25 (0 of 6 over 0.4) | 0.03 to 0.05 | 0.13 to 0.14 | 0 to 0.07 | 29 to 40 | 320 to 339 |

**`long`, an 80 ms task inside the arming task, WebKit**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.33 to 0.34 (0 of 3 over 0.4) | 0.08 to 0.1 | 0.14 | 0.68 to 0.71 | 100 to 106 | 666 to 672 |
| v11.1.1 | close | 0.25 to 0.32 (0 of 3 over 0.4) | 0.08 to 0.1 | 0.13 to 0.15 | 0.68 to 0.7 | 103 to 121 | 672 to 686 |
| this patch | open | 0.23 to 0.25 (0 of 3 over 0.4) | 0.07 to 0.1 | 0.13 to 0.14 | 0 to 0.02 | 101 to 103 | 383 to 384 |
| this patch | close | 0.23 to 0.26 (0 of 3 over 0.4) | 0.07 to 0.1 | 0.13 to 0.14 | 0 to 0.01 | 104 to 121 | 388 to 406 |

**`long`, an 80 ms task in the morph's second frame, WebKit**

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.99 to 1 (3 of 3 over 0.4) | 0.08 to 0.12 | 0.62 to 0.64 | 0.32 to 0.41 | 89 to 92 | 583 to 584 |
| v11.1.1 | close | 0.63 to 0.68 (3 of 3 over 0.4) | 0.08 to 0.11 | 0.63 to 0.64 | 0.32 to 0.39 | 88 to 93 | 586 to 618 |
| this patch | open | 0.25 to 0.3 (0 of 3 over 0.4) | 0.03 to 0.07 | 0.14 to 0.16 | 0.04 to 0.09 | 90 to 92 | 382 to 387 |
| this patch | close | 0.22 to 0.26 (0 of 3 over 0.4) | 0.04 | 0.13 to 0.14 | 0 to 0.04 | 88 to 90 | 401 to 422 |

No face steps more than 0.4 in a frame on this patch in either engine (0.13 to 0.23 in Chromium, 0.22 to 0.30 in WebKit), and the plate's first three frames move at most 0.1 of its travel. The cap a long frame meets is the page's frame, so in WebKit, whose headless frames come 17 ms apart, a long frame covers a 17 ms frame of the spring rather than Chromium's 8 ms one; the step is that of the page's own frame.

`useDockSpring.frame-cap.test.ts` (10 cases) holds the clock to: one 60 Hz frame for a lone 100 ms frame on a fast page; the time since set-out in a first frame; the wall clock at 120 Hz, at 30 Hz once three intervals are seen, and on a page alternating 17 and 25 ms frames; one 30 Hz frame for a lone 100 ms frame on a 30 Hz page, and the longest of the three before it on the alternating page; a reversal's clock from the last painted frame, and in the frame it is asked for from inside a frame callback; and, for the exit clock, the end within its length and one frame on an 80 ms page, no frame over one 60 Hz frame of the run across a lone long frame, and the time since the call in its first frame. On v11.1.1 9 of 10 fail (the exit clock's cap across a lone long frame is v11.1.1's own); on round 2's patch 5 of 10 fail (30 Hz, the alternating page, the reversal from inside a frame, and both exit cases that are new); on this patch 10 of 10 pass (`readings/units-frame-cap.txt`).

### The exit clocks

**Root.** `runExitClock` (`src/composables/motion/spring/exitClock.ts:70-71`) advanced each frame by `Math.min(now - last, 1000 / 60)` and its first frame by 0. On a page painting every 80 ms each frame covered 16.7 ms of the exit, so a Dialog's 180 ms exit (the present row's 120 ms, stretched 1.5 times for a mount) took eleven frames after the first and left the page 865 to 868 ms after its close, and a side Sheet's 250 ms exit 1265 to 1269 ms (Chromium). The reduced-motion fade runs on the same clock, so it was as slow.

**Cure.** The exit clock steps by the shared pace, and its first frame covers the time since the call, held to the cap, so a run ends within its length and one frame of the call. A lone long frame still delays it by what it overran. (Round 5: the shared step is one 30 Hz frame, with nothing kept, so this holds at 30 Hz or faster; on the 80 ms lane an exit runs 2.4 times its length: *Second challenge, round 5*, *The exits*.)

**Witness** (`tools/round3/probe.mjs`, cells `exit`, `exitreduced` and `exitlong`, on `tools/round3/mounts/r3-exit.vue`: a Dialog and a side Sheet with no detents, each opened, left 1.6 s and closed from a task, three times). `exit` holds every frame busy for 78 ms, so frames come about 83 ms apart; `exitreduced` is the same under reduced motion; `exitlong` has no load and holds the exit's second frame for 80 ms. Gone is the first frame painted with no `role="dialog"` in the page, read by a mutation observer against the frame whose callbacks removed it.

**Chromium**

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 865 to 868 | 685 to 688 | 82.3 to 83.3 | 0.10 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1265 to 1269 | 1015 to 1019 | 82.6 to 83.3 | 0.00 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 868 to 870 | 688 to 690 | 83.3 | 0.10 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1024 to 1028 | 824 to 828 | 81.8 to 83.2 | 0.10 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 234 to 238 | 54 to 58 | 8.3 to 8.4 | 0.09 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 303 to 313 | 53 to 63 | 8.3 to 8.4 | 0.00 |
| this patch | 80 ms frames | Dialog | 180 | 234 to 236 | 54 to 56 | 83.2 to 83.3 | 0.46 to 0.50 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 312 to 313 | 62 to 63 | 81.9 to 82.6 | 0.00 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 233 to 237 | 53 to 57 | 81.6 to 83.3 | 0.46 to 0.50 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 234 to 238 | 34 to 38 | 83.2 to 84.1 | 0.42 to 0.47 |
| this patch | one 80 ms frame | Dialog | 180 | 246 to 250 | 66 to 70 | 8.3 to 8.5 | 0.08 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 313 to 315 | 63 to 65 | 8.3 to 8.4 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames | Dialog | 180 | 313 to 317 | 133 to 137 | 75.2 to 83.5 | 0.45 to 0.50 |
| phone-scroll's patch and this one | 80 ms frames | Sheet (right, no detents) | 250 | 389 to 393 | 139 to 143 | 81.4 to 82.7 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Dialog | 180 | 310 to 317 | 130 to 137 | 82.0 to 83.5 | 0.45 to 0.50 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 313 to 320 | 113 to 120 | 81.6 to 82.9 | 0.42 to 0.46 |
| phone-scroll's patch and this one | one 80 ms frame | Dialog | 180 | 248 to 256 | 68 to 76 | 8.3 | 0.07 to 0.08 |
| phone-scroll's patch and this one | one 80 ms frame | Sheet (right, no detents) | 250 | 318 to 325 | 68 to 75 | 8.1 to 8.4 | 0.00 |

**WebKit**

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 874 to 878 | 694 to 698 | 79.0 to 80.0 | 0.10 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1287 to 1288 | 1037 to 1038 | 80.0 | 0.00 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 877 to 881 | 697 to 701 | 79.0 to 80.0 | 0.10 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1044 to 1050 | 844 to 850 | 80.0 to 81.0 | 0.10 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 259 to 270 | 79 to 90 | 17.0 | 0.10 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 331 to 333 | 81 to 83 | 17.0 | 0.00 |
| this patch | 80 ms frames | Dialog | 180 | 240 to 241 | 60 to 61 | 80.0 | 0.47 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 323 to 325 | 73 to 75 | 80.0 to 81.0 | 0.00 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 242 to 245 | 62 to 65 | 80.0 to 81.0 | 0.47 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 244 to 247 | 44 to 47 | 81.0 to 82.0 | 0.44 |
| this patch | one 80 ms frame | Dialog | 180 | 258 to 261 | 78 to 81 | 17.0 | 0.12 to 0.13 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 319 to 324 | 69 to 74 | 16.0 to 17.0 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames | Dialog | 180 | 320 to 323 | 140 to 143 | 79.0 to 80.0 | 0.47 |
| phone-scroll's patch and this one | 80 ms frames | Sheet (right, no detents) | 250 | 404 to 408 | 154 to 158 | 80.0 to 81.0 | 0.00 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Dialog | 180 | 326 to 329 | 146 to 149 | 80.0 to 81.0 | 0.47 |
| phone-scroll's patch and this one | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 326 to 327 | 126 to 127 | 80.0 to 81.0 | 0.44 |
| phone-scroll's patch and this one | one 80 ms frame | Dialog | 180 | 267 to 275 | 87 to 95 | 16.0 to 17.0 | 0.11 to 0.12 |
| phone-scroll's patch and this one | one 80 ms frame | Sheet (right, no detents) | 250 | 338 to 341 | 88 to 91 | 17.0 | 0.00 |

**Read.** (Round 4 drops the page's intervals after a quarter second with none noted, so this cell, whose close comes 1.6 s after the open, now starts from 60 Hz frames: B1 has what it reads.) On a page painting every 83 ms the Dialog and the Sheet now leave within their clock and one frame of the close, under reduced motion too, where v11.1.1 took 4.8 and 5.1 times their clock; `role="dialog"` leaves with them. Each frame then moves the fade by about 0.46, which is the page's own rate: an 83 ms frame is 0.46 of a 180 ms fade. A lone 80 ms frame delays an exit by what it overran on both trees. With phone-scroll's patch beside this one an exit ends one frame later: that patch runs `done` on the frame after the last, so the last frame is painted before the surface leaves.

### R2. The folded face fades an element only when everything in it arrived

**Root** (the critic's). Round 2 faded, for each added node or changed text, its nearest element. A text that changed in an element that also held content that stayed faded that content from 0, and a text Vue rewrites (an element's only text is set as `textContent`, which removes the text node and adds another) faded its element from 0 at every change.

**Cure** (`GlassDock.vue`, `arrivals()`). The observer's records name what was added and what lost content. An added element arrives (round 4: only where its parent lost nothing in the batch, B3). An element that was there arrives only when everything in it is new: each of its children that holds content was added in the batch, and it lost none. An added text has no element of its own, so it arrives only with a parent filled that way, and an arrival whose parent is filled that way arrives with it; the outermost arrival fades. So a text that changes in place changes in place, as on v11.1.1, and a live value never fades, while a seat that was empty and is filled fades in once, over about 190 ms. Minor 1 is cured with it: the fade's one keyframe ends at the element's own opacity, so an arrival that rests at 0.8 fades in to 0.8 instead of appearing at once, and a `<Transition>`'s enter is told apart by its own running opacity transition, not by its opacity.

**Witness.** The critic's `ticker`, `badge` and `rest` cells on the fold page, folded at rest, the effective opacity per frame; and round 2's `insert` cells, rerun.

**Chromium**

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0, lowest 0, largest rise 0.056, largest fall 0 |

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.064, full after 191.5 ms, largest rise 0.071 | stays at 1 | stays at 1 | first frame 0.07, full after 191.9 ms, largest rise 0.067 |

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.081 | stays at 1 / stays at 1 | first frame 0, full after 208.3 ms, largest rise 0.069 / stays at 1 |
| this patch | first frame 0.063, largest rise 0.07, largest fall 0.139 | stays at 1 / stays at 1 | first frame 0, full after 209.9 ms, largest rise 0.071 / stays at 1 |

**WebKit**

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0.066, lowest 0.066, largest rise 0.098, largest fall 0 |

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.13, full after 200 ms, largest rise 0.128 | stays at 1 | stays at 1 | first frame 0.137, full after 200 ms, largest rise 0.121 |

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.147 | stays at 1 / stays at 1 | first frame 0, full after 233 ms, largest rise 0.122 / stays at 1 |
| this patch | first frame 0.137, largest rise 0.128, largest fall 0.247 | stays at 1 / stays at 1 | first frame 0, full after 217 ms, largest rise 0.153 / stays at 1 |

The critic read the ticker and the badge on round 2's patch in Chromium: the glyph beside the count at 0.08 in the frame after the change, and the word rewritten every 100 ms falling from 1 to 0 in one frame six times. On this patch both stay at 1 in both engines, as on v11.1.1.

### N1. A reversal fired from inside a frame callback

**Root** (the critic's). `playTo` cancelled the live spring's pending frame and requested another. A reversal made in a page's own frame callback that ran before the spring's in that frame left the spring nothing to write in it: the plate stood still for a frame and lurched.

**Cure** (`useDockSpring.ts`). The handle keeps one frame request across episodes: ending an episode keeps the request, and the re-based episode takes it, so the plate moves in the frame the reversal was asked for in.

**Witness** (the critic's `inframe` cell: an open reversed by Escape inside the frame the scalar passes 0.35):

**Chromium**

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 39.15, 0, 55.71, 6.43, -2.91, -9.98 | 8.0 to 9.9 |
| this patch | 46.84, 35.45, 19.3, 5.74, -3.93, -11.1 | 6.9 to 10.1 |

**WebKit**

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 89.03, 0, 52.46, 4.17, -11.29, -35.68 | 9.0 to 28.0 |
| this patch | 95.06, 40.86, 18.11, -6.74, -20.83, -38.05 | 7.0 to 31.0 |

On v11.1.1 the frame of the reversal writes nothing (the 0), in both engines; on this patch the plate moves in it and slows into the turn.

Hard cell 9 now names both ways a reversal arrives: from a task, as a key or a press does, and from a page's own frame callback.

### The owner's rulings

**M1: item 9 stands.** The dock's words and its theme glyph change on the frame the page's ink changes. No site note says they cross-fade; each says they change on the frame the page changes theme.

**M2: spring curves keep their 0.1 % horizons, and what is not the spring keeps its length.** Every line in glass's own code that read a spring's clock for something other than that spring (a bezier, a linear fade, a delay) runs on a fixed length, the one it read before item 6, times `--motion-tempo`: a duration token where one fits (`--duration-control` 0.12 s, `--duration-fast` 0.20 s, `--duration-slow` 0.45 s), a literal where none does. No spring token is added.

| line | reads | before item 6 | after item 6 | now |
| --- | --- | --- | --- | --- |
| `styles/glass/grasp.css:202`, `:206` | the grasp's fade and veil, a bezier on the dock clock | 0.21 s | 0.43 s | 0.21 s |
| `slider/styles.css:318` | the veil, a bezier on the dock clock | 0.21 s | 0.43 s | 0.21 s |
| `slider/styles.css:524` | a fade on the present clock | 0.20 s | 0.33 s | `--duration-fast` |
| `styles/utilities/btn.css:87` | the disclosure chevron, the punch curve on the present clock | 0.20 s | 0.33 s | `--duration-fast` |
| `dialog/styles.css:252` | the rebuff flash, linear on the press clock | 0.12 s | 0.28 s | `--duration-control` |
| `expandable-container/styles.css:17`, `:58` | a colour and a fade on the dock clock | 0.21 s | 0.43 s | 0.21 s |
| `dock/styles/cta-seat.css:65`, `:75` | the reveal's fallback, the present clock | 0.20 s | 0.33 s | `--duration-fast` |
| `styles/glass/reveal.css` (`--reveal-fade-clock`, new) | the fade and blur legs on the register's clock, overlay and menu (the tooltip's register clock is `--duration-fast` and stays) | 0.45 and 0.20 s | 0.67 and 0.33 s | `--duration-slow` and `--duration-fast` |
| `styles/animations.css:315` | the top layer's filter leg, an ease-out on the overlay clock | 0.45 s | 0.67 s | `--duration-slow` |
| `styles/glass/liquid-enter.css:59`, `:85` | the display arm (an ease-out) and the 1/φ overlap, a delay, on the present clock | 0.20 s | 0.33 s | `--duration-fast`; the spring itself reads its own clock |
| `styles/glass/viz-enter.css:33` | the cascade's cap, a delay on the panel clock | 0.45 s | 0.67 s | `--duration-slow` |
| `handmark/HandMark.vue:679` | the per-line delay on the present clock | 0.20 s | 0.33 s | `--duration-fast` |
| `composables/motion/reveal/entranceRegister.ts` | the cascade's cap, a delay | the band settle | the horizon | the band settle again |
| `styles/view-transition.css:98` | the route cut's alpha, linear on the present clock | 0.20 s | 0.33 s | `--route-route-fade-clock`, `--duration-fast` |
| `styles/view-transition.css:107`, `:121`, `:272`, `:278` | the world's alpha, linear on the world clock | 0.57 s | 0.72 s | `--route-world-fade-clock`, 0.57 s |
| nine `scale` legs (`styles/glass/control-bit.css:357`, `styles/utilities/base.css:214`, `:238`, `:329`, `button/styles.css:105`, `card/styles.css:147`, `:182`, `_shared/menu/menu.css:36`, `:54`, `:85`) | the press curve on the press clock, which `.motion-calm` and reduced motion swap for a bezier | 0.12 s | 0.28 s under the bezier | `--transition-liquid-spatial-duration`: the press clock with the spring, `--duration-control` with the bezier |

- **The exits** are written over their row's `-settle` again, each with its row's factor, 0.6 × the band settle ÷ the horizon (press 0.2571, present 0.3636, dock 0.293, panel 0.403, bloom 0.3828, world 0.475; `scripts/regen-spring-tokens.mjs`), so they keep v11.1.1's seconds, and a page that zeroes `-settle` under reduced motion still gets 0.12 s. Round 2 wrote them in seconds, which took Home Assistant's reduced-motion exits from 0.12 s to 0.12 to 0.25 s (minor 4); its dot's leave (`frontend/src/tiles/css/tabs.css:133-135`) keeps 0.12 s.
- **Under reduced motion nothing the moved lines play changes.** glass's `@layer reduced-motion` (`styles/utilities/a11y-overrides.css:20-30`) zeroes every layered transition, the moved lines among them, and only its `!important` carves keep a fade: an overlay's and a menu's fade are the reveal carve's 0.20 s, and a press under `.motion-calm` is 0, on v11.1.1 and on this patch, with or without every `-settle` zeroed (the round-3 critic's `prm` and `prmoff` cells, rerun in round 4). Home Assistant's cards import that layer through glass's `accessibility.css` (`frontend/src/core/sheet.css:49`), so its reduced-motion arm sees the same. (Corrected in round 4. This bullet said the moved lines now played under that arm at 0.20 to 0.45 s, and Home Assistant's note advised `--motion-tempo: 0`, which would turn every exit into a cut; the note's paragraph is cut.)
- **Two companion clocks, neither a spring token.** `--transition-liquid-spatial-duration` is generated beside `--transition-liquid-spatial` (the press clock), and set to `--duration-control` where `.motion-calm` and reduced motion swap the curve for a bezier. The route grammar's root-pair alpha reads `--route-route-fade-clock` and `--route-world-fade-clock` (`styles/tokens/motion-registers.css`); the window's unpartnered halves ride the same clock as the root pair, so alpha is still conserved, and the world's recede still rides the world clock and finishes after the foreground.
- **Kept.** `deck/styles/turn.css:99`, the visibility delay that is the turn spring's own end. ~~`sortable-list/styles.css:226`, a spring curve on an exit clock, as on v11.1.1. Outside this ruling: `turn.css:174`, the flat-push arm, plays the world curve on the panel clock, as on v11.1.1.~~ (Corrected in round 7. On v11.1.1 the press exit clock was also the press curve's own length; on this patch the curve runs to its horizon, 0.28 s, so over the 0.12 s exit clock the ghost's fade ran the press spring 2.33 times as fast. By the orchestrator's ruling on item 6 the fade now plays the press spring on its own clock, and the flat push the world spring on its own: *Second challenge, round 7*, E1.)
- **Tests that pinned a clock** move with it: `glass-subtlety.test.ts` (the grasp's and the slider's clocks), `route-motion.test.ts` (it reads the exit factors), `entrance-register.test.ts` and `sheet-gesture.test.ts` (the band settle; `sheet-gesture` failed on round 1's and round 2's patches and passes on v11.1.1 and this one), `binary-triad.test.ts` and `Button.test.ts` (the spatial clock). `dissolve.test.ts` is v11.1.1's again.
- **The sites.** `SITES.md` tells each site the same for its own lines, named in each note: value.js's FLIP (`demo/shell/flipRegions.ts:47`) and its cascade delay, daraksha's Folio delay (`src/scripture/Folio.vue:444`), atlas's swap (`platform/chrome/dock/Dock.css:314`), the spec that expects 210 ms (`Dock.ow-chrome.browser.spec.ts:5`, `:126`) and atlas's other fades and delays, Home Assistant's shake (`frontend/src/features/glass-hold/GlassHold.ts:13`), fourier's aside fade and keyframes' drill fades. Each note says a spring curve on its own clock needs nothing.

### Overflow: the end seat's ring in a squeezed run

**Root.** v11.1.1's horizontal run is a scroll port at every width, and the ring room at its ends (item 3) leaves it 4 px wider than its port at its natural width. Squeezed 1 to 4 px narrower it has a range of 5 to 8 px, and a key's reach to its end seat scrolls the whole row that far to show the ring. With overflow's patch alone the natural width has no range, but a squeeze of 1 to 4 px still leaves a scroller with that range, and the reach moves the row 1 to 4 px.

**Cure** (round 1's item 3, unchanged here). A horizontal run whose seats fit its port is not a scroll port (`run.css`, `data-run-fits`). Its reserves yield down to the ring's reach, so a run squeezed by up to that room still fits; it neither clips nor scrolls, and the end seat's ring paints into the dock's padding. A run whose seats do not fit stays a scroller, and a key's reach glides it to the seat.

**Witness** (`tools/round3/probe.mjs`, cell `squeeze`, on `tools/round3/mounts/r3-squeeze.vue`: three-seat docks in hosts narrowed 0, 1, 2, 3, 4 and 8 px below the width each asks, the end seat focused by keyboard). The ring cut is how much of the end seat's ring (its outline's width and offset) lies past an ancestor that clips. (Round 4: the range column below prints 0 for a run whose overflow is visible. Such a run's seats still pass its port by up to the squeeze, 1 to 4 px, which it paints into the dock's padding and does not scroll; round 4's table gives both. The "overflow's patch and this one" rows were read on a tree `patch` made with fuzz, B2.)

**Chromium**

| tree | narrower by | fits | run's overflow | sideways range at rest (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 1 | -1 | 0 |
| overflow's patch | 2 | yes | auto | 2 | -2 | 0 |
| overflow's patch | 3 | yes | auto | 3 | -3 | 0 |
| overflow's patch | 4 | yes | auto | 4 | -4 | 0 |
| overflow's patch | 8 | yes | auto | 8 | -8 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 0 | 0 |
| this patch | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch and this one | 0 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 1 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 2 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 3 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 4 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 8 | yes | visible | 0 | 0 | 0 |

**WebKit**

| tree | narrower by | fits | run's overflow | sideways range at rest (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 0 | 0 | 0.78 |
| overflow's patch | 2 | yes | auto | 0 | 0 | 1.78 |
| overflow's patch | 3 | yes | auto | 0 | 0 | 2.78 |
| overflow's patch | 4 | yes | auto | 0 | 0 | 3.78 |
| overflow's patch | 8 | yes | auto | 8 | 0 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 0 | 0 |
| this patch | 8 | no | auto | 12 | -12 | 0 |
| overflow's patch and this one | 0 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 1 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 2 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 3 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 4 | yes | visible | 0 | 0 | 0 |
| overflow's patch and this one | 8 | yes | visible | 0 | 0 | 0 |

**Read.** On this patch, alone or with overflow's, a run 1 to 4 px narrower than it asks keeps its seats where they rest when the end seat is focused, has no sideways range, and shows the whole ring, in both engines. v11.1.1 shows the whole ring by scrolling the row 4 to 8 px, in both engines. Overflow's patch alone scrolls it 1 to 4 px in Chromium; in WebKit it leaves the row where it is and its clip cuts 0.78 to 3.78 px of the ring. At 8 px this patch alone no longer fits, and the reach glides the row 12 px to the seat with the ring whole; with overflow's patch the run still fits at 8 px.

### The critic's other items

| item | this round |
| --- | --- |
| N2, the two open rulings | Ruled by the owner and built (above). |
| minor 1, an arrival resting below 1 | Cured with R2: the fade ends at the element's own opacity (the `rest` cell). |
| minor 2, the unit file | A 30 Hz case and a case for a page alternating 17 and 25 ms frames are added; round 2's patch fails both. The 120 Hz case still fails on v11.1.1 only through its first frame, which it is kept for. |
| minor 3, the seven site notes | Each note's round-2 block is corrected in place (R1's sentence and the folded face's rule), and a round-3 block is added. |
| minor 4, Home Assistant's reduced-motion exits | Cured in glass: the exits are written over `-settle` again (M2). |
| minor 5, `exitClock.ts` | Cured: it steps by the shared pace (above). |
| minor 6, round 1's minors | Stand as round 2 left them. |
| minor 7, the trees on disk | Round 2's trees (`r2-base`, `r1-cure`, `r2-cure`) and the critic's (`c3-base`, `c3-cure`, `c3-fix`) were no longer on disk when this round began; `DELETED.tsv` has no line for them. This round's own five were refused removal by this session's permission check and are still on disk (*Files*). |

### Checks

- `vue-tsc --noEmit -p tsconfig.src.json` on the cure: clean.
- The whole unit suite (vitest, happy-dom, `--maxWorkers=2`, one guarded run per tree; `readings/units-cure.txt`): on this patch 2509 tests, 2456 pass, 39 fail and 14 skip; on v11.1.1 2494 tests, 2439 pass, 41 fail and 14 skip. No test fails on this patch that passes on v11.1.1. The 39 fail on both trees and read what an archive does not hold: `docs/` (`consumer-prose`, `dissolve`'s reduced-motion case, `easing.contract`'s consumer addendum), `dist/` (`backdrop-prefix-normalization`, `public-surface`) and the git history and CI files (`tests/gates`: boot-graph, gate-register, ci-sparse-checkout, the lightningcss polyfill). `comment-ratio` fails on v11.1.1's tree only, which has no git index for its census to read. Two tests failed on this patch's first run and were cured before the second: `overfit-structure`'s export reach (`framePace.ts` exported its cap, which nothing outside it reads; it is module-private now) and `Button.test.ts`'s reduced-motion case, which pinned the scale leg's clock and now reads `--transition-liquid-spatial-duration`.
- `useDockSpring.frame-cap.test.ts`: 10 of 10 pass on this patch; 9 of 10 fail on v11.1.1 and 5 of 10 on round 2's patch (`readings/units-frame-cap.txt`).
- The generator, `scripts/regen-spring-tokens.mjs`, rewrites `scheme-spring.css` byte for byte on the cure, the spatial curve's clock included.
- (Round 4: this check passed without reading. It ran `git apply --check` inside glass's work tree, where `git apply` reads a `diff --git` patch's paths from the repository's root and skips them all; with git held to the copy, this patch and overflow's did not apply together, B2.) The stack (`tools/round3/stack.sh`, `readings/stack.txt`), on a fresh v11.1.1 archive (`src`, `tests`, `tests-visual`, `scripts`) with the lanes' patches as they stand (colour-mix's `cure.patch`, phone-scroll's `cure.patch` of 19:16 and its `scrim.patch`, overflow's `cure.patch`): this patch applies with `git apply --check` clean and `patch -p1` with no fuzz and no offset alone, before and after each of the four, after colour-mix, scrim and overflow together, and after colour-mix, phone-scroll and overflow, whose `sheet/styles.css` hunk fails against phone-scroll's. Two pairs of lanes do not apply to each other without this patch: phone-scroll's `cure.patch` and `scrim.patch` (`sheet/motion.ts:50`), and phone-scroll's and overflow's (`sheet/styles.css`, one hunk of four). This patch touches neither file.
- To sit beside phone-scroll's patch, this patch leaves `runExitClock`'s doc comment to it (phone-scroll's rewrites it) and states the pace in the function's body, and its `ownTrigger` block in `PopoverContent.vue` sits below `useLeaveFinished`, clear of phone-scroll's hunk. When both land, that doc comment's "It advances by at most one 60 Hz frame per frame" should read "by at most the page's own frame".
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round3/` and the patch's added lines: no hits. The patch's added comments carry no ids.

### Not run

- **Real Safari, headed browsers, a device at 30 Hz** (an iPhone in Low Power Mode). Not allowed here; the slower rates were made by a busy frame callback, in both engines.
- **A CPU throttle in WebKit.** Playwright's WebKit has none; the `long` cell stands in for it.
- **The route grammar and the calm press in a browser.** Their new clocks are read by `route-motion.test.ts`, `spring-authority.test.ts` and `binary-triad.test.ts`; no view transition and no `.motion-calm` press was filmed.
- **glass's springs outside the dock and the exit clock** (`useSpring`, the sheet's detent spring, sortable-list, the drag morph, the scroll scene) still run on keyframes.js's loop, uncapped; none was read under load.
- **The arm's own cost.** The long frame is still there; hard cell 7, for 11.2.0.
- **The fold spec and the first round's witness.** Not rerun; round 2's runs of them stand. This round changes the clock's cap, the folded face's arrivals and the reversal's frame request, which this round's cells read.
- **Deleting this round's trees.** Refused by this session's permission check; not retried (*Files*).
- **atlas's spec at 430 ms.** Read from its source (it reads the clock from the page), not run.
- **Live sites with the patch.** Read-only; the sites were read from source: fourier (8fa4188), value.js (ad3a4df63), keyframes.js (9ede803f) and daraksha (c2d0bb8) at `origin/master`; atlas at its live line, `.u-build/lv-atlas` (da0528f), since its `origin/master` (e46ec71) pins glass `^6.0.0`; gaggle's `origin/master` (648b2b0) has no page dock and its report dock reads none of the clocks; Home Assistant at hassio-config `hassos/master` (062c6f134).

## Second challenge, round 4 (2026-11-29)

Built by a workflow seat (claude-opus-5-5) against the round-3 critic (`critique.md`, "Second challenge, round 3": B1 to B4, M1 and minors 1 to 7). What rounds 1 to 3 built and read still holds except where this section says otherwise; where it changes an earlier section's claim, that section carries a pointer here.

**Trees.** Plain directories under `trees/`, each `git archive v11.1.1 -- . ':(exclude)docs'` with `node_modules` a symlink to the main checkout:

- `r4-base`: v11.1.1 as published.
- `r4-cure`: v11.1.1 with this patch. `cure-11.1.2.patch` is its `git diff` against v11.1.1 (a git index in the tree, the base committed from the archive, git held to the tree by `GIT_CEILING_DIRECTORIES`).
- `r4-ovf`: v11.1.1 with overflow's `cure.patch`; `r4-stack`: `r4-ovf` with this patch, both applied with `git apply`.
- `r4-r3`: v11.1.1 with round 3's patch (`tools/round3/cure-r3.patch`), read by the unit file only, then removed.

Round 3's five trees (`c4-base`, `c4-cure`, `c4-ovf`, `c4-stack`, `c4-ps`) were removed at the start of this round and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` (the critic's minor 7).

Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`; it paints at 120 Hz. WebKit is Playwright's build 2311 under `guarded --exclusive webkit`, which is not Safari. The machine's load average was 30 to 38 through the browser runs. No reading depends on backdrop blur.

### B1. A slow stretch hands nothing to the next motion

(Round 5 cuts the estimate this section builds, for the window the round-4 critic found inside its quarter second (C1) and the price below: *Second challenge, round 5*. Its readings stand as the record of why.)

**Root** (the critic's). Round 3 kept the page's last three frame intervals in one module with no age. They are noted only while one of glass's own clocks runs, so after a motion on a page painting every 80 ms they stayed at 80 ms through any rest, and the next motion's first long frame (the arm's, or one in its first frames) covered up to 80 ms, as on v11.1.1. In the critic's cells a dock face then changed by 0.91 to 1 in one frame, a Dialog's fade by 0.40 to 0.45 and a side Sheet by 109 to 118 px, where v11.1.1 moves the last two 0.07 to 0.11 and 19 to 29 px. `useSpringMount`'s entrance noted its frames into the estimate without reading the cap (minor 6), so a Dialog opened during a slow stretch set the next exit's cap.

**Cure** (`src/composables/motion/core/framePace.ts`).

- The intervals are dropped when a quarter second passes with none noted. An interval longer than that is a gap, not a frame of the page's, and is not noted.
- A frame advances a clock by at most the second longest of the last six intervals, held to twice the shortest of them, and never less than a 60 Hz frame; until two intervals are noted, a 60 Hz frame. One long or dropped interval is then never the page's frame, wherever it falls (M1): on a 60 Hz page a dropped frame before a lone long frame leaves its cap at 16.7 ms, where round 3's longest of three raised it to 33. A page whose frames alternate between two lengths has three of each among six, so its longer frame is the second longest and the page keeps the wall clock, as on round 3.
- `useSpringMount`'s entrance, which runs on keyframes.js's loop and reads no cap, no longer notes its frames. Only the clocks that read the cap feed it: the dock's springs and the exit clock (minor 6). `frameStep` is the module's one export.

**What it costs.** After a rest a clock's first three frames are held to 60 Hz ones while the page's pace is read again: the first, which covers the time since the clock set out; the second, with no interval noted; the third, with one. One interval cannot be told from a lone long frame. B1's own cells are that case: an exit whose second frame is held 80 ms on a fast page reads, up to that frame, exactly as a page painting every 80 ms does. So a page that still paints slowly after a rest moves more slowly in its first frames:

- The dock at 30 Hz lands 57 to 100 ms after v11.1.1's time (Chromium 374 to 383 ms against 283 to 317; WebKit 357 to 382 against 292 to 300). Round 3 read 325 to 341 and 307 to 320 ms in the same cell, from an estimate the cell's earlier motions had set. At 45 to 120 Hz it lands 15 to 72 ms after (round 3: 17 to 50).
- On a page painting every 80 to 83 ms, a Dialog closed 1.6 s after it opened leaves 391 to 401 ms after its close and a side Sheet 471 to 478 ms in Chromium, and 324 to 326 and 404 to 410 ms in WebKit. v11.1.1 reads 869 to 876 and 1268 to 1273 ms in Chromium and 883 to 895 and 1304 to 1309 in WebKit; round 3 read 233 to 237 and 312 to 313 in Chromium. That is the exit's length and up to three and a half of the page's frames (the first three frames cover at most 50 ms of it), not the brief's one.

The brief's one-frame bound holds for an exit that starts within a quarter second of another clock's frame. The unit case "ends within its clock and one frame of the call on a page painting every 80 ms, whose pace a clock that ran just before read" reads it. The brief's lane closes its Dialog 1.6 s after opening it, with no clock running between.

The brief asks for both the age and that bound on that lane. With no frame noted for 1.6 s, having both needs a frame source while glass is at rest: a frame request every frame for as long as a page might paint slowly, which keeps an idle page waking at its frame rate. It is not built.

Trusting one interval (the third frame takes the second's interval) would end those exits one frame sooner and land the 30 Hz dock about 17 ms sooner. It also lets a long interval followed by a long frame at a motion's start cover the first's length: engine-free, two 42 ms frames on a 120 Hz page give a face step of 0.60 against 0.22 (`tools/round4/sim.mjs`, `readings/sim.json`). It is left out, for M1's reason. The owner may weigh it.

**Witness.** The critic's cells (`tools/critique4/probe.mjs`), round 3's (`tools/round3/probe.mjs`: `steady` at five rates, `inframe`, `ticker`, `badge`, `rest`, the exits, and `squeeze` on four trees), round 2's (`tools/round2/probe.mjs`: `cpu`, `long`, `reverse`, `insert`) and this round's (`tools/round4/probe.mjs`: `hoverfade`, `moved`, `swapglyph`), rerun on `r4-base` and `r4-cure` in both engines, one guarded batch per engine (`tools/round4/batch.sh`; `readings/*-chromium.json`, `readings/*-webkit.json`). `tools/round4/tables.py <engine>` prints every table (`readings/tables-chromium.md`, `readings/tables-webkit.md`); the sections below give the ones each item rests on.

`stale`: an 80 ms task at a motion's start (in the arming task, the first frame or the second), on a fresh page and then twice after one open and one close at 80 ms frames and 1.2 s of rest. `stalexit`: an exit's second frame held 80 ms, on a fresh page and after the surface opened at 80 ms frames and 1 s of rest. `mid`: an 80 ms task in the morph's fourth frame; `middrop`: the same, with 20 ms more in the second frame (M1).

**Chromium**

`stale`

| tree | the task in | fresh page: largest face step, open / close | fresh page: plate's largest share, open / close | after a slow stretch: largest face step, opens / closes | after a slow stretch: plate's largest share, opens / closes |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | 1 / 0.88 | 0.62 / 0.62 | 1, 1 / 0.88, 0.88 | 0.57, 0.57 / 0.62, 0.61 |
| v11.1.1 | the first frame | 1 / 0.88 | 0.57 / 0.62 | 1, 1 / 0.88, 0.88 | 0.57, 0.57 / 0.62, 0.67 |
| v11.1.1 | the second frame | 1 / 0.75 | 0.56 / 0.66 | 1, 1 / 0.75, 0.72 | 0.57, 0.57 / 0.61, 0.65 |
| this patch | the arming task | 0.13 / 0.14 | 0.07 / 0.08 | 0.2, 0.2 / 0.13, 0.13 | 0.11, 0.11 / 0.07, 0.07 |
| this patch | the first frame | 0.15 / 0.2 | 0.08 / 0.11 | 0.2, 0.2 / 0.15, 0.14 | 0.11, 0.11 / 0.08, 0.07 |
| this patch | the second frame | 0.16 / 0.2 | 0.09 / 0.11 | 0.23, 0.14 / 0.13, 0.13 | 0.12, 0.08 / 0.07, 0.07 |

| tree | the slow stretch's frames (ms) |
| --- | --- |
| v11.1.1 | 74 to 92 |
| this patch | 73 to 85 |

`stalexit`

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.071, 0.071 | 0.071, 0.071 |
| v11.1.1 | Sheet (right, no detents) | 19, 22.1 px | 19, 19 px |
| this patch | Dialog (opacity) | 0.071, 0.071 | 0.071, 0.071 |
| this patch | Sheet (right, no detents) | 19, 19 px | 19, 19 px |

`mid` (Chromium's frames held near 60 Hz in this cell and the next)

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.45 | 0.42 to 0.45 | 0.42 to 0.43 / 0.42 to 0.45 |
| this patch | 0.25 | 0.25 to 0.26 | 0.14 / 0.14 |

`middrop`

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.65 to 0.84 | 0.45 to 0.6 | 0.34 to 0.39 / 0.33 to 0.35 |
| this patch | 0.25 | 0.25 to 0.26 | 0.14 / 0.14 |

**WebKit**

`stale`

| tree | the task in | fresh page: largest face step, open / close | fresh page: plate's largest share, open / close | after a slow stretch: largest face step, opens / closes | after a slow stretch: plate's largest share, opens / closes |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | the arming task | 0.41 / 0.24 | 0.16 / 0.12 | 0.37, 0.37 / 0.25, 0.29 | 0.15, 0.15 / 0.14, 0.12 |
| v11.1.1 | the first frame | 1 / 0.88 | 0.66 / 0.67 | 1, 1 / 0.88, 0.88 | 0.63, 0.64 / 0.7, 0.69 |
| v11.1.1 | the second frame | 1 / 0.65 | 0.62 / 0.64 | 0.97, 1 / 0.65, 0.68 | 0.6, 0.6 / 0.65, 0.63 |
| this patch | the arming task | 0.2 / 0.21 | 0.11 / 0.11 | 0.24, 0.25 / 0.23, 0.25 | 0.13, 0.14 / 0.13, 0.14 |
| this patch | the first frame | 0.23 / 0.24 | 0.13 / 0.13 | 0.24, 0.25 / 0.24, 0.26 | 0.13, 0.14 / 0.13, 0.14 |
| this patch | the second frame | 0.25 / 0.24 | 0.14 / 0.13 | 0.26, 0.24 / 0.25, 0.23 | 0.14, 0.13 / 0.14, 0.12 |

| tree | the slow stretch's frames (ms) |
| --- | --- |
| v11.1.1 | 82 to 96 |
| this patch | 82 to 94 |

`stalexit`

| tree | surface | fresh page: largest step in one frame | after a slow stretch: largest step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | Dialog (opacity) | 0.105, 0.106 | 0.105, 0.104 |
| v11.1.1 | Sheet (right, no detents) | 29.1, 29.2 px | 29.2, 29.3 px |
| this patch | Dialog (opacity) | 0.112, 0.108 | 0.113, 0.115 |
| this patch | Sheet (right, no detents) | 30, 29.9 px | 29.7, 31.4 px |

`mid`

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.44 to 0.49 | 0.47 to 0.49 | 0.44 to 0.48 / 0.47 to 0.49 |
| this patch | 0.25 | 0.25 | 0.14 / 0.14 |

`middrop`

| tree | largest face step, opens | closes | plate's largest share, opens / closes |
| --- | --- | --- | --- |
| v11.1.1 | 0.68 to 0.74 | 0.57 to 0.61 | 0.35 to 0.38 / 0.37 to 0.4 |
| this patch | 0.25 to 0.27 | 0.25 | 0.14 to 0.15 / 0.14 |

**Read.** After a slow stretch that has ended, this patch's largest face step in a frame is 0.13 to 0.23 in Chromium and 0.23 to 0.26 in WebKit, as on a fresh page (0.13 to 0.20 and 0.20 to 0.25). v11.1.1 reads 0.72 to 1 in Chromium and, with the task in the first or second frame, 0.65 to 1 in WebKit; round 3's patch read 0.91 to 1 (the critic's reading). An exit whose second frame is held 80 ms moves in that frame as v11.1.1 does, after a slow stretch or not: the Dialog's fade 0.071 and the Sheet 19 px in Chromium, and 0.108 to 0.115 and 29.7 to 31.4 px in WebKit, where v11.1.1 reads 0.104 to 0.106 and 29.1 to 29.3 px and round 3's patch moved them 0.40 to 0.45 and 109 to 118 px. WebKit's steps are within 9 % of v11.1.1's: the cap there is the page's own frame, where v11.1.1's is a fixed 60 Hz one. With a dropped frame before the long one (`middrop`) the face steps 0.25 to 0.26 in Chromium and 0.25 to 0.27 in WebKit, as with the long frame alone (`mid`, 0.25 to 0.26 and 0.25), where v11.1.1 reads 0.45 to 0.84 and 0.57 to 0.74 (M1).

**The rates and the exits after a rest** (round 3's `steady` cell, 3 opens and 3 closes per rate, each after a rest, the time until the plate is within 0.5 px of its end; and its exit cells, each surface opened, left 1.6 s and closed from a task, three times):

**Chromium**

`steady`

| frame callback busy for | median frame (this patch, ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- |
| 10 ms | 15.3 to 16.6 | 258 to 268 | 283 to 308 | 290 to 308 |
| 14 ms | 16.7 to 16.8 | 266 to 275 | 292 to 317 | 308 to 317 |
| 20 ms | 24.9 to 25 | 275 to 292 | 325 to 334 | 325 to 334 |
| 31 ms | 33.3 to 33.4 | 283 to 317 | 374 to 383 | 374 to 383 |
| nothing | 8.3 | 258 | 273 to 285 | 284 to 293 |

`exit`, `exitreduced`, `exitlong`

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 869 to 876 | 689 to 696 | 82.2 to 83.3 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1268 to 1273 | 1018 to 1023 | 83.2 to 83.3 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 868 to 871 | 688 to 691 | 83.3 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1033 to 1038 | 833 to 838 | 83.3 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 234 to 241 | 54 to 61 | 8.3 | 0.08 to 0.09 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 302 to 309 | 52 to 59 | 8.3 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 391 to 401 | 211 to 221 | 83.2 to 83.3 | 0.47 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 471 to 478 | 221 to 228 | 81.5 to 83.3 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 390 to 398 | 210 to 218 | 83 to 83.4 | 0.47 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 396 to 472 | 196 to 272 | 82.3 to 83.3 | 0.41 to 0.42 |
| this patch | one 80 ms frame | Dialog | 180 | 244 to 245 | 64 to 65 | 8.3 | 0.08 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 310 to 312 | 60 to 62 | 8.3 | 0 |

**WebKit**

`steady`

| frame callback busy for | median frame (this patch, ms) | v11.1.1: the plate lands (ms) | this patch (ms) | this patch: `data-morphing` lasts (ms) |
| --- | --- | --- | --- | --- |
| 10 ms | 16 to 20 | 261 to 274 | 297 to 317 | 297 to 334 |
| 14 ms | 19 to 21 | 263 to 279 | 299 to 335 | 299 to 335 |
| 20 ms | 24 to 26 | 271 to 292 | 311 to 343 | 315 to 348 |
| 31 ms | 36 to 37 | 292 to 300 | 357 to 382 | 357 to 382 |
| nothing | 17 | 266 to 275 | 290 to 292 | 292 to 307 |

`exit`, `exitreduced`, `exitlong`

| tree | cell | surface | its clock (ms) | the close to `role="dialog"` gone (ms) | past its clock (ms) | frames (ms) | largest opacity step |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 80 ms frames | Dialog | 180 | 883 to 895 | 703 to 715 | 80 to 81 | 0.1 |
| v11.1.1 | 80 ms frames | Sheet (right, no detents) | 250 | 1304 to 1309 | 1054 to 1059 | 81 | 0 |
| v11.1.1 | 80 ms frames, reduced motion | Dialog | 180 | 890 to 892 | 710 to 712 | 80 to 81 | 0.1 |
| v11.1.1 | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 1063 to 1070 | 863 to 870 | 81 to 82 | 0.1 |
| v11.1.1 | one 80 ms frame | Dialog | 180 | 270 to 272 | 90 to 92 | 16 to 17 | 0.1 to 0.11 |
| v11.1.1 | one 80 ms frame | Sheet (right, no detents) | 250 | 335 to 340 | 85 to 90 | 16 to 17 | 0 |
| this patch | 80 ms frames | Dialog | 180 | 324 to 326 | 144 to 146 | 80 to 81 | 0.49 |
| this patch | 80 ms frames | Sheet (right, no detents) | 250 | 404 to 410 | 154 to 160 | 80 to 81 | 0 |
| this patch | 80 ms frames, reduced motion | Dialog | 180 | 327 to 338 | 147 to 158 | 80 to 83 | 0.49 to 0.5 |
| this patch | 80 ms frames, reduced motion | Sheet (right, no detents) | 200 | 341 to 415 | 141 to 215 | 81 to 84 | 0.45 |
| this patch | one 80 ms frame | Dialog | 180 | 256 to 266 | 76 to 86 | 16 to 17 | 0.1 to 0.11 |
| this patch | one 80 ms frame | Sheet (right, no detents) | 250 | 323 to 347 | 73 to 97 | 17 | 0 |

**Read.** At 30 Hz the plate lands 57 to 100 ms after v11.1.1's time, the cost set out above; at the faster rates 15 to 59 ms after in Chromium and 15 to 72 in WebKit. `data-morphing` lasts until the plate lands or up to a frame after, and stays the landing signal. On v11.1.1 each exit on the 80 ms page runs far past its clock, in both engines (the brief's red): the Dialog by 689 to 696 ms in Chromium and 703 to 715 in WebKit, the Sheet by 1018 to 1023 and 1054 to 1059. On this patch the Dialog leaves 211 to 221 ms past its clock in Chromium and 144 to 146 in WebKit, and the Sheet 221 to 228 and 154 to 160; under reduced motion the Dialog 210 to 218 and 147 to 158 and the Sheet 196 to 272 and 141 to 215: up to three and a half of the page's frames, not the brief's one, as B1's cost says. Each frame on that page moves the Dialog's fade 0.47 to 0.50, the step of an 80 ms frame of a 180 ms exit, where v11.1.1 moves it 0.1 per frame. A lone 80 ms frame delays an exit by 60 to 65 ms in Chromium and 73 to 97 in WebKit, as on v11.1.1 (52 to 61 and 85 to 92).

**The load cells** (round 2's probe; `cpu` is Chromium's 4x CPU throttle, and WebKit as the machine was):

**Chromium**

`cpu`

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.34 to 0.88 (5 of 6 over 0.4) | 0.11 to 0.46 | 0.14 to 0.46 | 0.49 to 0.71 | 17 to 59 | 558 to 585 |
| v11.1.1 | close | 0.78 to 0.88 (6 of 6 over 0.4) | 0.31 to 0.57 | 0.31 to 0.57 | 0.38 to 0.64 | 41 to 75 | 575 to 590 |
| this patch | open | 0.14 to 0.25 (0 of 6 over 0.4) | 0 to 0.01 | 0.08 to 0.14 | 0 to 0.08 | 16 to 41 | 307 to 333 |
| this patch | close | 0.14 to 0.25 (0 of 6 over 0.4) | 0 | 0.08 to 0.14 | 0 to 0.09 | 24 to 51 | 309 to 359 |

`long`, an 80 ms task inside the arming task

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.56 to 0.62 | 0.56 to 0.62 | 0.33 to 0.39 | 74 to 84 | 558 |
| v11.1.1 | close | 0.88 (3 of 3 over 0.4) | 0.61 to 0.62 | 0.61 to 0.62 | 0.33 to 0.34 | 82 to 83 | 558 to 567 |
| this patch | open | 0.13 to 0.14 (0 of 3 over 0.4) | 0.05 to 0.06 | 0.07 | 0.06 to 0.09 | 75 to 84 | 340 to 350 |
| this patch | close | 0.13 (0 of 3 over 0.4) | 0.05 | 0.07 | 0.08 to 0.09 | 75 to 83 | 342 to 350 |

`long`, an 80 ms task in the morph's second frame

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 1 (3 of 3 over 0.4) | 0.05 | 0.57 | 0.33 | 75 | 558 |
| v11.1.1 | close | 0.75 to 0.76 (3 of 3 over 0.4) | 0.05 | 0.57 to 0.61 | 0.29 to 0.33 | 75 to 84 | 558 to 559 |
| this patch | open | 0.13 to 0.23 (0 of 3 over 0.4) | 0 to 0.01 | 0.07 to 0.13 | 0.04 to 0.07 | 74 to 83 | 350 to 358 |
| this patch | close | 0.14 to 0.17 (0 of 3 over 0.4) | 0 to 0.02 | 0.08 to 0.1 | 0.06 to 0.08 | 83 | 350 to 359 |

**WebKit**

`cpu`

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.3 to 0.82 (1 of 6 over 0.4) | 0.09 to 0.33 | 0.12 to 0.33 | 0.62 to 0.7 | 18 to 43 | 583 to 599 |
| v11.1.1 | close | 0.29 to 0.37 (0 of 6 over 0.4) | 0.11 to 0.15 | 0.12 to 0.15 | 0.66 to 0.71 | 33 to 49 | 608 to 626 |
| this patch | open | 0.24 to 0.26 (0 of 6 over 0.4) | 0.03 to 0.06 | 0.13 to 0.14 | 0 to 0.07 | 19 to 27 | 316 to 322 |
| this patch | close | 0.23 to 0.25 (0 of 6 over 0.4) | 0.05 to 0.06 | 0.13 to 0.14 | 0.01 to 0.07 | 33 to 48 | 330 to 348 |

`long`, an 80 ms task inside the arming task

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.29 to 0.35 (0 of 3 over 0.4) | 0.1 to 0.13 | 0.12 to 0.15 | 0.64 to 0.7 | 93 to 103 | 663 to 667 |
| v11.1.1 | close | 0.29 to 0.33 (0 of 3 over 0.4) | 0.11 to 0.13 | 0.12 to 0.14 | 0.64 to 0.71 | 113 to 136 | 691 to 706 |
| this patch | open | 0.2 to 0.25 (0 of 3 over 0.4) | 0.11 | 0.12 to 0.14 | 0 to 0.07 | 96 to 125 | 382 to 399 |
| this patch | close | 0.22 to 0.24 (0 of 3 over 0.4) | 0.11 | 0.12 to 0.13 | 0.05 to 0.07 | 112 to 128 | 409 to 411 |

`long`, an 80 ms task in the morph's second frame

| tree | morph | largest face step in one frame | plate's largest share, first three frames | plate's largest share, any frame | both faces together | longest of the first four intervals (ms) | morph (ms) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | open | 0.97 to 1 (3 of 3 over 0.4) | 0.11 to 0.12 | 0.63 to 0.65 | 0.39 to 0.43 | 93 to 95 | 582 to 584 |
| v11.1.1 | close | 0.63 to 0.64 (3 of 3 over 0.4) | 0.12 to 0.15 | 0.63 to 0.64 | 0.43 to 0.49 | 94 to 96 | 608 to 630 |
| this patch | open | 0.21 to 0.24 (0 of 3 over 0.4) | 0.03 to 0.06 | 0.12 to 0.13 | 0 to 0.04 | 93 to 95 | 402 to 407 |
| this patch | close | 0.23 (0 of 3 over 0.4) | 0.06 | 0.13 | 0.03 to 0.08 | 94 to 95 | 412 to 431 |

No face steps more than 0.25 in a frame on this patch in Chromium (`cpu` 0.14 to 0.25, `long` 0.13 to 0.23) or 0.26 in WebKit (0.23 to 0.26 and 0.20 to 0.25); round 3 read at most 0.23 and 0.30, and v11.1.1 reads up to 1 in both. The plate's first three frames move at most 0.11 of its travel. The morphs end within 25 ms of round 3's.

### B2. The patch applies beside overflow's

**Root** (the critic's). This patch's fitting-run rule was anchored on the `::after` box's `margin-inline-start`, the line overflow's `cure.patch` rewrites, so `git apply` refused the pair in either order and `patch` took it with fuzz 1. Round 3's stack check had passed it: it ran `git apply --check` inside glass's work tree, where git reads a `diff --git` patch's paths from the repository's root, finds none of them, and reports success.

**Cure** (`run.css`). The rule moves, unchanged, to follow the yield it rests on (`.glass-dock[data-run-fits] { --dock-run-yield: 1 }`), so its hunk's context now ends nine lines above the nearest of overflow's hunks (v11.1.1's `run.css:419`). Its selector and its place in the cascade are the same: no rule between its old place and its new one sets the run's overflow.

**The stack** (`tools/round4/stack.sh`, the critic's check on `trees/r4-base`, with git held to each scratch copy by `GIT_CEILING_DIRECTORIES` and `patch -p1 --verbose`; `readings/stack.txt`), on the lanes' patches as they stand (colour-mix's `cure.patch`, phone-scroll's `cure.patch` of 11-29 04:29 and its `scrim.patch`, overflow's `cure.patch`):

| order | `git apply --check` | `patch -p1 --verbose` |
| --- | --- | --- |
| this patch alone | clean | clean |
| before or after colour-mix's, before or after scrim's | clean, each | clean, each |
| before or after phone-scroll's | clean, each | offsets of −1 to 12 lines, no fuzz |
| before overflow's | clean, both | overflow's takes offsets of 2 to 13 lines, no fuzz |
| after overflow's | clean, both | offsets of −3 to 10 lines, no fuzz |
| after colour-mix's, scrim's and overflow's | clean, all four | offsets only |
| after colour-mix's, phone-scroll's and overflow's | clean, all four | offsets only |
| after colour-mix's, phone-scroll's and scrim's | clean for this patch | offsets only for this patch |

The one failure in the stack is the lanes' own, without this patch: `scrim.patch` after phone-scroll's `cure.patch` fails `git apply --check` at `sheet/motion.ts:50` (`patch` takes it with offsets). The first run of the check, before phone-scroll's patch was revised at 04:29, also failed phone-scroll's patch against overflow's (`sheet/styles.css:122`, one hunk of four); the revised one applies beside it (`readings/stack.txt` holds both runs). A negative control, this patch with one `run.css` context line changed, fails `git apply --check` at `run.css:404` on the same copy, so the check reads.

**The squeeze on the stacked tree** (`trees/r4-stack`, overflow's patch and this one, each applied with `git apply`), beside v11.1.1, overflow's patch alone and this patch alone (round 3's `squeeze` cell: three-seat docks narrowed below the width each asks, the end seat focused by key). The fifth column is the scroll a run has; the sixth is how far its seats pass its port, which a run whose overflow is visible paints into the dock's padding (the critic's minor 2).

**Chromium**

| tree | narrower by | fits | run's overflow | the run scrolls by (px) | seats past its port (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 1 | 1 | -1 | 0 |
| overflow's patch | 2 | yes | auto | 2 | 2 | -2 | 0 |
| overflow's patch | 3 | yes | auto | 3 | 3 | -3 | 0 |
| overflow's patch | 4 | yes | auto | 4 | 4 | -4 | 0 |
| overflow's patch | 8 | yes | auto | 8 | 8 | -8 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 1 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 2 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 3 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 4 | 0 | 0 |
| this patch | 8 | no | auto | 12 | 12 | -12 | 0 |
| overflow's patch and this one | 0 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 1 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 2 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 3 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 4 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 8 | yes | visible | 0 | 4 | 0 | 0 |

**WebKit**

| tree | narrower by | fits | run's overflow | the run scrolls by (px) | seats past its port (px) | the end seat focused by key: run moved (px) | its ring cut (px) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| v11.1.1 | 0 | yes | auto | 4 | 4 | -4 | 0 |
| v11.1.1 | 1 | yes | auto | 5 | 5 | -5 | 0 |
| v11.1.1 | 2 | yes | auto | 6 | 6 | -6 | 0 |
| v11.1.1 | 3 | yes | auto | 7 | 7 | -7 | 0 |
| v11.1.1 | 4 | yes | auto | 8 | 8 | -8 | 0 |
| v11.1.1 | 8 | no | auto | 12 | 12 | -12 | 0 |
| overflow's patch | 0 | yes | auto | 0 | 0 | 0 | 0 |
| overflow's patch | 1 | yes | auto | 0 | 0 | 0 | 0.78 |
| overflow's patch | 2 | yes | auto | 0 | 0 | 0 | 1.78 |
| overflow's patch | 3 | yes | auto | 0 | 0 | 0 | 2.78 |
| overflow's patch | 4 | yes | auto | 0 | 0 | 0 | 3.78 |
| overflow's patch | 8 | yes | auto | 8 | 8 | -8 | 0 |
| this patch | 0 | yes | visible | 0 | 0 | 0 | 0 |
| this patch | 1 | yes | visible | 0 | 1 | 0 | 0 |
| this patch | 2 | yes | visible | 0 | 2 | 0 | 0 |
| this patch | 3 | yes | visible | 0 | 3 | 0 | 0 |
| this patch | 4 | yes | visible | 0 | 4 | 0 | 0 |
| this patch | 8 | no | auto | 12 | 12 | -12 | 0 |
| overflow's patch and this one | 0 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 1 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 2 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 3 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 4 | yes | visible | 0 | 0 | 0 | 0 |
| overflow's patch and this one | 8 | yes | visible | 0 | 4 | 0 | 0 |

**Read.** On the stacked tree a run squeezed 1 to 4 px keeps its seats where they rest when the end seat is focused, has no scroll, and shows the whole ring, in both engines; its seats pass its port by 0 px at 1 to 4 px, and by 4 px at 8 px, where the stacked run still fits. This patch alone reads as in round 3, its seats passing the port by the squeeze. v11.1.1 shows the whole ring by scrolling the row 4 to 8 px in both engines; overflow's patch alone scrolls it 1 to 4 px in Chromium, and in WebKit leaves it and cuts 0.78 to 3.78 px of the ring.

When both patches land, overflow's touch-action note ("a horizontal run in a host a few pixels narrower than it asks scrolls by up to twice the ring's reach") should read that such a run does not scroll: this patch makes it no scroll port.

### B3. A swapped element changes in place

**Root** (the critic's). `arrivals()` took every added element for an arrival. Vue swaps an element for a keyed value, a `<component :is>` and an icon whose glyph changed: the old one leaves and the new one is added in the same batch, so the new one faded from 0 while the old was already gone. A value written that way dipped to 0 at each change, and Home Assistant's folded glyph (`tabIcon(path)`, `frontend/src/tiles/dock_parts.ts:68-81`, `:95-96`) would dip through 0 on each page change while folded.

**Cure** (`GlassDock.vue`, `arrivals()`). An added element arrives only where its parent lost nothing in the batch: a dot added beside a glyph, or a seat filled from empty, still fades in once, and an element that takes the place of one that left (a swap) changes in place, at full strength, as a rewritten text does and as on v11.1.1. A node that was removed and added back in the batch (a reorder, an `insertBefore`) moved and is not new (minor 3). An element that rests below full strength and keeps an opacity transition of its own (a hover fade) now fades in to its rest; only one that is clear and has an opacity transition is taken for a `<Transition>`'s enter-from and left to it (minor 4). A cross-fade between two swapped glyphs would be a new behaviour, and it is the owner's to ask for; this patch leaves the swap as 11.1.1 has it.

The struck note that described round 2's fade (the nearest element of every change) is gone from the source: that behaviour never shipped, and the fade itself is new in 11.1.2.

**Witness.** The critic's `keyed` cell (a word replaced by a new element every 100 ms for 1.5 s); this round's `hoverfade` (a glyph that rests at 0.8 and keeps an opacity transition of its own, added), `moved` (a word moved before another by `insertBefore`) and `swapglyph` (a glyph's svg swapped for another every 400 ms, three times); round 3's `ticker`, `badge` and `rest`; and round 2's `insert`. Each is on the fold page, folded at rest, read per frame.

**Chromium**

`keyed`

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 202 | 0 | 0 |
| this patch | 1 | 0 of 203 | 0 | 0 |

`ticker`, `badge`, `rest`

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0, lowest 0, largest rise 0.058, largest fall 0 |

`hoverfade`, `moved`, `swapglyph`

| tree | `hoverfade`: a glyph at 0.8 with its own opacity transition | `moved`: the moved word / the other | `swapglyph`: the glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 179 |
| this patch | first frame 0, lowest 0, largest rise 0.055, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 178 |

`insert`, at rest: what the folded summary paints after a change (opacity)

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.083, full after 184.8 ms, largest rise 0.069 | stays at 1 | stays at 1 | first frame 0.066, full after 192.2 ms, largest rise 0.073 |

`insert`, the rest

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.076 | stays at 1 / stays at 1 | first frame 0, full after 208.4 ms, largest rise 0.071 / stays at 1 |
| this patch | first frame 0.074, largest rise 0.073, largest fall 0.151 | stays at 1 / stays at 1 | first frame 0, full after 208.4 ms, largest rise 0.075 / stays at 1 |

**WebKit**

`keyed`

| tree | lowest | frames under 0.5 | dips under 0.5 | largest fall in one frame |
| --- | --- | --- | --- | --- |
| v11.1.1 | 1 | 0 of 101 | 0 | 0 |
| this patch | 1 | 0 of 101 | 0 | 0 |

`ticker`, `badge`, `rest`

| tree | a word rewritten every 100 ms | every 1000 ms | a count beside a glyph: the glyph | a glyph that rests at 0.8, added |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 0.8 |
| this patch | stays at 1 | stays at 1 | stays at 1 | first frame 0.104, lowest 0.104, largest rise 0.099, largest fall 0 |

`hoverfade`, `moved`, `swapglyph`

| tree | `hoverfade`: a glyph at 0.8 with its own opacity transition | `moved`: the moved word / the other | `swapglyph`: the glyph on show | its frames under 0.5 |
| --- | --- | --- | --- | --- |
| v11.1.1 | stays at 0.8 | stays at 1 / stays at 1 | stays at 1 | 0 of 89 |
| this patch | first frame 0.141, lowest 0.141, largest rise 0.095, largest fall 0 | stays at 1 / stays at 1 | stays at 1 | 0 of 89 |

`insert`, at rest: what the folded summary paints after a change (opacity)

| tree | node added: the text beside it | node added: the node | node removed: the text that stayed | text changed | filled after empty |
| --- | --- | --- | --- | --- | --- |
| v11.1.1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 | stays at 1 |
| this patch | stays at 1 | first frame 0.153, full after 200 ms, largest rise 0.134 | stays at 1 | stays at 1 | first frame 0.153, full after 200 ms, largest rise 0.127 |

`insert`, the rest

| tree | node added, then an open 60 ms later: the node | a node with its own entrance (a scale): the node / the text beside it | a node that fades itself in: the node / the text beside it |
| --- | --- | --- | --- |
| v11.1.1 | first frame 1, largest rise 0, largest fall 0.14 | stays at 1 / stays at 1 | first frame 0, full after 216 ms, largest rise 0.145 / stays at 1 |
| this patch | first frame 0.145, largest rise 0.135, largest fall 0.24 | stays at 1 / stays at 1 | first frame 0, full after 233 ms, largest rise 0.137 / stays at 1 |

**Read.** A word replaced by a new element every 100 ms (`keyed`) stays at 1 on this patch in both engines, as on v11.1.1; round 3's patch took it to 0 at each change (the critic's reading). A moved word and its neighbour stay at 1 (`moved`), and a swapped glyph stays at 1 through three swaps (`swapglyph`). A glyph that rests at 0.8 with an opacity transition of its own fades in to its rest, in steps of at most 0.055 in Chromium and 0.095 in WebKit; by its code, round 3's patch showed it at once (minor 4; not run on that patch). A rewritten word and a glyph beside a changing count stay at 1 (`ticker`, `badge`); a node added beside the text and a seat filled from empty fade in over 185 to 200 ms; a node with its own entrance keeps it. A node added 60 ms before an open fades in and then leaves with the face, in steps of at most 0.15 in Chromium and 0.24 in WebKit, the face's own.

### N1 and the reversals still hold

The handle's one frame request (round 3's N1) and the reversal from the last painted frame, rerun (round 3's `inframe`, round 2's `reverse`):

**Chromium**

`inframe`

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 45.37, 0, 56.04, 6.7, -2.93, -9.92 | 8.2 to 16.6 |
| this patch | 46.52, 36.42, 19.93, 6.88, -2.71, -9.96 | 8.2 to 8.5 |

`reverse`

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 46.27, 50.54, 2.62, -7.69, -14.74 | 0.48 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -47.38, -50.54, -3.31, 6.78, 13.7 | 0.476 |
| this patch | an open, by Escape at 0.35 | 42.95, 34.22, 16.44, 2.98, -6.79 | 0.153 |
| this patch | a close, by a press on the seal at 0.35 | -44.82, -32.74, -15.14, -1.73, 8.21 | 0.126 |

**WebKit**

`inframe`

| tree | the plate's width step in each frame from the reversal's (px) | frames (ms) |
| --- | --- | --- |
| v11.1.1 | 77.34, 0, 51.24, -5.95, -37.75, -44 | 12 to 46 |
| this patch | 93.21, 46.75, 14.71, -9.92, -17.59, -41.83 | 10 to 46 |

`reverse`

| tree | reversal | the plate's width step in each frame after it (px) | largest face step in one frame |
| --- | --- | --- | --- |
| v11.1.1 | an open, by Escape at 0.35 | 70.22, 47.97, -3.1, -21.16, -25.17 | 0.439 |
| v11.1.1 | a close, by a press on the seal at 0.35 | -94.84, -36.88, 7.8, 31.49, 47.91 | 0.436 |
| this patch | an open, by Escape at 0.35 | 69.64, 38.4, -6.77, -22.31, -41.35 | 0.247 |
| this patch | a close, by a press on the seal at 0.35 | -77.61, -35.3, 5.84, 35.65, 56.1 | 0.244 |

On v11.1.1 the reversal's frame writes nothing (the 0), in both engines; on this patch the plate moves in it and slows into the turn, as round 3 read. A reversal from a task steps a face at most 0.153 in Chromium and 0.247 in WebKit (v11.1.1: 0.48 and 0.44).

### B4. The site notes

- **atlas** (`SITES.md`). The note's "At the bump, change" list adds the eleven script lines the critic found, each with the length it wants: the period play's step and its cap (`charts/scene/PeriodControl.vue:88`, `:97`, `:140`) 0.37 s; the hover intent (`charts/frame/PlateDial.vue:70`) 0.12 s; the swap's timer and the bar's return window (`platform/chrome/dock/Dock.vue:361`, `:500`) 0.21 s; the fades as the feed lands (`editorial/DashboardHero.vue:228-230`, `editorial/CrownFigure.vue:118-121`) 0.20 s; the card body's fade (`interaction/HoverCard.vue:693-694`) 0.12 s; the popover's opacity (`motion/Presence.vue:41-45`) 0.20 s, with its scale (`:47`) a spring on its own clock. The landing wait (`Dock.vue:384`) bounds a wait on the plate's own spring by three of its clocks, so it reads that spring's clock for that spring, and the note says it needs nothing. Each length is times `--motion-tempo`; 0.12 and 0.20 s are `--duration-control` and `--duration-fast`, and 0.21 and 0.37 s have no glass token. Read at atlas's live line (`.u-build/lv-atlas`, da0528f). (Round 6 reads the live line again at 0adfdff: `PlateDial.vue:70` now waits on an exit clock and needs nothing, and the period play's lines are `:89`, `:98` and `:142`: *Second challenge, round 6*, D1.)
- **Home Assistant** (`SITES.md`). The reduced-motion paragraph is cut. glass's `@layer reduced-motion`, which Home Assistant imports through `accessibility.css` (`frontend/src/core/sheet.css:49`), zeroes the moved lines under reduced motion on both trees, with or without its `-settle` arm, so nothing it plays changes, and its advice (`--motion-tempo: 0`) would have turned every exit into a cut. ROOT's M2 bullet is corrected in place (round 3, *The owner's rulings*), with the lengths read: under reduced motion an overlay's and a menu's fade are the reveal carve's 0.20 s and a calm press is 0, on both trees. The note also gains B3's line: a page change while the dock is folded swaps its glyph at full strength, as on 11.1.1.

The critic's `prm` and `prmoff` cells (each clock as computed, as glass ships and with every `-settle` zeroed) and `rm` (reduced motion, 3 opens and 3 closes), on which the corrected bullet rests. Round 5 drops the disclosure chevron's column (the round-4 critic's minor 1). Its utility, `transition-disclosure`, is a Tailwind utility, which a build emits only where a scanned source names it, so the 0 s and 0.2 s the column gave came from the two slim builds, not from the change. v11.1.1's utility reads `--spring-present-duration` and this patch's reads `--duration-fast`, 0.2 s on both.

**Chromium**

`prm`, `prmoff`

| tree | motion | as glass ships: overlay fade / menu fade / calm press | every `-settle` zeroed |
| --- | --- | --- | --- |
| v11.1.1 | no reduced motion | 0.45s / 0.222s / 0.12s | 0s / 0.12s / 0s |
| v11.1.1 | reduced motion | 0.2s / 0.2s / 0s | 0.2s / 0.2s / 0s |
| this patch | no reduced motion | 0.45s / 0.222024s / 0.12s | 0.45s / 0.12s / 0.12s |
| this patch | reduced motion | 0.2s / 0.2s / 0s | 0.2s / 0.2s / 0s |

`rm`

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 200 to 201, 0.05 to 0.06 | 200 to 201, 0.05 to 0.06 |
| this patch | 0 | 1 | 140 to 142, 0.07 to 0.08 | 140 to 142, 0.07 to 0.08 |

**WebKit**

`prm`, `prmoff`

| tree | motion | as glass ships: overlay fade / menu fade / calm press | every `-settle` zeroed |
| --- | --- | --- | --- |
| v11.1.1 | no reduced motion | 0.45s / 0.222s / 0.12s | 0s / 0.12s / 0s |
| v11.1.1 | reduced motion | 0.2s / 0.2s / 0s | 0.2s / 0.2s / 0s |
| this patch | no reduced motion | 0.45s / 0.222024s / 0.12s | 0.45s / 0.12s / 0.12s |
| this patch | reduced motion | 0.2s / 0.2s / 0s | 0.2s / 0.2s / 0s |

`rm`

| tree | frames with `data-morphing` | plate frames moving | full face: fade (ms), largest step | folded face: fade (ms), largest step |
| --- | --- | --- | --- | --- |
| v11.1.1 | 0 | 1 | 202 to 269, 0.1 to 0.34 | 202 to 269, 0.1 to 0.34 |
| this patch | 0 | 1 | 141 to 234, 0.14 to 0.2 | 141 to 234, 0.14 to 0.2 |

Under reduced motion the lengths are the same on both trees and in both engines, with or without every `-settle` zeroed: an overlay's and a menu's fade 0.2 s, the calm press 0. Without reduced motion, a page that zeroes every `-settle` keeps the overlay's 0.45 s fade and the calm press's 0.12 s on this patch, where v11.1.1 computes 0 for both, since they are fixed lengths now (M2). Under reduced motion the dock does not morph (no frame carries `data-morphing`) and its faces fade over 140 to 142 ms in Chromium and 141 to 234 in WebKit (v11.1.1: 200 to 201 and 202 to 269).

### The critic's other items

| item | this round |
| --- | --- |
| M1, one dropped frame doubles the cap | Cured with B1: the second longest of six, and a 60 Hz frame until two intervals are seen (`middrop`, and the unit case "lets no dropped frame before a lone long frame raise what it covers"). |
| minor 1, the exit paragraph names a menu | Every note's third-round exit paragraph now names glass's own exits, a Dialog's and a Sheet's; a menu leaves by a CSS transition on the wall clock. |
| minor 2, the squeeze's range column | The table above gives the scroll a run has and how far its seats pass its port; round 3's squeeze section carries a note. |
| minor 3, a moved node counts as an arrival | Cured with B3 (`moved`). |
| minor 4, an arrival at rest below 1 with its own opacity transition | Cured: only a clear element with an opacity transition is taken for a `<Transition>`'s enter (`hoverfade`). |
| minor 5, a second reversal before the first one's first frame | Cured: the handle holds the live episode's clock (the moment its state holds, and whether that is a frame's), so a re-base of an episode that has painted nothing runs on from the frame its predecessor last painted (the unit case "runs a second reversal before any frame from the last frame painted"; round 3's patch fails it, covering 2 ms where 8 are due). |
| minor 6, the entrance feeds the estimate unread | Cured with B1: it no longer notes its frames. Capping the entrance itself means a clock of glass's own for `useSpring`, whose loop is keyframes.js's; it is outside this patch, as round 3's *Not run* says of glass's other springs. |
| minor 7, the trees on disk | Round 3's five trees removed and logged; this round's are removed below (*Files*). |
| R1, R2 and N1 (round 3's) | Hold. The page's own frame at every rate (`steady`, above); only what arrived fades, and what stayed is left alone (`ticker`, `badge`, `rest`, `insert`, B3); the reversal moves in the frame it is asked for in (`inframe`, N1 above). |

### Checks

- `vue-tsc --noEmit -p tsconfig.src.json` on `r4-cure`: clean.
- The whole unit suite (vitest, happy-dom, `--maxWorkers=2`, one guarded run; `readings/units-cure.txt`): on this patch 2514 tests, 2461 pass, 39 fail and 14 skip. The 39 are the nine files that fail on round 3's patch and on v11.1.1, with the same counts, and read what an archive does not hold (`docs/`, `dist/`, the git history and CI files; round 3's *Checks*). Three files do not load on this patch or on v11.1.1 (`r4-base`, the three run alone): two read `docs/` and one imports the package's own built entry. No test fails on this patch that passes on v11.1.1. The five tests more than round 3's 2509 are the frame-cap file's new cases.
- `useDockSpring.frame-cap.test.ts`, 15 cases: 15 pass on this patch; 14 fail on v11.1.1 (the one pass is the exit clock's lone-long-frame case, v11.1.1's own cap); 5 fail on round 3's patch (the 30 Hz case's new first three frames, the dropped frame, the stale dock, the second reversal, the stale exit) (`readings/units-frame-cap-*.txt`). The critic's own cases (`tools/critique4/frame-pace.critic.test.ts`), which assert round 3's values, read 16.67 ms in each on this patch: a stale long second frame, a dropped frame before a lone long one, a stale exit's long frame, a stale exit's first frame after a 100 ms close task (`readings/units-critic-r4-cure.txt`).
- The generator, `scripts/regen-spring-tokens.mjs`: this round changes neither it nor `scheme-spring.css`.
- The stack (B2), with its negative control.
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round4/` and the patch's added lines: no hits. The patch's added comments carry no ids.

### Not run

- **Real Safari, headed browsers, a device at 30 Hz** (an iPhone in Low Power Mode). Not allowed here; the slower rates were made by a busy frame callback, in both engines.
- **A CPU throttle in WebKit.** Playwright's WebKit has none; the `long` and `stale` cells stand in for it.
- **An exit that starts within a quarter second of another clock's frame, in a browser.** Read by the unit case only; the browser's exit cells close 1.6 s after the open, with no clock running between.
- **Minors 3 and 4 on round 3's patch in a browser.** `moved` and `hoverfade` were read on v11.1.1 and this patch; round 3's patch was read by the unit file only.
- **The fold spec and the first round's witness.** Not rerun; round 2's runs of them stand. This round changes the cap's rule and its age, which arrivals the folded face fades and the spring handle's clock, which this round's cells read.
- **glass's springs outside the dock and the exit clock** (`useSpring`, the sheet's detent spring, sortable-list, the drag morph, the scroll scene), as round 3 says; the entrance among them now reads no cap and feeds none (minor 6).
- **Live sites with the patch.** Read-only; the sites were read from source, as round 3 lists, with atlas's eleven script lines at its live line (`.u-build/lv-atlas`, da0528f) and Home Assistant's glyph swap at hassio-config `hassos/master` (0185da0d7, whose `dock_parts.ts`, `core/sheet.css` and `tiles/css/tabs.css` are as at round 3's 062c6f134).

## Second challenge, round 5 (2026-11-29)

Built by a workflow seat (claude-opus-5-5) against the round-4 critic (`critique.md`, "Second challenge, round 4": C1, N1, N2 and minors 1 to 6) and the orchestrator's ruling on the frame clock (`driver/bl-dock-frames-r5.js`; the release train's amendment of 2026-11-29 07:00 to rows 40, M-5, Q-6 and B13, and the scope's O-442 section, amended the same hour). What rounds 1 to 4 built and read still holds except where this section says otherwise; where it changes an earlier section's claim, that section carries a pointer here.

**Trees.** Plain directories under `trees/`, `node_modules` a symlink to the main checkout, git held to each by `GIT_CEILING_DIRECTORIES`:

- `r5-base`: `git archive v11.1.1 -- . ':(exclude)docs'`.
- `r5-cure`: `r5-base` with this patch. `cure-11.1.2.patch` is its `git diff --cached` against v11.1.1 (a git index in the tree, the base committed from the archive), over `src`, `tests`, `tests-visual` and `scripts`.
- `r5-rel`: `git archive` of release/11.1.2's head (`~/Programming/.glass-release-1112`, 952126cf2: colour-mix's, atlas rows', overflow's and repin-ink's cures as landed), read only, for the stack check.
- `r5-ship`: `r5-rel` with phone-scroll's `cure.patch` (11-29 04:29) and this patch, each applied with `git apply`: the stack 11.1.2 ships, as far as its lanes apply together. repin-leave's `cure.patch` is not on it. It does not apply after phone-scroll's (`dialog/DialogContent.vue`) or over the head (`sheet/SheetContent.vue`, against atlas rows'), with or without this patch: the lane's own conflicts, which its record merges by hand ("Beside the other lanes"). It touches neither the exit clock nor the dock.
- `r5-r4`: `r5-base` with round 4's patch (`tools/round4/cure-r4.patch`), read by this round's `pulse` and `bloom` cells and the frame-cap unit file only.

Chromium is Playwright 1.61.1's headless shell with `--use-angle=metal --enable-gpu-rasterization`; it paints at 120 Hz. WebKit is Playwright's build 2311 under `guarded --exclusive webkit`, which is not Safari. No reading depends on backdrop blur.

### The frame clock: one 30 Hz frame, and nothing kept

**The ruling** (the orchestrator's, binding): cut the estimate. Each frame advances a motion by its real interval, capped at one 30 Hz frame (1000 / 30 ms), from one small shared function the dock spring, `runExitClock` and `useSpringMount` take. A page painting at 30 Hz or faster then runs every motion on its own clock, a lone long frame advances a motion at most 33 ms, and a page slower than 30 Hz stretches motion by its interval over 33 ms.

**What the estimate cost, and why it went.** Three rounds built the cap, and each opened a window where one long frame skips motion or a slow page loses time:

- Round 2 held every frame to one 60 Hz frame. On a page painting at 30 Hz every dock motion ran at half speed: the plate landed in 564 to 582 ms where v11.1.1 lands in 275 to 311 (round 2's critic, R1).
- Round 3 read the page's last three intervals. The shortest of them ran a 45 Hz page at about 80 % of the wall clock; the longest, held to twice the shortest and kept from one motion to the next with no age, handed a slow stretch's cap to the next motion. A face then changed by 0.91 to 1 in one frame, a Dialog's fade by 0.40 to 0.45 and a side Sheet by 109 to 118 px, where v11.1.1 moves the last two 0.07 to 0.11 and 19 to 29 px (round 3's critic, B1).
- Round 4 dropped the intervals after a quarter second with none noted, read the second longest of six, and held the first three frames after a rest to 60 Hz ones. Past the quarter second the slow stretch handed on nothing. Inside it, a lone long frame at the start of the next motion covered the stretch's pace again: a face changed by 0.77 to 1 in one frame and a Sheet stepped 107 to 117 px (round 4's critic, C1). After a rest the three held frames were the price: an exit on an 80 ms page ended up to 3.6 of the page's frames past its clock (4.3 on the shipping stack), and the dock at 30 Hz landed 57 to 100 ms after v11.1.1 (N1).

Each window had one cause. A clock sees one interval at a time, and one long interval cannot be told from the first frame of a page that paints slowly. A rule that trusts that interval for the next frame's cap hands it on to a motion it does not belong to, and a rule that distrusts it slows a page that does paint slowly; an age or a window moves the line between the two and keeps both faults. In code the estimate was `framePace.ts` (70 lines: module state for six intervals, their age and a per-frame cache), a `sinceFrame` flag in each clock that fed it, and five unit cases that tested its windows. In time it was rounds 3 and 4, and the four critic cells (`stale`, `stalexit`, `quarter`, `quarterexit`) written to find its edges.

**Cure** (`src/composables/motion/spring/exitClock.ts`).

```ts
const FRAME_CAP_MS = 1000 / 30;
export function frameStep(now: number, last: number): number {
    return Math.min(Math.max(0, now - last), FRAME_CAP_MS);
}
```

- It keeps nothing. `framePace.ts` is gone, with the flag in each clock and the estimate's five unit cases.
- It is folded into the exit clock's module rather than kept as `framePace.ts` reduced: that is the smaller of the two the ruling allows (no new module, and the exit clock is its other caller), and the module is on no barrel, so it adds no public name.
- **The dock's springs** (`useDockSpring.ts`) tick by `frameStep(now, last)`. A frame begun before the spring set out paints its start (the step is 0), and the first frame after it covers the time since the set-out, held to 33 ms. A reversal's clock runs on from the last frame the reversed spring painted, and the handle keeps its one frame request (round 3's N1, round 4's minor 5); neither changes.
- **`runExitClock`** steps by it, and its first frame covers the time since the call, held the same way. A Dialog's and a Sheet's exit and the sheet's detents' reduced fade run on it. Its doc comment still says "at most one 60 Hz frame per frame": phone-scroll's patch rewrites that comment (its `done` on the frame after the last), so this patch leaves it, and at landing it should read one 30 Hz frame (the line for the landing is in *Second challenge, round 6*, minor 1).
- **`useSpringMount`** takes it through the exit clock: its exit, and under reduced motion its entrance's fade, run on `runExitClock`. Its entrance spring is a `useSpring`, on keyframes.js's own loop, which the scope's amendment puts on the function in 11.2.0 with every `useSpring` and the detent engine; capping it here would mean a clock of glass's own inside `useSpring`, whose options are public API. The module's note says which of its motions take the cap (round 4's minor 2: it said the entrance read nothing, and under reduced motion the entrance is the fade on the exit clock).

**What it gives, and what it costs.** On a page painting at 30 Hz or faster every frame is under the cap, so each motion runs on the wall clock from its first frame, at every rate, after a rest or not: there is no state for a slow stretch to leave behind, so C1's window and N1's three held frames are gone together. A lone long frame advances a motion 33 ms and delays the rest by what it overran past that. A page slower than 30 Hz stretches each motion by its interval over 33 ms: at 80 ms frames, 2.4 times. The cost against round 4 is the lone long frame on a fast page: round 4 held it to the page's own frame (8 or 17 ms), and this cap lets it cover 33 ms. Engine-free (`tools/round5/sim.mjs`, `readings/sim.json`; the dock spring, the two faces on the 0.55 window), that is a face step of 0.29 for an 80 ms task in the arm, 0.35 in the second frame, 0.42 in the third, 0.49 in the fourth on a 60 Hz page and 0.39 with a dropped frame before it, where v11.1.1 reads 0.13, 0.91, 0.82, 0.71 and 0.80. After a full 60 Hz first frame, a long second frame of 36 ms or more steps the leaving face 0.45 (v11.1.1: 0.49 to 0.91). A steady 30 Hz page steps a face up to 0.49 in a frame on this patch and 0.46 on v11.1.1: that is the page's own rate, which no clock can smooth. The browser's figures follow; where a step passes 0.4 the list under the table gives it and its frame, and nothing is added to hide it.

### The witness

Every cell ran on `r5-base` and `r5-cure` in both engines, the exits and the squeeze also on `r5-ship`, except this round's `pulse` and `bloom`, which ran in Chromium only, also on `r5-r4` (WebKit's turn at the lock had not come when the reset below stopped the run). Each probe ran as its own guarded call, one after another (`tools/round5/run.sh <engine> <step>...`; WebKit under `--exclusive webkit`, whose lock other sessions' runs shared, so each WebKit step waited 20 to 50 minutes for it), except Chromium's `quarter` and `quarterexit`, which came from the first single-call form (`batch.sh`) before it was stopped. Chromium's `stale`, `mid` and `middrop` again with the reader that keeps each step's interval before (the first run's `stale` on `r5-cure` timed out reading the dock's box). The cells:

- the round-4 critic's `quarter` and `quarterexit`, and the round-3 critic's `stale`, `stalexit`, `mid`, `middrop`, `rm` and `keyed` (`tools/round5/critic5.mjs` and `critic4.mjs`: copies of `tools/critique5/probe.mjs` and `tools/critique4/probe.mjs` with round 2's reader, which also gives the frame a step is read in and its interval);
- round 3's `steady` at five rates, `inframe`, `ticker`, `badge`, `rest`, `exit`, `exitreduced`, `exitlong` and `squeeze`;
- round 2's `cpu` (Chromium's 4x CPU throttle; WebKit has none and runs as the machine was), `long`, `reverse` and `insert`;
- round 4's `hoverfade`, `moved` and `swapglyph`;
- this round's `pulse` (a dot with an endless pulse of its own, added beside the folded summary) and `bloom` (a dot that blooms in once by its own animation) (`tools/round5/probe.mjs`).

`tools/round5/tables.py <engine>` prints every table of a run, and `tools/round5/root_tables.py` the ones below, both engines side by side.

**The readings.** At about 16:00 a process outside this seat reset glass-ui's work tree: this record's edits went back to the committed state, and `tools/round5/` was removed with every raw reading (`readings/*.json`) and log. This seat rebuilt its scripts and its edits to this record from its own transcript, and reran what is cheap: the stack check, the unit suites, the typecheck and the engine-free model (`readings/`). The browser cells were not rerun, since each WebKit step had waited 20 to 50 minutes for the shared lock. The tables below are as `root_tables.py` printed them from those readings before the reset; ~~`run.sh` reruns any cell on trees built as *Files* says.~~ It did not: the slim build copied two files from a folder the reset removed. Round 6 points the build at copies this record holds and takes the round-5 critic's readings as this patch's browser witness (*Second challenge, round 6*, D3). A row read in frame n holds the spring's write from frame n − 1: the probe's frame callback runs before the spring's.

#### Load and long frames

**Load and long frames** (the largest change of a face in one frame, with the plate's largest share of its travel in one of the first three frames in brackets)

| cell | morph | Chromium, v11.1.1 | Chromium, this patch | WebKit, v11.1.1 | WebKit, this patch |
| --- | --- | --- | --- | --- | --- |
| `cpu` | open | 0.34 to 0.62 (0.12 to 0.25) | 0.23 to 0.27 (0 to 0.04) | 0.29 to 0.45 (0.09 to 0.18) | 0.22 to 0.27 (0.02 to 0.08) |
| `cpu` | close | 0.62 to 0.88 (0.25 to 0.51) | 0.13 to 0.24 (0 to 0.01) | 0.24 to 0.29 (0.08 to 0.12) | 0.22 to 0.27 (0.04 to 0.06) |
| `long`: 80 ms in the arming task | open | 1 (0.57 to 0.62) | 0.29 to 0.32 (0.16 to 0.18) | 0.28 to 0.35 (0.08 to 0.12) | 0.29 (0.16) |
| `long`: 80 ms in the arming task | close | 0.88 (0.57 to 0.67) | 0.29 to 0.31 (0.16 to 0.17) | 0.25 to 0.29 (0.09 to 0.1) | 0.29 (0.16) |
| `long`: 80 ms in the second frame | open | 1 (0.05) | 0.38 to 0.39 (0.01) | 1 (0.09 to 0.11) | 0.41 to 0.47 (0.02 to 0.07) |
| `long`: 80 ms in the second frame | close | 0.75 (0.05) | 0.29 to 0.32 (0) | 0.64 to 0.66 (0.09 to 0.1) | 0.45 (0.05) |
| `mid`: 80 ms in the fourth frame | open | 0.45 to 0.48 (0.18 to 0.19) | 0.47 to 0.49 (0.01 to 0.03) | 0.46 to 0.49 (0.09 to 0.12) | 0.44 to 0.49 (0.02 to 0.05) |
| `mid`: 80 ms in the fourth frame | close | 0.45 to 0.62 (0.18 to 0.25) | 0.49 (0.02 to 0.03) | 0.49 to 0.56 (0.06 to 0.09) | 0.48 to 0.49 (0.04 to 0.06) |
| `middrop`: the same, 20 ms more in the second | open | 0.68 (0.11 to 0.18) | 0.39 to 0.44 (0.01 to 0.04) | 0.57 to 0.62 (0.09 to 0.12) | 0.4 to 0.45 (0.03 to 0.05) |
| `middrop`: the same, 20 ms more in the second | close | 0.59 to 0.62 (0.11 to 0.25) | 0.42 to 0.43 (0.02 to 0.04) | 0.57 to 0.61 (0.07 to 0.08) | 0.41 to 0.45 (0.02 to 0.05) |
| `quarter`: 80 ms in the arming task, fresh page | close | 0.19 (0.05) | 0.29 (0.16) | 0.37 (0.09) | 0.29 (0.16) |
| `quarter`: 80 ms in the arming task, 20 ms after a stretch | close | 0.17 to 0.18 (0.05) | 0.29 (0.16) | 0.34 to 0.51 (0.14 to 0.2) | 0.29 to 0.39 (0.16 to 0.21) |
| `quarter`: 80 ms in the arming task, 400 ms after | close | 0.18 to 0.19 (0.05) | 0.29 to 0.33 (0.16) | 0.45 to 0.49 (0.18 to 0.2) | 0.33 to 0.34 (0.18 to 0.19) |
| `quarter`: 80 ms in the first frame, fresh page | close | 0.88 (0.63) | 0.29 (0.16) | 0.88 (0.66) | 0.31 (0.17) |
| `quarter`: 80 ms in the first frame, 20 ms after a stretch | close | 0.88 (0.62) | 0.29 (0.16) | 0.88 (0.68 to 0.71) | 0.31 (0.17) |
| `quarter`: 80 ms in the first frame, 400 ms after | close | 0.88 (0.61 to 0.67) | 0.29 (0.16) | 0.88 (0.7 to 0.71) | 0.31 (0.17) |
| `stale`: 80 ms in the arming task, fresh page and after a stretch | open | 1 (0.57 to 0.62) | 0.29 to 0.32 (0.16 to 0.17) | 0.37 to 0.53 (0.05 to 0.15) | 0.29 (0.16) |
| `stale`: 80 ms in the arming task, fresh page and after a stretch | close | 0.88 (0.62 to 0.67) | 0.29 (0.16) | 0.25 to 0.33 (0.09 to 0.11) | 0.29 (0.16) |
| `stale`: 80 ms in the first frame, fresh page and after a stretch | open | 1 (0.57 to 0.61) | 0.29 to 0.32 (0.16 to 0.18) | 1 (0.63 to 0.67) | 0.29 to 0.37 (0.16 to 0.2) |
| `stale`: 80 ms in the first frame, fresh page and after a stretch | close | 0.88 (0.62 to 0.67) | 0.29 to 0.31 (0.16 to 0.17) | 0.88 (0.67 to 0.68) | 0.31 (0.17) |
| `stale`: 80 ms in the second frame, fresh page and after a stretch | open | 1 (0.05) | 0.39 to 0.41 (0.01 to 0.02) | 0.95 to 1 (0.08 to 0.13) | 0.41 to 0.45 (0.02 to 0.05) |
| `stale`: 80 ms in the second frame, fresh page and after a stretch | close | 0.75 to 0.76 (0.05) | 0.31 to 0.33 (0) | 0.63 to 0.64 (0.1 to 0.11) | 0.41 to 0.43 (0.02 to 0.03) |

Over 0.4 on this patch in this run (the step; the frame it was read in, that frame's interval and, where the reader kept it, the one before; the round-5 critic's run is in *Second challenge, round 6*, minor 2):

- Chromium: `mid` open: 0.488 (frame 6: 16.6 ms, after 100.1 ms), 0.466 (frame 6: 16.7 ms, after 91.6 ms), 0.486 (frame 6: 16.2 ms, after 91.7 ms); `mid` close: 0.489 (frame 6: 16.6 ms, after 100 ms), 0.488 (frame 6: 16.2 ms, after 100 ms), 0.488 (frame 6: 16.7 ms, after 100 ms); `middrop` open: 0.441 (frame 4: 16.7 ms, after 41.7 ms), 0.421 (frame 4: 16.6 ms, after 33.5 ms); `middrop` close: 0.421 (frame 4: 17.3 ms, after 41.1 ms), 0.428 (frame 4: 17.6 ms, after 32.4 ms), 0.419 (frame 6: 16 ms, after 108.3 ms); `stale` open: 0.412 (frame 4: 7.9 ms, after 83.4 ms).
- WebKit: `long` open: 0.473 (frame 4: 16 ms), 0.464 (frame 4: 9 ms), 0.407 (frame 4: 11 ms); `long` close: 0.454 (frame 4: 11 ms), 0.454 (frame 4: 14 ms), 0.454 (frame 4: 11 ms); `mid` open: 0.481 (frame 6: 14 ms, after 89 ms), 0.442 (frame 6: 11 ms, after 88 ms), 0.489 (frame 6: 16 ms, after 89 ms); `mid` close: 0.49 (frame 6: 5 ms, after 85 ms), 0.493 (frame 6: 11 ms, after 89 ms), 0.485 (frame 6: 12 ms, after 88 ms); `middrop` open: 0.449 (frame 4: 13 ms, after 33 ms); `middrop` close: 0.454 (frame 4: 9 ms, after 40 ms), 0.413 (frame 4: 15 ms, after 31 ms), 0.442 (frame 6: 12 ms, after 87 ms); `stale` open: 0.436 (frame 4: 13 ms, after 88 ms), 0.454 (frame 4: 16 ms, after 84 ms), 0.407 (frame 4: 15 ms, after 85 ms); `stale` close: 0.415 (frame 4: 8 ms, after 87 ms), 0.422 (frame 4: 9 ms, after 87 ms), 0.43 (frame 4: 11 ms, after 89 ms).

Under Chromium's throttle this patch holds a face's step to 0.13 to 0.27 over 6 opens and 6 closes, where v11.1.1 reads 0.34 to 0.88; in WebKit, as the machine was, 0.22 to 0.27 against 0.24 to 0.45. With an 80 ms task as a motion starts, in its first frame or in its second (`long`, `quarter`, `stale`), it holds 0.29 to 0.41 in Chromium and 0.29 to 0.47 in WebKit, on a fresh page and after a stretch alike, where v11.1.1 reaches 1 in both. In one placement v11.1.1 reads less: with the close's own 80 ms task before its first frame (`quarter`, the arming task) it steps 0.17 to 0.19 in Chromium, since it starts the motion a fixed 17 ms in, and this patch's first frame covers 33 ms there, 0.29 (WebKit: 0.34 to 0.51 on v11.1.1 and 0.29 to 0.39 on this patch). The plate moves at most 0.21 of its travel in one of its first three frames on this patch, in either engine (v11.1.1: up to 0.67 in Chromium and 0.71 in WebKit); that is the arm's long frame covering 33 ms, which round 4 held to the page's own frame.

Every step over 0.4 on this patch, listed above, is the step across one frame of 31 ms or more (round 7: of about 29 ms or more, since the round-6 critic read one step of 0.434 across 29 ms in WebKit; *Second challenge, round 7*, minor 2): the 80 ms frame (84 to 108 ms where the reader kept the interval) or `middrop`'s longer second frame (31 to 42 ms). The cap holds that frame to 33 ms, so the step is 33 ms of the spring at that point of the morph: 0.41 to 0.49, about what a page painting at 30 Hz shows there in every frame (0.49 engine-free). v11.1.1 crosses the same frames with 0.45 to 1. Nothing is added to hold them lower: a lower cap slows a page that paints at 30 Hz, and a cap read from the page's own frames is the estimate the ruling cut.

#### After a slow stretch, and an exit's long frame

**An exit's largest step in one frame** (a Dialog's opacity, a Sheet's offset)

| cell | Chromium, v11.1.1 | Chromium, this patch | WebKit, v11.1.1 | WebKit, this patch |
| --- | --- | --- | --- | --- |
| `quarterexit`, Sheet, an 80 ms close task, fresh page (px) | 17.5 | 17.1 | 29.2 | 31.5 |
| `quarterexit`, Sheet, an 80 ms close task, 20 ms after the stretch (px) | 16.2 to 17.2 | 15.4 to 16.5 | 29 to 29.2 | 29.7 to 29.8 |
| `quarterexit`, Sheet, an 80 ms close task, 400 ms after (px) | 16.7 to 19 | 14.7 to 15.5 | 29.2 | 33.2 to 33.3 |
| `quarterexit`, Sheet, its first frame held 80 ms, fresh page (px) | 19 | 41.1 | 29.2 | 43.7 |
| `quarterexit`, Sheet, its first frame held 80 ms, 20 ms after the stretch (px) | 19 | 41.1 to 42.2 | 29.1 to 29.2 | 41.6 |
| `quarterexit`, Sheet, its first frame held 80 ms, 400 ms after (px) | 19 | 41.1 | 29.3 | 41.9 |
| `stalexit`, Dialog, second frame held 80 ms, fresh page (opacity) | 0.071 | 0.156 | 0.105 to 0.106 | 0.158 to 0.159 |
| `stalexit`, Dialog, second frame held 80 ms, after a slow stretch and 1 s of rest (opacity) | 0.071 | 0.156 | 0.106 | 0.159 |
| `stalexit`, Sheet, second frame held 80 ms, fresh page (px) | 19 | 41.1 | 29.1 to 29.2 | 41.9 to 42.3 |
| `stalexit`, Sheet, second frame held 80 ms, after a slow stretch and 1 s of rest (px) | 19 to 25.7 | 41.1 | 29.1 to 29.2 | 42.3 |

C1's window is gone with the state that made it. On this patch each cell reads the same on a fresh page, 20 ms after a stretch at 80 ms frames and 400 ms after, at every placement of the long frame, in both engines (`quarter`, `stale` above; `quarterexit`, `stalexit` here). A long frame inside an exit now covers 33 ms of it, where v11.1.1's 60 Hz cap covered 17: the Sheet steps 41.1 to 42.2 px in that frame in Chromium and 41.6 to 43.7 in WebKit, where v11.1.1 steps 19 to 25.7 and 29.1 to 29.3, and the Dialog's fade 0.156 and 0.158 to 0.159, where v11.1.1 steps 0.071 and 0.105 to 0.106. That is the step every frame of a page painting at 30 Hz takes on this patch; round 4's 107 to 117 px came from covering 80 ms in one frame.

#### The steady rates

**`steady`** (3 opens and 3 closes per rate, each after a rest; the time until the plate is within 0.5 px of its end)

| frame callback busy for | engine | median frame (ms) | v11.1.1: the plate lands (ms) | this patch (ms) | past v11.1.1's latest (page's frames) | the same, less v11.1.1's 16.7 ms first step |
| --- | --- | --- | --- | --- | --- | --- |
| 31 ms | Chromium | 33 | 300 to 308 | 308 to 351 | 1.3 | 0.8 |
| 31 ms | WebKit | 35 to 36 | 278 to 295 | 312 to 332 | 1.0 | 0.6 |
| 20 ms | Chromium | 25 | 266 to 274 | 292 to 308 | 1.4 | 0.7 |
| 20 ms | WebKit | 23 to 25 | 278 to 288 | 294 to 315 | 1.1 | 0.4 |
| 14 ms | Chromium | 17 | 258 to 275 | 283 to 292 | 1.0 | 0.0 |
| 14 ms | WebKit | 18 to 19 | 262 to 279 | 284 to 304 | 1.3 | 0.4 |
| 10 ms | Chromium | 9 | 258 to 274 | 283 to 309 | 3.8 | 1.9 |
| 10 ms | WebKit | 16 to 18 | 262 to 281 | 281 to 298 | 1.0 | 0.0 |
| nothing | Chromium | 8 | 258 | 275 | 2.1 | 0.0 |
| nothing | WebKit | 17 | 264 to 265 | 282 to 294 | 1.7 | 0.7 |

The bound the brief restates is that the plate lands within v11.1.1's time plus one frame at 30, 45, 60 and 120 Hz. Read against v11.1.1's latest landing, it holds ~~in Chromium at 60 Hz (a 14 ms callback) and~~ (in the round-5 critic's run that row lands 2.0 frames past: *Second challenge, round 6*, D2) in WebKit at about 28 Hz and at 60 Hz with a 10 ms callback (1.0 frames each); at the other rates this patch lands 1.1 to 2.1 of the page's frames later, and 3.8 in Chromium's light-load row (a 10 ms callback on a 120 Hz screen). WebKit paints at 60 Hz with no load, so its rows run at about 28, 42, 54 and 60 Hz, and at 60 Hz; at 28 Hz its 35 ms frames are held to 33 ms, which stretches the motion by 6 %. The last column says why: with v11.1.1's fixed first step taken out, every rate lands within one frame in both engines but that light-load row (0.0 to 0.8 frames). v11.1.1's managed loop takes a first step of 16.667 ms whatever the frame's length (item 1's fixed first step, `playback.ts:242`), so it runs 17 ms ahead of the wall clock from its first frame. Since round 2 the first frame paints the motion's start, and this patch keeps that: a motion now lands on its spring's own time from the set-out, up to one of the page's frames later where its end falls between two frames. At 120 Hz that 17 ms is two frames. In Chromium's light-load row the frames alternate between 8, 17 and 25 ms, and one morph whose end fell after a 25 ms frame gives the 1.9; by the medians it is 0.4. So the bound holds as "within v11.1.1's time, its 17 ms first step and one frame", not as the brief words it, and nothing is added to meet the brief's form: a first step of 17 ms is the fault item 1 cured. Round 4 landed 57 to 100 ms after v11.1.1 at 30 Hz; this patch lands 0 to 43 ms after its latest in Chromium and 17 to 37 ms in WebKit. `data-morphing` lasts until the plate lands or a frame after, as in round 4 (`steady`).

#### The exits

**The exits** (ms from the close until `role="dialog"` leaves, three closes each)

| engine | tree | Dialog, 180 ms | Sheet, 250 ms | Dialog, reduced motion | Sheet, reduced motion (200 ms) | one 80 ms frame: Dialog / Sheet |
| --- | --- | --- | --- | --- | --- | --- |
| Chromium | v11.1.1 | 863 to 874 | 1266 to 1270 | 864 to 869 | 1023 to 1030 | 240 to 241 / 315 |
| Chromium | the capped clock on that page | 6 frames: the first + 415 | 8 frames: the first + 582 | 6 frames: the first + 416 | 6 frames: the first + 416 | 227 / 297 |
| Chromium | this patch | 472 to 474 | 630 to 634 | 472 to 474 | 475 to 477 | 226 to 231 / 296 to 300 |
| Chromium | the shipping stack | 551 to 559 | 712 to 713 | 550 to 556 | 551 to 556 | 235 to 240 / 304 to 305 |
| WebKit | v11.1.1 | 884 to 889 | 1293 to 1298 | 889 to 892 | 1051 to 1068 | 274 to 278 / 339 to 343 |
| WebKit | the capped clock on that page | 6 frames: the first + 400 | 8 frames: the first + 567 | 6 frames: the first + 400 | 6 frames: the first + 405 | 227 / 297 |
| WebKit | this patch | 485 | 652 to 655 | 487 to 488 | 490 to 494 | 232 to 242 / 308 to 310 |
| WebKit | the shipping stack | 560 to 567 | 723 to 728 | 559 to 562 | 567 to 574 | 254 to 258 / 318 to 333 |

**The restated bound.** At 30 Hz or faster, every frame of an exit is under the cap, so it runs on the wall clock and its last frame comes within its clock and one frame of the close (the unit cases at 30 and 120 Hz). A lone long frame on such a page delays it by what the frame overran past 33 ms: with one 80 ms frame a 180 ms Dialog leaves 226 to 231 ms after its close in Chromium and a 250 ms Sheet 296 to 300, for 227 and 297; in WebKit, whose frames are 10 to 17 ms, 232 to 242 and 308 to 310. Slower than 30 Hz each frame covers 33 ms, so on the 80 ms lane a 180 ms exit takes six frames, a 250 ms exit eight and the reduced Sheet's 200 ms six, the first 50 to 60 ms after the close. The 250 ms Sheet ends at 630 to 634 ms in Chromium and 652 to 655 in WebKit, the scope's "near 600 ms", where v11.1.1 takes 1266 to 1270 ms and 1293 to 1298; the 180 ms Dialog at 472 to 474 ms and 485 (v11.1.1: 863 to 874 and 884 to 889). `role="dialog"` leaves with the last frame on this patch, under reduced motion too.

**On the shipping stack** each exit ends one of the page's frames later: phone-scroll's `runExitClock` calls `done` on the frame after the last, so the surface shows its end before it is removed. On the 80 ms lane that is 551 to 559 ms for the Dialog and 712 to 713 ms for the Sheet in Chromium (560 to 567 and 723 to 728 in WebKit), and with one 80 ms frame on a fast page 235 to 240 and 304 to 305 ms (254 to 258 and 318 to 333).

### N2. The notes quote the stack that ships

Every note's third-round exit bullet now gives `r5-ship`'s figures in both engines, and says that the surface leaves on the frame after its last, once its end has shown. Their second-round bullets give this patch's dock figures, which the shipping stack does not change: phone-scroll's patch touches the exit clock's end, not the dock's springs.

The critic asks that the phone-scroll lane carry the same line. This seat writes only in this record, so the line for phone-scroll's notes is here, for that lane or the orchestrator to place (round 6 gives it with both runs' figures: *Second challenge, round 6*, *The release train*):

> From 11.1.2 a Dialog or a Sheet leaves the page on the frame after its exit's last, once its end has shown, so an exit ends one frame later than its own clock gives. On a page painting every 80 ms that frame is 80 ms: a Dialog closed there leaves 551 to 559 ms after its close and a side Sheet 712 to 713 ms in Chromium (560 to 567 and 723 to 728 ms in WebKit).

### The critic's other items

| item | this round |
| --- | --- |
| C1, a lone long frame covers a slow stretch's pace for a quarter second | Cured by the ruling: the clock keeps nothing, so no window is left (the two tables above). |
| N1, the age's price on the exit bound and the 30 Hz bound | The price is gone with the age. The exit bound is restated (above), and the dock at 30 Hz lands within v11.1.1's time, its 17 ms first step and one frame. The release train's rows still name round 3's rule; see *The release train* below. |
| N2, the notes give this patch's exit lengths | Above. |
| minor 1, the chevron column | Dropped from round 4's `prm` and `prmoff` tables, with the reason beside them: the utility is emitted only where a scanned source names it, and its clock is 0.2 s on both trees. |
| minor 2, `useSpringMount`'s note | Corrected: the exit, and under reduced motion the entrance's fade, run on the exit clock and take the cap; the entrance's spring runs on keyframes.js's loop. |
| minor 3, the deck's flat-push arm | `deck/styles/turn.css` now plays the world curve over `calc(var(--duration-slow) * var(--motion-tempo))`, 0.45 s, the clock the panel row had at v11.1.1. No consumer uses the deck turn. (Round 7: the push plays the world spring on its own clock, 0.72 s, by the ruling on item 6; *Second challenge, round 7*, E1.) |
| minor 4, an arrival with an endless animation of its own | Cured: `fadeIn` leaves an element to its own animation only when that animation will end (`entersByAnimation`: not finished, and a finite end time). A pulsing dot now fades in over the arrival's clock (`pulse`, Chromium: its first frame at 0.072, rising at most 0.066 a frame to 1; not read in WebKit, above); a dot that blooms in once keeps its bloom (`bloom`, the same as v11.1.1 and round 4). v11.1.1 and round 4's patch show the pulsing dot at full strength in its first frame. |
| minor 5, `middrop` once at 0.375 | The rule it described is gone. Every `middrop` step over 0.4 is listed with its frame above. |
| minor 6, the trees | This round's are removed and logged (*Files*). |

**What the rounds settled, read again.**

| | this round |
| --- | --- |
| R2's arrivals (round 3), B3's in-place swaps (round 4) | Hold, in both engines: `ticker`, `badge`, `keyed`, `moved` and `swapglyph` stay at 1 on both trees; in `insert` what stayed stays at 1 and what arrived fades in over 187 to 200 ms; an added glyph (`rest`, `hoverfade`) fades in over the arrival's clock, the same as round 4. |
| N1's reversal frame (round 3) | Holds: a reversal asked for inside a frame callback moves in that frame (`inframe`, the plate's width step in each frame from the reversal's: 46.4, 33.3, 21.9 px in Chromium and 122.3, 39.2, −6.3 px in WebKit, whose frames there are 10 to 42 ms; v11.1.1 steps 47.0, 0, 55.3 and 89.4, 0, 53.6, standing still for a frame), and one from a task glides (`reverse`: a face's largest step is 0.13 in Chromium and 0.20 to 0.29 in WebKit, against v11.1.1's 0.48 to 0.50 and 0.41 to 0.47). |
| M1, a dropped frame raises the cap | No longer possible: the cap is a constant. |
| M2's fixed lengths | Unchanged: the fixed lengths times the tempo, and the `rm` cell's reduced-motion fades (141 to 142 ms in Chromium and 145 to 217 in WebKit, as round 4's 140 to 142 and 141 to 234). |
| The squeezed run's ring | Holds: a run within 4 px of fitting shows its overflow and scrolls 0 px, its end seat's ring uncut, on this patch and on the shipping stack (`squeeze`). |
| `data-morphing` | Set while the plate travels and removed when it lands or a frame after (`steady`). |

### The release train

The 07:00 amendment states the stateless cap for rows 40, M-5, Q-6 and B13, and the scope's O-442 section states it with the bound restated above. The rows' own text still gives round 3's rule: rows 40 and M-5 and the frozen Q-6 read "max(1000/60 ms, the shortest of the last three intervals)", and L3 names `composables/motion/core/framePace.ts` as the cap that lands. As built, the cap is `frameStep` in `composables/motion/spring/exitClock.ts`, one 30 Hz frame, with nothing kept; B13 and every `useSpring` take it in 11.2.0 by importing that function. This seat writes only in this record, so the rows are the orchestrator's to restate.

### The stack

`tools/round5/stack.sh cure-11.1.2.patch` (`readings/stack.txt`) runs each chain on a scratch copy of a base tree with git held to it, then `patch -p1 --verbose`, whose output names fuzz and offsets.

- On v11.1.1: this patch applies alone, before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's `cure.patch`, and after colour-mix, phone-scroll and overflow together, and after colour-mix, overflow and repin-leave together, with `git apply --check` clean and no fuzz, only offsets.
- Over release/11.1.2's head: it applies alone, and before and after phone-scroll's, the same way. (Round 6 reads it over the moved head, 980ecba68, with repin-leave's release variant as well: *Second challenge, round 6*, *The stack*.)
- repin-leave's patch fails after phone-scroll's (`dialog/DialogContent.vue`, hunk 1) and over the head (`sheet/SheetContent.vue`, hunk 4), with or without this patch in the chain, so those chains stop there: the lanes' own conflicts, which repin-leave's record merges by hand.
- The negative control (one `run.css` context line changed) fails `git apply --check` and applies with fuzz 1, so the check reads what it applies.

### Checks

- `vue-tsc --noEmit -p tsconfig.src.json` on `r5-cure`: clean (`readings/typecheck-r5-cure.txt`).
- The whole unit suite (vitest, happy-dom, `--maxWorkers=2`, one guarded run per tree). On this patch (`readings/units-r5-cure.txt`), 2511 tests in 284 files: 2453 pass, 5 fail as expected, 39 fail and 14 skip. The 39 are round 4's: twelve files that read what an archive does not hold (`docs/`, `dist/`, the CI files) or do not load without them. On v11.1.1 (`readings/units-r5-base.txt`), 2494 tests in 282 files: the same 39 fail, and three more in `tests/gates/comment-ratio.test.ts`, which read the git history: `r5-base` has no repository and `r5-cure` has the index the patch is cut from. No test fails on this patch that passes on v11.1.1. Against round 4's 2514, the frame-cap file has 12 cases where it had 15: the estimate's five window cases are gone and two cases are new.
- `useDockSpring.frame-cap.test.ts`, 12 cases (`readings/units-frame-cap-*.txt`): 12 pass on this patch; 11 fail on v11.1.1, whose loop keeps the wall clock at 45 Hz after its fixed first step, so that case passes; 8 fail on round 4's patch, which passes the 80 ms lane and the three reversal cases. The cases are the ruling's: a lone 80 ms frame covers 33 ms and the next frame its own interval; the first frame is held to 33 ms and paints the start when begun before the set-out; the wall clock at 120, 45 (on a 120 Hz and a 60 Hz screen) and 30 Hz; six 80 ms frames cover six 33 ms steps; the three reversal cases; and for the exit clock, within its clock and one frame at 30 and 120 Hz, a 250 ms exit 600 ms after the call at 80 ms frames, a lone 80 ms frame, and the first frame after the call and after a 100 ms close task.
- The critics' own unit forms (`tools/critique4/frame-pace.critic.test.ts` and `tools/critique5/frame-pace.window.critic.test.ts`, copied into `r5-cure` for the run and removed after) assert round 3's and round 4's values, so 7 of their 8 cases fail on this patch, as they should: each long frame they set reads 33.33 ms, on a fresh page and after a stretch alike, and a dock motion whose first frame comes 88 ms after its set-out paints its spring 33.3 ms in (0.162, where v11.1.1 paints 16.7 ms in, 0.050) (`readings/units-critics-r5-cure.txt`).
- The generator, `scripts/regen-spring-tokens.mjs`: this round changes neither it nor `scheme-spring.css`.
- The stack, with its negative control (above).
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round5/` and the patch's added lines: no hits. The patch's added comments carry no ids.

### Not run

- **Real Safari, headed browsers, a device at 30 Hz** (an iPhone in Low Power Mode). Not allowed here; the slower rates were made by a busy frame callback, in both engines.
- **A CPU throttle in WebKit.** Playwright's WebKit has none; `long`, `mid`, `middrop` and `stale` stand in for it.
- ~~**An exit on a steady page at 30 Hz or faster, in a browser.** Read by the unit cases; the browser's exits run on the 80 ms lane and with one 80 ms frame on a 120 Hz page.~~ The round-5 critic read it (`exitsteady`), and round 6 takes it into the witness (*Second challenge, round 6*, minor 5).
- **glass's springs outside the dock and the exit clock** (`useSpring`, `useSpringMount`'s entrance spring, the sheet's detent spring, sortable-list, the drag morph, the scroll scene). They run on keyframes.js's loop; the scope's amendment gives them the function in 11.2.0.
- **The phone-scroll lane's notes and the release train's rows.** Outside this record; their lines are above.
- **The fold spec and the first round's witness.** Not rerun; round 2's runs of them stand. This round changes only the clock's step, which this round's cells read.
- **Live sites with the patch.** Read-only; the sites were read from source at the refs round 4 lists: fourier 8fa4188, value.js ad3a4df63, keyframes 9ede803f, daraksha c2d0bb8, gaggle 648b2b0, atlas's live line da0528f and Home Assistant's hassos/master 0185da0d7. (atlas's live line had moved to 0adfdff at 12:09; round 6 reads it there: *Second challenge, round 6*, D1.)

## Second challenge, round 6 (2026-11-29)

Built by a workflow seat (claude-opus-5-5) against the round-5 critic (`critique.md`, "Second challenge, round 5": D1, which blocks; the majors D2 and D3; minors 1 to 6). Every item is in the record or the notes, so the patch is unchanged: `cure-11.1.2.patch` is round 5's byte for byte (sha256 `3536bc14…`, the same as `tools/round5/cure-r5.patch`). What rounds 1 to 5 built and read still holds except where this section says otherwise; each earlier passage it changes carries a pointer here.

**Trees.** Plain directories under `trees/`, git held to each by `GIT_CEILING_DIRECTORIES`:

- `r6-base`: `git archive v11.1.1 -- . ':(exclude)docs'`.
- `r6-rel`: `git archive` of release/11.1.2's head in `~/Programming/.glass-release-1112`, read only. The head is now 980ecba68: the carousel, which landed at 17:56 over c61bad04b. It touches the carousel and the deck's snap (`useDeckSnap.ts`), and none of this patch's files.
- `r6-ship`: `r6-rel` with phone-scroll's `cure.patch` (sha256 `7a11849e…`, the one the round-5 critic read) and this patch, each applied with `git apply`, `node_modules` a symlink to the main checkout.

The round-5 critic's three trees (`c7-base`, `c7-cure` and `c7-ship`), which its session could not remove, are removed and logged as well (*Files*).

### D1. atlas's note, read at the live line as it stands

**Root.** Rounds 4 and 5 read atlas's lines at da0528f, which was the live line's ref until 12:09 today. Round 5 ran after the line fast-forwarded to 0adfdff and kept round 4's ref without reading it again, so the note told atlas to change a line its live line no longer holds.

**Cure.** The whole note is read again at the live line: `~/Programming/.u-build/lv-atlas`, branch `u/lv-atlas`, at 0adfdff. Its reflog's last entry is the 12:09 fast-forward, and the branch has no remote, so its local ref is the live line. Each line the note cites is read with `git show 0adfdff:<path>`. Every script reader of glass's spring clocks under `src/` (each call of `springClock`, `motionClock`, `surfaceClock`, `springProgress`, `springSettleMs`, `opacityInMs` and `opacityOutMs`, the specs left out) was listed at both refs and compared. Two lines differ:

- `charts/frame/PlateDial.vue:70` is no longer the hover intent (`surfaceClock("control").inMs`). It now holds a dial's pick until the list has left: `setTimeout(flush, surfaceClock("popover", reduced.value).outMs)`. `outMs` is read from `--spring-present-exit-duration` (`motion/springClock.ts:69-70`), an exit clock, and the exit clocks keep their lengths in 11.1.2: 0.12 s on v11.1.1 (0.20 s × 0.6) and on this patch (0.33 s × 0.3636), and atlas's own 120 ms fade under reduced motion. The note's item, which asked for 0.12 s on the press clock, is dropped, and the line now stands with the waits that need nothing.
- `charts/frame/reading-export.ts:76` is new. Before an export it waits two frames and one chart-change clock (`surfaceClock("chartChange").inMs`, the bloom row) for the charts to repaint at the printed width. On 11.1.2's clock that wait is 0.58 s where it was 0.37 s, so the export starts 0.21 s later, and nothing on the page moves by it. The note names it beside `Dock.vue:384` as needing nothing.

The rest of the comparison:

- `PeriodControl.vue`'s three timers are at `:89`, `:98` and `:142`, since a line was added above them. The note gives those lines.
- Of the other files the note cites, three changed after da0528f: `PlateDock.vue` (from its line 613), `Dock.vue` (from its line 558) and `Atmosphere.vue`. No line the note cites moved or changed.
- The same read found two older items that were already wrong at da0528f:
  - "The wrap at 390" asked atlas to hold its figure dock's lift while glass's dock morphs. atlas did that on 11-24, before da0528f: `charts/frame/ChartFrame.css:438-476` and `editorial/StoryCard.vue:352` lift on `:is([data-expanded], :has(.glass-dock[data-morphing=""]))`. The item now says it needs nothing more, and STUDY's atlas entry strikes the same item.
  - The aurora bullet cited `Atmosphere.vue:137`, a prop declaration at both refs. glass's Aurora is mounted at `platform/chrome/background/Aurora.vue:154`, which the note now names.
- Two more waits on an exit clock were there at da0528f and were never listed: `Dock.vue:375` (`surfaceClock("dockSwap").outMs`) and `platform/chrome/dock/components/DockSearchPalette.vue:37` (`surfaceClock("popover").outMs + 16`). They need nothing, and the note names them beside the dial's pick.
- The note gives the day it was read on (29 November, after the dropdown work merged), not a commit, since the notes carry no ids. The ref is here.

**The other consumers**, each checked against `git ls-remote`:

- fourier-analysis 8fa4188, value.js ad3a4df63, keyframes.js 9ede803f, daraksha c2d0bb8 and gaggle-site 648b2b0, at `origin/master`, have not moved since round 4.
- Home Assistant's `hassos/master` moved from 06d4dc40c to e98bc82f8 (the core 2026.11.3 wave and a merge). Nothing under `frontend/` changed, so its note holds.

### D2. The steady bound

The critic's `steady` reproduces round 5's within the spread between runs, except for one sentence. Round 5 said the brief's form ("within v11.1.1's time plus one frame") holds in Chromium at 60 Hz with a 14 ms callback. In the critic's run that row lands 291 to 309 ms against v11.1.1's 267 to 276, 2.0 frames past, so the sentence is struck in round 5's section. With v11.1.1's 16.7 ms first step taken out, every rate lands within one of the page's frames in both runs and both engines (the critic: 0.0 to 1.0 in Chromium and 0.6 or less in WebKit), except round 5's one light-load row, where one morph's end fell after a 25 ms frame (1.9).

The bound as built is "within v11.1.1's time, its 17 ms first step and one of the page's frames". The brief's form can be met only by putting the fixed first step back, which is item 1's fault, so nothing is added to meet it. Taking the restated bound is the orchestrator's call. The lines for the scope's O-442 paragraph and the train's rows 40, M-5 and Q-6, with the exit figures of the stack that ships:

> At 30 Hz or faster a dock motion lands within 11.1.1's time, its 17 ms first step and one of the page's frames, and an exit's last frame comes within its clock and one frame of the close; the surface leaves on the frame after. Slower than 30 Hz, motion stretches by its interval over 33 ms: on a page painting every 80 ms a 250 ms Sheet's last frame comes 630 to 655 ms after its close, and `role="dialog"` leaves one 80 ms frame later, 708 to 733 ms after it, where 11.1.1 took 1.26 to 1.30 s.

The scope's "where 11.1.1 took 1.5 s" reads 1262 to 1300 ms in both runs of both engines. (Round 7 restates the quote: "about one of the page's frames", and 1.26 to 1.31 s, the round-6 critic's WebKit run reading up to 1309 ms; *Second challenge, round 7*, minor 1 and *The release train*.)

### D3. The witness page builds from the record

- `tools/root/slim/build.sh` copied `anim.css` and the dock page from the animation harness's `app/` folder, which was never committed and went in the 16:00 reset. It now copies both from `tools/root/slim/`: `anim.css` as the round-5 critic recovered it from the harness's compiled CSS, and `dock.vue`, a stand-in. `tools/round3/build-all.sh` runs it.
- Built that way on `r6-ship` under `guarded`, the page builds (`tools/round6/readings/build-r6-ship.txt`).
- The harness's dock page is not recovered. The cells that open it (the first round's witness, `tools/root/witness.mjs`, and the vertical dock) and the fold spec are not rebuilt; their round-2 runs stand as read then.
- Round 5's tables lost their raw readings in the reset. The round-5 critic ran every cell the brief names on this same patch, in both engines, on v11.1.1 and on the stack over c61bad04b, and its readings reproduce round 5's tables within the spread between runs (`tools/critique6/readings/`, printed by `tools/critique6/tables.py <engine>`). Those readings are this patch's browser witness, and the notes now give the range over both runs (below).

### The critic's minors

| item | this round |
| --- | --- |
| 1, `runExitClock`'s doc comment | This patch cannot rewrite it. phone-scroll's exit-clock hunk takes the comment's first three lines as context, so a change there in either patch stops the other. The line for the landing, for the release train's landing row or the phone-scroll lane to place: once both patches are in, the comment's "at most one 60 Hz frame per frame" reads "at most one 30 Hz frame per frame", and its "on steady frames it keeps the clock" reads "on steady frames at 30 Hz or faster it keeps the clock". |
| 2, the list over 0.4 is one run's | Round 5's list is one run's. With the task in the second frame the critic's run reads 0.38 to 0.47: Chromium's `long` opens 0.40 to 0.41 and `stale` up to 0.42, and six WebKit morphs 0.41 to 0.44. Every step over 0.4 in either run crosses a frame of 31 ms or more, so the rule under the list holds. The notes now give 0.29 to 0.42 in Chromium. (Round 7: the round-6 critic's run reads 0.29 to 0.46 in Chromium and 0.29 to 0.49 in WebKit, and one step of 0.434 across a 29 ms frame; the notes and the rule take both, *Second challenge, round 7*, minor 2.) |
| 3, the plate beside the face | The notes give it where v11.1.1 reads less, with the 80 ms task before the close's first frame. There the plate moves 0.16 of its travel in one of its first three frames in Chromium, against 0.05 to 0.06 on v11.1.1, and 0.16 to 0.21 in WebKit, against 0.06 to 0.20. |
| 4, the release head | 980ecba68 (*Trees*). The stack check, the stack's unit files and the typecheck ran on it (*The stack*, *Checks*). |
| 5, an exit at steady 30 Hz or faster | The critic's `exitsteady` is taken into the witness: lanes with a frame callback busy for 31, 20, 14 or 0 ms, three closes per surface per lane. On this patch `role="dialog"` leaves 0.07 to 0.99 of the page's frames past its clock in Chromium and 0.12 to 1.0 in WebKit. On the stack it leaves on the frame after its last, 0.87 to 2.04 and 1.09 to 2.0 frames past, with its last frame within its clock and one frame. v11.1.1 at 30 Hz leaves 5 to 8.5 frames past. Round 5's *Not run* entry is struck. |
| 6, this patch needs phone-scroll's end frame | This patch ships only with phone-scroll's change to `runExitClock`, which calls `done` on the frame after the last. Alone, a frame covers up to 33 ms, the frame before an exit's end can fall well short of it, and `done` removes the surface in the end's own frame. At 30 Hz a side Sheet's last painted frame is then 28.5 to 35.4 px short of its end in Chromium and 15.3 to 19 px in WebKit (19 and 16.5 px on the 80 ms lane), and the strip goes in one frame; v11.1.1 and the stack end 0 px short. The train lands phone-scroll's patch first, and the landing line below says why. |

### The notes

`tools/round6/notes.py` makes this round's edits to `SITES.md` and `STUDY.md`:

- atlas's note, as D1 says, and STUDY's atlas entry.
- The figures every note shares now give the range over round 5's run and the critic's:
  - under the throttle, 11.1.1 reads 0.18 to 0.88 (round 5's run alone: 0.34 to 0.88);
  - with an 80 ms task as a motion starts, 0.29 to 0.42 in Chromium and 0.29 to 0.47 in WebKit, with the plate's figure beside the face's where 11.1.1 reads less (minor 3);
  - the same task in the fourth frame, up to 0.50;
  - the steady landings, for example Chromium at 60 Hz in 283 to 309 ms against 258 to 276;
  - the stack's exits on the 80 ms lane, the Dialog 550 to 559 ms and the Sheet 708 to 716 in Chromium, and 560 to 572 and 723 to 733 in WebKit.
- STUDY's item 1 takes the same figures.

### The release train

The rows still state round 3's rule (round 5, *The release train*). This seat writes only in this record, so the lines for the orchestrator are here:

- **Rows 40, M-5 and Q-6, and the scope's O-442 paragraph**: the bound in D2's quote.
- **The landing order**: phone-scroll's `cure.patch` lands before this one, and this one does not land without it, since alone every Sheet's exit at 30 Hz ends with a cut of 15 to 35 px (minor 6).
- **At landing**: `runExitClock`'s doc comment reads one 30 Hz frame (minor 1).

The line for phone-scroll's notes (round 5, *N2*), with both runs' figures:

> From 11.1.2 a Dialog or a Sheet leaves the page on the frame after its exit's last, once its end has shown, so an exit ends one frame later than its own clock gives. On a page painting every 80 ms that frame is 80 ms: a Dialog closed there leaves 550 to 559 ms after its close and a side Sheet 708 to 716 ms in Chromium (560 to 572 and 723 to 733 ms in WebKit).

(Round 7 gives this line with the three runs' ranges: *Second challenge, round 7*, *The release train*.)

### The stack

`tools/round6/stack.sh cure-11.1.2.patch` (`tools/round6/readings/stack.txt`) is the round-5 critic's check on this round's trees, with repin-leave's release variant (`design/repin-leave/cure-release-11.1.2.patch`) added over the head. The lanes' patches were read as they stood at 18:45 (`readings/lane-hashes.txt`, hashed before and after the run). repin-leave's two had been rewritten at 18:30 and 18:36 by its own round; the others are the ones the critic read.

- On v11.1.1: this patch applies alone, and before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's `cure.patch`, and after colour-mix, phone-scroll and overflow together, and after colour-mix, overflow and repin-leave together. Every `git apply --check` of this patch is clean (17 of 17 steps), and `patch -p1 --verbose` reports offsets only, no fuzz.
- Over release/11.1.2's head (980ecba68): it applies alone, before and after phone-scroll's, and before and after repin-leave's release variant, the same way.
- The failures are the lanes' own, with or without this patch in the chain: repin-leave's `cure.patch` after phone-scroll's (`dialog/DialogContent.vue`, hunk 1) and over the head (`sheet/SheetContent.vue`), and repin-leave's release variant after phone-scroll's (`dialog/DialogContent.vue`, hunk 1).
- The negative control (one `run.css` context line changed) fails `git apply --check` and applies with fuzz 1, so the check reads what it applies.

### Checks

- On `r6-ship`, one vitest file per guarded light run (happy-dom, `--maxWorkers=2`; `tools/round6/units.sh`, `readings/units-ship.txt`): the frame-cap file, 12 of 12; phone-scroll's `exit-clock`, `sheet-motion`, `sheet-reach`, `overlay-outside` and `root-scroll-lock`; the head's `sheet-detents`, `sheet-close-rung` and `sheet-gesture`; and the carousel commit's `deck/snap-travel` (29 cases), with `deck/contract` and `carousel/contract`. All pass.
- `vue-tsc --noEmit -p tsconfig.src.json` on `r6-ship`: clean.
- The slim page builds on `r6-ship` (D3).
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md` and `tools/round6/`: no hits.

### Not run

- **Browser cells.** The patch is round 5's byte for byte, and the release head's new commit touches only the carousel and the deck's snap, which no cell opens. The round-5 critic's readings of this patch in both engines stand as its witness (D3).
- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** Not allowed here.
- **The harness's dock page and the cells that need it** (D3).
- **glass's springs outside the dock and the exit clock** (`useSpring`, `useSpringMount`'s entrance spring and the detent spring). They run on keyframes.js's loop, as on v11.1.1, and 11.2.0 gives them the function.
- **The whole unit suite.** Round 5 ran it on this patch; this round ran the stack's files above.
- **The release train's rows and the phone-scroll lane's notes.** Outside this record; their lines are above.

## Second challenge, round 7 (2026-11-29)

Built by a workflow seat (claude-opus-5-5) against the round-6 critic (`critique.md`, "Second challenge, round 6": E1 and E2, which block; minors 1 to 6) and the orchestrator's ruling on item 6, given with this round's brief:

> The 0.1 % horizons stay in 11.1.2. A spring curve played over a length that is not its own spring's clock now runs faster by its row's factor (press 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26). In glass's own code every such line moves either onto its spring's own clock (the curve whole, at its new length) or onto a non-spring curve at its v11.1.1 length, chosen per line by which keeps its v11.1.1 look.

The patch changes in six source files and one test file (E1). `cure-11.1.2.patch` is now this round's, `tools/round7/cure-r7.patch` byte for byte (sha256 `ed2e5cf3…`, 73 files; round 6's was `3536bc14…`, 68 files). What rounds 1 to 6 built and read still holds except where this section says otherwise; each earlier passage it changes carries a pointer here. release/11.1.2's head moved at 20:59, after this round's first stack check, and the patch no longer applies over it as it stands, so the record now holds a release variant beside it, `cure-release-11.1.2.patch` (sha256 `e1d25aca…`, cut against the new head; *The release head moved*, below).

**Trees.** Plain directories under `trees/`, git held to each by `GIT_CEILING_DIRECTORIES`, `node_modules` a symlink to the main checkout:

- `r7-base`: `git archive v11.1.1 -- . ':(exclude)docs'`.
- `r7-cure`: a copy of it with this patch (made from round 6's patch with `patch -p1`, `tools/round7/r7-cure-apply-r6.log`, then edited). The patch is cut from a bare index (`trees/r7-index.git`) with `r7-base` committed and `r7-cure` staged, and re-applied to a fresh copy of `r7-base` with `git apply --check` clean and `patch -p1 -E --verbose` reporting no fuzz and no offset; that copy equals `r7-cure` (`tools/round7/r7-cure-apply.log`).
- `r7-rel`: `git archive` of release/11.1.2's head in `~/Programming/.glass-release-1112`, read only. Its log was read first: the head was still 980ecba68, the carousel commit of 17:56. `r7-rel2`, `r7-relc` and `r7-ship2` are the same for the head of 20:59 (below).
- `r7-ship`: `r7-rel` with phone-scroll's `cure.patch` (`7a11849e…`, as the round-6 critic read it) and this patch, each checked with `git apply --check` and applied with `patch -p1`, offsets only (`tools/round7/r7-ship-ps.log`, `r7-ship-cure.log`). phone-scroll rewrote its `cure.patch` at 20:18 (`6bc97806…`), after this tree was made: the rewrite changes `sheet/SheetContent.vue` and two of its test files, which no cell below opens, and the stack check reads the rewrite.
- `r7-base`, `r7-cure` and `r7-ship` built with `tools/root/slim/build.sh` (`tools/round7/build.txt`), which now also copies this round's two pages (`tools/round7/mounts/`). They were built, and the browser cells run, before a comment in `scroll-tokens.css` was reflowed and the clock fence held (E1); neither changes what a page runs.

**Consumers**, each read at `origin/master` with `git show` and `git grep`, and each ref checked against `git ls-remote` at 20:00 and again at 20:46:

| site | ref | since round 6's critic |
| --- | --- | --- |
| fourier-analysis | 8fa4188 | unchanged |
| value.js | b447e4304 | unchanged |
| keyframes.js | 67654b86 | unchanged |
| daraksha | b32d598 | unchanged (E2) |
| gaggle-site | 648b2b0 | unchanged |
| atlas's live line (`.u-build/lv-atlas`, `u/lv-atlas`, no remote) | 0adfdff | unchanged; its reflog's last entry is still the 12:09 fast-forward |
| Home Assistant (`hassos/master`) | 57467e924 | moved from e98bc82f8 after 20:00 (*Home Assistant's master moved*, below) |

### E1. A spring curve over a length that is not its own

**The rule.** Item 6 samples each spring curve to its 0.1 % horizon and makes that horizon the row's clock. A `linear()` curve stretches over whatever length it is given. Over its own clock it moves as it did. Over any other length it now holds more of its spring, so it runs its spring faster: over a fixed length by its row's growth (press 0.28/0.12 = 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26), over another row's clock by its own row's growth over that row's (dock over the panel clock 2.05/1.49 = 1.38, present over it 1.11, press over the present clock 1.41). The two cures:

- **its spring's own clock**, which keeps the motion and lengthens it to the spring's horizon;
- **a bezier at the line's v11.1.1 length**, which keeps the length.

Which keeps a line's look depends on how fast it played its spring on v11.1.1. Where its length was its spring's own clock (the sortable ghost, fourier's press lines, Home Assistant's rise and fade), the own clock keeps it within 0.02 of its travel. Where its length was longer than its spring's clock, it played slower than its spring, and on the own clock it would run faster than it did: a bezier keeps it. Where its length was shorter, the own clock slows it.

**The sweep.** `tools/round7/sweep.py` lists every place in glass's `src/` and `demo/` that plays a spring curve, through its aliases (`--transition-liquid-spatial`, `--vt-ease`, `--ease-scroll-spring`, `--enter-*-spring`, `--route-*-spring`, `--dock-resize-spring`, `--field-control-ease`), with the length beside it (`tools/round7/readings/sweep.txt`, on both trees). Read by hand, every line but four plays its curve on its own clock, directly or through an alias of it (`--tab-indicator-duration`, `--field-control-duration`, `--transition-liquid-spatial-duration`, the route grammar's clocks), or names no length of its own. `demo/chassis/code/hljs-house-theme.css:123` plays the present curve over twice its own clock, so it runs at half its spring's speed on both trees and needs nothing. The four, with the critic's three among them:

| line (v11.1.1) | plays | on v11.1.1 | on round 6's patch | own clock: gap from v11.1.1 | best bezier: gap | taken |
| --- | --- | --- | --- | --- | --- | --- |
| `sortable-list/styles.css:226`, the ghost's landing fade | press over the press exit clock, 0.12 s | its own speed (0.12 s was the press clock) | 2.33 times, 0.495 off | 0.019 (0.28 s) | `--ease-standard` 0.137 | own clock |
| `styles/tokens/scroll-tokens.css:72` and `:81`, the `.gl-list-item` default (`view-transition.css:42-43`) | present over `--duration-normal`, 0.3 s | 0.67 of its speed | 1.1 of it, 0.265 off | 0.217 (0.33 s) | `--ease-apple` 0.033 | `--ease-apple` at 0.3 s |
| `deck/styles/turn.css:174`, the flat push | world over the panel clock, 0.45 s (round 5: `--duration-slow` × tempo) | 1.27 times | 1.6 times, 0.126 off | 0.128 (0.72 s) | `--ease-out` 0.135 | own clock |
| `styles/scroll-choreography.css:115` and `:153`, with `scroll-tokens.css:47`, the scroll cascade | world over a scroll range, 45 % of the entry | its own speed (the range was the curve's whole) | 1.26 times, 0.126 off | 0.005 (57 %) | `--ease-out` 0.135 | own clock: 57 % |

The gaps are engine-free (`tools/round7/fit.py`, `readings/fit-glass.md`): each curve parsed from each tree's tokens, the largest gap in progress from v11.1.1's curve at any moment, with the mean gap, the largest change in 16.7 ms and the times to half and to 0.9 beside it. The cascade's length is read as 1000 units for 45 % of the entry; its own-clock analog is the range grown by the world row's factor, 45 × 0.72 / 0.57 = 57 %.

**What changed.**

- **The ghost** fades on `opacity var(--spring-press-duration) var(--spring-press)`. Its comment says why the exit clock is not the curve's.
- **Its removal** waits for the plate's own opacity (`sortable-list/drag.ts:368-380` on this patch). On v11.1.1 it waited for the first `transitionend` of any kind behind the 400 ms fence. `land()` also starts the lift's legs (radius, shadow, backdrop, the row's scale), which on this patch run on the same 0.28 s press clock as the fade. A flight shorter than that clock would let one of them, or a child's transition bubbling up, retire the ghost while its fade still runs. The flights read here took 305 to 335 ms, so none reached that window, and the plate's opacity was the only transition to end after its fade began, on every tree. The listener now reads only the plate's own opacity, and the fence and the `retire` both routes run are kept.
- **The `.gl-list-item` default** keeps `--vt-duration: var(--duration-normal)` and takes `--vt-ease: var(--ease-apple)`, the platform bezier. Its comment gives the speed and names the pair a page sets to have the spring on its own clock. `view-transition.css:39-41`, which said the default "rides the arrival row's OWN settle clock" (the critic: its fallback never applies, since the root sets `--vt-duration`), now says what the root sets. `--ease-apple` has no overshoot, so the excision of the legacy apple-spring bezier (+27.5 %) still holds.
- **The flat push** loses round 5's `--turn-dur: calc(var(--duration-slow) * var(--motion-tempo))` and inherits the stage's `--spring-world-duration`, 0.72 s, the clock of the deck's 3D turn. The largest gaps of the two cures differ by 0.007 (0.128 and 0.135); the bezier's mean gap is smaller (0.022 against 0.040), and the own clock's largest change in 16.7 ms is the smaller (0.080 against the bezier's 0.136, v11.1.1's 0.101). The own clock is one line removed, keeps the arm on the deck's governed spring clock (the file's header, `deck/styles/turn.css:12`), and keeps the outgoing slide's visibility handoff (`:99`) at the spring's end. Its cost: at 0.45 s, where v11.1.1's push ended, it stands at 0.98 of its travel (7 px of a 343 px push left), and that last 2 % runs on to 0.72 s.
- **The cascade's range** is `--scroll-cascade-range-end: 57%` (`scroll-tokens.css:47`), and both fallbacks in `scroll-choreography.css` read 57 %. Its comment says the build is seen to land at 45 % of the entry, as before: at 45 % the new curve stands at 0.995 of its travel, where v11.1.1's stepped from 0.994 to 1.
- **The clock fence** in `tests/styles/spring-authority.test.ts` counted a row's exit clock as its own (`-(?:exit-)?duration`), so the ghost passed it. It now holds a spring curve to its own clock alone, with a bite case for an exit clock. Copied into `r7-base`, the held fence names the ghost's line on v11.1.1, and it passes 15 of 15 on this patch and on the stack. It reads one declaration at a time, so the view transition's split pair, the deck's `--turn-dur` alias and the cascade's scroll range stay outside it, as its own scope comment says. A comment this round first wrote in `scroll-tokens.css` set a row's name and a spring figure on one line, which the file's honest-figure gate caught; the comment is reflowed.

**The speeds the critic asked ROOT to state.** The flat push ran the world spring at 1.27 times its own speed on v11.1.1 and would at 1.6 on round 6's patch; it now runs it at its own speed. The `.gl-list-item` default ran the present spring at 0.67 of its speed on v11.1.1 and would at 1.1; it now plays a bezier, at its 0.3 s.

**Read in both engines** (`tools/round7/probe.mjs`, `readings/probe-chromium.json`, `probe-webkit.json`; `tools/round7/tables.py` prints `readings/tables.md`). One browser per run and a context per tree and cell, both closed in `finally`. Each tree's slim page; three runs a cell, nine for the ghost (three let go 20 px short of the slot after a pause, three 4 px short, three flung while still moving). The figures are the value's largest change in one frame and within 16.7 ms, and the time to 0.9 of its travel; the ghost's also how long after its fade starts it leaves, and the strength it still shows then.

| cell | engine | v11.1.1 | this patch | the stack |
| --- | --- | --- | --- | --- |
| `ghost`, the landing fade | Chromium | 0.11 to 0.13 a frame, 0.21 to 0.23 in 16.7 ms; 0.9 at 98 to 101 ms; leaves at 124 to 126 ms with 0.021 to 0.028 showing | 0.11 to 0.13, 0.21 to 0.22; 0.9 at 99 to 102 ms; seen to end at 132 to 135 ms; leaves at 282 to 285 ms with 0 showing | 0.11 to 0.13, 0.20 to 0.22; 0.9 at 99 to 102; leaves at 283 to 285 with 0 |
| | WebKit | 0.21 to 0.23 a frame (frames 16 to 18 ms), 0.20 to 0.22 in 16.7 ms; 0.9 at 99 to 101; leaves at 132 to 134 with 0.025 to 0.030 | 0.21 to 0.23, 0.20 to 0.22; 0.9 at 99 to 101; seen to end at 133 to 134; leaves at 283 to 284 with 0 | 0.21 to 0.23, 0.20 to 0.22; 0.9 at 100 to 103; leaves at 282 to 285 with 0 |
| `vt`, a `.gl-list-item` group as the rule writes it | Chromium | 0.06 to 0.07, 0.12; 0.9 at 208 to 209; ends at 300 to 308 | 0.07, 0.13; 0.9 at 192; ends at 291 to 292 | 0.06 to 0.07, 0.13; 0.9 at 192 to 200 |
| | WebKit | 0.12, 0.11 to 0.12; 0.9 at 216 to 217 | 0.13, 0.12 to 0.13; 0.9 at 200 to 201 | 0.13 to 0.14, 0.11 to 0.12; 0.9 at 200 to 201 |
| `turn`, the entering slide at 390 by 844 | Chromium | 0.05 to 0.06, 0.10; 0.9 at 233 to 241; ends at 450 to 453 | 0.04 to 0.05, 0.08; 0.9 at 301 to 317; ends at 710 to 724 | 0.04 to 0.05, 0.08; 0.9 at 299 to 315; ends at 703 to 725 |
| | WebKit | 0.10, 0.10; 0.9 at 237 to 245; ends at 454 to 463 | 0.08, 0.08; 0.9 at 298 to 313; ends at 712 to 715 | 0.08, 0.08; 0.9 at 303 to 311; ends at 703 to 710 |
| `cascade`, a child's build against its entry | both | half at 0.0791 of the entry, 0.9 at 0.2307 | 0.0789 and 0.2306 | 0.0789 and 0.2306 |

No step over 0.4 in any cell, on any tree, in either engine. The ghost's flight took 305 to 318 ms in Chromium and 316 to 335 in WebKit on every tree. The round-6 critic's `foreign` cell is the ghost's rule on round 6's patch: 0.35 to 0.49 within 16.7 ms and 0.9 at 42 to 47 ms in Chromium, 0.36 and 45 ms in WebKit.

**The sites' lines.** `tools/round7/sites.py <repo> <ref>` lists each consumer's spring curves and their lengths at its ref; `fit.py ... sites` gives each line's two cures (`readings/fit-sites.md`). Each site's note names its own lines with the factor, both cures and the one that keeps its look:

| site | line | plays | factor | own clock: gap | bezier: gap | the note asks |
| --- | --- | --- | --- | --- | --- | --- |
| fourier | `EquationView.vue:1054`, `ConvergenceLegend.vue:109`, `HarmonicLevelGrid.vue:372` | press over `--duration-control` | 2.33 | 0.019 | `--ease-standard` 0.137 | own clock |
| fourier | `EquationResult.vue:259`, `ConvergenceTimeline.vue:155`, two `out-in` icon swaps | the same | 2.33 | 0.019, but the new icon would wait until 0.28 s | `--ease-standard` 0.137 | `--ease-standard` at 0.12 s |
| fourier | `AppDock.vue:846`, the page seats' slot on the owner's dock | dock over `--duration-slow` | 2.05 | 0.426 | `--ease-standard` 0.098 | `--ease-standard` at 0.45 s |
| value.js | `ColorPicker.vue:589` | press over the present clock | 1.41 | 0.312 | `--ease-standard` 0.137 | `--ease-standard` at 0.20 s (round 6 asked for its own clock) |
| value.js | `overture.css:160-161` | dock over the panel clock | 1.38 | 0.426 | `--ease-standard` 0.098 | `--ease-standard` at 0.45 s |
| value.js | `overture.css:191-192` | present over the panel clock | 1.11 (0.056 off as it stands) | 0.416 | `--ease-apple` 0.033 | `--ease-apple` at 0.45 s |
| keyframes.js | `SequenceTarget.css:192`, the lane drop | panel over `--duration-fast` | 1.49 (3.35 times its spring, from 2.25) | 0.512 | `--ease-out` 0.182 | `--ease-out` at 0.2 s |
| atlas | `VizPlate.css:65-66`, the focus rim | present over `--duration-normal` | 1.65 | 0.217 | `--ease-apple` 0.033 | `--ease-apple` at 0.3 s |
| Home Assistant | `arrive_view.ts:64-67`, `Resident.ts:134` | present over `--l-motion-show`, 0.2 s | 1.65 | 0.022 | `--ease-out` 0.199 | own clock |

- ~~daraksha and gaggle play no spring curve over another length.~~ gaggle plays none. daraksha plays glass's world spring through its `--page-ease` over its own clocks, on twelve lines (round 8, F1: *Second challenge, round 8*).
- keyframes' dock pills carry `gl-list-item` (`ChromeDock.vue:729`, `:733`, `:741`, `TransportDock.vue:443`, `:448`). In a scene swap they ride keyframes' own pair (`demo/app/App.vue:537-538`, glass's route lateral spring on its own clock), and in any other view transition glass's default; the note says so. (Round 8: each pill, with `TransportDock.vue:454` and the die, is named only while a scene swap runs, so glass's default never reaches them; and the scene swap's fades, delays and fold trades on `--vt-duration` double at 11.1.2: *Second challenge, round 8*, F2 and minor 1.)
- No consumer uses the sortable list, the deck's turn or the scroll cascade. Home Assistant imports the choreography sheet and sets the cascade's rise, but no element of it takes the class.
- fourier's five press lines are the ones that crossed the house's 0.4 bound at the bump (the critic: 0.41 to 0.48 within 16.7 ms in Chromium). The note asks for a cure on each, and says why the two icon swaps take the bezier: Vue's `out-in` waits for the longest leg, so on the press clock the old icon's 0.12 s fade would leave about 160 ms with neither icon.

### E2. daraksha, read at its master

Read at b32d598 (`git ls-remote` at 20:00 and 20:46), each cited line with `git show`:

- **The drift item is dropped.** The note now thanks daraksha for the still dock, cites the fission block at `src/shell/SiteDock.vue:611` with its comment at `:599-610`, and says what it still does on an upright phone: where the open pair would pass the band's end, the plate gives up to half the seat and its gap to its left as it opens, in step with it (`:624-636`), so there the main plate still moves left by that much. It says this was read from source and comments on 29 November, not in a browser. STUDY's item 2 and daraksha's entry strike the item the same way.
- **The lines move.** The name's delay to `Folio.vue:544`; the turns' colour and shadow to `:837-838`; the room to `:535` and `:543`; the portraits to `PortraitsPage.vue:993-994`; the root rule to `ControlsSeat.vue:273`; the vertical turn to `ControlsSeat.vue:181` (the `GlassDock`'s `orientation`, at `:161` before). `PagesMark.vue:46` and `HerGround.vue:27` hold. The page controls' rule is at `SiteDock.vue:584-590` and now rides glass's `--dock-expand-t`; the note says so and keeps its question.
- **Dropped and added.** `PhraseTray.vue` and `correspond.ts:97` are gone from the "needs nothing" list. `Folio.vue:683` and `:700`, the panel spring on its own clock, join it, with `correspond.ts:177`, which reads the panel's exit clock and keeps its length.
- The note gives its read's date; the ref is here.

### Home Assistant's master moved

`git ls-remote hassos` at 20:46 reads 57467e924, where the note was read at e98bc82f8. 147 files under `frontend/` changed between them, among them the dock: `GlassTabs.ts` is now a page's spacer, and the dashboard's one dock is `frontend/src/tiles/shell_dock.ts`, which folds (`collapse: "closed"`, `:251`) and, until 11.1.2's composed-path read, holds itself open while a press inside it is down (`frontend/src/tiles/dock_fold.ts:8-15`, `:48-61`). Its glass pin is 11.1.1. The note is read again there:

- **What glass will ship** now says the fold changes reach the dock, with its faces seat kept in both postures (`shell_dock.ts:265`) and its `--dock-collapsed-padding` (`scale.css:60`, unchanged) now read.
- The second round's fold item now says Home Assistant has let the dock fold on 11.1.1 with its hold, and that the hold can go at the bump, as its own comment says; `GlassTabs.ts:342` is gone from it.
- The folded face is at `dock_parts.ts:70-71`, the glyph at `tabs.ts:26-30`, the dot's bloom at `tabs.css:126-128`, its leave at `:130-132` and the reduced arm at `:141-146`.
- "What Home Assistant should change at the bump" names the hold and the lines at the end of the note. fourier's and colour's lines of the same kind said "Nothing" while their notes listed changes at the end; they now point there.
- `arrive_view.ts`, `Resident.ts`, `GlassHold.ts`, `motion/tokens.css` and `sheet.css:39` are unchanged. `sites.py` at both refs differs only in the built bundle under `www/glass/`, which is glass's own CSS.
- STUDY's Home Assistant entry strikes "never folds" the same way.

### The critic's minors

| item | this round |
| --- | --- |
| 1, D2's quote | Restated below (*The release train*): "within 11.1.1's time, its 17 ms first step and about one of the page's frames", since one row in the three runs, round 5's light-load row, lands at 1.9 frames; and "where 11.1.1 took 1.26 to 1.31 s", the critic's WebKit run reading up to 1309 ms. The quote's patch and stack figures take the critic's run too: the last frame 629 to 655 ms after the close, `role="dialog"` leaving 707 to 733 ms after it. |
| 2, the figures and the rule over 0.4 | The notes give 0.29 to 0.46 in Chromium and 0.29 to 0.49 in WebKit for an 80 ms task as a motion starts, and STUDY's item 1 the same. The rule reads: every step over 0.4 on this patch crosses a frame of about 29 ms or more, the 80 ms frame, `middrop`'s longer second frame (31 to 42 ms), or a frame of 29 ms after a slow open. The list carries the critic's steps: Chromium's `long` opens 0.441 and 0.455 in frame 4 after the 80 ms frame; WebKit's `long` opens 0.415 to 0.485 there; WebKit's `quarter`, with the close's 80 ms task 400 ms after an open at 80 ms frames, 0.434 across the 29 ms between the motion's first two frames (0.31 to 0.39 across 21 to 26 ms there). Each is 33 ms or a little less of the spring at the face's steepest point, about what a page painting near 30 Hz shows in every frame. Nothing is added to hide it. |
| 3, "under reduced motion too" | Each note's exit bullet now says it of the Dialog, and gives the side Sheet's own: its reduced exit is 0.20 s, and it leaves 549 to 557 ms after its close in Chromium and 564 to 576 ms in WebKit. The bullet's ranges are now the union of round 5's run and both critics' (the Dialog 549 to 559 ms and the Sheet 707 to 716 in Chromium, 558 to 573 and 723 to 733 in WebKit). |
| 4, untracked tools | The checkpoint commit of 19:50 (faa4a8313, read in `git log`) took `tools/root/slim/anim.css` and `dock.vue`, `build.sh`'s change, `tools/round6/`, `tools/critique6/` and `tools/critique7/`. This round leaves untracked `tools/round7/`, and uncommitted one line in `tools/root/slim/build.sh` and two in `tools/root/slim/main.ts`, which add this round's two pages; the next checkpoint takes them, or the slim page does not build this round's cells from the record. |
| 5, repin-leave's two hashes | Round 6's stack check read repin-leave's `cure.patch` and release variant as `1bf9629c…` and `6edbf443…` (18:45). repin-leave rewrote both at 18:48: `5634d59c…` and `f4a287ae…`, which the critic read and this round's first stack checks read. It rewrote both again at about 21:05, during this round's first check over the moved head (`2d11de4c…`, `7610afd1…`), and again by 21:10 (`481f0d74…`, `2da5a406…`). This round's last two checks ran on that last rewrite, the same before and after them (`tools/round7/readings/lane-hashes.txt`). |
| 6, atlas's settle span | In atlas's note: the span (`charts/composables/useEChart.ts:299-303`) is twice the panel spring's analytic settle, 475 ms, while the entrance runs on the panel clock from glass's tokens, 0.67 s at 11.1.2, after a stagger held to that clock, so it runs up to 1.34 s: past the span for a figure of more than 12 points, and past the bound (`SETTLE_BOUND_MS`, 1.2 s, `charts/marks/DiscreteColumns.vue:36`) for more than 23. Nothing at run time reads the bound and the specs fall back to the analytic clock; the note suggests the span read the clock the entrance reads. STUDY's atlas entry names it. |

### The notes

`tools/round7/notes.py` makes this round's edits to `SITES.md` and `STUDY.md`, each passage replaced whole:

- Every note's 11-28 spring bullet now gives the converse: a spring easing over any other length runs its spring faster, by how much, and its two cures.
- Every note has a seventh-round block: glass's four lines and the cure each took, and a line on whether the site uses them.
- The sites' own lines, as in the table above; daraksha's note (E2); Home Assistant's note; atlas's span (minor 6); the figures of minors 2 and 3.
- Each note that names lines gives its read's date, 29 November.
- STUDY: item 1's figures; item 4's cure gains the horizons, the rule and glass's four lines; item 2 and daraksha's entry strike the drift; fourier's, atlas's and Home Assistant's entries name what changes at the bump.

### The release train

The lines for the orchestrator, with this round's figures:

- **Rows 40, M-5 and Q-6, and the scope's O-442 paragraph** (D2's quote, restated; minor 1):

  > At 30 Hz or faster a dock motion lands within 11.1.1's time, its 17 ms first step and about one of the page's frames, and an exit's last frame comes within its clock and one frame of the close; the surface leaves on the frame after. Slower than 30 Hz, motion stretches by its interval over 33 ms: on a page painting every 80 ms a 250 ms Sheet's last frame comes 629 to 655 ms after its close, and `role="dialog"` leaves one 80 ms frame later, 707 to 733 ms after it, where 11.1.1 took 1.26 to 1.31 s.

- **The landing order** is round 6's: phone-scroll's `cure.patch` first, then this one, as `cure-release-11.1.2.patch` over the head of 20:59 (*The release head moved*).
- **At landing**, `runExitClock`'s doc comment reads one 30 Hz frame (round 6, minor 1).
- **Item 6's row** carries the ruling's converse: the four lines above moved with the horizons, and the sites' notes name theirs.

The line for phone-scroll's notes, with the three runs' figures:

> From 11.1.2 a Dialog or a Sheet leaves the page on the frame after its exit's last, once its end has shown, so an exit ends one frame later than its own clock gives. On a page painting every 80 ms that frame is 80 ms: a Dialog closed there leaves 549 to 559 ms after its close and a side Sheet 707 to 716 ms in Chromium (558 to 573 and 723 to 733 ms in WebKit).

### The stack

`bash tools/round7/stack.sh cure-11.1.2.patch` (`readings/stack.txt`) is round 6's check on this round's trees: each chain on a scratch copy of a base tree with git held to it, `git apply --check`, then `patch -p1 --verbose`, whose output names fuzz and offsets. The lanes' patches were hashed before and after it: repin-leave's `481f0d74…` and `2da5a406…` (minor 5), phone-scroll's `6bc97806…` (its 20:18 rewrite), overflow's `32e67d9e…` and colour-mix's `bbcb2460…`.

- On v11.1.1: this patch applies alone, and before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's `cure.patch`, and after colour-mix, phone-scroll and overflow together, and after colour-mix, overflow and repin-leave together. Every `git apply --check` of it is clean (17 of 17 steps), and `patch -p1 --verbose` reports offsets only, no fuzz.
- Over release/11.1.2's head (980ecba68): alone, before and after phone-scroll's, and before and after repin-leave's release variant, the same way.
- The failures are the lanes' own, with or without this patch in the chain, as in round 6: repin-leave's `cure.patch` after phone-scroll's (`dialog/DialogContent.vue`, hunk 1) and over the head (`sheet/SheetContent.vue`), and its release variant after phone-scroll's (`dialog/DialogContent.vue`, hunk 1). (Round 8: six hunks in four files; *Second challenge, round 8*, *The stack*.)
- The negative control (one `run.css` context line changed) fails `git apply --check` and applies with fuzz 1, so the check reads what it applies.

The round's first cut of the patch wrote the stagger file's deletion (round 6's) as an emptied file, since `patch -p1` without `-E` had left the file empty in `r7-cure`. The emptied file is removed from `r7-cure` and `r7-ship` and the patch re-cut; that file's hunk now equals round 6's, and the stack check above ran on the re-cut patch.

Every step's line now also counts fuzz and failures over `patch`'s whole output, where round 6's listed only its first eight notes: 0 and 0 on every one of this patch's 17 steps, on both heads.

### The release head moved

At 21:01 `~/Programming/.glass-release-1112` stood at 697e7b750, a commit of 20:59 ("no light follows the pointer on a control, card or pane"), the specular lane's landing over 980ecba68. It changes 30 files, four of them this patch's: `button/styles.css`, `slider/styles.css`, `utilities/btn.css` and `tests/components/button/Button.test.ts`.

- **This patch over it** fails `git apply --check` at `src/components/button/styles.css:102`. With `patch -p1` that hunk applies with fuzz 1, the head having added a rule after its context, and the first `slider/styles.css` hunk fails: the head put a `--liquid-fill-strength` leg between the veil leg this patch moves (round 3's M2, the veil's 0.21 s) and its context (`tools/round7/r7-relc-apply.log`; the stack check's first run over this head stopped there, and `readings/stack-head2.txt` now holds its run with the variant, below; the first run's lane hashes are `readings/lane-hashes-head2.txt`).
- **The release variant.** `trees/r7-relc` is an archive of 697e7b750 with this patch applied by `patch -p1`, the slider hunk merged by hand: the veil leg takes `calc(0.21s * var(--motion-tempo))` and the comment above it the register's clock, and the head's new leg stays. The variant is cut from a bare index against the head (`trees/r7-index2.git`): `tools/round7/cure-release-r7.patch`, the same bytes as `cure-release-11.1.2.patch`, 73 files. Every line it adds or removes is this patch's; only context and line numbers differ.
- **The stack over the new head** (`RELTREE=trees/r7-rel2 CUREREL=tools/round7/cure-release-r7.patch bash tools/round7/stack.sh cure-11.1.2.patch`, `readings/stack-head2.txt`): the variant applies alone, before and after phone-scroll's `cure.patch`, and before and after repin-leave's release variant, each `git apply --check` clean with 0 fuzz and 0 failures. repin-leave's `cure.patch` still fails over the head and after phone-scroll's, and its release variant after phone-scroll's, as above. The v11.1.1 half of the same run reads as `stack.txt`.
- **Its units** (`trees/r7-ship2`: the head, phone-scroll's `cure.patch`, then the variant, both with no fuzz; `readings/units-ship2.txt`): the files above, and the three the head's commit changes beside this patch, `Button.test.ts` (25 of 25), `easing.contract.test.ts` and `emitted-utility-vars.test.ts` (4 skipped, as the file asks without a built `dist/`). `easing.contract.test.ts` fails one case that reads a file under `docs/`, and fails it on the head alone (`readings/units-rel2-easing.txt`); `dissolve.test.ts` and `drive-tokens.test.ts` fail as on every archive. `vue-tsc` is clean.
- **repin-leave rewrote both its patches again** during the first run over the new head (`2d11de4c…` and `7610afd1…`, from `5634d59c…` and `f4a287ae…`), and again by 21:10 (`481f0d74…` and `2da5a406…`). Both checks were run last on that rewrite, at 21:11, with the results above, the same before and after them (`readings/lane-hashes.txt`).
- **For the train**: a landing over the head after 20:59 takes `cure-release-11.1.2.patch`; `cure-11.1.2.patch` stays the patch against v11.1.1. A later move of the head wants the variant cut again.

### Checks

- Unit files on `r7-base`, `r7-cure` and `r7-ship`, one vitest file per guarded light run (happy-dom, `--maxWorkers=2`; `tools/round7/units.sh`, `readings/units-*.txt`): round 6's stack files where the tree holds them, and the sortable list's battery (30), `useViewTransition` (13), `useRouteTransition` (10), the dock's view-transition names and motion parity, and the spring and motion gates (`spring-authority`, `route-motion`, `glass-subtlety`). All pass on `r7-cure` and `r7-ship`. `dissolve.test.ts` (one case) and `drive-tokens.test.ts` fail on all three trees alike: each reads a file under `docs/`, which the archive leaves out.
- The held clock fence on v11.1.1 (above): it names the ghost's line.
- `vue-tsc --noEmit -p tsconfig.src.json`: clean on all three trees.
- The slim page builds on all three (`tools/round7/build.txt`).
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round7/` and the patch's added lines: no hits. The patch's added comments carry no ids.

### Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** Not allowed here.
- **The whole unit suite.** Round 5 ran it; this round ran the files the four lines and the stack touch.
- **A flight shorter than the press clock**, which would show the ghost's old removal cutting its fade. The dock spring's flight settled in 305 to 335 ms on every drop read here, with a pause, short of the slot, or flung.
- **The consumers' own pages.** Their lines were read from source and fitted engine-free; the browser figures in their notes are the round-6 critic's, which measured the same rules on glass's slim page.
- **The round-6 critic's whole batch.** This round changes none of the dock's or the exit clock's code; its cells read only the four lines.
- **The release train's rows and the phone-scroll lane's notes.** Outside this record; their lines are above.

## Second challenge, round 8 (2026-11-29 and 2026-12-01)

Built by a workflow seat (claude-opus-5-5) against the round-7 critic (`critique.md`, "Second challenge, round 7": F1 and F2, which block; minors 1 to 6) and the orchestrator's ruling on item 6, as round 7 quotes it. The seat started on 29 November at 22:08 and stopped at the owner's pause at 22:40. Its partial files went into the pause's checkpoint commits (7522f955f and 3f7b2f25b, read in `git log`). It resumed on 1 December at 11:16, read those files, kept what held and finished from them. What rounds 1 to 7 built and read still holds except where this section says otherwise; each earlier passage it changes carries a pointer here.

The patch changes in two files, for the critic's minors 2 and 3: the scroll cascade's column stagger and two comments. F1 and F2 are note text. `cure-11.1.2.patch` is now `tools/round8/cure-r8.patch` byte for byte (sha256 `89d20ea8…`, 73 files; round 7's was `ed2e5cf3…`), and `cure-release-11.1.2.patch` is `tools/round8/cure-release-r8.patch` (`b4e78f6f…`; round 7's was `e1d25aca…`). Against round 7's, each adds and removes the same lines, all in `styles/scroll-choreography.css` and `styles/tokens/scroll-tokens.css`.

**Trees.** Plain directories under `trees/`, git held to each by `GIT_CEILING_DIRECTORIES`, `node_modules` a symlink to the main checkout (`tools/round8/trees.sh`):

- `r8-base`: `git archive v11.1.1 -- . ':(exclude)docs'`.
- `r8-cure`: a copy of it with round 7's patch (`git apply --check` clean, then `patch -p1 -E --verbose` with no fuzz and no offset, `readings/r8-cure-apply-r7.log`), with the two files then edited. `tools/round8/cut.sh` cut the patch from a bare index of its own (`trees/r8-index.git`) and re-applied it to a fresh copy of `r8-base`, `r8-cure-v`: `git apply --check` clean, no fuzz and no offset (`readings/r8-cure-v-apply.log`), and the copy equals `r8-cure`.
- `r8-rel`: `git archive` of release/11.1.2's head, read only, its log read first. `r8-relc`: `r8-rel` with round 7's release variant and the same two edits; the variant cut the same way, its copy `r8-relc-v` equal to it.
- `r8-ship`: `r8-rel` with phone-scroll's `cure.patch` (`6bc97806…`) and then this round's variant, each checked with `git apply --check` and applied with offsets only (`readings/r8-ship-ps.log`, `r8-ship-cure.log`).
- `r8-base`, `r8-cure` and `r8-ship` built with `tools/root/slim/build.sh` (`readings/build.txt`).

**The release head.** `git -C ~/Programming/.glass-release-1112 log` read 697e7b750 (29 November, 20:59, the specular landing) as its head on 29 November at 22:08 and again on 1 December at 11:16. Nothing has landed on it since round 7.

**Consumers**, each read with `git show` and `git grep` at its `origin/master`, and each ref checked against `git ls-remote` on 1 December at 11:17:

| site | ref | since the round-7 critic |
| --- | --- | --- |
| fourier-analysis | 8fa4188 | unchanged |
| value.js | b447e4304 | unchanged |
| keyframes.js | 67654b86 | unchanged |
| daraksha | b32d598 | unchanged |
| gaggle-site | 648b2b05 | unchanged |
| atlas's live line (`.u-build/lv-atlas`, `u/lv-atlas`, no remote) | 13f7c6e | moved from 0adfdff by a fast-forward on 30 November at 08:18 (its reflog), 53 commits (*atlas's live line moved*, below) |
| Home Assistant (`hassos/master`) | 55eeb0351 | moved from 57467e924. `git ls-remote hassos` cannot resolve `homeassistant.local` today, so the ref is the remote-tracking branch, which each push from this machine updates (its reflog: "update by push"). Nothing under `frontend/` changed between the two (*Home Assistant's master moved*, below). |

### F1. daraksha's page clock

The sentence "None of your lines plays a spring easing over another length" is gone from daraksha's note, and ROOT's and STUDY's matching claims are struck (pointers above and in STUDY). daraksha's `src/styles.css:50-52` sets `--page-clock: 382ms`, `--page-exit-clock` at 0.6 of it, and `--page-ease: var(--route-world-spring)`, which is glass's `--spring-world` (`styles/tokens/motion-registers.css:105` on both trees). Every line on `--page-ease` plays the world spring over a length of daraksha's own, never the world spring's clock (0.57 s on v11.1.1, 0.72 s at 11.1.2), so at 11.1.2 each runs 1.26 times as fast. The note now names the twelve lines the critic lists, each read at b32d598 with its length:

- `src/App.vue:68-69`, the arriving page's fade and slide (382 ms, after 229 ms), and `:78-79`, the leaving page's (229 ms);
- `src/App.vue:99`, the dock's own view-transition group (382 ms), whose comment (`:94-96`) holds each step "near a tenth";
- `src/styles.css:236` and `:240`, the crossing's `dk-page-out` (229 ms) and `dk-page-in` (382 ms, after 229 ms);
- `src/pages/ScripturePage.vue:1692` and `:1729`, and `src/scripture/PhraseTray.vue:272` (382 ms);
- `src/scripture/reader.css:526`, the folio number's and the surah name's fade (191 ms);
- in script: `src/shell/lateral.ts:29`, a view's arrival (382 ms); `src/scripture/turn.ts:191`, the words' waves through `--turn-ease` (`reader.css:552`), whose lengths are the exit clock times 0.786 and half the page clock, 180 and 191 ms (`turn.ts:53`, `:192-193`, `:208`, `:262`); and `src/pages/PortraitsPage.vue:188`, the portraits' glide (382 and 229 ms).

Engine-free, from each tree's tokens (the round-7 critic's `tools/critique8/fit_daraksha.py` on `r8-base` and `r8-cure`, `tools/round8/readings/fit-daraksha.md`, which reproduces byte for byte on 1 December):

| length | v11.1.1: in 16.7 ms; 0.9 at | 11.1.2 as it stands: in 16.7 ms; 0.9 at; gap | own clock, 0.72 s: gap | `--ease-out` at the length: gap (mean) |
| --- | --- | --- | --- | --- |
| 382 ms | 0.12; 200 ms | 0.15; 158 ms; 0.126 | 0.214 | 0.135 (0.020) |
| 229 ms | 0.20; 120 ms | 0.25; 95 ms; 0.126 | 0.462 | 0.135 (0.012) |
| 191 ms | 0.24; 100 ms | 0.29; 79 ms; 0.126 | 0.538 | 0.135 (0.010) |
| 180 ms | 0.25; 94 ms | 0.31; 75 ms; 0.126 | 0.562 | 0.135 (0.009) |

The note gives these figures, says none reaches 0.4 within 16.7 ms, and gives the two cures with their costs: the world spring's own clock nearly doubles each length and is the farthest of the three from today; `--ease-out` at the line's own length keeps its timing within 0.135 (0.01 to 0.02 on average). As the lines stand they are 0.126 off, about as close as that bezier, so the note leaves them to daraksha. It names the dock group's "near a tenth", which becomes 0.15 at the page clock, and daraksha's own bezier for the turn where `linear()` is not parsed (`reader.css:547`), 0.246 off. The first cut of this text (29 November) said the own clock "plays it as it plays today"; it does not, since today's lines run the spring 1.49 to 3.17 times its own speed, and the text now says only what the own clock costs (`tools/round8/notes2.py`).

The same note takes the critic's minor 5: `src/styles/phi.css:31` sets `--route-route-clock: 382ms`, which on v11.1.1 is the route cut's fade; at 11.1.2 the cut reads `--route-route-fade-clock` (`styles/view-transition.css:98` on this patch), so the setting reaches nothing. daraksha crosses with `lateral` (`src/shell/pageTransition.ts:83`), which has no root fade, so nothing it shows changes, and the note says the line can go. `src/shell/Gloss.vue:185-186` sets the reveal register to `--ease-out` over 220 ms of its own and needs nothing.

The round-7 site table gains daraksha's row:

| site | line | plays | factor | own clock: gap | bezier: gap | the note asks |
| --- | --- | --- | --- | --- | --- | --- |
| daraksha | the twelve lines above | world over 382, 229, 191 and 180 ms | 1.26 | 0.214 to 0.562 | `--ease-out` 0.135 | daraksha's call; as they stand they are 0.126 off |

### F2. keyframes' scene swap on the dock clock

keyframes sets its scene swap's pair to glass's lateral route row inside `:root:active-view-transition-type(kf-page)` (`demo/app/App.vue:537-538`): `--vt-duration: var(--route-lateral-clock)`, which is `--spring-dock-duration` (0.21 s on v11.1.1, 0.43 s at 11.1.2), and `--vt-ease: var(--route-lateral-spring)`. Ten lines put a bezier, a linear trade or a delay on that clock, so they double. Each read at 67654b86:

| line | what | v11.1.1 | 11.1.2 |
| --- | --- | --- | --- |
| `demo/styles/dock-swap.css:96`; `:102-103` | a seat with no partner leaves over 0.4 of the clock; one arrives after 0.4, over 0.6 | 84 ms; 126 ms after 84 | 172 ms; 258 ms after 172 |
| `:108`; `:112` | a traded seat's old face leaves over 0.4 on `--ease-out`; its new face arrives over 0.75 after 0.25 | 84 ms; 158 ms after 53 | 172 ms; 323 ms after 108 |
| `:135`, `:140`, `:245`, `:252` | a fold's trade, linear over the clock (`@keyframes` at `:143-165`): the old image out from 25 % to 65 %, the live dock in from 30 % to 70 % | out 53 to 137 ms, in 63 to 147 ms | out 108 to 280 ms, in 129 to 301 ms |
| `demo/styles/page-swap.css:65`; `:69` | the page parts leave over 0.45 on `--ease-out`; they arrive over 0.7 after 0.3 | 95 ms; 147 ms after 63 | 194 ms; 301 ms after 129 |

The glides on the same pair (`dock-swap.css:204`, `:226`, `:239`, `:246`, `:253`; the page parts' group, `page-swap.css:60-61`; the die, `demo/scenes/cube/CubeTarget.css:62`) are the dock spring on its own clock: half the glide at 76 ms and 0.9 at 158 to 159 ms on both trees (`readings/curves-dock.md`, `fold-trade.md`). The fold's trade against the glide, engine-free (`tools/round8/fold_trade.py`, `readings/fold-trade.md`; the old image's and the live dock's opacity where the glide stands at half, 0.9 and 0.98 of its travel):

| case | glide at half | at 0.9 | at 0.98 | the trade ends |
| --- | --- | --- | --- | --- |
| v11.1.1 | 76 ms: 0.39, 0.41 | 158 ms: 0, 1 | 207 ms: 0, 1 | 147 ms |
| 11.1.2 as keyframes stands | 76 ms: 1, 0 | 158 ms: 0.36, 0.45 | 214 ms: 0.09, 0.84 | 301 ms |
| 11.1.2, the trade on a clock of 0.21 s | 76 ms: 0.39, 0.41 | 158 ms: 0, 1 | 214 ms: 0, 1 | 147 ms |

At 11.1.2 as keyframes stands, the open dock's words still show at 0.09 when the capsule is all but a circle, the frame the comment at `dock-swap.css:127-132` was written against. keyframes' note now names the ten lines with both lengths, says the glides need nothing, gives the trade as above, and asks for a clock of keyframes' own beside the pair, `--kf-swap-clock: calc(0.21s * var(--motion-tempo))` at `App.vue:537`, read on these ten lines in place of `--vt-duration`, with `--vt-duration` kept for the glides. It is the cure glass took on its own route grammar in round 3: the cut's and the world's fades on `--route-route-fade-clock` and `--route-world-fade-clock`, the lateral card's handover on `--route-inhale-clock`. STUDY's keyframes entry names the lines. `scripts/observe/demo/last-ten.mjs:195` reads `--route-lateral-clock` only to report it beside a capture, and needs nothing.

### The sweep through aliases

Both blocks came from one gap: round 7's `sites.py` read glass's curves by their own names, and its clocks not at all. `tools/round8/sweep.py <glass-tree> <repo> [<ref>]` reads every line that reads a glass spring curve or a glass spring clock, by its own name or through any alias of it, glass's or the site's, at any depth. Glass's aliases are read from the glass tree's own declarations and the site's from its own (by `git grep` at the ref; no working tree is read), each followed to a fixpoint. A curve's line is marked `own` where its segment names its own row's clock. With `r8-cure` as the glass tree (`readings/sweep-*.txt`):

- **glass's aliases.** Curves: `--dock-motion-resize`, `--dock-press-spring`, `--dock-resize-spring`, `--ease-scroll-spring`, `--enter-menu-spring`, `--enter-overlay-spring`, `--field-control-ease`, `--reveal-spring`, the four `--route-<class>-spring` and `--transition-liquid-spatial`. Clocks: `--enter-menu-clock`, `--enter-overlay-clock`, `--field-control-duration`, `--reveal-clock`, the four `--route-<class>-clock`, `--tab-indicator-duration`, `--transition-liquid-spatial-duration` and the deck's `--turn-dur`; and derived ones that pair a spring with its own clock (`--animate-*`, `--dock-motion-resize`, `--dock-press-spring`).
- **The sites' own.** daraksha's `--page-ease` and `--turn-ease` (world); keyframes' `--vt-ease` (dock), `--vt-duration` (the dock clock) and `--drill-clock` (the present clock); value.js's `--overture-plate-land` (the panel clock); atlas's `--transition-control` (the press clock with `--ease-standard`). fourier, gaggle and Home Assistant have none.
- **The lines.** Every line it finds at a site that plays a spring curve over a length not its own, or puts a fade, a delay or a bezier on a spring's clock, is named in that site's note: daraksha's twelve and keyframes' ten now among them, and atlas's two new ones (below). It also finds test files, specs, comments, Home Assistant's theme plumbing (`frontend/src/styles/motion/tokens.css`) and value.js's `--dock-press-spring` readers, which pair the press spring with its own clock.
- **glass's own lines.** Its run over glass's `src/` and `demo/` on both trees (`readings/sweep-glass-base.txt`, `-cure.txt`) adds none to round 7's four. The round-7 critic's `tools/critique8/aliases.py`, run on `r8-base` and `r8-cure` on 1 December, reads as on its own trees, apart from one line number in `scroll-tokens.css` (the reflowed comment) and `--reveal-spring`'s row, which the tool takes from a set and so names `present` or `panel` from run to run (both are declared).

Every note's 11-28 spring bullet now names glass's other names for a spring and its clock, says a property of the site's own set to one of them carries the same change, and says a fade, a delay or a bezier on one of those clocks runs as much longer as the clock (`tools/round8/notes.py`, with the list completed by `notes2.py`: `--dock-motion-resize`, `--dock-press-spring`, `--ease-scroll-spring`, `--field-control-duration` and the liquid press's `-duration`). STUDY's item 4 says the same.

### atlas's live line moved

`.u-build/lv-atlas` fast-forwarded from 0adfdff to 13f7c6e on 30 November at 08:18. 125 files changed, nine of them files atlas's note cites. Every line the note cites is read again at 13f7c6e, the sweep runs at both refs (`tools/round8/readings/sweep-atlas-13f7c6e.txt`; the 0adfdff run equals `sweep-atlas.txt`), and the script readers of glass's clocks (`springClock`, `motionClock`, `surfaceClock`, `springProgress`, `springSettleMs`, `opacityInMs`, `opacityOutMs`; `readings/atlas-readers-*.txt`) are listed at both. The note now gives:

- line moves: `charts/frame/ChartFrame.css:438-476` → `:440-478`; `charts/frame/VizPlate.css:130` and `:136` → `:88` and `:94`; `charts/geo/GeoChoropleth.css:18-19` → `:22-23`; `motion/rule.ts:105-128` → `:107-130`; `platform/chrome/dock/Dock.vue:361`, `:375`, `:384` → `:366`, `:380`, `:389`; `editorial/DashboardHero.vue:228-230` → `:247-249`; `editorial/CrownFigure.vue:118-121` → `:114-117`. STUDY's atlas entry takes the first.
- two new lines on the bloom clock with `--ease-standard`, which reached the live line on 30 November: the fade and `visibility` of a figure's annotations (`charts/legend/VizTextOverlay.vue:248-249`) and of a scene's captions (`charts/scene/ChapterStage.vue:347-348`). Like `GeoChoropleth.css:22-23` they want 0.37 s times the tempo, where they would take 0.58 s.
- the phone bar: its slide now rides the panel spring on its own clock (`Dock.css:360`, needs nothing), and its return window (`Dock.vue:518`) reads the panel row's clock (`surfaceClock("phoneBar")`, `motion/rule.ts:63-64`) where it read the dock row's. The window is the slide as it is seen: 0.45 s, where it would stay open 0.67 s. The intro's list of 11.1.1 lengths gains panel 0.45 s (`--duration-slow`).
- the read's date, 1 December. Every other cited line reads as the note gives it, the focus rim (`VizPlate.css:65-66`) and the settle span (`useEChart.ts:299-303`) among them.

### Home Assistant's master moved

`hassos/master` is 55eeb0351, pushed on 29 November at 22:16 (its reflog), after the round-7 critic's 22:03 read, and nine commits past 57467e924. `git diff 57467e924 55eeb0351 -- frontend` is empty, and the sweep at 55eeb0351 equals the one at 57467e924 byte for byte (`readings/sweep-ha.txt`), so the note holds; its read's date is now 1 December.

### The critic's minors

| item | this round |
| --- | --- |
| 1, keyframes' pills | The note names all seven `gl-list-item` lines: `demo/app/dock/ChromeDock.vue:729`, `:733` and `:741`, `demo/components/instrument/transport/TransportDock.vue:443`, `:448` and `:454`, and the die, `demo/scenes/cube/CubeTarget.css:62`. Each selector at 67654b86 starts `:root:active-view-transition-type(kf-page)`, so each is named only while a scene swap runs and rides keyframes' own pair. Round 7's note said the five pills took glass's default in any other view transition; no other view transition names them, and the note now says glass's default never reaches them. |
| 2, the cascade's columns | `--scroll-cascade-column-stagger` grows by the world row's factor, 6 % to 7.6 % (`scroll-tokens.css:53`, and the fallback at `scroll-choreography.css:156`), and the comment's stale `calc(45% + 60ms * 0)` now reads 57 % (`:143`). Engine-free (`tools/round8/fit.py`, `readings/fit-columns.md`): with the stagger kept at 6 %, column c played the world spring 1.00 to 1.10 times its v11.1.1 speed (the critic's 1.263 × (45 + 6c) / (57 + 6c)) and stood up to 0.052 off its path (the sixth column); at 7.6 % every column plays it at 0.997 of that speed and within 0.005 of its path, as the first does. In the browser (`tools/round8/probe.mjs`, `readings/probe-chromium.json`, `probe-webkit.json`, `tables.md`): each column 0 to 6, its opacity read at every 1 % of its entry, three runs a tree, on `r8-base`, `r8-cure` and `r8-ship`. In both engines the page reads the stagger 7.6 % and the range 57 % on the cure and the stack; each column reaches half and 0.9 within one 1 % step of v11.1.1's; the largest change between two 1 % steps is 0.034 to 0.051, column for column as on v11.1.1; and the largest gap from v11.1.1's opacity at the same scroll is 0.005 on every column. A scroll-driven build has no frame step; its largest change in a frame is what the reader scrolls. No glass page and no site takes the variant (only `demo/capture/capture.css:58` names it). |
| 3, a short line | The comment at `scroll-tokens.css:38-50` is reflowed with no short line; the id it carried (`D14 —`) went with the reflow. |
| 4, the landing order | Built, and it cannot be built yet (*The stack*). The critic's count of shared files needs one correction: this patch shares `popover/PopoverContent.vue` and `styles/glass/reveal.css` with repin-leave's patches, and `popover/PopoverContent.vue` and `composables/motion/spring/exitClock.ts` with phone-scroll's (the critic: none). Both orders with phone-scroll's apply with offsets only. |
| 5, daraksha's route cut | In daraksha's note (F1, above). |
| 6, untracked | The pause's checkpoint commits took `tools/round7/`, `tools/critique8/`, this round's `tools/round8/` as it stood, and the slim page's three lines (7522f955f, 3f7b2f25b); `git status` was clean when the seat resumed. This round's later files (`tools/round8/suite.sh`, `notes2.py`, `root.py`, this section's source `root-section.md`, and the readings of 1 December) are untracked until the next checkpoint. |

### The stack

`CUREREL=tools/round8/cure-release-r8.patch bash tools/round8/stack.sh tools/round8/cure-r8.patch` on 1 December (`readings/stack.txt`; the 29 November run is `stack-1129.txt`, the same results). It is round 7's check on this round's trees: each chain on a scratch copy of a base tree with git held to it, `git apply --check`, then `patch -p1 --verbose`, whose whole output is counted for fuzz, failures, and hunks reversed or ignored as already applied. The lanes' patches were hashed before and after (`readings/lane-hashes.txt`), the same both times and the same as round 7's last check: repin-leave's `481f0d74…` and `2da5a406…`, phone-scroll's `6bc97806…`, overflow's `32e67d9e…` and colour-mix's `bbcb2460…`.

- On v11.1.1: the patch applies alone, before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's `cure.patch`, after colour-mix, phone-scroll and overflow together, and after colour-mix, overflow and repin-leave together. Every `git apply --check` of it is clean, and `patch` reports offsets only: 0 fuzz, 0 failures, 0 hunks reversed or ignored.
- Over release/11.1.2's head (697e7b750), the release variant: alone, before and after phone-scroll's `cure.patch`, and before and after repin-leave's release variant, the same way.
- **The landing order** (phone-scroll, repin-leave, then this; the critic's minor 4). On v11.1.1 and over the head alike, repin-leave's patch stops after phone-scroll's: its release variant fails six hunks in four files, `dialog/DialogContent.vue` (1 of 3), `popover/Popover.vue` (1 of 2), `popover/PopoverContent.vue` (2 of 3) and `sheet/SheetContent.vue` (2 of 7). Round 7 and its critic named only the first, since the check's summary showed a step's first eight notes; the counts are over the whole output. With those six hunks set aside (`patch -f`, its whole output in `readings/stack-force-repin-leave-rel.log`), this patch's variant applies on the result with offsets only, no fuzz. The order the brief names waits on repin-leave's patch cut over phone-scroll's; since that cut changes `PopoverContent.vue`, which this patch also changes, the check runs again on it.
- The other failures are the lanes' own, with or without this patch: repin-leave's `cure.patch` over the head (`sheet/SheetContent.vue`) and after phone-scroll's.
- The negative control (one `run.css` context line changed) fails `git apply --check` and applies with fuzz 1, so the check reads what it applies.

### Checks

- **The whole unit suite** (`tools/round8/suite.sh`, one guarded run a tree, happy-dom, `--maxWorkers=2`; `readings/suite-r8-*.txt`). `r8-base`: 13 files fail, 265 pass, 4 skipped; 42 tests fail, 2433 pass. `r8-cure`: 13 fail, 267 pass, 4 skipped; 42 fail, 2451 pass. `r8-ship`: 13 fail, 273 pass, 4 skipped; 42 fail, 2511 pass. The 13 files and the 42 failing tests are the same on all three trees: each reads `docs/`, the repository's git index, or a built `dist/` (the `fourier-math` self-import among them), none of which an archive has. The patch adds no failure, and its files pass.
- Unit files and the typecheck on `r8-cure` and `r8-ship` (29 November, `tools/round8/units.sh`, `readings/units-cure.txt`, `units-ship.txt`), the files round 7 named: all pass but the three that read `docs/` on every tree; `vue-tsc --noEmit -p tsconfig.src.json` exits 0 on both.
- The engine-free fits reproduce byte for byte from the trees on 1 December: `fit-daraksha.md`, `fit-columns.md` and `fold-trade.md`.
- The slim page builds on `r8-base`, `r8-cure` and `r8-ship` (`readings/build.txt`).
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round8/` and the patch's added lines: no hits. The patch's added comments carry no ids, and the notes no internal ids.

### Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** Not allowed here.
- **The consumers' own pages.** daraksha's and keyframes' lines were read from source and fitted engine-free from each tree's tokens, as the critic fitted them.
- **The dock's, the exits' and the ghost's cells.** This round changes none of that code; the round-7 critic read them on round 7's patch, which differs from this one only in the cascade's two files.
- **The landing order with all three lanes,** until repin-leave cuts its patch over phone-scroll's.

### For the orchestrator

- The release train's lines stand as round 7 gives them (*Second challenge, round 7*, *The release train*), with this round's hashes: `cure-11.1.2.patch` `89d20ea8…` against v11.1.1 and `cure-release-11.1.2.patch` `b4e78f6f…` over 697e7b750.
- Records that name round 7's hash: `design/m1-ports/LANDING.md` (dock-frames `ed2e5cf3`, and its over-cuts `M-9.over-dock-frames.patch` and `M-10.over-dock-frames.patch`) and atlas-minor's stand-in (`exitClock.ts` and `useSpringMount.ts`, equal to `ed2e5cf3`'s). This round changes only `scroll-choreography.css` and `scroll-tokens.css`, which none of those touches, so their checks against `ed2e5cf3` hold for `89d20ea8`.
- The landing order waits on repin-leave's patch over phone-scroll's (*The stack*).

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

- `tools/round3/probe.mjs`: this round's probe (the critic's `steady`, `ticker`, `badge`, `rest` and `inframe` cells, with `steady` at five rates, and this round's `exit`, `exitreduced`, `exitlong` and `squeeze`; one browser per run, a context per cell, everything closed in `finally`). Its pages are `tools/round3/mounts/r3-exit.vue` and `r3-squeeze.vue`, built with the rest by `tools/root/slim/build.sh` (whose page map now names them). `tools/round3/summary.py` prints a run; `tools/round3/tables.py <engine>` gives this section's tables and `tools/round3/round2-tables.sh <engine>` round 2's.
- `tools/round3/batch.sh <engine> [base]` ran each engine's browser runs as one guarded call; `tools/round3/build-all.sh` built the trees; `tools/round3/stack.sh <patch>` is the stack check.
- `tools/round3/readings/`: `probe-chromium.json` (Chromium's first run: v11.1.1, and this patch with the shortest-of-three cap), `probe-chromium-cure.json` (this patch), `probe-chromium-steady.json` (the steady cell at five rates on both trees), `probe-webkit-cure.json` (both trees), `squeeze-*.json` (overflow's patch alone and with this one), `exit-ps-*.json` (phone-scroll's patch with this one), `round2-probe-*.json` (round 2's probe on both trees; Chromium's first run's cure cell is the shortest-of-three build), the tables (`tables-*.md`, `round2-tables-*.md`), `units-frame-cap.txt`, `units-cure.txt`, `stack.txt`, and each step's log (`log-*.txt`).
- `tools/round3/cure-r3.patch`: this round's patch as built, the same bytes as `cure-11.1.2.patch`.
- `trees/c4-base`, `c4-cure`, `c4-ovf`, `c4-stack` and `c4-ps` (18, 29, 18, 18 and 18 MB): their readings are taken, but this session's permission check refused their removal, so they are still on disk for the owner or a later seat to delete; each holds only a `node_modules` link into the main checkout. (Round 4: removed and logged.) `trees/c4-r2` (16 MB, a worktree) was removed with `git worktree remove`, and the stack check's scratch tree `trees/c4-x` by each pass; both are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

From round 3 on, the trees are `c4-base` (the archive), `c4-cure` (this patch), `c4-ovf` (overflow's `cure.patch`), `c4-stack` (`c4-ovf` with this patch) and `c4-ps` (phone-scroll's `cure.patch` with this patch), each built by `tools/round3/build-all.sh <tree>...`. The probe runs as `guarded -- node tools/round3/probe.mjs chromium <out> c4-base,c4-cure` and `guarded --exclusive webkit -- node tools/round3/probe.mjs webkit <out> c4-base,c4-cure`, or `tools/round3/batch.sh <engine> base` for every run of an engine.

- `tools/round4/sim.mjs`: an engine-free model of the cap on a frame sequence (round 3's longest of three, this round's second longest of six, and the same trusting one interval), read in B1 (`readings/sim.json`).
- `tools/round4/probe.mjs`: this round's cells (`hoverfade`, `moved`, `swapglyph`, on the fold page; one browser per run, a context per cell, everything closed in `finally`).
- `tools/round4/batch.sh <engine>`: each engine's browser runs as one guarded call (the critic's cells, round 3's, the squeeze on four trees, round 2's, this round's). `tools/round4/stack.sh`: the critic's stack check, on `trees/r4-base`. `tools/round4/tables.py <engine>`: this section's tables.
- `tools/round4/readings/`: each engine's runs (`critic-*.json`, `round3-*.json`, `squeeze-*.json`, `round2-*.json`, `round4-*.json`), the tables (`tables-chromium.md`, `tables-webkit.md`), `sim.json`, `stack.txt` (with its negative control), `units-cure.txt` (the whole suite), `units-frame-cap-r4-cure.txt`, `-r4-base.txt` and `-r4-r3.txt` (the frame-cap file on this patch, v11.1.1 and round 3's patch), `units-critic-r4-cure.txt` (the critic's cases on this patch), and each step's log (`log-*.txt`).
- `tools/round4/cure-r4.patch`: this round's patch as built, the same bytes as `cure-11.1.2.patch`.
- `trees/r4-base`, `r4-cure`, `r4-ovf` and `r4-stack` (18, 28, 18 and 18 MB) were removed after their readings, and `r4-r3` (16 MB) after the unit file's; the stack check's scratch copy `trees/r4-x` (14 MB) by each pass. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/` is empty.

From round 4 on, the trees are `r4-base` (the archive), `r4-cure` (this patch), `r4-ovf` (overflow's `cure.patch`) and `r4-stack` (`r4-ovf` with this patch, each applied with `git apply`), each built by `tools/round3/build-all.sh <tree>...`. Every browser run of an engine runs as `guarded --timeout 75 -- bash tools/round4/batch.sh chromium` or `guarded --exclusive webkit --timeout 85 -- bash tools/round4/batch.sh webkit`.

- `tools/round5/run.sh <engine> <step>...`: each engine's browser runs, one guarded call per probe, in sequence (WebKit under `--exclusive webkit`). `tools/round5/batch.sh` is the first, single-call form, stopped after its first probe under the machine's load.
- `tools/round5/critic5.mjs` and `critic4.mjs`: the round-4 and round-3 critics' probes (`tools/critique5/probe.mjs`, `tools/critique4/probe.mjs`) with round 2's reader, which also keeps the frame each step is read in and the intervals around it. `tools/round5/probe.mjs`: this round's `pulse` and `bloom` cells. Each opens one browser per run and a context per cell, and closes them in `finally`.
- `tools/round5/sim.mjs`: the engine-free model of v11.1.1's loop and this clock on the cells' frame sequences (`readings/sim.json`).
- `tools/round5/tables.py <engine>`: every table of a run. `tools/round5/root_tables.py`: this section's tables, both engines side by side.
- `tools/round5/stack.sh <patch>`: the stack check, with its negative control (`readings/stack.txt`).
- `tools/round5/notes.py`: this round's edits to `SITES.md` and `STUDY.md`, each passage replaced whole.
- `tools/round5/readings/`: `sim.json`, `stack.txt`, `typecheck-r5-cure.txt`, `units-r5-cure.txt` and `units-r5-base.txt` (the whole suite), `units-frame-cap-r5-cure.txt`, `-r5-base.txt` and `-r5-r4.txt` (the frame-cap file on this patch, v11.1.1 and round 4's patch), and `units-critics-r5-cure.txt` (the critics' cases on this patch), each rerun after the reset. The browser runs' readings and logs (`critic5-*.json`, `critic4-*.json`, `critic4-rerun-chromium.json`, `round3-*.json`, `ship-*.json`, `squeeze-*.json`, `round2-*.json`, `round4-*.json`, `round5-chromium.json`) were lost in it.
- `tools/round5/cure-r5.patch`: this round's patch as built, the same bytes as `cure-11.1.2.patch`.
- `trees/r5-base`, `r5-cure`, `r5-ship` and `r5-r4` (18, 28, 18 and 18 MB) were removed after their readings; `r5-rel` (16 MB) after the stack check, and again after the check was rerun on a fresh archive of the same commit; the stack check's scratch copy `trees/r5-x` by each pass; and `trees/r5-keep`, a copy of this record held while the work tree was restored, last. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/` is empty.

From round 5 on, the trees are `r5-base` (the archive), `r5-cure` (this patch), `r5-rel` (release/11.1.2's head), `r5-ship` (`r5-rel` with phone-scroll's `cure.patch` and this patch) and `r5-r4` (round 4's patch), each built by `tools/round3/build-all.sh <tree>...`. Every browser run of an engine runs as `bash tools/round5/run.sh chromium critic5 critic4 round3 ship squeeze round2 round4 round5`, or the same with `webkit`.

- `tools/root/slim/anim.css` and `tools/root/slim/dock.vue`: the animation harness's `anim.css`, as the round-5 critic recovered it from the harness's compiled CSS, and a stand-in for the harness's dock page. `tools/root/slim/build.sh` copies both (round 6, D3).
- `tools/round6/stack.sh <patch>`: the round-5 critic's stack check on round 6's trees, with repin-leave's release variant over the head. `tools/round6/units.sh <tree> <out>`: the stack's unit files and the typecheck. `tools/round6/notes.py`: this round's edits to `SITES.md` and `STUDY.md`. `tools/round6/root.py`: the pointers this round put into the earlier sections.
- `tools/round6/readings/`: `stack.txt` with `lane-hashes.txt` (the lanes' patches as read), `units-ship.txt` and `build-r6-ship.txt`.
- `trees/r6-base` and `r6-rel` (16 MB each) were removed after the stack check, made again from the same refs when repin-leave rewrote its patches, and removed after the second check; `r6-ship` (18 MB) after its unit files, typecheck and build; the stack check's scratch copy `trees/r6-x` by each pass. The round-5 critic's `trees/c7-base`, `c7-cure` and `c7-ship` (18 MB each), whose readings are in `tools/critique6/readings/`, were removed at the start of round 6. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/` holds only `c7-cure-apply.log`, the round-5 critic's apply log of this patch.

From round 6 on, the browser witness of this patch is the round-5 critic's (`tools/critique6/`): make `trees/c7-base` (the archive), `trees/c7-cure` (this patch) and `trees/c7-ship` (release/11.1.2's head with phone-scroll's `cure.patch` and this patch), build each with `bash tools/round3/build-all.sh <tree>...` under `guarded`, and run `guarded --timeout 75 -- bash tools/critique6/batch.sh chromium` and `guarded --exclusive webkit --timeout 85 -- bash tools/critique6/batch.sh webkit`. For the stack, make `trees/r6-base` and `trees/r6-rel` and run `bash tools/round6/stack.sh cure-11.1.2.patch`.

- `cure-release-11.1.2.patch`: the patch's release variant, against release/11.1.2's head as of 20:59 (697e7b750), the same bytes as `tools/round7/cure-release-r7.patch`; `tools/round7/r7-relc-apply.log`, `r7-ship2-ps.log` and `r7-ship2-cure.log` are its trees' apply logs.
- `tools/round7/cure-r7.patch`: this round's patch as built, the same bytes as `cure-11.1.2.patch`. Each earlier round's `cure-rN.patch` is the patch `cure-11.1.2.patch` was in that round. `tools/round7/r7-cure-apply-r6.log`, `r7-cure-apply.log`, `r7-ship-ps.log` and `r7-ship-cure.log`: the trees' apply logs.
- `tools/round7/sweep.py <root> [<dir>...]`: every place in glass's code that plays a spring curve, through its aliases, with its length (`readings/sweep.txt`). `tools/round7/sites.py <repo> <ref>`: the same at a consumer's ref, by `git grep`.
- `tools/round7/fit.py <base> <cure> [sites]`: each line's two cures fitted engine-free against its v11.1.1 curve (`readings/fit-glass.md`, `fit-sites.md`).
- `tools/round7/probe.mjs <engine> <out> [trees] [cells]`: the `ghost`, `vt`, `turn` and `cascade` cells, on `tools/round7/mounts/r7-sort.vue` (the ghost) and `r7-turn.vue` (the turn), the view transition's rule and the cascade written into the slim page's fourier dock page, which loads glass's styles; one browser per run and a context per tree and cell, closed in `finally`. `tools/round7/tables.py` prints `readings/tables.md`.
- `tools/round7/stack.sh <patch>`: round 6's stack check on this round's trees (`readings/stack.txt`, `lane-hashes.txt`). `tools/round7/units.sh <tree> <out>`: the unit files and the typecheck (`readings/units-base.txt`, `units-cure.txt`, `units-ship.txt`).
- `tools/round7/notes.py`: this round's edits to `SITES.md` and `STUDY.md`. `tools/round7/root.py` and `root-section.md`: this section and its pointers.
- `tools/round7/readings/`: `probe-chromium.json`, `probe-webkit.json` and their logs (`log-probe-*.txt`), and the files above. `tools/round7/build.txt`: the three trees' builds.
- `trees/r7-base`, `r7-cure`, `r7-rel`, `r7-ship`, `r7-rel2`, `r7-relc` and `r7-ship2` (14 to 18 MB each), `trees/r7-index.git` and `r7-index2.git`, the bare indexes the two patches are cut from, and `trees/r7-v`, the scratch copy of the re-cut patch's apply check: their readings are taken, but this session's permission check refused the removal of a directory late in the round, so they are still on disk for the owner or a later seat to delete; each holds only a `node_modules` link into the main checkout. `trees/r7-chk`, an earlier scratch copy, was removed and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and the stack check's scratch copy `trees/r7-x` by each pass.

From round 7 on, the trees are `r7-base` (the archive), `r7-cure` (this patch), `r7-rel` (release/11.1.2's head) and `r7-ship` (`r7-rel` with phone-scroll's `cure.patch` and this patch), each built by `tools/root/slim/build.sh trees/<tree>`. The browser runs are `guarded -- node tools/round7/probe.mjs chromium tools/round7/readings/probe-chromium.json r7-base,r7-cure,r7-ship` and `guarded --exclusive webkit -- node tools/round7/probe.mjs webkit tools/round7/readings/probe-webkit.json r7-base,r7-cure,r7-ship`. For the stack, `bash tools/round7/stack.sh cure-11.1.2.patch`.

- `cure-11.1.2.patch` and `cure-release-11.1.2.patch` are round 8's: `tools/round8/cure-r8.patch` and `tools/round8/cure-release-r8.patch`, the same bytes.
- `tools/round8/trees.sh`: round 8's trees (`r8-base`, `r8-cure`, `r8-rel`, `r8-relc`), with round 7's patch and variant applied and logged. `tools/round8/cut.sh <base> <cure> <index.git> <out.patch>`: cuts a patch from two plain trees through a bare index of its own, re-applies it to a fresh copy of the base, and compares the copy with the cure tree.
- `tools/round8/sweep.py <glass-tree> <repo> [<ref>]`: every line that reads a glass spring curve or clock, through glass's aliases and the site's own at any depth (`readings/sweep-*.txt`, atlas's at both refs).
- `tools/round8/fit.py <base> <cure>`: the cascade's columns, engine-free (`readings/fit-columns.md`). `tools/round8/fold_trade.py <base> <cure>`: keyframes' fold trade against its glide (`readings/fold-trade.md`). `readings/fit-daraksha.md` and `curves-dock.md`: the round-7 critic's `fit_daraksha.py` and `curves.py` on this round's trees.
- `tools/round8/probe.mjs <engine> <out> [trees]`: the cascade's column variant in the browser, on the slim page's fourier dock page; one browser per run, a context per tree, each closed in `finally` (`readings/probe-chromium.json`, `probe-webkit.json`, their logs, and `tables.md` from `tools/round8/tables.py`).
- `tools/round8/stack.sh <patch>`: round 7's stack check with the landing order and its forced step (`readings/stack.txt`, `stack-force-repin-leave-rel.log`, `lane-hashes.txt`; the 29 November run `stack-1129.txt`, `lane-hashes-1129.txt`). `tools/round8/units.sh <tree> <out>`: the unit files and the typecheck (`readings/units-*.txt`). `tools/round8/suite.sh <tree>...`: the whole suite (`readings/suite-r8-*.txt`).
- `tools/round8/notes.py` and `notes2.py`: this round's edits to `SITES.md` and `STUDY.md` (`readings/notes-sites.diff`, `notes-study.diff`, `notes2.diff`). `tools/round8/root.py` and `root-section.md`: this section and its pointers.
- `readings/atlas-readers-*.txt`: atlas's script readers of glass's clocks at 0adfdff and 13f7c6e.
- `trees/r8-base`, `r8-cure`, `r8-cure-v`, `r8-rel`, `r8-relc`, `r8-relc-v`, `r8-ship` and `r8-lo` (14 to 18 MB each), and the bare indexes `trees/r8-idx.git`, `r8-index.git`, `r8-ix1.git`, `r8-ix3.git` and `r8-ix4.git` (up to 11 MB): their readings are taken, but this session's permission check refused their removal on 1 December, so they are still on disk for the owner or a later seat to delete, with round 7's `trees/r7-*` and the round-7 critic's `trees/c9-*`. Each tree holds only a `node_modules` link into the main checkout. Nothing was deleted this round, so `~/.dev-logs/disk-reclaim/DELETED.tsv` has no line from it.

From round 8 on, the trees are `r8-base` (the archive), `r8-cure` (this patch), `r8-rel` (release/11.1.2's head) and `r8-ship` (`r8-rel` with phone-scroll's `cure.patch` and this patch's variant), each built by `tools/root/slim/build.sh trees/<tree>`. The browser runs are `guarded -- node tools/round8/probe.mjs chromium tools/round8/readings/probe-chromium.json r8-base,r8-cure,r8-ship` and `guarded --exclusive webkit -- node tools/round8/probe.mjs webkit tools/round8/readings/probe-webkit.json r8-base,r8-cure,r8-ship`. For the stack, `CUREREL=tools/round8/cure-release-r8.patch bash tools/round8/stack.sh tools/round8/cure-r8.patch`.

## Closed and landed (2026-12-01)

The round-8 critic held the patch with nothing blocking (*Second challenge, round 8* in `critique.md`). The orchestrator folded its note minors 1 to 5 into `SITES.md` and `STUDY.md`: daraksha's own-clock cost (each line to 0.72 s, 1.9 to 4 times its length), the 33 ms frame's row in daraksha's note, daraksha's `--spring-present`, the 4x throttle's range over both runs (0.13 to 0.38) and the first-frame placement (0.29 to 0.34), and block heads by date instead of round. `cure-release-11.1.2.patch` (`b4e78f6f…`) landed on release/11.1.2 over 697e7b750 as 0f76cef5b, after the full check (`vue-tsc`, the build, the demo build, and 287 unit files: 2,580 passed, 5 expected fails), and was merged into release/11.2.0. It landed before the phone's and repin-leave's patches: this patch applies before and after each of them over the head (round 8's stack), dock-and-rail's base and B13's M-2 need its `frameStep`, and the freeze is 2026-12-02 18:00. The phone's `cure.patch` and repin-leave's release variant land over it, each checked again there. The trees under `trees/` (`c9-*`, `c10-*`, `r7-*`, `r8-*`) are owed for deletion by hand.
