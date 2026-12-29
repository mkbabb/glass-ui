# The material and the lower blur: landing record, round 4

- Seat: build, round 4, `claude-opus-5-6`, 2026-12-29. The three critics are in `critique.md`. Round 3's four blocking items come first below, then the older ones. Round 4 changed the row's words, the red Button in dark, a field in error and one stated reason. The rest of the lane is round 3's.
- Base: `release/11.5.0` at `222fe6487`, still its tip, `docs/` left out. `09425567c`, the commit the brief named, has the same `src/`.
- `cure.patch` is the ten numbered rows. Applied in order to a fresh archive of `222fe6487` they give the same tree as the patch (`94bd0cd80185`), and `git apply --check` is clean (`witness/cut.sh` cuts them and proves both). `rows/docs-canon.patch` is apart, because the base here has no `docs/`; it applies to `222fe6487` too.
- `cure-on-ahead.patch` is the same change over `release/12.0.0` at `3f849818a` with sheets-1200's cut on it (below). That is the one to land.
- Nothing under `src/components/dock/` is edited. 80 files changed, 1264 insertions(+), 2851 deletions(-); `src/` alone 48 files changed, 585 insertions(+), 1266 deletions(-).

| patch | sha256, size, time |
| --- | --- |
| `cure.patch` | `36722afad99a…`, 394171 bytes, 12-29 12:06:24 |
| `cure-on-ahead.patch` | `fa2a0f1e5989…`, 392515 bytes, 12-29 12:06:24 |
| `rows/01-z13.patch` | `5244066c8a19…`, 47726 bytes, 12-29 12:06:23 |
| `rows/02-h1.patch` | `b45bda5cb587…`, 27488 bytes, 12-29 12:06:23 |
| `rows/03-h2.patch` | `044d20f9e555…`, 111145 bytes, 12-29 12:06:23 |
| `rows/04-h5.patch` | `461bd2c0d1e0…`, 15031 bytes, 12-29 12:06:23 |
| `rows/05-csb.patch` | `ef5029e05f17…`, 4978 bytes, 12-29 12:06:23 |
| `rows/06-shadow-card.patch` | `4bc52c1aabb7…`, 3075 bytes, 12-29 12:06:23 |
| `rows/07-primary.patch` | `13ac6b39a917…`, 32114 bytes, 12-29 12:06:23 |
| `rows/08-tests.patch` | `391d2391e185…`, 141801 bytes, 12-29 12:06:23 |
| `rows/09-gates.patch` | `986a13c7e481…`, 20420 bytes, 12-29 12:06:23 |
| `rows/10-docs.patch` | `3cd93bb56aea…`, 12557 bytes, 12-29 12:06:23 |
| `rows/docs-canon.patch` | `c290b3a23d4d…`, 8420 bytes, 12-29 10:12:34 |

## Round 3's four, and how each was cured

`witness/hosts.mjs` now reads a solid menu, a firm one, a menu whose every row is the current page, a Select, a Command on the page, on every rung, in a Sheet and as the palette, a row that is red itself, and a field's value and placeholder, valid and invalid. Run on round 3's build it is red at each place the critic found, at the same figures (`readings/hosts-new-r3.log`).

1. **The vanished words, and 2, the Command's row.** They had one cause: the lift was made on a list of plates and read by a row, under two conditions. It belongs to the row now (`menu.css`). The box a row stands in holds the four lifted inks, each made from the colour that box has, and any highlighted, hovered, open or current-page row takes them. The box is found by the row itself, `:has(> .glass-menu-row)`, so one condition decides where the inks are declared and where they are read, and no plate is named. A row held under Reduce Motion still takes its own ink. `material-bound.test.ts` holds the pair together. On round 3's build the four words read 1.00 on a solid menu, and on the palette 4.38, 3.81 and 4.17.
   - What finding the box costs: styling 20,000 boxes takes 43 to 45 ms with the rule and 42.5 without it, and 200 changes to them 87 to 91 against 87 to 88 (`witness/holder.mjs`).
   - The witness found one more cell, a phone-width Select's red at rest over a white page, at 4.49. That list is the firm plate, which the plates' own lift left out. It is in it now, in dark.
   - On a solid plate every word reads 4.5:1 or more, so none is lower than on 11.5.0 and failing.
3. **The order.** Ruled by the orchestrator, and held as ruled: in dark the primary stands off further than the secondary on the page, a Card and a resting plate, over the theme's own page, at rest, hovered and pressed, neutral and red. `witness/order.mjs` gates those 36 pairs and lists the rest. 36 of 36 hold; round 3's build had 22 and 11.5.0 has 18. The red pair is what was out. A dark red primary takes 29% of a red a fifth darker and stronger, where it took 18% of the plain one, so it stands off by its colour and its words keep their ground.
   - Over a white page the order is not promised, and the neutral pair keeps it in 32 of 42 cells, the red in 36. Both stay legible there: every word 4.5:1 or more, and the red edge 3:1 or more. That edge read 2.87 on a Card, so it takes 68% of the red in dark and not 60. A neutral glass Button draws no edge at any emphasis, on 11.5.0 or here: its label is what says it is one.
   - In light, over the theme's page, all 84 pairs hold, as on 11.5.0.
4. **The field in error.** Its placeholder takes the strong muted ink with the red wash, and fades to it. On the page in light over black it read 4.21. Across the page and the five rungs, light and dark, over the page, black and white, at rest, hovered, focused and both, value and placeholder, valid and in error: the lowest of 1,728 readings is 4.84, a valid placeholder, and 5.69 in error.

Also asked for:

- **The reason for one filter a plate.** MIGRATION, README, DESIGN, `veil.css` and `docs-canon.patch` say now that a plate that blurs hides the page from a filter inside it, and that a floating or overlay plate, which has no filter, would let one see the tenth of the page or less that shows through. It is off there too so that a part looks the same in every plate.
- **The eager ceiling.** The stacked tree is 6,689 bytes past it now, and none of that is this lane's. Read on sheets-1200's 07:38 cut, the demo's boot scripts were 584,456 bytes on the lanes ahead without this lane and 584,456 with it, chunk for chunk; its 10:39 cut takes 231 off. On 11.5.0 they are 577,025 with or without it (`witness/eager.mjs`). What this lane changes is stylesheets, which that count leaves out. So there was nothing of its own to give back. What can go is the dock's luminance reader, a 6,744-byte chunk. dock-plate-1200 takes it from the dock; the demo's `StoryStage.vue` calls it too, so it leaves the boot only when that goes as well, and the graph is then about 50 bytes under.

## Round 2's three, and how each was cured

1. **The labels under 4.5:1.** `witness/hosts.mjs` is new. It reads the label of every Button, Chip, Badge and toggle, off and on, on all five rungs, in a Popover and in a Sheet, over the page, black and white, at rest, focused, hovered, both, and pressed. In a menu it reads each coloured word, the row's own word and its shortcut, on a row at rest, highlighted and pressed. On round 2's build it finds the critic's seven, and four more the critic's probe did not press for: under Reduce Motion a pressed row doubles its tint, and there `--primary`, `--info`, `--success` and `--warning` read 4.12, 4.20, 3.66 and 3.41 in dark over white (`readings/hosts-round2-chromium.log`). The roots:
   - A quiet Button that is on lays twice its fill while held, and its words stayed where they were for the single fill. In dark each tone now has an ink for that state, `--_button-held-ink`. It reads 4.96 and 4.74 on a wash and a floating plate, 5.01 and 4.74 in a Popover.
   - `--warning` had no ink of its own on a tinted row, since it holds on the plate without one. It has one now, in its own hue, at 5.09.
   - A held row gave its own ink to the quieter word and the red alone. It gives it to every coloured word now: 5.05.
   All of it is in `rows/07-primary.patch`. The words tween with the fill, as the others do. Round 4 moved the row's part of it from the plate to the row.
2. **The stacked patch.** Cut on `release/12.0.0` at `3f849818a`, the branch itself and not a copy of its lanes, with sheets-1200's newest cut over it: `85326efa1d8a…`, 12-29 10:39:18. `witness/rel.sh` lays those two and `onahead.sh` lays this lane. "On the lanes ahead" and "For the landing" are rewritten.
3. **The records.** The wedding tracker is in the census, in SITES.md and in "For the landing". daraksha's page is listed for the landing. MIGRATION says a fill made of the three colours is lifted with the word, and what its words have to be.

Of the critic's smaller points: the stale trailing blank, the two comments about a query nothing reads, and the three comments that cited work items are cured in the source. The opaque Card is named below. The plant was run again on today's gate, 07:54, and both its rules go red.

## Round 1's eight, and how each was cured

1. **The stack.** Every rule of this lane that lands in a file paths-1200 moved is in `@layer components.glass`; `witness/layer.py` and `settle.py` do it, and `tests/styles/part-sheets.test.ts` on that branch passes.
2. **Home Assistant's letter.** The bridge row is deleted, not renamed: `--glass-well` is made from `--card`, which the kit sets itself. Run on `apx/press-w9` against this package, `codegen-theme.ts` throws as it stands (`no --input-on-glass`), throws with that row alone gone (`no --glass-veil-ink`), and writes the theme with the letter's three changes. The site's theme tests: 249 of 258 pass over the site's theme and gate suites, and the 9 left want files outside my copy, a hashed chunk name or the version string `11.3.0`.
3. **value.js's letter.** `witness/valuejs-ink.patch`, cut from the changes `vj-letter.py` makes. On `val-431`'s files with this package its three ink tests are 24 failures of 78 with only the token changes, and 79 of 79 with the patch. The eight pixels are Chromium's own (`vj-pixels.mjs`); the same script on the base gives the dark pixels value.js recorded, to one step in 255. The patch applies to `origin/master` too.
4. **Coloured words on every rung.** The dark lift covers wash, quiet, floating and overlay by class, so a Toast, a Sheet, the Configurator and `<Surface>` are in it, and it lifts `--info` with `--primary` and the error red.
5. **Status words.** Read now, and ruled: in dark all of them are words, at 4.5:1. In light `--success`, `--warning` and `--info` are marks. They read 3.3 to 3.4:1 on the solid card, so no plate can cure that, and darkening them would lose the dark ink on a Badge's fill. That is a palette question and it isn't this lane's. The marks glass draws with them itself, an Alert's and a Toast's glyph and a valid field's edge, are darkened to hold 3:1 over any ground.
6. **Question 3's pictures.** Both sides are this build. The left has 11.4.0's radii and saturation put back by the lines MIGRATION gives, and nothing else differs. `readings/captures.json` has the filters each side drew.
7. **The Toast.** `glass/dissolve.css` states no filter at rest. A closing surface eases from the one it has to none, so a Toast draws none on any frame, and a site's own Card in the same recipe still clears its 8px. Round 1's build reads red on the witness.
8. **The records.** The six specs are edited (Tests, below), MIGRATION has the token list, the deep, grasp and top-layer values and `::selection`, atlas's letter rules on its paper and its rim, and the lens run has its log.

The smaller points: deep glass is graded in order again and its test asserts it; the gate also reads utilities and class strings; MIGRATION names the edge that no longer holds itself at 0.55, and says the nested filter is Chromium's reading; sci-report's line is quoted at the branch that has it. A Dialog's veil is taken off the page on the opaque switch, the no-GPU mark and reduced transparency, so no filter runs there (`readings/veil-chromium.log`).

## The two rulings

1. **The route.** D3 converged on floor v11 (`REGISTRY.md:3709`), the route with no live channel: the inks are constants held against a bound, and nothing samples the page. The field-luma publisher belongs to route B alone, so none is built. `--glass-backdrop-luma`, its knee and its observer are still in the tree for dock-plate-1200.
2. **FL-16 reaches only the dock.** The row deletes `backdropMode` where it chooses how the dock samples. On Surface and Card the prop means live or still, samples nothing, and saves a real cost (the frame readings below). It stays, and question 4 is asked as written.

## The rows

| Row | What changed | What the base had already met |
| --- | --- | --- |
| Z-13 | Wash, quiet and resting blur by 4, 6 and 8px. Floating and overlay have none, saturation is 1, and the grasp and deep registers came down with them | Nothing |
| W-H.1 | Every plate is `--card` at one ladder in both themes, so the inks have one ground to hold against. New dark `--ink-*`, both muted inks, a `::selection` pair, and ink that moves under more contrast. The Aurora draws a solid ground under reduced transparency. State fills, tracks and dims read the ink register. `tests/gates/plate-reads.test.ts` is H1-G23: green, and red on a plant (`readings/plate-reads-plant.log`). It leaves out the dock folder and its four state tokens by name | `--menu-row-bg`, `--control-surface-bg-hover` and `--control-checked-bg` were on the ink register (material-minor). Two spec rows needed no work: a hovered tab with motion off (G10) and the Slider's value against its track (G12). `states.mjs` reads both, base and cure alike |
| W-H.2 | One plate, one blur. A plate hands its children `--_glass-sample: none`; rungs work out their blur at the element, so `--glass-level` on one Card reaches its blur. `--glass-veil-ink`, `--glass-veil-base` and `--glass-focus-veil-blur` are gone. The modal shadow is one layer. The dock's carriers draw no filter | Nothing |
| W-H.5 | `--glass-well`, with no filter, for `--input-on-glass` | Nothing |
| W-H.6 | **No code.** The blur stays on the class's own box, because the edge no longer shows in Chromium (below). Safari is unread, so value.js looks there before it deletes its carrier | Not met on the base: 5 of 10 edge cells passed |
| csb | `--control-surface-blur` gone with every reader outside the dock | Nothing |
| shadow-card | `--shadow-card` has its own declaration at the value it computed to | upkeep-minor held the patch |
| primary | `--primary`, the error red and `--info` are lifted in their own hue on every dark plate over a page, and those and `--warning` further on any highlighted row. An Alert's, a Toast's and a valid field's marks hold 3:1. A red primary Button in dark, and a field in error's placeholder | The neutral primary Button already stood off more than its secondary over the theme's page. The red one didn't in dark (round 3's item 3, above) |
| tests, gates, docs | The suites that pinned the old material; the lens finder; README and DESIGN | |

O-338 is a reading and a default, not a patch: a page-sized Card stays live unless a site sets `static`.

## Readings

Chromium headless shell with `--force-color-profile=srgb`, light and dark, 1440 and 390, unless the row says otherwise. Run each from `witness/` under `~/.claude/guard/guarded`.

| Gate | Command | Result on the cure |
| --- | --- | --- |
| No dead lens in the demo | `bash run-a.sh` | the shipped finder, 12-29 04:13: 160 page loads, 49 kinds of lens, 0 dead (`readings/lenses-chromium.log`); exit 1 with 2 dead on its plant (`readings/lenses-plant.log`) |
| Words and edges on seven grounds | `node measure.mjs cure chromium` | 224 of 224 plates for words (lowest 4.83:1) and 224 of 224 for edges (lowest 3.56:1). It reproduces the 84 dark content cells material-minor recorded, all passing now |
| Menus, popovers, rows, tints | the same | overlay 84, rows 56 and 56, tints 324: all pass |
| Coloured words | `node extra.mjs cure chromium`, scenes `words`, `overwords`, `sheetwords` | 384 of 384 at 4.5:1 or more: primary, red and the quieter ink on wash, quiet, resting, floating, overlay and a Sheet, and in dark success, warning and info as well, over six grounds. Lowest: red at 4.56 on a Card, 4.57 on a light menu's highlighted row. On round 1's build 20 fail |
| Status marks | scene `tones` | 96 of 96 glyphs at 3:1 or more (lowest 3.11, a light Toast's success over black), 96 of 96 words beside them. On round 1's build 19 glyphs fail. The valid field's edge is the same colour as the glyph; I computed it and drew no cell for it |
| A surface that leaves | scene `exit` | a closing Toast computes `none` on every one of its 29 to 30 frames; a leaving Card goes from 8px to 0 in 30 steps. Round 1's build held `blur(0px) saturate(1)` |
| A Dialog's veil on the solid paths | `node veil.mjs cure` | 8 of 8: drawn, it dims in dark and draws no filter in light; on the three solid paths it is off the page |
| Every Button label on the page and on a Card, in the demo | `node contrast.mjs demo/cure cure chromium` | 4,640 of 4,640 |
| Every control's label on every rung, in a Popover and a Sheet; every word on a row, in a menu, a Select and a Command, on glass, solid and firm; a field's words, valid and in error | `node hosts.mjs cure chromium` | 18,419 of 18,420, light and dark, 1440 and 390. The one was the phone-width Select's red at rest, 4.49, cured after; both firm hosts were then read again, 1,998 of 1,998 (`readings/hosts-firm-chromium.log`), and the lanes ahead whole, below. Lowest: 4.51, the red on a light Select's highlighted row and on a dark Card's held red Button. 444 light status words are listed and not gated, by item 5 of round 1 |
| The same rows and fields with motion on | `MOTION=no-preference WIDTHS=1440 SCENES=new TAG=-moving node hosts.mjs cure chromium` | 4,446 of 4,446 |
| Primary beside secondary, in dark over the theme's page | `node order.mjs cure chromium` | 36 of 36 gated pairs, by 0.0095 in oklab or more |
| More contrast | `extra.mjs` | 18 of 18 at 7:1 or more (6 on the base) |
| The well | `extra.mjs` | see-through, no filter, darker than its plate, words hold |
| The edge sample | `extra.mjs`, scene `edge` | 10 of 10 on glass's own rungs (5 on the base) |
| A lens shows (paint, filter on and off) | `extra.mjs`, scene `lens` | 18 of 18 (10 on the base) |
| Solid paths | `measure.mjs` | the opaque switch, the no-GPU mark and reduced transparency: 36 of 36 each |
| Blurred surfaces on screen | `readings/count-cure.log` | `/substrates/aurora` 2 against a budget of 15, `/forms/select` 2 against 7, an open Sheet 2 against 11. The gates row lowers 12 of the 13 budgets in `scripts/perf/budget.json` to what was counted |

**Two readings that fail, and why they stay.**

- `edge-thin`, 2 of 2 in Chromium: a plate a site thins to 14% shows its edge sample, 0.038 of lightness at 6px in light and 0.042 in dark. Glass has no plate that thin. value.js's letter says so. 
- `site-pressed-fill`, 6 of 12: fourier's own recipe for a chip's words, in dark, reads 3.47 to 3.81:1. It was mixed for the black page that used to show through a dark Card. Its letter has the replacement, measured here as `toggle-tint` and `tint-any`.

### On the lanes ahead

`release/12.0.0` holds paths, names, scroll, corners and overlay merged over 11.5.0, and corners-1200's cut in it is that lane's last. `witness/rel.sh` takes the branch at `3f849818a` (12-29 05:40:26) without `docs/`, and lays sheets-1200's `cure-on-ahead.patch` (12-29 10:39:18, `85326efa1d8a…`) on it. One file of that patch is refused, `src/components/sheet/styles.css`, and it is settled as sheets-1200's own LANDING says: its file whole, in `components.glass`, under paths-1200's two header paragraphs. `witness/onahead.sh` then merges this lane, its rules in `components.glass`, and `settle.py` names the nine meetings:

| file | what stands |
| --- | --- |
| `package.json` | the branch's, with `perf:lenses` added. `prepare` stays out |
| `Button.vue` | neither side's line: each took the other's away |
| `expandable-container/styles.css` | names-1200's shadow, and no filter |
| `music-staff/styles.css` | this lane's `--card`, corners-1200's `--radius-surface` |
| `progress/liquid-fill.css` | this lane's note |
| `dissolveGrammar.ts` | names-1200's, which took the table out, with this lane's sentence |
| `tokens/shadow.css` | this lane's `--shadow-card`, less a clause on the scale that left |
| `utilities/base-misc.css` | the branch's feather, with this lane's one line, `--_glass-sample: none` |
| `button-glass.spec.ts` | this lane's |

`git apply --check` is clean on that tree. Without sheets-1200, one hunk in the Sheet's stylesheet has nothing to land on.

The results there: the library and the demo build, and the types are clean. The whole unit suite, with the `docs/` it reads taken from the branch and `docs-canon.patch` on them (`witness/docs.sh`): 3,824 pass, 3 are expected failures, 1 is skipped and one fails, the eager-graph ceiling, 584,225 bytes against 577,536, none of it this lane's (`readings/vitest-onahead.log`).In Chromium, `hosts.mjs` 17,844 of 17,844, and with motion on 4,167 of 4,167; the Command in a Sheet read apart, 1,206 of 1,206 (item 10 for the landing says why); `order.mjs` 36 of 36; `contrast.mjs` 4,640 of 4,640; `extra.mjs` and `measure.mjs` the same as on the cure, gate for gate, with the same two known failures. sheets-1200's cut moved at 10:39 by four files of the Sheet's, and most of these were read on the one before. On the new one I ran again the units, `extra.mjs`, `order.mjs` (36 of 36) and `hosts.mjs` in a Sheet, a Command in a Sheet, a solid menu, the palette and the fields, 4,896 of 4,896 (`readings/ahead-hosts-recut-chromium.log`). The lens finder was not run again: round 4 adds no filter and takes none out. Round 3's run read 0 dead in 160 page loads on this stack, with its plant red.

### Playwright WebKit

**This engine draws no backdrop filter when it is headless.** `lens-why.mjs` puts stripes behind a Card, takes its fill away, and turns the filter on and off: no pixel moves. In Chromium 99.9% do. So nothing here says how the blur looks in Safari, the edge sample included. What WebKit can say is below, light and dark, read on 12-29 from 06:16 on **round 2's build** (`witness/wk-r2.sh`, one hold of the lock).

**Round 4's inks were not read in this engine, nor round 3's.** The run was queued at 10:19, as soon as the build stood, and was still behind the other waiters at 12:05, when everything else was done, so I stopped it. It is owed to the landing (item 3 there). What it would read is made of the same relative colours and mixes round 2 read here, and `:has()`, which the sheets already use.

| Reading | Result |
| --- | --- |
| Coloured words, status glyphs and their words, selected text (`extra.mjs`) | 384 of 384, 96 of 96 and 96 of 96, 2 of 2; nothing fails on the lanes ahead either, on sheets-1200's 02:49 cut |
| A surface that leaves (`extra.mjs`, scene `exit`) | the closing Toast computes `none` throughout; the Card clears |
| Every Button label in every state (`contrast.mjs`) | 4,640 of 4,640 |
| The filter each lens computes, and the well's fill and words (`extra.mjs`) | 18 of 18; all of the well's rows |
| Lenses nested or covered, whole demo (`lenses.mjs webkit`) | 160 page loads, 0 dead, on round 1's build. It wasn't run again: the shipped finder is Chromium's |
| The dock's plate and carriers (`dock.mjs`) | the same filters as Chromium |
| A hovered tab, the Slider's value (`states.mjs`) | 8 of 8 |
| Words, edges, rows, fills (`measure.mjs`, a browser for each scene) | 834 pass and 6 fail: the same rows as Chromium, and the same fourier recipe. Reduced transparency can't be emulated here |

One browser for the whole of `measure.mjs` stops loading pages part-way, on a different scene each time. `hang.mjs` loads the first of them 62 times on the base and on the cure, and none fails, so it isn't the material.

### The dock, as the base carries it

`node dock.mjs chromium`, with no dock file edited (`readings/dock-chromium.json`).

- At rest its plate computes `blur(8px) saturate(1.2)` in light and `saturate(1.3) brightness(1.14)` on top in dark, over the card at 0.892. The dock adds its own saturation.
- Held, the plate itself computes `blur(10px) saturate(1.1) brightness(0.96)` and both carriers read `none`. On the base the carriers mounted 16 and 26px inside the plate, where they showed nothing.
- The navigation words in dark went from 2.6 to 6.5:1.
- One cell reads 2.82 (3.11 on the base): the active item, sampled at its edge. Its fill is one of the four dock tokens that are dock-plate-1200's.

For dock-plate-1200: `--control-surface-blur: none` in `adaptive-legibility.css:108` is a dead write, and `--glass-grasp-rest-filter` in `dock.css:129` and the two carriers are read by nothing that shows.

### A Card the size of the page

`node frames.mjs chromium`, Apple M5 Max through ANGLE Metal (the renderer is in `readings/frames.json`), a moving ground, three runs. Frames drawn a second:

| Card | uncapped, 1440 at 2x | uncapped, 390 at 3x | paced by the display | no GPU, 1440 |
| --- | --- | --- | --- | --- |
| none | 2130 to 3517 | 2589 to 3104 | 120 | 120 |
| 12.0.0 live, 8px | 1586 to 1665 | 1887 to 2186 | 120 | 48 to 50 |
| 12.0.0 still | 2581 to 2764 | 3000 to 3383 | 120 | 120 |
| 11.5.0 live, 16px | 1430 to 1629 | 1699 to 1819 | 120 | 46 to 49 |
| 11.5.0 still | 2577 to 2895 | 3069 to 3424 | 120 | 120 |

A live Card holds the display's rate on this GPU, so live is a safe default. Halving the radius bought little. With no GPU a live one draws about 48 frames and a still one 120, and that machine is who `static` is for. A Card whose `--glass-level` is 0 computes `blur(0px)`, which draws 83 to 88 there. `.glass-opaque` and an opaque Surface compute `none` and pay nothing, so that is a row for later.

These were read on 12-28, 23:40 to 23:53, on round 1's build. No line that paints a Card has changed since. The count behind `budget.json` is from the same hour.

The Card here is a plain one at page size over moving colour. **daraksha's own page, the one the question came from, was not built.** Disk was too short for a copy of a site, so it is the landing's (item 4 there).

## For the owner

`captures/`: 32 pictures, eight pages in light and dark at 1440 and 390, a Popover, a Dialog and a Select open among them. Both sides are 12.0.0. The left has 11.4.0's blur put back: 10, 14, 16, 20 and 22px, saturation 1.5. A Dialog's own plate is solid, so its pair differs only behind it, and the 20px blur 11.4.0's Dialog veil could draw is not in it.

- **Question 3, the lower blur.** Built as the default. With the plate at 89 to 97% card the two sides are close to identical, in light and in dark, on every page. In `dark-1440-display-card.png` the page's colours sit a little sharper under the Card. The visible change in 12.0.0's dark theme is the plate's colour, and that is not what this question asks.
- **Question 4, a page-sized Card.** Live unless a site sets `static`, on the readings above.

## Bytes

CSS source in `src/`: 1,725,418 to 1,674,908. The demo's built CSS: 558,167 to 548,133, and 113,244 to 112,248 gzipped, a file at a time. On the lanes ahead, 566,110 to 556,105. No boot script changes size.

## Tests

`vue-tsc` is clean on the cure. The whole unit suite, with the few files of `docs/` it reads put beside it and `docs-canon.patch` applied: 3,841 pass and none fail (3 are expected failures and 1 is skipped), read at 08:39 on round 3's build (`readings/vitest-cure.log`). Round 4 ran it on the lanes ahead, above.

Changed because the thing they read is gone or moved: `dissolve`, `token-graph`, `glass-subtlety` and `Surface` among the unit tests. In `tests-visual/`, `adaptive-glass.spec.ts` is deleted, since it drove the `--glass-backdrop` bucket and nothing else; `adaptive-glass-live`, `dark-material`, `on-glass-fg` and `_sb-stage-capture` lose the bucket; `dark-material` also stops asking for a dark rung ladder and a saturation of 1.2, which this material ends; `glass-depth` reads the plain and deep ladders and 0 on the opaque switch; `button-glass` reads that a Button draws no lens. I ran the five over the built demo with `node specs.mjs cure ...`, in Chromium, and the base's own over the base.

| Spec | Base | Cure |
| --- | --- | --- |
| `glass-depth` | 4 of 4 fail | 2 of 2 pass |
| `button-glass` | passes | passes |
| `dark-material` | (a) and (e) fail | (e) fails, in both widths: its last reader can't parse `color(srgb ...)`, as on the base |
| `on-glass-fg` | 2 fail | the same 2: it can't parse an `oklch()` fill |
| `adaptive-glass-live` | 27 fail: 24 read the dock's root, which paints no background of its own, and 3 the luma track | the same 24; the luma track's are gone |

What still fails was red before this lane and is the visual suite's own. `readings/specs-chromium.log` and `specs-base-chromium.log`.

`glass.blur-tier-order` in the gate roster names its test by title, so the title stays. Its predicate there still says a floating blur is greater than a quiet one, and is no longer true. The roster is hash-pinned under `docs/`, so its wording is the landing's.

## Census

Each name that went, and who names it in source, script or test at the refs in SITES.md. Every hit is in `readings/census-removed.tsv`. Each one in code has its line in that site's letter; hits in comments are left out of the letters.

| Token | Sites |
| --- | --- |
| `--control-surface-blur` | atlas, home-assistant, invitation, sci-report |
| `--glass-backdrop` | speedtest |
| `--glass-veil-base` | atlas, daraksha, gaggle, gregg, invitation, parkway, value.js |
| `--glass-veil-ink` | atlas, daraksha, gaggle, gregg, home-assistant, invitation, parkway, sci-report, slides, value.js |
| `--input-on-glass` | home-assistant, speedtest, value.js |

The wedding tracker is not in the table because nobody has read it: its page answers 401 and its source is closed.

`witness/site-check.py` reads every file and line in SITES.md at its ref, atlas's newest branch (`u/o95-r13-latch-atlas`, 10:24) and sci-report's (`u/o95-r13-latch-sci`, 10:39) among them: 162 lines, no file missing. The census was run again there too, and names the same sites. Where the quoted code isn't beside its number the script prints the line, and I read those by eye.

## For the landing

1. Put `cure-on-ahead.patch` on `release/12.0.0` once sheets-1200 is on it, with `git apply --3way`. If either has moved by then, run `bash rel.sh` and `bash onahead.sh` from `witness/`: the first lays the branch and sheets-1200, the second lays this lane, settles its nine meetings by name and writes the patch. A meeting it doesn't know stops it. `rows/docs-canon.patch` goes on in the same commit; it applies to `3f849818a`, and `dissolve.test.ts` wants it.
2. The library and the demo build there, the types are clean, and the class pairs and the two test titles that stopped round 2's stack are settled on the branch. One test is red with this lane or without it, the eager-graph ceiling: 584,225 bytes against 577,536. The bound is yours to move once, after dock-plate-1200 has taken the luminance reader out.
3. **Read the inks in WebKit**, from `witness/`: `~/.claude/guard/guarded --exclusive webkit --timeout 10 -- bash wk-r4.sh ahead`. Two browsers, dark then light, at 1440: every row on every host, the fields, and in dark the controls on every rung. It has not been timed in WebKit. If ten minutes is too short, the dark half comes first and is the half that matters. In Chromium every cell passes.
4. **Build daraksha on the packed package and time its page with a live Card and a still one**, on the GPU lane, with `node frames.mjs` as the pattern. The site reported 121 frames a second falling to 40 over moving content on 11.0.1. This lane read only a stand-in.
5. Build two more sites on it: atlas with its block deleted, and gaggle's `palette.mjs`. Home Assistant's generator and value.js's ink tests were run in round 2 against this lane's `dist`, on a few files taken out of their branches, not on a whole site.
6. **The wedding tracker is unread.** Its page answers 401 and its source is closed to sessions, and no session of the wedding desk was open to ask. SITES.md has a letter to that desk with the names to search for. Its answer is owed before the tracker moves.
7. Six specs in `tests-visual/` still name `--glass-veil-ink`: `release-10-1-5.spec.ts:1450`, `critic-7b:506`, `8b:507`, `9c:508`, `release-10-1-5/critic-7.ts:85` and `critic-7-v1014.ts:85`. `tests/styles/dock-static-nested.browser.test.ts:23` sets it too, and does nothing.
8. Read the edge sample and one live Card in Safari itself. No engine here but Chromium has drawn the blur. value.js's carrier should stay until that is done, and its letter says so.
9. The sites move: sci-report's line moved twice on the 29th. Run `site-check.py` again on the day the letters go.
10. **On the branch, an inline Command loses its list on a press anywhere outside it.** `release/12.0.0` at `3f849818a`, before sheets-1200 or this lane: two rows, then none after a click on the page, and none after a click back in its field; a key typed there brings them back. With sheets-1200 on it, and not this lane, a Command in a Sheet opens with no list at all until a key is typed. On 11.5.0 neither happens. `CommandList.vue` moved to `useOverlayLayer` there, so it is overlay-1200's to look at. `hosts.mjs` starts each Command on a fresh page, and types a key in the Sheet's, because of it.
11. value.js's `color-mix-depth.test.ts` goes red on 11.5.0 already, for `--feedback-state-color` in `status-dot.css` mixing two mixed colours under its `--muted-foreground`. It's not this lane's file.
12. For dock-plate-1200: `useGlassBackdropLuminance` can still write `--glass-backdrop`, which no rule reads now. Take the write out with the luma. The two notes under "The dock" are for it too. The paper grain is its row as well, and the invitation reads `--glass-grain-opacity` with no fallback, so its letter needs that line.
