# Dock and rail: root

Round 8 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`). It answers the round-7 critic (`critique.md`, "Round 7"). Round 7's record and patches are under `r7/`, round 6's under `r6/`, and so on back to `r1/`.

**Base.** `release/11.2.0` at `b3939cbb8`, read from `~/Programming/.glass-release-1120` with `git log` and `git archive` at 04:40. Since round 7's `64ba4a8df` it has taken three slider commits (to `1520836d4`) and five at 03:51 (`c454c056f` to `b3939cbb8`: the sheet, the root scroll lock `a40a378e9`, three token files and their tests). None touches a file of this lane: `git diff 64ba4a8df b3939cbb8` over `src/components/dock`, `src/components/scroll-progress-rim`, `src/components/carousel` and `src/composables/motion` is empty. 11.2.0-rc.3 (`d515ec44b`) is an ancestor. The phone-register lane's `cure.patch` is now in the release (it reverse-applies). Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`); its release form `0f76cef5b` is an ancestor of `b3939cbb8`. Atlas's line is still at `c51ee18a6`.

**Trees.** Each an archive with docs/ left out, its own git root, `node_modules` a link to the main checkout's.

- `b8-base`: `b3939cbb8`. Its blobs are `b3939cbb8`'s outside docs/ (`readings/r8/base-check.txt`). The control.
- `b8-cure`: `b3939cbb8` with round 7's `cure.patch` (`997e1da4…`) committed, then this round's change. `cure.patch` and `rows/GM-5.patch`, `rows/GM-12.patch` are its diff against its root, split by file (`tools/r8/cut.sh`).
- `b8-r7`: `b3939cbb8` with round 7's `cure.patch`. The control for B1.
- `b8-a`: an archive of `b8-r7` with control A, the round-7 critic's lead as written: on a change back, the region's animations take the times its copy held and run on on the page's clock (`readings/r8/r8-change.diff` has the cure's change; control A is the same hand-off without the pause and the fade's clock).

**Witness.** Every browser run went through `guarded`, WebKit's through `guarded --exclusive webkit`. One browser per run, a context per tree and read, each closed in `finally`; the runs went one after another (`tools/r8/chain.sh`, `engine.sh`, `readings/r8/chain.log`): Chromium 04:48 to 04:50, then WebKit, which waited on the machine's WebKit lock from 04:50 and ran 05:03 to 05:05; then a second pair (`tools/r8/engine-b.sh`): Chromium 05:06, and WebKit, queued at 05:06 and run at 05:14 to 05:15. The guard refused or stopped no run. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5, which is not Safari. 1440 × 900 at device scale 2.

- The page: the round-7 critic's (`tools/r8/slim`, a copy of `tools/critic-r7/slim`), built from each tree's own source with its own Vite cache (`tools/r8/build.sh`, `build-all.sh`, `readings/r8/build.log`).
- The probe: the round-7 critic's (`tools/r8/probe.mjs`), with one read added. Its sampler reads at the start of each frame's callbacks, so the frame a scripted reopen is made in paints after that frame's read; the critic's `handoff.mjs` took that frame's paint to be the real rim at the value the row reads. That holds on round 7's code, where the glide runs on, and not on a cure that changes the glide's time in the reopen. So the probe now reads that frame again after the reopen's own patch and fade, eight microtask hops later in the same task, as `post`: what the reopen's frame paints. `tools/r8/handoff8.mjs` lists, per painted frame, what the old box paints and at what strength. On round 7's code `post` reads what the critic's tool assumed (0.335 in Chromium against its 0.336).

## Round 7's critique, item by item

1. **B1, a reopen while the rim glides steps the ring at its old box.** Cured at the root, in the same hand-off (GM-12 below): the region takes its copy's held times as well as its strength, and runs those animations on the fade's clock from there. Read per painted frame with a ring at 30 % jumping to the end in the scroll that folds the dock, reopened two and three frames in: on round 7's code over `b3939cbb8` the reopen's own frame steps the old place by 0.367 to 0.471 of the jump in WebKit, at 0.71 to 0.79 strength (8 reads), and by 0.049 to 0.116 in Chromium; on the cure it steps by 0 in all 16 reads, and the ring then glides on from where its copy stood, no frame carrying more than 0.167 of the jump in WebKit or 0.092 in Chromium.
2. **S1, the rim's glide in WebKit's late frame, as SITES put it.** SITES now says "up to about half", and the case reads as that again this round (0.33 to 0.377 in WebKit's four reads without a reopen, each at 0 strength on both sides of the step; 0.158 to 0.172 in Chromium).
3. **S2, the line's suite, as SITES told atlas.** SITES and LANDING now cite the like-for-like pair the round-7 critic ran (`readings/critic-r7/suites/suite-diff.txt`): on the same archive of the line, 2677 tests without the ports and 2680 with them, the same 38 failing names in both. The ports did not change this round.
4. **S3, LANDING on the head.** LANDING names `b3939cbb8`, where every check this round ran. The phone-register lane's `cure.patch` is in the release there (it reverse-applies), so it is no longer a patch to stack with; the lanes whose patches still apply forward are the surfaces lane's four and the sheet lane's `cure.patch`.

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-5 | Every new value restarted a clip-path glide on the dock spring, so a scroll that changes the value every frame left the ring behind the page and moving after it. | Round 7's, unchanged: a change on the frame after another the same way, within 100 ms of a wheel or touch, or within 2 % is drawn; anything else glides as the ring's own animation, filling backwards, the glides adding up. |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame. Round 7's fade: on a change back, a region took its copy's strength but not what the copy drew, so a rim gliding at its new box came back to the old one at its live value. | Round 7's fade; on a change back the region also takes each time its copy held and steps those animations on the fade's clock. |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

**Cause of B1.** `fade()` carries each region the change moved by a copy at its old box, and since round 7 the copy holds each of the region's animations where it stood (`held`, paused at the region's time). On a change back, a copy still fading at the region's new place hands the region its strength, and goes. It handed nothing else. In the reads the dock folds in the scroll that jumps the ring from 30 % to the end, so the copy at the old box holds the glide at its start, while the real rim's glide runs on at the folded box on the page's clock. Reopened two or three frames later, the real rim returns to the old box at its live value: the place steps by as far as the glide ran since the fold, 0.349 to 0.452 of the jump in WebKit in the critic's reads, at 0.71 to 0.79 strength.

**Cure** (`dockMorphMeasure.ts`, +24 −6 against round 7, `readings/r8/r8-change.diff`):

- the copy keeps each pair it made, the region's animation and its own held twin (`regionOf` now maps a copy to its region and those pairs);
- on a change back, before the copy goes, each of the region's animations it holds is paused, given the twin's time (`currentTime`), and put on the fade's clock (`runs`), so the place goes on from what the copy drew. One that has been cancelled since is left alone, and one that never ends (an infinite loop) keeps its own clock, so the fade's clock always ends;
- the next change or the fade's end lets them go (`letGo()` plays any still paused; at the fade's end each has run to its end on the fade's clock).

**Why the fade's clock, not the page's** (control A, `b8-a`: the times handed and the animations left running, the critic's lead as written). The reopen's own frame is long: its layout and paint put the next frame 28 to 43 ms on in WebKit (16 to 21 ms in Chromium). A glide running on the page's clock is carried over that whole gap in one step, from its start, where the curve is steepest. The fade's clock carries nothing over a change's first frame (its first tick is the frame after, at 0) and at most 33 ms over any later one, and the strength the region takes from its copy is already on it. Control A holds the hand-off frame at 0, as the cure does, and then carries 0.205 to 0.285 of the jump in the frame after it in WebKit (8 reads), against the cure's 0. That is under a third on these pages. On a busy page it is not: with 50 ms of script in the reopen's task (`RJ_BURN=50`, `tools/r8/probe-burn.mjs`), the frame after comes 66 to 68 ms on, and control A carries 0.548 to 0.564 of the jump in it in Chromium, at 0.95 strength, where the cure carries 0 and then at most 0.083 (3 reads each; in WebKit the frame after comes 80 to 85 ms on, and control A carries 0.688 to 0.734 of the jump in it, the cure 0 and then at most 0.171). The round-5 critic read frames after a fold on a busy page up to 70 ms late. So the handed animations go on the fade's clock with the strength they come with; it costs the pause, the push onto the clock and the line in `letGo()` that lets them go.

**Readings: a reopen while the rim glides** (Reduce Motion; a ring at 30 % jumps to the end in the scroll that folds the dock, the dock opened again by script n frames into the fold; per painted frame, what the old box paints, from the copy there to the real rim back in it; `readings/r8/<engine>-refold<n>.json`, `tools/r8/handoff8.mjs`). The hand-off frame is the reopen's own; "after" is the largest one-frame step over the eight frames that follow it.

| engine | reopen | tree | reads | gap to the next frame | hand-off frame: step, share of the jump | drawn at | largest one-frame step, 8 frames after |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Chromium | 2 frames in | round 7 (`b8-r7`) | 4 | 16.4 to 17.4 ms | 0.049 to 0.054 | 0.954 to 0.958 | 0.124 to 0.136 |
| | | control A | 4 | 16.4 to 18.5 ms | 0 | 0.948 to 0.958 | 0.11 to 0.181 |
| | | **the cure** | 4 | 16.5 to 20.5 ms | **0** | 0.907 to 0.956 | **0.078 to 0.09** |
| Chromium | 3 frames in | round 7 | 4 | 18.5 to 20.3 ms | 0.107 to 0.116 | 0.903 to 0.91 | 0.138 to 0.152 |
| | | control A | 4 | 17.7 to 21.4 ms | 0 | 0.849 to 0.906 | 0.109 to 0.12 |
| | | **the cure** | 4 | 17.5 to 18.2 ms | **0** | 0.906 to 0.908 | **0.078 to 0.092** |
| WebKit | 2 frames in | round 7 | 4 | 34 to 43 ms | **0.367 to 0.462** | 0.79 | 0.321 to 0.398 |
| | | control A | 4 | 34 to 37 ms | 0 | 0.79 | 0.258 to 0.285 |
| | | **the cure** | 4 | 30 to 32 ms | **0** | 0.79 | **0.159 to 0.161** |
| WebKit | 3 frames in | round 7 | 4 | 28 to 33 ms | **0.433 to 0.471** | 0.714 to 0.722 | 0.264 to 0.306 |
| | | control A | 4 | 28 to 33 ms | 0 | 0.714 to 0.722 | 0.205 to 0.249 |
| | | **the cure** | 4 | 29 to 33 ms | **0** | 0.683 to 0.714 | **0.158 to 0.167** |
| Chromium, 50 ms of script in the reopen's task | 2 frames in | round 7 | 3 | 65.7 to 66.6 ms | 0.049 to 0.052 | 0.956 to 0.958 | 0.585 to 0.591 |
| | | control A | 3 | 66 to 67.7 ms | 0 | 0.947 to 0.957 | 0.548 to 0.564 |
| | | **the cure** | 3 | 66 to 67 ms | **0** | 0.945 to 0.957 | **0.075 to 0.083** |
| WebKit, 50 ms of script in the reopen's task | 2 frames in | round 7 | 3 | 81 to 85 ms | 0.321 to 0.367 | 0.79 | 0.633 to 0.679 |
| | | control A | 3 | 80 to 85 ms | 0 | 0.79 | 0.688 to 0.734 |
| | | **the cure** | 3 | 82 to 85 ms | **0** | 0.79 | **0.164 to 0.171** |

On `release/11.2.0` (`b8-base`, 2 reads per engine) there is nothing to hand: the old box is empty from the fold, and the rim draws the whole jump at its new box in one frame (round 7's and its critic's reads). Round 7's figures in WebKit (0.367 to 0.471) sit at and above the critic's (0.349 to 0.452): `post` reads the reopen's frame as painted, where the critic's tool took the row read before it.

On the cure the ring at the old place holds what its copy drew through the reopen's frame and the long frame after it, then glides on from there on the fade's clock; its strength rises from the copy's on the same clock.

The other reopen cells, on the cure: a reopen in the fold's own frame (`RJ_REFOLD=1`, before the fold is ever painted: the copy hands back strength 1 and the held time, so nothing moves; after it at most 0.083 in Chromium and 0.172 in WebKit, 2 reads each); five frames in (`RJ_REFOLD=5`, later in the glide: the step 0, drawn at 0.79 to 0.798 in Chromium and 0.514 to 0.53 in WebKit, then at most 0.076 and 0.168); the critic's ring (0.6 to 0.5) two frames in (0, then at most 0.079 and 0.162); and in dark two frames in (Chromium 0, then 0.078; WebKit 0, then 0.16 to 0.161, `webkit-refold2-dark-b.json`).

The box the rim leaves (the folded one), across the hand-off: the real rim there, faint, gives way to a copy that holds the same value (0.3 to 0.477 in Chromium, 0.3 to 0.807 in WebKit), so that place moves 0 in the hand-off as well.

**Readings: what the change could reach** (the cure, Reduce Motion; `<engine>-rjump.json`, `-rjump-low.json`, `-fold-refold.json`, `-fold-kfade.json`; summed with the critic's `rjsum.mjs` and `sum.mjs`). No region on these pages hands an animation except the rim on a change back, so these read the fade as round 7 left it:

| cell | engine | reads | what it reads | round 7, the critic's reads |
| --- | --- | --- | --- | --- |
| the critic's ring, 0.6 to 0.5, no reopen | Chromium | 2 | old box: the copy at 0.6 at 1 in the fold's first frame, then a step of 0; the real rim at its new box at most 0.158 to 0.159 | the same, 0.116 to 0.119 |
| | WebKit | 2 | the same; the real rim at most 0.377, at 0 strength on both sides | the same, 0.367 to 0.471 |
| a ring at 30 % to the end, no reopen | Chromium | 2 | the copy at 0.3 at 1, then 0; the real rim at most 0.165 to 0.172 | the same, 0.119 to 0.147 |
| | WebKit | 2 | the same; the real rim at most 0.33 to 0.349, at 0 strength on both sides | the same, 0.367 to 0.462 |
| the fold, reopened two frames in | Chromium | 3 | the seat's place lowest 0.849 to 0.854, in the fold's late frame only, then only rising; largest step per place 0.146 to 0.151; the overlap at 1 | 0.85 to 0.86; 0.14 to 0.15 |
| | WebKit | 3 | lowest 0.79, then only rising; 0.21; the overlap at 1 | 0.79; 0.21 |
| the fold on scroll | Chromium / WebKit | 2 / 2 | largest step 0.147 to 0.15 / 0.21; the overlap at 1; the first frame shows the fade's start | round 7's own: 0.151 / 0.21; the critic's, in dark: 0.094 to 0.108 / 0.21 |
| keyframes' shape, open and close | Chromium / WebKit | 2 / 2 | largest step 0.068 to 0.083 / 0.138 to 0.155; the overlap at 1 | round 7's own: 0.069 to 0.084 / 0.138 to 0.146 |

**Residuals**, as round 7 named them, with this round's:

- the overlap's outline shows for one frame at a close's start and an open's end;
- a change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole; a region that moved in the first change and not the second steps from where its fade-in stood to full (the round-7 critic's note);
- `DockCrossfade` faces still swap at once under Reduce Motion;
- the copies keep every attribute but ids and names, so a test that finds a seat by its test id may find two for the fade's length;
- the fade runs on the page's frames: where frames come slower than 30 a second it takes longer than 140 ms, as the dock's springs do, and in a hidden tab it waits for the tab to show;
- the rim's own glide at its new box runs on the page's clock: the fold's late frame moves it by up to about half of a jump in WebKit, while the rim there is at 0 strength on both sides of that step (the round-7 critic's S1; this round 0.33 to 0.377 in WebKit's four reads, at 0 strength on both sides);
- from the source, not read: a handed animation longer than what is left of the fade holds the fade's copies (at 0 strength by then) until it ends; an animation in a region that never ends is not handed, so at a change back it shows its live time where the copy showed its held one. No region on the witness pages carries either; I did not look for one in the consumers' docks.

**Tests.** jsdom has no `Element.animate`, so the fade has no unit test; the dock's tests pass (below). The src type-check is clean on the cure (`readings/r8/cure.tsc-src.txt`) and on control A (`a.tsc-src.txt`).

## GM-5: the rim draws a scroll in its frame and glides a jump

Unchanged since round 7 (`rows/GM-5.patch` `6372b3b2…`, byte for byte), and no file it touches or reads changed between `64ba4a8df` and `b3939cbb8`. The round-7 critic read it on `1520836d4` in both engines and held it (`critique.md`, Round 7, Notes; `readings/critic-r7/sums.txt`):

| engine | jump cells (motion allowed / Reduce Motion) | drawn whole | first frame's share | glide's largest one-frame share | the streams on 3000, 3930 and 9000 px (twelve 100 px notches 50 ms apart; the flick at up to 6.3 % a frame), behind / runs on |
| --- | --- | --- | --- | --- | --- |
| Chromium | 54 / 12 | none | 0 | 0.086 / 0.097 | 0 % / 0 ms in all; the release 2.87 to 38.0 %, 168 to 275 ms |
| WebKit | 54 / 12 | none | 0 | 0.203 / 0.174 | 0 % / 0 ms in all; the release 2.86 to 31.1 %, 200 to 283 ms |

The three cases the one-frame window reads the wrong way stand as round 7 named them, with the critic's reads (`<engine>-rimx.json`): a jump followed the next frame by a further move the same way is drawn whole in that frame (`jj1`, a share of 1); a ring written every other frame trails about half as far as the release (16.75 % against 32.06 % in Chromium, 9.18 % against 17.09 % in WebKit); and a page writing the ring's value from its own animation-frame loop, asking for its next frame before it writes (`rafv`), trails by its first two steps in the second frame and then by what is left of the first step's glide, under 1 % from 100 to 130 ms and landed by 250 to 270 ms (5.81 % in Chromium and 5.35 % in WebKit at most, against 40.12 % and 30.46 % on the release). SITES and LANDING's release-note line now say "about a quarter second" for the last, which is what the eye sees, instead of the glide's 0.4 s clock.

Not re-read this round. The rim's tests pass on the cure (below).

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`); it reverse-applies on `b3939cbb8`. Its tests pass on the cure (below).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`); it reverse-applies on `b3939cbb8`. Round 6 and its critic read it in both engines (`r7/ROOT.md`): on the release before it Chromium moved the Select's list 2.06 px and the menu's 1.41 px, light and dark, and WebKit moved neither; on the cure neither moved in either engine, and the trigger pressed to 0.959. Not re-read: it is in the base.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel file changed between `d515ec44b` and `b3939cbb8`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. Neither port changed this round (`o29/GM-5.patch` `52f0aa03…`, `o29/GM-6.patch` `26f03bc1…`); GM-12 is not ported, so B1's cure does not reach them.

- **`o29/GM-5.patch`** is the release row with the line's `0s` clock under Reduce Motion; its `.vue` is byte-identical to the release row's. On the line's source with both ports, round 7 and its critic read none of 36 WebKit and 18 Chromium jump cells drawn whole, and the streams drawn with the page (0 % behind, 0 ms on). **Sound to port: yes**, with the three cases named to atlas.
- **`o29/GM-6.patch`** is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's suite, like for like (the round-7 critic's run, `readings/critic-r7/suites/suite-diff.txt`): on the same archive of the line, 2677 tests without the ports and 2680 with them, the same 38 failing names in both; the 3 more tests are the ports'. The src type-check is clean with the ports, and their test files pass 52 of 52 (`readings/critic-r7/o29.tsc-src.txt`, `o29-green.txt`). No new failure from the ports. Round 7's ROOT compared across two archives (one with docs/, one without) and said 37 of 38; that comparison is withdrawn.

## Unit suites on the release

- The lane's test files on the cure (the rim's, the seam's, the dock's and the overlay's directories and the token mirror, `tools/r8/units.sh`, under `guarded --light`): 40 files, 381 tests passed, 1 expected fail, 1 skipped (`readings/r8/cure-units.txt`).
- The whole suites and both type-checks on `b8-base` and `b8-cure` (`tools/r8/suites.sh`, each its own `guarded` run, vitest at two workers; compared by name with `tools/r4/suite-diff.mjs`, `readings/r8/suite-diff.txt`):

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| `b3939cbb8` (`b8-base`, `readings/suites/r8-base.*`) | 0 errors | 2 errors, both `FourierField.smoke.test.ts` | 2772 | 42 names |
| the cure (`b8-cure`, `readings/suites/r8-cure.*`) | 0 errors | the same 2 | 2774 | the same 42 names |

No new failure: the cure's 2 more tests are GM-5's.

## Where this lane meets the others

LANDING.md has the stacks (`readings/r8/stack.txt`). On `b3939cbb8` each row and `cure.patch` applies alone and over and under each other lane's patch that applies forward (the surfaces lane's `r85`, `r203`, `r68`, `r167` and the sheet lane's `cure.patch`), sharing no file with any. GM-4b, GM-8, the phone-register cure and dock-safari's `landing-11.1.3.patch` reverse-apply.

## Trees and readings

**Readings.** `readings/r8/`: per engine the reopen cells (`-refold1`, `-refold2`, `-refold3`, `-refold5`, `-refold2-ring`, `-refold2-dark`, `-refold2-base`, WebKit's `-refold2-dark-b`) and the busy-page reopen (`-burn50`), summed in `sums.txt` (`tools/r8/sum8.mjs`); the regressions (`-rjump`, `-rjump-low`, `-fold-refold`, `-fold-kfade`), the chain and engine logs (`chain.log`, `<engine>.log`, `<engine>-B.log`), the build log, the cut, the stack check, the units, the type-checks and the suite diff; the smoke read of the new `post` (`smoke/`). The whole suites are in `readings/suites/r8-*`.

**Trees.** This round made `b8-base`, `b8-cure`, `b8-r7` and `b8-a` (about 30 MB each), each an archive and its witness build, nothing of any branch. Their readings are taken. I asked to remove round 2's `r2-fixB` (0.7 MB) at 04:57, and the permission check refused it; I did not try it another way, nor the removal of this round's trees or of the earlier rounds' (`base`, `cure`, `df`, `o29`, `r2-*` to `r5-*`, `o29-base`, `b5-*`, `b6-*`, `b7-*`), which the same check would refuse. Each of this round's is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and each can be removed with no loss. The critics' `trees/cr*` are untouched.

## Deviations

- While WebKit's first run went, I edited `tools/r8/probe.mjs` for the busy-page read and left a name in the reopen's callback unbound for a few seconds (put back at 05:04:46). The one cell whose process loaded the file in that window, `webkit-refold2-dark.json` (started 05:04:45), reopened the dock as the others did, but its callback threw after the reopen, so it has no `post` read: its rows from the frame after the reopen are sound (the copy held 0.3 before the reopen; from the frame after it the ring reads 0.3 at 0.79 for two rows, then glides at most 0.164 to 0.17 of the jump in a frame), but the reopen's own frame is not read. WebKit's second run read the cell again (`webkit-refold2-dark-b.json`, above). The cells before and after it carry their `post` reads. The busy-page option went into its own file, `tools/r8/probe-burn.mjs`.
- The lane's unit files (`guarded --light`) and the whole suites (`guarded`) ran while WebKit's first run waited on the lock, before it started; no browser of this seat was live then.

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- A trackpad's coast and a scrollbar drag.
- GM-5's cells, the rail, keyframes' shape on the seat page, the chevron and GM-8's trigger this round: none of their code changed, and the base's move touches none of their files; the round-7 critic's reads and round 7's stand.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- The overlap's outline, a change during a fade to a third box, `DockCrossfade`, a region holding a looping animation or one longer than the fade.
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- `o29/GM-6.patch` in a browser on atlas's line.
