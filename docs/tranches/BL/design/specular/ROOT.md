# The specular row for 11.1.2: the build

Build seat, round 3, 2026-11-29. Model `claude-opus-5-5`. This round cures round 2's two blocking items (`critique.md`, "Round 2", B1 and B2), reads the motion gate as the orchestrator ruled it, and corrects the record and the comments round 2's critic named (N3, N5). What rounds 1 and 2 built and still holds is kept, and summarised under "What the patch does".

- **Base:** the tag `v11.1.1` (commit `82d8691c8`).
- **Cure:** `cure.patch`, 25 files, 411 lines added and 443 removed. Of those, 376 added and 383 removed are CSS. Round 2's patch is kept as `record/cure-r2.patch`, since the critique cites its lines.
- **Release variant:** `cure-release-11.1.2.patch`, the same patch with its context cut against `release/11.1.2`'s head (see "Applying it"). Its added and removed lines are the same as `cure.patch`'s, line for line.
- **Trees.** Each is a `git archive` of `v11.1.1` without the top-level `docs/`, its own git root, with `node_modules` linked to the main checkout.
  - `trees/r3-base`: `v11.1.1` with the colour-mix cure (`design/colormix-crash/cure.patch`).
  - `trees/r3-cure`: the same with this patch.

  The base carries the colour-mix cure because Playwright WebKit build 2311 aborts the page on a Select or toggle-tile hover without it (that lane's finding), and because 11.1.2 ships both. In Chromium the colour-mix cure moves one token by a ΔE OK of 8.0e-5, so the base reads as `v11.1.1` in every reading below.
- **Harness:** `harness/r3/`.
  - `app/`: round 2's page unchanged (`Page.vue`, `?sp=1`), and round 3's (`Page3.vue`, `?sp=3`): round 2's critic's page with a row of glass Buttons that hold a state. Vue moves their `aria-pressed` (`window.__spBtn`); the menu trigger's `aria-expanded` is reka's own.
  - `btnstate.mjs`: the B1 and B2 cells. `restdiff.mjs`: the page at rest, base against cure, on either page. `cands.mjs`: the shift gate's element list on both trees.
  - `run.mjs` serves both trees and runs each probe in turn, with round 2's `state.mjs` and `gate3.mjs` and round 1's `witness.mjs` unchanged. `seatlock.py` keeps this seat's browser runs one at a time. `vitest-pair.sh` runs the unit files and the typecheck. `summarize.py` prints every table below from the records.
- **Records:** `record/r3/`. Earlier rounds' records are kept as they were.

## Applying it

On plain archives (`src` and `tests`), each its own git root:

- **On `v11.1.1`:** `git apply --check` and `git apply` pass for this patch alone. This patch then the colour-mix cure passes, and the colour-mix cure then this patch passes. The two results are byte-identical, and the two patches touch no file in common.
- **On `release/11.1.2`'s head** (`c61bad04b`, read in `~/Programming/.glass-release-1112` and not changed):
  - The head already carries the colour-mix cure (`c282eb821`). Its three files are byte-identical to `v11.1.1` with the lane's `cure.patch`.
  - Four files this patch touches were changed on the release branch since `v11.1.1`. These are the shared hunks:

    | File | Release commit | This patch's hunks there |
    |---|---|---|
    | `src/components/dock/DockTrigger.vue` | `952126cf2` (the chevrons cross-fade: `ChevronDown` out, `DisclosureChevron` in, beside the `vSpecular` import) | the import hunk does not apply; the three `v-specular` hunks apply 5 and 8 lines down |
    | `src/components/select/SelectTrigger.vue` | `952126cf2` | its one comment hunk applies 2 lines down |
    | `src/components/slider/Slider.vue` | `9d02f4ae9` (a range names its ends) | both hunks apply 29 lines down |
    | `src/components/toggle-group/styles.css` | `45843612b` (no glass part runs wider than its box) | its comment hunk applies unchanged |

  - So `cure.patch` does not apply to the release head as it stands: one hunk, the `vSpecular` import line in `DockTrigger.vue`, meets the release's changed import block.
  - `cure-release-11.1.2.patch` is the same change with that hunk's context taken from the release head. It passes `git apply --check` and `git apply` on a fresh archive of the head. Its added and removed lines are identical to `cure.patch`'s; only the context differs.
  - The readings below are on `v11.1.1` with the colour-mix cure, as the brief sets. The release head was read for applying only.

## What changed in round 3

### B1: a glass Button that holds a state keeps its rest light

**Cause.** On `v11.1.1` the glass Button carried `.glass-specular-track`, which put it in the state group: a Button with `aria-pressed="true"` or `aria-expanded="true"` lit its `::before` at `--glass-specular-intensity-active` at rest. Round 1 took the class off the Button (the moving light leaves every control), and with it the Button's only path into the state group. A pressed toggle and an open menu's trigger then looked exactly like an idle Button.

**Cure** (`styles/glass/material.css`). The glass Button joins every list of the state group as `:where(.button.glass-capsule)`:

- the always-present box: the same still, centred disc, at `opacity: 0` with no state, carrying the opacity transition on the dock fill's clock (`--duration-fast` on `--ease-standard`);
- lit at `--glass-specular-intensity-active` by the same state list;
- 0 under hover, inside `@media (hover: hover)`, and 0 under press;
- 0, with no transition, while disabled.

It names `.button.glass-capsule`, not `.glass-capsule`, because a chip and the segmented tabs' indicator carry `.glass-capsule` too, and Home Assistant's chips carry `aria-pressed` (`SITES.md`). It sits inside `:where()` so each list keeps the one-class weight it had: the armed class's rules still win on an armed surface, and the hover and press arms still win over the state rule. The same entry joins the reduced-transparency drop (`glass-specular-track.css`) and the forced-colours drop (`a11y-fallback.css`). The Button is still a positioned box (`.button.glass-capsule { position: relative }`, round 2), which the absolute box needs.

### B2: under reduced motion a press steps past the hover

**Cause.** Round 1's hover arms write the same `--glass-veil-rung` the reduced-motion press rule writes. In light the press rule won and set rest plus one step, below the hover rung, so a held Button read lighter than a hovered one. In dark the hover arm won and set the background colour itself, so a press changed nothing.

**Cure** (`components/button/styles.css`).

- The light hover arm names its step, `--button-hover-veil` (`--glass-veil-resting × 1.1`, the same value as round 2).
- The reduced-motion press rule adds `--glass-veil-step` to it: `rest + hover step + one step`. With no hover (a coarse pointer) it reads `rest + one step`, as on `v11.1.1`.
- A dark press arm follows the dark hover arm at the same weight, so it wins while both match. It holds the rung at rest and lifts the fill to 11% toward the foreground, the dock seat's dark press (`tokens/dark-arm.css`: hover 8%, press 11%, selected 14%), as the 8% hover is the seat's dark hover. In dark a press moves away from the plate toward the foreground, as the seat's does. A deeper veil, the light ladder's direction, read at most 1.3 levels on `v11.1.1`.
- It is one `color-mix()` on the capsule's rest fill with `--foreground`, one mixed arm and a plain one: the colour-mix lane's rule. The lane's gate passes on the joint tree.
- Without reduced motion the press is the squish, and the fill does not move, as on `v11.1.1`.

### The motion gate, as ruled

The orchestrator's ruling (binding): the law is "nothing changes in one frame", read at 60 Hz. Every hover change spans at least 6 painted frames, and no frame carries more than a third of it. "No frame over a fifth" is withdrawn for clocks of 0.2 s or less, and the clocks stay. Round 2's clocks stand: the Buttons and the control surface's fill on the 180 ms release clock, the seat, the state light, the Slider fill and the thumb's ring on 0.2 s. Every leg is read against the ruling below, in both engines.

### N3 and N5: the record and two comments

- **A dragged surface holds no light** (N3). The patch drops `[data-dragging]` from the rungs' state list, following the brief's list and the ruling: the pointer is on a dragged surface. On `v11.1.1` a `.glass-floating` plate holding `[data-dragging]` (the detented Sheet, `SheetContent.vue:383`) lights its centred disc at 0.12 in dark and 0.16 in light; on the cure it reads 0. "The line it keeps" below and `SITES.md` name it.
- **Comments** (N5). `button/styles.css`'s press paragraph no longer names a gleam rule at the foot of the file; it names the squish and the reduced-motion fill step. `material.css`'s note on the box's transition no longer says a rung or Button attaches no transition; the box carries the opacity leg, and the position legs ride the armed class alone. The header, the box's comment, `drag.css` and `Button.vue` name the glass Button among the hosts of the state light.

## What the patch does (from rounds 1 and 2, unchanged)

- **The prototype's three commits on `v11.1.1`.** `bl/specular/proto` (`3795843de`) merged onto `v11.1.1` with one conflict, in `DockControl.vue`'s press comment (round 1's record has the resolution).
- **No pointer light on any surface.** `.glass-card` and the five rungs leave every pointer-light group; the moving light lives on the opt-in `.glass-specular-track` alone, with its public names (`vSpecular`, `useSpecularTracking`, `createSpecularWriter`, the class, `--glass-specular-size`, the three intensity tokens).
- **The line it keeps.** A rung, dock control or glass Button holding a state (`.is-active`, `.active`, `[data-active]`, `[data-state="checked"]`, `[data-state="on"]`, `[aria-pressed="true"]`, `[aria-selected="true"]`, `[aria-expanded="true"]`, `[aria-current="page"]`) is lit at rest at `--glass-specular-intensity-active`, centred, reading no pointer. It is 0 under hover (fenced) and press, and 0 with no transition when disabled. It is hidden under forced colours and reduced transparency. A dock control's disc keeps the 22% size (`--dock-control-specular-size`, which daraksha sets to 0%); a rung's and a Button's, 36%. A dragged surface (`[data-dragging]`) is not in the list.
- **A selection change fades both ways** (round 2's B1). The `::before` box is on every host at all times, so a state change is an opacity change on a box that exists before and after it.
- **The three hover snaps.** `--liquid-fill-strength` is registered and joins the Slider fill's transition; the thumb transitions `box-shadow`; the Select trigger's and toggle tile's hover moves only the registered `--control-surface-fill`, which the defined skin reads as its plate, so the gradient image re-renders each frame instead of being swapped. The fill rides the control family's 180 ms release clock.
- **The glass Button's hover.** In light the rung steps by the seat's tint × 1.1 (round 2's B3 a); in dark the fill mixes 8% toward the foreground from `--glass-capsule-rest`, the capsule's resolved fill named once. The Button stays a positioned box.

## Readings

Engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright WebKit 26.5 (build 2311), headless, at 2x, one browser per run, each context closed in a `finally`. Every WebKit run held `guarded --exclusive webkit`. Grounds: dark and light, busy (the warm stripes) and plain. Levels are of 255.

Every cell below was read in both engines on round 3's trees. The WebKit lock was contended: run A (the held Buttons, the press, the rest diffs, the seats) waited 51 minutes for it and ran from 14:07 to 14:15; run B (the per-frame witness, the 3-level gate, the shift gate) waited 57 minutes and ran from 15:09 to 15:23 (`record/r3/logs/webkit-{a,b}.log`). Neither was refused or stopped. This seat's Chromium runs, builds and unit runs took one lock of the seat's own (`harness/r3/seatlock.py`), so no two of its heavy runs overlapped.

### Static: the built CSS

`harness/static-read.mjs` over each demo bundle's 103 CSS files (`record/r3/static-{base,cure}.json`; the minifier writes `:before`).

| Read | v11.1.1 | Cure |
|---|---|---|
| Hover or press rules on a surface's `::before` that declare a radial gradient or name `--specular-*` or `--mouse-*` | 32 | 0 |
| Surface `::before` rules that read `var(--specular-*)` or `var(--mouse-*)` | 20 | 0 |
| Surface `::before` rules with a radial gradient | 14 | 5 |
| Rules on the opt-in class | 12 | 12 |

The cure's five radial rules are the state light's box (the five rungs, the four dock controls and `:where(.button.glass-capsule)`, a centred disc at opacity 0) and the field portal's own glow (`overlay-plate.css`, four rules). The critic's wider read (`record/critic-r2/tools/hover-before.mjs`, `record/r3/hover-before-*.json`) counts every rule that reaches a `::before` through `:hover` or `:active`: 42 on `v11.1.1`, 11 on the cure. On the cure they are the armed class's two, the state light's two (`opacity: 0`, the hover one inside `@media (hover:hover)`), and the Dialog close mark's seven, which is not a glass host.

### B1: glass Buttons that hold a state

`harness/r3/btnstate.mjs` (`record/r3/btn-{chromium,webkit}.json`), on round 3's page. Three glass Buttons take `aria-pressed="true"` through Vue with the pointer away: a secondary text Button (as atlas's compare toggle and value.js's featured toggle), a secondary icon Button (as fourier's play toggle) and a primary. A fourth, a secondary Button under a `DropdownMenuTrigger`, is opened with Enter and closed with Escape. Each `::before` is read on every frame after the change, with no read before it. Ranges span the three Buttons and the four grounds; "60 Hz frames" counts the frames of a 60 Hz clock that carry over 1% of the change.

| Cell | v11.1.1, Chromium | Cure, Chromium | v11.1.1, WebKit | Cure, WebKit |
|---|---|---|---|---|
| held, at rest | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 |
| held, hovered (0.7 s) | 0.12 or 0.16 | 0 | 0.12 or 0.16 | 0 |
| held, pressed (0.5 s) | 0.12 or 0.16 | 0 | 0.12 or 0.16 | 0 |
| held, pointer away again | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 |
| state on: frames (60 Hz frames); largest share per 60 Hz frame | 35 to 38 (14 to 15); 0.145 to 0.151 | 22 to 25 (9 to 11); 0.218 to 0.221 | 19 to 20 (14 to 15); 0.145 to 0.148 | 12 to 13 (10 to 11); 0.202 to 0.212 |
| state off: the same | 34 to 39 (14 to 15); 0.145 to 0.151 | 23 to 25 (10 to 11); 0.207 to 0.231 | 17 to 19 (14); 0.145 to 0.148 | 12 to 13 (10); 0.198 to 0.210 |
| highest value read while the state turns on | the held 0.12 or 0.16 | the held 0.12 or 0.16 | the held 0.12 or 0.16 | the held 0.12 or 0.16 |
| menu trigger, open, settled | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 |
| menu opening: frames (60 Hz frames); largest share per 60 Hz frame | 36 to 38 (14 to 15); 0.144 to 0.151 | 24 to 27 (11); 0.219 | 16 to 17 (12 to 13); 0.151 to 0.163 | 9 to 11 (8 to 9); 0.229 to 0.288 |
| menu closing: the same | 36 to 38 (14 to 15); 0.146 to 0.162 | 24 to 27 (10 to 11); 0.215 to 0.221 | 19 to 20 (15); 0.140 to 0.154 | 12 to 14 (11); 0.210 to 0.215 |
| menu closed, settled | 0 | 0 | 0 | 0 |
| touch: the held Button tapped, 0.9 s later | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 |

0.12 is dark and 0.16 light, on every Button and ground. In the touch cell `:hover` still matches the tapped Button and `(hover: hover)` is false, in both engines, on both trees. In WebKit, whose frames are the 60 Hz frames, the largest share of the menu's opening in one painted frame is 0.211 to 0.260; the 60 Hz figure in the table is the resampled one.

- At rest the held Button on the cure is pixel for pixel the held Button on `v11.1.1`: 0 pixels differ on any of the three Buttons on any ground, in either engine. On round 2's cure the same Buttons read `none` and 0 pixels changed (critique, round 2, B1).
- The light's lift is the same on both trees: its brightest pixel stands 10.2 to 18.2 levels over the same Button without the state, and 166 to 1,314 device pixels move by more than 4 levels.
- On `v11.1.1` the light stays lit under hover and press, and follows the pointer while hovered (the Button carried `v-specular`). On the cure it fades to 0 under both and returns on leave, as a seat's does.
- On `v11.1.1` a Button's light fades over 0.3 s (`--duration-normal`, the armed class's clock); on the cure over 0.2 s, the seats' and the rungs' clock. Every fade meets the ruling, and nothing reads over the held intensity.

### B2: under reduced motion, held minus hovered

`btnstate.mjs`, `press-reduce`: a reduced-motion context; each Button is hovered for 0.7 s, then held (mouse down) for 0.7 s. The face luma (round 1's face mean: the plate inset 2 px, the label or glyph box grown 3 px left out), held minus hovered, in levels, for the primary, the destructive primary, the icon Button and the secondary text Button. On `v11.1.1` the hover is 0, so held minus hovered there is held minus rest.

| Ground | v11.1.1, Chromium | Cure, Chromium | v11.1.1, WebKit | Cure, WebKit |
|---|---|---|---|---|
| dark busy | −0.44, −1.19, −1.24, −1.16 | +5.19, +5.13, +5.16, +5.12 | −0.39, −0.70, −1.22, −1.09 | +5.36, +4.90, +5.06, +5.17 |
| dark plain | +0.06, +0.03, −0.02, −0.01 | +5.89, +5.97, +5.34, +5.30 | +0.23, +0.85, −0.08, −0.07 | +5.77, +5.95, +5.29, +5.30 |
| light busy | −2.93, −2.02, −3.15, −3.00 | −2.91, −2.71, −2.96, −2.77 | −3.45, −2.02, −3.58, −2.99 | −3.09, −2.93, −3.26, −2.68 |
| light plain | −7.70, −6.02, −7.92, −7.90 | −7.75, −6.76, −7.52, −7.55 | −7.99, −5.99, −7.98, −7.98 | −7.84, −6.75, −7.57, −7.58 |

The rung reads: in light, rest 0.18 (primary) or 0.10 (icon and secondary), hovered 0.334 or 0.254, held 0.374 or 0.294; in dark the rung holds at rest (0.22 or 0.14) while the fill mixes 8% hovered and 11% held.

- In light a held Button now reads darker than a hovered one on every ground, by about what `v11.1.1`'s press read over rest. Round 2's cure read +5 to +21 there (lighter: the press gave the hover back).
- In dark a held Button now lifts past the hovered one by 4.9 to 6.0 levels on every ground, in both engines. On `v11.1.1` the press read between −1.3 and +0.9, and round 2's cure read 0.00.
- Without reduced motion (`press-no-preference` in the same records) the rung does not move on either tree, and held minus hovered is the squish's own change of face: 0.1 to 4.4 levels on `v11.1.1`, 0.2 to 3.5 on the cure.

### The seats' state light: selection, mount, touch

Round 2's `state.mjs`, re-run on round 3's trees (`record/r3/state-{chromium,webkit}.json`). The selection moves from seat 1 to seat 0 through Vue, with no read of either pseudo-element before the change.

| Cell | v11.1.1, Chromium | Cure, Chromium | v11.1.1, WebKit | Cure, WebKit |
|---|---|---|---|---|
| select, pointer away: frames; largest share per 60 Hz frame | 36 to 38; 0.145 to 0.150 | 21 to 25; 0.212 to 0.224 | 18 to 19; 0.141 to 0.145 | 12 to 13; 0.206 to 0.217 |
| deselect, pointer away | the same as select | the same as select | the same as select | the same as select |
| deselect, pointer on the other seat | 34 to 38; 0.149 to 0.150 | 22 to 26; 0.213 to 0.218 | 18 to 19; 0.147 to 0.158 | 12 to 13; 0.207 to 0.217 |
| the plain Card gains `aria-selected` | cuts: lit on the first frame | 22 to 26; 0.212 to 0.219 | cuts | 12 to 13; 0.210 to 0.217 |
| highest value read during a select | the held 0.12 or 0.16 | the held 0.12 or 0.16 | the held 0.12 or 0.16 | the held 0.12 or 0.16 |
| the opacity transition paused at its start | 0 | 0 | 0 | 0 |
| a selected seat mounted by Vue | lit from its first frame | the same | the same | the same |
| touch: the selected seat tapped, 0.9 s later | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 | 0.12 or 0.16 |

The seats' rules are unchanged this round, and these match round 2's readings: the shares to within 0.01, the frame counts to within a few frames (round 2 read 33 to 34 and 16 to 17 on `v11.1.1`, 21 to 24 and 11 on the cure, in Chromium and WebKit), since the count follows the headless frame cadence.

### At rest, base against cure

The whole page at rest, pixel by pixel, any channel over 2 levels (`harness/r3/restdiff.mjs`, `record/r3/restdiff-sp{1,3}-*.json`).

| Page | Engine | dark busy | dark plain | light busy | light plain |
|---|---|---|---|---|---|
| round 2's page | Chromium | 0 | 0 | 0 | 0 |
| round 2's page | WebKit | 0 | 0 | 0 | 0 |
| round 3's page | Chromium | 8,355 | 8,452 | 9,212 | 0 |
| round 3's page | WebKit | 8,457 | 8,480 | 8,694 | 0 |

The one cell that differs is the bare `.glass-floating` plate holding `[data-dragging]` on round 3's page: the dragged surface's light that the cure drops (N3). In light plain its disc does not show on either tree.

### The 3-level gate

Round 2's `gate3.mjs` (`record/r3/gate3-{chromium,webkit}.json`): hover minus rest, the face mean, in levels. "Page ground" is the page as built (the Buttons on the page, the seat on the dock's plate); "dock plate" moves both Buttons onto the dock's plate beside the seats. Each cell is the icon Button's and the primary Button's step, then their distance from the seat's.

| Ground | Seat, page | Page ground: icon, primary (off the seat) | Seat, dock | Dock plate: icon, primary (off the seat) |
|---|---|---|---|---|
| Chromium dark busy | +14.4 | +13.9, +14.0 (−0.46, −0.37) | +14.8 | +13.7, +14.0 (−1.01, −0.77) |
| Chromium dark plain | +17.0 | +15.7, +15.1 (−1.31, −1.92) | +17.0 | +15.1, +15.6 (−1.92, −1.43) |
| Chromium light busy | −12.3 | −9.3, −9.6 (+2.97, +2.72) | −10.3 | −10.8, −10.1 (−0.47, +0.20) |
| Chromium light plain | −26.7 | −28.2, −28.3 (−1.45, −1.56) | −26.7 | −25.2, −25.3 (+1.54, +1.48) |
| WebKit dark busy | +15.5 | +14.0, +14.2 (−1.47, −1.35) | +15.0 | +13.8, +14.3 (−1.16, −0.75) |
| WebKit dark plain | +17.2 | +15.8, +15.2 (−1.44, −2.01) | +17.2 | +15.0, +15.7 (−2.21, −1.50) |
| WebKit light busy | −9.9 | −9.6, −8.9 (+0.38, +0.99) | −11.1 | −9.1, −9.1 (+1.98, +1.96) |
| WebKit light plain | −26.7 | −28.1, −28.5 (−1.41, −1.82) | −26.7 | −25.0, −25.7 (+1.68, +1.03) |

- The sign holds on every cell: positive in dark, negative in light. On `v11.1.1` both Buttons read 0 everywhere.
- Every cell is within 3 levels of the seat on both layouts in both engines. The narrowest is Chromium's icon Button in light busy on the page ground, 2.97, as in round 2: the hover step is the same value this round, only named.

### Per frame, hover in and out, under the ruling

Round 1's `witness.mjs` (`record/r3/witness-*.json`). For each host: the frames that moved, the frames of a 60 Hz clock (WebKit paints at 60 Hz, so its frames are counted as sampled; Chromium's headless frames come at about 8 ms, so its 60 Hz count is the leg's span over 16.7 ms), and the largest share of the change one 60 Hz frame carries. Ranges span the four grounds, in and out. The ruling's line is at least 6 frames and at most a third.

| Host, property | Clock | v11.1.1, Chromium | Cure, Chromium | v11.1.1, WebKit | Cure, WebKit |
|---|---|---|---|---|---|
| icon Button, `background-color` | 180 ms | no change | 24 to 26 (11 to 12); 0.231 to 0.240 | no change | 11 (11); 0.229 to 0.255 |
| primary Button, `background-color` | 180 ms | no change | 23 to 25 (11 to 12); 0.226 to 0.238 | no change | 11 to 12 (11 to 12); 0.232 to 0.241 |
| dock seat (reference), `background-color` | 0.2 s | 25 to 29 (12 to 13); 0.211 to 0.220 | 27 to 29 (12 to 13); 0.211 to 0.220 | 12 to 13 (12 to 13); 0.217 to 0.232 | 12 to 13 (12 to 13); 0.206 to 0.221 |
| selected seat's state light, `opacity` | 0.2 s | no change | 25 to 28 (12 to 13); 0.218 to 0.221 | no change | 12 to 13 (12 to 13); 0.202 to 0.232 |
| Slider fill, `background-color` | 0.2 s | 1 frame (a cut) | 26 to 28 (12 to 13); 0.215 to 0.220 | 1 frame (a cut) | 12 (12); 0.207 to 0.232 |
| spectrum thumb, `box-shadow` | 0.2 s | 1 frame (a cut) | 26 to 28 (12 to 13); 0.217 to 0.223 | 1 frame (a cut) | 12 to 13 (12 to 13); 0.208 to 0.221 |
| Select trigger, `background-color` | 0.12 s on v11.1.1 | 15 to 18 (8 to 9); 0.325 to 0.347 | no change | 8 (8); 0.326 to 0.357 | no change |
| Select trigger, `background-image` | 180 ms (0.12 s on v11.1.1) | 1 frame (a cut) | 24 to 26 (12); 0.228 to 0.240 | 1 frame (a cut) | 12 (12); 0.228 to 0.242 |
| toggle tile, `background-color` | none on v11.1.1 | 1 frame (a cut) | no change | 1 frame (a cut) | no change |
| toggle tile, `background-image` | 180 ms (none on v11.1.1) | 1 frame (a cut) | 25 to 26 (12); 0.231 to 0.242 | 1 frame (a cut) | 12 (12); 0.230 to 0.256 |

- Every cut on `v11.1.1` is gone, in both engines, and every leg on the cure meets the ruling in both engines: 11 frames or more, and at most 0.256 of a change in one 60 Hz frame.
- In WebKit, whose painted frames are the 60 Hz frames, the largest share in one painted frame on the cure is 0.274 (the icon Button); in Chromium at its own cadence, 0.235.
- The reference seat meets the ruling on both trees. `v11.1.1`'s Select trigger fill, on its 0.12 s clock, does not: 8 frames, 0.325 to 0.357 of its change in one frame.

### The state light at rest, hovered and pressed

`witness.mjs`: `::before` content and opacity at rest, hovered (after 0.7 s), pressed (after 0.5 s) and at rest again, on all four grounds.

| Host | v11.1.1 | Cure |
|---|---|---|
| selected dock seat | 0.12 dark, 0.16 light, the same hovered and pressed | 0.12 or 0.16 at rest; 0 hovered; 0 pressed; 0.12 or 0.16 after |
| selected Card (`aria-selected="true"`) | the same as the seat | the same as the seat |
| on Switch | `none` (no `::before`) in every state | `none` in every state |
| plain dock seat | `""`: 0 at rest, 0.11 or 0.14 hovered, 0.12 or 0.16 pressed | `""` at opacity 0 in every state: the box, unlit |
| icon Button, no state | `""`: 0 at rest, 0.11 or 0.14 hovered; pressed, about 0.12 or 0.16 in Chromium and the hovered value in WebKit | `""` at opacity 0 in every state: the box, unlit |
| Slider thumb | `""` | `none` |

The selected seat's and the on Switch's rest intensity is unchanged, and the seat's is 0 under hover and press. The Switch never carried the light: on `v11.1.1` it is `.switch.control-bit`, not a rung, so its cell reads the same on both trees, and the scope's "on toggle" is covered by the selected seat (`aria-pressed="true"`) and now by the held Buttons above.

### Cards and panes

Each hovered at its centre against rest: the top band (the upper half less 3 px at each edge, mean relative luminance), and the pixels that change in the central 100 x 100.

| Card | v11.1.1 dark, Chromium | v11.1.1 light, Chromium | v11.1.1 dark, WebKit | v11.1.1 light, WebKit | Cure, every ground |
|---|---|---|---|---|---|
| Card | +1.41 to +1.87%; 34,458 to 34,491 px | −0.06 to +0.48%; 20,213 to 35,212 px | +1.48 to +1.82%; 34,456 px | −0.06 to +0.36%; 20,305 to 35,257 px | 0.00%, 0 px |
| atlas's story card (quiet, opaque) | +1.84%; 34,466 px | +0.68%; 35,164 px | +1.86%; 34,456 px | +0.68%; 35,196 px | 0.00%, 0 px |
| Home Assistant's plate (resting, static) | +1.05 to +1.16%; 34,456 px | −0.06 to +0.37%; 20,254 to 35,223 px | +1.09 to +1.17%; 34,456 px | −0.06 to +0.37%; 20,305 to 35,260 px | 0.00%, 0 px |
| bare `.glass-resting` pane | +1.89 to +6.94%; 39,094 to 39,100 px | −0.06 to +0.50%; 23,979 to 39,388 px | +2.08 to +7.05%; 39,104 px | −0.06 to +0.37%; 24,008 to 39,379 px | 0.00%, 0 px |

The 1% line bites on `v11.1.1` in dark only; in light the central pixel count is what bites. On the cure nothing changes on any card in either mode.

### Pointer, position and shift

- **Pointer.** After 20 moves over a plain seat, `v11.1.1` has written `--mouse-x: 65%; --mouse-y: 57.5%` on it; the cure writes neither. The armed pane (`v-specular` with `.glass-specular-track`) still lights at the pointer on both trees: 0.08 in dark, 0.10 in light, at `30% 30%`.
- **Position** (`btn-*.json`, `position`). The held Buttons and the menu trigger compute `relative` on the cure; the quiet Button `static`.
- **Box shift** (`audit/hover-shift/tools/shift-gate.mjs`, rooted at the page, plain ground, dark and light; `record/r3/shift-*.json`).
  - No box moves on hover or focus, in either engine. The same 5 press shifts appear on both trees in both engines: the Sliders' value moving under a press on the track. The gate exits 1 on both trees for those five.
  - In both engines the cure's list holds 36 elements and the base's 34. The two more are the bare panes (`record/r3/shift-candidates-chromium.json`). The gate draws its list partly from the hover rules in the built CSS, and its splitter (`inpage.js`, `stateHoverables`) cuts a selector list at every comma not followed by a `)` before the next `(`. The cure's state arms nest `:where()` inside `:is()`, so it cuts them into fragments, and the fragment `.glass-resting` reaches the panes. Neither moves.

## Unit tests and typecheck

- **`vue-tsc` on `src`** (`tsconfig.src.json`), cure tree: clean (`record/r3/logs/typecheck-cure.log`).
- **vitest**, `--maxWorkers=2` (`harness/r3/vitest-pair.sh`; `record/r3/vitest-{base,cure}.json`): round 2's 61 files, 742 tests on each tree.
  - Base: 701 pass, 28 fail, 13 skipped. Cure: the same 701, the same 28, the same 13. Compared test by test, no test changes status between the trees, and none changes against round 2's base.
  - The 28 fail in the same 7 files on both trees, as in rounds 1 and 2: `boot-graph`, `ci-sparse-checkout`, `gate-register`, `no-orphan-lightningcss-polyfill`, `backdrop-prefix-normalization`, `dissolve`, `layout-canon`. Each needs `dist/`, `docs/` or a git history these trees lack.
  - The first run read 31 and 29. On the base, `comment-ratio`'s three tests need a commit, and the base tree had none; on the cure, `boot-graph`'s freshness test found a source newer than the demo build, because I corrected a comment in `material.css` after building. I gave the base a commit, rebuilt the cure (its `dist-demo` came out byte-identical, `record/r3/logs/dist-cure-{before,after}.sha`), and ran the pair again: the records are that run.
  - On the cure, which carries both patches: the colour-mix gate (`color-mix-endpoints.test.ts`) passes 3 of 3, `Button.test.ts` 25 of 25, `glass-subtlety.test.ts` 36 of 36, `material-css-syntax.test.ts` 2 of 2, `ToggleGroup.test.ts` 10 of 10 and `badge.contract.test.ts` 9 of 9.

## Public names

- **Kept:** `vSpecular`, `useSpecularTracking`, `createSpecularWriter` and their types; `.glass-specular-track`, `--glass-specular-size`; the three `--glass-specular-intensity-*` tokens (`-active` also drives the state light); `--dock-control-specular-size`.
- **Deleted:** `--glass-specular-capsule-hover` (a `:root` token, not in the manifest; no consumer source sets it).
- **Left as no-ops, as the ruling lists:** `.glass-capsule-hover` outside a dock, and the Button's `--glass-btn-press-t` write.
- **Added:** `--glass-capsule-rest` (the capsule's resolved fill); the registration of `--liquid-fill-strength` (`<percentage>`, inherits, 88%); `--control-surface-fill` (`<color>`, does not inherit, `transparent`). `--button-hover-veil` is the Button's own local step, read only by its press rule.

**For the CHANGELOG** (the release seat's):

- No light follows the pointer on any control, card or pane.
- A selected, checked, pressed or expanded surface keeps its still light at rest: a selected dock seat, a selected Card, and a glass Button that is a pressed toggle or the trigger of an open menu. The light fades out while the surface is hovered or pressed, and fades in and out when the state changes. A dragged surface holds no light.
- The glass Button and icon button answer hover with their plate. Under reduced motion a press steps past the hover: one tint deeper in light, a further lift toward the foreground in dark.
- The Slider fill, the Slider thumb's ring, the Select trigger and the toggle tile fade on hover instead of cutting; the Select trigger's and toggle tile's fill fades on the control family's 180 ms release clock.
- `--glass-specular-capsule-hover` is removed.

## Not run

- **Real Safari, Safari Technology Preview and iOS.** The scope's Safari read of the dark Button rule stays with the owner.
- **WebKit builds other than 2311** (2287, 2370, 2388).
- **1x.** Every reading is at 2x.
- **The library build and its `dist` gates, the demo site, the browser test project, and the full unit suite.** The static read is over the demo bundle's built CSS, which compiles the same `src` styles through the same Tailwind pipeline. The critic built the library for round 1's cure (no `vSpecular-*` chunk); rounds 2 and 3 change no import.
- **The release head's readings.** `release/11.1.2` was read for applying only (above), and the browser readings are on `v11.1.1` with the colour-mix cure. Its commits since `v11.1.1` change 15 style files, none of them one this patch touches. Two sit near these cells: the reduced-motion layer (`a11y-overrides.css`) gains fades for tw-animate's enter and exit and for the disclosure chevron, and `toggle-group/styles.css` caps an item's width. Read from source, neither changes a rule these cells measure.
- **Consumers' own builds.** atlas's live line pins glass 10.1.0 and the others 11.1.0, so none can mount this cure without an adoption. Their cards and stateful Buttons were read as glass parts built with their configuration on the witness pages (`SITES.md`).
- **The GPU lane.** Every reading here is a computed value per frame, a pixel read or a layout read, none a frame cost, so the default lane stands.
- **The vertical dock** was not mounted. Its leading accent bar is the selected seat's own `::before` (`dock/styles/controls/touch-floor.css:100-118`), which on both trees wears the state light's mask, blend and opacity (round 1's critique, N2: close to invisible already on `v11.1.1`). With this patch it also fades with the state light under hover. Recorded for the dock redesign, which should give the bar its own paint.
- **A disabled held state still cuts** (`transition: none`), as on `v11.1.1`.
- **A Button held under touch** was read for the light (it keeps it, above), not for the press fill.
- **The open menu trigger hovered or pressed.** The trigger was read at rest and through its fades; hover and press were read on the `aria-pressed` Buttons. The hover and press arms do not name a state, so both read the same rules.
- **The register lint** (`driver/register-lint.pattern`) passes on `ROOT.md`, `SITES.md` and `harness/r3/`. Its one hit in `cure.patch` is a context line from `v11.1.1`'s own `alert/index.ts` (line 16 of the patch), which the patch does not change. No line the patch adds carries an id.

## Trees

- Deleted at the end of the round, readings taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/r3-base` and `trees/r3-cure`, each with its `dist-demo`, and the apply-check archives under `trees/r3-apply`. `cure.patch` on a `v11.1.1` archive rebuilds the cure, and `harness/r3/build-tree.sh` its pages.
- `trees/critic-r1` and `trees/critic-r1-*.txt` are not this seat's (they predate round 1's critic, who also left them), and are left as they are.

## Open questions

Round 2's open question (the fifth at 60 Hz) is ruled. One stands from round 2's critique (N1), unchanged by this round:

1. **The 3-level line rests on the build seat's page.** It holds on both of that page's layouts in both engines, by 0.03 at the narrowest cell. On round 2's critic's page, 200 px taller, the warm stripes fall elsewhere: the seat's own light-busy step there reads −8.69 in Chromium and −12.32 in WebKit, and the destructive primary stood +6.35 off it in WebKit. On the plain ground every Button passes on every layout read. The release train's Q-3 row predates round 2's ×1.1 step. Default: the line is read on the build seat's two layouts, as `RULING.md` names grounds and not layouts, and the step stays ×1.1.

