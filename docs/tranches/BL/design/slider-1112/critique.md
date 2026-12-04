# Slider lane (B25): critique

## Round 1 (critic, claude-opus-5-5, 2026-12-03 from 12:29)

Read whole: the brief (RELEASE-TRAIN.md §5 B25, §1.1's slider rows, §2.1 to §2.3, §7 and §8 with every amendment); RELEASE-TRAIN-CHECK.md round 2 (L9 (a) and every line naming B25, 149, 152 or M-15); the 07:34 update named in the critic's brief; ROOT.md, SITES.md and LANDING.md as they stood at 12:27; all 13 patches; `record/landing-check.txt`; ports-1112's LANDING.md (round 3, 10:09), its critique round 2 and its 52a, 52b and 146 cuts as they stand; the `sheet/detents/use.ts` hunks of sheet-rows', phone-register's and atlas-minor's patches; `bl/slider/proto`'s thumb rule; each consumer's slider hooks at its origin/master (value.js `b447e4304`, keyframes.js `64535530`, fourier-analysis `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, sci-report `bbcbd503`, hassio-config `a820751bb`).

The heads, git log read at 12:29: release/11.1.2 at `7d760cd54` (11.1.4) and release/11.2.0 at `d515ec44b` (11.2.0-rc.3), the heads the build seat read. At 13:10 the local release/11.2.0 had moved to `8a6228b55`, "Merge branch 'release/11.1.2' into release/11.2.0", committed at 13:08 and not yet on origin. That merge brings 11.1.4's two fixes (`da59e2d5d`, `c55b2add5`) forward. At 13:16 it was `8c2edbd54`: ports' fourteen 11.2.0 rows, committed over the merge at 13:14. Ports' 146 was recut at 13:06 (its test's types only), and its LANDING gained an "After round 3" section (the file written at 13:07). Both were read again, with ports' critique round 3 (from 11:13), and the stacks below were read again on them.

Each head was archived without `docs/` into its own git root (`trees/crit-20`, `trees/crit-12`, `node_modules` linked; both deleted at 13:20). Branches:
- crit-20: `base` (rc.3); `ports` (rc.3 and ports' 11.2.0 order); `leave` (rc.3 and repin-leave's `landing.patch`); `portsL` (leave and ports' order); `cure` (portsL and this lane's six); `ports3` and `cure3` (the same with ports' 146 as recut at 13:06); `h-8c2edbd54` (rc.3 and the release head's diff, `docs/` excluded) and `c-8c2edbd54` (that and the six).
- crit-12: `base`; `cure` (the bare five); `ports` (ports' 11.1.x order); `curep` (ports and the over-ports five).

The scripts, page, probe and readings are in `record/critic-r1/`.

### Verdict: holds after fixes

Three rows hold on their own and can land on 11.1.x as their bare cuts: 148, 152 and 150. 148 also holds on 11.2.0. Three do not hold as cut:
- 149 leaves a press held that no later event ends. With value.js's own touch install, which its origin/master ships, a tap on any glass slider does nothing on either cure, and the slider then takes no touch press of its own.
- M-15's end targets cover a visible thumb: where a range's ends sit close, a press on the lower thumb grabs the upper end.
- 149's root listeners make `slider.stream.test.ts`, which passes on both heads, fail about half its runs on both cures.

219 stacks on 149, so it waits for 149's fix. Each fix is small except M-15's, which needs a new shape for the targets.

The six 11.2.0 cuts apply on release/11.2.0 as it stood at 13:14 (`8c2edbd54`, local), which holds 11.1.4 and ports' whole 11.2.0 order. On rc.3 as LANDING read it they did not apply over ports' order alone: they also needed 11.1.4's leave under them. That merge has now been made, so the item is owed to LANDING's wording, not blocking.

### Applies, stacks, units

- **The trees.** Both cure trees are byte-equal to the build seat's read trees in every file this lane touches (`same.sh`). The 11.1.x trees are equal whole. The 11.2.0 tree differs only in ports' 52b as revised at 08:21, as ROOT says.
- **11.1.x, bare.** The five apply in order on `7d760cd54`. 149, 152, 148 and 150 each apply alone; 219 needs 149 and 150. This line holds as LANDING says.
- **11.1.x over ports' order.** 149, the over-ports 152, 148, the over-ports 150 and 219 apply in order. Ports' round 3 critic holds 52a for 11.1.x, so whichever order the release seat takes there, a cut exists for it. release/11.1.2 was still `7d760cd54` at 13:16.
- **11.2.0.** LANDING says the six "apply in that order over ports' patches as they stand now".
  - On `d515ec44b` with ports' order, 149 fails at `sheet/detents/use.ts:80`, and 219 then fails with it (`stack.txt`). 149's comment hunk carries `EXIT_EDGE` in its context, which comes with 11.1.4's leave fix. With repin-leave's `landing.patch` under ports' order, all six apply. Without ports, only 148 applies: 149 and 219 need 146's lines in `Slider.vue`, 152 and 150 need 52a's, and M-15 needs 146's `data-range`.
  - Ports' 146 as recut at 13:06: the six apply over it, and the cure tree differs from the earlier one only in that test file (`recheck.sh`, `recheck.txt`).
  - release/11.2.0 as it stood at 13:14, `8c2edbd54`, local (`merged.sh`, `merged.txt`): 11.1.4 merged forward at 13:08, then ports' fourteen 11.2.0 rows. The six apply on it in order. The tree they make differs from the critic's leave-and-ports cure only in 11.1.4's dock hold, its CHANGELOG entry and their tests. No slider file differs, so the cells above stand for this head.
- **Other lanes on the same files.** phone-register's `cure.patch` (`sizing.css`) stacks with M-15 in both orders. sheet-rows' `cure.patch` and 149 both edit the comment above `INTERACTIVE` in `detents/use.ts`: whichever lands second fails plain `git apply` and applies clean with `git apply -3`, in both orders (`stack3.sh`). atlas-minor's `detents/use.ts` rows sit far from that comment. The rings lane (11.2.1) has no patch yet.
- **Units** (`units.sh`, `--maxWorkers=2`):
  - The lane's new files on each head's src: 7 of 9 fail on each (both disabled-press cases and five touch-intent cases). The two that pass are "along" and "mouse unchanged", which should pass on a head.
  - The slider, chip, coarse-target, style-gate, sheet and dock suites on each cure: 450 and 487 pass, apart from `slider.stream.test.ts` (blocking item 3).
  - On `8c2edbd54` with the six, the same suites with ports' range-ring test and the overlay's `_shared` tests: 561 pass, 1 skipped, and 1 expected fail, the dock lattice's authored `it.fails` (`units-c-8c2edbd54.txt`). `slider.stream.test.ts` passed in this run.
- **Typecheck** (`tsc.sh`, `tsc.txt`). Both halves of `npm run typecheck` on four trees: rc.3 with the leave and ports' order (146 as recut), the six over it, 11.1.4, and the bare five over it. `tsconfig.json` gives 0 errors on all four. `tsconfig.test.json` 2 errors on all four, the same two: `FourierField.smoke.test.ts`'s self-import `@mkbabb/glass-ui/fourier-math`, which an unbuilt tree cannot resolve. The lane's tests add none.

### The rows, as read here

The critic's cells (`record/critic-r1/c-1.json`, Chromium 149.0.7827.55; `w-1.json`, Playwright WebKit 26.5) ran on four builds of the critic's own page: `b20` (portsL), `c20` (cure), `b12` (11.1.2 base) and `c12` (11.1.2 cure).

**149.** The axis gate holds in the cells the build seat read. Two faults remain.
- **A press handed in during its own release is held for good.** value.js installs its touch lock on `document` in the capture phase (`demo/shared/touch-intent/touchIntent.ts:239-242`, installed by `demo/app/main.ts:139` for every horizontal glass slider through `controls.ts:16`). On a tap it replays the held press from inside the `pointerup`'s capture phase. 149's window listeners ran before that phase, so the replayed press is held, and 149's root listener then swallows the same `pointerup`. Nothing clears the hold: the next press, from any pointer, returns at `if (intent || ...)`.
  - Read at 390 by touch, with value.js's file copied unchanged into the page (`vjs` cell), in Chromium and in Playwright WebKit 26.5 (`w-1.json`): on both heads a tap at 25 % sets 23 and one at 75 % sets 77. On both cures each tap leaves 50, and a range tap leaves [20, 70]. The two engines read the same.
  - In Chromium a later drag still moves the value, by reka's pointer capture, with no `grab` or `release` emitted (both 0 in the log). Without value.js's install both cures read as the heads in both engines.
  - The picker's channel sliders carry a second install of the same lock on their own wrappers (`useSliderTouchIntent.ts:25`), which SITES does not ask value.js to remove.
- **A short slide that drifts does nothing.** A press that moves 10 px or more but never gets 10 px more along than across is neither a tap nor a slide (for example 12 px along with 5 px across). The release then takes nothing. The brief's rule allows it; ROOT should name it.

**152.** Holds. The chip keeps its colour transitions on `.glass-chip` and the flood's opacity tween, so removing `.glass-chip--interactive`'s block leaves no step. `[data-control-target]` is documented in README as an opt-in attribute and does not name the Slider, so removing it from the root removes no public name. At 390 in the critic's cells the 11.1.x cure's roots stay 24 px tall and the 11.2.0 cure's are 44 px (M-15).

**148.** Holds on both lines. At rest every thumb sits where the head puts it: scrubber and spectrum; horizontal, inverted, RTL, inverted RTL, vertical and vertical inverted; values 0, 30 and 100; at 1440 and 390; in Chromium and WebKit. The largest along-axis difference is 0.00 px in each engine. On 11.2.0 at 390 only the cross axis moves, by M-15's 44 px box. reka writes its own `dir` on the root, so the `:dir(rtl)` arms follow reka's direction and agree with its fill. The brief asks this row to read `bl/slider/proto` first. ROOT does not say it did. The branch places the thumb by `translate` on a size container (`container-type: inline-size`, `100cqi`). The lane's `left` rule with no container is the smaller change, but ROOT should say why the branch's rule was not taken.

**150.** Holds on the build seat's readings. It deletes `--slider-range-origin`, which value.js's smoke fence asserts the producer still declares (`e2e/smoke/a11y-select-title.spec.ts:536-542`), so that test goes red when value.js updates. SITES does not say so.

**219.** Its own claims hold: a disabled press takes no hold in either unit file, RED on both heads. It needs 149's hold line, so it lands after 149's fix. On the 11.1.x cure, once 150 and 219 have landed, a held scrubber on touch shows only its value moving. 11.1.x has no tint, and the fill's 100 % strength is a mouse hover. The brief orders both removals, so this is a note for the orchestrator, not a blocking item: the engagement law reads on it, and the slider's weight under the hand is the expanded view's (11.4.0).

**M-15.** The box and the page hold: every root is 44 px tall at 390, and the targets add no width. The targets do not hold where a range's ends sit close.
- The later thumb's `::after` is on top, and it reaches `H/2 + p·(floor − H)` back toward the start. At md that is 22 px at p = 0.5 and 34 px at p = 1, so a lower thumb whose centre is that close is covered.
- Read at 390 in Chromium and WebKit, light and dark: on `c20` with the ends 16 px apart ([45, 50]), `elementFromPoint` at the lower thumb's centre is the upper thumb. On `b20` it is the lower one. Gaps of 48 px and more read correctly on both. The two engines read the same.
- In Chromium, a touch drag from the lower thumb's centre 60 px to the left gives [26, 50] on `b20` and [31, 45] on `c20`: the upper end was taken and carried down past the lower one.
- ROOT's "a press between them takes the upper end" understates it. A press on the lower thumb itself does.

**Rows closed with no patch** (208, 151, 172, 204). The critic read no cell for them beyond 148's rest positions, which include 151's geometry at three values per variant. The build seat's readings stand.

**Routed** (210's forced-colours half, 169, 188). The routings stand. Row 188 leaves both releases: its owner, O-339a's fill, is F-12 in 11.4.0, and LANDING should say so.

### Blocking

1. **149: no hold that no event ends.** The held pointer's `pointerup` and `pointercancel` reach the root's capture listener (`onHeldPointer`) even when the window listener has already run. End the hold there too, as a tap or a decline, rather than only stopping the event. Add a unit case: a press dispatched from inside the release's capture phase, then a second tap that sets its value.
   - Re-read the `vjs` cell RED on the cure and GREEN with the fix, in both engines.
   - SITES, value.js:
     - Both of value.js's installs must go in the same bump as this patch: the delegated one (`controls.ts`, `controls.css`) and the channel sliders' own (`useSliderTouchIntent.ts`'s lock).
     - "Until it's gone, both gates run ... so a slide starts late" is not what happens. With the fix, say what does happen.
2. **M-15: a visible thumb is its own end's target.** One choice:
   - lead each end's target outward only (the lower end's toward the start, the upper end's toward the end), so the space between the two thumbs stays the track's, where reka already gives a press to the closer end;
   - or split the overlap at the midpoint between the thumbs.

   Then re-read the `ends` cell (ranges 16, 48 and 80 px apart, and one near the top of the travel) RED on the cure and GREEN with the fix, in both engines. ROOT and SITES's atlas note should describe the close-ends case as built.
3. **`slider.stream.test.ts` flakes on both cures.** It passes 6 of 6 on both heads in three runs each. It fails one or two cases in 2 of 3 runs on the 11.1.x cure, 1 of 3 on the 11.2.0 cure, and 2 of 2 on the build seat's own `bare12` tree (`stream.sh`).
   - The cases are the release ones: `release` not emitted, and the model not followed after it.
   - Likely cause: Vue skips an event stamped no later than the millisecond its listener was attached. 149's capture listeners on the root now stamp the `pointerup` first, so `onLetGo`, attached at mount, is skipped when the test releases in the mount's millisecond. With a 3 ms wait after each mount the suite passes 6 of 6 on the cure (`stream2.sh`).
   - Cure: attach 149's root listeners natively in `onMounted`, as `useDockHold` does, so the existing Vue listeners see events as before. A consumer's test that mounts a slider and releases at once is then not exposed either. Or make the test wait, and say why.
   - ROOT's "the same 30" failing set does not hold for this file. It passed in one later run here (`units-c-8c2edbd54.txt`), which is what a flake does.

### Owed (record and notes)

1. **LANDING's 11.2.0 base.** Name the head the six were cut for: release/11.2.0 with 11.1.4 merged forward and ports' order landed (`8c2edbd54` locally at 13:14, until it is pushed). On rc.3 with ports' order alone they did not apply. The forward-merge line ("take each file as the 11.2.0 cuts leave it") is right now that 52a and 146 are on that head, and would not have been before.
2. **SITES, value.js:** the smoke fence's `--slider-range-origin` (row 150, above).
3. **SITES, the chip and the fill against ports' letter.** Ports' round 3 critic (owed item 2) found that its SITES says the chip's pop and the fill's release now ride the panel spring, while this lane's 152 and 150 remove both. This lane's "A selected chip keeps its size" is right. The two letters should agree when both rows ride the same release.
4. **ROOT, 148:** the `bl/slider/proto` read and why its rule was not taken.
5. **ROOT, 149:** the drifting short slide that takes nothing.
6. **LANDING:** sheet-rows' `detents/use.ts` comment hunk meets 149's, and the second takes `git apply -3` (read clean here in both orders). Row 188's release.
7. **For the orchestrator:** the held scrubber's look on 11.1.x after 150 and 219 (row 219, above).

### Machine and process

- Every build, unit run, typecheck and browser run went through `guarded`, one at a time from this seat. vitest ran with `--maxWorkers=2`. Each browser run launched one headless browser with a new context per cell, closed in a `finally`. The page server was stopped on exit.
- Chromium read the cells at 12:45. The WebKit run was queued under `--exclusive webkit` at about 12:44, waited for the lock and then for headroom (load 58), ran at 13:06 and exited 0. The units and the stream reads ran while it waited, and the typecheck and the last suite ran after it. Nothing was refused or stopped.
- The zone read 13.5M at 12:31 and 14.57M at 13:20, rising about 1.1M an hour (the ARMED warning only). Free disk was 197 GB.
- The critic's trees (`trees/crit-20`, `trees/crit-12`, `trees/crit-dist`; 71 MB in all, `node_modules` links only) were deleted at 13:20 once the readings were taken. Each has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The build seat's trees are still in `trees/`.
- Apart from those log lines, no file outside `slider-1112/critique.md`, `slider-1112/record/critic-r1/` and the critic's own trees was written. Nothing was staged or committed. The release worktrees and the consumers were read with `git -C`, `git log`, `git show`, `git diff` and `git archive` only.

### What was not run

- A real iPhone or Safari. The `vjs` and `ends` faults read the same in both engines here.
- Touch drags in WebKit. Playwright's WebKit has no touch move, so its cells are taps and hit tests. The drags are Chromium's.
- Reduce Motion cells. The two faults are not motion, and 148, 150 and 219's reduced arms were taken on the build seat's readings.
- Firefox, and the GPU lane.
- The whole vitest suite on a cure. The slider, chip, coarse-target, style, sheet and dock suites ran, and both halves of `npm run typecheck`.
- The consumers' own builds and tests on the cures. Each consumer was read from source at its origin/master.

## Round 2 (critic, claude-opus-5-5, 2026-12-03 from 23:32)

Read whole: the brief (RELEASE-TRAIN.md §5 B25, §1.1's slider rows, §2.1 to §2.3, §7, and §8 with every amendment); RELEASE-TRAIN-CHECK.md round 2 (L9 (a) and each line naming B25, 149, 152 or M-15); the 05:52 and 07:34 lines of `driver/resume/PAUSE-2026-12-02-reboot.md` (row 210 folded into ports' 146, M-15 added); ROOT.md, SITES.md and LANDING.md as they stood at 23:31; all 13 patches, each compared with its round-1 copy in `record/r1-patches/`; `record/r2/landing-check.txt` and `tools/r2/landing.sh`; round 1's critique; the pending patches of other lanes on the same files, including those rewritten after the build seat's 23:18 check (sheet-rows' `cure.patch` and `rows/mb-08.patch` at 23:35, surfaces' `r167.patch` at 23:37 and its two over-sheet-rows cuts, phone-register's `cure.patch`, ports' 52a, 146 and 11.1.x order); reka-ui 2.10.1's `SliderImpl.js` pointer handlers; `useDockHold.ts`; each consumer's slider hooks at its origin/master by `git grep` over source files (value.js `b447e4304`, keyframes.js `64535530`, fourier-analysis `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, sci-report `bbcbd503`, hassio-config `a820751bb`).

The heads, git log read at 23:32: release/11.2.0 at `88bb811f3` and release/11.1.2 at `7d760cd54`, the heads LANDING names. Each was archived without `docs/` into its own git root (`trees/crit2-20`, `trees/crit2-12`, `node_modules` linked). Branches: `base`; `cure` (the six `.1120` cuts in LANDING's order on 11.2.0, the five bare `.1112` cuts on 11.1.2); `bite` (the base's src with the cure's test files). Both `cure` trees are byte-equal to the build seat's `rows2` trees in `src`, `tests` and `CHANGELOG.md`. Scripts, page, probe and readings: `record/critic-r2/`.

### Verdict: holds after fixes

152, 148 and 150 hold on their own, as round 1 found. Their added and removed lines are the same as round 1's, and they apply on both heads as LANDING says. 219 holds its own claims and gains a witness the record does not list (Reduce Motion, below), but it needs 149 under it on both lines.

Round 2's three cures hold. With value.js's lock installed, the cure reads as the head in both engines, light and dark, and a third tap after the range still sets its value, so no press is left held. M-15's targets reach outward only and never cover the other thumb, in every direction, inversion and orientation. `slider.stream.test.ts` passes 10 of 10 runs on both cures.

Two items block 149:
- a second finger that lands while the first press is held slides the value with no gate, no `grab` and no `release`, and the resting finger's lift then lands as a tap over the drag;
- a thumb drag stands still through its first 10 px and then catches up with the finger in one frame, 9.6 px, where the head's largest step on the same drag is 3.2 px.

M-15 stays in review, with three owed items. 219 waits for 149.

### Applies, stacks, units

- **11.2.0.** The six apply in order on `88bb811f3`. 149, 152 and 148 apply alone. 150 and M-15 apply over 152 alone; 219 needs 149, 152 and 150. M-15 applies over 152 without 149 (owed item 2).
- **11.1.x, bare.** The five apply in order on `7d760cd54`; 149, 152, 148 and 150 alone; 219 needs 149 and 150.
- **11.1.x over ports' order** (44 to 64a): the twelve, then 149, the over-ports 152, 148, the over-ports 150 and 219, all apply.
- **Beside other lanes, on 11.2.0, both orders each** (`record/critic-r2/stack.txt`): sheet-rows' `cure.patch` and `rows/mb-08.patch` as rewritten at 23:35: the second of the pair takes `git apply -3` on `sheet/detents/use.ts`'s comment, clean, as LANDING says. Sheet-rows, then surfaces' `r167` and `r203` over-sheet-rows cuts, then the six: clean apart from that `-3`. Surfaces' bare `r167` (23:37) and `r203`, and phone-register's `cure.patch`: no conflict.
- **Units** (`record/critic-r2/units-*`, `--maxWorkers=2`):
  - The slider, chip, coarse-target, style-gate and dock suites on each cure: 433 passed, 1 expected fail (the dock lattice's authored `it.fails`) and 1 skipped on 11.2.0; 380, 1 and 1 on 11.1.x.
  - `slider.stream.test.ts`: all six cases in 10 of 10 runs on each cure.
  - The cure's test files on the base's src: 17 of 36 fail on 11.2.0, 11 of 35 on 11.1.2. The touch-intent cases that should pass on a head ("starts the slide once it moves along", "a mouse press") pass there; the rest bite.
  - `second-finger.test.ts` (the critic's probe, not in any patch): fails on both cures (blocking item 1).

### The rows, as read here

The critic's cells: `record/critic-r2/c-2.json` and `c-2b.json` (Chromium 149.0.7827.55), `w-2.json` (Playwright WebKit 26.5), on four builds of the critic's page: `b20` and `c20` (11.2.0 base and cure), `b12` and `c12` (11.1.2 base and cure). 390 × 844 with touch and a coarse pointer; 1440 × 900 with a mouse for the veil.

**149.**
- Swipe (Chromium): a vertical swipe on the track scrolls the page 184 px (`c20`) and 181 px (`c12`) and leaves the value at 50 with no update; on both heads the page stays at 0 and the value goes to 66. It bites and holds.
- Tap: one update and one commit on both cures in Chromium and in WebKit. In WebKit both heads set the value and commit nothing, as ROOT says.
- value.js's lock (`vjs`, its origin/master file, unchanged), in Chromium and WebKit, light and dark: taps at 25 % and 75 % read 23 and 77 on all four builds, a third tap after the range reads 39, and the range's taps read [20, 50] and [20, 93]. Commits match the head's tap for tap, with three `grab` and three `release`. Round 1's item 1 holds.
- **A second finger** (Chromium, CDP touches): finger A rests on the track at 80 %, finger B lands at 20 % and moves 48 px along while A stays.
  - Both cures: during B's moves the value goes 50, 53, 55, 58, 60, 63 with `grab` 0 and `release` 0, and the page does not scroll. When the two lift, A's release is read as a tap: the value jumps from 63 to 82 in one frame, and 82 is committed twice.
  - Both heads: A's press sets 82, B's moves take it to 30 after one `grab`, and 30 stands after the lift (also committed twice).
  - The cause: `onPress` stops a second press (`if (intent || ...) return` after `stopImmediatePropagation`), but `onHeldPointer` stops only the held pointer and `declined`. B's target holds B's pointer from its press on, and reka's `pointermove` acts on any pointer its target holds (`SliderImpl.js:53-56`), so it slides on B's moves without having seen B's press. That is the round-1 cause ROOT lists third, left open for a second pointer.
  - In use: a palm or a resting thumb on a phone or a wall tablet, with a finger dragging on the same slider. The value streams with the hand's contract off (no `grab`, so a model written meanwhile moves the thumb under the finger, and the dock hold stays off), and the lift of the resting touch then overrides the drag.
- **The slide's start** (Chromium; a drag from the thumb's centre at 2 px a frame, the thumb's place read every frame): on both heads the largest one-frame step is 3.2 px; on both cures the thumb stands still through the first 10 px and then moves 9.6 px in one frame. A track press jumps on both heads (67 px, at the press) and on both cures (58 px, at the slide's start), the same kind of step, from reka's track rule; that one predates this lane.
- The round-1 owed lines (the drifting short slide, the native listeners) are in ROOT and SITES as asked.

**M-15** (in review).
- Ends in every direction (`ends2`, Chromium, light and dark): horizontal, inverted, RTL, inverted RTL, vertical and vertical inverted, at [45, 50], [95, 100], [0, 5] and [30, 70]. On `c20` every root is 44 px on its short axis; a point 12 px outward from either thumb hits that thumb wherever the box reaches that far, and never the other; the thumbs' centres hit as on the head; 6 px inward reads as on the head. On 200 px vertical sliders [45, 50] puts the thumbs' centres 8.6 px apart, so the upper thumb covers the lower centre on the head and the cure alike. The page reads 390/390. `c12` reads as `b12` (no M-15 there). WebKit reads every one of these hits as Chromium does, on all four builds, light and dark.
- The record states the shape's cost (an end's own target is 44 px along only at its end of the travel) and SITES asks atlas. That stands as LANDING puts it.

**152, 148, 150.** Unchanged since round 1 in what they add and remove; round 1's cells stand. The consumers read here set no thumb width (148 places the thumb from the track height), and value.js's channel thumbs' `position: relative` loses to reka's inline `position: absolute`.

**219.**
- A disabled press, the carriers' removal and the loupe's close: as round 1 found.
- **A witness the record does not list, read here:** with `loupe` set, at 1440 with a mouse, a drag and release. With motion, the veil and the lens are gone by 500 ms on all four builds. Under Reduce Motion, both heads keep the veil and the lens mounted (and the root's `data-focus-veil` set) 1.5 s after the release, since the carrier's `transitionend` never comes on a zero clock; both cures close them at once. WebKit reads the same on all four builds. ROOT should add it to 219's readings.
- **What a touch hold shows** (`engage`, Chromium): at rest, under a still finger, and held mid-slide, both cures read the same fill (ink alpha 0.88, no transform, the 14 px blur, no carriers) and the same thumb; only `data-held` changes, once the slide starts. On both heads the press sheds the ink to 0.528 and squashes the fill 1.02 × 0.94 at once. See "For the orchestrator".

**Rows closed with no patch** (208, 151, 172, 204) and the routed rows (210's forced-colours half, 169, 188): the build seat's readings and routings stand. Row 210 left this lane at 05:52, folded into ports' 146.

**Semver.** No fix adds an export, prop, slot, event or manifest token. What the fixes remove is not public: `--slider-range-origin` (undocumented; value.js's smoke fence is named in SITES), `data-control-target` on the Slider's root (README's attribute stays and does not name the Slider), the selected Chip's `scale`, and the grasp inputs with `--glass-veil-rest` and `--glass-veil-rung` on `.glass-liquid-fill`, which are not among `liquid-fill.css`'s four documented knobs; no consumer mounts `.glass-grasp-carrier`. M-15 moves `--slider-touch-target`'s default from 1.5rem to 2.75rem, a new default in a minor, as LANDING says.

### Blocking

1. **149: a second touch is held from reka but its moves are not.** Treat a touch or pen press that `onPress` stops while another is held as one left to the page: stop its moves and its release at the root, as `declined` does for one pointer (a set of stopped pointer ids in place of the one `declined`, each cleared on its own release or cancel). Then decide what the resting press does when it lifts: as built it lands as a tap at its own point. A second finger is more likely a page gesture than a choice of value, so declining the held press when a second touch lands is the simpler rule; whichever is chosen, ROOT says so.
   - Add a unit case (the critic's `record/critic-r2/tools/second-finger.test.ts` fails on round 2's cure as it stands).
   - Re-read the `twofinger` cell RED on round 2's cure and GREEN on the fix in Chromium. Playwright WebKit has no multi-touch; say so in ROOT.
2. **149: the catch-up at the slide's start is a one-frame step.** The thumb stands through the 10 px the brief asks for and then jumps 9.6 px, a step the head does not have on the same drag. Either let the thumb glide to the finger at the slide's start (the grab easing from the landing point to the finger's, on the fast clock), or bring the orchestrator's ruling that the step stands as the cost of the 10 px rule. Then re-read the `catchup` cell: the largest one-frame step against the head's, and the value and commit at the end equal to the head's (63 and one commit here).

### Owed

1. **M-15's CHANGELOG line** goes into the 11.2.0-rc.3 section, which was tagged (`v11.2.0-rc.3`) and published. It belongs in the section the next candidate opens; LANDING's conditional ("if rc.3's section has closed") has already happened.
2. **M-15 needs 149 to land first, though its patch applies without it.** Over 152 alone it applies clean, and a 44 px box with `touch-action: none` widens the strip that refuses a vertical scroll over each slider from 24 to 44 px, on atlas's Filters body among others. LANDING's order line ("150 and M-15 need 152 under them") should name 149 as M-15's base.
3. **219's readings:** the Reduce Motion veil close above, RED on both heads and GREEN on both cures.
4. **Stale comments after 150 and 219**, in their cuts: `slider/styles.css:3` still names "the weight-train", and `:360-363` gives the grasp register's ink shed and "the grasp optic" as the reason the approach is hover-only and touch needs none. Neither is on the slider after 219.
5. **ROOT 150's design note and LANDING's held-scrubber line.** "The press on a slider shows in the tint, the hold and the loupe" does not hold for a default scrubber on touch, and the bare hold is not 11.1.x's alone: 11.2.0's tint moves only when the value leaves its bound, and the `engage` cell reads no change on either cure. Restate both lines from the reading.
6. **LANDING, 219's row:** "ready to land once 149 lands" now waits on both blocking items.

### For the orchestrator

- **The touch hold paints nothing after 150 and 219, on both lines** (`engage` above). The brief orders both removals, and each row's own claim holds; together they leave a held scrubber on touch with no sign of the hand until the value moves. The breath-of-life edict reads on it. The slider's weight under the hand is the expanded view's (11.4.0); until then the choice is the orchestrator's: land both as ordered, or keep a press sign that does not move the fill's end (an ink step on its own clock, say) in one of them.
- **The track press's jump** (67 px on the heads, 58 px on the cures, in one frame) is reka's track rule and predates this lane. The "nothing changes instantly" law reads on it as on blocking item 2; it is not this lane's to cure in a fix.

### Machine and process

- Every build, unit run and browser run went through `guarded`, one heavy run at a time from this seat: the units (23:42 to 23:44), the four builds, and the Chromium cells (`c-2.json` at 23:49, `c-2b.json` at 23:53). vitest ran with `--maxWorkers=2`. Each browser run launched one headless browser with a new context per cell, every context and the browser closed in a `finally`, and the page server stopped on exit.
- The WebKit run was queued under `guarded --exclusive webkit` at about 23:45, behind other sessions' WebKit runs. It took the lock after 00:02, waited for headroom (load 44), ran from 00:10 to 00:11 (exit 0) and wrote `w-2.json`. The Chromium runs ran while it waited for the lock, one at a time.
- The zone read 2,616 elements at 23:32, and free disk was 201 GB. The guard refused no run.
- The critic's trees (`trees/crit2-20`, `trees/crit2-12`, `trees/crit2-dist`, 70 MB in all, `node_modules` links only): the permission check refused `rm -rf` on the two source trees at 23:56, once the units and builds were done. It was not tried again, nor on `crit2-dist`. Each has a "NOT deleted" line in `~/.dev-logs/disk-reclaim/DELETED.tsv` and is left for the owner. The build seat's trees are untouched.
- Apart from those log lines, nothing outside `slider-1112/critique.md`, `slider-1112/record/critic-r2/` and the critic's own trees was written. Nothing was staged or committed. The release checkout and the consumers were read with `git -C`, `git log`, `git show`, `git grep` and `git archive` only.

### What was not run

- A real iPhone or Safari, and touch moves or multi-touch in WebKit (Playwright's WebKit has taps only), so items 1 and 2 are Chromium's readings.
- Firefox, and the GPU lane (row 169 stays routed).
- The whole vitest suite on a cure; the slider, chip, coarse-target, style-gate and dock suites ran.
- The consumers' own builds and tests on the cures; each consumer was read from source at its origin/master.

## Round 3 (critic, claude-opus-5-5, 2026-12-04 from 00:55)

Read whole: the brief (RELEASE-TRAIN.md §5 B25 and §8 with its amendments); RELEASE-TRAIN-CHECK.md round 2 (L9 (a) and each line naming B25, 149, 152 or M-15); ROOT.md, SITES.md and LANDING.md as they stood at 00:53; all 15 patches, each compared with round 2's copy; round 2's critique; the pending patches of other lanes on the same files (ports' 52a, 52b, 146 and its 11.1.x order, sheet-rows' `cure.patch` and `rows/mb-08.patch`, surfaces' `r167` and `r203` with their over-sheet-rows cuts, phone-register's `cure.patch`), none changed on the slider files since 00:39; reka-ui 2.10.1's `SliderImpl.js` pointer handlers; `useDockHold.ts`; the dock's press tracker in `useDockState.ts`; each consumer's slider files at its origin/master by `git grep` and `git show` (value.js `b447e4304`, keyframes.js `64535530`, fourier-analysis `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, sci-report `bbcbd503`, hassio-config `a820751bb`, all as in round 2).

The heads, git log read at 00:55: release/11.2.0 at `88bb811f3` and release/11.1.2 at `7d760cd54`, the heads LANDING names. Each was archived without `docs/` into its own git root (`trees/crit3-20`, `trees/crit3-12`, `node_modules` linked). Branches: `base`; `cure` (the six `.1120` cuts in LANDING's order on 11.2.0, the five bare `.1112` cuts on 11.1.2); `ready` (152, 148 and 150 alone); `bite` (the base's src with the cure's test files); and on 11.2.0 `fix`, the cure plus the one line in `record/critic-r3/press-default.diff` (blocking item 1). Both `cure` trees equal the build seat's `rows3` trees. Scripts, page, probe and readings: `record/critic-r3/`.

### Verdict: holds after fixes

Round 2's two blocking items are cured on both lines, in every cell the critic could build for them. A second finger, whether it lands while the first rests or while it slides, moves nothing, and the hold and veil follow the sliding finger alone. The thumb's slide start now glides, with a largest step of 3.2 px, the same as the heads. 152, 148 and 150 hold on their own on both lines, in both engines. Round 2's six owed items are done.

One item blocks 149. It is new in this round and comes from the cure: the touch press the root holds no longer has its default prevented. As a result a tap now sends the platform's compatibility mouse events, and in WebKit the tapped slider stays `:hover` with its fill at full strength. The cure is one line, read in Chromium (below). 219 and M-15 wait on 149 as LANDING says.

### Applies, stacks, units

- **11.2.0.** The six apply in order on `88bb811f3`. 152, 148 and 150 apply alone and in order, and M-15 applies over those three without 149, as round 2 found (LANDING names 149 as its base).
- **11.1.x, bare.** The five apply in order on `7d760cd54`.
- **11.1.x over ports' order** (44 to 64a): the twelve, then 149, the over-ports 152, 148, the over-ports 150 and 219, all apply. With 146's 11.1.x cut after the twelve, 149 applies with `-3` and 150 and 219 fail, as LANDING says. The over-ports 152 fails there too, where LANDING says it applies with `-3` (owed item 3). Ports keep 146 for 11.2.0, so the release seat is not given this order. The bare five, then ports' twelve, fails at 52a; LANDING puts ports first.
- **Ports' 52b** is on `88bb811f3` already: it reverses clean there, and it touches no slider file.
- **Beside other lanes, on 11.2.0, both orders each** (`record/critic-r3/stack.txt`). Sheet-rows' `cure.patch` and `rows/mb-08.patch` each take `-3` against 149, clean, in either order, on `sheet/detents/use.ts`'s comment, as LANDING says. Sheet-rows, then surfaces' two over-sheet-rows cuts, then the six: clean apart from that `-3`; also clean in the reverse order. Surfaces' bare `r167` and `r203`, and phone-register's `cure.patch`: no conflict. On 11.1.x the five beside sheet-rows (the same `-3`) and phone-register: clean. Both trees were left clean.
- **Units** (`record/critic-r3/units-*`, `--maxWorkers=2`):
  - The slider, stream, contract, coarse-target, chip, style-gate, no-overshoot, dock and sheet suites on each cure: 510 passed, 1 expected fail (the dock lattice's authored `it.fails`) and 1 skipped on 11.2.0; 457, 1 and 1 on 11.1.x.
  - The same suites on `ready` (152, 148 and 150 alone): 495, 1 and 1 on 11.2.0; 443, 1 and 1 on 11.1.x.
  - `slider.stream.test.ts`: all six cases in 10 of 10 runs on each cure.
  - The cure's test files on the base's src: 21 of 40 fail on 11.2.0, 15 of 39 on 11.1.2. The cases that should pass on a head pass there.
  - Round 2's `second-finger.test.ts` passes on both cures.
  - The critic's `crit3.test.ts` (six cases at 149's edges): five pass on both cures. They cover a slide that keeps its hold when a second finger lands, a mouse press after a two-finger gesture taking the hold, a pen id reused after a stopped stroke with no capture loss, an unmount mid-glide, and a second finger during the glide. The sixth asserts a commit after a third finger's tap. It fails on both cures, but in that harness a lone tap commits nothing either, on the cure. So the failure belongs to the harness, not the row. Chromium reads the same gesture right (`thirdtap`, below).

### The rows, as read here

The critic's cells: `record/critic-r3/c-3.json`, `c-3-third.json`, `c-3-hover.json`, `c-3-fix.json` and `c-3-ready.json` (Chromium 149.0.7827.55), and `w-3.json`, `w-3-ready.json` and `w-3-hover.json` (Playwright WebKit 26.5). They ran on the critic's page across seven builds: `b20` and `c20` (11.2.0 base and cure), `b12` and `c12` (11.1.2 base and cure), `r20` and `r12` (`ready`), and `f20` (`fix`). Phones were 390 × 844 with touch and a coarse pointer; the veil, mount and held cells used 1440 × 900 with a mouse.

**149.**
- **Second finger** (Chromium, CDP touches):
  - `twofinger` (A rests at 80 %, B lands at 20 % and moves 48 px): on both cures the value stays 50 and nothing is emitted, with no hold; a lone tap after sets 29 with one commit, one `grab`, one `release`. On both heads B's moves take the value to 30, committed twice.
  - `twoslide` (A slides, then B lands and moves): on both cures the value holds through B, ends at 72 with one commit, one `grab` and one `release`. On both heads B pulls it to 33 and the end is committed twice.
  - `holdtwo` (with `loupe`):
    - A slides, then B lands. On both cures the hold, the veil and the lens stay through B; the value ignores B; after A's lift there is one commit, and the veil and lens are gone by 740 ms. Both heads jump to 28 and commit twice.
    - A rests, then B lands. Both cures show no hold, veil or lens, and nothing moves. Both heads show all three at A's press, and B moves the value.
  - `thirdtap` (new): A rests, B lands, A lifts alone, then C taps while B rests, then B lifts. On both cures C's tap sets 29 with one commit, one `grab`, one `release` and no hold; B's lift changes nothing; a later lone tap sets 61. On both heads the value goes to 18 at A's lift and to 29 at C's tap, with three commits.
  - Playwright's WebKit has no multi-touch, as ROOT says.
- **The slide's start** (Chromium):
  - `catchup`: from the thumb, the largest step is 3.2 px on all four builds, ending on 63 with one commit.
  - `stillglide` (the finger crosses 10 px and stops): the cures close the gap in four steps of 3.2 px, settled about 197 ms after the last move. The heads' two steps are 6.4 px.
  - `rangeglide` (the upper end, from its centre and 12 px outward) and `vglide` (vertical range): the same largest step and end value as the heads. On `c20` the outward press lands on the thumb (M-15); elsewhere it lands on the lane, as on the heads.
  - The two named costs read as ROOT states them. The flick's largest step is 16 px against the head's 12.8. A slide lifted within the glide commits 51 or 52 against 54, the value the thumb shows at the lift.
- **Swipe** (Chromium): the page scrolls 178 to 191 px on the cures and the value stays 50, with nothing emitted. On the heads the page stays put and the value goes to 66.
- **Taps and value.js's lock**: `tap` and `vjs` read as the heads in Chromium and WebKit, light and dark. In WebKit both heads set the value and commit nothing; both cures commit once.
- **The held press's default (blocking item 1)**:
  - `tapfocus` records every pointer, mouse and focus event of a tap on the track and on the thumb. On both cures a tap now delivers `mousedown` and `mouseup` on the thumb, in both engines. In WebKit it also delivers `click`. On the heads Chromium delivers `click` alone and WebKit delivers none of the three. Focus and the ring read as on the heads.
  - `taphover`, in WebKit: on both cures the tapped slider is `:hover` from 60 ms to 2.16 s after the tap, and its fill sits at full strength (`--liquid-fill-strength` 100 % against 88 %). On both heads it is not `:hover` and the fill is back at 88 %.
  - In Chromium the tapped slider stays `:hover` on heads and cures alike (a phone, and a 1280 touch laptop).
  - The cause: reka's `pointerdown` handler calls `preventDefault()` on the press (`SliderImpl.js:49`). The cure stops the trusted press before reka sees it and later hands reka a synthetic copy. reka's `preventDefault()` then lands on the copy, and the trusted press's default (the compatibility mouse events, and in WebKit the hover they bring) runs.
  - 219's rewritten comment on the hover rule says "A touch has no approach, and its held fill stays at the rest strength."
  - `f20`, the cure plus `event.preventDefault()` beside the `stopImmediatePropagation()` in `onPress`, in Chromium: the event stream reads as the head's (`click` alone), and the swipe still scrolls (189 px). `tap`, `vjs`, `twofinger`, `twoslide`, `catchup`, `glide` and `holdtwo` read as `c20`. The same build in WebKit was not read: its run waited in the lock queue and was stopped (Machine and process). In WebKit the heads are the witness, since they prevent the same default through reka and read neither the mouse events nor the hover.

**152, 148, 150** (ready to land). Each applies alone and in LANDING's order on both heads, and the suites pass on `ready` on both lines.
- `mount` (Chromium and WebKit, 1440 and 390, values 0, 50 and 100): the heads paint the thumb 10 px off in the first frame and shift once; the `ready` builds paint it at rest from the first frame, at the head's rest place.
- `held` (Chromium and WebKit, with motion and reduced): the fill's end moves 0.02 px at most on `ready`, against 42 px in Chromium and 29 to 31 px in WebKit on the heads with motion.
- `chip`: the selected chip keeps scale `none` and pans nothing on `ready` (the heads scale 1.074 and pan 11 px).
- `axis`: at 390 with a coarse pointer the horizontal root keeps its 160 px inline floor and gains the 24 px block floor; the heads collapse it to 92 px.
- `width`: at 360 and 390 the page does not widen on either build.
- 150's round-3 change is its header comment. Its stylesheet still says the `.slider-range` state legs "RIDE TINT, INSET SHADOW OR TRANSFORM" (`styles.css:358` on the 11.2.0 cure), and after 150 none rides a transform (owed item 2).

**219.**
- On both cures, under Reduce Motion, the veil, the lens and `data-focus-veil` close at once after the release. On both heads they stay 1.5 s on. With motion all four builds close by 500 ms.
- `engage` reads as round 2: no carriers, no transform, ink 0.88 at rest, under a still finger and held mid-slide.
- It still needs 149's hold line under it.

**M-15** (in review). Unchanged in source and tests since round 2, and round 2's cells stand. Its CHANGELOG line now sits in LANDING, and its base names 149.

**Rows closed with no patch** (208, 151, 172, 204) and **the routed rows** (210's forced-colours half, 169, 188): the build seat's readings and routings stand.

**Semver.** No fix adds an export, prop, slot, event or manifest token, and `package.json` is unchanged. The custom properties the fixes add are inner terms of the slider's own stylesheet: `--slider-thumb-at` (148) and reka's own `--reka-slider-thumb-transform`. M-15 adds `--slider-end-slop`, `--slider-end-back` and `--slider-end-on`, and moves `--slider-touch-target` to 2.75rem, in the minor as a new default. The removals are round 2's list, none of them public.

**Consumers** (read-only, origin/master). After blocking item 1 the compatibility mouse events go back to what the heads send, so the consumers' click handlers near their sliders see what they saw before. These are sci-report's filter resets, fourier's and daraksha's dock controls, keyframes' bake button and value.js's copy buttons, each on its own button and not an ancestor of a slider. The dock's press tracker (`useDockState`) follows a tap's compatibility events when they come and the next press when they do not, so it reads either stream. value.js's smoke fence on `--slider-range-origin` is in SITES.

### Blocking

1. **149: the held touch press's default is no longer prevented.** Call `event.preventDefault()` on the trusted touch or pen press that `onPress` holds, beside its `stopImmediatePropagation()` (`record/critic-r3/press-default.diff`, one line, in both cuts). The head prevents that default through reka, and nothing in the cure needs the default to run: neither the scroll on a swipe (which `touch-action` decides) nor the focus (which reka gives).
   - Add a unit case: a trusted touch press on the root comes back `defaultPrevented`.
   - Re-read `tapfocus` and `taphover` in WebKit, RED on the round-3 cure and GREEN on the fix, and `swipe`, `tap` and `vjs` in Chromium and WebKit.

### Owed

1. **ROOT 149 and LANDING: what a still finger shows with `loupe` set.** On touch the loupe and the veil now open at the slide's start, not at the press. A finger that rests on the thumb shows neither until it moves 10 px along or lifts (`holdtwo`, A resting: the heads show the hold, the veil and the lens at once, and both cures show none). That follows from the gate, and the swipe is why. But ROOT and LANDING say only that the loupe opens with `loupe` set; they should say when.
2. **150's cuts: the stale comment** at `slider/styles.css:358` (11.2.0 cure), "STATE LEGS ON `.slider-range` RIDE TINT, INSET SHADOW OR TRANSFORM". After 150 no leg rides a transform.
3. **LANDING's 11.1.x line with 146.** Over 146's 11.1.x cut the over-ports 152 does not apply. By context it fails at `Slider.vue:518`, where 146 sets the root's attributes. `-3` needs the preimage blob its index line names, `01dcfd3`, which is round 1's 149 result (`record/r1-patches/149-touch-intent.1112.patch`) and is not in an archive of the heads. LANDING says it applies with `-3`, and that holds only in a repo that still has round 1's objects. While 146 stays on 11.2.0, drop the line or cut a 152 over 146.

### For the orchestrator

- **The touch hover after a tap, in Chromium,** is on the heads and the cures alike: after a tap the slider stays `:hover` and its fill sits at full strength until the next tap elsewhere. The hover rule is not gated on `(hover: hover)`. It predates this lane and is not one of its claims. The fix for blocking item 1 keeps WebKit as the heads have it.
- **The short-lift commit** (ROOT 149's second named cost) commits the value the thumb shows when the finger lifts, which is 2 or 3 short of the finger after a short, quick slide. The alternative is a step at the lift. The critic takes it as named.
- **The track press's step** is 57.6 px at the slide's start on the cures, against 67.2 px at the press on the heads. It is reka's track rule and predates this lane, as round 2 said.
- **The held scrubber after 150 and 219** stands as LANDING restates it.

### Machine and process

- Every build, unit run and browser run went through `guarded`, one heavy run at a time from this seat:
  - six builds before the first cells, and the `fix` build at 01:29;
  - the Chromium cells from 01:09 to 01:37 (`c-3`, `c-3-hover`, `c-3-fix`, two `c-3-third` runs, the first of which released the wrong finger and was rerun, and `c-3-ready`);
  - the units from 01:31 to 01:33;
  - two short `--light` vitest runs at 01:35 (the harness check above).
- vitest ran with `--maxWorkers=2`. Each browser run launched one headless browser with a new context per cell, every context and the browser closed in a `finally`, and the page server stopped on exit.
- Every WebKit run was queued under `guarded --exclusive webkit`, behind other lanes' WebKit runs:
  - `w-3` took the lock and ran to 01:08 (exit 0);
  - `w-3-hover` waited from 01:14 and ran at 01:27 (exit 0).
  - The `fix` run was queued at 01:30 and stopped twice so that the units, and then the `ready` cells in Chromium, would not run beside it. Queued again at 01:37, it was still waiting at 01:51 behind another session's WebKit run, whose deadline was 80 minutes off. It was stopped there and not retried, and `w-3-fix.log` holds only the wait line. The fix's WebKit reading is in blocking item 1's re-read list.
- The zone read 3,457 elements at 00:55, 6,042 at 01:35 and 8,284 at 01:51; free disk was 186 to 188 GB. The guard refused no run.
- The critic's trees, `node_modules` links only, were deleted once their readings were taken: `trees/crit3-20` and `trees/crit3-12` (28 MB each) at 01:41, and `trees/crit3-dist` (22 MB) at 01:51, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The `fix` branch went with `crit3-20`; its one line is `record/critic-r3/press-default.diff`. The build seat's trees, and round 2's critic trees left for the owner, are untouched.
- Apart from those log lines, nothing outside `slider-1112/critique.md`, `slider-1112/record/critic-r3/` and the critic's own trees was written. Nothing was staged or committed. The release checkout and the consumers were read with `git -C`, `git log`, `git show`, `git grep` and `git archive` only.

### What was not run

- A real iPhone or Safari, and touch moves or multi-touch in WebKit (Playwright's WebKit has taps only). So the second-finger and glide cells are Chromium's readings, and blocking item 1's hover is Playwright WebKit's.
- Firefox, and the GPU lane (row 169 stays routed).
- The whole vitest suite on a cure; the suites listed above ran.
- The consumers' own builds and tests on the cures; each consumer was read from source at its origin/master.
