# The capsule slot: critique

## Round 1

Critic seat, 2026-12-04 (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). I did not write the patch. I read DESIGN.md in full (with the orchestrator's calls of 09:07), ROOT.md, SITES.md, LANDING.md and `rows/M-26.patch` (sha256 `729f0796…`, 1559 lines) in full, and the base files each of them cites.

**Verdict: does not hold.** Six items block: two under Reduce Motion, two in the motion, and two in the records. Everything else I tried held, in both engines.

### What I ran

- **The base.** `release/11.2.0` at `908a3d985`, read with `git -C ~/Programming/.glass-release-1120` at the start of the round; it had not moved. GM-12 is `4fea6c25…`, the same bytes as `dock-rail/rows/GM-12.patch` and `cure.patch`, which dock-rail's LANDING.md names as its round 11. M-26 is therefore cut over the current GM-12, and nothing needs a re-cut yet.
- **My tree.** `trees/critic-r1` holds a `git archive` of `908a3d985` with docs/ left out, made its own git root with node_modules a link to the main checkout. It has three commits: the archive (`c78bcc7`), GM-12 (`adeeb02`) and M-26 (`6e085e9`).
  - M-26 applies on head plus GM-12, and not on the bare head.
- **Stacking.** This is `git apply --cached --check` in scratch indexes, over head plus GM-12 and over head plus GM-12 plus M-26.
  - None of the 20 live patches that touch M-26's files applies forward on either base. These are dock-hover, dock-frames, dock-safari, M-13, M-9, M-10, overflow, 64a, atlas-rows, GM-5, GM-8 and GM-4b.
  - The four that are in the release (dock-safari's landing, 64a, GM-8 and GM-4b) still reverse-apply with M-26 on.
  - That matches LANDING.md. My recount of the hunks that meet GM-12's changed lines agrees too: hunks 5 to 13 of `dockMorphMeasure.ts`.
- **Units.** `vitest run --maxWorkers=2 tests/components/custom/dock/` on my tree: 38 files, 343 passed, 1 expected fail, 1 skipped.
  - With the one new condition in `useDockState.ts` reverted, the capsule file's "open, the pointer that leaves after a capsule press takes the idle window" fails (1 of 13). The test bites.
- **Browser.** My witness page is the build seat's `tools/slim`, extended with three things:
  - a `#persistent-end` twin of the capsule's seats (`pe=1`);
  - no `#collapsed` (`nocol=1`), right-to-left (`rtl=1`) and vertical (`orient=vertical`);
  - the demo's own `capsule.stage.vue` (`stage=centred|end`).

  It was built from my tree into `critic-dist`, plus one build with the condition reverted (`critic-dist-revert`).
  - Every run was headless and under `guarded`; WebKit ran under `--exclusive webkit`.
  - Each run used one browser and a new context per cell, both closed in `finally`.
  - Motion frames were read on Playwright's held page clock, one 16 ms step a frame, which also steps GM-12's fade.
- **The demo site.** A Vite dev server over my tree (port 5471, its own cache dir, `guarded --timeout 8`), read by one Chromium run at 1440 and 390, then stopped.
- **The consumers.** `git grep` at origin/master of sci-report, value.js, keyframes.js, fourier-analysis, daraksha, gaggle and hassio-config for `#capsule`, `v-slot:capsule`, `dock-capsule`, `data-capsule` and `--dock-capsule`: no hit in any of them. atlas's live line `~/Programming/.u-build/lv-atlas` is not on disk. The invitation (`~/Programming/wedding`, branch `refine` at `9c09cae`; there is no origin/master) and the tracker (`~/Documents/wedding-venue-scout/dashboard`, not a git repo) were read as SITES.md describes them.
- **Readings.** All of them, with the probe and the page, are in `readings/critic-r1/`.

### Blocking

1. **Under Reduce Motion the pair's shadow changes in one frame.**
   - **What happens.** On the first frame of the fade the root takes its new box and keeps its shadow, so the cast jumps:
     - its outline goes from 150 px to 400 px (end placement) or to 510 px (centred);
     - its strength goes from the folded `0 0 12px` at 12 % to the open `0 0 20px` at 14 %.

     A fold is the same, backwards.
   - **Engines.** Chromium and WebKit, 1440, light (`chromium-rm.json`, `webkit.json`).
   - **Cause.** M-26's hunks 10 and 11 in `dockMorphMeasure.ts` (`box-shadow: capsule ? "none" : …` on the glass copies, `if (!capsule) root.style.setProperty("box-shadow", "none")`) take away GM-12's hand-off.
   - **The bite.** On the same page with no capsule (`cap=0`), the root's shadow is `none` for every frame of the fade, and the two glass copies carry the old and the new cast as they cross.
   - **What it breaks.** The 11.2.0 gate G-5 ("nothing changes in one frame, with Reduce Motion off and on") and the owner's rule that nothing changes instantly.
   - **The cure.** Keep the hand-off and give it the pair's outline. Two shadow-only copies, one at the root's old box and one at its new box with the root's corner, fade out and in on GM-12's clock, and the root's shadow is `none` for the fade. One cast for the pair still holds on every frame.
2. **Under Reduce Motion, in the end placement, the capsule's glass thins at mid-fade.**
   - **What happens.** In the end placement (the one SITES.md advises for the invitation), the old body's glass copy fades from 1 to 0 over the capsule's area while the capsule's plate fades from 0 to 1 over the same area. The two compose to 1 − p(1 − p): three quarters at mid-fade.
   - **Pixels.** I read them from pixels on a 6 px band of the capsule plate clear of its seats (Chromium, 1440, `chromium-rm-band.json`). The spread of the striped page under it:
     - expand: 1.0 at rest, 5.6 at frame 4, 0.8 at rest;
     - fold: 0.8, then 5.3, then 1.0.

     A quarter of the unblurred page shows through, as the raw stripes' spread (about 24) predicts.
   - **WebKit.** The strengths are the same (0.55 and 0.45 at frame 4). Playwright WebKit paints no blur in its captures (the band reads about 21 at full-glass rest), so its pixels can't show this.
   - **Centred.** The capsule's area was not under the folded pill, so it does not dip there.
   - **What it breaks.** DESIGN §3.6 binds the capsule to GM-12's region rule, under which a place that stays covered never dims. dock.css itself gives the same reason for lerping the plate's ink rather than crossfading two layers (`a + b − ab`).
   - **The cure.** Treat the capsule plate's box as part of the overlap GM-12 already holds.
     - On the expand, where the old body's box covered the capsule plate's box, the plate shows at full strength from the first frame, and the leaving copy is clipped out of that box.
     - On the fold, the capsule plate's copy holds where the new body covers it.
3. **The seam steps on the fold of a run that overflows.**
   - **What happens.** Open, the cut cap shows on the seam at 16 px. On the fold's first frame the seam corner is 28 px: 0.75 of its travel in one frame, where the brief's bound is a third.
   - **Where.** The build seat's own reading (ROOT.md, "What does not hold" item 1): 390 in both placements, the invitation's phone, in both engines. The demo's end variant at 1440 overflows too (note 3), so it shows the step there.
   - **Cause.** It is the base's step carried to the seam: a dock with no capsule steps 17.5 px to 28 px at its trailing corner. DESIGN §7 (the `run.css` cut-cap row) asked for the opposite, that an overflowing run's cut cap neither fight the neck nor step. This blocks unless the orchestrator rules the base's step out of this row's bound.
   - **The cure.** The one ROOT.md names: the measure writes the corner the plate shows as the fold arms, and the fold's seam is that corner × neck. Better, cure the step at its root in run.css for every dock, in whichever lane the orchestrator names.
4. **With no `#collapsed`, the dock's plate never paints under 24 px.**
   - **The posture.** DESIGN §5.6 binds it: the dock folds to its capsule, and on an expand the body grows out of the capsule's leading edge from nothing. The build seat did not read it.
   - **Cause.** `capsule.css` floors the plate's scale term: `--_dock-capsule-m: max(var(--_dock-main-m, 1), 0.06)`, used for `scale` as well as for the corners' divisors. That is 0.06 × 400 = 24 px.
   - **What it paints.** With the capsule alone as the folded face:
     - on an expand's first frame, the dock's plate lies 18.8 px over the capsule's plate;
     - over a fold's last six frames it lies 3, 10.8, 16.4, 20, 22.4 and 23.8 px over it, and the overlap is gone in one frame at the settle.

     Two glass plates over one area double the veil and the lens there. Read in Chromium and WebKit, 1440 (`chromium-postures.json`, `webkit-postures.json`).
   - **The cure.** Floor only the divisors in the counter-scaled radii, as run.css floors `--dock-size-scale`, and let the plate's own scale reach 0.
5. **LANDING.md understates the patch's state.**
   - It says one item does not hold. Under Reduce Motion the cast (ROOT item 3) and the dip (ROOT item 2) do not hold either; both are now read (blocking 1 and 2). Item 4 above is new.
   - `data-capsule` is a new public name (DESIGN §1: "a host may read it"), and it is in neither the README hunk nor the CHANGELOG line. The 11.2.0 gate asks for every new public name in the CHANGELOG.
6. **SITES.md, step 2 for the invitation.** "Your theme turn can listen on the `<nav>` in the capture phase instead." The invitation's turn is `@click.capture.stop.prevent="turnTheme()"`. Moved to the `<nav>` as written, it would turn the theme and cancel the press for every seat in the dock. The note needs the target test: only a click inside the switch, for example `event.target.closest('.theme-seat')`.

### What held, read here

Both engines, 1440 unless named, light unless named.

- **The seam's ink.** Relative colour over `light-dark()` resolves in both engines.
  - At rest the seam edges equal the other edges, light and dark: 8 % of the foreground.
  - Through an expand the seam's alpha is the top edge's × neck on every frame: 0.0012 against 0.050 at T 0.013, and equal from T 0.59. The seam corners are 28 × neck.
- **The tracker's dock (`:collapse="false"`).** The build seat did not read this posture in a browser.
  - It splits at rest: K 110 px at 390 and 102 at 1440, a gap of 8 px, the capsule's plate shown, the run ending at the dock plate's pad.
  - The root is `role="toolbar"` and the run claims none.
  - A press on the switch (a tap at 390, a click at 1440) moved the root and the capsule's plate 0 px over 150 frames (Chromium) or about 80 (WebKit), never folded the dock, and turned dark on.
- **A press, then the pointer leaving at once** (hover dock, opened from the summary). The dock stayed open for 1.5 s after the leave.
  - With the condition reverted it folded within 100 ms (Chromium, `chromium-leave-revert.json`). The witness bites.
  - The build seat's own browser cell for this pressed the gap after the switch, so its leave followed a press that is no seat's and could not bite. The unit test and this cell cover it.
- **A press on the switch while the expand is in flight.** The dock opened and stayed open, and the theme turned.
- **11.1.4's hover rule, folded.** The pointer resting on the capsule's block pad, or on its leading edge, never opened the dock in 1.3 s. On the summary's block pad it did.
- **The folded twin** (DESIGN's proof item, which the build seat did not run). `#capsule` against `#persistent-end` with the same two seats, 390 and 1440, light and dark.
  - The plate's computed paint (ink, lens, four edge colours, four corners, opacity, clip, scale, animation) is identical, and so is the root's shadow.
  - The capsule's plate is hidden.
  - The only differences are the two layout pixels the design names: the root 150 against 148, the seats 2 px later.
- **Right-to-left and vertical** (never read in a browser before).
  - The capsule stands at the inline start (right-to-left) or block end (vertical); the gap opens on the part, 8 px open.
  - The seam corners and seam edge are on the right sides; the run's clip lands the visible run on the dock plate's pad edge mid-morph.
  - The largest one-frame step is 0.13 of the painted extent's travel and 0.14 of the body's.
- **Both placements, in the demo's own stage.**
  - Held at the end, the capsule moved 0 px through the idle fold at 390 and at 1440.
  - Centred, it moved 100 px at 390 and 156 px at 1440.
- **The demo site.**
  - The dock section lists Capsule first.
  - `/dock/capsule` shows one live capsule dock (462 px at 1440, 340 at 390), a toolbar named "Cards, day and night, and the music", the one-line lede, the placement switch and the code. There were no page errors.

### Notes (not blocking)

1. **The dock with the slot unauthored.**
   - I did not re-run the per-frame identity witness. I read every unauthored path in the patch instead: each new JS branch is keyed on the region, the plate or `data-capsule`, and every rule in `capsule.css` on `[data-capsule]`.
   - Both `v-if` branches leave the one comment anchor, and `rootBindings` returns `$attrs` itself.
   - The build seat's witness, with its falsifier, stands.
2. **Unread here and by the build seat:**
   - the root's inset rims dropped on an open capsule dock, which DESIGN §3.4 asked to confirm in a capture;
   - a coarse 500 ms hold on a folded capsule seat;
   - keyboard focus on a capsule seat opening a hover dock.
3. **The demo's end variant at 1440 squeezes the dock.** Its row is `min(100%, 26rem)`, 416 px, under the open pair's 462 px. The open dock is cut to the row, its run scrolls, and it then takes blocking 3's step on every fold.
   - The README's own advice is a wrapper as wide as the open pair. A row of `min(100%, 30rem)` does it, and a CSS-only end row only needs to be at least that wide.
4. **LANDING.md's hunk table.**
   - The numbering is per file (`dockMorphMeasure.ts`), not across the patch; say so.
   - Hunk 16 (line 1344) is the run's clip. The hunk that carries the capsule's plate with its region is 15 (line 1312).
5. **The demo's dev server.** It logs an unresolved `@mkbabb/glass-ui/slider` import from `demo/stories/forms/slider.vue` when the server starts. That is not this patch's.
6. **My tree.** `trees/critic-r1` (41 MB, git-ignored) is still on disk: its deletion was refused by this session's permissions. Its readings are taken and kept in `readings/critic-r1/`, so it can go.

## Round 2

Critic seat, 2026-12-04, 12:05 to 13:15 EST (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). I did not write the patch. I read DESIGN.md in full (with the orchestrator's calls of 09:07), the build's round-2 ROOT.md, SITES.md and LANDING.md, and `rows/M-26.patch` (sha256 `28efbdb6…`, 13 files, +1539 −49) in full. This seat was started again partway through the round. The first start's readings were taken on the same two trees, and they are kept with the later ones in `readings/critic-r2/`.

**Verdict: holds after fixes.** The code held everywhere I pushed on it, in both engines. One item blocks, and it is in the records: the advice to hosts to style `.dock-plate` (SITES.md step 3 for the invitation, and two bullets in the patch's README hunk) breaks the seam's fade, and under Reduce Motion it breaks a per-body shadow. The cure is a few lines of text.

### What I ran

- **The base.** `release/11.2.0` at `b172fbfed` (rc.4), read with `git -C ~/Programming/.glass-release-1120` at the start of the round and again at 13:13; it had not moved. GM-12 is `5d289cf5…`, the same bytes as dock-rail's `rows/GM-12.patch` and `cure.patch` at both reads. M-26 had the same bytes at the end as at the start (`readings/critic-r2/M-26.as-read.patch`).
- **My trees.** Each is a `git archive` of `b172fbfed` with docs/ left out, made its own git root, with node_modules a link to the main checkout.
  - `trees/critic-r2b` holds the archive (`3937d51`) and GM-12 (`60c1a18`).
  - `trees/critic-r2` holds the archive (`0acb5cd`), GM-12 (`485b280`) and M-26 (`5dd12e4`).
  - M-26 applies on the head with GM-12, and not on the bare head.
  - `critic-r2`'s `src/`, its dock tests and its dock demo stories are byte-identical to the build seat's `trees/cut12`, so the build's readings on `cut12` are readings of these bytes.
- **Stacking.** I ran `tools/stack.sh` over `critic-r2b`'s two commits at 12:48 (`readings/critic-r2/stack-final.txt`; the same list as at 12:25).
  - It matches LANDING.md's list, with one addition: `slider-press/cure.patch` (`b83fefdf`) applies forward on the head with GM-12, and still applies with M-26 on.
  - My recount of the hunks that meet GM-12's lines (`tools/shared.py`) matches LANDING's table.
- **Units.** `vitest run --maxWorkers=2` on `critic-r2`, over the capsule test, the capsule fade test, GM-12's fade test and the lattice gate: 4 files, 57 passed, 1 expected fail (`vitest-capsule.txt`).
- **Browser.** I used the build seat's witness page (`tools/slim`) and probe, copied to `tools/critic-r2/` and built into each tree. I added five cells:
  - `hostedge`: a host border on `.dock-plate`, against a control;
  - `hosttoken`: the same colour through the dock's edge tokens;
  - `inflight2`: a press on the switch mid-expand, in both placements, recording what the press landed on;
  - `idle` and `gap390`.

  Every run was headless and went through `guarded`: Chromium's headless shell, and WebKit under `--exclusive webkit`. Each run used one browser and a new context per cell, both closed in `finally`. Motion frames were read on the held page clock, one 16 ms step a frame. The runs and their exit codes are in `run.log` and `run4.log`.

### Blocking

1. **The host rules on `.dock-plate`.** This covers SITES.md's step 3 for the invitation, and two of the README hunk's bullets: "Both bodies are `.dock-plate`s, so a host rule on `.dock-plate` (a border, …) paints both" and "A host that wants a shadow under each body puts it on `.dock-plate`." ROOT.md repeats the second, under "What a capture shows".
   - **The border.**
     - capsule.css draws the seam's edges in the components layer: `border-inline-end-color` on the dock's plate, and the capsule plate's start edge, each at the edge colour × the neck.
     - A host `border` on `.dock-plate` wins over that rule, whatever its specificity: from Tailwind's utilities layer, as the invitation writes it, or unlayered. The seam's edges then paint at the host's full colour from the first frame of every expand.
   - **Read** (`chromium-hostedge.json`, and `webkit-r2.json` for Playwright WebKit). The probe used the held clock, the end placement and the static backdrop, at 390 and 1440, light and dark. The border is the invitation's, `1px solid`, with `rgb(150 120 110)` standing in for its `--rule`.
     - At T 0.013 the seam edge's alpha is 1, against the control's 0.0018.
     - A 12 px strip across the seam shows a 1 px line at 125.7 on a page of 233.6 (light) and 125.7 on 40.8 (dark), on each of the first three frames.
     - The control's strip moves 0.7 levels or less on the first frame.
     - WebKit reads the same: alpha 1 against 0.0018, and the line at 125.7 on 233.0 (light) and on 39.8 (dark) for the first three frames.
   - **The fold.** By the same rule, the seam's edges stay at the host's full colour to the fold's end. The capsule plate's leading edge, inside the folded pill, then goes in the frame the plate is hidden. I did not read the fold frame by frame.
   - **The cure for the border, read** (`chromium-hosttoken-inflight2.json`, and `webkit-r2.json`). The same colour, given to the dock's own edge tokens on `.glass-dock`:

     ```css
     .glass-dock {
         --dock-plate-expanded-border: var(--rule);
         --dock-plate-collapsed-border: var(--rule);
         --dock-plate-border-width: 1px;
     }
     ```

     Both seam edges then follow the neck, in both engines: alpha 0.023 at T 0.013, 0.17 at 0.094, and 1 from 0.59. On the first frame the strip moves 2.2 levels (light) and 2.5 (dark) in Chromium, and 2.4 and 2.0 in WebKit.
   - **The shadow.**
     - Under Reduce Motion beside a capsule, the fade sets both live plates to opacity 0. It sets every copy's `box-shadow` to `none` except the two cast copies, which carry the root's shadow (`dockMorphMeasure.ts`: `copy()`, and the stand-down after `enter`).
     - So a shadow that a host puts on `.dock-plate`, as the README suggests for a shadow under each body, is gone on the fade's first frame and back on the frame after its last.
     - I read this from the code, not in a browser.
   - **What it breaks.** The rule that nothing changes instantly, and DESIGN §3.4 ("The seam side of each body takes that ink multiplied by the neck"). SITES.md leads the invitation into the border case as written.
   - **The cure (records only).**
     - **SITES step 3.** Move the background and the backdrop filter to `.dock-plate`. Take the border off `.glass-dock`, and give its colour to `--dock-plate-expanded-border` and `--dock-plate-collapsed-border`, with `--dock-plate-border-width: 1px`, on `.glass-dock`.
     - **The README bullet.**
       - Name those tokens as the way to colour the edge; today they are named only in dock.css's comment.
       - Say that a `border` or `border-color` on `.dock-plate` overrides the seam's fade.
     - **The per-body shadow.** Drop the line from the README and from ROOT.md, since the design's call is one cast from the root. The other way is to have the fade's glass copies carry the plate's own shadow; I'd drop the line.
     - **The witness.** The `hosttoken` cell can serve if the build seat wants one.

### What held, read here

Chromium unless named; 390 and 1440, light and dark, unless named.

- **The dock with the slot unauthored** (`ident`). I compared `critic-r2b` with `critic-r2`, `cap=0`, with motion and under Reduce Motion: 81 frames a cell (the rest, a 40-frame expand and a 40-frame fold).
  - Every frame is the same in all 28 cells: the default dock, a `#persistent-end` dock (`pe=1`), a press dock with the static backdrop, and a vertical dock (1440).
  - The frames do move (37 distinct with motion, 21 under Reduce Motion), so the comparison has something to compare.
  - Playwright WebKit, the default dock (`webkit-r2.json`): the same, 0 differing frames in all 8 cells. The `pe`, static and vertical variants were read in Chromium only.
- **Round 1's six items are cured.**
  - **The cast under Reduce Motion** (`chromium-rm-static.json`, end and centred).
    - The root's shadow is `none` for the fade.
    - The old cast fades 1 to 0 at the root's old box while the new one fades 0 to 1 at its new box, and the two sum to 1 on every frame. The largest step is 0.13.
    - There is no frame with two casts and none with no cast, and no glass copy carries a shadow.
  - **The capsule's glass at mid-fade.**
    - I read the hold and the cuts in the code (`fade()`: `pairOf`, `capsuleBodyOf`, `clipOut` over a list) and in the capsule fade test.
    - The pixel band is the build seat's (ROOT.md: 0.75 to 1.15 on every frame).
  - **The seam on an overflowing fold** (`chromium-phases.json`, `chromium-phases-static.json`). At 390, and at 1440 end, the seam rests at the cut cap's 16 px, and it rises from 0 and falls back to 0 with the neck. The largest one-frame share of any travel is 0.151 (the run's visible end, a fold at 390 end, static).
  - **The plate's floor with no `#collapsed`.** `capsule.css` keeps the floor in the corners' divisors, and the plate's `scale` is unfloored. The build's `chromium-nocol.json` and `webkit-nocol.json` read 0 px overlap.
  - **The records.** `data-capsule` is in the README hunk and in LANDING's release-note line. SITES step 2 now tests the target (`closest(".theme-seat")`).
- **The morph** (`phases`, live and static backdrop, both placements). Every check is within 0.01 px:
  - the gap against the part;
  - the seam against the neck;
  - the capsule plate against its region;
  - the dock plate's start against the root;
  - the run past the plate;
  - the bodies' overlap.

  The largest step share is 0.151. Held at the end, the capsule travels 0 px; centred, it travels 104 px (390) and 180 (1440).
- **A press never folds or moves the dock.**
  - Press dock at 390 by touch, hover dock at 1440 by mouse: the theme and song seats moved 0 px over 109 to 131 frames, none folded, and the theme turned.
  - The pointer resting on a folded capsule for 185 frames neither opened nor moved the dock.
  - Presses in the gap, between the seats, and on the capsule's trailing and block pads and the dock plate's trailing pad (`gap390`, both placements) moved 0 px and folded nothing.
- **A press mid-expand** (`inflight2`, 1440).
  - In the end placement, light and dark, the press lands on the switch, the theme turns, and the dock stays open on every frame.
  - Centred in light, the seat was moving (it travels 180 px), so the press went down on the capsule's region and the click on `.dock-controls`. Nothing turned, and the dock stayed open.
  - Playwright WebKit (`webkit-r2.json`) reads the same: the press lands in three cells and the theme turns. Centred in light, the press went down and up on the moving capsule's region, nothing turned, and the dock stayed open on every frame.
- **The pointer leaving after a capsule press** (hover dock, 1440).
  - `leave`: the dock is open at every sample for 1.5 s after the leave.
  - `idle`, which ROOT.md lists as not run: the dock is open at every sample up to 5.5 s after the leave and folded at 6.05 s (light) and 6.08 s (dark), so the press hands the pointer to the idle window and the window closes.
- **11.1.4's hover rule, folded** (`pad`): resting on the capsule's pad or leading edge does not open the dock; resting on the summary's pad does.
- **Keys.** Folded, Tab goes summary, then switch, then out: the seats have one stop. Shift+Tab onto the switch opens a hover dock in that frame, and focus is still on the switch 900 ms later. ArrowLeft from it crosses the gap to `stay`.
- **The tracker** (`:collapse="false"`).
  - The root is `role="toolbar"` and the run claims none.
  - `--dock-capsule-px` is 110 px at 390 and 102 at 1440, with a gap of 8.
  - A press on the switch moved nothing over 150 frames, folded nothing, and turned the theme.
- **The folded twin** (`#capsule` against `#persistent-end`). No computed difference. The roots are 150 against 148 px, the capsule's plate is hidden, and the shadows are equal.
- **The demo's stage.** One dock, `role="toolbar"`, named "Cards, day and night, and the music". The end row is 480 px for a 462 px pair, so round 1's note 3 is cured in the stage.
- **The invitation's code.** `src/parts/SiteDock.vue` and `src/styles.css` are unchanged between `9c09cae` (SITES.md's read) and `refine`'s head now (`ce4dbc1`). SITES' other steps still describe it.

### Notes (not blocking)

1. **SITES, the tracker's step 4.** `collapse="open"` also arms the idle window, so the dock folds itself about six seconds after the pointer and focus leave it. The tracker's own comment in `NavDock.vue` gives that as the first reason for `:collapse="false"`, and M-26 cures only the second (a tap on the switch counting as a press outside). One clause would say so.
2. **LANDING.md.**
   - It does not mention the `.bundle-ratchet` rebind M-26 will need when it lands (+1539 lines, a new stylesheet). dock-rail's LANDING notes the same for GM-12.
   - Its list of patches that apply forward lacks `slider-press/cure.patch`.
3. **`#capsule` with `#persistent-end`.**
   - The end region sits in a different `v-if` branch with the slot and without it (`GlassDock.vue`, the `v-else-if="$slots.capsule"` template). A host that toggles `#capsule` at run time remounts the `#persistent-end` region, and a focused seat there loses focus.
   - This adds to ROOT.md's carried item 3 (a capsule first rendered after mount).
4. **Unread.**
   - The live backdrop's lens where the two bodies join, at an expand's first frames: the striped page cannot show it.
   - A per-body host shadow under motion: the dock plate's `scale` would squeeze the shadow's blur along the axis.
5. **The demo's end snippet.** The code shown for the end placement has no row width. The stage itself has one (30rem), and the capsule still holds still, so this is acceptable as written.
6. **My trees.** The readings from `trees/critic-r2` and `trees/critic-r2b` (29 MB each, node_modules a link) are taken. Their `rm -rf` by literal path was refused by this session's permission check, so both are still on disk. They are logged as not deleted in `~/.dev-logs/disk-reclaim/DELETED.tsv` and can go with no loss.
7. **The WebKit run.** It queued behind other sessions' WebKit runs for the lock from 12:39 to about 13:03 and ended at 13:05 with exit 0. An earlier queued attempt (12:27) was one I stopped myself (exit 143, in `run4.log`) so that it would not overlap a Chromium run; it never started.

## Round 3

Critic seat, 2026-12-04, 14:31 to 15:21 EST (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). I did not write the patch. I read DESIGN.md in full (with the orchestrator's calls of 09:07), the build's round-3 ROOT.md, SITES.md and LANDING.md, and `rows/M-26.patch` in full (sha256 `6af83e43…`, 13 files, +1545 −49, 49 hunks, the counts LANDING gives; kept as read in `readings/critic-r3/M-26.as-read.patch`). Against round 2's patch only the README's capsule hunk differs, as LANDING says.

**Verdict: holds after fixes.** The capsule's identity when unauthored, its motion, presses, keys and placements held everywhere I pushed on them, in both engines, and the round's cure (the border through the dock's edge tokens, the shadow on the root) holds with the invitation's own rule token, which no earlier cell used. Two items block. The first is code and is not this patch's to cure alone: under Reduce Motion, in the static backdrop mode the invitation uses, by day, the capsule's plate takes its veil's whole change on the change's first frame. That is GM-12's fade, and nothing has carried it to the dock-rail lane: GM-12's round-14 row, written at 14:55 during this round, does not touch it. The second is in SITES: the tracker's step 3 leaves out what taking the `role="group"` div out costs the tracker's seats. GM-12's row also moved under M-26 during this round (note 1), so M-26 needs a re-cut in any case, and it is not a mechanical one.

### What I ran

- **The base.** `release/11.2.0` at `b172fbfed` (rc.4), read with `git -C ~/Programming/.glass-release-1120` at 14:33 and again at 15:20; it did not move. GM-12 was `5d289cf5…` (`rows/GM-12.patch` and `cure.patch`) at 14:33, the bytes M-26 is cut over (`readings/critic-r3/GM-12.as-read.patch`). At 14:55 the dock-rail lane wrote its round 14 to both files (`ed6f8fa8…`, kept as `readings/critic-r3/GM-12.r14.as-read.patch`); every reading below is over `5d289cf5…`, and note 1 says what the new row means for M-26.
- **My trees** (`tools/tree.sh`), each a `git archive` of `b172fbfed` with docs/ left out, its own git root, node_modules a link to the main checkout's:
  - `trees/critic-r3b`: the archive (`a348d11`) and GM-12 (`897bce5`);
  - `trees/critic-r3`: the archive (`fb13090`), GM-12 (`4c0e19b`) and M-26 (`682f5ec`). M-26 applies on the head with GM-12 and not on the bare head.
- **Stacking** (`tools/stack.sh` over `critic-r3`'s two lower commits; `readings/critic-r3/stack.txt`): line for line the build's `readings/r3/stack.txt`. The 22 other patches that share a file with M-26 apply forward on neither base, `dock-safari/landing-11.1.3.patch` reverse-applies with M-26 on, and the six that apply forward on the head with GM-12 (`slider-press/cure.patch`, the sheet lane's `cure.patch` and `rows/mb-08.patch`, `blob-1112/row-122.patch`, the surfaces lane's `lf2.patch` and `r64c.patch`) share no file with M-26 and still apply with it on. Over GM-12's round-14 row M-26 does not apply (`dockMorphMeasure.ts:807`; note 1).
- **Units** (`vitest run --maxWorkers=2 tests/components/custom/dock/` on `critic-r3`, under `guarded`; `readings/critic-r3/vitest-dock.txt`): 39 files, 348 passed, 1 expected fail, 1 skipped, the build's figures. Two falsifiers in my tree, each reverted with `git -C` after its run:
  - the root's claim dropped (`role: attrs.role` in `rootBindings`): "the pair is one toolbar under the dock's name" and "a vertical pair is a vertical toolbar" fail (`falsify-role.txt`);
  - the capsule's seats dropped from the roving set (`rovingSet` returns the run's alone): "open: one stop, the arrows cross the gap…" and "folded: … the stop stands among the capsule's seats" fail (`falsify-roving.txt`).
- **Browser.** The build's witness page and probe, copied to `tools/critic-r3/`, with the trees' paths and three cells of mine (`realrule`, `presstap`, `restcap`), and a fourth (`grp`) on a variant of the page built to `trees/critic-r3g`. Every run was headless and under `guarded`: Chromium's headless shell, and Playwright WebKit under `--exclusive webkit`. One browser per run, a new context per cell, each page, context and browser closed in `finally`; no server (Playwright's router serves each tree's page). The frame-by-frame cells (`ident`, `rm`, `veil`, `realrule`) step the held page clock, 16 ms a frame; `phases` samples the page's own clock; the pointer and key cells run in real time. The chains are `tools/critic-r3/chain.sh` and `chain2.sh`; the times are in `readings/critic-r3/chain.log`.
  - Chromium, 14:41 to 14:50, exit 0: `realrule`, `presstap`, `restcap`, `ident`, `phases`, `rm`, `press`, `keys`, `pad`, `leave`, `stage`, `twin`, `veil` at 390 and 1440, light and dark; 77 cells, no error (`chromium.json`, `chromium-sum.txt`, `chromium-veil-sum.txt`).
  - WebKit, 14:50 to 15:02, exit 0: the same cells but `pad`, `leave`, `stage` and `twin`; 67 cells, no error (`webkit.json`, `webkit-sum.txt`, `webkit-veil-sum.txt`). It waited on the machine's WebKit lock from 14:50 to about 14:55.
  - Chromium, 15:02 to 15:16, exit 0, most of it waiting for a browser slot: `grp` (`chromium-grp.json`).
  - WebKit, 15:16 to 15:20, exit 0: `phases` on the held clock, one 16 ms step a frame (`PHASES_HELD=1`; `webkit-phases-held.json`, `webkit-phases-held-sum.txt`).
  - No run was refused or stopped.
- **Consumers**, read only, `git grep` at origin/master for `#capsule`, `v-slot:capsule`, `dock-capsule`, `data-capsule`, `--dock-capsule`, `slot="capsule"`: no hit in sci-report (`bbcbd503`), value.js (`b447e4304`), keyframes.js (`fae4b7c4`), fourier-analysis (`8fa4188`), daraksha (`2ae018b`), gaggle (`648b2b05`) or hassio-config (`a820751bb`). atlas's live line `~/Programming/.u-build/lv-atlas` is not on disk.
- **The two sites**, as SITES describes them. The invitation, `~/Programming/wedding` at `refine` (it has no origin/master), read at `f2a65dc` and again at `4f3dc6d` (15:21). Since round 2's read (`ce4dbc1`), `SiteDock.vue` and the `site-dock` rules did not change; `src/theme.ts` changed in its crossing and its sky's turn (`d9f3376`, `4f3dc6d`), and `turnTheme` and `watchTheme` are still as step 2 needs them. The tracker, `~/Documents/wedding-venue-scout/dashboard/src/components/NavDock.vue` (not a git repository; file dated Dec 2 22:38).
- **The records** pass `register-lint.pattern`, and no added line of the patch carries an internal id.

### Blocking

1. **Under Reduce Motion, in the static backdrop mode, the capsule's veil changes in one frame.**
   - **What happens.** By day, on the change's first frame, the band in the capsule's plate goes the whole way from the folded tier to the open one, and back on a fold: 9.46 of 9.46 levels, expand and fold, at 390 and at 1440 (Chromium, `veil`; the capsule's band reads 234.27 at the folded rest and 224.81 from the first frame on). The dock's own plate steps 9.46 of 17.95 on a fold's first frame. By night it is the same shape and small: 1.5 of 1.5 on the capsule's plate. With the live backdrop the same bands ease (the capsule's at most 1.65 of 7.87, the dock's 2.76 of 17.58). WebKit reads the same shape: by day the capsule's plate takes 7.83 of 7.83 levels on an expand's first frame (390) and 8.43 of 8.43 on a fold's (1440), GM-12 alone steps 7.63 of 11.93 on a fold (1440), and by night the capsule's plate takes 0.28 of 0.28.
   - **Whose.** GM-12's. With no capsule, GM-12 alone (`critic-r3b`) steps the dock's plate 9.01 of 11.02 (1440) and 9.57 of 12.69 (390) on a fold's first frame in the static mode, and `critic-r3` with the slot unauthored reads the same to the hundredth. The capsule's plate shows the whole change because M-26's hold covers its whole box for the fade.
   - **Why, read in the code.** The static plate's veil is a `background-image` over `--card` (adaptive-legibility.css:92-96), and its alpha follows `--dock-expand-t`, which lands in one frame under reduced motion. GM-12's paint record in `first()` takes `background-color`, `border-color` and `backdrop-filter`; M-26's `bodyOf` takes the same three, and the hold (file hunk 14) eases `background-color` and `backdrop-filter`. In the static mode the background colour is `--card` in both postures, so the hold eases nothing, and every copy, a clone of the plate under the live root, paints the new tier from the first frame.
   - **Who meets it.** The invitation: the static mode, and the end placement SITES advises, where the hold covers the capsule. Reduce Motion is the owner's own check.
   - **The routing.** ROOT.md says the cure goes to the dock-rail lane. That lane's brief (`driver/bl-1120-dock-rail-r13.js`) does not name the static backdrop, and its round-14 row (`ed6f8fa8…`), written at 14:55, changes the fade's strength to a filter and leaves the veil where it was. Nothing has carried the finding there.
   - **What it breaks.** The rule that nothing changes instantly, the 11.2.0 gate G-5 under Reduce Motion, and DESIGN §3.6's held glass. The README hunk and LANDING's release-note line say each body's glass is "held at full strength wherever the glass covers the same place", which in the static mode holds its strength and not its tint.
   - **The cure.** The orchestrator puts it in the dock-rail lane's next round: the fade carries the static plate's tier, so a leaving copy keeps the tier it painted and the hold moves from the old tier to the new on the fade's clock. `--dock-expand-t` is not a registered property and a gradient image does not interpolate, so neither goes into the hold's keyframes as it stands; the way is that lane's to choose. M-26's `bodyOf` and its hold take the same addition in the re-cut, and the `veil` cell is read again on it in both engines.
2. **SITES, the tracker's step 3, leaves out what the group does.**
   - SITES says: "For the toolbar role and the one name, take out the `role="group"` div around the page seats, so every child of the run is a declared seat. Until then the dock works as it does now and claims no role."
   - The tracker's own comment gives the div a job: its seats "are set in a group as glass-ui's demo sets them, so each is its own words wide and the run's mark sits on it" (`NavDock.vue`, lines 8 and 9). The run's open-seat rule reaches only its direct children: run.css widens the current one to `--dock-open-seat`, three pitches by default (run.css:123-126 and 580-583), and tweens every direct child's extent on the dock spring (603-608). Inside a `display: contents` group the seats are not direct children, so neither rule reaches them. glass-ui's own nav demo wraps its tab seats the same way (`demo/stories/dock/nav.stage.vue:110`).
   - **Read** (`grp`, Chromium, 1440, light and dark; `chromium-grp.json`). The witness page with tab seats that carry words, as the tracker's do from 1120 px, in the tracker's posture (a capsule, never folding). With the seats in a `contents` group: no role anywhere, six Tab stops, and each seat its own words wide (The day 110.2 px, Photographer 152.3) whichever is current. Without the group: the root is a toolbar with one stop, and the current seat is 136 px whatever its word. The day grows from 110.2 to 136, and Photographer, made current, narrows from 152.3 to 136 and its word overflows the seat.
   - **The cure (records only).** Step 3 says what the group does, and gives both choices. Keeping it, the page seats stay their own width and keep their own Tab stops, the capsule's two seats are one stop, and the pair claims no role. Taking it out, the pair is one toolbar with one stop, and the current page's seat takes the run's open width from 1120 px up. The tracker's `--dock-open-pitches: 1` already holds it to one seat below 1120 px. As written, Mike would find the change on his desktop dock.

### What held, read here

Chromium and WebKit, 390 and 1440, light and dark, unless named.

- **The invitation's own rule token** (`realrule`, new). Its rule is a relative colour of a registered colour, with its alpha a registered number (`oklch(from var(--gilt-body) l c h / var(--rule-alpha))`); its own tokens file says it keeps colour mixing one level deep, and dock.css notes that a mix of two translucent mixes takes down Playwright WebKit. Given to the dock's edge tokens as SITES step 3 says, it goes through the plate's `color-mix` and the seam's `rgb(from …)`:
  - Chromium: on every frame of an expand and a fold each seam edge's alpha is the top edge's × the neck, worst difference 0; 0.0127 against 0.55 at T 0.0127 by day, 0.0104 against 0.45 by night; at rest both edges 0.55 or 0.45, 1 px, and the same colour as the literal stand-in the build used (`color(srgb 0.5697 0.4157 0.0447 / 0.55)` by day);
  - WebKit: the same to the sixth place (0.012724 against 0.55, 0.010411 against 0.45, worst difference 0), the colour the same as the literal's, 1 px, and the page alive at the end of every cell.
- **The dock with the slot unauthored** (`ident`, `critic-r3b` against `critic-r3`, `cap=0`, with motion and under Reduce Motion, the rest and 40 frames each of an expand and a fold): 0 of 81 frames differ in every cell, the DOM, every element's computed style and box. The frames do move: 37 distinct with motion, 21 under Reduce Motion (18 of them in the fade). WebKit: the same, 0 of 81 in all 8 cells, with 37 and 21 distinct frames.
- **The four phases** (`phases`, centred and held at the end, the page's own clock). Every check within 0.008 px: the gap against the part, the seam against the neck, the capsule's plate on its region, the dock plate's start on the root, the run never past the dock's plate, the bodies never over each other. The largest one-frame step is 0.146 of its travel (the run's visible end, a fold at 1440 centred). The capsule travels 0 px held at the end, and 104 (390) and 180 (1440) centred. The seam rests at the cut cap's 16 px where the run overflows and at 28 where it fits. In WebKit four readings on its own clock passed a third (note 7); on the held clock, 16 ms a frame, every share is under a third: at most 0.279 (the run's visible end on a fold), the seam 0.248, the gap 0.244, the root 0.133; every position check within 0.009 px.
- **Reduce Motion, the live backdrop** (`rm`): 9 frames of fade; the root's shadow `none` for the fade; the old cast falls 1 → 0.065 as the new rises 0 → 0.935 and they sum to 1 on every frame, largest step 0.13; no frame with two casts or none; no glass copy with a shadow; the capsule's seats never below their rest 0.8; the capsule's plate stood down for the fade and back at its end. WebKit: the same on every row.
- **A press, a tap and a switch on the capsule never fold or move the dock.**
  - `press` (the build's): the open press dock at 390 by touch, a tap on the switch then the song: 0 px over 131 and 123 frames, never folded, the theme turned. The hover dock at 1440: the pointer resting on the folded capsule 186 frames, 0 px, not opened; opened from the summary, a press on the switch and one in the gap (which hit-tests as the root), 0 px, open; the pointer leaving after them, open for the 187 frames read. WebKit: the same, 0 px over 54 to 96 frames.
  - `presstap` (new; FROM-TRACKER section 6's posture folded): a folded press dock at 390 by touch. A tap on the switch turns the theme and leaves the dock folded and still (0 px over 114 frames); so does a tap on the song. The summary's tap opens it, a tap on the switch then keeps it open and still (0 px, 111 frames) and turns the theme, and a tap outside folds it. WebKit: the same, 0 px over 58 to 60 frames.
  - `restcap` (new): the hover dock at 1440, opened from the summary. After a press on the song, the pointer kept on it for 8 s, then in the gap for 8 s: open at every one-second sample, 0 px over about 965 frames each. Once it leaves, the dock folds on its own window (open at 1 to 5 s, folded from 6). Centred and held at the end. WebKit: the same, 0 px over about 485 frames each.
- **11.1.4's hover rule** (`pad`, 1440): the pointer resting on the capsule's block pad or its leading edge does not open the folded dock; on the summary's pad it does. `leave`: after a press on the switch, a leave at once leaves the dock open at every sample over 1.5 s.
- **Keys** (`keys`, 1440). Folded: one stop among the capsule's seats (Tab goes summary, switch, out; Shift+Tab back). Open: one stop for the pair; the arrows run day to stay, cross the gap to theme and song, and stop at song (no wrap); Home and End are day and song; Escape on song folds the dock with focus kept on song, which is then the folded stop. The root is `role="toolbar"`, named "Cards, day and night, and the song", and the run claims no role. On the hover dock, Shift+Tab onto the folded switch opens it in that frame, focus still on the switch 900 ms later, and ArrowLeft crosses to stay. WebKit gives the same sequence, key for key, in both cells.
- **Both placements in the demo's own stage** (`stage`): one dock, `role="toolbar"`, "Cards, day and night, and the music". Held at the end, the capsule travels 0 px through the idle fold at 390 and 1440 (the 1440 row 480 px for a 462 px pair); centred, 100 px at 390 and 156 at 1440. At 390 the open pair is cut to the stage's 330 px row and its run scrolls.
- **The folded twin** (`twin`): `#capsule` against a `#persistent-end` twin, folded at rest: no computed difference in the plate's paint, the shadows equal, the capsule's plate hidden, the roots 150 against 148 px.
- **The invitation's theme turn** (SITES step 2). The site already takes the switch's click at the window in the capture phase (`watchTheme()`, `src/theme.ts`), but binds it only where its Home stage mounts, while the dock mounts on every page (`App.vue`). So the step's `<nav>` handler is needed on a first load elsewhere, and on Home the window's listener stops the click first: one turn either way.
- **SITES step 3's other claims**: the invitation's `--card` is its `--plate` (`src/styles.css:115`); its border, background colour, backdrop filter and shadow sit on `.glass-dock` as described (`@utility site-dock`); and `--dock-plate-border-width` is declared on the root (shell.css:137), so the site's value on `.glass-dock` reaches the plates. The `999px` radius it keeps on `.glass-dock` reaches only the root's outline, the cast: both plates' capsule corners are declared on the plates.
- **Semver.** New public names: the `#capsule` slot, `--dock-capsule-gap` and `data-capsule`. No prop, emit or exposed member; `useDockRun` and `useDockExpandedSize` are not exported. The classes `.dock-capsule` and `.dock-capsule-plate` and the inline lengths appear only with the slot authored; the keyframes are `gl-`-prefixed beside run.css's, and the lattice gate names them.

### Notes (not blocking)

1. **GM-12's round-14 row and the re-cut.** At 14:55 the dock-rail lane wrote `rows/GM-12.patch` and `cure.patch` as `ed6f8fa8…`. It is round 12's row with the change in that lane's build tree `b14-cure`: the new row, and round 12's row with that change as I read it at 14:56, give one tree (`dc7d7a2f…`). At 14:36 the change differed only in its README sentence. M-26 does not apply over it (`dockMorphMeasure.ts:807`, file hunk 8), and with `-3` it merges with conflicts in that file only. The re-cut is more than text:
   - the fade's strength is now a filter, and `fadeIn(el, from = 0)` and `fadeOut(el, from = 1)` take the start where round 12's `fadeIn(el, to = strength)` took the end. M-26's `fadeIn(castIn, 1)` would compile and start the new cast at full strength beside the old one, two casts for the fade;
   - the plate's stand-down is now `visibility: hidden`, and the copies follow the plate's opacity each frame, so a host's fade of the dock goes on under the fade (that lane's round-13 B2). M-26's `capsulePlate.style.opacity = "0"` and its removal would hold the capsule's plate off a host's fade, and need the same change;
   - the `rm`, `veil` and `site` cells are to be read again on the re-cut, in both engines.
2. **The README's "a host rule on `.dock-plate` paints both"** holds for `.glass-dock .dock-plate`, not for `.glass-dock > .dock-plate`: the capsule's plate sits in `.dock-controls`. daraksha hides its controls dock with that child selector (`src/veil/veil.css:39`, origin/master), so a site written that way, given a capsule, would hide the dock and its seats and leave the capsule's plate showing, empty. Naming the descendant form in the bullet would cover it.
3. **`--dock-capsule-corner`** is read at rest with a fallback (`var(--dock-capsule-corner, var(--dock-cap-rest))`), so a value a host sets on `.glass-dock` squares or rounds the seam's corners at the open rest. It is not among the new names. Reading it only under `[data-morphing]`, or giving the measure's write a `--_` name, keeps it internal.
4. **LANDING's release-note line** says the pair is one toolbar with one Tab stop, without the README's condition (every child of the run and of the capsule a declared seat). The tracker, for one, does not meet it today.
5. **The placement CSS** (the README bullet, the demo's snippet, SITES step 5): with `margin-inline: auto 0` on `.glass-dock`, `justify-content: flex-end` on the row changes nothing, since the auto margin takes the free space. One of the two can go.
6. **The toolbar beside `#persistent` or `#persistent-end`.** The root claims the role, so a persistent region's seats, which keep their own Tab stops (DESIGN §4.3), sit inside the toolbar. DESIGN §4.2 binds the claim to the root, and neither site has a persistent region beside the capsule; I note it for the design.
7. **WebKit's own clock and the third.** On the page's own clock, under this machine's load (27 to 33), Playwright WebKit painted a morph in 17 to 19 frames, and four readings passed the brief's third: the gap 0.373 (390, light, held at the end, an expand), the seam 0.341 (390, light, centred, an expand), and the run's visible end 0.35 and 0.335 (folds at 390, centred). In the cell with the gap's 0.373, the dock's own width stepped 0.205 of its travel in the same frame. The gap opens on the last 0.55 of the scalar, so a frame of the scalar moves it 1/0.55 as far: 0.205 × 1.82 = 0.373. On the held 16 ms clock every share is under a third (What held). I read it as frame length, not the build; the windows are DESIGN §3.1's.
8. **Unread here**: LANDING's table of hunks shared with GM-12 (the same bytes as round 2's, which round 2's critic recounted); the per-frame identity with the static backdrop, `#persistent-end` and vertical (round 2's critic read them on the same script and style bytes); the rims, the reversal and the postures (the build's, same bytes); Safari (no `safaridriver`, by the brief); frame cost (no GPU lane). Playwright WebKit is the engine build, not the app.
9. **My trees.** `trees/critic-r3b` (15:14), `trees/critic-r3g` (15:17) and `trees/critic-r3` (15:20) are deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`; the readings are in `readings/critic-r3/`. The others under `trees/` are the build seat's and round 2's critic's, and I left them.

## Round 4

Critic seat, 2026-12-05, 01:08 to 01:48 EST (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). I did not write the patch. I read DESIGN.md in full (with the orchestrator's calls of 09:07), the build's round-4 ROOT.md, SITES.md and LANDING.md, and `rows/M-26.patch` in full (sha256 `744e3df2…`, 13 files, +1601 −51, 49 hunks, the counts LANDING gives), with the base files they cite.

**Verdict: clean.** Nothing blocks. The code held everywhere I pushed on it, in Chromium and Playwright WebKit, light and dark, at 390 and 1440, with motion and under Reduce Motion. This round's cure, the static veil's tier carried through the capsule's hold, reads as the build reads it. I tried five things no earlier round had read: the lens at the seam over a backdrop with a hard edge; the grasp register on the capsule's plate; a host's own `--dock-capsule-gap`; the presses, taps and keys under Reduce Motion; and a `#capsule` that is written but renders nothing. Only the last finds a fault in the code, and neither site meets it (note 1). The other notes are one stale step in SITES, one line of the README, two matters of the base (notes 2 and 4) and two of the design (notes 5 and 7).

### What I ran

- **The base.** `release/11.2.0` at `7985347cf` (the `v11.2.0-rc.4` tag), read with `git -C ~/Programming/.glass-release-1120 log` at 01:08 and again at 01:44; it did not move. GM-12 is `d9774934…` (`rows/GM-12.patch` and `cure.patch`, the bytes M-26 is cut over). M-26 had the same bytes at both reads.
- **My trees** (`tools/tree.sh`), each a `git archive` of `7985347cf` with docs/ left out, its own git root, node_modules a link to the main checkout's:
  - `trees/critic-r4b`: the archive (`a71914e`) and GM-12 (`d5998cf`);
  - `trees/critic-r4`: the archive (`8b8d338`), GM-12 (`b3c1173`) and M-26 (`034ebcf`). M-26 applies on the head with GM-12 and not on the bare head. With it on, GM-12 no longer reverse-applies;
  - `trees/critic-r4f`: `critic-r4` with one capsule rule leaked onto every dock (`.glass-dock[data-capsule]:not(.collapsed)` written as `.glass-dock:not(.collapsed)`), the identity witness's falsifier.
- **Stacking** (`tools/stack.sh` and `tools/stack-rc5.sh` over `critic-r4b`'s two commits; `readings/critic-r4/stack.txt`, `stack-rc5.txt`): line for line the build's lists. Every order of the rc.5 queue read applies and gives one tree (`d9bfaa6d`). GM-12 with G-1 and M-26 in either order gives `14b36a9e`, and with the dwell fold `4a031b18`. G-1 has since moved from rc.5 to 11.2.1 (RELEASE-TRAIN, ruled 00:54); it applies on either side of M-26. No patch under design/ newer than M-26's touches a dock file.
- **The hunks shared with GM-12** (`tools/shared.py`; `shared.txt`): LANDING's table exactly. Ten hunks meet GM-12's lines (file hunks 1 and 7 to 15) and two are near (6 and 18), all in `dockMorphMeasure.ts`, none in GM-12's hand-off.
- **Units** (`vitest run --maxWorkers=2 tests/components/custom/dock/` on `critic-r4`, under `guarded`; `vitest-dock.txt`): 39 files, 358 passed, 1 expected fail, 1 skipped, the build's figures.
  - A falsifier no round had run: with the capsule region's `@keydown="onFullKeydown"` taken out, "Escape on a capsule seat folds the dock and focus stays on the seat" fails, 1 of 13 (`falsify-escape.txt`). I restored the file with `git -C`.
  - Two reads of my own in happy-dom, each a scratch test file deleted after its run: a `#capsule` written but rendering nothing (`empty-capsule.json`, note 1), and the grasp hold taken through the dock's exposed `keepOpen("grasp")` (`grasp-unit.json`).
- **Browser.** The build's witness page and probe, copied to `tools/critic-r4/`. I added a slider in the run (`slider=1`), a host stylesheet in place before mount (`EXTRA_CSS`), a host gap for `phases` (`PHASES_G`), Reduce Motion for any cell (`FORCE_RM`), and four cells: `lens`, `grasp`, `graspdiag` and `edge`.
  - Every run was headless and under `guarded`: Chromium's headless shell, and Playwright WebKit under `--exclusive webkit`. Each used one browser and a new context per cell, and closed each page, context and the browser in `finally`. No server ran: Playwright's router serves each tree's page.
  - Frame cells step the held page clock, 16 ms a frame. Chromium's `phases` samples the page's own clock, WebKit's the held clock. The times are in `readings/critic-r4/chain.log`.
  - Chromium, 01:16 to 01:17: `lens` and `grasp` (`chromium-lens-grasp.json`).
  - Chromium, 01:19 to 01:25: `grasp`, `ident`, `phases`, `rm`, `press`, `presstap`, `restcap`, `keys`, `stage` and `tracker`, at 390 and 1440, light and dark: 51 cells, no error (`chromium.json`, `chromium-sum.txt`).
  - Chromium, 01:25 to 01:27: `graspdiag`; `ident` against `critic-r4f`; `phases` with a host gap of 1rem (390 and 1440) and of 0 (1440).
  - WebKit, 01:27 to 01:31: `ident`, `phases` (held clock), `rm`, `press`, `presstap`, `keys` and `stage`: 35 cells, no error (`webkit.json`, `webkit-sum.txt`).
  - Chromium, 01:31 to 01:36: `veil`, `site` and `edge`, then `grasp` on the centred dock.
  - Chromium, 01:40 to 01:43: `press`, `presstap`, `restcap` and `keys` under Reduce Motion (`chromium-rm-presses.json`).
  - WebKit, 01:43 to 01:47: `veil`, then `press`, `presstap` and `keys` under Reduce Motion, at 390 and 1440, light and dark: no error (`webkit-veil-rm-presses.json`, `webkit-veil-sum.txt`).
  - One run of mine was stopped, by me, before it started: the WebKit `veil` run queued at 01:36 behind three other sessions' WebKit runs (exit 143 at 01:40). I stopped it so the Chromium run above would not wait on the WebKit lock, and folded its cells into the one WebKit run after it. No run was refused.
- **Consumers**, read only, with `git grep` at origin/master for `#capsule`, `v-slot:capsule`, `slot="capsule"`, `dock-capsule`, `data-capsule`, `--dock-capsule` and `capsule-gap`: no hit in sci-report (`bbcbd503`), value.js (`b447e4304`), keyframes.js (`fae4b7c4`), fourier-analysis (`8fa4188`), daraksha (`2ae018b`), gaggle (`648b2b05`) or hassio-config (`a820751bb`). atlas's live line `~/Programming/.u-build/lv-atlas` is not on disk. No consumer writes the slot, so each renders the unauthored dock.
- **The two sites**, as SITES describes them. The invitation is `~/Programming/wedding`, branch `refine` at `4be4436` (it has no origin/master); `SiteDock.vue` and `src/styles.css` last changed there at `5071173` (Dec 4, 21:25). The tracker's `NavDock.vue` is unchanged since Dec 2, 22:38 (not a git repository).
- **The records** pass `register-lint.pattern`, and no added line of the patch carries an internal id.

### What held, read here

Chromium and WebKit, 390 and 1440, light and dark, unless named.

- **The dock with the slot unauthored** (`ident`, `critic-r4b` against `critic-r4`, `cap=0`, with motion and under Reduce Motion; the rest and 40 frames each of an expand and a fold): 0 of 81 frames differ in all 8 cells in each engine, in the DOM, every element's computed style (58 properties) and every box. The frames move: 37 distinct with motion, 21 under Reduce Motion (18 of them in the fade). **The witness bites**: against `critic-r4f`, 40 of 81 frames differ with motion and 49 of 81 under Reduce Motion (Chromium, 1440, light; `chromium-ident-falsifier.json`).
- **The four phases** (`phases`, centred and held at the end): every position check is within 0.008 px in Chromium and 0.009 px in WebKit. The checks are the gap against the part, the seam against the neck, the capsule's plate on its region, the dock plate's start on the root, the run never past the dock's plate, and the bodies never over each other.
  - The largest one-frame step is 0.162 of its travel in Chromium on its own clock (the run's visible end, a fold at 390, dark, centred), and 0.279 in WebKit on the held clock (the same quantity, 390, light, centred).
  - The capsule travels 0 px held at the end, and 104 px (390) and 180 px (1440) centred. The seam rests at 16 px over an overflowing run and at 28 px where it fits.
- **A host's own gap** (new; Chromium, light, the rule in place before mount). With `--dock-capsule-gap: 1rem` on `.glass-dock`, the gap opens to 16 px and tracks the part to 0.008 px, and its largest step is 0.146 of its travel. With `0px`, the bodies never overlap, and at the open rest they meet at their round seam corners. The token works as a host writes it.
- **Reduce Motion** (`rm`), the build's reading row for row in both engines:
  - 9 frames of fade, and the root's shadow `none` for the fade;
  - the old cast falls 1 → 0.065 as the new rises 0 → 0.935, summing to 1 on every frame, largest step 0.13; no frame with two casts or none; no glass copy with a shadow;
  - the capsule's plate stood down for the fade and back at its end; its seats never inert, their least strength 0.8 held at the end and 0 centred (GM-12's rule for a region).
- **The static veil** (`veil`, this round's cure; Chromium): the build's figures to the hundredth.
  - By day in the static mode, the capsule's plate takes at most 0.197 of its 9.46-level change on an expand and 0.194 on a fold. The dock's plate beside it takes at most 0.292 (390, a fold).
  - On the change's first frame the copies carry the tiers the build reports: the leaving glass at 0.06, the entering glass at 0.10 at strength 0, the holds starting at 0.06.
  - With no capsule, `critic-r4b` and `critic-r4` read the same in every cell. By night the changes sit at the 8-bit floor, as ROOT's "What does not hold" item 1 says.
  - WebKit: by day in the static mode the capsule's plate takes at most 0.20 of its change (8.09 levels; 1440, an expand), and the dock's plate 0.223 (390, a fold). By night the capsule's plate changes by under one level (0.57 to 1.04), at the size of WebKit's band noise, as the build reads it. My figures differ from the build's by that noise, within 0.04 of a share.
- **The invitation's CSS** (`site`, Chromium), line for line the build's summary:
  - Through the dock's edge tokens, each seam edge's alpha is the top edge's × the neck on every frame (worst difference 0), 0.0127 on an expand's first frame by day and 0.0104 by night. A host `border` paints the seam at full alpha from the first frame (0.54).
  - Under Reduce Motion every host's cast steps 0.13, and the strip across the seam eases at 0.13 to 0.16 of its change a frame.
  - `plateshadow` drops its shadow for the fade and takes it back in one frame (0.308 of the strip's change at 1440 by day). The README no longer offers that host.
- **Presses, taps, the pointer resting, the switch** (`press`, `presstap`, `restcap`; with motion in both engines, and under Reduce Motion in Chromium):
  - The open press dock at 390 by touch: a tap on the switch, then the song, moves nothing over 123 to 131 frames (64 to 68 in WebKit). The dock never folds, and the theme turns.
  - The hover dock at 1440: the pointer resting on the folded capsule for 184 to 185 frames (96 in WebKit) neither opens nor moves it. Opened from the summary, a press on the switch and one in the gap (which hit-tests as the root) move nothing, and it stays open while the pointer leaves after them.
  - The folded press dock at 390 (FROM-TRACKER section 6's posture): a tap on the switch turns the theme and leaves the dock folded and still (114 frames, 59 in WebKit), and so does a tap on the song. The summary's tap opens it, a tap on the switch keeps it open and still, and a tap outside folds it.
  - `restcap`: after a press on the song, the pointer kept on it 8 s and then in the gap 8 s. The dock is open at every one-second sample, with 0 px over 962 to 967 frames each, and folds on its own window once the pointer leaves (open at 1 to 5 s, folded from 6), centred and held at the end.
  - Under Reduce Motion (new; Chromium, 390 and 1440, light and dark, `chromium-rm-presses.json`), every one of those readings is the same, frame counts within two. In WebKit under Reduce Motion (`press` and `presstap`, 390 and 1440, light and dark) they are the same too, with 0 px moved over 54 to 97 frames.
- **Keys** (`keys`, 1440), the same key for key in both engines, with motion and under Reduce Motion:
  - Folded: one stop among the capsule's seats (Tab goes summary, switch, out).
  - Open: one stop for the pair. The arrows run from day to stay, cross the gap to theme and song, and stop at song. Home and End are day and song. Escape on song folds the dock with focus kept on song.
  - The root is `role="toolbar"`, named "Cards, day and night, and the song", and the run claims no role. On the hover dock, Shift+Tab onto the folded switch opens it in that frame, with focus still on the switch 900 ms later.
- **Both placements** (`stage`, the demo's own stage, both engines): one dock, `role="toolbar"`, named "Cards, day and night, and the music".
  - Held at the end, the capsule travels 0 px through the idle fold at 390 and 1440 (at 1440 a 480 px row for a 462 px pair).
  - Centred, it travels 100 px at 390 and 156 px at 1440.
- **The tracker's posture** (`tracker`, Chromium): the root is a toolbar and the run claims no role. The capsule is 110 px (390, coarse) and 102 px (1440), 8 px off the run, its plate shown at rest. A press on the switch moves nothing over 150 frames, and the dock never folds.
- **The lens at the seam** (new; `lens`, Chromium, the live backdrop, held at the end). The page was given a hard edge (#262626 against #d9d9d9) at the folded seam. M-26 makes no step of its own here.
  - On an expand's first frame the strip across the seam goes from the folded plate's blurred ramp (90 to 154) to the raw edge (38 against 206), and stays raw until the settle. There the open bodies' lenses take it, each sampling only its own box: 38 in the gap, 215 on the capsule's leading edge.
  - The `#persistent-end` twin, one plate throughout, reads the same raw edge from the first frame to the settle (38 against 206). In this engine the base's plate does not blur during a morph, so no join between the two bodies can show there.
  - The settle's step is the same in both: 0.99 of the change left of the seam with the capsule against 0.99 for the twin; right of it 0.87 against 0.58, where the capsule's open lens samples only the bright side.
  - So DESIGN §3.4's "paints the same pill" on the first frame cannot be read in Chromium. What the cell reads is the base's lens dropping out for the morph (note 4). `chromium-lens-sum.txt`.
- **The grasp register on both bodies** (new; unit, `grasp-unit.json`). With the hold taken, the root and both plates carry `data-held`, and both plates mount the rest and grasp carriers. Let go, both drop `data-held` and keep their carriers for the release's transition. In the browser my slider landed outside the dock's visible run at every width and placement, in the base as on the patch (`graspdiag`), so I did not read a held slider's paint on the capsule's plate.
- **First paint.** The measure's first capture rides the ResizeObserver's initial delivery, after layout and before paint (`attach()` in `dockMorphMeasure.ts`), and `publishCapsule` runs at the head of every capture. So a dock mounted open, as the invitation's is, has `--dock-capsule-px` for its first painted frame. Read in the code.
- **Semver.** The new public names are the `#capsule` slot, `--dock-capsule-gap` and `data-capsule`. No prop, emit, exposed member or export is added. GlassDock declares no typed slots, so `#capsule` needs no type entry. `--dock-capsule-px`, `--dock-capsule-reach` and `--dock-capsule-clip` are inline lengths the measure writes and clears, as it does `--dock-morph-origin`. The classes and keyframes appear only with the slot authored.
- **SITES against the sites as they stand.**
  - The invitation: steps 1, 2, 3 and 5 still describe it. The second dock, `.actions-seat`, `holdCards` and `freeCards` and the `.theme-wrap` span with its capture-phase turn are there as step 1 and 2 say. The border, background colour, backdrop filter and shadow sit on `.glass-dock`, and `--card` is `--plate`, as step 3 says.
  - Step 5: `.cards-seat` is a flex row (`display: flex; justify-content: center`), and `openW` takes the dock's width while it is expanded, which with the capsule is the pair's. So `margin-inline: auto 0` on `.cards-seat > .glass-dock` holds the capsule still with the open pair centred.
  - The run's `seat-pill dock-run-mark` span, new since round 3, carries the dock's mark class, so the run counts it as no seat and the toolbar claim stands.
  - The tracker's four steps describe its `NavDock.vue`.

### Notes (not blocking)

1. **A `#capsule` that is written but renders nothing.**
   - Vue counts the slot as authored whenever the host writes the template. So a capsule whose one seat sits behind a false `v-if` stamps `data-capsule` and renders the region and its plate. It also takes the toolbar role off the run, which keeps it with no capsule at all: in `empty-capsule.json` the root and the run both claim no role, against the run's `toolbar` with no slot.
   - Open, the empty region is its two pads, so the measure writes K = 16 px, and a 16 px sliver of glass stands 8 px off the dock's end. I computed that from capsule.css and did not capture it.
   - Neither site writes a conditional seat in the capsule.
   - The cure: count the slot as authored only when it renders an element. The dock already reads its slots in render, and the base's persistent regions have the same shape. Or the README says that the template, not its content, authors the capsule.
2. **The dock plate's inline edge mid-morph** (new; `edge`, Chromium, a 1 px strong edge given through the dock's tokens, the static backdrop, a flat page; `chromium-edge-sum.txt`).
   - Nothing counter-scales the plate's inline border width on the morph axis, so the edge thins with the plate: by s on a dock without a capsule, by m beside one.
   - On an expand's first frame the leading edge's depth falls from 140.8 levels to 52.6 in the `#persistent-end` twin (1440, held at the end; 0.999 of its change in one frame), and to 25.4 beside the capsule (1.0). At 390 it falls to 72.6 against 44.6. Both are one-frame steps, and the base's is already over the third.
   - Beside a capsule, m is the main body's own scale: the scale that body would take as a dock of its own, which is what each site's first dock takes today.
   - The cure belongs to the base, in the dock lane: counter-scale the plate's inline edge width by its net scale on the axis (s, or m beside a capsule). SITES step 3 puts the invitation's rule on that edge, where it will thin as the rule on the invitation's cards dock does today.
3. **SITES, the invitation's step 4.**
   - The site already anchors `#song-links` to the song seat: `anchor-name: --song-seat` is on `.song-seat` and `position-anchor` on `.song-links` (`src/styles.css` at `refine`), with a fixed fallback above the dock's end. It no longer places the links against `.actions-seat`, so the step asks for what the site has.
   - What the move needs is what the snippet shows: `#song-links` comes out of `.actions-seat` into the `<nav>`, after the dock.
   - A one-line edit.
4. **The base's lens mid-morph** (outside this row). In Chromium's headless shell the plate's backdrop blur is absent on every frame of a morph, with a capsule or without (`lens`: the twin reads the raw page from the first frame to the settle), and it comes back at the settle in one frame. If the GPU lane or Safari reads the same, the dock's glass changes in one frame at both ends of every morph. It is not M-26's; I note it for the orchestrator.
5. **The seam's notch by area at 60 Hz.**
   - On the held 16 ms clock the neck's window is four frames, and the seam's corner steps up to 0.24 of its travel a frame, under the third.
   - The notch the corner cuts grows as its square, so a strip across the seam reads 0.37 to 0.42 of its change on one frame: in the default dock (`control`) as with the invitation's tokens (`site`, the build's reading and mine).
   - The brief's third holds for the corner and the gap. The notch's area follows from the design's windows (DESIGN §3.1), not from the build.
6. **The README's capsule section** has one unwrapped line of 133 characters ("veil easing across, … so a") among lines wrapped at about 88.
7. **The orchestrator's call on two shadows** (DESIGN §8: "A site that wants two can put a shadow on `.dock-plate`"). Under Reduce Motion such a shadow is gone for the fade's 9 frames and comes back in one (`plateshadow`), so the call holds with motion only. The README no longer offers it; if the call stands, the README could say so.
8. **Unread here:**
   - Safari (no `safaridriver`, by the brief), frame cost (no GPU lane), and WebKit's pixels where blur matters.
   - The demo site live. Round 1's critic read it; this round's `stage` cell loads the demo's own `capsule.stage.vue`, and `capsule.vue` has changed since only in its snippet and its end rule.
   - `postures`, `reverse`, `cap`, `hold`, `inflight`, `rims`, `twin`, `pad` and `leave`: the build read them this round on the same bytes, and earlier critics read most of them.
   - The bundle's packed size: LANDING names the ratchet's rebind at landing.
9. **My trees.** `trees/critic-r4f` is deleted (01:39) and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/critic-r4` and `trees/critic-r4b` (29 MB each) are still on disk: their readings are taken, and this session's permission check refused their `rm -rf`, first by a variable path and then by a literal one. Both are logged in `DELETED.tsv` as not deleted, and they can go with no loss. `trees/critic-r2` and `trees/critic-r2b` are round 2's critic's, and I left them.
