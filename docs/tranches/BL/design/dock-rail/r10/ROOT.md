# Dock and rail: root

Round 10 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`). It answers the round-9 critic (`critique.md`, "Round 9"). Round 9's record and patches are under `r9/`, round 8's under `r8/`, and so on back to `r1/`.

**Base.** `release/11.2.0` at `49cc730ea`, read from `~/Programming/.glass-release-1120` with `git log` at 07:55, where round 9 cut, so GM-12 applies as round 9 cut it. At 08:17 the branch moved to `908a3d985` (read at 08:35; `origin/release/11.2.0` names the same commit): eight commits on the blob, the viz canvases, the Fourier field's test and the slider, one of them in a dock file, `useDockHold.ts` (the slider's touch intent), none in a file GM-12 touches. On an archive of `908a3d985` (`trees/b10-head`), `cure.patch` applies alone and over and under each other lane's patch that still applies forward (`readings/r10/stack-head.txt`), its nine files come out byte-identical to `b10-cure`'s (`head-files.txt`), the src type-check is clean and the lane's test files pass, 41 files, 387 passed, 1 expected fail, 1 skipped (`head-cure.tsc-src.txt`, `head-cure-units.txt`). The browser reads are on `49cc730ea`; I did not read them again on `908a3d985`. GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`) are in it, each with the patch-id of its row. Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`); its release form `0f76cef5b` is an ancestor of `49cc730ea`. Atlas's line is still at `c51ee18a6`.

**Trees.** Each an archive of `49cc730ea` with docs/ left out, its own git root, `node_modules` a link to the main checkout's (`tools/r10/tree.sh`).

- `b10-base`: the release. The control.
- `b10-r9`: the release with round 9's `rows/GM-12.patch` (`68aabc97…`) committed. The control for B1.
- `b10-head`: `908a3d985`, the head after it moved, with `cure.patch` applied (not committed), for the stack and the units only.
- `b10-cure`: the same as `b10-r9`, then this round's change. `rows/GM-12.patch` and `cure.patch` are its diff against its root (`tools/r10/cut.sh`); they are the same file (`e13f30fb…`).

**Witness.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`; the runs went one after another (`tools/r10/chain.sh`, `chain-p.sh`, `readings/r10/chain.log`): Chromium 08:03 to 08:07, WebKit 08:07 to 08:15 (the lock admitted it at 08:10), then the painted read (below), Chromium 08:15 to 08:18 and WebKit 08:18 to 08:24, the whole suite on the cure 08:24 to 08:26 (not a browser run), and the busy reopen with the painted read, Chromium 08:26 and WebKit 08:26 to 08:34 (the lock admitted it at 08:33). The guard refused or stopped no run. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

- The page: the round-7 critic's, as the round-9 critic used it (`tools/r10/slim`, a copy of `tools/critic-r9/slim`), built from each tree's own source with its own Vite cache under `guarded --light` (`tools/r10/build.sh`, `build-all.sh`, `readings/r10/build.log`). Each bundle carries its tree's hand-off: the cure's has `H=H.filter(e=>{let[t]=e;e[1]+=a;` and `e.currentTime=t,H.push([e,t])`, round 9's `e.pause(),e.currentTime=t,H.`.
- The probes: the round-9 critic's `probe-s.mjs` (the site's own animations), `probe-p.mjs`, `probe-j.mjs`, `probe.mjs`, and round 9's `probe-jb.mjs` (the busy page), copied unchanged into `tools/r10/` but for one addition to `probe-s.mjs`: `RJ_HOLD`, when the `css` cell's page sets the play state paused (400 ms after the reopen, the critic's, by default; 30 ms puts it inside the fade). `tools/r10/engine.sh` lists the cells.
- **Two reads of each frame.** The probes read each frame in an animation-frame callback registered before the change, so it runs before the fade's own callback in that frame. Round 9 held a taken animation paused, so a read before the fade's callback saw it where the last frame drew it, one frame behind, as it sees every animation of the fade's. This round leaves it running, so the same read sees it at the page's time, which runs ahead of the fade's in the change back's first frame (the fade carries none of that frame) and in a frame that comes later than 1/30 s; the fade's callback then sets it back, and that is what the frame paints. So for the cells where the rim comes back (`rj8`) I added a painted read: `tools/r10/painted/` holds the same five probes with each frame's row read by a `ResizeObserver` on a 1 px beacon that the sampler's own callback resizes, which runs after every animation-frame callback and the frame's style and layout. The tables below give the painted read for the rim and both reads where they differ.

  One frame, the cure, Chromium, a reopen two frames into the fold (read 1 of `chromium-rj8-site.json` in `readings/r10/` and in `readings/r10/painted/`): the animation-frame read of the frame after the reopen has the rim's glide at 24.6 ms while the fade's own animation is at 0, and draws the ring at 0.423; in the next frame 8 and 0, at 0.335; then 16.8 and 8. The painted read has the glide and the fade's animation at 0 and 0, then 9.1 and 9.1, then 16.3 and 16.3, the ring at 0.3, 0.340 and 0.377. Round 9's row, painted: 0 and 0, then 10.3 and 10.3, then 18.2 and 18.2.

## Round 9's critique, item by item

1. **B1, the hand-off took a page's animation by `pause()` and `play()`.** Cured at the root, as the critic set out: the hand-off takes a page's animation by its time, not its play state (GM-12 below). It leaves the animation running and sets its `currentTime` each frame to the time the fade's clock has carried it to, kept by glass; it drops one as soon as its `playState` is not `running` (the page paused, finished or cancelled it), and at the fade's end; it calls neither `pause()` nor `play()` on it. This replaces the hold in the region loop, `step()` and `letGo()` (`dockMorphMeasure.ts` +17 −17 against round 9); nothing is added beside it. Read with `probe-s.mjs` `css` and `pause` in both engines, beside round 8's cells (`RJ_PAUSED=1` with `RJ_REFOLD=2`; `RJ_REFOLD=2`, `3` and `7`; the second jumps; the busy page), and the unit model counts `pause()` and `play()` on the page's animations: none.
2. **S1, a second jump just after the reopen.** The figure and the direction are corrected in ROOT and SITES from the painted read in both engines: the ring at the old place rises above its value and comes back, as the critic read, and further than the animation-frame read showed on round 9 (below).
3. **S2, SITES to daraksha.** SITES names MotionPage's Play and Throw in SiteDock's `#dock-persistent-end` (`src/pages/MotionPage.vue` at `2ae018b`): the `kf-fade` each face runs as it comes in under Reduce Motion (144 ms) and the fill's fade under Play.
4. **The finish event** (the critic's note): read again in both engines this round (`site-fin`), and SITES cites it instead of the unit test.

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame. Round 9's hand-off held a page's animation with `pause()` and let it go with `play()`, which takes a CSS animation off its `animation-play-state` for good and undoes a pause the page makes during the fade. | Round 9's fade; on a change back the region takes up what its copy drew running and what it began since, each from where the copy drew it, by setting its time each frame for the fade's length, never by its play state. |
| GM-5 | Every new value restarted a clip-path glide on the dock spring. | Landed as `49cc730ea`. |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

**Cause of B1.** Round 9's hand-off (`dockMorphMeasure.ts`, the region loop) called `pause()` on each animation it took up and set its time; `step()` moved it on the fade's clock and called `play()` on one about to reach its end, and `letGo()` called `play()` on the rest at the fade's end. A script call to `pause()` or `play()` on a CSS animation takes it off `animation-play-state` for the rest of its life (CSS Animations Level 2; the critic's `playstate.mjs` reads it in both engines, and a seek does not). So after one change back a site's CSS animation in a seat no longer paused from its stylesheet. And while glass held it paused, a `pause()` the page made changed nothing visible to the hand-off, which stepped it on and played it at the fade's end. Both come from holding the animation by its play state.

**Cure** (`readings/r10/r10-change.diff`):

- the hand-off sets a taken animation's `currentTime` to the copy's time and keeps that time beside it (`handed` holds `[animation, at]`); it no longer pauses it. One that has ended since the copy drew it runs again from that time, as the Web Animations model has it for a seek before the end, so it needs no `play()` either;
- each frame of the fade, the same tick that steps the fade adds the fade's step to each kept time and, while the animation's `playState` is `running` and the time is short of its end, sets the animation there. One the page has paused, finished or cancelled, or whose next time reaches its end, is dropped and left as it stands: a paused one where the page paused it, one at its end to end on the page's clock;
- `letGo()` only empties the list: what is still running runs on from where the fade's clock left it.

The README's sentence on a change back now says that one the page pauses, before or during the fade, is left as it is, and that a CSS animation still answers its `animation-play-state`.

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`). Its model of the Web Animations API gains a count of script calls to `pause()` and `play()` and a stylesheet pause that a call has overridden for good, as the engines do. Six cases now:

1. a page's animation paused at 300 of 1000 ms stays paused at 300, never finished, and its one `pause()` is the page's;
2. new: one the page pauses two frames after the change back stays paused at that time through 20 frames, and its one `pause()` is the page's;
3. a running 1000 ms animation and a loop in the seat go on from the copy's time, the copies go within 11 frames, both run on after, neither is paused or played by script, and the loop pauses from the stylesheet after;
4. a 40 ms animation the copy held at 16 ms, ended before the change back, is running at 16 ms at the change back and ends again within four frames, never paused, played or finished by the fade;
5. and 6. an animation begun since the copy, ended or not, starts from 0 in step with one the copy held.

On round 9's row 3 of 6 fail (`readings/r10/r9-fade-unit.txt`: the one paused during the fade is running; 4 script calls on the running one and the loop; the ended one paused at the change back). On the cure all 6 pass (`cure-fade-unit.txt`).

**Readings: a site's own animations in the seats** (Reduce Motion, fourier's shape; a ring at 30 % jumps to the end in the scroll that folds the dock, and the dock is opened again two frames in; `<engine>-site-css.json`, `-site-css30.json`, `-site-pause.json`, `-site-fin.json`, `-rj8-site.json`, summed with `tools/r10/sitesum10.mjs`, the critic's `sitesum9.mjs` with the hold's time; times in ms, 2 reads per tree):

| cell | engine | the release | round 9 | the cure |
| --- | --- | --- | --- | --- |
| `css`: a CSS loop and a once-through in the persistent seats, paused by the page's stylesheet 400 ms after the reopen; each one 700 → 800 ms after the reopen | Chromium | paused, 742.9 → 742.9 and 750.3 → 750.3 | running, 992.1 → 1092.1 in both | **paused, 717.8 → 717.8 and 718.2 → 718.2** |
| | WebKit | paused, 817 → 817 and 802 → 802 | running, 972 → 1072 and 959 → 1075 | **paused, 687 → 687 and 684 → 684** |
| the same, paused 30 to 32 ms after the reopen, while the fade runs | Chromium | paused, 366.7 and 367.3 | running, 1001.8 → 1101.8 and 992.1 → 1091.3 | **paused, 342 and 344.5** |
| | WebKit | paused, 447 and 416 | running, 997 → 1096 and 999 → 1100 | **paused, 320 and 330** |
| `pause`: a 600 ms Web Animation on the trailing seat, begun with the jump, paused by the page 2 to 27 ms after the reopen; its state at 1.6 s | Chromium | paused at 16.6 and 15.5 | finished at 600 | **paused at 8.3 and 8.2** |
| | WebKit | paused at 118 and 103 | finished at 600 | **paused at 5 and 5** |
| `fin`: a 60 ms one that has ended before the reopen (the reopen 12 frames in in Chromium, 99 to 110 ms after the jump, and 6 frames in in WebKit, 106 to 127 ms); its `finish` events | Chromium | 1; finished at the reopen | 2; paused at 0 at the reopen | 2; running at 0 at the reopen |
| | WebKit | 1 | 2; paused at 0 | 2; running at 0 |
| `RJ_PAUSED=1`: the round-8 critic's 1000 ms one paused at 300, and a 600 ms one begun with the jump; the paused one, the 600 ms one's `finished`, and the copies last seen, from the jump | Chromium | – | paused at 300; 646.6 and 635.7; 179.8 and 173.8 | **paused at 300; 634.7 and 642.7; 176.3 and 178.2** |
| | WebKit | – | paused at 300; 694 and 689; 244 and 221 | **paused at 300; 694 and 689; 226 and 238** |

On the cure each CSS animation stops where the page's stylesheet paused it, inside the fade or after it, as on the release; on round 9 it runs on. Its time is behind the release's (by 25 to 32 ms in Chromium and 115 to 133 ms in WebKit at 400 ms), by the time from the fold to the reopen and what the fade's clock does not carry, as the cure takes it back to what the copy at that place drew: the one way the fade touches a page's animation, only on a change back inside the fade. The animation the page pauses during the fade stays where the page paused it; on round 9 it finished at 600. The paused one stays at 300, and the fade's copies go at the fade's own length, as on round 9.

**Readings: the rim's hand-off** (the cells where a reopen hands the rim's glide back; the ring at 30 % jumps to the end in the scroll that folds the dock, the dock opened again by script n frames in; at the open box, what that place draws per painted frame, the copy there and then the real rim; `tools/r10/sum9.mjs`, round 9's; 3 reads per tree but the site cell's 2). Painted read, `readings/r10/painted/`:

| engine | cell | tree | hand-off step, share of the jump | drawn at | largest step over the 9 frames after |
| --- | --- | --- | --- | --- | --- |
| Chromium | reopen 2 frames in | the release | no fade: the old box is empty from the fold, and the rim cuts back into it at full strength at the reopen | 1 | 0.081 to 0.09 |
| | | round 9 | 0 | 0.905 to 0.956 | 0.079 to 0.081 |
| | | **the cure** | **0** | 0.847 to 0.965 | **0.079 to 0.084** |
| | reopen 3 frames in | round 9 | 0 | 0.849 to 0.908 | 0.08 to 0.086 |
| | | **the cure** | **0** | 0.847 to 0.914 | **0.079 to 0.087** |
| | reopen 7 frames in | round 9 | 0 | 0.586 to 0.671 | 0.081 to 0.097 |
| | | **the cure** | **0** | 0.584 to 0.662 | **0.079 to 0.113** |
| | `RJ_PAUSED=1`, 2 frames in | round 9 | 0 | 0.896 to 0.908 | 0.079 to 0.089 |
| | | **the cure** | **0** | 0.905 to 0.952 | **0.084 to 0.088** |
| WebKit | reopen 2 frames in | the release | no fade, as in Chromium; the rim comes back 0.481 to 0.651 of the jump on from where the old box last drew it | 1 | 0.21 to 0.252 |
| | | round 9 | 0 | 0.79 | 0.168 to 0.173 |
| | | **the cure** | **0** | 0.79 | **0.162 to 0.18** |
| | reopen 3 frames in | round 9 | 0 | 0.706 to 0.722 | 0.158 to 0.161 |
| | | **the cure** | **0** | 0.683 to 0.722 | **0.168 to 0.178** |
| | reopen 7 frames in | round 9 | 0 | 0.212 to 0.258 | 0.162 to 0.176 |
| | | **the cure** | **0** | 0.155 to 0.227 | **0.161 to 0.167** |
| | `RJ_PAUSED=1`, 2 frames in | round 9 | 0 | 0.79 | 0.159 to 0.161 |
| | | **the cure** | **0** | 0.79 | **0.162 to 0.169** |
| Chromium | reopen 2 frames in, 50 ms of script in the reopen's task (round 8's `probe-burn.mjs`; the next frame 66 to 67 ms late) | round 9 | 0, and 0 in the frame after | 0.946 to 0.956 | 0.084 to 0.096 |
| | | **the cure** | **0, and 0 in the frame after** | 0.896 to 0.956 | **0.078 to 0.089** |
| WebKit | the same (the next frame 86 to 88 ms late) | round 9 | 0, and 0 in the frame after | 0.79 | 0.158 to 0.168 |
| | | **the cure** | **0, and 0 in the frame after** | 0.79 | **0.165 to 0.176** |

The animation-frame read of the same cells (`readings/r10/`) has the hand-off at 0 on both trees in every read, and the largest step after on round 9 0.078 to 0.096 in Chromium and 0.158 to 0.195 in WebKit (round 9's and its critic's figures), against 0.101 to 0.176 and 0.205 to 0.266 on the cure: for the reason above, it sees the cure's glide at the page's time in the change back's first frame and the fade's animations one frame behind, and the cure's sum of the two over a frame is the larger. The painted read puts the two trees together.

**Readings: a second jump** (the ring jumps back to 30 % after the jump that folds the dock, so its value is 30 % before and after; the ring at the old place, per painted frame, from the fold to 16 frames after the reopen; `-rj8-jump2f.json`, the second jump two frames after the fold and a reopen four frames in; `-rj8-jump2.json`, from a 30 ms timer with a reopen four frames in; `-rj8-j2after3.json` and `-j2after4.json`, a reopen two frames in and the second jump one or two frames after it, while the fade runs; `-rj8-busy.json`, 40 ms of script every frame from the fold, the second jump one frame after the fold and a reopen four frames in). Painted read:

| engine | cell | round 9: hand-off / largest step after / the old place's lowest and highest | the cure |
| --- | --- | --- | --- |
| Chromium | second jump 2 frames after the fold | 0 / 0 / 0.3 throughout | **0 / 0 / 0.3 throughout** |
| | 30 ms timer (it lands after the reopen in Chromium) | 0 / 0 to 0.036 / 0.3, and 0.3 to 0.355 | **0 / 0 to 0.037 / 0.3, and 0.3 to 0.356** |
| | second jump one frame after a reopen two frames in | 0 / 0.036 to 0.037 / 0.3, and 0.355 to 0.356 | **0 / 0.034 to 0.083 / 0.3, and 0.352 to 0.416** |
| | two frames after | 0 / 0.04 to 0.043 / 0.3, and 0.411 to 0.418 | **0 / 0.037 to 0.043 / 0.3, and 0.403 to 0.411** |
| | busy page | 0 / 0 / 0.3 throughout | **0 / 0 / 0.3 throughout** |
| WebKit | second jump 2 frames after the fold | 0 / 0 / 0.3 throughout | **0 / 0 / 0.3 throughout** |
| | 30 ms timer (it lands before the reopen in WebKit) | 0 / 0 / 0.3 throughout | **0 / 0 / 0.3 throughout** |
| | second jump one frame after a reopen two frames in | 0 / 0.016 to 0.039 / 0.258 to 0.288, and 0.327 to 0.36 | **0 / 0.035 to 0.059 / 0.3, and 0.353 to 0.386** |
| | two frames after | 0 / 0.081 to 0.094 / 0.3, and 0.466 to 0.479 | **0 / 0.09 to 0.106 / 0.3, and 0.459 to 0.498** |
| | busy page | 0 / 0 / 0.3 throughout | **0 / 0 / 0.3 throughout** |

Where the second jump comes after the reopen, the ring at the old place rises above its value and comes back over a few frames, on both trees: the first glide, taken back to the copy's time, is on the fade's clock, which carries nothing over the reopen's own frame, while the second, begun after the change back, keeps the page's, so the first leads less than it would and the two lags no longer cancel. In the painted read that is up to 0.12 of the sweep above its value in Chromium and up to 0.2 in WebKit (to 0.498 on the cure, 0.479 on round 9's row, where one read also dips first, to 0.258); no frame carries more than 0.106 of the second jump. Round 9's record said it dips by up to 0.045 in Chromium: that came from the animation-frame read, which saw round 9's first glide one frame behind; the round-9 critic read a dip in WebKit with the second jump 30 ms after the reopen and a rise with it 34 to 38 ms after, from the same read. The painted read on round 9's row and on the cure agree within the frame jitter of where the second jump lands. Taking the second glide onto the fade's clock would mean taking a page's animation that begins after the change back, which the hand-off leaves alone; I've left it, and SITES names it.

**Readings: the fade with no page animation** (`<engine>-fold-refold.json`, `-fold-kfade.json`, the animation-frame read, the round-6 critic's `sum.mjs`; round 9's row and the cure, 2 reads each). No region on these pages holds an animation of the page's, so the change does not reach them, and the two trees read the same: in Chromium the fold reopened two frames in, per place 0.144 to 0.149 on round 9 and 0.149 on the cure, the overlap at 1, the seat's place lowest 0.851 to 0.856 and 0.851; the fold 0.15 to 0.156 and 0.149 to 0.15; keyframes' shape, open and close, 0.071 to 0.082 and 0.068 to 0.082, the overlap at 1. In WebKit the fold reopened two frames in, per place 0.21 on both, the overlap at 1, the seat's place lowest 0.79; the fold 0.21 on both; keyframes' shape 0.137 to 0.148 and 0.146 to 0.153, the overlap at 1. The painted read of the fold reopened two frames in reads the same on both trees: per place 0.042 to 0.097 in Chromium and 0.21 in WebKit on both, the seat's place lowest 0.903 to 0.958 in Chromium and 0.79 in WebKit, the overlap at 1.

**Residuals**, as round 9 named them, with this round's:

- the overlap's outline shows for one frame at a close's start and an open's end;
- a change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole; a region that moved in the first change and not the second steps from where its fade-in stood to full;
- `DockCrossfade` faces still swap at once under Reduce Motion;
- the copies keep every attribute but ids and names, so a test that finds a seat by its test id may find two for the fade's length;
- the fade runs on the page's frames: where frames come slower than 30 a second it takes longer than 140 ms, as the dock's springs do, and in a hidden tab it waits for the tab to show;
- the rim's own glide at its new box runs on the page's clock: the fold's late frame moves it by up to about half of a jump in WebKit, while the rim there is at 0 strength on both sides of that step;
- on a change back, an animation of the page's that the copy drew running, or that began since, ends later, by the time from the copy (or its start) to the change back and what the fade's clock does not carry (the 600 ms one in `RJ_PAUSED=1` ends at 634.7 and 642.7 ms in Chromium and 689 and 694 ms in WebKit this round, against 621 and 607 ms with no reopen in round 9's reads);
- one of those that has ended by the change back goes back and ends again, so its `finish` event fires a second time and its `finished` promise is a new one (read in both engines, `site-fin`). A page that ended one itself with `finish()` in that window sees it go back too: the hand-off cannot tell that from an end of its own;
- a second jump of the rim that lands after a reopen, inside the fade, raises the old place above its value for a few frames (above);
- new this round, from the source and the two reads: a taken animation runs on the page's clock between two of the fade's frames, and the fade's tick sets it back. So a page's own animation-frame callback that runs before the fade's reads a taken animation's time at the page's clock in the change back's first frame and in a frame later than 1/30 s, up to one frame ahead of what that frame paints; and where an engine runs the animation off the main thread (opacity and transform), a frame the compositor draws while the page's frame is late shows it at the page's time, and the next frame sets it back by what the fade's clock did not carry. Round 9 held it still in those frames instead. Not read on a compositor; the probes read the page's style;
- new this round, from the source: one that the page's clock carries past its end inside a frame later than 1/30 s is then `finished`, and the hand-off leaves it there, ending up to that frame's excess early;
- from the source, not read: if the page sets the time of a taken animation itself during the fade, the next frame sets it back to the fade's; one begun and ended between two of the fade's frames is not noted, so it is not taken back; and one begun since that the page started partway (by setting its time) goes back to its start;
- the per-frame note is one `getAnimations({ subtree: true })` per carried region per frame, for the fade's length only.

Round 9's residual "if a page pauses one of the taken animations during the fade, the fade's tick still steps it and lets it go" is gone (read: `pause`, `css` at 30 ms).

## GM-5: the rim draws a scroll in its frame and glides a jump

Landed on `release/11.2.0` as `49cc730ea`, byte for byte `rows/GM-5.patch` (`6372b3b2…`); its patch-id is the commit's outside docs/. Round 8's critic read it in both engines and held it, and round 9's critic held it in the release. Not re-read: no file of it changed.

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`). Its tests pass on the cure (below).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`). Round 6 and its critic read it in both engines (`r7/ROOT.md`). Not re-read: it is in the base.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel file changed between `d515ec44b` and `49cc730ea`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. Neither port changed this round (`o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`); GM-12 is not ported, so this round's change does not reach them.

- **`o29/GM-5.patch`** is the release row with the line's `0s` clock under Reduce Motion; its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s. On the line's source with both ports, round 7 and its critic read none of 36 WebKit and 18 Chromium jump cells drawn whole, and the streams drawn with the page (0 % behind, 0 ms on). **Sound to port: yes**, with the five cases the release's commit names.
- **`o29/GM-6.patch`** is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's suite, like for like (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): on the same archive of the line, 2677 tests without the ports and 2680 with them, the same 38 failing names in both; the 3 more tests are the ports'. The src type-check is clean with the ports, and their test files pass 52 of 52. No new failure from the ports.

## Unit suites on the release

- The fade's test file: 6 of 6 pass on the cure; 3 of 6 fail on round 9's row (above).
- The lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror, `tools/r10/units.sh`, each under `guarded --light`): the cure 41 files, 387 passed, 1 expected fail, 1 skipped; round 9's row 41, 386, 1, 1; the release 40, 381, 1, 1 (`readings/r10/b10-*-units.txt`).
- The src type-check on the cure is clean (`cure.tsc-src.txt`); the test type-check has the release's 2 errors, both in `FourierField.smoke.test.ts`, and none in the fade's test (`cure.tsc-test.txt`).
- The whole suite and both type-checks on the cure (`tools/suites.sh` under `guarded`, vitest at two workers, 08:24 to 08:26; `readings/suites/r10-cure.*`, `readings/r10/suite-diff.txt`), against round 9's run on `b9-base`, an archive of the same commit over the same `node_modules` link (`readings/suites/r9-base.*`): 2785 tests on the cure and 2779 on the release, 39 failed on each, the same 42 failing names (the release's own on an archive with docs/ left out and no build). The 6 more tests are the fade's. No new failure. The src type-check is clean, and the test type-check has the same 2 errors on both.

## Where this lane meets the others

LANDING.md has the stacks (`readings/r10/stack.txt`). On `49cc730ea`, GM-12 (`cure.patch`) applies alone and over and under each other lane's patch that applies forward (the surfaces lane's `r85`, `r203`, `r68`, `r167`, the sheet lane's `cure.patch` and the slider lane's `149-touch-intent.1120.patch`), sharing no file with any. GM-4b, GM-8, GM-5, the phone-register cure and dock-safari's `landing-11.1.3.patch` reverse-apply.

## Trees and readings

**Readings.** `readings/r10/` holds the animation-frame read of every cell in both engines, the chain and engine logs, the build log, the cut, the stack check, the units, the fade test on each row, the type-checks and the change; `readings/r10/painted/` the painted read of the rim's cells and the fold reopened, in both engines. `readings/r10/sums.txt` has every figure above (`tools/r10/sums.sh`).

**Trees, not deleted.** `trees/b10-base`, `b10-r9`, `b10-head` and `b10-cure` (about 29 MB each) are archives of the release with round 9's row or this round's change and the witness page builds, nothing of any branch; their `node_modules` are links. Their readings are taken. The machine's permission check refused this seat's removal of a tree by its literal path this round (`trees/b5-o29`, a round-5 tree of this seat), as it did in round 9, and I have not tried again; each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, for the owner, as the earlier rounds' trees of this seat were.

## Deviations

- The probes' frame read runs before the fade's own callback in a frame (above). I kept the critic's probes as they are, read every cell with them, and added the painted read for the rim's cells rather than changing what the critic's figures mean.
- `probe-s.mjs` gains `RJ_HOLD` (above); with it unset the probe is the critic's.
- The whole suite ran on the cure only; its control is round 9's run on the same commit (above), not a run of this round.

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- The browser reads on `908a3d985`, where the branch moved during the round (Base, above).
- A compositor read: what the engine draws between the page's frames for an opacity or transform animation the hand-off sets each frame (the residual above). The probes read the page's style.
- GM-5's cells, the rail, the chevron and GM-8's trigger: GM-5, GM-8 and GM-4b are in the base, and this round changes none of the rail's, the chevron's or the trigger's code.
- In a browser, a page setting a taken animation's time during the fade, and one begun and ended inside the fade.
- The overlap's outline, a change during a fade to a third box and `DockCrossfade`.
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- `o29/GM-6.patch` in a browser on atlas's line.
