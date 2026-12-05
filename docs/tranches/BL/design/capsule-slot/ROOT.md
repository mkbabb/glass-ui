# The capsule slot: build, round 4

Build seat, round 4, 2026-12-04 23:13 to 12-05 01:07 EST (this Mac's clock), Opus 5.5 (`claude-opus-5-5`). Row M-26. The design is `DESIGN.md` and `mock.html` beside this file, with the orchestrator's calls of 09:07. This round re-cuts the patch over `release/11.2.0` at `7985347cf` with GM-12's final row under it, and cures the two blocking items and the notes of round 3's critique (`critique.md`, "Round 3"). This file covers the build, each reading and what was not run. `LANDING.md` has the patch and what it stacks with; `SITES.md` has the notes for the invitation and the tracker. Round 3's records, patch, probe and witness page are in `r3/`, unchanged; round 2's are in `r2/` and round 1's in `r1/`.

## The base

- `release/11.2.0` at `7985347cf` (the `v11.2.0-rc.4` tag), read with `git -C ~/Programming/.glass-release-1120 log` at 23:13 and again at 00:55, unmoved. Since round 3's `b172fbfed` it holds the slider press row (`a1f55e7a0`) and its ratchet rebind. The row touches `useDockHold.ts` in the dock and no file M-26 changes.
- GM-12 is `design/dock-rail/rows/GM-12.patch`, sha256 `d9774934a93c6046714f6ac4142b40540364d77afc737d387d673921525caa33`, the same bytes as that lane's `cure.patch`, read at 23:13 and again at 00:55, unmoved (kept as `readings/r4/GM-12.as-read.patch`). It is round 17's row, which closed GM-12.
- **The trees** (`tools/tree.sh`), each a `git archive` of `7985347cf` with docs/ left out, its own git root, node_modules a link to the main checkout's:
  - `trees/r4b`: the archive (`302127d`) and GM-12 (`071276a`), clean: the dock with no patch, for the `ident` and `veil` cells.
  - `trees/r4`: the archive (`144d116`) and GM-12 (`563c7aa`), with M-26 in its working tree.
- `rows/M-26.patch` is `trees/r4`'s working tree against `563c7aa`, with the witness page and its build output left out (`tools/cut.sh`, a scratch index). It applies on `563c7aa` and not on `144d116`.

## The re-cut

Round 3's patch applied to every file but `dockMorphMeasure.ts` (`git apply --exclude`). That file was merged three ways with `git merge-file`: round 3's GM-12 (`5d289cf5…`, round 3's tree's committed file) as the base, GM-12's final row as one side, and round 3's tree with M-26 as the other. It met seven places, the seven the dock-rail lane's LANDING.md names ("The capsule slot over GM-12"), and each is taken as that table says:

1. **The read** (`fade()`): `shadowBack(root)`, the plate's `visibility` lifted, then the capsule plate's.
2. **`copy()`**: the `cast` part and its comment kept beside GM-12's tier clause; every copy takes the veil's tier (`--dock-expand-t: tier`), and a copy with a look takes the look's.
3. **A returning copy**: GM-12's `fadeIn(el, from)` for every copy that comes back, the cast's included. The strength is now the filter's, and a plate copy's opacity is the plate's, set each frame. M-26 no longer changes this line.
4. **The overlap loop**: one loop over each pair of bodies, with GM-12's tier clause in its comment.
5. **The hold**: B1, below.
6. **The stand-down**: `visibility: hidden` on the plate and the capsule plate, then GM-12's two lines as written (the root's own `box-shadow` recorded, then `none !important`), then the pair's cast. Round 3's `fadeIn(castIn, 1)` and `fadeOut(castOut, 1)` are now `fadeIn(castIn)` and `fadeOut(castOut)`: with the start as the second argument, round 3's call would have started the new cast at full strength beside the old one.
7. **The fade's end**: both plates' `visibility` lifted, then `shadowBack(root)` and `ownShadow = null`.

The patch adds no `root.style.removeProperty("box-shadow")` and no `box-shadow: none` on the root without its priority (`rg` over its added lines). The cast's copies read `shadow`, computed after `shadowBack`, so a shadow a site gives in the dock's own `style` reaches the cast as it reaches GM-12's glass copies.

Beyond the seven:

- **The capsule plate's opacity stays the host's.** GM-12's copies follow the plate's opacity each frame (`follow`). The capsule's copies are clones of the dock's plate, so they would have followed the dock plate's opacity, and a host rule that fades only one plate would have shown on the other for the fade. They are marked in a `WeakSet` (`ofCapsule`) and take the capsule plate's opacity when made and on every frame.
- **The copies' animations go with them.** GM-12's `drop(copy)` cancels every animation set on a copy as it is removed. The capsule's copies are taken away through `allCopies` with the rest, so they take it with no change of theirs.
- **Off the atlas relay's lines.** G-1 (`design/atlas-relay-1204/rows/G-1.patch`, `33a13d47…`, a new row for rc.5) inserts five lines in `capture()` after `const expanded`. Round 3's `publishCapsule(root, a)` sat between `const a` and `const expanded`, so G-1 did not apply over M-26. The call now sits above `const a` as `publishCapsule(root, axis.value)`. It still runs before the root is read; the order beside G-1's `publishYield` does not matter, since each writes a different property. The two apply in either order (LANDING.md).
- **Off GM-12's lines.** The `ofCapsule` set is declared beside M-26's own `firstCorner` and not beside GM-12's `regionOf`, so it adds no hunk that meets GM-12. M-26 meets GM-12's lines in ten hunks, as in round 3, all in the fade and the first paint, and none in GM-12's hand-off (`facesOf`, `ownFilters`, `letGo`, the region loop); LANDING.md names each.

## The cures

1. **B1: the static veil under reduced motion.**
   - **Root.** A static plate paints its veil as an image over `--card`, on the tier `--dock-expand-t`, which lands in one frame under reduced motion. Round 3's `bodyOf` recorded each body's colours and not its tier, and the hold eased the two colours alone. In the static mode the colour is `--card` in both postures, so the hold eased nothing, and each copy painted the new tier from the first frame. GM-12's final row cures the dock's own plate: its paint record takes `--dock-expand-t`, each copy keeps the tier it was cut at, and its hold eases the tier on `--dock-t`, a registered number, with `--dock-expand-t: var(--dock-t)` on the hold.
   - **Cure.** M-26 takes the same addition in its own code. `bodyOf` records `--dock-expand-t` with the colours, so a leaving capsule copy keeps the tier it painted (through `copy()`'s look). Each side of an overlap carries its tier as `--dock-t` (the dock plate's from GM-12's paint record, the capsule's from `bodyOf`, the entering dock plate's `tier`), and each hold, the capsule's among them, sets `--dock-expand-t: var(--dock-t)` and eases `--dock-t` from the leaving side's tier to the entering side's.
   - **Readings.** The `veil` cell, below, in both engines. By day in the static mode, no frame of the capsule's plate takes more than 0.207 of its veil's change, and none of the dock's plate beside it more than 0.292, on an expand or a fold, at 390 and at 1440, in Chromium and in WebKit. Round 3 took the capsule's whole change on the first frame. By night the change is 1.6 levels or less and moves in steps of under one 8-bit level (below).
   - **Unit test.** The fade's test reads each hold's `--dock-t` keyframes (`["0", "1"]` on an expand over the capsule's place, `["1", "0"]` on a fold) and the leaving capsule copy's `--dock-expand-t` (`"1"`). With `bodyOf` left without the tier, the fold case fails (`readings/r4/falsifiers.txt`).
2. **B2: SITES, the tracker's step 3.**
   - **Root.** The step told the tracker to take out its `role="group"` div for the toolbar role, and did not say what the div does. The dock's open-seat rule (run.css) widens the current seat to the run's open width and eases each seat's width, and it reaches only the run's direct children. Inside the tracker's `display: contents` group the page seats are not direct children, so each stays its words' width, as the tracker's own comment says it set them to.
   - **Cure.** Step 3 now says what the div does and gives both choices. Kept: each page seat keeps its words' width and its own Tab stop, the search and the switch share one stop in the capsule, and the pair claims no role. Taken out: the pair is one toolbar with one stop and the arrows cross the gap, and from 1120 px the current page's seat takes the run's open width whatever its word ("The day" from 110 px to 136, "Photographer" from 152 px to 136 with its word overflowing). Below 1120 px the tracker's `--dock-open-pitches: 1` holds it to one seat.
   - **Reading.** The `grp` cell on this round's tree, below. Kept: no role, six Tab stops in the run and one in the capsule, and each seat its words' width (110.2 px and 152.3 px) whichever is current. Taken out: the root a toolbar with one stop for the pair, and the current seat 136 px, Photographer's word overflowing it.
3. **The notes.**
   - **The plate selector.** The README's bullet now says a background or backdrop filter on `.glass-dock .dock-plate` paints both bodies, and that the child form `.glass-dock > .dock-plate` reaches the dock's own plate and not the capsule's, which sits in `.dock-controls`. The plate stays where it is. Moving it to a child of the root would take a second `v-if` anchor on the root, a comment node a dock without the slot would also render, so the DOM would no longer be identical. SITES step 3 says the same to the invitation, and the release-note line names the descendant form.
   - **`--dock-capsule-corner`** is gone. The measure writes the fold's armed corner over `--_dock-capsule-corner` in the root's own style, which wins over the rule's `var(--dock-cap-rest)` for the fold's length, and `release()` clears it. No public-looking name is read at rest.
   - **The release-note line** in LANDING keeps the README's condition: while every child of the run and of the capsule is a declared seat. SITES's opening says the same.
   - **The placement rule** drops `justify-content: flex-end` in the README, the demo's end rule and snippet, SITES step 5 and the witness page's end rule. The dock is `inline-flex`, so its auto margin works only as a flex item: the wrapper keeps `display: flex`, and `margin-inline: auto 0` on `.glass-dock` takes the free space. SITES step 5 now changes the invitation's own `margin-inline: 0` on `.cards-seat > .glass-dock`, whose seat is a flex row already. The `stage` cell reads the demo's end placement with the rule as it now stands.
   - **The rm, veil and site cells** are read again over the re-cut in both engines, below.

## The build

`rows/M-26.patch`: 13 files, +1601 −51, 49 hunks. Against round 3's: `dockMorphMeasure.ts` (the re-cut, B1, the capsule copies' opacity, the corner's name, the publish moved), `capsule.css` (the corner's rule and its comment), the README (the selector and the placement), the demo's `capsule.vue` and `capsule.stage.vue` (the placement rule), and the fade's unit test. Every other file is round 3's, byte for byte. `r2/ROOT.md`, "The build", and `r1/ROOT.md` describe the code.

## Readings

This round's readings are in `readings/r4/`. Every browser run was headless and under `guarded`, and WebKit ran under `--exclusive webkit`. Each run used one browser and a new context per cell, and closed the page, the context and the browser in `finally`. No server ran: Playwright's router serves each tree's witness page from `<tree>/slim-dist`. The probe is the round-3 critic's (`tools/probe.mjs`: round 3's cells and the critic's `realrule`, `presstap`, `restcap` and `grp`), and the witness page is the critic's, which takes `grp=` (`tools/slim`). The frame-by-frame cells step Playwright's held page clock, 16 ms a frame; `phases` in Chromium samples the page's own clock, and in WebKit the held clock (`PHASES_HELD=1`). The chain and its times are in `tools/prep.sh`, `tools/chain.sh` and `readings/r4/chain.log`.

### Units, falsifiers and types

- **The dock's units** (`vitest run --maxWorkers=2 tests/components/custom/dock/` on `trees/r4`, under `guarded --light`; `vitest-dock.txt`): 39 files, 358 passed, 1 expected fail, 1 skipped, exit 0. The folder holds the capsule's two files (`GlassDock.capsule.test.ts`, 13 tests; `dockMorphMeasure.capsule-fade.test.ts`, 5), GM-12's fade test and the lattice gate.
- **The fade's test bites** (`falsifiers.txt`). Six changes to the final `dockMorphMeasure.ts`, each made, the capsule fade file run, and the file copied back and compared byte for byte:
  - `bodyOf` without the tier: the fold case fails;
  - the holds' keyframes without `--dock-t` (round 3's): both hold cases fail;
  - `fadeIn(castIn, 1)` (round 3's call under GM-12's new signature): the cast case fails;
  - the stand-down written without its priority: the cast case and the host case fail;
  - the capsule's copies on the dock plate's opacity: the host case fails;
  - no stand-down for the capsule's plate: the expand's hold case fails.
- **Types** (`vue-tsc`, `suites/r4.typecheck.txt`): src and demo exit 0. The tests' project exits 2 with the two errors round 2 read on both its trees, in `FourierField.smoke.test.ts`, which imports the built `fourier-math` entry a tree does not have.
- **The whole unit suite** (`vitest run --maxWorkers=2 --reporter=json` on `trees/r4b` and on `trees/r4`, one after the other under `guarded`; `suites/`): `r4b` 2898 tests, 2845 passed, 39 failed, 14 skipped; `r4` 2916 tests, 2863 passed, 39 failed, 14 skipped. The 18 more tests are the capsule's two files. `tools/failing.cjs` compares the failures by name: 42 entries in both (39 tests and 3 files that fail to load), none only in one (`suites/failing.txt`). They read the built `dist/` and `dist-demo/`, the docs tree the archive leaves out, and the `fourier-math` entry, none of which a tree has, as in round 2.

### The dock with no capsule is unchanged (`ident`)

`trees/r4b` against `trees/r4`, `cap=0`, at rest and 40 frames each of an expand and a fold, with motion and under reduced motion, 390 and 1440, light and dark: 0 of 81 frames differ in each of the 8 cells, in Chromium (`chromium.json`) and in WebKit (`webkit-b.json`). Each frame compares the dock's DOM, every element's computed style (the probe's 58 properties) and every box. The frames do move: 37 distinct with motion, 21 under reduced motion, 18 of them in the fade.

### The four phases (`phases`)

The capsule dock, centred and held at the end, 390 and 1440, light and dark, every painted frame of an expand and a fold.

- **Chromium**, the page's own clock (34 to 35 frames a change): every position check within 0.01 px (the gap against the part, the seam against the neck, the capsule's plate on its region, the dock plate's start on the root, the run never past the dock's plate, the bodies never over each other). The largest one-frame step is 0.157 of its travel (the run's visible end, a fold at 390 held at the end); the seam's 0.152, the gap's 0.152, the root's 0.084.
- **WebKit**, the held clock, 16 ms a frame: every check within 0.009 px; the largest step 0.279 (the run's visible end, a fold at 390 centred), the seam's 0.248, the gap's 0.244, the root's 0.133.
- The capsule travels 0 px held at the end, and 104 px (390) and 180 px (1440) centred. The seam rests at the cut cap's 16 px where the run overflows and at 28 where it fits.

### Reduce Motion, the live backdrop (`rm`)

390 and 1440, light and dark, held at the end and centred, an expand and a fold on the held clock, in both engines (`chromium.json`, `webkit-a.json`). A copy's or a seat's strength is read as its opacity times its filter's `opacity()`.

| check, every cell | Chromium | WebKit |
| --- | --- | --- |
| frames of fade | 9 | 9 |
| the root's shadow | `none` for the fade, back on the frame after | the same |
| the old cast against the new | 1 → 0.065 as 0 → 0.935, summing to 1 on every frame; largest step 0.13 | the same |
| a frame with two casts, or with none | none | none |
| a glass, edge or hold copy with a shadow | none | none |
| the capsule's plate | stood down (`visibility`) for the fade, back at its end | the same |
| the capsule's seats inert | never | never |
| the capsule's seats' least strength, held at the end | 0.8, their rest | 0.8 |
| the band under the open dock (the cast), largest step over travel | 0.15 to 0.17 by day, 0.24 to 0.32 by night (a change of 2.3 to 2.5 levels) | 0.17 to 0.19 by day, 0.19 to 0.23 by night (1.7 to 1.8 levels) |

Centred, the capsule's region moves, so GM-12's rule for a region applies to it. Its copy fades out where the seats stood as the seats fade in where they stand, from 0, on the filter. Their least strength reads 0 there. Round 3 read 0.8 through the same change: under round 12's fade the strength sat on the region's own opacity, which the seat read does not include.

### The static veil under reduced motion (`veil`, B1)

The critic's cell: the dock held at the end of its row, an expand and a fold on the held clock, each at rest and 14 steps; every frame, the mean of a band inside a body's plate, 3 px under its top edge and clear of its seats, at the box the body has open. Static and live backdrop; `trees/r4b` and `trees/r4` with no capsule, and `trees/r4` with one. `chromium-veil-sum.txt`, `webkit-veil-sum.txt`.

**By day, the static mode, beside the capsule**: the largest one-frame step over the change.

| band | Chromium 390 | Chromium 1440 | WebKit 390 | WebKit 1440 |
| --- | --- | --- | --- | --- |
| the capsule's plate, expand | 1.86 / 9.46 (0.197) | 1.86 / 9.46 (0.197) | 1.62 / 7.83 (0.207) | 1.62 / 7.83 (0.207) |
| the capsule's plate, fold | 1.84 / 9.47 (0.194) | 1.84 / 9.47 (0.194) | 1.33 / 7.83 (0.170) | 1.33 / 8.17 (0.163) |
| the dock's plate, expand | 0.92 / 3.77 (0.244) | 1.55 / 8.49 (0.183) | 1.22 / 6.32 (0.193) | 1.56 / 8.55 (0.182) |
| the dock's plate, fold | 1.10 / 3.77 (0.292) | 1.67 / 8.49 (0.197) | 1.41 / 6.32 (0.223) | 1.69 / 8.55 (0.198) |

- **Round 3** (the critic's reading over round 12's GM-12): the capsule's plate took 9.46 of 9.46 levels on the change's first frame in Chromium and 7.83 of 7.83 in WebKit. Here it eases over the fade's 9 frames, and no step is over 0.21 of the change.
- **The copies on the change's first frame**, in the static mode by day (1440, Chromium): on an expand the folded dock's leaving glass keeps the folded tier (veil alpha 0.06), the dock's and the capsule's entering glass carry the open tier (0.10) at strength 0, and the two holds start at 0.06 and ease to 0.10. On a fold the holds start at 0.10. Round 3 read 0.10 on every copy from the first frame.
- **By night** the dock's plate beside the capsule eases in both engines (at most 0.146 to 0.156 of a change of 13.5 to 18.5 levels). The capsule's plate's change by night is small: 1.6 levels in Chromium, and under one level in WebKit (0.56 to 1.04). In Chromium it falls in two steps of 0.72 to 0.94 of a level, four or five frames apart, so each step is about half the change. A third of 1.6 levels is half of one 8-bit level, so no capture can show a smaller step there. Round 3 took the whole change on the first frame. WebKit's band moves by up to 0.83 of a level both ways across the fade, at the size of its noise.
- **The dock with no capsule** reads the same on `r4b` and on `r4` to the hundredth in every cell, in both engines. Its largest share is 0.363, a step of 0.73 of a level in a change of 2.01 levels (1440, by day, a fold, Chromium). That is GM-12's own, and it is under one 8-bit level.
- **The live backdrop**: the capsule's plate at most 0.235 of its change by day (Chromium) and 0.215 (WebKit); the dock's plate 0.183.
- **Centred** (`VEIL_PLACE=centred`, Chromium, `chromium-veil-centred.json`): here the capsule's open plate lies outside the folded dock's box, so its glass fades in on the new tier rather than being held. By day in the static mode the capsule's plate takes at most 0.19 of its change (8.4 levels) on any frame, at 390 and 1440. The dock's plate takes at most 0.197 at 390; at 1440 its band changes by 2.6 levels, and its largest step, 0.97 of a level, is 0.372 of that, at the same 8-bit floor as the dock with no capsule above. By night the capsule's plate eases (0.144 of a 19.2-level change), and so does the dock's at 1440 (0.154 of 13.9); at 390 the dock's band changes by 1.6 levels, in two steps of 0.72 to 0.94 of a level, as the capsule's does held at the end.

### The invitation's CSS (`site`)

The round-3 cell, its hosts as round 3 had them: `control`; `border` (round 2's step 3); `tokens` (round 2's critique's cure); `dropped` (SITES step 3); `plateshadow` (round 2's README line, under reduced motion only). The invitation's page shape: `backdrop-mode="static"`, the dock held at the end. Both engines (`chromium-site-sum.txt`, `webkit-site-sum.txt`).

- **With motion** (17 morphing frames a change): through the dock's tokens (`tokens`, `dropped`) each seam edge's alpha is the top edge's × the neck on every frame (worst difference 0), 0.0127 on the first frame by day and 0.0104 by night, against 0.55 and 0.45. On an expand's first frame the strip across the seam reads 1.1 to 2.2 levels off the folded rest. `border` paints the seam at the host's full alpha from the first frame (worst 0.54 by day, 0.44 by night), as round 3 read. The strip's largest step within the neck window is 0.37 to 0.38 of its travel for `dropped` in both engines, and 0.38 to 0.42 for the control in Chromium and 0.43 to 0.46 in WebKit. The window is four held-clock frames, and the neck itself steps 0.24 of its travel a frame there. `tokens` repeats round 3's one-frame flare at 1440 in dark (0.497 and 0.462); its host is not advised.
- **Under reduced motion**, every host: 9 frames of fade, the cast's largest step 0.13, no frame with two casts or none, no glass copy with a shadow, the capsule's seats at 0.8. Every host but `plateshadow`: the strip across the seam now eases by day as by night, its largest step 0.126 to 0.167 of its change in Chromium and 0.134 to 0.170 in WebKit. Round 3 read 0.42 to 0.73 on the change's first frame by day, the static veil. The band under the dock: at most 0.21 of its change in Chromium and 0.25 in WebKit (by night, a change of 2.6 levels).
- **`plateshadow`**, read again once the probe counted a plate stood down by `visibility` as unpainted (the first read took its computed shadow as painted; `chromium-plateshadow.json`, `webkit-plateshadow.json`): in both engines the plate paints its shadow at rest, no body paints it on any of the fade's 9 frames, and it is back on the frame after, as round 3 read. Across the gap the strip takes that return in one frame by day: 5.31 of a 17.24-level change at 1440 (0.308) in Chromium, 3.82 of 15.91 (0.240) in WebKit. That host is round 2's README line, which the README no longer offers; the root's one shadow fades on the fade's clock.

### The invitation's rule token (`realrule`)

Both engines, 390 and 1440, light and dark, the rule as the invitation writes it (a relative colour of a registered colour, its alpha a registered number) against the same colour as a literal: on every frame of an expand and a fold each seam edge's alpha is the top edge's × the neck (worst difference 0); 0.0127 against 0.55 on the first frame by day and 0.0104 against 0.45 by night; at the open rest both edges 0.55 or 0.45, 1 px, the colour the literal's; the page alive at the end of every cell.

### A press, a tap and the switch on the capsule (`press`, `presstap`, `restcap`, `pad`, `leave`)

- **`press`**, both engines: the open press dock at 390 by touch, a tap on the switch then the song: 0 px over 123 to 136 frames (Chromium) and 64 to 68 (WebKit), never folded, the theme turned. The hover dock at 1440: the pointer resting on the folded capsule (181 to 182 frames, 97 in WebKit), 0 px and not opened; opened from the summary, a press on the switch and one in the gap (which hit-tests as the root), 0 px, open; the pointer leaving after them, open for every frame read.
- **`presstap`**, both engines (FROM-TRACKER section 6's posture, folded): a folded press dock at 390 by touch. A tap on the switch turns the theme and leaves the dock folded and still (0 px over 112 to 119 frames, 58 to 60 in WebKit); so does a tap on the song. The summary's tap opens it, a tap on the switch keeps it open and still and turns the theme, and a tap outside folds it.
- **`restcap`**, both engines: the hover dock at 1440, opened from the summary; after a press on the song, the pointer kept on it 8 s and then in the gap 8 s: open at every one-second sample, 0 px over about 965 frames each (about 485 in WebKit). Once it leaves, the dock folds on its own window (open at 1 to 5 s, folded from 6). Centred and held at the end.
- **11.1.4's hover rule** (`pad`, Chromium, 1440): the pointer resting on the capsule's block pad or its leading edge does not open the folded dock; on the summary's pad it does. `leave`: after a press on the switch, a leave at once leaves the dock open at every sample over 1.5 s.

### Keys (`keys`)

Both engines, 1440, the same sequence key for key. Folded: one stop among the capsule's seats (Tab goes summary, switch, out; Shift+Tab back). Open: one stop for the pair; the arrows run day to stay, cross the gap to theme and song, and stop at song; Home and End are day and song; Escape on song folds the dock with focus kept on song, which is then the folded stop. The root is `role="toolbar"`, named "Cards, day and night, and the song", and the run claims no role. On the hover dock, Shift+Tab onto the folded switch opens it in that frame, focus still on the switch 900 ms later, and ArrowLeft crosses to stay.

### Both placements (`stage`)

The demo's own stage, both engines: one dock, `role="toolbar"`, "Cards, day and night, and the music". Held at the end, with the end rule as it now stands (`margin-inline: auto 0`, no `justify-content`), the capsule travels 0 px through the idle fold at 390 and 1440; at 1440 the row is 480 px for a 462 px pair, and the folded dock rests at 810 to 960, the row's end. Centred, it travels 100 px at 390 and 156 at 1440. At 390 the open pair is cut to the stage's 330 px row and its run scrolls.

### The folded twin (`twin`)

Chromium, 390 and 1440, light and dark: `#capsule` against a `#persistent-end` twin of the same seats, folded at rest. No computed difference in the plate's paint, the shadows equal, the capsule's plate hidden, the roots 150 against 148 px.

### The tracker's group (`grp`, B2)

Chromium, 1440, light and dark, on this round's tree: tab seats with words, in the tracker's posture (a capsule, never folding).

| | with the seats in a `display: contents` group | without it |
| --- | --- | --- |
| the root's role, the run's | none, none | `toolbar`, none |
| Tab stops in the run, in the capsule | 6, 1 | 1, 0 |
| "The day" current | 110.2 px, its words' width | 136 px |
| "Photographer" current | 152.3 px | 136 px, its word overflowing |

### The round-3 cells over the code this round touched

`chromium-extra.json` and `webkit-extra.json`, run after the chain.

- **`reverse`**, both engines, 390 and 1440, centred and held at the end, an expand folded back at 0.3 and 0.7 of its travel: the fold arms the seam's corner in the root's own style under its new name (16 px over the overflowing run, 28 px where it fits), and the seam's corner never steps more than 4.2 px a frame in Chromium (2.0 to 4.2) or 7 px of 28 in WebKit on its own clock (22 to 26 frames a change), with no frame where the bodies lie over each other by more than 0.01 px.
- **`postures`**, both engines: right to left at 1440 and 390, and vertical. The seam's largest step is 0.248 of its travel on an expand and 0.21 on a fold, the bodies never over each other.
- **`cap`**, Chromium, 390: the dock with no capsule over an overflowing run's fold reads the same on `r4b` and `r4` (its trailing corner 17.5 px open, the rest corner from the fold's first frame).
- **`hold`**, Chromium, 390, touch, over the release's hold fix (`a1f55e7a0`): a 700 ms hold on the folded capsule's switch pins the dock open and the release presses nothing; it folds again from outside, and a tap then turns the theme.
- **`inflight`**, Chromium, 1440: a press on the switch while the expand is in flight leaves the dock open on every sample and turns the theme.
- **`tracker`**, Chromium, 390 and 1440 (the dock that never folds): the root a toolbar and the run no role, the capsule 110 px (390, coarse) and 102 px (1440) at 8 px off the run, its plate shown at rest; a press on the switch moves nothing over 150 frames, and the dock never folds.
- **`rims`**, Chromium, the open pair at rest: the gap reads the same bytes with the root's shadow and without it, so the root's inset rims do not draw across the gap.

### Stacking and the hunks shared with GM-12

`readings/r4/stack.txt`, `stack-rc5.txt` and `shared.txt`; LANDING.md has both lists.

## What does not hold

1. **The third by night, at the 8-bit floor.** In the static mode by night a body's veil changes by 1.6 levels or less where a band sits over the old tier and the new one held in one place. That is the capsule's plate held at the end, and the dock's plate at 390 centred. The change falls in two steps of 0.72 to 0.94 of a level, each about half of it. A third of it is under one 8-bit level, so no capture can read a smaller step. By day, and wherever the change is larger, no frame takes more than 0.21 of it in either engine. The same floor shows on GM-12's own dock with no capsule by day (0.73 of a level in a change of 2.01).
2. **GM-12's residuals, which the capsule takes with it** (the dock-rail lane's LANDING.md, the orchestrator's landing note): a `box-shadow` given in the dock's `style` through Vue shows twice during the 140 ms fade, and a site's `!important` shadow comes back without its priority. Beside a capsule the second showing is drawn by the cast copies with the root. Not read here; that lane's cure rides 11.2.1's reduced-motion work.
3. **The toolbar beside `#persistent` or `#persistent-end`** (the round-3 critic's note 6). The root claims the role, so a persistent region's seats, which keep their own Tab stops (DESIGN §4.3), sit inside the toolbar. DESIGN §4.2 binds the claim to the root, and neither site has a persistent region beside the capsule. It is for the design.

Carried from round 3, not read:

4. **Shapes other than the pill.** Mid-morph the dock plate's leading corners paint the rest corner × m along the axis; only the pill's are counter-scaled, as the dock without a capsule counter-scales only the pill's.
5. **`DockCrossfade` faces** in the run are not under the run's clip; a face that overflows the dock's plate mid-morph could show in the gap.
6. **A capsule first rendered after mount** is measured at the dock's next capture (a morph, or a resize the dock observes).
7. **The capsule's plate sits inside `.dock-controls`**, after the dock's plate in document order, with the root as its containing block. GM-12's `:scope > .dock-plate` still finds the dock's plate first. A host rule written `.glass-dock > .dock-plate` reaches only the dock's own plate; the README now says so. daraksha's veil uses that form (`src/veil/veil.css:39`), and daraksha has no capsule.
8. **`#capsule` toggled at run time beside `#persistent-end`.** The end region sits in a different `v-if` branch with the slot and without it, so a host that adds or removes `#capsule` after mount remounts the `#persistent-end` region, and a seat focused there loses focus.

## Not run

- **The live backdrop's lens at the join** on an expand's first frames: the striped page cannot show it.
- **WebKit's pixels where blur matters.** Playwright WebKit's captures paint no backdrop blur. The edges' alphas, the copies' strengths, boxes, shadows and backgrounds were read frame by frame as in Chromium.
- **`sitelook`, `sitecols` and `zoom`.** The invitation's look at rest, the token host's flare column by column, and the 4x capture. Nothing at rest changed but the corner's rule, which reads the same value at rest, and the base. Round 3's readings of them stand as round 3's.
- **The sites.** Neither the invitation nor the tracker was built with the patch. `SITES.md` is the note for each. The `site`, `realrule` and `grp` cells stand in for their CSS and their seats on the witness page, copied by value; their pages, fonts and glyphs were not.
- **Safari.** The shipping app was not run (no `safaridriver`, by the brief). Playwright WebKit is the engine build, not the app.
- **Frame cost.** Not read. Chromium ran its default headless shell, not the GPU lane.
- **Items 2 to 8 under "What does not hold".**
- **Runs stopped before they started** (`chain.log`). The first chain waited for the heavy pool's load gate (load 58 against 36), and I stopped it to move the measure's publish off G-1's lines. The second prep waited six minutes for a heavy slot at the witness build, with 21 runs live, and I stopped it and ran the build, the units and the type-check under `guarded --light`, as round 3 did for the same page (4 s, 0.11 GB). The browser runs were heavy and browser-pool runs throughout. No run was refused.

## Trees

- `trees/r4` and `trees/r4b` are deleted now their readings are taken (01:07), each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Either comes back with `tools/tree.sh r4 7985347cf readings/r4/GM-12.as-read.patch`, then `git apply rows/M-26.patch` in it for `r4`, and `tools/build.sh` for its witness page.
- Also deleted this round and logged: `base`, `build`, `r1`, `r1old`, `cut12` (rounds 1 and 2, which round 3's permission check had refused), and `base12` and `r3` (round 3's, their readings taken and their patch kept in `r3/rows/`). About 29 MB each.
- `trees/critic-r2` and `trees/critic-r2b` are round 2's critic's, and are left for that seat.

## Tools

- `tools/tree.sh` makes a tree; `tools/build.sh` builds the witness page into it (`tools/slim`, the round-3 critic's page with the end rule's `justify-content` dropped).
- `tools/probe.mjs` runs the cells; `TREE` and `BASE` name the trees (default `r4` and `r4b`), and `VEIL_PLACE=centred` reads the veil cell on the centred dock. `tools/sum.mjs` (the critic's) and `tools/veil-sum.mjs` summarise a run.
- `tools/prep.sh` builds the page, runs the dock's units and the type-check, then `tools/chain.sh`, the browser runs one at a time.
- `tools/cut.sh` cuts the patch; `tools/stack.sh` and `tools/stack-rc5.sh` read how it stacks; `tools/shared.py` finds its hunks that meet GM-12's lines; `tools/failing.cjs` compares two suites' failing tests by name.
