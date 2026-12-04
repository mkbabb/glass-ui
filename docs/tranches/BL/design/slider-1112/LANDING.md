# Slider lane (B25): landing (round 4)

Every patch is in `patches/`, one per row per head, with source and tests only. Each applies with `git apply` from the repo root, and its first lines name its head. The readings behind each state are in ROOT.md. Round 4 re-cuts 149, 219 and M-15 for 11.2.0 over the head where 152, 148 and 150 have landed, and rewrites the 11.1.x cuts of 149 and 219. The other files are round 3's, unchanged. Round 3's files are in `record/r3-patches/`, round 2's in `record/r2-patches/`.

The heads, git log read at 02:00 on 2026-12-04:
- **release/11.2.0 at `1520836d4`**, pushed: `88bb811f3` (rc.3, 11.1.4 merged forward, the ports lane's fourteen 11.2.0 rows, the demo's dependency-scan fix), then the spring arrival clock (`2f2050b53`), the pressed trigger's squish (`64ba4a8df`), and this lane's **152** (`57a912a60`), **148** (`bab9d9678`) and **150** (`1520836d4`), one commit each.
- **release/11.1.2 at `7d760cd54`** (11.1.4), unchanged.

`record/r4/landing-check.txt` holds every order below, applied in sequence with `git apply --cached` on a scratch index seeded from each head's archive commit, each patch tried alone, and the stacks with the other lanes' patches as they stand (none changed since 00:39). `tools/r4/landing.sh` reruns it. Both lane trees were left clean.

## Orders

**11.2.0 (the next candidate), on release/11.2.0 at `1520836d4`**, in this order:
1. `149-touch-intent.1120.patch`
2. `219-no-carriers-disabled-press.1120.patch`
3. `M-15-touch-target.1120.patch`

All three apply in that order, and the result is the tree the units and cells read (`trees/r4-20` `rows4`). 149 applies alone. 219 needs 149 (its hold line). M-15 applies alone and over 149 without 219, but **lands over 149**: without 149 a 44 px box with `touch-action: none` widens the strip that refuses a vertical scroll over each slider from 24 to 44 px, and 149's `pan-y` lets that scroll through.

152, 148 and 150 are landed. Their `.1120` files stay in `patches/` as they landed: each reverses clean on `1520836d4`, in reverse order.

**The next 11.1.x patch, on release/11.1.2 at `7d760cd54`, bare:** `149`, `152`, `148`, `150`, `219`, each `.1112.patch`. All five apply in that order, and the result is the read tree (`trees/r2-12` `rows4`). Each applies alone except 219, which needs 149 (its hold line) and 150 (its release rule).

**The next 11.1.x patch, after ports' 11.1.x order** (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a; ports' twelve files as they stand give the tree the over-ports units read). Ports' 52a shares hunks with 152 and 150, so those two have their own cut:
1. `149-touch-intent.1112.patch`
2. `152-cross-axis-floor-and-chip.1112-over-ports.patch`
3. `148-thumb-first-frame.1112.patch`
4. `150-held-fill-shape.1112-over-ports.patch`
5. `219-no-carriers-disabled-press.1112.patch`

All five apply in that order, and the result is the tree the over-ports units read (`rows4p`): 1075 passed, and the same 30 failures as ports' order alone; `slider.stream.test.ts` passes all six cases in 8 of 8 runs.

**Over ports' 146 11.1.x cut, no order is given.** Ports keep 146 for 11.2.0, where it is landed under these cuts. Round 3's line saying the over-ports 152 applies there with `git apply -3` did not hold: it fails at `Slider.vue:518`, and its `-3` needs a blob that is not in the release history (the critic's round-3 owed item 3). No cut over 146 is built.

**If 11.1.x cuts land on release/11.1.2 and merge forward into release/11.2.0:**
- 152, 148 and 150 are on release/11.2.0 already, from the `.1120` cuts. A forward merge of their `.1112` commits takes release/11.2.0's side of each conflicting hunk.
- For `slider/Slider.vue`, `slider/styles.css`, `glass/liquid-fill.css`, `glass/grasp.css`, `glass/glass-chip.css` and the slider tests, take each file as the 11.2.0 cuts leave it. With 52a and 146 on release/11.2.0, those files differ between the lines only where the 11.2.0 cuts already resolve them.
- rc.3's tint tween (`--liquid-fill-paint`) keeps its leg in 150's held rule, in 219's release rule and in `liquid-fill.css`'s transition. 11.1.x has no tint, so its cuts carry none. A merge that takes 11.1.x's side would drop the tint.

**Beside the other lanes' pending patches** (both orders each, on both lines):
- **sheet-rows' `cure.patch`** and its `rows/mb-08.patch` (each on its own; `cure.patch` already holds MB-08) and 149 all edit the comment above `INTERACTIVE` in `sheet/detents/use.ts`. Whichever lands second fails plain `git apply` and applies clean with `git apply -3`, in both orders. 149's preimage there is the head's own blob.
- **sheet-rows' `cure.patch`, then surfaces' r167 and r203 over-sheet-rows cuts, then the three 11.2.0 cuts**, and the three first: the same `-3` on that one comment, nothing else.
- **surfaces' bare `r167.patch` and `r203.patch`** (`sheet/detents/use.ts`): no conflict.
- **phone-register's `cure.patch`** (`tokens/sizing.css`): no conflict on either line.

## Rows

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 149 | `149-touch-intent.1112.patch`, `.1120.patch` | **in review** (a fix), for 11.1.x and 11.2.0. Round 4 cures round 3's blocking item: the held touch or pen press has its default prevented again, as reka prevents it on the heads. A tap now sends the heads' events in both engines (Chromium `click` alone; WebKit no mouse events and no `click`), where round 3's cures added `mousedown` and `mouseup` in both and `click` in WebKit, on both lines. In WebKit the tapped slider is no longer `:hover` and its fill stays at 88 % (round 3's cures: `:hover` at 100 % through 2.16 s). Its unit case fails on round 3's cure and passes here. `swipe`, `tap`, `vjs` and the rest of round 3's Chromium cells read the same on round 4's cures; `tap` and `vjs` in WebKit too. With `loupe` set, on touch the hold, the veil and the lens open when the slide starts, not at the press: a resting finger shows none of them until it slides (`holdtwo`) | 146 (on 11.2.0, landed) in `Slider.vue`, by its press handler. sheet-rows' comment hunk (`-3`). Under 219 and M-15 |
| 152 | `152-cross-axis-floor-and-chip.1112.patch`, `.1112-over-ports.patch`; `.1120.patch` landed | **landed** on release/11.2.0 (`57a912a60`); **ready to land** for 11.1.x (a fix). Round 3's files | 52a: `glass-chip.css` and its test's count (the over-ports cut) |
| 148 | `148-thumb-first-frame.1112.patch`; `.1120.patch` landed | **landed** on release/11.2.0 (`bab9d9678`); **ready to land** for 11.1.x (a fix). Round 2's file | Applies alone on 11.1.x, bare and over ports |
| 150 | `150-held-fill-shape.1112.patch`, `.1112-over-ports.patch`; `.1120.patch` landed | **landed** on release/11.2.0 (`1520836d4`); **ready to land** for 11.1.x (a fix). Round 3's files. The stale "OR TRANSFORM" comment line it leaves is fixed in 219's cut | 52a's release rule (the over-ports cut). value.js's smoke fence (SITES) |
| 219 | `219-no-carriers-disabled-press.1112.patch`, `.1120.patch` | **in review** (a fix), for 11.1.x and 11.2.0; lands after 149 (its hold line). Round 4 adds two things on both lines: the slider's two hover rules (the fill's approach strength and the spectrum's thumb ring) sit under `@media (hover: hover)`, so a tap no longer leaves the fill at full strength (Chromium: 88 % after a tap on round 4's cures, 100 % on the heads and round 3's cures), with a new unit file that fails on the heads; and the state-leg comment drops "OR TRANSFORM" (the critic's owed item 2, placed here since 150's file is landed) | Over 149 and 150 (and 152 on 11.2.0). On 11.2.0, the tint's channel in `liquid-fill.css`. The dock stays the grasp register's one consumer (`grasp.css`) |
| M-15 | `M-15-touch-target.1120.patch` | **in review**, for 11.2.0 as a **new default**. Re-cut over `1520836d4`; its source and tests are round 2's. Not for 11.x | Over 149 (its `pan-y`) and the landed 152 (the short-axis floor), and 146's `data-range` |

**M-15 against its letter.** Atlas asked that each end of a range take a 44 px target. With the outward shape, an end's own target is as tall as the box (44 px) but 44 px along only at the end of its travel. Between the thumbs a press is the track's, which takes the nearer end and sets it at the press point. The critic's other shape, splitting the overlap at the midpoint, needs the run's length in CSS, which only a size container (a sizing change for sites) or a measurement gives. SITES tells atlas how the close ends behave and asks for its read.

## CHANGELOG lines

**For the section the next 11.2.0 candidate opens** (M-15; rc.3's section was tagged and published, so the line is not in the patch):
- **A slider meets the 44 px touch target.** On a coarse pointer a slider's box is 44 px on its short axis (`--slider-touch-target`, was 24 px). Each end of a range is a target as tall as the box, reaching out from its thumb toward its own end of the track, and a press between the two ends takes the nearer one, so a finger takes the end it lands on, even where the two sit close. Nothing paints there, and a slider adds no width to its page.

**For the fixes** (11.1.x's patch and 11.2.0's fixes; the landed three have no CHANGELOG line yet):
- **A touch on a slider waits for its direction.** A swipe up or down that lands on a slider scrolls the page and leaves the value alone. A slide starts once the finger moves along the track; a thumb keeps the point it was taken by and glides to the finger on the fast clock. A tap sets the value once and commits it once, in Safari as well. A second finger that lands on a held slider makes the touch the page's, and a slide under way keeps its own finger. With `loupe` set, the loupe opens when a touch slide starts. A mouse press, and a press a page dispatches from script, are unchanged.
- **A slider keeps your width on a phone.** The touch floor sets a slider's height (its width when vertical) and leaves its length to you, so a `min-w-*` holds.
- **A selected chip keeps its size.** It no longer grows or pops on a pick; its fill and border show the selection, and a full-width chip no longer grows past its box.
- **A slider's thumb is in place on its first frame,** at 0 and 100 as well as between.
- **A held slider's fill keeps its shape.** It no longer stretches, squashes or swings past the thumb, so its end stays at the thumb.
- **A press on a disabled slider changes nothing,** and a held fill no longer frosts and thins under the finger.
- **A tap no longer leaves a slider looking pointed at.** On a screen that does not hover, the fill keeps its rest strength after a tap, and the spectrum's thumb takes no hover ring.

## For the release seat and the orchestrator

- **The held scrubber after 150 and 219, on both lines** (the critic's `engage` reading, restated from round 2's line). A default scrubber held by touch shows the hand only by its value moving: on 11.2.0 the tint moves only when the value leaves its bound, the loupe opens only with `loupe` set (and on touch only once the slide starts), and the hold sets `data-held`, which paints only the cursor. At rest, under a still finger and held mid-slide, both cures read the same fill. The heads' press sign was the ink shed and the 1.02 × 0.94 squash; 150 has removed the squash on 11.2.0, and 219 removes the ink shed. The breath-of-life and liquid-weight laws read on it. The slider's weight under the hand is the expanded view (11.4.0); until then the choice is the orchestrator's: land 219 as the brief orders, or keep a press sign that does not move the fill's end (an ink step on its own clock, say).
- **`DESIGN.md:109`, "Sliders squish",** no longer holds on release/11.2.0 since 150 landed.
- **The glide's travel term** (149): the critic took it as named, with the two readings in ROOT.
- **The track press's jump** (67 px in one frame on the heads, 58 px on the cures) is reka's track rule and predates this lane (the critic's note).
- **Ports' letter and this lane's must agree.** Ports' SITES (line 22) says "A selectable chip's pop, a cartoon cast's travel and a slider fill's settle after you let go used to dip back first ... They now ride the panel spring". With 152 and 150 landed on release/11.2.0, the chip no longer pops and the fill no longer settles: neither moves. That line keeps the cartoon cast only, and the CHANGELOG's 52a line likewise.
- **Ports' LANDING, 146's row,** still says "No slider lane patch exists". The patches are here, and three are landed over 146.
- **Row 210's forced-colours half (CSP15) has no owner.** Ports' 146 takes the press half and routes this half to "row 210's lane"; the 07:34 ruling routes row 210 to ports.
- **The hover after a tap on a screen that also hovers** (11.2.1): 219's guard reads `(hover: hover)`, so a touch screen whose main pointer is a mouse or trackpad still shows the hover strength after a finger's tap. No cell here reads such a device. The cure would key the rule to the last pointer's type.

## Routed, with the reason

| row or read | where | reason |
| --- | --- | --- |
| 210's forced-colours half (CSP15) | the orchestrator, to give it an owner | above |
| 210's press half on 11.1.x | the release seat, with ports | Ports' 11.1.x order has no 146, so on 11.1.x a tap still leaves the thumb's ring (both engines; round 4's Chromium `tapfocus` on the 11.1.2 head and cures alike). On 11.2.0 with 146 it does not. |
| The hover after a tap on a screen that also hovers | 11.2.1 | above |
| 188 | design, with O-339a's fill (F-12, 11.4.0) | The empty track is 1.01:1 on the light warm ground. 3:1 needs about 47 % foreground ink, which paints the empty side darker than the light gold fill (`record/track-ink.txt`). The fill and the track move together, so it is design's call, and it leaves 11.1.x and 11.2.0. |
| 169 | the GPU lane | There is no GPU lane in this seat. The veil mounts only with `loupe`, and the fill's carriers are gone with 219. The 4x frame budget with `loupe` on is unread. |
| `useDragVelocity`'s header comment | a later cleanup | It still describes the fill's stretch. After 150 no `src` rule reads its `--atom-drag-v`. The composable is public, so it stays. |
| value.js's two touch locks and its smoke fence | value.js, in SITES | Read at value.js `b447e4304`: the delegated install (`demo/shared/touch-intent/controls.ts`, `TOUCH_INTENT_CONTROLS`, with its rule in `controls.css`) and the channel sliders' (`attachTouchIntent` in `useSliderTouchIntent.ts`) both stand; both go in the bump that takes 149. `e2e/smoke/a11y-select-title.spec.ts:536-542` asserts `--slider-range-origin`, which 150 removed, so it goes red with 11.2.0. |
| The bundle ratchet | the release seat | Not measured here (`npm pack` was not run). 149 adds the intent gate and the glide, and 219 removes the carriers' code. |

## Closed, with no patch

| row | reason |
| --- | --- |
| 208 | A tap puts the thumb's centre 0.27 px from the press point in both engines, on both heads (and on round 2's builds in Chromium). A mouse press holds within half a value step. An earlier change took the grab at the press. |
| 151 | One height for the track, fill and thumb, the thumb on the track's line, every radius H/2 and the cap 0.25 px behind the thumb, at 0, 50 and 100 for each size on both heads. It landed in 11.0.2. |
| 172 | The veil's transitions are on `--duration-fast`, `--duration-normal` and `--duration-instant` on both heads. The one literal on the slider's side (0.21 s) goes with 219. |
| 204 | The loupe opens whole (lens 120 × 52, opacity 1, scale 1, clone and fill laid out) in both engines, in light and dark, on both heads and both cures. |

## Machine and process

Round 4 (claude-opus-5-5, 2026-12-04 from 02:00, times by this Mac's clock):
- Every build, unit run, typecheck and browser run went through `guarded`, one heavy run at a time from this seat: each took a seat lock (`lockf` on `record/r4/.seat.lock`) inside the guard, so the queued WebKit run could not start beside another. vitest ran with `--maxWorkers=2`. Each browser run launched one headless browser with a new context per cell, every context and the browser closed in a `finally`, and the page server stopped on exit. The typechecks and the branch, cut and landing scripts ran `--light`.
- Runs: the branch, cut and landing scripts (02:04 to 02:05); four builds (02:07, about 2 s each) and `c12` (02:14); the Chromium cells (02:08 to 02:13, and `c12` at 02:14); the units in five phases (02:15 to 02:19); both typechecks (02:19).
- WebKit: queued under `guarded --exclusive webkit --timeout 25` at 02:08, behind another session's WebKit run that held the lock from 01:41 and other waiters. It took the lock at 02:34 and ran to 02:35, exit 0 (`record/r4/w-4.log`).
- Nothing was refused by the guard. The zone read 8,940 elements at 02:00 and 8,662 at 02:34; free disk was 185 to 188 GB.
- Claude Code's safety check refused the removal of the lane's superseded trees at 02:22 (ROOT, "Trees"); it was not tried again, and each has a "NOT deleted" line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Round 4's five builds (`trees/r4-dist/h20`, `c20`, `f20`, `c12`, `f12`, 3.2 MB each) were to go once the WebKit cells were read at 02:35; after that refusal they were not tried, and each has a "NOT deleted" line too.
- The register lint (`driver/register-lint.pattern`) over ROOT.md, LANDING.md, SITES.md, `tools/r4/` and the five re-cut patches finds one line: a line M-15's patch removes from the head's `coarse-target.test.ts`. The added lines carry no internal ids.
- Apart from those log lines, nothing outside `slider-1112/` was written. Nothing was staged or committed in the main checkout, on any branch or in a release checkout; the per-row commits are in the lane's own tree roots. The release checkouts were read with `git -C`, `git log`, `git show` and `git archive` only; the consumers with `git -C`, `git show`, `git grep` and `git log` (value.js's `origin/master` was fetched once and did not move).

Round 3 ran from 00:13 to 00:53 on 2026-12-04, and round 2 from 13:22 to 14:06 on 2026-12-03 and from 23:05 after the zone reboot; their runs, waits and refusals are in `record/r3/`, `record/r2/` and ROOT's sections for those rounds.
