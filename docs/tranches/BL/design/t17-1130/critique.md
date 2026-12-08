# Critique of the 11.3.0 marks and depth lane (T-17)

## Round 1

Critic: claude-opus-5-5, 2026-12-06 10:27 EST. The base is `d491b7e` in `trees/r1` (release/11.2.0 at 11.2.0-rc.5, 24cb192d1). I read LANDING, ROOT, SITES, DESIGN-ASKS, `cure.patch`, `precepts.patch` and every row patch in full. Then I applied the cure in my own archive of the base and probed it in Chromium and Playwright WebKit, light and dark, with reduced motion where something moves. The consumers were read at their origin/master.

**Verdict: does not hold.**

### Blocking

1. **The cure reds CI's boot-graph gate.**
   - CI builds the demo (`npm run demo:dist:build`) before `npm test`. With the cure's demo built, `tests/gates/boot-graph.test.ts` ("the eager graph stays under the modulepreload and byte ceilings") reads 504,944 B against its 503,808 B ceiling. The base reads 502,959 B and passes.
   - The growth: the route map in the eager `routeTransition` chunk (+1,600 B, the new stories' import entries) and the entry (+380 B).
   - The record put boot-graph's failure down to the missing `dist-demo`, so this failure was never seen.
   - Cure: take the growth out of the eager graph, or raise the ceiling in the same commit with the reason.
   - Reading: `readings/critic-r1-probes-cure.txt`.
2. **Constellation cuts under reduced motion.**
   - In the cure's `useConstellation.ts` (lines 417 to 431), `snap` sets presence to 1 in one step. On a new `count` or `seed` the old field becomes the new one in one frame, at full ink.
   - P6 keeps the fade under reduced motion ("it never makes a cut"), and the owner's law is that nothing changes instantly.
   - The cure's own test and LANDING record the cut as intended ("40 nodes in two frames").
   - Probe ("under reduced motion a new count fades"): one frame after the change, the field holds 40 nodes at peak ink 1.
   - Cure: drop `snap` from the presence ease. The still field already finishes a fade over held frames on the other path.
3. **A gravity well turned back on while it eases away is lost.**
   - In the behaviour watch (lines 186 to 207), the `next.field.well` branch keeps the leaving well but never clears `wellLeaving`. The frame code (lines 442 to 445) then deletes `field.well` once its strength falls under ε, with `gravityWell` true.
   - Every later hold finds no well (`if (field.well) field.well.target = 1`), so the prop does nothing until a remount.
   - Probe ("a well turned off and on again"): `wellPresent` is false after 120 frames.
   - Cure: `wellLeaving = false` in that branch, with a test.
4. **depth.css styles elements outside any scene.**
   - Lines 54 to 78 of the sheet match anywhere in the page: `:where([data-depth]) { position: relative }`, the three `[data-depth="…"]` z-index rules, `[data-depth="figure"]:has(…)` and `[data-depth-lag="within"] { position: absolute; inset: 0 }`. The animated rules are scoped to `.depth`; these are not.
   - Read in both engines and both themes (cell `leak`), outside a scene:
     - An `<ol data-depth="0">` and an `<a data-depth="1">` compute `relative` (static on the base).
     - A `data-depth-lag="within"` div computes `absolute`.
   - fourier-analysis's `PaperTocTree.vue` writes `:data-depth` on its list and its buttons, so its TOC rows become positioned boxes in 11.3.0. I found no visible break there.
   - Two claims are false: the CHANGELOG's "a page that writes no `depth` class sees nothing new", and SITES' "nothing changes on a page until you reach for the new classes or props".
   - Cure: scope each rule to a scene at the same zero specificity (`:where(.depth) [data-depth]`, `:where(.depth) [data-depth-lag="within"]` and so on), with a bite in `depth.test.ts`.
5. **O-375 L3 is assigned and not built.**
   - The brief puts L3 in this lane's build list.
   - The hold's reason, Aurora.vue in the 11.2.1 reduced-motion lane, covers one of the three substrates. The Blob's geometry and FourierField have no such overlap.
   - 11.3.0 sits on 11.2.1, and the API lane already stacks over it.
   - Build L3 over the 11.2.1 stack, or have the driver book it again with a row and a release.
6. **The waves' browser gates are unread.** Each is a gate the wave sets or a claim the CHANGELOG makes.
   - W-B.16:
     - G-INK, G-SELECT, G-SEEN, G-STALL and G-SCROLL.
     - G-CLEAR was read at one size in one face. The gate names 16, 28, 42 and 85 px, in two faces, at four sub-pixel positions.
     - The CHANGELOG's RTL, wrap, print, forced-colour and no-script claims.
   - W-B.19: G-COVER's shares, G-READ, G-COST, G-ENDS, G-NAME, G-SELECT, G-FLOW and G-RESTRAINT. The prototype read some of these on its own markup. The landing and the Depth composition are new markup.

### Notes

- **The scroller form misses appended children.**
  - The ResizeObserver only watches the children present at attach. A row appended later leaves the number stale until the next scroll: at a column's end it stays at 1 while the content grows.
  - Probe ("a child appended after attach is observed") reads false.
  - The CHANGELOG's "a child of it changes size" is exact; LANDING's "re-reads when content grows" is not.
  - A `MutationObserver` on `childList` that hands new children to the ResizeObserver closes it.
- **A visual spec loses its title.** The landing's `h1` lost `.story-hero-title`, so `tests-visual/ba-animate.spec.ts` (the hero title's entrance) finds no title and fails on `Math.abs(undefined)`. Point the spec at the new heading or at a story page.
- **The Depth composition's "Still" is not the reduced-motion form.**
  - R-11 says the reduced scene "keeps the same height, room included". The stage's `[data-travel="none"]` rule drops the room.
  - The title scene's padding goes from 56.25 px to 0 on Still. Under reduced motion it stays at 56.25 px (both engines, both themes; cells `depth-still` and `depth-reduced`).
  - The switch also moves the Blob and the scene's height at once.
  - W-B.19 asks for a still twin of each composition, with the three amounts as links.
  - Cure: drop the room rule, and tween the switch or show the twins.
- **The bundle ratchet.** `.bundle-ratchet` will need its rebind for the new entry and the larger style sheet. The record does not measure that growth.
- **The precepts commit.** The precepts command block bumps `docs/precepts` in its own glass-ui commit. The brief asks for the precept text in the same commit as W-B.19, so stage the bump with the depth rows.
- **The dock wording in SITES.** SITES tells Home Assistant the lopsided seat is "already fixed by the dock redesign". The redesign is on `bl/dock/wi8` and ships with 11.3.0. "Fixed by the dock redesign in this release" says it without implying it shipped earlier.
- **A CHANGELOG line wrap.** The depth paragraph breaks its wrap at "the route push's own `--route-parallax`) may be lowered on a scene. Under reduced motion, …" (CHANGELOG line 35 in the cure).
- **Stacking with the API lane (`design/m1-api`).** It has records now; LANDING says it has none.
  - Over the 11.2.1 stack (m1-api's `stack`, 250c5f5), this cure applies.
  - With m1-api's cure applied first, this cure applies except `CHANGELOG.md`, where both open an 11.3.0 section at line 1.
  - The merged `package.json` exports equal `regen-exports.mjs`'s output (exit 0, an exact reproduction), and `subpath-policy.mjs` merges cleanly.
  - The CHANGELOG needs one hand merge into a single 11.3.0 section.
- **O-382 (b) and the study rows.**
  - Sending O-382 (b) to design goes against the brief's build list, but its records hold a report and no design, so the ask stands.
  - G2, G3, G4 and G14 do ride wi8: RULINGS-8 places G14 at RU-95, G4 at RU-98 and RU-99, and G2 and G3 at RU-115. RU-99 already rules G4 (1), the choice LANDING hands that pass.
- **Theme coverage.** The scroller's and Constellation's browser witnesses were read in light only. Neither reads a value keyed to the theme.
- **The witness count.** The cure's witnesses on the base sources are 9 red tests and 2 files that cannot load. LANDING says 8 tests.
- **The landing's Blob.** The landing now runs a live Blob above the catalog. Its frame cost on a phone is unread; G-COST covers the scene, not the Blob's own loop.

### Holds

- **TextMark.**
  - The four decorations and the clear seat (one piece against the skip seat's four) read as specified.
  - The draw runs on the present spring: each line's timing function carries `--spring-present`'s points, in both engines and both themes (cell `draw-curve`).
  - Reduced motion reads as specified.
  - G-CLOCK's grep prints nothing. G-BYTES reads 2,096 B gzip against 3,200.
  - The three utilities are in the roster. `.mark-clear` is emitted after `.mark-underline`, so its `text-decoration-skip-ink: none` wins.
- **Depth.** The cover order, the rate and the reduced form (no animation, room kept) read as specified in both engines and both themes. `--depth-lag` reads `--route-parallax`, the one new token R-8 names.
- **`freeze`.** The built output keeps the difference between an omitted prop and `false` (`default: void 0`).
- **The full suite on the cure,** with CI's docs files and `dist/` built: 3,036 pass and 1 fails, boot-graph (`readings/critic-r1-vitest-cure-full.txt`). In that run `dist-demo` held the base's build, so the gate reported staleness. Its byte check was then read again on the cure's own demo build: item 1.
- **The G-C1-5 note.** With both floating radii zeroed, `data-surface="opaque"` on DropdownMenuContent, PopoverContent, TooltipContent and SelectContent gives the card ground (alpha 1) and `backdrop-filter: none`, in both engines and both themes. Without it the plate is 0.18 to 0.26 alpha with `blur(0px)` (`readings/critic-r1-overlay-*.json`).
- **DESIGN-ASKS.** Its cited source lines read as cited on `d491b7e`.
- **The precepts patch.** `precepts.patch` applies on `docs/precepts` at 2daa6ac (origin/main). The precepts clone's 76bf0fb is an ancestor, so `pull --ff-only` works.
- **Consumers.** No consumer at origin/master uses `mark-*`, `.depth` or `data-depth-lag`.

### Readings and cleanup

- `readings/critic-r1-chromium.json` and `critic-r1-webkit.json`: the leak outside a scene, the draw's curve, and the Depth composition's Still against reduced motion.
- `readings/critic-r1-overlay-{all,popover,select}-{chromium,webkit}.json` and `critic-r1-overlay-chromium.json`: the opaque note.
- `readings/critic-r1-probes-cure.txt`: the three unit probes and boot-graph on the cure's demo build.
- `readings/critic-r1-vitest-cure-full.txt`: the full suite.
- `readings/critic-r1-probes/`: the probe sources.
- My trees (`trees/critic`, 39 MB, and `trees/critic-stack`, 29 MB) and their logs are deleted. Each deletion has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. No run was refused.

## Round 2

Critic: claude-opus-5-5, 2026-12-07 23:14 EST. The base is `v11.2.1` (fd26daf23) in my own archive, `trees/critic2`. I built `stack` and `cure` there from `rows/` and `cure.patch`; the rows' union equals `cure.patch`. I read ROOT, LANDING, SITES, DESIGN-ASKS, CHANGELOG-11.3.0, `cure.patch`, `precepts.patch` and every row patch in full, and stacked the cure on `release/11.2.2` (60c5e9a48) as well. I probed the cure in Chromium and Playwright WebKit, light and dark, with and without Reduce Motion. The consumers were read at their origin/master.

**Verdict: does not hold.**

### Round 1's items

1. Boot-graph on v11.2.1: cured. The ceiling is 498 KiB, and the full suite passes on the cure's own demo build. On 11.2.2 the gate is red again: blocking item 1.
2. The reduced-motion cut: cured. Under Reduce Motion, light and dark, a new `count` fades out and back in over frames: out to nothing in 150 ms (17 frames) in Chromium and 166 ms (9 frames) in WebKit, and in to 95% in about 90 and 100 ms.
3. The lost gravity well: cured. Its test is red on round 1's cure.
4. depth.css outside a scene: cured. See Holds.
5. O-375 L3: built. I took its browser table from LANDING and did not run it again. My probe of the loop under a pause is blocking item 2.
6. The browser gates: read this round, in LANDING's two tables. The record lists its own shortfalls: G-INK's one 2 px row, WebKit's G-STALL and G-SCROLL, and G-COST at the 1440 front page.

### Blocking

1. **The cure is not stacked on 11.2.2.**
   - `release/11.2.2` was cut on 2026-12-07 at 60c5e9a48, and 11.3.0 lands over it. LANDING names only v11.2.1. The API lane's LANDING already names 11.2.2.
   - Over 11.2.2 the cure conflicts in `CHANGELOG.md` and in `tests/gates/boot-graph.test.ts`. There 11.2.2 sets `MAX_EAGER_JS_BYTES` to 503 KiB and the cure sets 498 KiB.
   - I merged both by hand and kept 11.2.2's 503 KiB. The cure's demo built over 11.2.2 then reads 516,604 B against 515,072, so the gate is red. 11.2.2's own build passes, 14 of 14. The growth is the same +2,005 B: +383 B in the entry and +1,622 B in `routeTransition`.
   - Cure: rebase the rows on 11.2.2 (v11.2.2 once it is tagged), measure there, and raise the ceiling in the same commit with the reason. This lane needs at least 505 KiB on its own. If the API lane lands with it, add that lane's growth too.
   - Readings: `critic-r2/eager-1122.txt`, `boot-graph-1122-cure.txt`, `boot-graph-1122-base.txt`.
2. **A pause that lands while a change is easing in halts the change.**
   - Constellation, in Chromium and WebKit, light and dark:
     - I set a new `seed` and called `pause()` 90 ms later. For the whole 1.9 s of the pause the canvas held 4,689 of its 9,280 ink in Chromium and 7,066 of 12,134 in WebKit, a field caught halfway, and a `link` change made while it was held did not paint.
     - `resume()` finishes the fade.
     - Under Reduce Motion the fade does finish while paused, in both engines.
   - The cause in Constellation:
     - `useCanvas2D` sets `wallClock: true`, so `suspend("manual")` parks the loop at once.
     - Constellation passes no `settling` hook. Its own `requestAnimationFrame(() => handle?.wake())` chain starts only from a still frame, and the last frame before the pause was a moving one. So nothing draws again.
   - The loop, in the real `createCanvasLifecycle` (`settling-pause.probe.test.ts`), leaves a change unlanded when a pause lands while it is still settling:
     - A wall-clock field still owes all 9 of the 9 frames it owed.
     - With motion, an eased pause parks with 13 of the 40 frames a 160 ms ease needs still to come.
     - Under Reduce Motion, 8 of 12.
     - `tick` parks once `rate` reaches 0, whatever `hooks.settling()` says, and `suspend` parks without calling `paintPaused`.
     - Aurora's `settling` stays true, so `data-aurora-settled` never sets while it is paused.
   - The record says the opposite in three places:
     - the CHANGELOG: "Each loop draws until the change lands, under reduced motion and while paused too";
     - the Aurora README, line 60;
     - LANDING: "a still field finishes it over held frames".
   - On v11.2.1 there is no fade and no `pause()`, so the half-drawn field is new in this cure.
   - Cure:
     - In the lifecycle, when the loop parks under a manual pause while `hooks.settling()` is true, hand over to `paintPaused`, both in `tick`'s park branch and in `suspend`.
     - `useCanvas2D` forwards `settling`, and Constellation passes `settling: () => fading`.
     - Add a witness for this order, a change and then a pause, in both engines.
   - Readings: `critic-r2/l1-scroller-{chromium,webkit}.json`, `probe-settling-pause.txt`, `probe-constellation-lifecycle.txt`.
3. **Constellation's `link` and `opacityCeiling` change in one frame, or never.**
   - With motion, light and dark:
     - `link` 132 → 260 moves the canvas's ink at the first frame from 6,975 to 9,921 in Chromium (+42%) and from 7,015 to 11,009 in WebKit (+57%).
     - `opacityCeiling` 1 → 0.4 moves it at the first frame from 9,653 to 3,516 in Chromium and from 12,108 to 4,873 in WebKit.
   - Under Reduce Motion neither change paints, in either engine. The ink stays at 6,662 (Chromium) and 7,008 (WebKit) for the 600 ms after each change. The new `link` shows only when a later `seed` change redraws the field, and a paused field behaves the same way.
   - The cause: both props are read each frame, but no watch wakes the loop when they change.
   - Two claims fail, and so does the owner's law that nothing changes in one frame:
     - the CHANGELOG: "Every prop now reaches the running field … change the field in place";
     - SITES: "Every prop now reaches the running field".
   - Cure: a watch on `link` and `opacityCeiling` that wakes the loop, with both eased on the wall clock the way `presence` is: the drawn value closes `1 − exp(−dt/τ)` of the gap each frame, and the field stays `settling` until it lands.
   - Witnesses: `constellation-live.probe.test.ts` (2 red on this cure) and the browser cells.
4. **An id in a source comment.**
   - A new line in `useConstellation.ts` (line 1240 of `cure.patch`) reads "is kept and shortened (P6): each way settles in under 150 ms."
   - The writing law keeps ids out of src comments. Drop "(P6)". It is the cure's only new id.

### Notes

- **Constellation's witness.** L1's witness is unit tests on a mocked substrate, and LANDING has no browser cell for it. The order of a change and then a pause, and a change under Reduce Motion, are what the browser shows (items 2 and 3).
- **`settling` in the Aurora README.**
  - The README's `AuroraInstance` block lists `readonly settling`, but the exported `AuroraInstance` type (`constants/presets.ts`) has no such field.
  - `createAurora` returns `AuroraRuntime`, which has it (`runtime.ts` line 232).
  - Name the README block `AuroraRuntime`, or add `settling` to the type.
- **`--depth-figure`.**
  - `depth.css` reads `var(--depth-figure, 20cqi)` for the figure's width, and the demo sets it to 46cqi. A consumer can set it too.
  - Neither the CHANGELOG nor a README names it.
  - Name it, or make it private (`--_depth-figure`).
- **`.mark-clear` and an ancestor's offset.**
  - The utility sets `--mark-offset: 0.26em` on the element itself.
  - So a route root that sets a deeper `--mark-offset` for its face does not reach a clear mark, although the README says the token can be "set on the mark or any ancestor", and that a deeper face "sets a deeper `--mark-offset`".
  - Say that the clear seat's offset is set on the mark, or read an ancestor's value through a second token.
- **The front page.**
  - The title scene is `min-block-size: 100svh`, so the catalog starts below the first screen. That is the owner's default 2 in the depth OWNER-READ: the landing takes the Blob title.
  - The landing's `h1` no longer carries `data-route-label`, so a route's title morph back to the landing has no source.
  - The front page's Blob draws every frame. On SwiftShader that costs a lot, and LANDING cannot place G-COST's 35 ms at the 1440 front page.
- **The reduced fade's length.** The CHANGELOG says each way of the reduced-motion fade is under 150 ms. The fade out reaches nothing at 150 ms in Chromium and 166 ms in WebKit, where the frames run longer (17 ms against 9). Say "about 150 ms", or shorten the ease.
- **G-INK's one row.** One row in the 16 px face crosses 2 device px in Chromium. The lane records it and leaves it uncured.
- **`precepts.patch`** applies at 576ef9d, the precepts pin on v11.2.1, on 11.2.2 and on master.

### Holds

- **The rows and their witnesses.**
  - The union of the rows equals `cure.patch`, and `cure.patch` applies on v11.2.1.
  - The cure's witnesses are 24 red on `stack` (`unit-stack.txt`) and green on the cure: 122 of 122 in 16 files (`unit-cure.txt`). One file, the FourierField smoke test, resolves `@mkbabb/glass-ui/fourier-math` only once `dist/` is built.
- **The cure's own checks.**
  - The full suite, with `dist/` and the cure's demo built: 371 files; 3,219 pass, 5 fail as expected, 1 is skipped (`vitest-full-cure.txt`).
  - Typecheck and the library build pass.
- **TextMark's draw witness.** 3 of 3 in Chromium on my tree. For WebKit I read the lane's own runs: 3 of 3 on the cure, 2 red on round 2's sheets (`readings/r2/v1121/marks/witness-draw-webkit-*.txt`). My own WebKit run was stopped (below).
- **Depth, in Chromium and WebKit, at 390 and 1440, light and dark (`depth-{chromium,webkit}.json`).**
  - Outside a scene, an `ol` and an `a` with `data-depth`, the front, the figure, `lag:within` and a bare lag all compute `static`, z-index `auto` and no animation, in every cell of both engines.
  - Under Reduce Motion there is no animation and the room is kept: 52.75 px at 390, 56.25 px at 1440.
  - `?travel=still` keeps that room and equals the reduced form. `?travel=half` halves it (28.125 px at 1440, 26.375 at 390). The scenes keep their heights in every form: in WebKit the title 843.98 and 900, the caption 213 and 528, the stage 282.8 and 804.58.
  - The travel switch (StageSwap) holds the stage at 1,475.8 px in every frame of each switch, in both engines.
- **Constellation's fade, in Chromium and WebKit, light and dark.**
  - With motion, a new `count` fades out in about 570 ms in both engines, and back in to 95% in about 450 ms (Chromium) and 230 ms (WebKit). No frame changes more than 11% (Chromium) or 29% (WebKit) of the field's starting ink.
  - Under Reduce Motion: round 1's item 2 above.
- **The scroller (`useScrollProgress({ scroller })`), in Chromium and WebKit, light, dark and reduced.**
  - It reads 0 at the top, 0.5 at 150 of 300 px, and 1 at the end.
  - Three appended rows read 0.5 (300 of 600) with no scroll.
  - A child grown to 400 px reads 0.667 (600 of 900).
  - LANDING has no browser cell for it; these readings stand for one.
- **The marks.**
  - The band's seat reads 0.073 to 0.088 em.
  - The band's chroma is 0 for black ink.
  - G-DRAW's swap patches fall only in the rows W-B.16 records without gating (the link and the nested run).
- **Consumers.** None at origin/master collides with `mark-*`, `.depth`, `data-depth-lag` or the new options. `text-mark.css` ships the way `metric/styles.css` does.
- **Lint.** The lane's new files pass the register lint.

### Readings and cleanup

All of these are in `readings/critic-r2/`.

- `unit-stack.txt` and `unit-cure.txt`: the witnesses red on the stack and green on the cure.
- `vitest-full-cure.txt`, `typecheck-cure.txt` and `lib-build-cure.txt`: the cure's own checks.
- The 11.2.2 stack (item 1): `demo-build-*.txt`, `eager-1122.txt` and `boot-graph-1122-{cure,base}.txt`.
- The unit probes: `probe-constellation.txt`, `probe-constellation-lifecycle.txt` and `probe-settling-pause.txt`.
- The browser readings: `depth-{chromium,webkit}.json` and `l1-scroller-{chromium,webkit}.json`, with their logs, and `textmark-browser-chromium.txt`.
- `probes/`: the probe sources. `l1-scroller.cjs` mounts the built library's Constellation and `useScrollProgress` on one page (`l1-summary.py` prints a reading); `depth.cjs` reads the built demo.
- A stopped run. My TextMark run in WebKit (`textmark-browser-webkit.txt`) waited 23 minutes for the `webkit` lock behind other sessions' runs, each allowed up to 88 minutes. I stopped it at 23:53 and did not retry it. The lane's own WebKit readings stand for it (above). No run was refused.
- My trees (`trees/critic2`, 40 MB, and `trees/critic2-out`, 12 MB) are deleted, and each has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/precepts` and `trees/r1` are the lane's and stay.

## Round 3

Critic: claude-opus-5-5, 2026-12-08 04:24 EST.

An earlier critic seat for this round started at 00:33 and stopped at 01:13 without writing here. It left a tree (`trees/critic3`), its builds (`trees/critic3-out`) and readings in `readings/critic-r3/`. I checked that tree and took it over rather than make another:

- Its `base` (`faf65e3`) is release/11.2.2 as it stands, `73a944ce8` (afc09b646 and the ratchet rebind), without `docs/`. It equals the release path by path outside `docs/` (1,716 files).
- Its `cure` (`7d88f16`) is `cure.patch` exactly (sha256 `9503d6fa…`).
- Each row patch equals its branch's diff over its parent there. The rows applied in order on a scratch index give the cure's tree outside `CHANGELOG.md`.

I read LANDING, ROOT, SITES, DESIGN-ASKS, CHANGELOG-11.3.0, `cure.patch` and every row patch in full. I used that seat's readings where I checked them, and read the rest myself in Chromium 149 and Playwright WebKit 26.5, light and dark, with and without Reduce Motion. The consumers were read at their origin/master.

**Verdict: does not hold.** Round 2's four items are cured, in both engines. One item this round blocks, and it is new since round 2's rows: Constellation's behaviour watch replaces the field's live state whenever the parent re-renders, even with equal values. In the demo's own Constellation story this stops the pinned node dead and loses an imperative pin.

### Round 2's items

1. **The boot graph on 11.2.2: cured.**
   - Fresh demo builds read 514,041 B (11.2.2) and 516,046 B (the cure), 57 + 1 files each. The growth is +383 in the entry and +1,622 in `routeTransition`, as LANDING says.
   - At 505 KiB the gate passes on the cure's own build inside the full suite: 372 files, 3,233 pass, 5 fail as expected, 1 skipped. 11.2.2's own build passes it, 14 of 14.
2. **A pause that lands during a change: cured.**
   - The witnesses are red on round 2's rows and green on the cure (below).
   - Aurora, a change and then `pause()` 60 ms later, with `data-aurora-settled` read every frame:
     - With motion it sets at 944 to 946 ms in Chromium and 947 to 951 ms in WebKit, light and dark.
     - Under Reduce Motion it sets at 443 to 447 and 440 to 449 ms.
     - On round 2's rows it never sets in 2.5 s, in any of the four cells.
   - The Blob, a new body radius and then `pause()` 40 ms later, in both engines and both themes: the held picture lands on the new radius while paused.
     - With motion: Chromium 14,551 px of body, WebKit 14,839 to 14,843.
     - Under Reduce Motion: 16,473 and 16,468 to 16,470. The base holds the old 34,666 there until `resume()`.
   - The Blob cell crashed the earlier seat's WebKit browser on the base's build. It ran clean this time (`crit3c-webkit.json`).
3. **`link` and `opacityCeiling`: cured.** A new link on a paused field arrives over frames in Chromium (ink 92,552 to 139,055), at most 0.04 of it in a frame with motion and 0.13 under Reduce Motion, and no node moves. WebKit's cells are the lane's (LANDING's table).
4. **The id: cured.** No added `src/` line in the cure matches an id pattern.

### Blocking

1. **Constellation's behaviour watch acts on identity, not value, and resets live state.**
   - The watch is in `useConstellation.ts` on the cure, lines 196 to 218: `watch(() => [props.wander, props.gravityWell, props.pinned, props.pinnedDrift, props.warpAutoRelease], …, { deep: true })`.
     - It runs whenever the parent re-renders with a new object of the same content.
     - It then sets `field.pinnedDrift = next.field.pinnedDrift` (line 203), a fresh drift state.
     - It also sets `field.pinnedIndex = next.field.pinnedIndex` (line 202), the prop's index.
   - The demo hits it:
     - `demo/stories/substrates/constellation.stage.vue` passes `wander` and `pinnedDrift` as inline literals.
     - The same render reads `studio.ceiling`, `studio.accent` and `studio.pointer`, which change live with no remount.
     - So on the "Pinned" preset each step of the Strength slider, or a flip of Accent or Pointer, hands the field equal new objects.
   - Read in the browser on the built library, with a parent that passes the stage's literals, and an opacity change from 1 to 0.9 that re-renders it (`crit3b-{chromium,webkit}.json`):
     - On the base the pinned node runs on through the re-render: 0.19 to 0.23 px a frame in Chromium, 21.4 to 21.7 px in 600 ms, and 0.38 to 0.51 px a frame in WebKit, 21.3 to 21.9 px. Its anchor stays.
     - On the cure it stops dead at the first frame, light and dark: 0 px for 600 ms, its leg cancelled. Its anchor moves 10.2 px in Chromium and 10.1 to 10.5 px in WebKit.
     - Under Reduce Motion there is no drift on either build.
   - The same on the real substrate (`probes/r3b.probe.test.ts`; readings `probe-r3b-{base,r3c,cure}.txt`):
     - The node goes from 0.565 px a frame to 0, and its anchor moves 11.7 px. Green on the base; red on round 2's rows and on the cure.
     - `pinNode(7)` and then an equal re-render returns the pin to node 0 (`probe-r3b-pin-cure.txt`). The accent edges, and the story's focal ring, jump across the field in one frame. On the base the prop is read once and the pin stays.
   - Two laws fail:
     - Nothing changes instantly: a moving node stops dead, and a pin jumps.
     - The CHANGELOG's own line, "change the field in place, the nodes keeping their places".
   - Cure:
     - Act on a change of value. Compare each behaviour prop with its last value (the override objects shallowly) before rebuilding anything.
     - When only `pinnedDrift`'s numbers change, write them onto the live drift state (`wanderFrac`, `durMs`, `minIdle`, `jitter`) and keep its anchor and leg.
     - Set `pinnedIndex` only when `pinned` itself changes.
     - Witness: an equal re-render keeps the leg and an imperative pin. It is red on this cure.

### Notes

- **A held frame drops the pointer layer.**
  - A field paused under the pointer draws its first held frame (a change, a colour, a size) without the pointer's dot and web.
  - With a link change from 132 to 134 under the pointer, the first held frame moves the ink by 2.9% in Chromium and 3.1% in WebKit, light and dark. The same change with the pointer off moves it 0.02 to 0.04%.
  - In the unit harness one fill and three strokes go.
  - The web has no ease anywhere: on the base it also leaves in one frame when the pointer leaves the field. So this is the same cut on the new path that `pause()` opens.
  - A held frame could draw the pointer layer as it last stood (the pointer is held too), or the web could take the presence ease.
- **A seeded field's live count change is not the seed's own layout.**
  - `rng` is one generator per seed. The first seeding has already advanced it, and with motion so has every step.
  - After `count` goes from 24 to 40 under `seed="s"`, the field differs from a fresh mount at 40 with the same seed: the first node is at (365, 279) against (497, 20) (`probe-edges-cure.txt`).
  - The README promises "the same field every load, which a capture/snapshot mode needs". A capture page that sets a count live shows a field a reload would not.
  - Cure: take a fresh generator from the seed at the replacement.
- **FourierField's stop count.**
  - A stop added to the palette takes 0.656 of the ramp's change in the first frame: the new stop starts at the last stop's value, but the ramp re-spaces at once.
  - Aurora treats a new stop count as a new branch and fades through it. FourierField could do the same with its figure fade.
  - The demo always passes two stops, so a consumer's `getPalette` or `config.palette` reaches this. The base cut it whole.
- **A Reduce Motion switch during an eased pause strands a change.**
  - `onReducedMotionChange` parks with `park()`, not `parkHolding()`.
  - So a change still landing when the preference flips inside the pause's 400 ms ease is left owing 34 of its 40 frames (`probes/r3b-loop.probe.test.ts`).
  - It is the third park site of round 2's item 2; one call.
- **verify:package is not among LANDING's gates.** I ran it on the cure's build:
  - It stops at the bundle ratchet (3,310,535 B against 3,284,202), which LANDING leaves to the 11.3.0 cut.
  - With the datum set to the cure's size for that one run and restored after, it is terminal CLEAN (`verify-package-cure*.txt`): the roster 295 of 295, the export claims, the packed CSS set, the tarball's install and the type resolution.
- **HandMark.** LANDING says HandMark "names TextMark as its successor". HandMark's files are untouched and do not name it; the CHANGELOG does.
- **The dock pass has moved.** It is at 413bf02d4 since LANDING was written: three commits, all in `docs/`. The cure applies there in every file but `CHANGELOG.md` and `boot-graph.test.ts`, as LANDING says.
- **The lane's builds.** I did not read `tools/out/lib-1122-*`; my readings used my own builds of the same commits. ROOT's "delete after round 3's critic has read them" can be taken as met.

### Holds

- **The cure's checks,** in this round's tree: the library build, the demo build, typecheck exit 0 and the full suite (above). verify:package is clean but for the ratchet.
- **The witnesses.**
  - On 11.2.2's sources: 35 red and 1 green, and 3 files that cannot load.
  - On round 2's rows: 11 red, this round's 11 new tests.
  - On the cure: 62 of 62.
- **The loop.**
  - A held frame with no change and the pointer off draws exactly the parked frame (unit probe).
  - So the 2.9% the earlier seat's pointer probe read, with the pointer off, came from its ceiling change (1 to 0.99), not from the held frame.
- **Precepts.** `precepts.patch` applies on `576ef9d`, the pin on release/11.2.2's head.
- **Consumers.** None at origin/master mounts Constellation, implements `AuroraInstance`, writes `.depth` or a `mark-*` class, or passes `scroller`.
  - fourier's `data-depth` stays outside any scene.
  - keyframes' Aurora test stubs the component.
  - value.js and daraksha drive Aurora and the Blob through `config`, which now eases; a capture still snaps.
- **11.2.2 and round 2's browser readings.** 11.2.2 changes nothing those readings read. Its `exitClock.ts` change adds a `within` argument to `readExitClock`; `frameStep`, which the eases import, is unchanged.
- **Lint.** The lane's five records pass the register lint.

### Readings and cleanup

All of these are in `readings/critic-r3/`.

- **From the earlier seat:**
  - `log.txt`, `lib-build-*.txt`, `demo-build-*.txt`, `vitest-full-cure.txt`, `typecheck-cure.txt`, `boot-graph-base.txt`, `eager-base-cure.txt`.
  - `witnesses-on-{base,r3c,cure}.txt`.
  - `pause-chromium.json` and `summary-pause-chromium.txt` (Aurora, the Blob and Constellation, a change and a pause, Chromium on ANGLE Metal).
  - `probe-edges-cure.txt`.
  - Its `pause-webkit.json` is void: the browser closed during the first Blob cell.
- **Mine:**
  - `verify-package-cure.txt` and `verify-package-cure-datum-set.txt`.
  - `probe-r3b-{cure,base,r3c,pin-cure}.txt`.
  - `crit3b-{chromium,webkit}.{json,log}`: drift, the pointer layer, and Aurora in WebKit.
  - `crit3c-webkit.{json,log}`: the Blob in WebKit.
  - `runs.txt`.
  - `probes/` holds every probe source and run script.
- **Machine events.**
  - No run was refused or stopped.
  - WebKit waited for the `webkit` lock from 04:07:53, ran to 04:13:29, and ran the Blob cell to 04:23:57.
  - Free disk was 57 GB.
- **Cleanup.**
  - `trees/critic3` (38 MB) and `trees/critic3-out` (23 MB) are deleted, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
  - `trees/precepts` and `trees/r1` are the lane's and stay.
  - No process from this seat remains.
