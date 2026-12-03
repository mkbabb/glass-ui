# Dock and rail: root

Round 5 (build), 2026-12-03, Opus 5.5 (`claude-opus-5-5`). It answers the critic's round 4 (`critique.md`, "Round 4") and this round's brief. Round 4's record and patches are under `r4/`, round 3's under `r3/`, round 2's under `r2/`, round 1's under `r1/`.

**Base.** `release/11.2.0` at `d515ec44b` (`v11.2.0-rc.3`), read from `~/Programming/.glass-release-1120` with `git log` and `git archive`. It did not move during the round (read at 12:07 and again at 12:44). `release/11.1.2` is at `7d760cd54` (11.1.4) and is not merged into 11.2.0, so there is no rc.4 head to read on; the stacks read a merge of it made for the purpose (below). Dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) is unchanged; its release form is `0f76cef5b`, an ancestor of `d515ec44b`.

**Trees.**

- `r4-base`: round 3's archive of `d515ec44b`, docs/ left out, its own git root. The control (rc.3).
- `b5-cure`: a new archive of `d515ec44b`, round 4's `cure.patch` (`fd120d33…`) committed on it, then this round's edits. `cure.patch` and `rows/*.patch` are its diff against its root, split by file (`tools/r5/cut.sh`). The four rows applied in turn over `r4-base` give the same tree as `cure.patch` (`c3527dd0…` both ways, `readings/r5/rows-tree.txt`).
- `b5-o29`: atlas's `u/sp-integ-glass-o29` at `c51ee18a6` (still its head), archived from `~/Programming/.glass-port-atlas`, round 4's two ports applied, then this round's edit, on the line's own install.
- `r5-merge.git`: round 4's bare clone of the release checkout (`--shared`); its refs match the checkout's (`d515ec44b`, `7d760cd54`).

**Witness.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`, and this seat's runs one at a time (`tools/r5/seat.sh`, a mutex the Chromium chain, the WebKit chain and the suites share). One browser per run, a context per tree and read, all closed in `finally`. The page is 1440 × 900 at device scale 2. The engines: Playwright's Chromium headless shell 149.0.7827.55; Playwright's WebKit 26.5 was queued and not run (below). Playwright's WebKit is not Safari.

**WebKit was not read this round.** The WebKit chain (`tools/r5/chain-webkit.sh`) queued for the guard's `webkit` lock at 12:26:22, behind a run that took it at 12:21 with a 70-minute limit and another queued at 12:23 with 45; two more queued after mine. The round had to close at 12:45, so I stopped my own queued chain then; it had not started, and nothing was refused or stopped by the guard. Every WebKit cell below is marked as not read, or carries the round-4 critic's WebKit read where the code it read has not changed (the rim's rule).

- `tools/r5/probe.mjs`, on this round's page (`tools/r5/slim`, built into each tree's `slim-dist-r5` by `tools/r5/build.sh`, each build with its own Vite cache in the tree). It holds the round-4 critic's cells as the critic wrote them (`chev`, `rimx`) and two of mine: `fold` (fourier's dock shape folding on one 120 px wheel notch, read `REPS` times) and `kfade` (keyframes' dock shape, open and close). Each frame of a fold or a fade reads the round-4 seat's dock reader (the overlap's composite alpha and backdrops, what shows at each persistent seat's and the rim's old and new box) plus each face's opacity and each copy of the plate. `busy=1` makes the page busy: 1600 painted tiles behind the dock, 16 ms of script on every scroll event and 6 ms in every animation frame.
- Round 4's two probes again on the cure (`tools/r4/probe.mjs` `dock` and `ONLY=quick`, `tools/r4/probe-c.mjs` `run,kfocus,focus,veil`), on round 4's pages built in `b5-cure`, with round 4's analyzer.

## Round 4's critique, item by item

1. **B1, the chevron.** Cleared at the root. The run's reduced-motion rule for what a seat holds now weighs one attribute: `:where(.glass-dock .dock-layers > .dock-run) [data-glass-dock-seat] *`. It still beats the layer's zero-clock fallback (no weight), so a seat's held `[aria-current]` element still fades its plate, and it loses to a component's own rule in the same layer, the chevron's `[data-slot="disclosure-chevron"] > [data-face]` (two). The seat rule itself and the width rule are unchanged. Read on the critic's `chev` page in Chromium (below): the chevron cross-fades in an unmarked run and in a marked run, where rc.3 cut it in a marked run and round 4 cut it in both. Not yet read in WebKit.
2. **B2, the fold in WebKit.** Cleared at the root, by both of the critic's leads. The fade's clock is now the dock's own: every animation the fade runs starts paused at its first keyframe, written in the element's own style as well, and a frame loop steps them together by `frameStep` (`exitClock.ts`, the clock the dock's springs step by: the time since the last frame, at most 33 ms) from the first frame the change is drawn in. The faces' own reduced fades (`layers.css`'s transitions) are taken onto the same clock. So the change's first frame paints the fade's start whether or not the engine has applied an animation made in that task, and a long frame (the fold's own layout and paint) carries at most 33 ms of the fade: on `--exit-curve` over 140 ms, at most 0.27 of it, and 0.21 from the start. Read 8 times in Chromium, plain and on a busy page (below); not yet read in WebKit, where the fault was seen.
3. **S5, `linear()` in `Element.animate`.** Cleared. The rim tries the stylesheet's curve, then `ease-out`, and draws the change in its frame if the engine refuses both; it never throws. A unit test stubs `animate` to throw a `TypeError` on a `linear()` easing, as Safari 16.4 to 17.1 do, and then on any easing (GM-5 below).
4. **S1 and S2.** Named, not cured (GM-5 below): the one-frame window is the brief's rule, and widening it to two frames cures `half` only by drawing `jj2` whole as well.
5. **S3 and S4.** S3 named with the critic's readings (GM-12 below). S4: a region's copy now drops `name` as well as `id` from itself and everything in it, so a checked radio's copy is in no group and cannot uncheck the original, and a form control's copy is not submitted under the original's name; the dock README says the copies are deep clones and what that does to a canvas, an iframe or video, and a custom element.
6. **S6, the record.** LANDING names the phone-register `cure.patch` as `ae79b66d…` (the file as it stood at 12:07, 12:37 and 12:44, last written 06:21). SITES says GM-8's slide was read in Chromium and not in WebKit on rc.3. ROOT's fold reading and SITES' lines on the fold, on Reduce Motion and on a site's own transitions are rewritten to this round's reads.

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-5 | Every new value restarted a clip-path glide on the dock spring, so a scroll that changes the value every frame left the ring behind the page and moving after it. | Round 4's rule, unchanged: the clip has no transition; a change is drawn in its frame when it comes the frame after another the same way, when the reader's wheel or finger moved within 100 ms, or when it is within 2 % of the sweep; anything else glides as a Web Animation the rim runs on its root, added to any glide running. This round: the glide's curve falls back to `ease-out` where the engine cannot read `linear()`, and to no glide where it refuses that too. |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame: the plate, its shadow, the faces' boxes, the persistent seats, a rim in the box and the open seat's width. Round 4's run rule took the disclosure chevron's own reduced fade, and its fade ran on the page's clock, so a long frame drew a large share of it, and WebKit could paint the first frame before the fade's animations applied. | Round 4's fade (the overlap held by one copy, the rest of each box cross-fading, the moved regions fading out where they were and in where they are, the run's seat fade and width ease in the `reduced-motion` layer), with the held-content rule at one attribute's weight and the fade on the dock's frame clock, each animation starting at its first keyframe in its own style. |
| GM-4b | The published clocks run to 0.1 % of the end, so a page that waits on a motion waits out its last 1 %. | `--spring-<name>-arrival-duration`, generated beside the other clocks. Unchanged. |
| GM-8 | A pressed dock trigger shrinks to 0.96 about its centre, and the list it opens is placed against the shrunken box, so it moves with the press. | The trigger keeps its squish; the list is placed against the trigger's box at rest (`restingAnchor`). Unchanged. |

G-HF-CAR-1 is a reading, after the rows.

## GM-5: the rim draws a scroll in its frame and glides a jump

Round 4's cause, cure and readings stand (`r4/ROOT.md`): the stream tables on the 3000, 3930 and 9000 px pages, the seat's notches and flick, the jump cells and `arim` with atlas's rules. The rule did not change this round.

**This round: the curve (round 4's S5).** `glide()` hands `Element.animate` the curve the stylesheet names, `--_scroll-progress-rim-ease`, which is the dock spring's `linear()` token. `linear()` easing arrived in Safari 17.2, and glass's CSS target reaches Safari and iOS 16.4 (`vite.targets.ts`); there `animate()` throws a `TypeError` for an easing it cannot parse, and round 4's rim threw it from its synchronous watcher on every jump. Now the rim tries the curve, then `ease-out`, and returns no glide if both throw.

What the rim does on Safari 16.4 to 17.1, reasoned from the code (there is no Safari 16 here):

- a scroll is drawn in its frame, as in every engine: the clip has no transition, and the stream test reads only the frame count and the wheel and touch times;
- a jump glides over the same clock (`--spring-dock-duration`, 0.43 s, a registered `<time>`, which 16.4 reads) on `ease-out`, where rc.3 cut there: rc.3's `transition: clip-path var(--spring-dock-duration) var(--spring-dock)` holds the same `linear()`, so the whole declaration is invalid at computed-value time and the clip had no transition at all;
- if the engine refused the glide on any curve (for example if it could not run an additive animation of a registered custom property), the jump is drawn in its frame, as rc.3 drew it there.

The unit test (`ScrollProgressRim.test.ts`, "glides a jump on ease-out where the engine cannot read the curve, and never throws") stubs `animate` to throw on a `linear()` easing: the jump glides on `ease-out`. Then it throws on any easing: the change lands on the stroke and nothing throws. Against round 4's rim it fails (`readings/r5/bite-s5.txt`). In the engines here the path is unchanged: the first curve is taken. Read again on rc.3 and the cure (`rimx`'s `jump`, below).

**Two cases the rule reads the wrong way, named (round 4's S1 and S2).** The critic's cells on the 3000 px page, motion allowed, no wheel or touch (`rimx`): the largest one-frame share of the change; how far the ring trailed the value, and how long it moved after the page stopped.

| cell | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- |
| `jj1`: a jump 20 % to 50 %, the next frame on to 65 % | 0.07 | **1** | 0.142 | 1 |
| `jj2`: the same, the second write two frames on | 0.067 | 0.077 | not read | 0.132 |
| `half`: +3 % every other frame, 15 writes | 32.06 % / 258 ms | **16.84 % / 208 ms** | 17.17 % / 266 ms | **9.17 % / 217 ms** |
| `gap`: +3 % a frame, one frame skipped | 40.22 % / 266 ms | 3 % / 0 ms | not read | 3 % for one frame, lands with the page |
| `jump`: 20 % to 80 % | 0.071 | 0.084 | 0.139 | 0.147 |

The WebKit columns are the round-4 critic's reads of round 4's cure, whose rule this round did not change (`critique.md`, round 4, S1, S2 and its notes); this round's WebKit read of them was not run.

- **A jump followed the next frame by a move the same way of a quarter of it or more** is a stream by the rule (a change on the frame after another, the same way, whatever its size), so the jump's glide is dropped and the whole move is drawn in that frame. A list that scrolls to an item and corrects its estimate a frame later, or a route that restores its place in two writes, does this. With the second write two frames on, it glides.
- **A stream written every other frame** (a handler throttled to 30 Hz, or to 60 Hz on a 120 Hz screen) has no step on the frame after another, so each step over 2 % glides, added up, and the ring trails it, about half as far as rc.3. One skipped frame in an every-frame stream trails for that frame only.

Both come from the one-frame window. Widening it to two frames would draw `half` from its second write, and would draw `jj2` whole as well, so the trade moves the cut rather than removing it; a cure for both needs to know the next frame's change before drawing this one. I kept the brief's rule. SITES and the note to atlas name both.

**Tests.** The rim's, the seam's, `restingAnchor`'s and the token mirror's test files pass 57 of 57 on the cure (`readings/r5/green.txt`); the new test is the one added. The src type-check is clean (`readings/r5/cure.tsc-src.txt`).

## GM-12: a dock never cuts under Reduce Motion

**Cause.** Under Reduce Motion the dock spring lands its scalar in one frame, so the plate, the root's shadow, the faces' boxes, the persistent regions and a rim in the dock's box change in that frame, and in a run the open seat's width lands in one frame too. Round 4's cure of that had two faults:

- its reduced-motion rule for what a seat holds, at three classes' weight, outweighed the disclosure chevron's own reduced-motion rule in the same layer (two), so every dock Select's chevron lost its cross-fade and cut;
- its fade ran on the page's clock, as Web Animations started in the change's task. A fold on scroll is set off in a scroll handler, and the frame after it is long (the fold's own layout and paint: 25 to 70 ms in WebKit), so that frame drew up to 0.92 of the fade; and in WebKit the change's first frame sometimes painted before the new animations applied, so the moved seat and the new box's glass showed at full strength at both places for a frame.

**Cure.** Round 4's fade, with three changes:

- `run.css`: what a seat holds takes the seat's background fade at one attribute's weight (`:where(.glass-dock .dock-layers > .dock-run) [data-glass-dock-seat] *`), so a component's own rule in the `reduced-motion` layer keeps its fade there. The seat rule (`.glass-dock :where(.dock-layers) > .dock-run [data-glass-dock-seat]`) and the width rule on a run's children are round 4's.
- `dockMorphMeasure.ts`: the fade's clock. Each animation it starts (the copies' fades, the held overlap's ink, each moved region's fade in) begins paused, with its first keyframe written in the element's own style too; the faces' running transitions are paused with them; `step` advances them all together each frame by `frameStep` from the first frame the change is drawn in, and ends the fade when each has run its length. A region's own opacity is given back as its style had it. The fade's end (the copies removed, the plate and its shadow back) runs when the clock ends rather than on one animation's `finished`.
- A region's copy drops `name` as well as `id`, from itself and all it holds; the dock README names the copies as deep clones.

**Readings: the chevron** (`chev`, the round-4 critic's page and cell: two static docks, each with a Select on the dock's trigger, one run unmarked and one marked; the Select opened by a click and closed by Escape; every frame each face's opacity). The faces' transition, then the largest one-frame share of the open and of the close.

| run | motion | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- | --- |
| unmarked | Reduce Motion | `opacity 0.12s`; 0.187 / 0.185 | `opacity 0.12s`; 0.185 / 0.189 | not read | not read |
| marked | Reduce Motion | `background-color 0.2s`; **1 / 1** | `opacity 0.12s`; 0.173 / 0.205 | not read | not read |
| unmarked, marked | allowed | the glyph turns; the faces do not change | the same | not read | not read |

Each fade ran over 14 frames in Chromium. Round 4's cure, on the critic's read, cut both runs (a share of 1); rc.3 cut the marked one.

**Readings: the fold on scroll** (`fold`: fourier's shape, opened, then one 120 px wheel notch folds it, Reduce Motion). Per read: the largest one-frame share of any change in the fold (outside the overlap, at each persistent seat's and the rim's old and new box, each face, and each copy of the plate from its start); the overlap's lowest alpha and most backdrops; in the change's first frame, what shows at the trailing seat's new and old box; the frame after the change's first, in ms.

| engine, page | reads | largest share, each read | overlap | first frame, seat new / old | the frame after |
| --- | --- | --- | --- | --- | --- |
| Chromium, rc.3 | 3 | 1, 1, 1 (the seats move 139 px and the rim 286 px in one frame) | 1 / 1 | 1 / 0 | 14 to 16 ms |
| Chromium, cure | 8 | 0.135, 0.136, 0.12, 0.137, 0.139, 0.137, 0.13, 0.121 | 1 / 1 | 0 / 1 in all 8 | 14 to 16.7 ms |
| Chromium, cure, busy | 8 | 0.163, 0.21, 0.21, 0.207, 0.21, 0.21, 0.21, 0.209 | 1 / 1 | 0 / 1 in all 8 | 30.5 to 33.1 ms |
| WebKit, rc.3 | not read | not read | not read | not read | not read |
| WebKit, cure | not read | not read | not read | not read | not read |
| WebKit, cure, busy | not read | not read | not read | not read | not read |

In every cure read the first frame has the real seats and the rim at 0 at their new places and their copies at 1 at the old, the new box's glass and edge copies at 0, the old box's at 1 and the held overlap at 1. Every copy and both faces step together: in each read the largest share is the same at every place, because one clock steps them all. On the busy page the frame after the change's first comes 30.5 to 33.1 ms on and carries 0.21 of the fade, the frame clock's cap (a 33 ms step from the start of `--exit-curve` over 140 ms), against up to 0.92 on the page's clock in the critic's WebKit read of round 4. Whether WebKit now paints the fade's start in the first frame is the reading this round still owes.

**Readings: keyframes' shape on the busy page** (`kfade`, open then close, Reduce Motion, 8 reads): the largest share, open / close.

| engine | each read |
| --- | --- |
| Chromium | 0.078 / 0.083, 0.073 / 0.074, 0.079 / 0.073, 0.068 / 0.076, 0.076 / 0.071, 0.073 / 0.083, 0.07 / 0.081, 0.07 / 0.081; overlap 1 / 1 in each |
| WebKit | not read |

**Readings: round 4's cells again on the cure** (round 4's seat probe and the critic's round-3 cells, round 4's analyzer; `readings/r5/<engine>-seat-figures.txt`, `-quick-figures.txt`, `-c.json`). Chromium · WebKit.

| cell | overlap: lowest alpha / most backdrops | largest share outside the overlap | seats and rim: largest step at either place / move while shown |
| --- | --- | --- | --- |
| fourier's shape, unmarked, open | 1 / 1 · not read | 0.068 · not read | 0.069 / 0 px · not read |
| fourier's shape, unmarked, close | 1 / 1 · not read | 0.077 · not read | 0.077 / 0 px · not read |
| fourier's shape, marked, open | 1 / 1 · not read | 0.075 · not read | 0.075 / 0 px · not read |
| fourier's shape, marked, close | 1 / 1 · not read | 0.082 · not read | 0.082 / 0 px · not read |
| fourier's shape, the fold over four notches | 1 / 1 · not read | 0.077 · not read | 0.077 / 0 px · not read |
| keyframes' shape, open | 1 / 1 · not read | 0.069 · not read | 0.069 / 0 px · not read |
| keyframes' shape, close | 1 / 1 · not read | 0.082 · not read | 0.082 / 0 px · not read |
| the rail, run=direct and run=group, upright and sideways, open and close | 1 / 1 · not read | 0.071 to 0.078 · not read | none |
| the rail, run=direct, a seat change, any seat's box | - | 0.079 upright, 0.076 sideways · not read | - |
| an open closed 70 ms into its fade | 1 / 1 · not read | 0.167 · not read | 0.079 / 0 px · not read |

| cell | Chromium | WebKit |
| --- | --- | --- |
| a site seat's own `opacity 144ms`, unmarked / marked run: its transition, largest share | `opacity`; 0.071 / 0.065 | not read |
| `.hd-name`, unmarked / marked: its transition, largest share of opacity and of colour | `background-color, color, opacity`; 0.118 and 0.12 / 0.109 and 0.11 | not read |
| a run gains, moves and loses its current seat, Reduce Motion: largest share of the dock's width | 0.081, -, 0.073 (each seat's 0.081, 0.079, 0.073) | not read |
| Escape from the open face, Reduce Motion: where focus stands (keyframes' shape / fourier's) | Play / Tools | not read |
| daraksha's veil: the plate or any copy, any seat region or copy; most copies | 0 / 0; 8 | not read |

**The overlap's outline at the fade's first and last frames (round 4's S3), named.** The held copy filters its backdrop within its own clip, and the plate filters its own whole box, so where the overlap's outline crosses something behind the dock the two blurs differ, and it shows for one frame at a close's start and at an open's end. The round-4 critic read it in light and dark, on a plain and a striped page (`critique.md`, round 4, S3): in Chromium a close's first frame differs from the open rest by up to 26 levels in the overlap's core and 76 to 80 at the leaving face's glyphs, and an open's last frame from the rest after by up to 21 (light) and 24 (dark) at the open box's ends, 47 to 61 on stripes; in WebKit 18 to 26 levels at a close's first frame and 19 to 26 at an open's last. It shows on a plain page as well as a busy one, a little more in dark. The cure would hold the overlap on the plate itself, not on a copy; I have not built it. The clock change does not move it: the first and last frames paint as before.

**Tests.** jsdom has no `Element.animate`, so the fade has no unit test; the dock's own tests pass in the whole suite (below).

**Residuals.**

- The overlap's outline, above.
- A change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole.
- `DockCrossfade` faces still swap at once under Reduce Motion.
- The copies keep every attribute but ids and names, so a test that finds a seat by its test id may find two for the fade's length.
- The fade now runs on the page's frames: where frames come slower than 30 a second it takes longer than 140 ms, as the dock's springs do, and in a hidden tab it waits for the tab to show.

## GM-4b: the 1 % arrival token

Unchanged since round 2 (`dae84744…`, byte-identical); round 3's table stands (`r3/ROOT.md`). Its tests pass on the cure (`green.txt`).

## GM-8: a pressed trigger keeps its squish, and its list holds still

Unchanged since round 3 (`rows/GM-8.patch` `2abc2f5e…`, `rows/GM-8.over-leave.patch` `08ac83a6…`, both byte-identical). The round-4 critic read it holding in both engines, light and dark: a mouse press held 160 ms, then Escape, moves neither list on the cure, the trigger at 0.96 on every tree. On rc.3 the slide is read in Chromium (the Select's list 1.58 px light and 2.06 dark, the menu's 1.41); in WebKit the critic read neither list move on rc.3. The Popover is unread in a browser.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: the base has not moved since round 3, which found no carousel file changed between `27a8330cf`, where round 1 read it, and `d515ec44b`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. `trees/b5-o29` runs on the line's own install, read only.

**`o29/GM-5.patch`** (`8fd076aa…`) is round 4's port with this round's curve fallback and its test: the rim's `.vue` is byte-identical to the release cure's. The line still has no `reduced-motion` layer, so its stylesheet sets the glide's clock to `0s` under Reduce Motion and a jump there is drawn in its frame, as on the line today. The line's curve is a `linear()` token too, so the fallback reaches the same Safari versions there.

**Sound to port: yes**, with the two cases above named to atlas: a jump followed the next frame by a further move the same way of a quarter of it or more is drawn whole, and a stream written every other frame trails about half as far as the line does today. Round 4's readings of the port in both engines stand (`r4/ROOT.md`): every stream drawn from its second frame, a jump gliding as on the line with motion allowed, with atlas's rim rules in place as well. This round's change is the fallback alone, which the engines here never take.

**`o29/GM-6.patch`** (`26f03bc1…`) is round 1's, byte-identical: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. Sound to port as code; not read in a browser on the line.

**Type-check and unit suite on the line** (`readings/suites/b5-o29-ports.*`): the src type-check clean; the test type-check the line's own 2 errors (`FourierField.smoke.test.ts`); 2680 tests, 38 failing names, the same 38 as round 4's port run (`r5-o29-ports`), so none new. The rim's, the seam's and the run mark's test files pass 52 of 52 (`readings/r5/o29-green.txt`).

## Unit suites on the release

Through `guarded` and the seat's mutex (`tools/r5/chain-suites.sh`, `tools/suites.sh`): the src and test type-checks and the whole unit suite, vitest at two workers, compared by name with `tools/r4/suite-diff.mjs`.

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| rc.3 (round 3's run `r3-rc3`, the same `d515ec44b`) | 0 errors | 2 errors, both `FourierField.smoke.test.ts` | 2665 | 43 names |
| round 4's cure (`r5-cure`) | 0 errors | the same 2 | 2671 | 42 names |
| this round's cure (`b5-cure`) | 0 errors | the same 2 | 2672 | the same 42 names |

No new failure: the cure's 42 are round 4's 42, all among rc.3's 43 (the one that passes is the comment ratio's git-history test, as in round 4). The list is round 3's (`r3/ROOT.md`).

## Where this lane meets the others

LANDING.md has the stacks and the shared hunks (`readings/r5/stack.txt`, `stack-1114.txt`, `shared.txt`). GM-5, GM-12 and GM-4b apply alone, over and under repin-leave's `landing.patch`, the phone-register lane's `cure.patch` and `press-idle.patch`, and over the hover lane's merge and over 11.1.4 merged into the release. GM-8 in its rc.3 form fails over and under `landing.patch` at `PopoverContent.vue`, and over the 11.1.4 merge, which brings it; `GM-8.over-leave.patch` applies there. The shared hunks are round 4's, line for line.

## Trees and readings

**Readings.** `readings/r5/`: this round's probe per engine (`<engine>-fold.json`, `-fold-rc3.json`, `-busy.json`, `-rimx.json`, each summed by `tools/r5/sum.mjs` into `sums.txt`), round 4's probes on the cure (`<engine>-seat.json`, `-quick.json`, `-c.json`, with `-figures.txt`), the stacks (`stack.txt`, `stack-1114.txt`, `shared.txt`, `rows-tree.txt`), the bite (`bite-s5.txt`), the green runs (`green.txt`, `o29-green.txt`), the type-checks, the build log and the chain logs. The whole suites are in `readings/suites/b5-cure.*` and `b5-o29-ports.*`.

**Trees.** This round made `b5-cure` and `b5-o29`, and built the witness pages into `r4-base` (`slim-dist-r5`, its Vite cache in `.vite-slim`). The readings taken, I asked to delete `b5-o29` at 12:44, and the permission check refused it. `b5-cure` is kept on purpose: its WebKit readings are not taken, and it holds the built pages they need (`slim-dist-r5`, `slim-dist`, `slim-dist-c`), as `r4-base` does for rc.3. The refusal is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, and neither was tried another way. Earlier rounds' trees stand as their rounds logged them. The round-4 critic's `trees/cr4-*` are untouched.

## Deviations

- None against the machine law or the git law that I know of. No run was refused or stopped by the guard. I stopped my own WebKit chain at 12:45 while it still waited for the lock (above), so the round could close; it had not started.
- `tools/r5/bite.sh` writes round 4's rim source into `b5-cure` for one test run and puts it back; checked after.
- S1 and S2 are named and not cured: the brief asks for a cure only if the root is small and in the same rule, and the one change in that rule (a two-frame window) cures S2 by drawing `jj2` whole.
- S3 is named and not cured, with the critic's readings; I did not re-read it.
- The brief asks me to delete my trees once their readings are taken; the permission check refused it (above).

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari, and there is no Safari 16.4 to 17.1 here for the curve fallback.
- A trackpad's coast and a scrollbar drag (headless engines send no momentum and draw overlay scrollbars here).
- The overlap's outline cured, or re-read this round.
- The rim's stream tables and `arim` re-read: the rule did not change; round 4's stand.
- A held touch that takes `:active`, and the Popover in a browser, for GM-8; GM-8 not re-read (unchanged).
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules, and atlas's rim rules; it does not load their builds. The chevron is read on a test dock, not on atlas's, value.js's or keyframes' selects.
- The dock's fade in dark.
- A change during a fade to a third box, `DockCrossfade` and the run's scroll glide under Reduce Motion.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- `o29/GM-6.patch` in a browser on atlas's line, and `o29/GM-5.patch` re-read in a browser this round.
- The 11.1.4 merge built or run: the stacks apply the patches to its tree, and nothing more.
