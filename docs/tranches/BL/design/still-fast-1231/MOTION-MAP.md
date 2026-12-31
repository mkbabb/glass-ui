# What glass moves from script, frame by frame

2026-12-31 06:48 EST, claude-opus-5-6. No code goes with this. "Arm" is the new dock's tree, "11.5.0" is 4da7093f5; a place in both has one row. Found with `grep -rnE "requestAnimationFrame\(|new SpringProgress|useSpring\(|runExitClock\(" src` in each tree. Paths are under `src/`. Nothing here was timed on a phone.

## What WebKit's source says

Read on `main` at raw.githubusercontent.com/WebKit/WebKit today.

- **Script frames are held near 60.** `PreferPageRenderingUpdatesNear60FPSEnabled` is on by default everywhere but Vision (`Source/WTF/Scripts/Preferences/UnifiedWebPreferences.yaml:5446`). `framesPerSecondNearestFullSpeed` turns 120 into 60, and Low Power Mode halves what is left (`WebCore/platform/graphics/AnimationFrameRate.cpp`). The article is right on this.
- **CSS and WAAPI can run faster with no trick.** `ThreadedTimeBasedAnimationsAtHighFrameRateEnabled` is on by default for iOS: "run qualifying time-based animations on a separate thread at a high frame rate" (same yaml, line 6997). Whether a given iOS release was built with it was not checked.
- **What qualifies:** `opacity`, `transform`, `translate`, `rotate`, `scale`, `offset-*`, `filter`, `backdrop-filter` (`WebCore/platform/animation/AcceleratedEffect.cpp:120-146`). `clip-path`, `d`, `mask`, sizes and custom properties are not in the list, so they stay on the page's thread, at 60.
- **A canvas handed to a worker** commits its frames from `OffscreenCanvas::commitToPlaceholderCanvas` (`WebCore/html/OffscreenCanvas.cpp:458`), which fits the article's claim that it is not held to 60. That it reaches 120 was not checked. The request for 120 in web views (bug 294338) is still open.
- **Not checked, the author's numbers:** 118 frames a second under a drag, 80 to 90 scroll positions a second, 120 from a passive `touchmove`. The hidden scroller and the message-channel loop keep the display and a core awake; they ship in nothing without the owner.

So on a phone at 120 Hz: a movement known in advance gains twice the frames by going to WAAPI, and goes on while the page's thread is busy. A movement a hand makes gains nothing by a new API; it gains only by costing less per frame, or by becoming a native scroll.

## The places

**Known in advance, and written by script. These can move.**

| Place | Drives it | Now writes | Could be | Gain |
|---|---|---|---|---|
| **Dialog, and a side Sheet with no detents**: open, close, scrim (`composables/motion/spring/useSpringMount.ts`; `dialog/DialogContent.vue:260,300`; `sheet/SheetContent.vue:275,324`) | a spring in, an exit clock out | a Vue style each frame, on the plate and on the scrim | WAAPI from `springKeyframes`, as the arm's `playTravel` does; opacity and translate only | twice the frames; a Vue patch less on each; the first frames no longer wait for the page's mount |
| **11.5.0's dock**: fold and open, the gliding mark, a glide of the run, `DockCrossfade` (`dock/composables/useDockMorph.ts:106`, `useDockRunMark.ts:224`, `useDockRun.ts:457`, `DockCrossfade.vue:229`) | `useDockSpring` | `--dock-morph-t` on the root, which every part inherits; plate boxes | already done in the arm | arrives with 12.0.0; not worth doing twice |
| **The arm's dock glass** (`dock/composables/useDockGlass.ts`, `parts`) | WAAPI | `clip-path` and `d` | not on that list. The seats' `opacity` and what rides by `translate` are | the edge runs at 60 beside parts at 120. With row 1 a side dock's seats only fade, so nothing can part from the edge |
| **Segmented tabs, 11.5.0**: the let-go (`motion/morph/useDragMorph.ts:283`); the arm's lens lands by WAAPI | a spring | `transform` | the lens, as in the arm | twice the frames on the landing |
| **PagerDots** (`pager-dots/worm.ts`, `motion/morph/useLeadTrail.ts:230`) | a spring and its trail | three `translate`s, a `scale`, `will-change` | WAAPI keyframes sampled ahead: the target is known at the press | twice the frames |
| **SortableList's landing** (`sortable-list/motion.ts`, `flyProgress`) | a spring | `transform` | WAAPI from the let-go's place and speed | twice the frames |
| **`useSpringPress`, `useLiquidPress`** (Button; the dock's seats in 11.5.0) | a spring | a custom property | a CSS transition with the spring's `linear()` | twice the frames on every press |
| **Timeline's fill** (`timeline/Timeline.vue`) | a spring on a value that changes now and then | a style, by Vue | WAAPI | small; few on a page |
| **`useSidebarFollow`** (`composables/sidebar/useSidebarFollow.ts:110`) | an ease of its own | `scrollTop` each frame | `scrollTo({ behavior: "smooth" })` | the browser's own scroll. No glass part uses it |
| **DataTable's column fold** (`data-table/composables/useDataTableFit.ts`) | a spring | column widths, so layout | only by moving cells with `translate`, a redesign | leave |

**A hand is on it, or it follows a scroll. Script must.**

| Place | Drives it | Cheaper how |
|---|---|---|
| **A Sheet with detents**: the drag (`sheet/detents/use.ts:340`; the run after let-go, `travel.ts:264`) | the finger, then a spring | the drag stays. The run is known at let-go and can be WAAPI. Rows that scroll are a native scroller already |
| **Slider in use** (`slider/Slider.vue`, `followRoot`) | the page: it reads the root's place each frame while the band floats | where the engine anchors, read only on scroll, resize and value. It runs only while in use |
| **The lens under a hand** (`motion/morph/lens.ts`, `frame`) | the finger | stays; 2.3 ms a frame on a strip, 3.5 on a dock (LENS.md, gate 4) |
| **`useDragVelocity`** (`composables/dom/`) | the finger | exported, and called by no part of glass. Its two properties are inherited, so a site should write them on the part that reads them |
| **SortableList's drag** (one `transform`), **EasingPicker's handle** | the finger | stay |
| **The leaving menu** (`_shared/overlay/leaving-popper.ts:63`) | its anchor, which may scroll | stays; ends with the exit |
| **Specular light** (`composables/glass/useSpecularTracking.ts`) | the pointer | exported, and called by no part of glass; it runs where a site puts `v-specular`. In the arm it paints nothing |
| **`useScrollProgress`, `useScrollScene`, `createScrollReader`** | a scroll | a `scroll()` timeline where the use is a style; WebKit has `ThreadedScrollDrivenAnimationsEnabled` on by default (yaml:6980). Most of glass's scroll styles are timelines already (`styles/scroll-driven.css`) |

**Pictures.** Aurora, Blob and FourierField draw each frame through `glass/webgl/createCanvasLifecycle.ts` or WebGPU. They are slow drifts, and 60 is enough: 120 would double what they cost. A worker would keep them off the page's thread, and that, not the rate, is the reason to try one.

**Not per frame, and asked for here.**
- `--dock-morph-t` (11.5.0) needs no cure of its own: the faces inside the dock read it for their fades (`dock/styles/layers.css`), and the arm neither writes nor registers it.
- No script in either tree writes a property on the page's root while it scrolls (`grep -rnE "documentElement\.style" src` finds the colour scheme alone, written when the theme changes).
- **Open, for a later release:** what the selectors with `:has()` cost on a big page. There are 58 rules in 11.4.2, 61 in 11.5.0, 64 in the arm (`has-count.py`); the dock, the menus' plates, the grasp and the Sheet hold most. On color's page taking all 66 out saved 17 to 30 % of style time and taking the 22 broadest saved nothing sure (value.js's figures, INBOUND-SPEED.md). Which family carries it is not known. The arm has one that ends in a bare tag, `.dock-run:has(~ .glass-lens[data-slides]) ... svg` (`dock/styles/run.css`); it was not measured and not changed.

## The order

1. **Dialog and the side Sheet.** The largest movement in glass, on every app, and wholly known in advance.
2. **The press springs**: the most frequent, and small.
3. **The run after a let-go**: the detent Sheet, SortableList, and 11.5.0's tabs if the lens does not reach it first.
4. **PagerDots.**
5. **The Slider's reading each frame while it floats and stands still.** (The specular writer was here; no part of glass runs it.)
6. **The canvases in a worker**, as a study.

A native scroller with snap points in place of a drag would suit the detent Sheet and nothing else here; its body and its plate would have to become one scroller, which is a design question first.
