# What a site imports: landing record, round 4

- Seat: build, round 4, `claude-opus-5-6` (from its own system identity), 2026-12-24 from 13:17, and again from 2026-12-28 22:52 after its session ended and the Mac rebooted. The package built again after the reboot is the same, file for file (`dist/`, 261 files), so the readings of 12-24 from 13:23 on hold for it.
- Base: the tag `v11.4.0` (`380ec2b57`), `docs/` left out, with upkeep-minor's `cure.patch` (sha256 `46c6ce4221af…`, written 12-24 03:40:52) on it. That patch holds one `docs/` file, so it applies to the archive with `--exclude='docs/*'`. 11.4.1 and 11.5.0 are on their release branches and neither was tagged when the round closed. This lane is first in 12.0.0's merge order, so nothing of the major stands under it.
- `cure.patch` (sha256 `7f03c13e1504…`, written 12-29 00:22:32 with its rows; `rows/docs-canon.patch` 00:18:58) is the whole change. The six patches in `rows/`, applied in order, give the same tree (`tools/rows.py` refuses to write them otherwise). `2-peers` takes away an import that `5-part-sheets` stops needing, so the rows build together and not one at a time.
- `rows/docs-canon.patch` is apart, because the base leaves `docs/` out. It applies to `v11.4.0` and corrects three pages of `docs/canon/`.
- Nothing under `src/components/dock/` is edited.

## What round 4 cured

One cause, cured in the cascade. A part's sheet loads with its script, after a site's own CSS, so on equal weight glass's rule won where the site's used to.

1. **Every rule of a part, and every component class of the foundation, is in `@layer components.glass`.** The foundation and each part's sheet open with `@layer theme, base, components.glass, utilities, reduced-motion, print;`. A site's rule in `@layer components` or in no layer wins at any weight, in any order. The source says so itself in every file but the dock's.
2. **The Slider's sheet joins it.** It was the one part sheet outside every layer. Its track and thumb rules name `.glass-slider` too, because `track-well` (one class) and the forced-colours edge for an invalid control (one attribute) set the same properties in the same layer. Its header, the groove's and the README's "one named exception" say what is now true, and the gate's exception list is gone.
3. **The Configurator's two `:root` tokens are the foundation's** (`tokens/sizing-config.css`, beside its others).
4. **The dock's files are untouched, and its sheet is settled in the build.** `settled` in `vite.part-sheets.ts` writes the dock's `@layer components` as `components.glass` and its `:root` tokens as `:where(:root)`, which a site's `:root` beats in either order. So the row for a dock token is green now and MIGRATION needs no line for it. The four tokens are listed under "Left for the landing".
5. **An invalid Select keeps its red edge while it has focus.** A guarded rule weighs two classes and one element, over a site's class for one other state. A site's class for the same state replaces glass's, which `cn` does by dropping the first of two. `cn` knew border colours by palette number only, so `aria-invalid:border-border` did not replace `aria-invalid:border-(--destructive)`; it takes a colour by any name now, as it does for `text-` and `bg-`.
6. **sci-report's slider is thin again.** On `/school-grades/embed/growth-weight` the track is 4px on both branches, and the page matches the base element by element (`site-parity-chromium-sci-o95`, `-sci-grades`, and the WebKit pair of each). The page is in `site-parity.mjs`. `sliders.mjs` compares every Slider the sites draw, at rest: 122 on 31 pages of six sites, 27 pages the same. The other four are the two changes below and speedtest's disclosure (ruling 9).

**What a site sees move.** A rule of the site's that lost to a heavier one of the Slider's wins now. `contend.cjs` puts every rule of the 19 copies beside the published sheets (`readings/contend.txt`). In `@layer components` the sites write 123 declarations and none of them meets a heavier rule of glass's. On a Slider's parts, in no layer, three sites are reached, and each letter says so:

- **sci-report**: its own focus ring now shows on a slider with two thumbs. No slider of its is ever invalid, so the red edge it would hide has nowhere to show.
- **Home Assistant**: `[data-tracking] .slider-range { transition: none }` takes hold under a finger, as its comment asks. With motion reduced its `.hp * { transition: none }` reaches the fill, whose colour took 0.1 s. That is every difference in 32 of 48 pages with motion off; with motion on, 48 of 48 are the same.
- **value.js**, on a touch screen: its needle is drawn in the thumb's `::after`, where glass keeps the touch target, so the two mix. On the base the needle stood 10px off the middle at the lowest value and 32px off at the highest, and the target was 1 by 8px. With no change it is 0 and 22px off. With the letter's one word, `::before`, it stays in the middle and the target is 42 by 42 (`needle.mjs`, read on `value`, which is built with that line; `val-431` is built without it, to compare).

The four rows of the critic's script are in `own-classes.mjs`, with six more: 36 of 36 in Chromium and in WebKit 2287. On round 3's package eight of the ten new rows fail (`readings/own-classes-chromium-states,sheet-round3.json`).

## What round 3 cured

The critic's five, in its order.

1. **The drag classes are the foundation's.** `.glass-drag-grabbable` and `.glass-drag-lift` moved from the tabs' sheet to `src/styles/utilities/drag.css`; the tabs keep the two rules that are only theirs. The dock's own files are untouched, and its comment in `controls.css` (69) still names the old file. The critic's closure read is a test now (`tests/styles/part-sheets.test.ts`, "leaves no class a script wears in a sheet its entry doesn't load"). On round 2's package it names the same three (`readings/closure-round2.txt`). The witness missed it twice over: it drew every part on one page, and it never drew a handle. `parts.mjs --alone 1` builds a page for each entry with only that entry in it, 40 of them, and draws the handle and the dock's switcher. On round 2's package it shows the list and the dock without their cursor and their `touch-action` (`readings/states-alone-round2.txt`); on this one both match the base.
2. **Atlas's letter has the test's line**, and two more its unit run showed. `styles-contract.spec.ts` (172) takes `zoom-in` and `zoom-out`; `rc1-sheet-exit.spec.ts` needs its path (19) and also its pattern (21), because the published sheet drops an attribute's quotes. With them 3,980 of 3,982 pass, and the two that fail read the version pin. sci-report had the same trap in `u-b8-demand-highlight-band.spec.ts` (20), a space after a colon; its letter has it, and MIGRATION says that a test which matches a sheet's text allows for the compiled form.
3. **An invalid or a disabled control keeps showing it.** Those utilities sit in `@layer utilities` now, at the weight of one class and one element: over a class a site writes with no variant, under one it writes for the state, whichever sheet loads first (`guarded` in `vite.utility-emit.ts`). Nine rows joined `own-classes.mjs`; six of them fail on round 2's package. The other states (a ToastAction's hover ground) stay under a site's class, and MIGRATION says so with the line to write.
4. **Motion on.** Every comparison up to round 2 ran with `reducedMotion: "reduce"`, and this record didn't say so. `--motion no-preference` draws with motion on and compares the `animation-*` values too. Readings below. No transition or animation of glass's differs.
5. **Home Assistant, sci-report and atlas are drawn.** `witness/ha-kit.mjs` builds the house's own dashboard from the registry in its tests, on both packages, and reads through the shadow roots. sci-report's two branches are in `site-parity.mjs`, and atlas is drawn there, through them. Both sites' sheets are read too: `site-css.mjs` looked in the wrong folder for sci-report and didn't know that Home Assistant keeps its sheet in its script.

Of the smaller points: the Table's comment is corrected, MIGRATION names the five classes that need their part's sheet, its table of bridged names has the shadows, blurs, spacings and `--ease-out-expo`, and Home Assistant's `@source` count is 80 in both places.

## What round 2 cured

1. **Pair rules are gone.** The parts' class strings needed them, so the strings changed and `utilitySheet` writes one class a rule, all in `utilities.glass`. A weight or a leading now wins over `text-small`, `text-caption` and `text-micro` by a variable they read, as Tailwind's own sizes do; the Chip names its face beside the sizes that have none; TableHead's alignment moved to the Table's sheet; the Select, the Alert, the easing curve, the toast's action, the menu's rows and a table's checkbox cells hold no two utilities for one property. `contention()` in `vite.utility-emit.ts` fails the build on a string that does. `witness/own-classes.mjs` holds the critic's four rows and nine more, 13 of 13 in Chromium and WebKit 2287, and fails eight of its 17 on round 1's package (`readings/own-classes-round1.txt`).
2. **A site's `@theme` value reaches the parts.** The foundation names each theme value the parts read in a rule that matches nothing, so the site's own Tailwind declares it. Four rows of the same witness: `--font-weight-medium`, `--text-base`, `--font-sans` and `--radius-badge`. The last was worse than the critic's three: a site that set one of glass's `static` radii and didn't use it left the part with no radius at all. The names glass bridges to its tokens can't come this way (ruling 5), and MIGRATION gives the token for each.
3. **Plain Node.** MIGRATION names the nineteen entries and the loader, and `witness/plain-node.mjs` runs both: exactly those nineteen stop, and none does with the loader. Ruling 1 names O-118 (2), which it overrides, and the cost.
4. **Home Assistant.** The letter has every line of the four files the critic found, `sheet_sources.test.ts` beside them, and the two moved files are in MIGRATION's table. With the letter in the copy 1,798 of 1,805 unit tests pass; the seven that fail are among the 13 that fail on the base with the site's own lines (`readings/ha-unit.txt`). `tools/moved-paths.mjs` checks that each of the 74 sheets that moved has a row that leads to a file.
5. **The letters' numbers are read by script.** `tools/letters.mjs` reads every number in SITES.md at every ref of its letter, with the words quoted beside it, and checks that each line a copy was built with is in its letter. It found the invitation's two and gaggle's, and passes now.

**A sixth, which neither round had seen: thirty of the parts' utilities were in no sheet.** Round 1 read class names with a pattern that knew no class opening with `[`, `*` or holding `>`: a table's row rules (`[&_tr]:border-b`), the Alert's glyph column, the tones' glyph colour, the badge's glyph size. The demo couldn't show it, being built from source, and no site page in the comparison draws one. Tailwind now settles which words are classes. `tests/styles/utility-layer.test.ts` compares the published sheets with Tailwind's own scan of the scripts, and `witness/parts.mjs` draws forty of the published parts on both packages: 112 elements of 428 differed on round 1's package, and now 16 do, none of them visible (below).

## The rows

| patch | what changed | what the base already had |
| --- | --- | --- |
| `1-sidebar` | `./sidebar` leaves the package; its source and tests are the demo's (`demo/stories/navigation/sidebar/`) | |
| `2-peers` | `tw-animate-css` out; `@vueuse/core` required; `vue` `^3.5.25`; `typescript` optional, `>=6.0` | `@mkbabb/keyframes.js` `^6.6.1`, from 11.4.0 |
| `3-git-install` | the `prepare` script is gone. CI, the release workflow and `release.sh` each build by name and don't rely on it | |
| `4-fonts` | `styles/fonts` points at the files with `font-display: swap`; four stand-in families; the demo preloads the Latin face; `scripts/fonts/calibrate-fallback.mjs` solves the scales | `./fonts/*` and `styles/font-files`, from 11.x |
| `5-part-sheets` | `./styles` is the foundation. A part has one sheet, `dist/styles/<part>.css`, with its utilities compiled in, imported by its script and exported by name. `./styles.css` and `component-styles.css` are gone. `scripts/lib/part-sheets.mjs` is the table; `vite.part-sheets.ts` writes the sheets. The load gate is keyed by the new entries | each script importing its own sheet, from 11.0.0 (`0f8d6b222`) |
| `6-docs` | README, DESIGN and MIGRATION's `## 12.0.0` | |

## The gate

| what it asks | reading |
| --- | --- |
| every export resolves | `npm run verify:package` CLEAN: 262 claims, 475 declarations, 136 stylesheets |
| each site's build at its newest ref, its lines changed | 19 of 19 builds pass, on 13 sites (`readings/sites/`), built again on this round's package on 12-28. No built sheet names glass-ui, points at a file that isn't there, or holds an uncompiled at-rule, Home Assistant's and sci-report's among them. Atlas ships Tailwind source, so its own four do, as before |
| W-A.5's gate on each entry | 125 entries inside their bounds (`readings/payload-pair.json`). Round 2 moved two bounds up a step, `./badge` and `./styles/alert`, for the utilities they had been missing |
| the index sheet | `./styles` 54,546 to 30,465 B gzipped |
| a page with one Button | 57,167 to 32,759 B of CSS gzipped, 9 under W-G.7's 32,768; no music-staff, deck or carousel rule (`readings/one-button.json`) |
| gregg's first style pass | 8.71 to 7.46 ms at 4x throttle, median of 9 loads each, and 7.73 to 7.20 in round 1's run. Sheets' parse 9.95 to 9.02 ms. See ruling 12 |
| a moved source file | two files moved in a scratch commit: no script and no stylesheet under `dist/` changes. The base changed three of them (`readings/moved.txt`, `moved-base.txt`). See ruling 8 |
| Home Assistant's sheet | 44 imports: 16 keep their path, 28 have a row. 43 after, all present; its own route check passes both ways (`readings/ha-sheets.json`), and 1,799 of its 1,805 unit tests pass (`readings/ha-unit.txt`, which says what the six are) |
| the faces | by URL, `swap`, fetched once with a preload: ten of ten rows measured in Chromium and in WebKit 2287. Four more ask about Segoe UI and Roboto, which this machine doesn't have: absent, not passed (`readings/fonts-cure-*.json`) |
| the peers | parkway with TypeScript 5: npm stops with ERESOLVE. With 6.0.3 every site installs |
| red on the base | `readings/red.txt`: Home Assistant's new lines on the base, value.js's and fourier's own lines on the cure, and a part's sheet asked of the base all fail (read in round 1; nothing it crosses has changed) |
| types | `npm run typecheck`, 0 errors |
| unit | 3,682 pass, 1 fails: `boot-graph`'s byte ceiling, which the base fails too (below) |
| browser tests | `npm run test:browser`, 542 of 545 with the machine busy. The three (two in `run-press`, one in `dialog-leave`) missed their moment, and both files passed whole in two more runs |

## The same page before and after

"Motion off" is a browser set to reduce motion, "motion on" one with no preference.

| what is drawn | engine | motion | the same | reading |
| --- | --- | --- | --- | --- |
| the parts, all on one page, and four that open | Chromium | off and on | 9 of 15 pages; what differs is under the table | `parts-cure-chromium`, `parts-cure-motion-chromium` |
| the same | WebKit 2287 | on | 8 of 15, the same list | `parts-cure-motion-webkit` |
| each entry on a page of its own, 40 in three settings | Chromium and WebKit | on | 94 and 89 of 120; what differs is under the table | `alone-cure-motion-chromium`, `alone-cure-motion-webkit-{light,phone-dark,forced}` |
| the demo, 80 pages in five settings | Chromium | off | 388 of 400 | `demo-parity-chromium` |
| the demo, 80 pages, light and phone dark | Chromium | on | 75 and 73 of 80 | `demo-parity-light-motion-chromium`, `demo-parity-phone-motion-chromium` |
| the demo, 15 pages in two settings | WebKit | off | 29 of 30 | `demo-parity-webkit` |
| the demo with every sheet in the reverse order | Chromium, WebKit | off | 387 of 400, 30 of 30; the base holds 0 of 80 | `shuffle-*` |
| Home Assistant's dashboard, 24 pages in two settings | Chromium | off and on | 16 of 48 and 48 of 48; motion off is its own `.hp *` rule, above | `ha-kit-chromium`, `ha-kit-motion-chromium` |
| sci-report's two branches, eight pages in two settings | Chromium | off | all, but for `0% 0%` below | `site-parity-chromium-sci-o95`, `site-parity-chromium-sci-grades` |
| every Slider the sites draw, 31 pages | Chromium | off | 27, the rest above | `sliders-cure7-chromium` |
| every Slider the sites draw, 25 pages of five sites | WebKit | off | 23, value.js's two above | `sliders-cure7-webkit-…` |
| sci-report's slider page and front page, both branches | WebKit | off | all, but for `0% 0%` | `site-parity-webkit-sci-o95`, `-sci-grades` |
| eleven more sites, up to five pages | Chromium | off | 30 of 36, and 33 with the brand face in | `site-parity-chromium-daraksha_…`, `-daraksha_keyframes-kf662` |

- **The parts.** A cursor on disabled rows and Chips, which take no pointer; `background-position: 0% 0%` for `0px 0px` with no picture to place; and a NumberField's face, which on the base was the text face or the mono one by which part's script came first, and now is always the mono one its sheet asks for. WebKit adds a Metric's label 0.7px wider, in the stand-in face, and a toned toast's ground under forced colours, which no WebKit browser ships. On a Select's own page WebKit reads the list's holder at `z-index` 130 where the base left `auto`: the list's script copies the number from the sheet, and the sheet is there in time now. With motion on, two hidden spans at phone width once stood 4 and 8px apart.
- **The demo, motion off.** A disabled Chip's cursor (5), a notice caught arriving on `/substrates` (2), the forced-colours cure (1), and four pages of the Dialog and the tabs read while the machine was at load 200: those pages match in a second run (`demo-parity-again-chromium`). Reversed: the endless list growing (5), the landing's centring (4), that notice (4). WebKit's one is `/dock/chrome`, where the base's `optional` face stayed out and the words are wider in the brand face. It matched in a second run (`demo-parity-chrome-webkit`).
- **The demo, motion on.** The Chip's cursor (2) and ten pages caught in the middle of a move: the Dialog's arrival, a progress bar, the springs' discs, a drawn mark, that notice. Each is a position or an opacity. No list of transitions, no duration, curve or animation differs.
- **Home Assistant.** Two cards a page, up to 1,750 elements, with the first menus open: home, climate, the schedule and sixteen rooms are full. Security, plants, presence, settings and other need the engine's own data and draw little more than a frame. One declaration added to the Button's rule in a copy of the build turns every page read red, so the read reaches the shadow roots. WebKit was not run there.
- **sci-report and atlas.** Read on the second load (`--warm 1`). On a first load the base's face, `optional`, often stays out, and every width follows the stand-in; that is the change 12.0.0 makes on purpose. On `/demand` and `/svf` a few elements of one branch were caught arriving or landed on one of two places a drawn mark takes from load to load; four more loads of each build give the base's values. Atlas has no pages of its own, so what sci-report doesn't draw of it wasn't seen.
- **The eleven.** value.js's needle on a phone is above. slides' own `.card` loses a fade it took from glass by accident (2, in its letter). daraksha's and keyframes.js's faces arrived late and match on the second load. gregg's page loads its lists as it goes; settled for nine seconds it differs only in `0% 0%` for `0px 0px`.
- Every comparison gives the two builds one font stack, since the stand-ins changed on purpose. The demo's and the parts' also give both a disclosure's own leading (ruling 9).

## Rulings

1. **A part's script imports its sheet, which overrides O-118 (2).** That ruling (2026-11-02, kept by W-G.7 section 11) says no script of glass's imports a stylesheet, so plain Node and a server render need no CSS loader, and it has the site write one import for each part it draws. 11.0.0 broke it first (`0f8d6b222`), and `styles` still held fourteen sheets. Moving those the same way asks nothing of a site that draws its parts from scripts, where the ruling's form asks each site for a line a part and paints a part bare when one is missed. The cost: nineteen more entries stop in plain Node with `ERR_UNKNOWN_FILE_EXTENSION` (35 script entries loaded there on the base and 15 do now; the other one is `./sidebar`). MIGRATION names all nineteen and gives the loader, and `witness/plain-node.mjs` holds the list to the package. **The owner's ruling is his to restore**: the exports are there already, so going back means dropping one step of `vite.part-sheets.ts` and giving each letter its import lines.
2. **A sheet holds only its own rules**, so nothing loads twice. A hand-built sheet lists each part it draws. Home Assistant's route check finds what is missing.
3. **Order can't matter, among glass's sheets or against a site's.** Among glass's own: foundation rules that a part overrides weigh nothing, and a part that wears a foundation class weighs more where they contend. The reversed-sheets run is the proof, with `ties.mjs`, which finds no two rules of one weight in two sheets that set one property of one element (`readings/ties-r4.json`). The reversed run holds no site sheet. Against a site's: glass's rules are in `components.glass`, under the site's `components` and its unlayered rules, and the `sheet` page of `own-classes.mjs` is the proof. `!important` runs the other way: glass's now beats a site's in `components` too.
4. **Utilities sit in `@layer utilities.glass`**, so a class a site passes wins, and nothing of glass's reaches a site's own markup. The one exception is a rule for a disabled or an invalid control, a layer up and weighing one class and one element. It asks one thing of glass: no class string may hold two utilities that set one property at once, because a site that compiles the first would lift it over the second. The build stops on a string that does.
5. **A theme value is written with its default as the fallback, and the foundation names it**, so the site's Tailwind declares the site's own value. The names glass bridges to its tokens are left out, except the faces: `--color-primary` declared on `:root` would hold the page's scheme inside a dark region. MIGRATION gives the token to set for each.
6. **Each sheet's export has a `types` line.** TypeScript 6 refuses `import "@mkbabb/glass-ui/styles/fonts"` in a script when it finds no declaration. All of them point at one empty file.
7. **Three more sheets left the foundation** to meet the one-Button bound: the Chip's recipe, the menu's rows and Progress's liquid fill. Each had one wearer.
8. **The declarations mirror `src`**, so a moved module's `.d.ts` moves with it, and so does its barrel's. The row allows the moved module's map; `dist` has no maps, and these stand in their place. No export points at one.
9. **A disclosure's leading is 1.4 everywhere.** It read a theme value the demo never emitted and gregg and fourier did. It reads the token now.
10. **TypeScript's peer stops an install.** The spec says a site that doesn't type-check is unaffected. That is so only where TypeScript isn't installed. Atlas, sci-report, gaggle, gregg, slides and parkway are on 5.x and raise it. All of them build and type-check on 6.0.3; sci-report and slides also drop `baseUrl`.
11. **The stand-ins are solved at the size they are read**, 16px for text and 48px for a heading, because SF narrows as it grows. The spec's own figures for the old ones (9 to 17% off) measured Times: under `optional` the brand face had not loaded. Against the brand face they were 1.3% wide on text and 3.9% narrow on headings. Segoe UI and Roboto carry Capsize's figures and are unmeasured, since this machine has neither.
12. **gregg's 27 ms isn't in the sheet.** Its index sheet lost 30% gzipped and the pass moved 0.5 to 1.3 ms on this machine. The 27 ms was read elsewhere and I could not reproduce it.
13. **A dock's trigger entry now carries the dock's sheet**, 5,635 to 16,935 B. A page with a dock trigger has a dock. Splitting that sheet means editing the dock.

## Small cures that came with it

- A dock's dropdown trigger keeps its corner under the keyboard's focus.
- In forced colours a selected DataTable card draws its edge in the highlight colour.

## Left for the landing

- **`tests/gates/boot-graph.test.ts`**: the demo's eager graph is 570,057 B against a ceiling of 564,224. The base is at 566,033, so 4,024 are this lane's, from the scripts' sheet imports. Rebind it once, after the last lane.
- Five public class names now need their part's sheet when a site wears them by hand: `table-container`, `card-scroll-host`, `dark-mode-toggle-button`, `glass-chip` and `glass-liquid-fill`. daraksha wears the second and gaggle the third, and their letters say so.
- **Lanes cut before 12-28 meet this patch in one word.** Round 4 turned `@layer components {` into `@layer components.glass {` in every file of glass's but the dock's, so a patch cut on an earlier one stops at that line. Run `sed -E 's/^([-+ ].*)@layer components( *\{)/\1@layer components.glass\2/'` over the lane's patch, then `git apply --3way`. By that road names-1200 keeps one conflict (`configurator/styles.css`, whose two `:root` tokens moved to `tokens/sizing-config.css`), scroll-1200 the one it had in `styles/index.css`, corners-1200 the two it had; overlay-1200 applies clean without it. Each was tried with `--cached` on this tree and not built. A rule such a lane adds needs the same word.
- **The line a later lane follows when it adds a rule to a part's sheet: write it in `@layer components.glass`, never in bare `components` or in no layer, and put a `:root` token in `src/styles/tokens/`.** `tests/styles/part-sheets.test.ts` fails on the first two.
- **For dock-names-1200, four tokens a site may set stand on `:root` in no layer, in `src/components/dock/styles/density.css`:** `--dock-content-safe-inset` (43), `--dock-morph-max-stretch` (84), `--dock-search-shrink-start` (97) and `--dock-search-shrink-end` (98). They belong in the foundation, and the dock's `@layer components` blocks become `components.glass`. Then `settled` in `vite.part-sheets.ts` does nothing and goes.
- **The one-Button page is 9 B under its bound.** A later lane that adds to the foundation or the Button will meet it.
- `src/components/dock/styles/controls.css` (69) names `tabs/styles/drag.css` in a comment. The rule is in `src/styles/utilities/drag.css`; the dock group can correct it.
- Later lanes that add a stylesheet to a part add its line to `scripts/lib/part-sheets.mjs`. `tests/styles/part-sheets.test.ts` fails on one that is missed.
- **A class string that holds two utilities for one property stops the build**, and the message names both. The names, overlay and scroll lanes may meet it when they re-apply: write the two so they never hold together (`not-disabled:`, `data-[x=…]:`), or put the rule in the part's sheet.
- **O-118 (2)** is overridden here (ruling 1). It is the owner's, so he should hear of it with question 8.
- upkeep-minor's third critic asked for one more condition in `useHydrating.ts`. It isn't in the base and isn't taken here.

## Bytes

Gzipped, base to cure. An entry's figure is what loads with it: script and sheet.

| entry | base | cure | of it, sheet |
| --- | --- | --- | --- |
| `.` | 112,523 | 125,690 | 8,074 to 22,602 |
| `./carousel` | 19,322 | 21,451 | 2,474 to 4,883 |
| `./motion-core` | 20,334 | 19,916 | 0 to 0 |
| `./sidebar` | 4,013 | none | 0 to none |
| `./infinite-scroll` | 1,481 | 2,406 | 0 to 991 |
| `./dock-trigger` | 5,635 | 17,006 | 0 to 11,422 |
| `./alert` | 3,644 | 4,630 | 0 to 970 |
| `./aurora` | 24,924 | 24,596 | 547 to 645 |
| `./badge` | 3,528 | 4,172 | 0 to 656 |
| `./blob` | 52,965 | 52,539 | 573 to 657 |
| `./button` | 8,795 | 11,129 | 0 to 2,440 |
| `./card` | 4,869 | 6,571 | 0 to 1,724 |
| `./chip` | 4,880 | 6,647 | 0 to 1,802 |
| `./command` | 26,479 | 28,610 | 1,200 to 3,663 |
| `./configurator` | 17,621 | 18,955 | 2,671 to 4,210 |
| `./dark-mode-toggle` | 8,930 | 9,613 | 0 to 803 |
| `./data-table` | 16,599 | 17,377 | 1,793 to 2,531 |
| `./dialog` | 16,608 | 18,117 | 0 to 1,795 |
| `./dock` | 49,273 | 58,470 | 0 to 9,765 |
| `./dot-ring` | 492 | 1,163 | 0 to 716 |
| `./easing` | 46,179 | 55,789 | 0 to 10,120 |
| `./fourier-field` | 27,328 | 26,972 | 250 to 304 |
| `./labeled-field` | 22,637 | 25,721 | 1,722 to 5,089 |
| `./menu` | 13,756 | 15,129 | 0 to 1,524 |
| `./number-field` | 11,326 | 13,368 | 1,362 to 3,531 |
| `./progress` | 2,283 | 2,586 | 637 to 1,020 |
| `./scroll-progress-rim` | 2,011 | 2,785 | 0 to 842 |
| `./select` | 12,200 | 14,976 | 0 to 2,932 |
| `./sheet` | 21,892 | 25,254 | 0 to 3,640 |
| `./slider` | 15,470 | 18,882 | 0 to 3,635 |
| `./tabs` | 24,144 | 28,209 | 0 to 4,390 |
| `./text-mark` | 2,745 | 3,054 | 568 to 930 |
| `./toast` | 5,931 | 7,411 | 0 to 1,544 |
| `./styles` | 54,546 | 30,465 | 54,546 to 30,465 |
| `./styles/fonts` | 100,386 | 371 | 100,386 to 371 |
| `./styles.css` | 881 | none | 881 to none |

The figures of single entries go up because the sheets they always needed used to be counted under `./styles`. A page's total goes down:

| site | main sheet, base (raw / gzipped) | cure | all CSS gzipped, base | cure |
| --- | --- | --- | --- | --- |
| daraksha | 450,932 / 75,660 | 342,051 / 59,288 | 113,516 | 111,145 |
| fourier | 482,542 / 82,814 | 404,685 / 71,108 | 115,840 | 118,175 |
| gaggle-site | 589,251 / 178,255 | 383,141 / 64,765 | 197,071 | 86,346 |
| gaggle-tranche-c | 587,589 / 175,603 | 390,636 / 64,147 | 175,603 | 64,147 |
| gregg | 510,189 / 83,797 | 333,320 / 58,155 | 99,395 | 87,290 |
| keyframes-kf662 | 653,769 / 185,986 | 485,530 / 79,235 | 207,401 | 104,203 |
| parkway | 516,827 / 84,254 | 339,668 / 58,526 | 96,685 | 89,492 |
| slides | 418,127 / 68,031 | 225,519 / 39,140 | 94,685 | 79,541 |
| speedtest | 445,830 / 71,598 | 340,702 / 55,096 | 200,771 | 101,750 |
| value-431 | 458,745 / 74,435 | 273,053 / 47,652 | 212,529 | 115,198 |
| wedding-refine | 297,667 / 55,165 | 240,928 / 47,209 | 81,308 | 86,768 |
| sci-o95 | 456,884 / 74,944 | 382,756 / 63,872 | 254,440 | 257,573 |
| sci-grades | 456,884 / 74,944 | 382,756 / 63,872 | 258,034 | 261,167 |

fourier's, sci-report's and the invitation's totals rise by 3 to 6 KB over all their chunks. The invitation had left out the Card's and the Dialog's sheets, and fourier's lazy pages now carry the parts they draw. The main sheet of each is smaller.

## The sites

Read at 05:26 to 06:24 on 12-24, again at 12:08, and on 12-28 at 22:55: none had moved.

| site | ref | commit | what it is built with |
| --- | --- | --- | --- |
| atlas | `u/o95-r12-atlas` | `be90b8da` | `@tailwindcss/vite` |
| sci-report | `u/o95-r12-sci`, `u/school-grades-sci` | `0e29a45c0`, `6944eca90` | `@tailwindcss/vite`, on atlas packed from the copy |
| value.js | `origin/master`, `val-431` | `b447e4304`, `8d68b2a4f` | `@tailwindcss/postcss` |
| keyframes.js | `origin/master`, `kf662` | `fae4b7c4`, `d1265c38` | `@tailwindcss/postcss` |
| fourier-analysis | `origin/master`, `f62g` | `8fa4188`, `fdee343` | `@tailwindcss/postcss` |
| daraksha | `origin/master` | `33b37e7` | `@tailwindcss/postcss` |
| gaggle | `site-r-w6`, `tranche-c` | `fde26852`, `3890dbe9` | `@tailwindcss/vite` |
| Home Assistant | `master` | `7fd65a64d` | `@tailwindcss/vite`; the four `apx/` branches are in `master` with the same sheet |
| slides | `npig` | `3cec2cb` | `@tailwindcss/vite` |
| the invitation | `refine`, `notes-1223` | `ee04388`, `64bd5ea` | `@tailwindcss/postcss`, the admin app too |
| speedtest | `glass-10.1` | `4af04ba0` | `@tailwindcss/vite` |
| parkway | `npig/v3` | `cc8e18a` | `@tailwindcss/vite` |
| gregg | its working tree | | `@tailwindcss/vite` |
| the wedding tracker | closed to sessions | | not read, not built |

Classes only a part's sheet styles, worn by hand (`readings/hand-classes.json`): gaggle's theme button and daraksha's colour page need the part's sheet, and their letters say so. The others draw the part on the same page or style the name themselves.

## Each site's lines

The line is where it stands in the site today.

| site | file (line) | now | 12.0.0 |
| --- | --- | --- | --- |
| atlas | `styles/index.css` (36) | `@import "tw-animate-css";` | (deleted) |
| atlas | `package.json` (154) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| atlas | `package.json` (175) | `"typescript": "^5.9.0"` | `"typescript": "^6.0.3"` |
| atlas | `tests/browser/glass-root.css` (4) | `@import "tw-animate-css";` | (deleted) |
| atlas | `tests/unit/laws/styles-contract.spec.ts` (172) | `"zoom-reset": "action hook (ZoomLens)",` | `"zoom-reset": "action hook (ZoomLens)", "zoom-in": "action hook (ZoomLens)", "zoom-out": "action hook (ZoomLens)",` |
| atlas | `tests/unit/laws/rc1-sheet-exit.spec.ts` (19) | `dist/components/sheet/styles.css` | `dist/styles/sheet.css` |
| atlas | `tests/unit/laws/rc1-sheet-exit.spec.ts` (21) | `data-side="bottom"` | `data-side="?bottom"?` |
| daraksha | `src/pages/ColourPage.vue` (24) | `import { DockControl } from "@mkbabb/glass-ui/dock";` | `import { DockControl } from "@mkbabb/glass-ui/dock";` then `import "@mkbabb/glass-ui/styles/card";` |
| daraksha | `test/glass-repro/dock-cutcap.css` (4) | `@import "tw-animate-css";` | (deleted) |
| daraksha | `src/styles.css` (2) | `@import "tw-animate-css";` | (deleted) |
| daraksha | `package.json` (38) | `"tw-animate-css": "1.4.0",` | (deleted) |
| fourier-f62g | `web/src/style.css` (2) | `@import "tw-animate-css";` | (deleted) |
| fourier-f62g | `web/package.json` (33) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| fourier-f62g | `web/src/components/paper/PaperView.vue` (12) | `import { useSidebarState } from "@mkbabb/glass-ui/sidebar";` | `import { useSidebarState } from "./sidebar/useSidebarState";` |
| fourier-f62g | `web/src/components/paper/paperToc.ts` (25) | `import type { GenericSidebarState } from "@mkbabb/glass-ui/sidebar";` | `import type { GenericSidebarState } from "./sidebar/useSidebarState";` |
| fourier | `web/src/style.css` (2) | `@import "tw-animate-css";` | (deleted) |
| fourier | `web/package.json` (33) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| fourier | `web/src/components/paper/PaperView.vue` (12) | `import { useSidebarState } from "@mkbabb/glass-ui/sidebar";` | `import { useSidebarState } from "./sidebar/useSidebarState";` |
| fourier | `web/src/components/paper/paperToc.ts` (25) | `import type { GenericSidebarState } from "@mkbabb/glass-ui/sidebar";` | `import type { GenericSidebarState } from "./sidebar/useSidebarState";` |
| gaggle-site | `dashboard/src/report/page/dock/ThemeButton.vue` (8) | `import { Moon, Sun } from "@lucide/vue";` | `import { Moon, Sun } from "@lucide/vue";` then `import "@mkbabb/glass-ui/styles/dark-mode-toggle";` |
| gaggle-site | `dashboard/src/style.css` (2) | `@import "tw-animate-css";` | (deleted) |
| gaggle-site | `dashboard/src/style.css` (5) | `@source "../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| gaggle-site | `dashboard/src/report/styles/kit.css` (2) | `@import "tw-animate-css";` | (deleted) |
| gaggle-site | `dashboard/src/report/styles/kit.css` (9) | `@source "../../../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| gaggle-site | `dashboard/package.json` (30) | `"tw-animate-css": "1.4.0",` | (deleted) |
| gaggle-site | `dashboard/package.json` (31) | `"typescript": "5.9.3"` | `"typescript": "^6.0.3"` |
| gaggle-tranche-c | `dashboard/src/style.css` (2) | `@import "tw-animate-css";` | (deleted) |
| gaggle-tranche-c | `dashboard/src/style.css` (5) | `@source "../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| gaggle-tranche-c | `dashboard/package.json` (26) | `"tw-animate-css": "1.4.0",` | (deleted) |
| gaggle-tranche-c | `dashboard/package.json` (27) | `"typescript": "5.9.3"` | `"typescript": "^6.0.3"` |
| gregg | `src/style.css` (2) | `@import "tw-animate-css";` | (deleted) |
| gregg | `src/style.css` (4) | `@source "../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| gregg | `src/style.css` (19) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| gregg | `src/style.css` (27) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| gregg | `package.json` (33) | `"tw-animate-css": "^1.2.5",` | (deleted) |
| gregg | `package.json` (34) | `"typescript": "~5.9.0"` | `"typescript": "^6.0.3"` |
| hassio-master | `frontend/src/core/sheet.css` (22) | `@import "tw-animate-css";` | (deleted) |
| hassio-master | `frontend/package.json` (39) | `"tw-animate-css": "1.4.0",` | (deleted) |
| hassio-master | `frontend/src/core/sheet.css` (30) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/dock.css";` |
| hassio-master | `frontend/src/core/sheet.css` (31) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";` | (deleted) |
| hassio-master | `frontend/src/core/sheet.css` (32) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/card/styles.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/card.css";` |
| hassio-master | `frontend/src/core/sheet.css` (33) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/feedback/feedback-tone.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/feedback-tone.css";` |
| hassio-master | `frontend/src/core/sheet.css` (34) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/feedback/dot-ring.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/dot-ring.css";` |
| hassio-master | `frontend/src/core/sheet.css` (40) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/card/scroll.css";` | (deleted) |
| hassio-master | `frontend/src/core/sheet.css` (43) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/_shared/menu/menu.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/menu.css";` |
| hassio-master | `frontend/src/core/sheet.css` (44) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/button.css";` |
| hassio-master | `frontend/src/core/sheet.css` (45) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/tabs/styles/segmented.css";` | (deleted) |
| hassio-master | `frontend/src/core/sheet.css` (46) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/tabs/styles/drag.css";` | (deleted) |
| hassio-master | `frontend/src/core/sheet.css` (47) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/sheet/styles.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/sheet.css";` |
| hassio-master | `frontend/src/core/sheet.css` (48) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/dialog/styles.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/dialog.css";` |
| hassio-master | `frontend/src/core/sheet.css` (49) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/slider/styles.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/slider.css";` |
| hassio-master | `frontend/src/core/sheet.css` (52) | `@import "../../node_modules/@mkbabb/glass-ui/dist/index.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/avatar.css";` |
| hassio-master | `frontend/src/core/sheet.css` (54) | `@import "../../node_modules/@mkbabb/glass-ui/dist/control.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/field.css";` |
| hassio-master | `frontend/src/core/sheet.css` (57) | `@import "../../node_modules/@mkbabb/glass-ui/dist/disclosure-context.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/disclosure.css";` |
| hassio-master | `frontend/src/core/sheet.css` (66) | `@import "../../node_modules/@mkbabb/glass-ui/dist/components/metric/styles.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/metric.css";` |
| hassio-master | `frontend/src/core/sheet.css` (53) | `@import "../../node_modules/@mkbabb/glass-ui/dist/switch.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/switch.css";` |
| hassio-master | `frontend/src/core/sheet.css` (55) | `@import "../../node_modules/@mkbabb/glass-ui/dist/toggle-group.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/toggle-group.css";` |
| hassio-master | `frontend/src/core/sheet.css` (56) | `@import "../../node_modules/@mkbabb/glass-ui/dist/skeleton.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/skeleton.css";` |
| hassio-master | `frontend/src/core/sheet.css` (58) | `@import "../../node_modules/@mkbabb/glass-ui/dist/checkbox.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/checkbox.css";` |
| hassio-master | `frontend/src/core/sheet.css` (59) | `@import "../../node_modules/@mkbabb/glass-ui/dist/radio-group.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/radio-group.css";` |
| hassio-master | `frontend/src/core/sheet.css` (60) | `@import "../../node_modules/@mkbabb/glass-ui/dist/separator.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/separator.css";` |
| hassio-master | `frontend/src/core/sheet.css` (61) | `@import "../../node_modules/@mkbabb/glass-ui/dist/status-dot.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/status-dot.css";` |
| hassio-master | `frontend/src/core/sheet.css` (62) | `@import "../../node_modules/@mkbabb/glass-ui/dist/label.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/label.css";` |
| hassio-master | `frontend/src/core/sheet.css` (63) | `@import "../../node_modules/@mkbabb/glass-ui/dist/labeled-field.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/labeled-field.css";` |
| hassio-master | `frontend/src/core/sheet.css` (64) | `@import "../../node_modules/@mkbabb/glass-ui/dist/progress.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/progress.css";` |
| hassio-master | `frontend/src/core/sheet.css` (65) | `@import "../../node_modules/@mkbabb/glass-ui/dist/number-field.css";` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/number-field.css";` then `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/badge.css";` then `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/chip.css";` then `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/toast.css";` |
| hassio-master | `frontend/src/core/sheet.css` (50) | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/components.css" layer(components);` | `@import "../../node_modules/@mkbabb/glass-ui/dist/styles/components.css";` |
| hassio-master | `frontend/src/core/glass_css_route.ts` (38) | `const SOURCE = /@source\s+"([^"]+)"/g;` | (deleted) |
| hassio-master | `frontend/src/core/glass_css_route.ts` (75) | `/** The glass-ui modules `css` has Tailwind read (`@source`), by their dist names. */` then `export const sheetSources = (css: string, sheetDir = dirname(SHEET_CSS)): Set<string> =>` then `sheetPaths(css, SOURCE, ".js", sheetDir);` | (deleted) |
| hassio-master | `frontend/src/core/glass_css_route.ts` (112) | `/** Each way the sheet's `@source` lines differ from the glass-ui modules shipped, as a sentence. */` and the 26 lines under it | (deleted) |
| hassio-master | `frontend/src/core/glass_css_route.ts` (177) | `const modules = [...shipped].flatMap((id) => distPath(id, ".js") ?? []);` then `const sourcing = whole` then `? sourceProblems(modules, sheetSources(css, dirname(sheet)))` then `: [];` | (deleted) |
| hassio-master | `frontend/src/core/glass_css_route.ts` (181) | `const problems = [` then `...routeProblems(kept, imported, whole ? componentCss() : undefined),` then `...sourcing` then `];` | `const problems = routeProblems(kept, imported, whole ? componentCss() : undefined);` |
| hassio-master | `frontend/src/core/glass_css_route.ts` (185) | `// A glass-ui release renames its hashed modules: the whole block, to paste in one go.` and the 7 lines under it | (deleted) |
| hassio-master | `frontend/src/core/glass_css_route.ts` (193) | `this.error([...problems, ...paste].join("\n"))` | `this.error(problems.join("\n"))` |
| hassio-master | `frontend/scripts/codegen-scale.ts` (34) | `import { GLASS_DIST, SHEET_CSS, sheetImports, sheetSources }` | `import { GLASS_DIST, SHEET_CSS, sheetImports }` |
| hassio-master | `frontend/scripts/codegen-scale.ts` (226) | `...[...sheetSources(sheet)].map((name) => join(dist, `${name}.js`)),` | `...readdirSync(dist).filter((f) => f.endsWith(".js")).map((f) => join(dist, f)),` |
| hassio-master | `frontend/scripts/codegen-scale.ts` (223) | `readNames(dist: string, sheet: string, cssFiles: readonly string[])` | `readNames(dist: string, cssFiles: readonly string[])` |
| hassio-master | `frontend/scripts/codegen-scale.ts` (246) | `readNames(dist, sheet, files)` | `readNames(dist, files)` |
| hassio-master | `frontend/scripts/residual_rem.ts` (43) | `const under = (dir: string): string[] =>` and the 4 lines under it | (deleted) |
| hassio-master | `frontend/scripts/residual_rem.ts` (50) | `files: under("components/dock") }` | `files: ["styles/dock.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (51) | `files: under("components/dialog") }` | `files: ["styles/dialog.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (52) | `files: under("components/sheet") }` | `files: ["styles/sheet.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (53) | `files: under("components/slider") }` | `files: ["styles/slider.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (55) | `files: under("components/button") }` | `files: ["styles/button.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (56) | `files: under("components/card") }` | `files: ["styles/card.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (57) | `files: under("components/chip") }` | `files: ["styles/chip.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (54) | `files: ["toggle-group.css"] }` | `files: ["styles/toggle-group.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (59) | `files: ["switch.css"] }` | `files: ["styles/switch.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (62) | `files: ["progress.css"] }` | `files: ["styles/progress.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (61) | `files: ["disclosure-context.css"] }` | `files: ["styles/disclosure.css"] }` |
| hassio-master | `frontend/scripts/residual_rem.ts` (58) | `files: ["index.css"], only: /avatar/` | `files: ["styles/avatar.css"]` |
| hassio-master | `frontend/scripts/residual_rem.ts` (18) | `import { readdirSync, readFileSync, writeFileSync } from "node:fs";` | `import { readFileSync, writeFileSync } from "node:fs";` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (19) | `sheetImports,` and the 4 lines under it | `sheetImports` then `}` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (37) | `test("each @source line names a glass-ui module, never the whole dist (P9)", () => {` and the 7 lines under it | `test("glass-ui's sheets carry their own utilities: Tailwind reads none of its files", () => {` then `expect(sheet).not.toMatch(/@source "[^"]*glass-ui/);` then `expect(sheet).not.toContain('@import "@mkbabb/glass-ui/styles"');` then `});` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (50) | `test("the Schedule's choice of form draws glass-ui's segmented tabs: their styles are in (R14-D12)", () => {` then `for (const part of ["tabs/styles/segmented.css", "tabs/styles/drag.css"])` then `expect(sheet).toContain(part);` then `});` | (deleted) |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (56) | `["components/sheet/styles.css", "components/dialog/styles.css"]` | `["styles/sheet.css", "styles/dialog.css"]` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (60) | `test("the root's own CSS (the avatar's) is in the sheet", () => {` and the 5 lines under it | `test("the avatar's CSS is in the sheet", () => {` then `expect(imported.has("styles/avatar")).toBe(true);` then `});` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (90) | `test("the scanned modules are exactly those shipped, each way named (P9)", () => {` and the 22 lines under it | (deleted) |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (116) | `expect(components.has("switch")).toBe(true);` | `expect(components.has("styles/switch")).toBe(true);` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (170) | `/(@(?:import|source) "[^"]+")/g` | `/(@import "[^"]+")/g` |
| hassio-master | `tests/frontend/unit/core/glass_css_route.test.ts` (187) | `toThrow(/glass-ui's switch\.css ships/)` | `toThrow(/glass-ui's styles\/switch\.css ships/)` |
| hassio-master | `tests/frontend/unit/core/sheet_sources.test.ts` (30) | `test("the scanned sources are the package's src and glass-ui modules, one file each (P9)", () => {` and the 21 lines under it | `test("the one scanned source is the package's src", () => {` then `const sources = statements(css).filter((s) => s.startsWith("@source"));` then `expect(sources).toEqual(['@source ".."']);` then `});` |
| hassio-master | `tests/frontend/unit/r14/lights.test.ts` (175) | `dist/styles/glass/liquid-fill.css` | `dist/styles/progress.css` |
| hassio-master | `tests/frontend/e2e/witness/r11/u7/probe.css` (7) | `@import "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";` | `@import "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/styles/dock.css";` |
| hassio-master | `tests/frontend/e2e/witness/r11/u7/probe.css` (8) | `@import "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";` | (deleted) |
| hassio-master | `tests/frontend/e2e/witness/r11/u7/probe.css` (11) | `@source "../../../../../../frontend/node_modules/@mkbabb/glass-ui/dist/*.js";` | (deleted) |
| hassio-master | the sheet's 80 `@source` lines over glass's modules | `@source "…/dist/<module>.js";` | (deleted) |
| parkway | `src/style.css` (2) | `@import "tw-animate-css";` | (deleted) |
| parkway | `src/style.css` (4) | `@source "../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| parkway | `package.json` (41) | `"tw-animate-css": "^1.2.5",` | (deleted) |
| parkway | `package.json` (42) | `"typescript": "~5.9.0"` | `"typescript": "^6.0.3"` |
| sci-grades | `dashboards/package.json` (42) | `"tw-animate-css": "^1.2.5",` | (deleted) |
| sci-grades | `dashboards/package.json` (43) | `"typescript": "^5.8"` | `"typescript": "^6.0.3"` |
| sci-grades | `tsconfig.json` (19) | `"baseUrl": ".",` | (deleted) |
| sci-grades | `tsconfig.json` (21) | `"@/*": ["dashboards/*"]` | `"@/*": ["./dashboards/*"]` |
| sci-grades | `tests/unit/school-grades/tokens.spec.ts` (346) | `dist/components/button/styles.css` | `dist/styles/button.css` |
| sci-grades | `tests/unit/u-b8-demand-highlight-band.spec.ts` (16) | `dist/handmark.css` | `dist/styles/handmark.css` |
| sci-grades | `tests/unit/u-b8-demand-highlight-band.spec.ts` (20) | `--hm-band:light-dark` | `--hm-band:\s*light-dark` |
| sci-o95 | `dashboards/package.json` (42) | `"tw-animate-css": "^1.2.5",` | (deleted) |
| sci-o95 | `dashboards/package.json` (43) | `"typescript": "^5.8"` | `"typescript": "^6.0.3"` |
| sci-o95 | `tsconfig.json` (19) | `"baseUrl": ".",` | (deleted) |
| sci-o95 | `tsconfig.json` (21) | `"@/*": ["dashboards/*"]` | `"@/*": ["./dashboards/*"]` |
| sci-o95 | `tests/unit/school-grades/tokens.spec.ts` (336) | `dist/components/button/styles.css` | `dist/styles/button.css` |
| sci-o95 | `tests/unit/u-b8-demand-highlight-band.spec.ts` (16) | `dist/handmark.css` | `dist/styles/handmark.css` |
| sci-o95 | `tests/unit/u-b8-demand-highlight-band.spec.ts` (20) | `--hm-band:light-dark` | `--hm-band:\s*light-dark` |
| slides | `src/styles/index.css` (12) | `@import "tw-animate-css";` | (deleted) |
| slides | `src/styles/index.css` (15) | `@source "../../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| slides | `package.json` (45) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| slides | `package.json` (46) | `"typescript": "^5.7.0"` | `"typescript": "^6.0.3"` |
| slides | `tsconfig.json` (19) | `"baseUrl": ".",` | (deleted) |
| slides | `tsconfig.json` (20) | `"@/*": ["src/*"]` | `"@/*": ["./src/*"]` |
| speedtest | `src/design/index.css` (7) | `@import "tw-animate-css";` | (deleted) |
| speedtest | `src/design/tokens.css` (57) | `"Plus Jakarta Sans", "Plus Jakarta Sans Fallback", system-ui, sans-serif;` | `var(--font-stack-text);` |
| speedtest | `index.html` (274) | `import fontsHref from "@mkbabb/glass-ui/styles/fonts?url";` | `import "@mkbabb/glass-ui/styles/fonts";` |
| speedtest | `index.html` (275) | `import { loadFonts } from "./src/fonts/loadFonts.ts";` | (deleted) |
| speedtest | `index.html` (277) | `loadFonts(fontsHref);` | (deleted) |
| speedtest | `package.json` (91) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| value-431 | `demo/styles/foundation.css` (2) | `@import "tw-animate-css";` | (deleted) |
| value-431 | `demo/styles/foundation.css` (70) | `@import "@mkbabb/glass-ui/styles.css";` | (deleted) |
| value-431 | `demo/styles/foundation.css` (88) | `/*__GLASS_FONTS_DEFERRED__*/` | (deleted) |
| value-431 | `demo/app/main.ts` (36) | `import "../styles/foundation.css";` | `import "../styles/foundation.css";` then `import "@mkbabb/glass-ui/styles/fonts";` |
| value-431 | `vite.config.ts` (14) | `import { deferGlassFonts } from "./plugins/vite-defer-glass-fonts";` | (deleted) |
| value-431 | `vite.config.ts` (418) | `, deferGlassFonts()` | (deleted) |
| value-431 | `vite.config.ts` (436) | `, deferGlassFonts()` | (deleted) |
| value-431 | `vite.config.ts` (454) | `, deferGlassFonts()` | (deleted) |
| value-431 | `package.json` (119) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| value | `demo/styles/foundation.css` (2) | `@import "tw-animate-css";` | (deleted) |
| value | `demo/styles/foundation.css` (70) | `@import "@mkbabb/glass-ui/styles.css";` | (deleted) |
| value | `demo/styles/foundation.css` (88) | `/*__GLASS_FONTS_DEFERRED__*/` | (deleted) |
| value | `demo/app/main.ts` (36) | `import "../styles/foundation.css";` | `import "../styles/foundation.css";` then `import "@mkbabb/glass-ui/styles/fonts";` |
| value | `vite.config.ts` (14) | `import { deferGlassFonts } from "./plugins/vite-defer-glass-fonts";` | (deleted) |
| value | `vite.config.ts` (418) | `, deferGlassFonts()` | (deleted) |
| value | `vite.config.ts` (436) | `, deferGlassFonts()` | (deleted) |
| value | `vite.config.ts` (454) | `, deferGlassFonts()` | (deleted) |
| value | `package.json` (119) | `"tw-animate-css": "^1.4.0",` | (deleted) |
| value | `demo/picker/controls/ComponentSliders/ComponentSliders.vue` (408) | `.channel-slider .slider-thumb::after {` | `.channel-slider .slider-thumb::before {` (not needed to build) |
| wedding | `src/styles.css` (11) | `@import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css";` | (deleted) |
| wedding | `src/styles.css` (12) | `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";` | (deleted) |
| wedding | `src/styles.css` (13) | `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";` | (deleted) |
| wedding | `src/styles.css` (1447) | `var(--card-fill)` | `var(--leaf-fill)` |
| wedding | `src/styles.css` (2160) | `var(--card-fill)` | `var(--leaf-fill)` |
| wedding | `src/tokens.css` (23) | `--card-fill: color-mix` | `--leaf-fill: color-mix` |
| wedding | `src/parts/pictures.css` (25) | `var(--card-fill)` | `var(--leaf-fill)` |
| wedding | `admin/style.css` (4) | `@import "tw-animate-css";` | (deleted) |
| wedding | `admin/style.css` (7) | `@source "../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| wedding | `admin/style.css` (16) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| wedding | `admin/style.css` (24) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| wedding | `admin/style.css` (32) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| wedding-refine | `src/styles.css` (11) | `@import "../node_modules/@mkbabb/glass-ui/dist/components/button/styles.css";` | (deleted) |
| wedding-refine | `src/styles.css` (12) | `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/index.css";` | (deleted) |
| wedding-refine | `src/styles.css` (13) | `@import "../node_modules/@mkbabb/glass-ui/dist/components/dock/styles/controls.css";` | (deleted) |
| wedding-refine | `src/styles.css` (1447) | `var(--card-fill)` | `var(--leaf-fill)` |
| wedding-refine | `src/styles.css` (2160) | `var(--card-fill)` | `var(--leaf-fill)` |
| wedding-refine | `src/tokens.css` (23) | `--card-fill: color-mix` | `--leaf-fill: color-mix` |
| wedding-refine | `src/parts/pictures.css` (25) | `var(--card-fill)` | `var(--leaf-fill)` |
| wedding-refine | `admin/style.css` (4) | `@import "tw-animate-css";` | (deleted) |
| wedding-refine | `admin/style.css` (7) | `@source "../node_modules/@mkbabb/glass-ui/dist";` | (deleted) |
| wedding-refine | `admin/style.css` (16) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| wedding-refine | `admin/style.css` (24) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| wedding-refine | `admin/style.css` (32) | `../node_modules/@mkbabb/glass-ui/dist/fonts/` | `@mkbabb/glass-ui/fonts/` |
| keyframes.js, both | none | | |
| gregg, if it drops its two faces | `src/style.css` (7 to 29), `src/main.ts` | its two `@font-face` rules | `import "@mkbabb/glass-ui/styles/fonts";` in the script (built so too) |

## Witnesses for land-1200's second part

Run from this folder. Each opens one browser and closes it.

| command | cells |
| --- | --- |
| `tools/pack.sh <name>`, then `node witness/parts.mjs [--eng webkit]` | the published parts, base against cure: 5 pages in 3 settings, 15. The rows a landing edits in a part show here and not in the demo |
| the same with `--alone 1`, and `--env light` for one setting | a page for each entry and nothing else on it: 40 in 3 settings, 120. A class that left its wearer's sheet shows here |
| `--motion no-preference` on `parts.mjs`, `demo-parity.mjs`, `site-parity.mjs`, `ha-kit.mjs` | the same cells with motion on |
| `witness/webkit-parts.sh` | WebKit: the classes, the parts and the parts alone, motion on |
| `node witness/ha-kit.mjs --cure <name>` | Home Assistant's dashboard, 24 pages in 2 settings. Wants its two builds: `BASE=1 witness/sites.sh hassio-master`, then `tools/ha-base.py` and a build for the base; `witness/sites.sh hassio-master` for the cure; the two codegen scripts run on each |
| `node witness/own-classes.mjs [--eng webkit]` | a site's classes, theme and own sheet beside the parts, and a state beside a site's class, 36 |
| `node witness/sliders.mjs [--eng webkit] [--only name]` | every Slider the sites draw, 31 pages. Wants the sites' builds |
| `node witness/contend.cjs` | the sites' rules beside the published sheets, no browser |
| `node witness/needle.mjs` | value.js's needle on a touch screen, three builds |
| `node witness/plain-node.mjs` | every script entry in plain Node, with the loader and without |
| `node tools/moved-paths.mjs`, `node tools/letters.mjs` | MIGRATION's path table; the letters' numbers |
| `node witness/worn.mjs --dir <dist-demo>`, then `tools/worn.sh` | the class lists the demo wears, 398, put to the build's own check. What it names today is the demo's own skip link |
| `witness/chromium.sh` | the demo against the base, 400; reversed sheets, 400; the base reversed, 80. Set `D` to the landed `dist-demo` |
| `witness/webkit.sh` | the faces, 14; against the base, 30; reversed, 30 |
| `witness/sites.sh [name]`, `BASE=1` for the base | 19 builds; `RUN=<n>` keeps the output beside the earlier ones, and `INNER=1` runs them inside one guarded call |
| `node witness/site-parity.mjs --max 5` | 36 pages of 11 sites; `--only sci-o95,sci-grades --max 7 --settle 4000 --warm 1` for sci-report, 32 |
| `node witness/fonts.mjs` | 6 first visits, 8 widths |
| `node witness/brand-face-first-visit.mjs` | 8 first visits of four sites on each package |
| `node witness/one-part.mjs` | the one-Button page |
| `node witness/first-style.mjs --site gregg` | 9 loads each |
| `witness/moved.sh` | two moved files; restores the tree |
| `bash witness/red.sh` | the crossed halves; it changes four site copies, so refresh them after |
| in the tree: `npm run payload`, `npm run verify:package`, `npx vitest run --maxWorkers=2 tests/styles tests/gates` | the package's own |

## Runs

The disk flag refused builds and browser runs from 05:32 to 05:57 and from 06:07 to 06:17. I waited, and gave back more than 10 GB by sharing identical files between the site copies (`tools/clone-same.py`, `clone-from.py`); nothing was deleted for it. No other run was refused.

Round 2: the flag refused the build at 08:17 and again at 08:55, and cleared at 08:57. I waited, with typechecks, single test files and the record in the meantime. Sharing the copies' files again gave nothing back. WebKit runs waited for the lock, one of them for about an hour; each held it for minutes.

Round 3: the flag was up from 11:02 to about 11:47, with 27 GB free. The build and every browser run waited for it; typechecks, single test files and the record went on. WebKit waited for its lock and then ran in under ten minutes a run. No run was refused, since none was started while the flag stood.

Round 4: on 12-24 the machine reached load 200, and the demo with motion on and WebKit's parts were cut off by their own limits; both ran again on 12-28. That night heavy runs waited up to twenty minutes for a slot, so the last fourteen site builds ran inside one guarded call. WebKit's runs waited up to an hour each for their lock, some behind another repository's timed run, and the last ones ran at 02:46 on 12-29. Nothing was refused, no site copy was made, and nothing was deleted.
