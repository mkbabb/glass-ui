# Dock and rail: root

Round 6 (build), 2026-12-03, Opus 5.5 (`claude-opus-5-5`). It answers the round-5 critic (`critique.md`, "Round 5"). Round 5's record and patches are under `r5/`, round 4's under `r4/`, round 3's under `r3/`, round 2's under `r2/`, round 1's under `r1/`.

**Base.** `release/11.2.0` at `8c2edbd54`, read from `~/Programming/.glass-release-1120` with `git log` and `git archive` at 13:19. Since rc.3 (`d515ec44b`) it has merged `release/11.1.2` at 11.1.4 (`8a6228b55`, which brings repin-leave's overlay leave) and taken 14 fixes. None of those touches the rim's files, the spring tokens or their generator, `dockMorphMeasure.ts`, `useDockMorph.ts`, `layers.css` or the carousel. At 13:37 the release stood at `88bb811f3`, one commit on (13:18, the demo's dependency scan: two demo stories and `vite.config.ts`), which touches no file of this lane; every row, `cure.patch` and the phone-register cure apply over it in turn (`tools/r6/stack-head.sh`, `readings/r6/stack-head.txt`). The browser reads and the suites are on `8c2edbd54`. Dock-frames' `cure-11.1.2.patch` (`89d20ea8…`) is unchanged; its release form is `0f76cef5b`, an ancestor of `8c2edbd54`, so every patch here is cut over it.

**Trees.**

- `b6-base`: an archive of `8c2edbd54`, docs/ left out, its own git root. The control.
- `b6-cure`: another archive of `8c2edbd54`, round 5's GM-5, GM-12, GM-4b and `GM-8.over-leave.patch` applied and committed (all four apply there), then this round's change. `cure.patch` and `rows/*.patch` are its diff against its root, split by file (`tools/r6/cut.sh`). The four rows applied in turn over `b6-base` give the same tree as `cure.patch` (`d5e934eb…`, `readings/r6/stack.txt`).

**Witness.** Every run went through `guarded`, WebKit's through `guarded --exclusive webkit`, which admitted mine at 13:30, three minutes after I queued it. This seat's browser runs and suites took one mutex (`tools/r6/seat.sh`), so only one ran at a time. One browser per run, a context per tree and read, all closed in `finally`. The page is 1440 × 900 at device scale 2. The engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Playwright's WebKit is not Safari. No run was refused or stopped.

- The page is the round-5 critic's (`tools/critic-r5/slim`) with keyframes' dock shape added from round 5's page (`tools/r6/slim`), built from each tree's own source into `slim-dist-r6` (`tools/r6/build.sh`), each build with its own Vite cache in its tree.
- The probe is the round-5 critic's (`tools/critic-r5/probe.mjs`), its cells as the critic wrote them, with one cell added (`tools/r6/probe.mjs`, `kfade`). Its `fold` reads, each frame, every part the fade carries: the seat and its copy, the rim and its copy, each glass and edge copy, the held overlap, and each face as its painted strength, 0 when its `visibility` is `hidden`, else its opacity. `BUSY=1` and `LONG=80` are the critic's: 1,600 painted tiles behind the dock with 16 ms of script in every scroll event and 6 ms in every frame; one 80 ms burn of script in the second frame after the fold.
- `tools/r6/table.mjs` sums each fold file: per read, the largest one-frame step of the leaving face, the entering face and every other part, the leaving face's strength in the frame before it hides, and the first frame. `tools/r6/sum.mjs` (the critic's, with `kfade` and `trig` lines) writes the rest.

## Round 5's critique, item by item

1. **B1, the leaving face hides on the page's clock.** Cured at the root, by the critic's first lead, inside the clock (GM-12 below). The face's hide is a `visibility` transition (a 140 ms hold) that the change's own patch starts after `fade()` runs, so the clock never held it. Now the clock takes up, on its first frame, any transition on a face that it does not hold yet, at its own start, so the hide runs out on the fade's clock and the face hides as its fade ends. Read in both engines, plain, busy and after one long frame, with each face's `visibility` read as well as its opacity.
2. **S1, the record's claims on the faces.** They now rest on that read: ROOT and SITES say the faces and the leaving face's hide step on the clock, and give the figures.
3. **S2, SITES to atlas.** Rewritten to the two name sets as they read (`tools/r4/suite-diff.mjs` over `readings/suites/o29-base`, the line without the ports, and `b5-o29-ports`): with the ports in, 38 failing names; 37 of them fail without the ports too; the other is a file that cannot load, `tests/docs/consumer-paths-exist.test.ts`, because it opens `docs/audits/overfitting-audit.md` and the archive leaves docs/ out. The run without the ports does not hold that test file. Two names fail only without the ports (the comment-ratio gate).
4. **S3, LANDING cut for rc.3.** Re-cut over `8c2edbd54`. The release holds repin-leave's `landing.patch`, so GM-8 is cut over it: `rows/GM-8.patch` is round 5's `GM-8.over-leave.patch`, byte-identical, and `cure.patch` carries it. Every patch here applies to `8c2edbd54` alone and with the phone-register cure (LANDING).
5. **S4, GM-5's two cases.** SITES gives the round-5 critic's reads of `half`: 16.7 % behind and 208 ms on in Chromium, 14.11 % and 216 ms in WebKit, against rc.3's 32.08 % and 266 ms, and 28.01 % and 264 ms. "About half" holds in both.
6. **S5, parsimony.** The cure adds no mechanism: the clock's adoption of the faces' transitions, which `fade()` ran once, becomes a function the clock also runs on its first frame. `dockMorphMeasure.ts` +17 −9 against round 5; GM-12 is +537 −30 against the release.

## The rows

| row | cause | cure |
| --- | --- | --- |
| GM-5 | Every new value restarted a clip-path glide on the dock spring, so a scroll that changes the value every frame left the ring behind the page and moving after it. | Round 5's, unchanged: the clip has no transition; a change is drawn in its frame when it comes the frame after another the same way, when the reader's wheel or finger moved within 100 ms, or when it is within 2 % of the sweep; anything else glides as a Web Animation the rim runs on its root, added to any glide running, on the spring's curve, then `ease-out`, then none where the engine refuses both. |
| GM-12 | Under Reduce Motion the dock spring snapped the morph in one frame: the plate, its shadow, the faces' boxes, the persistent seats, a rim in the box and the open seat's width. Round 5's fade put every part on the dock's frame clock but the leaving face's hide, which ran on the page's clock, so a frame that came late cut the face from where its fade stood. | Round 5's fade, with the leaving face's hide taken onto the same clock. |
| GM-4b | The published clocks run to 0.1 % of the end, so a page that waits on a motion waits out its last 1 %. | `--spring-<name>-arrival-duration`, generated beside the other clocks. Unchanged. |
| GM-8 | A pressed dock trigger shrinks to 0.96 about its centre, and the list it opens is placed against the shrunken box, so it moves with the press. | The trigger keeps its squish; the list is placed against the trigger's box at rest (`restingAnchor`). Unchanged, cut over the release's overlay leave. |

G-HF-CAR-1 is a reading, after the rows.

## GM-12: a dock never cuts under Reduce Motion

**Cause, this round.** Under Reduce Motion the morph's arm runs after the patch that swaps the faces and calls `settle()`, then `fade()`, in the same task. `fade()` takes into its clock the faces' CSS transitions alive when it runs. `settle()` clears the leaving face, and the patch that removes its `is-leaving` lands after `fade()` returns, in the same flush. That patch takes the face to `:not(.is-active):not(.is-leaving)`, `visibility: hidden`, under `visibility 0s linear var(--dock-fade-reduced)` (`layers.css`): a new transition, a 140 ms hold on the page's clock, which the fade's clock never held. A frame longer than the clock's 33 ms cap leaves the fade behind the page by the excess, so the face was hidden while its fade still stood at a third to a half, and after one long frame at full strength (the round-5 critic's reads, below).

**Cure.** In `dockMorphMeasure.ts`, the loop that pauses the faces' transitions and adds them to the clock becomes `adopt`. `fade()` runs it as before. The clock runs it once more on its first frame, the frame the change is first drawn in, which comes after that patch: any face transition it does not hold yet (the hide) is paused, set to the clock's start, and stepped with the rest from there. Its end is the fade's end, so the face hides in the frame its fade reaches 0. A transition the clock already holds (a face's fade, or a fade a running clock left) keeps where it stands. `getAnimations()` flushes style, so the hide exists by then in both engines whether or not anything read style after the patch.

**Readings: the fold on scroll** (`fold`: fourier's shape, opened, then one 120 px wheel notch folds it, Reduce Motion). Per read, the largest one-frame step of the leaving face's painted strength; the largest of every other part the fade carries (the entering face, the seat's and the rim's copies, each glass and edge copy, the held overlap); the leaving face's strength in the frame before it hides; and, in the change's first frame, the seat at its new place and its copy at the old, the new box's glass and the old's. The seat and the rim themselves are 0 at their new places from the first frame while their copies hold 1 at the old, so their own one step is that swap and is not counted. Files: `readings/r6/<engine>-fold.json`, `-fold-busy.json`, `-fold-long.json`, `-fold-base.json`; the sums are `readings/r6/table.txt`.

| engine, page | reads | leaving face, largest step | every other part | leaving face, the frame before it hides | first frame: seat new / old, glass new / old |
| --- | --- | --- | --- | --- | --- |
| WebKit, plain | 10 | 0.21 in all 10 | 0.21 in all 10 | 0.003 to 0.051 | 0 / 1, 0 / 1 in all 10 |
| WebKit, busy | 10 | 0.21 in all 10 | 0.21 in all 10 | 0.008 to 0.057 | 0 / 1, 0 / 1 in all 10 |
| WebKit, one 80 ms frame | 8 | 0.263 in all 8 | 0.263 in all 8 | 0.011 to 0.055 | 0 / 1, 0 / 1 in all 8 |
| WebKit, `8c2edbd54` | 3 | 0.693 to 0.717 (both faces; the seat moves 139 px in one frame while shown) | - | 0.036 to 0.048 | 1 / -, - |
| Chromium, plain | 10 | 0.2 to 0.21 | 0.2 to 0.21 | 0.033 to 0.084 | 0 / 1, 0 / 1 in all 10 |
| Chromium, busy | 10 | 0.21 in all 10 | 0.21 in all 10 | 0.026 to 0.139 | 0 / 1, 0 / 1 in all 10 |
| Chromium, one 80 ms frame | 8 | 0.255 to 0.263 | 0.255 to 0.263 | 0.033 to 0.084 | 0 / 1, 0 / 1 in all 8 |
| Chromium, `8c2edbd54` | 3 | 0.075 to 0.081 (both faces; the seat moves 139 px in one frame while shown) | - | after the read's window | 1 / -, - |

The round-5 critic's reads of round 5's cure, for the same cells, by the same reader: the leaving face's largest step 0.21 to 0.4 in WebKit plain, 0.375 to 0.489 busy, 1 after the long frame, and 0.406 to 0.482 in Chromium after the long frame (`readings/critic-r5/`), each in the frame its `visibility` turned `hidden`.

What the traces show: the leaving face stays `visible` through the fade and turns `hidden` in the frame its opacity reaches 0, with the other parts: 245 to 324 ms after the wheel in WebKit, 178 to 250 ms in Chromium. The machine was loaded through these runs (load 35 to 48), so even Chromium's plain page drew the frame into the fold 38 to 47 ms after the one before, against round 5's 14 to 16; the busy page's frames ran 53 to 64 ms in both engines, and the long frame 81 to 99 ms. One clock steps every part, so in each read the largest step is the same at every place: 0.21 is the cap's 33 ms step from the start of `--exit-curve` over 140 ms, and 0.263 the same step after the long frame, which the clock cuts to 33 ms. The overlap's copy holds at 1 throughout in every read.

**Readings: keyframes' shape** (`kfade`: open, then close, Reduce Motion, 8 reads; Play is the one persistent seat). The largest one-frame step of any face's painted strength, Play's copy, each glass and edge copy and the held overlap; the overlap's lowest strength.

| engine | open | close | overlap, lowest |
| --- | --- | --- | --- |
| WebKit | 0.089 to 0.098 | 0.136 to 0.171 | 1 in all 16 |
| Chromium | 0.069 to 0.085 | 0.073 to 0.083 | 1 in all 16 |

On `8c2edbd54` the dock's box and its plate land in one frame (the width moves 223 px in it) and only the faces fade, on the page's clock: their largest step there is 0.15 to 0.157 open and 0.116 to 0.118 close in WebKit, 0.08 to 0.081 and 0.074 to 0.076 in Chromium (2 reads each).

**Readings: the chevron** (`chev`, the round-4 critic's cell: a Select on the dock's trigger in an unmarked and a marked run, opened by a click and closed by Escape, Reduce Motion). The faces' transition, then the largest one-frame share of the open and of the close.

| run | WebKit | Chromium |
| --- | --- | --- |
| unmarked | `opacity 0.12s`; 0.242 / 0.224 over 12 frames | `opacity 0.12s`; 0.185 / 0.177 over 14 |
| marked | `opacity 0.12s`; 0.222 / 0.218 over 13 and 12 | `opacity 0.12s`; 0.198 / 0.189 over 14 |

**Not re-read this round:** round 4's seat cells (a keyboard collapse's focus, daraksha's veil, a run that gains or loses its current seat, a site seat's own fade, `.hd-name`). This round's change moves only the frame the leaving face hides in; the round-5 critic read those cells on round 5's cure in both engines.

**Residuals**, as round 5 named them:

- the overlap's outline shows for one frame at a close's start and an open's end (round 4's S3, the critic's readings in `r4`'s critique);
- a change during a fade to a third box, neither the box the fade leaves nor the one it reaches, does not hold the overlap: every copy fades out and the new box fades in whole;
- `DockCrossfade` faces still swap at once under Reduce Motion;
- the copies keep every attribute but ids and names, so a test that finds a seat by its test id may find two for the fade's length;
- the fade runs on the page's frames: where frames come slower than 30 a second it takes longer than 140 ms, as the dock's springs do, and in a hidden tab it waits for the tab to show.

**Tests.** jsdom has no `Element.animate`, so the fade has no unit test; the dock's own tests pass in the whole suite (below).

## GM-5: the rim draws a scroll in its frame and glides a jump

Byte-identical to round 5 (`0b05682d…`), and the rim's files are byte-identical between `d515ec44b` and `8c2edbd54`. The round-5 critic read it holding in both engines; its reads stand (`critique.md`, round 5, S4 and item 3), and round 4's stream tables stand (`r4/ROOT.md`). Not re-read in a browser this round.

**Two cases the rule reads the wrong way, named.** The round-5 critic's reads on the 3000 px page, motion allowed, no wheel or touch:

| cell | Chromium rc.3 | Chromium cure | WebKit rc.3 | WebKit cure |
| --- | --- | --- | --- | --- |
| `jj1`: a jump 20 % to 50 %, the next frame on to 65 %: largest one-frame share | 0.079 | **1** | 0.094 | **1** |
| `half`: +3 % every other frame, 15 writes: behind / runs on | 32.08 % / 266 ms | 16.7 % / 208 ms | 28.01 % / 264 ms | 14.11 % / 216 ms |

- A jump followed the next frame by a move the same way is a stream by the rule, so the whole move is drawn in that frame.
- A stream written every other frame has no step on the frame after another, so each step over 2 % glides, added up, and the ring trails it, about half as far as rc.3.

Both come from the one-frame window; widening it to two frames would draw `half` from its second write and draw a jump with its second write two frames on whole as well. The brief's rule is kept; SITES and the note to atlas name both.

**Tests.** The rim's, the seam's, `restingAnchor`'s and the token mirror's test files pass 57 of 57 on the cure (`readings/r6/green.txt`). The src type-check is clean (`readings/r6/cure.tsc-src.txt`).

## GM-4b: the 1 % arrival token

Byte-identical to rounds 2 to 5 (`dae84744…`); round 3's table stands (`r3/ROOT.md`). On the cure the generator writes nothing (`scheme-spring.css` `f93e233f…` before and after, `readings/r6/regen.txt`), and its tests pass (`green.txt`).

## GM-8: a pressed trigger keeps its squish, and its list holds still

`rows/GM-8.patch` is round 5's `GM-8.over-leave.patch`, byte-identical (`08ac83a6…`), now the one form: it is cut over the overlay leave the release holds. Read this round on `8c2edbd54` and the cure (`trig`, the round-5 critic's cell: a Select and a DropdownMenu on the dock's trigger, a mouse press held 160 ms, then Escape, light and dark; the list's largest move while shown, and the trigger's smallest scale):

| tree | WebKit | Chromium |
| --- | --- | --- |
| `8c2edbd54` | Select 0 px light and dark; menu 0 px light, 1.41 px dark; trigger down to 0.959 | Select 2.06 px, menu 1.41 px, light and dark; trigger down to 0.959 |
| cure | Select and menu 0 px, light and dark; trigger down to 0.959 | Select and menu 0 px, light and dark; trigger down to 0.959 |

The Popover is unread in a browser.

## G-HF-CAR-1: the carousel hero in WebKit with atlas's wheel

A reading only, and it stands: no carousel file changed between `d515ec44b` and `8c2edbd54`, nor between `27a8330cf`, where round 1 read it, and `d515ec44b`. In WebKit with atlas's wheel the hero steps back about 21 px in every turn and then jumps 29 px on (`r1/ROOT.md`). The deck row for 11.2.x stands as written there.

## The ports for atlas's line

Atlas's `u/sp-integ-glass-o29`, still at `c51ee18a6`. Both ports are round 5's, byte-identical: this round changed neither GM-5 nor the run mark.

- **`o29/GM-5.patch`** (`8fd076aa…`) is the release row with the line's `0s` clock under Reduce Motion. Its `.vue` is byte-identical to the release row's. **Sound to port: yes**, with the two cases above named to atlas. Round 4 read it on the line in both engines; the round-5 critic ran its tests on the line, 52 of 52 with both ports.
- **`o29/GM-6.patch`** (`26f03bc1…`) is round 1's: `02d13a4c7`'s `layoutBoxOf` and its unit test, onto the line's `useDockRunMark.ts`. **Sound to port as code**; not read in a browser on the line.

The line's whole suite (round 5's runs): with the ports in, 2680 tests and 38 failing names; without them (`o29-base`), 2677 and 39. 37 are the same. The one only with the ports is the doc check that cannot open its file under docs/ (item 3 above); the two only without them are the comment-ratio gate.

## Unit suites on the release

Through `guarded` and the seat's mutex (`tools/r6/chain-suites.sh`, `tools/suites.sh`): the src and test type-checks and the whole unit suite, vitest at two workers, on the release and on the cure, compared by name with `tools/r4/suite-diff.mjs` (`readings/r6/suite-diff.txt`).

| tree | src type-check | test type-check | tests | failing |
| --- | --- | --- | --- | --- |
| `8c2edbd54` (`b6-base`, `readings/suites/r6-base.*`) | 0 errors | 2 errors, both `FourierField.smoke.test.ts` | 2742 | 42 names |
| the cure (`b6-cure`, `readings/suites/r6-cure.*`) | 0 errors | the same 2 | 2749 | the same 42 names |

No new failure: the cure's 42 failing names are the release's 42, and its 7 more tests are the rows' own (the rim's, `restingAnchor`'s and the token mirror's).

## Where this lane meets the others

LANDING.md has the stacks and the shared hunks (`readings/r6/stack.txt`, `shared.txt`). On `8c2edbd54` every row and `cure.patch` applies alone, and over and under the phone-register lane's `cure.patch`, the one other lane's patch that is not in the release and applies to it. Repin-leave's `landing.patch` is in the release. The other lanes' patches cut for 11.1.2 apply neither way, and the hover lane's `press-idle.patch` no longer applies to the release by itself (`useDockState.ts:454`).

## Trees and readings

**Readings.** `readings/r6/`: the fold, `kfade`, `chev` and `trig` reads per engine (`<engine>-*.json`), summed in `table.txt` and `sums.txt`; the stacks (`stack.txt`, `shared.txt`); the green run, the type-check, the token check, the build log and the chain logs. The whole suites are in `readings/suites/r6-cure.*` and `r6-base.*`.

**Trees.** This round made `b6-base` and `b6-cure` (29 MB each), each holding an archive, its witness build and nothing of any branch; `node_modules` in each is a link to the main checkout's. Their readings are taken. I asked to delete round 5's `b5-cure` at 13:37, and the permission check refused it; I did not try it another way, nor the removal of `b5-o29`, `b6-base` or `b6-cure`, which the same check would refuse. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` as not deleted, and each can be removed with no loss. Earlier rounds' trees stand as their rounds logged them, and the critics' `trees/cr*` are untouched.

## Deviations

- None against the machine law or the git law that I know of. No run was refused or stopped by the guard.
- I added one cell to the critic's probe (`kfade`, keyframes' shape, read with the same painted-strength reader) and one page to the critic's witness page (round 5's keyframes dock).
- The ports were not re-run: neither changed, and their runs stand.

## Not run

- Safari, Firefox and a phone. Playwright's WebKit is not Safari.
- A trackpad's coast and a scrollbar drag.
- GM-5 re-read in a browser: unchanged, and its files are byte-identical on `8c2edbd54`; the round-5 critic's reads stand.
- Round 4's seat cells (above), the overlap's outline, the dock's fade in dark, a change during a fade to a third box, `DockCrossfade`, and the run's scroll glide under Reduce Motion.
- A unit test for the reduced fade (jsdom has no `Element.animate`).
- The Popover in a browser, and a held touch that takes `:active`, for GM-8.
- The sites themselves: the witness copies fourier's, keyframes' and daraksha's shapes and rules; it does not load their builds.
- `o29/GM-6.patch` in a browser on atlas's line.
