# Critique of engagement, weight and defaults

## Round 1

- Seat: critic, `claude-opus-5-6`, 17:55 to 18:30 on 2026-12-23.
- Verdict: **holds after fixes**. Ten items block; the notes don't.
- Read: `LANDING.md`, the nine patches, the changelog, the letters, the page, the witness, `W-R.1.md`, PLAN 3.4 and the INBOUND rows.
- Tree: my own archive of `v11.4.0`; `cure.patch` applies clean. My scenes and probes are in `harness/critic/`, read on 11.4.0 and the cure in Chromium.

### Blocking

1. **The press mark lands on parts nobody pressed.** `engageMarks.ts` takes the first `pressed`, `chosen` or `disclosed` element on the event's path and skips every other class. Measured on the cure:
   - a press on a paragraph in an ExpandableContainer, read closed, marks the whole container, because its root carries `disclosed`;
   - a press in an Input inside that container marks the container;
   - a press in an Input inside a selectable Card marks the Card.

   The unit test covers this for a key and not for a pointer. restraint-1200 paints by this attribute, so a whole panel would change tone when someone clicks into a field. Stop at the first element with any `data-engagement`, put `disclosed` on ExpandableContainer's two trigger buttons, and add a pointer case for each of the three.

2. **Many pressed parts carry no class and get no mark.** By source: the Dialog's and Sheet's close buttons, DataTable's sort button, a Chip's remove button, the Configurator's preset tiles and reset, the SelectScrollButtons, ExpandableContainer's two triggers, the Blob's press surface and the sortable handle. An interactive Constellation is a `role="button"` that says `ambient`, which the table defines as "takes no press". The changelog says a control says what it is and that the part under a press carries the mark. `engage-ladder.test.ts` asks for one stamp a directory, so it can't see these. Stamp them, and make the test read every native button and trigger.

3. **One press on a pager dot writes two marks**, the pip by Vue and the button by the document listener (11.4.0 wrote one). The row asks for one writer, and the `press` group has no pager cell. Choose one, and add the cell.

4. **A NumberField with nothing left to step still grows.** At its maximum, with the step button disabled, a press sets `data-held` and the field goes from 40 to 42.4 px while the value stays. `hold()` reads the field's `disabled` and `readonly`, not the button's. On the merged tree, a11y-minor adds a disabled `<fieldset>` that `hold()` doesn't read either. Ignore a press on a disabled step, and release when the bound is reached under the hand or rule that it stays; add both cells in both engines.

5. **In a right-to-left page the leaving card jumps.** `routeTransition` writes `from.left - to.left`, but the old picture is laid from the group's inline start, which is its right edge there. With a 320 px card at x 1096 going to a 600 px card at 816, the leaving card paints from x 1376, 280 px off its place and mostly out of the window. On 11.4.0 it paints at 1096. Measure from the inline start. The `forward rtl` cell passes because the witness reads the slide's sign and never the leaving card's place: add that place, against the box before the crossing, to every two-window cell.

6. **A site that uses the lateral grammar without `routeTransition` gets a jump on the first frame.** The sheet stops the group's travel for everyone, but only the helper writes where the old card stood. With `gl-route-window` named in CSS and the engine's own `startViewTransition`, a 320 by 200 card at (24, 24) is painted at 600 by 375 from (24, 104) on frame one; on 11.4.0 it starts where it stood. keyframes.js does exactly this (`demo/app/App.vue:527`, `useSceneTransition.ts:120-140`). Its letter says the box "no longer stretches between two sizes". Stop the group only where the helper has written the box, or give a place that needs no script. Add the cell, then correct the letter and the changelog.

7. **Nothing fails if the release rule is taken out.** I put 11.4.0's `sheet/detents/use.ts`, `sortable-list/motion.ts` and `useDragMorph.ts` back under the cure: 252 tests pass over the sortable, sheet, tabs, drag and landing files. `landing.test.ts` tests the function alone, and the browser's `fling` group is 12 of 12 on 11.4.0. The brief asks for red on the base. Add a test for each of the three that throws hard at a near rest through the component's own code. The Sheet has no fling cell at all.

8. **The gradient gate misses fills.** It reads `<style>` blocks and `.css` files only. A two-colour Tailwind gradient on the Badge's class string passes, and ScrollProgressRim's script-made spectrum (`ScrollProgressRim.vue:79-91`) is in neither the list nor the page. The page also leaves out two fills the list calls "a question for the owner": the Configurator's preset sweep and the Select list's warm layer. W-R.1 has the check over the built CSS. Read class strings and script too, list what turns up, and show the owner every one that is his to choose.

9. **WebKit is not whole.** The base's red, `rest`, the re-read of the Chip cells and the merged tree never ran. I queued the three commands `LANDING.md` names at 17:56, and my own probe of items 1 to 4 a few minutes later. None had the lock at 18:27, so I withdrew them. The gate asks for both engines. Queue them first next round, with items 4 to 6 added.

10. **The merged patch is out of date.** material-minor's `cure.patch` is now 17:27:48 and a11y-minor's 17:32:46, against 16:49 and 16:27 in `LANDING.md`. `cure-on-lanes.patch` no longer applies over them (`NumberField.vue:68`, `number-field/context.ts:7`), and `cure.patch` with `--3way` now overlaps in six files, with `number-field/context.ts` the new one. Rebuild it, and re-run the merged column.

### OQ-14, which asks the critic

- **G5: rejected as worded.** "Active is no nearer to hover than hover is to rest" holds when nothing changes. The first Chip read scored 0 and 0 and passed. The tabs and the dark toggle show no hover fill at all (0 from rest), so their bound is empty, and in dark the active tab stands 0.0115 from hover. Add a floor: active stands 0.02 or more from both rest and hover in oklab, or the ink differs by a stated ratio, with each control naming which one tells it. A control with no hover fill says so.
- **G6: accepted in dark**, at an alpha of 0.75 and 0.03 from the page. **Light is not accepted yet.** The merged plates read 0.008 to 0.016 from the page, and "the shadow and the alpha tell them" has no number. Read the plate's edge against the page and set a bound. The `states` group only records G6 today, so it can't fail: code both.

### Notes

- The page clock, 370 ms, isn't on the owner's page. W-R.1's last line asks for the number shown to him by capture, and it is longer than the 210 it replaces.
- `.dock-in` was edited here, and under Reduce Motion it still cuts: no partly faded frame on 11.4.0 or the cure. The row says a fade. Give it the reduced fade, or hand it to the dock's redesign in `LANDING.md`.
- `routeTransition` under Reduce Motion is sound: a 150 ms cross-fade on both trees, by the helper and by CSS. The `route` group has no such cell; add it.
- The radius count is a script in `harness/`, not a gate in the repository. Say where it will live, since the brief asks for a gate.
- `DESIGN.md:798`, `:848`, `:868` and `:902-913` still give 600 and 700, and `:984` calls the Badge semibold.
- The changelog says "Titles and labels are weight 400", while `Label`, the tabs and the table's head stay at 500. Name them.
- `status` prints a full chroma of 0 in light, because the token isn't resolved there. The bound doesn't use it.
- The boot ceiling stays red by design, for the landing to rebind.

### What held

- The patches apply in any order and touch nothing in the dock's folder. No public name goes. `page` and `presets` are additions the rows need.
- Weights, Metric, the StatusDot's tone at 0.09 (the muted ink alone is 0.043, so the default's bound can't be met), the mount recipe and EasingPicker read as claimed in the banked Chromium cells.
- A step held until the maximum lets go when the hand does, in Chromium.
- Every failing unit test on the cure also fails in `unit-base.log`, by name. The boot ceiling is among them, but the base failed it for want of a demo build, so it is no reading of 11.4.0's size.
- The rulings on static parts, on `page` being asked for, on the error's hue and on the Toast's title are accepted.

## Round 2

- Seat: critic, `claude-opus-5-6`, 20:30 to 21:12 on 2026-12-23.
- Verdict: **holds after fixes**. Three items block.
- Read: `LANDING.md`, the nine patches, the changelog, the letters, the page, the witness, the readings, `W-R.1.md`, PLAN 3.4 and 4.2.
- Tree: my own archive of `v11.4.0`. `cure.patch` applies clean; the nine rows in reverse order give the same tree, and it is the seat's own. New probes, all in `harness/critic/`: `round2.mjs`, `past.mjs`, `glyph.mjs`, `past.test.ts` (it runs from a tree's `tests/composables/motion/`).

### Blocking

1. **A second crossing begun before the first ends doesn't slide.** `routeTransition`'s cleanup runs when its own crossing finishes, and a new crossing finishes the old one at once. The old cleanup then clears `--route-direction` and the window's name, which the new call has just written. Read in Chromium with `go(1)` and then `go(-1)`: the new card has `translate: none` from its first frame, the leaving card isn't in the crossing at all, and it is over in about 42 ms where a crossing takes 370.
   - 11.4.0 has the same fault inside its 210 ms. This patch lengthens the crossing to 370 ms, so the fault now reaches every press in those 370 ms. At 300 ms after the first press, 11.4.0 slides from -96 px over 29 frames; the cure gives 7 frames and no slide. That is a regression, on a quick next, next or a back.
   - `data-route-placed` and `data-route-page` are cleared by the same path, so they are exposed too.
   - Cure: only the latest call clears the root, and a call takes back a name only while the name is still its own. Add cells to `route` for a second crossing at 120 and 300 ms, in both directions and RTL, in both engines, and a unit case.

2. **A throw let go at its last rest still passes it.** `landingVelocity` keeps the whole speed when the distance is 0 or the body is already past its rest, and `landing.test.ts` asserts it (`landingVelocity(400, 0, response)` is 400). Every cell in `throws` and in `hard-throws.test.ts` lets go short of the rest, so none sees this. It is the commonest hard throw: a Sheet pulled up past its top stop, a tab flung at the end of the track.
   - Chromium, cure: the Sheet at its 0.9 stop rises 10.2, 13.7 and 14.6 px past it for a last step of 40, 80 and 160 px (11.4.0: 6.6, 8.9, 9.9). The tabs plate goes 6.0 and 7.1 px past, of which the hand had 4 (11.4.0: 7.5, 6.2). The witness's own bound is 0.75 px.
   - Through the components' code, thrown as the seat's test throws: a Sheet at 1 reaches 1.66 and 1.79; a plate let go 1 px past its centre at 100 reaches 171.7.
   - The wave says a released body lands without passing its rest. The changelog says "however hard the throw", and the letters to sci-report, gaggle and parkway repeat it.
   - Cure: where the body is at or past its rest and moving away from the side it came from, it takes no outward speed. A row thrown back, away from its slot, can keep its speed. Add the let-go-at-the-stop cells for the Sheet and the tabs to `throws`, and the unit cases.

3. **Five letters say the wrong thing about what their site will see.** The held grow comes from a pressed `NumberFieldStep`, and only keyframes.js and Home Assistant mount one.
   - value.js, fourier-analysis and atlas are told their number field grows. value.js and atlas mount the field with no step button (`GradientStopInspector.vue`, `RangeFacet.vue:339-353`), and I found no NumberField in fourier-analysis. None will see it.
   - keyframes.js will see it (`LayerConfigPanel.vue:116-130`) and isn't told. It also mounts a glass Sheet with stops (`ControlsPaneWrapper.vue:254`), and its letter doesn't mention the landing.
   - speedtest mounts a Sheet with stops at 0.12, 0.5 and 1 (`DashboardMapControls.vue:39`), and its letter doesn't mention it.
   - Home Assistant's letter names the hours form; its fan and thermostat tiles use step buttons too (`fan_settings.ts`, `thermostat_target.ts`).
   - Read every letter against the site's own uses once more, and correct "however hard" with item 2.

### Round 1's items

| item | state |
| --- | --- |
| 1, 2, 3, the press mark | cured; `parts` 20 of 20 and `press` 2 of 2 in my own Chromium run |
| 4, a field with nothing to step | cured; `bound` 6 of 6; the ruling on a bound reached under the hand is accepted |
| 5, 6, the leaving card's place | cured for one crossing at a time; `place` 10 of 10. See item 1 |
| 7, the release rule's test | bites on a throw let go short of its rest; see item 2 |
| 8, the gradient gate | cured; it reads class strings and scripts, and the page lists the owner's fills |
| 9, WebKit | read, by the seat's logs; the cure, the merged tree and 11.4.0's red are all there |
| 10, the merged patch | cured; see below |
| 11, OQ-14 | G5's and G6's bounds are accepted as coded |

### What held

- **Chromium.** I ran all 21 groups on the cure again, in five minutes. Every count is the table's: green but for `fields` and `states`, which wait on material-minor, as said.
- **The merged tree.** material-minor (18:50:11) and a11y-minor (19:46:48) are unchanged since `cure-on-lanes.patch`, which applies clean over them and gives the seat's own tree. tile-minor has moved to 19:55:27 since `LANDING.md` read it at 17:50. It still goes on with `--3way` and no conflict, and with it the composables, components and styles tests fail 3 of 3,212 and one file on import, all for want of `docs/` or `dist/`.
- **Names.** No public name goes. `page`, `presets` and the attributes are what the rows need. Nothing under the dock's folder is edited.
- **The writing** passes the lint, and no id is in the source, the letters or the changelog.

### Notes

- **WebKit, mine.** I queued my crossing probe at 20:33, behind the other lanes. It didn't have the lock by the end of this round, so I withdrew it. `fields` on the merged tree never started, because of the script's mode (next note). The one figure still open is `fields` at 2 of 4 on the merged tree, whose reader the seat has since corrected. Read it next round with the new `route` and `throws` cells. Both blocking faults are in the script, and I read them in Chromium only.
- `harness/webkit.sh` isn't executable, so the command `LANDING.md` gives fails with "permission denied". Set the mode, or write `bash harness/webkit.sh`.
- StatusDot's tick, ring and bar are fainter in light now that the fill is quieter: 3.74:1 against the fill, from 4.9:1. That is over 3:1, and it isn't in the record. Name it, since the drawing is what tells online from success.
- `NumberField` ends its hold on the window's bubble phase, where the press mark listens on capture. If a site stops `pointerup` on an ancestor, the field stays at 42.4 px with `data-held` on. Listen on capture.
- The boot ceiling stays red for the landing to rebind, as ruled in round 1.
- My Chromium run wrote over `readings/cure4/chromium-*.json` with the same counts. My tree is deleted and logged.

## Round 3

- Seat: critic, `claude-opus-5-6`, 22:33 to 23:10 on 2026-12-23.
- Verdict: **holds after fixes**. One fault in the code blocks, and three letters with it.
- Read: `LANDING.md`, the changelog, the letters, the readings, and the crossing, landing and press code as round 3 left it. The other rows' patches were read in rounds 1 and 2, and I didn't read them again.
- Tree: my own archive of `v11.4.0`. `cure.patch` applies clean, the nine rows in reverse order give the same tree, and `cure-on-lanes.patch` goes on over material-minor (20:36:08) and a11y-minor (22:17:30). Both trees are the seat's own, file for file. My probes are in `harness/critic/`: `cancel.mjs`, `cancel.test.ts` (it runs from a tree's `tests/composables/motion/`, with `C3OUT` naming its output file) and `round3.mjs`.

### Blocking

1. **A tab drag that the system takes away now chooses a tab.** With a finger dragging the plate from the first tab toward the second, a `touchcancel` leaves the second tab chosen, at once. 11.4.0 and round 2's cure both keep the first. Read in Chromium at 390 with real touch events, light and dark, taken away at 0.7 and 0.9 of the way: 4 of 4 cells wrong on the cure, none on 11.4.0 or on round 2's cure (`harness/critic/cancel-chromium.log`). Under Reduce Motion it holds. The code's own comment says "A cancelled drag chooses nothing".
   - Cause: `useDragMorph.ts`, `onPointerUpCapture`. Round 3 gives a plate moving away from its rest no speed, by `spring.reset(value, 0)`. That marks the spring settled and tells its subscriber, whose `commitIfSettled` then commits the tab nearest the finger, before the next line puts the target back.
   - The same line makes a plate let go past its rest report its choice at the release and not at its landing. In `cancel.test.ts`, `onSnap` has already been called when the `pointerup` returns, in 9 of the 12 releases, with the plate up to 4 px off its rest. 11.4.0 calls it when the plate has landed.
   - The dock's layer switcher drags through the same file (`DockLayerGroup.vue:154`), so by the code it has the fault too. I didn't drive it.
   - Cure, tried on my tree: set `dragging.value = false` after the speed is held, not before it, and on the early return where there is no spring. The cancel then goes back to the first tab, no release commits early, and the 197 tests over motion and tabs pass.
   - Add a cancel cell in both engines, and two unit cases: a cancel moving away from the start, and `onSnap` not yet called when a release past the rest returns. The present cells read only where the plate is, so none of them saw this.

2. **Three letters still leave out what their site will see,** though the record says each was read again.
   - value.js: inside its panes, the words on a toggle that's off get weaker under Increase Contrast. `foundation.css:1082-1085` raises `--muted-foreground` and `--on-glass-muted` to 61.8 % of the way to the primary ink there, and not the strong pair, which `shell.css:342` leaves at 38.2 %. The words now read the strong pair. Name the two lines to add.
   - keyframes.js: its primary Buttons (`SharePopover.vue:60`, `MbabbMenu.vue:311`) and the menu's initials go to 500.
   - speedtest: its four primary Buttons and its badges go to 500, and the admin's Live and Test toggle reads the stronger ink, which the site sets itself.

### Round 2's items

| item | state |
| --- | --- |
| 1, a second crossing | cured. Beyond the seat's cells I read, in Chromium, four in a row 60 ms apart, gaps of 16 and 40 ms, zoom and collapse giving way to a lateral, a lateral giving way to zoom and route, a page crossing over a window one and the reverse, and a site's own transition in between. Each lateral slides from its side, and nothing is left on the page |
| 2, a throw let go on its rest or past it | cured for where the body goes, in all three; it brought item 1 above |
| 3, the letters | cured where round 2 named them; see item 2 above |

### What held

- **Chromium, my run on the cure:** `route` 40 of 40, `throws` 16, `fling` 12, `bound` 8, `hold` 8, `press` 2, `parts` 20, `place` 10. On the merged tree `states`, `fields`, `weight` and `status` are 4 of 4 each. My build of the merged tree is the seat's `merged6` byte for byte, so its other readings are of this patch.
- **Types** pass for `src` and `demo` on the merged tree. Its composables, components and styles tests fail 3 of 3,221, and one file fails to load. All four want `docs/` or `dist/`, which my tree lacks.
- No public name goes, nothing under the dock's folder is edited, no id is in the source, and the writing passes the lint.

### Notes

- **WebKit, mine: none.** I queued `cancel.mjs`, `round3.mjs` and eleven of the seat's groups at 22:35. The lock never came, behind the other lanes, and I withdrew at 23:06. `cancel.test.ts` shows item 1 with no browser at all, so I expect it in both engines. The round 3 cells in WebKit rest on the seat's logs.
- Two crossings called with no frame between them give a 42 ms fade and no slide, because the second's old card is gone before the picture is taken. The page ends clean.
- `LANDING.md` says three bodies read the release rule. Name the dock's layer switcher as the fourth, since the dock's redesign meets this file.
- tile-minor (19:55:27) still goes on over the merged tree with `--3way`.
- The boot ceiling stays red for the landing to rebind, as ruled in round 1.
- **Left on disk:** `trees/c3`, `trees/out/c3` and `trees/out/c3m`. The permission check refused their deletion, so nothing was logged. Nothing in them is needed; delete them at the lane's close.
