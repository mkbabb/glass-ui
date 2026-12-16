# BM-3, the spring steps, build round 3: landing

`cure.patch` (sha256 `92ae03e8ca2a7562…`, 3,875 lines, 76 files, +1,383 −857) lands in
11.4.0, BM's parts minor. It is the six row patches in `rows/`, in order. It was built on an
archive of v11.3.0 (`f4f316d1d`, the latest published tag) without `docs/`, in the lane's one
tree (`trees/t`, its own git root, `node_modules` a link to the main checkout's). The tree's
`rows` branch holds one commit per row; `cure` holds the build commits they were picked from
(`tools/rows.sh`).

`git apply --check cure.patch` is clean on v11.3.0, and the six row patches applied in
turn give the `rows` head exactly (`readings/apply-check.txt`, 18:22).

## Round 3: the critic's two, each at its root

| Item | The cure | Its witness, red then green |
|---|---|---|
| B7. `playSpring`'s handle lost its place once the settle ended: after a landing or `stop()`, `state()` read the start and `retarget()` threw the body back to it | The handle keeps where it left the body (row 5). A finish records the committed rest, clamped, at speed 0; `stop()` records the drawn place at speed 0; `state()` and `retarget()` read that record from then on. The dip does the same: its landing records its rest, `stop()` records where it held the body, and a retarget after a `stop()` also ends the fade back in that the stop started. The fade of an opacity change already read the drawn opacity, which its commit leaves on the node, so it needed nothing. The unit stub's `cancel` now empties the clock, as a browser's does | Unit (`playSpring.test.ts`): three new cases, a landing then a retarget on the `finishes` stub, a `stop()` then a retarget, a dip's `stop()` then a retarget. On round 2's player all three fail (`readings/unit-r3-player-red.txt`: the landed handle reads `{ value: 0, velocity: 900 }`, the stopped one `{ value: 0 }` where the body was held at 145 px, the stopped dip `{ value: 120 }` where it was held at 0); on the fix 9/9 pass. Browser (`player`): `land-retarget`, `stop-retarget` and `dip-stop`, at 1440 and 390, light and dark, in both engines. Round 2's player 0/4 each: after the landing the first frame is at 6 to 9 px in Chromium and 1 to 11 px in WebKit, where the body rested at 240 (a step of 229 to 239 px in one frame); after the stop, at about 0 where it was held at 137 to 166 px; after the dip's stop, the body shown at the old rest for 12 frames in Chromium and 9 in WebKit. The fix 4/4 each: the first frame after the turn at 236 to 239 px, the largest step 9 to 14 px; after the stop, within 5 px of the held place, which the handle reads to a quarter pixel; after the dip's stop, no frame at the old rest. The critic's own probe on round 3's player (`critique-r2/probe2.mjs`, run read-only into `readings/w3/probe2-r3-chromium.json`) reads `{ value: 240, velocity: 0 }` after the landing and a first keyframe of 240px for the retarget |
| B8. keyframes.js's demo flashes on every scene swap under Reduce Motion once it moves to 11.4.0, and neither its letter nor the CHANGELOG said so | No change to glass's rule. The keyframes letter now leads with it: it names `fadeInPage` (`useSceneTransition.ts:179`, started at `:137`), the `opacity: 0` rule at `App.vue:552` and the comment at `useSceneTransition.ts:55-63` that cites v11.3.0's rule, says the shared page brightens by about a third for a moment, and gives both ways out: drop the two and leave the swap to glass's fade, or keep the fade and set the old picture's `animation: none` and both pictures' `mix-blend-mode: normal` in the same reduced block. The CHANGELOG's Reduce Motion line gains the sentence for any site that fades one picture itself. The other sites were read again for a fade of one picture under Reduce Motion: none has one (atlas skips the view transition there for its own outlet fade; fourier's header, daraksha's dock and the invitation's theme set both pictures; gaggle's flip fades both on one clock; value.js, sci-report and Home Assistant style no view-transition picture) | A reading, `proof/site-fade.mjs` (`readings/w3/site-fade-*.json`): keyframes.js's swap as its demo writes it, held at 20, 55, 100 and 140 ms, the page's grey 128 read from the drawn page. With the site's code as it is, the grey holds 128 at all four times on v11.3.0 and draws 157, 170, 160 and 135 on the cure (136 at 140 ms in WebKit), the two pictures' opacities summing to 1.33 at 55 ms under `plus-lighter`, in Chromium 149 and WebKit 26.5 alike. With the two taken out, glass's fade alone holds 128 throughout (129 at 55 ms in Chromium, a rounding), its two pictures summing to 1.0. With the fade kept and the old picture held still and unblended, 128 throughout. So the flash is the site's code meeting the cure, and each of the letter's two ways removes it |

Round 2's notes, each:

1. **A named group whose box changes, under Reduce Motion.** Cured at the root (row 6):
   `routeTransition` names no window under Reduce Motion, so the root pair carries the
   cross-fade and no picture is drawn at another box's size; the sheet's comment says so. A
   unit case (`useRouteTransition.test.ts`) fails on round 2's helper (it names
   `gl-route-window` on the card, its label and the page) and passes on the fix. A new
   reduced cell, `route-zoom`, opens a section's card into its page in the demo (a typed
   `zoom`), in both engines: v11.3.0 0/4 (no view-transition animation: the page swaps in
   one frame); round 2's demo 0/4 (at 1440 the card's picture, 309 px wide, drawn at the
   page's 1,296 px, 4.19 times its width; at 390 drawn at the page's place, 748 px from
   where the card stood); round 3's 4/4 (fades of 150 ms, nothing travelling, no window
   named). "Next page" (`lateral`) reads 4/4 as in round 2, now 4 to 6 fades instead of 7 to
   10, since its window is not named either.
2. **The stale comment** at `view-transition.css:176-178` now says the zoom rides `bloom` and
   lands on its rect without passing it (row 2).
3. **The sortable list's cancel** (pre-existing). Read at its source: `cancel()` in
   `drag.ts` sets the closing mark and then, in the same task, takes the lift off. So at a
   cancel the item's list is `transform` alone and its fill and swell cut, on v11.3.0 and on
   the cure alike; the closing rule's press clock reaches a fill only when a new lift starts
   within the 400 ms the mark stays, where it runs 120 ms on the cure (280 ms on v11.3.0).
   Both go to the row that owns the list (Not this round's, below).
4. **The staff's playhead** is named in question 5 as new on the cure: v11.3.0's universal
   zero overrode its own reduced arm, and now the arm runs.
5. **The reduced half of `origin`** stays a reading, as round 2 recorded it.
6. **Stacking** is read again against the patches as they stood at 19:39: `bm-1` (18:41, new
   this evening), `bm-5` (18:18), `bm-6` (17:58), `bm-13` (2026-12-05). Below.
7. **G-5 with motion on** is a reading for FINAL, not a pass: 84 and 83 page-thread legs under
   167 ms per view on both trees, v11.3.0's own, none added (table below).
8. **A release at its rest keeps its speed**, by design (`velocitySettleThreshold:
   Infinity`): a flick from the rest plays out and back. A reading.

## Round 2: round 1's six, each at its root

These hold as round 2 built them. Round 3 read B1's and B4's cells again on both trees; the
others keep round 2's runs (Witnesses, below).

| Item | The cure | Its witness |
|---|---|---|
| B1. glass's own route change cut under Reduce Motion | `startViewTransition` keeps its instant path for an engine with no API only, so `useRouteTransition` and every `/motion-core` caller run the transition under reduce and the sheet's reduced rule makes it a 150 ms cross-fade in place (row 6). Round 3 adds that the route change names no window there | `reduced` `route-view-transition`, the demo's "Next page": no view-transition animation on v11.3.0 (the page swaps in one frame), fades of 150 ms and nothing travelling on the cure |
| B2. colour and opacity legs on spring clocks cut under Reduce Motion | Each moves onto an effect clock (rows 1 and 6); the outline-only list on ringed parts and the marks' and the toggle's carves go; the sweep counts a cut; the dock's fold has its cell | the sweep's cuts 130 and 126 per view on v11.3.0, 17 and 17 on the cure, each of the 17 cut on v11.3.0 too (question 5) |
| B3. page-thread legs taken to 120 ms by row 1 | Every fill, ink, shadow, corner and frost on the press spring leaves it, onto `--duration-fast` on `--ease-standard` (200 ms) or the present spring (row 1) | the sweep with motion on adds no page-thread leg under 167 ms |
| B4. a reduced dip wrote the node's opacity | The dip never writes opacity, and a retarget mid-dip goes on from the drawn place and opacity (row 5) | `player` `dip-class` and `dip-retarget`, red on round 1's player (`readings/w2/*-player-r1.json`) |
| B5. a Dialog with `origin` grew on panel; `useSpringMount` defaulted to panel | Both ride `bloom`, and `originFrame` holds the frame between its two boxes (row 2) | `origin`, the plate 12.9 to 19.7 px past its box on v11.3.0, none on the cure |
| B6. row 3 had no browser witness | The `cast` cell | `cast` |

## The rows

| Row | Patch | What a site sees | Witness, red on v11.3.0 and green on the cure |
|---|---|---|---|
| 1 | `row-1-spring-curves.patch` (28 files, +478 −458) | each `--spring-*` is one `cubic-bezier()`; each clock is its band settle again; a plate's, a field's, a sortable list's and a Dialog's fills and shadows fade over 200 ms off the press spring | G-1 `tokens` 0/8 → 8/8 in both engines; the sweep with motion on adds no page-thread leg under 167 ms |
| 2 | `row-2-entrances-on-bloom.patch` (18 files, +110 −93) | Dialog, Sheet, Popover, Toast, a Dialog from its opener, the route zoom, chart bars and a staff's notes enter on bloom and land still; the overlay leaves in 222 ms | `entrance` 12/16 → 16/16, `running` 0/4 → 4/4, `origin` 4/8 → 8/8 (its motion-on half 0/4 → 4/4), each in both engines |
| 3 | `row-3-punch-readers-on-present.patch` (4 files, +30 −24) | the cartoon cast follows its press on present | `cast` 0/4 → 4/4 in both engines |
| 4 | `row-4-canvas-fade.patch` (6 files, +35 −71) | a canvas's first appearance animates `opacity` alone | `canvas` 0/4 → 4/4 in both engines |
| 5 | `row-5-settle-player.patch` (6 files, +439 −12) | `playSpring` on `@mkbabb/glass-ui/motion`; once a settle has landed or been stopped its handle reads where it left the body, still; peer `@mkbabb/keyframes.js` `^6.6.1` | `player` 8/16 → 36/36 in Chromium and 6/16 → 36/36 in WebKit, its five handle cells judged on the cure (red on round 1's player or round 2's), `cold` 0/4 → 4/4, each in both engines |
| 6 | `row-6-reduced-motion-rule.patch` (33 files, +298 −206) | under Reduce Motion glass's fades run 150 ms or less and a move on a spring lands at once; every view transition, glass's routes included, cross-fades, and a route change names no window; the grasp lets go on a fade | G-5 `reduced` 20/36 → 36/36 in both engines, its two route cells 0/4 → 4/4 each; the sweep's cuts 130 and 126 → 17 and 17 per view in both engines |

### Row 1: the tokens, and the legs that leave the press spring

`scripts/regen-spring-tokens.mjs` writes each `--spring-*` as the closest single
`cubic-bezier()` to its row's closed form, fitted (minimax, Nelder-Mead from fixed starts, so
every run gives the same curve) over the row's band settle. Each curve leaves rest at no
speed (`y1 = 0`), lands on 1, and passes 1 only on panel (ζ 0.71), by 4.20 % against its
closed form's 4.21 %. The generator writes the tokens; no hand edit.

| Row | Curve | Clock (v11.3.0 → cure) | From its closed form | From v11.3.0, in real time | Pass 2's fit |
|---|---|---|---|---|---|
| press | `cubic-bezier(0.247, 0, 0.355, 0.803)` | 0.28 s → 0.12 s | 1.91 % | 1.91 % | `(0.244, 0, 0.251, 0.672)`, 1.91 % |
| present | `cubic-bezier(0.163, 0, 0.228, 0.905)` | 0.33 s → 0.20 s | 2.22 % | 2.23 % | `(0.197, 0, 0.124, 0.808)`, 2.22 % |
| dock | `cubic-bezier(0.211, 0, 0.304, 0.856)` | 0.43 s → 0.21 s | 2.32 % | 2.33 % | `(0.232, 0, 0.18, 0.703)`, 2.32 % |
| panel | `cubic-bezier(0.215, 0, 0.058, 1.288)` | 0.67 s → 0.45 s | 3.71 % | 3.78 % | `(0.215, 0, 0.059, 1.288)`, 3.67 % |
| bloom | `cubic-bezier(0.184, 0, 0.237, 1)` | 0.58 s → 0.37 s | 0.95 % | 1.10 % | `(0.183, 0, 0.237, 1)`, 0.97 % |
| world | `cubic-bezier(0.177, 0, 0.065, 1)` | 0.72 s → 0.57 s | 2.44 % | 2.57 % | `(0.176, 0, 0.066, 1)`, 2.46 % |

(`readings/curves.json`; `proof/strip.svg` draws each curve beside its closed form and
v11.3.0's `linear()` in real time.) The clock is the band settle (question 1): a single
cubic fitted over a row's 0.1 % horizon misses its spring by 6.5 to 11.9 %, over the band
settle by 1.0 to 3.7 % (`readings/fit-horizon.json`). Every exit clock keeps v11.3.0's value
(0.6 of the band settle now). 11.1.2's generator (row 34) is in v11.3.0; row 1 rewrites its
curve and clock and keeps its exit and arrival blocks. The fixed lengths dock-frames' M2 sweep
gave (`0f76cef5b`) stay fixed and equal the band settles again.

A 120 ms press clock is a compositor leg's (the press's scale, 8 frames at 60 Hz with the
steepest carrying 0.232). Law 7 puts a page-thread leg at 167 ms or more, so every fill, ink,
shadow, corner and frost on the press spring leaves it in the same row: the ladder's five
rungs, a field's channels (`--field-control-duration`), the sortable list's fills and handle,
the Dialog's plate and close, onto `--duration-fast` on `--ease-standard` (200 ms: 12 frames
at 60 Hz with the steepest carrying 0.221, 6 at 30 Hz with 0.372); the sortable ghost's corner
and frost onto the present spring (200 ms, zero under reduce). The Slider's fill plate is the
one left: BM-5 rewrites it as `--slider-press-clock` (stacking, below).

### Row 2: every entrance on bloom

`--enter-overlay-spring`/`-clock`, `--route-zoom-*`, `.viz-bar` (and the stagger cap) and the
staff's notes and transport move from panel to bloom; `--exit-overlay-duration` and
`--route-collapse-clock` to bloom's exit clock, 222 ms (from 250 ms); the overlay's fade
clock from `--duration-slow` (450 ms) to `--duration-normal` (300 ms), inside bloom's 370 ms.
A Dialog grown from its origin rides bloom at every size (the room test is gone with the
panel arm), `useSpringMount` rides bloom when no row is named, and `originFrame` holds a
surface between its two boxes, since bloom's own spring (ζ 0.9) peaks 0.15 % past rest. After
the row glass reads `--spring-panel`, its clock and the `panel` JS row nowhere by default;
`useLiquidReveal`, `useElementMorph` and `useDockCtaReceive` take `panel` only where a caller
names it. The route window's comment in `view-transition.css` names bloom (round 3).

Each overlay entrance at 200 ms (`entrance`, `at200`, Chromium at 1440 light), cure against
v11.3.0: the Popover's rise 0.84 (0.98) and its fade 0.93 (0.80); the Dialog's fade 0.88
(0.92); the Sheet's slide 0.80 (0.81); the Toast's fade 0.94 (0.79). Bloom's attack is slower
than panel's, so the Popover has about 1.2 px of its 8 px rise left at 200 ms, where it had
0.2 px, and its fade is further along (question 9).

### Row 3: the punch readers

5239d467e had already moved the caret (`btn.css`), the chip and the liquid entrance off the
punch token on v11.3.0. The row moves the last reader, the cartoon cast
(`glass-atom.css:50-51`), to present, and corrects the token's comment. `btn.css` is not
touched.

### Row 4: the canvas fade

`@keyframes substrate-reveal-bloom` keeps its opacity fade (1,100 ms, `--ease-out`) and drops
the `filter` peak; the comments that said it rode the punch token or lifted the field are
corrected.

### Row 5: the settle player

`playSpring(el, { property, format, row, from, to, velocity, clamp })` samples
`springKeyframes` (keyframes.js 6.6.x) from the row's closed form, the body's position and
speed, and plays them on `element.animate()` with a `linear` easing. A `translate` settles
within half a pixel; `clamp` holds a control's frames at its rest and reads speed 0 there;
`retarget` samples again from the drawn position and speed; `stop` commits and ends. The end
value is committed to the node's style and the animation dropped, and from then on the
handle reads where it left the body, at speed 0: the rest it landed on, or the place `stop()`
held it (round 3). Under Reduce Motion an opacity change fades over 150 ms, and a move dips,
100 ms each way, without ever writing the node's opacity; a dip's handle keeps its end the
same way. The peer and dev ranges move to `^6.6.1`; the lock takes keyframes.js 6.6.1, which
pins value.js 4.3.0 (dev only). No glass part plays it yet; BM-4 and BM-11's settles are its
first readers.

### Row 6: the reduced-motion rule

- `scheme-spring.css`: under reduce every `-settle` is 0 s (generated), and
  `--transition-liquid-spatial-duration` with them. An exit keeps its clamp's floor, 120 ms.
- `scheme-motion.css`: `--duration-fast`, `-normal`, `-slow` and `-panel` are 150 ms under
  reduce; `motion-registers.css`: the engage releases over 150 ms are held to 150 ms.
- `a11y-overrides.css`: the zero `transition-duration` on every element is gone, and so is the
  outline-only list on ringed parts. The layer still stops every non-ambient animation and
  keeps its fade forms (tw-animate, the chevron, the controls' reduced lists). It mints no
  `transition-property`.
- `view-transition.css`, `useViewTransition.ts` and `useRouteTransition.ts`: under reduce a
  view transition's groups do not move and its two pictures cross-fade on `--duration-fast`
  (150 ms), in the `reduced-motion` layer with no `!important`; glass's helper runs the
  transition there, and `routeTransition` names no window there (round 3).
- Legs settled against the sweep: the grasp's release fade, the top layer's blur held at 0,
  `.hover-lift`'s lift at 0 with its shadow fading, the value mark, the sheet's grip, the
  deck's ground, the Button's opacity, a control surface's edge and lift.
- Carves the rule now covers are removed: the scrim's, the specular light's, the value
  mark's, the sheet grip's, the marks' (`mark.css`) and the toggle's. Comments that said the
  layer zeroes every clock are corrected.
- Carves kept, each doing what the rule cannot: the reveal's, the plate's fade list, the Vue
  fade classes', the configurator's, the carousel's and the expandable's fades, the deck
  turn's cross-fade, the Toast's dissolve, the Aurora's, the liquid entrance's, the
  timeline's, the staff's breath and its playhead. The dock's carves (`layers.css`, `run.css`)
  are the dock redesign's.

## Witnesses

`proof/witness.mjs` on each tree's built demo (`builds/demo-base`, v11.3.0's of 2026-12-09;
`builds/demo-cure`, rebuilt at the round-3 head at 18:22), one browser per run, a context per
cell, every context, the browser and the server closed in `finally`; WebKit under `guarded
--exclusive webkit`. Cells at 1440 × 900 and 390 × 844 (touch), light and dark; reduced cells
under `prefers-reduced-motion: reduce`.

Round 3 read the families it changed, `player`, `cold` and `reduced`, on both trees in both
engines (`readings/w3/{chromium,webkit}-{base,cure}.*`, log `round3-short.log`), and round 2's
player and demo under the new cells for their red (`{chromium,webkit}-r2.*`). The other
families keep round 2's runs (`readings/w2/`): round 3's cure demo differs from round 2's,
hashed file names aside, in the route transition's own module alone, and its main sheet is
the same file (`readings/w3/demo-diff.txt`); v11.3.0's is the build round 2 read. (A full
rerun was refused once for low disk at 18:41, queued again at 18:56 after the marker
cleared, and stopped at about 19:17, still waiting for the WebKit lock, for this shorter
one.) The base demo
was built against keyframes.js 6.0.0 and value.js 4.0.0 (the main checkout's), the cure's
against 6.6.1 and 4.3.0 (`pkgs/`, the cure's lock); the CSS cells are unaffected, and the
player, cold and origin cells load bundles built for their tree.

| Cell family | Chromium 149 base → cure | WebKit 26.5 base → cure |
|---|---|---|
| `tokens` | 0/8 → 8/8 | 0/8 → 8/8 |
| `entrance` | 12/16 → 16/16 | 12/16 → 16/16 |
| `running` | 0/4 → 4/4 | 0/4 → 4/4 |
| `canvas` | 0/4 → 4/4 | 0/4 → 4/4 |
| `cast` | 0/4 → 4/4 | 0/4 → 4/4 |
| `origin` | 4/8 → 8/8 | 4/8 → 8/8 |
| `player` (round 3) | 8/16 → 36/36 | 6/16 → 36/36 |
| `player` `dip-class`, `dip-retarget` | readings → 4/4 each | readings → 4/4 each |
| `player` `land-retarget`, `stop-retarget`, `dip-stop` | readings → 4/4 each (round 2's player 0/4 each) | readings → 4/4 each (round 2's player 0/4 each) |
| `cold` (round 3) | 0/4 → 4/4 | 0/4 → 4/4 |
| `reduced` (round 3) | 20/36 → 36/36 | 20/36 → 36/36 |
| `reduced` `route-view-transition` | 0/4 → 4/4 | 0/4 → 4/4 |
| `reduced` `route-zoom` | 0/4 → 4/4 (round 2's demo 0/4) | 0/4 → 4/4 (round 2's demo 0/4) |
| `reduced` `dock-fold` | 4/4 → 4/4, a reading | 4/4 → 4/4, a reading |

What each family reads:

- G-1 `tokens`: each `--spring-*` one cubic-bezier, `y1 = 0`, passing 1 only on ζ < 1 and by
  no more than its closed form; every `--enter-*` and `--route-*` register; both modes.
- `entrance`: Popover, Dialog, Sheet, Toast, no frame past rest; G-5's frame shares; 200 ms.
- `running`: a chart bar and a landing note never pass 1.
- `canvas`: the reveal animates `opacity` alone.
- `cast`: the cartoon cast through a press and its release, no frame past rest.
- `origin`: a Dialog grown from its opener, its box never past its own with motion on; under
  Reduce Motion a fade in place, no travel, done by 200 ms (green on both trees, a reading).
- `player`: release within 0.5 px at its speed; retarget keeps its speed; a control never
  passes 30 px; a reduced dip with 3+ fading frames and no travel; `dip-class` and
  `dip-retarget` (round 2's B4); and round 3's three. `land-retarget`: a release from 0 to
  240 px at 900 px/s lands and rests, and at 1,000 ms `retarget(100)`: the handle reads
  `{ value: 240, velocity: 0 }` at the turn, the first frame after it is within one frame's
  glide (40 px) of 240, and the body rests at 100. `stop-retarget`: a glide from 0 to 240 px
  held by `stop()` at 90 ms, then `retarget(-40)` at 300 ms: the handle reads the held place
  at speed 0, the first frame after the turn is within 40 px of it, and the body rests at
  −40. `dip-stop`: under Reduce Motion a dip from 0 to 120 px held by `stop()` at 40 ms,
  while the body is still drawn at 0, then `retarget(200)` at 250 ms: the handle reads
  `{ value: 0 }`, the body is never shown at 120, never travels, and rests at 200 at the
  node's own opacity. v11.3.0 has no player, so its five handle cells are readings; their
  red is round 1's player (`dip-class`, `dip-retarget`) and round 2's (`land-retarget`,
  `stop-retarget`, `dip-stop`). On v11.3.0 the mid-glide `retarget` is a CSS transition; in
  WebKit its frames lie about 10 to 12 px from both the spring that carries its speed and the
  one that sets out from still, so its count moves from run to run (0 of 4 in round 2, 2 of
  4 here).
- `cold`: the first fling on a cold page, the player loaded on its `pointerdown`.
- G-5 `reduced`: a site's 120 ms rule keeps 120 ms; Popover, Sheet, Select with 3+ fade
  frames, no travel, done by 200 ms; the dock's fold; the grasp's release on a fade; a native
  view transition and glass's own route changes cross-fading with no travel: "Next page"
  (`lateral`) and, new in round 3, a section's card into its page (`zoom`), where no named
  picture may be drawn at a box other than its own.
- The sweep (G-2 and G-5 in both modes; 68 story pages at 1440 light and 390 dark, every
  element read with motion on and again under Reduce Motion):

| Sweep, per view (1440 light / 390 dark) | v11.3.0 | cure |
|---|---|---|
| motion on: page-thread legs under 167 ms | 84 / 83 | 84 / 83, the same legs |
| motion on: parts with a leg outside G-2's set | 74 / 74 | 34 / 34, none new |
| reduced: spatial legs still running | 15 / 16 | 16 / 17 |
| reduced: fades over 150 ms | 3 / 3 | 0 / 0 |
| reduced: cut fade or colour legs | 130 / 126 | 17 / 17 |

The same in both engines. The 84 short legs are v11.3.0's own (the ring's 100 ms ink, the
controls' 120 ms colour legs and the like); law 7 has them under its floor on both trees, and
no row adds one, so G-5 with motion on is a reading for FINAL, not a pass. G-2's 34 are
spatial legs off the compositor (the dock's sizes, the sortable list's room, the
configurator's rows, the overlay plate's clip, the indicator's size, a field's frost) on the
same parts as v11.3.0, on shorter clocks. The travel and the cuts left on the cure are
question 5's. The base's other reds are the rows' faults: `linear()` tokens; the Popover's
rise passing its rest by 0.336 px and the bar and note on panel's 4.2 %; the canvas's
`filter`; the cast's and the origin Dialog's panel overshoot; the press's `linear()` passing
a control's 30 px rest; a reduced release that travels; no player to load; the grasp's fade on
a zero clock that never ends; a native view transition and the two route changes with no
animation at all.

**The clocks as the page resolves them** (`tokens`, both engines): with motion on, press
0.12 s, present 0.20 s, dock 0.21 s, panel 0.45 s, bloom 0.37 s, world 0.57 s, and the exits
0.12, 0.12, 0.126, 0.25, 0.222 and 0.25 s, each exit equal to v11.3.0's. Under reduce every
clock is 0 s and every exit 0.12 s.

## Unit, types and bytes

- Unit (`tools/unit.sh`, vitest on two workers, keyframes.js 6.6.1 resolved from `pkgs/`, on
  the `rows` head at 19:22): 3,255 pass and 40 fail (`readings/unit-cure-r3.*`). The 40 are
  v11.3.0's own and round 2's, test for test, every one environmental (`docs/` left out of
  the archive, `dist/` and `dist-demo/` unbuilt); none is new and none is gone. Round 3
  adds the player's three handle cases (red on round 2's player,
  `readings/unit-r3-player-red.txt`) and the route change's reduced case (red on round 2's
  helper, `readings/unit-r3-route-red.txt`), and the stub's `cancel` now empties its clock.
- Types (`readings/typecheck-r3-*.txt`): `vue-tsc` on src is clean; on tests the only errors
  are the two `@mkbabb/glass-ui/fourier-math` self-imports, which need `dist/`, as on v11.3.0.
- Census (`tools/census.mjs`, a static read of every transition leg,
  `readings/census-r3-*.json`): the same as round 2's on both trees (round 3 changes no
  transition leg). With motion on it finds no page-thread leg under 167 ms that v11.3.0 lacks
  but the Slider's plate (BM-5's) and the control surface's border and shadow, which are its
  reduced list read as if it ran with motion on; under reduce its cuts are the dock's, the
  Slider's, the visibility steps, and three legs whose carves it cannot read (the carousel's,
  the expandable's and the top layer's, each a 150 ms or 120 ms fade in the browser). The
  browser sweep is the reading.
- Bytes (`readings/bytes.json`): the demo's main sheet 368,100 → 363,424 B raw (−4,676 B),
  59,346 → 57,762 B gzip (−1,584 B); the six curve declarations go from 4,763 B to 284 B. The
  player: 2,736 B minified and 1,192 B gzip with its imports out, what a route that already
  loads keyframes.js's spring code pays; 7,699 B and 3,371 B gzip with keyframes.js 6.6.1's
  sampler in, value.js and glass's presets left out, what a route that loads none pays
  (daraksha's letter gives both). It lands only where a site imports it.
- Not run here: the library build, `verify:package` and the tests that read `dist/`. They need
  keyframes.js 6.6.1 installed, and the tree's `node_modules` is the main checkout's and is
  never installed into; they are owed at landing after `npm ci`.

## Stacking

- **Over v11.3.0**, which carries 5239d467e (the punch cap, after 14739bca9), 2f2050b53 (the
  arrival clock), 952126cf2 (the chevrons' cross-fade and the overlay's reduced rows),
  c0583ccaf (the canvas's held first frame), 11.1.2's generator and dock-frames' landing
  `0f76cef5b`. The reader lists were rebased over the four named commits on v11.3.0's text.
- **The dock redesign** (RULINGS-10 and ORCH-LINES-10): no row touches a file under
  `src/components/dock/`. The dock reads `--spring-dock-duration` 12 times in 6 files and
  `--spring-dock-exit-duration` twice; those CSS legs run 210 ms where the eleventh measure
  (on `51be9b238`, v11.2.2) reads 430 ms, and the exit clock is the same. The carrier's
  springs are its own JS. The redesign's reduced fade reads `readExitClock`, which gives
  120 ms under reduce on the cure (126 ms on v11.3.0), inside RU-238's 100 to 150 ms. Under
  Reduce Motion the dock keeps its own 0.14 s clock on its sizes (12 legs in the sweep) and
  its controls' zero lists (5 cut legs), as on v11.3.0; its carves in `layers.css` and
  `run.css` are no longer needed against a zero clock and are the redesign's to remove with
  those legs. The dock is not in the route grammar, so the reduced route change's unnaming
  does not reach it.
- **BM-1** (`bm-1/cure.patch` of 18:41, new this evening): its rewrite of the dark-mode
  toggle meets row 6 in one file, `dark-mode-toggle.css`, where row 6 takes out the toggle's
  reduced `transition: none` carve. BM-1's version has no such carve (its plate fades and its
  glyph holds still under reduce), so its file stands whole: if BM-1 lands first, leave out
  row 6's hunk on that file; if BM-3 lands first, BM-1 takes its own version of the file.
  The other 75 files of this patch and the rest of BM-1's apply in both orders
  (`readings/stack-check.txt`), `view-transition.css` and `a11y-overrides.css` included.
  BM-1's theme turn is a view transition typed `theme` with its own reduced 150 ms
  `!important` cross-fade, which row 6's rule leaves as it is; its glyph's shapes move on
  `--duration-fast`, not on a spring, so row 1 does not reach them.
- **BM-5** (`bm-5/cure.patch` of 18:18): both orders apply (`readings/stack-check.txt`, 19:39).
  BM-5 still writes the Slider's fill plate as `--slider-press-clock: var(--spring-press-duration)
  var(--spring-press)`. Over BM-3 that is a 120 ms page-thread leg, under law 7, so BM-5's
  rebase sets it to `var(--duration-fast) var(--ease-standard)`, as row 1 does for every other
  fill; its `press-ink.test.ts` constant follows. The Slider's reduced "holds still" rows
  stay BM-5's (question 5). BM-5 does not touch the player or the view-transition files.
- **BM-6** (`bm-6/cure.patch` of 17:58): both orders apply. BM-6 rewrites `DialogContent.vue`'s
  origin frame (`frame`, the plate fading where it stands on the way out); this patch's hold
  sits in `originFrame` itself, so the two compose, and after BM-6 lands over BM-3 the
  Dialog's row is still `bloom`. BM-6's reduced-motion and exit cells read the overlay's fade
  and exit clocks, which rows 2 and 6 change (fade 450 to 300 ms, 150 ms under reduce; exit
  250 to 222 ms; a Dialog from its opener on bloom), so they need a rerun over BM-3; BM-6's
  own landing places its popover entrance after BM-3's re-point.
- **BM-13** (`bm-13/cure.patch`): it and this patch both edit `package.json` and
  `package-lock.json` at neighbouring lines, so neither applies after the other. Land one,
  re-apply the other's manifest lines by hand (BM-13's `@mkbabb/fourier` dependency; this
  patch's two `@mkbabb/keyframes.js` ranges), and run `npm install --package-lock-only`, as
  BM-13's landing already says.

## The owner's questions, with defaults

1. **The clock.** Each spring's clock returns to its band settle (press 120 ms … world 570 ms),
   the length each curve is fitted over; on v11.3.0 it is the 0.1 % horizon. P4 names the
   band settle as the clock. What a person sees moves by under 4 %. The cost is the landing:
   press, present and dock end at 31 %, 12 % and 21 % of their mean speed and stop, and
   panel comes down onto 1 at 31 %, where v11.3.0's tail ran on (the closed form at dock's
   band settle moves at about 17 %). A 157 px dock glide over 210 ms stops from about 2.6 px a
   frame. *Default: as built.* The other way, the curves fitted over the horizon, misses each
   spring by 6.5 to 11.9 %.
2. **The keyframes.js floor in a minor.** glass's peer becomes `^6.6.1`. Sites that pin
   exactly are refused until they move, value.js's range moves on its own, and every `/motion`
   import links the sampler, so a forced older keyframes.js fails at build. *Default: as
   built, and each letter asks for the bump.* The other way puts `playSpring` on its own
   subpath, so only a site that imports it needs 6.6.1; it is a new entry for
   `subpath-policy.mjs` and `verify:package`.
3. **A site's own transitions under Reduce Motion.** 11.1.1's rule zeroed every transition in
   a cascade layer, a site's Tailwind utilities included. The rule as BM-3 states it acts on
   glass's clocks and mints nothing, so a site's own utility that moves something keeps its
   clock under Reduce Motion: 3 lines at value.js and 1 at keyframes
   (`readings/sites/moves-*.txt`), none at the others. *Default: as built, with each line named
   in its site's letter.*
4. **A site's fade on a spring clock under Reduce Motion.** Every spring clock is 0 s there,
   so a fade a site times on one lands at once: 18 lines at atlas, 3 at fourier, 1 at
   daraksha, 6 at gaggle; Home Assistant sets the same zero itself. *Default: as built, and
   each letter names the lines with `--duration-normal` as the fix.*
5. **The cuts and moves the rule does not reach.** The sweep (both modes, every story page,
   1440 light and 390 dark) finds 17 cut legs per view on the cure, where v11.3.0 has 130 and
   126, and each of the 17 is also cut on v11.3.0: the dock's controls (5) and the fading
   scroll in its run (1), on the dock's own zero lists; the Slider (7), which its sheet holds
   still under Reduce Motion as 11.1.1 published; the segmented tabs' indicator's opacity (1),
   whose list sits in a no-preference arm; and three of the demo's own (the canvas-tools
   artboard's two layers and the mini bars), which are not glass's. The spatial legs that
   still run under reduce are the dock's 12 sizes (13 at 390) on its own 0.14 s clock, and
   four at 150 ms: the demo's code chevron, chip seat and configurator specimen (the demo's
   own unlayered rules, as a site's would be), which also ran on v11.3.0, and the staff's
   playhead, which is new on the cure: its own reduced arm (`music-staff/styles.css:312`)
   moves it over 150 ms, and v11.3.0's universal zero overrode that arm. The playhead shows a
   quantity's place, so the arm's move is the staff's own choice. *Default: each goes with the
   wave that owns the part* (the Slider's with BM-5, the indicator's with BM-4's selection
   mark, the dock's with the dock redesign, the playhead's with the staff's next row), and the
   sweep reads them at each wave's landing.
6. **A clamped control meets its rest at speed.** The player's `clamp` holds every frame at
   the rest, as the brief asks, so a control flung at its rest stops there in one frame from
   the speed it had. *Default: as built.* The other way samples a critically damped spring
   from the same state for a control, which lands without passing and without the stop.
7. **The Command list's clock** (pre-existing). `command/motion.ts:181` parses
   `--spring-press-duration` as a number; the token reads `calc(.12s * 1)`, so the list always
   runs its 280 ms fallback, with motion on and under Reduce Motion (over P6's 150 ms). Reading
   the press clock as the page resolves it would take the rows' compositor glide to 120 ms and
   the list's block-size glide, a page-thread leg, under law 7, so the cure is a clock per leg:
   the press for the rows, 200 ms for the block size, 150 ms or less for the fades under
   Reduce Motion. *Default: a row of its own after 11.4.0*, since the list moves as v11.3.0's
   does until then.
8. **A canvas's first appearance under Reduce Motion** (pre-existing) paints at once: the leaf
   skips the reveal there. P6 keeps a fade of 150 ms or less. *Default: a row of its own with
   BM-15's Blob body*, which redraws the reveal.
9. **An overlay read at 200 ms.** On bloom the Popover is 0.84 of its 8 px rise and 0.93 of its
   fade at 200 ms (0.97 and 0.79 on panel). *Default: as built.* The other way puts the
   Popover on the menu register's present row.
10. **`--ease-cartoon-punch`.** glass reads it nowhere after row 3. *Default: as built; 12.0.0
    removes the token.*
11. **The canvas's lift.** value.js asked for the palette-honest lift; the reveal is now a fade
    alone, by the rule that motion leaves a field's light alone. *Default: as built, with
    value.js told.*
12. **A site that fades one view-transition picture itself, under Reduce Motion.** glass now
    fades both pictures and adds them, so such a fade on top brightens the shared page for a
    moment. keyframes.js's demo is the one site that does it today. *Default: as built, with
    the keyframes letter naming its two places and both fixes, and the CHANGELOG saying it for
    any site.* The other way would have glass's reduced rule hold the old picture still and
    fade only the new one in over it. A site's own one-picture fade would then draw as it does
    today, but wherever a picture has clear parts (a named element, a page with no ground of
    its own) the old one shows through to the end and goes in one frame.

## Not this round's

- The Switch's thumb, a CardHeader's title and a text Button's underline change in one frame
  under reduce, as on v11.3.0: each is a dip or a fade the design gives its own row.
- The sortable list's cancel (pre-existing; round 2's note 3): the lift comes off in the same
  task as the closing mark goes on, so a cancelled keyboard lift's fill and swell cut, with
  motion on, on both trees; and the closing rule's single press clock reaches a fill only for
  a new lift within its 400 ms, at 120 ms on the cure. The row that owns the list takes both:
  keep the lift through the close, and give the closing rule a clock per leg.
- R2 and P2-scroll on an iPhone (optional, never blocking): not read.
- The root `DESIGN.md`'s easing section, already stale at v11.3.0, still describes `linear()`
  curves.

## The orchestrator's ruling at the close (2026-12-15 22:53)

The run (`wf_00e3b232-435`) ended after three rounds. Round 3 held after fixes. The rows go to the 11.4.0 landing, which builds its two blocking items in row 5's place (the settle player), each with its witness red on the row and green on the fix, in Chromium and Playwright WebKit:

- **B9:** a settle that lands or is stopped while its part is not rendered (`display: none`, v-show, KeepAlive) loses its end, because `commitStyles()` throws there and the catch swallows it. Cure at the root: write the settled end value itself when the node is not rendered, and never swallow the failure.
- **B10:** in WebKit, a part whose own stylesheet transitions the property it settles on replays the travel after it lands. Cure at the root: the settle's end is the part's resting value before the animation is released, with the part's own transition held for that write.
- The owner's questions and the peer bump (`keyframes.js ^6.6.1`) stand in this file as the rounds left them. The peer bump needs every site's pin, so 11.4.0's letters say it first.
