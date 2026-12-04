# Dock and rail: root

Round 7 (build), 2026-12-04, Opus 5.5 (`claude-opus-5-5`). It answers the round-6 critic (`critique.md`, "Round 6"). Round 6's record and patches are under `r6/`, round 5's under `r5/`, and so on back to `r1/`.

**Base.** `release/11.2.0` at `64ba4a8df`, read from `~/Programming/.glass-release-1120` with `git log` and `git archive` at 01:00. Since round 6's `8c2edbd54` it has taken `88bb811f3` (the demo's dependency scan) and this lane's GM-4b (`2f2050b53`) and GM-8 (`64ba4a8df`), both landed at 00:59 byte for byte as `rows/GM-4b.patch` and `rows/GM-8.patch`. They are not changed here, and every patch here is cut over them. Dock-frames' `cure-11.1.2.patch` is unchanged (`89d20ea8…`); its release form is `0f76cef5b`, an ancestor of `64ba4a8df`. At the round's end (02:49) the release had moved to `1520836d4`: three slider commits at 01:59 (`57a912a60`, `bab9d9678`, `1520836d4`), touching only the slider, `glass-chip.css` and three tests, none a file of this lane. On an archive of `1520836d4` each row and `cure.patch` applies alone, GM-4b and GM-8 reverse-apply, and the phone-register lane's `cure.patch` applies before and after GM-5 and GM-12 in turn (`readings/r7/stack-head.txt`). Atlas's line is still at `c51ee18a6`.

**Trees.**

- `b7-base`: an archive of `64ba4a8df`, docs/ left out, its own git root. The control.
- `b7-cure`: another archive of `64ba4a8df`, round 6's GM-5 and GM-12 applied and committed, then this round's change. `cure.patch` and `rows/GM-5.patch`, `rows/GM-12.patch` are its diff against its root, split by file (`tools/r7/cut.sh`).
- `b7-r6`: an archive of `b7-cure`'s second commit, round 6's two rows on `64ba4a8df`. The control for B1 and B2.
- `b7-o29`: an archive of atlas's `u/sp-integ-glass-o29` at `c51ee18a6`, with both ports; `node_modules` is a link to the line's own install, as in every round.

**Witness.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`. One browser per run, a context per tree and read, all closed in `finally`; this seat's runs went one after another (`tools/r7/chain.sh`). The page is 1440 × 900 at device scale 2. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Playwright's WebKit is not Safari. The runs went from 01:12 to 02:49, each its own `guarded` run (`tools/r7/chain.sh`, `chain-c.sh`, `after.sh`, `readings/r7/chain.log`): part A in WebKit (01:12) and Chromium (01:25), part B in Chromium (01:30), the cure's pages rebuilt (01:38 and 01:42), part C in Chromium (01:38), the whole suites (01:43), then, after WebKit's lock came free, part C (02:35) and part B (02:46) in WebKit.

- The pages: the round-6 critic's (`tools/r7/slim`, a copy of `tools/critic-r6/slim`) for the fold, `rjump`, `kfade`, `rimx` and `chev`; round 4's seat page (`tools/r7/slim-r4`) for the rim's cells and the rail; the round-3 critic's page with round 4's veil mount (`tools/r7/slim-c`) for the seat cells and the rim's streams. Each built from its tree's own source with its own Vite cache (`tools/r7/build.sh`).
- The probes are the round-6 critic's (`tools/r7/probe.mjs`, `tools/r7/probe-r4.mjs`) and round 4's `tools/r4/probe-c.mjs`, with these added: `rjump` from a ring at 30 % (`RJ_FROM=0.3 RJ_TO=1`, the page scrolled to 30 % while the dock is folded, then one instant jump to the end that folds it), reading each frame what the old box draws and at what strength; a `rimx` case `raf`; and in the rim's cells each glide's current time and the timeline's (`ct`, `tl`) and a count of repeats (`REPEAT`). `tools/r7/rimsum.mjs` and `tools/r7/rjsum.mjs` sum them; `tools/r7/sum.mjs` (the critic's) sums the rest.

## Round 6's critique, item by item

1. **B1, the rim's copy draws a jump whole at the old box.** Cured in the region loop (GM-12 below): each animation in the region is set on the copy and held where it stood, so the copy paints what the region painted at the change. From the critic's ring and from a ring at 30 %, the old box's first frame draws the value the ring showed and the old box then moves 0 in every frame, in Chromium (7 reads, part C) and in WebKit (7 reads, part C); on round 6's rows it drew the jump whole there (a share of 1). The rim at its new box glides on the page's clock, and in WebKit the fold's late frame carries up to 0.4 of its jump while it is still fading in there (a residual, under GM-12).
2. **B2, a jump drawn whole for a frame in WebKit.** Rooted and cured in one word (GM-5 below): the glide fills backwards. In WebKit none of 72 jump cells on the cure is drawn whole (54 with motion allowed in part A, 18 under Reduce Motion in part C), nor any of 36 on atlas's line with the same `.vue`, against 4 of 40 on round 6's rows.
3. **S1, SITES on the rail.** The rail is read this round in both engines on the cure (Chromium's on the 01:23 build, Deviations), and SITES cites those reads only.
4. **S2, SITES on the rim and the copies.** Rewritten to what is read: the copy holds what the region showed, the WebKit jump reads, and the list of what a copy does and does not carry.
5. **S3, a reopen dims the seat where it already stands.** Cured: on a change back, a region takes up the strength its copy shows where the region now stands, and that copy goes. From the reopen the seat's place only rises, in 8 reads in Chromium and 8 in WebKit; on round 6's rows it fell on to 0.684 to 0.727 (the table under GM-12).
6. **S4, parsimony.** This round's change is `dockMorphMeasure.ts` +44 −15 against round 6: the copy's held animations (21 lines with their comment), the hand-off (11, with the map from copy to region) and the header comment; the `moved` measure gives way to the `near` test the function already has, and the loop that re-fades a running copy cancels only the fade's own animations, so a copy keeps what it holds. GM-5 is one option and a comment.
7. **The notes.**
   - The page that writes the rim's value from its own animation-frame loop, asking for its next frame before it writes, is named in ROOT (GM-5), SITES and the release-note lines (LANDING). It is read from the source, as the critic read it. The nearest case the witness makes without rewiring the rim, a page scrolling itself from such a loop (`raf`), reads as a stream from its second step in both engines, because a scroll listener hears each scroll before the frame's animation-frame callbacks.
   - The chevron in WebKit: on the cure the chevron fades over 7 or 8 WebKit frames, one frame carrying 0.305 to 0.309 of it outside a run and 0.309 to 0.445 in a run with a current item (`readings/r7/webkit-chev.json`); on the release the chevron outside a run reads 0.304 to 0.346 and the one in a run cuts (1 in one frame). In Chromium the cure's chevron fades over 14 frames, 0.185 to 0.187 at most. ROOT and SITES claim no third or less in WebKit.
   - GM-8's WebKit column, corrected below (GM-8).

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-5 | Every new value restarted a clip-path glide on the dock spring, so a scroll that changes the value every frame left the ring behind the page and moving after it. Round 6's glide, a Web Animation with no fill, drew nothing in a frame WebKit drew before the glide's start time, so the ring showed the whole jump for that frame. | Round 6's rule (a change on the frame after another the same way, within 100 ms of a wheel or touch, or within 2 % is drawn; anything else glides, the glides adding up), with the glide filling backwards. |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame. Round 6's fade copied each moved region with `cloneNode(true)`, which takes no animation, so a rim gliding to a value drew that value whole at its old box; and a change back faded a region out and in again at the one place. | Round 6's fade; the region copy holds each animation of the region where it stood; on a change back the region takes up its copy's strength. |
| GM-4b | The published clocks run to 0.1 % of the end. | Landed as `2f2050b53`. |
| GM-8 | A pressed dock trigger shrinks, and the list it opens was placed against the shrunken box. | Landed as `64ba4a8df`. |

G-HF-CAR-1 is a reading, after the rows.

## GM-5: the rim draws a scroll in its frame and glides a jump

**Cause of B2.** The rim writes the new value in its style and, in the same task, starts the glide: a Web Animation of `--_scroll-progress-rim-lag` from the step to 0, added to the value. Its fill was `none`. A Web Animation whose start time lies ahead of the time a frame is drawn at is in its before phase, and with no backwards fill it has no effect there: the lag computes as its underlying 0 and the ring draws the new value whole. WebKit sometimes resolves the glide's start time 1 ms after the time of the frame it then draws. The reads (`readings/r7/webkit-rim-r6.json`, round 6's rows on `64ba4a8df`, the jump cells twice over, `readings/r7/webkit-firstframe.txt`):

| tree | jump cells | glide pending in the jump's first frame | glide running, current time before its start | drawn whole |
| --- | --- | --- | --- | --- |
| round 6's rows (`b7-r6`), WebKit | 40 | 36 | 4, each at −1 ms | **4**: 3000 px `jw150` twice, 9000 px `jw150`, Reduce Motion `jw16`; in each the lag computes 0, the fill draws 0.8, and the next frame computes −72.6 to −76.9 |
| the cure (`b7-cure`), WebKit, motion allowed, part A | 54 | 51 | 3, each at −1 ms | **none**; the three draw the lag at the step (−80, −80, −50) and the fill where the ring stood |
| the cure, WebKit, Reduce Motion, part C | 18 | 16 | 2, each at −1 ms | **none**; the two draw the lag at the step (−80, −80) and the fill where the ring stood |
| atlas's line with the port (`b7-o29`, the same `.vue`), WebKit, motion allowed | 36 | 34 | 2, each at −1 ms | **none**; the two draw the lag at the step (−80, −50) and the fill where the ring stood |
| the cure, Chromium | 24 (6 under Reduce Motion) | 24 | none | none |

**Cure.** `fill: "backwards"` on the glide (`ScrollProgressRim.vue`, the one `animate` call). In its before phase a backwards-filling glide applies its first keyframe, the step it starts from, so a frame drawn before the glide's start draws where the ring stood. After its end it applies nothing, as before, so a finished glide drops out of the sum. The unit test asserts the fill and fails on round 6's rows (`readings/r7/bite-r6.txt`). The critic's lead, holding the lag in the rim's own style until the glide has drawn a frame, would have needed a second property and a frame callback; the fill reaches the same frame with no new state.

**Readings on the cure** (`<engine>-rim-cure.json`, the round-4 cells: pages 3000, 3930 and 9000 px tall, motion allowed; in WebKit each cell three times):

| engine | jump cells (`jw16`, `jw50`, `jw110`, `jw150`, `jj`, `jn`) | drawn whole | largest one-frame share of a glide | streams (twelve 100 px notches 50 ms apart, the flick at up to 6.3 % a frame) | behind / runs on |
| --- | --- | --- | --- | --- | --- |
| WebKit | 54 | none | 0.221 | 18 | 0 % / 0 ms in all |
| Chromium | 18 | none | 0.081 | 6 | 0 % / 0 ms in all |

Under Reduce Motion (120 ms glides; `<engine>-rim-cure.json` in Chromium, `-rim-cure-reduce.json` in both): in Chromium none of 6 jump cells drawn whole, twice (parts A and C), the glide's largest one-frame share 0.096 and 0.094; in WebKit none of 18 (each cell three times, part C), the glide's largest one-frame share 0.175.

The rim's streams on the round-3 critic's page (`<engine>-rim-c.json`; pages 3000, 3930 and 9000 px; wheel notches, an ease-out and a linear stream the page writes, the page's own smooth scroll, Page Down and End): in Chromium each trails only in its first frame (by its first step, at most 3.99 % on the page's own streams and 0.72 % on the browser's), and nothing runs on after the page stops; in WebKit the same, each trailing only in its first frame (by up to 8.49 % on the page's own ease-out stream, 5.81 % on End and 4.75 % on the browser's smooth scroll) with 0 ms on, except that a run of Page Downs on the 3000 px page trails 2.09 % at a later press's start as well. The scrollbar drag cells read nothing headless.

**The named cases** (`<engine>-rimx.json`, 3000 px, motion allowed, no wheel or touch):

| cell | Chromium | WebKit |
| --- | --- | --- |
| `jj1`, a jump 20 % to 50 %, the next frame on to 65 %: largest one-frame share | 1 | 1 |
| `half`, +3 % every other frame, 15 writes: behind / runs on | 16.78 % / 208 ms | 9.23 % / 217 ms |
| `raf`, the page scrolls itself +3 % a frame from its own animation-frame loop, asking for its next frame before it scrolls: behind / runs on | 3 % in its first frame only / 0 ms | 3 % in its first frame only / 0 ms |
| `jump`, one jump 20 % to 80 %: largest one-frame share | 0.074 | 0.139 |

- `jj1`: a jump followed the next frame by a move the same way is a stream by the rule, so the whole move is drawn in that frame.
- `half`: a stream written every other frame has no step on the frame after another, so each step over 2 % glides, added up, and the ring trails it, about half as far as `release/11.2.0` (round 6's critic: 32.1 % for 258 ms in Chromium, 17.22 % for 265 ms in WebKit).
- The page whose own animation-frame loop writes the rim's **value**, asking for its next frame before it writes, runs ahead of the rim's frame count in every frame, so its second step reads as the same frame as its first; the first step's glide is not dropped and runs its length (the dock spring's 430 ms with motion allowed, within 1 % of the step by 240 ms), and the ring trails by what is left of that step until it ends. From the third step on it is a stream. This is from the source, not read: `raf` scrolls the page from such a loop, and a rim fed by a scroll listener takes each change in the frame's scroll steps, before any animation-frame callback, so it reads as a stream from its second step (above). No consumer here writes the value from such a loop: fourier's paper writes it from one animation frame per scroll event, atlas in its scroll listener.

These three come from the one-frame window; widening it to two frames would draw `half` from its second write and draw a jump with its second write two frames on whole as well. The brief's rule is kept; SITES and the release-note lines name all three.

**Tests.** The rim's, the seam's, the dock's and the overlay's test files with the token mirror pass on the cure: 40 files, 381 tests, 1 expected fail, 1 skipped (`readings/r7/cure-units.txt`). The src type-check is clean (`readings/r7/cure.tsc-src.txt`).

## GM-12: a dock never cuts under Reduce Motion

**Cause of B1.** `fade()` carries each region the change moved by a copy at its old box, made with `region.cloneNode(true)`. A clone takes attributes, inline style and children, and no animation. GM-5 draws a jump as a Web Animation on the rim's root, added to the value the inline style holds, so the copy drew the rim's new value with none of the lag the real rim still painted. It shows when the rim's value changes in the same flush as the fold, or while an earlier glide still runs.

**Cure.** In the region loop, each animation of the region's subtree (`getAnimations({ subtree: true })`: a rim's glide, a running transition) is set on the copy's matching node, with its keyframes, timing, composite and pseudo-element, paused at the region's current time; one whose time is not a number (on a scroll's timeline) is left out. The copy paints what the region painted at the change, and holds it while it fades out. The copy's held animations are not the fade's own, so a later change in the fade keeps them (the loop that re-fades a running copy cancels only the fade's own animations).

**Why held and not run on.** I first ran each on from where it stood, as the critic suggested (part A in WebKit). The copy then matched the real rim, frame for frame, and in WebKit both drew the glide's step across the fold's late frame: the frame after the fold's first comes 27 to 36 ms later, and the 120 ms glide moves by 0.31 to 0.38 of the jump in it, the copy at full strength (`readings/r7/webkit-rjump.json`, `webkit-rjump-low.json`):

| cell, WebKit, part A | reads | old box, the fold's first frame | old box, largest one-frame share | real rim, largest one-frame share |
| --- | --- | --- | --- | --- |
| the critic's ring, 0.6 to 0.5, round 6's rows | 3 | the copy: 0.5 at 1 | 1 | 0.367 to 0.386 |
| the critic's ring, 0.6 to 0.5, the copy run on | 3 | the copy: 0.6 at 1 | 0.349 to 0.377 | the same |
| a ring at 30 % to the end, `release/11.2.0` | 3 | nothing there; the rim at its new box draws 1 at 1 | - | 1 |
| a ring at 30 % to the end, round 6's rows | 3 | the copy: 1 at 1 | 1 | 0.33 to 0.377, and one read 1 (B2 in the fold) |
| a ring at 30 % to the end, the copy run on | 3 | the copy: 0.3 at 1 | 0.312 to 0.367 | the same |

Held, the old box draws what it showed and only fades, and the glide plays at the new box, where the region fades in from 0. That is the plate's rule as well: the copy that leaves keeps the paint it showed. Under Reduce Motion nothing travels at the old place.

**Readings on the cure** (part A in Chromium, on the held copy; part C in both engines, on the cure as cut; `<engine>-rjump.json`, `-rjump-low.json`, `-rjump-c.json`, `-rjump-low-c.json`):

| cell | engine | tree | reads | old box, the fold's first frame | old box, largest one-frame share | real rim, largest one-frame share |
| --- | --- | --- | --- | --- | --- | --- |
| the critic's ring, 0.6 to 0.5 | Chromium | round 6's rows | 3 | the copy: 0.5 at 1 | 1 | 0.08 to 0.152 |
| | Chromium | the cure, A / C | 3 / 3 | the copy: 0.6 at 1 | 0 | 0.09 to 0.131 / 0.091 to 0.154 |
| | WebKit | the cure, C | 3 | the copy: 0.6 at 1 | 0 | 0.339 to 0.396 |
| a ring at 30 % to the end | Chromium | `release/11.2.0` | 3 | nothing there; the rim at its new box draws 1 at 1 | - | 1 |
| | Chromium | round 6's rows | 3 | the copy: 1 at 1 | 1 | 0.084 to 0.134 |
| | Chromium | the cure, A / C | 3 / 4 | the copy: 0.3 at 1 | 0 | 0.086 to 0.141 / 0.079 to 0.149 |
| | WebKit | the cure, C | 4 | the copy: 0.3 at 1 | 0 | 0.349 to 0.377 |

The old box holds the value the ring showed and fades; the jump is drawn only at the new box, gliding, as the rim there fades in.

**Cause of S3.** On a change back to the box a running fade leaves, the region copy still fading at the region's own place faded out from where it stood while the region faded in there from 0, so the place composited down to about two thirds.

**Cure.** A region copy remembers its region (`regionOf`). On a change, a copy of the region still fading where the region now stands gives the region its strength: the region fades in from that strength, and the copy goes. The copy at the box the region leaves fades out as before.

**Readings: a reopen two frames into the fold** (`REFOLD=2`, the critic's cell, Reduce Motion; the trailing seat's composite strength at each place, 1 − Π(1 − opacity) over the seat and its copies, each frame; `<engine>-fold-refold*.json`):

| engine | tree, part | reads | the seat's place, lowest | from the reopen on |
| --- | --- | --- | --- | --- |
| Chromium | round 6's rows, A | 4 | 0.706 to 0.727 | falls to that, then back over 140 ms |
| Chromium | the cure, A | 4 | 0.895 to 0.906 | only rises |
| Chromium | the cure as cut, C | 4 | 0.85 to 0.904 | only rises |
| WebKit | round 6's rows, A | 4 | 0.684 to 0.686 | falls to that, then back |
| WebKit | the cure, A | 4 | 0.79 | only rises |
| WebKit | the cure as cut, C | 4 | 0.79 | only rises |

The lowest on the cure is the fold's own first frame of fade, the late frame after the fold (its 26 to 34 ms in Chromium; capped at 33 ms in WebKit, a share of 0.21), which every fold draws; round 6's rows draw the same frame and then fall on. From the reopen the place rises to full.

**Readings: the fold, one long frame, keyframes' shape** (the critic's cells, Reduce Motion):

| cell | engine | part | reads | largest one-frame share, any part | the overlap's lowest strength |
| --- | --- | --- | --- | --- | --- |
| the fold on scroll | Chromium | A / C | 4 / 4 | 0.112 to 0.152 / 0.151 | 1 |
| | WebKit | A / C | 4 / 4 | 0.21 / 0.21 | 1 |
| the same, one frame held 80 ms | Chromium | A / C | 3 / 3 | 0.245 to 0.255 / 0.256 | 1 |
| | WebKit | A / C | 3 / 3 | 0.263 / 0.263 | 1 |
| keyframes' shape, open and close | Chromium | A / C | 4 / 4 | 0.068 to 0.077 / 0.069 to 0.084 | 1 |
| | WebKit | A / C | 4 / 4 | 0.14 to 0.153 / 0.138 to 0.146 | 1 |

In every read the first frame shows the fade's start, and in WebKit's fold reads the leaving face hides in the frame its fade ends (Chromium's traces end before it). Part A in WebKit read the fold on the copy that ran its animations on; no region on these pages runs an animation at the fold, so the copy's change does not reach them.

**Readings: the rail, the seat cells** (part B): the rail (`<engine>-rail.json`, `rail-direct` and `rail-group`, upright and sideways, open, close and a seat change, Reduce Motion): in every frame of both engines the overlap's lowest strength is 1 and there is never more than one backdrop; the largest one-frame share of an open or a close is 0.082 in Chromium and 0.153 in WebKit, of a seat change 0.071 and 0.19. The seat cells (`<engine>-c.json`): a run gaining and losing its current seat eases its width and the dock's at most 0.083 of the change in a frame in Chromium and 0.146 in WebKit under Reduce Motion (0.081 and 0.156 with motion allowed); a dock closed from the keyboard hands focus to its folded face's button (`Tools`) or its first persistent seat (`Play`), never to a copy, in both; under the veil the plate and the regions show 0 in every frame while the fade's 8 copies stand, in both. Chromium's part B ran on the 01:23 build (Deviations).

**Residuals**, as round 6 named them, with this round's:

- the overlap's outline shows for one frame at a close's start and an open's end;
- a change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole;
- `DockCrossfade` faces still swap at once under Reduce Motion;
- the copies keep every attribute but ids and names, so a test that finds a seat by its test id may find two for the fade's length;
- the fade runs on the page's frames: where frames come slower than 30 a second it takes longer than 140 ms, as the dock's springs do, and in a hidden tab it waits for the tab to show;
- the rim's own glide runs on the page's clock, not the fade's: in WebKit the fold's late frame moves it by up to 0.4 of a jump while the rim at its new box is still fading in from 0 (the real rim's column above);
- a reopen while the rim's glide runs: the region takes its copy's strength, and the copy held the glide where it stood at the fold, so the ring at that place steps on by as far as the glide ran since the fold. Not read; from the source.

**Tests.** jsdom has no `Element.animate`, so the fade has no unit test; the dock's tests pass (above).

## GM-4b: the 1 % arrival token

Landed as `2f2050b53`, byte for byte `rows/GM-4b.patch` (`dae84744…`), which round 6's critic held. Its tests pass on the cure (`cure-units.txt`).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Landed as `64ba4a8df`, byte for byte `rows/GM-8.patch` (`08ac83a6…`), which round 6's critic held. Round 6's table, corrected in its WebKit column: on `8c2edbd54` WebKit moved neither list, light or dark (the round-6 critic's reads; my round-6 read of 1.41 px for the menu in dark was one read and did not reproduce), and Chromium moved the Select's list 2.06 px and the menu's 1.41 px, light and dark; on the cure neither moved in either engine, and the trigger pressed to 0.959. Not re-read this round: it is in the base.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel file changed between `d515ec44b` and `64ba4a8df`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`.

- **`o29/GM-5.patch`** (`52f0aa03…`) is the release row with the line's `0s` clock under Reduce Motion, re-cut with the backwards fill. Its `.vue` is byte-identical to the release row's. Read on the line's own source with both ports, on round 4's rim page alone (the line's dock does not fit the other mounts; `<engine>-rim-o29.json`): with motion allowed, none of 36 jump cells drawn whole in WebKit (34 with the glide pending in the jump's first frame, 2 drawn before its start, each at the step), the glide's largest one-frame share 0.156, and 12 streams 0 % behind and 0 ms on; in Chromium none of 18, 0.084, and 6 streams 0 % and 0 ms. Under Reduce Motion the line's `0s` clock draws each jump in its frame (12 in WebKit, 6 in Chromium), as the line does today. **Sound to port: yes**, with the three cases named to atlas.
- **`o29/GM-6.patch`** (`26f03bc1…`) is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

On an archive of the line with both ports (`b7-o29`): the src type-check is clean (`readings/r7/o29.tsc-src.txt`), and the rim's, the seam's and the run mark's test files pass 52 of 52 (`o29-units.txt`). The line's whole suite (`readings/suites/r7-o29-ports.*`, against round 5's run of the line without the ports, `o29-base`): with the ports in, 2680 tests and 38 failing names; without them, 2677 and 39. 37 are the same. The one only with the ports is a test file that cannot load because it opens `docs/audits/overfitting-audit.md`, which the archive leaves out; the two only without them are the comment-ratio gate. The src type-check is clean and the test type-check has the same 2 errors as the release's. No new failure from the ports.

## Unit suites on the release

Through `guarded`, one tree after another (`tools/r7/chain-suites.sh`, `tools/suites.sh`): the src and test type-checks and the whole unit suite, vitest at two workers, on the release and on the cure as cut, compared by name with `tools/r4/suite-diff.mjs` (`readings/r7/suite-diff.txt`).

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| `64ba4a8df` (`b7-base`, `readings/suites/r7-base.*`) | 0 errors | 2 errors, both `FourierField.smoke.test.ts` | 2747 | 42 names |
| the cure (`b7-cure`, `readings/suites/r7-cure.*`) | 0 errors | the same 2 | 2749 | the same 42 names |

No new failure: the cure's 42 failing names are the release's 42, and its 2 more tests are GM-5's (the rim's).

## Where this lane meets the others

LANDING.md has the stacks and the shared hunks (`readings/r7/stack.txt`). On `64ba4a8df` each row and `cure.patch` applies alone, and over and under the phone-register lane's `cure.patch`, the one other lane's patch that is not in the release and applies to it. GM-4b and GM-8 reverse-apply. Repin-leave's `landing.patch` no longer reverse-applies, because GM-8 edits lines it wrote; the other lanes' patches cut for 11.1.2 apply neither way.

## Trees and readings

**Readings.** `readings/r7/`: per engine the rim's cells (`-rim-cure`, `-rim-r6`, `-rim-o29`, `-rim-cure-reduce`, `-rim-c`), `rjump` and `rjump-low` (part A) and their part-C reads, the fold reads, `kfade`, `rimx`, `chev`, the rail and the seat cells; the sums (`sums.txt`, `webkit-firstframe.txt`); the stacks, the cut, the units and type-checks, the build logs and the chain log. The whole suites are in `readings/suites/r7-*`.

**Trees.** This round made `b7-base` (29 MB), `b7-cure` (30 MB), `b7-r6` (29 MB) and `b7-o29` (26 MB), each holding an archive and its witness builds and nothing of any branch; `node_modules` in each is a link. Their readings are taken. At 01:05 I asked to remove round 6's `b6-base`, and the permission check refused it; I did not try it another way, nor the removal of this round's trees or of `b6-cure`, `b5-cure` and `b5-o29`, which the same check would refuse. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and each can be removed with no loss. The critics' `trees/cr*` are untouched.

## Deviations

- The cure changed three times while the reads ran, and its pages were rebuilt each time (`readings/r7/build-c.log`, `chain.log`). Part A in WebKit (01:12 to 01:25) read GM-12 with the copy's animations run on. The copy was changed to hold them and the pages rebuilt at 01:23, before Chromium's parts A and B. At 01:38 the copy was made to leave out an animation whose time is not a number (one on a scroll's timeline), before Chromium's part C; at 01:42 a variable in it was renamed, before WebKit's parts B and C. No region on the witness pages runs an animation on a scroll's timeline, so the last two changes do not reach any read; WebKit's parts B and C and the suites are on the cure as cut.
- Part A in WebKit lost the rim's cells under Reduce Motion to a page that did not load in 30 s; part C read them again with 60 s to load.
- WebKit's part B waited on the machine's WebKit lock, held by another lane's run. I stopped it twice while it waited (no browser had started), ran Chromium's part C and the suites in the wait, and ran WebKit's parts B and C after them. The suites were stopped once at their start, for the rename, and run again whole.
- The cure's unit files and type-check ran under `guarded --light` twice while a browser run of this seat was live.
- The end-of-round stack check made a scratch repository of the archive in the session scratchpad and ran `git reset --hard` there after a chained `cd`, not as `git -C`; it touched no tree of the lane and no branch, and the scratch copy is deleted and logged.

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- A trackpad's coast and a scrollbar drag.
- A page writing the rim's value from its own animation-frame loop (named from the source above), and a reopen while the rim's glide runs.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- The overlap's outline, a change during a fade to a third box, `DockCrossfade`.
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- `o29/GM-6.patch` in a browser on atlas's line.
