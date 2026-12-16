# BM-5 LANDING: the Slider for 11.4.0 (build seat, round 3)

Written 2026-12-15 by the BM-5 build seat, round 3, continuing rounds 1 and 2 (rows 1 to 7, kept) and curing the round-2 critique's five blocking items (`critique.md`, "Round 2").

- **Base:** v11.3.0 (`f4f316d1d`) as a `git archive` without `docs/`, in `trees/v1130`, its own git root: branch `base` (`609c81d`). Every file the cure touches has the tag's own blob on `base` (read again this round with `git -C <main> rev-parse v11.3.0:<path>`), apart from the three new test files.
- **The cure:** branch `cure3` (`1c31f10`), rows 1 to 7 as 25 commits. Round 3 is one commit inside row 4 (`c5edc95`), with rows 5 to 7 picked onto it unchanged. `r3-dev` (`f8b1363`) is where round 3 was written, on round 2's `cure2` (`ff70a58`); its tree is `cure3`'s (`8ec15f2`). `cure2` stays for the witness's `r2` page.
- **Patches:** `rows/1-travel-no-layout.patch` to `rows/7-reduced-tweens.patch`, and `cure.patch` (all seven). `witness/rows.sh` writes them from `cure3`'s commits and checks them: `cure.patch` passes `git apply --check` on v11.3.0's blobs, the rows apply in order, and the rows in order give `cure3`'s tree.
- **Files:** `src/components/slider/{Slider.vue,styles.css,types.ts}`, `src/components/labeled-field/LabeledSlider.vue`, one comment in `src/styles/index.css`, and tests (`tests/components/ui/slider/*`, `tests/components/a11y/coarse-target.test.ts`, `tests/components/labeled-field.contract.test.ts`, `tests/components/slider.touch-target.browser.test.ts`, `tests/components/liquid-fill.tint-tween.browser.test.ts`, `tests/styles/{focus-veil,slider-thumb-bg,typed-track-seam}.test.ts`, `tests-visual/release-11-1-1-reduce.spec.ts`). No dock file.

## Round 3: the critique's five items

All five are row 4's, and each is cured there (`c5edc95`, "row 4: the floating body is anchored…"). Each reads red on round 2's cure and green on round 3's in both engines (the `r2` column below), except the scroll, which WebKit cannot read from its composited frames (item 3).

1. **The mask opt-out turned the expanded view off in glass's own scroll ports and in most of the sites' slider panels.** Root: round 2 refused to float any slider with a masked ancestor, and glass's scroll ports keep a mask on at rest, a pass-through when sharp. Cure: the body carries its ancestors' masks as it carries their opacity and filters. On every frame it floats, the loop maps each masked ancestor's layers from that ancestor's box onto the body's content box. It reads each layer's size and position against the ancestor's own area (its `mask-origin` box) and scale, and keeps its repeat, `mask-mode` and `mask-composite`. One ancestor's layers composite among themselves, and each further ancestor meets the rest by `intersect`. A layer that does not change along an axis and spans the ancestor's area on it (a vertical fade, across its width) repeats past the box on that axis, so the grown margin past a port's side is not cut; along a fade the mask's own image decides, as in the page. A mask paints only inside its element's border box, and WebKit draws no `mask-clip: no-clip` (`witness/r3/clip-webkit.mjs`: Chromium paints past the box with it, WebKit does not, and both paint into a clear border), so a masked body takes a clear 8rem border as room for its grown ground and its readout. The loop takes that border off the body's place, and under forced colours the body keeps its own colours so the clear border is never drawn. Only a blend still keeps a slider in the page (question 7). Witness: `masks`, with five containers: a fitting `FadingScroll`, an overflowing one, a default `Configurator` with the slider in its rows, a `.card-scroll-host`, and atlas's body rule (`FilterPanel.vue:696-698`) on a scroller marked `data-more-below`. In each, a held slider in the middle must float, with its ground showing 5 px past the track's end. Where the port overflows, a second slider sits in the fading foot, its band 8 px above the port's edge, and a mouse resting on it must float it with the fill's pixel unchanged (the fade carried). v11.3.0 and round 2 float nothing there. `forced` reads the clear border under forced colours (Chromium).
2. **A floating slider took the presses meant for the page's layers above it.** Root: the body in the top layer was hit first wherever it lay. Cure: the floating body takes no pointer (`pointer-events: none`), so the page's own hit test answers at the root's box, which keeps its place in the page. A bar, a toast or a panel over the slider takes its own press, and a press that reaches the root is the slider's. A press that reaches the root under a floating thumb is handed to that thumb (`nearestThumb` finds it by the engine's hit test with the thumbs taking the pointer for that one read), so a knob is still grabbed where it is. The grown margin past the root is the shell's `::before`, cut to the grown ground less the root's box (`--slider-reach`). It takes the press and the drag while in use, and only where the root is the page's topmost element beside the press: a move or a press on the margin asks the page what lies at the nearest point of the root's box, and where that is not the root the margin turns off (`data-reach-off`) until the pointer is back on the root. Witness: `cover`, the critique's fixture. A sticky bar with a button across it, z-index 10, and a slider tabbed to and scrolled under it. A click on the bar over the slider's centre and one over the grown margin past its end must both reach the bar's button, and the value must stay at 50. `elementFromPoint` at the centre is the bar's button on the cure (`.slider-thumb` on round 2). The floating slider still paints over the bar (question 8).
3. **The floating body trailed the page through a compositor scroll.** Root: round 2 placed the body by script from the root's rectangle, so every composited frame between two of the page's frames showed it where the page had last been. Cure: where the engine anchors, the body is anchored to the root (`anchor-name` on the root and `position-anchor` on the body, set at mount, a name per slider; `inset: anchor(top) auto auto anchor(left)` in an `@supports (anchor-name: --a)` block). The engine then keeps it on the root through a scroll on the thread that scrolls. The loop writes only what the anchor does not carry: the root's border and padding (item 5), the scale an ancestor's transform gives it, and the masked body's room. It never reads the body's own rectangle. An anchored layer reports that a frame behind a scroll, and a loop that corrected from it moved the body off its slot by up to 14 px through an idle wheel scroll and by up to 48 px with a busy page, where the anchor alone held it within 1 px (`witness/r3/scroll.out`, Chromium's composited frames, read while building this cure). Chromium's anchor follows an ancestor's transform and its transition frame by frame; WebKit's follows a transform at rest, but holds the place a running transition started from and jumps at its end (`witness/r3/tf-webkit.out`). So while one runs on an ancestor (`moving`, from `document.getAnimations()`), the loop places the body by script, and `follow`'s sliding wrapper reads 0 px drift in WebKit. Engines glass supports without anchoring (Chromium 120 to 124, Safari 17 to 18) place the body by script, as round 2 did, so there it can still trail a fast scroll (question 9). Witness: `scroll`, read from Chromium's screencast of the composited frames, measuring the gap from a 6 px mark in the page to the band's centre on every frame. Fixtures: a 1,400 px/s wheel scroll with the slider tabbed to, the same with a 24 ms task every 32 ms, and at 390 a touch swipe begun on the slider (the ground grows on the press and folds as the page takes the pan). WebKit has no screencast in Playwright, so its `scroll` reads the same gap on the page's animation frames, which cannot show a compositor's frame.
4. **Under Reduce Motion the ring went stale when the slider's size changed in use.** Root: the ring was cut once, as the body floated. Cure: the loop cuts the body's two paths again (`cutPaths`: the reduced ring and the margin's reach) on any frame the content box's size changed. Witness: `ringcut` (Reduce Motion), the critique's fixture: a wrapper narrowed from 320 to 180 px under Tab. The ring's outer end must meet the shell's width, and the pixel 4 px past the track's end must be the ring's, not the page's.
5. **A padded root jumped when it floated.** Root: the body rests in the root's content box and was placed on its border box. Cure: the loop reads the root's border and padding from its computed style and places the body, size and place, on the content box; the reach path reads the root's border box from the same insets. Witness: `padded`, a root with `px-6`. The track's box is read on every frame of a mouse coming to rest (the body floats) and leaving (it lands), and must not move.

One more change came with item 2. WebKit sends a finger's release to what lies under it, and the floating body takes no pointer, so a tap's release reached the root while reka held the pointer on the track; reka ended no slide and `valueCommit` never came (`tap`, red in WebKit while building). The tap now commits and lets go itself wherever the release's own target does not hold the pointer, as it already did where an element above the slider had taken the press.

Round 2's items, re-read on the cure: `endring`, `labeled`, `follow` and `composite` are green in both engines, and `composite`'s masked group now floats, with its pixel unchanged (round 2 kept it in the page).

## Round 2: the critique's six items (kept)

Each was cured in the row it belongs to and read red on round 1's cure and green on round 2's in both engines (`witness/results/round-2/`). Round 3 keeps every cure, and re-reads them on its own cure (below). Item 4's last sentences, that a mask cannot be carried and a masked group keeps the slider in the page, are round 2's and no longer hold: round 3 carries masks (its item 1).

1. **A range's focused end lost its ring while the view was open.** Root: under `[data-focus-key]` every knob grew to H + g (28 px at md), and the end ring, an outline at 2 px on the 20 px thumb box, has its outer edge at 28 px too, so the grown knob covered it. Cure (row 4): under Tab only the focused end's knob grows (`[data-focus-key] .slider-thumb:focus-visible > .slider-knob`; every knob still grows on a press), and with `expand` a range's end ring stands at `max(2px, g/2 + 2px)`, 2 px clear of the grown knob. It rests there too, so Tab fades its ink in place and the ring never moves. The forced-colours ring rule no longer restates a 2 px offset, so under forced colours the rings stand where the rules above put them and a grown knob covers none. Witness: `endring` reads the ring's place on each end, at 45° from the centre, from the focused end's own computed outline. It is v11.3.0's ring kept (green on v11.3.0), red on round 1 (no change at either end between the two focus states) and green on round 2.
2. **`LabeledSlider` turned the expanded view off.** Root: `defineProps<LabeledSliderProps>()` with no defaults compiles `expand` and `knob` as `Boolean` with no default, Vue casts an absent `Boolean` to `false`, and `v-bind="controlProps"` passed `expand: false` on. Cure (row 4): `withDefaults` in `LabeledSlider` with `expand: true` and `knob: undefined`, and a unit cell in `labeled-field.contract.test.ts` that reads both defaults and both set. Witness: `labeled` (a mounted `LabeledSlider` has `data-expand` and floats while held).
3. **The floating body stayed where it was measured when the page moved the slider.** Root: the body was placed when it floated and again only on `scroll` and `resize`. Cure (row 4): while it floats, a frame loop places the body from the root's rectangle on every frame. It reads the rectangle each frame and writes the body's custom properties only on a frame where something changed, so a still slider writes nothing. Scroll and resize need no listeners now. Witness: `follow`. Its `shift` fixture is a block above the slider whose height is the value, with Tab then PageUp: the root moves 10 px and the body moves with it. Its `mover` fixture slides the slider's wrapper up 40 px over 600 ms under a resting mouse: the track's offset from the root is read on every frame. Round 1 drifts 10 px and 40 px in both engines. Round 2 drifts 0 in Chromium, and at most 0.1 px on any frame in WebKit.
4. **Floating lifted the slider out of its ancestors' opacity, filter and mask in one frame.** Root: the top layer composites outside every ancestor. Cure (row 4): the frame loop also reads the computed `opacity` and `filter` of the root and each of its ancestors (the flat tree: a slot, a parent, a shadow root's host), and the floating body carries their product and their filters, innermost first. A dimmed group, a disabled group's filter, and a sheet or a presence that fades all dim, filter or fade the floating slider as they did in the page, on the same frame. A mask or a blend cannot be carried onto a layer in the viewport, so a slider inside a masked or blended group does not float: it keeps its resting size there, and its knob still grows on a press. Witness: `composite`, with four fixtures: inside `opacity: 0.4`; inside `filter: grayscale(1)` with a gold fill; inside a mask that fades to 0.3 (read where it has faded); and a group whose opacity runs 1 to 0.3 over 400 ms with the slider tabbed to. Round 1 jumps 232 to 233 (light) and 177 (dark) on the dim fixture, 117 to 118 on the grey one and 32 to 102 on the masked one, and trails the fade by 0.7, in both engines. Round 2's largest step is 2 in Chromium and 0 in WebKit, and its opacity is within 0.002 of the group's on every frame of the fade. v11.3.0 reads red at 1440 in this cell, and not for a float: its own hover paint on the gold fill moves 23 to 24 there, as a tween, and the cell reads only the settled pixels.
5. **`tests/components/slider.touch-target.browser.test.ts` failed on the cure (2 of 4).** Root: the test placed the target from the `::after`'s `left` and `right`, and row 1 moves that box by `translate`. Cure (row 1): the test adds the target's own `translate`, which is `none` on v11.3.0, so the same test reads both. Result: 4 of 4 in Chromium and in WebKit on the cure (`results/units-browser-*.log`). On v11.3.0 the added shift is 0, so the test reads it as it did.
6. **The groove's inset line was still painted.** Root: `.track-well`'s top inset shadow (`@layer components`) was never undone on the slider's track. Cure (row 2): `.slider-track { box-shadow: none }` in the slider's unlayered sheet; `[data-invalid]`'s inset edge still wins over it. The record now matches: F-10's "the groove's inset line" is removed in row 2.

## The rows

| Row | What a site sees | Carries | Bytes (sheet / component, gz, against the row before) |
|---|---|---|---|
| 1 | The value never reaches layout: the thumb, the fill, the lane and each thumb's touch target move by `translate` from the value alone. A key step and a press on the track away from the end glide on the present spring; a drag and a clock's value land on their frame | R-9 and K12 (O-236), O-331, F-10's step | +133 / +292 |
| 2 | The fill is `--accent-color`, flat; the empty track is the slider's ink at 50 % in light (3:1 on page and card), 16 % in dark, with no inset line; a held fill shows its press in its own ink, moved toward mid lightness | F-12 (O-339a), row 188 (O-292a 8), the 2026-12-04 11:57 ruling, F-10's paint removals | −10 / −271 |
| 3 | A single value is thumbless: the fill's round end is the grip. A range keeps its knobs. New `knob` prop; the knob is `.slider-knob` in the page's colour | O-408, O-406, atlas's answer of 2026-11-27 | +21 / +85 |
| 4 | The expanded view, on by default (`expand`, and in `LabeledSlider`): while in use the body floats in the top layer on the root's content box, anchored to the root where the engine anchors (by script where it does not, and in WebKit while an ancestor's transform animates), carrying its ancestors' opacity, filters and masks; the ground grows round the fill (4 px on a resting mouse, 8 px on a press or Tab) over 200 ms both ways; over the root's box the body takes no pointer and the page answers, a press there under a thumb takes that thumb, and the margin past the root takes the drag to its edge while in use, where the root is the page's topmost element beside it, and nothing once use ends; the track's ring stands at g, a range's end ring outside its grown knob; every knob grows on a press, the focused end's under Tab; the reduced ring and the margin's reach are cut again when the size changes; a blended group keeps the slider in the page; `data-motion-count` where a press runs more than two | O-439, O-426 (choice 23 C), O-254, O-280, the prototype on `bl/slider/proto`, O-446's floating growth | +789 / +3,639 |
| 5 | With `valueText`, the value said above the end being changed while held or tabbed to; in from 0.9 with its fade, out by fading at scale 1 | O-254 ("a value readout"), DESIGN §8.3 | +319 / +241 |
| 6 | No lens and no veil on a held slider, with or without `loupe`, which does nothing (deprecated; the name goes in 12.0.0); no inline `z-index` raise | F-10 (W-B.18's "Deleted" list, the internal half), O-426 ("the old loupe stays removed"), row 223 | −446 / −1,178 |
| 7 | Under Reduce Motion nothing lands in one frame: a step glides over 100 ms on an ease-out, and every colour the slider changes (the press, a site's fill colour, the ink, the spectrum's ring) fades over 100 ms | G-5 in both modes, DESIGN §5.3, the owner's "nothing changes instantly" | +45 / 0 |

**Bytes in all** (`witness/bytes.mjs`, `results/bytes.json`: the sheet minified by lightningcss, the component compiled by Vue's SFC compiler with its template inline and minified by rolldown, each gzipped at level 9): the sheet 2,291 → 3,142 B (+851 B), the component 6,083 → 8,891 B (+2,808 B). Round 3 adds 131 B of sheet and 2,187 B of component to round 2 (+720 / +621), all in row 4. The script is most of it: the mask mapping (reading each masked ancestor's layers and writing them onto the body), the hit tests (the margin's, and the thumb under a press that reached the root), the anchor's name and the transform-animation check, the two paths, and the content box's insets. The sheet adds the anchored placement, the margin's reach, the masked body's clear room and the probe's rule. Rows 5 and 6 move by a few bytes because row 4 changed under them. `LabeledSlider` gains two prop defaults, a few bytes; the byte script cannot compile it from git objects (its props' types resolve across files), so it is not priced. The study priced C at +43 B of sheet over BL's build with BL's removals credited apart (−776 B of sheet, −1,525 B of script). This build is O-439's floating form, which the study did not price, and row 6 is the removals it credited, so the figure to compare is the total above, not a per-row match. A slider at rest runs none of the new script: the frame loop, the mask reads and the hit tests run only while it is in use (`idle`: 8 to 10 ms of script a second on an idle page with a slider tabbed to, in Chromium, with no layout and no restyle).

**Kept from 11.2.x**:
- the 44 px coarse box and LF-57's direction wait (`tap`, green on both). On `swipe`, both pages scroll and hold the value, and v11.3.0 is red only because its ground does not grow;
- each thumb's own 44 px target (`coarse-target` and `slider.touch-target.browser`; row 1 moves it by `translate`, and `layout` at 390 reads that);
- the focus ring's clock (`ring`) and a range's end ring (`endring`);
- the named slider's hidden form input (`form`, the G-FORM gate).

## Witnesses

`witness/probe.mjs`: one browser per run, a new context per cell, every context and the browser closed in a `finally`, the static server stopped on exit, the results written as each row comes. Each cell runs light and dark, at 1440 with a mouse and at 390 with touch, and under Reduce Motion where its row moves (a cell that only means something at one width says so). The pages are `witness/harness.{html,ts,css}`, built by `vite.config.mjs` against the tree's sources (`build-harness.sh <branch> <name>`, 2026-12-15): `base` from `base`, `r2` from `cure2` (round 2), `cure` from `cure3`. Every cell reads v11.3.0 and the round-3 cure; the five round-3 cells also read round 2. Runs: `witness/chromium-run.sh` (`guarded`, the browser pool) and `witness/webkit-run.sh` (`guarded --exclusive webkit`, in two runs, `webkit-a` and `webkit-b`). The Chromium run's `scroll` rows, and its `forced` and `idle` rows, come from a second run (`results/chromium-extra.json`): in the first, the second scroll of each pair pressed Tab again, which took focus off the slider, so that scroll read a slider at rest.

Results, `results/chromium.json` and `results/webkit.json` (2026-12-15, `cure3` at `1c31f10`; each count is forms passing, out of light and dark, 1440 and 390, and Reduce Motion where the cell runs it; "not run" is a cell that does not read that page):

| cell | row | engine | v11.3.0 | round 2 | cure |
|---|---|---|---|---|---|
| layout | 1 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| travel | 1, 7 | chromium | 0 green / 8 red | not run | 8 green / 0 red |
| form | 1 (keep) | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| fill | 2 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| track | 2 | chromium | 2 green / 2 red (red: light 1440, light 390) | not run | 4 green / 0 red |
| press | 2 (keep) | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| pressfade | 7 | chromium | 2 green / 2 red (red: light 1440 reduced, dark 1440 reduced) | not run | 4 green / 0 red |
| thumbless | 3 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| knobs | 3 (keep) | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| float | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| drift | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| tween | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| reduced | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| ring | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| swipe | 4 | chromium | 0 green / 2 red | not run | 2 green / 0 red |
| tap | 4 (keep) | chromium | 2 green / 0 red | not run | 2 green / 0 red |
| readout | 5 | chromium | 0 green / 8 red | not run | 8 green / 0 red |
| ground | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| spectrum | 3 (keep) | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| fold | 4 | chromium | 0 green / 2 red | not run | 2 green / 0 red |
| neighbour | 4 (keep) | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| lens | 6 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| counts | 4 (reading) | chromium | 2 green / 0 red | not run | 2 green / 0 red |
| endring | 4 (keep) | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| labeled | 4 | chromium | 0 green / 4 red | not run | 4 green / 0 red |
| follow | 4 | chromium | 4 green / 0 red | not run | 4 green / 0 red |
| composite | 4 | chromium | 2 green / 2 red (red: light 1440, dark 1440) | not run | 4 green / 0 red |
| masks | 4 | chromium | 0 green / 4 red | 0 green / 4 red | 4 green / 0 red |
| cover | 4 (keep) | chromium | 4 green / 0 red | 0 green / 4 red | 4 green / 0 red |
| ringcut | 4 | chromium | 0 green / 4 red | 0 green / 4 red | 4 green / 0 red |
| padded | 4 | chromium | 0 green / 4 red | 0 green / 4 red | 4 green / 0 red |
| scroll | 4 | chromium | 4 green / 0 red | 0 green / 4 red | 4 green / 0 red |
| forced | 4 | chromium | 0 green / 2 red | not run | 2 green / 0 red |
| idle | 4 (reading) | chromium | 2 green / 0 red | not run | 2 green / 0 red |
| layout | 1 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| travel | 1, 7 | webkit | 0 green / 8 red | not run | 8 green / 0 red |
| form | 1 (keep) | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| fill | 2 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| track | 2 | webkit | 2 green / 2 red (red: light 1440, light 390) | not run | 4 green / 0 red |
| press | 2 (keep) | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| pressfade | 7 | webkit | 2 green / 2 red (red: light 1440 reduced, dark 1440 reduced) | not run | 4 green / 0 red |
| thumbless | 3 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| knobs | 3 (keep) | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| float | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| drift | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| tween | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| reduced | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| ring | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| swipe | 4 | webkit | no reading (a held touch needs CDP in Playwright; WebKit reads the tap b) | not run | no reading (a held touch needs CDP in Playwright; WebKit reads the tap b) |
| tap | 4 (keep) | webkit | 2 green / 0 red | not run | 2 green / 0 red |
| readout | 5 | webkit | 0 green / 8 red | not run | 8 green / 0 red |
| ground | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| spectrum | 3 (keep) | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| fold | 4 | webkit | 0 green / 2 red | not run | 2 green / 0 red |
| neighbour | 4 (keep) | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| lens | 6 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| counts | 4 (reading) | webkit | 2 green / 0 red | not run | 2 green / 0 red |
| endring | 4 (keep) | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| labeled | 4 | webkit | 0 green / 4 red | not run | 4 green / 0 red |
| follow | 4 | webkit | 4 green / 0 red | not run | 4 green / 0 red |
| composite | 4 | webkit | 2 green / 2 red (red: light 1440, dark 1440) | not run | 4 green / 0 red |
| masks | 4 | webkit | 0 green / 4 red | 0 green / 4 red | 4 green / 0 red |
| cover | 4 (keep) | webkit | 4 green / 0 red | 0 green / 4 red | 4 green / 0 red |
| scroll | 4 | webkit | 4 green / 0 red | 4 green / 0 red | 4 green / 0 red |
| ringcut | 4 | webkit | 0 green / 4 red | 0 green / 4 red | 4 green / 0 red |
| padded | 4 | webkit | 0 green / 4 red | 0 green / 4 red | 4 green / 0 red |
| forced | 4 | webkit | no reading (Playwright emulates forced colours in Chromium only) | not run | no reading (Playwright emulates forced colours in Chromium only) |
| idle | 4 (reading) | webkit | no reading (Chromium's performance metrics only) | not run | no reading (Chromium's performance metrics only) |

Notes on the cells:

- `layout`: Chromium's `LayoutCount` over a second of a playing value, and the thumb's and fill's layout boxes on every frame. WebKit has no layout counter in Playwright, so there the cell reads the boxes alone. The frame loop runs only while the body floats, and it reads; a playing slider at rest runs none.
- `track`: the 3:1 law is light's (row 188); dark is read and passes on both.
- `float`: two fixtures stand for atlas's Filters body: a slider at the inline edge of an `overflow: auto` scroller, whose `scrollWidth` stays its `clientWidth` while the ground is grown, and one in a clipping card (`contain: paint; overflow: hidden`), where the grown ground shows past the card's edge. In both the root's box does not move.
- `press`, `knobs`, `spectrum`, `form`, `tap`, `neighbour`, `endring`, `cover`: keeps, green on v11.3.0 by design. `cover` is red on round 2, which took the bar's presses.
- `pressfade`, `travel` under Reduce Motion: row 7's reds on v11.3.0 (the press's colour and a step each land in one frame there).
- `swipe`: a held touch needs CDP, so WebKit gives no reading; WebKit reads the tap. For the same reason `float` at 390 holds a finger in Chromium and the mouse in WebKit.
- `fold`: a resting mouse is a fine pointer's, so the cell runs at 1440 (at 390 the coarse root is 44 px tall and the hover ground lies inside it).
- `follow`: green on v11.3.0, where nothing floats and the track never leaves the root.
- `composite`: v11.3.0 reads red at 1440 here, and not for a float: its own hover paint on the gold fill moves 23 to 24 there, as a tween, and the cell reads only the settled pixels. The masked group floats on the cure, with its pixel unchanged.
- `masks`: the fill's pixel in a port's fading foot is read at rest and under a resting mouse, with the slider floating; it moves by 0 to 2 in both engines, where an uncarried mask would show the fill whole.
- `cover`: the floating slider still paints over the bar on the cure (the bar's pixel at the slider's centre reads the fill's, 28,25,23 in light, where v11.3.0 reads the bar's 200,30,30); question 8.
- `scroll`: Chromium reads the composited frames. On the cure the gap holds within 1 px in the wheel scroll, idle and busy, and in the swipe; on round 2 it moves by up to 23 px idle and 71 px busy at 1440, and by 7 to 8 px in the swipe. v11.3.0 floats nothing, so its gap holds. WebKit reads the page's animation frames only, and there round 2's script-placed track holds its slot as well as the cure's anchored one (green on all three pages): the page's own frames cannot show a compositor's, so WebKit's `scroll` speaks for neither (Not run).
- `forced`: Chromium only. With the slider held inside a masked port, the pixels 30 px off the track on three sides do not change: the masked body's clear room is not drawn. v11.3.0 is red there because nothing floats.
- `idle`: Chromium only, a reading. It is green on v11.3.0 because nothing runs there.
- `counts`: a reading, not a verdict (below).

Unit files on the cure, each run on its own (`guarded --light`, vitest, `--maxWorkers=2`, on `r3-dev`, whose tree is `cure3`'s):
- every file in `tests/components/ui/slider` (13, 74 tests, among them `expand.test.ts`'s two changed cells: the body takes no pointer and the margin's reach takes it while in use; each slider's anchor name is its own and is its body's `position-anchor`);
- `slider.contract`, `slider.stream`, `slider.range-end-ring`, `labeled-field.contract`, `coarse-target` (with the slider files above, 18 files, 114 tests);
- `focus-visible`, `focus-veil`, `glass-subtlety`, `no-overshoot-past-panel`, `radius-role-canon` (its one expected fail), `slider-cursor-affordance`, `slider-thumb-bg`, `track-well-fold`, `typed-track-seam`, `token-hygiene`, `orphan-css-partial` (11 files, 164 tests and the expected fail).

All pass. `vue-tsc --noEmit -p tsconfig.src.json` is clean. Browser files (`witness/units-browser.sh`, `guarded`, one file at a time, on `cure3`; `results/units-browser-{chromium,webkit}.log`): `slider.touch-target` 4/4 and `shadow-root` 76/76 in Chromium and in WebKit (its Slider scene tabs to a slider in a shadow root and presses its thumb, which the floating body's press path hands on), `slider.size-tokens` 3/3 and `liquid-fill.tint-tween` 3/3 in Chromium (those two read Chromium only). `tests/public-surface.spec.ts` needs a built `dist/`, so it is the release seat's.

## The press legs, re-counted with the fill-ink press sign

The 2026-12-04 11:57 ruling makes a held slider show its press in its fill's ink: the fill's press plate is a leg of every press. Read on the real sheet (`counts`, 1440, the transitions a press starts; Chromium and WebKit read the same lists):

| Slider | Hover | Press | `data-motion-count` |
|---|---|---|---|
| Single value, thumbless (the default) | 1: the ground to g/2 | 2: the ground, the ink | none |
| With `valueText` | 1 | 3: the ground, the ink, the readout (its opacity and scale are one appearance) | 3 |
| With `knob` | 1 | 3: the ground, the ink, the knob's `scale` (the knob's own plate moves with the fill's, one sign) | 3 |
| With `knob` and `valueText` | 1 | 4 | 4 |
| A range (knobs by default) | 1 | 3, derived from the component's count (the cell reads a single value) | 3 |
| The spectrum | 1 | 2: the ground, the ring's held shadow (derived, not read by the cell) | none |

Under Tab, round 2 grows a range's focused end alone, so Tab on a range starts the ground and one knob, where round 1 grew both (read from the sheet, not by the cell).

DESIGN §8.3 counted C at two on a press, three with a knob and a readout, before the ink sign. The ink sign adds one to every row, so G-3's named exception (a knob and a readout, three) now runs four, and a range runs three. The default slider stays at two. The owner's question is below.

## Finer travel

The owner's word for the view was "granular" (O-254), and the slider owner read of 2026-11-12 left finer travel open (its question 3; F-33). This build does not cover it. The expanded view makes the control bigger to see and to hold (a md band of 20 px grows to 36 px), lets the drag run 8 px past either end, and says the value. The body floats at the root's own size, so a pixel of pointer travel changes the value by exactly what it does at rest. Finer travel needs the Slider to own the pointer-to-value mapping, which reka does not expose (W-B.18 OQ-3). It could take three forms: a lower gain while held, a longer track while held, or a slow-down as the finger moves away from the track. Default: it stays its own piece of work, shown to the owner before any code.

## F-10, W-B.18's removals

Each of these is done here and is internal (no public name removed):
- reka's `SliderRange` (row 1, replaced by the lane and a plain fill);
- the fill's `glass-liquid-fill` class, its rim, the groove's inset line (round 2 removes it from the track; round 1 left it painted) and the warm capsule default (row 2);
- the thumb's own paint (row 3: the knob is a child that takes no pointer);
- in the Slider (row 6): the lens, its template, its ~145 lines of sheet, `writeLoupeGeometry` and `writeLoupeValue`, the veil's mount, `writeVeilCentre` and its scroll listener, the inline `z-index` raise, and `useDragVelocity`.

Left for 12.0.0 (BM-9, Z-2): the `loupe` prop's name, now deprecated and read by nothing. `useDragVelocity` stays exported. With the Slider gone it has no caller in the library, which BM-9's census should read. The veil register keeps one composer, the modal scrim (`focus-veil.test.ts` now says so); its second composer or its removal is the veil register's own question.

O-61's R-2 (the spectrum's fill hook, "the timeline is always greyed out") has no site left at its live line: keyframes' timeline is a scrubber, and the only spectra are value.js's channel sliders and extract ramp, which want no fill. The spectrum's mark stays its ring (BM-5.md; the thin line is F-9, B22's design, not built).

## Stacking

- **The dock redesign** (RULINGS-10, ORCH-LINES-10; not in 11.3.0). The cure changes no file under `src/components/dock`. The Slider still calls `useOptionalDockContext`, `useHoldToken` and `useDockHold` exactly as v11.3.0 does; RULINGS-10 keeps rc.4's slider rows on `useDockHold.ts` ("kept"). If the redesign changes those signatures, the Slider's calls move with it. What the redesign does to a dock's box does reach a slider in it: a dock that springs, folds or splits moves the slider while it may be in use (daraksha's and keyframes' scrubbers sit in docks). The floating body is anchored to the root, and Chromium's anchor follows a dock's transform frame by frame. WebKit's does not follow a running transform animation, so while one runs on an ancestor the loop places the body by script (`moving`; `follow`'s sliding wrapper reads 0 px in both engines). The body carries the dock's opacity, filters and masks, so a dock that moves, fades or feathers its edge carries the floating slider with it (`follow`, `composite`, `masks`); only a blended dock keeps it in the page (question 7). A layer the redesign draws over a slider (a split's seam, a fold's cover) takes its own presses there (`cover`). A slider inside a dock or an auto popover floats as a manual popover: it closes nothing, and a press inside it is inside its auto ancestor, so the ancestor stays open.
- **BM-6** (11.4.0, the presentations' exits): a sheet or a dialog that fades out with a slider tabbed to now fades the floating slider with it on every frame, and one that slides out by a transform carries it (anchored in Chromium, by script in WebKit while the slide runs). One that leaves by `display: none` or unmounts lands it at once with its ancestor, as today.
- **ORCH-LINES-10 item 8** (the shadow-root reads): the Slider already reads focus through `deepActive`. Row 4's reduced ring and the margin's reach need no registered property, so a sheet adopted in a shadow root draws them. The anchor name is set on the root inside its own tree, where anchor names are scoped, and the press tests ask the root's own shadow root what lies under a point. The ancestor read walks the flat tree (a slot, then its shadow tree, then the host), so a slider slotted into a faded or masked shadow host carries the host's opacity and mask.
- **R70-5** (a token for the Slider's fill, ORCH-LINES-10 item 9): row 2 makes the default fill `--accent-color` through the internal `--slider-fill-ink`; a site's input stays `--slider-range-bg`. If R70-5 ships a public name for the default, it takes `--slider-fill-ink`'s place in one line.
- **BM-3** (11.4.0, P6's reduced-motion rule and the spring tokens): the sheet reads `--spring-present`, `--spring-press`, `--ease-out` and the durations by name, so BM-3's curves reach it unchanged. Both waves may edit `tests-visual/release-11-1-1-reduce.spec.ts`; row 7 rewrites only its `still` cell.
- **BM-14** (the discrete slider) builds on this sheet; BM-4's mark does not touch the Slider.
- **Earlier releases' visual specs** read the old slider and are not run in CI (CI runs vitest only): `release-10-1-5.spec.ts`'s c1 lens half (row 6), the thumb-paint and fill-tint reads in the 10.1.5 critic specs (rows 2 and 3), and 11.1.1's `still` cell, which row 7 rewrites to G-5's reduced form. The release seat reads which of them still bind at BM-R1. `scripts/release.sh` runs `test:browser` before a tag; the slider's four browser files pass on the cure (above).

## The owner's questions, with the defaults the build ships

1. **Four motions on one press.** A slider with a knob and a value readout starts four on a press (the ground, the press in the fill's ink, the knob's growth, the readout); a range starts three; the default slider two. Cut one? *Default: all four stay, each named by you or by the press ruling, and the slider says how many on its root.*
2. **Reduce Motion.** Until now a slider under Reduce Motion landed a key step, its press and a colour change in one frame. This build glides a step over 100 ms and fades its colours over 100 ms, and the grown ground fades in at its full size, g, whether a press, Tab or a resting mouse brought it (a mouse's g/2 would need a second ring and a jump between the two). *Default: the short glide and the fades ship, with the ground at g.*
3. **Finer travel.** The view is bigger, not finer: a pixel moves the value by what it did before. *Default: finer travel stays its own piece of work, shown to you before code.*
4. **The lens.** No held slider raises the lens or frosts the page any more; `loupe` does nothing and its name goes in 12.0.0. No site sets it today. *Default: as built.*
5. **The colour slider's mark.** It keeps its ring; the thin capped line waits for its design. *Default: the ring.*
6. **Knobs.** Every site's single-value sliders lose their knob unless the site sets `knob`; the letters in SITES.md ask each site which want one. *Default: thumbless where no site asks.*
7. **A slider in a blended group.** A group's mask (a scroll panel's fading edge, glass's FadingScroll, a Configurator's controls, a card's scroll host, atlas's Filters body) now follows the slider into the top layer, so a slider there floats and grows, and one in the fade stays faded. A blend (`mix-blend-mode` on an ancestor) mixes the whole group with what lies under it in the page, which a layer in the top layer cannot reach, so a slider in a blended group keeps its resting size while in use, and only a knob grows on a press. No site's slider sits in a blended group at its live line, and glass blends only overlays (grain, gleam, chips), never a slider's container. *Default: a blended group keeps the slider in the page.*
8. **A slider partly out of view, or under a layer of the page.** O-439 says the floating layer is not cut by an ancestor's clip. So a slider half under a panel's edge when a mouse comes to rest on it shows whole while in use, and the hidden part appears in one frame. A slider in use that a sticky bar, a toast or a sheet's edge comes over (a slider tabbed to, then scrolled under a bar) is drawn over that layer while in use. Presses there go to the layer, not the slider: the floating track takes no press over the slider's box, and its margin takes none where the page has something over the slider beside it. Carrying the clip outward by g would keep the grown ground and cut the rest, but it would also cut the readout above a slider at a panel's top, and hiding a covered slider would make it vanish in one frame. *Default: as O-439 says, not cut, and drawn over a layer that comes over it while in use; presses go to whatever the page shows on top.*
9. **Browsers without anchoring.** Chromium 125 and later and Safari 26 and later anchor the floating track to the slider, so it stays on its slot through a scroll. Glass also supports older browsers that don't anchor, Chromium 120 to 124 and Safari 17 to 18 among them (Safari 16.4 has no popover, so nothing floats there at all). In those the loop places the track by script, as round 2 did, and a fast scroll can leave it a frame or two behind its slot (read on round 2's cure, which places it that way everywhere: up to 23 px off its slot in a 1,400 px/s wheel scroll in Chromium, and 70 px with a busy page). Landing the track while the page scrolls would end that, but the grown ground would then vanish in one frame. *Default: placed by script there, as O-439 allows ("JS positioning where anchor positioning isn't usable").*

## Not run

- WebKit's composited frames: Playwright's WebKit has no screencast, so `scroll` reads WebKit on the page's animation frames, where the anchored track holds its slot, which cannot show what Safari's scrolling thread draws. Safari scrolls off the main thread and anchors per the same specification; one look on an iPhone and on a Mac trackpad would settle it.
- A carried mask through a compositor scroll: the loop places a carried mask from the page's thread, so while the page scrolls a masked port, the fade drawn on a floating slider can sit a frame behind the port's edge. The band itself is anchored and stays on its slot. The fade's edge was not read.
- The browsers without anchoring (question 9) were not run; Playwright's builds anchor.
- The rewritten `still` cell in `tests-visual/release-11-1-1-reduce.spec.ts`: it needs the demo's dev server and the visual suite's GPU path. The probe's `travel` and `pressfade` cells read the same two behaviours under Reduce Motion in both engines.
- `tests/public-surface.spec.ts` (needs a built `dist/`).
- The floating body's place in a shadow root (Home Assistant's case): `shadow-root.browser.test.ts`'s Slider scene tabs to a slider and presses it there in both engines (above), which exercises the press path, and a plain anchored popover in a shadow root landed on its anchor in Chromium while building; no cell reads the Slider's own floating place or grown ground there. Home Assistant's letter asks for the read on its own page.
- Forced colours beyond `forced`: the sheet's forced-colours arm for the ground and the rings was read by the round-1 critic in Chromium; this round reads only that a masked body's clear room stays clear. Playwright emulates forced colours in Chromium only. More contrast was not run.
- atlas's own Filters body: the `masks` and `float` fixtures model it (its mask rule copied from `FilterPanel.vue`); atlas's letter asks for the read on the candidate.
- The held strips (`strip-held-{light,dark}.png`, BM-5.md's proof): not re-shot; the cells read the same states by pixel and by computed style.
- VoiceOver's order on an iPhone and a Busy-page look at a knobbed slider (optional in BM-5.md).
- G-2 (the clip as a 200 ms effect) is read by `tween` and `fold`; G-3 by `counts`; G-5 by `travel`, `pressfade`, `tween`, `reduced`, `readout` and `ringcut`. No other part of the demo was run for G-5.
