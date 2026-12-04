# Slider lane (B25): landing (round 3)

Every patch is in `patches/`, one per row per head, with source and tests only. Each applies with `git apply` from the repo root, and its first lines name its head. The readings behind each state are in ROOT.md. Round 3 rewrote four 11.2.0 cuts (149, 150, 219 and M-15) and four 11.1.x cuts (149, 150, 150 over ports, and 219); 152 and 148 are round 2's files, unchanged. Round 2's files are in `record/r2-patches/`.

The heads, git log read at 00:13 on 2026-12-04 and again at 00:53, unchanged since round 2:
- **release/11.2.0 at `88bb811f3`**, pushed: rc.3, 11.1.4 merged forward (`8a6228b55`), the ports lane's fourteen 11.2.0 rows (`8cf140658` to `8c2edbd54`) and the demo's dependency-scan fix. The 11.2.0 cuts are made on it directly, with nothing under them.
- **release/11.1.2 at `7d760cd54`** (11.1.4).

`record/r3/landing-check.txt` holds every order below, applied in sequence with `git apply --cached` on a scratch index seeded from each head's archive commit. It also holds each patch tried alone, and the stacks with the other lanes' patches as they stood at 00:39. `tools/r3/landing.sh` reruns it. Where a stack needs `git apply -3`, the three-way fallback writes the other lane's new files into the tree's working copy; the first round-3 run left two there (sheet-rows' `detents/travel.ts` and `sheet-travel.test.ts`), which were removed before the units ran. The final run left none.

## Orders

**11.2.0 (the next candidate), on release/11.2.0 at `88bb811f3`**, in this order:
1. `149-touch-intent.1120.patch`
2. `152-cross-axis-floor-and-chip.1120.patch`
3. `148-thumb-first-frame.1120.patch`
4. `150-held-fill-shape.1120.patch`
5. `219-no-carriers-disabled-press.1120.patch`
6. `M-15-touch-target.1120.patch`

All six apply in that order, and the result is the tree the units and cells read (`trees/r2-20` `rows3`). 149, 152 and 148 each apply alone. 150 applies over 152. 219 needs 149, 152 and 150. **M-15 lands over 149 and 152.** Its patch applies over 152 alone, but without 149 a 44 px box with `touch-action: none` widens the strip that refuses a vertical scroll over each slider from 24 to 44 px. 149's `pan-y` lets that scroll through.

**The next 11.1.x patch, on release/11.1.2 at `7d760cd54`, bare:** `149`, `152`, `148`, `150`, `219`, each `.1112.patch`. All five apply in that order, and the result is the read tree (`trees/r2-12` `rows3`). Each applies alone except 219, which needs 149 (its hold line) and 150 (its release rule).

**The next 11.1.x patch, after ports' 11.1.x order** (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a). Ports' 52a shares hunks with 152 and 150, so those two have their own cut:
1. `149-touch-intent.1112.patch`
2. `152-cross-axis-floor-and-chip.1112-over-ports.patch`
3. `148-thumb-first-frame.1112.patch`
4. `150-held-fill-shape.1112-over-ports.patch`
5. `219-no-carriers-disabled-press.1112.patch`

All five apply in that order, and the result is the tree the over-ports units read (`rows3p`). The unit set on it fails the same 30 as ports' order alone (1073 passed), and `slider.stream.test.ts` passes all six cases in 8 of 8 runs.

**If the release seat also takes ports' 146 11.1.x cut onto 11.1.x:** 149 and the over-ports 152 apply over it with `git apply -3`. 150 and 219 do not apply, since 146 edits the same rules in `styles.css`. That cut is not built here: ports keeps 146 for 11.2.0. The 11.2.0 cuts show the resolved hunks.

**If 11.1.x cuts land on release/11.1.2 and merge forward into release/11.2.0:**
- For `slider/Slider.vue`, `slider/styles.css`, `glass/liquid-fill.css`, `glass/grasp.css`, `glass/glass-chip.css` and the slider tests, take each file as the 11.2.0 cuts leave it. With 52a and 146 on release/11.2.0, those files differ between the lines only where the 11.2.0 cuts already resolve them.
- rc.3's tint tween (`--liquid-fill-paint`) keeps its leg in 150's held rule, in 219's release rule and in `liquid-fill.css`'s transition. 11.1.x has no tint, so its cuts carry none. A merge that takes 11.1.x's side would drop the tint.

**Beside the other lanes' pending patches on 11.2.0** (both orders each):
- **sheet-rows' `cure.patch`** and its `rows/mb-08.patch` (each on its own; `cure.patch` already holds MB-08) and 149 all edit the comment above `INTERACTIVE` in `sheet/detents/use.ts`. Whichever lands second fails plain `git apply` and applies clean with `git apply -3`, in both orders. The rest of the six apply as above.
- **sheet-rows' `cure.patch`, then surfaces' r167 and r203 over-sheet-rows cuts, then the six**, and the six first: the same `-3` on that one comment, nothing else.
- **surfaces' bare `r167.patch` and `r203.patch`** (`sheet/detents/use.ts`): no conflict.
- **phone-register's `cure.patch`** (`tokens/sizing.css`): no conflict.

## Rows

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 149 | `149-touch-intent.1112.patch`, `.1120.patch` | **in review** (a fix), for 11.1.x and 11.2.0. Round 3 cures the critic's two blocking items. A second finger that lands while the slider is held, or while it slides, is left to the page: the critic's `twofinger` cell reads nothing emitted and no hold on both round-3 cures (RED on the heads and round 2), and its unit case passes on all three trees. A thumb's slide start glides on the fast clock: the `catchup` cell's largest step is 3.2 px, as on the heads (9.59 on round 2), ending on 63 with one commit. Two costs are read and named for the critic: a 12 px a frame flick steps 16 px against the head's 12.8, and a short slide lifted within the glide commits 51 or 52 against 54 (ROOT, 149) | 146 (on 11.2.0) in `Slider.vue`, by its press handler. sheet-rows' comment hunk (`-3`). Under 219 and M-15 |
| 152 | `152-cross-axis-floor-and-chip.1112.patch`; `.1112-over-ports.patch` and `.1120.patch` over 52a | **ready to land** (a fix), for 11.1.x and 11.2.0. The critic held it in both rounds; its file is round 2's | 52a: `glass-chip.css` (the pop it puts on the panel clock, which this row removes) and its test's count. 146 in `Slider.vue` (the root's attributes). Under 150 and M-15 on 11.2.0 |
| 148 | `148-thumb-first-frame.1112.patch`, `.1120.patch` | **ready to land** (a fix), for 11.1.x and 11.2.0. The critic held it on both lines; its file is round 2's | Applies alone on every head |
| 150 | `150-held-fill-shape.1112.patch`; `.1112-over-ports.patch` and `.1120.patch` over 52a | **ready to land** (a fix), for 11.1.x and 11.2.0. The critic held it. Round 3 changes one comment line (the stylesheet's header) | 52a's release rule in `slider/styles.css`: 52a puts its `transform` leg on the panel clock, and this row removes the leg. rc.3's tint leg stays on 11.2.0. 146's ring rules sit beside it. Over 152 on 11.2.0. value.js's smoke fence (SITES) |
| 219 | `219-no-carriers-disabled-press.1112.patch`, `.1120.patch` | **waits on 149** (a fix), for 11.1.x and 11.2.0. The critic held its own claims; it needs 149's hold line, so it lands when 149 is held. Round 3 adds its Reduce Motion veil reading (RED on both heads, GREEN on round 2's and round 3's cures) and rewrites the hover rule's comment | Over 149 and 150 (and 152 on 11.2.0). On 11.2.0, the tint's channel in `liquid-fill.css`. The dock stays the grasp register's one consumer (`grasp.css`) |
| M-15 | `M-15-touch-target.1120.patch` | **in review**, for 11.2.0 as a **new default**. Round 3 moves its CHANGELOG line out of the patch (below) and names its base; its source and tests are round 2's. Not for 11.x | Over 149 (its `pan-y`) and 152 (the short-axis floor), and 146's `data-range` |

**M-15 against its letter.** Atlas asked that each end of a range take a 44 px target. With the outward shape, an end's own target is as tall as the box (44 px) but 44 px along only at the end of its travel. Between the thumbs a press is the track's, which takes the nearer end and sets it at the press point. The critic's other shape, splitting the overlap at the midpoint, needs the run's length in CSS, which only a size container (a sizing change for sites) or a measurement gives. SITES tells atlas how the close ends behave and asks for its read.

## CHANGELOG lines

**For the section the next 11.2.0 candidate opens** (M-15; rc.3's section was tagged and published, so the line is not in the patch):
- **A slider meets the 44 px touch target.** On a coarse pointer a slider's box is 44 px on its short axis (`--slider-touch-target`, was 24 px). Each end of a range is a target as tall as the box, reaching out from its thumb toward its own end of the track, and a press between the two ends takes the nearer one, so a finger takes the end it lands on, even where the two sit close. Nothing paints there, and a slider adds no width to its page.

**For the fixes** (11.1.x's patch and 11.2.0's fixes):
- **A touch on a slider waits for its direction.** A swipe up or down that lands on a slider scrolls the page and leaves the value alone. A slide starts once the finger moves along the track; a thumb keeps the point it was taken by and glides to the finger on the fast clock. A tap sets the value once and commits it once, in Safari as well. A second finger that lands on a held slider makes the touch the page's, and a slide under way keeps its own finger. A mouse press, and a press a page dispatches from script, are unchanged.
- **A slider keeps your width on a phone.** The touch floor sets a slider's height (its width when vertical) and leaves its length to you, so a `min-w-*` holds.
- **A selected chip keeps its size.** It no longer grows or pops on a pick; its fill and border show the selection, and a full-width chip no longer grows past its box.
- **A slider's thumb is in place on its first frame,** at 0 and 100 as well as between.
- **A held slider's fill keeps its shape.** It no longer stretches, squashes or swings past the thumb, so its end stays at the thumb.
- **A press on a disabled slider changes nothing,** and a held fill no longer frosts and thins under the finger.

## For the release seat and the orchestrator

- **The held scrubber after 150 and 219, on both lines** (the critic's `engage` reading, restated from round 2's line). A default scrubber held by touch shows the hand only by its value moving: on 11.2.0 the tint moves only when the value leaves its bound, the loupe opens only with `loupe` set, and the hold sets `data-held`, which paints only the cursor. At rest, under a still finger and held mid-slide, both cures read the same fill. The heads' press sign was the ink shed and the 1.02 × 0.94 squash, which these rows remove. The breath-of-life and liquid-weight laws read on it. The slider's weight under the hand is the expanded view (11.4.0); until then the choice is the orchestrator's: land both as the brief orders, or keep a press sign that does not move the fill's end (an ink step on its own clock, say) in one of them.
- **`DESIGN.md:109`, "Sliders squish",** no longer holds after 150.
- **The glide's travel term** (149): the critic's read, with the two readings in ROOT. Without it a flick's largest step would match the head's, and a flick lifted within the glide would commit about two values short (estimated, not built).
- **The track press's jump** (67 px in one frame on the heads, 58 px on the cures) is reka's track rule and predates this lane (the critic's note).
- **Ports' letter and this lane's must agree.** Ports' SITES (line 22) says "A selectable chip's pop, a cartoon cast's travel and a slider fill's settle after you let go used to dip back first ... They now ride the panel spring". With 152 and 150 in the same release, the chip no longer pops and the fill no longer settles: neither moves. When both ride 11.2.0, that line keeps the cartoon cast only, and the CHANGELOG's 52a line likewise.
- **Ports' LANDING, 146's row,** still says "No slider lane patch exists". The patches are here, and they stack over 146 as above.
- **Row 210's forced-colours half (CSP15) has no owner.** Ports' 146 takes the press half and routes this half to "row 210's lane"; the 07:34 ruling routes row 210 to ports.

## Routed, with the reason

| row or read | where | reason |
| --- | --- | --- |
| 210's forced-colours half (CSP15) | the orchestrator, to give it an owner | above |
| 210's press half on 11.1.x | the release seat, with ports | Ports' 11.1.x order has no 146, so on 11.1.x a tap still leaves the thumb's ring (both engines; round 2's 11.1.2 cure in Chromium too). On 11.2.0 with 146 it does not. |
| 188 | design, with O-339a's fill (F-12, 11.4.0) | The empty track is 1.01:1 on the light warm ground. 3:1 needs about 47 % foreground ink, which paints the empty side darker than the light gold fill (`record/track-ink.txt`). The fill and the track move together, so it is design's call, and it leaves 11.1.x and 11.2.0. |
| 169 | the GPU lane | There is no GPU lane in this seat. The veil mounts only with `loupe`, and the fill's carriers are gone with 219. The 4x frame budget with `loupe` on is unread. |
| `useDragVelocity`'s header comment | a later cleanup | It still describes the fill's stretch. After 150 no `src` rule reads its `--atom-drag-v`. The composable is public, so it stays. |
| value.js's two touch locks and its smoke fence | value.js, in SITES | Both installs go in the same bump (the delegated one in `controls.ts` and `controls.css`, the channel sliders' in `useSliderTouchIntent.ts`), and `e2e/smoke/a11y-select-title.spec.ts:536-542` drops its `--slider-range-origin` assertion. |
| The bundle ratchet | the release seat | Not measured here (`npm pack` was not run). 149 adds the intent gate and the glide, and 219 removes the carriers' code. |

## Closed, with no patch

| row | reason |
| --- | --- |
| 208 | A tap puts the thumb's centre 0.27 px from the press point in both engines, on both heads (and on round 2's builds in Chromium). A mouse press holds within half a value step. An earlier change took the grab at the press. |
| 151 | One height for the track, fill and thumb, the thumb on the track's line, every radius H/2 and the cap 0.25 px behind the thumb, at 0, 50 and 100 for each size on both heads. It landed in 11.0.2. |
| 172 | The veil's transitions are on `--duration-fast`, `--duration-normal` and `--duration-instant` on both heads. The one literal on the slider's side (0.21 s) goes with 219. |
| 204 | The loupe opens whole (lens 120 × 52, opacity 1, scale 1, clone and fill laid out) in both engines, in light and dark, on both heads and both cures. |

## Machine and process

Round 3 (claude-opus-5-5, 2026-12-04 from 00:13, times by this Mac's clock):
- Every build, unit run, typecheck and browser run went through `guarded`, one heavy run at a time from this seat. vitest ran with `--maxWorkers=2`. Each browser run launched one headless browser with a new context per cell, every context and the browser closed in a `finally`, and the page server stopped on exit. The typechecks and the branch and patch scripts ran `--light`.
- Runs: `touch-intent.test.ts` four times while the cure was being built (00:26 to 00:29: `record/r3/units-1120-dev1.txt` to `dev3.txt`, and `units-1120-holdbite.txt` with the hold's arm line as round 2 had it); the first full round-3 unit run, on the eased glide (00:34 to 00:37; its sum is `units-dev-smoothstep.log`, and its per-file readings were overwritten by the final run's, under the same names); the final units (00:39 to 00:42); both typechecks (00:43); the two demo builds (00:42 to 00:45); the Chromium cells (00:45 to 00:48) and the `twoslide` re-run (00:49). The WebKit run was queued under `--exclusive webkit` at 00:45 behind another lane's WebKit run, took the lock at 00:52 and wrote at 00:53.
- Nothing was refused by the guard. The zone read 3,404 elements (00:50), and free disk was 197 GB.
- The permission check refused one `mv` (the first unit run's files into a subfolder). It was not retried; the sum was copied aside instead.
- The first landing check's `git apply -3` fallback left sheet-rows' two new files in `trees/r2-20`'s working copy, so the first round-3 unit run refused to start on an unclean tree. The two files were removed, and the run was started again.
- Trees: the per-row branches are in `trees/r2-20` and `trees/r2-12`, which stay as the lane's trees for its critic. Round 2's "NOT deleted" trees were not tried again. Round 3's two demo builds (`trees/r3-dist/c3-20` and `c3-12`, 3.2 MB each) were to go once the cells were read; the permission check refused `rm -rf` at 00:53, so each has a "NOT deleted" line in `~/.dev-logs/disk-reclaim/DELETED.tsv` and is left for the owner (ROOT, "Trees").
- Apart from those log lines, nothing outside `slider-1112/` was written. Nothing was staged or committed in the main checkout, on any branch or in a release checkout; the per-row commits are in the lane's own tree roots. The release checkout was read with `git -C`, `git log` and `git rev-parse` only.

Round 2 ran from 13:22 to 14:06 on 2026-12-03 and from 23:05 after the zone reboot; its runs, waits and refusals are in `record/r2/` and ROOT's round-2 sections.
