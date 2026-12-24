# Landing: the removed names (12.0.0)

Build seat, model claude-opus-5-6. Round 1: 2026-12-24, 03:20 to 08:13.

**Base.** v11.4.0 (`380ec2b57`) with `upkeep-minor/cure.patch` (file time 03:40:52) on top, three-way, no conflict. v11.4.0 was still the newest tag at 08:13; 11.5.0 has none. `paths-1200` is the one lane ahead in the merge order. Its `cure.patch` was read at 10:57:39 on 24 December, with the same content as at 10:09:54. This cure is carried onto it and the whole gate was run again there.

## Round 3: what the critic found, and the cure

Round 3: 2026-12-24, 11:41 to 13:10. Same base and the same site refs; every ref was read again at 11:57 and the census is the same 765 lines. `release/11.5.0` is at `ef67abfac`. `paths-1200`'s patch is still the one of 10:57:39.

**The blocking item: a ring that eases cut in and out.** The cause was the advice, which moved the transition and left the outline absent at rest. An outline that isn't there has no colour to ease from. It appears in one frame in the text's colour, and on blur its style goes in one frame. MIGRATION (Focus rings) and value.js's letter now rest the ring as a clear outline and change its colour alone on focus, with no outline at rest under forced colours. gaggle's letter had the resting line; it now has the forced-colours rule too, and it keeps the longer `transition-duration` at `style.css:49`, which the last version dropped.

**The same fault in a second letter.** Every other ring line in the letters was read again for a transition on its element. Home Assistant's had it: `device.css:106` puts the ring on Glass's slider track, whose own `transition` covers `outline-color`, and a spectrum track has no outline at rest. So the letter's line would have flashed the text's colour. It has the resting form now. The other lines to change are on elements with no such transition, or on glass parts that already rest clear. keyframes' `.demo-box` eases from its own hairline.

**Drawn, in both engines.** `ring-ease` mounts the three sites' lines and reads the ring's computed colour on every frame of a focus and a blur, then holds each tween at five points and reads the ring's pixels against the ground.

| Line | Focus | Blur |
|---|---|---|
| today's shadow, on the base (value.js, gaggle) | eases | eases |
| the last version's advice | the first frame is the text's colour at full strength | gone in the first frame |
| the letters' lines now, all three, light and dark | the ring's own ink from 0 to 1, 15.7:1 in light and 7.8:1 in dark at the end | the same ink back to 0 |

Not blocking, and done: gregg's two imports are named; `color` as a bare hue has its clause in MIGRATION; the detached gap is registered as a length, so a bare `0` holds the single column (`detached/gap-0`); the Configurator's row is `--_configurator-stage-row`; each witness row carries its own time and the tree it read. The last two source changes are in row 9, `configurator/styles.css`, and are the only ones to the patches this round.

## Round 2: what the critic found, and the cure

Round 2: 2026-12-24, 08:21 to 11:35. The base and the refs are the same as round 1's, and Home Assistant's `master` is `7fd65a64d`.

1. **The strut broke fourier's phone and rail layouts.** The cause was a box in the grid, which a page that lays the grid out itself has to place. It is gone. The stage spans two rows of the grid instead, `minmax(0, 18rem)` and `minmax(0, auto)`, and the controls sit in the row after. A page that sets its own rows replaces all of it, and a page that makes the grid a flex row has the regions alone. In `detached` the first row is 18rem less the gap, so the stage stays 288 px. `detached` cells were added, glass's own column and fourier's `workspace.css` and rail blocks copied from `f62g`, in both engines. Round 1's cure, drawn by the same cells, loses 296 to 300 px of the stage on the phone and 12 px of it on the rail; this one gives the base's boxes to the hundredth of a pixel.
2. **`fold-a1.spec.ts:60`.** The census pattern is widened to `hm` as a word, `\bhm`, `data-shape` and the trigger, and the other names to their distinctive half (`tools/census.sh`). Every site was read again: 765 hits where there were 549, and that line is the only live one the old pattern hid. atlas's letter gives its new assertion, which was run against TextMark's own server markup and passes. The letter also names `glass-contract.spec.ts:328`, which passes and has a dead prefix.
3. **atlas's browser tests read during the draw.** The letter and MIGRATION now wait for `data-ink="rest"`, which only the mark itself carries, with a selector that no copy satisfies. The `atlas-tests` cell mounts the three lines as atlas's specs do. Two frames in it reads two marks and "cliffcliff", as the critic said; after the wait it reads one mark, the words once, and nothing hidden.

Not blocking, and done: the `/api` table's six rows (`migration-table.patch`); the commands `EasingCurve`'s marker reads, in the prop's comment, the README and MIGRATION; reduced-motion cells for the marks, the press and gregg's bloom; `pressVar: null` out of the CHANGELOG; Enter in the press recipe and in value.js's letter; the ring's offset token, which the letters now tie to the upgrade.

## What to apply

| File | Time | Over | What it holds |
|---|---|---|---|
| `rows/1-fourier-maths.patch` | 11:43:30 | base | `./fourier-math`, the three functions and `BasisComponent` |
| `rows/2-cartoon-punch.patch` | | row 1 | `--ease-cartoon-punch` |
| `rows/3-loupe.patch` | | row 2 | Slider's `loupe` |
| `rows/4-handmark.patch` | | row 3 | HandMark, its entry, pen, tokens and page; TextMark takes the page |
| `rows/5-focus-ring.patch` | | row 4 | the shadow ring's token, bridge and utility |
| `rows/6-press-and-capsule.patch` | | row 5 | the Button's property and the capsule's class |
| `rows/7-liquid-reveal.patch` | | row 6 | `useLiquidReveal` |
| `rows/8-metric-stack.patch` | | row 7 | MetricStack and MetricRow. **If the owner keeps them, leave this row out**; row 9 applies without it |
| `rows/9-z27.patch` | | row 8 | the Configurator's token, the warp, the dismissal table, `travel` |
| `cure.patch` | 11:43:30 | base | the nine together; `tools/rows.sh` checks that both routes rebuild one tree |
| `cure-on-paths.patch` | 11:43:31 | base and `paths-1200`'s patch | the same cure, its two conflicts resolved (`tools/onpaths.sh`, `tools/resolvepaths.py`). **This is the one to land in the merge order** |
| `migration-table.patch` | 08:27 | the package's `MIGRATION.md` | six rows of the 5.0.0 `/api` table, struck as removed. Its two Metric rows go only with row 8. It goes on `paths-1200` and 11.5.0 too |
| `cure-on-1150.patch` | 11:43:32 | `release/11.5.0` at `ef67abfac` | the same cure with its conflicts resolved (`tools/on1150.sh`, `tools/resolve1150.py`) |

Rows 1 to 8 hold the same content as in round 2. `cure.patch` is sha256 `522294aec2fe…`; `cure-on-paths.patch` is `d130ee875038…`; `cure-on-1150.patch` is `47a55c6371eb…`.

CHANGELOG, MIGRATION and the letters: `CHANGELOG-12.0.0.md`, `MIGRATION-12.0.0.md`, `SITES.md`. 114 files change, 512 lines in and 3,955 out. Nothing under `src/components/dock/` changes.

## What changed, per row

1. **The maths.** `math.ts` keeps the figures and the one helper they use. glass's transform, partial sum and chain are gone; the drawing has run on `@mkbabb/fourier` since 11.4.0 (`2128a9730`), so no picture moves. `HarmonicTerm`, the type a kept function takes, was exported by the removed entry only, so `./fourier-field` exports it. The smoke test now checks MIGRATION's equivalents against the closed form.
2. **`--ease-cartoon-punch`.** The token, its table row and its tests. `src/` had no reader left.
3. **`loupe`.** It has done nothing since 11.4.0 (`9e0697457`). The prop, its type and its cases go; the held cases stay in `Slider.held.test.ts`.
4. **HandMark.** The component, `./handmark`, the pen, `--hm-ink` and `--hm-band`. Its demo page is TextMark's, at `/motion/text-mark`. The guard against a lowered `light-dark()` lived in HandMark's tests; it is now `tests/gates/light-dark-not-lowered.test.ts`.
5. **The ring.** `--focus-ring-shadow`, its bridge, its manifest line and the utility. The demo's title and skip link take the outline. `--dock-ring` in `sizing.css` read the token, so it holds the same value written out: that name, and the dock's own ring, are the dock lane's.
6. **The press and the capsule.** `useLiquidPress` takes `pressVar: null`, and Button passes it. `--glass-btn-press-t`'s registration goes, and with it the two `max()` legs in `material.css` that nothing outside a Button fed. The class leaves Button, Chip, Configurator, SelectTrigger and ToggleGroupItem. The old dock's write and rule stand (`DockControl.vue:93`, `glass-capsule.css`). `press-unify.spec.ts` and the press cases of three visual specs only read the property, through a selector no Button matches any more, so they go.
7. **`useLiquidReveal`** was a call to `useElementMorph` with four options filled in. MIGRATION gives the call.
8. **MetricStack and MetricRow**, their three types and their rules. `posture="row"` stays, with the end-aligned reading. The demo's ledger is its page's own grid.
9. **The rest.**
   - *The Configurator.* `--configurator-stage-min` held 288 px for the stage however short the shell. The controls now keep three control rows or 40 % of the shell, whichever is less; the stage has what is left, up to its content or 18rem. The stage spans two rows, one that reaches 18rem whatever it holds and one that takes content past that, so a stage whose child fills it still has a height in a shell that sets none. The grid holds the regions and nothing else.
   - *The warp* takes a spring preset's name. The default is `world` (0.48 s, critically damped); it was 0.55 s at the same damping, so a warp lands in 0.45 s where it took 0.51.
   - *The dismissal table*, its lookup and its two types. `VAPORIZE_CONSTANTS` stays: the stylesheet's test reads it.
   - *`travel`.* `EasingCurve` reads the marker's height off the path it draws (`strokeY.ts`). `progress` defaults to `null`, no marker.

**Already met by the base.** `.focus-ring` is an outline since 11.2.1 (`0f8134cdf`), and reads `--focus-ring-offset` since the minor's upkeep patch. A held Slider mounts no lens and no veil since 11.4.0 (`9e0697457`). TextMark ships since 11.3.0 (`2ba6f063e`).

**Closed.** F-26's dropped prop: F-26 has not landed, so there is none to drop.

**For the owner's eye.** The warp's 60 ms, and row 8, his seventh question, built on its default.

## The gate

`base` is the same witness on the unpatched base. Commands: `tools/build.sh base base cure cure`, then `node tools/witness.mjs --build <base|cure> --eng <chromium|webkit> [--only <cells>]`, all under the guard.

| Cells | What it reads | Cure, Chromium | Cure, WebKit | Base, Chromium | Base, WebKit |
|---|---|---|---|---|---|
| `names` 1 | nine removed properties and the utility, resolved on a page | green | green | red | red |
| `ring` 8 | an outline at the tokens' width and offset, 3:1 or more against the ground: seven parts on eight grounds, light and dark, 390 and 1440, fine and coarse | 8 | 8 | 8, already met | 8, already met |
| `demo-ring` 16 | the same on every `.focus-ring` in the first 24 Tab stops of four demo pages, light and dark, 390 and 1440 | 16 | 16 | 16, already met | 16, already met |
| `demo-skip-link` 1 | the demo's own skip link | green | green | red | red |
| `press` 2 | four Buttons, pointer and Enter, every frame: no custom property, the scale still plays | 2 | 2 | red | red |
| `capsule-class` 4 | the harness and three demo pages: no wearer outside a dock | 4 | 4 | red | red |
| `slider` 1 | a held slider moves and puts nothing on the body | green | green | green, already met | green, already met |
| `marks` 4 | nine site lines, light and dark, 390 and 1440 | 4 | 4 | red, still HandMark | red |
| `marks-draw` 1 | eight draw, one stands, no copy left | green | green | green, as HandMark | green |
| `metric` 4 | the copied parts against the base's boxes and pixels | 4 | 4 | the reference | the reference |
| `config` 14 | seven shells by two widths: controls 44 px or more, a stage with a height | 14 | 14 | 3 red | 3 red |
| `detached/gap` 2 | a gap of `0` and of `0px`: the stage at 288 px, the controls inside the shell | 2 | 2 | not run | not run |
| `ring-ease` 8 | a ring that eases, frame by frame on focus and blur and by pixels: value.js's, gaggle's and Home Assistant's lines, light and dark; the last version's advice, which must read as a cut; forced colours, none at rest and solid on focus | 8 | 8 | 4 of the shadow, which eases | 4 |
| `detached` 14 | `layout="detached"`: glass's column at four heights by two widths, then fourier's sheet and rail layouts, six, whose boxes must equal the base's | 14 | 14 | 4 red, glass's short shells and the demo's own 300 px floor | 4 red |
| `atlas-tests` 1 | atlas's title and hero lines read as its browser tests read them, two frames in and at rest | green | green | not on the base | not on the base |
| `reduce` 3 | reduced motion: nine marks drawn with no copy, four Buttons that write nothing and do not scale, gregg's plate at its last frame at once | 3 | 3 | 2 red | 2 red |
| `active-keys` 1 | `:active` on a Button holds for the space bar and not for Enter, for the press recipe | green | green | not run | not run |
| `demo-config` 4 | the demo's Configurator and aurora pages, 390 and 1440 | 4 | 4 | 4 | 4 |
| `easing` 2 | the marker within 0.004 of the stroke at six places, none without `progress` | 2 | 2 | red | red |
| `easing-demo` 1 | the springs page's dot at rest on its curve | green | green | green | green |
| `warp` 1 | a click's warp arrives and does not come back past 3 % | green | green | green | green |
| `reveal` 1 | gregg's bloom, first frame to last | green | green | the reference | the reference |

- **The ring's lowest reading** is 5.8:1, on the card in dark, both engines. It is not red on the base because the base's rings are outlines already; what goes red there is the names, the skip link and the fixture.
- **How the demo's rings are read.** The page's words are cleared first, since at 390 the skip link lies over the page's title and its ring crosses the letters. The contrast is with the ground, in the 2 px gap and just outside.

- **The fixture** (`tools/fixture.sh`, through the package's own entries and built types): 43 removed names, one import a line. Base: 43 compile. Cure: 43 errors, and the 15 names that stay or take over all compile. `readings/fixture-*.txt`.
- **The marks** are the sites' own lines, before and after their letters: atlas's crown, hero, title and lead, sci's lede, gregg's section, a wrapped one, its band and its hero. Drawn in a red the page has nowhere else and read by pixels: each mark spans its words and passes them by under half a pixel, where the old stroke passed them by 2 to 23. Eight draw in; the ninth is the one atlas asks to stand.
- **Two lines needed more than a swap**, and their letters say so. atlas's crown is a flex item, which stands drawn, so its class moves to a span. gregg's hero word is an `inline-block`, which a text decoration does not enter, so the mark goes inside it.
- **MetricStack copied**: gaggle's, the invitation's and gregg's rows from the three copied files give the base's 39 boxes and the base's pixels, with no pixel different.
- **The Configurator in a short shell at 390.** Shells of 240, 320 and 420 px (the last with a 700 px stage) left the controls 1 px on the base, outside the shell in the first two. On the cure they have 95, 120 and 120 px. The pictures are `readings/look/config-*.png` and `marks-*.png`.
- **gregg's bloom**: the first frame, the last and the frame near 100 ms match the base's.
- **Types** clean, library and tests, on the base's line and on 11.5.0's.
- **Units, the whole suite with `dist/` built**: base 3,646 passed and 3 failed; cure 3,569 passed and the same 3 failed. The three need the demo's own build. `readings/unit-*.txt`.
- **The package check** is clean on both (`readings/package-*.txt`).

- **Disk.** Round 3's runs waited from 11:44 to 11:47 on the flag set at 11:02:27; none was refused. Round 1's runs waited from 05:32 to 05:57 and from 06:07 to 06:17. Round 2's waited from 08:26 to 08:57 on the flag set at 08:17:25. Every run that waited on it was tried once, after the flag cleared, and none was refused. The flag was set again at 11:02:27; see the `paths-1200` paragraph for the one run it stopped.
- **Two readings of the witness's own were wrong and are cured.** The demo's ring cells first failed at 390 on the skip link (the title's letters in the gap) and, in WebKit, on the code disclosure (a clip on half a pixel). The rings were drawn both times: `readings/look/ring-webkit-390.png`.
- **The builds the browsers read** are of the final cure. Round 2 read every cell again on it, with the library build, the package check, the fixture and the whole suite (`tools/round2.sh`, `tools/round2b.sh`). The base's older cells stand from round 1, on the same base. Round 1's cure is `cure-r1`, read by the `detached` cells only: 8 of 14, both engines.
- **`marks-draw` failed in four runs of six on `paths-1200`, and the cause was the cell's page.** `TextMark` ends a draw when a font lands under it, by design, since its copies would no longer fit. The page mounted its marks while its fonts were still loading, so all eight drew or none did, by a few milliseconds. The harness loads its fonts first now, and `tools/drawprobe.mjs` reads all eight drawing in thirty loads of thirty. On a site it means that a mark in view on a cold first load may stand drawn with no draw. That is `TextMark`'s behaviour in every release since 11.3.0, and this lane leaves it.

**On `paths-1200`** as of 10:57:39, every cell was read again this round over `cure-on-paths.patch`, WebKit's 16 `demo-ring` cells with them: Chromium 94 of 94, WebKit 94 of 94, `metric` and `detached` against the base's own readings. Types clean, library and tests; the package check clean; the fixture 43 of 43. Units: 3,592 passed and 3 failed, the three that need the demo's build, where that lane alone gave 3,669 and the same 3. Its critic has asked for five fixes, so its patch will move once more: run `tools/onpaths.sh`, then the cells below.

**On this lane's own base**, 42 of the 94 cells were read again on the final cure in both engines (`detached`, `config`, `demo-config`, `ring-ease`), with the library build, the package check, the fixture and the whole suite. The other 52 stand from round 2, whose tree differs in the Configurator's sheet alone. Each row in `readings/witness-*.json` names its time and its tree.

**For the landing seat.** `tools/build.sh <ref> <label>` builds the pages, then `node tools/witness.mjs --build <label> --eng chromium` and the same with `webkit` read all 94 cells; `tools/round3.sh` has the order used here, with WebKit in runs under ten minutes. `ring-ease` reads the sites' lines and needs no site.

## Bytes

| `dist/` | Base | Cure |
|---|---|---|
| CSS | 569,268 (210,368 gzip), 157 files | 565,986 (209,469), 156 files |
| JS | 1,174,651 (415,659 gzip), 185 files | 1,156,466 (408,432), 183 files |
| Types | 1,144,711, 607 files | 1,129,750, 600 files |

`handmark.css`, 2,294 B, is gone. The Configurator's sheet grows by 219 B. `readings/dist-*.txt`.

## Merge notes

`tools/merges.sh`, 11:43, each neighbour's `cure.patch` under this one.

| Lane | File time | Result |
|---|---|---|
| `material-minor` | 24 Dec 00:57 | clean |
| `parts-minor` | 24 Dec 03:42 | clean |
| `defaults-minor` | 23 Dec 21:20 | `liquid-enter.css`, a comment |
| `a11y-minor` | 24 Dec 01:46 | `chipVariants.ts` and `SelectTrigger.vue` (keep its line, less the class), `metric/styles.css` (keep its cell ink, drop the stack's rules), `HandMark.vue` (deleted here) |
| `scroll-1200` | 24 Dec 06:57 | `liquid-enter.css` and `property-regs-specular.css`, below |
| `paths-1200` | 24 Dec 10:57 | `chipVariants.ts` (keep its line, less the class) and `overlay-plate.css`, a comment in a block it moves out (take its side). `Surface.vue` needs one word changed, below. It gives each part a sheet of its own, so `./styles/handmark`, its bound in `payload.json`, its row in `part-sheets.mjs` and its name in the MIGRATION table go. `component-sheets.test.ts` is deleted there. Resolved in `cure-on-paths.patch` |
| `overlay-1200` | 24 Dec 09:34 | does not go on this base by itself; not read further |
| `release/11.5.0` | `ef67abfac` | `a11y-minor`'s and `defaults-minor`'s, and `scale-paper.css` (keep `--focus-ring-reach`, drop the shadow), one line in `engageClasses.ts` (`handmark: "static"`). Resolved in `cure-on-1150.patch`, written again at 11:43:32 on `ef67abfac`: types clean, library and tests. The easing, Configurator and constellation files pass at `ade020bea`. Round 1's whole suite there gave 3,753 passed and 5 failed where the branch without it gives 3,830 and the same 5, both at `4333bb8a1`; the head read last is six commits on (a README line, the demo's build, two that count docs the tree leaves out, a menu row's edge and its test) |

**Shared with `scroll-1200`.** Neither patch takes the other's line.

- `liquid-enter.css`'s header comment lists three entrances. The scroll line is its, the trigger line this lane's.
- `property-regs-specular.css`: it removes `--chrome-collapse-t`'s registration, this lane `--glass-btn-press-t`'s. Take both removals. The file's header names both.
- `docs/design/tunable-anim.md`: it drops the two cascade rows, this lane the Button's press row.

**One word in `Surface.vue`, on `paths-1200` only.** That lane reads a template's words as classes. Surface's template holds `"static"`, an attribute's value, which is also a Tailwind class. Until now the foundation's sheet had the class because a sentence in the dismissal table had the word. This lane removes the table, so the library build stops there: `part sheets … not listed: surface`. The resolution writes `backdropMode === 'live' ? undefined : backdropMode` in Surface, the same attribute with no such word. If `paths-1200` stops taking prose and attribute values for classes, drop it.

**One `## 12.0.0`.** `paths-1200` writes that heading into `MIGRATION.md`; this section's rows go under it, after its own.

**For the dock's names lane.** Still standing for it: `glass-capsule-hover` at `DockControl.vue:93`, its rule in `glass-capsule.css` and its case in `GlassDock.run-mark-pager.test.ts`; `--dock-ring`; and comments in `dock/styles/` that name the shadow ring, the cartoon punch and `useLiquidReveal.ts`.

**For the press lane.** `pressVar: null` has one caller. If the press leaves Button altogether, the option goes with it.

## The census

`tools/census.sh`, 20 refs at 12 sites in `tools/refs.txt` and gregg's working tree, 05:06, 06:58 and, with the wider pattern, 08:25 and 11:57. 765 hits in `readings/census.tsv`. Every live line is in its site's letter; what is left is comments and the sites' own parts of the same name.

| Site | Ref read | Live lines, by removed name |
|---|---|---|
| atlas | `u/o95-r12-atlas` be90b8da | HandMark 4 files; the pen in `InkStroke.vue`; `--hm-ink` 1; tests 5 files |
| sci-report | `u/o95-r12-sci` 0e29a45c0, `u/school-grades-sci` 6944eca90 | HandMark 1; `.hm` 1; `--hm-ink` 1; tests 5 files |
| gregg | working tree | HandMark 2 files and its refit helper; `useLiquidReveal` 1; MetricStack 1 |
| value.js | `val-431` 8d68b2a4f, `origin/master` | the ring 6; `--glass-btn-press-t` 1; the cartoon punch 1. Its loupes are its eyedropper's |
| keyframes.js | `kf662` d1265c38, `origin/master` | the ring 3 and a test; the cartoon punch 1; the capsule class 1 |
| gaggle | `site-r-w6` fde26852, `tranche-c` 3890dbe9 | MetricStack 1; the ring 1 |
| Home Assistant | `master` 7fd65a64d, `apx/still-w8` d89c3e179, `apx/core-w1b` 2de4f020e | the ring 1, which needs its resting line; `loupe` in 2 tests |
| the invitation | `refine` ee04388, `notes-1223` 64bd5ea | MetricStack 2 files |
| fourier-analysis | `f62g` fdee343, `origin/master` 8fa4188 | none. `BasisComponent` is its own package's |
| speedtest | `glass-10.1` 4af04ba0 | none; 2 comments |
| daraksha | `origin/master` 33b37e7 | none; it declares its own `--focus-ring-shadow` |
| slides, parkway | `npig` 3cec2cb, `npig/v3` cc8e18a | none |
| the wedding tracker | source closed | by letter to its desk |

No site reads `./fourier-math`, its functions from glass, `--configurator-stage-min`, the warp's names, the dismissal table or `travel`.
