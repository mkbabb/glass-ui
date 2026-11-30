## Second challenge, round 7 (2026-11-29)

Built by a workflow seat (claude-opus-5-5) against the round-6 critic (`critique.md`, "Second challenge, round 6": E1 and E2, which block; minors 1 to 6) and the orchestrator's ruling on item 6, given with this round's brief:

> The 0.1 % horizons stay in 11.1.2. A spring curve played over a length that is not its own spring's clock now runs faster by its row's factor (press 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26). In glass's own code every such line moves either onto its spring's own clock (the curve whole, at its new length) or onto a non-spring curve at its v11.1.1 length, chosen per line by which keeps its v11.1.1 look.

The patch changes in six source files and one test file (E1). `cure-11.1.2.patch` is now this round's, `tools/round7/cure-r7.patch` byte for byte (sha256 `ed2e5cf3…`, 73 files; round 6's was `3536bc14…`, 68 files). What rounds 1 to 6 built and read still holds except where this section says otherwise; each earlier passage it changes carries a pointer here. release/11.1.2's head moved at 20:59, after this round's first stack check, and the patch no longer applies over it as it stands, so the record now holds a release variant beside it, `cure-release-11.1.2.patch` (sha256 `e1d25aca…`, cut against the new head; *The release head moved*, below).

**Trees.** Plain directories under `trees/`, git held to each by `GIT_CEILING_DIRECTORIES`, `node_modules` a symlink to the main checkout:

- `r7-base`: `git archive v11.1.1 -- . ':(exclude)docs'`.
- `r7-cure`: a copy of it with this patch (made from round 6's patch with `patch -p1`, `tools/round7/r7-cure-apply-r6.log`, then edited). The patch is cut from a bare index (`trees/r7-index.git`) with `r7-base` committed and `r7-cure` staged, and re-applied to a fresh copy of `r7-base` with `git apply --check` clean and `patch -p1 -E --verbose` reporting no fuzz and no offset; that copy equals `r7-cure` (`tools/round7/r7-cure-apply.log`).
- `r7-rel`: `git archive` of release/11.1.2's head in `~/Programming/.glass-release-1112`, read only. Its log was read first: the head was still 980ecba68, the carousel commit of 17:56. `r7-rel2`, `r7-relc` and `r7-ship2` are the same for the head of 20:59 (below).
- `r7-ship`: `r7-rel` with phone-scroll's `cure.patch` (`7a11849e…`, as the round-6 critic read it) and this patch, each checked with `git apply --check` and applied with `patch -p1`, offsets only (`tools/round7/r7-ship-ps.log`, `r7-ship-cure.log`). phone-scroll rewrote its `cure.patch` at 20:18 (`6bc97806…`), after this tree was made: the rewrite changes `sheet/SheetContent.vue` and two of its test files, which no cell below opens, and the stack check reads the rewrite.
- `r7-base`, `r7-cure` and `r7-ship` built with `tools/root/slim/build.sh` (`tools/round7/build.txt`), which now also copies this round's two pages (`tools/round7/mounts/`). They were built, and the browser cells run, before a comment in `scroll-tokens.css` was reflowed and the clock fence held (E1); neither changes what a page runs.

**Consumers**, each read at `origin/master` with `git show` and `git grep`, and each ref checked against `git ls-remote` at 20:00 and again at 20:46:

| site | ref | since round 6's critic |
| --- | --- | --- |
| fourier-analysis | 8fa4188 | unchanged |
| value.js | b447e4304 | unchanged |
| keyframes.js | 67654b86 | unchanged |
| daraksha | b32d598 | unchanged (E2) |
| gaggle-site | 648b2b0 | unchanged |
| atlas's live line (`.u-build/lv-atlas`, `u/lv-atlas`, no remote) | 0adfdff | unchanged; its reflog's last entry is still the 12:09 fast-forward |
| Home Assistant (`hassos/master`) | 57467e924 | moved from e98bc82f8 after 20:00 (*Home Assistant's master moved*, below) |

### E1. A spring curve over a length that is not its own

**The rule.** Item 6 samples each spring curve to its 0.1 % horizon and makes that horizon the row's clock. A `linear()` curve stretches over whatever length it is given. Over its own clock it moves as it did. Over any other length it now holds more of its spring, so it runs its spring faster: over a fixed length by its row's growth (press 0.28/0.12 = 2.33, present 1.65, dock 2.05, panel 1.49, bloom 1.57, world 1.26), over another row's clock by its own row's growth over that row's (dock over the panel clock 2.05/1.49 = 1.38, present over it 1.11, press over the present clock 1.41). The two cures:

- **its spring's own clock**, which keeps the motion and lengthens it to the spring's horizon;
- **a bezier at the line's v11.1.1 length**, which keeps the length.

Which keeps a line's look depends on how fast it played its spring on v11.1.1. Where its length was its spring's own clock (the sortable ghost, fourier's press lines, Home Assistant's rise and fade), the own clock keeps it within 0.02 of its travel. Where its length was longer than its spring's clock, it played slower than its spring, and on the own clock it would run faster than it did: a bezier keeps it. Where its length was shorter, the own clock slows it.

**The sweep.** `tools/round7/sweep.py` lists every place in glass's `src/` and `demo/` that plays a spring curve, through its aliases (`--transition-liquid-spatial`, `--vt-ease`, `--ease-scroll-spring`, `--enter-*-spring`, `--route-*-spring`, `--dock-resize-spring`, `--field-control-ease`), with the length beside it (`tools/round7/readings/sweep.txt`, on both trees). Read by hand, every line but four plays its curve on its own clock, directly or through an alias of it (`--tab-indicator-duration`, `--field-control-duration`, `--transition-liquid-spatial-duration`, the route grammar's clocks), or names no length of its own. `demo/chassis/code/hljs-house-theme.css:123` plays the present curve over twice its own clock, so it runs at half its spring's speed on both trees and needs nothing. The four, with the critic's three among them:

| line (v11.1.1) | plays | on v11.1.1 | on round 6's patch | own clock: gap from v11.1.1 | best bezier: gap | taken |
| --- | --- | --- | --- | --- | --- | --- |
| `sortable-list/styles.css:226`, the ghost's landing fade | press over the press exit clock, 0.12 s | its own speed (0.12 s was the press clock) | 2.33 times, 0.495 off | 0.019 (0.28 s) | `--ease-standard` 0.137 | own clock |
| `styles/tokens/scroll-tokens.css:72` and `:81`, the `.gl-list-item` default (`view-transition.css:42-43`) | present over `--duration-normal`, 0.3 s | 0.67 of its speed | 1.1 of it, 0.265 off | 0.217 (0.33 s) | `--ease-apple` 0.033 | `--ease-apple` at 0.3 s |
| `deck/styles/turn.css:174`, the flat push | world over the panel clock, 0.45 s (round 5: `--duration-slow` × tempo) | 1.27 times | 1.6 times, 0.126 off | 0.128 (0.72 s) | `--ease-out` 0.135 | own clock |
| `styles/scroll-choreography.css:115` and `:153`, with `scroll-tokens.css:47`, the scroll cascade | world over a scroll range, 45 % of the entry | its own speed (the range was the curve's whole) | 1.26 times, 0.126 off | 0.005 (57 %) | `--ease-out` 0.135 | own clock: 57 % |

The gaps are engine-free (`tools/round7/fit.py`, `readings/fit-glass.md`): each curve parsed from each tree's tokens, the largest gap in progress from v11.1.1's curve at any moment, with the mean gap, the largest change in 16.7 ms and the times to half and to 0.9 beside it. The cascade's length is read as 1000 units for 45 % of the entry; its own-clock analog is the range grown by the world row's factor, 45 × 0.72 / 0.57 = 57 %.

**What changed.**

- **The ghost** fades on `opacity var(--spring-press-duration) var(--spring-press)`. Its comment says why the exit clock is not the curve's.
- **Its removal** waits for the plate's own opacity (`sortable-list/drag.ts:368-380` on this patch). On v11.1.1 it waited for the first `transitionend` of any kind behind the 400 ms fence. `land()` also starts the lift's legs (radius, shadow, backdrop, the row's scale), which on this patch run on the same 0.28 s press clock as the fade. A flight shorter than that clock would let one of them, or a child's transition bubbling up, retire the ghost while its fade still runs. The flights read here took 305 to 335 ms, so none reached that window, and the plate's opacity was the only transition to end after its fade began, on every tree. The listener now reads only the plate's own opacity, and the fence and the `retire` both routes run are kept.
- **The `.gl-list-item` default** keeps `--vt-duration: var(--duration-normal)` and takes `--vt-ease: var(--ease-apple)`, the platform bezier. Its comment gives the speed and names the pair a page sets to have the spring on its own clock. `view-transition.css:39-41`, which said the default "rides the arrival row's OWN settle clock" (the critic: its fallback never applies, since the root sets `--vt-duration`), now says what the root sets. `--ease-apple` has no overshoot, so the excision of the legacy apple-spring bezier (+27.5 %) still holds.
- **The flat push** loses round 5's `--turn-dur: calc(var(--duration-slow) * var(--motion-tempo))` and inherits the stage's `--spring-world-duration`, 0.72 s, the clock of the deck's 3D turn. The largest gaps of the two cures differ by 0.007 (0.128 and 0.135); the bezier's mean gap is smaller (0.022 against 0.040), and the own clock's largest change in 16.7 ms is the smaller (0.080 against the bezier's 0.136, v11.1.1's 0.101). The own clock is one line removed, keeps the arm on the deck's governed spring clock (the file's header, `deck/styles/turn.css:12`), and keeps the outgoing slide's visibility handoff (`:99`) at the spring's end. Its cost: at 0.45 s, where v11.1.1's push ended, it stands at 0.98 of its travel (7 px of a 343 px push left), and that last 2 % runs on to 0.72 s.
- **The cascade's range** is `--scroll-cascade-range-end: 57%` (`scroll-tokens.css:47`), and both fallbacks in `scroll-choreography.css` read 57 %. Its comment says the build is seen to land at 45 % of the entry, as before: at 45 % the new curve stands at 0.995 of its travel, where v11.1.1's stepped from 0.994 to 1.
- **The clock fence** in `tests/styles/spring-authority.test.ts` counted a row's exit clock as its own (`-(?:exit-)?duration`), so the ghost passed it. It now holds a spring curve to its own clock alone, with a bite case for an exit clock. Copied into `r7-base`, the held fence names the ghost's line on v11.1.1, and it passes 15 of 15 on this patch and on the stack. It reads one declaration at a time, so the view transition's split pair, the deck's `--turn-dur` alias and the cascade's scroll range stay outside it, as its own scope comment says. A comment this round first wrote in `scroll-tokens.css` set a row's name and a spring figure on one line, which the file's honest-figure gate caught; the comment is reflowed.

**The speeds the critic asked ROOT to state.** The flat push ran the world spring at 1.27 times its own speed on v11.1.1 and would at 1.6 on round 6's patch; it now runs it at its own speed. The `.gl-list-item` default ran the present spring at 0.67 of its speed on v11.1.1 and would at 1.1; it now plays a bezier, at its 0.3 s.

**Read in both engines** (`tools/round7/probe.mjs`, `readings/probe-chromium.json`, `probe-webkit.json`; `tools/round7/tables.py` prints `readings/tables.md`). One browser per run and a context per tree and cell, both closed in `finally`. Each tree's slim page; three runs a cell, nine for the ghost (three let go 20 px short of the slot after a pause, three 4 px short, three flung while still moving). The figures are the value's largest change in one frame and within 16.7 ms, and the time to 0.9 of its travel; the ghost's also how long after its fade starts it leaves, and the strength it still shows then.

| cell | engine | v11.1.1 | this patch | the stack |
| --- | --- | --- | --- | --- |
| `ghost`, the landing fade | Chromium | 0.11 to 0.13 a frame, 0.21 to 0.23 in 16.7 ms; 0.9 at 98 to 101 ms; leaves at 124 to 126 ms with 0.021 to 0.028 showing | 0.11 to 0.13, 0.21 to 0.22; 0.9 at 99 to 102 ms; seen to end at 132 to 135 ms; leaves at 282 to 285 ms with 0 showing | 0.11 to 0.13, 0.20 to 0.22; 0.9 at 99 to 102; leaves at 283 to 285 with 0 |
| | WebKit | 0.21 to 0.23 a frame (frames 16 to 18 ms), 0.20 to 0.22 in 16.7 ms; 0.9 at 99 to 101; leaves at 132 to 134 with 0.025 to 0.030 | 0.21 to 0.23, 0.20 to 0.22; 0.9 at 99 to 101; seen to end at 133 to 134; leaves at 283 to 284 with 0 | 0.21 to 0.23, 0.20 to 0.22; 0.9 at 100 to 103; leaves at 282 to 285 with 0 |
| `vt`, a `.gl-list-item` group as the rule writes it | Chromium | 0.06 to 0.07, 0.12; 0.9 at 208 to 209; ends at 300 to 308 | 0.07, 0.13; 0.9 at 192; ends at 291 to 292 | 0.06 to 0.07, 0.13; 0.9 at 192 to 200 |
| | WebKit | 0.12, 0.11 to 0.12; 0.9 at 216 to 217 | 0.13, 0.12 to 0.13; 0.9 at 200 to 201 | 0.13 to 0.14, 0.11 to 0.12; 0.9 at 200 to 201 |
| `turn`, the entering slide at 390 by 844 | Chromium | 0.05 to 0.06, 0.10; 0.9 at 233 to 241; ends at 450 to 453 | 0.04 to 0.05, 0.08; 0.9 at 301 to 317; ends at 710 to 724 | 0.04 to 0.05, 0.08; 0.9 at 299 to 315; ends at 703 to 725 |
| | WebKit | 0.10, 0.10; 0.9 at 237 to 245; ends at 454 to 463 | 0.08, 0.08; 0.9 at 298 to 313; ends at 712 to 715 | 0.08, 0.08; 0.9 at 303 to 311; ends at 703 to 710 |
| `cascade`, a child's build against its entry | both | half at 0.0791 of the entry, 0.9 at 0.2307 | 0.0789 and 0.2306 | 0.0789 and 0.2306 |

No step over 0.4 in any cell, on any tree, in either engine. The ghost's flight took 305 to 318 ms in Chromium and 316 to 335 in WebKit on every tree. The round-6 critic's `foreign` cell is the ghost's rule on round 6's patch: 0.35 to 0.49 within 16.7 ms and 0.9 at 42 to 47 ms in Chromium, 0.36 and 45 ms in WebKit.

**The sites' lines.** `tools/round7/sites.py <repo> <ref>` lists each consumer's spring curves and their lengths at its ref; `fit.py ... sites` gives each line's two cures (`readings/fit-sites.md`). Each site's note names its own lines with the factor, both cures and the one that keeps its look:

| site | line | plays | factor | own clock: gap | bezier: gap | the note asks |
| --- | --- | --- | --- | --- | --- | --- |
| fourier | `EquationView.vue:1054`, `ConvergenceLegend.vue:109`, `HarmonicLevelGrid.vue:372` | press over `--duration-control` | 2.33 | 0.019 | `--ease-standard` 0.137 | own clock |
| fourier | `EquationResult.vue:259`, `ConvergenceTimeline.vue:155`, two `out-in` icon swaps | the same | 2.33 | 0.019, but the new icon would wait until 0.28 s | `--ease-standard` 0.137 | `--ease-standard` at 0.12 s |
| fourier | `AppDock.vue:846`, the page seats' slot on the owner's dock | dock over `--duration-slow` | 2.05 | 0.426 | `--ease-standard` 0.098 | `--ease-standard` at 0.45 s |
| value.js | `ColorPicker.vue:589` | press over the present clock | 1.41 | 0.312 | `--ease-standard` 0.137 | `--ease-standard` at 0.20 s (round 6 asked for its own clock) |
| value.js | `overture.css:160-161` | dock over the panel clock | 1.38 | 0.426 | `--ease-standard` 0.098 | `--ease-standard` at 0.45 s |
| value.js | `overture.css:191-192` | present over the panel clock | 1.11 (0.056 off as it stands) | 0.416 | `--ease-apple` 0.033 | `--ease-apple` at 0.45 s |
| keyframes.js | `SequenceTarget.css:192`, the lane drop | panel over `--duration-fast` | 1.49 (3.35 times its spring, from 2.25) | 0.512 | `--ease-out` 0.182 | `--ease-out` at 0.2 s |
| atlas | `VizPlate.css:65-66`, the focus rim | present over `--duration-normal` | 1.65 | 0.217 | `--ease-apple` 0.033 | `--ease-apple` at 0.3 s |
| Home Assistant | `arrive_view.ts:64-67`, `Resident.ts:134` | present over `--l-motion-show`, 0.2 s | 1.65 | 0.022 | `--ease-out` 0.199 | own clock |

- daraksha and gaggle play no spring curve over another length.
- keyframes' dock pills carry `gl-list-item` (`ChromeDock.vue:729`, `:733`, `:741`, `TransportDock.vue:443`, `:448`). In a scene swap they ride keyframes' own pair (`demo/app/App.vue:537-538`, glass's route lateral spring on its own clock), and in any other view transition glass's default; the note says so.
- No consumer uses the sortable list, the deck's turn or the scroll cascade. Home Assistant imports the choreography sheet and sets the cascade's rise, but no element of it takes the class.
- fourier's five press lines are the ones that crossed the house's 0.4 bound at the bump (the critic: 0.41 to 0.48 within 16.7 ms in Chromium). The note asks for a cure on each, and says why the two icon swaps take the bezier: Vue's `out-in` waits for the longest leg, so on the press clock the old icon's 0.12 s fade would leave about 160 ms with neither icon.

### E2. daraksha, read at its master

Read at b32d598 (`git ls-remote` at 20:00 and 20:46), each cited line with `git show`:

- **The drift item is dropped.** The note now thanks daraksha for the still dock, cites the fission block at `src/shell/SiteDock.vue:611` with its comment at `:599-610`, and says what it still does on an upright phone: where the open pair would pass the band's end, the plate gives up to half the seat and its gap to its left as it opens, in step with it (`:624-636`), so there the main plate still moves left by that much. It says this was read from source and comments on 29 November, not in a browser. STUDY's item 2 and daraksha's entry strike the item the same way.
- **The lines move.** The name's delay to `Folio.vue:544`; the turns' colour and shadow to `:837-838`; the room to `:535` and `:543`; the portraits to `PortraitsPage.vue:993-994`; the root rule to `ControlsSeat.vue:273`; the vertical turn to `ControlsSeat.vue:181` (the `GlassDock`'s `orientation`, at `:161` before). `PagesMark.vue:46` and `HerGround.vue:27` hold. The page controls' rule is at `SiteDock.vue:584-590` and now rides glass's `--dock-expand-t`; the note says so and keeps its question.
- **Dropped and added.** `PhraseTray.vue` and `correspond.ts:97` are gone from the "needs nothing" list. `Folio.vue:683` and `:700`, the panel spring on its own clock, join it, with `correspond.ts:177`, which reads the panel's exit clock and keeps its length.
- The note gives its read's date; the ref is here.

### Home Assistant's master moved

`git ls-remote hassos` at 20:46 reads 57467e924, where the note was read at e98bc82f8. 147 files under `frontend/` changed between them, among them the dock: `GlassTabs.ts` is now a page's spacer, and the dashboard's one dock is `frontend/src/tiles/shell_dock.ts`, which folds (`collapse: "closed"`, `:251`) and, until 11.1.2's composed-path read, holds itself open while a press inside it is down (`frontend/src/tiles/dock_fold.ts:8-15`, `:48-61`). Its glass pin is 11.1.1. The note is read again there:

- **What glass will ship** now says the fold changes reach the dock, with its faces seat kept in both postures (`shell_dock.ts:265`) and its `--dock-collapsed-padding` (`scale.css:60`, unchanged) now read.
- The second round's fold item now says Home Assistant has let the dock fold on 11.1.1 with its hold, and that the hold can go at the bump, as its own comment says; `GlassTabs.ts:342` is gone from it.
- The folded face is at `dock_parts.ts:70-71`, the glyph at `tabs.ts:26-30`, the dot's bloom at `tabs.css:126-128`, its leave at `:130-132` and the reduced arm at `:141-146`.
- "What Home Assistant should change at the bump" names the hold and the lines at the end of the note. fourier's and colour's lines of the same kind said "Nothing" while their notes listed changes at the end; they now point there.
- `arrive_view.ts`, `Resident.ts`, `GlassHold.ts`, `motion/tokens.css` and `sheet.css:39` are unchanged. `sites.py` at both refs differs only in the built bundle under `www/glass/`, which is glass's own CSS.
- STUDY's Home Assistant entry strikes "never folds" the same way.

### The critic's minors

| item | this round |
| --- | --- |
| 1, D2's quote | Restated below (*The release train*): "within 11.1.1's time, its 17 ms first step and about one of the page's frames", since one row in the three runs, round 5's light-load row, lands at 1.9 frames; and "where 11.1.1 took 1.26 to 1.31 s", the critic's WebKit run reading up to 1309 ms. The quote's patch and stack figures take the critic's run too: the last frame 629 to 655 ms after the close, `role="dialog"` leaving 707 to 733 ms after it. |
| 2, the figures and the rule over 0.4 | The notes give 0.29 to 0.46 in Chromium and 0.29 to 0.49 in WebKit for an 80 ms task as a motion starts, and STUDY's item 1 the same. The rule reads: every step over 0.4 on this patch crosses a frame of about 29 ms or more, the 80 ms frame, `middrop`'s longer second frame (31 to 42 ms), or a frame of 29 ms after a slow open. The list carries the critic's steps: Chromium's `long` opens 0.441 and 0.455 in frame 4 after the 80 ms frame; WebKit's `long` opens 0.415 to 0.485 there; WebKit's `quarter`, with the close's 80 ms task 400 ms after an open at 80 ms frames, 0.434 across the 29 ms between the motion's first two frames (0.31 to 0.39 across 21 to 26 ms there). Each is 33 ms or a little less of the spring at the face's steepest point, about what a page painting near 30 Hz shows in every frame. Nothing is added to hide it. |
| 3, "under reduced motion too" | Each note's exit bullet now says it of the Dialog, and gives the side Sheet's own: its reduced exit is 0.20 s, and it leaves 549 to 557 ms after its close in Chromium and 564 to 576 ms in WebKit. The bullet's ranges are now the union of round 5's run and both critics' (the Dialog 549 to 559 ms and the Sheet 707 to 716 in Chromium, 558 to 573 and 723 to 733 in WebKit). |
| 4, untracked tools | The checkpoint commit of 19:50 (faa4a8313, read in `git log`) took `tools/root/slim/anim.css` and `dock.vue`, `build.sh`'s change, `tools/round6/`, `tools/critique6/` and `tools/critique7/`. This round leaves untracked `tools/round7/`, and uncommitted one line in `tools/root/slim/build.sh` and two in `tools/root/slim/main.ts`, which add this round's two pages; the next checkpoint takes them, or the slim page does not build this round's cells from the record. |
| 5, repin-leave's two hashes | Round 6's stack check read repin-leave's `cure.patch` and release variant as `1bf9629c…` and `6edbf443…` (18:45). repin-leave rewrote both at 18:48: `5634d59c…` and `f4a287ae…`, which the critic read and this round's first stack checks read. It rewrote both again at about 21:05, during this round's first check over the moved head (`2d11de4c…`, `7610afd1…`), and again by 21:10 (`481f0d74…`, `2da5a406…`). This round's last two checks ran on that last rewrite, the same before and after them (`tools/round7/readings/lane-hashes.txt`). |
| 6, atlas's settle span | In atlas's note: the span (`charts/composables/useEChart.ts:299-303`) is twice the panel spring's analytic settle, 475 ms, while the entrance runs on the panel clock from glass's tokens, 0.67 s at 11.1.2, after a stagger held to that clock, so it runs up to 1.34 s: past the span for a figure of more than 12 points, and past the bound (`SETTLE_BOUND_MS`, 1.2 s, `charts/marks/DiscreteColumns.vue:36`) for more than 23. Nothing at run time reads the bound and the specs fall back to the analytic clock; the note suggests the span read the clock the entrance reads. STUDY's atlas entry names it. |

### The notes

`tools/round7/notes.py` makes this round's edits to `SITES.md` and `STUDY.md`, each passage replaced whole:

- Every note's 11-28 spring bullet now gives the converse: a spring easing over any other length runs its spring faster, by how much, and its two cures.
- Every note has a seventh-round block: glass's four lines and the cure each took, and a line on whether the site uses them.
- The sites' own lines, as in the table above; daraksha's note (E2); Home Assistant's note; atlas's span (minor 6); the figures of minors 2 and 3.
- Each note that names lines gives its read's date, 29 November.
- STUDY: item 1's figures; item 4's cure gains the horizons, the rule and glass's four lines; item 2 and daraksha's entry strike the drift; fourier's, atlas's and Home Assistant's entries name what changes at the bump.

### The release train

The lines for the orchestrator, with this round's figures:

- **Rows 40, M-5 and Q-6, and the scope's O-442 paragraph** (D2's quote, restated; minor 1):

  > At 30 Hz or faster a dock motion lands within 11.1.1's time, its 17 ms first step and about one of the page's frames, and an exit's last frame comes within its clock and one frame of the close; the surface leaves on the frame after. Slower than 30 Hz, motion stretches by its interval over 33 ms: on a page painting every 80 ms a 250 ms Sheet's last frame comes 629 to 655 ms after its close, and `role="dialog"` leaves one 80 ms frame later, 707 to 733 ms after it, where 11.1.1 took 1.26 to 1.31 s.

- **The landing order** is round 6's: phone-scroll's `cure.patch` first, then this one, as `cure-release-11.1.2.patch` over the head of 20:59 (*The release head moved*).
- **At landing**, `runExitClock`'s doc comment reads one 30 Hz frame (round 6, minor 1).
- **Item 6's row** carries the ruling's converse: the four lines above moved with the horizons, and the sites' notes name theirs.

The line for phone-scroll's notes, with the three runs' figures:

> From 11.1.2 a Dialog or a Sheet leaves the page on the frame after its exit's last, once its end has shown, so an exit ends one frame later than its own clock gives. On a page painting every 80 ms that frame is 80 ms: a Dialog closed there leaves 549 to 559 ms after its close and a side Sheet 707 to 716 ms in Chromium (558 to 573 and 723 to 733 ms in WebKit).

### The stack

`bash tools/round7/stack.sh cure-11.1.2.patch` (`readings/stack.txt`) is round 6's check on this round's trees: each chain on a scratch copy of a base tree with git held to it, `git apply --check`, then `patch -p1 --verbose`, whose output names fuzz and offsets. The lanes' patches were hashed before and after it: repin-leave's `481f0d74…` and `2da5a406…` (minor 5), phone-scroll's `6bc97806…` (its 20:18 rewrite), overflow's `32e67d9e…` and colour-mix's `bbcb2460…`.

- On v11.1.1: this patch applies alone, and before and after each of colour-mix's, phone-scroll's, overflow's and repin-leave's `cure.patch`, and after colour-mix, phone-scroll and overflow together, and after colour-mix, overflow and repin-leave together. Every `git apply --check` of it is clean (17 of 17 steps), and `patch -p1 --verbose` reports offsets only, no fuzz.
- Over release/11.1.2's head (980ecba68): alone, before and after phone-scroll's, and before and after repin-leave's release variant, the same way.
- The failures are the lanes' own, with or without this patch in the chain, as in round 6: repin-leave's `cure.patch` after phone-scroll's (`dialog/DialogContent.vue`, hunk 1) and over the head (`sheet/SheetContent.vue`), and its release variant after phone-scroll's (`dialog/DialogContent.vue`, hunk 1).
- The negative control (one `run.css` context line changed) fails `git apply --check` and applies with fuzz 1, so the check reads what it applies.

The round's first cut of the patch wrote the stagger file's deletion (round 6's) as an emptied file, since `patch -p1` without `-E` had left the file empty in `r7-cure`. The emptied file is removed from `r7-cure` and `r7-ship` and the patch re-cut; that file's hunk now equals round 6's, and the stack check above ran on the re-cut patch.

Every step's line now also counts fuzz and failures over `patch`'s whole output, where round 6's listed only its first eight notes: 0 and 0 on every one of this patch's 17 steps, on both heads.

### The release head moved

At 21:01 `~/Programming/.glass-release-1112` stood at 697e7b750, a commit of 20:59 ("no light follows the pointer on a control, card or pane"), the specular lane's landing over 980ecba68. It changes 30 files, four of them this patch's: `button/styles.css`, `slider/styles.css`, `utilities/btn.css` and `tests/components/button/Button.test.ts`.

- **This patch over it** fails `git apply --check` at `src/components/button/styles.css:102`. With `patch -p1` that hunk applies with fuzz 1, the head having added a rule after its context, and the first `slider/styles.css` hunk fails: the head put a `--liquid-fill-strength` leg between the veil leg this patch moves (round 3's M2, the veil's 0.21 s) and its context (`tools/round7/r7-relc-apply.log`; the stack check's first run over this head stopped there, and `readings/stack-head2.txt` now holds its run with the variant, below; the first run's lane hashes are `readings/lane-hashes-head2.txt`).
- **The release variant.** `trees/r7-relc` is an archive of 697e7b750 with this patch applied by `patch -p1`, the slider hunk merged by hand: the veil leg takes `calc(0.21s * var(--motion-tempo))` and the comment above it the register's clock, and the head's new leg stays. The variant is cut from a bare index against the head (`trees/r7-index2.git`): `tools/round7/cure-release-r7.patch`, the same bytes as `cure-release-11.1.2.patch`, 73 files. Every line it adds or removes is this patch's; only context and line numbers differ.
- **The stack over the new head** (`RELTREE=trees/r7-rel2 CUREREL=tools/round7/cure-release-r7.patch bash tools/round7/stack.sh cure-11.1.2.patch`, `readings/stack-head2.txt`): the variant applies alone, before and after phone-scroll's `cure.patch`, and before and after repin-leave's release variant, each `git apply --check` clean with 0 fuzz and 0 failures. repin-leave's `cure.patch` still fails over the head and after phone-scroll's, and its release variant after phone-scroll's, as above. The v11.1.1 half of the same run reads as `stack.txt`.
- **Its units** (`trees/r7-ship2`: the head, phone-scroll's `cure.patch`, then the variant, both with no fuzz; `readings/units-ship2.txt`): the files above, and the three the head's commit changes beside this patch, `Button.test.ts` (25 of 25), `easing.contract.test.ts` and `emitted-utility-vars.test.ts` (4 skipped, as the file asks without a built `dist/`). `easing.contract.test.ts` fails one case that reads a file under `docs/`, and fails it on the head alone (`readings/units-rel2-easing.txt`); `dissolve.test.ts` and `drive-tokens.test.ts` fail as on every archive. `vue-tsc` is clean.
- **repin-leave rewrote both its patches again** during the first run over the new head (`2d11de4c…` and `7610afd1…`, from `5634d59c…` and `f4a287ae…`), and again by 21:10 (`481f0d74…` and `2da5a406…`). Both checks were run last on that rewrite, at 21:11, with the results above, the same before and after them (`readings/lane-hashes.txt`).
- **For the train**: a landing over the head after 20:59 takes `cure-release-11.1.2.patch`; `cure-11.1.2.patch` stays the patch against v11.1.1. A later move of the head wants the variant cut again.

### Checks

- Unit files on `r7-base`, `r7-cure` and `r7-ship`, one vitest file per guarded light run (happy-dom, `--maxWorkers=2`; `tools/round7/units.sh`, `readings/units-*.txt`): round 6's stack files where the tree holds them, and the sortable list's battery (30), `useViewTransition` (13), `useRouteTransition` (10), the dock's view-transition names and motion parity, and the spring and motion gates (`spring-authority`, `route-motion`, `glass-subtlety`). All pass on `r7-cure` and `r7-ship`. `dissolve.test.ts` (one case) and `drive-tokens.test.ts` fail on all three trees alike: each reads a file under `docs/`, which the archive leaves out.
- The held clock fence on v11.1.1 (above): it names the ghost's line.
- `vue-tsc --noEmit -p tsconfig.src.json`: clean on all three trees.
- The slim page builds on all three (`tools/round7/build.txt`).
- The register lint (`driver/register-lint.pattern`) over this section, `SITES.md`, `STUDY.md`, `tools/round7/` and the patch's added lines: no hits. The patch's added comments carry no ids.

### Not run

- **Real Safari, headed browsers, and a device at 30 Hz or in Low Power Mode.** Not allowed here.
- **The whole unit suite.** Round 5 ran it; this round ran the files the four lines and the stack touch.
- **A flight shorter than the press clock**, which would show the ghost's old removal cutting its fade. The dock spring's flight settled in 305 to 335 ms on every drop read here, with a pause, short of the slot, or flung.
- **The consumers' own pages.** Their lines were read from source and fitted engine-free; the browser figures in their notes are the round-6 critic's, which measured the same rules on glass's slim page.
- **The round-6 critic's whole batch.** This round changes none of the dock's or the exit clock's code; its cells read only the four lines.
- **The release train's rows and the phone-scroll lane's notes.** Outside this record; their lines are above.
