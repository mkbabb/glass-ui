# Slider lane (B25): landing (round 1)

Every patch is in `patches/`, one per row per head, with source and tests only (M-15 adds its CHANGELOG line). Each applies with `git apply` from the repo root. The first lines of each file name its head.

The heads read are:
- release/11.1.2 at `7d760cd54` (11.1.4);
- release/11.2.0 at `d515ec44b` (11.2.0-rc.3), with `design/repin-leave/landing.patch` applied.

The readings behind each state are in ROOT.md. `record/landing-check.txt` holds every order below, applied in sequence with `git apply --cached` on a scratch index from each head, so no tree was touched. It also holds each patch tried alone. `tools/patches.sh` and `tools/same-tree.sh` rerun the checks.

## Orders

**11.2.0 (rc.4 or later), on release/11.2.0.** Ports' 11.2.0 order goes first (44, 45 rc.3 cut, 47, 48, 51, 52a, 52b, 53, 54, 60, 61, 62, 64a, 146 M-12 cut), then:
- `149-touch-intent.1120.patch`
- `152-cross-axis-floor-and-chip.1120.patch`
- `148-thumb-first-frame.1120.patch`
- `150-held-fill-shape.1120.patch`
- `219-no-carriers-disabled-press.1120.patch`
- `M-15-touch-target.1120.patch`

All six apply in that order over ports' patches as they stand now. The result is the tree the units and both engines read, except for ports' 52b, which ports revised at 08:21 in four files of its own.

Without ports, 149, 152, 150, 219 and M-15 do not apply on rc.3. 149, 152 and 148 each apply alone over ports. 150, 219 and M-15 need the rows before them.

**The next 11.1.x patch, on release/11.1.2, bare:**
- `149-touch-intent.1112.patch`
- `152-cross-axis-floor-and-chip.1112.patch`
- `148-thumb-first-frame.1112.patch`
- `150-held-fill-shape.1112.patch`
- `219-no-carriers-disabled-press.1112.patch`

All five apply in that order on `7d760cd54`, and the result is the read tree. Each applies alone except 219, which needs 149 (its hold line) and 150 (its release rule).

**The next 11.1.x patch, after ports' 11.1.x order** (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a). Ports' 52a shares hunks with 152 and 150, so those two have their own cut:
- `149-touch-intent.1112.patch`
- `152-cross-axis-floor-and-chip.1112-over-ports.patch`
- `148-thumb-first-frame.1112.patch`
- `150-held-fill-shape.1112-over-ports.patch`
- `219-no-carriers-disabled-press.1112.patch`

All five apply in that order. The result is the tree the over-ports units read (`b12` `cure12p`).

**If the release seat also takes ports' 146 11.1.x cut onto 11.1.x:** 149, 152 and 219 do not apply over it, because 146 edits the same `Slider.vue` lines. That cut is not built. The 11.2.0 cuts show the resolved hunks. 146's `onPointerDown` and `data-range` sit beside 149's listeners and 152's root attribute, and its press-ring block sits two lines under 219's hold line.

**If the 11.1.x fixes merge forward into release/11.2.0:**
- For `slider/Slider.vue`, `slider/styles.css`, `glass/liquid-fill.css`, `glass/grasp.css`, `glass/glass-chip.css` and the slider tests, take each file as the 11.2.0 cuts leave it.
- rc.3's tint tween (`--liquid-fill-paint`) keeps its leg in 150's held rule, in 219's release rule and in `liquid-fill.css`'s transition. 11.1.x has no tint, so its cuts carry none, and a merge that takes 11.1.x's side would drop the tint.

## Rows

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 149 | `149-touch-intent.1112.patch`, `.1120.patch` | ready to land (a fix), for 11.1.x and 11.2.0. In Chromium on both heads a vertical swipe moves the value and the page stays put, and on both cures the page scrolls and the value is kept. In WebKit a tap on either head never commits, and on both cures it commits once. | 146 (11.2.0) in `Slider.vue`, by its press handler. Under 219, M-15 and design's expanded view. |
| 152 | `152-cross-axis-floor-and-chip.1112.patch`; `.1112-over-ports.patch` and `.1120.patch` over 52a | ready to land (a fix), for 11.1.x and 11.2.0: both engines, both heads | 52a: `glass-chip.css` (the pop it moves to the panel clock, which this row removes) and its test's count. 146 in `Slider.vue` (the root's attributes). Under M-15. |
| 148 | `148-thumb-first-frame.1112.patch`, `.1120.patch` | ready to land (a fix), for 11.1.x and 11.2.0. In Chromium the thumb moves after its first frame on both heads and does not on both cures. WebKit reads clean on all four. | Applies alone on every head. |
| 150 | `150-held-fill-shape.1112.patch`; `.1112-over-ports.patch` and `.1120.patch` over 52a | ready to land (a fix), for 11.1.x and 11.2.0: both engines, both heads | 52a's release rule at `slider/styles.css:320`: 52a puts its `transform` leg on the panel clock, and this row removes the leg. rc.3's tint leg stays on 11.2.0. 146's ring rules sit beside it. Same deletion as `bl/slider/proto` (`87b3d259c`). |
| 219 | `219-no-carriers-disabled-press.1112.patch`, `.1120.patch` | ready to land (a fix), for 11.1.x and 11.2.0: both engines, both heads, and its unit test RED on each head | Over 149 and 150. On 11.2.0, the tint's channel in `liquid-fill.css`. The dock stays the grasp register's one consumer (`grasp.css`), and nothing of the dock changes. |
| M-15 | `M-15-touch-target.1120.patch` | ready to land for 11.2.0 as a **new default**: both engines, 390 and 1440. Not for 11.x. | Over 149 and 152 (the short-axis floor), and over 146's `data-range`. Its CHANGELOG bullet sits under rc.3's intro in the patch. If rc.3's section has closed, it moves to the open 11.2.0 section. |

**Suggested CHANGELOG lines for the fixes** (11.1.x's patch and 11.2.0's fixes):
- **A touch on a slider waits for its direction.** A swipe up or down that lands on a slider scrolls the page and leaves the value alone. A slide starts once the finger moves along the track, from where it landed. A tap sets the value once and commits it once, in Safari as well. A mouse press is unchanged.
- **A slider keeps your width on a phone.** The touch floor sets a slider's height (its width when vertical) and leaves its length to you, so a `min-w-*` holds.
- **A selected chip keeps its size.** Its fill and border show the selection, and a full-width chip no longer grows past its box.
- **A slider's thumb is in place on its first frame,** at 0 and 100 as well as between.
- **A held slider's fill keeps its shape.** It no longer stretches and squashes under the finger, so its end stays at the thumb.
- **A press on a disabled slider changes nothing,** and a held fill no longer frosts and thins under the finger.

## Routed, with the reason

| row or read | where | reason |
| --- | --- | --- |
| 210's forced-colours half (CSP15) | the orchestrator, to give it an owner | Ports' 146 takes the press half and routes this half to "row 210's lane". The 07:34 ruling routes row 210 to ports, so no lane holds it. |
| 210's press half on 11.1.x | the release seat, with ports | Ports' 11.1.x order has no 146, so on 11.1.x a tap still leaves the thumb's ring (both engines). On 11.2.0 with 146 it does not. |
| 188 | design, with O-339a's fill | The empty track is 1.01:1 on the light warm ground. 3:1 needs about 47 % foreground ink, which paints the empty side darker than the light gold fill (`record/track-ink.txt`). The fill and the track move together, so it is design's call. |
| 169 | the GPU lane | There is no GPU lane in this seat. The veil mounts only with `loupe`, and the fill's carriers are gone with 219. The 4x frame budget with `loupe` on is unread. |
| `DESIGN.md:109`, "Sliders squish" | design, or the release seat | After 150 the fill does not squash, so the line no longer holds. The slider's weight under the hand is `design/slider/`'s expanded view. |
| `useDragVelocity`'s header comment | a later cleanup | It still describes the fill's stretch. After 150 no `src` rule reads its `--atom-drag-v`. The composable is public, so it stays. |
| `slider.range-end-ring.test.ts(54,28)` TS2347 | ports | It is in 146's test, and it reads on ports' 11.2.0 head without this lane. |
| Ports' LANDING, 146's row | ports | It says "No slider lane patch exists (`design/slider-1112/` was never made)". The patches are here now, and they stack over 146 as above. |
| The bundle ratchet | the release seat | Not measured here (`npm pack` was not run). 149 adds the intent gate and 219 removes the carriers' code. |

## Closed, with no patch

| row | reason |
| --- | --- |
| 208 | A tap puts the thumb's centre 0.27 px from the press point in both engines, on both heads. A mouse press holds within half a value step. An earlier change took the grab at the press. |
| 151 | One height for the track, fill and thumb, the thumb on the track's line, every radius H/2 and the cap 0.25 px behind the thumb, at 0, 50 and 100 for each size on both heads. It landed in 11.0.2. |
| 172 | The veil's transitions are on `--duration-fast`, `--duration-normal` and `--duration-instant` on both heads. The one literal on the slider's side (0.21 s) goes with 219. |
| 204 | The loupe opens whole (lens 120 × 52, opacity 1, scale 1, clone and fill laid out) in both engines, in light and dark, on both heads and both cures. |
