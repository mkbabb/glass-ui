# The 11.2.1 reduced-motion lane: critique

## Round 1

Critic: `claude-opus-5-5`, from 01:31 to 02:10 on 2026-12-06 by this Mac's clock. I did not write the lane.

**What I read.** LANDING, ROOT, SITES, CHANGELOG-11.2.1 and all twelve row patches in full, with `cure.patch`; B11's brief (RELEASE-TRAIN.md:970-974, rows 162, 163 and 171 at :377-379, L5 at :1248), RELEASE-TRAIN-PLACEMENT.md (rows 241 and 242, and :209, "B11: rows 241 and 242"), RELEASE-TRAIN-ATLAS-1204.md (row 250, the sheet's exit), TOTALITY's `b11-reduced` items, INBOUND's O-100, O-350, O-353, O-400, and the dock-rail round-17 critique with its `alt.diff`.

**Base.** `release/11.2.0` in `~/Programming/.glass-release-1120`, read with `git log` at 01:31: head `24cb192d1`, rc.5's ratchet rebind, as LANDING says. The dwell fold has not landed. Its `design/dock-linger/cure.patch` now reads `5b91bc31…` where LANDING names `60fbb717`, and `cure.patch` stacks under it and over it (below).

**Trees** (each an archive of `24cb192d1` with `docs/` left out, its own git root, `node_modules` a link to the main checkout): `trees/crit-base`, and `trees/crit-cure` with the twelve rows applied and committed in order. `git diff` of the cure against its root is `cure.patch` byte for byte, and every row's sha256 is LANDING's. Each sharing pair applies in the reverse order too (06 then 03, 08 then 07, 12 then 09).

**Witnesses.**
- I re-ran the lane's own probe (`tools/probe.mjs`) on my two trees. Chromium (Playwright's headless shell 149.0.7827.55) ran 16 cells × light and dark × reduce and no-preference, with no error (`readings/critic-r1/lane-cells-chromium.json`). WebKit (Playwright's WebKit 26.5, not Safari) ran 13 cells; one with-motion cell lost its page load (Notes) (`lane-cells-webkit.json`).
- My own four cells (`tools/critic-r1/`: the page `slim`, the probe `probe-c1.mjs`, the summary `sum-c1.py`) ran in both engines, light and dark, both motions, with no error (`chromium.json`, `webkit.json`).
- Every browser run was guarded, WebKit's under `--exclusive webkit`, never two of mine at once. The guard refused or stopped none of them.
- My first Chromium run of my cells had no page to read: the probe resolved its tree folder one level too high, and all 32 cells timed out. I fixed the path and ran again; the record keeps the second run.
- **Units** (guarded, two workers): on the cure, the two dock fade files, the view-transition test, the route census and the no-resurrection gate pass 67 of 67 (`units-cure.txt`). The cure's four test files over the base source fail eight cases, the six dock cases ROOT names and the view-transition pair, and pass 52 (`units-base-with-cure-tests.txt`). The test files were then taken back with `git -C` on the tree's own path.

**Consumers**, read-only from `origin/master`, at the commits ROOT names: sci-report `bbcbd503`, value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, Home Assistant (`hassio-config`) `a820751bb`.

### Verdict

The lane does not hold as landed. One row brings travel back under Reduce Motion (B1). Two rows' records state what the browser does not show (B2, B3). And four booked items have neither a row nor a re-book (B4, B5).

Rows 01, 02, 03, 04, 05, 08, 10, 11 and 12 hold as code: each witness bites on the base and holds on the cure in both engines, and I found no regression in a consumer. Row 09 holds as code, but its record over-claims (B2). Row 07 holds for glass's own transitions, but its record is wrong for daraksha (B3).

### Blocking

**B1. Row 06 brings a utility class's travel back under Reduce Motion, on every control in the family.**

The row gives the family (`.control-surface`, `.interactive-item`, `.glass-menu-row` and the four dock controls) `transition-duration: revert-layer` in the `reduced-motion` layer. `revert-layer` hands the property back to every earlier layer, and `utilities` is one of them. So a site's utility class on one of these controls, say Tailwind's `transition-transform duration-300` with a `translate-y-*`, keeps its clock under Reduce Motion. On the base the fallback held it at zero. A11y-overrides.css's own header still says the fallback "beats … every utility class", and for the family that is no longer true.

The cell `c-ctl` sets a layered `@layer utilities { .cu-move { transition: translate 300ms linear } .cu-move.cu-on { translate: 0 24px } }` on a ToggleGroupItem, on an `.interactive-item` and on a plain box, then toggles `.cu-on`. Under Reduce Motion, light and dark:

| | ToggleGroupItem and `.interactive-item` | plain box |
| --- | --- | --- |
| base, Chromium | 24 px in one frame (8 to 9 ms, no frame between) | the same |
| cure, Chromium | 24 px over 317 to 318 ms, 37 frames between | one frame |
| base, WebKit | one frame (17 ms) | one frame |
| cure, WebKit | 24 px over 317 ms, 18 frames between | one frame |

With motion all three travel over 308 to 318 ms on both trees. No consumer at the commits above puts a motion utility on one of these controls (I grepped every file that uses one of them), so nothing ships red today. But the row's line in the CHANGELOG ("its press, lift and size stay at rest") and in SITES ("Presses, lifts and sizes stay still") does not hold for a site that does.

To clear it, the family's clocks must not reopen the utilities layer. Two ways I can see, neither read:
- keep the rule off a control that carries its own utility clock (`:not([class*="transition"], [class*="duration-"])`, the idiom row 03 already uses), so that control cuts as it does on 11.2.0;
- or move the family's reduced clocks out of `revert-layer` into the components layer's own reduced arms, beside each family rule's list (`.glass-menu-row` already has one at menu.css:90-101), so the fallback stays the last word for everything else.

The witness is `c-ctl` in both engines, with `toggle-still` beside it.

**B2. Row 09's record: an `!important` shadow in the dock's own `style` still paints on the root through the whole fade, beside both glass copies.**

SITES says: "A `box-shadow` you give a dock in its `style` used to show twice through the fade and lose its `!important` after it; neither happens now." The CHANGELOG line says the shadow "no longer shows twice during the fade, and keeps its `!important` after it", and the README edit says it "shows again when the fade ends". For a value with `!important`, the first half is false.

A style attribute's `!important` outranks any stylesheet's `!important`, the `[data-fading]` rule in `@layer components` included. The round-17 critic recorded the same on `alt.diff` (dock-rail critique, Round 17, the table under "A root cure": "a site's inline `!important` wins over the rule, so it still paints beside the copies").

The cell `c-vsi` is the lane's own dock mount with `vs=0 0 0 3px rgb(0, 160, 0) !important`, folded. Under Reduce Motion, in both engines, light and dark, the root's computed `box-shadow` is the ring in every frame, on the base and on the cure. Both glass copies carry the ring meanwhile: 16 to 17 frames in Chromium, 10 in WebKit. After the fade the base keeps the value without its priority and the cure keeps it with `important`.

So the row cures the priority and the plain value. For the `!important` value it is no worse than 11.2.0, which already showed it twice (Vue writes it back with its priority). ROOT, SITES, the CHANGELOG line and the README must say so and name it as a residual.

**B3. Row 07's record for daraksha is wrong on two counts, and the change it does make there is unread.**

First, ROOT and SITES say daraksha's film layer, which calls the native `document.startViewTransition` under Reduce Motion (`Layer.vue:526`), "used to show no motion at all, and it now cross-fades the whole page over 150 ms". That is not so. daraksha's `film.css` already lets its dress crossing through glass's sheet: its root pair is an `!important` in `@layer base`, and an `!important` in an earlier layer outranks glass's `!important` in `components`. Its comment says as much ("REMOVE WHEN GLASS OFFERS A REDUCED CROSSING").

The cell `c-vtd` copies `film.css`'s rules and `dissolve()`'s call: `data-veil-swap="place"`, a fixed layer named `film`, and the `@layer base` reduced pair. Under Reduce Motion the root pair runs daraksha's own `vd-out` and `vd-in` at 377 ms on the base and on the cure, in both engines, light and dark. Nothing in it runs 150 ms.

Second, SITES' advice, "If you'd rather it cut, a rule of yours for that transition's pseudo-elements, unlayered, would win", is false. An unlayered declaration, `!important` or not, loses to a layered `!important`. Only an `!important` in a layer before `components`, or one in an element's own style, wins, and that is what daraksha already does.

What the cure does change for daraksha is this. `html:active-view-transition * { view-transition-name: none !important }` takes `film` (and `dk-ground-field`, `dk-ground-tint`) out of the transition while it runs. In `c-vtd` the film's computed `view-transition-name` reads `none` for the whole crossing on the cure (48 frames over 408 ms in Chromium, 24 over 415 ms in WebKit) and `film` throughout on the base. So the film is no longer its own live group, shown whole in front as daraksha's comment intends ("Every other group (the film's own layer, a page's fixed ground) shows its live self"). It is now crossed with the page: the old root's frozen picture of it fades out as the live one fades in. Under Reduce Motion the still film runs its own clock during a dress change (`enter()`, `clock.run`). Whether that reads as a double exposure of the curtain, and how much, is unread.

To clear it: correct ROOT's consumer line and SITES' daraksha paragraph. Then read daraksha's dress crossing under Reduce Motion on its own page, or tell daraksha exactly what changes and the one way to keep its groups (an `!important` name in its `@layer base`).

**B4. Row 163 is not built, and its witness was not taken.**

B11's brief builds rows 162, 163 and 171. Row 163's witness is "an OS colour-scheme flip on atlas's /usf at 1440 and 390 with no task over one frame (trace)". ROOT reads glass's own slim page instead, finds no long task there, and says the long task's cause is not found. That is a reading of a different page, not row 163. Either take the trace on atlas over this tree, or get the orchestrator to re-book the row in writing. LANDING's table should carry it as not built either way.

**B5. Booked items with neither a row nor a re-book.**
- **Placement rows 241 and 242** (RELEASE-TRAIN-PLACEMENT.md:209, "B11: rows 241 and 242"; both name reduced motion, as the brief's reading list asks). ROOT names neither.
  - Row 241 asks that the top-layer reveal's exit become an opacity-only keyframe on `--duration-instant`, and that the control faces, the field control, the tab label, the menu row's fill, the carousel member and the expandable trigger keep their colour or opacity leg, with O-332 (1)'s seven overridden fades. Row 06 covers part of that list: the menu row and the control surfaces. `.field-control`, the tab label, the carousel member and the expandable trigger are not in its family, and the reveal's exit clock is row 02's 150 ms, not `--duration-instant`. Each needs a reading on the cure and a row, a close, or a re-book.
  - Row 242 (O-140, "the Tooltip content never plays its reveal … close if it plays") can close on the lane's own tooltip reading. It plays: in my Chromium re-run its open fade runs 200 to 209 ms on the base and 157 to 158 ms on the cure. The record should say so.
- **Atlas's row 250, its way in.** The row asks that "no frame cuts". In the lane's `expand` cell, my re-run reads the panel's opacity going from 1 to 0 in one frame as the layer opens, on both trees, with and without motion. ROOT names it under "What it leaves" with a reason, but neither a row nor a re-book carries it.
- **GM-12's two named residuals** (the orchestrator's item 2): not built and not re-booked. ROOT explains why it found no cure for the first; the second, a seat filter the page writes during the fade landing in one frame at its end, has no cause read in this lane.

### Notes (not blocking)

- **Row 08 re-clocks consumers' own unclocked named groups, with motion on.**
  - fourier's `viz-canvas-stage` (`VisualizationView.vue:903`) and atlas's gallery crest (`dash-${slug}-crest`, `GalleryCard.vue:76`, class `gl-shared-element`, which glass does not clock) move from the engine's 0.25 s ease to `--vt-duration` on `--ease-apple`, where they had the browser's own clock.
  - That is row 171's intent ("one clock"). But SITES opens with "With motion on, none of what follows changes what you see, with one small exception", and its fourier and atlas paragraphs say nothing of it. ROOT's consumer list has keyframes' docks only.
- **Row 07 under an engine with the callback API but no `:active-view-transition`** (Safari 18.0 and 18.1).
  - There the whole `html:active-view-transition *` rule is dropped, so names stay. A named element's group lands at its new rect at once (`animation: none`), and its old place is empty from the first frame.
  - That is no worse than the base's bare swap. But the source comment's "for direct native callers too" holds only where the pseudo-class parses. Name it.
- **Row 07's name strip costs style work.** It restyles every element at the start and the end of each reduced transition. On a page atlas's size that is a recalc twice per route change, which row 163's trace would also see. Unread.
- **The literal 150 ms** now stands in `exitClock.ts`, `reveal.css` (five places), `disclosure.css`, `Aurora.vue` (two), `material.css`, `view-transition.css` and `a11y-overrides.css`. A token would be a new public name, so the literal is the patch rule's answer here. BM-3's step 3 should fold the literals into one token.
- **Row 03 changes nothing a consumer ships**: no consumer at the commits above writes an `animate-in` or `animate-out` without a fade. One edge: an element already shown that re-runs `animate-in zoom-in` as an emphasis now dips to 0 and back under Reduce Motion, where it held still. Theoretical.
- **Row 04's ground change, read from source in ROOT, needs no live field, so I read it** (cell `c-ground`, a new palette on a mounted Aurora). Under Reduce Motion:
  - base: one frame (8 ms in Chromium, 16 to 17 ms in WebKit);
  - cure: 158 ms with 18 frames between in Chromium, and 166 to 183 ms with 9 to 10 in WebKit, light and dark;
  - with motion: 208 to 209 ms on both trees.
  - It holds.
  - The field's arrival, which ROOT says never arms headless, did arm in my WebKit re-run of the lane's `aurora` cell. Under Reduce Motion it went from 0 to 1 in one frame on the base (24 ms) and over 159 to 163 ms with 9 frames between on the cure, light and dark. It did not arm in Chromium. That reading holds the row in WebKit; ROOT should carry it.
- **Row 11 lands on one frame.** At the close's end on the cure, the root reads 0 on the same frame the panel comes home at 1, light and dark, so the content never shows whole at home for a frame. With motion the content still appears whole at home after the panel's fade, as ROOT says.
- **The re-run agrees with ROOT's figures within a read's spread.**
  - Chromium:
    - the tooltip's open is 200 to 209 ms on the base and 157 to 158 ms on the cure; the Accordion's open fade is 200 to 208 ms on the base and 150 to 158 ms on the cure;
    - the fadeless slide and zoom read 1 throughout on the base and fade over 150 ms on the cure;
    - the Aurora's entrance is still on the base and runs 150 ms on the cure; the held light cuts on the base and fades over 150 ms on the cure;
    - the toggle's fill and rim cut on the base and run 126 to 133 ms on the cure, its label 110 ms, and `toggle-still` cuts on both trees;
    - under reduce the re-rank runs no transition on the base and the root's `gl-vt-fade-*` over 150 ms on the cure, and nothing else;
    - with motion the re-rank's every group and snapshot runs 300 ms, and the zoom's root group reads 0 ms;
    - the dock's plain shadow stands down for 16 frames on the cure and holds the ring throughout on the base;
    - the seat filter's priority is kept on the cure;
    - the submenu wears the firm plate on the cure;
  - On this loaded machine (frame gaps of 42 to 75 ms) the Dialog and the detented Sheet ran 167 to 250 ms on the cure, against 240 to 325 on the base. That is the frame cap stretching both clocks, as ROOT explains.
  - WebKit (13 cells × light and dark × both motions; one with-motion cell, `dock-ps` on the base in light, lost its page load at 15 s and was not run again):
    - the Dialog's reduced fade is 192 to 201 ms on the base and 160 to 170 ms on the cure; the tooltip's open is 193 to 195 ms on the base and 145 to 161 ms on the cure, and its close is 116 to 118 ms on both;
    - the fadeless slide and zoom fade over 150 to 152 ms on the cure; the held light cuts in one frame on the base and fades over 150 to 151 ms on the cure;
    - the toggle's fill and rim cut on the base and run 133 to 150 ms on the cure, its label 117 ms, and `toggle-still` cuts on both trees;
    - under reduce the re-rank and the zoom run no transition on the base and the root's `gl-vt-fade-*` over 150 ms on the cure, and nothing else;
    - with motion the re-rank's root runs 250 ms on the base and 300 on the cure, and the zoom's root group runs 250 ms on the base and 0 on the cure;
    - the plain shadow on the root stands down for 9 to 10 frames on the cure; the seat filter keeps `important` on the cure and loses it on the base;
    - both edge copies carry the plate's inset ring on the cure and none on the base, light and dark;
    - the ExpandableContainer's root reads 0 on the frame its panel comes home, and its way in cuts (1 to 0.006 to 0.011 in one frame) on both trees.
- **The record's ids and voice.** The register lint is clean on LANDING, ROOT, SITES and the CHANGELOG. SITES and the CHANGELOG carry no internal ids, and no comment in `cure.patch` names one.
- **Semver.** No row adds an export. The new names are attributes and keyframes: `data-fading` (in the README, as the brief allows), `data-returned` and `gl-vt-fade-in` and `-out`.
- **`transitioned`.** Row 07 makes `startViewTransition` return `transitioned: true` under Reduce Motion. No consumer at the commits above reads the flag.

### What round 2 needs

1. B1: a row 06 that leaves the utilities layer behind the fallback, read with `c-ctl` and `toggle-still` in both engines, and its CHANGELOG and SITES lines to match.
2. B2: ROOT, SITES, the CHANGELOG line and the README on row 09 stating the `!important` case.
3. B3: ROOT's and SITES' daraksha lines corrected, and the name strip's effect on daraksha's crossing read or stated to daraksha exactly.
4. B4 and B5: each booked item given a row, a close with its reading, or the orchestrator's written re-book.

### Trees and files

My two trees, `trees/crit-base` and `trees/crit-cure` (31 MB each, `node_modules` in each a link), are still on disk. Their readings are all taken, but the session's permission check refused the removal at 02:10, so they are not deleted and not logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. They are safe to delete, and each delete should get its line in that file. Each is remade from `24cb192d1` as above, the cure with `rows/*.patch` in order. My tools are in `tools/critic-r1/` and my readings in `readings/critic-r1/`. I wrote nothing else.

## Round 2

Critic: `claude-opus-5-5`, from 03:11 to 03:47 on 2026-12-06 by this Mac's clock. I did not write the lane.

**What I read.** LANDING, ROOT, SITES, CHANGELOG-11.2.1 and round 1's critique in full; all thirteen row patches and `cure.patch` in full; B11's brief (RELEASE-TRAIN.md:970-974, rows 162, 163 and 171), placement rows 241 and 242, atlas's row 250, TOTALITY's `b11-reduced` items, and the source of value.js's report (`design/dock-press-1204/ROOT.md:285-291`).

**Base.** `release/11.2.0` in `~/Programming/.glass-release-1120`, read with `git log` at 03:11: head `24cb192d1`, rc.5's ratchet rebind, as LANDING says. The dwell fold has not landed.

**Trees** (each an archive of `24cb192d1` with `docs/` left out, its own git root, `node_modules` a link): `trees/crit2-base`, and `trees/crit2-cure` with the thirteen rows applied and committed in order. `git diff` of the cure against its root is `cure.patch` byte for byte. Every row's sha256 and its files and lines are LANDING's. Rows 01 to 05, 10 and 12 are round 1's bytes. Rows 08, 09 and 11 differ from round 1's only in hunk offsets and 09's comments. Rows 06 and 07 are rebuilt, and 13 is new.

**Stack.** The other lanes' patches have moved since LANDING read them:
- the menus lane's `cure.patch` is now `b4fdf512…` (LANDING names `f14a4bcb…`);
- the sheets lane's is `dd179de6…` (LANDING names `55ca3a05…`), and its `cure-without-d15.patch` is `f310ee71…`;
- the dwell fold is still `5b91bc31…`.

On a scratch archive of the base, each applies alone, before `cure.patch` and after it. The three together apply with `cure.patch` first or last (`W M S cure`, `cure W M S`, `W S2 M cure`). Every row of the menus and sheets lanes that applies alone also applies before and after `cure.patch`. The sheets lane's patch now touches `sheet/detents/use.ts`, as row 01 does (a comment). So LANDING's "shares nothing with this lane" is out of date, though the two still apply in either order.

**Witnesses.**
- I re-ran the lane's cells for rows 06, 07, 08, 09 and 13 on my two trees, light and dark, with Reduce Motion and with motion: `c-ctl`, `toggle`, `toggle-still`, `menurow`, `pair`, `cb`, `field`, `tab`, `trig`, `vt-rerank`, `vt-zoom`, `c-vtd`, `dock-vs`, `dock-vf`, `c-vsi`, `deck`, `deck-clocks`, `staff` and `le`. Beside them I ran five cells of my own: `c2-kf`, `c2-fade`, `c2-named`, `c2-route` and `c2-out`.
- Chromium is Playwright's headless shell. WebKit is Playwright's WebKit 26.5, not Safari. The page is the lane's `slim`, copied to `tools/critic-r2/slim` with my mounts added. The probe, its build and its two summaries are in `tools/critic-r2/`, and the readings are in `readings/critic-r2/` (`c2-*.json`, `lane-*.json`, `verdict-lane-*.txt`).
- Every browser run was guarded, WebKit's under `--exclusive webkit`, and never two of mine ran at once. The guard refused or stopped none of them, and no cell errored. The kernel-zone warning was armed through the WebKit runs; it is a warning only.
- `c2-out` is inconclusive: its exit animation (a `tw-animate` exit with no fade, on an element that stays) ran on neither tree in either engine. Nothing below rests on it.
- **Units** (guarded, two workers):
  - On the cure, 68 of 68 pass: the view-transition test, the route census, the no-resurrection gate and the two dock fade files (`units-cure.txt`).
  - The cure's four changed test files over the base source fail nine cases and pass 52 (`units-base-with-cure-tests.txt`). The nine are two view-transition cases, one route census, four dock fade and two capsule fade. The test files were then taken back with `git -C` on the base tree.
  - In the lane's full-suite readings both trees fail the same 39 tests (`readings/r2b/suite-c3-only.txt` and `suite-base-only.txt` are empty). I did not run the full suite again.

**The lane's cells**, in both engines, light and dark, agree with ROOT and LANDING:
- **Row 06.** Under Reduce Motion, a utility's travel on a toggle, an `.interactive-item` and a plain box lands in one frame on both trees (`c-ctl`). With motion it travels 316 ms on both. Under Reduce Motion each colour leg that cuts on the base fades on the cure:

  | Leg | On the cure |
  | --- | --- |
  | the toggle's colours | 115 to 150 ms |
  | a menu row's fill | 150 ms |
  | the field's outline and shadow | 133 to 134 ms |
  | a tab label | 133 ms |
  | the expandable trigger | 115 to 116 ms |
  | the checkbox face | 134 ms |
  | the checkbox mark | 134 ms, where it stepped in one frame |

  With motion each runs as it does on the base.
- **Row 07.** Under Reduce Motion, glass's own reranks and zooms cross-fade their root pair over 150 ms, where the base has no transition. daraksha's crossing (`c-vtd`) runs its own `vd-out` and `vd-in` at 377 ms on both trees. Its film keeps the name `film` through the crossing on the cure (85 of 85 reads), so round 1's B3 is met.
- **Row 08.** With motion, a rerank's root runs 250 ms on the base and 300 on the cure. The zoom's root group runs 250 against 0, and the route window 670 on both.
- **Row 09.**
  - `dock-vs`: the root's own shadow holds through the collapse on the base and stands down on the cure.
  - `dock-vf` and `c-vsi`: a seat filter's priority, and an `!important` ring's, is kept after the run on the cure and lost on the base.
  - `[data-fading]` is gone after every run.
- **Row 13.** The deck's turn and the liquid entrance fade over 148 to 150 ms where they cut, and the turn's travel holds still. The busy line breathes from 0.55 to 0.58 where it held. With motion each runs as it does on the base.

So round 1's five blocking items are met:
- B1: travel stays at rest.
- B2: row 09's record names the inline `!important` case.
- B3: row 07 no longer takes a page's own names away.
- B4 and B5: rows 163, 241, 242 and 250 and GM-12's residuals each have a row, a close with its reading, or a written request for a re-book.

**Consumers**, read-only from `origin/master`: sci-report `bbcbd503`, value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, Home Assistant `a820751bb`. I read every `name="fade"`, `name="tab-fade"` and `startViewTransition(` site in each, and grepped each for a transition utility beside a family class (none).

### Verdict

The lane does not hold as landed. Round 2's rebuilt rows 06 and 07 bring two regressions the record does not name. Each takes away a fade that 11.2.0 shows under Reduce Motion: keyframes' page change and glass's own Vue fade on a control surface (B1, B2). The outward notes also state four things that are not so (B3).

Rows 01 to 05 and 08 to 13 hold as code. Each witness I re-read bites on the base and holds on the cure in both engines, light and dark, and nothing else moves with motion on. Row 06 holds for what it set out to cure. Row 07 holds for glass's own transitions.

### Blocking

**B1. Row 07 breaks keyframes' page change under Reduce Motion. The two pages now add up to a third brighter for about 115 ms.**

Row 07's root pair rule is unconditional under Reduce Motion. Every view transition, a page's own included, gets `gl-vt-fade-out` and `gl-vt-fade-in` on its root snapshots with `mix-blend-mode: plus-lighter`. All of it is `!important` in `components`.

keyframes built its reduced page change on 11.2.0's `animation: none`:
- `useSceneTransition.ts` starts a native transition through keyframes.js's own `viewTransition`, with `respectReducedMotion: false`, typed `kf-page` under Reduce Motion.
- `App.vue` unnames every element for that type and holds the new page's image at 0.
- On `ready`, a WAAPI animation fades the new image in over 160 ms on `--ease-out` (`fadeInPage`). Its comment: "the new page's image fades in over the old one, which stands at full strength beneath it, so what both pages share holds still and only what changes crosses".

keyframes names no rule for the old image, so on the cure glass's rule fades it out on a linear clock. Meanwhile keyframes' script animation, which outranks a CSS animation, carries the new image on its ease-out curve. Under `plus-lighter` the two sum past 1.

The cell `c2-kf` copies those rules and that call (`tools/critic-r2/slim/mounts/c2-kf.vue`). Under Reduce Motion, light and dark:

| | Old image | Blend | Old + new, at its peak |
| --- | --- | --- | --- |
| Base, Chromium | 1 throughout | normal | the new page laid over the old one, which holds |
| Cure, Chromium | 1 to 0 over 150 ms | `plus-lighter` | 1.331; over 1.1 in 15 of 22 frames, for 115 to 117 ms |
| Base, WebKit | 1 throughout | normal | as Chromium's base |
| Cure, WebKit | 1 to 0 over 150 ms | `plus-lighter` | 1.328 to 1.329; over 1.1 in 8 of 11 frames, for 116 to 117 ms |

So every pixel the two scenes share (the dock, the paper, the die's ground) brightens by up to a third and comes back, where on 11.2.0 it held still. This is the opposite of the white flash that the route grammar's comment warns of (`view-transition.css`, "ALPHA IS CONSERVED"), and glass's rule is what causes it. ROOT's consumer list and SITES' keyframes paragraph ("with Reduce Motion on those changes cross-fade in place") do not name it. SITES' "Nothing here asks you to change code" does not hold for keyframes.

The same rule reaches a page's own call that keeps a named element (`c2-named`). On the base that call finishes in 20 to 25 ms. On the cure the root pair holds the transition open for 150 ms, and the named element's old image stands at 1 over the crossing before the new one cuts in. I found no consumer that makes such a call under Reduce Motion, but SITES tells every site that a direct `startViewTransition` now cross-fades. For a named element, it does not.

To clear it, there are two ways:
- **Give the reduced root pair only to glass's own transitions.** Key it to the `gl-reduced` type, or to an attribute the wrapper sets on the root while its transition runs, as `markSchemeFlip` does for the scheme flip. A page's own call then keeps 11.2.0's `animation: none`: keyframes' and daraksha's crossings as they ship, and `c2-named` as 11.2.0 had it. The attribute form also reaches engines with the callback API and no typed transitions (Safari 18.0 and 18.1), where the type cannot.
- **Keep the rule.** Then tell keyframes exactly what changes and what to write instead (drop `fadeInPage` and its `opacity: 0`, since glass's crossing now does that work), say what a named element does, and read keyframes' crossing again.

Either way the witness is `c2-kf` in both engines, with `c-vtd` and `c2-named` beside it.

**B2. Row 06 turns glass's own Vue fade into a cut on a control surface under Reduce Motion.**

Under Reduce Motion, `transitions.css` keeps `.fade-*` and `.tab-fade-*` as a fade by an `!important` duration alone (0.1 s). Their property list (`opacity`) stays a normal declaration in `components`. The a11y-overrides header still names "the Vue fade classes" among the carves that survive.

Row 06's family rule states `transition` in the last layer. On a member of the family its list therefore replaces `opacity`, and the carve's duration then runs a list with no opacity in it.

The cell `c2-fade` mounts four boxes, each in its own `<Transition name="fade">`: a `.control-surface`, an `.interactive-item`, a `.glass-menu-row` and a plain box. Under Reduce Motion, light and dark:
- On the base the control surface fades in over 100 ms and out over 83 to 93 ms.
- On the cure it changes in one frame both ways: 7 to 8 ms in Chromium, 16 to 17 in WebKit.
- The plain box fades over 83 to 100 ms on both trees.
- With motion, the control surface and the plain box fade over about 200 ms on both trees.

`.control-surface` is on the Select trigger, the ToggleGroupItem, the command input and every field that `_shared/control.ts` gives it. At the commits above, no consumer wraps one in a Vue fade, so nothing ships red today. The two `name="fade"` roots are keyframes' start screen and fourier's equation panel. But this is the same kind of fault as round 1's B1, here against glass's own carve: a fade in 11.2.0 becomes a cut.

To clear it, take either of these:
- In `transitions.css`'s reduced arm, give `.fade-*` and `.tab-fade-*` `transition-property: opacity !important`, as `pane-swap` and `metric-swap` already have.
- Keep the family rule off an element while a Vue transition class is on it.

The witness is `c2-fade` in both engines.

On both trees and in every mode, `<Transition name="fade">` around an `.interactive-item` or a menu row already cuts. Their own `transition` shorthand, in the same layer at the same weight and later in the source, replaces the fade's list. That fault is 11.2.0's, not this lane's, and it belongs to the next controls lane.

**B3. Four lines of the outward notes are not so.**
- **value.js.** ROOT:206 says value.js's "route changes ride `routeTransition` and cross-fade under Reduce Motion". SITES asks value.js to click through a few pages with Reduce Motion on, as "the route change you reported".
  - value.js at `b447e4304` calls neither `routeTransition` nor glass's `startViewTransition`. Its router changes panes inside one App.vue with no view transition. Its one view transition is the embed's theme flip, which it skips under Reduce Motion.
  - The report was read on fourier's router (`design/dock-press-1204/ROOT.md:285-291`).
  - Nothing value.js shows changes from row 07, so the ask goes to the wrong site. It belongs in fourier's paragraph.
- **"With motion on, only the view-transition clocks near the end change what you see."** This is in SITES' opening; the CHANGELOG's preamble says "With motion, only the two view-transition lines change what you see". Row 05 changes what a site sees with motion on: a disabled control's light fades over 200 ms where it went out in one frame, and SITES' own row-05 paragraph says so. Row 10's submenu plate does not depend on motion at all.
- **fourier's `finished`.** SITES says the route's `finished` comes "at the end of its 0.2 s fade, 50 ms sooner than today".
  - On the `/w/` and `/v/` swap, fourier names its canvas stage with motion on (`viz-canvas-stage`, `VisualizationView.vue:900-906`). Row 08 moves that group to 0.3 s, so `finished` comes about 50 ms later there, not sooner.
  - `c2-route` reads it in both engines, light and dark. A `routeTransition({ nav: "route" })` over a page with one unclocked named group finishes at 263 to 276 ms on the base and at 320 to 326 ms on the cure.
  - fourier's router lets no second transition start until `finished`, so the line should be exact.
- **keyframes**, as in B1.

To clear it, correct these to what the code does: ROOT's consumer lines; SITES' value.js, fourier, keyframes and opening paragraphs; and the CHANGELOG's preamble.

### Notes (not blocking)

- **`--transition-reduced`** is a new unprefixed custom property, stated in seven stylesheets. Glass's private names take `--_` (47 distinct in `src`). Its unprefixed neighbours (`--transition-duration-*`, `--transition-liquid-spatial`) are public tokens, so it reads as one a site may set. It is not in the CHANGELOG, and B11's brief books no new public name. `--_transition-reduced` keeps it private.
- **`menu.css`'s reduced arm.** Its `transition` list, on `--engage-control-engage-release`, was zeroed by the fallback on 11.2.0, and on the cure the family rule replaces it. It does nothing on either tree. Removing it, while keeping `--menu-row-lift: 0px` and the `:active` fill, leaves one statement of the row's reduced legs.
- **Engines without typed transitions** (Safari 18.0 and 18.1). The wrapper falls back to the callback form, so `gl-reduced` never matches there. Glass's own reduced transitions then keep their names under the unconditional root pair, and named rows and docks stand and cut as in `c2-named`. ROOT should name this. B1's attribute form cures it.
- **LANDING's stack line** names the menus and sheets lanes' old hashes and says the sheets lane shares no file with this one (see Stack above).
- **Row 09.** The `[data-fading]` rule is an `!important` in `components`, so during the fade it also stands down a site's own `!important` shadow given in any later layer or unlayered. Only the dock's own `style`, or an earlier layer, outranks it. The record names the inline case; one more clause would cover the stylesheet case.

### What round 3 needs

- B1: one of its two ways, with `c2-kf`, `c2-named` and `c-vtd` read in both engines, light and dark, with Reduce Motion and with motion.
- B2: the carve's property list, with `c2-fade` read in both engines.
- B3: the corrected ROOT, SITES and CHANGELOG lines.
- LANDING's stack line against the other lanes' current patches.

### Trees and files

The scratch stack tree `trees/crit2-stack` is deleted, and its deletion is logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/crit2-base` (30M) and `trees/crit2-cure` (31M) are still on disk: Claude Code's permission check refused their removal, and I did not get around it. Every reading from them is taken, and `tools/tree.sh` remakes them from `cure.patch`. I ask the orchestrator to remove them and log the two lines. The cells, probe and summaries stay in `tools/critic-r2/`; the readings stay in `readings/critic-r2/`.

## Round 3

Critic: `claude-opus-5-5`, from 04:20 to 05:00 on 2026-12-06 by this Mac's clock. I did not write the lane.

**What I read.** LANDING, ROOT, SITES, CHANGELOG-11.2.1 and this critique's rounds 1 and 2 in full; all thirteen row patches and `cure.patch` in full. On the base: `view-transition.css` (the whole route grammar), `useViewTransition.ts`, `useRouteTransition.ts`, `a11y-overrides.css`, `transitions.css`, the state light in `material.css`, and `cta-seat.css`. In the consumers, each from `origin/master`: fourier's `router/index.ts`, `AppDock.vue` (the header and its view-transition rules), `VisualizationView.vue` (the stage) and `App.vue` (the shell); atlas's `useGalleryReveal.ts` and `GalleryCard.vue`; daraksha's `pageTransition.ts` and `Layer.vue`; and every `startViewTransition(` and `routeTransition(` call in keyframes, value.js, gaggle and Home Assistant.

**Base.** `release/11.2.0` in `~/Programming/.glass-release-1120`, read with `git log` at 04:21 and 04:28: head `24cb192d1`, as LANDING says. The dwell fold has not landed.

**Trees** (each an archive of `24cb192d1` with `docs/` left out, its own git root, `node_modules` a link): `trees/crit3-base`, and `trees/crit3-cure` with the thirteen rows applied and committed in order.
- `git diff` of the cure against its root is `cure.patch` byte for byte (`6e6446fc…`), and every row's sha256 is LANDING's.
- Rows 01 to 05, 08 and 10 to 13 are round 2's bytes once index and hunk lines are left out. Row 09 differs by its README's three lines. Row 06 differs by the private name and the `transitions.css` carve, and by nothing else.

**Stack**, read at 04:28:
- The dwell fold is `b89421b3…` and the menus lane `7905e0ad…`, as LANDING says.
- The sheets lane's `cure.patch` changed at 04:22: it is now `3f2edd4a…`, where LANDING names `a50c23d8…`. Its `cure-without-d15.patch` is `f310ee71…`.
- On my base tree, each of the four applies alone, before `cure.patch` and after it. The dwell fold, the menus lane and the sheets lane apply with `cure.patch` first and last.
- The menus lane's `menu.css` hunk adds a current-page fill on `background` and a forced-colours outline; neither touches the row's lists. The sheets lane mocks `readExitClock` in its tests; row 01 changes that function's body, not its shape.

**Witnesses.**
- **The lane's eighteen round-3 cells** ran on my trees in both engines, light and dark, with Reduce Motion and with motion. The page is the lane's `tools/r3/slim`, copied to `tools/critic-r3/slim` with my two mounts added. The probe is the lane's, reading `slim-dist-c3` (`probe-lane.mjs`).
  - Chromium (Playwright's headless shell 149.0.7827.55) ran 04:40 to 04:43: 144 contexts, no error.
  - WebKit (Playwright's WebKit 26.5, not Safari) ran 04:44 to 04:51 under `--exclusive webkit`, after a wait for the lock. One with-motion cell, `toggle-still` on the base in light, lost its page load at 15 s, and I did not run it again.
  - Readings: `readings/critic-r3/verdict-lane-*.txt` and `runs-lane-*.txt`.
- **My own three probes** are in `tools/critic-r3/`: `vtname.mjs`, `c3-strip` and `c3-overlap` (below). The `c3-*` readings are `readings/critic-r3/c3-chromium.json` and `c3-webkit.json`, summed by `sum-strip.py` and `sum-overlap.py`.
- Every browser run was guarded, WebKit's under `--exclusive webkit`, and never two of mine ran at once. The guard refused or stopped none of them.
- **Units** (guarded, two workers):
  - On the cure, six files pass 94 tests, with one expected fail: the view-transition test, the route census, the no-resurrection gate, the engage ladder and the two dock fade files (`units-cure.txt`).
  - The cure's four changed test files over the base source fail nine cases and pass 53, as round 2 read (`units-base-with-cure-tests.txt`). The test files were then taken back with `git -C` on the base tree.
  - The whole suite on the cure ran 04:52 to 04:54: 2983 tests, 39 failing in 12 files. They are the base archive's 39 to the line and no other (`suite-cure-only.txt` and `suite-base-only.txt` are empty, against `readings/units/suite-base-fails.txt`).

**The lane's cells**, in both engines, light and dark, agree with LANDING and ROOT within a frame:
- **Row 06.**
  - Under Reduce Motion each control's colour leg cuts on the base and fades on the cure:

    | Leg | Chromium | WebKit |
    | --- | --- | --- |
    | the toggle's fill and rim | 124 to 134 ms | 131 to 152 ms |
    | a menu row's highlight | 133 to 134 ms | 149 to 150 ms |
    | the field's outline and ring | 133 to 135 ms | 133 to 150 ms |
    | a tab label | 124 to 133 ms | 132 to 133 ms |
    | the expandable trigger | 108 to 117 ms | 116 ms |
    | the checkbox face and mark | 125 to 133 ms | 133 to 150 ms |
    | the dock pair's icon ink | 150 ms | 166 to 169 ms |

    The mark's scale holds at 1.
  - A utility's travel lands in one frame on both trees (`c-ctl`).
  - In `c2-fade`, the `.interactive-item` and the menu row cut on the base and fade with the surface on the cure, over 99 to 102 ms in Chromium and 83 to 101 in WebKit.
  - With motion each cell reads the same on both trees.
- **Row 07.**
  - `c2-kf` and `c2-named` read the same on both trees under Reduce Motion, and `c-vtd` reads the same in both motions. So round 2's B1 is met.
  - Glass's own re-rank, zoom and its way back, the callback-form zoom, and both routes run no transition on the base. On the cure they run the root's `gl-vt-fade-out` and `gl-vt-fade-in` at 150 ms and nothing else.
- **Row 08.**
  - With motion the re-rank's root runs 250 ms on the base and 300 on the cure. A typed route's root group reads 0 on the cure.
  - `route-bare` finishes at 263 to 273 ms on the base and 208 to 222 on the cure. `c2-route` finishes at 263 to 285 on the base and 313 to 328 on the cure.

So round 2's three blocking items are met. B2 is the carve's list, and B3 is the outward lines.

**Consumers**, read-only from `origin/master`: sci-report `bbcbd503`, value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, Home Assistant `a820751bb`.

### Verdict

The lane does not hold as landed. Row 07's name strip brings a cut of its own: under Reduce Motion, part of a page that held still on 11.2.0 now changes in one frame at the start of glass's crossing and back at its end (B1). Rows 01 to 06 and 08 to 13 hold as code, and their records hold.

### Blocking

**B1. Row 07's name strip changes how a page's for-good names paint, in one frame at each end of glass's reduced crossing.**

A `view-transition-name` other than `none` makes its element a stacking context in both engines. In Chromium it also makes the element a backdrop root. `vtname.mjs` reads this outside any transition (`readings/critic-r3/vtname-*.json`):
- **Chromium.** A backdrop-filter box inside a wrapper whose only trigger is its name paints differently with the name than without, and the same again once the name goes. A z-indexed child of a positioned wrapper is on top unnamed, and its overlapping sibling is on top once the wrapper is named.
- **WebKit.** The same z-order flip, but the box paints the same either way.

While glass's mark is on, `html[data-glass-view-transition] * { view-transition-name: none !important }` takes every name away. The old picture is taken with the names gone, and the live new picture shows them gone; the names come back with the mark. So wherever a page's name carries part of its paint, the frame before the crossing differs from its first frame, and its last frame differs from the frame after.

The cell `c3-strip` runs glass's own `routeTransition({ nav: "route" })` on each tree's source over this page:
- a header named for good, positioned with a z-index of its own as fourier's `.app-header` is, holding a `.glass-floating` surface over a striped ground;
- a named wrapper with no z-index, whose z-indexed child overlaps a later positioned sibling;
- only the body below changes.

The probe holds the crossing's animations at their first frame, then at their last. It screenshots the glass and the overlap at each hold, and before and after. Under Reduce Motion, light and dark:

| | The glass's spread (light): before, first, last, after | The overlap |
| --- | --- | --- |
| Base, Chromium | no transition; 10.3 throughout | yellow throughout |
| Cure, Chromium | 10.3, then 0.2, then 0.2, then 10.3 | yellow, then green, then green, then yellow |
| Base, WebKit | no transition; 10.3 throughout | yellow throughout |
| Cure, WebKit | 10.3, then 11.4, then 11.4, then 10.3 | yellow, then green, then green, then yellow |

On the cure in Chromium the stripes show sharp through the glass before the crossing (mean colour 108.5, 32, 101.5). Through the crossing they are blurred and saturated flat (133, 21, 130), and after it they are sharp again. Dark reads the same (99.4, 26, 92.6, then 123, 16, 120). With motion the glass holds through the crossing on both trees, since its group keeps the name. With motion the overlap changes mid-transition on both trees, because the engine lifts the named wrapper above the page; that is 11.2.0's.

So under Reduce Motion the cure trades the body's bare swap for two one-frame changes in what the two pages share, which on 11.2.0 held still. SITES says the opposite: "what the two pages share holds still", and to fourier, "wherever it's the same on both pages it holds still".

Where it reaches:
- **fourier**, unread there. It names its header for good (`AppDock.vue:916`). The header is positioned with a z-index, so its stacking does not change.
  - In Chromium the name is what makes the header a backdrop root, and the dock inside it is glass, with a backdrop-filter of blur and saturate.
  - The shell paints `paper-texture` behind the header (`App.vue:183`), and the shell's `isolate` is not a backdrop root.
  - So on each reduced route change in Chromium, the dock's backdrop likely changes from seeing no ground to blurring and saturating it, and back, each in one frame.
- **fourier's own header rules.** The strip also sets them aside under Reduce Motion: they show the live dock, "never dimmed or doubled". The dock is crossed as a picture instead, so where it differs between two pages (its width changes with the route), two docks show at part strength for the 150 ms. That is a fade, not a cut, but SITES' fourier paragraph should say so.
- **atlas** names each gallery crest for good (`GalleryCard.vue:76`), a small mark. Unread.

To clear it, take one of two ways. I read neither.
- **Keep a page's names under the mark, and strip only the names glass writes itself.** `routeTransition` can leave the window and label unnamed under reduced motion. Then give every named group the root's crossing in place: `animation: none` on the group, and `gl-vt-fade-out` and `gl-vt-fade-in` on its two pictures.
  - A name the two pages share then keeps its paint and holds still, with the page's own rules for it (fourier's header).
  - The cost: a named element that moves, such as a page's re-ranked row, shows at its new place at once and crosses there, as 11.2.0's bare swap moved it. Nothing that held still on 11.2.0 would cut.
- **Keep the strip, and put the trade to the owner:** the body's bare swap gone, and two one-frame changes added wherever a name carries paint. Then say so in ROOT, in SITES' opening and fourier paragraphs, and in the CHANGELOG line.

Either way, the witness is `c3-strip` in both engines, light and dark, both motions, with `c2-named`, `c2-kf`, `c-vtd`, `vt-rerank` and `c2-route` beside it.

### Notes (not blocking)

- **A page's own call can carry glass's mark.** It happens when the page's call begins while one of glass's own transitions is still running its update.
  - The cell `c3-overlap` holds glass's update for 300 ms, as a route resolving a lazy chunk would. 60 ms in, the page calls `document.startViewTransition` with a named card.
  - On the cure under Reduce Motion, in both engines, light and dark, `<html>` is marked from about 45 ms to 395 ms. The page's own transition runs the root on `gl-vt-fade-*` at 150 ms, with its card's name taken away, and finishes at 224 to 231 ms.
  - On the base it runs no animation and finishes at 81 to 93 ms.
  - No consumer at its head makes both kinds of call: fourier and atlas make only glass's, and keyframes' and daraksha's reduced crossings are only their own. So nothing ships red. But SITES' "A transition you start yourself … carries no mark" needs "unless it begins while one of glass's is still running".
- **`data-glass-view-transition` is a new public name.** SITES and the CHANGELOG name it as something a site sees. The brief books `data-fading` and no other new name, and glass's other root mark, `data-glass-scheme-flip`, is in no CHANGELOG line. Either describe the behaviour without the attribute's name, or have the name booked.
- **LANDING's stack line** names the sheets lane's `cure.patch` as `a50c23d8…`. It has been `3f2edd4a…` since 04:22, and it stacks as above.
- **Row 05's `!important` clock** reaches every `::before` of its six surface families and the dock controls. No other sheet gives those pseudo-elements a transition, and the specular track's reduced list (opacity only) comes after `material.css` in the cascade. So the clock times the light alone.
- **Row 06's new colour transitions** fire `transitionend` where a family member fired none under Reduce Motion. No listener reads one from a family member: the grasp plate filters on its own opacity, and the backdrop sampler only resamples.
- **Row 06's `transitions.css` carve** changes nothing for the two consumer `name="fade"` sites. fourier's own fade rule (`VisualizationView.vue:1136`) is opacity only. keyframes' (`EditorShell.vue:37`) states no fade rule of its own, so it rides glass's `fade` class, whose list is opacity.

### What round 4 needs

- B1: one of its two ways, with `c3-strip` read in both engines, light and dark, with Reduce Motion and with motion, and the lane's view-transition cells beside it.
- The notes' three record lines: SITES' "carries no mark", the attribute's name in SITES and the CHANGELOG, and LANDING's stack line.

### Trees and files

`trees/crit3-base` (30M) and `trees/crit3-cure` (31M) are still on disk. Every reading from them is taken, but Claude Code's permission check refused their removal twice, and I did not get around it, so they are not logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. I ask the orchestrator to remove them and log the two lines. `tools/tree.sh` remakes each from `24cb192d1`, the cure with `rows/*.patch` in order. My tools are in `tools/critic-r3/` and my readings in `readings/critic-r3/`. I wrote nothing else.

## Round 4

Critic: `claude-opus-5-5`, from 06:39 to 07:14 on 2026-12-06 by this Mac's clock. I did not write the lane.

**What I read.** LANDING, ROOT (its round-4 section, rows 07 and 08, and the consumers), SITES, CHANGELOG-11.2.1 and this critique's round 3 in full; all thirteen row patches and `cure.patch` in full. On the cure: `view-transition.css` whole, `useViewTransition.ts`, `useRouteTransition.ts`, and Aurora's entrance keyframes. In the consumers, each from `origin/master`: fourier's router and `AppDock.vue`'s header rules, daraksha's `pageTransition.ts`, atlas's `useGalleryReveal.ts` and its crest's naming, and every `::view-transition-*` rule and every `startViewTransition(` and `routeTransition(` call in all seven.

**Base.** `release/11.2.0` in `~/Programming/.glass-release-1120`, read with `git log` at 06:41 and 07:12: head `24cb192d1`. The dwell fold has not landed (`12642144…` at 07:12).

**Trees** (each an archive of `24cb192d1` with `docs/` left out, its own git root, `node_modules` a link, made by `tools/tree.sh`):
- `trees/crit4-base`, and `trees/crit4-cure` with the thirteen rows applied in order. `git diff` of the cure against its root is `cure.patch` byte for byte (`5e8352d0…`), and every row's sha256 is LANDING's.
- Rows 01 to 06 and 08 to 13 are round 3's bytes once index and hunk lines are left out; only row 07 changed. So round 3's readings of the other twelve stand, and I did not run their cells again.
- `trees/crit4-alt`: the cure with a three-line guard on the marked pictures (B2, `tools/critic-r4/alt-guard.diff`).

**Stack** (`tools/critic-r4/stack.sh`, `readings/critic-r4/stack.txt`, 06:45): each other lane's current `cure.patch` applies alone over the base and with this lane's in both orders, and the dwell fold, the menus lane and the sheets lane apply with it in all four of LANDING's orders. No other recent patch touches a file row 07 or 08 changes.

**Witnesses.** Every browser run was guarded, WebKit's under `--exclusive webkit`, one at a time; the guard refused or stopped none. Chromium is Playwright's headless shell 149.0.7827.55, WebKit Playwright's WebKit 26.5, not Safari. No cell errored, crashed or relaunched its browser.
- **The lane's own cells.** My page is the lane's `tools/r4/slim` with three mounts added (`tools/critic-r4/slim`), built from each tree's source. `probe-k4.mjs` is the lane's `probe-c4.mjs` with one change: each glass cell also shoots a clip of the bare ground below it. `probe-lane.mjs` is the lane's, unchanged. Chromium ran 06:47 to 06:50 and WebKit 06:50 to 06:54, each over `c3-strip`, `c4-fhdr`, `c3-overlap` and the eight view-transition cells, light and dark, both motions (`readings/critic-r4/k4-*.json`, `lane-*.json`, `verdict-lane-*.txt`).
- **My cells.**
  - `c5-own`: a page's own unlayered rule that moves a named card's pictures, a 300 ms rise with no reduced-motion guard, crossed by glass's `startViewTransition`.
  - `c5-uglass`: `c3-strip` with the header left unnamed, so its glass rides the root's pictures.
  - `c5-chrome`: a rail named with glass's `gl-route-chrome` class under a glass `route`.
  - Readings: `k5-*.json`, then `alt-*.json` and `alt2-*.json` on the guard tree.
- **Units** (guarded, two workers):
  - The two view-transition test files, the route census and the no-resurrection gate pass 56 of 56 on the cure (`units-cure-vt.txt`).
  - The whole suite on the cure ran 06:56 to 06:58: 2985 tests, 39 failing in 12 files. They are the base archive's 39 to the line and no other (`suite-cure-only.txt` and `suite-base-only.txt` are empty, against `readings/units/suite-base-fails.txt`).

**Row 07's claims, read.** My readings agree with ROOT and LANDING to the decimal on every cell they name, in both engines, light and dark:
- Under Reduce Motion, `c2-kf`, `c2-named` and `c-vtd` read the same on both trees, as do the lane's crossings: `c2-route`'s card pair sums to 1 within 0.000 at 150 ms, finishing at 166 to 177 ms, and `route-bare` at 161 to 174.
- `c3-overlap`: the mark is on for one sampled frame (47 ms) and off before the page's call, whose transition runs no animation and ends at 74 to 81 ms (base 81 to 92). So record (a) holds.
- `c4-fhdr` in Chromium: the dock holds through the crossing, 10.3 at (108.7, 32, 101.3) before, at each hold and after.
- With motion, row 07 changes nothing. `vt-zoom`, `vt-rerank` and `vt-cb` read the same on both trees but for row 08's clocks.

So round 3's B1 is met in Chromium for glass inside a named element, and LANDING's record lines (a) to (d) are made. What remains is below.

**Consumers**, read-only from `origin/master`: sci-report `bbcbd503`, value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `2ae018b`, gaggle `648b2b05`, Home Assistant `a820751bb`. Under Reduce Motion only fourier's router and atlas's gallery reveal reach glass's crossing; daraksha's reduced path and keyframes' page change are their own.

### Verdict

The lane does not hold as landed. Row 07's code does what ROOT says. But under Reduce Motion it still changes, in one frame at each end of the crossing, things that held still on 11.2.0, and the outward lines say the opposite and put no question to the owner (B1). It also lets a page's own picture motion run under Reduce Motion, where 11.2.0 ran none (B2). Rows 01 to 06 and 08 to 13 hold, as round 3 read them.

### Blocking

**B1. Under Reduce Motion the crossing still cuts what held still, the record understates it, and the trade is not put to the owner.**

On the base under Reduce Motion glass's page change is one bare swap, and everything outside the changed body holds still. On the cure the body fades, but two things now change in one frame as the crossing starts and again as it ends:
- **A named element that a later sibling overlaps, in both engines.** `c3-strip`'s overlap is yellow before the crossing, green from its first frame, and yellow after. In Chromium it stays green to the last frame; in WebKit it crosses back by then. On the base under Reduce Motion it is yellow throughout. The engine paints every named group above the page while a transition runs; with motion that is 11.2.0's too.
- **Glass inside a named element, in WebKit.** Its glass paints nothing for the crossing.
  - `c3-strip`: at the crossing's last frame the glass clip reads 12.8 at (121.1, 30.2, 118.7), and the bare ground below it reads 12.8 at (121.1, 30.2, 118.7) in the same frame. At rest the glass reads 10.3 at (108.5, 32, 101.5).
  - **fourier's header (`c4-fhdr`).** Its rules hide the old picture and hold the new one, so the change lands at once.
    - The dock reads 10.3 at (108.7, 32, 101.3) before the crossing. From the first frame to the last it reads 12.8 at (121.4, 30.2, 118.4), the bare ground. After the crossing it reads 10.3 again.
    - Dark reads 9.9, then 12.8, then 9.9.
    - So the dock's glass goes in one frame as the crossing starts, and comes back in one frame as it ends. On the base under Reduce Motion it reads 10.3 throughout.
  - With motion the base reads the same, so fourier's dock already does this in WebKit with motion on. Safari is unread.
- **Glass left unnamed** shifts less (`c5-uglass`):
  - WebKit: 10.3 before, then 11.4 at (109.3, 33.4, 101.1) from the first frame, then 10.3 after.
  - Chromium: spread 0.3 before and 0.2 during, mean (135.3, 21, 127.4) against (133, 21.1, 130).
  - These are the engines' own snapshots of glass, as with motion.

The record says otherwise:
- SITES' opening: "so what's the same on both pages holds still", and in WebKit glass "reads a little sharper until the fade ends".
- SITES' fourier paragraph: the header "shows the live dock the whole way through, never dimmed or doubled", and in WebKit the dock's glass "reads a little sharper during the fade and settles when it ends".
- The CHANGELOG line: "so what the two pages share holds still".
- ROOT calls the overlap "the cost the critic named for this way". It is not: round 3 named a moving named element showing at its new place at once, and said nothing that held still would cut. The readings show that was wrong, and the owner has not seen the trade.
- LANDING names no question for him.

To clear it:
- Put the trade to the owner in LANDING, beside repin-leave's glide. Under Reduce Motion, 11.2.0 swaps the page bare. 11.2.1 fades it over 150 ms, but in Playwright WebKit it takes the glass off a named element (fourier's dock) for the fade and gives it back in one frame, and in both engines it lifts a named element above a later sibling that overlaps it for the fade. Say that Safari is unread.
- Correct SITES' opening and fourier paragraphs, the CHANGELOG line and ROOT's round-4 section to say what the readings show.
- No code is needed unless he rules for the bare swap.

**B2. A page's own rule that moves a named picture now moves under Reduce Motion when glass starts the transition.**

In `c5-own`, under Reduce Motion, in both engines, light and dark:
- On the base no transition runs.
- On the cure the page's rise runs on its own 300 ms clock: the new picture's translate is 40px at the first frame, 7.9px at the middle and 0 at the end. With motion both trees run it the same.
- The cause is the cure's own rule, by design: "its own rule for a picture still wins". 11.2.0 never ran a page's view-transition motion under Reduce Motion: glass's calls took the instant path, and the floor stopped a page's own.
- SITES says "the transition runs and nothing in it moves" and "nothing travels, grows or blurs".
- No consumer at its head puts such a rule on a transition glass starts. fourier's header rules hide and hold, atlas has none, and daraksha's moving pictures ride glass only with motion on. So nothing ships red.

To clear it, take one of two ways:
- **A guard on the marked pictures,** beside the three longhands: `translate: none !important; scale: none !important; rotate: none !important;`. I read it on `trees/crit4-alt` in both engines, light and dark, both motions (`alt2-*.json`):
  - Under Reduce Motion the page's card holds still (translate `none`) while its opacity leg fades: 0.80 at the middle, on the page's own clock.
  - With motion the rise runs as before.
  - `c4-fhdr` and `c3-strip` read as the cure.
  - A first form that also set `transform: none !important` was folded by the build into `transform:none!important` alone, dropping the other three (`alt-*.json`: the rise ran). So a `transform` leg is unread, and whichever form lands, its built output needs reading.
- **Or say it outward and to the owner:** in SITES and the CHANGELOG, that a site's own rules for a named picture still run with Reduce Motion on, motion included; and put it to the owner with B1.

### Notes (not blocking)

- **ROOT's unread note on `gl-route-chrome` is read** (`c5-chrome`, both engines, light and dark).
  - Under Reduce Motion the mark's rule wins: the rail's pictures run 150 ms. With motion they run 42 ms on both trees.
  - ROOT's "No consumer uses the class at its head" holds for the consumers. Glass's own demo shell names its rail and footer with it (`demo/shell/AppShell.vue:249`, `:282`).
- **`routeTransition` reads the media query itself** (`useRouteTransition.ts:112-114`), where the substrate has its own `prefersReducedMotion()` (`useViewTransition.ts:84`, not exported). The two say the same today; one shared reader would be one fewer.
- **LANDING's stack line names the surfaces lane as `11c9106d…`.** It has been `c1deb5fb…` since 06:31. It still shares no file with this lane and applies in both orders.
- **`c2-kf` reads max(old+new) = 2.000 under Reduce Motion on both trees.** That is keyframes' own new picture over its old held at 1, under normal blend: 11.2.0's and keyframes'.
- **Atlas's gallery reveal under Reduce Motion.** Every card's crest is named in the gallery and one on the dashboard. So the others fade out alone at their places, and the one that pairs shows at the dashboard's place from the first frame, stretched to its width, and crosses there. That is the moving-element cost round 3 named. Unread on atlas, which is on glass 7.0.0 at its head.

### What round 5 needs

- B1: the owner's question in LANDING, and the corrected SITES (opening and fourier), CHANGELOG and ROOT lines.
- B2: the guard, with its built CSS read and `c5-own`, `c4-fhdr` and `c3-strip` in both engines, light and dark, both motions. Or the outward lines, with the question to the owner.
- The notes' record lines: the surfaces lane's hash, and ROOT's `gl-route-chrome` note.

### Trees and files

`trees/crit4-base` (31M), `trees/crit4-cure` (31M) and `trees/crit4-alt` (30M) are still on disk, and so they are not logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Every reading from them is taken. Claude Code's permission check refused their removal twice, and I did not get around it. I ask the orchestrator to remove them and log the three lines. `tools/tree.sh` remakes each: the cure from `rows/*.patch` in order, and `crit4-alt` from `cure.patch` with `tools/critic-r4/alt-guard.diff`. `trees/crit3-base` and `trees/crit3-cure` are the build seat's now, and I left them. My tools are in `tools/critic-r4/` and my readings in `readings/critic-r4/`. I wrote nothing else.
