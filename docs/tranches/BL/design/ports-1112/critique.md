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
