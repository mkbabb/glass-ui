# Engagement, weight and defaults: landing record, round 3

- Seat: build, rounds 1 to 3, `claude-opus-5-6`.
- Base: the tag `v11.4.0` (`380ec2b57`); `v11.4.1` isn't tagged. One tree, `trees/w`, its own git root, `node_modules` a link to 11.4.0's. Its commits are its own and reach no branch of the repo.
- `cure.patch` (197,604 B, 21:20:47) applies to `v11.4.0`, and the nine patches in `rows/` (same time, no file shared) give the same tree in any order.
- Nothing under `src/components/dock/` is edited. No public name is removed, renamed or given a new meaning, so there is no MIGRATION line.

## Round 2's three items, and how each was cured

1. **A second crossing begun before the first ends.** `useRouteTransition.ts` holds one owner of the page. A new call first takes back everything the last one wrote (names, side, place, page mark), then writes its own; from then on the old call writes and clears nothing, even when its update runs late or its end comes after. A name is taken back only while it is still the one the call wrote. Two faults beside it went with the same cure: a site's own `view-transition-name` was lost when its crossing was interrupted, and a window that was both source and destination kept the helper's name after the end. `route` has 12 new cells: back over forward, forward over back and forward over forward, at 120 and 300 ms, in both writing directions. Round 2's cure fails all 12 (no slide, no leaving card) and 11.4.0 fails them too. Four unit cases stand beside them, one of them the late update.
2. **A throw let go on its rest, or past it.** `landingVelocity` gives such a body no speed: only speed toward the rest is kept, and that is still held to ω × distance. It is one rule for the three bodies, so a sortable row thrown past its slot turns back at once too; the critic allowed that row to keep its speed, and one rule was the simpler thing to state. The Sheet applies it at the release alone. A sheet the model turns round mid-way, or whose close the host refuses, keeps its speed through the turn, as in 11.4.0. `throws` has 10 new cells (the tabs let go at the last stop and 30 and 60 px past it, the Sheet at its top stop at two speeds, light and dark). On round 2's cure all ten fail, by 10.9 to 20.7 px; on 11.4.0 all ten fail, by 11.7 to 21.2. `hard-throws.test.ts` has six new cases and `landing.test.ts` four new lines.
3. **The letters.** Every one was read again against the site's own uses, and `sites-census.txt` is the new count. The held field is now told to keyframes.js and Home Assistant alone (three fields there), and value.js, atlas and fourier-analysis no longer hear of it. The Sheet's landing is told to every site with stops: keyframes.js, atlas, sci-report, gaggle, Home Assistant, speedtest and parkway. The same read found more to put right:
   - slides was told of a status dot and of titles that change. Its only dot is in a parked deck, and its type is its own.
   - sci-report was told of a badge and a primary Button it doesn't mount; atlas of a primary Button; daraksha of titles that are hidden or its own.
   - A ToggleGroup's off words now read `--muted-foreground-strong`. atlas, sci-report, Home Assistant, slides' parkway deck, parkway and the invitation set `--muted-foreground` without it, so those words leave the site's ink. Each letter names the line, and so does the changelog.

The critic's notes: a NumberField hears the release on the way down, so a page that stops `pointerup` no longer leaves it held (`bound`, two new cells, red on round 2's cure at 42.4 px). `harness/webkit.sh` is executable. **StatusDot's drawing is fainter in light:** its tick, ring and bar read 3.74:1 against the quieter fill, from 4.9:1, by the critic's `glyph.mjs`. That is over the 3:1 a graphic needs, and the drawing is what tells online from success.

## Round 1's eleven items, and how each was cured

1. **The mark landed on parts nobody pressed.** `engageMarks.ts` now stops at the first element that carries a `data-engagement` or is a site's own control (a button, a link, a field), and marks it only when it is `pressed`, `chosen` or `disclosed`. `disclosed` moved to ExpandableContainer's two buttons. The three pointer cases are in `engage-marks.test.ts` and in the `parts` group.
2. **Pressed parts without a class.** Stamped: the Dialog's and Sheet's close, DataTable's sort button and its selectable rows, Chip's remove, the Configurator's preset tiles and reset, the select scroll buttons, the Blob's press surface, a hint's own button (all pressed or chosen), and the sortable, detent and curve handles (`dragged`, so they are followed and not marked). An `interactive` Constellation says `pressed`, a FourierField `held`. `engage-ladder.test.ts` now parses every template and asks each native control, each pressable part of reka-ui and each interactive role for a class, and refuses `ambient` on one; three plants show it bites.
3. **Two marks on a pager.** `showPressOn` tells the one writer that the pip draws the button, so the pip alone is marked. Vue writes none.
4. **A NumberField with nothing left to step.** `hold()` reads the step button itself (`:disabled`, so a fieldset counts). Ruled: a bound reached under the hand keeps the field held until the hand leaves, as a Slider at its end does. The `bound` group has all three cells.
5. **The leaving card in a right-to-left page.** The old picture is laid from the box's left and top, which is what the script measures from. The `place` group reads its painted box on the first frame.
6. **The grammar without `routeTransition`.** The box stands still only when the helper has written the old card's place (`data-route-placed` on the root). Otherwise it travels as in 11.4.0, on the crossing's clock. CSS alone can't know the old place, so a hand-run crossing between two sizes still travels: keyframes.js's letter and the changelog now say so.
7. **The release rule had no biting test.** `hard-throws.test.ts` throws a detented Sheet, a sortable row and a dragged plate at a rest close by, each through its own code. With 11.4.0's file put back under each, the Sheet reaches 1.53 where 1 is its rung, the row 7.9 travels where 1 is its slot, and the plate 162 px where 100 is its centre. In the browser, `throws` adds a Sheet cell; 11.4.0 passes its rest there by 62 to 90 px.
8. **The gradient gate.** It reads class strings and scripts too, with a plant for each. Two colours on the Badge fail it. New on the list: ScrollProgressRim's spectrum and the aurora's still ground. The page shows the owner every fill the list calls his.
9. **WebKit.** See the table.
10. **The merged patch.** Rebuilt over material-minor (18:50:11) and a11y-minor (19:46:48), and the merged column was read again; see the last sections.
11. **OQ-14 as gates.** `states` fails on both now. The bounds are below.

The notes: the page has the 370 ms clock, `dock-in` fades for 150 ms under Reduce Motion, `fade` reads the reduced crossing, the radius count is `tests/styles/radius-budget.browser.test.ts` (run by `npm run test:browser`), and DESIGN.md gives the new weights.

## What each row did

| row | patch | what changed, or why it closed |
| --- | --- | --- |
| §1, the design pass | `page/index.html` | The owner's four questions (OQ-1, OQ-3, OQ-6, OQ-8) and the length of a page crossing, in light and dark, each with its default, and two looks read by measurement. |
| §2.2's motion half | `rows/03` | `.liquid-enter` rises 0.5rem and fades on `--spring-present`; stretch and blur rest at none. The overlay, menu and native top-layer blurs rest at 0px; `metric-swap` and `dock-in` drop their scale. `.is-cel` and every token stay, for restraint-1200. |
| Route clocks (O-228, O-242, O-249) | `rows/04` | `--route-page-clock` (370 ms) and `--route-page-exit-clock` (222 ms). A lateral crossing enters from the side at 1, -1, 0 and unset, and mirrors in RTL. With `routeTransition` the window's box doesn't travel, since it writes where the old card stood. `page: true` slides the page where there is no window. |
| Z-17, W-J.2 | `rows/08` | `engageClasses.ts` (57 directories, nine classes), `data-engagement` on every part a hand presses or drives, `engageMarks.ts` as the one owner of `data-press`, `data-held` and `data-engaged`. A `data-press` a site wrote on its own control is left alone. The held grow is on NumberField, ×1.06 on the block axis after 120 ms. |
| Release rule, OQ-4 | `rows/05` | `landing.ts`: a release is critically damped, its speed toward the rest held to ω × distance, and any other speed dropped. Read by the sortable row, the tabs plate and the Sheet's detents. |
| BJ's engagement rows | none | Closed, below. |
| OQ-1 | `rows/08` | Moves with the page, block axis only (the default). |
| §2.4, weight | `rows/01`, `rows/02` | Display, heading and title 400, and every other label above 500; Metric's one voice; StatusDot's quiet tone. |
| §2.5, budgets | `rows/09` | Gradients: a unit test over sheets, class strings and scripts, with a named list. Radii: a browser test over the built demo, with a named list. |
| §2.6, O-208, O-209 | `rows/06`, `rows/07` | One stroke, preset drawings and `presets` on EasingPicker. A ToggleGroup item that is off takes the stronger muted ink. |
| O-210 | none | 11.4.0 met it. |
| O-278's defaults half | none | Closed, below. |

## What 11.4.0 had already met

- **Overlay enters and exits.** `145cba511` put every entrance on `bloom`, with no overshoot; 40 of 40 overlay cells pass on the base in Chromium. That later ruling stands over W-R.1's `--spring-present` for overlays, under OQ-7's own default (a longer clock with no overshoot). OQ-7 closes.
- **A fade under Reduce Motion:** `189591155`. **The root group's clock:** `d4201d739`.
- **ToggleGroup's selected weight:** `cc13da049`. Its chip tint is not on the item in 11.4.0.
- **O-210:** `dd734080e`; the two asides are the same width in all 4 cells on the base.
- **The Slider's held state:** its expanded view (`c4177dd22`, on by default by the owner's ruling) replaces a grow, so the Slider gets none. A held Slider already moved with the page.
- **A commit is the state's own change, and a mount plays nothing:** 4 of 4 on the base.
- **G9's one tab register:** the picker already uses SegmentedTabs.
- **G5** outside the dock: active is at least as far from hover as hover is from rest, in every cell on the base. In dark a ToggleGroup item had no hover fill; material-minor adds it.
- **Not met, though booked as shipped in 11.2.0: O-344, Metric's voice.** 11.4.0 still had capitals at 550, Fira Code at 650 and a `3ch` box. It is finished here.

## The questions, ruled

| | ruling | by |
| --- | --- | --- |
| OQ-1, OQ-8 | the defaults, built | the owner's to change, on the page |
| OQ-3, OQ-6 | the defaults; the deletions are restraint-1200's | the owner's to change, on the page |
| OQ-4 | At an ordinary throw 11.4.0 passes its rest by 0.35 px at most. At a hard one, close to the rest, a sortable row passes it by up to 27 px and a Sheet by 90. The row's own arithmetic says 20 % of the travel at a speed of 40 travels a second (`harness/throw.mjs`), so the release row is replaced, as the default says. | measured |
| OQ-5 | `--spring-press` stays: `useLiquidPress`, `btn.css`, `base.css`, `mark.css`, the sortable row and the dock read it. Timeline's `useLiquidFlex` follows the fill's travel, not a press, and stays. restraint-1200 reads it again after its deletions. | read |
| OQ-7 | closed, above | measured |
| OQ-9 | 500 stays; the primary Button, the Badge and the Avatar's initials come down to it | rule |
| OQ-10 | 35 % of the hue over the muted ink, read on the capture. The default's bound, the focal ink's own chroma, is 0.006 and leaves no hue at all, so the bound is 0.09. Online reads 0.076 in light (0.181 before), and 4.49:1 on the page. | measured |
| OQ-11 | the grid row: 20 rows at 4× CPU, no frame over 20 ms, longest 10 ms (15 ms with a height). For the 12.0.0 lane that builds it. | measured |
| OQ-12 | already ruled in the wave | |
| OQ-13 | 53 of 68 stories draw three radii or fewer at 1440. The budget stands, with the 15 others listed in the test. | measured |
| OQ-14 | **G5:** a control names what tells its active state. A fill stands 0.02 or more in oklab from rest and from hover (ToggleGroup, a quiet Button, Chip); a line stands 3:1 against the ground (the tabs, whose dark fill is only 0.0115 from it, but whose line reads 4.2:1 or more). A control with no hover fill says so (the tabs, Chip), and one with a fill keeps active at least as far from hover as hover is from rest. **G6:** a plate's alpha is 0.75 or more. In dark its fill stands 0.03 or more from the page; in light its weakest edge does (0.038 to 0.107 on the merged tree). With the fills, lines and shadows taken off, all 4 cells fail. | measured, for the critic |

## Closed with a reason

- **FM W5's idle breath, ASK-27, A11.** Under `restraint.md` nothing moves at rest but the ambient pictures, and W-B.17's R-10 built two forms of a breath and cut both. A11 is answered by the engagement classes.
- **P-EX3 #67b.** No record on disk states it apart from its booking with W-J.2. What W-J.2 carries is the register built here. If a text turns up, it is a new row.
- **W-ENGAGE-AFFORD's grow.** Built as §2.3's held grow, not as a class on hover or focus.
- **O-278's defaults half.** W-B.17 leaves the plate's strength to the owner (its R-4), and the plate itself is booked in 12.0.0. No part here reads it, so a default now would paint nothing.
- **K9's SubPaneHeader** isn't in glass; the name greps nowhere in `src`.
- **G12 and G6's plates** are material-minor's F-19, ahead in the order. They fail on 11.4.0 and on this patch alone, and pass on the merged tree, so nothing is built twice.

## Rulings this seat made, for the critic

1. **A static part carries no `data-engagement`.** W-R.1 stamps every root. A mark that says "nobody presses me" on 25 directories has no reader, so the table says it and the page doesn't.
2. **A page slide is asked for (`page: true`).** daraksha calls `routeTransition` with no window, names its own pages, and leans on the root pair staying cut. Sliding by default would move its ground.
3. **The lateral clock goes from 210 to 370 ms,** the entrance's row. The owner asked for "smoother, like a page transition"; daraksha's own crossing runs 382 ms.
4. **An error keeps its full hue.** O-220 names online and warning.
5. **A Toast's title takes the body size,** because at one weight it would have matched its description.

## The witness

`harness/build.sh <label>` builds the scenes page over the tree as it stands, into `trees/out/<label>`. Each line prints passes and cells, and exits 1 on a failure. A group list can replace `all`.

```
harness/build.sh cure5
~/.claude/guard/guarded --timeout 25 -- node harness/witness.mjs cure5 chromium all
~/.claude/guard/guarded --timeout 25 -- node harness/witness.mjs merged6 chromium states states    # the plant: must fail
harness/webkit.sh cure5 all
~/.claude/guard/guarded --exclusive webkit --timeout 40 -- bash harness/webkit-queue.sh   # round 3's reads, one hold of the lock
harness/table.py                       # this table, from the readings
npm run demo:dist:build && npx vitest run --config vitest.browser.config.ts tests/styles/radius-budget.browser.test.ts
harness/merge.sh                       # branch `try`: the tag, the lanes ahead, this patch
python3 harness/patches.py             # cure.patch and rows/
```

The page's frames come from `frames.mjs`, `frames2.mjs`, `frames3.mjs` and `extras.mjs`. Unless named, a group runs light and dark, 1440 and 390.

| group | gate | cells | 11.4.0, Chromium | cure, Chromium | merged, Chromium | 11.4.0, WebKit | cure, WebKit | merged, WebKit |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| weight | every text role, Metric | 4 | 0 | 4 | 4 | 0 | 4 | 4 |
| status | StatusDot beside focal ink | 4 | 0 | 4 | 4 | 0 | 4 | 4 |
| enter | one motion, lands once; Reduce Motion | 8 | 4 | 8 | 8 | 4 | 8 | 8 |
| overlay | Dialog, Popover, menu, Toast, hint; Reduce Motion | 40 | 40 | 40 | 40 | 40 | 40 | 40 |
| hold | E-3, the place in a layout move; Reduce Motion | 8 | 0 | 8 | 8 | 0 | 8 | 8 |
| commit | E-2 with mount and arrival; 1440 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| fling | E-4 with the landing clause; 1440 | 12 | 12 | 12 | 12 | 12 | 12 | 12 |
| throws | E-4, a hard throw at a near rest, and one let go at the last rest or past it: tabs, sortable row, Sheet; 1440 | 16 | 2 | 16 | 16 | 4 | 16 | 16 |
| motion | G-2, G-3, G-5, E-9; 1440 | 24 | 24 | 24 | 24 | 24 | 24 | 24 |
| press | one writer's mark, pointer and key; 1440 | 2 | 0 | 2 | 2 | 0 | 2 | 2 |
| parts | where a press lands, ten parts; 1440 | 20 | 8 | 20 | 20 | 8 | 20 | 20 |
| bound | a NumberField at its bound, reaching it, in a disabled fieldset, a release the page stops; 1440 | 8 | 4 | 8 | 8 | 4 | 8 | 8 |
| roots | E-1, runtime | 1 | 0 | 1 | 1 | 0 | 1 | 1 |
| rest | E-12's rest arm; 1440 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| fields | G12 | 4 | 0 | 0 | 4 | 0 | 0 | 4 |
| states | G4, G5 and G6 | 4 | 0 | 0 | 4 | 0 | 0 | 4 |
| easing | G9, K1 | 5 | 0 | 5 | 5 | 0 | 5 | 5 |
| config | O-210 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |
| route | O-228, O-242, O-249: seven crossings, and a second begun before the first ends | 40 | 0 | 40 | 40 | 0 | 40 | 40 |
| place | the leaving card's painted place, with the helper and without, both writing directions | 10 | 10 | 10 | 10 | 10 | 10 | 10 |
| fade | a crossing under Reduce Motion; 1440 | 4 | 4 | 4 | 4 | 4 | 4 | 4 |

The cure and the merged tree were read whole in Chromium in round 3 (`cure5`, `merged6`). 11.4.0 was read again there for `throws`, `route`, `bound` and `hold`; its other cells are round 1's and 2's, from the same tag.

**Round 2's cure fails round 3's cells** (Chromium, label `cure4`): `throws` 6 of 16, `route` 28 of 40, `bound` 6 of 8.

**Round 1's cure fails the new cells** (Chromium, label `r1`): `parts` 2 of 20, `bound` 2 of 6, `place` 2 of 10, with the critic's own numbers (40 to 42.4 px; a card at x 1096 painted from 1376; one at 320 by 200 painted at 600 by 375).

`place` and `fade` pass on 11.4.0: they hold what it did right. `throws` fails there on the Sheet, the sortable row, and the tabs let go at their last stop. `fields` and `states` fail on the cure alone, because the field skin and the plates' alpha are material-minor's, ahead in the order; on the cure alone `states` fails only for those plates and, in dark, a ToggleGroup hover fill that material-minor adds.

**WebKit.** Round 3 read `route`, `throws`, `bound`, `hold`, `press`, `place` and `fade` on the cure and the merged tree, `fields` on the merged tree, and `route`, `throws` and `bound` on 11.4.0 and round 2's cure, all under one hold of the lock, 22:13 to 22:23 (`readings/webkit-r3.log`). The other groups' cells are round 2's. Of those only `fling` reads code this round changed (the release rule), and it was read again in Chromium alone; `throws` drives the same three bodies in WebKit. Round 2's cure fails the new cells there too: `route` 28 of 40, `throws` 6 of 16 (a Sheet goes 36.8 to 53.6 px on past its top stop, a tab 12.1 to 13.5), `bound` 6 of 8. The engines agree on every group but `throws` on 11.4.0, where the sortable row passes its rest in Chromium only.

`fields` on the merged tree, 2 of 4 in round 2 by the witness's own fault, is 4 of 4 with the corrected reader.

The WebKit reads of the merged tree are over a11y-minor's 21:21:03 patch. That lane moved once more at 22:17:30, in ten files (a tab loop for the Dialog, Popover and Sheet, a field's marks, the disclosure). The merged Chromium column, types and unit tests are over the later patch.

E-12's forced-colours arms were not run: this patch adds no `::after` and no forced-colours rule. Three directories have no `roots` cell of their own (`tooltip`, `deck`, `blob` don't mount bare in the scene); the unit test reads their stamp.

**Unit and types.** The full suite fails 28 of 3,529 on the cure (21:37), and every one also fails on the base, by name. All but the boot ceiling are files a tree without `docs/` lacks. The base failed the ceiling for want of a demo build, so that is no reading of 11.4.0's size. Types pass for `src` and the tests on both trees. On the merged tree the composables, components and styles folders fail 2 of 3,238 (22:29), both for want of `docs/`.

## On the lanes ahead

material-minor (20:36:08) and a11y-minor (22:17:30) apply clean over the tag; `upkeep-minor` and `parts-minor` have no folder yet. Mine doesn't pass `--check` over the two. With `--3way` six files overlap: `ConfiguratorLayer`, `NumberField`, `number-field/context.ts`, `RadioGroup`, `SelectLabel`, `SelectTrigger`. `harness/union.py` settles them, and `cure-on-lanes.patch` (197,686 B, 22:23:21) is the result, over tag, material-minor, a11y-minor in that order. It gives the tree the merged Chromium column was read on. Four want both sides. `SelectLabel` takes a11y-minor's size and my weight and ink. **`NumberField` must keep one `provide`**, with a11y-minor's `name` and my `hold`: two would drop the name.

tile-minor (19:55:27) is behind and applies over the merged tree with `--3way` and no conflict.

If either lane ahead moves again, run `harness/merge.sh`. In a file it doesn't know, it keeps both sides of an overlap, so read each file it prints.

## Bytes

| | 11.4.0 | cure |
| --- | --- | --- |
| all CSS in `dist`, gzip | 210,282 | 210,543 |
| all JS in `dist`, gzip | 414,365 | 417,708 |
| the demo's boot JS | 563,793 | 567,294 |

**The boot ceiling is red.** `tests/gates/boot-graph.test.ts` allows 564,224 B. In round 1 the two lanes ahead read 565,930 without me, so the ceiling isn't moved in this patch: the landing rebinds it once for the whole minor. My share is 3.5 KB: the route's window places, the press mark and the landing.

## For the landing and the inbound list

- **A fast drop in a SortableList lands on the wrong slot.** The ghost measures its slot while the rows still move, so a drop made within a few frames of the last swap flew to 511 px where the slot is about 562, then the row appears in place. It is in 11.4.0 and not a row here.
- **StatusDot's error is 2.91:1 on the page in light**, under 3:1 for a graphic, in 11.4.0 too. The value is `--destructive`'s, so it belongs with the colour rows.
- **EasingPicker prints "PREVIEW" in capitals** beside its Preview button.
- **For restraint-1200:** the legs and tokens of `.liquid-enter`, `.is-cel`, the press scales, the hover scale on Timeline's marks and the pager's dots, and the gradients the owner doesn't keep. A press on a pager is on the pip (`.goo-dot[data-press]`), not on its button.

## Sites

`SITES.md`, thirteen letters, read at: daraksha `33b37e7`, value.js `8d68b2a4f`, keyframes.js `d1265c38`, fourier-analysis `fdee343`, atlas `be90b8da`, sci-report `6944eca90`, gaggle `3890dbe9` and `fde26852`, Home Assistant `25a98cb52` (`apx/fix7`), `b99314b1e` (master) and `2de4f020e`, slides `3cec2cb`, wedding `2f4d9c9` (`notes-1223`), speedtest `4af04ba0`, parkway `cc8e18a`, gregg's working tree. The refs were listed by commit time and every letter read again on 23 December from 21:19; `sites-census.txt` has each site's uses. gaggle puts its own `data-press` on a row and the invitation on its dock, which is why a site's own mark is left alone. No site was built on the patch.
