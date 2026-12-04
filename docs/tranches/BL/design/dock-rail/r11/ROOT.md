# Dock and rail: root

Round 11 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`). It answers the round-10 critic (`critique.md`, "Round 10") and builds the orchestrator's ruling on GM-12's hand-off (2026-12-04 09:10). Round 10's record and patches are under `r10/`, round 9's under `r9/`, and so on back to `r1/`.

**Base.** `release/11.2.0` at `908a3d985`, read from `~/Programming/.glass-release-1120` with `git log` at 09:07 and again at 09:53: unchanged. GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`) are in it, each with the patch-id of its row. Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`); its release form `0f76cef5b` is an ancestor of `908a3d985`. Atlas's line is still at `c51ee18a6`.

**Trees.** Each an archive of `908a3d985` with docs/ left out, its own git root, `node_modules` a link to the main checkout's (`tools/r11/tree.sh`).

- `b11-base`: the release. The control.
- `b11-r10`: the release with round 10's `rows/GM-12.patch` (`e13f30fb…`) committed. The control for the ruling.
- `b11-cure`: the same as `b11-r10`, then this round's change. `rows/GM-12.patch` and `cure.patch` are its diff against its root (`tools/r11/cut.sh`); they are the same file (`4fea6c25…`).

**Witness.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`; the runs went one after another (`tools/r11/chain2.sh`, `readings/r11/chain.log`). WebKit was queued first at 09:16 (`chain.sh`); at 09:19, while it still waited on the machine's WebKit lock behind another lane's run and before any browser of it had started, I stopped it and ran Chromium first: its four runs 09:19 to 09:29. WebKit's four runs followed, 09:29 to 09:54; the first and second waited on the WebKit lock behind other lanes' runs (09:29 to 09:40, and 09:43 to 09:46), and each started its browser only once it held the lock. Chromium's late hold cell ran last, 09:54 to 09:55 (`tools/r11/chain3.sh`). The guard refused or stopped no run. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

- The page: the round-7 critic's, as rounds 9 and 10 used it (`tools/r10/slim`), built from each tree's own source under `guarded --light` (`tools/r10/build-all.sh`, `readings/r11/build.log`). Each bundle carries its tree's hand-off: the cure's has the mark in its own chunk (`ownAnimation-*.js`, one `WeakSet`, imported by the rim's chunk and the dock's) and `getAnimations({subtree:!0}).filter(…)` in the region loop; round 10's has neither.
- The probes, as they stand: the round-10 critic's `probe-x.mjs` (`tools/critic-r10/`), round 10's painted probes (`tools/r10/painted/`) and its frame-read probes (`tools/r10/`), run from where they are on this round's trees (`tools/r11/engine-p.sh`, `engine-f.sh`). One probe of mine, `tools/r11/probe-xh.mjs`: `probe-x.mjs` with one more mode, `hold` (the page's animation, as in `probe-x`, with no write by the page after the reopen), and two more fields per painted frame, the time each region copy of the seat holds of that animation and the real seat's place (`tools/r11/engine-h.sh`).
- **Two reads.** The painted read takes each frame's row from a `ResizeObserver` on a 1 px beacon the sampler's callback resizes, after the frame's animation-frame callbacks, style and layout: what the frame paints. The frame read takes it in an animation-frame callback registered before the change, which can run before the fade's own. Each figure below names its read. `probe-x.mjs` and `probe-xh.mjs` have the painted read only.

Every figure below is in `readings/r11/sums.txt` (`tools/r11/sums.sh`).

## The ruling and round 10's critique, item by item

1. **B1 and the ruling: the hand-off takes up only glass's own animations.** Built as ruled. Glass marks the animations it makes in a module-private `WeakSet` (`src/composables/motion/core/ownAnimation.ts`, two functions, not on any published subpath); the rim marks its glide where it starts it. The region loop notes, holds and hands back only marked animations, and the fade's tick sets only those each frame. Every other animation in the region is left alone: the hand-off never pauses, plays, finishes, seeks or sets the time of one, during the fade or after it. Gone with it: the per-frame write and the `handed` entries for a page's animations, and the copy's `drew` notes of them. The copy still clones each animation in the region and holds it where it stood, as before. What the ruling leaves, a page's animation in a seat moving on at the hand-off by what it ran since the dock changed, is read below.
2. **Witnesses.** In both engines on the three trees: `probe-x` `-lead` (seek, restart, reverse) and its 600 ms cells; `probe-s` (`css` at 400 and 30 ms, `pause`, `fin`); `probe-p` (`RJ_PAUSED=1`, paused at 300); the rim's `RJ_REFOLD=2` and `3`; the fold reopened, the fold and keyframes' shape; and `probe-xh`'s `hold` cells. Painted and frame reads, as named.
3. **The unit model.** A page's animation is never written to, in every case the test sets up (running, paused, a loop, ended, begun since, and paused, sought, restarted and reversed by the page during the fade); glass's own glide is handed back (below).
4. **S1, a page's seek.** ROOT's line ("the next frame sets it back to the fade's") is gone: under the ruling a page's seek stands. Read: `seek` below.
5. **S2, the compositor.** The claim is dropped. What it described, a page's opacity or transform animation set each frame by the fade, no longer happens. The one animation the hand-off still sets each frame is the rim's glide, which animates a custom property (`--_scroll-progress-rim-lag`). I did not read a compositor.
6. **S3, the sheet lane's hash.** LANDING names the sheet lane's `cure.patch` as read at the end of this round. It moved twice during the round (`bad1cb25…` at 09:15, `45924a80…` at 09:21); at 09:57 it is still `45924a80…`. That patch is now cut over the surfaces lane's `r203` (its LANDING has it land after `r203`), so on the bare head it applies neither way. Over `r203` it applies, and GM-12 applies before both, between them and after both; the two share no file (`tools/r11/sheet.sh`, `readings/r11/sheet.txt`).

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame. Round 10's hand-off took up every running animation in a carried region, a page's included, and set its time each frame on the fade's clock, so a page's own seek, restart or reverse during the fade was written over. | Round 10's fade, with the hand-off scoped to the animations glass makes, marked where glass makes them. A page's own animations keep the page's clock. |
| GM-5 | Every new value restarted a clip-path glide on the dock spring. | Landed as `49cc730ea`. This round marks its glide as glass's own (GM-12's patch). |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

**Cause of B1.** Rounds 8, 9 and 10 each found a new way the hand-off on a change back overrode a page's own animation: `finish()`, then `pause()` and `play()`, then a per-frame time write over the page's seek, restart or reverse. Each round's cure moved how the hand-off held the page's animation; none moved what it held. The hand-off took every running animation in the region, so whatever means it used was a write to an animation the page owns. The cause is the scope.

**Cure** (`readings/r11/r11-change.diff`):

- `ownAnimation.ts` (new, 18 lines): a module-private `WeakSet<Animation>`, `ownAnimation(a)` to mark and return one, `isOwnAnimation(a)` to ask;
- the rim (`ScrollProgressRim.vue` +8 −4): its glide's `el.animate(…)` is wrapped in `ownAnimation(…)`, with one import and one sentence in the glide's doc comment;
- `dockMorphMeasure.ts` (+22 −19): the copy's `holds` records only marked animations; the fade's tick notes only marked animations a region begins while its copy shows; the change back's loop takes only marked ones from the region; the comments say so. `handed` (`[animation, at]`), the per-frame write and the guards in the loop are round 10's, now reached only by glass's own glide;
- the README's change-back sentence: the region takes up glass's own animation (a rim's glide) from its copy; the page's own are never paused, played, finished or set to a time, and keep the page's clock.

**What "the fade's own" comes to.** The ruling names the rim's glide and the fade's own. The fade's own animations never reach the hand-off: the region's fade in is cancelled by `letGo()` before the region loop runs, and a new one starts from the copy's strength, which is how a region takes up its strength (round 8's); the animations the copies hold run on the copies, which are not regions. So the glide is the one animation marked. Marking the fade's own too would change nothing the hand-off reads, so I left it out.

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`). Its model of the Web Animations API now counts every script write to an animation (a time set, `pause()`, `play()`, `finish()`, `cancel()`, `reverse()`), models the playback rate and `reverse()`, and clears a paused hold on `cancel()`, as the engines do (the round-10 critic's note). Six cases:

1. the page's own animations, whatever their state (paused at 300, running, a loop, one ended before the change back, one begun since the copy): after a fold and a change back two frames in, each has the time the page's clock gives it, the paused one is at 300, the ended one stays finished, the copies go within 11 frames, and the fade made no write to any (the paused one's two writes are the page's);
2. the page's own pause, seek, restart (`cancel()` and `play()`) and reverse, two frames after the change back: 20 frames later each is where the page's clock puts it (paused where paused, 320, 320, and 320 back from where it turned), and the only writes are the page's (1, 1, 2, 1);
3. glass's own glide (1000 ms, marked) is handed back at the copy's time, the change's first frame carries none of the fade, a 40 ms frame carries a 30-a-second one, the copies go within 11 frames, and it runs on the page's clock after;
4. glass's own glide (40 ms) that has ended since the copy runs again from the copy's time and ends;
5. and 6. glass's own glide begun since the copy, ended or not, starts from 0 in step with one the copy held.

On round 10's source, cases 1 and 2 fail (`readings/r11/r10-fade-unit.txt`: the running one at 160 where the page's clock gives 208; the sought one at 1136 where the page put it on to 320) and 3 to 6 pass. On the cure all 6 pass (`cure-fade-unit.txt`).

**Readings: a page's own write to its animation during the fade** (the round-10 critic's `probe-x.mjs`, painted read; a Web Animation on the trailing persistent seat, translate 0 to 6 px; the ring at 30 % jumps to the end in the scroll that folds the dock, the dock is opened again two frames in, and two frames after that the page writes; `-lead`: 3000 ms long, run 800 ms before the jump; 2 reads per tree; the critic's `sumx.mjs`):

| cell | engine | the release | round 10 | the cure |
| --- | --- | --- | --- | --- |
| `seek`, `-lead`: the time the frame after the write, 150 ms after it, and at 1.6 s | Chromium | 0 and 0; 150 and 151.7; 1558.3 and 1560 | 825 and 825.9; 975.3 and 975.8; 2365.4 and 2367.4 | **7 and 8.3; 150.4 and 158.3; 1558.3 and 1550** |
| | WebKit | 0 and 0; 150 and 150; 1482 and 1483 | 0 (the write's own frame) and 801; 954 and 934; 2294 and 2285 | **12 and 12; 145 and 146; 1495 and 1495** |
| `restart`, `-lead` (`cancel()` and `play()`): the same | Chromium | 0 and 0; 141.8 and 141.7; 1550.2 and 1550 | 833.1 and 825.1; 974.7 and 966.9; 2366.4 and 2358.4 | **0 and 0; 149.9 and 150; 1540 and 1550** |
| | WebKit | 0 and 0; 150 and 151; 1482 and 1483 | 0 and 0; 936 and 937; 2302 and 2287 | **0 and 0; 147 and 151; 1496 and 1503** |
| `rev`, `-lead`: frames still moving forward after `reverse()`, and how far past the turn | Chromium | 0, 0 ms; back from 8.9 and 9.1 ms after | 16 and 15, 133.4 and 125 ms | **0, 0 ms; back from 8.5 and 9.2 ms after** |
| | WebKit | 0, 0 ms; back from 16 and 19 ms after | 8 and 8, 132 and 134 ms | **0, 0 ms; back from 16 and 17 ms after** |
| the 600 ms cells (begun with the jump): `seek`, `restart`, the time the frame after the write; `rev`, frames forward | Chromium | `seek` 0 and 0; `restart` 0 and 0; `rev` 0 frames | `seek` 16.7 and 23.3; `restart` 16.4 and 25; `rev` 15 and 15 frames, 124.9 and 124.7 ms past | **`seek` 8.3 and 6.3; `restart` 0 and 0; `rev` 0 frames** |
| | WebKit | `seek` 0 and 0; `restart` 0 and 15; `rev` 0 frames | `seek` 18 and 0; `restart` 0 and 28; `rev` 0 frames (it reaches 0 and ends, as the round-10 critic read) | **`seek` 15 and 0; `restart` 0 and 0; `rev` 0 frames** |

On the cure each write stands as the page made it, as on the release, in both engines: 150 ms after a seek or a restart the animation is 145 to 158 ms on, and at 1.6 s within 21 ms of the release's, by when in the cell the page wrote (in WebKit the page wrote about 10 ms sooner after the jump on the cure). Round 10 cut the sought and the restarted animation forward by about 0.8 s within a frame or two of the write and ran the reversed one on for the fade's length. Where the frame after the write reads 6 to 15 ms rather than 0, it is a frame of the page's own clock after the write, read later in that frame on the cure than on the release.

**Readings: the site cells** (round 10's `probe-s.mjs` and `probe-p.mjs`; times in ms; 2 reads per tree):

| cell | engine, read | the release | round 10 | the cure |
| --- | --- | --- | --- | --- |
| `css`: a CSS loop and a once-through in the persistent seats, paused by the page's stylesheet 400 ms after a reopen two frames in; at 700 and 800 ms | Chromium, painted | paused, 741.7 and 741.7 | paused, 708.4 and 716.7 | **paused, 732.1 and 741.7** |
| | Chromium, frame | paused, 750.1 and 741.8 | paused, 716.7 and 724.9 | **paused, 741.8 and 742.5** |
| | WebKit, painted | paused, 800 and 783 | paused, 686 and 692 | **paused, 784 and 782** |
| | WebKit, frame | paused, 800 and 783 | paused, 689 and 720 | **paused, 766 and 797** |
| the same, paused 30 to 33 ms after the reopen, while the fade runs | Chromium, painted | paused, 374.8 and 375 | paused, 351.3 and 352.9 | **paused, 373.6 and 375** |
| | WebKit, painted | paused, 417 and 417 | paused, 312 and 307 | **paused, 401 and 401** |
| `pause`: a 600 ms Web Animation begun with the jump, paused by the page two frames after the reopen; its state at 1.6 s | Chromium, painted | paused at 16.6 and 16.6 | paused at 8.3 and 8.3 | **paused at 50.3 and 26.6** |
| | Chromium, frame | paused at 16.7 and 17.2 | paused at 8.4 and 7.9 | **paused at 16.3 and 51.3** |
| | WebKit, painted | paused at 85 and 100 | paused at 5 and 11 | **paused at 83 and 84** |
| | WebKit, frame | paused at 98 and 99 | paused at 10 and 5 | **paused at 102 and 82** |
| `fin`: a 60 ms one ended before the reopen (12 frames in in Chromium, 6 in WebKit); its `finish` events, and its state at the reopen | Chromium, painted | 1; finished | 2; running at 0 | **1; finished** |
| | Chromium, frame | 1; finished | 2; running at 0 | **1; finished** |
| | WebKit, painted | 1; finished | 2; running at 0 | **1; finished** |
| | WebKit, frame | 1; finished | 2; running at 0 | **1; finished** |
| `RJ_PAUSED=1`: the round-8 critic's 1000 ms one paused at 300, and a 600 ms one begun with the jump; the paused one; the 600 ms one's `finished`, from the jump | Chromium, painted | – | paused at 300; 632.7 and 642.1 | **paused at 300; 610.6 and 610.1** |
| | Chromium, frame | – | paused at 300; 626.8 and 635.6 | **paused at 300; 628.9 and 617.5** |
| | WebKit, painted | – | paused at 300; 693 and 695 | **paused at 300; 613 and 609** |
| | WebKit, frame | – | paused at 300; 708 and 706 | **paused at 300; 608 and 626** |

On the cure the page's CSS animations stop at the release's times (in this table round 10 took them back by 17 to 33 ms in Chromium and by 80 to 115 ms in WebKit, the frame read's taken less the reopen's time). WebKit's frame read spreads more because the stylesheet's pause is timed from the reopen, and the reopen landed 48 to 84 ms after the jump: less that, the paused times are 730 and 717 on the release, 718 and 729 on the cure, and 638 and 636 on round 10. The page's pause holds where the page paused it, at the page's time; the 60 ms one that ended before the reopen fires `finish` once, as on the release (round 10 ran it again and fired it twice); and the 600 ms one in `RJ_PAUSED=1` ends at its own time, as on the release (round 9 read 607 and 621 with no reopen). Where the cure's `pause` time differs from the release's, it is the page's clock at the moment the page paused it (the pause lands 2 to 12 ms after the reopen; the page's 600 ms one is at its time then).

**Readings: what the ruling leaves, a page's animation in a seat at the hand-off** (`probe-xh.mjs`, `hold`, painted read; the same animation, no write by the page; at the seat's open box, the time the copy there held in the last painted frame before the reopen, and the seat's own time in the reopen's painted frame; `tools/r11/sumh.mjs`; 2 reads per tree):

| cell | engine | the release | round 10 | the cure: the step at the hand-off, ms of the animation's time (px of its 6 px) |
| --- | --- | --- | --- | --- |
| 3000 ms, run 800 ms before the jump; a reopen two frames in | Chromium | no copy: the seat comes back from the folded place to the open one (139 px) in the reopen's frame | 0 (taken back to the copy's time) | **16.6 and 8.3 (0.033 and 0.017 px)** |
| | WebKit | no copy; the seat comes back 139 px in the reopen's frame | 0 | **63 and 61 (0.126 and 0.122 px)** |
| the same, a reopen seven frames in (41 to 54 ms after the fold's frame in Chromium) | Chromium | as above | 0 | **51.1 and 50.1 (0.102 and 0.1 px)** |
| | WebKit | as above | 0 | **132 and 133 (0.264 and 0.266 px), the reopen 85 and 88 ms after the fold's frame** |
| the same, a reopen late in the fade (12 frames in in Chromium, 6 in WebKit) | Chromium | as above | 0 | **100 and 108.3 (0.2 and 0.217 px), the reopen 92 and 102 ms after the fold's frame** |
| | WebKit | as above | 0 | **117 and 117 (0.234 px), the reopen 68 and 70 ms after the fold's frame** |
| 600 ms, begun with the jump; a reopen two frames in: the copy and the seat in the reopen's frame, then the seat's time over the next painted frames | Chromium | no copy; 0, then 8.4 and 8.4, 16.5 and 16.7 | 0 and 0, then 0 and 0, 8.2 and 8.2 | **0 and 0 (a step of 0), then 24.6 and 16, 33 and 25.1** |
| | WebKit | no copy; 57 and 58, then 83 and 83, 85 and 85 | 0 and 0, then 0 and 0, 5 and 6 | **0 and 0, then 40 and 42 (a step of 40 and 42, 0.4 and 0.42 px), then 70 and 74, 81 and 81** |

The step is what the page's clock ran between the copy's time (the fold) and the reopen's frame, and it is the whole of what the ruling leaves: the copy shows the page's animation held at the fold, and the seat that comes back shows it where the page's clock has it. In these cells it is 8 to 108 ms of the animation's time in Chromium and 40 to 133 ms in WebKit, and it grows with how late in the fade the change back comes. At 30 frames a second or more the fade's clock is the page's, so the step is at most the fade's 140 ms and the reopen's frame; where frames come slower the fade runs longer on the page's clock, and the step with it. How far that moves a seat's content depends on the animation: these move 6 px over 3 s, so under half a pixel. After the hand-off the seat's animation runs on the page's clock, so a long frame (the change back's own layout and paint) carries it by that frame's length, as it carries every animation on the page; round 10 held it to the fade's step there (0 in the change back's first frame).

**Readings: the rim's hand-off** (round 10's `sum9.mjs`; the cells where a reopen hands the rim's glide back; the ring at 30 % jumps to the end in the scroll that folds the dock, the dock opened again by script n frames in; at the open box, what that place draws per frame, the copy there and then the real rim; 3 reads per tree but the site cell's 2):

| engine | cell | read | the release | round 10 | the cure |
| --- | --- | --- | --- | --- | --- |
| Chromium | reopen 2 frames in | painted | no fade: the old box is empty from the fold, and the rim cuts back into it at full strength; at most 0.079 to 0.094 a frame after | 0 at 0.956 to 0.957, then at most 0.079 to 0.091 | **0 at 0.947 to 0.964, then at most 0.08 to 0.095** |
| | | frame | as above, 0.079 to 0.093 | 0, then 0.106 to 0.183 | **0, then 0.112 to 0.113** |
| | reopen 3 frames in | painted | – | 0 at 0.85 to 0.906, then 0.078 to 0.093 | **0 at 0.847 to 0.906, then 0.079** |
| | | frame | – | 0, then 0.079 to 0.113 | **0, then 0.112 to 0.113** |
| | `RJ_PAUSED=1`, 2 frames in | painted | – | 0 at 0.897 to 0.951, then 0.079 to 0.093 | **0 at 0.956, then 0.079 to 0.08** |
| | | frame | – | 0, then 0.109 to 0.111 | **0, then 0.112 to 0.113** |
| WebKit | reopen 2 frames in | painted | no fade; the rim comes back 0.462 to 0.481 of the jump on from where the old box last drew it, at full strength; then 0.235 to 0.244 | 0 at 0.79, then 0.169 to 0.18 | **0 at 0.79, then 0.16 to 0.18** |
| | | frame | as above; then 0.245 to 0.272 | 0, then 0.24 to 0.258 | **0, then 0.249 to 0.258** |
| | reopen 3 frames in | painted | – | 0 at 0.722, then 0.161 to 0.178 | **0 at 0.714 to 0.722, then 0.165 to 0.18** |
| | | frame | – | 0, then 0.214 to 0.222 | **0, then 0.196 to 0.222** |
| | `RJ_PAUSED=1`, 2 frames in | painted | – | 0 at 0.79, then 0.161 to 0.162 | **0 at 0.79, then 0.166 to 0.177** |
| | | frame | – | 0, then 0.275 to 0.303 | **0, then 0.285 to 0.312** |

Steps are shares of the jump: the hand-off step at the strength drawn, and the largest step over the 9 frames after. The rim keeps round 8's result, and reads as round 10's row in both engines and both reads.

- The step at the hand-off is 0 in every read.
- After it, the painted read (what the screen shows) has at most 0.095 of the jump a frame in Chromium and 0.18 in WebKit, about a sixth.
- The frame read has at most 0.113 in Chromium. In WebKit it has 0.196 to 0.312 on the cure and 0.214 to 0.303 on round 10's row, all in the change back's first two frames, which run 27 to 40 ms and then 3 to 14 ms there (`tools/r11/rimsteps.mjs`). The painted read draws 0 in those two frames on both trees, so the frame read sees the glide at the page's time before the fade's callback sets it back, as round 10 found in Chromium. Over the 15 to 19 ms frames after them, the cure's steps in that read are at most 0.176. The release, with no fade, reads 0.245 to 0.272 there, in a frame of 25 to 30 ms.

**Readings: the fade with no page animation** (round 10's `sum.mjs`; round 10's row and the cure, 2 reads each). No region on these pages holds an animation of the page's or a glide, so the change does not reach them, and the two trees read alike. Per place, the largest one-frame step of a fade:

| cell | engine, read | round 10 | the cure |
| --- | --- | --- | --- |
| the fold reopened two frames in | Chromium, painted | 0.044, the seat's place lowest 0.956, the overlap at 1 | **0.044, 0.956, the overlap at 1** |
| | Chromium, frame | 0.149 to 0.15, lowest 0.85 to 0.851, at 1 | **0.147 to 0.149, 0.851 to 0.853, at 1** |
| | WebKit, painted | 0.21, lowest 0.79, at 1 | **0.21, 0.79, at 1** |
| | WebKit, frame | 0.21, lowest 0.79, at 1 | **0.21, 0.79, at 1** |
| the fold | Chromium, painted | 0.114 to 0.127, the overlap at 1 | **0.072 to 0.114, at 1** |
| | Chromium, frame | 0.151, the overlap at 1 | **0.149 to 0.15, at 1** |
| | WebKit, painted | 0.21, at 1 | **0.21, at 1** |
| | WebKit, frame | 0.21, at 1 | **0.21, at 1** |
| keyframes' shape, open and close | Chromium, painted | 0.068 to 0.078, the overlap at 1 | **0.069 to 0.078, at 1** |
| | Chromium, frame | 0.068 to 0.076, at 1 | **0.073 to 0.081, at 1** |
| | WebKit, painted | 0.136 to 0.154, at 1 | **0.138 to 0.153, at 1** |
| | WebKit, frame | 0.137 to 0.155, at 1 | **0.138 to 0.146, at 1** |

In each the first frame shows the seat 0 at its new place and 1 at its old, and the glass 0 new and 1 old; keyframes' box changes width in one frame (223 px) and the copies carry it, as since round 6.

**Residuals**, as round 10 named them, with this round's:

- the overlap's outline shows for one frame at a close's start and an open's end;
- a change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole; a region that moved in the first change and not the second steps from where its fade-in stood to full;
- `DockCrossfade` faces still swap at once under Reduce Motion;
- the copies keep every attribute but ids and names, so a test that finds a seat by its test id may find two for the fade's length;
- the fade runs on the page's frames: where frames come slower than 30 a second it takes longer than 140 ms, as the dock's springs do, and in a hidden tab it waits for the tab to show;
- the rim's own glide at its new box runs on the page's clock: the fold's late frame moves it by up to about half of a jump in WebKit, while the rim there is at 0 strength on both sides of that step;
- new this round, the ruling's: on a change back inside the fade, a page's animation in a seat or a rim moves on at the hand-off from what its copy held (its time at the fold) to where the page's clock has it, by the page's time from the fold to the reopen (above); and after the hand-off a long frame carries it on the page's clock;
- the rim's glide only: one that has ended by the change back goes back and ends again, so its `finish` event fires a second time (nothing in glass or a site listens to it); one that the page's clock carries past its end inside a frame later than 1/30 s is then `finished`, and the hand-off leaves it there, ending up to that frame's excess early;
- a second jump of the rim that lands after a reopen, inside the fade, raises the old place above its value for a few frames (round 10's reading; this round changes nothing the glide does);
- the per-frame note is one `getAnimations({ subtree: true })` per carried region per frame, for the fade's length only.

Round 10's residuals that this round removes: a page's animation ending later after a change back; its `finish` firing twice; a page's own animation-frame callback reading a taken animation ahead of what the frame paints; the compositor back-step (S2 above); a page's seek during the fade set back; and one begun since that the page started partway going back to its start.

## GM-5: the rim draws a scroll in its frame and glides a jump

Landed on `release/11.2.0` as `49cc730ea`, byte for byte `rows/GM-5.patch` (`6372b3b2…`); its patch-id is the commit's outside docs/. GM-12 now adds the mark to its glide (above), which changes nothing the rim draws: the rim's own test files pass on the cure (below). Its jump and stream cells were not read again.

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`). Its tests pass on the cure (below).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`). Round 6 and its critic read it in both engines (`r7/ROOT.md`). Not re-read: it is in the base.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel file changed between `d515ec44b` and `908a3d985`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. Neither port changed this round (`o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`); both apply on the line alone and in turn (`readings/r11/o29-apply.txt`). GM-12 is not ported, and the mark is not in `o29/GM-5.patch`: the line has no fade to read it.

- **`o29/GM-5.patch`** is the release row with the line's `0s` clock under Reduce Motion; its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s. On the line's source with both ports, round 7 and its critic read none of 36 WebKit and 18 Chromium jump cells drawn whole, and the streams drawn with the page (0 % behind, 0 ms on). **Sound to port: yes**, with the five cases the release's commit names.
- **`o29/GM-6.patch`** is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's suite, like for like (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): on the same archive of the line, 2677 tests without the ports and 2680 with them, the same 38 failing names in both; the 3 more tests are the ports'. The src type-check is clean with the ports, and their test files pass 52 of 52. No new failure from the ports.

## Unit suites on the release

- The fade's test file: 6 of 6 pass on the cure; on round 10's source, 2 of 6 fail (above).
- The lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror, `tools/r11/units.sh`, each under `guarded --light`): the cure 41 files, 387 passed, 1 expected fail, 1 skipped; round 10's row 41, 387, 1, 1; the release 40, 381, 1, 1 (`readings/r11/b11-*-units.txt`).
- The src type-check on the cure is clean (`cure.tsc-src.txt`); the test type-check has the release's 2 errors, both in `FourierField.smoke.test.ts`, and none in the fade's test (`cure.tsc-test.txt`).
- The whole suite on the cure (`tools/suites.sh` under `guarded`, 09:55 to 09:57): 2847 tests, 39 failed, the same 42 failing names as the round-10 critic's run of the release (2841 tests, 39 failed); none fails only on the cure (`readings/r11/suite-diff.txt`, `readings/suites/r11-cure.*`). The 6 more tests are the fade's test file's.

## Where this lane meets the others

LANDING.md has the stacks (`readings/r11/stack.txt`). On `908a3d985`, GM-12 (`cure.patch`) applies alone and over and under each other lane's patch that applies forward (the surfaces lane's `r85`, `r203`, `r68` and `r167`), and before, between and after `r203` and the sheet lane's `cure.patch`, which is now cut over `r203`; it shares no file with any of them. GM-4b, GM-8, GM-5, the phone-register cure and dock-safari's `landing-11.1.3.patch` reverse-apply.

## Trees and readings

**Readings.** `readings/r11/` holds the frame read of the site, rim and fold cells in both engines, the chain and engine logs, the build log, the cut, the stack check, the units, the fade test on each row, the type-checks, the change and the ports' apply check; `readings/r11/painted/` the painted read of every cell, `probe-x`'s and `probe-xh`'s included. `readings/r11/sums.txt` has every figure above.

**Trees, not deleted.** `trees/b11-base`, `b11-r10` and `b11-cure` (about 29 MB each) are archives of the release, with round 10's row or this round's change and the witness page builds, nothing of any branch; their `node_modules` are links. Their readings are taken; `b11-base` is also the tree `tools/r11/stack.sh` and `sheet.sh` read. The machine's permission check refused this seat's removal of `trees/b10-base` by its literal path this round, as in rounds 9 and 10, and I have not tried again; the three are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, for the owner, as round 10's `b10-*` trees are.

## Deviations

- WebKit was queued first and stopped while it waited on the lock, before any browser of it had started, so Chromium could run meanwhile (Witness, above).
- `probe-xh.mjs` is mine: the critic's `probe-x.mjs` with the `hold` mode and two fields added; with any other mode it reads as `probe-x.mjs`.
- The ports' apply check used `git apply --cached` with a scratch index file in my scratchpad on atlas's worktree (as the critics did); it writes no file of the worktree and no ref, though `git apply --cached` stores the patched blobs in that repository's object store, unreferenced.
- The whole suite's control is the round-10 critic's run of `908a3d985` (`readings/suites/critic-r10-cr10-base.*`), not a run of this round.

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- A compositor read (S2 above).
- GM-5's jump and stream cells, the rail, the chevron and GM-8's trigger: GM-5, GM-8 and GM-4b are in the base, this round adds only the glide's mark to the rim, and changes none of the rail's, the chevron's or the trigger's code.
- The second jumps (`rj8-jump2f`, `jump2`, `j2after3`, `j2after4`) and the busy page: they read the rim's glide, which this round hands off as round 10 did.
- The overlap's outline, a change during a fade to a third box and `DockCrossfade`.
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- `o29/GM-6.patch` in a browser on atlas's line.
