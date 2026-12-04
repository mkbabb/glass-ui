# Dock and rail: root

Round 12 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`); the orchestrator's brief numbers this seat 13, and the record counts its builds from round 1. It answers the round-11 critic (`critique.md`, "Round 11": holds, nothing blocking; S1 to S3) and builds the orchestrator's ruling of 10:27, which takes S1 into GM-12. Round 11's record and patches are under `r11/`, round 10's under `r10/`, and so on back to `r1/`.

**Base.** `release/11.2.0` read from `~/Programming/.glass-release-1120` with `git log`: at 10:27 its head was `a3a53575b`; at 10:31 rc.4's two release commits had landed on it, `0c8e590a6` (version and changelog) and `b172fbfed` (the bundle-ratchet rebind), and every tree of this round is cut at `b172fbfed`. Read again at 11:31, the head is still `b172fbfed`, and rc.4 is not yet tagged (the tags run to `v11.2.0-rc.3`); `cure.patch` applies on it, so GM-12 is ready to land in rc.5 as the brief has it. The 11 commits since round 11's base `908a3d985` touch no file of GM-12's (`git diff --stat` over the dock's, the rim's and `motion/core`'s source and the dock's tests is empty). GM-4b (`2f2050b53`), GM-8 (`64ba4a8df`) and GM-5 (`49cc730ea`) are in it, each with the patch-id of its row. Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`); its release form `0f76cef5b` is an ancestor of `b172fbfed`. Atlas's line is still at `c51ee18a6`.

**Trees.** Each an archive of `b172fbfed` with docs/ left out, its own git root, `node_modules` a link to the main checkout's (`tools/r12/tree.sh`).

- `b12-base`: the release. The control.
- `b12-r11`: the release with round 11's `rows/GM-12.patch` (`4fea6c25…`) committed. The control for the ruling.
- `b12-cure`: the same as `b12-r11`, then this round's change. `rows/GM-12.patch` and `cure.patch` are its diff against its root (`tools/r12/cut.sh`); they are the same file (`5d289cf5…`).

**Witness.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`; one browser per probe, a context per tree and read, each closed in `finally`; the runs went one after another, each part WebKit first so it queued early, then Chromium (`tools/r12/chain.sh`, `readings/r12/chain.log`). The parts ran from 10:48 to 11:19, and the CSS animation's cells (`tools/r12/chain-css.sh`, the same way) from 11:19 to 11:26. Six of the WebKit parts waited on the machine's WebKit lock behind other lanes' runs before their first cell (the painted `x` part from 11:03 to 11:06, the frame `rest` part from 11:09 to 11:13, the painted and frame `css` parts from 11:19 to 11:20 and from 11:21 to 11:25, the frame `hold` and `x` parts under a minute). The guard refused or stopped none of these runs. A first run, 10:37 to 10:46, read S1 without the CSS line (Deviations). The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

- The page: the round-7 critic's, as rounds 9 to 11 used it (`tools/r10/slim`), built from each tree's own source under `guarded --light` (`tools/r12/build-all.sh`, `readings/r12/build.log`). The cure's bundle carries this round's change (``e.startTime===null?…`` in the region loop, and ``"animationName"in e&&e.timeline===c&&e.cancel()`` after the copy's insertion); round 11's carries neither.
- The probes: `tools/r12/probe-xh.mjs`, the round-11 critic's `probe-xb.mjs` (round 11's `probe-xh.mjs` with `RJ_BUSY`) with one switch added, `READ=frame`; round 10's painted probes (`tools/r10/painted/`) and frame probes (`tools/r10/`), as they stand; and `tools/r12/probe-xe.mjs`, `probe-xh.mjs` with two modes more, `ended` and `cssrun` (below), whose `ca` takes the copy's script animation before a CSS one where both are on the copy (in the `hold` cells there is only the one). The cells are `tools/r12/engine.sh`'s.
- **Two reads.** The painted read takes each frame's row from a `ResizeObserver` on a 1 px beacon the sampler's callback resizes, after the frame's animation-frame callbacks, style and layout: what the frame paints. The frame read takes it in an animation-frame callback registered before the change, which can run before the fade's own. Every cell below was read both ways, and each figure names its read.

Every figure below is in `readings/r12/sums.txt` (`tools/r12/sums.sh`).

## The ruling and round 11's critique, item by item

1. **S1, built as ruled.** A region's copy now runs a page's running animation from the original's start time, at its rate, on the page's clock, instead of holding it at the fold (`dockMorphMeasure.ts`, 7 lines in the copy's loop and the comment above it). Glass's own glide is held and handed back as round 11 built it; the hand-off, `holds`, `drew` and `handed` are unchanged. The real region's page animations are still never paused, played, finished, sought or written. Reading what a copy does with each kind of page animation (the ruling's item 1) turned up one more case in the same place, a CSS animation the page has ended: the copy is a clone, so the page's stylesheet starts it afresh there, and an entrance fade that had ended runs again in the copy, dropping the seat at the old place to nothing in the fold's first frame. Round 11's row reads it (below), and so did S1 alone before the CSS line, in one Chromium painted read (`readings/r12/try/chromium-x-ended.json`: 0, 0, 0.084, … at the old place, a step of 1.000). It is cured at the same root, the copy showing the page's animations and no others, in 7 lines more. What a copy does with each kind is below.
2. **Witnesses**, in both engines on the three trees, painted and frame: `probe-xh`'s hand-off cells (a reopen two and seven frames in and late in the fade, a 600 ms animation, the copy made before the page's animation had a start), `probe-xb`'s busy page (two and four frames in), `probe-x`'s `-lead` writes (seek, restart, reverse), `probe-s` (`css`, `pause`), `probe-p` (`RJ_PAUSED=1`), the rim's `RJ_REFOLD=2` and `3`, the fold in dark; and two cells of mine, a CSS entrance the page has ended and the hand-off cell's animation run as a CSS animation.
3. **The unit model.** One case more: a copy runs the page's running animations on the page's clock each frame (one reversed by the page among them), holds a paused one, an ended one and glass's own glide, and on a change back the seat takes up the time its copy showed; the fade writes to none of the page's. The model gains a start time and a settable rate. The six cases before stand.
4. **The records.** S1: the residual paragraphs in ROOT and SITES, the README sentence and LANDING's release-note line now say what S1 leaves, with readings. S2: the slow page's figure is named (the busy-page table below). S3: LANDING names every line of GM-12 that moved, by patch line and by source line, and what that means for the capsule slot's patch.

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame. Round 11's copy held a page's running animation at its time at the fold, so on a quick reopen the seat stepped by what the page's clock had run since; and the page's stylesheet started its CSS animations afresh on the copy, so an entrance that had ended ran again there. | Round 11's fade, with the copy showing the page's animations on the page's clock and no others: a running one takes the page's start time and rate, and the copy's own CSS animations are cancelled once it is placed. |
| GM-5 | Every new value restarted a clip-path glide on the dock spring. | Landed as `49cc730ea`. GM-12 marks its glide as glass's own. |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

**Cause of what S1 removes.** When a region moves, the fade clones it for the old place and sets each animation in the region on the clone, since `cloneNode` copies none. Round 11 paused every one of them at its time in the change's task. The region itself kept the page's animations on the page's clock. On a change back inside the fade the region returns to the old place and the copy there goes, so the page's animation stepped from the time the copy held (the fold) to the page's time, by everything it had run in between. The hold is needed only for glass's own glide, which the hand-off takes back from the copy (rounds 6 to 8).

**Cause of the second case.** The copy is a deep clone with the page's classes, inserted into the page. The page's stylesheet applies to it, and an element that gets an `animation-name` when it is first styled starts that animation. Where the page's animation is in effect, the copy's own was covered by the one set on it from the region (script animations composite above CSS ones). Where the page's has ended with no fill forwards, `getAnimations()` no longer lists it, nothing covers the copy's, and it plays from its start: daraksha's `kf-fade` on Play and Throw (`opacity: 0` at its start, `backwards`, 144 ms) is that shape.

**Cure** (`readings/r12/r12-change.diff`, `dockMorphMeasure.ts` +23 −6):

- in the copy's loop, after the copy's animation is made: if the region's animation is running, is not glass's own and runs on the copy's timeline (the document's), the copy's takes its playback rate and its start time, or its current time where it has no start time yet (begun in the change's own frame), and is not paused (`const runs = …; if (runs && animation.timeline === held.timeline) { … continue; }`, 7 lines). Anything else is held where it stands, as before;
- after the copy is inserted, before its fade out: every CSS animation on the copy's subtree that runs on the document's clock is cancelled (`"animationName" in css && css.timeline === page`), 4 lines and a 3-line comment. A cancelled CSS animation stays cancelled until its `animation-name` changes, which the copy's does not in its 140 ms. One on a scroll's timeline stays: the copy was not given that one (its time is a percentage, which the loop leaves out), so the copy's own runs it on the same scroller;
- the comments above the clone and in the fade's header say so, and the hand-off's comment that the region keeps the page's clock "as its copy did";
- the README's sentence on the copy (8 lines for 8): glass's own and any not running hold where they stood, the page's running ones run on on the page's clock, the region shows them where the page's clock has them, as its copy did, and a write the page makes meanwhile is not copied.

**What a copy does with each kind of animation in the region, at the fold.**

| the region's animation at the fold | the copy, at the old place, for the fade's 140 ms | read |
| --- | --- | --- |
| a page's, running (script, CSS animation or CSS transition) | runs on from the page's start time at the page's rate: it shows the page's time each frame | script and CSS animation in both engines, both reads (`x-hold*`, `x-cssrun-lead`); a reversed one in the unit test; a transition from the source |
| a page's, running but not yet started (begun in the change's own frame) | starts with it, from the same time, on the next frame | both engines, both reads (`x-hold-pend`, `x-hold`) |
| a page's, paused (by script, or by the page's `animation-play-state`) | held at the page's time, as the page holds it | by script in the unit test (in both engines, `rj8-site` reads only that the page's own stays where the page paused it); by the stylesheet from the source |
| a page's, finished with a fill forwards | held at its end, as the page shows it | the unit test |
| a page's, finished with no fill forwards, or idle (cancelled, never played) | none: `getAnimations()` does not list it, and the copy's own start of it is cancelled, so the copy shows the element's own style, as the page does | an ended CSS animation in both engines, both reads (`x-ended`); idle from the source |
| a page's on a scroll timeline | the copy's own, from the page's stylesheet, on the same scroll | from the source |
| a page's on a timeline of its own other than the document's | held at its time (the start time is a time on that timeline) | from the source |
| glass's own (a rim's glide) | held at its time, and taken back on a change back as round 11 did | both engines, both reads (`rj8-refold2`, `rj8-refold3`, `rj8-site`) and the unit test |

Each keeps what the page set, at the fold. A CSS animation and a script animation are read alike: `getAnimations({ subtree: true })` lists both, and the copy is given a script animation made from each one's keyframes and timing, which runs or holds by the table. The one difference is the stylesheet, which reaches only CSS: it starts a CSS animation of the copy's own, and that one is now cancelled, where before it was covered while the page's was in effect and played where the page's had ended. A CSS transition has no such twin, since the copy's style does not change once it is placed.

**What S1 leaves** (the residual paragraph; readings below).

- *A write after the change.* The copy is made at the change and not read again, so it follows no write the page makes after it (a pause, a seek, a reverse, a new rate, a cancel) and no animation or transition the page starts in the region meanwhile. Read: in the `-lead` cells the copy the reopen leaves at the folded place runs on for its last 120 to 135 ms as the animation stood before the page's seek, restart or reverse, in both engines and both reads. If the dock is changed back after such a write, the seat at the old place shows the write in that frame; that hand-off is not read.
- *The hand-off frame's own advance.* On a change back the seat shows the page's animation where the page's clock has it, and its copy showed the same clock's time in the frame before, so the step is what the page's clock ran over that frame: on the 3000 ms animation 8.3 to 33.4 ms in Chromium and 15 to 61 ms in WebKit at the frame rates this harness drew, and on the busy page (S2) 49 to 67 ms in Chromium and 45 to 95 ms in WebKit. It is the advance every other animation on the page makes in that frame.
- *Timelines other than the document's.* An animation on a timeline of the page's own is held at the fold, as round 11 held every one; one on a scroll timeline is the copy's own from the stylesheet. Neither is read.
- *The clone's own effects*, as round 11 named them: a `<canvas>` copies blank, an `<iframe>` or `<video>` loads again, a custom element runs its connected callback.

**The unit test** (`tests/components/custom/dock/dockMorphMeasure.fade.test.ts`). Its model gains `startTime` (read and set, a set dropping a hold) and a settable `playbackRate` that keeps the current time, as the engines do. The new case: a page's 3000 ms animation, one the page reverses, one it pauses, a 40 ms one with a fill forwards that has ended, and glass's own glide, all on the seat, 11 frames in; after the fold, for 4 frames, the copy's twin of the running one is running at the page's time, the reversed one's at rate −1 at the page's time, the paused, ended and glide twins paused where they stood; then a change back, and the page's animation reads the time its copy showed in that same frame; the page's four were written to only by the page (0, 1, 1, 0). On round 11's source the new case fails at its first check (the twin `paused` where it should run, `readings/r12/r11-fade-unit.txt`) and the six before pass; on the cure all 7 pass (`cure-fade-unit.txt`). The ended CSS animation is not in the model: happy-dom has no stylesheet animations, so it is read in the browsers.

### The hand-off of a page's animation (the ruling's item 2)

`probe-xh`'s `hold` cells: a page's animation on the trailing seat (translate 0 to 6 px, fill both), 3000 ms long and begun 800 ms before the jump unless named; the dock folds on the jump and opens again a number of frames in; the page writes nothing. *Behind*: how far the copy at the open box was behind the page's own time in the last frame before the reopen. *Step*: from that copy's time to the seat's time in the reopen's frame. *Advance*: what the page's clock carried the animation over that same frame, and the frame's length as read. Two reads per tree, in ms of the animation's time (on the 3000 ms animation 50 ms is 0.1 px; on the 600 ms one, 10 ms is 0.1 px). The release has no copy; its seat moves by the advance alone. The same cell with a CSS animation is below the tables.

**Painted read.**

| cell | engine | round 11: behind; step | the cure: behind; step | the cure's advance (frame) |
| --- | --- | --- | --- | --- |
| reopen 2 frames in | Chromium | 0, 0; 8.3, 16.6 | 0, 0; 16.5, 8.3 | 16.5, 8.3 (21, 19 ms) |
| | WebKit | 15, 16; 65, 63 | 0, 0; 61, 50 | 61, 50 (56, 39 ms) |
| 7 frames in | Chromium | 50.1, 49.5; 58.4, 66.6 | 0, 0; 8.4, 8.4 | 8.4, 8.4 (30, 30 ms) |
| | WebKit | 116, 118; 132, 134 | 0, 0; 17, 15 | 17, 15 (41, 38 ms) |
| late (12 frames in Chromium, 6 in WebKit) | Chromium | 91.7, 83.7; 108.4, 91.8 | 0, 0; 8.3, 16.7 | 8.3, 16.7 (30, 29 ms) |
| | WebKit | 100, 100; 116, 116 | 0, 0; 15, 17 | 15, 17 (36, 41 ms) |
| a busy page (40 ms of script a frame), 2 frames in | Chromium | 0, 0; 50, 58.4 | 0, 0; 58, 58.6 | 58, 58.6 (64, 63 ms) |
| | WebKit | 16, 0; 110, 89 | 0, 0; 95, 95 | 95, 95 (80, 80 ms) |
| a busy page, 4 frames in | Chromium | 91.6, 100; 134.7, 140.8 | 0, 0; 49.1, 50 | 49.1, 50 (65, 68 ms) |
| | WebKit | 166, 162; 212, 207 | 0, 0; 45, 45 | 45, 45 (68, 69 ms) |
| 600 ms, begun with the jump, so copied before it had a start; reopened late | Chromium | 91.8, 75; 99.9, 90.9 (the copy at 0) | 0, 0; 16.7, 8.4 | 16.7, 8.4 (46, 30 ms) |
| | WebKit | 84, 83; 100, 100 (the copy at 0) | 0, 0; 15, 17 | 15, 17 (37, 40 ms) |
| 600 ms, begun with the jump, 2 frames in | Chromium | 0, 0; 8.3, 0 | 0, 0; 8.2, 0 | 8.2, 0 (18, 18 ms) |
| | WebKit | 0, 0; 50, 49 | 0, 0; 47, 49 | 47, 49 (39, 38 ms) |

**Frame read.**

| cell | engine | round 11: behind; step | the cure: behind; step | the cure's advance (frame) |
| --- | --- | --- | --- | --- |
| reopen 2 frames in | Chromium | 8.3, 8.4; 33.3, 33.4 | 0, 0; 16.7, 16.7 | 16.7, 16.7 (19, 20 ms) |
| | WebKit | 68, 64; 102, 99 | 0, 0; 33, 32 | 33, 32 (33, 32 ms) |
| 7 frames in | Chromium | 50.8, 57.8; 84.2, 83.3 | 0, 0; 16.6, 33.4 | 16.6, 33.4 (22, 31 ms) |
| | WebKit | 133, 115; 168, 148 | 0, 0; 33, 35 | 33, 35 (33, 36 ms) |
| late | Chromium | 116.6, 108.4; 133.3, 133.3 | 0, 0; 32.7, 16.7 | 32.7, 16.7 (42, 19 ms) |
| | WebKit | 112, 133; 144, 170 | 0, 0; 39, 32 | 39, 32 (39, 32 ms) |
| a busy page, 2 frames in | Chromium | 49.9, 50; 108.3, 108.3 | 0, 0; 58.5, 58.3 | 58.5, 58.3 (62, 60 ms) |
| | WebKit | 108, 108; 188, 184 | 0, 0; 74, 73 | 74, 73 (74, 73 ms) |
| a busy page, 4 frames in | Chromium | 141.6, 134; 199.9, 200.6 | 0, 0; 66.7, 67 | 66.7, 67 (64, 62 ms) |
| | WebKit | 199, 198; 263, 262 | 0, 0; 66, 71 | 66, 71 (66, 71 ms) |
| 600 ms, copied before it had a start; reopened late | Chromium | 83.3, 83.3; 107.6, 116.6 (the copy at 0) | 0, 0; 25, 16.4 | 25, 16.4 (19, 19 ms) |
| | WebKit | 99, 100; 131, 136 (the copy at 0) | 0, 0; 34, 30 | 34, 30 (34, 30 ms) |
| 600 ms, 2 frames in | Chromium | 0, 16.6; 17.2, 32.8 | 0, 0; 23.8, 16.7 | 23.8, 16.7 (21, 22 ms) |
| | WebKit | 48, 52; 83, 91 | 0, 0; 40, 33 | 40, 33 (40, 33 ms) |

In every read of the cure, in both engines, painted and frame, the copy was behind the page by 0, and the step was the page's own advance over the reopen's frame, to the tenth of a millisecond: the frame moves the page's animation by what the page's clock moves everything else on the page. Where Chromium draws at 60 frames a second that is 8.3 to 16.7 ms; where a frame came late (Chromium's frame read at 31 to 42 ms, WebKit's frames in this harness at 30 to 56 ms around the fold), it is that frame's advance and no more.

**The slow page (S2).** On a page that burns 40 ms of script in every frame from the fold (`probe-xb`'s busy page; its frames around the reopen came 60 to 80 ms apart here), the step with this round's row is that slow frame's advance: 49 to 67 ms in Chromium and 45 to 95 ms in WebKit, across both reads. Round 11's row, which held the copy at the fold, stepped 50 to 201 ms in Chromium and 89 to 263 ms in WebKit there, more the later the reopen (the round-11 critic's 133 to 193 ms four frames in, read again: 135 to 201 and 207 to 263). On the 3000 ms animation that is 0.09 to 0.19 px with the cure.

**A CSS animation** (`probe-xe`, `cssrun`: the same 3000 ms move given to the trailing seat by the page's stylesheet, `animation: crxrun 3000ms linear both`, begun when the hold cell's would be; reopened two frames in; `ca` reads the copy's script animation, past the copy's own CSS one on round 11's row):

| engine | read | round 11: behind; step | the cure: behind; step | the cure's advance (frame) |
| --- | --- | --- | --- | --- |
| Chromium | painted | 0, 0; 16.9, 16.7 | 0, 0; 16.3, 16.8 | 16.3, 16.8 (18, 23 ms) |
| | frame | 16.6, 8.4; 33.2, 33.4 | 0, 0; 23.3, 24.6 | 23.3, 24.6 (19, 20 ms) |
| WebKit | painted | 16, 0; 61, 44 | 0, 0; 49, 43 | 49, 43 (39, 36 ms) |
| | frame | 62, 60; 97, 93 | 0, 0; 31, 33 | 31, 33 (32, 33 ms) |

A CSS animation reads as a script one: the copy runs it on the page's clock, behind by 0, and the hand-off step is the frame's own advance. Round 11's row held it, as it held the script one.

### A page's own writes after a reopen (`probe-x`, `-lead`)

The 3000 ms animation, reopened two frames into the fold; two frames after the reopen the page seeks it to 0, cancels and plays it, or reverses it (the round-10 critic's `sumx.mjs`). For a seek and a restart, the animation's time in the first frame after the write (the page asked for 0) and how long after the write that frame came; for a reverse, the frames that still moved forward after it and when the first moved back. 2 reads per tree; the frame read has no release cell.

| write | engine | read | the release | round 11 | the cure |
| --- | --- | --- | --- | --- | --- |
| seek to 0 | Chromium | painted | 0, 0 (0.7 ms after) | 8.3, 8.4 (9.5 ms) | 8.3, 8.3 (9.5, 8.7 ms) |
| | | frame | – | 8.3, 8.3 (9, 7 ms) | 8.3, 8.3 (7.1, 7.7 ms) |
| | WebKit | painted | 0, 0 (1 ms) | 17, 17 (17 ms) | 16, 16 (16, 17 ms) |
| | | frame | – | 18, 17 (15, 14 ms) | 15, 16 (12, 14 ms) |
| cancel, play | Chromium | painted | 0, 0 | 0, 0 | 0, 0 |
| | | frame | – | 0, 0 | 0, 0 |
| | WebKit | painted | 0, 0 | 16, 0 | 0, 0 |
| | | frame | – | 16, 14 | 16, 17 |
| reverse | Chromium | painted | 0 forward; back 9.0, 10.7 ms after | 0; 7.8, 7.9 | 0; 8.5, 8.7 |
| | | frame | – | 0; 14.1, 13.7 | 0; 17.3, 16.4 |
| | WebKit | painted | 0; 18, 19 | 0; 17, 13 | 0; 14, 12 |
| | | frame | – | 0; 30, 28 | 0; 25, 29 |

In every read the page's write took effect in its next frame: a seek or a restart drew 0, or what the page's clock ran between the write and that frame (8.3 ms in Chromium, 14 to 18 ms in WebKit), and ran on from there; a reverse never moved forward after it. The release reads 0 where its next row came within a millisecond of the write. The cure and round 11 read alike on the seat: neither writes to the page's animation.

The copy these cells also read is the one the reopen made, fading out at the folded place the seat left. It follows none of the page's writes (`ca` in the same files): on the cure it runs on from where the animation stood at the reopen, for its last 120 to 135 ms (from 841 to 966 ms of the animation's time in Chromium's painted read, say, while the reversed seat ran back to 717); on round 11 it held where the animation stood. This is what S1 leaves, read: a write the page makes after a change is not copied, and the copy fading out at the place the region left shows the animation as it ran before the write.

### The site cells, the rim's hand-off and the fold in dark

The page's animations as the page left them (`probe-s`, `probe-p`, the round-10 `sitesum10.mjs`; a reopen two frames into the fold; 2 reads per tree; the frame read has no release cell, as in round 11):

| cell | engine | read | the release | round 11 | the cure |
| --- | --- | --- | --- | --- | --- |
| `css`: a CSS loop and a 3000 ms CSS animation, both paused by the page's stylesheet 400 ms after the reopen; their time at 700 and 800 ms | Chromium | painted | 749.9, 743.1 | 742.2, 750 | 748.5, 758.5 |
| | | frame | – | 742.1, 741.9 | 750, 758.8 |
| | WebKit | painted | 798, 801 | 802, 782 | 782, 783 |
| | | frame | – | 784, 784 | 796, 781 |
| `pause`: the page pauses its 600 ms animation two frames after the reopen; its time then and at the end | Chromium | painted | 15.4, 24.9 | 25, 33.3 | 34.7, 33.4 |
| | | frame | – | 16.3, 16.7 | 33.3, 26 |
| | WebKit | painted | 99, 115 | 84, 100 | 85, 88 |
| | | frame | – | 100, 90 | 99, 101 |
| `RJ_PAUSED=1`: one paused by the page at 300 ms before the jump, and a 600 ms one begun with it | both | both | – | paused at 300; the other finished at 600 | paused at 300; the other finished at 600 |

In every read the two CSS animations read the same time at 700 and 800 ms (stopped where the stylesheet paused them, which is the time since their start less the reopen's), and the paused one ended where the page paused it. The trees differ only by when the reopen came (21 to 36 ms after the jump in Chromium, 54 to 76 ms in WebKit). The fade's copies were gone 167 to 249 ms after the jump.

The rim's hand-off (round 10's `sum9.mjs` and round 11's `rimsteps.mjs`; the ring at 30 % jumps to the end in the scroll that folds the dock, the dock opened again by script two or three frames in; at the open box, the hand-off step as a share of the jump at the strength drawn, then the largest step over the 9 frames after; 2 reads per tree):

| engine | cell | read | the release | round 11 | the cure |
| --- | --- | --- | --- | --- | --- |
| Chromium | 2 frames in | painted | no fade: the rim cuts back into the old box at full strength; then 0.079 to 0.087 | 0 at 0.906 to 0.954, then 0.081 to 0.085 | **0 at 0.906, then 0.079 to 0.08** |
| | | frame | – | 0 at 0.953 to 0.962, then 0.111 to 0.121 | **0 at 0.906, then 0.179 to 0.18** |
| | 3 frames in | painted | – | 0 at 0.85 to 0.906, then 0.079 to 0.09 | **0 at 0.85 to 0.851, then 0.079 to 0.094** |
| | | frame | – | 0 at 0.906, then 0.113 | **0 at 0.897 to 0.906, then 0.113 to 0.182** |
| | `RJ_PAUSED=1`, 2 frames in | painted | – | 0 at 0.906 to 0.956, then 0.08 to 0.081 | **0 at 0.907 to 0.957, then 0.079 to 0.096** |
| | | frame | – | 0 at 0.956 to 0.959, then 0.112 | **0 at 0.906 to 0.946, then 0.11 to 0.113** |
| WebKit | 2 frames in | painted | no fade: the rim comes back 0.567 to 0.769 of the jump on, at full strength; then 0.231 to 0.279 | 0 at 0.79, then 0.177 to 0.18 | **0 at 0.79, then 0.162 to 0.17** |
| | | frame | – | 0 at 0.79, then 0.266 to 0.294 | **0 at 0.79, then 0.24 to 0.294** |
| | 3 frames in | painted | – | 0 at 0.691 to 0.699, then 0.16 to 0.181 | **0 at 0.691, then 0.161 to 0.164** |
| | | frame | – | 0 at 0.714 to 0.722, then 0.205 | **0 at 0.691 to 0.714, then 0.214 to 0.258** |
| | `RJ_PAUSED=1`, 2 frames in | painted | – | 0 at 0.79, then 0.161 to 0.175 | **0 at 0.79, then 0.161 to 0.18** |
| | | frame | – | 0 at 0.79, then 0.249 to 0.275 | **0 at 0.79, then 0.258 to 0.294** |

The step at the hand-off is 0 in every read. After it, what the screen shows (the painted read) is at most 0.096 of the jump a frame in Chromium and 0.18 in WebKit, about a sixth, as round 11. The frame read's larger steps are in the change back's first frames, as rounds 10 and 11 found: it reads the glide at the page's time before the fade's callback sets it back. Each is in proportion to its frame: in Chromium the cure's 0.179 to 0.182 come in frames of 21 to 23 ms where round 11's 0.111 to 0.121 came in 16 to 18 ms (0.008 and 0.007 of the jump a millisecond); in WebKit the 0.205 to 0.294 on both trees come in frames of 28 to 38 ms, and over the 14 to 19 ms frames after them the cure's steps are at most 0.18. This round's change does not reach the rim's copy: its glide is glass's own and held, and the rim holds no CSS animation.

The fold in dark (round 10's `sum.mjs`; `SCHEME=dark`; 2 reads per tree): the largest one-frame step of any part of the fade is 0.106 to 0.121 on the cure and 0.109 to 0.114 on round 11 in Chromium's painted read, 0.15 to 0.21 and 0.145 to 0.151 in its frame read, and 0.21 on both in WebKit in both reads. Where the two shapes overlap the glass's lowest strength is 1 in every read.

### A CSS entrance the page has ended (`probe-xe`, `ended`)

Each persistent seat's icon has `animation: crxin 144ms ease-out backwards` (`@keyframes crxin { from { opacity: 0 } }`, daraksha's `kf-fade` shape) from the page's stylesheet, 400 ms before the jump, so it has ended when the fold copies the seat. What the old place paints of each icon (the copy's opacity times the icon's), per frame from the fold; before the fold the real icon painted 1 there (`tools/r12/sume.mjs`).

| engine | read | round 11: what the old place paints, per frame from the fold | largest step | the cure: per frame from the fold | largest step |
| --- | --- | --- | --- | --- | --- |
| Chromium | painted | 0, 0, 0.08, 0.146, 0.187, 0.232, 0.255, 0.265 (and 0, 0, 0.095, 0.152, …) | 1.000 | 1, 0.906, 0.861, 0.79, 0.727, 0.662, 0.595 (and 1, 0.908, 0.852, …) | 0.092 to 0.094 |
| | frame | 0, 0, 0.091, 0.167, 0.23, 0.279 (and 0, 0, 0, 0.07, …) | 1.000 | 1, 1, 0.906, 0.85, 0.79, 0.727 (the second the same to 0.001) | 0.106 to 0.13 |
| WebKit | painted | 0, 0.517, 0.513, 0.49, 0.422, 0.33 (and 0, 0.505, …) | 1.000 | 1, 0.79, 0.706, 0.595, 0.465, 0.312 (and 1, 0.79, 0.714, …) | 0.21 |
| | frame | 0, 0.532, 0.517, 0.524, 0.469 (and 0, 0.462, …) | 1.000 | 1, 1, 0.79, 0.722, 0.619, 0.489 (the second the same to 0.008) | 0.21 |

On round 11's row the copy's icon carried one CSS animation, the stylesheet's `crxin` started afresh, and the old place dropped from 1 to nothing in the fold's first frame, then came back to at most a third (Chromium) or about half (WebKit) as the entrance ran under the copy's fade. On the cure the copy's icon carries none, its own opacity is 1 in every frame, and the old place fades from 1 at the fade's pace (the fold in dark's largest steps, above). In each, the copies at both seats read alike.

## GM-5: the rim draws a scroll in its frame and glides a jump

Landed on `release/11.2.0` as `49cc730ea`, byte for byte `rows/GM-5.patch` (`6372b3b2…`); its patch-id is the commit's outside docs/. GM-12 adds the mark to its glide, which changes nothing the rim draws; the rim's own test files pass on the cure (below). Its jump and stream cells were not read again.

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`). Its tests pass on the cure (below).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`). Round 6 and its critic read it in both engines (`r7/ROOT.md`). Not read again: it is in the base.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel or deck file changed between `d515ec44b` and `b172fbfed` (`git diff --stat` over `src/components/carousel` and `src/components/deck` is empty). In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6` (the worktree's checked-out `u/sp-integ-glass-carousel` points there too). Neither port changed this round (`o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`); both apply on the line alone and in either order (`readings/r12/o29-apply.txt`). GM-12 is not ported, and neither the mark nor this round's copy is in `o29/GM-5.patch`: the line has no fade.

- **`o29/GM-5.patch`** is the release row with the line's `0s` clock under Reduce Motion; its `.vue` is byte-identical to the release row's, and so to `49cc730ea`'s. On the line's source with both ports, round 7 and its critic read none of 36 WebKit and 18 Chromium jump cells drawn whole, and the streams drawn with the page (0 % behind, 0 ms on). **Sound to port: yes**, with the five cases the release's commit names.
- **`o29/GM-6.patch`** is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's suite, like for like (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): on the same archive of the line, 2677 tests without the ports and 2680 with them, the same 38 failing names in both; the 3 more tests are the ports'. No new failure from the ports.

## Unit suites on the release

- The fade's test file: 7 of 7 pass on the cure; on round 11's source the new case fails and the six before pass (above).
- The lane's test files (the rim's, the seam's, the dock's and the overlay's directories and the token mirror, `tools/r12/units.sh`, each under `guarded --light`): the cure 41 files, 388 passed, 1 expected fail, 1 skipped; round 11's row 41, 387, 1, 1; the release 40, 381, 1, 1 (`readings/r12/b12-*-units.txt`). The skip is `dock-trigger-subpath.test.ts`, which waits on a built `dist/`.
- The src type-check on the cure is clean (`cure.tsc-src.txt`); the test type-check has the release's 2 errors, both in `FourierField.smoke.test.ts`'s self-import of a subpath that resolves only once `dist/` is built, and none in the fade's test (`cure.tsc-test.txt`).
- The whole suite (`tools/suites.sh` under `guarded`, the cure 11:27 to 11:29, the release 11:29 to 11:31): the cure 2881 tests, 39 failed; the release 2874 tests, 39 failed; the same 42 failing names on both, none only on the cure (`readings/r12/sums.txt`, `readings/suites/r12-cure.*`, `r12-base.*`). The 7 more tests are the fade's test file's. Both type-checks read as above on both trees.

## Where this lane meets the others

LANDING.md has the stacks (`readings/r12/stack.txt`). On `b172fbfed` the one other lane's patch that still applies forward is the sheet lane's `cure.patch` (`631a185f…`); GM-12 applies alone, over it and under it, and they share no file. The surfaces lane's four, GM-4b, GM-8, GM-5 and dock-safari's `landing-11.1.3.patch` reverse-apply. The capsule slot's `M-26.patch` as round 1 of that lane cut it (`729f0796…`, over round 11's row) needs two of its hunks re-cut over this one; LANDING names every moved line and the merged tree. The capsule lane replaced its patch at 11:20 (`28efbdb6…`); that one applies over this round's GM-12, with the copy's CSS animations cancelled before its fade (`readings/r12/capsule-over-gm12.txt`, `tools/r12/capsule-now.sh`).

## Trees and readings

**Readings.** `readings/r12/` holds the frame read of every cell, the chain and engine logs, the build log, the cut, the stack and capsule checks, the units, the fade test on each row, the type-checks, the change and the ports' apply check; `readings/r12/painted/` the painted read of every cell. `readings/r12/s1-only/` holds a first run's painted reads (the hand-off cells and the rest, both engines), made on the cure before its CSS line; it was stopped once the ended CSS animation read wrong (Deviations). `readings/r12/try/` holds the three single reads that set up the frame read and found and checked the ended case. `readings/r12/sums.txt` has every figure above.

**Trees.** `trees/b12-base`, `b12-r11` and `b12-cure` (29 MB each) hold archives of the release with neither row, round 11's or this round's, and each tree's witness page build, nothing of any branch; their `node_modules` are links to the main checkout's install. Their readings are taken. The permission check refused the removal of `b12-base` by literal path at 11:31; I did not try another way, nor the other two. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and can be removed with no loss. The trees of earlier rounds in `trees/` are not this round's.

## Deviations

- The first chain run read S1 alone (10:37 to 10:46). I stopped it after its fourth step to read the ended CSS animation, which it did not cover, by ending the chain's own shell; the guard then ended that step's run too ("caller died"), after its last cell had written. Its readings are kept apart in `readings/r12/s1-only/` and none is cited above. The chain was then run whole on the cure with its CSS line.
- `probe-xh.mjs` is the round-11 critic's `probe-xb.mjs` with `READ=frame` added; `probe-xe.mjs` is mine.
- I added the `cssrun` mode and the `ca` preference to `probe-xe.mjs`, and the `css` part to `engine.sh` (written to a new file and moved into place), at 10:59 while the chain ran its frame `hold` part. The chain's later use of `probe-xe.mjs`, the frame `rest` part's `x-ended` cells at 11:13, ran the edited file; its `ended` path and the fields `sume.mjs` reads are unchanged, and the painted and frame `x-ended` reads agree (above). The `css` part ran after the chain, from `tools/r12/chain-css.sh`.
- The ports' and the capsule's apply checks used `git apply --cached` with a scratch index in my scratchpad; on atlas's worktree that writes no file and no ref, though it stores the patched blobs in that repository's object store, unreferenced.

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- A compositor read.
- A page's write to its own animation, or a new animation it starts in a seat, between a change and a reopen inside the fade, and the step that reopen then makes. That the copy does not follow a write is read (the `-lead` cells' copy at the place the reopen left); the hand-off after one is not.
- GM-5's jump and stream cells, the rail, the chevron, GM-8's trigger, the second jumps and keyframes' shape: GM-5, GM-8 and GM-4b are in the base, and this round's change reaches only the copy of a carried region and the animations in it.
- The overlap's outline, a change during a fade to a third box and `DockCrossfade`.
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- `o29/GM-6.patch` in a browser on atlas's line.
