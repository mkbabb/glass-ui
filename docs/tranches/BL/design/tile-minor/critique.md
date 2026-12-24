# Critique of the selectable tile

## Round 1

Critic seat, `claude-opus-5-6`, 16:39 to 17:32 on 2026-12-23. Verdict: **holds after fixes**. The form is sound and stays; six fixes block.

Read: LANDING, SITES, CHANGELOG, ROOT, the five row patches, the witness and its page. Built in my own archive of `v11.4.0`, `trees/crit1`: `cure.patch` applies, the five rows give the same tree, and the files match `trees/t`. My page adds four scenes to the lane's. Commands: `critic1/build.sh`, `critic1/edge.mjs <label> <engine>`, `critic1/probe.mjs` (the lane's probe pointed at my builds), `critic1/line.test.ts` (copy it under `tests/` to run). Readings: `critic1/out/`.

### Blocking

1. **A `shape="line"` label never updates.** When a site replaces its options (a language switch, a refetch, a rename), the item keeps the old words. `v-for` with `{{ o.l }}`, the same with a `<span>`, and a render-function parent all read "Yes, No" after the change to "Oui, Non" in vitest. The built page in Chromium does the same, light and dark, and the base reads "Oui, Non". Cause: `LineLabel` in `ToggleGroupItem.vue` is a component rendered with no props and no children, so Vue sees nothing changed and skips it when the item gets a new slot function. Render the label in the item's own render, and add the relabel test.
2. **`shape="line"` doesn't hold bare text that arrives in a fragment.** `<ToggleGroupItem><template v-if>text</template></ToggleGroupItem>`, or a site's wrapper that forwards its slot, gets no span: the item wraps and stands 51px tall on a 40px rung. `LineLabel` looks only at top-level text nodes. Cure it with item 1 and add a cell.
3. **The words on a chosen tile under the pointer fall below 4.5:1.** On a Card in light, the muted second row reads 4.38:1 (Chromium, painted ground). The hover is counted twice: the chosen fill goes from 8% to 12% while the register's own 5% hover wash still paints over it. The witness reads hover only on a tile that isn't chosen, so it misses this, and the CHANGELOG says the muted words hold 4.5:1. Take one of the two steps out and add `hover, chosen` to the witness.
4. **The patch doesn't stack on material-minor, and LANDING's reason for not trying is wrong.** LANDING says no lane ahead had a `cure.patch` at 16:38. material-minor's was written at 16:31, a11y-minor's at 16:27 and defaults-minor's at 16:33. On the three together `ToggleGroup.vue` conflicts (two imports, trivial). material-minor then paints every item with `data-state="on"` through `--control-surface-fill` at 20% ink, and a tile sets only `background-color`, so a chosen tile paints both: a grey 20% under the 8% tone.

   | chosen tile, muted words, Chromium | cure | stacked |
   | --- | --- | --- |
   | light | 5.19 | 4.77 |
   | light, hovered | 4.38 | 3.99 |
   | dark, hovered | 6.69 | 4.05 |
   | dark, reduced transparency | 7.43 | 4.32 |

   The lane's own probe still passes 418 of 418 on that stack, because no check reads the chosen fill. The tile must set the register's fill itself, and the witness must assert the fill, a toned one included. Re-apply on the latest three patches and record their times.
5. **The chosen perimeter jumps when a group turns invalid.** `.toggle-group[data-invalid] …::before { border-width: 2px }` takes the layer from 1px to 2px in one frame, in both motion modes, and the edge beside it turns red in one frame with no transition when Reduce Motion is off. The colour cut is 11.4.0's own; the width is new. The house law is that nothing changes instantly. The probe calls no invalid flip and has no G-5 cell for hover either, though its header says it has. Draw the second pixel without a width change, tween the edge, and add both cells.
6. **value.js's letter breaks the strip it rewrites.** The markup drops `ref="rowEl"`, `class="strip-row"` and `data-specimen`. The strip's scroll-to-chosen looks up `rowEl` and `[data-specimen]` (lines 57 to 65), and `.strip-row` is the layout. It also drops `title`, and leaves the site's `.specimen-cell` and `.specimen-tile[data-state="on"]` rules (lines 242 to 290) matching nothing, without naming them. The letter should also say that an arrow key now applies a curve as it moves.

### Not blocking

- **Dead code.** The `--_transition-reduced` list on the tile's two pseudo-elements is read by nothing: the reduced-motion rule names `.control-surface`, not its pseudo-elements. The layer runs 150 ms there beside the edge's 120. Wire it or delete it.
- **Up can choose a tile nobody can see.** With a family hidden by `v-show`, Up from the first row chose a tile in the hidden family and focus stayed put. `rowNeighbour` counts boxes of no size. Right does the same through the older step, so that half predates this lane. Skip boxes of no size in the new walk.
- `forced colours tell them apart` passes on the difference between two background strings that paint alike. The tile itself is fine: its 2px perimeter paints at 11.3:1 in light and 9.1:1 in dark. Assert that instead.
- `ring whole` reads the left and top sides only. I read all four: whole, 8.1:1 or better.
- The keyframes.js letter says the muted words are "a shade darker". That is true in light only; in dark they are lighter.
- The `line` rule pads and clips whatever sits in the `#indicator` slot too, since it matches every child but an `svg`.

### Confirmed

- The lane's probe on my builds, Chromium: cure 418 of 418; base 158 of 418, against the lane's 160. The two that differ are `words selected in a popover` at 390, a reading that moves with what lies behind the popover.
- Item-level disabled, more contrast, reduced transparency (Chromium) and forced colours: words and edges clear their bars at rest and chosen.
- The same 30 unit tests fail on the base and the cure, by name, from the lane's own files. `vue-tsc` on the source is clean here.
- Semver: one new prop, one type, two tokens, nothing removed or renamed. The two keyboard cures for every group are cures.
- Rulings 1 (the hold is asked for), 2 (`line`, not `pill`), 3 (no bounce), 5, 8 and 9 stand. The line numbers in the keyframes.js letter are right.
- Every document and patch passes the register lint.

### Not read

- **Playwright WebKit, by me.** I queued one short run at about 16:46. At 17:30 two long runs were still ahead of it, so I took it out of the queue. The lane's own WebKit run (418 of 418, and 160 of 418 on the base) is the only WebKit evidence, and it covers none of the six items. Items 1, 2, 4 and 6 don't depend on the engine; items 3 and 5 need WebKit cells in round 2.
- The bytes, which I didn't pack again. The full unit suite: I ran the toggle-group, roving, easing and `tests/styles` files, with 3 failures, two of them on the lane's list and one because my tree had no library build.

My tree `trees/crit1` is deleted and logged; `critic1/` keeps the scripts and readings. To run them again, make the tree as `critic1/build.sh` expects: branch `lane`, tag `v0`, and branch `stack` with material-minor, a11y-minor and defaults-minor under the cure.

## Round 2

Critic seat, `claude-opus-5-6`, 19:08 to 19:47 on 2026-12-23. Verdict: **holds after fixes**. The six blocking findings of round 1 are cured in the code. Three fixes block: two small ones in the code and one in value.js's letter.

Read: LANDING, SITES, CHANGELOG, ROOT, `cure.patch` and the five rows, the witness and its page. Built in my own archive of `v11.4.0`, `trees/crit2`: `cure.patch` applies, the five rows give the same tree, and the patch goes on material-minor (18:50), a11y-minor (18:27) and defaults-minor (18:57) with `--3way` and no conflict of its own. Commands, all in `critic2/`: `build.sh`, `probe.mjs` (the lane's probe pointed at my builds), `edge.mjs <engine>`, `letter.mjs`, `settle.mjs`, and `edge.test.ts` (copy it under `tests/` to run). Readings: `critic2/out/`.

### Blocking

1. **value.js's letter still breaks two of the site's tests, and says only one test is touched.** All at `val-431`:
   - `e2e/smoke/views/gradient.spec.ts:450-451` finds the strip by `getByRole("group", { name: "Easing curve specimens" })`, then a `button` named `steps`. The letter's strip is a `radiogroup` of `radio`s: on a tile group I count 0 for `group` and 0 for `button`, 1 for `radiogroup` and 1 for `radio`.
   - `e2e/smoke/ss8-b22-gradient-specimen.spec.ts:112-131` wants `box-shadow` to compute to `none` on all 27 `.specimen-tile`s, in light and in dark. A tile computes to four clear zero shadows, which paint nothing and aren't `none`.

   `tools/letter.mjs` renders the strip and runs neither test. Name both lines and their replacements. For the second, either the letter says `box-shadow: none` in `.specimen-tile`, or the test reads paint.
2. **A `shape="line"` label goes blank when a fragment made in a render function holds an empty child.** `h(Fragment, null, [null, "Yes"])`, which is what JSX's `<>{icon}{label}</>` gives with no icon, throws in `hold` (`node.type` of null, `lineLabel.ts`). The built page draws an empty button. With no `shape` the same item reads "Yes". Text in such a fragment, `["Yes"]`, gets no span either and wraps to 68px on a 40px rung, though LANDING and the code's comment say text is held at any depth. A fragment's children are raw until Vue mounts them, so `hold` has to take strings, numbers, null and arrays. No site does this today. It blocks because the label disappears and the page shows no error.
3. **The reorder cure misses a list inside a wrapper component, and the CHANGELOG says it is fixed.** The re-sort runs in the group's own `onUpdated`, which doesn't fire when the items are the slot of a component inside the group. With `a, b, c` moved to `b, a, c` inside a wrapper, Right from `b` goes to `c`, on the base and on the cure, in the built page; a `TransitionGroup`, the usual way to animate a reorder, does the same in vitest. Sorting when a key arrives covers every case and replaces the hook. Otherwise the CHANGELOG has to say which lists are covered.

### Not blocking

- slides: the bank is disabled whenever its slide isn't the active one. As tiles, a disabled bank keeps full contrast and turns its edges dashed, where today it fades to half. The letter should say so, since it can show as the slide leaves.
- The invitation is the one site that passes `invalid` to a ToggleGroup (`src/parts/RsvpForm.vue:125`), so it is where the red edge's fade will be seen. The table could name it. `refine` has moved to `4ca0f81` since LANDING's read; its reply form is still one-line options and needs no letter.

### Confirmed

- **The lane's probe on my builds, Chromium:** cure 650 of 650, stack 650 of 650, base 256 of 650, the lane's own numbers.
- **A group with no `shape`:** 56 of 56 shots match the base within 2 levels a channel in Chromium, light and dark: valid and invalid, at rest and hovered, one item disabled, on a Card, on the page and in a Popover, under more contrast, reduced transparency and forced colours. This covers the invalid edge's move to the registered rim.
- **The invalid flip on that group:** it cut in one frame on the base with Reduce Motion off, and fades over 180 ms on the cure. With Reduce Motion on it settles in 124 ms, against 126 on the base.
- **Eight hard tones** (white, black, yellow, green, blue, cyan, magenta, grey): the chosen edge reads 4.62:1 or better in light and 5.98:1 or better in dark.
- **keyframes.js's `data-surface="opaque"`**, which its letter leaves on the tile, changes nothing: the fill, hover and edge read as on a plain tile. The line numbers in that letter are right.
- **Keys:** a vertical set with a disabled tile, and a right-to-left grid, walk as the README says.
- The longer selector in `accessibility.css` changes no winner: the chosen rule already outranked the invalid one there.
- Semver: one prop, one type, two tokens; nothing removed or renamed. No site at the refs read already uses the names.
- `vue-tsc` on the source is clean. The toggle-group, tabs and easing test files pass but for one that reads `docs/`. The documents and the patch pass the register lint.

### Not read

- **Playwright WebKit, by me.** One run was queued from 19:13 to 19:45 and never got the lock, so I took it out. The lane's own readings stand for WebKit: 612 of 614 on the cure, 612 of 612 on the stack, 236 of 612 on the base. The three blocking items don't depend on the engine. My shots of the group with no `shape` are Chromium's alone.
- The bytes, and the whole unit suite.

My tree `trees/crit2` is deleted and logged. To run `critic2/` again, make it as `critic2/build.sh` expects: tag `v0` on the base, branch `lane` with the cure, and branch `stack` with the three lanes ahead under the cure.

## Round 3

Critic seat, `claude-opus-5-6`, 21:18 to 21:46 on 2026-12-23. Verdict: **holds after fixes**. The three blocking findings of round 2 are cured, and I found no fault in the code. One fix blocks, in keyframes.js's letter.

Read: LANDING, SITES, CHANGELOG, ROOT, `cure.patch` and the five rows. Built in my own archive of `v11.4.0`, `trees/crit3`: `cure.patch` applies, the five rows give the same tree, and `src` matches `trees/t`. Stacked on material-minor (20:36), a11y-minor (20:54) and defaults-minor (18:57), the same three files LANDING names; the tile goes on with `--3way` and no conflict of its own. Commands, in `critic3/`: `build.sh`, `probe.mjs <--label --engine>` (the lane's probe pointed at my builds), `edge.test.ts` (copy it under `tests/`), `kf-letter.py <site copy>`, `strip-width.mjs`. Readings: `critic3/out/`.

### Blocking

1. **keyframes.js's letter breaks six of the site's tests and names none.** This is round 2's first finding, in the other letter: value.js's specs were run and keyframes.js's weren't. I wrote the letter into a copy of `kf662` and ran the eight test files that read these two components, on the site's own installed 11.1.0: 89 of 89 pass today, 83 of 89 with the letter. (These tests read the markup and the source, so the glass version doesn't decide them.)

   | test | why it fails |
   | --- | --- |
   | `test/demo/scenes/spring-heatmap-reversibility.test.ts:617`, `:642` | they count four `.preset-cell`; the letter's item drops the class |
   | the same file, `:677` and `:678` | they want the 6% and 8% washes in the `.preset-cell` block the letter deletes |
   | the same file, `:687` | it wants that block's clear outline |
   | `test/demo/scenes/spring-solver-truth.test.ts:102-103` | it wants an item class that starts with `preset-cell` |
   | the same file, `:136-137` | it wants `items-stretch` on the group; the letter's class list drops it |

   Keep `preset-cell` on the item and `items-stretch` on the group. I ran that: four of the six pass again. The other two read rules glass now draws, so the letter has to name lines 677, 678 and 687 and say what replaces them. Then run the site's tests as `tools/site.sh` does for value.js, and record it.

### Not blocking

- **value.js's letter, one more line.** The strip's grid starts at `@container (min-width: 26.5rem)`, which the site worked out as two tracks, a gap and 2px each side. With 4px each side the two tracks no longer fit from 424 to 427px, and they fall to 253 and 143px where today they are equal (`strip-width.mjs`; equal again at 428). Make it `26.75rem` in the same edit as the padding. The letter's check read 300 and 640px only.
- **slides' letter** doesn't say that Left and Right now choose a turn. The bank is vertical, so today they do nothing. The keyframes.js letter says the like of its own tiles.
- CHANGELOG opens with "Nothing here changes a page that doesn't ask for it", and its Fixed list then names three changes to every ToggleGroup. Say "apart from the three fixes below".

### Confirmed

- **The lane's probe on my builds, Chromium:** cure 674 of 674, stack on the latest three patches 674 of 674, base 256 of 674. These are the lane's numbers.
- **Round 2's three findings.** The critics' own tests of rounds 1 and 2 pass: the relabel, the fragment with an empty child, the raw text, the reorder in a TransitionGroup.
- **New edges, all passing** (`edge.test.ts`): a held label hydrates from a server render with no mismatch, for text, a number beside words, a fragment with an icon, and an element; static text survives five redraws and a change of `shape` to `cell`, to none and back; the keys follow a list reordered while its group was kept alive off the page.
- **The value.js letter's tests**: every place at `val-431` that reads the strip's markup is one the letter names or one of the three specs the lane ran. `site-letter.log` shows 21 of 22, the one failure being the `docs/` file.
- The line numbers in the keyframes.js and slides letters are right. slides' tests of the bank read only classes the letter keeps.
- The four commits under "What 11.4.0 had already met" are in the tag. The Slider's `matches(":popover-open")` is in the tag too (`Slider.vue:344`, `:945`, `:1195`, `:1218`, `:1243`), so the jsdom note for the orchestrator stands.
- The toggle-group, tabs, easing and `tests/styles` files: 3 failures, two that read `docs/` and one that wants a library build. The byte figures agree with the ratchet's 3,427,117.
- Semver: one prop, one type, two tokens; nothing removed or renamed. The documents and the patch pass the register lint.

### Not read

- **Playwright WebKit, by me.** I queued one run at 21:22 and it hadn't started by 21:45, so I took it out. The lane's own readings stand: 636 of 636 on the cure, 236 of 636 on the base. Its stack reading of 21:14 predates material-minor's and a11y-minor's latest patches, as LANDING says, so nobody has read the present stack in WebKit. **The landing seat owes that run.**
- keyframes.js's browser specs with the letter, the whole unit suite, the types, and a fresh pack.

My trees `trees/crit3` and `trees/crit3kf` are deleted and logged. To run `critic3/` again, make the first as `critic3/build.sh` expects: tag `v0` on the base, branch `lane` with the cure, and branch `stack` with the three lanes ahead under the cure. The second was `kf662` without `docs/`, its `node_modules` a link to the site's own worktree.
