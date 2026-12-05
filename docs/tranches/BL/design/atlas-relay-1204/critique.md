# atlas's 12-04 relay: critique

## Round 1

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-04 from 21:34 to 22:30 EST by this Mac's clock. I read ROOT.md, LANDING.md, ATLAS-REPLY.md, `driver/RELEASE-TRAIN-ATLAS-1204.md` and `rows/G-1.patch` in full, plus the build's tools and readings, atlas's sources the brief names, and `audit/INBOUND.md`'s relay section. Nothing was committed, staged or written outside this folder, except one line per deleted tree in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

**Verdict: does not hold.** Three items block, and each is small to fix.

### Base and trees

- `release/11.2.0` read `a1f55e7a0` at 21:35. That commit is the slider press row over `b172fbfed` and touches none of G-1's files. At 22:14 the head read `7985347cf` (21:45:40), which changes `.bundle-ratchet` only (`git diff --stat a1f55e7a0 7985347cf`). `v11.2.0-rc.4` is still untagged.
- My trees were archives of `a1f55e7a0`, `docs/` left out, each its own git root under `trees/critic-r1-*`, with `node_modules` linked: `base`; `g1` (G-1); `mb08` (MB-08, `5d200f87`); and `rc5g1` (MB-08, GM-12 `d9774934`, M-5, M-4, M-11-dialog, the dwell fold's `cure.patch` `76f9cfa8`, then G-1). Tools are in `tools/critic-r1/`, readings in `readings/critic-r1/`.
- All five trees were deleted at 22:23 and logged in `DELETED.tsv`. The build seat's seven trees and `.stack-index` remain (about 190 MB, ROOT.md "Deleted").

### What holds

- **G-1's cause and history.** The posture-split room in `run.css` came in with `3d811caba` (10.1.5). `git tag --contains` gives `v10.1.5` first; the commit is not in `v10.1.2` or `v11.0.0`.
- **G-1's unit witness bites and holds in both engines.**
  - Chromium: 6 of 6 red on the base, 6 of 6 green on the cure (`witness-chromium-{base,cure}.log`).
  - Playwright WebKit (a twin of the file with `webkit` for `chromium`, under `guarded --exclusive webkit`): 6 of 6 red, then 6 of 6 green (`witness-webkit-{base,cure}.log`).
- **Atlas's figure dock on the build's page, re-read on my own builds.** Paths were pad and handle, in light, dark and Reduce Motion (`c1-tables.md`, `w-tables.md`).
  - Base and MB-08: the seats move 4 px and the dock goes from 148 to 152 px. Under Reduce Motion the 4 px is a one-frame step.
  - G-1 and rc.5 with G-1: 0 px, 148 px held, in every mode and both engines. With two tray seats the move is 52 px, where the base gives 56.
  - A pointer resting on Enlarge leaves the dock folded on every tree (11.1.4's `da59e2d5d`, in rc.4).
- **The stack on `a1f55e7a0` with today's files.** The dwell fold's patch changed to `76f9cfa8` at 21:22, after the build's 21:15 check. G-1 applies before and after MB-08, GM-12, M-5, M-4, M-11-dialog and that file, and both orders give one tree, `48570444` (`stack.txt`). M-26 fails on its own, with or without G-1 (`dockMorphMeasure.ts:182`, its re-cut).
- **GM-12 does not interact.** Its fade copy of a persistent region goes before the start region and after the end region, so `.dock-persistent + .dock-layers` and `.dock-layers:has(+ .dock-persistent-end)` still match the real regions. G-1 changes values only.
- **The morph measure.** It reads each posture's chrome, layers' margins included, at rest, so it takes the single room without a snap. The two-seat open is smooth to 200 px, with its largest step 4 px in Chromium and 7 to 10 px in WebKit, and no overshoot.
- **G-2 is MB-08's.**

  | close (Chromium) | base | MB-08 |
  | --- | --- | --- |
  | close button, Escape, mouse drag | a 171 px stub, top 771, 73 px on screen when removed | top 844, 0 px on screen |
  | touch drag (CDP) | 73 px on screen | 0 px |

  - WebKit reads the same for the close button, Escape and the mouse drag. WebKit has no touch drag here.
  - Under Reduce Motion the sheet fades in place on every tree, at opacity 0 when removed.
  - rc.5 with G-1 reads as MB-08 in both engines.
- **Question 7's commits.** Each sits where the table puts it:
  - rc.4, not in rc.3: `da59e2d5d`, `8a6228b55`, `3b342164e` (the PagerDots shrink is in it), `64ba4a8df`, `11c92fbc3`, `237e9fa69` ("a slider adds no width to its page"), `48226de2a`.
  - rc.3: `fbb8282c8`, `733e52296`, `0b0db9b70`.
  - rc.1: `27a8330cf`, `101d6f95a`, `9f7fdfdaa`.
  - 11.1.2: `952126cf2`, `9cbb5a314`, `0f76cef5b`, `cec95c8e5`.
  - 11.1.4: `c55b2add5`.
- **G5 and G16 on the head.** `CommandDialog.vue` passes only `modelValue` and `open` to Command. `dockMorphMeasure.ts:574` still subscribes to `document.fonts.ready`.
- **G1 to G16.** The build reads G16 as the GlassDock setup-time read. That matches atlas's census (`census-1204/LEDGER.md:280`), not the older G16 in OWNER-1117 (the 29 px SegmentedTabs pill).
- **Lint.** `register-lint.pattern` finds nothing in ROOT.md, LANDING.md, ATLAS-REPLY.md, the booking file or the patch. The patch's src comments carry no ids. No new public name.
- **Consumers, each read-only from its origin/master.** Atlas was read on its production line, `~/Programming/.u-build/o45-atlas` at `df36993`.
  - Atlas's phone bar sets `--dock-layer-gap: 0` and takes the reserve out of its own gap, so its open room is 4 px on rc.3 and 4 px with G-1: unchanged.
  - Atlas's rail (vertical, start-anchored, gap 8 px) keeps 8 px beside each region in both postures, where rc.3 gave 12 open. That is its 10.1.2 room, and on the always-open home rail it is a resting change.
  - keyframes' phone TransportDock (`collapse` false, `#persistent`, house density) rests at 6 px beside its region, where it is 10 today.
  - daraksha's HeadDock sets `margin: 0 !important` on the layers.
  - fourier's AnimationControls subtracts `2 * (gap + ring reserve)`, but that dock has no persistent region, so G-1 does not reach it.
  - No consumer found has a cockpit dock with a persistent region whose run overflows. Atlas's PlateDock is cockpit with a persistent region, but its run fits.

### Blocking

1. **G-1 lets a scrolled run's seat take a persistent seat's edge hit wherever the gap is not above the reserve (the cockpit preset).**
   - The scene (`s=scroll` in `tools/critic-r1/app/Page.vue`): an open dock whose run overflows, Table and Enlarge in `#persistent`, the run scrolled to a snap rest where seat-2 peeks at the clip's leading edge, and the page set off by 0, 0.3 or 0.5 px.
   - The room between Enlarge and the run's clip is 4 px on the base (cockpit) and 0 on the cure. On the house density it is 6 on the base and 2 on the cure.
   - Points inside Enlarge's box, cockpit preset:

     | point | base | cure |
     | --- | --- | --- |
     | `elementFromPoint` 0.5 px inside Enlarge, offset 0 (Chromium) | Enlarge | seat-2 |
     | `elementFromPoint` 0.05 to 0.5 px inside Enlarge, every offset (WebKit) | Enlarge | seat-2 |
     | a real pointer at column 198, inside Enlarge (which ends at 198.3 or 198.5), at offsets 0.3 and 0.5 (WebKit) | Enlarge | seat-2 |
     | at device scale 2, a press 0.25 or 0.5 CSS px inside Enlarge, offsets 0 and 0.3 (Chromium; `seam-c1.log`) | Enlarge | hovers and clicks seat-2 |
     | at device scale 2, a press at 198.05, inside Enlarge, which ends at 198.30 (WebKit; `seam-w1.log`) | Enlarge | hovers and clicks seat-2 |

   - The house density (2 px room) keeps every point inside Enlarge on Enlarge in both engines.
   - So the patch's new `run.css` comment is false at the cockpit gap in both engines: "the run's clip never reaches a persistent seat, so no scrolled seat paints under one or takes its hit". So is ROOT's "the invariant the open rule kept holds". This is the edge ROOT left under "Not run", and it fails when read.
   - The fix should keep the run's clip at least about 2 px off a persistent seat wherever the run clips. The engines' hit reaches about 1 px past the clip. Two ways are open:
     - Keep the gap plus the reserve where the run can clip. A horizontal run under `data-run-fits` is `overflow: visible` and clips nothing, so the room there can be the gap alone in both postures. A run that overflows sits at the dock's cap, so its open room comes out of the port and moves no persistent seat. Read when `data-run-fits` is first published, so the room does not flip mid-morph.
     - Floor the room at the reserve plus 2 px in both postures, and name the 2 px the cockpit's folded dock grows by beside each region.
   - Whichever lands, add a witness that is red on the cure as written and green on the fix: the seam hit, in both engines, at a fractional offset and at device scale 2, beside the existing room witness. Re-read atlas's figure dock (0 px held).
2. **The booking reuses row 249.** `RELEASE-TRAIN-PLACEMENT.md` section 8 booked 249 at 20:45 (`cc624ca2a`, the Blob's breath, 11.2.1), after this seat began writing. The booking's 249 to 253 become 250 to 254. Check M-27, T-51 and F-38 again at merge; they are free as of 22:15.
3. **ATLAS-REPLY's G-2 paragraph states a cause no one read.**
   - "The frames at rest follow the page's load, but the cut is the same": neither seat reproduced atlas's 8 still frames or its 400 to 450 ms still after a drag. My CDP touch drag reads 2 frames on the base.
   - Say what was read instead: with rc.5 the close ends on the frame after the sheet is wholly off screen, so whatever holds the last frames holds them below the screen.
   - Ask atlas to film the drag close on rc.5. That also covers its 400 to 450 ms reading, which the reply does not mention now.

### Notes (not blocking)

- **The reply's G5, G13 and G16.** Atlas's own record says glass placed G5 and G13 in 11.1.2 (OWNER-1117 status, 2026-11-19 evening) and the `document.fonts.ready` removal in 11.1.2 (its G16 entry, 2026-11-22). The reply books all three for 11.2.1 and should say they missed 11.1.2's cut.
- **The reply should tell atlas what G-1 does to its other docks.** The phone bar is unchanged. The rail's regions sit 8 px from the run open as well as folded, where rc.3 gave 12 open. On the always-open home rail that is a resting change, its 10.1.2 spacing back.
- **The CHANGELOG line LANDING proposes** names only the opening. Add the always-open case: a dock that never folds rests its persistent regions nearer the run by the ring's reach, where its gap is at least the reach (keyframes' phone transport, atlas's home rail).
- **The edge rule stays posture-split.** `max(0, reserve - padding)`, open only, still grows a dock whose pad is under 4 px by the difference when it opens. It is 0 at the house and cockpit geometries and under atlas's pin, so parsimony is fair. ROOT should name it as a known residual of the same root.
- **LANDING's base.** LANDING names `b172fbfed`. The head is now `7985347cf`, and the patch applies there as it does on `a1f55e7a0`.
- **GM-12 under Reduce Motion.** In rc.5 the two-tray-seat dock's persistent seats still step 52 px in one frame while GM-12's copy fades, in both engines. That is GM-12's design (the region lands at once and its copy fades), not G-1's, and it is noted for the dock-rail lane's critic.
- **The WebKit run.** My first WebKit run (`w1`) hung inside Playwright WebKit on rc5g1's eighth dock cell. Every later `page.goto` timed out, and the browser sat at 0% CPU. I stopped it at 22:17 and ended its probe, browser and server. base, g1 and mb08 were complete in its log (`w1.json` was rebuilt from those lines). One rerun of rc5g1 alone (`w2`, 22:20) read all 27 cells with no error, so the hang was the engine's, not a row's.

## Round 2

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-05 from 00:02 to 00:55 EST by this Mac's clock. I read ROOT.md, LANDING.md, ATLAS-REPLY.md, `driver/RELEASE-TRAIN-ATLAS-1204.md` and `rows/G-1.patch` in full. I also read the base's `run.css`, `dockMorphMeasure.ts`, `morph.css` and `GlassDock.vue`, the build's round-2 tools and readings, and atlas's PlateDock and ChartFrame on its production line. Nothing was committed or staged, and nothing was written outside this folder.

**Verdict: does not hold.** Round 2 cures round 1's three items: the clipping run's seam, the row numbers and the G-2 paragraph. The figure dock holds still on a first open in both engines. But the new cut makes the leading room depend on the run's fit, and that adds three faults on edges the record left unread. The reply also states one fact that was no longer true when it was written. Four items block.

### Base, inputs and trees

- `release/11.2.0` still reads `7985347cf` (read at 00:02). It is now tagged `v11.2.0-rc.4`: the tag object is dated 23:03:22, and `419f8076f` (23:14) records rc.4 published under `next`. rc.4's content is the build's: `v11.2.0-rc.3..b172fbfed` plus `a1f55e7a0` and its ratchet rebind.
- The rc.5 queue's files were frozen at 00:07:32 in `readings/critic-r2/inputs/`, with their sha256 in `inputs.sha256`:
  - G-1 `33a13d47`, MB-08 `5d200f87`, GM-12 `d9774934` and atlas-minor `20a8344d`;
  - the dwell fold `88a75ae8` and the touch press `5d63e5d2`;
  - M-26 `670558e5`, rewritten at 00:02:28, after LANDING's `8247dc97`.
- My trees were archives of `7985347cf`, `docs/` left out, each its own git root under `trees/critic-r2-*`, `node_modules` a link:
  - `base`; `g1`;
  - `rc5q`: MB-08, GM-12, atlas-minor, the dwell fold, the touch press and M-26;
  - `rc5g1`: `rc5q`'s rows with G-1 last.
  
  Tools are in `tools/critic-r2/`, readings in `readings/critic-r2/`.
- **The stack** (`stack.txt`, `git apply --cached` in a scratch index):
  - G-1 alone gives `45582b8e`, as LANDING says.
  - The queue with today's M-26 and dwell fold gives `0416dd47`, with G-1 last or first.
  - GM-12, M-26 and G-1 give `526dcb6f` in all three orders.
  - The queue without M-26 gives `4b0c23f9`, as LANDING says.
  - M-26 alone still fails at `dockMorphMeasure.ts:182`; it needs GM-12 under it.
  - In the stacked measure, M-26 adds only `publishCapsule` ahead of G-1's `publishYield` call.

### What holds

- **Atlas's figure dock on a first open** (my copy of the build's scene, `c1.json` and `w1.json`):

  | tree | Chromium | WebKit |
  | --- | --- | --- |
  | base, rc5q | 4 px, 148 to 152; two tray seats 56; under 40rem 140 to 144 | the same |
  | g1, rc5g1 | 0 px, 148 held, largest step 0, in light, dark and Reduce Motion; two tray seats 52; under 40rem 144 held | g1 the same (rc5g1 not read, below) |

- **G-1's witness.** Chromium on my trees: the base fails 3, G-1 passes 15 of 15 (`witness-{base,g1}-chromium.log`). The build's WebKit logs (`readings/r2/w-*-webkit.log`) say the same, and round 1's cut fails 12 in both engines.
- **The dock's unit suite on `rc5g1`**, today's M-26 included: 39 files, 376 pass, 1 expected fail, 1 skipped (`unit-dock-rc5g1.log`).
- **G-2 is MB-08's**, as read in round 1. Of today's queue, only atlas-minor touches the sheet (`detents/travel.ts`, `use.ts`), and its file is the one round 1 read G-2 on (`20a8344d`).
- **The booking.** It places every row the relay names: the 27 R-rows (R-313 to R-340 less R-317), G-5 and 3B-09. Rows 250 to 254, M-27, T-51 and F-38 are still free in the three train files at 00:40.
- **Question 7's commits** sit where the table puts them against the tags, including rc.4's own tag. They are in rc.4 and not rc.3: `da59e2d5d` (first in v11.1.4), `3b342164e`, `64ba4a8df`, `11c92fbc3`, `237e9fa69` and `48226de2a`. The rest are where the table puts them: `fbb8282c8` in rc.3, `27a8330cf`, `101d6f95a` and `9f7fdfdaa` in rc.1, and `952126cf2` in 11.1.2.
- **Lint.** `register-lint.pattern` finds nothing in the five files. The patch's added lines carry no ids. No public name is added.

### Blocking

1. **The leading room now depends on the run's fit, so a fit change at rest steps the run 4 px in one frame.**
   - On the base, `data-run-fits` was "a pure reading of the layout" (the base's docblock): no length it set fed back into the port.
   - G-1 sets the leading room from the flag, and on a dock at its cap that room comes out of the port. The run's clip and every seat now move when the flag flips.
   - The scene (`s=flip` in `tools/critic-r2/app/Page.vue`): an open, start-anchored GlassDock with Table and Enlarge leading, six seats and a text chip, its host set to a width or tweened 0.5 px a frame.

   | reading | base | G-1 |
   | --- | --- | --- |
   | host stepped 1 px down, then up, across the fit edge (cockpit) | flips at 461/460 both ways; seat-1 holds at 206 | flips down at 457 to 456 and up at 460 to 461; seat-1 202 to 206, then back |
   | host tweened 0.5 px a frame, 12 px down and back (cockpit, house, plain run) | seat-1 and the clip move 0 | **seat-1 and the clip step 4 px in one frame at each flip**, Enlarge 0 |
   | the same under Reduce Motion | 0 | the same 4 px step |
   | the chip's text grows, then shrinks | 0 | 4 px each way |

   - The same in Playwright WebKit.
   - Between 457 and 460 px the dock is fitting or clipping depending on its history: a 4 px band where the same width shows two layouts.
   - The cure moves atlas's 4 px from the open to the fit edge. Any dock with a leading region that reaches its cap meets it: a window resize, a phone's rotation, a seat added, a readout's text. That breaks the owner's law that nothing changes instantly. ROOT names the band under "Residuals" and "Not run", and this is what it reads.
2. **The same coupling raises a ResizeObserver loop error.**
   - A seat's own width carries the run across its fit edge when one seat's `style.inlineSize` goes to 64 px and back. Nothing changes in the DOM tree, so the measure's MutationObserver does not see it; only the seat's ResizeObserver entry does.
   - G-1 then fires "ResizeObserver loop completed with undelivered notifications." twice, in Chromium and WebKit, at the cockpit gap, the house's and on a plain run. The base fires none.
   - Why: the capture runs in a delivery that held only the seat, and its flag flip resizes the layers and the run, which are shallower.
   - A real case is a navigation dock at its cap whose route moves into the run. `aria-current` widens one seat by two pitches, and the MutationObserver does not watch attributes.
   - This is the error class O-360a cured and row 89 still books for 11.2.1.
3. **At the cockpit gap, a run that fits now takes Enlarge's edge.**
   - G-1's room beside the leading region is `max(gap, reserve)`, so where the gap equals the reserve the run's box starts exactly at Enlarge's end: room 0, where the base had 4. That is atlas's figure dock, open: cockpit, a plain run whose seats fit.
   - The run is a later sibling, and the engines round a hit point onto it (`seamfit` cells, `c2.json` and `w1.json`). Points 0.05, 0.25 and 0.5 px inside Enlarge's end:

   | | base | G-1 |
   | --- | --- | --- |
   | `elementFromPoint` (Chromium, offsets 0, 0.3 and 0.5, scales 1 and 2) | Enlarge; the plate at offset 0.3 past Enlarge's snapped edge | **the run** at offsets 0 and 0.3; at 0.5 the run 0.05 and 0.25 px in |
   | a real press 0.5 and 0.25 px inside (Chromium) | Enlarge; the plate at offset 0.3 | **the run takes the click**: both presses at offsets 0 and 0.3, the 0.25 press at 0.5, at scales 1 and 2 |
   | `elementFromPoint` (WebKit, every offset and scale) | Enlarge | **the run** |
   | a real press (WebKit) | Enlarge in every cell | **the run** at offset 0.3 (0.25 px in) and at 0.5 (both), at scales 1 and 2 |
   | the house gap, room 2 | Enlarge, as the base | Enlarge, as the base |

   - A press on Enlarge's last half pixel of an open figure dock does nothing, on a 1440 Mac at scale 2.
   - So the patch's new comment, "the run's box stays off the region", is false at the cockpit gap, and so is ROOT's "the floor at the reserve keeps the run's box off the region". The witness's seam half reads only a run that clips, so it does not see this.
4. **The reply says rc.4 is not tagged.** ATLAS-REPLY (written 23:31) says "'rc.4' ... isn't tagged yet". LANDING ("read ... again at 23:30") and ROOT say `v11.2.0-rc.4` is not tagged.
   - It was tagged on `7985347cf` at 23:03 and published under `next` (`419f8076f`).
   - Atlas adopted it at 23:14, pinned to exactly 11.2.0-rc.4 (`resume/PAUSE-2026-12-03-zone.md`, 749c8d606).
   - The reply's question-7 lead should say rc.4 is published, and the holdEnterOnSeat line should say it can go on atlas's rc.4 line, which has already dropped its stopgaps 1 to 4.

### What a fix needs

- **The room must not depend on a reading that the room itself changes.** A room keyed on `data-run-fits` will step at the fit edge however the measure orders its reads. The measure change in `capture` exists only to serve that key.
- **The run's box and its clip keep about 2 px off a persistent seat at every gap the rule claims.** That covers the engines' rounding of a hit point onto a later sibling and a scroller's widened hit. At 2 px (the house gap under G-1, and round 1's house reading), every point inside Enlarge stays Enlarge's in both engines, save the plate past Enlarge's snapped edge at offset 0.3 in Chromium, as on the base.
- **Two shapes meet both, and neither needs the measure change.** Each is one leading rule in both postures, trailing and vertical as the base:
  - `max(gap, reserve + 2px)`:
    - at the house gap: folded unchanged, open 4 px nearer, a clipping run's clip 2 px off Enlarge where it is 6;
    - at the cockpit gap: folded 2 px wider (atlas's figure dock rests and opens at 150), the clip 2 px off where it is 4;
    - under 40rem: 6 px beside More, folded and open.
  - `calc(gap + reserve)`:
    - folded docks 4 px wider (atlas 152 at rest and open);
    - open and clipping docks as the base;
    - under 40rem, gap 0: the box still meets Enlarge, as the base's open dock does there.

  Atlas's resting width (148 on rc.3 and on its 10.1.2 line) is the owner's call between them.
- **Witnesses, red on this cut and green on the fix, in both engines:**
  - seat-1 holds across the fit edge at rest, both ways, under Reduce Motion too;
  - no window error when a seat's own width crosses the edge;
  - the fitting run's seam at the cockpit gap, offsets 0, 0.3 and 0.5, scales 1 and 2.
  
  Keep the build's room and clipping-seam witnesses, and read the figure dock again (0 px held).

### Notes (not blocking)

- **Atlas's fold budget.** PlateDock's `fit()` adds no room between Enlarge and More: it reads `columnGap` off `.dock-controls`, which is `display: contents`, so it reads 0. At 1440 that is already 4 px short on the base. Under 40rem the base's room is 0, and any of these cuts adds 4 or more there. The reply should tell atlas that `fit()` misses that room, or a dock that fits its row to within the room overruns it.
- **Docks with both regions** (daraksha's ControlsSeat) rest open at 6 px beside the leading region and 10 beside the trailing one at the house gap under G-1. Either shape above keeps that asymmetry unless the trailing rule follows.
- **WebKit hung again**, as in round 1. G-1's last cell (the plain-run chip) and rc5g1's first timed out on `page.goto`, with the probe at 0% CPU. I stopped the probe at 00:46; the guard logged the run's end, rc 0, nothing left over. `w1.json` was rebuilt from `w1.log`. rc5g1 is read in Chromium only this round.
- **Trees.** The safety check refused my removal of `trees/critic-r2-base` by literal path at 00:49, as it refused the build seat's at 22:35. I did not try another form, and no line was written to `DELETED.tsv`. The orchestrator or the owner removes these trees and logs each:
  - mine, sized at 00:48: `trees/critic-r2-base` (29.6 MB), `critic-r2-g1` (28.6), `critic-r2-rc5q` (29.7), `critic-r2-rc5g1` (29.8) and `critic-r2-dist` (13.3);
  - the build seat's, every reading from them taken: round 1's (about 190 MB) and round 2's `r2-*` (about 169 MB).
