# Slider lane (B25): landing (round 6)

Every patch is in `patches/`, one per row per head, with source and tests only. Each applies with `git apply` from the repo root, and its first lines name its head. The readings behind each state are in ROOT.md. Round 6 cuts 149, 219 and M-15 for 11.2.0 on the head as it moved at 05:49, and 149 and 219 again for 11.1.x. 219 and M-15 change only in their head, context and index lines; their added and removed lines are round 5's. The two cuts of 149 add and remove the same lines. The other files are round 5's, unchanged. Round 5's files are in `record/r5-patches/`, round 4's in `record/r4-patches/`, round 3's in `record/r3-patches/`, round 2's in `record/r2-patches/`.

The heads, git log read at 06:04 on 2026-12-04, with `git ls-remote` agreeing:
- **release/11.2.0 at `f9115f69a`**, pushed. Over `b3939cbb8` (round 5's head, which holds this lane's **152** `57a912a60`, **148** `bab9d9678` and **150** `1520836d4`) it adds the Blob, fourier-field and canvas-reveal lanes' five commits: a satellite's split (`ac59cf4db`), a canvas's first frame waiting for its reveal (`c0583ccaf`), the field's clock (`6fc76cd5b`), a fresh Blob config (`c6a73a157`) and the satellite count mid-split (`f9115f69a`). None touches a file of this lane's cuts.
- **release/11.1.2 at `7d760cd54`** (11.1.4), unchanged.
- **Read again at 06:24:** release/11.2.0 had moved to **`49cc730ea`**, one commit over `f9115f69a` (the scroll ring keeps up with the page), which touches `scroll-progress-rim` and `tests/styles/typed-track-seam.test.ts` only. The three `.1120` cuts apply plain on it in the order below (checked on an archive of `49cc730ea`). The trees, units and cells are on `f9115f69a`.

`record/r6/landing-check.txt` holds every order below, applied in sequence with `git apply --cached` on a scratch index seeded from each head's archive commit, each patch tried alone, and the stacks with the other lanes' patches as they stood at 06:24. `tools/r6/landing.sh` reruns it. Both lane trees were left clean.

| patch | bytes | sha256 (first 8) |
| --- | --- | --- |
| `149-touch-intent.1120.patch` | 60,365 | `9eaebf1b` |
| `149-touch-intent.1112.patch` | 60,103 | `649e7014` |
| `219-no-carriers-disabled-press.1120.patch` | 32,081 | `34714940` |
| `219-no-carriers-disabled-press.1112.patch` | 31,366 | `25502cf6` |
| `M-15-touch-target.1120.patch` | 13,755 | `d7409b96` |

## Orders

**11.2.0 (the next candidate), on release/11.2.0 at `f9115f69a`** (or `49cc730ea`), in this order:
1. `149-touch-intent.1120.patch`
2. `219-no-carriers-disabled-press.1120.patch`
3. `M-15-touch-target.1120.patch`

All three apply plain in that order, and the result is the tree the units and cells read (`trees/r6-20` `rows6`). 149 applies alone. 219 needs 149 (its hold line). M-15 applies alone and over 149 without 219, but **lands over 149**: without 149 a 44 px box with `touch-action: none` widens the strip that refuses a vertical scroll over each slider from 24 to 44 px, and 149's `pan-y` lets that scroll through.

152, 148 and 150 are landed. Their `.1120` files stay in `patches/` as they landed: each reverses clean on `f9115f69a`, in reverse order.

**The next 11.1.x patch, on release/11.1.2 at `7d760cd54`, bare:** `149`, `152`, `148`, `150`, `219`, each `.1112.patch`. All five apply in that order, and the result is the read tree (`trees/r2-12` `rows6`). Each applies alone except 219, which needs 149 (its hold line) and 150 (its `styles.css` hunk sits on 150's lines; 219 over 149 alone does not apply).

**The next 11.1.x patch, after ports' 11.1.x order** (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a; ports' twelve files as they stand give the tree the over-ports units read). Ports' 52a shares hunks with 152 and 150, so those two have their own cut:
1. `149-touch-intent.1112.patch`
2. `152-cross-axis-floor-and-chip.1112-over-ports.patch`
3. `148-thumb-first-frame.1112.patch`
4. `150-held-fill-shape.1112-over-ports.patch`
5. `219-no-carriers-disabled-press.1112.patch`

All five apply in that order, and the result is the tree the over-ports units read (`rows6p`): 1089 passed, and the same 30 failures as the heads; `slider.stream.test.ts` passes all six cases in 8 of 8 runs.

**Over ports' 146 11.1.x cut, no order is given.** Ports keep 146 for 11.2.0, where it is landed under these cuts. No cut over 146's 11.1.x file is built (round 4's reason stands: the over-ports 152 fails at `Slider.vue:518` there, and its `-3` needs a blob outside the release history).

**If 11.1.x cuts land on release/11.1.2 and merge forward into release/11.2.0:**
- 152, 148 and 150 are on release/11.2.0 already, from the `.1120` cuts. A forward merge of their `.1112` commits takes release/11.2.0's side of each conflicting hunk.
- For `slider/Slider.vue`, `slider/styles.css`, `glass/liquid-fill.css`, `glass/grasp.css`, `glass/glass-chip.css` and the slider tests, take each file as the 11.2.0 cuts leave it. With 52a and 146 on release/11.2.0, those files differ between the lines only where the 11.2.0 cuts already resolve them. `useDockHold.ts`, `useDragVelocity.ts` and their tests are the same in both 149 cuts.
- rc.3's tint tween (`--liquid-fill-paint`) keeps its leg in 150's held rule, in 219's release rule and in `liquid-fill.css`'s transition. 11.1.x has no tint, so its cuts carry none. A merge that takes 11.1.x's side would drop the tint.

**Beside the other lanes' pending patches** (both orders each; `record/r6/landing-check.txt`):
- **sheet-rows' `cure.patch` and `rows/mb-08.patch`** (12-04 04:24, MB-08 over the head), and **`rows/mb-08.over-r203.patch`** after surfaces' `r203.patch`: each meets 149 on the comment above `INTERACTIVE` in `sheet/detents/use.ts`. Whichever lands second fails plain `git apply` and applies clean with `git apply -3`, in both orders, with no conflict left in the index. 149's preimage there is the head's own blob. Their `rows/r203.over-mb-08.patch` applies plain after `mb-08.patch`, before or after the three.
- **surfaces' `r167.patch`, `r203.patch` and `lf2.patch`** (12-04 04:06): no conflict, in either order. Their whole order (85, 67, 65, 71, 68, 203, 167, 218, 86) applies before or after the three cuts with no conflict. `lf2.patch` also applies beside the five 11.1.x cuts.
- **dock-rail's `cure.patch`** (12-04 06:17): no conflict, in either order; it shares no file with the three. It edits `GlassDock.vue`, which round 6's dock-rest witness mounts: over both, the slider folder, `tests/composables/dom` and the dock's tests read 67 of 67, as over the three alone (ROOT, "Shared hunks").
- **phone-register's `cure.patch`**: landed on release/11.2.0 (`a40a378e9`, `11c92fbc3`), so it no longer applies there. On 11.1.x it applies beside the five in both orders.

## Rows

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 149 | `149-touch-intent.1112.patch`, `.1120.patch` | **in review** (a fix), for 11.1.x and 11.2.0. Round 6 cures the round-5 critic's blocking item and its should-fix item. **A tap inside an element that takes the pointer at the press** (keyframes.js's two scrubs) ends cleanly: where no target holds the pointer once reka has the tap's copy, the tap commits if its value moved and then lets go, at the release (the critic's candidate, as it stands). Chromium `kf`: one `grab` and one `release` per gesture and the thumb back on the model, on round 6's cures as on the heads; round 5's cures keep the grab and leave the thumb at 0.61 while the model runs on. **Two fingers resting on a dock slider** keep the dock open until the last lifts: the posture token stays through the two-finger rest and is given back at the last finger's release or cancel, heard on the window's capture phase (8 lines). Chromium `dock2`: open at 7.5 s and after the lift, as on the heads; round 5's cures fold at 7.5 s. Rounds 4 and 5's cures stand: the held press's default prevented, the dock held under a resting finger, the end of a press left to the page reaching the page, each release scoped to its own pointer. 2 new slider cases, the critics' files (11 of 12; the twelfth is the round-5 critic's not-blocking case 4, failing on its own candidate too), every earlier cell, and WebKit's taps, all as before on both lines; the new cases are RED on round 5's cures (ROOT) | 146 (on 11.2.0, landed) in `Slider.vue`, by its press handler. Sheet-rows' comment hunk (`-3`). `useDockHold.ts` (shared with the dock's own controls) and `useDragVelocity.ts` (public): a single pointer reads as before. Under 219 and M-15 |
| 152 | `152-cross-axis-floor-and-chip.1112.patch`, `.1112-over-ports.patch`; `.1120.patch` landed | **landed** on release/11.2.0 (`57a912a60`); **ready to land** for 11.1.x (a fix). Round 3's files | 52a: `glass-chip.css` and its test's count (the over-ports cut) |
| 148 | `148-thumb-first-frame.1112.patch`; `.1120.patch` landed | **landed** on release/11.2.0 (`bab9d9678`); **ready to land** for 11.1.x (a fix). Round 2's file | Applies alone on 11.1.x, bare and over ports |
| 150 | `150-held-fill-shape.1112.patch`, `.1112-over-ports.patch`; `.1120.patch` landed | **landed** on release/11.2.0 (`1520836d4`); **ready to land** for 11.1.x (a fix). Round 3's files. The stale "OR TRANSFORM" comment line it leaves is fixed in 219's cut | 52a's release rule (the over-ports cut). value.js's smoke fence (SITES) |
| 219 | `219-no-carriers-disabled-press.1112.patch`, `.1120.patch` | **in review** (a fix), for 11.1.x and 11.2.0; lands after 149 (its hold line). Round 6 re-cuts it over round 6's 149; its code and tests are round 4's (the hover guard and the state-leg comment included). Its hold line rides 149's; the posture token, through a two-finger rest as well, needs no `disabled` gate, since a disabled press is passed through before any press is held | Over 149 and 150 (and 152 on 11.2.0). On 11.2.0, the tint's channel in `liquid-fill.css`. The dock stays the grasp register's one consumer (`grasp.css`) |
| M-15 | `M-15-touch-target.1120.patch` | **in review**, for 11.2.0 as a **new default**. Re-cut over `f9115f69a` and round 6's 149; its source and tests are round 2's. Not for 11.x | Over 149 (its `pan-y`) and the landed 152 (the short-axis floor), and 146's `data-range`. Beside the caption floor (`11c92fbc3`) in `sizing.css`, which is on the head |

**M-15 against its letter.** Atlas asked that each end of a range take a 44 px target. With the outward shape, an end's own target is as tall as the box (44 px) but 44 px along only at the end of its travel. Between the thumbs a press is the track's, which takes the nearer end and sets it at the press point. The critic's other shape, splitting the overlap at the midpoint, needs the run's length in CSS, which only a size container (a sizing change for sites) or a measurement gives. SITES tells atlas how the close ends behave and asks for its read.

## CHANGELOG lines

**For the section the next 11.2.0 candidate opens** (M-15; rc.3's section was tagged and published, so the line is not in the patch):
- **A slider meets the 44 px touch target.** On a coarse pointer a slider's box is 44 px on its short axis (`--slider-touch-target`, was 24 px). Each end of a range is a target as tall as the box, reaching out from its thumb toward its own end of the track, and a press between the two ends takes the nearer one, so a finger takes the end it lands on, even where the two sit close. Nothing paints there, and a slider adds no width to its page.

**For the fixes** (11.1.x's patch and 11.2.0's fixes; the landed three have no CHANGELOG line yet):
- **A touch on a slider waits for its direction.** A swipe up or down that lands on a slider scrolls the page and leaves the value alone, and the page still hears the touch end. A slide starts once the finger moves along the track; a thumb keeps the point it was taken by and glides to the finger on the fast clock. A tap sets the value once and commits it once, in Safari as well, and ends with its `release` even where an element around the slider holds the pointer. A finger resting on a slider in a dock keeps the dock open, and so do two, until the last lifts. A second finger that lands on a held slider makes the touch the page's, and a slide under way keeps its own finger. With `loupe` set, the loupe opens when a touch slide starts. A mouse press, and a press a page dispatches from script, are unchanged.
- **A slider keeps your width on a phone.** The touch floor sets a slider's height (its width when vertical) and leaves its length to you, so a `min-w-*` holds.
- **A selected chip keeps its size.** It no longer grows or pops on a pick; its fill and border show the selection, and a full-width chip no longer grows past its box.
- **A slider's thumb is in place on its first frame,** at 0 and 100 as well as between.
- **A held slider's fill keeps its shape.** It no longer stretches, squashes or swings past the thumb, so its end stays at the thumb.
- **A press on a disabled slider changes nothing,** and a held fill no longer frosts and thins under the finger.
- **A tap no longer leaves a slider looking pointed at.** On a screen that does not hover, the fill keeps its rest strength after a tap, and the spectrum's thumb takes no hover ring.
- **`useDragVelocity` closes its window at the release of the pointer that opened it.** Another pointer's release or cancel no longer ends it; a release with no pointer id still does.

## For the release seat and the orchestrator

- **`DESIGN.md:1286`, the slider keep-dock-open contract.** Once 149 lands, the contract's first item reads differently on touch. A touch or pen press on the slider suspends the dock's idle collapse from the press, with a plain keep-open token. **On touch, `data-held` comes at the slide's start**, about 10 px along, with the hand's token, which tier-shades the dock; a press that turns out to be a swipe or a tap never sets it. Two fingers resting on the slider keep the dock open until the last of them lifts, and set no `data-held`. A mouse press takes both tokens at the press, as the contract says. The contract's second item, the release, is the release of the pointer that took the token: another finger's lift does not end it. The contract also names a `keepDockOpen` prop on `<Slider>`, which no head has; the slider always holds its dock. These are DESIGN.md's lines, outside this lane's patches (`docs/` is not in them), as `DESIGN.md:109` below.
- **keyframes.js's two scrubs** (`TransportScrub`, `PlaybackRibbon`) take the pointer on their wrapper at the press. With 149 a tap there now ends with one `grab` and one `release`, and the thumb goes back to following playback (Chromium `kf`). SITES asks keyframes to tap them on a phone; iOS Safari is unread here.
- **The held scrubber after 150 and 219, on both lines** (the critic's `engage` reading, restated from round 2's line). A default scrubber held by touch shows the hand only by its value moving: on 11.2.0 the tint moves only when the value leaves its bound, the loupe opens only with `loupe` set (and on touch only once the slide starts), and the hold sets `data-held`, which paints only the cursor. At rest, under a still finger and held mid-slide, both cures read the same fill. The heads' press sign was the ink shed and the 1.02 × 0.94 squash; 150 has removed the squash on 11.2.0, and 219 removes the ink shed. The breath-of-life and liquid-weight laws read on it. The slider's weight under the hand is the expanded view (11.4.0); until then the choice is the orchestrator's: land 219 as the brief orders, or keep a press sign that does not move the fill's end (an ink step on its own clock, say).
- **`DESIGN.md:109`, "Sliders squish",** no longer holds on release/11.2.0 since 150 landed.
- **The dock under a resting finger** (the round-4 critic's note). On the heads and the cures alike, a finger held still on any other dock control lets the dock fold at its idle window, since the dock's own rest reads a hovering pointer only. 149 restores the slider's own promise, for one finger or two; the rest is the dock lane's.
- **daraksha's two dock scrubs** hear every press end (SITES). Their capture listener runs twice for each tap or slide, once for the browser's press and once for the slider's own; each handler there takes that in stride. SITES suggests the slider's `grab` and `release` events in their own time.
- **A touch hold whose release a site stops on its way to the window** (the round-5 critic's `crit5.test.ts` case 4, not blocking): `useDockHold`'s grasp then waits for the window to blur, where the heads end it at any later release. No site at origin/master stops a `pointerup` above a slider, and glass's `src` does not either.
- **The glide's travel term** (149): the critic took it as named, with the two readings in ROOT.
- **The track press's jump** (67 px in one frame on the heads, 58 px on the cures) is reka's track rule and predates this lane (the critic's note).
- **Ports' letter and this lane's must agree.** Ports' SITES (line 22) says "A selectable chip's pop, a cartoon cast's travel and a slider fill's settle after you let go used to dip back first ... They now ride the panel spring". With 152 and 150 landed on release/11.2.0, the chip no longer pops and the fill no longer settles: neither moves. That line keeps the cartoon cast only, and the CHANGELOG's 52a line likewise.
- **Ports' LANDING, 146's row,** still says "No slider lane patch exists". The patches are here, and three are landed over 146.
- **Row 210's forced-colours half (CSP15) has no owner.** Ports' 146 takes the press half and routes this half to "row 210's lane"; the 07:34 ruling routes row 210 to ports.
- **The hover after a tap on a screen that also hovers** (11.2.1): 219's guard reads `(hover: hover)`, so a touch screen whose main pointer is a mouse or trackpad still shows the hover strength after a finger's tap. No cell here reads such a device. The cure would key the rule to the last pointer's type.

## Routed, with the reason

| row or read | where | reason |
| --- | --- | --- |
| `DESIGN.md:1286` and `DESIGN.md:109` | the docs owner, with 149 and 150 | above |
| 210's forced-colours half (CSP15) | the orchestrator, to give it an owner | above |
| 210's press half on 11.1.x | the release seat, with ports | Ports' 11.1.x order has no 146, so on 11.1.x a tap still leaves the thumb's ring (both engines; round 6's `pdef` on the 11.1.x cures, as round 5's on the 11.1.2 head and cures). On 11.2.0 with 146 it does not. |
| The hover after a tap on a screen that also hovers | 11.2.1 | above |
| A resting finger on a dock's other controls | the dock lane | above |
| 188 | design, with O-339a's fill (F-12, 11.4.0) | The empty track is 1.01:1 on the light warm ground. 3:1 needs about 47 % foreground ink, which paints the empty side darker than the light gold fill (`record/track-ink.txt`). The fill and the track move together, so it is design's call, and it leaves 11.1.x and 11.2.0. |
| 169 | the GPU lane | There is no GPU lane in this seat. The veil mounts only with `loupe`, and the fill's carriers are gone with 219. The 4x frame budget with `loupe` on is unread. |
| `useDragVelocity`'s header comment | a later cleanup | It still describes the fill's stretch. After 150 no `src` rule reads its `--atom-drag-v`. The composable is public, so it stays; 149 adds only its pointer's scope. |
| value.js's two touch locks and its smoke fence | value.js, in SITES | Read at value.js `b447e4304`: the delegated install (`demo/shared/touch-intent/controls.ts`, `TOUCH_INTENT_CONTROLS`, with its rule in `controls.css`) and the channel sliders' (`attachTouchIntent` in `useSliderTouchIntent.ts`) both stand; both go in the bump that takes 149. `e2e/smoke/a11y-select-title.spec.ts:536-542` asserts `--slider-range-origin`, which 150 removed, so it goes red with 11.2.0. value.js's lock copies the browser's `pointerId` into the press it hands on, so the pointer scopes read its press and its release as one pointer. |
| The bundle ratchet | the release seat | Not measured here (`npm pack` was not run). 149 adds the intent gate, the glide, the posture token, the two-finger rest and the three pointer scopes, and 219 removes the carriers' code. |

## Closed, with no patch

| row | reason |
| --- | --- |
| 208 | A tap puts the thumb's centre 0.27 px from the press point in both engines, on both heads (and on round 2's builds in Chromium). A mouse press holds within half a value step. An earlier change took the grab at the press. |
| 151 | One height for the track, fill and thumb, the thumb on the track's line, every radius H/2 and the cap 0.25 px behind the thumb, at 0, 50 and 100 for each size on both heads. It landed in 11.0.2. |
| 172 | The veil's transitions are on `--duration-fast`, `--duration-normal` and `--duration-instant` on both heads. The one literal on the slider's side (0.21 s) goes with 219. |
| 204 | The loupe opens whole (lens 120 × 52, opacity 1, scale 1, clone and fill laid out) in both engines, in light and dark, on both heads and both cures. |

## Machine and process

Round 6 (claude-opus-5-5, 2026-12-04, from 06:04; times by this Mac's clock):
- Every build, unit run, typecheck, landing check and browser run went through `guarded`. Each heavy run took the seat lock (`lockf -k record/r6/.seat.lock`) inside the guard, so no two of this seat's runs overlapped. vitest ran with `--maxWorkers=2`. Each browser run launched one headless browser with a new context per cell, every context and the browser closed in a `finally`, and the page server stopped on exit. The typechecks, the branch, cut and landing scripts and the Prettier checks ran `--light`.
- Runs: the tree (about 06:09); the branches and the cut (06:15); the units (06:13 to 06:24, `record/r6/units.log`); the ten builds (06:14:56 to 06:16:23) and the Chromium cells (06:16 to 06:23, `record/r6/cells.log`); the typechecks (to 06:24); the landing check (06:24:45); the dock lane's patch over round 6's cure (queued at 06:29:41 behind other sessions' heavy runs, admitted at 06:46:09, done at 06:46:18).
- WebKit: one run, queued under `guarded --exclusive webkit --timeout 25` and the seat lock at 06:16:23. It waited for the WebKit lock behind other lanes' runs, took it at 06:25:11 and ran to 06:26:34, exit 0.
- Nothing was refused by the guard, and no run was stopped by it. The zone read 20,522 to 22,446 elements (the guard's line is 16,000,000); free disk was 160 to 166 GB.
- Deleted at 06:27, each with its line in `~/.dev-logs/disk-reclaim/DELETED.tsv`: round 6's ten demo builds in `trees/r6-dist` once both engines' cells were read (3.2 MB each), round 4's five builds in `trees/r4-dist` (3.2 MB each), and the superseded trees `trees/r5-20` (29 MB, round 5's tree on `b3939cbb8`; `r6-20`'s `rows5n` holds round 5's cure on the new head) and `trees/r4-20` (28 MB). No removal was refused. `trees/r6-20` and `trees/r2-12` stay for the critic (ROOT, "Trees").
- The register lint (`driver/register-lint.pattern`) over ROOT.md, LANDING.md, SITES.md, `tools/r6/`, `record/r6/` and the five re-cut patches: ROOT, "Trees".
- Apart from those log lines, nothing outside `slider-1112/` was written. Nothing was staged or committed in the main checkout, on any branch or in a release checkout; the per-row commits are in the lane's own tree roots. The release checkouts were read with `git -C` only: `git log`, `git show`, `git archive`, `git rev-parse`, and `git diff --name-only` between two commits; keyframes.js with `git -C`, `git rev-parse` and `git grep` at its origin/master (`64535530`).

Round 5 ran from 04:22, round 4 from 02:00 to 02:35, round 3 from 00:13 to 00:53 on 2026-12-04, and round 2 from 13:22 to 14:06 on 2026-12-03 and from 23:05 after the zone reboot; their runs, waits and refusals are in `record/r5/`, `record/r4/`, `record/r3/`, `record/r2/` and ROOT's sections for those rounds.
