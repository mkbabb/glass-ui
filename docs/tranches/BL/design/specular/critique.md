# The specular row for 11.1.2: critique

## Round 1

Critic seat, 2026-11-29. Model `claude-opus-5-5`. I did not write the patch.

**Verdict: holds after fixes.** The patch applies, the pointer light is gone from every surface the brief names, nothing changes at rest, and the four hover answers tween. Two new faults in the state light it keeps are blocking, and two briefed gates are red and owed a ruling. Each is below with its reading.

### What I read, and on what

- **The record:** `RULING.md`, `SPEC.md`, `STUDY.md`, `PROTOTYPE.md`, `OWNER-READ.md`, `ROOT.md`, `SITES.md`, the three sections of `driver/glass-11.1.1-scope.md`, the colour-mix lane's `ROOT.md` and `cure.patch`, and `cure.patch` in full.
- **My trees** (`trees/critic-r1b-base`, `trees/critic-r1b-cure`): two fresh `git archive v11.1.1` copies without the top-level `docs/`, each its own git root, `node_modules` linked to the main checkout.
  - Both carry the colour-mix cure, because that is what 11.1.2 ships and because Playwright WebKit build 2311 aborts the page on a Select or toggle-tile hover without it (the lane's finding). The cure tree also carries this patch. In Chromium the colour-mix cure moves one token by a ΔE OK of 8.0e-5, so the base tree reads as `v11.1.1` for every reading here.
  - The witness page is the build seat's (`harness/app/Page.vue`, built by `harness/build-tree.sh`).
- **My probes** (`record/critic-r1/tools/`): `run.mjs` serves both trees and runs the others; `crit.mjs`, `crit2.mjs`, `crit3.mjs` and `crit4.mjs` are the cells named below; `abort-check.mjs`; `vitest-pair.sh`; `lib-pair.sh`. Records are beside them in `record/critic-r1/`.
- **Engines:** Playwright's Chromium headless shell 149.0.7827.55 and Playwright WebKit 26.5 (build 2311), headless, at 2x, one browser per run, every WebKit run under `guarded --exclusive webkit`.

### Claims that hold

- **Apply.** `git apply --check` and `git apply` pass on a plain archive of `v11.1.1`. With the colour-mix cure, both orders apply, and the 23 touched files are byte-identical either way.
- **The colour-mix rule.** On the joint tree, `color-mix-endpoints.test.ts` and `Button.test.ts` pass, 28 of 28. On this patch alone the gate's one test passes. The dark Button rule has one mixed arm (`--glass-capsule-rest`) and a plain one (`--foreground`).
- **Typecheck.** `vue-tsc` on `src` is clean on the joint tree.
- **The static read** (`harness/static-read.mjs` over my builds' 103 CSS files) reproduces `ROOT.md` exactly. Hover or press paint on a surface's `::before` goes from 32 to 0, pointer reads from 20 to 0, and radial surface rules from 14 to 5 (the state-light group and the field portal's glow). The opt-in keeps its 12 rules. No rule outside `.glass-specular-track` reads `--mouse-*` or `--specular-*` on the cure.
- **Nothing changes at rest.** I diffed the whole page at rest, base against cure, pixel by pixel (any channel over 2 levels). On all four grounds, in both engines, 0 pixels differ (`crit-*.json`, `restDiff`). The selected seat's still light, every plate and every rim are unchanged.
- **The pointer light is gone from controls, cards and panes,** and the cure writes no `--mouse-*` on a seat. The hover answers that replace it tween in both engines (the transition lists are in `crit-chromium.json`): the icon button and the primary Button on `background-color` at 0.18 s, the Slider fill's registered `--liquid-fill-strength` at 0.2 s, the thumb's `box-shadow` at 0.2 s, and the Select trigger's and toggle tile's registered `--control-surface-fill` at 0.12 s. On `v11.1.1` the toggle tile's only transition was `--specular-intensity`, so its fill cut.
- **The build seat's witness, re-run by me in both engines** (`harness/witness.mjs` on my trees, all four grounds; `witness-{base,cure}-{chromium,webkit}-*.json`). It bites on `v11.1.1` and holds on the cure, except the two gates in B3. The WebKit half is the reading `ROOT.md` could not take.
  - **Hover.** The icon button and the primary Button read 0 on `v11.1.1` and take the seat's sign on the cure. WebKit: +14.0 and +14.2 against +15.5 (dark busy), +15.8 and +15.2 against +17.2 (dark plain), −8.2 and −7.8 against −9.9 (light busy), −25.1 and −25.6 against −26.7 (light plain).
  - **The four snaps.** On `v11.1.1` the Slider fill, the spectrum thumb's ring, the Select trigger's image and the toggle tile's colour and image each move in one frame. On the cure each runs 9 to 13 frames in WebKit and 16 to 25 in Chromium. Neither tree aborts in WebKit, because both carry the colour-mix cure.
  - **The state light.** The selected seat and the selected Card read 0.12 or 0.16 at rest, 0 hovered, 0 pressed and 0.12 or 0.16 after, in both engines. On `v11.1.1` they hold the rest value throughout.
  - **Cards and panes.** On `v11.1.1`, in dark, the hovered top band of the Card and the two consumer cards moves +1.1% to +1.9% in both engines, and the bare pane's moves up to +7.0%. On every ground, 20,000 to 39,000 central pixels change. On the cure, the Card, atlas's story card, Home Assistant's plate and the bare pane change 0 pixels, in both engines.
  - **The pointer.** The cure writes no `--mouse-*` on a seat. The armed pane still lights at the pointer (0.08 in dark, 0.10 in light).
- **The glass Button's hover sign** holds on all four grounds in both engines, a destructive-tone primary included. In dark the destructive primary goes from +0.7 to +11.7 levels (busy) and from +0.8 to +13.1 (plain); in light it goes to −6.2 (busy) and −18.8 (plain).
- **The state light at rest** is 0.12 in dark and 0.16 in light on the selected seat, on both trees and in both engines. On a hovered selected seat it fades to 0 on the cure and stays lit on `v11.1.1`.
- **Consumers, re-read at today's heads.**
  - value.js `ad3a4df63`, keyframes `9ede803f`, fourier `8fa4188` and Home Assistant's `hassos/master` (`0185da0d7`) have all moved since `SITES.md` was read. At these heads, none of the four overrides `--liquid-fill-strength`, `--control-surface-bg`, `--glass-specular-capsule-hover` or `--dock-control-specular-size`.
  - daraksha `c2d0bb8` sets `--dock-control-specular-size: 0%` (`HeadDock.vue:185`), and the patch keeps that token.
  - Home Assistant (`hassos/master`, now `0185da0d7`) hoists glass's `@property` rules to the document (`frontend/src/core/sheet.ts:64`), so the two new registrations reach its shadow roots. It imports `dist/styles/glass.css`, which carries them.
  - atlas's crest keeps its own `glass-specular-track` (`DockCrest.vue:68`) with no `v-specular`, so it shows a centred hover glint on both trees. The patch does not change that.
  - No consumer's `.vue` source styles a `::before` on a glass host. value.js's `shell.css:748` styles a `::before` on a wrapper.

### Blocking

**B1. A selection change cuts the state light, and in WebKit it flashes.** (`crit-*.json` `select`/`deselect`, `crit3-*.json`, `crit4-*.json`)

- **Cause.** The patch gives a dock control a `::before` only while it holds a state (`material.css:125-197`). The pseudo-element is therefore created when a seat is selected and destroyed when it is deselected. On `v11.1.1` the four dock controls always had the box, with an always-on opacity transition, so a selection change faded.
- **Deselect.** The light drops from 0.12 or 0.16 to nothing in one frame, in both engines, on all four grounds. On `v11.1.1` it fades over 35 frames in Chromium (no frame over 0.08 of the change) and 18 in WebKit (0.15 to 0.16).
- **Select, Chromium.** The light appears at its full 0.12 or 0.16 in one frame, while the plate's own `background-color` transition is still running (`crit3`, the transitions on the first frame).
  - Its local step is the light's whole peak: in dark plain, 13.6 levels at the brightest pixel and 84 device pixels over 8 levels in the 40 x 40 seat (`crit4-chromium.json`, measured on `v11.1.1` between the light paused at 0 and settled).
  - With the pointer resting on the seat, as a click leaves it, nothing shows, because the hover arm holds the new light at 0.
  - A keyboard or route selection, and every deselection, still cut.
- **Select, WebKit.** A CSS transition starts on the new pseudo-element from opacity **1**, not 0. It decays to 0.12 or 0.16 over about 0.2 s: 0.98, 0.92, 0.77, 0.58, 0.42, … in dark. `crit3` shows this with no read of the pseudo before the change, which is how a Vue re-render reaches it.
  - Paused at its start, the seat's mean luma is 2.3 levels over the settled seat in dark plain and 1.8 in dark busy.
  - The disc is the 22% catch-light, the same shape as the owner's smudge, at six to eight times its rest opacity.
  - At the brightest pixel the flash stands 92 levels over the settled seat in dark plain, with 332 device pixels over 8 levels. In light plain it stands 17 levels over, with 60 pixels over 8 (`crit4-webkit.json`).
  - With the pointer resting on the seat, as a click leaves it, no transition starts and nothing flashes. The flash comes with a selection made from anywhere else: a key, a route change, a menu opening from the keyboard.
- **The same applies wherever the state light is kept.** That covers a dock tab gaining `aria-selected`, a dock trigger gaining `aria-expanded` as its menu opens, and a rung such as a selected Card. On `v11.1.1` a rung's box existed at all times, so it never flashed in WebKit, but its state change already cut, because its transition was scoped to `:hover`.
- **The law it breaks:** nothing changes instantly.
- **Fix at the root.** Keep the `::before` box on every host of the state-light group at all times: the same centred disc, at `opacity: 0` with no state, and `--glass-specular-intensity-active` with one. Move the opacity transition onto that unconditional box. A selection change then fades both ways in both engines, and nothing is created or destroyed with the state.
- **Witness:** per-frame `::before` opacity on select and deselect, pointer away and on the seat, both engines. No frame should carry over a fifth of the change, and WebKit should never read over the held intensity.

**B2. On a touch screen the line the patch keeps is lost on the seat just tapped.** (`crit-*.json` `touch`)

- **Cause.** The hover arm that takes the state light to 0 (`material.css:337-349`, `:is(:hover, :active)`) is not inside `@media (hover: hover)`. The house fences every other hover answer this way: on touch, `:hover` sticks to the last tapped element. `glass-capsule.css` said so in the block this patch deletes, and the Button's hover rules sit inside the fence.
- **Reading.** A touch context (`hasTouch`, `isMobile`, `(hover: hover)` false), tap the selected seat, wait 0.9 s:
  - `:hover` still matches;
  - the light reads 0 on the cure and 0.12 or 0.16 on `v11.1.1`;
  - this holds in both engines, light and dark.

  On a phone the seat a person has just tapped to select shows no state light until they tap elsewhere.
- **Fix.** Put the `:hover` arm inside `@media (hover: hover)` and keep `:active` outside it, as the Button does.
- **Witness:** the same touch cell, reading 0.12 or 0.16 after the tap.

**B3. Two briefed gates are red, and the record asks for rulings instead of meeting them.** Each needs either a change in this patch or the orchestrator's ruling before the row ships.

- **"Within 3 levels of the dock seat's step."**
  - On the build seat's layout, Chromium light-busy reads −8.2 and −8.3 against the seat's −12.3. WebKit passes all four grounds there; its light-busy reads −8.2 and −7.8 against −9.9 (`crit2-webkit.json`).
  - The layout explains part of it: the Buttons stand on the stripes and the seat on the dock's plate. Moved onto the dock's plate beside the seats (`crit2`), the Buttons pass light-busy in Chromium (−9.5 and −8.8 against −10.3).
  - On that plate they fail light-plain in both engines: −22.7 and −22.4 against −26.7 in Chromium, and −22.7 and −22.8 against −26.7 in WebKit. In WebKit the icon button also fails light-busy there (−7.7 against −11.1).
  - So in light the Button's step is 0.9 to 4.3 levels smaller than the seat's in every cell read, and the line fails on one ground or another depending on where the Button stands. The step is the one the ruling names; the line is the ruling's too.
- **"No frame over a fifth of a change."** My witness runs (`witness-*-{chromium,webkit}-*.json`) read it as `ROOT.md` does in Chromium, and worse in WebKit.
  - **Chromium resampled at 60 Hz.** Every leg on a clock of 0.2 s or less carries 0.22 to 0.24 of its change in one frame: the Buttons, the state light, the Slider fill, the thumb and the reference seat on both trees. The 0.12 s legs carry 0.34 to 0.35 (Select trigger and toggle tile).
  - **Chromium at its own cadence** (about 8 ms). The Select's image reaches 0.230 and the tile's 0.214, in dark busy.
  - **WebKit,** whose frames come at about 16.7 ms, so no resampling is involved:
    - the Buttons 0.23 to 0.28;
    - the state light 0.20 to 0.24;
    - the Slider fill and the thumb 0.20 to 0.23;
    - the Select trigger and the toggle tile 0.31 to 0.38;
    - the reference seat 0.21 to 0.25, on `v11.1.1` too.
  - The line as written is unmet on every new leg in WebKit. It cannot be met on the house's hover clocks at a display's frame rate, the reference included. That is a question about the gate rather than this patch, but it is the witness the brief names.
  - The 0.12 s legs are the one place a clock choice is in this patch's hands: `--duration-control` gives a third of the change to one display frame. Riding `--duration-fast` (0.2 s), as the Slider and the seat do, would bring them to the 0.22 the other legs carry, though not under a fifth.

### Not blocking

- **N1. The glass Button is no longer positioned.** `.glass-specular-track` sat in material's `position: relative` group, and it was the Button's only source of `position`.
  - On the cure, the icon button and the primary Button compute `position: static` in both engines (`crit3-*.json`, `position`). The Slider thumb is `absolute` on both trees, from reka.
  - Nothing in the Button's own template needs it: `DotRing` has its own `position: relative`, and the page is identical at rest.
  - A consumer's absolutely positioned child inside a glass Button would now anchor to an outer box, and a `z-index` on a Button outside flex or grid would stop applying. value.js's `SwatchButton` sets `relative` itself. I found no other `.vue` Button site with an absolute child in the six consumers.
  - Either add `position: relative` to `.button` or name the change in the CHANGELOG lines.
- **N2. The vertical dock's accent bar.**
  - It is the selected seat's own `::before` (`touch-floor.css:100-118`). On both trees it inherits the state light's 22% radial mask, `plus-lighter` and the 0.12 or 0.16 opacity: a 3 x 26 px bar masked to an ellipse under a pixel wide, read with `.vertical` added to the page's dock (`crit-*.json`, `vertical`).
  - So on `v11.1.1` it is close to invisible already. On the cure it also goes to 0 while the seat is hovered.
  - That is pre-existing, and `ROOT.md` records it (open question 3). The root is two paints on one pseudo-element; the dock redesign should give the bar its own.
- **N3. Comments in `src` that the patch leaves wrong.**
  - `tabs/styles/drag.css:31-46` describes `.glass-capsule-hover:hover` declaring `--glass-specular-intensity-hover` and the state rung keying on `[data-dragging]`. The patch deletes the first and drops `[data-dragging]` from the second.
  - `material.css:20-23` says the `::before` exists only on the opt-in, against the state light 105 lines below. `material.css:213-224` says "Button.vue / a dock control writes" the press drive for the opt-in; neither carries the class now.
  - `dock/styles/controls/icon-button.css:14-19` still names a "specular leg" and the material `::before` reading `--dock-press-t`.
  - `composables/glass/vSpecular.ts:28-33` names "the material group / `.dock-*` `::before`" as where the directive's write paints.
  - `SelectTrigger.vue:44-45`, `ToggleGroupItem.vue:10` and `toggle-group/styles.css:48` call `.glass-capsule-hover` the specular hover. `button/styles.css:90` says it ties the Button's transition list; it has no transition now.
- **N4. The control surface's own `background-color` is overwritten.** In every bundle that loads `defined.css`, its `background-color: transparent` overrides `.control-surface { background-color: var(--control-surface-fill) }`. Both engines read `transparent` on both trees, at rest and hovered, and `ROOT.md`'s table says so too. `ROOT.md`'s "paints it as its `background-color`" holds only for a page that loads `control-surfaces.css` without `defined.css`. The `background-color` transition leg is live for the toggle tile's on state (12% to 16%).
- **N5. The Switch cell does not bite.** The Switch has no `::before` on either tree, so "an on Switch unchanged at rest, 0 under hover" reads the same on `v11.1.1` and the cure. The "on toggle" of the scope's line is covered by the selected seat, which is `aria-pressed="true"`.
- **N6. The card band's 1% line bites only in dark.** On `v11.1.1` in light the band moves +0.48% and −0.06%, under the line. The central pixel count is what bites there.
- **N7. A hovered selected seat.** The state light's fade moves the seat's mean luma by about 0.3 levels: −6.5 to −6.8 in dark busy, +2.1 to +1.8 in light busy, and the same in WebKit. In dark the hovered selected seat already darkens by 6 to 7 levels on `v11.1.1`, where its light holds, so that darkening comes from the hover's own paint. It is pre-existing.
- **N8. A disabled held state still cuts** (`transition: none`), as on `v11.1.1`.
- **N9. Home Assistant's hashed `@source` names a chunk that is gone.** `frontend/src/core/sheet.css:134` names `dist/vSpecular-DMJo8pfD.js`.
  - My library builds (`vite build`, `lib-*.log`) emit that chunk on `v11.1.1` and no `vSpecular-*` chunk on the cure, because no component imports the directive now.
  - The same sheet lists every hashed chunk (`:66-137`, 62 lines), so its adoption of any release already redoes these lines. This one is a deletion rather than a rename.
- **N10. The build seat's WebKit plan would not have read the snaps.** `harness/webkit-pair.sh` serves `trees/base` (`v11.1.1`) and `trees/cure` (this patch alone). Both still carry the colour-mix lane's abort root on the Select and toggle-tile hover. The WebKit witness has to run on trees that also carry the colour-mix cure, as mine do.
  - My one check of this (`abort-check.mjs` over all four trees) lost its browser on the first tree, `v11.1.1`, as the lane predicts. The script then hung on the dead browser until the guard stopped it after 10 minutes (exit 124).
  - It wrote no per-tree row, and I did not run it again.

### What I ran and what I did not

- **Ran,** all under `~/.claude/guard/guarded`, one run at a time from this seat:
  - **The witness:** `harness/witness.mjs` on both trees and four grounds, in Chromium and WebKit.
  - **`crit.mjs`** in both engines: the rest diff, transition lists, select and deselect, the vertical bar, the hovered selected seat, the destructive Button, touch.
  - **`crit2.mjs`** in both engines: the 3-level gate on the dock's plate.
  - **`crit3.mjs`** in both engines: select with no prior read, and `position`.
  - **`crit4.mjs`** in both engines, dark and light plain: the flash with the pointer away and on the seat.
  - **The shift gate** (`audit/hover-shift/tools/shift-gate.mjs`, rooted at the page, plain ground, dark and light). In Chromium both trees show the same 5 press shifts (the Sliders' value under a track press) and no hover or focus shift, as `ROOT.md` reports. WebKit shows the same 5 Slider shifts on both trees and no other, which `ROOT.md` did not read.
  - **The static read** over the demo bundle (103 files), and the same classification over each library `dist/` (152 files, `tools/static-dist.mjs`). In `dist/` the unique hover-paint selectors go from 20 to 0, pointer reads from 10 to 0, and radial surface selectors from 12 to 3.
  - **`vue-tsc` on `src`,** and the colour-mix gate and Button test on the joint tree and on this patch alone.
  - **vitest** with `--maxWorkers=2` over `tests/styles`, `tests/gates`, the button, dock, toggle-group and surface tests, `forms-seam`, `sheet-graded-edge` and `Configurator.material` (698 tests per tree).
    - Base: 657 pass and 28 fail.
    - Cure: 656 pass and 29 fail.
    - The 28 are the same tests in the same 7 files `ROOT.md` names. They need `dist/`, `docs/`, `.github/` or git history.
    - The 29th is `boot-graph`'s freshness arm on the cure: I re-applied the colour-mix patch after building, so `dist-demo` is older than three sources. It is mine, not the patch's.
  - **The library build** (`vite build`) on both trees: both exit 0.
- **Not run:**
  - real Safari, Safari Technology Preview, iOS, and WebKit builds other than 2311;
  - 1x;
  - the demo site and the browser test project;
  - the full unit suite;
  - any consumer's own build.
- **`abort-check.mjs` was stopped by the guard** (N10), and I did not run it again.
- **My trees.** `trees/critic-r1b-base` and `trees/critic-r1b-cure` are deleted now that the readings are taken, and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. I did not touch `trees/critic-r1` or `trees/critic-r1-*.txt`: they predate this run (2026-11-28 21:05), and I cannot tell from the record whose they are. Nor did I touch the build seat's trees.
- **What to change for round 2:**
  - B1 and B2 in `material.css`, with the touch cell and the select and deselect cells in both engines.
  - B3's two lines ruled or met.
  - N1 decided.
  - N3's comments corrected.
  - The WebKit readings above carried into `ROOT.md`.

## Round 2

Critic seat, 2026-11-29. Model `claude-opus-5-5`. I did not write the patch.

**Verdict: holds after fixes.** Round 1's three blocking items are cured, and I read each cure in both engines. The patch applies with the colour-mix cure in either order, no surface's `::before` answers the pointer, nothing at rest differs in WebKit (the reading round 2 could not take), and the hover snaps tween. Two new faults block. A glass Button that holds a state has lost its rest light, which is the line the brief keeps. A held glass Button under reduced motion now reads lighter than when it is only hovered in light, and shows no change in dark. Each is below with its reading.

### What I read, and on what

- **The record:** `RULING.md`, `SPEC.md`, `STUDY.md`, `PROTOTYPE.md`, `OWNER-READ.md`, `ROOT.md`, `SITES.md`, round 1's critique, the three scope sections, the release train's open questions (`driver/RELEASE-TRAIN.md`, Q-3 and Q-11), the colour-mix lane's `ROOT.md` and `cure.patch`, and `cure.patch` in full. I also read `material.css` on `v11.1.1` in full.
- **My trees** (`trees/critic-r2-base`, `trees/critic-r2-cure`) are fresh `git archive v11.1.1` copies without the top-level `docs/`. Each is its own git root, with `node_modules` linked to the main checkout.
  - Both carry the colour-mix cure, as round 1's critic and the build seat set up.
  - The cure tree also carries this patch.
- **My page** (`record/critic-r2/tools/app/Page.vue`) is the build seat's witness page with these cells added:
  - a secondary text Button and a destructive primary;
  - a second dock holding a tab seat, whose selection Vue moves, and a dropdown trigger;
  - a bare `.glass-floating` plate holding `[data-dragging]`.
- **My probes** (`record/critic-r2/tools/`):
  - `crit2.mjs` holds my cells.
  - `hover-before.mjs` is a wider static read.
  - `run.mjs` serves both builds and runs my probes. It also runs the build seat's `state.mjs`, `gate3.mjs`, `restdiff.mjs` and `witness.mjs` unchanged.
  - The records are beside them in `record/critic-r2/`.
- **Engines:** Playwright's Chromium headless shell 149.0.7827.55 and Playwright WebKit 26.5 (build 2311). Every run was headless at 2x, with one browser per run, and every WebKit run held `guarded --exclusive webkit`.

### Claims that hold

- **Apply.** `git apply --check` and `git apply` pass on plain archives of `v11.1.1`, for this patch alone and with the colour-mix cure in either order. The two orders give byte-identical trees (28 files), and the two patches touch no file in common.
- **The static read** (`harness/static-read.mjs` over my builds' 103 CSS files) reproduces `ROOT.md`:
  - hover or press paint on a surface's `::before`: 32 rules on `v11.1.1`, 0 on the cure;
  - pointer reads: 20, then 0;
  - radial surface rules: 14, then 5;
  - rules on the opt-in: 12 on both.
- **My wider static read** (`hover-before.mjs`) counts every built rule that reaches a `::before` through `:hover` or `:active`, whatever it declares, so it would catch a light raised by opacity alone. On the cure the only such rules on a glass surface are the two state-light arms, and both set `opacity: 0`. The others belong to the opt-in class and to the Dialog's close mark, which is not a glass host. Only `.glass-specular-track:before` reads `--mouse-*` or `--specular-*`.
- **At rest, base against cure, in WebKit** (`restdiff-webkit.json`). The whole page differs only in my `[data-dragging]` cell, by 8,420 to 8,963 device pixels in dark busy, dark plain and light busy, and by 0 in light plain (N3). Every host the build seat's page carries differs by 0 pixels on all four grounds. That is the reading `ROOT.md` could not take.
- **The B1 cure: a selection change fades both ways.** I re-ran the build seat's `state.mjs` and added two hosts.
  - The selected seat: over 21 to 22 frames in Chromium and 11 in WebKit, with no frame over 0.124 (Chromium) or 0.243 (WebKit) of the change. On `v11.1.1` the same cell runs 33 frames in Chromium and 16 to 17 in WebKit.
  - The paused-start read finds opacity 0 on both trees, and nothing reads over the held 0.12 or 0.16.
  - My dock tab seat, selected and deselected through Vue with the pointer away, runs 23 to 24 frames in Chromium (0.111 to 0.133 per frame) and 12 in WebKit (0.201 to 0.244).
  - My dropdown trigger, opened with Enter and closed with Escape, runs 23 to 24 frames in Chromium (0.109 to 0.127) and 11 to 12 in WebKit (0.202 to 0.227).
  - The plain Card gaining `aria-selected` fades over 23 frames in Chromium and 11 in WebKit. It cuts on `v11.1.1`.
- **The B2 cure.** In a touch context, the tapped selected seat reads 0.12 or 0.16 after 0.9 s on both trees, in both engines, while `:hover` still matches and `(hover: hover)` is false.
- **N1.** The icon Button and the primary Button compute `position: relative` on both trees, in both engines.
- **The 3-level gate, on the build seat's two layouts** (`gate3-*.json`). It reproduces `ROOT.md` to 0.01 in both engines: the sign holds on every cell, and every cell is within 3 levels. I also read the cases `ROOT.md` left unread, on my layout (`crit2-*.json`, `step`):
  - The secondary text Button is within 3 levels of the seat on every ground in both engines, between −2.20 and +0.60 off it.
  - The destructive primary is within 3 on every ground except WebKit light busy, where it is +6.35 off the seat (N1).
- **The snaps, re-read** (`witness.mjs` on my builds, Chromium dark plain and light busy; the WebKit run is under "Not run").
  - On `v11.1.1` the Slider fill, the spectrum thumb's ring, the Select trigger's image and the toggle tile's colour and image each move in one frame.
  - On the cure the four run 23 to 25 frames in Chromium.
  - The Select trigger and the toggle tile now take 190 ms over 23 frames, on the release clock.
- **Cards** (the same runs).
  - On `v11.1.1` in dark plain, the hovered top band moves +1.87% (Card), +1.84% (atlas's story card), +1.05% (Home Assistant's plate) and +6.94% (the bare pane), and 34,456 to 39,094 central pixels change.
  - On the cure, 0% and 0 pixels change, in dark plain and light busy.
- **The Select menu's pointer light is gone too.** On `v11.1.1` the open Select menu's `::before` (a `.glass-floating` rung) reads 0 at rest and 0.08 in dark or 0.10 in light with the pointer on the menu. On the cure it reads 0 both ways, in both engines (`portalAway`, `portalOn`).
- **The build seat's unit records** (`record/r2/vitest-{base,work}.json`). Compared test by test, 0 of 742 tests change status between the two trees.
- **Writing.** `ROOT.md` and `SITES.md` pass the register lint. The lint's one hit in `cure.patch` is a context line from `v11.1.1`. No line the patch adds carries an id.

### Blocking

**B1. A glass Button holding a state has lost its rest light.** (`crit2-*.json`, `buttonState`)

- **The brief's line (3):** "`--glass-specular-intensity-active` still lights a surface's state at rest (checked, on, pressed, selected, expanded, current) … and is 0 under hover and press". The scope gives the reason: "without that, removing it would dim the selected dock seat and an on toggle with nothing in their place."
- **On `v11.1.1`,** the glass Button carries `.glass-specular-track` (`Button.vue:122`), which sits in the state group (`material.css:350-376` on that tree).
  - A secondary Button with `aria-pressed="true"` lights its `::before` at 0.12 in dark and 0.16 in light, at rest, with the pointer away. So does a primary Button with `aria-expanded="true"`, as reka sets on a menu trigger while its menu is open.
  - The brightest pixel stands 13.9 levels over the unlit Button in dark and 18.2 to 18.9 in light. Between 447 and 1,837 device pixels move by more than 4 levels. Chromium and WebKit read the same.
- **On the cure** the Button drops the class (`Button.vue:117`) and joins no state group. Its `::before` is `none` in both states and both engines, and 0 pixels change.
  - The Button has no other paint for `aria-pressed` or `aria-expanded` (`button/styles.css`), so a pressed toggle and an open menu's trigger now look exactly like an idle Button.
  - `ROOT.md` narrows the line to "a rung or dock control". The CHANGELOG line it hands the release seat ("A selected or checked surface keeps its still light at rest") is false for the Button, and `SITES.md` does not name the loss.
- **Who sees it,** each read from its source:
  - atlas's readout drill: three secondary toggles, pin, compare and focus (`src/interaction/ReadoutDrill.vue:98`, `:111`, `:123` on `u/lv-atlas`);
  - fourier's convergence play toggle (`web/src/components/equation/convergence/ConvergenceTimeline.vue:79`) and its audit log's secondary menu trigger (`web/src/components/admin/AdminAuditLog.vue:443`);
  - value.js's featured-palette toggle (`demo/palettes/admin/panels/AdminUsersPanel.vue:230`);
  - glass's own demo: the dropdown menu, popover, sheet and dialog stories trigger from glass Buttons.
- **Fix.** Put the glass Button (`.button.glass-capsule`, not every `.glass-capsule`, which would light chips too) into the state group in `material.css`:
  - the same always-present box at opacity 0, centred and still;
  - lit at `--glass-specular-intensity-active` by the same state list;
  - 0 under hover (fenced) and under press.

  If the orchestrator rules instead that a Button's state goes unlit, the record, the CHANGELOG lines and `SITES.md` must say so, and atlas, fourier and value.js must be told.
- **Witness.** For a Button with `aria-pressed="true"` and one with `aria-expanded="true"`, in both engines and both schemes:
  - `::before` opacity at rest equals `v11.1.1`'s;
  - it is 0 hovered and pressed;
  - it fades when the attribute changes.

**B2. Under reduced motion, a held glass Button reads lighter than a hovered one in light, and the same as a hovered one in dark.** (`crit2-*.json`, `press-reduce`)

- **What a press is under reduced motion.** `useLiquidPress` writes no scale there, so the press is the fill step the Button's own sheet adds: "the plate takes one rung more of its veil ink while pressed" (`button/styles.css:270-280`).
  - A mouse that presses a Button is on it, so the press always lands on a hovered Button.
  - The ruling's item 3 says press is unchanged.
- **Cause.** The new hover arms write the same `--glass-veil-rung` the press rule writes.
  - **Light.** The press rule (specificity 0,4,0, later in the file) beats the hover arm (0,4,0, `:213`), so a held Button takes the press rung, rest plus one step (0.04). That is below the hover rung, rest plus 1.1 × resting (0.154). The rung reads 0.18, then 0.334 hovered, then 0.22 held (primary), and 0.10, then 0.254, then 0.14 (icon).
  - **Dark.** The hover arm (0,5,0, `:222`) beats the press rule. It holds the rung at rest and sets the background colour itself, so pressing changes nothing.
- **Readings.** These are face luma, held minus hovered, in levels, for the primary, icon and destructive Buttons; `v11.1.1` is held minus rest, because its hover is 0.

  | Ground | `v11.1.1`, Chromium | Cure, Chromium | `v11.1.1`, WebKit | Cure, WebKit |
  |---|---|---|---|---|
  | light busy | −3.07, −3.34, −1.41 | **+8.33, +8.38, +6.05** | −3.32, −3.37, −0.88 | **+8.35, +8.23, +5.09** |
  | light plain | −7.70, −7.92, −6.02 | **+20.59, +20.25, +19.82** | −7.99, −7.98, −5.99 | **+20.54, +20.14, +19.88** |
  | dark busy | −0.44, −1.25, −0.94 (rung 0.22 to 0.26) | **0.00, 0.00, 0.00** (rung held at 0.22) | −0.51, −1.08, −0.36 | **0.00, 0.00, 0.00** |
  | dark plain | +0.06, −0.02, +0.03 (rung 0.22 to 0.26) | **0.00, 0.00, 0.00** | +0.23, −0.08, +0.85 | **0.00, 0.00, 0.00** |

  In light, a held Button gives back between 71% and 85% of its hover step, so the press reads as a release. In dark the press rung no longer moves. Its paint on `v11.1.1` was already at most 1.3 levels, but the mechanism is gone. Without reduced motion the press is the squish on both trees, and the fill rung does not move.
- **Fix.** Under reduced motion the press must step past what the hovered plate shows, in the press's direction:
  - in light, the press rung is the hover rung plus one step while hovered;
  - in dark, the press arm comes after the dark hover arm and mixes from the pressed rung.

  One way is to have the hover arm name its step (a local custom property), so the press rule adds `--glass-veil-step` to whatever rung is in effect.
- **Witness.** In a reduced-motion context, held minus hovered is negative in light and nonzero in dark, on four grounds, in both engines, for the primary, secondary and toned Buttons.

### Not blocking

- **N1. The 3-level line rests on one layout.**
  - **Margin.** On the build seat's page it holds by 0.03 levels at one cell (Chromium light busy, icon Button, 2.97). The ×1.1 factor was fitted on that layout and the dock-plate layout.
  - **The seat moves too.** On my page the viewport is 200 px taller, so the warm stripes fall elsewhere. The seat's own light-busy step reads −8.69 in Chromium and −12.32 in WebKit, and the destructive primary there is +6.35 off the seat in WebKit.
  - **What it means.** On the busy ground the line compares two plates standing on different stripes, and the seat alone moves 2.4 to 3.6 levels between engines. On the plain ground every Button I read passes in both engines, and so do the icon and primary Buttons on the shared dock plate.
  - **What the release train says.** Q-3 says this question blocks nothing, with the default "no change". Q-3 was written at 01:39, before round 2 changed the step to ×1.1, so its row and the build should be reconciled.
- **N2. "No frame over a fifth"** (Q-3's default, "read at the sampled cadence").
  - In WebKit the sampled cadence is 60 Hz. There every leg carries more than a fifth: the state light 0.201 to 0.244 in my cells, and the reference seat on `v11.1.1` 0.204 to 0.251 (`ROOT.md`). So the default holds in Chromium only.
  - The motion canon's own line (two fifths per 60 Hz frame, at least five frames) is met by every leg I read in both engines.
  - Q-3 should name the canon's line, not the sampled cadence.
- **N3. A dragged surface loses its light, and the record does not say so.**
  - The patch drops `[data-dragging]` from the rungs' state list. That follows the brief's list and the ruling: the pointer is on a dragged surface.
  - On `v11.1.1` a `.glass-floating` plate holding `[data-dragging]` lights its centred disc at 0.12 in dark and 0.16 in light. On the cure it reads 0, in both engines.
  - The library's writer is the detented Sheet (`SheetContent.vue:383`, a `glass-floating` plate).
  - `ROOT.md`'s "the line it keeps" and `SITES.md` should name this.
- **N4. The Select menu's warm field never paints, on either tree.**
  - `overlay-plate.css:402-425` paints a "portal-local warm field" on `.glass-field-portal::before`, so "a bare Select still reads warm".
  - That pseudo-element is also the material group's `::before`, which holds it at opacity 0, masks it to the 36% disc and blends it `plus-lighter`.
  - On `v11.1.1` it showed only under the pointer (0.08 or 0.10), which is the pointer light this row removes. On the cure it never shows.
  - This is not this patch's fault, but the patch now makes the opacity-0 box unconditional. It is recorded for the overlay row, which should give the field its own layer or drop it.
- **N5. Two comments the patch leaves wrong:**
  - `button/styles.css:249-252`: "the glass arms take the gleam LERP at the foot of this file". The patch deletes that rule.
  - `material.css:258-262`: "a bare glass rung / an un-armed Card / a glass Button at rest attaches ZERO animation tracks … The transition rides ONLY the WIRED + interactive surfaces". The shared box now declares an opacity transition on every rung and dock control.
- **N6. The toggle tile's ink still cuts.** `.control-surface`'s new list (`control-surfaces.css:102-105`) carries the fill and the background colour only. When a tile turns on, its ink (`--muted-foreground` to `--foreground`) and an invalid group's border colour change in one frame. This was so on `v11.1.1`, and it is not a hover. The Select trigger rides `transition-control`, which lists both.
- **N7. Two runs of mine overlapped** for about four minutes, against the machine law. The WebKit run took its lock at about 07:02, while my last Chromium run of `crit2.mjs` was going. Neither was refused or stopped. I started nothing else until the WebKit run ended.

### What I ran and what I did not

- **Ran,** all under `~/.claude/guard/guarded`:
  - **The two builds** (`tools/build-tree.sh`, the build seat's script on my page).
  - **The static reads:** `static-read.mjs` and `hover-before.mjs` on both builds.
  - **Chromium:**
    - `crit2.mjs` on four grounds, run three times while the Button cells were added (the last run's record is kept);
    - `state.mjs` and `gate3.mjs` on four grounds;
    - `witness.mjs` on dark plain and light busy.
  - **WebKit,** one run under the lock: `crit2.mjs`, `state.mjs`, `gate3.mjs` and `restdiff.mjs`, on four grounds.
  - **Stopped:** a second WebKit run, `witness.mjs` on dark busy, waited 35 minutes for the WebKit lock without getting it. I stopped it there and did not retry (`logs/webkit-witness.log`). The WebKit snap and card readings in this round are therefore the build seat's (`record/r2/witness-*-webkit-*.json`), not mine; my WebKit cells cover the state light, the 3-level gate, the press and the rest diff.
- **Not run:**
  - real Safari, iOS, and WebKit builds other than 2311 (Q-11 ships the dark rule on the colour-mix lane's reading);
  - 1x;
  - the library build and its `dist` gates;
  - the shift gate (the build seat ran it in both engines);
  - vitest (I compared the build seat's records test by test);
  - the vertical dock;
  - consumers' own builds.

  Every consumer was read from source: atlas's live line `u/lv-atlas` (`da0528f`) and `sci-report` `origin/master` (`bbcbd503`), Home Assistant's `hassos/master` (`0185da0d7`), and the `origin/master` of value.js (`ad3a4df63`), keyframes (`9ede803f`), fourier (`8fa4188`), daraksha (`c2d0bb8`) and gaggle (`648b2b0`).
- **My trees.** `trees/critic-r2-base` and `trees/critic-r2-cure`, with their builds, are deleted now that the readings are taken, as are my three apply-check archives. Each is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. I did not touch `trees/critic-r1` or `trees/critic-r1-*.txt`.
- **What to change for round 3:**
  - B1 and B2, each with its witness in both engines;
  - N3 and N5 in the record and the comments;
  - Q-3's two rows put to the orchestrator with N1's and N2's readings.
