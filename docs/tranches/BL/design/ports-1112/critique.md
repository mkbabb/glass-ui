# Ports for 11.1.2: critique

## Round 1 (critic, claude-opus-5-5, 2026-11-29 from 10:40)

Read whole: the brief (RELEASE-TRAIN.md §5 B3, §8, §2.2 and §2.3; RELEASE-TRAIN-CHECK.md round 2, L9 (a) and (c)); ROOT.md, SITES.md and LANDING.md; all 21 patches; `harness/` (probe.mjs, probe2.mjs's scope, the page, the scripts); `record/stack-tip.txt`, the build and WebKit logs, and the early five's JSON readings. O-372's five originals (`b4a9086be`, `910154b7c`, `adab94c91`, `d7ad3de21`, `2d263a48c`) were diffed against the ports: the src lines match, and the tests differ only by a `try/finally` and fake timers in place of a fixed 30 ms wait.

The base is release/11.1.2 at `952126cf2` (git log read at 10:41; repin-ink landed, nothing since), archived without `docs/` into `trees/critic-r1` (its own git root, `node_modules` linked). The sibling patches were taken as they stood at 10:41: the phone cure `cure.patch` (10:20, after the build seat's last stack check), dock-frames' `cure-11.1.2.patch` (10:10), the carousel's `cure.patch`, specular's `cure.patch` (04:36) and repin-leave's `cure-release-11.1.2.patch` (10:03). The critic's page, probe and scripts are in `record/critic-r1/`, with every reading.

### Verdict: holds after fixes

The early five hold, each on its own, and can land at the freeze. Each witness bites on the tip and holds on its patch, on the tip and over the phone cure, dock-frames and the carousel, in both engines, both themes and both sizes. No public name is added. Nothing in the consumers' origin/master breaks. Nothing blocks their landing. The fixes owed are to the record and to the outward notes. One of them matters beyond the record: ROOT's cause for row 56 leaves out what its cure leaves open, and that root must be routed before the row closes. The rest of the lane is "in review", as LANDING.md says, and this round adds three findings for round 2.

### The early five, as read here

**Applies.** On the tip, in LANDING's order (46, 49, 56, 55, 50): clean. Over the phone cure (10:20), then dock-frames, then the carousel: clean. Each of those three applies over the five, and so do specular's Slider, sheet and command hunks. Repin-leave's release patch conflicts with row 49 in `detents/use.ts` both ways, as recorded. A 3-way apply does not resolve it (the hunks touch), so the `.over-repin-leave` cuts are needed when repin-leave lands first.

**Units.**
- The whole vitest suite (`--maxWorkers=2`) on the tip and on the tip with the five: 39 failures on each, the same 39 by name (gate, docs and dist tests that need `docs/` or a build, absent from an archive). The five add 6 passing tests and break none.
- `vue-tsc` on src: 0 errors on both. On tests: the same 2 errors on both, from before this lane.
- The sheet, slider, command and overlay suites (36 files, 194 tests) are green over the phone cure, dock-frames, the carousel and the five.
- The `.over-repin-leave` cuts, which the record applied but did not test: over repin-leave's release patch, the 21 sheet, slider, command and overlay files pass (117 tests). The rows' 7 new or changed cases fail on repin-leave alone.

**Browser witnesses.** The build seat's five cells were read on `5269259a0`, before repin-ink landed, and on the phone cure of 04:29. Both have moved, so the cells were read again with its `probe.mjs` on the critic's builds.
- Chromium (`record/critic-r1/chromium-probe-*.json`), every cell at 1440 with a mouse and 390 with touch, light and dark:
  - the tip, the stack (phone, dock-frames and carousel) and repin-leave alone: RED in every cell, except `sheet-option` at 390, which picks on the base, as recorded;
  - the five on the tip, on the stack, and the `.over-repin-leave` cuts over repin-leave: GREEN in every cell.
- Playwright WebKit (`record/critic-r1/webkit-probe-*.json`, under `--exclusive webkit`), the same cells (the slider drag at 390 is a mouse drag, as the build seat's):
  - the tip: RED in every cell, `sheet-option` at 390 excepted, as in Chromium;
  - the five on the tip and on the stack: GREEN in every cell. The 390 thumb drag lands at 39 and 41, the sheet's top never moves, and no frame is dragging. Playwright's own accessibility snapshot gives the four range names.

**Row 46, the range's ends.** Holds. The names read "Enrollment from / to" and "Funding years, from / to" in the attributes and in Chromium's own accessibility tree, and the single thumb stays "Opacity". Over the stack too. In the consumers:
- atlas's four dashboard filters (sci-report) name their ranges by `aria-labelledby` and take the by-reference form;
- the live line's RangeFacet names by `aria-label`;
- no consumer test finds a range thumb by its exact name. The tests that query a slider by name (fourier's, value.js's and daraksha's) query single thumbs or sliders of their own.

Two edges, neither blocking: "from" and "to" are English words fixed in the library, so a host with a localized label gets a mixed name (no consumer has one today, and a prop to localize them would be a minor's). A third thumb is named "to" again, and its `aria-labelledby` points at an id (`-2`) no node carries.

**Row 49, a slider in a detented sheet.** Holds. On the stack the thumb moves (80 to 71 at 1440, 80 to 41 at 390 by touch), the sheet's top never moves, and no frame is dragging. The grip is `role="slider"` too, so `[role="slider"]` would have swallowed the grip's drag. `DRAG_HANDLES` is checked after `INTERACTIVE`, so the grip still drags. That holds on the stack, where the phone cure keeps the same order.

**Row 56, an option in a detented sheet.** The patch holds on its witness, but ROOT's cause is incomplete. ROOT says "The same list. An option row is not on it." The recognizer (`onPointerdown` in `detents/use.ts`) claims every press it does not exempt: it sets `dragging` and takes pointer capture on pointerdown, before the pointer has moved. Capture retargets the click, so every press target off the list picks nothing under a mouse or a pen. The critic's `sheet-label` cell put two such targets in a detented bottom sheet: a `<Label for>` beside a Checkbox, and a `div role="button"` row with a click handler (the shape of a calendar cell). At 1440 with a mouse, neither the label nor the row responds, on the tip and on the five in both engines, and on the stack with the five in Chromium. The control cell, the same page with no detents, passes at 1440 on both trees in both engines. At 390 by touch both pass, as ROOT found for options. So row 56 cures options by name and leaves the class open. The root is the claim at pointerdown, and row 167 (B4: "a detented Sheet never changes detent because something inside it was tapped or focused") stands on the same line. Land row 56 as it is, and route the root to row 167 with this cell as its RED. The cure would start a drag and take capture only once the pointer has crossed a slop on the sheet's axis. Row 49's list entry still stands after that cure, since a slider owns its drag from its own pointerdown.

**Row 55, the ✕'s face.** Holds for the case it names. The critic's `sheet-close-z` cell gives the header `position: sticky; top: 0; z-index: 10`, the usual sticky title (`sticky top-0 z-10`), and there all 17 points still hit the header on the cure, as on the tip (both engines, at 1440 and at 390, both themes). The ✕'s rung is a bare 2 in the sheet's stacking context, and the region makes no stacking context of its own, so any header at z-index 2 or more covers it. No consumer sheet header sets one today (atlas's FilterPanel and EntityDetail, keyframes' pane, value.js's drawer, daraksha's PickerDrawer). This is not blocking. Round 2 or B4 (row 69, the Dialog's Close) should say where the ✕'s rung sits against a host's z-index. The unit test reads the rule's text from the stylesheet. It shows that the rule exists, not that the press lands, so the browser cell is the witness.

**Row 50, the Command's term.** Holds. The two defaults do more than ROOT and SITES.md say. The critic read an inline `<Command model-value="Wake">` whose host term starts empty: the `cmd-seed` cell in both engines for the field at mount, and a unit reading for the blur (`record/critic-r1/cmd-seed.test.ts`, readings `unit-cmd-seed-tip.json` and `unit-cmd-seed-early5.json`):
- on the tip, reka's select reset runs at mount (its watch is `immediate`), so the field and the host's own `v-model` read "Wake" at mount, and the list is filtered to that one item before anyone types;
- on the tip, a blur resets a typed "Dur" to "Wake";
- on the five, the field is empty at mount and keeps "Dur" after the blur.

The mount seed is itself a fault for a palette, since it filters the list before anyone types. No consumer relies on either effect: fourier sets both props false, and atlas's palette and daraksha's finder are CommandDialogs. But the notes and the CHANGELOG must name all three effects, not only the write-back after a pick. SITES.md's opt-out ("pass `:reset-search-term-on-select="true"` ... on the `Command`") reaches reka from a `Command` only. CommandDialog renders its inner Command with `inheritAttrs: false` and its own props, so a CommandDialog host cannot opt back in until row 119 (11.2.1) forwards its attributes.

**The patch rule.** None of the five adds an export, prop, slot, event, attribute or token. Row 50 changes the default of two reka props that Command forwards through `attrs`, and the train counts it as a behaviour cure. The CHANGELOG should say so, as it will for row 52's token.

### Blocking

None for the early five's landing.

### Owed before the lane closes (record and notes)

1. **ROOT, row 56's cause.** Name the recognizer's claim at pointerdown as the root, state what the list entry leaves open (labels and role="button" rows under a mouse or pen, read RED here on the five), and route it to B4's row 167 with `sheet-label` as its witness.
2. **LANDING, rows 49 and 56.** The `.over-repin-leave` cuts are keyed to repin-leave's 10:03 cut on the bare tip. That cut no longer applies over the phone cure (10:20, `DialogContent.vue:19`, `Popover.vue:28`, `PopoverContent.vue:8`), and L3 lands the phone cure first, so repin-leave will rebase before it lands. Say that the landing seat runs `git apply --check` for both cuts on the head as it stands. If neither applies, it re-cuts the one `INTERACTIVE` line and its comment and runs `sheet-detents.test.ts`.
3. **SITES.md, Command.** Name the three effects (no write-back after a pick, no seed from the bound value at mount, no reset on blur), and say the opt-out works on `Command`, not yet on `CommandDialog`.
4. **SITES.md, gaggle.** "None of these components appear in gaggle's master" is true of `origin/master` (648b2b0, 2026-05-03, no glass at all). But gaggle's glass dashboard lives on its `site-redesign` branch, since its master predates glass. That dashboard has a Sheet that is detented on a phone and a right sheet with no detents at desktop (`dashboard/src/App.vue:107`), a second Sheet (`parts/ItemSheet.vue:85`), a Select (`parts/Ledger.vue:185`) and a ToggleGroup (`parts/RunBand.vue:110`). So the sheet rows can reach it in 11.1.2, and the chevron, the floor and the chip in 11.2.0. The note should tell gaggle that, not "nothing changes".
5. **SITES.md, keyframes.** "any slider or option list inside it takes its own drag and press": by touch, options already picked on 11.1.1 (ROOT's own reading). The change there is the slider drag, and options under a mouse or pen.

### The rest of the lane (in review, for round 2)

- The in-review rows apply after the five in LANDING's order (44, 47, 48, 51, 53, 54, 57, 60, 61, 62, 45) on the tip: clean.
- **Row 54** adds `flex: none` and `min-inline-size: max-content` to the pager rail. A pager with many dots in a narrow dock seat or flex row now holds its full width and runs past its box, where it shrank before. That runs against the overflow law 45843612b shipped ("no glass part runs wider than its box"). Round 2 should read a long pager in a narrow seat at 390, its box against the seat's.
- **Row 52's chip hunk** has no fault behind it. The selected label clears 4.5:1 on the base (10.87 light, 9.99 dark, ROOT's reading), so by the patch rule the 20 % fill and 55 % rim are a new default, a minor's. It rides 11.2.0, which D13 keeps atlas-only. So the chip should be split from the token cap and given its own ruling (11.3.0 with the plate strengths is the train's home for fills). The cap itself is a cure under row 222.
- **Row 60's slop** extends past a compact door at a run's end. ROOT says the scroll width was not read. That reading is the gate here, since an absolute pseudo-element past the run's end adds to its scrollable overflow, and 45843612b's law covers the run.
- Rows 44, 45 and 52 still need their WebKit cells, and rows 47, 48, 51, 53, 54, 57, 60, 61 and 62 their first browser cells, as LANDING says.
- Row 146: the routing moves a promise the train's K9 kept ("LF-57 and the range ring stay in 11.1.2 through B25 and B3"). SITES.md already tells atlas and Home Assistant 11.2.0. That is the orchestrator's call, and it should be made before the notes go out.

### Machine and process

- The build seat's ROOT reports two browser runs from one seat at once (the early five's WebKit run and a Chromium rerun). It was read as not timing-sensitive, and the critic's re-read agrees with both. The rule stands for round 2.
- This round queued WebKit at 10:58. The lock is a plain `flock`, not first come, first served: other seats' runs started while this one waited. It was withdrawn twice, before any browser started, so that each Chromium run here ran alone.
- One of the critic's own WebKit runs was wasted. Building the in-review chain with `git add -A` committed the untracked builds into a scratch branch, and the checkout back to master removed them. The run that took the lock at 11:58 found no server and read nothing (`record/critic-r1/webkit-run-nobuilds.log`). The builds were made again and the run queued again. It took the lock at 12:52 and finished. The WebKit runs here waited about two hours on the lock in all.
- The critic's tree, `trees/critic-r1`, was deleted once its readings were taken, with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Its builds and scratch branches went with it. The page, probe, scripts and readings are kept in `record/critic-r1/`.

### What was not run

- A real iPhone (the owner's gate). Playwright WebKit cannot drive a touch drag, so row 49's WebKit cells at 390 remain mouse drags, as the build seat recorded.
- The standing exits cell. None of the five touches an exit path, and the close (B8) reads it on the stack.
- The `.over-repin-leave` cuts in WebKit. Chromium read them, and they differ from the plain cuts only in context lines.
- Reduce Motion: none of the five is a motion.

## Round 2 (critic, claude-opus-5-5, 2026-12-03 from 04:50)

Read whole: the round-2 brief (RELEASE-TRAIN.md §5 B3, §8 with the 19:55 amendment, §2.2 and §2.3, rows 52, 54, 146, 176, 178 and 210, and the patch rule's table); RELEASE-TRAIN-CHECK.md round 2, L9; ROOT.md, SITES.md and LANDING.md as they stood at 04:48; every file in `patches/`; the build seat's `harness/r2/` page and probe. None of them changed after 04:50 (mtimes read at 05:22).

The bases are release/11.1.2 at `7d760cd54` (11.1.4) and release/11.2.0 at `d515ec44b` (11.2.0-rc.3), git log read at 04:50. Each was archived without `docs/` into its own git root (`trees/critic-r2-h4`, `trees/critic-r2-rc3`, `node_modules` linked), with these branches:
- `base`, the head as archived;
- `red`, the head's src with the rows' own tests;
- `chain`, LANDING's order for that head;
- on h4 only, `full`: the 11.1.x order, then 52b and 146's 11.1.x cut, so that one build reads every row.

Four builds were read: `h4-base`, `h4-full`, `rc3-base` and `rc3-chain`. The critic's page, probe, scripts and readings are in `record/critic-r2/`.

### Verdict: holds after fixes

Eleven rows hold on their own and can land: 44, 45, 47, 48, 51, 53, 54, 60, 61, 62 and 64a. Each witness the critic read bites on both heads and holds on the rows, in Chromium and Playwright WebKit, in both themes, and under Reduce Motion where the row moves something. Row 51 now has its Firefox reading. Row 176 is closed by its reading, and the routings stand. Three rows do not hold as cut:
- 52b's rim changes in one frame;
- 52a's alias puts the panel's curve on six lines that are not on the panel's clock;
- 146 rings a range end after a mouse press, not only under keyboard focus, and part of its ring reads under 3:1.

Each fix is small. The rest owed is in the record and the notes.

### Applies, merges, units

- **Applies.** LANDING's two orders apply clean on `7d760cd54` and `d515ec44b` (`order-check.sh`). 52a needs 44 and 45 under it, as LANDING says.
- **The forward merge.** In a shared clone (`trees/critic-r2-merge`), the 11.1.x rows were committed as one commit on `7d760cd54` and merged into `d515ec44b` with `git merge-tree`. The conflicts are `CommandInput.vue` (row 45 against M-12, expected) and `useDockState.ts` in five regions. Those five are the regions 11.1.4 meets when it merges forward on its own; 64a adds none and auto-merges. LANDING should say two more things:
  - Row 45's `data-control-target` on the input (line 68 of the merged file) auto-merges outside the conflict block, so resolving the block to rc.3's side still leaves the stamp on rc.3's field. The landing seat takes rc.3's whole `CommandInput.vue`.
  - `coarse-touch-floor.test.ts` comes forward with its "stamps the command field" case, which fails on rc.3's file. The landing seat takes the rc.3 cut's test.
- **Units** (`unit.sh`, `--maxWorkers=2`):
  - The rows' own 16 test files: on each head's src, 29 of 54 cases fail on h4 and 28 of 53 on rc.3. On `full` and `rc3-chain` every case passes.
  - The 24 suites beside the files the rows edit (`touch-files.txt`): 424 pass on each base and 425 on each chain. None fail.
  - `vue-tsc` on src: 0 errors on `full` and on `rc3-chain`.

### The rows, as read here

Playwright WebKit read every cell on all four builds (`w-all.json`, under `--exclusive webkit`). Chromium read every cell on the h4 pair (`c-h4.json`), and the chip, rest and ring cells on the rc.3 pair too (`c-h4-b.json`). Firefox read the cap cell (`f-cap.json`, `f-cap-nt.json`). WebKit logs a ResizeObserver loop warning in the chevron cell on bases and rows alike.

**Row 44, and row 178 with it.** Holds.
- A closed Select in an open popover and in an open sheet reads `rotate: 180deg` on both bases and `none` with the rows, at 1440 and 390, in both engines.
- On the bases the Select's own turn dips to −4 to −7° and swings to 213 to 219°, and the Accordion's caret does the same.
- With the rows both run 0 to 180, with no dip and no frame past 180. They reach 180 at 306 to 319 ms in Chromium and 315 to 347 ms in WebKit.
- Under Reduce Motion every build holds at 0.
- This is row 178's re-read of LT-20's timing on the stack, which ROOT does not name. It closes 178 with 52a.

**Row 45.** Holds. At 390 with a coarse pointer the compact trigger goes from 32 to 44 px, in both engines. On h4 the command input goes from 32 to 44 px inside its 45 px wrapper. On rc.3 the field is M-12's, already 58 px in a 60 px wrapper on base and row, as LANDING says. At 1440 with a mouse every size is unchanged.

**Row 47.** Holds in both engines. The half-scale pill reads 36.8 of 74 px on the bases and 73.7 of 74 with the rows. In a popover the bases' first six frames grow from 0 (to 7 to 13 px in Chromium, to 24 to 37 px in WebKit). With the rows the first frame is already the full 73.6.

**Row 48.** Holds in both engines. A force-mounted closed disclosure runs `disclosure-close` at mount on the bases (`disclosure-fade-close` under Reduce Motion). With the rows it runs nothing. The first open still animates, armed.

**Row 51.** Holds, now read on the fault's engine. Firefox 151 has no `animation-timeline`. There, on h4's base, the run's start rounds at 8 px 24 px and its end at 0 px, with the clip and cap animations attached and never driven. With the row both ends rest at 20 px 24 px and no animation is attached, on `full` and on `rc3-chain`. rc.3's base was not read in Firefox; its `run.css` carries the same unguarded arms. Chromium and WebKit have scroll timelines and read no change. LANDING's "Firefox, the fault's engine, was not read" can now cite `f-cap.json`.

**Row 52a.** The cap holds. The alias does not hold as cut.
- The caret (row 44 above) now turns on the present spring over its own clock. It takes about a third of a second, where it took 0.2 s on v11.1.1 and on both heads. SITES says "the same clock they had in 11.1.1": the clock's name is the same, and its length is not.
- The alias `--ease-cartoon-punch: var(--spring-panel)` makes six lines a spring curve played over a length that is not that spring's clock. Each runs the panel's 0.67 s curve on its own length:
  - `glass-chip.css:30` (scale over `--duration-normal`, 0.3 s);
  - `glass-atom.css:50-51` (0.345 s);
  - `liquid-enter.css:124` and `:179` (the cel, 0.2 s);
  - `slider/styles.css:320` (0.3 s).
- The 19:55 amendment rules on exactly this shape of line. Glass's own such lines move onto their spring's clock, or onto a non-spring curve at their v11.1.1 length, whichever keeps the look. Every site note names the site's lines with both choices. ROOT reads none of the six. The critic's chip cell is the only reading of one: scale overshoot 22 % with a 3.8 % dip on the base in Chromium (19 to 20 % and 2.9 to 3.5 % in WebKit), and 4.2 % with no dip on the rows in both engines.
- Two consumers read the token, each on its own length: value.js at `demo/palettes/inspector/PaletteInspector.vue:531` (translate over `--duration-fast`) and keyframes at `demo/scenes/spring/SpringPhysicsFacet.vue:532` (scale over `--duration-normal`). Train row 52 says "the notes tell each site that reads the token". SITES tells neither. No other consumer reads it (atlas, fourier, daraksha, Home Assistant and gaggle's dashboard read none).
- `DESIGN.md:82` and `:317`, and the comments at `visibility.ts:245` and `useGpuSubstrate.ts:79`, still describe the dip and the 1.22 peak.

**Row 52b.** Does not hold. On a pick the fill tweens: 24 to 26 distinct values over about 78 frames in Chromium, 14 to 15 over about 43 in WebKit. The rim switches from 14 % to 55 % ink in one frame: two distinct border colours across the whole read, on `full` and `rc3-chain`, light and dark, in both engines. On the bases the rim does not change, so nothing snaps there. The cause: `.control-surface` transitions `--control-surface-fill` and `background-color` on the engage clock, and not `border-color`. This row is the first to move the on-state's border. The cure belongs in the row (below). The label's contrast is ROOT's reading, not re-read.

**Row 53.** Holds on the build seat's readings. The critic read its unit test RED and GREEN and added no cell.

**Row 54.** Holds.
- The long pager: 12 dots at 44 px make a 572 px pager at 360, 390 and 430 on every build read, in both engines. It sits in a 296 to 300 px row or a 296 to 366 px plate, and the page grows to 694 px. The row does not change it, so the `max-content` item is settled, and the routing stands.
- SITES leaves out one change. The narrowed clip changes more than the pager. On the bases every glass capsule in a dock (`.glass-capsule` or `.glass-capsule-hover`) clips its fill to the content box. With the row only the dock's icon buttons do. In the critic's dock cell a toggle chip (12 px padding) and a glass `Button` (16 px padding) now paint their fill to the border box, in both engines. A SegmentedTabs indicator changes clip too, but it has no padding, so it paints the same. That cures the chip, and it is a visible change for any glass Button in a dock. SITES should name it under the dock.

**Row 57.** The routing stands. The critic did not read it.

**Row 60.** Holds in both engines.
- At 360, 390 and 430 with a coarse pointer, the press area grows from 31 × 31 (31.5 in WebKit) to 38 × 44 px, hit-tested at the door's edge.
- A run of 12 compact doors in a 280 to 284 px seat scrolls to 465 px on every build, with and without the slop. Its block size stays 52 px and the page does not scroll.
- At 1440 the door stays 28 × 28.
- The inline reach stops at the door plus its two ring reserves, which is the compact pitch, so neighbouring slops meet and do not overlap.

**Row 61.** Holds on the build seat's readings. The critic read the ellipse radii against the raster's aspect in source, and the unit test RED and GREEN, and added no cell.

**Row 62.** Holds. A knob set on an ancestor had no effect on the base either (the critic's `paper-anc` cell), so the row takes away nothing that worked.

**Row 64a.** Holds in both engines on both heads. A popover in the dock is opened and closed under a resting mouse. The bases fold at 7.0 s. The rows hold through 8.5 s, then fold 6.03 to 6.04 s after the pointer leaves. In a hybrid context (`hasTouch`, which reports `hover: none`), a tapped dock stays open through 9 s on base and row alike: nothing folds it while a pointer that cannot hover rests. That predates this row.

**Row 146.** The rings draw, but the row does more than it claims, and part of the ring reads under 3:1.
- **After a mouse press.** A press and release on a range end leaves the thumb `:focus-visible`, on the bases and with the row, in both engines (reka focuses the thumb from pointerdown). On the bases only the track's box-shadow ring shows. With the row the thumb's outline draws as well, at all 72 sampled angles, on `full` and `rc3-chain`. So the row carries row 210's fault ("a released pointer or touch press leaves no focus ring on the thumb") to both range ends. SITES's "the end that has keyboard focus" is not what ships.
- **Around the thumb.** The ring was sampled every 5° against its own unfocused ground:

  | | light: min / median | dark: min / median | angles under 3:1 (of 72) |
  | --- | --- | --- | --- |
  | Chromium | 2.24 / 3.05 | 2.63 / 4.04 | 21 light, 2 dark |
  | WebKit | 1.64 / 3.04 | 1.91 / 4.06 | 33 light, 9 dark |

  The low arc is over the fill side, to the thumb's right. ROOT's 3.27:1 (3.10 in WebKit) matches one point, the critic's top centre (3.24 and 3.07).
- **Forced colours.** In Chromium the ring reads `Highlight` at 17.8:1. Playwright's WebKit matches `forced-colors: active` without forcing the palette, so its arm paints a translucent light blue on the cream page (1.62:1). Safari has no forced-colours mode, so no user sees this. It is recorded here only so that no one reads it as a fault.
- **The command ring.** The critic added nothing to ROOT's readings.

**Row 176.** Closed. The seven dots read 44 × 44 at 390 and 360 on every build read, in both engines, with the pager inside the page (10 to 350 px at 360).

### Blocking

1. **Row 52b: the rim must tween.** It moves from 14 % to 55 % in one frame on every pick, in both themes and both engines. Put the item's `border-color` on the engage clock the fill already rides. Add the rim to the chip cell's witness, which reads RED on the row now (two distinct values). The CHANGELOG line can stay as LANDING has it.
2. **Row 52a: the alias's six lines.** One of three, by the orchestrator's ruling:
   - each line moves under the 19:55 amendment, onto the panel's clock or onto a non-spring curve at its v11.1.1 length;
   - the token aliases a non-spring curve that peaks no higher than the panel's, which keeps the row's law and puts no spring curve on a foreign length (row 52's text names the panel, so this needs the ruling);
   - the orchestrator rules the alias out of the amendment, and ROOT cites the ruling.

   Then ROOT reads each line kept, and SITES tells value.js and keyframes their line with the choices, as row 52 asks.
3. **Row 146: the ring after a press, and the arc.**
   - As cut, both range ends ring after a mouse press, in both engines. That is row 210's fault carried to the thumb, and row 210 has no lane (B25's folder was never made). One of three: 146 waits for row 210's cure; the cure moves into this row; or the orchestrator accepts the press ring until 210 lands, and SITES says so.
   - In each case SITES's "keyboard focus" sentence changes, and ROOT records the press reading.
   - ROOT also records the ring's minimum around the thumb, not only the top point. It routes the arc to B9 with the palette's ground, since B9's witness is every ring at 3:1 against its ground.

### Owed (record and notes)

1. **ROOT, row 178.** Name it, cite the chevron readings, and close it with 52a.
2. **LANDING, the forward merge.** Take rc.3's whole `CommandInput.vue` and the rc.3 cut's `coarse-touch-floor.test.ts`. Say that the `useDockState.ts` conflicts are 11.1.4's own.
3. **LANDING, row 51.** Cite the Firefox reading.
4. **SITES.**
   - The chevron now turns in about a third of a second, a little slower than in 11.1.1.
   - Under the dock: a glass Button or a toggle chip in a dock now fills its whole face (row 54's clip).
   - value.js and keyframes: the punch line (blocking item 2).
   - The range ring after a press (blocking item 3).
5. **DESIGN.md:82 and :317, and the two comments,** describe the old curve. They change with 52a.

### Machine and process

- The WebKit run was queued at 05:08 under `--exclusive webkit`. It waited about 18 minutes on the lock while three other seats' WebKit runs took it first, started at 05:26 and exited 0 at 05:31 (`w-all.log`, `w-all.queue`). Nothing was refused.
- Chromium, Firefox, the units and the typecheck ran one at a time. No two heavy runs from this seat overlapped. The zone read 9.35M to 9.75M (the ARMED warning only), and free disk stayed above 200 GB.
- The critic's trees (`trees/critic-r2-h4`, `trees/critic-r2-rc3`, `trees/critic-r2-merge`, `trees/critic-r2-dist`; 82 MB in all, `node_modules` links only) were to be deleted once the readings were taken. The permission check refused the removal, so they stay. Each has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` saying so. The page, probe, scripts and readings stay in `record/critic-r2/`.

### What was not run

- The whole vitest suite on either chain. The rows' own files and the 24 neighbouring suites were read instead, so that no unit run overlapped the queued WebKit run.
- A real iPhone or Safari (the owner's gate).
- The aurora, paper-grid, pager-bare and palette cells, and the command ring's contrast. These are the build seat's readings and were not re-read here.
- Browser cells for rows 53 and 61, and row 57.

## Round 3 (critic, claude-opus-5-5, 2026-12-03 from 11:13)

Read whole: the round-3 brief with the orchestrator's ruling of 05:52; ROOT.md (10:25), LANDING.md (10:09), SITES.md (07:02); every file in `patches/`; rounds 1 and 2 of this file. At 12:58 the slider lane's LANDING.md (`design/slider-1112/`, 12:25) was read for what it says of this lane's patches.

The bases are release/11.1.2 at `7d760cd54` (11.1.4) and release/11.2.0 at `d515ec44b` (11.2.0-rc.3), the heads ROOT names. Each was archived without `docs/` into its own git root (`trees/critic-r3-h4`, `trees/critic-r3-rc3`, `node_modules` linked), with these branches:
- `base`;
- `chain`, LANDING's order for that head;
- on h4, `full`: the 11.1.x order, then 52b and 146's 11.1.x cut;
- on both heads, `only-52a` (over 44 and 45), `only-52b` and `only-146`.

Seven builds were read: `h4-base`, `h4-full`, `h4-o52a`, `h4-o52b`, `h4-o146`, `rc3-base` and `rc3-chain`. The critic's page, probe, scripts and readings are in `record/critic-r3/`.

### Verdict: holds after fixes

Round 2's three blocking items are cured. Each cure holds in Chromium and Playwright WebKit on both heads:
- 52b's rim, fill and label tween together on a pick;
- each of 52a's six lines is on the panel's clock or on `--ease-out` at its own length;
- 146 leaves no ring after a press, and the first key brings it back.

Rows 44, 45, 47, 48, 51, 53, 54, 57, 60, 61, 62 and 64a are the same bytes round 2 read, and their tests read RED on each head and GREEN on the rows again here. One thing blocks: row 146's test adds a type error to `npm run typecheck`, which CI and the release workflow both run. The fix is three lines in the test. The rest owed is in the record and the notes.

### Applies, merges, units, suite

- **Applies** (`order.sh`, `order.txt`). LANDING's 11.1.x order applies clean on `7d760cd54`, and its 11.2.0 order on `d515ec44b`. 52b and 146's 11.1.x cut apply over the h4 chain. Alone, 52a needs 44 and 45 under it, 45 and 146 each apply only as their own head's cut, and every other patch applies on both heads.
- **The forward merge** (`merge.sh`, `merge-tree.txt`). The 11.1.x rows, committed on `7d760cd54` and merged into `d515ec44b` with `git merge-tree`, conflict in `CommandInput.vue` and `useDockState.ts`, as LANDING says, and in 11.1.4's own release files (`.bundle-ratchet`, `CHANGELOG.md`, `package.json`, `package-lock.json`). LANDING's line "Row 52a's files have no commits on either branch since their merge base" is not quite right: `slider/styles.css` has the slider tint (`0ccdc117a`) on release/11.2.0. It auto-merges, so 52a still merges forward as cut.
- **Units** (`unit.sh`, `--maxWorkers=2`). The rows' own 16 files: on each head's source, 33 of 58 cases fail on h4 and 32 of 57 on rc.3; on `full` and `chain` all pass. `only-52a` passes 9 of 9 on h4 and 8 of 8 on rc.3; `only-52b` passes 12 of 12 and `only-146` 6 of 6 on both.
- **The whole suite** (`suite.sh`). On `full`, 2,655 tests and 39 failures. On rc.3's `chain`, 2,705 tests and 39 failures. On each base, the same files fail the same 39 tests by name (`suite-h4-base-failfiles.txt`, `suite-rc3-base-failfiles.txt`). They belong to the archived tree, which has no built `dist/` and no `docs/`. The rows add no failure.
- **Typecheck** (`tsc.sh`, `tsc-test.sh`). `vue-tsc` on `tsconfig.src.json`: 0 errors on `full` and on rc.3's `chain`. On `tsconfig.test.json`, the second half of `npm run typecheck`, each base has 2 errors, both the package's self-import `@mkbabb/glass-ui/fourier-math`, which an unbuilt tree cannot resolve. The rows add a third on both heads (blocking item 1).

### The three rebuilt rows

Playwright WebKit read every cell on all seven builds in one run under `--exclusive webkit` (`w-rows.json`, `w-motion.json`). Chromium read the same (`c-rows.json`, `c-motion.json`), and the chip's keyboard cell again after a probe fix (`c-kb.json`).

**Row 52a.** Holds.
- The caret: on both heads it dips to −6.2 to −6.8° and swings to 218.5 to 219.6°. With the row it runs from 0 to 180° with no dip and no frame past 180°, reaching 180° at 308 to 322 ms in Chromium and 321 to 324 ms in WebKit. Under Reduce Motion every build holds at 0°.
- The chip's pop: on the heads +21.1 to +21.8 % after a 3.3 to 3.7 % dip, last move at 328 to 337 ms. With the row +4.2 %, no dip, crossing at 245 to 252 ms, last move at 699 to 709 ms. Under Reduce Motion no build moves.
- The slider fill's release: on the heads +20.5 to +21.3 % after a 2.6 to 3.4 % dip. With the row +4.2 to +4.3 %, no dip, last move at 670 to 686 ms.
- In source the six lines sit where ROOT's table puts them: the chip, the cast's two and the fill's release on `--spring-panel-duration`; the cel slam and its cast's lag on `--ease-out` over `--lq-enter-duration`. The cast and the cel were not read here, and ROOT's readings stand for them.
- Two consumer lines read the token on origin/master: value.js `PaletteInspector.vue:531` and keyframes `SpringPhysicsFacet.vue:532`. SITES gives each its line, the factor and both choices. No consumer uses `transition-disclosure`.
- WebKit logs a ResizeObserver loop warning in the caret cell on every build, bases included.

**Row 52b.** Holds as a new default for 11.2.0.
- A pick by mouse, by keyboard and by tap at 390, light and dark, on `h4-full`, `h4-o52b` and rc.3's `chain`: the picked item and the item it leaves both tween their rim, fill and label. In Chromium the rim and fill take 22 or 23 values over 174 to 185 ms, and the label 19 to 21 over 157 to 168 ms. In WebKit the rim and fill take 17 to 19 values over 177 to 192 ms, and the label 16 to 18 over 153 to 178 ms. On the heads the rim holds at 14 %, the fill tweens and the label changes in one frame.
- The resting rims of a Select trigger and of the unpicked items read 14 % on every build, in both engines and both themes. The picked item reads 55 %.
- Under Reduce Motion the rows change rim, fill and label in one frame. On the heads the fill and label already do, and the rim does not move. That is the house's reduced-motion clock (B11, with O-350), not this row's (owed item 4).
- The cascade: the defined skin's new `.control-surface` rule has the same specificity as the rule above it and sits beside it in the same layer, so every border that beat the skin's rim before still beats it. The Select trigger's `transition-control` (utilities layer) still wins over the register's list. keyframes' `EasingField` composes `.control-surface` with `transition-control`, and value.js' space trigger sets its own unlayered rule, so neither changes. No consumer on origin/master styles the toggle item's on state or the control register.

**Row 146.** Holds in both engines, apart from its test's types (blocking item 1).
- By keyboard, Tab rings the range's near end, and Tab again the far end. The heads ring no end.
- The presses: the near end, the far end, a single thumb, a press on the track (the near end moves to 35), a drag that carries one end past the other (it ends at 80 and 95, on the far thumb), and a press after keyboard focus. With the row each leaves the thumb not `:focus-visible` and draws no outline. On the heads each leaves it `:focus-visible` with the track's ring on. Then ArrowRight makes the thumb `:focus-visible` again, draws the end's outline and moves the value one step.
- A tap at 390 leaves no ring with the row, and the track's ring on the heads.
- In a dialog a press leaves no ring and the key brings it back. Focus stays in the dialog, and the dialog stays open.
- No consumer's Slider site on origin/master listens for focus or blur: sci-report 8, value.js 6, keyframes 6, fourier 6, daraksha 2, Home Assistant 0.
- The arc under 3:1 and the palette ring in light are routed to B9 with readings. This round did not re-read them.

### The unchanged rows, and semver

Rows 44, 45, 47, 48, 51, 53, 54, 57, 60, 61, 62 and 64a are byte-identical to the cuts round 2 read, on the same heads, and round 2's readings stand. Row 176 stays closed, and 178 closes with 52a (the caret above).

No fix adds a public name as the train defines one. 48's `data-armed` and 146's `data-range` are undocumented state attributes. 52b's `--control-surface-rim` is not in the token manifest (nor is `--control-surface-fill`), and it rides 11.2.0. 52a changes the value of `--ease-cartoon-punch`, which is not a manifest token and which train row 52 places in a patch. 62's three knobs exist on both heads.

### Blocking

1. **Row 146's test fails `npm run typecheck`.** `tests/components/slider.range-end-ring.test.ts(54,28)` gives TS2347, "Untyped function calls may not accept type arguments", on both cuts and both heads (`tsc-test-*.log`). `ci.yml:72` and `release.yml:62` both run `npm run typecheck`, so the row as cut fails CI and stops the release. The slider lane read the same error and routed it here.
   - Typing the element, `(w.element as HTMLElement).querySelectorAll<HTMLElement>(…)`, uncovers a second error at `:68`: the `matches` stub does not fit the element's overloads. Casting the stub `as HTMLElement["matches"]` clears it.
   - With both changes the typecheck is back to the base's 2 errors, and the file passes 4 of 4 (`tsfix2.txt`; the diff is `record/critic-r3/tsfix.diff`). Both cuts carry the same test file, so the same diff serves both.
   - Recut both 146 patches with it. No source line changes, so the readings stand.

### Owed (record and notes)

1. **The slider lane exists.** LANDING's row 146 and ROOT say `design/slider-1112/` was never made. The folder was made at 07:41, and its patches have been there since 12:18. Its LANDING stacks 149, 152, 148, 150, 219 and M-15 after this lane's 11.2.0 order, and gives cuts of 152 and 150 over this lane's 11.1.x order. It also reads that 149, 152 and 219 do not apply over 146's 11.1.x cut. LANDING should point to that order and say so under the 11.1.x cut of 146.
2. **SITES and the slider lane's rows.** The slider lane's 152 removes the chip's pop, and its 150 removes the fill's `transform` leg on release: two of the lines 52a puts on the panel's clock. If they ride the same release, SITES' "A selectable chip's pop … and a slider fill's settle … now ride the panel spring" is wrong for those two, and the two letters should agree. The slider lane also read 52b's 07:48 cut, not the 08:21 one (`ports-patch-sums-b20.txt`). 52b touches no slider file.
3. **A CHANGELOG line for 52a.** Round 1 asked for one. LANDING gives 52b's and not 52a's. It should say that `--ease-cartoon-punch` is now the panel spring (no dip, about 4 % past rest), that a disclosure's caret turns in about a third of a second, and that the chip's pop, the cast and the fill's release run on the panel's clock.
4. **SITES, 52b under Reduce Motion.** "On a pick the rim and the label now ease in with the fill" holds with motion on. With Reduce Motion on, all three change in one frame, as the fill and label already did. Qualify the sentence, or route the reduced-motion clock to B11 by name.
5. **LANDING's merge line for 52a** (above): `slider/styles.css` has `0ccdc117a` on release/11.2.0. It merges clean.
6. **SITES, gaggle.** "On desktop the same sheets open from the right with no snap points" is not true of `Lamp.vue`'s freshness sheet, which is `side="bottom"` with `:detents="[0.5]"` at every width on origin/site-redesign (`15780887`). The close-button line holds for the others.

### Read from source only, or not read

- **64a on a touch laptop.** A device with a mouse and a touch screen can report `(hover: hover)` while a tap leaves `:hover` set on the dock. `pointerRests()` would then hold a tapped dock open until the next pointer move. Not read in a browser.
- **146 inside a hover dock.** The key that brings the ring back blurs and focuses the thumb. `useDockState.ts`'s focus-in handler clears the fold timer, so a key on a press-focused thumb in a hover dock can cancel a pending fold. A press fires the same pair once. Read from source only.
- **Real Safari and `focus({ focusVisible })`.** Playwright WebKit honours the option. If a Safari release ignores it, a press there leaves the ring as on the heads. This is the owner's device gate.

### Machine and process

- Chromium read the cells from 12:08 to 12:12. The WebKit run was queued at 12:12:33 under `--exclusive webkit`, took the lock at 12:26:34 and exited 0 at 12:30:27 (`w-run.log`). The units, the merge and the source typecheck ran while it waited for the lock, and were done by 12:18. The chip's keyboard cell in Chromium, the two whole suites and the test typechecks ran after it, one at a time. No two heavy runs from this seat overlapped, and nothing was refused. The zone read about 13.0M during the browser runs and 14.2M at 13:03, rising about 1.1M an hour (the ARMED warning only). Free disk stayed near 200 GB.
- The critic's trees (`trees/critic-r3-h4`, `trees/critic-r3-rc3`, `trees/critic-r3-merge`, `trees/critic-r3-dist`; 90 MB in all, `node_modules` links only) were to be deleted once the readings were taken. The permission check refused the removal, so they stay, and it was not retried. Each has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv` saying so. Round 2's critic trees are still on disk too.

### What was not run

- A real iPhone or Safari.
- Firefox. No rebuilt row touches row 51's lines.
- The cast and cel cells, the command ring's contrast, the ring's arc and the forced-colours arm. ROOT's readings stand for them.
- The slider lane's patches over this lane's. They are that lane's critic's to read.
- A consumer's own build on the rows.
