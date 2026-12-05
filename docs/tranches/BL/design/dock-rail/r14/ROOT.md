# Dock and rail: root

Round 14 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`). It answers the round-13 critic (`critique.md`, "Round 13": does not hold; B1 and B2; S1 to S3), and the item the orchestrator added at 15:22 from the capsule slot's round-3 critic (`capsule-slot/critique.md`, "Round 3", its first blocking item): under Reduce Motion a static plate's veil changes tier on the change's first frame (B3 below). The seat began at 13:08 and stopped at 13:51 on a usage limit, while writing the README's sentence in `trees/b14-cure`; it resumed at 14:46, read what it had written (the change, its test, the probes and two reads with no dock), kept it, and went on from there. The orchestrator stopped it at 15:22, as the cure's whole suite had just started, to add B3; it resumed at 15:22, kept everything written by then, and cured B3 on top of it. Round 12's record and patches are under `r12/`, round 11's under `r11/`, and so on back to `r1/`. This round's tools and readings are under `tools/r14/` and `readings/r14/`.

**Base.** `release/11.2.0` read with `git log` in `~/Programming/.glass-release-1120` at 13:08, at 14:47, at 15:23 and at 16:04: its head is `b172fbfed` (rc.4's version and changelog commit `0c8e590a6`, then its bundle-ratchet rebind), and rc.4 is not tagged (the newest tags are `v11.1.4` and `v11.2.0-rc.3`). Every tree of this round is cut at `b172fbfed`. GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`) are in it, each with the patch-id of its row. Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`), and its release form `0f76cef5b` is an ancestor of `b172fbfed`. Atlas's line is still at `c51ee18a6`.

**Trees.** Each an archive of `b172fbfed` with docs/ left out, its own git root, `node_modules` a link to the main checkout's (`tools/r14/tree.sh`).

- `b14-base`: the release. The control.
- `b14-r12`: the release with round 12's `rows/GM-12.patch` (`5d289cf5…`) committed. The control for B1 and B2.
- `b14-cure`: the same as `b14-r12`, then this round's B1 and B2 committed (`63dc15e`, 15:28), then B3's change. `rows/GM-12.patch` and `cure.patch` are its diff against its root (`tools/r14/cut.sh`); they are the same file (`5c45888f…`).
- `b14-pre` (15:27): the release with the row as written at 14:55, before B3 (`ed6f8fa8…`, kept as `readings/r14/r14-pre-veil-GM-12.patch`) committed. The control for B3.

**Witness.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`; no two of my browser runs overlapped. `tools/r14/chain.sh` ran WebKit's parts in one run, which waited on the machine's WebKit lock behind other lanes' runs from 14:51 and ran 15:02 to 15:06, then Chromium's in one run, which waited for a slot from 15:06 and ran 15:11 to 15:16 (`readings/r14/chain.log`). `tools/r14/chain-x.sh` then ran two cells more in each engine the same way, WebKit 15:16 to 15:19 and Chromium 15:19 to 15:20, and began the cure's whole suite at 15:20, which the orchestrator's stop at 15:22 ended before it wrote a result. For B3, `tools/r14/chain-v.sh` ran WebKit's two parts, each its own run under the lock (15:31 to 15:33 and 15:33 to 15:34), then Chromium's two (15:34 to 15:35 and 15:35 to 15:36); then the split bands, Chromium's run waiting from 15:36 for a slot and for the machine's load to fall under 36, and running 15:56 to 15:57, then WebKit's, 15:59 to 16:01. The guard refused or stopped none of these runs. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2, Reduce Motion on.

- The page: the round-7 critic's (`tools/r10/slim`, fourier's dock shape `pdock` with the fold on scroll, and daraksha's veil rules as `pd-veil`), built from each tree's own source under `guarded --light` at 13:48 (`tools/r14/build-all.sh`, `readings/r14/build.log`), and on `b14-cure` and `b14-pre` again at 15:30 after B3's change (`tools/r14/veil-build.sh`, `readings/r14/veil-build.log`).
- For B3, the capsule slot critic's own page and `veil` cell (its `tools/critic-r3/`, copied to `tools/r14/veilcap/` with this lane's trees and the dock alone on each; nothing else changed), built at 15:30 on `b14-base`, `b14-pre` and `b14-cure`.
- The probes, every one the painted read (each frame's row taken in a `ResizeObserver` on a 1 px beacon, after the frame's animation-frame callbacks, style and layout). `tools/r14/painted/probe.mjs` and `tools/r14/probe-xe.mjs` are round 10's painted probe and round 12's `probe-xe.mjs` with one change: what a frame paints of an element is its opacity times the `opacity()` in its filter (for a persistent region, times its first child's), and 0 where it is hidden, so a tree that sets the fade's strength on a filter reads as one that sets it on opacity. `tools/r14/probe-veil.mjs` is the round-13 critic's `veil` mode as a probe of its own, with the same read, per place; from 15:15 it also records, per row, the frame's animation time and the host's own opacity on the region and the plate. Round 12's `probe-xh.mjs` reads animation times only and runs as it stands. `probe-glass.mjs` and `probe-mech.mjs` read a bare page with no dock. The leak cells and the resting page are the round-13 critic's probes, unchanged.

## The critique, item by item

1. **B1, taken as the critic wrote it.** A copy goes with every animation set on it: `drop(copy)` cancels `copy.getAnimations({ subtree: true })` and removes the copy, at both places a copy is removed (a change back, and the fade's end). The test gains the case. Read: the critic's leak cells in both engines and the resting page in Chromium (below).
2. **B2, cured at its root.** The fade no longer sets the opacity of the plate or of a seat. Its own strength is an `opacity()` filter after the element's own filter, so a host's opacity there, and a host's transition of it running at the change or begun during it, composes with the fade instead of being covered by it, and the fade ends on the host's value. The plate stands down by `visibility: hidden` in place of `opacity: 0`, and its copies take the plate's opacity in each frame of the fade. The critic's direction (an additive rise with no inline write) was read first, on a bare page, and loses the host's transition in Chromium (below), so it was not taken.
3. **S1.** SITES' veil lines are rewritten with this round's reading, and say only what was read.
4. **S2.** The README's sentence and the table of what a copy does with each kind of animation now say that the copy's animations end with it.
5. **S3.** The leak cells and the resting page are this round's `leak` and `idle` parts (`tools/r14/engine.sh`), run on the critic's probes beside the fade's own cells, and stay in the lane's chain from now on.
6. **B3 (the orchestrator's, 15:22), cured at its root in the fade.** Every plate copy keeps the veil's tier it was cut at (`--dock-expand-t` written on it), so the glass that leaves paints the old tier and the glass that comes the new one, whatever the dock does next; the copy that holds the overlap eases its tier from the old to the new on the fade's clock, on `--dock-t`, the plate's registered number. Read: the capsule critic's `veil` cell in both engines at 390 and 1440, light and dark, live and static, expand and fold (below).

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-12 | Round 12's fade set its strength as the opacity of the plate and of each seat region, pinned in the element's own style, and composited above the host's: a host's fade of the dock was held off at the new place and cut to when the fade ended. A removed copy kept every animation set on it, with the copy, for the page's life. And every plate copy took the veil's tier from the dock, which lands in one frame, while the fade eased only the plate's colours: a static plate, whose veil is an image on that tier, changed tier in the change's first frame. | The fade's strength is an `opacity()` filter, and the plate's copies follow the plate's opacity, so the host's opacity is never covered; a copy is removed with its animations cancelled; each plate copy keeps the tier it was cut at, and the overlap's eases on the fade's clock. |
| GM-5 | Every new value restarted a clip-path glide on the dock spring. | Landed as `49cc730ea`. |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

### B1: a copy's animations outlive it

**Cause.** For each animation in a moved region the fade sets a twin on the region's copy, and a copy is taken away by `remove()` alone, on a change back and at the fade's end. A paused animation, or a running one not yet finished, stays on the document's timeline when its target leaves the document, and keeps its target alive. So each removed copy that carried one stayed in memory with its subtree, and since round 12 a page's loop ran on in every removed copy, keeping the page's frames going after the page had stopped its own.

**Cure** (8 lines, the critic's `readings/critic-r13/alt-drop.diff` as written): `drop(copy)` cancels every animation on the copy and its subtree and then removes it; `drop(left)` on a change back, and `drop(el)` for each copy at the fade's end.

**Readings.** The round-13 critic's probes as they stand (`tools/critic-r13/probe-c13.mjs` `leak`, `probe-idle.mjs`), on the three trees (`readings/r14/<engine>-leak-*.json`, `chromium-idle.json`):

| cell (6 folds and opens by script, 450 ms apart) | engine | the release | round 12 | the cure |
| --- | --- | --- | --- | --- |
| `inf`: a page's infinite Web Animation on the trailing seat, an unlayered CSS loop on its icon | Chromium, after two forced collections: twins alive; removed copies (their nodes) | 0; 0 | 24, running; 12 (24) | **0; 0** |
| | WebKit, by `WeakRef` with no forced collection: twins made, and their state at the read | 0 | 24, running | **24, idle** |
| `fin`: a page's 3000 ms Web Animation begun 100 ms before each change | Chromium | 0; 0 | 6, paused; 6 (12) | **0; 0** |
| | WebKit | 0 | 57 finished, 6 paused | **63, idle** |
| `glide`: the ring's glide in the scroll that folds the dock | Chromium | 0; 0 | 5, paused; 5 (10) | **0; 0** |
| | WebKit | 0 | 5, paused | **5, idle** |

WebKit gives a script no way to force a collection, so its cells count what is still reachable by `WeakRef` at the read; on the cure every one of them is cancelled (`idle`), so none holds the timeline or its copy.

The resting page (Chromium; 12 folds and opens with a page's loop on the seat, then the page cancels its loop, so nothing on the page moves; the main thread's task time over 2 s at about 2.5, 8.6 and 14.6 s after the cancel; then, after two forced collections, Blink's count of live DOM nodes): the release 0.1, 0.1, 0.1 ms and 141 nodes; round 12 32.8, 32.9, 33.1 ms and 358; **the cure 0.1, 0.1, 0.1 ms and 142**. No style recalculation and no layout ran in any window. These are the critic's figures for its `cr13-alt`, read again on this round's tree.

### B2: a host's fade of the dock

**Cause.** At the place a region moves to, round 12's fade animated the region's own `opacity` from 0 to the value it read in the change's task, wrote that first keyframe into the region's style, and set the plate to `opacity: 0` and its copies' opacity from that read. A script animation on `opacity` covers the element's own opacity, CSS transitions on it included, and its keyframes were fixed at the change. So a host's transition of the dock already running at the change went on unseen under the fade, and a host's change during the fade started no transition at all (the element's own opacity was the fade's inline 0 before and after it). When the fade ended, the dock took the host's value in one frame.

**Why not the critic's direction.** `tools/r14/probe-mech.mjs` reads, on a bare page with no dock, an element at opacity 1 that a host fades to 0 on a 233 ms ease-out transition (daraksha's veil), set 60 ms before a 140 ms fade or three frames into it; the fade made five ways and cancelled at its end, as the dock does. What the element paints per frame (`readings/r14/mech-*.json`, `tools/r14/summech.py`):

| the fade | Chromium, the host's fade set 60 ms before | Chromium, set three frames in | WebKit, set before | WebKit, set three frames in |
| --- | --- | --- | --- | --- |
| round 12's: inline start, keyframes from 0 to the change's value | rises to 0.58, then 0.58 → 0.002 at the end | rises to 1, then 1 → 0 at the end | rises to 0.60, then 0.60 → 0.009 at the end | rises to 1, then 1 → 0 at the end |
| no inline write, the end keyframe left implicit (the value under the fade) | 0 throughout: the host's transition never shows | 0.28 → 0 in the frame the host sets its fade | rises to 0.18 with the host's fade and falls with it (largest step 0.10) | 0.51 → 0 in the frame the host sets its fade |
| the same with the inline start lifted a frame later | 0 throughout | 0.28 → 0 at the host's change | follows the host (0.078) | 0.51 → 0 at the host's change |
| additive, no inline write (the critic's direction) | 0 throughout | 0.28 → 0 at the host's change | 0.57 in the first frame: the fade does not show | 1 from the first frame, then 1 → 0 at the host's change |
| `opacity()` filter (the cure) | rises to 0.16 and falls with the host, through the fade's end; largest step 0.04 | rises to 0.49 and falls with the host, through the end; 0.094 | rises to 0.18 and falls with the host; 0.045 | rises to 0.61 and falls with the host; 0.176, in the rise, over WebKit's 33 ms frames |

In Chromium a script animation of `opacity` covers a CSS transition of it, and the value under the animation is the host's end value, not the transition's: the host's fade never shows while the fade runs, whatever the keyframes. WebKit composes an implicit or lifted keyframe with a running transition, but a transition begun during the fade is not started there either, and it does not apply an additive opacity at all.

Any fade that animates `opacity` itself (pinned to the change's value, with an implicit end keyframe, with an inline start lifted a frame later, or additive) either holds the host's fade off and cuts to it at the end, or drops to the host's end value in one frame when the host starts its fade during the fade. Only a fade on another channel, which the element's opacity multiplies, lets the host's transition run and show.

**Cure** (`dockMorphMeasure.ts`, `readings/r14/r14-change.diff`):

- the fade's strength is `filter: … opacity(k)`, after the element's own computed filter, on every animation it runs (`fadeBy`, which `fadeIn` and `fadeOut` call); a copy's or a seat's strength is read from that filter (`fadeOf`) where round 12 read the computed opacity;
- at the new place the strength is set on each child of a persistent region (`facesOf`), not on the region: a filter makes its element the containing block of absolutely placed descendants, and a rim in a persistent slot is placed against the dock's box. A region placed in the dock's own box (a teleported rim) takes it on itself. `letGo` gives each its own inline filter back;
- the plate stands down for the fade by `visibility: hidden`, not `opacity: 0`, so its opacity stays the host's and a host's transition of it runs. Each plate copy is made at the plate's opacity, with `transition: none !important` so that a host rule matching the copy's class does not start a transition of its own on it, and the fade's clock sets every plate copy to the plate's opacity at the start of each frame (`follow`). So the glass at both boxes and in the overlap is the plate's own opacity, as the host fades it, times the fade's strength;
- the comments above the fade and the README's sentence say so.

The rest of the fade is round 12's: the boxes, the overlap held by one copy, the copies of the regions and what each does with the page's animations, the hand-offs on a change back, and the clock.

**Readings.** `tools/r14/probe-veil.mjs`, the round-13 critic's veil cell: the witness page's `pd-veil` rules (daraksha's veil on its controls dock: the plate and both seat regions to opacity 0 on their own 233 ms ease-out transition, the dock's shadow off on its own), set 60 ms before the fold or three frames after it, on fourier's dock shape folding on scroll; 2 reads per tree. Per place, from the frame before the fold: the trailing seat where it was (the real seat until the fold, its copy from then), the seat where the dock folds to, and the glass at the folded box (the plate until the fold, then the copy that holds the overlap there). The largest one-frame step of each, with each read's figure (`readings/r14/<engine>-veil-before.json`, `-veil-after3.json`; `tools/r14/sumveil.py`):

| cell | engine | the release | round 12 | the cure |
| --- | --- | --- | --- | --- |
| the veil 60 ms before the fold | Chromium | no fade: the seat leaves its place in one frame (0.67 to 0) and is at its new place at the host's value (0.62); then the host's fall, the glass at most 0.095 and 0.138 a frame | where the seat goes it rises from 0 to 0.57 and 0.60, then **0.537 and 0.566 in one frame** at the fade's end; the glass in the overlap **0.67 to 0 in the fold's first frame** | where the seat goes it rises from 0 to 0.13 and falls with the host: **0.072, 0.070**; where it was 0.213, 0.213 (the fade's second frame); the glass **0.140, 0.144**, falling with the host from the plate's 0.67 |
| | WebKit | no fade: 0.66 to 0 where it was, the host's value where it goes, over the fold's 91 and 116 ms frames; the glass 0.459 and 0.545 over them | rises to 0.40, then **0.405 and 0.398 in one frame** at the end; the glass **0.671 and 0.653** in the fold's first frame | where it goes never above 0.055: **0.021, 0.047**; where it was 0.404 and 0.341, and the glass 0.289 and 0.244, each over the fold's own frame of 78 and 64 ms, in which the host's fade itself falls that far (the copy shows the host's value times the fade's start, 1) |
| the veil three frames after the fold | Chromium | no fade: 1 to 0 and 0 to 1 in the fold's frame; then the host's fall, at most 0.060 and 0.064 a frame | rises to 0.97, then **0.965 and 0.967 in one frame** at the end; the glass 0.430 and 0.437 | rises to 0.42 and 0.47 and falls with the host; **0.109 and 0.187** at the fade's end (below), where it was 0.161, 0.192; the glass the same as the seat |
| | WebKit | no fade, as in Chromium; then at most 0.142 and 0.159 a frame | rises to 0.99 and 0.93, then **0.992 and 0.925 in one frame** at the end; the glass 0.451, 0.483 | rises to 0.44 and 0.47 and falls with the host; **0.21** (the fade's first frame) **and 0.222** (the host's fall over the 55 ms frame after the fade's end); where it was 0.223, 0.219; the glass 0.245, 0.269 over the 49 and 55 ms frames at the end |

In every read of the cure the seat where the dock goes rises with the fade while the host takes it down, and the plate's glass in the overlap follows the plate's opacity: it never takes the host's end value in one frame, as round 12's overlap copy did (that copy carries the plate's class, so the host's rule set it to 0 under the veil).

**With each frame's own time** (the same two cells read again from 15:18, on the release and the cure, with the host's own values in each row: the frame's time on the document timeline, the host's opacity on the region and on the plate, and the fade's `opacity()` on the seat's face; `readings/r14/<engine>-veil-host-*.json`, `tools/r14/sumhost.py`). In every frame of every read of the cure, in both engines, the seat where the dock goes paints the host's opacity on its region times the fade's strength on its face, to within 0.002, and from the fade's end the host's value. In Chromium the overlap's copy paints the host's opacity on the plate in every frame (to 0.000); in WebKit it is within 0.12 of it in the fold's first frame and 0.027 after, since WebKit reports a running transition's value at the time a row is read, later in the frame than the fade's own read.

| cell | engine | the seat where the dock goes: largest step (its frame) | the host's own value over the same frames: largest step |
| --- | --- | --- | --- |
| the veil 60 ms before the fold | Chromium | 0.072, 0.062 (25, 24 ms) | 0.140, 0.129 (the same frames) |
| | WebKit | 0.029, 0.025 (87, 88 ms) | 0.387, 0.406 (the fold's own frame) |
| the veil three frames after the fold | Chromium | 0.158, 0.150: the fade's own rise over 26 and 25 ms frames; at the fade's end 0.072 and 0.068, where the host's value falls 0.084 and 0.083 over the same frame | 0.149, 0.149 |
| | WebKit | 0.255, 0.239, in the frame after the fade's end, where the host's own value falls 0.260 and 0.243: that row was read 62 and 57 ms after the one before | 0.260, 0.243 |

So the 0.109 and 0.187 at the fade's end in Chromium's first read are that end on the painted read's own clock, whose rows came 30 and 22 ms apart there; by the frames' own time the seat moves at the end by less than the host's own value does. In WebKit the seat moves at the end exactly as the host's value does, and that value falls a quarter of the way in the one frame because the frame is long. The fade's end frame is long in WebKit on round 12 as well (46 to 47 ms in the first read); the release's host value falls at most 0.125 and 0.143 in a frame over 15 to 18 ms frames.

**The shadow** (the same reads; at the folded box from the fold on, the root's shadow alpha plus each glass copy's there times what that copy paints): with the veil set before the fold the cure's largest step is 0.013 and 0.014 in Chromium and 0.062 and 0.040 in WebKit (the release 0.014 to 0.020 and 0.060 to 0.069). With the veil set after the fold, the shadow at the folded box falls **0.046 and 0.051 in one frame at the fade's end in Chromium, and 0.052 and 0.052 in WebKit** (round 12 0.111 to 0.119; the release at most 0.015 a frame). This is what B2's cure leaves: below.

**The fade's own cells beside it** (`readings/r14/<engine>-fold.json`, `-fold-dark.json`, `-kfade.json`, `-rj8-refold2.json`, `-x-ended.json`, `-x-hold-lead.json`; 2 reads per tree):

| cell | engine | round 12 | the cure |
| --- | --- | --- | --- |
| the fold on scroll: the largest one-frame step at either place; the overlap's lowest strength | Chromium | 0.136, 0.136; 1 | 0.150, 0.139; 1 |
| | WebKit | 0.21, 0.21; 1 | 0.21, 0.21; 1 |
| the fold in dark | Chromium | 0.134, 0.128; 1 | 0.138, 0.128; 1 |
| | WebKit | 0.21, 0.21; 1 | 0.21, 0.21; 1 |
| keyframes' shape (Play its one persistent seat), open then close: the largest step | Chromium | 0.073 to 0.122 | 0.068 to 0.084 |
| | WebKit | 0.137 to 0.21 | 0.144 to 0.193 |
| the rim's hand-off, the dock opened again two frames into the fold: the step at the hand-off; the largest over the 9 frames after | Chromium | 0 at 0.862 to 0.902; 0.157 to 0.159 | 0 at 0.843 to 0.900; 0.080 to 0.143 |
| | WebKit | 0 at 0.79; 0.168 to 0.180 | 0 at 0.79; 0.161 to 0.169 (the release, with no fade, 0.885 to 0.908 of the jump in one frame) |
| a CSS entrance the page has ended, the copy at the old place: the largest step | Chromium | 0.149, 0.135 | 0.199, 0.133 |
| | WebKit | 0.21, 0.21 | 0.21, 0.21 |
| a page's 3000 ms animation, the dock opened again two frames in: the copy behind the page; the step at the reopen (the page's own advance over that frame) | Chromium | 0, 0; 16.6, 25.1 ms | 0, 0; 25, 16.6 ms |
| | WebKit | 0, 0; 83, 88 ms | 0, 0; 82, 93 ms |
| the fold with the dock opened again two frames in (`fold-refold`): at the open box, the lowest the seat that ends where it started reaches; the largest step at either place; the overlap's lowest | Chromium | 0.84, 0.906; 0.16, 0.094; 1 | 0.847, 0.905; 0.153, 0.095; 1 |
| | WebKit | 0.79, 0.79; 0.21, 0.21; 1 | 0.79, 0.79; 0.21, 0.21; 1 |

The first frame of every fold reads as before: the seat 0 at its new place and 1 at its old, the glass 0 and 1, the faces 1 and 0.

### B3: a static plate's veil under Reduce Motion

**Cause.** A static dock (`data-backdrop-mode="static"`) paints its plate as the live plate's veil laid over `--card` as an image, `linear-gradient(var(--glass-veil), var(--glass-veil)), var(--card)` (adaptive-legibility.css), and the veil's alpha is the tier the plate lerps on `--dock-expand-t` (dock.css). Under Reduce Motion that scalar takes its new value in the change's own frame, and every plate copy is a clone of the plate under the live root, so it reads the new value too. The fade's paint record (`first()`), the leaving copy's look and the overlap's ease carried `background-color`, `border-color` and `backdrop-filter` only. In the live mode the veil is the background colour, which they carry; in the static mode the colour is `--card` in both postures, so the overlap eased nothing, and the leaving glass, the coming glass and the overlap all painted the new tier from the change's first frame.

**Cure** (`dockMorphMeasure.ts` +21 −13, of which the code is +8 −5 and the rest comments, the README +2 −1, the test +26 −1; `readings/r14/r14-veil-change.diff`):

- the paint record takes the plate's `--dock-expand-t` with its colours;
- every plate copy is cut with `--dock-expand-t` written on it: the plate's new value (`tier`, read in `fade()`), or for the copy that leaves the recorded one, through its look. So each copy keeps the tier it was cut at whatever the dock does next, as it keeps its box;
- the copy that holds the overlap reads its tier from `--dock-t` (`--dock-expand-t: var(--dock-t)`), and its ease carries `--dock-t` from the recorded tier to the new one beside its colours. `--dock-t` is the plate's registered `<number>` (non-inheriting, read only by the plate's own `clip-path`, which a copy sets for itself), so it interpolates where the dock's own unregistered scalar and a gradient image would step; on a change back the hold eases from the `--dock-t` it shows;
- the comments and the README's sentence say so.

The hold is still one copy at full strength, so the overlap never thins and never takes a second backdrop (the plate's ink rule).

**Readings.** The capsule slot critic's `veil` cell as it reads (its `tools/critic-r3/probe.mjs`, copied to `tools/r14/veilcap/` with this lane's trees and the dock alone on each tree; `tools/r14/sumvcap.py`): Reduce Motion, the dock held at the end of its row, device scale 1, Playwright's held clock one 16 ms step a frame; at rest and 14 frames of an expand and of a fold, the mean luminance (of 255) of a band 40 × 3 px, 3 px under the open plate's top edge, its trailing end 30 px inside the open plate's. The largest one-frame step against the band's whole travel over the 15 reads, and their share; the release cuts the whole change in the change's first frame (share 1.00 in every static cell). `readings/r14/<engine>-vcap.json`.

| static backdrop | Chromium: the row at 14:55 | Chromium: the cure | WebKit: the row at 14:55 | WebKit: the cure |
| --- | --- | --- | --- | --- |
| 390, light, expand | 2.81 of 5.93 (0.47), first frame | 0.73 of 3.34 (0.22) | 2.71 of 7.22 (0.38), first frame | 1.10 of 4.59 (0.24) |
| 390, light, fold | **9.57 of 12.69 (0.75), first frame** | 0.96 of 3.33 (0.29) | **8.45 of 12.69 (0.67), first frame** | 1.18 of 4.88 (0.24) |
| 1440, light, expand | 2.71 of 4.72 (0.57), first frame | 0.49 of 2.01 (0.24) | 2.54 of 6.84 (0.37), first frame | 0.97 of 4.30 (0.23) |
| 1440, light, fold | **9.01 of 11.02 (0.82), first frame** | 0.73 of 2.01 (0.36), eighth frame | **7.63 of 11.93 (0.64), first frame** | 1.04 of 4.30 (0.24) |
| 390, dark, expand | 1.61 of 11.40 (0.14) | 1.67 of 11.64 (0.14) | 1.94 of 12.98 (0.15) | 2.05 of 13.15 (0.16) |
| 390, dark, fold | 1.45 of 11.40 (0.13) | 1.84 of 11.48 (0.16) | 1.79 of 12.98 (0.14) | 2.13 of 12.98 (0.16) |
| 1440, dark, expand | 1.48 of 10.46 (0.14) | 1.53 of 10.54 (0.15) | 1.82 of 12.79 (0.14) | 1.96 of 12.80 (0.15) |
| 1440, dark, fold | 1.93 of 10.46 (0.19), first frame | 1.68 of 10.46 (0.16) | 1.76 of 12.79 (0.14) | 2.09 of 12.79 (0.16) |

The row at 14:55 reads the capsule critic's figures for GM-12 alone (9.57 of 12.69 and 9.01 of 11.02 in Chromium, 7.63 of 11.93 in WebKit). On it the band jumps by day to the folded tier's lighter veil in the fold's first frame (224.8 to 234.4 at 390 in Chromium) and comes back down to the folded rest (221.7) as the fade runs, so its travel is two to five times the change. On the cure the band moves from the open rest to the folded rest and its travel is about the release's change, 2.0 to 4.9 levels. By night the tiers differ little and the band's change is the fade's own cross-fade of the glass and its shadow, which the row at 14:55 already eased.

On the change's first frame the probe reads each glass copy's veil: on the row at 14:55 every copy shows the new tier's alpha (0.06 on a fold by day, 0.1 by night); on the cure the copy that leaves shows the old one (0.1 by day, 0.14 by night), the copy that comes the new one, and the hold starts at the old one.

The one share over a third is Chromium's fold at 1440 by day: 0.73 of 2.01 levels, in the fade's eighth frame. There the band lies partly in the overlap (the folded pill is 56 px wide at the trailing end, the band 40 px from 70 px inside the open plate's end) and partly over the open glass alone, which fades out to the page there, and the two parts move on different curves around a small net change (the band reads 224.45, 224.55, 224.51, 224.22, 224.06, 223.75, 223.84, 223.11, 222.90, 222.80). So the same cell was read again with the band parted (`VEIL_BANDS=1`, static backdrop, 15:56 in Chromium and 15:59 in WebKit; `readings/r14/<engine>-vband.json`): `in`, 20 × 3 px at the folded pill's centre, wholly in the overlap the hold covers; and `out`, 40 × 3 px 20 to 60 px before the pill, the open glass alone. The largest step against the change, the release's one-frame step:

| static backdrop | band | the release | Chromium: the row at 14:55 | Chromium: the cure | WebKit: the row at 14:55 | WebKit: the cure |
| --- | --- | --- | --- | --- | --- | --- |
| by day, 390 and 1440, expand and fold | `in` (the veil's tier, held) | 9.46 in one frame (Chromium), 7.83 to 8.43 (WebKit) | **9.46 in one frame (1.00)** | 1.85 and 1.86 of 9.46 (0.20) | **7.83 to 8.09 of 7.83 to 8.43 in one frame (0.96 to 1.00)** | 1.33 of 7.83 to 8.43 (0.16 and 0.17) |
| by day | `out` (the open glass alone) | 1.75 (390) and 7.33 (1440); WebKit 5.21 and 10.52 | on an expand 0.87 of 1.91 (0.46) at 390 and 1.49 of 7.33 (0.20) at 1440; on a fold **9.46 of 11.21 (0.84) and 9.45 of 16.78 (0.56) in its first frame**, the leaving glass taking the folded tier | expand and fold alike, 0.87 of 1.91 (0.46) at 390 and 1.49 of 7.33 (0.20) at 1440 | on an expand 1.00 of 5.21 (0.19) and 2.13 of 10.78 (0.20); on a fold **7.83 of 13.04 (0.60) and 8.17 of 18.95 (0.43) in its first frame** | 1.25 of 5.21 (0.24) at 390, 2.13 and 1.87 of 10.78 (0.20, 0.17) at 1440 |
| by night | `in` | 1.48 and 1.50 in one frame; WebKit 0.27 and 0.30 | 1.48 and 1.50 in one frame | 0.94 and 0.95 of 1.64 (0.57) on an expand, 0.71 of 1.61 (0.44) on a fold | 0.27 and 0.30 in one frame | the band wanders 0.6 to 0.8 of a level over the fade, its largest step 0.52 to 0.83 |
| by night | `out` | 13.2 (390) and 18.21 (1440); WebKit 16.4 and 21.48 | 1.90 to 2.64 (0.14 to 0.16) | 2.06 of 13.2 (0.16), 2.64 of 18.21 (0.15) | 2.44 to 3.17 (0.14 to 0.16) | 2.35 to 3.18 (0.14 and 0.15) |

In the overlap by day the hold's tier now takes 9 frames of no more than a fifth each (234.27, 234.27, 233.39, 232.50, 230.64, 229.90, 229.25, 227.41, 226.57, 225.76, 224.81 on an expand), where the row at 14:55 took the whole 9.46 levels in the change's first frame, as the release does. By night the two tiers are 1.5 levels apart, and a uniform field of 8-bit pixels can only show that in whole levels: the cure moves it in two steps of about a level, a third and two thirds of the way through the fade (41.22, 41.29, 40.35, …, 40.38, 39.65), where the release and the row at 14:55 move it in one. No ease can take a 1.5-level change across in steps under half a level there. In WebKit the two tiers by night are under a third of a level apart in that band, and it wanders by under a level over the fade on the cure. The open glass alone (`out`) moves on the fade's own cross-fade: by day at 390 its whole change is 1.91 levels, and its largest step of 0.87 is in the fade's eighth frame on the cure as on the row at 14:55, which B3 does not touch. The main band's 0.36 at 1440 is the two parts and the pill's rounded end, its edge and its shadow, which lie in it, moving on their own curves; each part reads at most 0.20 there.

**With the live backdrop** the cure and the row at 14:55 read the same in every one of the 16 cells, to the hundredth, in both engines: the change only writes custom properties that the live plate's colour ease already covers. By day the largest share is 0.15 to 0.22. By night in Chromium the band's whole change is 1.1 to 1.7 levels of 255 (the release cuts it in one frame), the fade's cross-fade moves it about a level up and down on the way, and one frame carries 0.97 of 1.75 (0.55) at 390 and 0.96 of 1.69 (0.57) at 1440; the capsule critic read the same cell on round 12's row at 1.55 of 1.81. It is not the veil's, and it is under a level; I record it as read and did not take it further. WebKit by night: 0.17 to 0.22.

**The fade's own cells on the cure** (`tools/r14/chain-v.sh` `final`: the fold in light and in dark, and daraksha's veil set 60 ms before the fold and three frames after it, on `b14-pre` and `b14-cure`, 2 reads each; `readings/r14/<engine>-final-*.json`): the cure reads as the row at 14:55. The fold's largest step at either place: Chromium 0.128 and 0.134 (the row 0.136 and 0.122), dark 0.136 and 0.137 (0.136, 0.133); WebKit 0.21 in every read of both; the overlap's lowest strength 1 in every read. With the veil, the seat where the dock goes paints the host's opacity on its region times the fade's strength to within 0.001 in Chromium and 0.005 in WebKit in every frame of every read of both, as in the reads above.

**The unit test** gains one case: on a fold the glass that leaves keeps `--dock-expand-t: 1` and the glass that comes `0`; the hold reads `var(--dock-t)`, starts at `1`, and its ease carries `--dock-t` from `1` to `0`, paused and stepped on the fade's clock. Over the row at 14:55 it fails (`expected '' to be '1'`) and the other nine pass (`readings/r14/pre-fade-unit.txt`); on the cure all 10 pass (`cure-fade-unit.txt`).

**What it leaves.** A change made during a fade that is not a change back (each copy fades out where it stands and the new box fades in) cancels the hold's ease, and the hold then shows its first keyframe's colour and tier as it fades out, not what it showed. That was so for its colour before this round; it is not read, and a change back, which is how a dock is changed inside 140 ms, does not take that path.

### What the filter brings with it

- **A containing block.** A filter makes its element the containing block of absolutely and fixedly placed descendants, which an opacity does not. So at the new place the fade's filter is on each child of a persistent region, and a rim in the persistent slot, placed against the dock's box, keeps its box. A text node placed directly in a persistent slot, with no element around it, takes no filter, and would show at its new place at full strength in the change's first frame. No consumer places one there (fourier's `#persistent-end`, keyframes' `#persistent` and daraksha's seats each hold a component whose root is the seat), and it is not read. The copy at the old place is placed absolutely, so it is that containing block already.
- **A lens.** A filter on an element, like an opacity under 1, makes it the backdrop root of a lens inside it (morph.css's fence, "NO FILTER ON AN ANCESTOR OF A LENS", is about authored CSS at rest). Round 12's fade set the region's opacity for the same 140 ms. On a bare page (`probe-glass.mjs`, `readings/r14/glass-*.json`), a glass box at `filter: opacity(0.5)` paints as one at `opacity: 0.5` to within 2 levels of 255 in Chromium (mean 0.3) and 1 in WebKit (mean 0), and a glass box at full strength inside a parent at `filter: opacity(0.5)` paints as inside a parent at `opacity: 0.5` to within 1 level in both (means 0.13 and 0). A lens inside a seat in a dock is not read.
- **A host's own filter on a seat.** The fade's filter is the element's own computed filter at the change with `opacity(k)` after it, so a host's filter shows through, held at its value at the change for the 140 ms. A dock icon button's press darkening (`brightness`, at most 4 %, `icon-button.css`) on a persistent seat pressed as the dock changes, or a host's filter transition on a seat, takes its live value when the fade ends. A host filter that itself ends in `opacity()` would be read as the fade's strength. None of these is read.
- **The dock's shadow.** As in round 12, the root's `box-shadow` is off for the fade and the glass copies carry the shadow the root had at the change, now at the plate's opacity. A host that changes the root's shadow during the fade (daraksha's veil turns it off with the plate) has its own value show when the fade ends: the 0.046 to 0.052 step above, at the shadow's darkest point, where the shadow at rest is 0.12 to 0.14. Round 12 stepped 0.111 to 0.119 there. Curing it needs the copies to show the shadow the host's rule gives the root each frame while the root's own is held off, and I found no way to read that value without lifting the hold; it is not taken this round.

### What a copy does with each kind of animation in the region, at the fold

As round 12's table (`r12/ROOT.md`), with one change: each runs or holds for as long as the copy is in the page, and is cancelled with it when the copy is taken away (B1).

| the region's animation at the fold | the copy, at the old place, while it fades |
| --- | --- |
| a page's, running (script, CSS animation or CSS transition) | runs on from the page's start time at the page's rate |
| a page's, running but not yet started | starts with it on the next frame |
| a page's, paused, or finished with a fill forwards | held at the page's time |
| a page's, finished with no fill forwards, or idle | none; the copy's own start of a CSS animation is cancelled |
| a page's on a scroll timeline | the copy's own, from the page's stylesheet, on the same scroll |
| a page's on a timeline of its own | held at its time |
| glass's own (a rim's glide) | held at its time, and taken back on a change back |
| a host's opacity transition set on the region while the copy fades (a veil) | the copy's own, from the page's stylesheet: the copy carries the region's classes |

The last row is new to the table and read this round (the veil set three frames after the fold, the copy at the open place).

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`) gains two cases. One: a page's loop on the seat, a fold, a change back; the copy left at the old place is out of the document and every animation that was on it is idle, and so is every animation on the copies at the fade's end. Two: the host sets the plate's and the seat's opacity to 0.4 while the fade runs; the plate's copies take 0.4 in the next frame, the fade's strength is an `opacity()` filter on what the seat holds, and at the end the plate and the seat keep the host's 0.4 and the filter is gone. Over round 12's source both fail (`expected 'running' to be 'idle'`, `expected '0' to be '0.4'`) and the seven before pass (`readings/r14/r12-fade-unit.txt`); on the cure all 9 pass (`cure-fade-unit.txt`).

### What round 12 left, as it stands

The residual paragraphs of `r12/ROOT.md` ("What S1 leaves") stand: a write the page makes after a change is not copied; the hand-off frame moves the page's animation by that frame's own advance; an animation on a timeline of the page's own is held; the clone's own effects (a `<canvas>` copies blank, an `<iframe>` or `<video>` loads again, a custom element runs its connected callback).

## GM-5: the rim draws a scroll in its frame and glides a jump

Landed on `release/11.2.0` as `49cc730ea`, byte for byte `rows/GM-5.patch` (`6372b3b2…`). The rim's own test files pass on the cure (below). Its jump and stream cells were not read again; this round reads the rim only in the fade (its copy and its hand-off).

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`). Its tests pass on the cure (below).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`). Round 6 and its critic read it in both engines (`r7/ROOT.md`). Not read again.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel or deck file changed between `d515ec44b` and `b172fbfed`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. Neither port changed this round (`o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`). GM-12 is not ported: the line has no fade.

- **`o29/GM-5.patch`** is the release row with the line's `0s` clock under Reduce Motion; its `.vue` is byte-identical to the release row's. Round 7 and its critic read it on the line in both engines, and the round-13 critic type-checked it and ran its test files there again (52 of 52). **Sound to port: yes**, with the five cases the release's commit names.
- **`o29/GM-6.patch`** is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's suite, like for like (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): 2677 tests without the ports and 2680 with them, the same 38 failing names in both. No new failure from the ports.

## Unit suites on the release

- The fade's test file: 10 of 10 pass on the cure (`readings/r14/cure-fade-unit.txt`, 15:33); over round 12's source the two cases B1 and B2 added fail and the seven before pass, and over the row at 14:55 the case B3 added fails and the nine before pass (above).
- The lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror, `tools/r14/units.sh`, then `units-v.sh` on the cure from 15:33, each under `guarded --light`): the cure 41 files, 391 passed, 1 expected fail, 1 skipped; round 12's row 41, 388, 1, 1; the release 40, 381, 1, 1 (`readings/r14/b14-*-units.txt`). The skip is `dock-trigger-subpath.test.ts`, which waits on a built `dist/`.
- The src type-check on the cure is clean (`cure.tsc-src.txt`, 15:30); the test type-check has the release's 2 errors, both in `FourierField.smoke.test.ts`'s self-import of a subpath that resolves only once `dist/` is built (`cure.tsc-test.txt`).
- The cure's whole suite (`tools/suites.sh` under `guarded`, 16:01 to 16:04, `readings/suites/r14-cure.*`): the src type-check clean, the test type-check the release's 2 errors, and against the release at `b172fbfed` (round 12's `r12-base` run, `tools/r11/suite-diff.mjs`) 2884 tests against 2874, 39 failing in both, the same 42 failing names; none fails only on the cure. The 10 more are the fade's test file.

## Where this lane meets the others

LANDING.md has the stacks (`readings/r14/stack.txt`). On `b172fbfed` the one other lane's patch that still applies forward is the sheet lane's `cure.patch` (`5d200f87…`); GM-12 applies alone, over it and under it, and they share no file. The surfaces lane's four, GM-4b, GM-8, GM-5 and dock-safari's `landing-11.1.3.patch` reverse-apply. `cure.patch`, `rows/GM-12.patch` and `b14-cure`'s src and tests give one tree (`4034c81b…`; at 14:55, before B3, `dc7d7a2f…`). The capsule slot's `M-26.patch` (`6af83e43…`, cut over round 12's GM-12) does not apply over this round's; a three-way merge meets seven places in `dockMorphMeasure.ts`: four where M-26 handles the capsule's plate by its opacity as round 12 handled the dock's, and three where B3's tier meets M-26's `copy()`, overlap loop and hold. LANDING names every line of GM-12 that moved this round and the re-cut at each (`readings/r14/capsule-over-gm12.txt`).

## Trees and readings

**Readings.** `readings/r14/` holds every browser read of the round (each named `<engine>-<cell>.json`, with its part's log), the chain log, the build log, the cut, the stack and capsule checks, the units, the fade test on each row, the type-checks, the change against round 12's row (`r14-change.diff`) and B3's change alone (`r14-veil-change.diff`). `readings/r14/r14-pre-veil-GM-12.patch` is the row as written at 14:55, and `stack-1455.txt` the stack read then. `readings/r14/sums.txt` has every figure above (`tools/r14/sums.sh`). `readings/r14/r12-GM-12.patch` is round 12's row as this round's trees took it.

**Trees.** `trees/b14-base`, `b14-r12`, `b14-pre` and `b14-cure` (29 to 30 MB each) hold archives of the release, with round 12's row, the row at 14:55 or this round's, each tree's witness pages, and nothing of any branch; their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused `rm -rf` of `b14-pre` by literal path at 16:04; I did not try another way, nor the other three. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. The trees of earlier rounds in `trees/` are not this round's.

## Deviations

- B3 came into the round at 15:22, after the row had been written at 14:55. It is cured on top of B1 and B2 in the same tree, and the row at 14:55 is kept as the control (`b14-pre`), not round 12's.
- B3 is witnessed on the capsule slot critic's own page and probe, as that critic read it (device scale 1, Playwright's held clock), so its figures compare with that critic's; this lane's painted probe reads strengths, not a veil's luminance.
- The brief's line for B3 is that no frame takes more than a third of the change. Every static cell of the cure is under it but one, Chromium's fold at 1440 by day (0.36 of a 2-level change, B3 above), and the live cells by night in Chromium, which B3 does not touch, read 0.29 to 0.57 of a 1 to 2 level change on the row before it as on the cure.
- The cure's whole suite, begun at 15:20, was ended by the orchestrator's stop at 15:22 and run again on the final cure (below).

## Not run

- After B3's change the leak cells, the resting page, keyframes' shape, the rim's hand-off, the ended entrance and the page's 3000 ms animation were not read again; B3 adds no animation (the hold's ease carries one more property), and a copy is still dropped with every animation on it. The fold and daraksha's veil were read again (above).
- The `veil` cell with a capsule: that is the capsule slot's re-cut over this row.
- A change made during a fade that is not a change back (B3, "What it leaves").
- The hold's tier ease on a browser that does not animate a registered custom property: the dock's own morph rides the registered `--dock-morph-t` already, so such a browser is outside what the dock supports today; not read.
- GM-5, GM-4b and GM-8 have landed and were not read again this round, nor were the ports for atlas's line (unchanged).
- Safari itself (no `safaridriver`, by the brief), and frame cost (no GPU lane). Playwright's WebKit is the engine build, not the app.
