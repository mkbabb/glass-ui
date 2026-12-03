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
