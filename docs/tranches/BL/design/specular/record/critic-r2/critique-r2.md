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
- **The snaps, re-read** (`witness.mjs` on my builds: Chromium dark plain and light busy; WebKit dark busy, below).
  - On `v11.1.1` the Slider fill, the spectrum thumb's ring, the Select trigger's image and the toggle tile's colour and image each move in one frame.
  - On the cure each runs 22 to 25 frames in Chromium.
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
- **On `v11.1.1`,** the glass Button carries `.glass-specular-track` (`Button.vue:122`), which sits in the state group (`material.css:355-376` on that tree).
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

  In light, a held Button gives back between 70% and 80% of its hover step, so the press reads as a release. In dark the press rung no longer moves. Its paint on `v11.1.1` was already at most 1.3 levels, but the mechanism is gone. Without reduced motion the press is the squish on both trees, and the fill rung does not move.
- **Fix.** Under reduced motion the press must step past what the hovered plate shows, in the press's direction:
  - in light, the press rung is the hover rung plus one step while hovered;
  - in dark, the press arm comes after the dark hover arm and mixes from the pressed rung.

  One way is to have the hover arm name its step (a local custom property), so the press rule adds `--glass-veil-step` to whatever rung is in effect.
- **Witness.** In a reduced-motion context, held minus hovered is negative in light and nonzero in dark, on four grounds, in both engines, for the primary, secondary and toned Buttons.

### Not blocking

- **N1. The 3-level line rests on one layout.**
  - **Margin.** On the build seat's page it holds by 0.03 levels at one cell (Chromium light busy, icon Button, 2.97). The ×1.1 factor was fitted on that layout and the dock-plate layout.
  - **The seat moves too.** On my page the viewport is 200 px taller, so the warm stripes fall elsewhere. The seat's own light-busy step reads −8.69 in Chromium and −12.32 in WebKit, and the destructive primary there is +6.35 off the seat in WebKit.
  - **What it means.** On the busy ground the line compares two plates standing on different stripes, and the seat alone moves 2.4 to 3.6 levels between engines. On the plain ground and the shared dock plate every Button I read passes in both engines.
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
  - `button/styles.css:248-252`: "the glass arms take the gleam LERP at the foot of this file". The patch deletes that rule.
  - `material.css:258-262`: "a bare glass rung / an un-armed Card / a glass Button at rest attaches ZERO animation tracks … The transition rides ONLY the WIRED + interactive surfaces". The shared box now declares an opacity transition on every rung and dock control.
- **N6. The toggle tile's ink still cuts.** `.control-surface`'s new list (`control-surfaces.css:100-104`) carries the fill and the background colour only. When a tile turns on, its ink (`--muted-foreground` to `--foreground`) and an invalid group's border colour change in one frame. This was so on `v11.1.1`, and it is not a hover. The Select trigger rides `transition-control`, which lists both.
- **N7. Two runs of mine overlapped** for about four minutes, against the machine law. The WebKit run took its lock at about 07:01 while my third Chromium cell run was going. Neither was refused or stopped. I started nothing else until the WebKit run ended.

### What I ran and what I did not

- **Ran,** all under `~/.claude/guard/guarded`:
  - **The two builds** (`tools/build-tree.sh`, the build seat's script on my page).
  - **The static reads:** `static-read.mjs` and `hover-before.mjs` on both builds.
  - **Chromium:**
    - `crit2.mjs` on four grounds, run three times while the Button cells were added (the last run's record is kept);
    - `state.mjs` and `gate3.mjs` on four grounds;
    - `witness.mjs` on dark plain and light busy.
  - **WebKit,** one run under the lock: `crit2.mjs`, `state.mjs`, `gate3.mjs` and `restdiff.mjs`, on four grounds.
- **Not run:**
  - real Safari, iOS, and WebKit builds other than 2311 (Q-11 ships the dark rule on the colour-mix lane's reading);
  - 1x;
  - the library build and its `dist` gates;
  - the shift gate (the build seat ran it in both engines);
  - vitest (I compared the build seat's records test by test);
  - the vertical dock;
  - consumers' own builds.

  Every consumer was read from source: atlas's live line `u/lv-atlas` (`da0528f`) and `sci-report` `origin/master` (`bbcbd503`), Home Assistant's `hassos/master` (`0185da0d7`), and the `origin/master` of value.js (`ad3a4df63`), keyframes (`9ede803f`), fourier (`8fa4188`), daraksha (`c2d0bb8`) and gaggle (`648b2b0`).
- **What to change for round 3:**
  - B1 and B2, each with its witness in both engines;
  - N3 and N5 in the record and the comments;
  - Q-3's two rows put to the orchestrator with N1's and N2's readings.
