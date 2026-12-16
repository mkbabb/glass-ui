# BM-3, the spring steps: critique

## Round 1 (2026-12-15 15:52, claude-opus-5-5)

**Verdict: does not hold.** Six items block, B1 to B6 below. Rows 1, 2 and 4 hold as the
brief states them, apart from what B3 and B5 say about them. Row 5's player holds with motion
on, and row 6 changes the right layer, but each ships a defect the witnesses cannot see.

### What I read and ran

- In full: `LANDING.md`, `CHANGELOG.md`, `SITES.md`, `ROOT.md`, `cure.patch` and the six row
  patches, `proof/witness.mjs`, `tools/census.mjs`, `tools/site-moves.sh`, `tools/bytes.mjs`,
  the four witness runs (`readings/w/*-{base,cure}.json`, `webkit-*-canvas.json`) and the unit
  readings. The brief's sources: `waves/BM-3.md`, RELEASE-TRAIN B23, TOTALITY row 25 and §2.7,
  `study/DESIGN.md` §1 law 7, §4.1, §4.2, §5.3, §10.5 and §10.6, BM.md §4 (G-1, G-2, G-5),
  motion-canon P4, P5 and P6, RULINGS-10 for the dock's reduced run clock.
- My own tree: an archive of v11.3.0 without `docs/`, its own git root. `cure.patch` passes
  `git apply --check`, and the six rows applied in order give the same tree
  (`git diff rows cure` empty).
- `tools/census.mjs` rerun on v11.3.0 and on the cure (`critique-r1/census-{base,cure}.json`).
  The census of 2026-12-09 predates the 2026-12-15 fixes.
- `critique-r1/probe.mjs` in Chromium 149 and Playwright WebKit 26.5 (`guarded`, WebKit under
  `--exclusive webkit`): the player's edges on `proof/out/player-cure.js`, and the demo's
  "Next page" route change on `builds/demo-base` and `builds/demo-cure`, with motion on and
  under Reduce Motion. `critique-r1/token-read.mjs` (Chromium): what a script reading the
  clocks with `getPropertyValue` gets.
- Stacking: the current `bm-5`, `bm-6` and `bm-13` `cure.patch` files applied in both orders.
- Sites, read-only: the layered CSS at each site that names a moving transition.

### Blocking

**B1. glass's own route change still cuts under Reduce Motion, so row 6's view-transition rule
never plays for it.**
`startViewTransition` in `src/composables/motion/core/useViewTransition.ts` takes the instant
path when `prefersReducedMotion()` is true ("The paired CSS PRM rule is a defensive floor for
direct native callers outside this helper"). `useRouteTransition.ts:142` goes through that
helper, and so does every site that imports it from `/motion-core`. The probe drove the demo's
"Next page" (`/containers/popover` to `/containers/dropdown-menu`, a typed `lateral`
transition):

| | motion on | Reduce Motion |
|---|---|---|
| v11.3.0, Chromium / WebKit | 15 / 17 view-transition animations | 0 / 0 |
| cure, Chromium / WebKit | 15 / 17 | 0 / 0 |

(`critique-r1/probe-{chromium,webkit}.json`, `route`.) Under Reduce Motion the page swaps in
one frame on both trees. LANDING's "Not a reading" paragraph says this route change "shows no
view-transition animation in either engine on either tree". The witness read it only under
Reduce Motion, and with motion on it runs 15 animations. The G-5 cell that passes,
`native-view-transition`, calls `document.startViewTransition` by hand. The CHANGELOG line
"A view transition crosses its two pictures over 150 ms in place, where it cut" is false for
every transition glass starts itself.
*Cure at the root:* the helper's instant path keeps only the no-API case, so the reduced rule
in `view-transition.css` plays a 150 ms cross-fade for glass's routes. Its comment and the
route cell's verdict follow. The witness is the route cell: red on v11.3.0, green on the cure
(fades of 150 ms or less, no travel), in both engines.

**B2. About 22 of glass's own colour and opacity legs still cut under Reduce Motion. The sweep
cannot see a cut, and the CHANGELOG says fades keep running.**
Row 6 sets every `-settle` to 0 s under reduce. Each glass leg that fades a colour, a shadow or
an opacity on a spring clock therefore lands in one frame. The census on the cure counts
them: the ladder's five rungs' fill and shadow (10), the sortable list (6), the Dialog's plate
fill and shadow and its close's fill (3), the value mark, the deck's ground and the sheet's
detent handle, 22 in all. The Slider's fill is BM-5's. LANDING's question 5 counts the same
22 and defers them to round 2. P6 says the universal rule keeps opacity and colour transitions
on a clock of 150 ms or less. motion-canon says reduced motion "never makes a cut". BM.md's
G-5 says "from BM-3's reduced-motion rule on, the run visits every part glass's demo mounts …
so a glass part that still cuts shows up".
The sweep cannot show one: `witness.mjs` skips every leg whose duration is not above zero
(`if (!(d > 0)) return;`), and a cut is exactly that leg. So "16 travel, 0 long" says nothing
about cuts. The reduced cells also leave out the dock's fold, which BM-3's proof names
beside the Popover, Sheet and Select. The witness's header lists the fold, but no cell reads
it.
The CHANGELOG headline "Under Reduce Motion fades keep running and nothing travels" is false
on both counts as 11.4.0 would ship. These legs cut. The dock's 12 legs still travel on its
own 0.14 s reduced clock until the dock redesign lands.
*Cure:* move these legs onto effect clocks in this cure, not a later row, since they are the
rule's own legs (B3 sets the clock). Have the sweep record a leg that has a clock with motion
on and a zero clock under reduce on a property that is not spatial. Add the fold cell, and
word the CHANGELOG for what ships.

**B3. Row 1's shorter press clock puts 19 of glass's page-thread legs under law 7 with motion
on. G-5's motion-on arm was never run.**
Nineteen legs ride `--spring-press-duration` on `background-color`, `box-shadow`, `color` and
`border-radius`, which P5 counts as page-thread properties in WebKit. They are the ladder's ten,
six on the sortable list (its three fills, the handle's colour, the ghost's shadow and corner)
and the Dialog's three. Row 1 takes each from 280 ms to 120 ms. The Slider's fill is BM-5's.
DESIGN §1 law 7 and BM.md's G-5 put a page-thread leg at 167 ms or more, so it shows five
frames at 30 Hz. The press curve over 120 ms shows 3.6 frames at 30 Hz, and its steepest frame
carries 0.444 of the travel, over law 7's two fifths. At 60 Hz it shows 7.2 frames, and its
steepest frame carries 0.233. The brief asks for G-5 "in both modes", but the build ran the
G-2 sweep only under Reduce Motion, in light, at 1440. Neither G-2 nor G-5 was read with motion
on. Question 5's round-2 default, `--duration-control` (120 ms), would miss the same floor.
*Cure:* these legs leave the press spring for an effect clock of 167 to 200 ms with motion on,
held to 150 ms under reduce, which settles B2 for them too. Then run G-2 and G-5 with motion on.

**B4. Row 5's reduced dip leaves an inline `opacity` on the node, and a retarget mid-dip leaves
the node translucent.**
`playReduced` animates `opacity` beside the moved property and then calls `commitStyles()`,
which writes every animated property to the node's own style. Probe, in both engines
(`critique-r1/probe-*.json`):

- A node at `opacity: 0.5` by a class keeps an inline `opacity: 0.5` after a dip. When the
  class comes off, it still computes 0.5, because the inline style outranks the site's
  stylesheet from then on.
- A retarget 60 ms into a dip commits the dip's opacity at that moment, then reads that value
  as the node's "shown" opacity. The node rests at 0.64 (Chromium) or 0.59 (WebKit) for good.
  The new dip's first frame also sets the body at the old rest while it is still partly
  visible.

`playSpring.test.ts` stubs `animate` and never commits, so it cannot see either. *Cure:*
commit only `property` on a dip's end, not `opacity`. A retarget mid-dip goes on from the
drawn opacity without writing it. Add a browser cell for both.

**B5. A Dialog grown from its `origin` still enters on the panel row, so the CHANGELOG's "Dialogs
… enter without passing their rest" is false for it.**
`DialogContent.vue:192` picks `"panel"` for a Dialog with `origin` whose plate does not fill
the room, an entrance that passes its rest by 4.2 %. `useSpringMount.ts:167`, which `/motion`
exports, also defaults an entrance to `"panel"`. P2 bars overshoot on "dialog in", and BM-3
says every entrance leaves the row that passes its target. Row 2 moved the route zoom, which
had the same "extent morph" argument, to bloom. LANDING's "glass reads `--spring-panel` and
its clock nowhere" holds for the CSS token, but these two readers use the JS row and were left
out of the reader list. *Cure:* move both to `bloom`, with a cell for a Dialog opened from an
origin (frames past rest, red on v11.3.0 and green on the cure). If the owner should decide,
make it a question with that default and correct the CHANGELOG line. `useLiquidReveal`,
`useElementMorph` and `useDockCtaReceive` also accept `panel`, but only when a caller names it,
so they can stay.

**B6. Row 3 has no browser witness.**
The brief asks for each row's witness red on v11.3.0 and green on the cure in Chromium and
Playwright WebKit. Row 3 moves the cartoon cast off the 4.2 % overshoot, but its only witness is
`no-overshoot-past-panel.test.ts`, which reads the stylesheet's text. *Cure:* a cell that films
the cast's travel and spread after a press and reads no frame past rest. It should be red on
v11.3.0 (the panel curve) and green on the cure, in both engines, in light and dark, at 1440
and 390.

### Notes (not blocking)

1. **The player's bytes.** The 873 B gzip figure leaves keyframes.js's sampler out.
   `springKeyframes` from 6.6.1, tree-shaken, is 5,047 B minified and 2,390 B gzip. The player
   with it, `value.js/math` and the presets left out, is 6,759 B and 3,069 B. A site whose route
   loads no keyframes.js spring code pays about 3 KB. The daraksha letter says "about 0.9 KB
   gzipped" with no qualifier, and daraksha is the site at its cap. Correct the letter and
   LANDING's bytes line.
2. **The keyframes.js floor in the letters.** "npm will refuse" holds for the exact pins
   (daraksha 6.6.0, fourier 6.3.0, gaggle 6.5.0, the invitation 6.4.0). value.js asks for
   `^6.0.0`, a range npm can move the lock within, so the refusal is overstated there. atlas
   reads `^6.1.0` and `6.1.0` in its two records. keyframes.js 6.6.1 pins `@mkbabb/value.js`
   at exactly 4.3.0. atlas and fourier are on value.js 4.2.0, so each would carry a second
   value.js nested under keyframes.js unless it moves value.js to 4.3.0 as well. Neither
   letter says so. Also, every `/motion` import now links `springKeyframes`, so a site on
   keyframes.js below 6.6 fails at build for any `/motion` composable, not only `playSpring`.
   That weighs on question 2's other way, a subpath of its own.
3. **Stacking omits bm-6.** bm-6's patch (15:22) is newer than the stack check (15:07).
   Both orders apply textually. bm-6's reduced-motion cells read overlays whose fade and exit
   clocks rows 2 and 6 change (fade 450 to 300 ms, 150 ms under reduce; exit 250 to 222 ms),
   so they need a rerun over BM-3. bm-5 applies both ways. bm-13 conflicts only in the two
   manifests, as LANDING says.
4. **The clamp.** While a clamped control is held at its rest, `state()` reports the
   unclamped spring's speed (+5.7 px/s in Chromium, +2.9 px/s in WebKit, 8 ms after the hold
   starts), and `retarget` seeds the next run with it. A clamped control also meets its rest
   at speed and stops in one frame. The brief asks for the clamp, so that half is the owner's.
   The reported speed should be 0 while held.
5. **The curves' landing speed.** Press, present and dock end at 31 %, 12 % and 21 % of their
   mean speed, then stop. Panel comes down onto 1 at 31 %. For comparison, the closed form at
   dock's band settle moves at about 17 %. A 157 px dock glide over 210 ms stops from about
   2.6 px a frame, where v11.3.0's tail ran on. Question 1 should say so. P4 itself names the
   2 % band settle as the clock, which supports row 1's default, and LANDING could cite it.
6. **Pre-existing: the Command list's clock.** `command/motion.ts:181` reads
   `--spring-press-duration` with `parseFloat`. The token is not registered and reads
   `calc(.12s * 1)` (`critique-r1/token-read-chromium.json`), so the list always falls back to
   280 ms, with motion on and under Reduce Motion, on both trees. Its reduced fade runs
   280 ms, over P6's 150 ms. After row 1 its hidden 280 ms also differs from the press
   clock's 120 ms.
7. **Pre-existing: a canvas's first appearance under Reduce Motion** paints at once (the leaf
   skips the reveal). P6 would keep a fade of 150 ms or less. Row 4 is the place to say so.
8. **The two demo builds differ in more than the cure.** The base demo was built against
   keyframes.js 6.0.0 and value.js 4.0.0, the cure's against 6.6.1 and 4.3.0. The CSS cells
   are unaffected, but LANDING should say so.
9. **The cold cell** loads a lane-built bundle, not anything glass ships. Glass has no
   loader that fetches the player on `pointerdown`. That is right while no glass part plays
   the player, and BM-4 or BM-11 has to bring one.
10. The library build and `verify:package` were not run, since the tree's `node_modules` has
    keyframes.js 6.0.0. They are owed at landing after `npm ci`.

### What holds

- `cure.patch` applies on v11.3.0, and the rows in order equal it.
- G-1 is red on v11.3.0's `linear()` tokens and green on the cure, in both engines, both
  themes, at both widths. Each curve has `y1 = 0`, and only panel passes 1, by 4.20 % against
  its closed form's 4.21 %. The generator is deterministic, and its regeneration test passes.
- Each row's exit clock equals v11.3.0's: 0.12, 0.12, 0.126, 0.25, 0.222 and 0.25 s. The
  overlay's exit moves from panel's 0.25 s to bloom's 0.222 s, by row 2. Under reduce, every
  exit is 0.12 s. The dock's reduced run clock (RU-238) moves from
  126 ms to 120 ms, inside its 100 to 150 ms bound.
- The unit suite fails the same 40 tests, all environmental, on both trees, and no others.
- The `entrance`, `running` and `canvas` cells, and the player's release and retarget cells,
  read as LANDING states. A finished settle commits exactly its rest (`240px`) and leaves no
  animation.
- No row touches `src/components/dock/`. No src comment carries an internal id. The register
  lint finds nothing in `LANDING.md`, `SITES.md`, `CHANGELOG.md` or `ROOT.md`.
- The removed names (`springProjection`, `springArrivalSeconds`) were internal. The new names
  (`playSpring` and its three types) are on `/motion` only, as step 2 provides.
- Site CSS: daraksha's moving transitions are unlayered. The invitation's one layered move
  (`main`'s `translate`) is held by its own reduced rule (`main[data-leap="in"] { translate:
  none }`). So neither letter misses a move that v11.3.0's zero used to stop.
- No process of this lane is running.

### What remains on disk from this round

- `critique-r1/`: `probe.mjs`, `token-read.mjs`, their readings
  (`probe-{chromium,webkit}.json`, `token-read-chromium.json`) and the census reruns
  (`census-{base,cure}.json`), about 310 KB.
- My tree (`trees/critic`, 31 MB) and a scratch v11.3.0 archive (19 MB) were deleted at 15:52.
  Both are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`.


## Round 2 (2026-12-15 18:07, claude-opus-5-5)

**Verdict: does not hold.** Round 1's six items are cured as LANDING states them. Two new
items block, B7 and B8 below. B7 is a defect in `playSpring`'s handle that no cell reaches.
B8 is a consumer regression under Reduce Motion that no letter names.

### What I read and ran

- In full: `LANDING.md`, `CHANGELOG.md`, `SITES.md`, `ROOT.md`, `cure.patch` and the six row
  patches, `proof/witness.mjs`, `tools/census.mjs`, `tools/site-moves.sh`, `tools/unit.sh`, and
  the round-2 readings (`readings/w2/*`, `tools/witness-table.py` over them). The brief's
  sources: `waves/BM-3.md`, RELEASE-TRAIN B23, TOTALITY row 25 and its three items, BM.md §4
  (G-1, G-2, G-5), and RULINGS-10 for the dock's clocks.
- My own tree (`trees/critic2`): an archive of v11.3.0 without `docs/`, its own git root, `node_modules` a
  link to the main checkout's. Its tree hash equals the lane's `base` (`d095578c`).
  `cure.patch` passes `git apply --check`, and the six rows applied in order and `cure.patch`
  applied alone give the same tree as the lane's `rows` head (`4d97eeb8`). 74 files,
  +1,248 −854, 3,704 lines, as LANDING says.
- The rows' sixteen changed unit files on my tree, vitest on two workers with keyframes.js
  6.6.1 resolved from `pkgs/` (`critique-r2/vitest.critic.config.mts`): 181 pass, 1 expected
  fail, none fail. The token generator rerun on my tree rewrites nothing (`git status` clean).
- `tools/census.mjs` on my tree (`critique-r2/census-cure.json`). Each leg it calls travel
  under Reduce Motion I read at its source. Each has a reduced arm or carve, or is the
  Button's mark slot, which LANDING keeps on purpose.
- `critique-r2/probe2.mjs` in Chromium 149 and Playwright WebKit 26.5 (`guarded`, WebKit
  under `--exclusive webkit`): the round-2 player bundle (`proof/out/player-cure.js`) after a
  settle ends, and keyframes.js's reduced scene swap rebuilt from its `origin/master` code on
  each tree's built sheet. `critique-r2/probe2-pixel.mjs` holds that swap at 55 ms and reads
  the drawn colour. `critique-r2/probe2-near.mjs` tests a release at or near its rest with a
  speed.
- `proof/witness.mjs` rerun with `CELLS=origin,cast` in Chromium on both builds
  (`critique-r2/w-chromium-{base,cure}.*`).
- Stacking: the current `bm-5` (16:19) and `bm-6` (17:58) patches, both orders, on my tree;
  the Dialog's row read after BM-6 lands over BM-3.
- Sites, read-only with `git show` and `git grep`: every site's view-transition code (atlas
  `u/lv-atlas`, sci-report, value.js, keyframes.js, fourier, daraksha at `origin/master`;
  gaggle `site-r-w6`; the invitation `r-1209`; Home Assistant `master`).

### Round 1's six

| Item | Round 2 | How I checked |
|---|---|---|
| B1, glass's route cut under reduce | cured | `useViewTransition.ts` keeps the instant path for no API only; its unit case passes; the reduced sheet sets every old and new picture to one 150 ms linear fade with `plus-lighter`, so a pair glass fades itself conserves its alpha. In my swap probe the rule runs in both engines (three view-transition animations, `plus-lighter` on both pictures) |
| B2, cuts under reduce | cured in glass's own reach | the sweep's 17 cuts a view are the dock's, the Slider's, the segmented indicator's and the demo's own. Each is cut on v11.3.0 too, and question 5 routes each to its wave. The census's cut legs on my tree are the dock's, the Slider's, visibility steps, the Button mark's extent and three it cannot read past their reduced rules. I read those three (the carousel's, the expandable container's and the top layer's) at their source, and each fades on 150 ms or less |
| B3, press legs under law 7 | cured | the census finds two page-thread legs left on the press clock. One is the Slider's (BM-5's). The other is the sortable list's closing rule (note 3, pre-existing) |
| B4, the dip wrote opacity | cured | the lane's run of round 1's probe on the round-2 player (`readings/w2/probe-r2-*.json`); the unit case passes |
| B5, origin Dialog on panel | cured | `DialogContent.vue` picks `bloom` whenever there is an origin; `originFrame` clamps to the two boxes, and nothing else feeds it a value outside 0 to 1. Rerun: motion-on `origin` 0/4 on v11.3.0 and 4/4 on the cure in Chromium. After BM-6 lands over BM-3 the row is still `bloom` |
| B6, row 3 unwitnessed | cured | rerun: `cast` 0/4 on v11.3.0 and 4/4 on the cure in Chromium |

### Blocking

**B7. `playSpring`'s handle loses its place once the settle ends: after the release lands, or
after `stop()`, `state()` reads the start, and `retarget()` throws the body back to it.**
`state()` reads `kf.at(animation.currentTime ?? 0)`. The finish handler commits and then
cancels the animation, and `stop()` does the same. A cancelled animation's `currentTime` is
null, so from then on `state()` returns the first sample: `from`, at the release's own speed.
Probe (`critique-r2/probe2-{chromium,webkit}.json`, `player-after-finish`): a release from 0
to 240 px on the dock row lands with inline `translate: 240px`, but `state()` then reads
`{ value: 0, velocity: 0 }`. `retarget(100)` plays from `0px`, so the body jumps 240 px in
one frame and then glides from 0, in both engines. The type's own doc says a retarget sets out
"from where it is drawn now, at the speed it has". A caller that keeps the handle hits this
when a glide has landed and a new target comes, such as a selection mark sent to a third tab
after reaching the second. BM-4 and BM-11 build on this. The dip has the same root: after
`stop()` it reads `to` while the body was set at `at`. The unit stub's `finishes` path never
calls `state()` or `retarget()`, and every browser cell retargets mid-glide only.
*Cure at the root:* the handle keeps its end once the playback ends. A finish records
`{ value: <the committed rest, clamped>, velocity: 0 }`, `stop()` records the drawn place at
speed 0, and `state()` and `retarget()` read that record from then on. Add a unit case on the
`finishes` stub, and a `player` cell where a release lands and then retargets: its first frame
should be at the rest, red on round 2's bundle and green on the fix, in both engines.

**B8. keyframes.js's demo flashes on every scene swap under Reduce Motion, and its letter
does not say so.**
Under reduce, keyframes.js's swap is a native view transition typed `kf-page`. The demo
holds the new page at 0 with an unlayered rule (`demo/app/App.vue:552`) and fades it in by
WAAPI over 160 ms on `--ease-out` (`fadeInPage`, `demo/app/transition/useSceneTransition.ts:137`
and `:179`). It was written against v11.3.0's `animation: none !important` on every
view-transition picture, and both files' comments cite that rule. On the cure, glass's reduced
rule also fades the old page out, linearly over 150 ms, with `mix-blend-mode: plus-lighter` on
both pictures. The two fades do not sum to one, so for the part of the page the two states
share the old and new pictures add: their opacities sum to 1.33 at about 55 ms, in both
engines. The page's grey `rgb(128,128,128)` draws as 170 at 55 ms on the cure and stays 128 on
v11.3.0, in Chromium and WebKit (`critique-r2/pixel-{chromium,webkit}.json`; the per-frame
sums are in `probe2-*.json`, `kf-swap-*`). The demo is on glass 11.1.0, so the flash arrives
when it moves to 11.4.0. The CHANGELOG says a view transition now "crosses its two pictures in
place over 150 ms, where it swapped in one frame", and the keyframes letter does not mention
view transitions.
For this site the change is a bright flash where there was a clean fade.
*Cure:* the keyframes letter names the two places and the fix, along these lines: "Under
Reduce Motion your scene swap fades the new page in itself (`fadeInPage` and the `opacity: 0`
rule beside it). From 11.4.0 glass fades both pictures of every view transition over 150 ms
and adds them, so with your fade on top the shared page brightens by about a third for a
moment. Dropping `fadeInPage` and that rule leaves the swap to glass's fade." The CHANGELOG's
Reduce Motion line gains one sentence for any site that animates one picture itself: glass
now fades both pictures and adds them, so the site should leave the fade to glass, or set the
other picture's `animation` and `mix-blend-mode` itself. No change to glass's rule is needed.
gaggle's flip fades both pictures on one clock (`dashboard/src/report/page/dock/theme.ts:33-34`).
There `plus-lighter` makes its fade conserve alpha, where on v11.3.0 the normal blend dipped
mid-fade, so the change helps gaggle. Daraksha, atlas, fourier and value.js read as their
letters say.

### Notes (not blocking)

1. **A named group whose box changes, under reduce.** The group no longer moves, so the old
   picture is drawn at the new box: in a reduced `zoom` route the tapped cell's picture is
   stretched to the page's width while it fades. keyframes.js unnames everything under reduce
   for this reason (its `App.vue` comment says so). The route cell reads `lateral` only, and
   no site uses `zoom` or `collapse` today. One fix: `routeTransition` names no window under
   reduce, so the root pair carries the fade. This could be a reading at landing or a line in
   question 5.
2. **A stale comment.** `view-transition.css:176-178` still says "`panel`'s intrinsic mid-clock
   peak is what makes the arrival read as a landing bloom". Row 2 moved `zoom` to `bloom`.
3. **Pre-existing: the sortable list's cancel.**
   `.sortable-list[data-sortable-closing] .sortable-item` sets one `transition-duration` on the
   press clock, and it outranks the lifted item's list. So a keyboard lift's fill, if it is
   still lifted at the cancel, runs 120 ms on the press curve, under law 7. This predates the
   cure, and the row that owns the list should take it.
4. **The staff's playhead travels under reduce on the cure.** On v11.3.0 its reduced arm
   (`music-staff/styles.css:312`) lost to the universal zero. Now the arm takes effect, and the
   playhead moves over 150 ms: the sweep's 16th travel leg, new on the cure. Question 5 names
   it, but it should also say the leg is new, not carried over from v11.3.0.
5. **The reduced half of `origin` depends on load.** In my rerun, at a load average of about 16,
   the 1440 light cell faded over 201.7 ms on the cure and 228.6 ms on v11.3.0, against its
   200 ms bound (1440 dark on v11.3.0: 206.8 ms). LANDING already treats that half as a
   reading. The motion-on half reproduced exactly.
6. **Stacking.** LANDING's check names `bm-5` at 14:48 and `bm-6` at 16:10. Both have changed
   since (16:19 and 17:58). Rechecked: both orders apply with each, and BM-6 leaves the
   Dialog's row on `bloom`. LANDING should cite the patches it was read against.
7. **G-5 with motion on** is red on both trees: 84 and 83 page-thread legs under 167 ms, all
   on v11.3.0's own clocks. LANDING records them, and none is new. FINAL should carry the
   count as a reading, not a pass.
8. **A release at its rest keeps its speed.** `springKeyframes` plays a flick from the rest
   out about 17 px and back over 288 ms, and one from 0.2 px short the same
   (`critique-r2/near-chromium.json`). `velocitySettleThreshold: Infinity` throws away no
   release.

### What holds

- `cure.patch` applies on v11.3.0, the rows in order equal it, and its size figures are right.
- G-1 holds as round 1 read it. The generator is idempotent. Glass reads `--spring-panel` and
  `--ease-cartoon-punch` nowhere but their own declarations, and no easing token or literal
  curve outside `--spring-panel` passes 1.
- The exit clocks equal v11.3.0's, and under reduce every exit is 120 ms.
- No row touches `src/components/dock/`. No line the cure adds to `src/` carries an internal
  id. The register lint finds nothing in `LANDING.md`, `SITES.md`, `CHANGELOG.md`, `ROOT.md`
  or this file.
- The new public names are `playSpring` and its three types, on `/motion` only, as step 2
  provides. The removed names were internal.
- The census's travel legs under reduce each have a reduced arm or carve: the pane and metric
  swaps, the Timeline's disc and detail, the Blob's wrapper, the Slider's loupe, the
  expandable container, the reveal, the top layer's blur and `.hover-lift`. The specular
  light's position does not move under reduce, since `vSpecular` skips its writes there.
- No process of this lane or this round is running.

### What remains on disk from this round

- `critique-r2/` (about 210 KB): `probe2.mjs`, `probe2-pixel.mjs`, `probe2-near.mjs`,
  `vitest.critic.config.mts`, their readings (`probe2-{chromium,webkit}.json`,
  `pixel-{chromium,webkit}.json`, `near-chromium.json`), the census on my tree
  (`census-cure.json`) and the witness rerun (`w-chromium-{base,cure}.{json,log}`).
- `trees/critic2/` (31 MB), my tree, left on its `rows` branch. The permission check refused
  `rm -rf` on it, as ROOT.md says it does for lane trees, so it is not deleted or logged. The
  orchestrator removes it with `trees/t` when the lane closes.


## Round 3 (2026-12-15 20:18, claude-opus-5-5)

**Verdict: holds after fixes.** Round 2's two items are cured as LANDING states them. Two new
items block, B9 and B10. Both are in row 5's `playSpring`, and both come from how it writes a
settle's end. One change to one function clears both in Chromium and WebKit. Rows 1, 2, 3, 4
and 6 hold.

### What I read and ran

- In full: `LANDING.md`, `CHANGELOG.md`, `SITES.md`, `ROOT.md`, the six row patches and
  `proof/witness.mjs`, with BM-3's step 2, BM-4's states and the player sketch it starts from.
- My tree (`trees/critic2`, reused): its `base` is v11.3.0 without `docs/`, and its tree hash
  equals the lane's (`d095578c`). `cure.patch` passes `git apply --check`. The six rows in
  order, `cure.patch` alone and the lane's `rows` head give one tree (`f3714400`): 76 files,
  +1,383 −857.
- On my tree: the 17 changed unit files give 195 passes, 1 expected fail and no failure. The
  token generator rewrites nothing. The two tarballs in `pkgs/` hash to the lock's `integrity`
  lines. My build of the player equals `proof/out/player-cure.js`, but for a path in a comment.
- The lane's witness, rerun. Chromium, `player,cold,reduced`: v11.3.0 8/16, 0/4 and 20/36;
  the cure 36/36, 4/4 and 36/36; round 2's player and demo 24/36 and 32/36. WebKit,
  `player,cold` on the cure 36/36 and 4/4, and `player` on round 2's player 24/36. Each count
  is LANDING's (`critique-r3/w-*`).
- `critique-r3/probe3.mjs` and `probe3b.mjs`: the player on parts that are hidden, taken off
  the page, or carry a transition of their own, in Chromium 149 and WebKit 26.5. `probe3b`
  runs at 1440 and 390, with motion on and under Reduce Motion. The theme was not varied,
  since the player reads no colour.
- `critique-r3/probe3c.mjs` (Chromium, 1440, light, the cure): every transition and animation
  that plays under Reduce Motion while a mouse hovers, presses, opens and closes the parts of
  all 68 story pages, 581 parts in all. It reads what runs, so it does not see a cut.
- Stacking on my tree against the patches as they stand, `bm-1`'s of 19:47 included.
- Sites, read-only: the view-transition and route code of atlas, sci-report, value.js,
  keyframes.js, fourier, daraksha and gaggle.

### Round 2's two

| Item | Round 3 | How I checked |
|---|---|---|
| B7, the handle lost its place after a landing or `stop()` | cured for a part that is on screen | the three new browser cells and unit cases, rerun; B9 is the same fault for a part that is not |
| B8, keyframes.js's reduced scene swap flashes | cured | the letter's line numbers and its account of the code match that site's `origin/master`; `readings/w3/site-fade-*` holds 128 with either of the letter's two fixes |

### Blocking

**B9. A settle that lands while its part is hidden or off the page loses its end. The part
comes back at its start, and the handle says it is at its rest.**
`commit()` calls `commitStyles()`, catches what it throws, and cancels the animation.
`commitStyles()` throws on any node that is not rendered: one under `display: none`, as
`v-show` leaves a panel, as well as one off the page. So the end value is dropped, and nothing
says so. The comment on the catch covers the detached node only ("has nothing on screen to
keep"), and such a node can come back: `KeepAlive` takes a page off and puts it back.
`critique-r3/probe3-{chromium,webkit}.json`, a glide from 0 to 240 px, the same in both
engines:

| What happens to the part | `state()` | Drawn when it shows again |
|---|---|---|
| hidden at 60 ms, shown at 960 ms | `{ value: 240, velocity: 0 }` | 0 px, inline `translate` empty |
| hidden before the settle starts | 240 | 0 px |
| taken off the page at 60 ms, put back | 240 | 0 px |
| hidden at 90 ms, then `stop()` | 137 (Chromium), 147 (WebKit) | 0 px |
| the first case under Reduce Motion (the dip) | 240 | 240 px, right |

The function's doc says the end value "is committed to the node's own style", and the
CHANGELOG says the handle "reads where it left the body". Neither is true here. BM-4's mark
meets this in ordinary use: a tap on a tab starts the mark's glide and can hide the panel or
page the mark is in. The dip gets it right because it writes the value itself.

**B10. In WebKit, a part that transitions the property it settles on plays the whole travel
again after it lands.**
When the settle's end is written and its animation dropped, WebKit starts the part's own
transition from the style that lay under the animation, which is the start. The body has
landed, jumps back, and glides over once more. Chromium does not.
`critique-r3/probe3b-webkit.json`, on the cure's own sheet at 1440 (390 reads alike):

| The part's own transition | What ended | First frame after | Frames away from rest |
|---|---|---|---|
| `translate` on the dock row | a release to 240 px | 3.6 px | 19 |
| `translate` on the dock row | `stop()` at 136 px | 0 px | 20 |
| `scale` on the press row | a settle to 1.2 | 1.005 | 11 |
| `opacity` on `--duration-normal` | a settle to 1 | 0.002 | 25 |
| `opacity` on `--duration-normal`, Reduce Motion | the 150 ms fade to 1 | 0.013 | 12 |
| a site's `translate 200ms`, Reduce Motion | a dip to 120 px | 4.5 px | 16, travelling in plain sight |

The player's own comment invites this pairing: a state change from still is a CSS transition
on its row's token, a release is the player, and the end is committed so that it "hides no
later transition". A part that does both, such as the Switch's thumb or the menu's plate,
which transition `translate` on the dock row today, flies back in Safari, the browser the
player is for. No cell has a transition on the body, so the witnesses cannot see it.

*One cure for both, at the root.* The player already knows the value, so it should write it,
as the dip does, and end the part's own transition on that property in the same task:

```ts
function keep(el: HTMLElement, property: SpringPlayProperty, value: string, animation: Animation): void {
    el.style.setProperty(property, value);
    animation.cancel();
    for (const own of el.getAnimations())
        if ((own as CSSTransition).transitionProperty === property) own.cancel();
}
```

Every end goes through it: the landing, `stop()`, the reduced fade's two ends and the dip's
two. `commitStyles()` and its catch go. I built that variant for the probe alone
(`critique-r3/playSpring.fix.ts`) and reran `probe3b`: at both widths, in both engines, no cell
has a frame away from its rest after the end, and a hidden part comes back at 240 px
(`probe3b-fix-{chromium,webkit}.json`). I did not run the unit suite on it, and the unit stub
will need a `getAnimations`. *Witness:* `player` cells for a part hidden before it lands, a
part hidden at `stop()`, and a release, a reduced fade and a dip on a part with its own
transition. The first two are red in both engines on round 3's player, the rest in WebKit
only.

### Notes (not blocking)

1. **A handle that has been retargeted still answers, wrongly.** After `run.retarget(300)`,
   `run.state()` reads `{ value: 0, velocity: 0 }`, and a second `run.retarget(100)` on the
   same handle starts from 0 px with the body drawn at 246 px (Chromium) or 237 px (WebKit).
   The type returns a new handle, so this is a caller's slip, but `retarget`'s doc says it
   sets out "from where it is drawn now". Either say that the old handle is spent, or have it
   pass its calls on to the new one.
2. **`stop()` and the drawn place.** `commitStyles()` writes the frame as drawn, and the handle
   keeps the spring's own value, up to 0.2 px apart in my runs. Writing the value, as above,
   makes them equal.
3. **BM-1's patch moved again** (19:47, after LANDING's 19:39 check). LANDING's account still
   holds on it: the two meet in `dark-mode-toggle.css` alone, and the rest applies in both
   orders. BM-5, BM-6 and BM-13 read as LANDING says.
4. **Question 5's list is complete for what moves.** The film finds these spatial legs running
   under Reduce Motion: the staff's playhead, the demo's chip seat, code chevron and
   configurator specimen, all named there. Two more change nothing but their opacity: the
   `filter` of the dock's icon buttons, and that of a Timeline detail as it leaves. The only
   opacity animations over 150 ms are the staff's ambient breath and a 200 ms script animation
   on an Alert, read at 0 at both ends. I did not trace that one; no row adds or changes a
   script animation outside `playSpring`.
5. The library build, `verify:package` and the tests that read `dist/` are still owed at
   landing, as LANDING says.

### What holds

- `cure.patch` applies on v11.3.0, the rows in order equal it, and LANDING's sizes are right.
- Round 3's changes outside the player: `routeTransition` names nothing under Reduce Motion,
  and `route-zoom` is red on v11.3.0 and on round 2's demo and green on the cure. The zoom's
  comment in `view-transition.css` now names `bloom`.
- daraksha's page crossing and atlas's route change take their own path under Reduce Motion and
  never reach glass's helper, and fourier's header rules are unlayered and outrank glass's. So
  the new reduced cross-fade changes those three sites only as their letters say.
- `playSpring` and its three types are the only new public names, on `/motion`, as step 2
  provides. No added line in `src/` carries an internal id, and no row touches
  `src/components/dock/`.
- The register lint finds nothing in `LANDING.md`, `SITES.md`, `CHANGELOG.md`, `ROOT.md` or
  this file.
- No process of this round is running.

### What remains on disk from this round

- `critique-r3/` (about 400 KB): the three probes and their readings, the one-change variant of
  the player and the script that writes it, the two bundles in `out/`, the witness reruns, and
  the vite and vitest configs. A first film of v11.3.0 lost its readings at each navigation; I
  deleted it and quote nothing from it.
- `trees/critic2/` (32 MB), left clean on its `r3` branch. The permission check refuses
  `rm -rf` on lane trees, so it goes with `trees/t` when the lane closes, as ROOT.md says.
