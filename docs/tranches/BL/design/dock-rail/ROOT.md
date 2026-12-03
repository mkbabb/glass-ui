# Dock and rail: root

Round 4 (build), 2026-12-03, Opus 5.5 (`claude-opus-5-5`). It answers the critic's round 3 (`critique.md`, "Round 3") and this round's brief. Round 3's record and patches are under `r3/`, round 2's under `r2/`, round 1's under `r1/`.

**Base.** `release/11.2.0` at `d515ec44b`, rc.3's bundle-ratchet rebind, now tagged `v11.2.0-rc.3`, read from `~/Programming/.glass-release-1120` with `git log` and `git archive`. The checkout stayed at `d515ec44b` through the round. Dock-frames' `cure-11.1.2.patch` (`89d20ea8…`, unchanged) is the 11.1.2 form; its release form is `0f76cef5b`, an ancestor of `d515ec44b`. `release/11.1.2` is at `7d760cd54` (11.1.4) and is not merged into 11.2.0; the stacks read a merge of it made for the purpose (below).

**Trees.**

- `r4-base`: round 3's archive of `d515ec44b`, docs/ left out, its own git root. The control.
- `r5-cure`: the same archive, round 3's `cure.patch` committed on it, then this round's edits. `cure.patch` and `rows/*.patch` are its diff against its root, split by file (`tools/r4/cut.sh`). Each file is in exactly one row. The four rows applied in turn over `r4-base` give the same tree as `cure.patch` (`049825d3…` both ways, `readings/r4/rows-tree.txt`).
- `r4-cure`: round 3's cure, kept to read the veil on it.
- `r5-o29`: atlas's `u/sp-integ-glass-o29` at `c51ee18a6` (still its head), archived from `~/Programming/.glass-port-atlas`, with both ports, on the line's own install. Round 1's `o29-base`, an archive of the same commit, is the control.
- `r5-merge.git`: a bare clone of `~/Programming/.glass-release-1120` that borrows its objects (`--shared`), for one `git merge-tree` of `release/11.1.2` into `release/11.2.0` and scratch-index applies over it (below).

**Witness.** Two probes, each on a page built from each tree's own source, one browser per run, a context per tree and cell, all closed in `finally`:

- `tools/r4/probe-c.mjs` is the round-3 critic's probe and witness page (`tools/r4/slim-c`, built by `build.sh … slim-c` and `build-rim.sh`), with two additions: "behind" is also read from the stream's second frame on, and a `veil` cell. Its cells: the rim's streams on pages of 3000, 3930 and 9000 px (`notch`, `eo`, `lin`, `smooth`, `pgdn`, `end`), `arim` (a jump with atlas's rim rules in place), `run` (`mdock`: a run that gains, moves and loses its current seat), `kfocus` and `focus` (Escape from the dock's open face), and `veil` (daraksha's veil rules from `src/veil/veil.css` at its origin/master `2ae018b`, in place while the dock opens and closes under Reduce Motion).
- `tools/r4/probe.mjs` is round 3's probe and page (`tools/r4/slim`): the rim's notches, flick and jump cells, and the dock's fades on fourier's, keyframes' and the rail's shapes.

Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`, one at a time (`tools/r4/engine.sh`, `webkit-c.sh`, `webkit-seat.sh`, `engine5.sh`, and the chains `after.sh`, `after5.sh`, `after6.sh`; logs `readings/r4/chain*.log`). The page is 1440 × 900 at device scale 2. The engines: Playwright's Chromium headless shell 149.0.7827.55, frames every 7.6 ms at the median, and Playwright's WebKit 26.5. WebKit's frames came every 15 to 16 ms at the median. Other sessions' runs shared the machine; the guard admitted each of mine, and refused or stopped none. Playwright's WebKit is not Safari.

## Round 3's critique, item by item

- **B1, the glide on the rim's root, where atlas's `transition: opacity` takes it away.** Cleared at the root. The glide is no longer a CSS transition: the rim runs it as a Web Animation of `--_scroll-progress-rim-lag` on its own root, and a host's `transition` (atlas's `opacity`, or its `none` under Reduce Motion) does not reach an animation the script starts. `arim` with atlas's rules in place now glides a jump as it does with none, on the release and through the port, in both engines (GM-5 below).
- **B2, the latch.** Cleared. A change is sorted by the stream, not the input: a change that comes the frame after another, the same way, is drawn in its frame, whatever its size. A stream's first step is not known from a jump until the frame after it; when that frame brings the stream's next step, the first step's glide is dropped. So a stream the page writes is drawn from its second frame, and its first frame trails by that frame's step (2.08 to 4.1 % of the sweep in Chromium and up to 6.77 % in WebKit on the cure, up to 8.05 % on atlas's line in WebKit).
- **B3, WebKit's smooth scroll, End, and the read-back.** Cleared. Nothing running is read back from style: glides are composited by addition, so a change during a glide starts a glide of its own size and the ones running run on. The script reads only the glide's clock and curve. Witnessed on `smooth`, `end`, `pgdn`, `lin` and `eo` in both engines.
- **B4, focus to `<body>` under Reduce Motion.** Cleared. The hand-off's query skips the copies (`.dock-persistent:not([data-copy]) :is(…)`, `GlassDock.vue`). `kfocus` under Reduce Motion lands on Play in both engines.
- **B5, a run that gains or loses its current seat.** Cleared by the cure, not by narrowing. The reduced-motion width ease and seat fade reach every seat of every run, as the motion-allowed clock does, so a run that gains or loses its current seat eases the seat's width over 140 ms, and the dock's box with it (`run`: the largest frame share 0.077 to 0.081 in Chromium and 0.129 to 0.139 in WebKit, where rc.3 cuts). SITES now says fourier's run never gains a current seat.
- **S1, the overlap's outline at the fade's first and last frames.** Not cured; named. The hold copy filters its backdrop within its clip and the plate does not, so the overlap's outline can show for one frame at a close's start and an open's end. The cure would hold the overlap on the plate itself rather than on a copy, a larger change to the fade than this round's items; I have not built it. SITES names it to the sites. Not re-read this round.
- **S2, SITES' claims.** SITES is rewritten to what this round read: atlas's ring with its own rules, the streams in both engines, fourier's run, keyframes' focus.
- **S3, a jump during a trackpad's coast.** Named, not cured: the reader's window is 100 ms after the last `wheel` event, and a trackpad's momentum sends `wheel` events through the coast, so a jump then is drawn in one frame. SITES says so. Unread: a headless engine sends no momentum.
- **S4, daraksha's veil.** Cleared. The fade reads the strength a host's rule gives the plate, with its own stand-down lifted for the read, and the glass and edge copies fade from and to that strength. The hold copy animates only its ink, so the veil's rule on `.dock-plate` hides it as it hides the plate. Each region copy already faded from the strength its region showed, and each region back to it (round 3). Read with the veil's rules in both engines (`veil`): the plate and every copy stay at 0, where round 3's cure showed its glass copies at 1 in Chromium and 0.99 in WebKit.
- **S5, WebKit's fold showing its seats twice.** Read four times in WebKit; the frame did not come back, and every read has the seats and the rim at 0 at their new places and their copies at 1 at the old in the change's first frame (`pfold`, below). Not traced.
- **Round 2's should-fix items** hold as round 3 left them: the lag's name is private (`--_scroll-progress-rim-lag`, and the clock's `--_scroll-progress-rim-glide`), `fade()` reads its clock in `ms` or `s`, the overlap follows the owner's ruling (alpha never below 1.00, one backdrop), and the dark press against hover is read in round 3's table (GM-8 changes neither).

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-5 | Every new value restarted a clip-path glide on the dock spring, so a scroll that changes the value every frame left the ring behind the page and moving after it. Round 3's cure moved the glide to a transition on the rim's root, where a host's rule takes it away, sorted a scroll by its input, and read a running value back from style. | The clip has no transition. A change is drawn in its frame when it comes the frame after another the same way, whatever its size, when the reader's wheel or finger moved within 100 ms, or when it is within 2 % of the sweep. Anything else glides, as a Web Animation the rim runs on its root, added to any glide running. |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame: the plate, its shadow, the faces' boxes, the persistent seats, a rim in the box and the open seat's width. Round 3's cure left a run that gains or loses its current seat to cut, sent a keyboard collapse's focus to the inert copy, and showed its glass copies through a host's veil. | No morph runs under Reduce Motion. The overlap is held by one copy at full strength, the rest of each box cross-fades, the moved regions fade out where they were and in where they are, and every run's seat fade and width ease sit in the `reduced-motion` layer. The focus hand-off skips the copies, and the copies take the plate's strength. |
| GM-4b | The published clocks run to 0.1 % of the end, so a page that waits on a motion waits out its last 1 %. | `--spring-<name>-arrival-duration`, generated beside the other clocks. Unchanged. |
| GM-8 | A pressed dock trigger shrinks to 0.96 about its centre, and the list it opens is placed against the shrunken box, so it moves with the press. | The trigger keeps its squish. The list is placed against the trigger's box at rest (`restingAnchor`). Unchanged. |

G-HF-CAR-1 is a reading, after the rows.

## GM-5: the rim draws a scroll in its frame and glides a jump

**Cause.** On rc.3 the rim's fill and stroke carry `transition: clip-path var(--spring-dock-duration) var(--spring-dock)`. A page that feeds the rim its scroll gives it a new value every frame, so each frame restarts a 0.43 s glide from where the ring stands, and the ring trails the page and keeps moving after it stops. Round 3 sorted a change by its input (a wheel or a finger within 100 ms, a step within 2 %, or within four times the last step drawn), so a stream the page writes with a first step over 2 % glided, and every step after it. It ran the glide as `transition: --_scroll-progress-rim-lag` on the rim's root, where atlas's unlayered `transition: opacity` replaced it. And it read the held lag back with `getComputedStyle`, which in WebKit returned the transition's start, so the ring stood still through a gliding stream.

**Cure** (`ScrollProgressRim.vue`, `styles.css`):

- The clip has no transition, so a value is drawn in the frame it arrives. The fill's and the stroke's clips cut off `100% − fill − lag`.
- Read by every rim on the page, from the component's module script: one pair of passive capture listeners (`wheel`, `touchmove`) records when the reader last moved the page, and a frame count, ticked by `requestAnimationFrame` for three frames after each change, tells whether a change comes the frame after the last.
- A change is part of a stream when it comes the frame after the last change, the same way, whatever its size. It is drawn in its frame when it is part of a stream, when the reader's wheel or finger moved within 100 ms, or when it is within 2 % of the sweep.
- Anything else is a jump (a route, a re-measure, a jump the page makes at once). The rim starts a Web Animation on its root of `--_scroll-progress-rim-lag`, a registered `<number>` in % of the sweep, from where the ring stood behind the new value to 0, with `composite: "add"`. Its clock is `--_scroll-progress-rim-glide`, a registered `<time>` set to `--spring-dock-duration` and read as one time; its curve is `--_scroll-progress-rim-ease`, set to `--spring-dock`.
- Glides add, and none is restarted. A change during a glide moves the ring by its own size: a scroll step is drawn, and the glide runs on under it; a second jump adds its own glide.
- A stream's first step is not known from a jump until the next frame. When the next frame brings a step that makes it a stream and is at least a quarter of the first, the first step's glide is cancelled and the stream is drawn from there. A small write after a jump (the jump cells' 40 px) is under a quarter of the jump, so the jump glides on.
- A host's `transition` on the rim does not reach the glide, so the rim needs no rule from a site to keep it.
- Under Reduce Motion the clock is `--duration-control` (0.12 s) on `--exit-curve`, set in `@layer reduced-motion`. The layer's zero-clock fallback is a `transition-duration`, which does not reach a Web Animation, so this rule is the one that sets the reduced glide.

**A cap dropped during the round.** The first build also asked a stream's step to be at most four times the last. Its first reads (`<engine>-c.json`, `-c-o29.json`) held every stream from its second frame, but for three cells on atlas's line in WebKit: the browser's own End and Page Down, smooth, start with a step under 2 % and grow more than four times in the next frame (End on the 3000 px page: 1.52 % then 13.86 %), so that frame glided, and the ring stood one frame behind in mid-stream (3.57 % and 2.28 % on Page Down, 7.24 % on End), then caught up. The brief's rule has no cap ("a run of changes on consecutive frames, whatever their size"), so I took it out, added the case to the unit test (it fails with the cap: `readings/r4/bite-cap.txt`), rebuilt the pages and read the rim's cells again on the cure and the port in both engines (`-c5`, `-c5-o29`, `-rim5`, `-o29-rim5`, and WebKit's seat run). The cure's and the port's columns below are those reads; the critic's cells on rc.3 and on the line are the first run's.

**The engines.** Before building it I read the parts it rests on in both engines, in one page (`tools/r4/waapi-check.mjs`): a Web Animation of a registered `<number>` with `composite: "add"` and a `linear()` curve read from a custom property runs; a second one adds to the first, and cancelling it drops only its share; an unlayered `transition: opacity` on the same element leaves it alone; and a registered `<time>` set to `calc(0.43s * 1)` reads back as `0.43s`.

**Readings: the streams.** The round-3 critic's cells. "Behind" is the largest gap between the value given and the fraction drawn, in % of the sweep, up to the stream's last frame; in brackets, the same from the stream's second frame on. "On" is how long the ring moved after the page stopped. Each page is scrolled through once first.

| page | stream | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| 3000 px | twelve wheel notches | 12 % (12 %) / 221.5 ms | 0 % (0 %) / 0 ms | 12.41 % (12.41 %) / 250 ms | 0 % (0 %) / 0 ms |
| 3000 px | the page's ease-out, 80 % to 10 % | 49.41 % (49.41 %) / 259.6 ms | 4.1 % (0 %) / 0 ms | 42.4 % (42.4 %) / 266 ms | 6.76 % (0 %) / 0 ms |
| 3000 px | the page's +3 % a frame | 41.26 % (41.26 %) / 265.3 ms | 3 % (0 %) / 0 ms | 33.95 % (33.95 %) / 282 ms | 3 % (0 %) / 0 ms |
| 3000 px | `scrollTo` smooth, 5 % to 70 % | 44.2 % (44.2 %) / 258.7 ms | 0 % (0 %) / 0 ms | 49.83 % (49.83 %) / 282 ms | 4.71 % (0 %) / 0 ms |
| 3000 px | Page Down three times | 36.54 % (36.54 %) / 240.7 ms | 0 % (0 %) / 0 ms | 32.03 % (32.03 %) / 250 ms | 2.38 % (0 %) / 0 ms |
| 3000 px | End from 20 % | 71.23 % (71.23 %) / 432.6 ms | 0 % (0 %) / 0 ms | 61.09 % (61.09 %) / 433 ms | 5.38 % (0 %) / 0 ms |
| 3930 px | twelve wheel notches | 7.6 % (7.6 %) / 207.8 ms | 0 % (0 %) / 0 ms | 8.78 % (8.78 %) / 236 ms | 0 % (0 %) / 0 ms |
| 3930 px | the page's ease-out, 80 % to 10 % | 49.57 % (49.57 %) / 261.1 ms | 2.08 % (0 %) / 0 ms | 43.04 % (43.04 %) / 282 ms | 5.45 % (0 %) / 0 ms |
| 3930 px | the page's +3 % a frame | 41.23 % (41.23 %) / 263.7 ms | 3 % (0 %) / 0 ms | 33.51 % (33.51 %) / 277 ms | 3 % (0 %) / 0 ms |
| 3930 px | `scrollTo` smooth, 5 % to 70 % | 42.12 % (42.12 %) / 250.7 ms | 0 % (0 %) / 0 ms | 49.85 % (49.85 %) / 278 ms | 4.19 % (0 %) / 0 ms |
| 3930 px | Page Down three times | 25.34 % (25.34 %) / 253.4 ms | 0 % (0 %) / 0 ms | 22.2 % (22.2 %) / 266 ms | 0 % (0 %) / 0 ms |
| 3930 px | End from 20 % | 71.25 % (71.25 %) / 281.4 ms | 0 % (0 %) / 0 ms | 61.37 % (61.37 %) / 296 ms | 4.09 % (0 %) / 0 ms |
| 9000 px | twelve wheel notches | 3.05 % (3.05 %) / 162.1 ms | 0 % (0 %) / 0 ms | 3.21 % (3.21 %) / 192 ms | 0 % (0 %) / 0 ms |
| 9000 px | the page's ease-out, 80 % to 10 % | 49.41 % (49.41 %) / 267.2 ms | 3.67 % (0 %) / 0 ms | 42.94 % (42.94 %) / 283 ms | 0 % (0 %) / 0 ms |
| 9000 px | the page's +3 % a frame | 41.26 % (41.26 %) / 266.1 ms | 3 % (0 %) / 0 ms | 33.93 % (33.93 %) / 274 ms | 3 % (0 %) / 0 ms |
| 9000 px | `scrollTo` smooth, 5 % to 70 % | 36.33 % (36.33 %) / 0 ms | 0 % (0 %) / 0 ms | 49.56 % (49.56 %) / 282 ms | 4.04 % (0 %) / 0 ms |
| 9000 px | Page Down three times | 9.47 % (9.47 %) / 219.6 ms | 0 % (0 %) / 0 ms | 8.35 % (8.35 %) / 224 ms | 0 % (0 %) / 0 ms |
| 9000 px | End from 20 % | 71.26 % (71.26 %) / 278.8 ms | 0 % (0 %) / 0 ms | 61.27 % (61.27 %) / 429 ms | 5.43 % (0 %) / 0 ms |

The first frame's step of each stream on the cure, in % of the sweep: in Chromium, the page's ease-out 2.08 to 4.1 and its +3 % a frame 3, each behind by that step for its first frame, while the browser's own smooth scroll, Page Down and End start within 1 % and are drawn from their first frame. In WebKit, the page's ease-out 5.45 to 6.77 and its +3 % 3, the browser's own smooth scroll 4.04 to 4.71 and End 4.09 to 5.43, each behind by that step for its first frame; Page Down 0.19 to 2.38. The wheel notches' first step (1.23 to 4.76) follows a wheel event and is drawn in its frame. A stream whose first step is within 2 % is drawn from its first frame.

**Readings: a jump with atlas's rules.** `arim`: two border rims set from 20 % to 80 % at once, with no wheel or touch. One carries atlas's `DockProgressRim` rules as it ships them (an unlayered `transition: opacity` on the rim's root, `transition: none` under Reduce Motion), and one carries none. The largest one-frame share of the change, and the time to land.

| tree | motion | Chromium: atlas's rule | Chromium: no host rule | WebKit: atlas's rule | WebKit: no host rule |
| --- | --- | --- | --- | --- | --- |
| r4-base | allowed | 0.067 / 282.1 ms | 0.067 / 282.1 ms | 0.116 / 437 ms | 0.116 / 437 ms |
| r4-base | Reduce Motion | 1 / 10.1 ms | 1 / 10.1 ms | 1 / 3 ms | 1 / 3 ms |
| r5-cure | allowed | 0.067 / 269.6 ms | 0.067 / 269.6 ms | 0.133 / 433 ms | 0.133 / 433 ms |
| r5-cure | Reduce Motion | 0.08 / 134.4 ms | 0.08 / 134.4 ms | 0.151 / 134 ms | 0.151 / 134 ms |
| o29-base | allowed | 0.079 / 217 ms | 0.079 / 217 ms | 0.156 / 225 ms | 0.156 / 225 ms |
| o29-base | Reduce Motion | 1 / 3.2 ms | 1 / 3.2 ms | 1 / 12 ms | 1 / 12 ms |
| r5-o29 | allowed | 0.09 / 221.2 ms | 0.09 / 221.2 ms | 0.138 / 218 ms | 0.138 / 218 ms |
| r5-o29 | Reduce Motion | 1 / 4.2 ms | 1 / 4.2 ms | 1 / 11 ms | 1 / 11 ms |

The two rims read alike on every tree: no host `transition` on the rim's root reaches the glide. On rc.3 the glide is a transition on the fill's and the stroke's clip, below the root, so atlas's rule leaves it alone as well; round 3's cure moved it to the root, where the round-3 critic read atlas's rule take it away (`critique.md`). With motion allowed the cure glides a jump with a largest one-frame share of 0.067 in Chromium and 0.133 in WebKit (rc.3 0.067 and 0.116; WebKit's frames are twice as long), landing in 270 and 433 ms. Under Reduce Motion rc.3 cuts (a share of 1) and the cure glides over 134 ms. On atlas's line the port glides as the line does with motion allowed, and under Reduce Motion draws the jump in its frame, as the line does today.

**Readings: the seat's cells.** Round 3's cells, on the same three pages: twelve wheel notches of 100 px, 50 ms apart, and the flick, per-frame steps rising to 6.3 % of the sweep and falling back, written by the page frame by frame with no wheel. Behind / on:

| page | case | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| 3000 px | twelve notches | 11.26 % / 220.3 ms | 0 % / 0 ms | 12.03 % / 244 ms | 0 % / 0 ms |
| 3000 px | the flick | 37.14 % / 263.2 ms | 0 % / 0 ms | 32.15 % / 274 ms | 0 % / 0 ms |
| 3930 px | twelve notches | 7.63 % / 210.3 ms | 0 % / 0 ms | 8.8 % / 237 ms | 0 % / 0 ms |
| 3930 px | the flick | 37.47 % / 274.4 ms | 0 % / 0 ms | 32.37 % / 281 ms | 0 % / 0 ms |
| 9000 px | twelve notches | 2.88 % / 155.3 ms | 0 % / 0 ms | 3.28 % / 207 ms | 0 % / 0 ms |
| 9000 px | the flick | 38.33 % / 266.3 ms | 0 % / 0 ms | 32.33 % / 284 ms | 0 % / 0 ms |

The jump cells: a jump to 80 %, then a 40 px write 16, 50, 110 or 150 ms later (`jw16` to `jw150`); a jump to 80 % and another to 20 % 50 ms later (`jj`); a jump to 50 %, then twelve notches from 110 ms in (`jn`). "Share" is the largest one-frame move of the fill or the stroke over the jump's size, over every jump cell; the cell that gave it; the longest frame in any of them.

| page | mode | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| 3000 px | allowed | 0.105 (jw16); 14.9 ms | 0.129 (jn); 10.6 ms | 0.148 (jj); 20 ms | 0.166 (jn); 20 ms |
| 3930 px | allowed | 0.099 (jw110); 14.1 ms | 0.107 (jn); 11.1 ms | 0.141 (jw150); 18 ms | 0.145 (jw16); 19 ms |
| 9000 px | allowed | 0.078 (jw50); 11.6 ms | 0.075 (jw150); 10 ms | 0.15 (jw150); 19 ms | 0.142 (jn); 20 ms |
| 3000 px | Reduce Motion | 1 (jw16); 10.5 ms | 0.145 (jn); 10.4 ms | 1 (jw16); 20 ms | 0.202 (jn); 22 ms |

Every jump glides on the cure in both engines, under Reduce Motion as well, where rc.3 cuts (a share of 1). With motion allowed the largest share is near rc.3's: 0.075 to 0.129 against 0.078 to 0.105 in Chromium, 0.142 to 0.166 against 0.141 to 0.15 in WebKit. `jn` gives it on most pages: its notches, from 110 ms into the glide, are drawn in their frames while the glide runs on under them, so in a notch's frame the fill moves by the notch and by the glide's own step. Under Reduce Motion the glide runs 120 ms, so its steps are larger: 0.145 in Chromium and 0.202 in WebKit.

**Tests.** The rim's and the seam's tests pass, 45 of 45 (`readings/r4/green.txt`). The rim's new test drives the watcher frame by frame with a stubbed `requestAnimationFrame` and `Element.animate`: wheel notches draw with no glide; a page-written +3 % stream glides its first step and cancels that glide on the second; a page ease-out does the same; a browser's End whose steps grow ninefold in a frame is drawn with no glide; a jump glides by its own size, a write the frame after it is drawn and leaves the jump's glide running, and a jump back three frames later adds a glide; two writes in one task each glide; the glide's timing is the stylesheet's clock and curve with `composite: "add"`. The CSS test pins no `transition` in the rim's stylesheet, the registered lag and clock, and the reduced-motion clock. Against rc.3's source three fail: the rim's two and the seam's one (`readings/r4/bite-cure.txt`).

**What the rule reads the wrong way.**

- The first frame of a stream the page drives, when its step is over 2 %: behind by that step for one frame.
- A key that moves the page in one step with smooth scrolling off (Page Down, End): a jump, so it glides over the dock clock rather than landing with the page.
- A jump within 100 ms of a `wheel` or `touchmove`, a trackpad's coast included: drawn in its frame.
- A scrollbar dragged fast is a stream from its second frame; unread, as both headless engines draw overlay scrollbars here.

All four are named in SITES.

## GM-12: a dock never cuts under Reduce Motion

**Cause.** Under Reduce Motion the dock spring lands its scalar in one frame, so the plate, the root's shadow, the faces' boxes, the persistent regions and a rim in the dock's box change in that frame. In a run the open seat's width exchange lands in one frame too, and rc.3's reduced rule for a marked run, `transition: background-color var(--duration-fast) var(--exit-curve) !important` on every child, takes a site's own transition off the seat. Round 3's cure reached only a marked run, so a run that gains or loses its current seat still cut, with the dock's box. Its focus hand-off found the inert copy of a leading region first. And its glass copies faded from and to full strength whatever a host's rule gave the plate.

**Cure.** Round 3's fade, with three changes:

- `run.css`: the reduced-motion rules reach every run, not only a marked one. In `@layer reduced-motion`, as normal declarations, every declared seat and what it holds fades its background over `--dock-fade-reduced` on `--exit-curve`, and every child of a run but its mark eases `inline-size` (`block-size` when vertical) and `background-color` on the same clock. Which seat opens next is not known before it does, so the rule reaches every seat, as the motion-allowed exchange clock does. A site's unlayered rule still wins. A site's transition in a layer before `reduced-motion` (a Tailwind utility, say) loses its property list in every run now, where round 3 took it in a marked run only; the layer's fallback zeroes its clock on rc.3 and on the cure alike, so nothing that showed changes.
- `GlassDock.vue`: a persistent face's hand-off takes the first focusable in a `.dock-persistent` that is not a copy.
- `dockMorphMeasure.ts`: before the fade the plate's own `opacity` stand-down is lifted with its shadow, and the plate's computed opacity is read as its strength. The glass and edge copies fade from and to that strength, and a play-back returns to it.

The rest is round 3's: the overlap held by one copy (`data-copy="hold"`) clipped to the rounded intersection, its ink eased; the rest of each box's glass and edge cross-faded; each moved persistent region and anything in the dock's box faded out where it painted, as an inert copy, while it fades in where it stands; an open closed during its fade played back from where it stands. The dock README says the run's gain and loss ease too.

**Readings.** Reduce Motion on. Before each change the dock is opened and closed once to learn both rest boxes. Points inside the overlap and in the part only one box covers are read every frame: the composite alpha of every glass layer over the point, how many of those layers carry a backdrop filter, and for each persistent seat and the rim what shows at its old box and at its new one, and how far the real one moves while it shows. `pquick` opens fourier's shape and closes it 70 ms into the fade.

| dock, change | rc.3: largest frame share outside the overlap | cure: overlap's lowest alpha / most backdrops | cure: largest frame share outside | cure: seats and rim, largest step at either place | cure: seats and rim, largest move while shown |
| --- | --- | --- | --- | --- | --- |
| pdock-unmarked open | 1 · 1 | 1 / 1 · 1 / 1 | 0.08 · 0.125 | 0.08 · 0.133 | 0 px · 0 px |
| pdock-unmarked close | 1 · 1 | 1 / 1 · 1 / 1 | 0.079 · 0.195 | 0.079 · 0.19 | 0 px · 0 px |
| pdock-marked open | 1 · 1 | 1 / 1 · 1 / 1 | 0.078 · 0.149 | 0.078 · 0.149 | 0 px · 0 px |
| pdock-marked close | 1 · 1 | 1 / 1 · 1 / 1 | 0.068 · 0.198 | 0.068 · 0.198 | 0 px · 0 px |
| pfold fold | 1 · 1 | 1 / 1 · 1 / 1 | 0.146 · 0.41 | 0.146 · 0.41 | 0 px · 0 px |
| kdock open | 1 · 1 | 1 / 1 · 1 / 1 | 0.07 · 0.13 | 0.07 · 0.13 | 0 px · 107.5 px |
| kdock close | 1 · 1 | 1 / 1 · 1 / 1 | 0.074 · 0.133 | 0.074 · 0.133 | 0 px · 0 px |
| rail-direct v-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.078 · 0.131 | none · none | none · none |
| rail-direct v-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.072 · 0.181 | none · none | none · none |
| rail-direct h-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.077 · 0.15 | none · none | none · none |
| rail-direct h-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.078 · 0.143 | none · none | none · none |
| rail-group v-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.074 · 0.132 | none · none | none · none |
| rail-group v-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.079 · 0.166 | none · none | none · none |
| rail-group h-open | 1 · 1 | 1 / 1 · 1 / 1 | 0.074 · 0.127 | none · none | none · none |
| rail-group h-close | 1 · 1 | 1 / 1 · 1 / 1 | 0.069 · 0.152 | none · none | none · none |
| pquick quick | - · - | 1 / 1 · 1 / 1 | 0.163 · 0.374 | 0.08 · 0.192 | 0 px · 0 px |

Each cell is Chromium · WebKit. On rc.3 the overlap reads 1.00 with one backdrop as well, because nothing fades there: the plate and everything on it change in one frame, and the persistent seats and the rim move 107 to 382 px in that frame.

WebKit's shares are about twice Chromium's: its frames came every 14 to 16 ms against 7 to 8, so a 140 ms fade moves further in each. The largest fall on long frames: the fold's frame after its first came 33 to 42 ms later in each of its four reads (below), and the quick reopen's reversal came in two frames of 34 and 35 ms. In WebKit `kdock open` reads a move while shown, as round 3's `pquick` did there: in the change's first frame, 14 ms after the one before, the real Play already stood at its new place at 0.10 and its copy at the old place at 0.90. That is the first step of the fade, 0.13 at either place, not a seat crossing over.

**The fold in WebKit, read again (S5).** Four reads in WebKit this round, the seat run's and three more (`webkit-pfold-1` to `-3`, frames by `tools/r4/pfold-frames.mjs`). In none does a seat or the rim show at full strength at both places. In each, the change's first frame has the real ones at 0 at their new places and their copies at 1 at the old, and the fade runs from there. The frame after came 33 to 42 ms later each time, where WebKit's other frames came every 14 to 16 ms, and gave the largest share, 0.41 to 0.54. The round-3 critic's frame did not come back in four reads. I have not traced it, and SITES asks the sites to watch for a seat that stays a beat too long. In Chromium the fold reads 0.146.

**A run that gains, moves and loses its current seat** (`run`, the round-3 critic's `mdock`: an open horizontal dock of five direct-child seats; a current seat appears on the second, moves to the fourth, and leaves, 500 ms apart). The largest one-frame share of the dock's width, and of any seat's width.

| change | motion | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| none to the second | Reduce Motion | 1 / 1 | 0.081 / 0.081 | 1 / 1 | 0.139 / 0.139 |
| none to the second | allowed | 0.068 / 0.068 | 0.069 / 0.069 | 0.119 / 0.119 | 0.133 / 0.133 |
| the second to the fourth | Reduce Motion | - (no change) / 1 | - (no change) / 0.077 | - (no change) / 1 | - (no change) / 0.129 |
| the second to the fourth | allowed | - (no change) / 0.075 | - (no change) / 0.07 | - (no change) / 0.135 | - (no change) / 0.127 |
| the fourth to none | Reduce Motion | 1 / 1 | 0.077 / 0.077 | 1 / 1 | 0.139 / 0.139 |
| the fourth to none | allowed | 0.071 / 0.071 | 0.078 / 0.078 | 0.179 / 0.179 | 0.14 / 0.14 |

**Focus after Escape from the open face** (`kfocus`: keyframes' TransportDock shape, Play its one `#persistent` seat and no `#collapsed` face, from Back; `focus`: fourier's shape, with a `#collapsed` face, from Colour). Where focus stands 300 ms later.

| dock | motion | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| keyframes' shape, from Back | Reduce Motion | Play | Play | Play | Play |
| keyframes' shape, from Back | allowed | Play | Play | Play | Play |
| fourier's shape, from Colour | Reduce Motion | Tools | Tools | Tools | Tools |
| fourier's shape, from Colour | allowed | Tools | Tools | Tools | Tools |

**daraksha's veil** (`veil`: the veil's rules on `.glass-dock > .dock-plate` and on the persistent and layer regions, then an open and a close under Reduce Motion). The largest opacity read on the plate or any copy of it, and on any seat region or copy of one; the most copies at once.

| tree | Chromium | WebKit |
| --- | --- | --- |
| rc.3 | 0 / 0; 0 | 0 / 0; 0 |
| round 3's cure | 1 / 0; 8 | 0.99 / 0; 8 |
| this round's cure | 0 / 0; 8 | 0 / 0; 8 |

On round 3's cure the glass copies showed at full strength under the veil for the fade's 140 ms. On this round's they stay at 0, as the plate does.

**A site's own transitions, and the run.**

| seat | rc.3: transition / largest frame share | cure: transition / largest frame share |
| --- | --- | --- |
| a site seat, unmarked run, its own `opacity 144ms` | opacity / 0.06 · opacity / 0.125 | opacity / 0.065 · opacity / 0.111 |
| `.hd-name`, unmarked run | background-color, color, opacity / 0.105, colour 0.105 · background-color, color, opacity / 0.182, colour 0.18 | background-color, color, opacity / 0.104, colour 0.1 · background-color, color, opacity / 0.2, colour 0.2 |
| a site seat, marked run, its own `opacity 144ms` | background-color / 1 · background-color / 1 | opacity / 0.063 · opacity / 0.118 |
| `.hd-name`, marked run | background-color / 1, colour 1 · background-color / 1, colour 1 | background-color, color, opacity / 0.095, colour 0.095 · background-color, color, opacity / 0.188, colour 0.185 |
| rail, run=direct, vertical: a seat change, any seat's box | 1 · 1 | 0.073 · 0.2 |
| rail, run=direct, horizontal: a seat change, any seat's box | 1 · 1 | 0.077 · 0.217 |
| rail, run=group, vertical: a seat change, any seat's box | 0 · 0 | 0 · 0 |
| rail, run=group, horizontal: a seat change, any seat's box | 0 · 0 | 0 · 0 |

Each cell is Chromium · WebKit. On rc.3 a seat in a marked run loses its own fade: its `transition-property` is `background-color`, so its opacity cuts, and so do `.hd-name`'s colour and opacity. On the cure each keeps its own list and clock in both runs.

**Tests.** The dock's tests pass in the whole suite (below). jsdom has no `Element.animate`, so the fade and the hand-off past a copy have no unit test.

**Residuals.**

- S1's outline, above.
- A change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole. The witness has no such change; a dock re-measured mid-fade would make one.
- `DockCrossfade` faces still swap at once under Reduce Motion.
- The copies keep every attribute but ids, so a test that finds a seat by its test id may find two for the 140 ms. SITES says so.

## GM-4b: the 1 % arrival token

Unchanged since round 2 (`dae84744…`, byte-identical); round 3's table stands (`r3/ROOT.md`). On the cure the generator's second run writes nothing (`scheme-spring.css` `f93e233f…` before and after). Against rc.3's source the token mirror's tests fail 3 of 8.

## GM-8: a pressed trigger keeps its squish, and its list holds still

Unchanged since round 3 (`rows/GM-8.patch` `2abc2f5e…` and `rows/GM-8.over-leave.patch` `08ac83a6…`, both byte-identical), and the round-3 critic read it holding in Chromium, light and dark. Round 3's readings stand (`r3/ROOT.md`): with a mouse press the list moves 1 to 2 px on rc.3 and 0 with either form, in both engines, the trigger at 0.96 on every tree. The Popover is unread in a browser.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands. The base has not moved since round 3, which found no carousel file changed between `27a8330cf`, where round 1 read it, and `d515ec44b`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. `trees/r5-o29` runs on the line's own install, read only. The line's rim and its tests are byte-identical to rc.3's.

**`o29/GM-5.patch`** (`563e0fd8…`) is `rows/GM-5.patch` with one difference: the line has no `reduced-motion` layer and no `--duration-control`, so its stylesheet sets the glide's clock to `0s` under Reduce Motion, inside `@layer components`, and a jump there is drawn in its frame, as the line does today. The line's fallback zeroes transitions, which a Web Animation does not heed, so the port needs that rule to keep the line's behaviour.

The critic's streams on the line, behind (from the second frame) / on:

| page | stream | Chromium the line | Chromium with the port | WebKit the line | WebKit with the port |
| --- | --- | --- | --- | --- | --- |
| 3000 px | twelve wheel notches | 11 % (11 %) / 213.7 ms | 0 % (0 %) / 0 ms | 12.75 % (12.75 %) / 216 ms | 0 % (0 %) / 0 ms |
| 3000 px | the page's ease-out, 80 % to 10 % | 50.41 % (50.41 %) / 212.8 ms | 3.57 % (0 %) / 0 ms | 43.32 % (43.32 %) / 211 ms | 8.05 % (0 %) / 0 ms |
| 3000 px | the page's +3 % a frame | 41.46 % (41.46 %) / 213.8 ms | 3 % (0 %) / 0 ms | 33.73 % (33.73 %) / 223 ms | 3 % (0 %) / 0 ms |
| 3000 px | `scrollTo` smooth, 5 % to 70 % | 45.03 % (45.03 %) / 214.3 ms | 0 % (0 %) / 0 ms | 50.19 % (50.19 %) / 223 ms | 3.81 % (0 %) / 0 ms |
| 3000 px | Page Down three times | 36.88 % (36.88 %) / 213.1 ms | 0 % (0 %) / 0 ms | 32.23 % (32.23 %) / 223 ms | 2.09 % (2.09 %) / 0 ms |
| 3000 px | End from 20 % | 71.89 % (71.89 %) / 214.3 ms | 0 % (0 %) / 0 ms | 61.37 % (61.37 %) / 223 ms | 4.67 % (0 %) / 0 ms |
| 3930 px | twelve wheel notches | 7.9 % (7.9 %) / 208.8 ms | 0 % (0 %) / 0 ms | 8.76 % (8.76 %) / 221 ms | 0 % (0 %) / 0 ms |
| 3930 px | the page's ease-out, 80 % to 10 % | 50.71 % (50.71 %) / 216.1 ms | 3.63 % (0 %) / 0 ms | 43.04 % (43.04 %) / 212 ms | 7.62 % (0 %) / 0 ms |
| 3930 px | the page's +3 % a frame | 41.44 % (41.44 %) / 216 ms | 3 % (0 %) / 0 ms | 34.05 % (34.05 %) / 210 ms | 3 % (0 %) / 0 ms |
| 3930 px | `scrollTo` smooth, 5 % to 70 % | 43.26 % (43.26 %) / 212.9 ms | 0 % (0 %) / 0 ms | 50.32 % (50.32 %) / 213 ms | 4.39 % (0 %) / 0 ms |
| 3930 px | Page Down three times | 25.53 % (25.53 %) / 216.2 ms | 0 % (0 %) / 0 ms | 22.44 % (22.44 %) / 221 ms | 0 % (0 %) / 0 ms |
| 3930 px | End from 20 % | 71.01 % (71.01 %) / 214.9 ms | 0 % (0 %) / 0 ms | 61.26 % (61.26 %) / 222 ms | 4.98 % (0 %) / 0 ms |
| 9000 px | twelve wheel notches | 2.83 % (2.83 %) / 212.6 ms | 0 % (0 %) / 0 ms | 3.31 % (3.31 %) / 212 ms | 0 % (0 %) / 0 ms |
| 9000 px | the page's ease-out, 80 % to 10 % | 50.46 % (50.46 %) / 215.7 ms | 3.75 % (0 %) / 0 ms | 42.85 % (42.85 %) / 216 ms | 6.33 % (0 %) / 0 ms |
| 9000 px | the page's +3 % a frame | 41.43 % (41.43 %) / 213.1 ms | 3 % (0 %) / 0 ms | 33.14 % (33.14 %) / 213 ms | 3 % (0 %) / 0 ms |
| 9000 px | `scrollTo` smooth, 5 % to 70 % | 37.58 % (37.58 %) / 0 ms | 0 % (0 %) / 0 ms | 50.33 % (50.33 %) / 216 ms | 4.41 % (0 %) / 0 ms |
| 9000 px | Page Down three times | 9.57 % (9.57 %) / 211.8 ms | 0 % (0 %) / 0 ms | 8.36 % (8.36 %) / 211 ms | 0 % (0 %) / 0 ms |
| 9000 px | End from 20 % | 71.91 % (71.91 %) / 214.1 ms | 0 % (0 %) / 0 ms | 61.95 % (61.95 %) / 226 ms | 0 % (0 %) / 0 ms |

| page | case | Chromium the line | Chromium with the port | WebKit the line | WebKit with the port |
| --- | --- | --- | --- | --- | --- |
| 3000 px | twelve notches | 10.85 % / 215.6 ms | 0 % / 0 ms | 12.34 % / 221 ms | 0 % / 0 ms |
| 3000 px | the flick | 38.71 % / 215.6 ms | 0 % / 0 ms | 32.51 % / 221 ms | 0 % / 0 ms |
| 3930 px | twelve notches | 8.06 % / 214.1 ms | 0 % / 0 ms | 8.84 % / 223 ms | 0 % / 0 ms |
| 3930 px | the flick | 38.59 % / 215.3 ms | 0 % / 0 ms | 32.65 % / 212 ms | 0 % / 0 ms |
| 9000 px | twelve notches | 2.85 % / 211.1 ms | 0 % / 0 ms | 3.29 % / 211 ms | 0 % / 0 ms |
| 9000 px | the flick | 38.66 % / 210.6 ms | 0 % / 0 ms | 31.89 % / 211 ms | 0 % / 0 ms |

**Sound to port: yes.** On the line with the port, in both engines, every stream is drawn from its second frame and stops with the page, and the seat's notches and flick read 0 behind and 0 ms on (the line: 2.85 to 38.71 % and 211 to 223 ms). One cell reads behind after its first frame: Page Down on the 3000 px page in WebKit, 2.09 %. The cell is three presses 400 ms apart, each a stream of its own, so that is the first frame of the second or third press, or a frame WebKit skipped mid-scroll; the probe keeps no per-frame rows for that cell to tell which, and the ring landed with the page (0 ms). A jump glides as on the line with motion allowed (largest share 0.061 to 0.14 in Chromium, 0.125 to 0.176 in WebKit; the line 0.063 to 0.08 and 0.119 to 0.153), and under Reduce Motion is drawn in its frame, as on the line today. With atlas's rim rules in place it glides as it does with none (`arim`, above).

**`o29/GM-6.patch`** (`26f03bc1…`) is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. Sound to port as code. Not read in a browser on the line.

**Type-check and unit suite on the line.**

| | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| the line as it stands (round 1's run, `readings/suites/o29-base.vitest.json`) | 0 errors | 2 errors (`FourierField.smoke.test.ts`) | 2677 | 39 names |
| the line with both ports (`r5-o29`, `readings/suites/r5-o29-ports.*`) | 0 errors | the same 2 | 2679 | 38 names |

The run matches round 3's port run name for name (`r3-o29-ports`). Against the line as it stands, one failure is new by name, `docs/consumer-paths-exist.test.ts`, which opens `docs/audits/overfitting-audit.md`, a file this archive leaves out; and two of `comment-ratio.test.ts`'s pass, which read git (this archive is a git root). Bite: on the line's own rim source the port's rim and seam tests fail 3 of 45 (`readings/r4/bite-o29.txt`).

## Unit suites on the release

Each through `guarded`, one at a time (`tools/suites.sh`, from `tools/r4/after6.sh`, after the growth cap went; a first run before it, from `after.sh`, read the same; `readings/suites/r5-*`): the src and test type-checks and the whole unit suite, vitest at two workers. `tools/r4/suite-diff.mjs` compares the failures by name with round 3's run on rc.3 (`r3-rc3`, the same `d515ec44b`).

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| rc.3 (`r4-base`, round 3's run `r3-rc3`) | 0 errors | 2 errors, both `FourierField.smoke.test.ts` (`@mkbabb/glass-ui/fourier-math` does not resolve in the archive) | 2665 | 40 tests and 3 files that fail to load: 43 names |
| rc.3 with the cure (`r5-cure`, its run `r5-cure`) | 0 errors | the same 2 | 2671 | 39 tests and the same 3 files: 42 names |

No new failure: the cure's 42 are among rc.3's 43. The one that passes on the cure is the comment ratio's "the COMMITTED figure is derivable at a named revision", which reads the tree's own git history twice and failed on rc.3's run with a stack-trace error rather than an assertion. It reads none of this lane's code; I have not traced the difference. The rest are round 3's list (`r3/ROOT.md`): the checks of the built `dist/` and `dist-demo/` and the published roster, tests that open docs the archive leaves out, the gate register, the CI sparse checkout, value.js's selector pin in `easing.contract.test.ts`, `FourierField.smoke.test.ts`, and one `dissolve.test.ts` test of the vaporize's reduced-motion exit. Each fails on rc.3 without the cure.

## Where this lane meets the others

LANDING.md has the stacks and the shared hunks. What they come to:

- GM-5, GM-12 and GM-4b apply alone, over and under repin-leave's `landing.patch`, the phone-register lane's `cure.patch` and `press-idle.patch`, and over the hover lane's merge. GM-8 in its rc.3 form fails over and under `landing.patch` at `PopoverContent.vue`; `GM-8.over-leave.patch` applies over it.
- Over a real merge of `release/11.1.2` (11.1.4) into `release/11.2.0` (`git merge-tree`, `d9338c70…`, in `trees/r5-merge.git`), with its one conflicted source file (`useDockState.ts`) and three more files (the dock README, `useDockShellProps.ts` and the persistent-hover test) taken from the hover lane's resolved merge (`dock-hover/merge/`; the other four conflicts are the version, changelog, lockfile and ratchet): GM-5, GM-12, GM-4b and `GM-8.over-leave.patch` apply, alone and in turn, and `press-idle.patch` applies. `rows/GM-8.patch` and `cure.patch` fail there at `PopoverContent.vue:12`, as they do over `landing.patch`, which 11.1.4 brings.

## Trees and readings

**Readings.** `readings/r4/`: the critic's cells per engine (`<engine>-c.json`, `-c-r3.json`, `-c-o29.json` from the first build; `-c5.json`, `-c5-o29.json` after the cap went), the seat's frames and figures (`<engine>.json`, `-quick`, `-o29`, `-rim5`, `-o29-rim5`, `-pfold-<i>`, each with `-figures.json` and `-figures.txt`), the tables (`tables.txt`, from `tools/r4/tables-r4.mjs` through `fill.mjs`), the stacks (`stack.txt`, `stack-1114.txt`, `merge-1114.txt`, `shared.txt`, `rows-tree.txt`), the bites (`bite-cure.txt`, `bite-o29.txt`, `bite-cap.txt`), the green runs (`green.txt`), the build logs and the run logs (`chain*.log`). The whole suites are in `readings/suites/r5-cure.*` and `r5-o29-ports.*`.

**Trees left on disk.** The permission check refused `rm -rf` of this round's six trees by literal path (`r5-cure`, `r5-o29`, `r5-merge.git`, `r4-base`, `r4-cure`, `o29-base`, about 130 MB with the pages built in them), and earlier in the round of the 15 trees left from rounds 1 to 3 (about 365 MB), once by a loop variable and once by literal path. I did not try another way. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and the removal is left to the owner. `r2-fixA` (728 K) was deleted and logged. The patches and the readings hold all the record needs; `trees/cr*` are the critic's.

## Deviations

- None against the machine law or the git law that I know of.
- I stopped my own queued runs three times while they waited; none was refused or stopped by the guard. The first WebKit queue (`after.sh`), so the whole suites could run first rather than beside it when the lock freed; the second, so the growth cap could go before WebKit read the rim; and `after5.sh` while it waited for the lock, so the suites could run again on the changed rim first. The lock goes to whoever asks when it frees, so re-queuing lost no place. Earlier in the round I stopped the first Chromium chain myself, to add the second-frame reading to the critic's probe; its probe ended with "Target closed", as a stopped run does.
- `tools/r4/bite.sh` writes rc.3's rim source into a tree for the run and puts it back; the two bites and the cap check each put the files back, checked after.
- The brief asks me to delete my trees once their readings are taken. The permission check refused it, and the trees are still on disk (above).

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- A trackpad's coast and a scrollbar drag (headless engines send no momentum and draw overlay scrollbars here).
- S1's outline, re-read or cured.
- A held touch that takes `:active`, and the Popover in a browser, for GM-8.
- The sites themselves. The witness copies fourier's, keyframes' and daraksha's shapes and rules, and atlas's rim rules; it does not load their builds.
- The dock's fade in dark.
- A change during a fade to a third box, and `DockCrossfade` and the run's scroll glide under Reduce Motion.
- A unit test for the reduced fade and the hand-off past a copy (jsdom has no `Element.animate`).
- `o29/GM-6.patch` in a browser on atlas's line.
- The 11.1.4 merge built or run: the stacks apply the patches to its tree, and nothing more.
- Per-frame rows for the critic's stream cells: its probe keeps figures only, so the one WebKit Page Down frame behind on atlas's line is not placed (the port's verdict, above).
- S5 traced: the critic's frame did not come back in four reads.
