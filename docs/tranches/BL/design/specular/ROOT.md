# The specular row for 11.1.2: the build

Build seat, round 2, 2026-11-29. Model `claude-opus-5-5`. This round cures the round-1 critique's three blocking items (`critique.md`, B1 to B3) and two of its other items (N1, N3), and corrects one claim (N4). What round 1 built and still holds is kept, and summarised under "What the patch does".

- **Base:** the tag `v11.1.1` (commit `82d8691c8`).
- **Cure:** `cure.patch`, 25 files, 367 lines added and 431 removed. Of those, 332 added and 370 removed are CSS.
- **Trees.** Each is a `git archive` of `v11.1.1` without `docs/`, its own git root, with `node_modules` linked to the main checkout.
  - `trees/r2-base`: `v11.1.1` with the colour-mix cure (`design/colormix-crash/cure.patch`).
  - `trees/r2-work`: the same with this patch.

  The base carries the colour-mix cure because Playwright WebKit build 2311 aborts the page on a Select or toggle-tile hover without it (that lane's finding), and because 11.1.2 ships both. In Chromium the colour-mix cure moves one token by a ΔE OK of 8.0e-5, so the base reads as `v11.1.1` in every reading below. The critic's round 1 used the same pair.
- **Harness:**
  - `harness/`: round 1's `witness.mjs`, `static-read.mjs`, `build-tree.sh` and the page `app/Page.vue`. The page now changes its selection and mounts a selected seat through Vue (`window.__spSelect`, `window.__spMount`), so the state-light cells go through the same render path a site's selection does.
  - `harness/r2/`: `run.mjs` (serves both trees and runs each probe in turn), `state.mjs` (the B1 and B2 cells), `gate3.mjs` (the 3-level gate on two layouts, and the light sweep), `restdiff.mjs` (the page at rest, base against cure), `vitest-pair.sh`, and `summarize.py`, which prints every table below from the records.
- **Records:** `record/r2/`. Round 1's `record/` and the critic's `record/critic-r1/` are kept as they were.

## Applying it

On plain archives of `v11.1.1` (`src` and `tests`), each its own git root:

- `git apply --check` and `git apply` pass for this patch alone.
- This patch then the colour-mix cure passes, and the colour-mix cure then this patch passes.
- The two results are byte-identical, and the two patches touch no file in common.
- Every file this patch touches is byte-identical between the applied archive and `trees/r2-work`.
- The colour-mix gate (`tests/styles/color-mix-endpoints.test.ts`) is in the unit run below, on the tree that carries both patches.

## What changed in round 2

### B1: a selection change fades both ways

**Cause.** Round 1 gave a rung or dock control a `::before` only while it held a state, so the pseudo-element was created when a seat was selected and destroyed when it was deselected. A box that has just been created has no opacity to tween from, and one that has been destroyed has nothing to fade. Deselect cut in both engines; select cut in Chromium; in WebKit 2311 a new pseudo-element started its transition from opacity 1.

**Cure** (`styles/glass/material.css`). The `::before` box is on every rung and dock control at all times: the five rungs, the icon seat, the tab and the select and dropdown triggers. It is the same still, centred disc at `opacity: 0`, carrying the opacity transition (`--duration-fast` on `--ease-standard`, the dock fill's clock). A held state sets only the opacity, to `--glass-specular-intensity-active`, so a selection change is an opacity change on a box that exists before and after it. This is also the box `v11.1.1` had on these hosts, so nothing at rest differs from `v11.1.1`.

### B2: the hover arm is fenced

**Cause.** The arm that takes the state light to 0 under the pointer was `:is(:hover, :active)` with no media fence, and on touch `:hover` sticks to the last element tapped. A tapped selected seat lost its light until the next tap elsewhere.

**Cure.** The `:hover` arm is inside `@media (hover: hover)`; the `:active` arm stays outside it, as the Button's press does. After a tap, the seat holds 0.12 or 0.16.

### B3 (a): the light Button's step

**Cause.** The light hover steps the plate's veil by the seat's tint (`--glass-veil-resting`, 0.14 of veil ink). But the capsule's fill is the veil mixed with a 16% warm floor (`glass-capsule.css`), so only 84% of that tint reaches the fill. On the same ground as the seat, the Button's step was about 0.85 of the seat's: −22.7 and −22.4 against −26.7 on the dock's plate in light plain.

**What the sweep shows** (`record/r2/sweep-{chromium,webkit}.json`; candidate rules injected over the built cure, light grounds, both layouts):

- The full correction, the tint over the veil's share (×1/0.84), makes the Button's step the seat's on a shared ground: within 1.6 levels on the dock's plate in both engines. On the page's own ground in light plain it then overshoots by 3.9 to 4.3 levels, because there the Button stands on the bare page, which is brighter than the dock's plate the seat stands on.
- Round 1's step (×1) falls short by 3.9 to 4.3 on the dock's plate.
- One factor holds the line on both layouts in both engines: ×1.10. ×1.14 fails WebKit's primary in light plain on the page ground (−3.6).

**Cure** (`components/button/styles.css`). The light hover rung is `calc(var(--glass-veil-rest) + var(--glass-veil-resting) * 1.1)`. The comment names why: the warm floor's share leaves the veil's tint short of the seat's, and the full share overshoots the seat over a bright page. The dark arm is unchanged. The rule also covers the secondary emphasis and a toned Button (a destructive one's tone takes 18% of the fill, not 16%); neither was read this round.

### B3 (b): the control clock, and the fifth

- **The 0.12 s legs now ride 180 ms.** The Select trigger's and toggle tile's fill rode `--duration-control` (0.12 s) and put 0.31 to 0.38 of their change into one 60 Hz frame.
  - The motion canon (`docs/precepts/motion-canon.md`, P0a, ratified 2026-11-23) gives a colour leg on the page's thread 167 ms or more, so it keeps five frames at 30 fps.
  - The control family's own law (`utilities/btn.css`) allows a control surface to be re-clocked "toward EITHER channel", attack or release, and its release channel is `--engage-control-engage-release`, 180 ms: the glass Button's clock.
  - So `.control-surface` transitions its fill and background colour on that token, and `transition-control` gives its `--control-surface-fill` leg the same; the utility's other four legs keep the 0.12 s beat. The critic suggested `--duration-fast` (0.2 s); the release channel is the control family's own clock, and the same token the Button already reads in every consumer.
  - These legs now carry 0.232 to 0.241 of their change in one 60 Hz frame in Chromium, and 0.221 to 0.261 in one WebKit frame.
- **The fifth at 60 Hz is not met, by any hover leg in the house.** On `--ease-standard` (`cubic-bezier(0.4, 0, 0.2, 1)`) the largest share of a change that one 16.7 ms frame can carry is fixed by the clock:

  | Clock | 120 ms | 150 ms | 180 ms | 200 ms | 240 ms | 300 ms |
  |---|---|---|---|---|---|---|
  | largest share in one 60 Hz frame | 0.355 | 0.291 | 0.245 | 0.222 | 0.187 | 0.150 |

  - Under a fifth needs 240 ms or more, over the 200 ms ceiling the canon sets for frequent feedback, or a different curve. The canon's effects legs ride `--ease-standard` or `--ease-out`, and `--ease-out` carries more (0.264 at 200 ms).
  - The reference dock seat (0.2 s) carries 0.213 to 0.222 of its change per 60 Hz frame in Chromium and 0.204 to 0.251 per WebKit frame, on `v11.1.1` as on the cure.
  - The canon's own check for a start and a stop is "No leg lands more than two fifths of its travel in one 60 Hz frame, and a leg is at least five frames long." Every leg in this patch meets it in both engines (below).
  - At the cadence the prototype read (Chromium's headless frames, about 8 ms) every leg is now under a fifth: 0.108 to 0.150. Round 1 had single frames of 0.205 to 0.232 there.

  This line needs the orchestrator's ruling: either "no frame over a fifth" is read as the canon reads a leg (two fifths per 60 Hz frame, five frames), which every leg meets, or it stands at 60 Hz, which is a clock or curve change for the seat, the Buttons, the state light and the Slider together, beyond this row. Nothing else in this patch waits on it.

### N1: the glass Button is positioned again

`.glass-specular-track` was the glass Button's only source of `position: relative`. `.button.glass-capsule { position: relative; }` (`button/styles.css`) restores it for the same Buttons, the glass-material ones, and leaves the quiet and text arms as `v11.1.1` had them (static). Both engines read `relative` on the icon and primary Buttons on the cure (see below).

### N3: comments the patch had left wrong

Rewritten where they named the moving light on a control or a rung, or a press drive no rule reads:

- `material.css`: the header (the `::before` now on every rung and dock control, still and centred), and the opt-in's press-coupling note (no library control writes `--glass-btn-press-t` into the opt-in now);
- `tabs/styles/drag.css`: the drag lift's paragraph on the catch-light it does not carry;
- `dock/styles/controls/icon-button.css`: the press drive's registration (the darken leg only);
- `composables/glass/vSpecular.ts`: the directive is an opt-in, and no library control or Button carries it;
- `SelectTrigger.vue`, `ToggleGroupItem.vue`, `toggle-group/styles.css`: `.glass-capsule-hover` names a hover-answering capsule; the hover itself is the control surface's fill step;
- `button/styles.css`: the merged transition list ties with `.tap-squish` only, since `.glass-capsule-hover` has no transition now.

### N4: the control surface's background colour

`.control-surface` paints its fill as its `background-color` only on a page that loads `control-surfaces.css` without the defined skin. Where `defined.css` loads, as in the demo bundle and every consumer that takes the default form skin, that skin keeps `background-color: transparent` and paints the fill as its plate layer. The comment says so now. The hover tweens either way: it moves only the registered fill.

## What the patch does (from round 1, unchanged)

- **The prototype's three commits on `v11.1.1`.** `bl/specular/proto` (`3795843de`) merged onto `v11.1.1` with one conflict, in `DockControl.vue`'s press comment (round 1's record has the resolution).
- **No pointer light on any surface.** `.glass-card` and the five rungs leave every pointer-light group; the moving light lives on the opt-in `.glass-specular-track` alone, with its public names (`vSpecular`, `useSpecularTracking`, `createSpecularWriter`, the class, `--glass-specular-size`, the three intensity tokens).
- **The line it keeps.** A rung or dock control holding a state (`.is-active`, `.active`, `[data-active]`, `[data-state="checked"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `[aria-selected="true"]`, `[aria-expanded="true"]`, `[aria-current="page"]`) is lit at rest at `--glass-specular-intensity-active`, centred, reading no pointer; 0 under hover and press; 0 and no transition when disabled; hidden under forced colours and reduced transparency. A dock control's disc keeps the 22% size (`--dock-control-specular-size`, which daraksha sets to 0%).
- **The three hover snaps.** `--liquid-fill-strength` is registered and joins the Slider fill's transition; the thumb transitions `box-shadow`; the Select trigger's and toggle tile's hover moves only the registered `--control-surface-fill`, which the defined skin reads as its plate, so the gradient image re-renders each frame instead of being swapped.
- **The dark Button hover and the colour-mix rule.** `glass-capsule.css` names the capsule's resolved fill once, `--glass-capsule-rest`; the dark hover is `color-mix(in oklab, var(--glass-capsule-rest), var(--foreground) 8%)`, one mixed arm and a plain one, the colour-mix lane's rule. If a site set `--foreground` to a `color-mix()`, this rule would hold two mixed arms; no consumer does today (the colour-mix lane's open class).

## Readings

Engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright WebKit 26.5 (build 2311), headless, at 2x, one browser per run, each context closed in a `finally`. Every WebKit run held `guarded --exclusive webkit`. Grounds: dark and light, busy (the warm stripes) and plain.

### Static: the built CSS

`harness/static-read.mjs` over each demo bundle's 103 CSS files (`record/r2/static-{base,cure}.json`; the minifier writes `:before`).

| Read | v11.1.1 | Cure |
|---|---|---|
| Hover or press rules on a surface's `::before` that declare a radial gradient or name `--specular-*` or `--mouse-*` | 32 | 0 |
| Surface `::before` rules that read `var(--specular-*)` or `var(--mouse-*)` | 20 | 0 |
| Surface `::before` rules with a radial gradient | 14 | 5 |
| Rules on the opt-in class | 12 | 12 |

The cure's five radial rules are the state light's box (`:is(` the five rungs and four dock controls `):before`, a centred disc at opacity 0) and the field portal's own glow (`overlay-plate.css`, four rules). The rules that answer hover and press on the box set `opacity: 0` and nothing else, and the hover one sits inside `@media (hover:hover)`.

### At rest, base against cure

The whole page at rest, pixel by pixel, any channel over 2 levels (`record/r2/restdiff-*.json`): 0 pixels differ on all four grounds in Chromium. The WebKit run of the same cell waited 37 minutes for the WebKit lock without getting it; I stopped it there and did not retry (`record/r2/logs/webkit-restdiff.log`). The critic read round 1's cure at 0 pixels in both engines, and this round adds back the opacity-0 box `v11.1.1` itself has on these hosts.

### The state light: selection, mount, touch (B1, B2)

`harness/r2/state.mjs` (`record/r2/state-{chromium,webkit}.json`). The selection moves from seat 1 to seat 0 through Vue, with no read of either pseudo-element before the change, and each `::before` is read on every frame after it. "Per frame" is the largest share of the change one sampled frame carries, then one 60 Hz frame; WebKit's frames come at 16.7 ms, Chromium's at about 8 ms. Ranges span the four grounds.

| Cell | v11.1.1, Chromium | Cure, Chromium | v11.1.1, WebKit | Cure, WebKit |
|---|---|---|---|---|
| select, pointer away | 33 to 34 frames; 0.077 to 0.090 / 0.145 to 0.151 | 21 to 24 frames; 0.121 to 0.129 / 0.219 to 0.224 | 16 to 17 frames; 0.144 to 0.173 / 0.147 to 0.160 | 11 frames; 0.213 to 0.245 / 0.214 to 0.227 |
| deselect, pointer away | the same as select | the same as select | the same as select | the same as select |
| highest value read during a select | the held 0.12 or 0.16 | the held 0.12 or 0.16 | the held 0.12 or 0.16 | the held 0.12 or 0.16 |
| select, pointer resting on the seat | the hover rung, then the held value | stays 0 (the hover arm); lights on leave | the same as Chromium | the same as Chromium |
| deselect, pointer on the other seat | 33 to 34 frames | 22 to 23 frames | 16 to 17 frames | 11 frames |
| the opacity transition paused at its start | starts at 0; the seat there is up to 3.0 to 13.6 levels darker than settled, never lighter | the same | starts at 0; up to 3.0 to 13.1 levels darker, never lighter | the same |
| a selected seat mounted by Vue | lit at 0.12 or 0.16 from its first frame, no transition | the same | the same | the same |
| the plain Card gains `aria-selected` | cuts: lit on the first frame after the change | fades over 22 to 23 frames | cuts | fades over 11 frames |
| touch: the selected seat tapped, 0.9 s later | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 |

- Round 1's cure, as the critic read it, cut on deselect in both engines, cut on select in Chromium, flashed to 92 levels over the settled seat on select in WebKit, and read 0 after a tap. On this cure every selection change fades, no frame reads over the held intensity, and a tapped seat keeps its light.
- On `v11.1.1` the dock controls' light ran 0.3 s (`--duration-normal`), a slower clock than the fill's, which `OWNER-READ.md` names as a fault; the cure runs it on the fill's 0.2 s. A rung's state change cut on `v11.1.1` (the Card row), because its transition was scoped to `:hover`.
- In the touch cell, `:hover` still matches the tapped seat and `(hover: hover)` is false, in both engines, on both trees.

### The 3-level gate

`harness/r2/gate3.mjs` (`record/r2/gate3-{chromium,webkit}.json`): hover minus rest, the mean luma of the plate face inset 2 px with the glyph or label box (grown 3 px) left out, in levels of 255. "Page ground" is the page as built (the Buttons on the page, the seat on the dock's plate); "dock plate" moves both Buttons onto the dock's plate beside the seats. Each cell is the icon button's and the primary Button's step, then their distance from the seat's.

| Ground | Seat, page | Page ground: icon, primary (off the seat) | Seat, dock | Dock plate: icon, primary (off the seat) |
|---|---|---|---|---|
| Chromium dark busy | +14.4 | +13.9, +14.0 (−0.5, −0.4) | +14.8 | +13.7, +14.0 (−1.0, −0.8) |
| Chromium dark plain | +17.0 | +15.7, +15.1 (−1.3, −1.9) | +17.0 | +15.1, +15.6 (−1.9, −1.4) |
| Chromium light busy | −12.3 | −9.3, −9.6 (+2.97, +2.72) | −10.3 | −10.8, −10.1 (−0.5, +0.2) |
| Chromium light plain | −26.7 | −28.2, −28.3 (−1.4, −1.6) | −26.7 | −25.2, −25.3 (+1.5, +1.5) |
| WebKit dark busy | +15.5 | +14.0, +14.2 (−1.5, −1.3) | +15.0 | +13.8, +14.3 (−1.2, −0.8) |
| WebKit dark plain | +17.2 | +15.8, +15.2 (−1.4, −2.0) | +17.2 | +15.0, +15.7 (−2.2, −1.5) |
| WebKit light busy | −9.9 | −9.6, −8.9 (+0.4, +1.0) | −11.1 | −9.1, −9.1 (+2.0, +2.0) |
| WebKit light plain | −26.8 | −28.1, −28.5 (−1.4, −1.8) | −26.7 | −25.0, −25.7 (+1.7, +1.0) |

- The sign holds on every cell: positive in dark, negative in light. On `v11.1.1` both Buttons read 0 everywhere.
- Every cell is within 3 levels of the seat on both layouts in both engines. The narrowest is Chromium's icon button in light busy on the page ground, 2.97. These reads are deterministic: the critic's round-1 cells and this round's sweep give the same figures to 0.01 for the same rule.
- The seat itself reads 2.4 levels apart between the engines on the light busy page ground (−12.3, −9.9), which is most of the 3-level band.

### Per frame, hover in and out

`harness/witness.mjs` (`record/r2/witness-*.json`). Each pair is the largest share of the change one sampled frame carries, then one 60 Hz frame; frames counted as frames that moved. Ranges span the four grounds, in and out.

| Host, property | Clock | v11.1.1 | Cure, Chromium | Cure, WebKit |
|---|---|---|---|---|
| dock seat (reference), `background-color` | 0.2 s | Chromium 24 to 26 frames, 0.112 to 0.129 / 0.215 to 0.220; WebKit 12 to 13, 0.204 to 0.251 / 0.217 to 0.231 | 24 to 26; 0.108 to 0.126 / 0.213 to 0.222 | 12 to 13; 0.212 to 0.251 / 0.212 to 0.229 |
| icon button, `background-color` | 180 ms | no change | 22; 0.123 to 0.142 / 0.232 to 0.242 | 11; 0.231 to 0.249 / 0.237 to 0.241 |
| primary Button, `background-color` | 180 ms | no change | 22; 0.125 to 0.147 / 0.232 to 0.243 | 11; 0.207 to 0.249 / 0.234 to 0.241 |
| selected seat's state light, `::before` opacity | 0.2 s | no change (holds) | 24 to 25; 0.112 to 0.131 / 0.218 to 0.221 | 12 to 13; 0.201 to 0.226 / 0.208 to 0.232 |
| Slider fill, `background-color` | 0.2 s | 1 frame (a cut) | 24 to 25; 0.112 to 0.134 / 0.218 to 0.221 | 12 to 13; 0.212 to 0.251 / 0.208 to 0.231 |
| spectrum thumb, `box-shadow` | 0.2 s | 1 frame | 24 to 25; 0.109 to 0.135 / 0.218 to 0.222 | 12 to 13; 0.212 to 0.251 / 0.218 to 0.232 |
| Select trigger, `background-image` | 180 ms | 1 frame (the image swaps) | 23; 0.120 to 0.138 / 0.232 to 0.240 | 12; 0.231 to 0.261 / 0.228 to 0.242 |
| Select trigger, `background-color` | | 0.12 s: Chromium 0.172 to 0.207 / 0.316 to 0.344; WebKit 0.302 to 0.362 / 0.318 to 0.350 | no change (the skin keeps it `transparent`) | no change |
| toggle tile, `background-image` | 180 ms | 1 frame | 23; 0.123 to 0.150 / 0.233 to 0.241 | 12; 0.221 to 0.259 / 0.234 to 0.251 |
| toggle tile, `background-color` | | 1 frame | no change | no change |

- Every cut on `v11.1.1` is gone, in both engines.
- The motion canon's check holds on every leg in both engines: no 60 Hz frame carries more than 0.261 of a change (the line is two fifths), and every leg runs 11 frames or more (the line is five).
- A fifth: met at Chromium's own cadence on every leg (0.150 at most); not met at 60 Hz by any leg, the reference seat on `v11.1.1` included. B3 (b) above has the arithmetic and the open ruling.

### The state light at rest, hovered and pressed

`::before` content and opacity at rest, hovered (after 0.7 s), pressed (after 0.5 s) and at rest again, in both engines, on all four grounds.

| Host | v11.1.1 | Cure |
|---|---|---|
| selected dock seat | 0.12 dark, 0.16 light, the same hovered and pressed | 0.12 or 0.16 at rest; 0 hovered; 0 pressed; 0.12 or 0.16 after |
| selected Card (`aria-selected="true"`) | the same as the seat | the same as the seat |
| on Switch | `none` (no `::before`) in every state | `none` in every state |
| plain dock seat | `""`: 0 at rest, 0.11 or 0.14 hovered, 0.12 or 0.16 pressed | `""` at opacity 0 in every state: the box, unlit |
| icon button | `""`: lit hovered and pressed | `none` |
| Slider thumb | `""` | `none` |

The selected seat's and the on Switch's rest intensity is unchanged, and 0 under hover and press. The Switch never carried the light (critique N5): on `v11.1.1` it is `.switch.control-bit`, not a rung, so its cell reads the same on both trees, and the scope's "on toggle" is covered by the selected seat, which is `aria-pressed="true"`.

### Cards and panes

Each hovered at its centre against rest: the top band (the upper half less 3 px at each edge, mean relative luminance), and the pixels that change in the central 100 x 100.

| Card | v11.1.1, dark | v11.1.1, light | Cure, every ground, both engines |
|---|---|---|---|
| Card | +1.41% to +1.87%; 34,456 to 34,491 px | −0.06% to +0.48%; 20,213 to 35,257 px | 0.00%, 0 px |
| atlas's story card (quiet, opaque) | +1.84% to +1.86%; 34,456 to 34,466 px | +0.68%; 35,164 to 35,196 px | 0.00%, 0 px |
| Home Assistant's plate (resting, static) | +1.05% to +1.17%; 34,456 px | −0.06% to +0.37%; 20,254 to 35,260 px | 0.00%, 0 px |
| bare `.glass-resting` pane | +1.89% to +7.05%; 39,094 to 39,104 px | −0.06% to +0.50%; 23,979 to 39,388 px | 0.00%, 0 px |

The 1% line bites on `v11.1.1` in dark only (critique N6); in light the central pixel count is what bites. On the cure nothing changes on any card in either mode or engine.

### Pointer, position and shift

- **Pointer.** After 20 moves over a plain seat, `v11.1.1` has written `--mouse-x: 65%; --mouse-y: 57.5%` on it; the cure writes neither, in both engines. The armed pane (`v-specular` with `.glass-specular-track`) still lights at the pointer on both trees: 0.08 in dark, 0.10 in light, at `30% 30%`.
- **Position** (`state-*.json`, `position`). The icon and primary Buttons compute `relative` on both trees in both engines (the cure through `.button.glass-capsule`); the quiet Button `static`, the Slider thumb `absolute` and a seat `relative`, on both.
- **Box shift** (`audit/hover-shift/tools/shift-gate.mjs`, rooted at the page, plain ground, dark and light; `record/r2/shift-*.json`). 34 elements exercised on each tree, in each engine. No box moves on hover or focus. The same 5 press shifts appear on both trees in both engines: the Sliders' value moving under a press on the track. The gate exits 1 on both trees for those five.

## Unit tests and typecheck

- **`vue-tsc` on `src`** (`tsconfig.src.json`), cure tree: clean (`record/r2/logs/typecheck-cure.log`).
- **vitest**, `--maxWorkers=2` (`harness/r2/vitest-pair.sh`; `record/r2/vitest-{base,work}.json`): `tests/styles`, `tests/gates`, the button, dock, toggle-group, surface and select tests, the select, slider, switch and badge contracts, `forms-seam`, `sheet-graded-edge` and `Configurator.material`. 61 files, 742 tests on each tree.
  - Base: 701 pass, 28 fail, 13 skipped. Cure: the same 701, the same 28, the same 13.
  - The 28 fail in the same 7 files on both trees, as in round 1 and the critic's run: `boot-graph`, `ci-sparse-checkout`, `gate-register`, `no-orphan-lightningcss-polyfill`, `backdrop-prefix-normalization`, `dissolve`, `layout-canon`. Each needs `dist/`, `docs/` or a git history these trees lack.
  - On the cure, which carries both patches, the colour-mix gate (`color-mix-endpoints.test.ts`) passes 3 of 3, `Button.test.ts` 25 of 25 (its flipped assertion included), `ToggleGroup.test.ts` 10 of 10 and `badge.contract.test.ts` 9 of 9.

## Public names

- **Kept:** `vSpecular`, `useSpecularTracking`, `createSpecularWriter` and their types; `.glass-specular-track`, `--glass-specular-size`; the three `--glass-specular-intensity-*` tokens (`-active` also drives the state light); `--dock-control-specular-size`.
- **Deleted:** `--glass-specular-capsule-hover` (a `:root` token, not in the manifest; no consumer source sets it).
- **Left as no-ops, as the ruling lists:** `.glass-capsule-hover` outside a dock, and the Button's `--glass-btn-press-t` write.
- **Added:** `--glass-capsule-rest` (the capsule's resolved fill); the registration of `--liquid-fill-strength` (`<percentage>`, inherits, 88%); `--control-surface-fill` (`<color>`, does not inherit, `transparent`).

**For the CHANGELOG** (the release seat's):

- No light follows the pointer on any control, card or pane.
- A selected or checked surface keeps its still light at rest, fades it out while hovered or pressed, and fades it in and out when the selection changes.
- The glass Button and icon button answer hover with their plate.
- The Slider fill, the Slider thumb's ring, the Select trigger and the toggle tile fade on hover instead of cutting; the Select trigger's and toggle tile's fill fades on the control family's 180 ms release clock.
- `--glass-specular-capsule-hover` is removed.

## Not run

- **Real Safari, Safari Technology Preview and iOS.** The scope's Safari read of the dark Button rule stays with the owner.
- **WebKit builds other than 2311** (2287, 2370, 2388).
- **1x.** Every reading is at 2x.
- **The library build and its `dist` gates, the demo site, the browser test project, and the full unit suite.** The static read is over the demo bundle's built CSS, which compiles the same `src` styles through the same Tailwind pipeline. The critic built the library for round 1's cure (no `vSpecular-*` chunk); this round changes no import.
- **Consumers' own builds.** atlas's live line pins glass 10.1.0 and Home Assistant's 11.1.0, so neither can mount this cure without an adoption. Their cards were read as glass Cards built with their configuration on the witness page (`SITES.md`).
- **The GPU lane.** Every reading here is a computed value per frame, a pixel read or a layout read, none a frame cost, so the default lane stands.
- **The vertical dock** was not mounted this round. Its leading accent bar is the selected seat's own `::before` (`dock/styles/controls/touch-floor.css:100-118`), which on both trees wears the state light's mask, blend and opacity (critique N2: close to invisible already on `v11.1.1`). With this patch it also fades with the state light under hover. Recorded for the dock redesign, which should give the bar its own paint.
- **A disabled held state still cuts** (`transition: none`), as on `v11.1.1` (critique N8).
- **The WebKit rest diff** (above): stopped in its lock wait, not retried.
- **The register lint** (`driver/register-lint.pattern`) passes on `ROOT.md`, `SITES.md` and `harness/r2/`. Its one hit in `cure.patch` is a context line from `v11.1.1`'s own `alert/index.ts` (line 16 of the patch), which the patch does not change.

## Trees

- Deleted this round, readings taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: round 1's `trees/base`, `trees/cure`, `trees/joint`, `trees/joint-a`, `trees/joint-b`, `trees/joint-final-a`, `trees/joint-final-b` and `trees/proto-rebased.diff`, and this round's apply-check archives `trees/r2-apply-alone`, `-a` and `-b`.
- Deleted at the end of the round, readings taken and logged the same way: `trees/r2-base` and `trees/r2-work`, each with its `dist-demo`. `cure.patch` on a `v11.1.1` archive rebuilds the cure, and `harness/build-tree.sh` its page.
- `trees/critic-r1` and `trees/critic-r1-*.txt` are not this seat's (they predate the critic's run, which also left them), and are left as they are.
- Round 1's patch is kept as `record/cure-r1.patch`, since the critique cites its lines.

## Open question

1. **"No frame over a fifth" at 60 Hz** (B3 b above). Default: read as the motion canon reads a leg (two fifths per 60 Hz frame, at least five frames), which every leg in this patch meets in both engines.
