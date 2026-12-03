# Ports, round 3 (build)

This round covers brief B3 (RELEASE-TRAIN.md §5), as amended by §8 and by the check's round 2 (L9 (a)), with round 2's critique and the orchestrator's rulings on it (2026-12-03 05:52). It rebuilds the three rows the critic held back (52a, 52b and 146) and writes the record items the critic owed. Every other row is the patch round 2 built, unchanged; the critic read each of them holding on both heads, and their readings below are round 2's and the critic's.

Each built row is one patch under `patches/`, named by its row. LANDING.md gives each patch's state and what it stacks with. SITES.md says what each site sees.

The early five (46, 49, 50, 55, 56) landed on release/11.1.2 (`9d02f4ae9` to `c61bad04b`) and shipped in v11.1.2. Nothing more was built for them. Row 56's root is routed below.

## The bases

`git log` was read at 05:53. Both heads are the ones round 2 and its critic read, and nothing has landed on either since.

| tree | archive of | commit in the tree |
| --- | --- | --- |
| `trees/h4` | release/11.1.2 at `7d760cd54`, which is 11.1.4: the hold on a folded dock's persistent end (`da59e2d5d`) and the overlay leave fix (`c55b2add5`) | `1b61e64` |
| `trees/rc3` | release/11.2.0 at `d515ec44b`, which is 11.2.0-rc.3: rc.2 with M-8 to M-12, M-25, M-13 and the slider tint | `9181485` |

- Each tree was archived from the release checkout with `git archive`, without `docs/`. Each is its own git root, with `node_modules` linked to the main checkout.
- The branches in each tree:
  - `base` is the archived head;
  - `chain` holds every row in landing order, one commit each, with this round's 52a, 52b and 146 (`harness/r2/rows3.sh`). Row 57 is in it, so one build reads every row;
  - `only-<row>` is `base` with that row alone, plus the rows it is cut over: 45 over 44, 52a over 44 and 45, and 57 over 54;
  - `r2ord` (rc3 only) is round 2's 11.2.0 order with round 2's cuts of 52a, 52b and 146, so the critic's three faults read on the same page as their cures;
  - `w52a`, `w52b5` and `w146` are this round's work branches. Each row's patch is `git diff base` against its branch (52a's over 44 and 45). `w52b` holds 52b's first two cuts, `w52b3` the third and `w52b4` the fourth; `w52b5` is the first cut (`w52b~1`) with the rim as a registered colour (`harness/r3/w52b5.sh`, `rim-registered.py`).
- Unit runs read clones of the trees (`trees/h4u`, `trees/rc3u`), so a test run never moves a build's checkout.
- rc.3 takes two of its own cuts, as in round 2: `45-select-coarse-floor.over-rc3.patch` and `146-range-end-and-command-field-rings.over-M-12.patch`. Every other patch applies to both heads as written.

## How this round was read

- **Builds** (`harness/r3/build.sh`). Each is the demo with this round's page (`harness/r3/app/Page.vue`, one scenario per load), built to `trees/dist-r3/<label>` with its ref in `REF.txt`, on a Vite cache inside its own tree.
  - h4: `h4-base`, `h4-r3` (the chain), `h4-o52a`, `h4-o52b` and `h4-o146`.
  - rc.3: `rc3-base`, `rc3-r3` (the chain) and `rc3-r2` (round 2's cuts).
  - 52b was cut five times this round (below). After each later cut, `h4-r3`, `h4-o52b` and `rc3-r3` were built again (`record/r3/build-2.log` to `build-6.log`; the fifth cut took two forms, `build-5.log` and `build-6.log`), and with the fourth, `h4-c3` (base and the third cut, for the diagnosis). The chain builds differ from the first ones in 52b's lines only. Row 146's commits were also recut once for a test-only change; the built source is the same (checked with `git diff`).
- **Cells** (`harness/r3/probe.mjs`), one headless browser per run, a new context per cell, each context and the browser closed in `finally`:
  - `chev`: a Select's and an Accordion's caret, every frame of the turn, with motion on and under Reduce Motion (rows 44, 52a and 178);
  - `punch`, `cast`, `cel`, `slider-rel`: the four places that play `--ease-cartoon-punch`, every frame, with the transition's computed length (row 52a);
  - `chip-pick`: a pick in a ToggleGroup, the item's rim, fill and label on every frame, light and dark (row 52b). A channel "tweens" when it takes four or more values over at least 120 ms, and "jumps" when it changes in one frame;
  - `rest-rim`: the resting rim of a Select trigger and of a toggle item, and of the item and its neighbour after a pick, light and dark (row 52b's third cut, which moves every control surface's rim onto a registered colour);
  - `range-ring`: the range's near end focused by Tab, its ring sampled every 5° round the thumb against the same spot unfocused; then a press on each end, on a single thumb, and a drag that carries one end past the other, each read for `:focus-visible`, the end's outline and the track's ring; then a key after a press. At 1440 with a mouse, light, dark and forced colours; at 390 by touch, light and dark (row 146).
- **Runs.**

  | engine | files | builds |
  | --- | --- | --- |
  | Chromium | `record/r3/c3-all.json` | every cell on h4-base, h4-r3, rc3-base, rc3-r2, rc3-r3 |
  | Chromium | `c3-o52a.json`, `c3-o52b.json`, `c3-o146.json` | each row's own cells on its own h4 build |
  | Chromium | `rim-chromium.json`, `rim2-chromium.json` | the two rim pages |
  | Chromium | `c3c-chip.json`, `c3c-rest.json`, `rim-diag-chromium-h4-r3.json` | after 52b's third cut: the chip on every build, the resting rims on both heads and both chains, the script-pick diagnosis |
  | Chromium | `rim-diag2-chromium-h4-c3.json`, `c3d-chip.json`, `c3d-rest.json` | after 52b's fourth cut: the pointer-pick diagnosis on the third cut's build, the chip on every build, the resting rims |
  | Playwright WebKit | `w3-all.json`, `w3-o52a.json`, `w3-o52b.json`, `w3-o146.json` | as Chromium's first four |
  | Playwright WebKit | `rim-webkit.json`, `w3b-chip.json` | after 52b's second cut: the first rim page, and the chip on every build |
  | Playwright WebKit | `rim2-webkit.json`, `w3d-chip.json`, `w3d-rest.json` | after 52b's third cut: the second rim page, the chip on every build, the resting rims |
  | Playwright WebKit | `rim-diag-webkit-h4-r3.json` | the script-pick diagnosis on the third cut |
  | Playwright WebKit | `rim-diag2-webkit-h4-c3.json`, `w3g-chip.json`, `w3g-rest.json` | as Chromium's after the fourth cut |
  | Chromium | `c3e-chip.json`, `c3e-rest.json` | the fifth cut's first form (the lane set the rim), the chip on every build and the resting rims |
  | Chromium | `c3f-chip.json`, `c3f-rest.json`, `c3f-all.json` | the final cut: the chip on every build, the resting rims, and every cell on both chains |
  | Playwright WebKit | `w3h-chip.json`, `w3h-rest.json` | the final cut: the chip on every build and the resting rims |

  Each JSON has a `.log` beside it with one line per cell (the WebKit diagnoses' lines are in `w3e-run.log` and `w3g-run.log`); `harness/r3/summ.mjs` prints the numbers cited below. In WebKit every cell other than `chip-pick` and `rest-rim` was read on the chains as they stood after 52b's first cut (`w3-all.json`); the later cuts touch only 52b's lines and the control register. In Chromium every cell was read again on the final chains (`c3f-all.json`); its readings fall inside the ranges cited below, which include them.
- **Units** (`harness/r3/unit.sh`): each changed row's own test files three ways, one light guarded vitest run per way, `--maxWorkers=2`: red (the base's source with the row's tests), alone (`only-<row>`) and chain. Readings in `record/r3/unit-h4/` and `record/r3/unit-rc3/`.
- **Related suites and typecheck** (`harness/r3/suites.sh`), below.
- **Small pages**, read in both engines:
  - `harness/r3/focus/`: which focus a press hands a thumb under reka's own handler, and what clears it (`record/r3/focus*.json`);
  - `harness/r3/rim/`: which selected rims tween from the resting rim, first with a plain ink (`exp.mjs`, `record/r3/rim-*.json`), then with the ink as glass declares it, a `light-dark()` pair (`exp2.mjs`, `rim2-*.json`).
  - `harness/r3/rim/diag.mjs` and `diag2.mjs` (run by `rim/diag.sh`) read the built chip page itself, one injected rule per case, picked by script and by pointer (`record/r3/rim-diag*.json`).

## Row 52a: nothing overshoots past the panel spring (a fix)

- **Cause.** `--ease-cartoon-punch` was a hand-shaped `linear()` that dips about 4 % below zero and peaks at 1.22. Every line that played it swung back first, then out past its rest.
- **Cure** (`52a-no-overshoot-past-panel.patch`, cut over 44 and 45).
  - `scheme-motion.css`: `--ease-cartoon-punch: var(--spring-panel)`, with the reduced-motion alias kept.
  - `btn.css`: `transition-disclosure` turns on `--spring-present` over `--spring-present-duration`, the present spring on its own clock.
  - Round 2's cut stopped there, so the alias played the panel's 0.67 s curve over six lengths that are not its clock. By the §8 amendment of 2026-11-29 19:55 and the orchestrator's ruling of 05:52, each of the six lines now moves onto the panel spring's own clock or onto a non-spring curve at its v11.1.1 length, whichever keeps its look (table below).
  - `DESIGN.md:82`, `:122`, `:127` and `:317`, and the comments at `createCanvasLifecycle.ts:123`, `visibility.ts:245` and `useGpuSubstrate.ts:79`, described the dip and the 1.22 peak. They now describe the panel spring. The three comments also said the reveal bloom rode the punch curve; it rides `--ease-out` (`viz-reveal.css`), and they now say so. The chevron's comments in `SelectTrigger.vue` and `ConfiguratorLayer.vue` named the punch arrival; they now name the present spring on its own clock.
- **The six lines.** Read in both engines at 1440, with motion on and under Reduce Motion. "Crosses" is when the value first reaches its rest; "settles" is the last frame that moves.

  | line | on both heads | round 2's cut | this round | the choice, and why |
  | --- | --- | --- | --- | --- |
  | `glass-chip.css:30`, the selectable chip's pop | 0.3 s: +20 to 22 % past rest after a 3.2 to 3.7 % dip; crosses at 210 to 233 ms, settles by 339 to 365 ms | 0.3 s: +4.2 %, crosses at 136 to 142 ms | 0.67 s: +4.2 %, no dip; crosses at 245 to 281 ms, settles by 704 to 739 ms | the panel's clock. The pop's look is a rise past rest and a settle; a plain curve at 0.3 s would stop dead. It reaches rest about 40 ms later than on the heads |
  | `glass-atom.css:50-51`, the cartoon cast's travel and spread | 0.345 s: +21 to 22 %, 3.5 % dip; crosses at 203 to 214 ms | 0.345 s: +4.2 %, crosses at 124 ms | 0.67 s: +4.2 %, no dip; crosses at 216 to 233 ms, settles by 677 to 688 ms | the panel's clock, for the same reason. It reaches rest within 20 ms of the heads |
  | `liquid-enter.css:124`, the cel slam, and `:179`, its cast's lag | the punch curve on each keyframe leg: the scale runs to 1.087 to 1.091 against its 1.062 stop, and the cast to 1.016 against 1 | the panel curve on each leg: 1.067 and 1.003 | `--ease-out` on each leg at the v11.1.1 length (0.2 s): the scale stays inside its stops (0.926 to 1.062 in Chromium) and the cast inside 0.92 to 1; the last frame moves at 245 to 263 ms, as on the heads (250 to 263) | a non-spring curve at its own length. The arc lives in the keyframe stops, and an animation's curve plays once per leg, so a spring curve there runs many times faster than its spring |
  | `slider/styles.css:320`, the fill's follow-through on release | 0.3 s: +21 %, 2.8 to 3.6 % dip; crosses at 175 to 187 ms | 0.3 s: +4.2 to 4.4 %, crosses at 93 to 104 ms | 0.67 s: +4.2 %, no dip; crosses at 209 to 237 ms, settles by 665 to 694 ms | the panel's clock. The rule's own comment holds that a monotone settle reads dead |

  - Under Reduce Motion nothing changes on any build: the chip and the cast do not move (their weight is 0), the cel's entrance is a fade, and the fill's release lands in one step, as on the heads.
  - WebKit samples about half as many frames as Chromium in these runs (48 against 94 in the cel), so its extremes read a little inside Chromium's.
- **Row 178, LT-20's chevron timing on the stack.** Closed with this row. The `chev` cell:
  - Both heads: the Select's caret dips to −3 to −6° in WebKit and swings to 216 to 219°; the Accordion's dips to −5 to −6° and swings to 214 to 219°, in both engines. Each first reaches 180° at 220 to 262 ms, then passes it.
  - With the row (`h4-o52a`, `h4-r3`, `rc3-r3`, and round 2's cut): 0 to 180° with no dip and no frame past 180°, reaching it at 306 to 331 ms in Chromium and 331 to 341 ms in WebKit. The turn is about a third of a second, a little slower than the 0.2 s it had in 11.1.1.
  - Under Reduce Motion every build holds at 0°.
  - WebKit logs "ResizeObserver loop completed with undelivered notifications" in this cell on every build, bases included. It changes no verdict.
- **Units.** Red: 7 of 9 fail on h4, 6 of 8 on rc.3. Alone and chain: all pass on both. The test now also holds every line that plays the token to the panel's clock, and the cel's two lines to a non-spring curve.
- **Who else reads the token.** value.js (`demo/palettes/inspector/PaletteInspector.vue:531`, translate over `--duration-fast`, 0.2 s) and keyframes (`demo/scenes/spring/SpringPhysicsFacet.vue:532`, scale over `--duration-normal`, 0.3 s), both on origin/master. SITES tells each its line, the panel's factor and both choices. No other consumer reads it.

## Row 52b: the selected chip at 20 % with a 55 % rim (a new default for 11.2.0)

- **What changes.** The selected toggle item fills at 20 % (24 % on hover), up from 12 %, and its rim turns to 55 % ink. It is a new look, not a fault: the label already cleared 4.5:1 at 12 % (10.87:1 light, 9.99:1 dark). It has its own patch and needs its own CHANGELOG line.
- **The critic's finding: the rim jumped.** On round 2's cut the rim went from 14 % to 55 % ink in one frame on every pick, in both engines and both themes, while the fill tweened.
  - The cause in both engines: `.control-surface` puts `--control-surface-fill` and `background-color` on the engage clock (180 ms), and not `border-color`. 52b is the first row to move the on-state's border.
  - The label jumps too, on the heads as well as on round 2's cut: the on-state turns it from the muted ink to the foreground, and nothing tweens `color` either.
- **Cure.** The rim takes the fill's own route.
  - `control-surfaces.css` registers `--control-surface-rim` as a `<color>`, as it registers `--control-surface-fill`, and its transition adds `--control-surface-rim` and `color` on the engage clock. `.control-surface[data-state="on"]` sets the rim to 55 % ink. Only the toggle item is a control surface with an `on` state. The border colour follows the rim on that clock. `border-color` itself stays off the list, so a state that sets it outright (the toggle group's invalid arm) changes at once, as on the heads.
  - `defined.css`: the defined skin already paints every control surface's resting rim, `border-color: var(--glass-border-defined)`, after the register's own `border`. Its per-family rule for a control surface now sets `--control-surface-rim` from that rim and paints the border from `--control-surface-rim`, beside the line that paints the plate from `--control-surface-fill`.
  - `toggle-group/styles.css`: the on-state keeps its fill at 20 % and 24 % and its label ink. It writes no border and no register name, which the lane's own register test holds it to; a first form of this cut set `--control-surface-rim` in the lane and failed that test, so the on rim moved into the register.
  - Every control surface's resting rim reads as before (`rest-rim`): a Select trigger's, a toggle item's and its unpicked neighbour's, both heads and both chains, both engines. `--control-surface-rim` is not a token: the manifest does not list it, as it does not list `--control-surface-fill`.
- **Why WebKit needed more than the clock.** With the clock alone, Playwright WebKit still changed the rim in one frame. It was read in four steps:
  - The rim pages, a static bordered box that takes the selected rim over 180 ms: with a plain ink (`rim/exp.mjs`, `rim-*.json`) and with the ink as glass declares it, a `light-dark()` pair (`rim/exp2.mjs`, `rim2-*.json`), the oklab mix, the sRGB mix, the relative colour, a literal, and a rim painted from a registered colour all tween in both engines (13 or 14 values in WebKit, 24 to 27 in Chromium). The notation and the ink are not the cause.
  - `rim/diag.mjs` on the built chip page (the third cut's `h4-r3`): in WebKit a script pick tweens the rim (14 values), and so does every injected variant on a script pick. A pointer pick does not (3 values), though WebKit lists all four border colours as running transitions 30 ms after it (`rim-diag-webkit-h4-r3.json`). A pointer pick hovers the item a moment before it presses, so the hover's fill transition, on the registered `--control-surface-fill`, is still running as the pick lands. A script pick starts none.
  - `rim/diag2.mjs`, every case a pointer pick on the third cut's build (`h4-c3`; `rim-diag2-*-h4-c3.json`). In WebKit the rim jumps as built (2 values), with no `var()` anywhere in the border or the selected rim (1 value), and when the label holds still (1 value). It tweens when the pointer rests 400 ms before the press (14 values), when the hover moves no fill (13), when the fill is left off the transition list (13), and when the state moves a registered rim that the list carries (14). Chromium tweens every case.
  - So WebKit drops a border-colour transition that starts while a registered colour is still animating on the same element, and tweens a registered colour in the same case. A pick that lands within 180 ms of the pointer's arrival hits it.
- **Three cuts this round that did not hold** (all in `patches/superseded/`). Each was a guess made before the diagnosis above was complete, and WebKit still held the rim with each (`w3b-chip.json`, `w3d-chip.json`, `w3g-chip.json`):
  - `r3-notation`: the selected rim as a relative colour, the resting rim's form;
  - `r3-registered`: the register's own border painted from a registered rim, which the defined skin's border colour overrides, so it reached nothing;
  - `r3-longhands`: the register's border as longhands, on the guess that a `border` shorthand holding a `var()` was the cause. `diag2.mjs` then read the jump with no `var()` at all.
- **Readings** (`chip-pick`, a pointer pick at 1440, light and dark):

  | build | Chromium | Playwright WebKit |
  | --- | --- | --- |
  | both heads | rim still at 14 %; fill tweens (24 or 25 values, about 180 ms); label jumps | the same (fill 12 to 14 values) |
  | round 2's cut (`rc3-r2`) | rim jumps 14 to 55 %; label jumps | the same |
  | first cut, the clock alone | rim, fill and label tween, 157 to 184 ms | rim jumps (2 or 3 values in 12 to 15 ms); fill and label tween |
  | the three superseded cuts | rim, fill and label tween | rim jumps (2 or 3 values in 11 to 17 ms) |
  | this round's cut (`c3f-chip.json`, `c3f-all.json`, `w3h-chip.json`) | rim, fill and label tween: 22 or 23 values over 173 to 184 ms, the label 19 to 21 over 157 to 165 ms | rim, fill and label tween: the rim 10 to 12 values over 183 to 191 ms, the fill 9 to 12, the label 8 to 11 over 166 to 170 ms |

  - The resting rims (`rest-rim`; `c3f-rest.json`, `w3h-rest.json`): a Select trigger's, a toggle item's and the unpicked neighbour's read the same on both heads and both chains, in both engines and both themes: the ink at 14 % (`color(srgb … / 0.14)`). The picked item reads 55 %.
  - The selected label against its fill, round 2's reading, unchanged by this round (the colours at rest are round 2's; only how they are reached moved): 9.57:1 light and 8.46:1 dark in Chromium, 9.50 and 8.43 in WebKit.
- **Units.** Red: 2 of 12 fail on both heads (the fill and the on rim, and the shared clock with the registered rim the skin paints). Alone and chain: 12 of 12 on both, the lane's register test included.

## Row 146: the focused end's ring, the command field's ring inside its row, and no ring after a press

- **No slider lane patch.** B25's folder (`design/slider-1112/`) still does not exist, so the row is built over each head. On rc.3 it applies over the slider tint (`0ccdc117a`).
- **The rings, as round 2 built them** (`146-range-end-and-command-field-rings.patch` on 11.1.x, `.over-M-12.patch` on 11.2.0).
  - **Slider.** `Slider.vue` adds `data-range` on a two-value root. `slider/styles.css` rings the focused thumb with the house recipe: an outline of `--focus-ring-width` in foreground at `--ink-perimeter`, offset 2 px, with a forced-colours `Highlight` arm. The spectrum variant is left out, since its thumbs already ring on their own.
  - **Command.** The row draws the field's ring inside itself, as `::after` inset 4 px with radius `--radius-card − 4px`, so the plate's clip never cuts it. Its ink is the perimeter rung plus the edge rung. On 11.1.x it applies to every Command; on rc.3 to the palette row only (`[data-register="palette"]`), since M-12 rings the inline field on its own edge.
- **The critic's finding: a press rang both ends.**
  - **Cause.** reka focuses a thumb from script on a press (`SliderImpl`'s `pointerdown`, and `updateValues` when a track press or a drag moves an end). Both engines match a script focus as `:focus-visible` unless a mouse focused something just before it. So a released press left the thumb `:focus-visible`: on the heads only the track's ring showed, and with round 2's cut the end's outline drew too, at every sampled angle. This is row 210's press half, carried to both ends of a range.
  - **What the `focus` page reads** (reka's handler alone, in both engines): after a page load or a script focus, a press leaves the thumb `:focus-visible`; after a mouse click elsewhere it does not. Focusing the thumb with `focusVisible: false` clears it in both. In Chromium such a focus then stays unringed through later keys, unless the thumb is blurred and focused again with `focusVisible: true`; WebKit brings the ring back on a key by itself.
  - **Cure, by the ruling (row 210's press half folded into this row, at its root).** `Slider.vue`:
    - once reka's own `pointerdown` has run (glass's `onPointerDown`, which already runs after it), a thumb of this slider that the press left `:focus-visible` is blurred and focused again with `focusVisible: false`;
    - a `focusin` while the hand holds the slider does the same, which covers a drag that carries one end past the other, where reka moves focus to the other thumb;
    - the first key on that thumb (not a modifier and not Tab) focuses it again with `focusVisible: true`, so the ring is back as soon as the keys move the end.
    - No CSS changes for it: the rings keep their `:focus-visible` selectors. It covers a single thumb and both ends of a range. The spectrum variant's thumb is a `.slider-thumb` too and takes the press path, but no cell read it.
  - The stopped attempt of this round marked press focus with a `data-press-focus` attribute and kept every ring rule off it. That left the thumb `:focus-visible`, which the ruling rules out, so it was dropped.
- **Readings** (`range-ring`; "press" means a mouse press and release at 1440, a tap at 390):

  | build | each press (near end, far end, single thumb, the crossing drag) | a key after the press |
  | --- | --- | --- |
  | both heads | the thumb `:focus-visible`, the track's ring on, both engines, both widths, both themes | no end ring (the heads have none) |
  | round 2's cut (`rc3-r2`) | the thumb `:focus-visible` with its outline on, and the track's ring | ring on |
  | this round (`h4-o146`, `h4-r3`, `rc3-r3`) | not `:focus-visible`; no outline; the track keeps its resting shadow. The drag ends on the far thumb, unringed | `:focus-visible` again, the end's outline and the track's ring on |

  This holds in Chromium and Playwright WebKit, at 1440 light, dark and forced colours, and at 390 light and dark.
- **The ring against its own ground, by keyboard (Tab), sampled at 72 angles.**

  | | light: min / median | dark: min / median | angles under 3:1 |
  | --- | --- | --- | --- |
  | Chromium | 2.24 / 3.05 | 2.63 / 4.04 | 21 light, 2 dark |
  | WebKit | 1.64 / 3.04 | 1.91 / 4.06 | 33 light, 9 dark |

  - The low arc is over the fill side, the thumb's right, where the ring sits on the warm fill. Round 2's 3.27:1 (3.10 in WebKit) was one point, the top centre. The ring's ink is the house perimeter rung, so lifting it over the fill is the palette's ground and the rings lane's (B9), routed below.
  - Under forced colours in Chromium the ring is `Highlight`, median 11.1:1; it reads 1.07:1 at 22 angles, over the fill side, where the fill under it is drawn in the same system colour. That goes to B9 with the arc. Playwright's WebKit matches `forced-colors: active` without forcing the palette, so its arm paints a translucent light blue on the cream page (median 1.56:1). Safari has no forced-colours mode, so no user sees that; it is recorded so no one reads it as a fault.
- **The command ring.** Round 2's readings stand; the critic added none. Inline command on 11.1.x: 4.36:1 light and 6.16:1 dark in Chromium, 4.58 and 4.93 in WebKit. The palette in a light CommandDialog reads 2.26 to 2.39:1 on the dialog's plate over its scrim, routed to B9 in round 2.
- **Units.** Red: 6 of 6 fail on both heads. Alone and chain: 6 of 6 on both. The press case runs under happy-dom, which matches `:focus-visible` on any focus and ignores focus options, so the test stands in an engine's answer on each thumb (a focus is visible unless taken with `focusVisible: false`). The browser cell is the witness.
- **The release.** Row 146 rides 11.2.0, not 11.1.2. Atlas and Home Assistant were told "from 11.1.2", so their notes now say 11.2.0 (SITES.md). Row 210's forced-colours half (CSP15) stays with row 210.

## The rows as round 2 built them

None of these patches changed this round. The readings are round 2's (`record/r2/`) and the critic's (`record/critic-r2/`), on the same two heads.

### Row 44: the Select chevron turns on its own trigger

- **Cause.** The chevron's rotation keyed on `in-data-[state=open]`, which matches any open ancestor. A closed Select inside an open Popover or Sheet showed its chevron turned.
- **Cure** (`44-select-chevron-own-trigger.patch`, `SelectTrigger.vue`). The rotation keys on the chevron's own `data-turned`, which `DisclosureChevron` sets from the trigger's own Select root.
- **Readings.** A closed Select in an open Popover and in an open Sheet computes `rotate: 180deg` on both bases and `none` with the row, in both engines, at 1440 and 390, in light and dark. Unit: red 1 of 2 failed on both heads; alone and chain 2/2.

### Row 45: the coarse floor on the Select trigger (and on 11.1.x, the command field)

- **Cause.** The shared coarse floor is `[data-control-target]` (`utilities/responsive.css`). The Select trigger never carried it, so a compact `h-8` trigger paints 32 px tall on a phone. On 11.1.x the command field did not carry it either.
- **Cure.** `45-select-command-coarse-floor.patch` (11.1.x) stamps `RekaSelectTrigger` and `RekaComboboxInput`. `45-select-coarse-floor.over-rc3.patch` (11.2.0) stamps the trigger only: on rc.3, M-12's field already takes `--control-h-md`, at least 44 px on a coarse pointer.
- **Readings** (trigger, field, in px):

  | build | 1440 | 390 |
  | --- | --- | --- |
  | h4 base | 32, 32 | 32, 32 (RED) |
  | h4 with the row | 32, 32 | 44, 44 |
  | rc.3 base | 32, 38 | 32, 58 (RED) |
  | rc.3 with the row | 32, 38 | 44, 58 |

  In both engines. Unit: h4 red 3 of 4 failed, alone and chain 4/4; rc.3 red 2 of 3, alone and chain 3/3.

### Row 47: the tab indicator measures layout pixels, and its first placement lands

- **Cause.** The indicator measured with `getBoundingClientRect`, in visual pixels, so under a half-scale ancestor the pill was half its tab's width. Its first placement also glided in from zero width.
- **Cure** (`47-indicator-layout-pixels.patch`, `useSelectionIndicator.ts`). It measures in layout pixels, holds a zero box unplaced, and lands its first placement with no transition. A `landing` flag holds until the next tick commits the frame, since the mount's measure and the resize observer's first callback share a tick.
- **Readings.** Base: 37 px for a 74 px tab under a half-scale ancestor, and a glide from 0. With the row: 74 for 74, first frame at full width. Both engines, both heads. Unit: red 5 of 7; alone and chain 7/7.

### Row 48: a disclosure animates only on a change after mount

- **Cause.** A force-mounted closed Collapsible or Accordion region played its close keyframe on mount.
- **Cure** (`48-disclosure-armed.patch`). `AccordionContent` and `CollapsibleContent` write `data-armed` on their first state change, and `disclosure.css` gates every keyed animation on it.
- **Readings.** Base: `disclosure-close` (`disclosure-fade-close` under Reduce Motion) runs at mount. With the row nothing runs at mount; the first open still animates. Both engines. Unit: red 2 of 9; alone and chain 9/9.

### Row 51: the cap and run clip only where a scroll timeline exists

- **Cause and cure** (`51-dock-cap-scroll-timeline.patch`, `dock/styles/run.css`). The clip sits behind `@supports (animation-timeline: scroll())`.
- **Readings.**
  - Firefox 151, the fault's engine, read by the critic (`record/critic-r2/f-cap.json`, `f-cap-nt.json`): on h4's base the run's start rounds at 8 px 24 px and its end at 0 px, with the clip and cap animations attached and never driven. With the row both ends rest at 20 px 24 px and no animation is attached, on h4's chain and rc.3's.
  - Chromium and WebKit have scroll timelines and read no change. Unit: red 2 of 2; alone and chain 2/2.

### Row 53: a static dock keeps its own hairline

- **Cause and cure** (`53-static-dock-hairline.patch`, `adaptive-legibility.css`). A static plate's edge rides `--glass-border-dock`, not the fainter floating ring.
- **Readings.** The static edge reads 0.05 against the live dock's 0.08 on both bases, and 0.08 with the row, both engines, both themes. Unit: red 1 of 1; alone and chain 1/1.

### Row 54: a pager in a dock is never the run's destination

- **Cause and cure** (`54-pager-never-run-destination.patch`). The run mark skips a pager. The capsule clip narrows to `.glass-dock .dock-icon-button.glass-capsule-hover`. The pips take `flex: 0 1 var(--pager-hit-cell); min-inline-size: 0`. The line's `flex: none` and `min-inline-size: max-content` on the rail are left out, and the test holds the rail free of them.
- **Readings.**
  - dock-pager: the run mark no longer lands in the pager.
  - pager-sized: the pips sit inside a 200 px rail (33 to 232), where on the base they span −28 to 292.
  - The narrowed clip changes more than the pager (the critic's dock cell). On the bases every glass capsule in a dock clips its fill to the content box. With the row only the dock's icon buttons do, so a toggle chip (12 px padding) and a glass `Button` (16 px padding) in a dock now paint their fill to the border box, in both engines. SITES names it.
  - The long pager at 360 to 430 (12 dots at the 44 px floor): 572 to 580 px wide on every build, in a 296 to 366 px row or plate, with and without the row. Row 54 neither causes nor cures it; it is routed below.
  - Unit: red 3 of 4; alone and chain 4/4.

### Row 57: a ring-off rail's active end dot is whole

- **Cure** (`57-pager-end-dot-whole.patch`, cut over 54): `contain: layout` in place of `contain: layout paint`.
- **Readings.** On both heads, in both engines, the active end dot of a five-dot ring-off pager reads whole with paint containment in place, so there is no RED. Unit: red 4 of 5; alone and chain 5/5 (the test reads the rule).
- **State.** Routed (LANDING).

### Row 60: the compact dock door's touch slop, with no added scroll width

- **Cure** (`60-dock-compact-slop.patch`). The compact door joins the transparent `::after` slop the dock's triggers carry, capped at the door plus its two ring reserves on the inline axis.
- **Readings.** At 360, 390 and 430 the press area grows from 31 × 31 to 38 × 44 px, both engines. A run of 12 compact doors in a narrow seat scrolls to 465 px with and without the slop, and the page does not scroll. At 1440 the door stays 28 × 28. Unit: red 2 of 2; alone and chain 2/2.

### Row 61: the aurora fallback's ellipse radii

- **Cause and cure** (`61-aurora-fallback-ellipse.patch`). `circle 41.20%` is invalid (a circle's radius must be a length), so the still fallback's declaration was rejected whole; it now writes `ellipse r r`.
- **Readings.** With no 2D canvas the ground's `background-image` computes `none` on the base and 64 radial layers with the row, both engines, both themes. Unit: red 1 of 1; alone and chain 1/1.

### Row 62: the paper grid's knob

- **Cure** (`62-paper-grid-knob.patch`). `.paper-grid` restates its three derived lines so they read the element's own `--paper-grid-opacity`. No name is added.
- **Readings.** A surface that sets the knob paints its lines at the root's 0.128 on the base and at 0.64 with the row. A knob set on an ancestor had no effect on the base either. Unit: red 1 of 1; alone and chain 1/1.

### Row 64: the four reads

- **(a) A dock under a resting pointer (built: `64a-dock-holds-under-resting-pointer.patch`).** The fold timer returns early while a hover-capable pointer rests on a hover dock; a press dock keeps its window. Bases fold at 7.0 s; with the row the dock holds through 8.5 s and folds about 6 s after the pointer leaves, both engines, both heads. Unit: red 1 of 4; alone and chain 4/4.
- **(b) A hover note's link by keyboard (read, routed).** Tab skips the note's content in Chromium on both heads.
- **(c) A Sheet sampling twice (read, routed).** The sheet's sampler sits over the graded halo's, on the same box, at opacity 1.
- **(d) The selected tab pill against its track (read, routed).** 1.53 / 1.02 in Chromium and 1.36 / 1.03 in WebKit (light / dark).

### Row 176: the Carousel's dots at the coarse minimum

Closed with a reading. On both heads, with and without the rows, the seven dots are 44 × 44 px at 360, 390, 430 and 844 on a coarse pointer and 24 × 24 at 1440, both engines, with the pager inside the page.

### Row 56's root: the detent recognizer claims a press at pointerdown

- **The root.** `onPointerdown` in `sheet/detents/use.ts` claims every press it does not exempt: it sets `dragging` and takes pointer capture on pointerdown, before the pointer has moved. Capture retargets the click to the sheet, so under a mouse or a pen every press target off the `INTERACTIVE` list picks nothing.
- **What row 56 leaves open.** Row 56 (landed) adds `[role="option"]` to the list, which cures options by name. The critic's `sheet-label` cell (round 1) reads the class still open at 1440 with a mouse, in both engines: a `<Label for>` beside a Checkbox, and a `div role="button"` row with a click handler, in a detented bottom sheet. Neither responds. The same page with no detents passes, and by touch at 390 both pass.
- **Routed** to B4's row 167, with `sheet-label` as its RED. The cure would start a drag and take capture only once the pointer has crossed a slop on the sheet's axis. Row 49's list entry still stands after that, since a slider owns its drag from its own pointerdown.

## Routed, with readings

| what | to | reading |
| --- | --- | --- |
| Row 56's root | B4, row 167 | Above, with `sheet-label` as its RED. |
| The range ring's arc over the fill, with the palette's ground | rings (B9) | By keyboard, 2.24 to 2.63:1 at its lowest in Chromium (21 and 2 of 72 angles under 3:1, light and dark) and 1.64 to 1.91:1 in WebKit (33 and 9), over the fill side. Under forced colours in Chromium it meets the fill's own `Highlight` there (1.07:1 at 22 angles). |
| Row 210's forced-colours half (CSP15) | row 210's lane | This row takes the press half only. |
| A long pager at the coarse floor | the dock lane (B5), or the pager's owner | 12 dots at 44 px make a 572 to 580 px pager, past a 360 to 430 px phone in a row or a dock seat, on both heads. |
| Row 57 | the dock lane (B5) | No RED on either head. |
| The palette ring in light | rings (B9) | 2.26 to 2.39:1 on the dialog's light plate over its scrim. |
| A hover note's link by keyboard | menus (B6) | Tab skips the note's content in Chromium on both heads. |
| A Sheet sampling twice | surfaces (B4) | The sheet's sampler sits over the graded halo's on the same box, at opacity 1. |
| The selected tab pill against its track | rings (B9) or controls (B10) | 1.53 / 1.02 (Chromium) and 1.36 / 1.03 (WebKit), light / dark. |
| The ✕'s rung against a host's sticky header | B4, row 69 | The critic's `sheet-close-z` cell: a header at `z-index` 2 or more covers the ✕ on the landed row 55. |

## Related suites and typecheck

One light guarded vitest run per head's base and chain, `--maxWorkers=2`, over the suites the rows touch: styles, select, command, dock (both folders), pager-dots, carousel, sheet, aurora, tabs, accordion, collapsible, slider (both folders), chip, toggle-group (both folders), configurator and the motion composables (`harness/r3/suites.sh`).

| run | test files | tests | failed |
| --- | --- | --- | --- |
| h4 base (`related-h4-base.log`) | 126 passed, 2 failed, 4 skipped | 1155 passed | 2 |
| h4 chain (`related-h4-chain.log`) | 141 passed, 2 failed, 4 skipped | 1197 passed | 2 |
| rc.3 base (`related-rc3-base.log`) | 129 passed, 2 failed, 4 skipped | 1186 passed | 2 |
| rc.3 chain (`related-rc3-chain.log`) | 144 passed, 2 failed, 4 skipped | 1227 passed | 2 |

The same two tests fail on all four, and neither is a row's: `backdrop-prefix-normalization.test.ts` reads the built `dist/`, which the trees do not build, and `dissolve.test.ts` reads a file under `docs/`, which the archives leave out.

`vue-tsc --noEmit` on src passes on both chains with 0 errors (`tsc-h4-chain.log`, `tsc-rc3-chain.log`).

The chain runs and the typecheck were run again after each later cut of 52b (`REFS=chain`), last on the final chains, with the same counts and the same two failures each time; the logs named above are the last runs. The fifth cut's first form, which set the rim in the lane, failed one more test there, the lane's own register test (row 52b).

## Machine events

- **The stop at 05:52.** This seat's first attempt this round was stopped to carry the orchestrator's rulings. Its files were read first. Its 52a cut holds and is kept as it was. Its 52b clock change is kept, and the rim then took four more cuts (row 52b). Its 146 press half (`data-press-focus`) was replaced, as above. Its two builds of that cut (`trees/dist-r3/h4-ord3`, `rc3-ord3`) and its `ord3` branches are not read here.
- **WebKit lock.** Every WebKit run took the machine-wide lock, which other seats held for most of the morning. Nothing was refused. The queue files in `record/r3/` hold each run's times:

  | run | queued | started | ended |
  | --- | --- | --- | --- |
  | `w3` (every cell) | 06:13 | 06:17 | 06:21 |
  | the first rim page | about 06:23 | stopped by this seat at 06:37, before any browser started, to ride with the chip cell | |
  | `w3b` | 06:38 | 06:50 | 06:50 |
  | `w3c` (the second rim page) | 06:53 | stopped at 06:56, before any browser started, to ride with the third cut's chip cell | |
  | `w3d` | 06:57 | 07:20 | 07:21 |
  | `w3e` (`diag.mjs`) | 07:22 | 07:42 | 07:42 |
  | `w3f` (`diag2.mjs`) | 07:43 | stopped at 08:05, before any browser started, while a 90-minute run held the lock, to ride with the fourth cut | |
  | `w3g` | 08:06 | 08:12 | 08:13 |
  | `w3h` | 08:17 | 09:38 | 09:43 |

- **One browser run at a time.** No two of this seat's browser runs overlapped: each Chromium run went between two WebKit runs, never while one was queued and could start. The light unit and suite runs ran while WebKit runs waited on the lock, as round 2's did.
- **The zone and the disk.** Every guarded run printed the zone ARMED warning, a warning only. The zone read 11.0M at 06:44 and 12.8M at 09:02, under the 16M line. Free disk stayed above 200 GB.
- **Trees not deleted.** The session's permission check refused the removal of this round's two stale builds (`trees/dist-r3/h4-ord3` and `rc3-ord3`), once by variable and once by literal path, and was not tried again. Nothing is logged in `DELETED.tsv`, since nothing was deleted. Every tree under `trees/` stays for the owner or the next seat to remove, all regenerable: round 2's `h4`, `rc3`, `h4u`, `rc3u` and `dist3`, the Dec 1 trees (`r2`, `r2u`, `r2-df`, `r2-112`, `r2-dist`), the critic's four, and this round's `dist-r3` (with `h4-c3`, the third cut's build kept for the diagnosis). No removal was tried after the refusal.

## What was not run

- A real iPhone or Safari, for every touch row and for the WebKit-only rim. Playwright WebKit is the engine build, not the shipping app.
- Firefox this round. Row 51's Firefox reading is the critic's (`record/critic-r2/f-cap.json`, `f-cap-nt.json`); no other row's fault is Firefox's.
- A tap on the chip at 390. The `chip-pick` cell picks with a mouse at 1440; a touch tap, which hovers and presses at once, was not read on its own.
- The whole vitest suite. Each changed row's own tests ran three ways on both heads, and the related suites ran on each base and on each final chain.
- The test-project typecheck (`tsconfig.test.json`); round 2 read its two `FourierField` errors, which need a built `dist`.
- The unchanged rows' own cells (round 2's probe) on this round's builds. Their patches did not change. This round's rows share files with them in `SelectTrigger.vue` (a comment in 52a; 52b's register reaches the trigger, whose resting rim reads as before) and `slider/styles.css` (52a and 146 on separate rules). The `chev` cell reads row 44's chevron on the chains.
- WebKit's every-cell run on the final chains: WebKit read every cell on the chains after 52b's first cut, and the chip and resting rims on the final ones.
- The command ring's contrast, and the palette ring, again.
- The critic's `sheet-label` cell on these heads. Row 56's root rests on its round-1 reading.
- Row 210's forced-colours read against CSP15.
