# Critique: the removed names (12.0.0)

## Round 1

Critic, model claude-opus-5-6. 2026-12-24, 08:14 to 08:21. Read: LANDING, MIGRATION, CHANGELOG, SITES, ROOT, the witness and its pages, the source hunks of all nine rows, and each site at its newest ref. Not read line by line: the test and docs hunks of row 4 and the resolved 11.5.0 patch.

**Verdict: does not hold.** One regression reaches a site, and one letter leads to red tests.

### Blocking

1. **The Configurator's strut breaks fourier's phone and rail layouts, and fourier's letter says there is nothing to change.** `[data-slot="configurator"]::before` (`configurator/styles.css:328`) is a real box in the grid at every shell under 64rem. fourier restyles that same element in both of its narrow forms, at `f62g` and at `origin/master`:
   - *Sheet form, a phone.* `web/src/styles/workspace.css:46-54` sets `grid-template-rows: minmax(0, 1fr)` and seats the stage and the aside in row 1. The strut's `grid-area: 2 / 1` then makes an implicit `auto` row of 18rem, and the detached layout's row gap goes above it (fourier sets `column-gap` only). The stage and the controls pane each lose 288 px and the gap, 300 px with the body rung at 12, to an empty band. `/w`, `/v` and `/equation` share the file.
   - *Rail form.* `VisualizationView.vue:936` and `EquationView.vue:841` set `display: flex; flex-direction: row` on it. The strut becomes the first flex item, no width but followed by `--configurator-detached-gap`, so the stage starts one gap in from its edge and is that much narrower.

   Neither happens on the base, which adds no box. This follows from the CSS; the disk flag kept me from drawing it. Hold the floor without a box in the site's grid (on the stage or its track), and add cells for `layout="detached"` under fourier's two override blocks, in both engines. No cell uses `detached` or a restyled grid today.

2. **atlas's letter misses a line that breaks.** `tests/component/editorial/fold-a1.spec.ts:60` matches `\bhm\b` beside `crown-figure__unit`, or that class with `data-shape="underline"`. After the letter's own change to CrownFigure neither is in the markup. The letter names `:12-15`, `:43-44`, `:54-55` and `:108`. The gate asks for each site line gone or named, tests included. The census pattern `\.hm[^a-z]` cannot see `"hm"` or `\bhm\b`; widen it and read every site again.

3. **The swap atlas's letter gives for four browser-test lines fails while the mark draws.** Changing `.hm` to `.mark-underline` is not like for like: during the draw `TextMark` keeps copies of the run inside itself, each with the host's class (`copyOf`, `copy.className = host.className`).
   - `EssayTitle.browser.spec.ts` reads two frames after mount. Once the draw has begun, `:49`'s text is "cliffcliff", the host's own text at `:48` and `:58` is doubled too, and `:57` counts 2.
   - `DashboardHero.mark.browser.spec.ts:38` counts at 200 ms, and the draw alone is 200 ms after the observer's first callback, so `:39` and `:41` are a race at best.

   The letter needs a selector that leaves the copies out and a wait for `data-ink="rest"`. MIGRATION's row for `.hm` "in a rule or a test" needs the same words. Run the two specs' assertions on the lane's marks page as proof.

### To fix, not blocking

4. **MIGRATION.md's `/api` table.** Its header says a row whose name has left carries the removal. `HandShape` (:2292), `LiquidRevealPreset` (:2305), `MetricRowProps` and `MetricStackProps` (:2315-2316), `UseLiquidRevealOptions` and `UseLiquidRevealReturn` (:2396-2397) still read as live. Add them to the MIGRATION deliverable.
5. **`strokeY` gives no marker, silently, for a path with relative commands or `S`, `Q`, `T`, `A`.** Read by script: `m0,1 l1,-1` and `M0 1 Q .5 0 1 0` return null at every place, and a path that ends at 0.999999 returns null at 1. `travel` drew over any path. No glass path is affected and no site passes `progress`. Say it in the prop's comment, the README and MIGRATION, or warn in development.
6. **No cell runs under reduced motion.** The context is `reducedMotion: "no-preference"` throughout. Add the marks, gregg's bloom and the Button's press under `reduce`; the deleted visual specs held the only press arms for it, though their selector matched no Button.
7. **CHANGELOG announces `useLiquidPress`'s `pressVar: null`**, a new public value the brief does not grant, on a hook the plan takes out of `./motion` in the same release. Drop the line and keep it internal. `HarmonicTerm` on `./fourier-field` is a moved name and is fine.
8. **MIGRATION's press recipe reads `:active`; the old property also followed the Enter key** (`useLiquidPress.ts:286`). Say so there and to value.js, whose comment at `SwatchButton.vue:151` relies on every press.
9. **`--focus-ring-offset` is in no tag up to v11.4.0.** The ring letters should say to make that change with the upgrade, since atlas's letter invites early changes.
10. LANDING gives Home Assistant's `master` as `66d986eca`; the census file read `7fd65a64d`.

### What held

- The nine rows and `cure.patch` rebuild one tree on my own base, the same tree the lane built and tested. `cure-on-paths.patch` goes onto `paths-1200`'s patch of 07:34:12 and gives the lane's own tree.
- Row 9 goes on without row 8, and the library's types are clean there and on the cure.
- The Fourier equivalents: 1, 2, 3, 4, 7, 8, 33 and 64 random points, every truncation, four values of `t`. The worst difference is 1.3e-14, and the chains have the same length whenever `k` is given. With `k` left out on an even count the chain has one repeated point more.
- `strokeY` costs about 36 µs on a 240-point path.
- A search of the cure for every removed name finds only the dock's own lines, comments, the shader's own function and tests that assert absence.
- The lines cited to value.js, keyframes.js, gaggle and Home Assistant are where the letters say.
- Three unit files, 73 cases, pass on the cure (easing, focus-visible, Button).

### What I could not run

The guard refused the demo build at 08:18: disk low, flag set at 08:17:25 with 28 GB free. I did not retry, so **no browser cell was run by me in either engine**. The lane's browser readings are read from its files, not repeated. My own tree added to the shortage: a fetch meant for one branch brought 4.6 GB of history into it. I pruned it at 08:19, and the line is in DELETED.tsv.

`trees/critic` (25 MB, branches `c-base`, `c-cure`, `c-norow8`, `c-onpaths`) stays for the next round.

## Round 2

Critic, model claude-opus-5-6. 2026-12-24, 11:35 to 11:41. Read: LANDING, MIGRATION and its table patch, CHANGELOG, SITES, ROOT, the witness with its pages and raw readings, every `src/` and `demo/` hunk of `cure.patch`, four of the changed test files, and the cited site lines at each newest ref. Not read line by line: the other test hunks and the 11.5.0 patch.

**Verdict: holds after fixes.** The patches hold as far as I could read them without a browser. One instruction, in value.js's letter and in MIGRATION, makes a ring that eases today cut in and out.

### Blocking

1. **The ring's transition advice breaks the ease it is meant to keep.** MIGRATION (Focus rings) says "A transition on `box-shadow` for the ring's sake becomes one on `outline-color`", and value.js's letter applies that at `SpectrumCanvas.vue:317`. That plane has no outline at rest. The new `:focus-visible` rule therefore switches `outline-style` from `none` to `solid` in one frame, and the colour starts from `currentColor`, so the ring appears at once in the text's ink and then changes to the ring's colour. On blur it goes in one frame. Today the shadow eases both ways, and value.js's own comment at `:315` says so. The library avoids this with a clear outline at rest (`.focus-ring` in `utilities/base.css`; `_shared/field/control.css:129` gives the reason), and gaggle's letter already has that form. This follows from the CSS; I could not draw it.

   Give both texts the resting line:

   ```css
   .spectrum-picker {
       outline: var(--focus-ring-width) solid transparent;
       outline-offset: var(--focus-ring-offset);
       transition: outline-color var(--duration-fast) var(--ease-standard);
   }
   .spectrum-picker:focus-visible { outline-color: var(--focus-ring-color); }
   ```

   The `outline: none` at `:320` goes with it. Under forced colours a clear outline is painted, so rest it at `outline-style: none` there, as the library does. Add one cell that reads the ring's colour frame by frame, on focus and on blur, for this line and gaggle's, in both engines.

### To fix, not blocking

2. **gregg's letter leaves out its two HandMark imports**, `Section.vue:3` and `HeroSection.vue:3`. It names `:6` in each, which is the refit helper. The gate asks for each line.
3. **`--configurator-detached-gap: 0` now breaks the single column.** The gap was only read by `gap`, which takes a bare 0. It is now also inside `calc(18rem - …)`, where a bare 0 is invalid, so the whole `grid-template-rows` falls to `none`, and with it the stage's height and the controls' scroll. fourier writes `0px` (`VisualizationView.vue:1347`), which is safe, and no other site sets it. Say "a length with its unit" beside the token, or register it as a length.
4. **`--configurator-stage-row` reads as a knob.** It is new, internal and undocumented, one word away from the token this row removes. Name it `--_configurator-stage-row`, as `--_focus-ring-rest` is.
5. **HandMark's `color` also took a hue, a bare number, for the highlight.** The MIGRATION table sends `color` to `--mark-ink`, where a number is not a colour. One clause covers it: pass a colour of that hue, or set `--mark-band`. No site passes a number.
6. **`witness-cure-paths-webkit.json` is stamped 11:08 with 84 green rows, and 16 of them are from the 07:34 patch.** LANDING says so; the file does not. Stamp each row, since the landing seat will read the file.
7. **`paths-1200` will move again.** Its critic asked for five fixes at 11:17. `cure-on-paths.patch` is for the 10:57:39 file, so carry it again on the next one, and read the 16 WebKit `demo-ring` cells there.

### Round 1's items

- **1, the strut: cured.** Nothing is added to the grid. fourier's boxes equal the base's in all six cells and both engines, and round 1's cure fails those six. I also read a block the witness doesn't copy, `[data-sidebar]` at `VisualizationView.vue:1337-1364`. It is safe: with the aside gone, the sheet form sets its own rows, the rail is a flex row, and the split uses the wide layout, which this lane leaves alone.
- **2, `fold-a1.spec.ts:60`: cured.** I rendered `TextMark` on the server inside the crown's span, and the letter's pattern matches.
- **3, atlas's browser tests: cured.** The copies carry the class and not `data-ink`, so the wait holds until they are gone. The readings show two marks two frames in, then one, in both engines.
- **4 to 10: done.** The table patch goes on both the base and `paths-1200`.

### What held

- On my own tree, `cure.patch` and the nine rows give one tree, `8e7500fa1644`, the same as the lane's. `cure-on-paths.patch` over `paths-1200`'s 10:57:39 file gives `720ec157c7ea`, also the lane's. That file's content is the same as at 10:09:54, as LANDING says.
- `cure-on-1150.patch` still applies at `ef67abfac`, one README commit past the head the lane read.
- Types are clean on the cure, on the cure without row 8, and on `paths-1200` with the cure, tests included on the last.
- `easing.contract.test.ts` passes, 35 of 35.
- The base goes red where the table says: 23 of 82 cells in each engine. The cure's 84 are green in both.
- A search of the cure finds the removed names only in the dock, in comments, in the shader's own function and in tests that assert absence or read the old dock. Nothing under `src/components/dock/` changes.
- Every census ref is still its branch's newest.
- The register lint is clean on every file and on every added line of the patches.

### Not run

The guard refused my wide unit run at 11:37: disk low, flag set at 11:02:27 with 27 GB free. The flag was still set when I finished, so I started no browser. **No browser cell has been run by a critic in either round.** The lane's readings are read from its files. The landing seat should run the whole witness in both engines before it relies on them. What I ran was a typecheck or a single test file at a time, under `--light`, which the disk rule allows.

`trees/critic` stays for the next round, with branches `r2-cure`, `r2-rows`, `r2-norow8` and `r2-onpaths`. Nothing was deleted, and no site or other lane was written to.

## Round 3

Critic, model claude-opus-5-6. 2026-12-24, 13:04 to 13:48. Read: LANDING, MIGRATION and its table patch, CHANGELOG, SITES, ROOT, the witness and its new pages, this round's source change, most of the `src/`, `demo/`, `scripts/` and visual-test hunks of `cure.patch`, and every ring line the letters change at its newest ref. Not read line by line: the hunks of the deleted HandMark tests and of the other unit tests, and the 11.5.0 patch.

**Verdict: holds after fixes.** Nothing blocks. One line of value.js's letter, and the sentence of MIGRATION it comes from, need a correction before they go out. Every browser cell was run by the critic this time, in both engines.

### To fix, not blocking

1. **The inset ring jumps when focus leaves it.** value.js's `.debug-header` (`PointerDebugOverlay.vue:219-220`) is a Glass `CollapsibleTrigger`, which wears `.disclosure-trigger`. That class rests a clear outline 2 px outside the box and eases `outline-color`. The letter sets the inset offset on `:focus-visible` alone, so on blur the offset goes from -2 px to 2 px in the first frame, at full strength, and the ring then fades 4 px further out. The panel has `overflow: hidden`, so on the sides that meet its edge the ring is cut at once. I drew it on the cure, light and dark: Chromium and WebKit both read `2px` and full ink in the first frame after blur.

   Today's shadow has no transition here, so this is not a regression. But LANDING says every other ring line was read again and that the Glass parts among them "already rest clear". This one rests clear in another place. The cure is to give the element the offset at all times, which I also drew, and it fades where it stands in both engines:

   ```css
   .debug-header { outline-offset: calc(-1 * var(--focus-ring-width)); }
   .debug-header:focus-visible {
       outline: var(--focus-ring-width) solid var(--focus-ring-color);
       outline-offset: calc(-1 * var(--focus-ring-width));
   }
   ```

   MIGRATION's sentence on `inset var(--focus-ring-shadow)` needs the same: on a Glass part, or on any ring that eases, the offset goes on the element and not on focus alone.

2. **`cure-on-1150.patch` no longer applies.** `release/11.5.0` moved to `09425567c` at 13:43, after LANDING was written. The one file that refuses is `scripts/data/payload.json`, whose bounds were measured again there. Take that side, less the two removed entries.

3. **LANDING names an old file for `paths-1200`.** Its patch is now the one of 13:04:18, not 10:57:39. `cure-on-paths.patch` goes onto it with no conflict, and I ran the whole gate there (below), so only the record needs the new time.

### Round 2's items

- **1, rings that ease: cured** for value.js's plane, gaggle's spine and Home Assistant's rail. All eight `ring-ease` cells are green on my builds in both engines, the old advice reads as a cut, and both engines do emulate forced colours, so that cell is a real reading.
- **2, 3, 4, 5: done.** gregg's two imports, the gap as a registered length, `--_configurator-stage-row`, and the hue clause.
- **6: done.** Each row of the lane's readings carries its time and tree.
- **7: done here**, on the new `paths-1200` patch, with WebKit's 16 `demo-ring` cells.

### What I ran

I built the pages from my own trees and read them with a copy of the lane's witness.

| Build | Chromium | WebKit |
|---|---|---|
| `cure.patch` on the base | 94 of 94 | 54 of 54 (`ring-ease`, `detached`, `config`, `names`, `press`, `marks`, `metric`, `atlas-tests`, `reduce`) |
| `cure-on-paths.patch` on `paths-1200` of 13:04:18 | 94 of 94 | 94 of 94 |
| the base | 24 of 94 red | 21 of 58 red (names, press, capsule, skip link, config, detached, easing, marks) |

The base goes red on the cells the table names. One of the 24 is `atlas-tests`, whose page the base doesn't have. `metric` and the fourier layouts in `detached` were compared with references I drew from my own base build.

- `cure.patch` and the nine rows rebuild one tree, `2c53574a945d`, which is the lane's. The rows go on without row 8.
- On `paths-1200` of 13:04:18 with the cure: types clean, library and tests; `verify:package` CLEAN; the fixture 43 of 43 removed names in error and 15 of 15 kept ones compiling; 3,600 unit tests pass and 3 fail, the three in `boot-graph.test.ts` that need the demo's build.
- The table patch goes on that tree too.
- A search of that tree finds the removed names only in the old dock, comments, the shader's own function and tests that assert absence.
- Every site ref in `tools/refs.txt` is still its branch's newest.
- The other ring lines are sound: value.js's four remaining rules and keyframes' hosts have no transition that covers the outline, except `.demo-box`, which eases from its own hairline as LANDING says.
- The register lint is clean on the record and on every added line of the patches.

### Not run

`cure-on-1150.patch` was not built. The unit suite was not run on the lane's own base, only over `paths-1200`. The rest of WebKit's cells were not repeated on the base and on `cure.patch` alone; they are green on `paths-1200`.

### Left on disk

`trees/critic` (38 MB), with branches `r3-cure`, `r3-rows`, `r3-norow8`, `r3-pbase` and `r3-onpaths`. `trees/crun` (under 2 MB) holds my copy of the witness, the blur probe (`tools/crit.mjs`, `tools/harness/common/pages/crit.vue`) and its readings. The built pages and the library build were deleted, with their lines in `DELETED.tsv`. No server or browser was left running, and no site or other lane was written to.
