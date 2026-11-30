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

## Round 3

Critic seat, 2026-11-29. Model `claude-opus-5-5`. I did not write the patch.

**Verdict: holds after fixes.** Both cures hold in both engines and both schemes, and so does the ruled motion gate. The patch applies on every base the brief names. One item blocks, and it is in the record: the CHANGELOG lines leave out the two deprecations `RULING.md` item 4 orders listed.

### What I read, and on what

- **The record:** `RULING.md`, `BRIEF.md`, `OWNER-READ.md`, `PROTOTYPE.md`, `ROOT.md`, `SITES.md`, rounds 1 and 2 of this critique, the colour-mix lane's `cure.patch`, and `cure.patch` and `cure-release-11.1.2.patch` in full.
  - I compared round 3's patch with round 2's (the committed `cure.patch` at `f2568eae8`) file by file. Round 3 changes six files:
    - `button/styles.css`;
    - `material.css`;
    - `drag.css`;
    - `glass-specular-track.css`;
    - `a11y-fallback.css`;
    - `Button.vue`, in its comment only.
- **My trees** (`trees/critic-r3-base`, `trees/critic-r3-cure`): fresh `git archive v11.1.1` copies without the top-level `docs/`. Each is its own git root, with `node_modules` linked to the main checkout.
  - Both carry the colour-mix cure, and the cure tree carries this patch.
  - Both were built with the build seat's `harness/build-tree.sh`, so the pages (`?sp=1`, `?sp=3`) are the build seat's.
- **My probes** (`record/critic-r3/tools/`):
  - `crit3.mjs` holds my cells:
    - a held Button's fade on a state change, and the menu trigger's by key;
    - held Buttons under press and under touch, and the reduced-motion press;
    - copies of the page's own Button and chip markup, put into states the page does not hold;
    - a held Button's hover on the whole face as well as on the face mean, with its `::before` opacity and background colour on every frame of hover in and out;
    - the transition lists.
  - `forced.mjs`: forced colours and atlas's on toggle. It runs in Chromium only, since Playwright emulates forced colours there alone.
  - `run3.sh` and `serve2.mjs` serve both builds and run `crit3.mjs` and round 1's `harness/witness.mjs` unchanged. `run-extra.sh` runs round 2's `harness/r2/state.mjs` unchanged, and `restdiff.mjs`, which is round 2's with the page as a flag.
  - `gate.py` reads the ruled gate from the witness records. `sum3.py` and `sum-state.py` print my cells.
  - `apply-check.sh` and `train-apply.sh` run the apply checks. `static-read.mjs` (the build seat's) and `hover-wide.mjs` are the static reads. `vitest-pair.sh` runs the build seat's unit-file list.
  - The records sit beside the tools in `record/critic-r3/`.
- **Engines:** Playwright's Chromium headless shell 149.0.7827.55 and Playwright WebKit 26.5 (build 2311).
  - Every run was headless at 2x, with one browser per run and one context per cell, each closed in a `finally`.
  - Every WebKit run held `guarded --exclusive webkit`. A seat lock kept my browser runs from overlapping.

### The 16:00 wipe, as it reached this seat

- **What happened.** Between my reads at about 15:30 and 16:01, the main checkout's uncommitted work was reset.
  - HEAD stayed at `f2568eae8`.
  - At 16:00:50, `ROOT.md`, `SITES.md` and `cure.patch` went back to their committed round-2 text.
  - At 16:00:59, the untracked files went: `cure-release-11.1.2.patch`, `harness/r3/`, `record/r3/`, `record/cure-r2.patch`, and my own `record/critic-r3/`, records and tools alike.
  - My trees survived, because `trees/` is ignored.
- **My runs.**
  - My first Chromium run (15:40 to 15:49 in the guard's log) had finished, but its records went with the folder.
  - My first WebKit run was still waiting for the lock, and its scripts were gone. I stopped it at about 16:02. The guard log has no start for it, so it never ran, and the guard did not refuse it. I did not retry it as it stood.
- **What I rebuilt.**
  - I regenerated round 3's two patches from my apply-check trees (`record/critic-r3/recovered/`). Each has 25 files, 411 lines added and 443 removed, in 1,469 lines.
  - The orchestrator's restored `cure.patch` and `cure-release-11.1.2.patch` (`815dd1cbe`) are byte for byte the same as mine.
  - Its restored `ROOT.md` and `SITES.md` (`4c556c748`) match my reads of 15:30, except for one trailing blank line each. So the record I critique is the record as it stood at 15:24.
  - I rewrote my tools and ran every browser cell again, and the records in `record/critic-r3/` come from those runs.
  - The build seat's `record/r3/` is not restored. Where `ROOT.md` cites it, I checked the claim against my own reading of the same cell.

### Claims that hold

- **Apply** (`logs/apply-check.log`, fresh archives of `src` and `tests`).
  - **On `v11.1.1`:** the patch applies alone (`git apply --check`, then `git apply`). It also applies with the colour-mix cure in either order, and the two orders give the same files. The two patches share no file.
  - **On `release/11.1.2`'s head** (`c61bad04b`, unchanged since the build seat read it):
    - `cure.patch` fails at `DockTrigger.vue:7`, as `ROOT.md` says, and `cure-release-11.1.2.patch` applies.
    - The head already carries the colour-mix cure: that patch reverses cleanly on it.
    - The two patches add and remove the same lines. The four shared files are the four `ROOT.md` names.
- **The static read** (`static-*.json`, the build seat's tool on my builds) reproduces `ROOT.md`:

  | Rules | `v11.1.1` | Cure |
  |---|---|---|
  | hover or press paint on a surface's `::before` | 32 | 0 |
  | pointer reads | 20 | 0 |
  | radial surface rules | 14 | 5 |
  | rules on the opt-in | 12 | 12 |

- **My wider read** (`hover-wide-*.json`) finds no other pointer-driven paint.
  - On the cure, the only rule that reads `--mouse-*` or `--specular-*` is `.glass-specular-track::before`, and no `:hover` rule declares a radial gradient.
  - The only hover or press rules that reach a `::before` are:
    - the opt-in's two;
    - the state light's two, each `opacity: 0`;
    - the Dialog close mark's, which is not a glass host.
  - In `src`, no component carries the opt-in class or the directive, on the cure or on the patched release head.
- **B1's cure: a glass Button that holds a state keeps its rest light** (`crit3-*.json`, `fade` and `heldRestDiff`). Cells: the three held Buttons and the menu trigger, four grounds, both engines.
  - **At rest, held:** 0.12 in dark and 0.16 in light, on both trees. Base against cure, 0 device pixels differ on every Button and ground.
  - **Hovered and pressed:** 0 on the cure, with 0.12 or 0.16 back after. On `v11.1.1` the held value stays throughout.
  - **The state turned on and off through Vue, pointer away:**

    | Engine | Tree | Frames | 60 Hz frames | Largest share in one 60 Hz frame |
    |---|---|---|---|---|
    | Chromium | cure | 19 to 21 | 10 | 0.212 to 0.219 |
    | WebKit | cure | 11 | 10 to 11 | 0.207 to 0.221 |
    | Chromium | `v11.1.1` | 26 to 30 | 14 to 15 | at most 0.151 |
    | WebKit | `v11.1.1` | 15 to 16 | 14 to 15 | at most 0.158 |

    No frame reads above the held value.
  - **The menu trigger, opened by Enter and closed by Escape:** reka writes `aria-expanded`. The light reads 0.12 or 0.16 open and 0 closed on both trees.
    - On the cure the opening runs 10 to 11 60 Hz frames at most 0.224 a frame, and the closing at most 0.231.
    - `ROOT.md`'s WebKit cell for the opening reads 8 to 9 frames and up to 0.288. My reading is cleaner, and both are within the ruling.
  - **Touch:** the held Button tapped, with `:hover` still matching and `(hover: hover)` false, reads 0.12 or 0.16 0.9 s later, on both trees and in both engines.
- **The state list on a glass Button is `v11.1.1`'s, less `[data-dragging]`** (`inject`: copies of the page's own markup, four grounds, both engines).
  - Same value on both trees:
    - `aria-current="page"`;
    - `data-state="on"` (keyframes' Reveal toggle);
    - a loading Button with `aria-pressed`;
    - a glass Button armed by name with `aria-pressed`, which the opt-in's own rules light.
  - 0 on both trees: a disabled held Button, and `data-state="open"` without `aria-expanded`.
  - No `::before` on either tree: a quiet Button with `aria-pressed`, and a glass chip with `aria-pressed` (Home Assistant's chips use the same class list).
  - Unlit on both trees: a bare `.glass-card` with `aria-selected`. It has an unlit box on `v11.1.1` and no `::before` on the cure.
- **No rest light is lost under forced colours** (`forced-chromium.json`).
  - Forced colours computes the light's image to `none` on both trees, so on `v11.1.1` it painted nothing there either.
  - The cure's drop of the Button's `::before` changes no pixel. A held Button differs from an idle one by the same number of device pixels on both trees, in light and dark (1,183 to 4,137).
- **B2's cure: under reduced motion a press steps past the hover** (`press`). Held minus hovered on the face mean, for the primary, destructive, icon and secondary Buttons:

  | Ground | v11.1.1, Chromium | Cure, Chromium | v11.1.1, WebKit | Cure, WebKit |
  |---|---|---|---|---|
  | dark busy | −0.26, −1.13, −1.07, −1.22 | +5.27, +5.17, +5.18, +5.15 | −0.14, −0.71, −0.99, −1.04 | +5.54, +4.91, +5.27, +5.23 |
  | dark plain | +0.06, +0.03, −0.02, −0.01 | +5.89, +5.97, +5.34, +5.30 | +0.23, +0.85, −0.08, −0.07 | +5.77, +5.95, +5.29, +5.30 |
  | light busy | −2.60, −1.86, −2.63, −3.06 | −2.52, −2.49, −2.48, −2.86 | −2.64, −1.92, −2.82, −2.94 | −2.27, −2.95, −2.67, −2.75 |
  | light plain | −7.70, −6.02, −7.92, −7.90 | −7.75, −6.76, −7.52, −7.55 | −7.99, −5.99, −7.98, −7.98 | −7.84, −6.75, −7.57, −7.58 |

  - The plain grounds match `ROOT.md` to 0.01. The busy grounds differ by up to 0.8 levels, because the pointer and the stripes fall differently, and the sign never changes.
  - In light a held Button reads darker than a hovered one, and in dark it lifts past it, in both engines.
  - The rule reads the same way from source. The dark press arm and the dark hover arm both weigh (0,5,0), and the press arm comes later in the file.
- **A held Button's hover keeps the ruling's sign.**
  - The face mean leaves out the label or glyph box, and that box holds the whole state disc. So on the face a held Button's hover reads the same as an idle one's, and the light's fade cannot show there.
  - On the whole face (`stepWhole`), hover minus rest on the cure:

    | Ground | Chromium, idle | Chromium, held | WebKit, idle | WebKit, held |
    |---|---|---|---|---|
    | dark busy | +12.41 to +13.10 | +11.52 to +11.90 | +12.55 to +13.33 | +11.56 to +12.07 |
    | dark plain | +13.45 to +14.81 | +12.54 to +13.48 | +13.70 to +14.90 | +12.66 to +13.56 |
    | light busy | −9.53 to −8.95 | −10.48 to −10.03 | −9.49 to −8.65 | −10.41 to −9.55 |
    | light plain | −26.55 to −25.73 | −26.93 to −26.03 | −26.57 to −25.76 | −26.95 to −25.99 |

  - In dark, the fade of the held light takes 0.9 to 1.3 levels off the plate's lift. In light, it adds to the step.
  - On `v11.1.1` the same Buttons read +0.18 to +1.25 idle (the moving light under the pointer) and 0.00 held.
- **The motion gate, as ruled** (`witness-*.json`, read by `gate.py`).
  - **On the cure:** in both engines, in dark plain and light busy, every leg spans at least 11 frames at 60 Hz. No 60 Hz frame carries more than 0.242 of its change. The legs are:
    - the icon and primary Buttons' fill;
    - the reference seat;
    - the selected seat's state light;
    - the Slider fill;
    - the spectrum thumb's ring;
    - the Select trigger's image;
    - the toggle tile's image.
  - **On `v11.1.1`:** in both engines, the Slider fill, the thumb's ring, the Select trigger's image and the toggle tile cut. The Select fill, on its 0.12 s clock, carries 0.342 in one 60 Hz frame in Chromium and 0.335 in WebKit.
  - **The held Buttons** (`crit3`): the light's fade and the plate's colour, on hover in and out, span at least 8 60 Hz frames. No frame carries more than 0.268 in Chromium or 0.270 in WebKit.
- **The state light at rest, hovered and pressed** (`witness`, `state`). In both engines, on both grounds read:
  - The selected seat and the selected Card read 0.12 or 0.16 at rest, 0 hovered, 0 pressed, and the rest value again after.
  - A plain seat and the icon Button keep an unlit box in every state. The on Switch has no `::before` on either tree.
  - On `v11.1.1` the selected seat and Card stay lit throughout. The plain seat and the icon Button light to about 0.11 under hover there.
- **The seats' state changes** (round 2's `state.mjs`, `state-*.json`).
  - **Chromium:**
    - On the cure, selecting and deselecting a seat fades over 22 to 23 frames, at most 0.226 a 60 Hz frame. The plain Card's gaining `aria-selected` fades over 23 frames, where on `v11.1.1` it cuts.
    - A seat selected under the pointer stays at 0, as the hover arm sets.
    - A selected seat mounted by Vue is lit from its first frame. The selected seat tapped keeps its light.
    - The paused-start capture reads 0 on both trees.
  - **WebKit:**
    - On the cure, selecting and deselecting a seat fades over 12 to 13 frames, at most 0.213 a 60 Hz frame. The plain Card's gaining `aria-selected` fades over 12 to 13 frames, at most 0.214, where on `v11.1.1` it cuts.
    - The seat under the pointer, the mount, the tap and the paused start read as in Chromium.
- **The page at rest, base against cure** (`restdiff-*.json`, any channel over 2 levels).
  - **Chromium:**
    - Round 2's page: 0 pixels differ on all four grounds.
    - Round 3's page: 8,372 to 9,212 pixels differ on dark busy, dark plain and light busy, every one inside the bare `.glass-floating` plate holding `[data-dragging]`, and 0 on light plain.
    - This is the dragged surface's light the ruling drops, as `ROOT.md` reads.
  - **WebKit:**
    - Round 2's page: 0 pixels differ on all four grounds.
    - Round 3's page: 8,424 to 8,956 pixels differ on the same three grounds, all inside the dragged plate, and 0 on light plain.
- **Cards and panes.** On `v11.1.1` in dark plain, the hovered top band moves:

  | Surface | Chromium | WebKit |
  |---|---|---|
  | the Card | +1.87% | +1.82% |
  | atlas's story card | +1.84% | +1.86% |
  | Home Assistant's plate | +1.05% | +1.09% |
  | the bare pane | +6.94% | +7.05% |

  34,456 to 39,104 central pixels change. On the cure, in dark plain and light busy in both engines, the band moves 0% and 0 pixels change.
- **The hover sign and the seat line** (the same witness runs). Hover minus rest:

  | Engine and ground | Icon | Primary | Seat |
  |---|---|---|---|
  | Chromium, dark plain | +15.69 | +15.08 | +17.00 |
  | Chromium, light busy | −9.34 | −9.59 | −12.31 |
  | WebKit, dark plain | +15.77 | +15.20 | +17.21 |
  | WebKit, light busy | −9.55 | −8.94 | −9.93 |

  `ROOT.md`'s table reads the same, including the narrowest cell: Chromium's icon Button in light busy sits 2.97 off the seat. Round 2's open question N1 stands as `ROOT.md` restates it.
- **Unit tests and types.**
  - **The build seat's list** (`vitest-pair.sh`, 61 files, 742 tests, `--maxWorkers=2`): 701 pass, 28 fail and 13 skip on each tree. No test changes status between the trees. The 28 failures are in the same 7 files `ROOT.md` names, and each needs `dist/`, `docs/` or a history these trees lack.
  - **Three more files** read names this patch touches: `sheet-reach`, `drive-tokens` and `public-surface` (`logs/vitest3-*.log`).
    - I added `docs/design/tunable-anim.md` from `v11.1.1` for the run and removed it after, since `drive-tokens` reads it.
    - Both trees give 112 passing and 7 failing tests, the same tests either way. All 7 failing tests are in `public-surface` and need a built `dist/`.
    - `.published-roster` names no specular chunk or token.
  - **Types:** `vue-tsc` on `tsconfig.src.json` is clean on the cure tree (`logs/typecheck-cure.log`).
- **Consumers, each from its origin/master.**
  - **Selectors and properties.**
    - No consumer's source puts `.control-surface` on its own element.
    - No consumer stylesheet paints a `::before` on a glass Button, a rung or a dock control. value.js's `shell.css:748` paints one on a wrapper, as round 1 found.
    - No consumer sets `--control-surface-bg` or `--control-surface-fill`, so the new `<color>` registration cannot invalidate a site's value.
  - **Stateful Buttons.** Every one I found beyond those `SITES.md` names is quiet or text, so none of them lights:
    - keyframes' `ChannelOptions`, `PlaybackRibbon`, `SpringHeatmap` and `KeyframeTimeline`;
    - value.js's `UserSortMenu` and `SearchFilterBar`;
    - fourier's gallery like buttons, `PaperTocDrawer`, `PaperTocTree` and its admin menus.

    `SITES.md`'s list of glass Buttons that hold a state is complete for atlas, value.js, keyframes and fourier.
  - **Home Assistant** puts `.dark` on an inner `glass-root` in each shadow root (`frontend/src/core/define.ts:107`), so the dark hover and press arms reach its Buttons.

### Blocking

- **B1. The CHANGELOG lines leave out what `RULING.md` item 4 orders listed as deprecated.**
  - Item 4: "`.glass-capsule-hover` outside a dock and the unread `--glass-btn-press-t` write are left as they are until 12.0.0 and listed as deprecated."
  - `ROOT.md`'s "Public names" calls both no-ops, but its "For the CHANGELOG" list, the text the release seat takes, does not carry them. A consumer reading 11.1.2's notes learns that `--glass-specular-capsule-hover` is gone. It does not learn that the class it puts on chips and toggles now does nothing outside a dock, or that the press write has no reader.
  - **Cure** (record only): add one line to that list. For example: "`.glass-capsule-hover` outside a dock and the Button's `--glass-btn-press-t` write no longer do anything, and are deprecated until 12.0.0."
  - Item 5's "two deleted tokens" dates from the prototype, which also deleted `--dock-control-specular-size`. That token is kept now, as `ROOT.md` says, so the one removal line stands.

### Not blocking

- **N1. This patch and dock-frames' 11.1.2 patch do not apply over each other** (`logs/train-apply.log`, full archives of the release head).
  - Each applies alone. In either order, the second fails at `button/styles.css` (around `:102`) and `slider/styles.css` (around `:309`).
  - dock-frames moves the Button's `scale` leg onto `--transition-liquid-spatial-duration`, and the Slider fill's `--glass-veil-rung` leg onto `calc(0.21s * var(--motion-tempo))`. Those lines sit beside this patch's hunks there.
  - dock-frames scales fixed lengths by `--motion-tempo`. This patch's new legs read `--duration-fast` and `--engage-control-engage-release` directly: the thumb's ring, the fill strength, the state light's opacity and the control surface's fill. Whichever lands second should put them on one rule.
  - The merge is mechanical, but the release seat should know before it lands the second.
- **N2. Three comments the patch leaves wrong:**
  - `composables/motion/spring/useLiquidPress.ts:66-67` says the Button passes `--glass-btn-press-t`, "the drive the gleam already reads". Only an armed surface reads it now.
  - `styles/tokens/glass-fx.css:153-156` calls `--glass-specular-size` the moving gleam's radius. It now sizes the still state light too.
  - `tabs/styles/drag.css:11` still credits the drag class with a catch-light lift, against its own block at `:32`. That line is older than this patch, but this patch rewrote the block below it.
- **N3. atlas's on toggles answer hover only by their light fading.**
  - Pin and focus wear atlas's `--on` fill as an unlayered `background` (`ReadoutDrill.vue:174-185`), which glass's layered hover cannot reach.
  - On a copy of the held secondary Button with that fill (`forced-chromium.json`, `atlasOn`), hover changes the face by +0.02 levels in light and −0.89 in dark on the cure. In both cases the change is the light fading, so the plate never steps, and in dark it dims a little. On `v11.1.1` the light stayed and followed the pointer.
  - `SITES.md` says the toggles take atlas's fill, not what that does to their hover. If atlas moves its on fill to `--glass-capsule-fill`, glass's hover and press ride on it. atlas should hear this with the adoption.
- **N4. Two slips in `SITES.md`:**
  - Home Assistant's list says no glass Button sits under a reka trigger. One does (`cards/glass-automatic/devices.ts:78`, a `CollapsibleTrigger`), but it is quiet, so it does not light.
  - The witness pages are cited to `harness/r3/`, whose records the wipe took. My records stand in for the cells above.
- **N5. Home Assistant's hover witness** (`tests/frontend/e2e/witness/r13_u6_hover.witness.ts:5`) says glass's `.glass-capsule-hover:hover` raises the capsule's light. The chips carry no light on either tree, so the comment is wrong on both. The witness records and does not gate.

### What I ran and what I did not

- **Ran,** each under `~/.claude/guard/guarded`:
  - the two builds;
  - the static reads and the three extra unit files, with `--light`;
  - the unit pair;
  - `vue-tsc`, with `--light`;
  - in Chromium: `crit3.mjs` on four grounds; `witness.mjs` on the cure in dark plain and light busy, and on the base in dark plain; `state.mjs` and both `restdiff` pages on four grounds; `forced.mjs`;
  - in WebKit, the same except `forced.mjs`. The `crit3` and witness run held the lock from 17:10 to 17:19 after a 51-minute wait. The `state.mjs` and `restdiff` run held it from 18:47 to 18:49 after a 79-minute wait. Neither was refused or stopped.
- **Stopped:** my first WebKit run, at about 16:02, before it ran (above).
- **Not run:**
  - real Safari, iOS, and WebKit builds other than 2311 (Q-11 stands);
  - 1x;
  - the library build and its `dist` gates;
  - the shift gate. Round 3 adds no box, and the build seat's round-3 shift records, read before the wipe, show the same 5 press shifts on both trees and nothing on hover or focus;
  - round 2's `gate3.mjs` dock-plate layout. The hover step is unchanged since round 2's critic read it, and my witness runs reproduce the page-ground cells;
  - consumers' own builds.
- **My trees.** These are still on disk, though every reading is taken:
  - `trees/critic-r3-base` (30 MB) and `trees/critic-r3-cure` (30 MB), each with its `dist-demo`;
  - `trees/critic-r3-apply` (236 MB), the apply-check archives.

  The permission system refused my `rm -rf` on them three times, so I neither deleted them nor logged them in `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are for whoever can remove them. A `v11.1.1` archive with the colour-mix cure, plus `cure.patch` and `harness/build-tree.sh`, rebuilds either tree. I did not touch `trees/critic-r1` or `trees/critic-r1-*.txt`.
- **The register lint** passes on this section and on `record/critic-r3/tools/`. Its one hit in `record/critic-r3/recovered/` is the context line from `v11.1.1`'s own `alert/index.ts` that `ROOT.md` names.

## Round 4

Critic seat, 2026-11-29. Model `claude-opus-5-5`. I did not write the patch.

**Verdict: holds after fixes.** Round 3's blocking item is cured in the record. Round 4's three comment edits change no built byte: my own build of the cure matches round 3's file for file, so round 3's readings in both engines still hold. I read the held-Button and reduced-motion cells again in WebKit on my own trees, and they hold. One fault blocks, and the patch is what introduces it. The state light's box now carries its opacity transition on every rung at all times. So in Playwright WebKit, when a rung class arrives on an element already on screen, its `::before` starts at full opacity and fades out over 0.2 s. That paints the owner's smudge across a whole pane, at six to eight times the held light. Read from source, glass's own Configurator takes this path when it detaches. On `v11.1.1` the same change paints nothing.

### What I read, and on what

- **The record:**
  - `RULING.md`, `BRIEF.md`, `OWNER-READ.md`, `PROTOTYPE.md`, `ROOT.md`, `SITES.md`, and rounds 1 to 3 of this critique;
  - the colour-mix lane's `ROOT.md` and `cure.patch`;
  - `cure.patch` and `cure-release-11.1.2.patch` in full, and `record/r4/round4-delta.diff`.
- **My trees** (`trees/critic-r4-base`, `trees/critic-r4-cure`). Each is a fresh `git archive v11.1.1` without the top-level `docs/`, its own git root, with `node_modules` linked to the main checkout. Both carry the colour-mix cure, and the cure tree also carries `cure.patch`. `trees/critic-r4-try` is the cure tree with two trial changes, each named below.
- **My page and probes** (`record/critic-r4/tools/`):
  - `app/` holds round 3's `Page.vue` and `Page3.vue` unchanged, plus `Page4.vue` (`?sp=4`). Page4 holds hosts whose `::before` box is made on an element already on screen: shown by `v-show`, given a rung class, or made glass by an emphasis change.
  - `build-tree.sh` is the build seat's, pointed at that `app/`.
  - `crit4.mjs` holds my cells, and `run4.sh` and `run-try.sh` run them with the build seat's `harness/r3/btnstate.mjs` unchanged.
  - `apply-check.sh` runs the apply checks, and `sum-try.py` prints the trial's cells. `serve2.mjs` and `seatlock.py` are round 3's critic's.
  - The records sit beside the tools in `record/critic-r4/`.
- **Engines:** Playwright's Chromium headless shell 149.0.7827.55 and Playwright WebKit 26.5 (build 2311), headless, at 2x.
  - Each run used one browser, with one context per cell, each closed in a `finally`.
  - Every WebKit run held `guarded --exclusive webkit`, and a seat lock kept my browser runs from overlapping.

### Claims that hold

- **Round 4's built page is round 3's.**
  - I built `v11.1.1` with the colour-mix cure and `cure.patch`, using round 3's pages. The `dist-demo` has 427 files, and each has the same SHA-256 as the critic's round-3 cure build and the build seat's round-4 build (`logs/dist-cure-r3pages.sha`, `logs/dist-critic-r3-cure.sha`).
  - My base build matches the critic's round-3 base build the same way (`logs/dist-base-r3pages.sha`).
  - So every round-3 reading in both engines, the build seat's and the critic's, is a reading of this patch.
- **Apply** (`logs/apply-check.log`; fresh archives of `src`, `tests`, `scripts` and `tests-visual`, the four top directories the patches touch).
  - **On `v11.1.1`:** the patch applies alone, and with the colour-mix cure in either order. The two orders give the same files, and the two patches share no file.
  - **On `release/11.1.2`'s head** (`980ecba68`, a clean work tree):
    - `cure.patch` fails at `DockTrigger.vue:7`, and the release patch applies.
    - The head carries the colour-mix cure: that patch reverses on the head, before and after the release patch.
    - The two patches add and remove the same lines.
  - **Beside dock-frames' 11.1.2 patch** (the 16:08 file):
    - In either order, the second patch fails at `button/styles.css` and `slider/styles.css`. The lines that meet are dock-frames' `scale` leg, and its rung leg with the comment line above it, each beside a hunk of this patch.
    - No line is changed by both patches. The shared files are the four `ROOT.md` names.
- **Round 4's record matches the source.**
  - `glass-capsule.css:113-117` on `v11.1.1` is the hover re-point; on the cure, `:121-122` is the dock's content-box clip.
  - In the built CSS, that clip is the only rule naming `.glass-capsule-hover` on the cure. `v11.1.1` has two more: the hover re-point and the class's `transition`.
  - `--glass-btn-press-t` is read only at `material.css:228` and `:291`, both on the armed class, and written at `Button.vue:112`.
  - No release commit since `v11.1.1` and no dock-frames hunk touches the three files whose comments round 4 changed.
- **The static read** (`static-{base,cure}.json`, the build seat's tool on my builds) reproduces `ROOT.md`:

  | Rules | `v11.1.1` | Cure |
  |---|---|---|
  | hover or press paint on a surface's `::before` | 32 | 0 |
  | pointer reads | 20 | 0 |
  | radial surface rules | 14 | 5 |
  | rules on the opt-in | 12 | 12 |

  - The wider read (`hover-wide-cure.json`) finds 11 hover or press rules that reach a `::before`:
    - the opt-in's two;
    - the state light's two, each `opacity: 0`;
    - the Dialog close mark's seven.
  - Only `.glass-specular-track:before` reads `--mouse-*` or `--specular-*`.
- **The held Buttons and the reduced-motion press, read again in WebKit on my trees** (`btn-webkit.json`, `btnstate.mjs` unchanged, dark plain and light busy).
  - **The light:**
    - A held Button reads 0.12 or 0.16 at rest on both trees. On the cure it reads 0 hovered and 0 pressed, and the held value again after. On `v11.1.1` it holds the value throughout.
    - At rest, 0 pixels differ between base and cure on the three held Buttons.
  - **The fades:**
    - The state turning on or off fades over 10 to 11 frames at 60 Hz, with at most 0.221 of the change in one frame. On `v11.1.1` it runs 14 to 15 frames, at most 0.150.
    - The menu trigger opened by Enter runs 9 frames, at most 0.254 a frame; closed by Escape, at most 0.230.
  - **Touch:** a tapped held Button keeps 0.12 or 0.16.
  - **Under reduced motion,** held minus hovered:
    - On the cure: +5.29 to +5.95 levels in dark plain, and −2.68 to −3.26 in light busy.
    - On `v11.1.1`: −0.08 to +0.85, and −2.02 to −3.58.
- **A host shown by `v-show` never flashes** (`crit4-*.json`, `create`, `show`). This holds in both engines, on both trees, in both schemes, for these hosts:
  - a bare `.glass-resting` pane;
  - a Card;
  - a plain glass Button and a held one;
  - a selected seat and a plain seat in a dock that `v-show` reveals.

  Each reads its settled value from the first frame, and no transition starts on its `::before`.
- **Chromium never flashes.** In my creation cells no `::before` transition starts on either tree (`crit4-chromium-create.json`).
- **Unit tests and types** (each file run alone with `--light`, since a disk-low flag held the heavy slots): on the cure tree, `color-mix-endpoints` passes 3 of 3, `Button` 25 of 25, `glass-subtlety` 36 of 36 and `material-css-syntax` 2 of 2. `vue-tsc` on `tsconfig.src.json` is clean.
- **Consumers, each from its origin/master** (atlas's live line at its `HEAD`; Home Assistant at `hassos/master`).
  - **Heads read:** `sci-report` `bbcbd503`, `lv-atlas` `0adfdff`, Home Assistant `e98bc82f8`, value.js `b447e4304`, keyframes `67654b86`, fourier `8fa4188`, daraksha `b32d598` and gaggle `648b2b0`. value.js, keyframes and daraksha each merged a large branch at 19:10, after round 4 read them (N2).
  - **Glass Buttons that hold a state:** my scan of each line's `<Button>` tags finds the same set `SITES.md` names, and nothing new.
  - **Tokens and selectors:**
    - No consumer source (bundled copies of glass left out) sets `--foreground` to a mix, which would make the new dark rules two-mixed.
    - None sets `--glass-specular-capsule-hover`, `--liquid-fill-strength`, `--control-surface-bg`, `--control-surface-fill`, `--glass-capsule-rest`, `--button-hover-veil` or `--glass-capsule-fill`.
    - None binds a Button's emphasis to a condition, or puts a rung class behind a condition.
- **Writing.** `ROOT.md` and `SITES.md` pass the register lint. The lint's one hit in `cure.patch` is the context line from `v11.1.1`'s `alert/index.ts`.

### Blocking

**B1. A rung class that arrives on an element already on screen lights the full disc in WebKit.** (`crit4-webkit.json`, `create`, `c4-class-pane`)

- **Cause.**
  - The patch gives the shared `::before` box of every rung `transition: opacity var(--duration-fast)` at all times (`material.css`, the box's rule). Round 2 did this to cure round 1's B1.
  - Playwright WebKit 2311 starts a transition on a newly made `::before` from opacity 1, its initial value. Round 1 found this.
  - On `v11.1.1` a rung's box carried a transition only under `:hover` and `:active`. A rung class that arrived with the pointer away made a box at opacity 0, with nothing to tween.
- **Reading.** A `div` on screen gains `glass-resting` through Vue, with the pointer away, on the plain ground.
  - **Cure, WebKit:** one transition starts on its `::before`, opacity 1 to 0 over 200 ms. The frames read 0.9999, 0.986, 0.923, 0.829, 0.633 and so on.
    - Paused at its start in dark, the brightest pixel stands 113.3 levels over the settled pane, and 25,471 device pixels stand over 8 levels. The pane is 240 by 160.
    - In light plain the same transition runs, and no pixel shows it.
  - **`v11.1.1`, WebKit:** no transition starts, and the box reads 0 on every frame.
  - **Chromium:** no transition on either tree.
- **Who meets it.**
  - **Configurator.** When `layout` turns `detached`, its presets, stage and aside regions each gain `glass-floating` on the same elements (`Configurator.vue:210-214`, `:395`, `:445`, `:457`). Glass's own demo story flips it from a Switch (`demo/stories/containers/configurator.vue:56`, `:127`). In WebKit in dark, each region would light a disc 36% of its size at full opacity and fade it out.
  - **MusicStaff and EasingPicker,** whenever a site changes their prop at runtime: `material="folio"` (`MusicStaff.vue:172`) and `surface="card"` (`EasingPicker.vue:429`).
  - **No consumer,** at the heads above, puts a rung class behind a condition.
- **The same fault on `v11.1.1`, kept.**
  - A glass Button whose emphasis turns glass (quiet to secondary) makes its box there too (`c4-emph-*`). It starts at 1 and fades to 0, or to 0.12 or 0.16 when held: over 300 ms on `v11.1.1` and over 200 ms on the cure.
  - At its start the box stands 107 levels over the settled Button in dark and 116 in light.
  - No consumer flips a Button's emphasis today. The fault is older than this patch, and the same cure reaches it.
- **The law it breaks:** the owner asked for the light gone from every surface. Here a pane that nobody pointed at lights at full strength, at the moment its frame arrives.
- **What does not cure it:** a starting style, `@starting-style { … ::before { opacity: 0 } }`, on the box's own selector list (trial 1, `crit4-webkit-try.json`). WebKit still starts the transition at 1, on the pane and on both Buttons, in both schemes.
- **Trial 2, the cure direction** (`record/critic-r4/trial2-on-cure.diff`, 5 hunks in `material.css`). The box tweens the registered `--specular-intensity` (`<number>`, initial 0, `tokens/property-regs.css:55`) in place of `opacity`, and reads `opacity: var(--specular-intensity)`. The state rule, the hover and press arms and the disabled arm write `--specular-intensity` in place of `opacity`. The armed class already drives its light this way. A box made on a live host would then start at the property's initial 0.
  - **Chromium** (`crit4-chromium-try2.json`, `btn-chromium-try2.json`): nothing changes. No cell flashes. In dark plain the held Buttons read 0.12 at rest, 0 hovered and pressed, and 0.12 after. They fade in over 10 frames at 60 Hz (at most 0.223 a frame) and out over 10 (at most 0.214). The menu opens over 9 frames (at most 0.221). The tapped Button keeps 0.12, and 0 pixels differ at rest from the cure.
  - **WebKit** (`crit4-webkit-try2.json`, `btn-webkit-try2.json`): it cures the fault.
    - The pane and the Button made glass start no transition, and read 0 on every frame, in both schemes.
    - The held Button made glass fades in from 0 to 0.12 or 0.16 over 200 ms, and no frame reads above that.
    - In dark plain the held Buttons read 0.12 at rest, 0 hovered and pressed, and 0.12 after. They fade in over 10 frames at 60 Hz (at most 0.221 a frame) and out over 10 (at most 0.224). The menu opens over 9 frames (at most 0.242). The tapped Button keeps 0.12, and 0 pixels differ at rest from the cure.
    - Every `v-show` cell reads as it does on the cure.
  - **One change before it lands.** The trial reuses `--specular-intensity`, so the box reads `var(--specular-*)`, and the hover and press arms write it. The static gate the brief names flags both. A property of the state light's own (`<number>`, initial 0, `inherits: false`) keeps that gate clean and does the same work.
  - **What it owes** is round 3's state cells, read again in both engines: the seats' select, deselect, mount and tap cells, and the per-frame fades on hover in and out.
- **Witness.** In WebKit, in both schemes:
  - `c4-class-pane` and `c4-emph-*` read no frame above their settled value;
  - the state cells keep their fades: the held Buttons, the menu, touch, a seat selected and deselected, and a seat mounted by Vue.

### Not blocking

- **N1. On a touch screen under reduced motion, the two schemes press by very different amounts** (`crit4-*.json`, `coarse`: `hasTouch`, `(hover: hover)` false, the mouse held for 0.7 s).
  - **Light:** with no hover, `--button-hover-veil` falls back to 0, so a press is one veil step over rest, as on `v11.1.1`. Held minus rest is −1.8 to −8.0 levels, the same on both trees in both engines.
  - **Dark:** the press arm's 11% is absolute, so a press carries the hover's 8% as well. Held minus rest is +18.7 to +22.4 levels in both engines. On `v11.1.1` it was −1.2 to +0.9.
  - So one tap moves a glass Button 19 to 22 levels in dark and 2 to 8 in light, in one step. The dock seat's press (hover 8%, press 11%) is absolute in the same way. `ROOT.md`'s line "With no hover (a coarse pointer) it reads rest + one step" is true of light only.
  - The brief asked for held minus hovered, which holds. This should be named in `ROOT.md`, and the release seat should choose whether light carries the hover step too.
- **N2. `SITES.md`'s heads for value.js, keyframes and daraksha are a merge behind.** All three merged at 19:10, after round 4's read.
  - At the new heads nothing this patch touches changed, except in daraksha. Its new phrase-tray dock also sets `--dock-control-specular-size: 0%` (`src/scripture/PhraseTray.vue:387`), and `HeadDock.vue`'s line is now `:188`.
  - So a selected seat in that tray paints no state light, as daraksha chose.
- **N3. One comment the patch leaves wrong.** `Configurator.vue:426-427` still calls `.glass-capsule-hover` "the shared specular-lift + press-snap". The patch corrected the same phrase in `SelectTrigger.vue`, `ToggleGroupItem.vue` and `toggle-group/styles.css`.
- **N4. Round 2's open question 1 stands** as `ROOT.md` restates it. The 3-level line holds by 0.03 on the build seat's layout, and fails on round 2's critic's taller page for the destructive primary in WebKit light busy. The release train's Q-3 says it blocks nothing.
- **N5. The run that waited.** My first WebKit run, at 19:36, was refused by the guard: the disk-low flag had been set at 19:35:37, at 35 GB free (`logs/webkit-run.log`, exit 75). I deleted my apply archives and waited for the flag to clear at 19:55, then ran it once (`logs/webkit-run2.log`). I did not retry in a loop.

### What I ran and what I did not

- **Ran,** each under `~/.claude/guard/guarded`:
  - six builds: base and cure with round 3's pages, the same two with mine, and the trial tree once for each trial;
  - the static reads, the apply checks, four unit files singly and `vue-tsc`, each with `--light`;
  - **Chromium:** `crit4.mjs` (creation cells and coarse press) on both trees, the creation cells again once the paused-shot read was corrected, and `run-try.sh` on the trial;
  - **WebKit:**
    - `run4.sh`, which is `crit4.mjs` and then `btnstate.mjs` on dark plain and light busy. It held the lock from 19:55 to 20:00.
    - The starting-style trial, which waited for the lock and ran at 20:13.
    - `run-try.sh` on trial 2. It waited for the lock from 20:15, behind another seat's run, and ran from 20:39 to 20:41.
- **Refused:** the first WebKit run (N5).
- **Not run:**
  - the build seat's `witness.mjs`, `gate3.mjs` and `state.mjs`, and the shift gate. The cure's build is byte for byte round 3's, whose critic ran them in both engines;
  - the full unit list, the library build and its `dist` gates;
  - real Safari, iOS, WebKit builds other than 2311, and 1x;
  - consumers' own builds.
- **My trees.** `trees/critic-r4-base`, `trees/critic-r4-cure`, `trees/critic-r4-try` and the apply archives (`trees/critic-r4-apply`) are deleted now that their readings are taken. Each deletion is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Trial 2's change is kept as `record/critic-r4/trial2-on-cure.diff`. I did not touch `trees/critic-r1`, `trees/critic-r1-*.txt` or round 3's critic's trees.
- **The register lint** passes on this section and on `record/critic-r4/tools/`.
