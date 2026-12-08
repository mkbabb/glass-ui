# The dock run's centring for 11.2.x: critique

## Round 1

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-07 from 13:15 to 14:03 EST by this Mac's clock. I read ROOT.md, LANDING.md and SITES.md, `rows/01-run-centre.patch` and `cure.patch` in full, the lane's tools, its probe and the readings' summaries, the cured `useDockRun.ts` whole, and the parts of `dockMorphMeasure.ts`, `run.css`, `exitClock.ts` and the vitest configs that the row reads. Consumers were read only with `git show` and `git grep`. Nothing was committed or staged in the repository or a release worktree. Everything I wrote is under this folder: `trees/k1`, `tools/critic-r1/`, `readings/critic-r1/` and this file.

**Verdict: does not hold.** The centring itself works in both engines: every centring cell I re-read holds within 0.5 px. Six items block. Three are behaviour the brief asks for that the row does not give: the cut caps at the ends, the phone peek, and a run whose port changes while open. Two are regressions the row adds: a scrolling run with no current seat, and a ResizeObserver error. One is a record: the invitation's note describes a dock the site no longer has.

### Base and tree

- `release/11.2.1` in `~/Programming/.glass-release-1121` read `72e05af35` at 13:15 and again at 13:52: part three's last changelog commit. It is three `docs(changelog)` commits over the `fbd940fd7` the build read.
- My tree is `trees/k1`: an archive of `72e05af35` without `docs/`, its own git root, with `node_modules` linked to the main checkout's. It has branch `base-br` (tag `base`) and branch `cure`, which is `git am` of the row (tag `cure`).
  - The row applies cleanly.
  - `git diff base cure -- src tests` equals `cure.patch`, `index` lines aside.
- At 14:03 the page builds and then `trees/k1` itself were deleted. Each is one line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. What remains of this round is `tools/critic-r1/` (the probe and two scripts), `readings/critic-r1/` and this file. The build seat's `trees/c1` is untouched.
- My probe is `tools/critic-r1/critic.mjs`. It runs on the lane's own witness page (`tools/page`, unchanged), built over each branch by `tools/critic-r1/build.sh` into `trees/k1/kpage-dist-{base-br,cure}`. Readings are in `readings/critic-r1/`.
  - Chromium 149.0.7827.55 (Playwright's headless shell): `chromium.json`, `chromium-narrow.json`, `chromium-grow.json`, `chromium-tapglide.json`.
  - Playwright WebKit 26.5, under `guarded --exclusive webkit`: `webkit.json` and `webkit2.json`.

### What holds

- **The row and the record agree.** `cure.patch` is the row. The row applies on the current head. Its src comments carry no ids. `register-lint.pattern` finds nothing in ROOT.md, LANDING.md, SITES.md or the patch's added lines. No new public name: `--_dock-run-room` is private and written by the measure, and `reach` keeps its public one-argument type.
- **Units** (guarded light vitest, `--maxWorkers=2`):
  - `tests/components/custom/dock` on the cure: 43 files, 447 passed, 1 expected fail, 1 skipped (`unit-dock-cure.log`).
  - With the base's `run.css`, `useDockRun.ts` and `dockMorphMeasure.ts` under the cure's tests: the four rewritten lattice cases fail and the other 35 pass (`unit-lattice-red-base.log`).
- **The browser test.**
  - Chromium: 17 of 17 on the cure; 14 of 17 fail on the base's `run.css` (`browser-chromium-{cure,base}.log`).
  - Playwright WebKit (`GLASS_BROWSER=webkit`, under `guarded --exclusive webkit`): 17 of 17 on the cure; 16 of 17 fail on the base's `run.css` (`browser-webkit-{cure,base}.log`).
  - It is excluded from `npm test` (`BROWSER_TESTS` in `vitest.config.ts`), as the repo's other browser tests are.
- **Centring at rest.** The current seat sits within 0.5 px of the port's centre at mount for the first, middle and last page, horizontal and vertical. That holds at 390, 1440 and 360, light and dark, full motion and Reduce Motion, in both engines (`caps`, `vcaps`). On the base the same seats are 5.5 to 599.7 px off.
- **A move and a fold.**
  - An `aria-current` move ends centred: 0 to 0.45 px on the cure against 94 to 156 px on the base (`exchange`).
  - A fold 120 ms into a glide keeps the snap held while folded. The reopen hands it back (inline `scroll-snap-type` empty) and centres the last page (`foldglide`, both engines).
- **One resize inside the scrolling range** keeps the current seat centred: 1440 to 1300 and 1500, and 390 to 430. The exceptions are Chromium at 360 (item 2), and WebKit on a second round trip (item 3).
- **Gestures in Chromium at 390.**
  - Three touch swipes, while a seat's subtree changes every frame, each rest on a seat within 0.26 px with the snap handed back (`churn`). `followCurrent` holds and hands back the snap on every `childList` record; that does not disturb a swipe.
  - A seat replaced in the DOM under a finger does not leave the run deferring forever (`stucktouch`).
  - A finger that rests on a gliding run makes a tap, and the run ends centred on the current seat (`tapglide`).
- **The exchange's discrete step is the base's, not the row's.** When `aria-current` leaves a compact seat, its length steps 128 px in one frame (57 px for a word tab). The followed seat's centre steps 62.6 to 64 px in one frame, the same on base and cure in both engines. The glide follows the seats and adds no step of its own. LANDING routes the step to 11.3.0.
- **Consumers.** Every consumer pins an exact glass-ui version (Home Assistant 11.1.4, value.js and keyframes 11.1.0, daraksha 11.0.2, the invitation 11.2.0), so none takes this without a bump.
  - Atlas's stepper writes the page's scroll (`useDockStepper.ts`, `scroll-anchor.ts`), never the rail's, so nothing of atlas's fights the glide.
  - value.js puts Home, with `aria-current`, inside a `DockLayerGroup`, as SITES says.
  - Home Assistant's `reach()` must go when it bumps, as its note says.

### Blocking

1. **The cut caps say more seats lie past an end seat that is current, where none do.**
   - The brief: "The plate's cut caps still show which way more seats lie." ROOT and LANDING: "a cap at a terminal is off while the end seat sits centred".
   - That holds only when the end seat is the shortest seat. The room is half the port less half the shortest seat, so a wider end seat (the open, current one) rests at (its length − shortest)/2 from its terminal.
   - At 390 that is 65 px, past the 52 px pitch the cap's arm runs over, so with the first page current the plate's leading cap and the run's leading clip read fully cut. With the last page current the trailing pair does the same.
   - The base reads 0 (round) at the leading end in the same rests. The progress of each named animation, 0 rest and 1 cut, from `document.getAnimations()`:

     | rest | Chromium | WebKit |
     | --- | --- | --- |
     | 390, first page current | lead cap and clip 1 (base 0) | 1 (base 0) |
     | 390, last page current | trail 1 | 1 |
     | 1440, first / last current | lead 0.604 / trail 0.583 | 0.583 / 0.583 |
     | vertical 390, first / last | 0.596 / 0.615 | 0.596 / 0.615 |
     | vertical 1440, first / last | 0.542 / 0.542 | 0.542 / 0.542 |

   - These are the brief's own cells: the first and the last page, on open. The cure must keep the caps true at both ends. For example, a room per end from the end seat's own length as it stands, so a current end seat centres at its terminal, or a cap range that starts at the end seat's rest. Then add a cell that reads the caps there in both engines.
2. **On a phone the neighbours do not peek, and below 380 px the snap cannot centre the current seat.**
   - The open seat is three pitches, 148 px, whatever the port.
   - At 390 the port is 167 px and the neighbours show 1.33 to 1.67 px (Chromium) and 1.45 to 1.55 px (WebKit).
   - At 360 the port is 137 px, shorter than the seat. No neighbour shows, and the seat itself is cut on both sides.
   - Under 156 px of port (the seat plus the two reserves) the seat is an oversized snap area, and the engine rests a swipe anywhere across it:
     - 360, three touch swipes: 9.17 to 9.83 px off;
     - 375: 1.83 px off;
     - 390: 0.17 to 0.22 px;
     - Chromium, a resize from 430 to 360: 9.83 px off (`resize`).
   - The base is no better at rest, but the brief's behaviour is "with the seats before and after it peeking", the owner's words are "especially on mobile", and the CHANGELOG, README and SITES lines claim both the peek and the centred swipe without a width condition.
   - LANDING routes the phone seat to 11.3.0, and the invitation's note offers `--dock-open-pitches: 2` as an "if you want".
   - The root is one length: the open seat against the port. A private value from the measure, which already reads the port, could hold the open seat in a run that scrolls to the port less a peek each side. That would cure the peek and the oversized snap together.
   - Either the row does that, with cells at 360, 375 and 390 in both engines, or the orchestrator takes the owner's ruling to ship without it. In the second case the CHANGELOG, README and SITES lines say where the peek and the swipe's centred rest hold.
3. **A run whose port changes while open does not keep its current seat centred.**
   - Fit to scroll (`fitresize`, middle page current): widen the window from 390 to 1300, where the compact run fits, then narrow it back to 390. The current seat rests 179.17 px off centre in Chromium and 181.05 px in WebKit, outside the 167 px port, on both round trips. The base rests it 110.17 and 112.05 px off.
   - Scroll to scroll, WebKit: a dock mounted at 1440 is resized 1300, 390, 1300, 390. The first round holds (−0.34, 0.31 px). The second leaves the current seat 421.34 and 591.69 px off, in both contexts I ran. Chromium holds all four rests (0.11, 0.05 px).
   - A phone turned to landscape and back takes these paths. The cause: centring runs on open, on `aria-current` and on a key. The one ResizeObserver (`firstSize`) disconnects after its first callback. Nothing runs when `data-run-fits` turns off, the room changes, or the port changes, and the engine's own re-snap does not hold the seat: it starts from offset 0 after a fit, and in WebKit it picks another seat.
   - The cure re-centres the current seat when the port or the room changes while open, with no current seat leaving the offset alone. The cells: fit to scroll and scroll to scroll, by resize and by seats added, two round trips, in both engines.
4. **A scrolling run with no current seat opens at a rest that depends on the engine and its timing.**
   - With no `aria-current` the base opens at offset 0 in both engines. On the cure (`nocur`):
     - Chromium opens with the first seat centred (offset 1 at 390, 10 at 1440).
     - WebKit opens at 59 px at 390, 30 px at 360, 10 px at 1440, and 430 px at 1440 under Reduce Motion, where the first seat sits 420 px left of the middle.
     - In WebKit the rest is not even stable from load to load (`nocur3`, three identical loads each): 30, 30 and 59 px at 390; 330, 128 and 10 px, and 10, 330 and 534 px at 1440. An open from folded rested at 1, 330 and 330 px. The base rests at 0 on every load.
   - The room arrives after the engine's first snap, and WebKit keeps whichever seat it had snapped to. The docks this reaches have no current seat by design (atlas's figure docks, gaggle's report dock, fourier's editor controls). In Safari they would open on an arbitrary control.
   - The row should give a run with no current seat a defined first rest, written before the first paint as `centreCurrent` writes the current seat's.
5. **A resize that takes a scrolling run to fitting throws "ResizeObserver loop completed with undelivered notifications".**
   - Chromium and WebKit, at each 390-to-1300 step in `fitresize`, and WebKit at 360 to 1300 in `resize`. The base throws nothing in the same scenes.
   - It reaches `window.onerror` (the witness page's handler caught it), so every consumer's error monitor would log it.
   - It is likely the room leaving the run's content size inside the measure's observer callback, which with `fit-content` re-sizes the dock in the same frame. The row should publish without a second size change in that frame.
6. **The invitation's note describes a dock the site no longer has.**
   - SITES read `refine` at `120768d` (11:44). `8adc45b` (12:52, "feat(dock): in sections, Home, the reel of the six pages…") and `da998a1` (13:18) rebuilt the site dock:
     - glass's run is `run="plain"`;
     - the six pages sit in the site's own `.reel` scroller, which centres the card on top itself on the deck's swap frame (`centre()`, `draw()`);
     - each seat is a fixed 44 px `DockControl` without `compact`;
     - Home and the switch and song sit in the run.
   - On that dock the row centres nothing. A plain run is `overflow: clip`, and `isPort` counts clip as a port, so each card change runs a glide that writes `scrollLeft` into a box that cannot scroll.
   - The note promises the invitation glass's centring, and its usage block and steps 3 to 5 (the pill's two boxes, Home's box, the 148 px seat) are for the old dock.
   - Rewrite the note against `refine` as it stands. Say that glass's run now does what the reel does, and what moving back to it means: drop `run="plain"` and the reel's scroll writes, with Home in `#persistent`. Or, if the site keeps its reel, say that nothing changes for it.

### Notes, not blocking

- **A scrolling run with no current seat, or a near-fitting one, now shows much less.** This follows from the brief's room, and SITES should tell the toolbar sites. With no current seat:
  - at 390 the first seat opens in the middle with 73 px of the 167 px port empty, and 4 seats show where 6 did;
  - at 1440, 557 of 1213 px are empty, and 7 seats show where 12 did. The base's run there scrolled only 52 px.
  - SITES says such a run "rests a seat in the middle". Say it also opens with half the strip empty.
- **`reducedMotion()` in `useDockRun.ts` duplicates `readReducedMotion()`** (`composables/motion/core/useReducedMotion.ts`, already imported by `GlassDock.vue`). Use the shared one.
- **A stale comment.** `tests/components/custom/dock/GlassDock.scroll-overflow.test.ts:82` still names `scroll-snap-align: start`.
- **Under Reduce Motion with no resolvable clock**, `glideTowards` writes the whole move in one frame (`write(1); land()`). If the tokens are missing, the move jumps in one frame without any error. Under the no-masking-fallback law it should throw instead.
- **What the tests hold.**
  - The lattice cases match source text (`box.left + box.width / 2 - (port.left + port.width / 2)`), as the file's older cases do.
  - The browser test reads `run.css` with a room it writes itself.
  - None of them holds the JS: the follow, the glide, the deferral, the settle or the first rest. LANDING says so. Items 3 and 4 show what that misses.
- **The lane's travel cell reads only the run's offset.** A step in a seat's painted place (the exchange) passes it. My `exchange` scene follows one seat across the change.
- **`isPort` treats `overflow: clip` as a port.** It predates the row, but the row's follow now runs a 0.5 s glide on every `aria-current` change of a plain run (the invitation today). Skipping a run that cannot scroll saves those frames.

### For round 2

- Each blocking item gets a cell in both engines that is red on 11.2.1 or on this row, as the case is, and green on the cure:
  - the caps' progress at a current end seat;
  - the peek and the swipe's rest at 360, 375 and 390;
  - fit to scroll and two round trips of resizes;
  - the first rest with no current seat, over three loads;
  - `window.__errors` empty through a scroll-to-fit resize.
- Re-read the invitation's `refine` before the note is rewritten. It moved twice today (12:52 and 13:18).
- The ratchet and boot-graph rebinds in LANDING will need measuring again once the row changes.

## Round 2

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-07 from 17:29 to 18:25 EST by this Mac's clock. I read ROOT.md, LANDING.md and SITES.md, `rows/01-run-centre.patch` and `cure.patch` in full, the cured `useDockRun.ts` whole, the parts of `dockMorphMeasure.ts`, `run.css`, `touch-floor.css`, `exitClock.ts` and `useDockSpring.ts` that the row reads or calls, and the lane's round-2 probes. Consumers were read with `git show` and `git grep` only. Nothing was committed, staged or changed on any branch or in a release worktree. Everything I wrote is under this folder: `trees/k2` (its builds deleted; the tree remains, below), `tools/critic-r2/`, `readings/critic-r2/` and this section.

**Verdict: holds after fixes.** On my own builds the centring, the room, the caps, the peek, the hold, the first rest and the plate hold in both engines, and every cell the lane cites reproduces. Two items block:
- **Behaviour:** under Reduce Motion, a dock mounted in a shadow root moves its run in one frame, and Home Assistant mounts its dock that way.
- **Record:** SITES's value.js line promises a centring the row cannot give there.

### Base and tree

- **Base.** `release/11.2.1` read `fd26daf23` at 17:29: `72e05af35` plus one visual spec, tagged `v11.2.1`. npm's `latest` read 11.2.1 at 17:55, so the row lands in 11.2.2, as LANDING says.
- **Tree.** `trees/k2` is an archive of `fd26daf23` without `docs/`, its own git root, with `node_modules` linked to the main checkout's.
  - Branch `base-br` (tag `base`); branch `cure`, which is `git am` of the row (tag `row`).
  - The row applies cleanly, and `git diff base row -- src tests` equals `cure.patch`, `index` lines aside: 13 files, 1,031 lines added and 161 removed.
- **Witness page.** `tools/critic-r2/page` is the lane's page with three switches, built over `base` and `row` by `tools/critic-r2/build.sh`:
  - `shadow=1` mounts the witness in a shadow root. The page's stylesheet is adopted there with every bare `:root` also naming `:host`, and the `@property` rules go on the document. This is Home Assistant's split (`frontend/src/core/sheet.ts` on `hassos/master`).
  - `plain=1` lays the run out plain.
  - `words=1` gives word tabs at any width.
- **Probes.** `runs.sh` runs them, one engine per guarded call:
  - `tools/critic-r2/critic2.mjs` holds my cells;
  - `probe2-k2.mjs` and `mark-k2.mjs` are the lane's `probe2.mjs` and `mark.mjs`, pointed at my builds.
- **Engines.** Chromium 149.0.7827.55 (Playwright's headless shell), and Playwright WebKit 26.5 under `guarded --exclusive webkit`.

### What holds

- **Units.** Guarded vitest, `--maxWorkers=2`, the dock suite and the dock style tests on the row: 48 files, 486 passed, 1 expected fail, 1 skipped (`unit-dock-row.log`).
- **The repo's browser test.**
  - Chromium: 23 of 23 on the row; 18 fail on the base's `run.css`.
  - WebKit: 23 of 23 on the row; 20 fail on the base's `run.css`.
  - Both as ROOT says (`browser-{chromium,webkit}-{row,base}.log`).
- **The lane's cells on my builds** (`{chromium,webkit}-probe2.json`, verdicts by the lane's `sum2.py` in `*-probe2-summary.txt`):
  - Chromium, four contexts: the row 89 GREEN and 1 n/a; the base 83 MISS, 6 GREEN (the `wrap` guard) and 1 n/a.
  - WebKit, three contexts: the row 66 GREEN and 1 n/a; the base 62 MISS, 4 GREEN and 1 n/a.
  - The rests:
    - every centring is within 0.5 px;
    - the cap at a current end seat is round, and mid-run both caps are cut;
    - each neighbour shows 15.9 to 18.5 px at 360 to 390;
    - swipes and wheels rest a seat within 0.45 px;
    - every resize step holds;
    - three loads with no current seat rest at one offset.
  - No page error in any scene.
- **The plate** (`{chromium,webkit}-mark.json`): on the row it sits within 0.34 px of its seat in Chromium and 0.5 px in WebKit, all 18 cells in each.
- **My cells** (`{chromium,webkit}-critic2.json`, `chromium-critic2-summary.txt`):
  - **pix.** The dock's pixels at rest match the base's: a run that fits (three seats with the first current at 1440, three with none current at 390), and a plain run with the middle page current.
    - Chromium: all 10 comparisons are 0 px, in five contexts covering light and dark, fine and coarse, and full and reduced motion.
    - WebKit: all 10 comparisons are 0 px, at 360, 390 and 1440 (`webkit-critic2b.json`, and the 1440 cells of `webkit-critic2.json`).
    - The fit cell of my first WebKit run at 390 held three seats with the first current. That run scrolls 21 px on the base too, so it is no fitting run, and its 1,345 px of difference say nothing. My second WebKit run (18:24) used three seats with none current.
  - **capsmove.** The page moves `aria-current` to the first page, then to the last. The current seat centres within 0.5 px, the cap at that end reads round and the far cap cut. Chromium at 390 coarse and 1440, WebKit at 360, 390 and 1440.
  - **intocur.** When `aria-current` enters a run that had none, the open seat takes the bound and centres, with neighbours showing on both sides:
    - Chromium at 390 coarse: 115 px, with 17.7 and 18.3 px showing.
    - WebKit at 390: 131 px, with 15.9 and 16.1 px showing.
    - WebKit at 360: 101 px, with 15.9 and 16.1 px showing.
    - At 1440 the run's middle seat comes in at its full 136 px, and both caps read cut.
  - **rapid.** Three moves 90 ms apart end centred within 0.4 px in both engines.
    - Under Reduce Motion no frame carries more than 9 % of the travel.
    - At full motion the one or two changes of direction are the dock spring's overshoot past the last target. The snap stays held through it, and the run ends centred with the snap handed back.
  - **keys.** Four ArrowRight presses 60 ms apart: the focused seat ends within 0.32 px, and no frame carries more than 10 % of the travel, Reduce Motion included. On the base, under Reduce Motion, the same keys move the run 144 to 156 px in one frame; the row cures that in the document.
  - **refold.** The reader moves the run 107 to 123 px off its rest, then the dock folds and reopens 120 ms later. The current seat ends centred within 0.5 px, and while the run shows no frame moves it more than 19 px.
  - **A long first frame.** `runExitClock` and the dock spring advance at most 33 ms a frame (`frameStep`), so a route render that stalls the first frame slows the glide rather than skipping part of it.
- **No new public name.**
  - The dock entry does not re-export `constants.ts`, so `dockRunReadingOf` and `DOCK_RUN_READING_ATTRS` stay internal.
  - `reach` is not in GlassDock's `defineExpose`.
  - The five `--_dock-run-*` values are private.
- **Records.** `register-lint.pattern` finds nothing in ROOT.md, LANDING.md, SITES.md or the row's added lines. The src comments carry dates and versions, and no ids.
- **Stacking.**
  - The row applies with `git am` on `fd26daf23`.
  - No other open lane's patch under `docs/tranches/BL/design` touches `run.css`, `useDockRun.ts`, `useDockRunMark.ts`, `dockMorphMeasure.ts`, `constants.ts` or `touch-floor.css`.
  - The 11.3.0 pass (`dock/wi8`) is still in design.
- **Round 1's six items are cured.**
  - Items 1 to 4 by the cells above, in both engines.
  - Item 5: no page error in any scene of mine or the lane's.
  - Item 6: the invitation's note holds at the head it was checked against (Notes).

### Blocking

1. **Under Reduce Motion, a dock in a shadow root moves its run in one frame.**
   - **Root.** `glideTowards` reads its reduced clock with `readExitClock("dock", true)`. That appends its probe to `document.body` and resolves `--spring-dock-exit-duration` and `--exit-curve` there.
     - Home Assistant adopts glass's sheet only in shadow roots (`adoptSheet` in `frontend/src/core/sheet.ts`, `:root` rewritten to `:root,:host`), and its document holds only the `@property` rules.
     - Neither token is registered, so the body resolves neither. The probe reads 0 s and `readExitClock` returns null.
     - The row then takes its `write(1); land()` branch.
   - **Cell `shadow`** (`critic2.mjs`): with the dock open, `aria-current` moves from the first page to the middle one. The largest one-frame move of the run, against its whole travel:

     | context | engine | in the document | in a shadow root |
     | --- | --- | --- | --- |
     | 390, fine, Reduce Motion | Chromium | 14 of 112 px, over 16 frames | 111 px in one frame |
     | 390, fine, Reduce Motion | WebKit | 17 of 114 px, over 11 frames | 114 px in one frame |
     | 390, coarse, Reduce Motion | Chromium | 9 of 116 px, over 18 frames | 115 px in one frame |
     | 1440, Reduce Motion | Chromium | 40 of 522 px, over 18 frames | 508 px in one frame |
     | 1440, Reduce Motion | WebKit | 72 of 525 px, over 11 frames | 525 px in one frame |
     | 390 and 1440, full motion | both | glides | glides (8 to 74 px a frame, 19 to 39 frames) |

   - **What else reaches it.** The seats' own exchange eases there, because the CSS clock resolves inside the shadow root, so the strip jumps while its seats ease. The same branch serves a key move and a press on a cut seat in that host.
   - **Why it is the row's.** On 11.2.1 glass never moved the run when `aria-current` moved. SITES tells Home Assistant to delete its own `reach()` for glass's "150 ms ease with Reduce Motion on". In its dashboard that ease would be one frame on every page pick made with the dock open. The brief's law for this motion: nothing changes in one frame.
   - **The cure.**
     - Read the clock where the run is styled: the probe goes in the run's own tree (the dock's root, or `run.getRootNode()`), as `readReducedClock(host)` already does with its host.
     - Where even that cannot resolve the clock, this new caller does not write the move in one frame without a word (no masking fallback). LANDING's 11.3.0 ruling can still settle the spring mount and the sheet.
   - **The cells.** `shadow=1`, an `aria-current` move and a key move, under Reduce Motion at 390 and 1440, in both engines: red on the row (one frame), green on the cure (no frame over half the travel). Then SITES's Home Assistant note and the CHANGELOG's "with Reduce Motion on it eases over 150 ms" hold as written.
2. **SITES's value.js line promises a centring the row cannot give there.**
   - **The dock.** value.js's shell dock (`demo/shell/dock/Dock.vue`, `origin/master` `b447e4304`) puts one `DockLayerGroup` in the run and every seat inside its layers. Home is the first seat of the `main` layer, with `aria-current="page"` on the home page.
   - **What the row does with it.**
     - The measure counts a layer group as no rest: `publishYield` takes `rest = 0` for `.dock-layer-group`.
     - So a run whose only child is a group never reads as scrolling with a seat. `shortest` stays Infinity, and none of `--_dock-run-seat`, `-lead`, `-trail` or `-beside` is written.
     - The run takes no room at its ends and no open-seat bound.
     - Home, the first seat, can rest no further in than offset 0: at the run's start, as on 11.2.1. LANDING says the same ("its face's first and last seats cannot rest centred at that end").
   - **What SITES says.** The table: "Home rests in the middle there, if the run scrolls". The other sites' note: "on a phone, if the shell dock's run scrolls with Home open, Home rests in the middle on the home page".
   - **The fix.**
     - Rewrite both: where the run scrolls on a phone, Home stays at the run's start as now; a seat further along the layer comes to the middle when it is current; the open seat keeps its length.
     - Add to the list at the top of SITES that a run whose seats sit in one layer group takes no room at its ends.

### Notes, not blocking

- **Atlas's phone bar.**
  - SITES's table gives the bar "a view's route" as its current seat.
  - The bar's run marks none: `DockDashboardSelect` or `DockSearch`, `DockSectionCell`, `DockGlossary` and `DockSavedViews` on `u/o45-atlas` `2b08f35` carry no `aria-current`. That head's dock is unchanged since the `253c41c` SITES read.
  - The atlas note does not mention the bar. If its run scrolls on a narrow phone, it now opens with its first cell in the middle and half the strip empty. Read whether it scrolls at 320 to 390, or add a line.
- **The invitation's note** names `refine` at `195eda5`.
  - At 17:29 `refine` read `dd60727`: two reel fixes and a media-query refactor.
  - The dock is still `run="plain"` with the reel in the run, and `centre()` and `draw()` are still there (lines 204 and 212), so the note holds.
  - Name the head it was read at when it is sent.
- **A seat's own exchange steps in one frame** (pre-existing). In every `shadow` cell, on both trees, the arriving compact seat goes from 24 px to its open length in one frame: an `auto` width does not interpolate to a length. LANDING routes it to 11.3.0. Under Reduce Motion the same law applies to it as to item 1.
- **A finger that moved the run while `aria-current` moved.**
  - My `swipecur` drag (CDP touch moves) did not scroll the run in Chromium. The deferred centring ran on the lift, and the current seat ended within 0.36 px.
  - ROOT's ruled path, where a finger that moved the run keeps its rest and the centring is dropped, is unread by me.
  - The brief says "defer"; dropping the centring is a reading of that, and the owner may rule either way.
- **Word tabs under the bound.** The open word tab is 115 px at 390 coarse, 131 px at 390 fine and 101 px at 360 (WebKit). The words are 40 px long, and in both engines nothing runs past the tab. A longer label on a narrower phone could; gaggle's tabs are words on a phone. 11.2.1's 148 px tab had the same limit at a longer length. Not read.
- **Bytes.** The row adds 5,001 B to the dock's minified script (1,685 B gzipped). The boot graph's rebind to 501 KiB leaves 93 B; 502 KiB leaves 1,117 B for the next patch.

### For round 3

- The `shadow` cells, red on the row and green on the cure, in both engines, under Reduce Motion, for an `aria-current` move and a key move.
- SITES's value.js lines rewritten, and the atlas bar's line.

### What remains on disk

- **Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:**
  - `trees/k2/kpage`, `kpage-dist-base` and `kpage-dist-row`: the page sources copied into the tree and the two builds, 1.1 MB.
  - The tree's `node_modules` link.
- **Remains: `trees/k2`, 29 MB.** The permission check refused `rm -rf` on it. It is an archive of `fd26daf23` without `docs/`, with its own `.git` (branches `base-br` and `cure`, tags `base` and `row`). Nothing outside it points to it, and it can go whole.
- **Kept:**
  - `tools/critic-r2/` (88 KB): the page, `build.sh`, `critic2.mjs`, the two pointed probes, `runs.sh`, `webkit2.sh` and `sum.py`. They rebuild the cells on any tree laid out the same way.
  - `readings/critic-r2/` (380 KB): every log and cell cited above.
- **Left untouched:** `trees/c1`, the build seat's tree.


## Round 3

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-07 from 18:56 to 19:32 EST by this Mac's clock. I read ROOT.md (round 3 in full, and the sections round 3 cites), LANDING.md and SITES.md, `rows/01-run-centre.patch` and `cure.patch` in full, the cured `useDockRun.ts` and `exitClock.ts` whole, the new browser test, and the lane's round-3 page and cells. Consumers were read with `git show`, `git grep` and `git log` only. Nothing was committed, staged or changed on any branch, in a release worktree or in a consumer. Everything I wrote is under this folder: `tools/critic-r3/`, `readings/critic-r3/` and this section.

**Verdict: does not hold.** Round 3's cure holds: in a shadow root under Reduce Motion the run now eases for an `aria-current` move, a key move and a press, in both engines, and nothing changes for a dock in a document. Two items block:
- **Behaviour:** a mouse press held as a hand holds one on a seat the run cuts no longer selects that seat, in Chromium and in Playwright WebKit. 11.2.1 selected it in the same scene at 1440.
- **Record:** the Home Assistant note says `reachOf()` has no test. One does, and the note's step 2 would break that test file.

### Base and tree

- **Base.** `release/11.2.1` in `~/Programming/.glass-release-1121` read `fd26daf23` (`v11.2.1`) at 18:56 and 19:29, local and on the remote. No `release/11.2.2` exists, and npm's `latest` read 11.2.1 at 19:29.
- **Tree.** I reused round 2's `trees/k2` rather than make a new one. Its `base-br` was checked blob by blob against `fd26daf23` without `docs/`: the same tree, plus a tracked `node_modules` link.
  - Branch `r3` from `base-br` holds `git am` of the round-3 row, tagged `row3`. It applies cleanly.
  - `git diff base-br row3 -- src tests` equals `cure.patch`, `index` lines aside. The two patches' sha256 match ROOT's.
  - Against round 2's row (branch `cure`), round 3 changes four files: `exitClock.ts` (the `within` argument), the Reduce Motion branch of `glideTowards` (the read in the run's tree, and the warning), the README's layer-group sentence, and the new `exit-clock.browser.test.ts`. Every other line of `src` is round 2's, so round 2's cells stand for it except where a cell below reads otherwise.
- **Witness page.** `tools/critic-r3/page` is the lane's round-3 page with one switch added: `observe=1` counts child-list records on the witness's root, the shadow root or the document's body.
  - `build.sh` builds the page over `base-br` (11.2.1), `cure` (round 2's row) and `r3`.
  - `critic3.mjs` holds the cells, `runs.sh` runs one engine's batch inside one guarded call, and `sum.py` gives the verdicts.
  - Each cell runs with the witness in the document (`shadow=0`) and in a shadow root with the sheet adopted as Home Assistant adopts it (`shadow=1`).
- **Engines.**
  - Chromium 149.0.7827.55 (Playwright's headless shell), 19:11 to 19:18.
  - Playwright WebKit 26.5, under `guarded --exclusive webkit`: 19:06 to 19:10, then 19:28 to 19:29.

### What holds

- **Units.** Guarded light vitest, `--maxWorkers=2`, on `r3` (`unit-r3.log`): 54 files, 520 passed, 1 expected fail, 1 skipped, and no `[GlassDock]` warning in the log. The run took the dock suite, the dock style tests, and the seven files that read or mock `readExitClock`.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` is clean on `r3` (`typecheck-r3.log`).
- **Browser tests** (`browser-*.log`), each in Chromium and in WebKit:
  - `run-centre.browser.test.ts`: 23 of 23 on `r3`.
  - `exit-clock.browser.test.ts`: 4 of 4 on `r3`. With `exitClock.ts` taken back to round 2's row, 1 of 4 fails, the shadow-root case ("expected null to deeply equal { ms: 200, half: 0.5 }").
- **The shadow cells** (`{chromium,webkit}-critic3.json`, verdicts in `*-summary.txt`). Under Reduce Motion the largest one-frame step is given as a share of the travel, then the seat's end against the port's centre:

  | cell, shadow root, Reduce Motion | 11.2.1 | round 2's row | round 3's row |
  | --- | --- | --- | --- |
  | `move`, Chromium: 390 fine, 390 coarse, 1440 | no travel; the seat stays 94 and 109 px off at 390, 26 px at 1440 | one frame (111, 115 and 508 px) | 17 or 18 frames, largest 7 or 8 %, ends within 0.47 px |
  | `move`, WebKit: 390, 1440 | no travel; 97 and 10 px off | one frame (114 and 525 px) | 10 or 11 frames, largest 15 to 20 %, ends within 0.13 px |
  | `key`, Chromium | one frame (144 and 156 px) at 390; no travel and 182 px off at 1440 | one frame | 17 or 18 frames, largest 8 or 9 %, ends within 0.37 px |
  | `key`, WebKit | one frame (144 px) at 390; no travel at 1440 | one frame | 9 to 11 frames, largest 14 or 15 %, ends within 0.28 px |
  | `press` on a cut seat (`mouse.click`, no hold), Chromium | one frame, 31 to 130 px | one frame, and the press then lands on another seat: page 1 stays current at 390 and at 1440 | 16 or 17 frames, largest 7 to 11 %, the pressed seat current and centred within 0.31 px |
  | `press`, WebKit | one frame at 1440; no seat cut far enough to press at 390 | one frame; page 1 stays current at 390 and at 1440 | 10 or 11 frames, the pressed seat current and centred |

  - The same cells in the document read the same on round 2's and round 3's rows, frame for frame within one frame, in both engines.
  - At full motion every cell glides on both rows in both mounts.
- **The clock's length.** In Chromium the reduced ease runs 120 to 136 ms from the frame before the first move to the last; in WebKit, 142 to 159 ms, as its headless frames are longer. This is the dock's exit clock, about 126 ms by the stylesheet, under the 150 ms bound (Notes).
- **`noclock`.** Round 3's row writes the move in one frame and warns once per dock, in the document and in a shadow root, in both engines, and is silent on the second move. Round 2's row does the same without the warning.
- **The probe's own records.** In a shadow root each reduced glide adds two child-list records on the root (the probe in, the probe out), as the body probe does in a document. Home Assistant observes no shadow root's child list: its two MutationObservers watch an overlay layer and a sheet's scroller.
- **No new public name.** `readExitClock` is not re-exported by any entry, so its fourth argument is internal. `reach` keeps its type. The `--_dock-run-*` values are private.
- **Records.**
  - The src comments carry dates and versions, and no ids.
  - `register-lint.pattern` finds nothing in the row's added lines.
- **Consumers, at the heads SITES names, read again at 19:00 to 19:20:**
  - Atlas: `u/o45-atlas` is still `2b08f35`, and `Dock.phone.browser.spec.ts` holds the bar unscrolled at 320, 340, 360, 371, 372 and 390, as SITES says.
  - value.js: `origin/master` is still `b447e4304`. Home in the `main` layer carries `aria-current="page"`, and no other seat of the layer group marks one.
  - Home Assistant: `apx/ui-r17` is still `5fffc69bb` and pins 11.2.1. Its sheet split is the one the page emulates: `scopeRoots` with the bare `:root` regex, and `@property` hoisted to the document. Under Reduce Motion its motion bridge sets `--spring-dock-settle: 0s` on `:host`, so its run's clock is the 120 ms floor.
  - gaggle, keyframes.js, fourier-analysis and daraksha read at the heads SITES names.

### Blocking

1. **A held mouse press on a seat the run cuts does not select it.**
   - **The scene.** With the dock open on the lane's page, the mouse goes down on the visible part of the first seat the port cuts at its far end. It is held 80 or 120 ms, as a hand holds a click, then lifted. The cells are the `hold` scene in `critic3.mjs`, in the document, full motion and Reduce Motion, with page 1, 3 or 5 current (`chromium-hold-cur*.json`, `webkit-hold-cur1-120.json`; the Reduce Motion and shadow rows are in `chromium-critic3.json`).
   - **The readings.** How far the run moved before the button lifted, where the click landed, and whether the pressed seat became current:

     | engine, width | 11.2.1 | round 3's row |
     | --- | --- | --- |
     | Chromium 1440, full motion, page 1, 3 or 5 current, 80 or 120 ms, document and shadow root | the run moves 43 to 83 px; the click lands on the pressed seat (page 12), which becomes current, 8 of 8 cells | the run moves 335 to 495 px; the click lands on the run, the current page stays current, and the run rests with the pressed seat centred and the current one off the middle, 8 of 8 cells |
     | Chromium 1440, Reduce Motion, 120 ms | the run moves 56 and 89 px; selected | the run moves 613 and 616 px; not selected |
     | Chromium 390, fine, full and Reduce Motion | no seat is cut far enough to press: a neighbour shows 1.5 px | the run moves 48 to 81 px; not selected, 10 of 10 cells |
     | WebKit 1440, full motion, 120 ms | the run moves 69 px; selected | the run moves 485 px; not selected |
     | WebKit 390, full motion, 120 ms | no seat to press | the run moves 63 px; not selected |

   - **Root.** The engine focuses the pressed seat at `mousedown`, and `onActivate` reaches on that `focusin`, so the glide starts while the button is still down. A seat cut at the far end of a run with room at its ends now glides half the port to the middle, so within 80 ms it has left the pointer. The `mouseup` lands on another seat or between seats, the engine dispatches the `click` to the common ancestor (the run), and the seat's own click handler never runs. The mechanism is on 11.2.1 too, but there a cut seat was the run's last, whose rest was a short way off, so the press held. The row makes every cut seat a mid-run seat with a long travel, and gives each neighbour 18 px of peek to press. The brief names this path ("(d) … a press on a cut seat"), and the press is the reader's choice of page. A touch is not affected: a finger on the run defers the reach until it lifts, and the tap's click follows.
   - **What the lane's cells missed.** `mouse.click()` sends the down and the up in the same task, so the run has not moved when the button lifts; my `press` cells hold on the row for that reason.
   - **The cure, at the root.** A focus the engine does not mark visible, which is a pointer's focus, reaches for nothing. The press's own `click`, which `onActivate` already hears in capture after the button lifts, does the reach, as a finger's lift already does. A key's focus is visible and still reaches on `focusin`. Nothing else changes: the click's reach and the `aria-current` move that follows target the same seat, and `reach` returns early when `glideSeat === seat`.
   - **The cells.** The `hold` scene in both engines, at 390 and 1440, fine pointer, full motion and Reduce Motion, in the document and in a shadow root, held 80 and 120 ms. Each should be red on round 3's row, and green on the cure: the pressed seat current, the glide starting after the button lifts, and the seat ending centred within 1 px.
2. **The Home Assistant note says `reachOf()` has no test, and its step 2 would break the test file that has one.**
   - **What the note says.**
     - ROOT, round 3: "`reachOf()` has no test to delete".
     - SITES: "No test reads `reachOf()`".
     - Step 2: "Delete … `reachOf()` in `dock_fit.ts`".
   - **What the house has.** On `apx/ui-r17` (`5fffc69bb`), `tests/frontend/unit/tiles/climate_r11_look.test.ts` imports `reachOf` (line 12). Its block "the dock's run on a phone (O23)" (lines 95 to 110) holds three cases. Deleting `reachOf()` breaks the file's import, and every case in it fails, the climate cases included.
   - **A second line in the same note.** "Your arrow keys (`dock_keys.ts`) can stay as they are. A focus on a page seat the run cuts brings that seat to the middle; a seat already in view stays where it is." The house's arrows are glass's own roving: `dock_keys.ts` only moves the Tab stop after glass's move. So each arrow is a key move, and a key move always brings the focused seat to the middle (`moveTo` calls `reach(seat, true, true)`). The note should say that each arrow brings the seat it reaches to the middle.
   - **The fix.**
     - Step 2 also deletes that `describe` block and its import.
     - The keys line says what a key move does.
     - ROOT's round-3 line about the test is corrected.

### Notes, not blocking

- **The reduced clock is not 150 ms.**
  - The CHANGELOG ("eases over 150 ms"), LANDING ("the run's 150 ms reduced clock"), SITES's list, the atlas note ("a 150 ms ease") and the Home Assistant note ("eases over 150 ms") give the bound as the length.
  - The run eases on `--spring-dock-exit-duration`, held to at most 150 ms. That is `clamp(0.12s, 0.43s × 0.293, 0.25s)`, about 126 ms, in glass's sheet, and 120 ms in Home Assistant, whose motion bridge zeroes `--spring-dock-settle` under Reduce Motion.
  - Say "a short ease, about an eighth of a second" or "at most 150 ms", or give 126 ms.
- **The invitation moved after the note was read.**
  - `refine` is now `b493901` (18:59). `d933f15` (18:54) put day and night and the song in glass's `#capsule` and took the second separator out.
  - The note's description of the run ("a second separator, day and night, and the song") and its step 4 now describe work the site has done. The note's main line holds: the run is still `run="plain"` with its reel, `centre()` at line 204 and `draw()` at 212.
  - `b493901` raised the site's all-JS cap to 212.4 KB gzipped, with 212.29 KB used. The bump's 1.8 KB gzipped will trip `check-public.mjs`, so the bytes line can say that the cap needs about 2 KB, where it now says "if".
  - Re-read `refine` when the note is sent.
- **LANDING's CHANGELOG placement** names 11.2.1's anchors ("after the static dock's line", "after the finger-resting entry"), while "The version" puts the lines under a new 11.2.2 section. Say how the new section is laid out.
- **Stacking with 11.3.0.** The API lane (`design/m1-api/cure.patch`, on 11.2.1) rebinds the same `MAX_EAGER_JS_BYTES` line and comment block, 496 to 497 KiB. When 11.3.0 is stacked on 11.2.2 the two rebinds conflict as text, and the ceiling is measured again on the stack. The same lane's dock README hunk sits 15 lines past this row's second README hunk and applies with an offset. LANDING's stacking section can name both.
- **A 1 px flicker at a morph's end** (WebKit, the lane's round-2 reading `webkit-probe.json`, `dark-390-coarse-full`, `open-5`, frames 18 to 20): the offset reads 166, 165, 166. The hold writes when the centre is 0.5 px or more away, and WebKit keeps whole-pixel offsets, so a centre at a half pixel is written one way and then back. Comparing against more than 0.5 px, or against the rounded offset, would stop it.
- **Bytes.** I did not rebuild. The lane's round-3 readings (`readings/r3/bytes/`) agree with the row: minified `dock.js` +5,248 B (+1,847 B gzipped) over 11.2.1, `npm pack` 3,283,862 B unpacked, and the boot graph at 513,264 B, so 502 KiB leaves 784 B.

### For round 4

- The `hold` cells, red on round 3's row and green on the cure, in both engines, with the shadow-root and Reduce Motion variants.
- The Home Assistant note's step 2 and keys line, and ROOT's line about the test.

### What remains on disk

- **Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:** the page sources copied into `trees/k2` and the three page builds (`k3page`, `k3page-dist-{base-br,cure,r3}`), about 1.7 MB. I also removed the `node_modules` link I made in `trees/k2` for this round.
- **Remains: `trees/k2`, 29 MB.** It is round 2's tree with branch `r3` (tag `row3`) added, holding no build output. Nothing outside it points to it, and it can go whole.
- **Kept:**
  - `tools/critic-r3/`: the page, `build.sh`, `critic3.mjs`, `runs.sh` and `sum.py`.
  - `readings/critic-r3/`: every log, cell and summary cited above.
- **Left untouched:** `trees/c1`, the build seat's tree. No probe, server or browser of mine is left running.


## Round 4

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-07 from 20:09 to 20:55 EST by this Mac's clock. I read:
- ROOT.md: round 4 in full, and the lines it corrects in round 3.
- LANDING.md and SITES.md in full.
- `rows/01-run-centre.patch`'s message, and `cure.patch` in full: round 4's one `src` change and its two new test files line by line, the rest against round 3's critique, which read them whole.
- The cured `useDockRun.ts` whole.

Consumers were read with `git show`, `git grep` and `git log` only. Nothing was committed, staged or changed on any branch, in a release worktree or in a consumer. Everything I wrote is under this folder (`tools/critic-r4/`, `readings/critic-r4/` and this section), plus six lines in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

**Verdict: holds after fixes.** Round 3's two items are cured:
- A mouse press held 80 or 120 ms on a seat the run cuts now chooses that seat, and the run holds still until the button lifts. This holds in 32 of 32 cells, where round 3's row failed all 32.
- The Home Assistant note now deletes the test block too.

The cure's own edges hold but one. Two items block:
- **Behaviour.** A mouse press held on a seat while the run is still gliding misses the seat, in Chromium and in Playwright WebKit. The glide can come from a press on a far seat or from the page's own `aria-current` move. At 150 and 200 ms into the glide it misses in 8 of 8 cells; 11.2.1 chooses the seat in 32 of 32 in the same scene.
- **Record.** ROOT and LANDING say the `run-press` key case reads a key's focus reaching. It passes with every focusin's reach taken out, in both engines.

### Base and tree

- **Base.** `release/11.2.1` in `~/Programming/.glass-release-1121` read `fd26daf23` (`v11.2.1`, tagged 17:20) at 20:10, local and on the remote. No `release/11.2.2` or `v11.2.2` is on the remote, and npm's `latest` read 11.2.1 by 20:19.
- **Tree.** I reused `trees/k2`, the critic tree of rounds 2 and 3.
  - `base-br`'s `src`, `tests`, `demo`, `scripts` and `package.json` hash the same as `fd26daf23`'s.
  - Branch `r4` from `base-br` holds `git am` of the round-4 row, tagged `row4`. It applies cleanly.
  - Its `src` and `tests` trees (`2dcf2d4c6`, `8bba95088`) are the build seat's `row-r4`'s. `git diff base-br row4 -- src tests` equals `cure.patch`, `index` lines aside, and both patches' sha256 match ROOT's.
- **What round 4 changes.** Against round 3's row (branch `r3`), round 4 changes one `src` file, `useDockRun.ts`: the `onActivate` guard and two comments. It adds `run-press.browser.test.ts` and its fixture. Round 3's readings stand for every other line.
- **Witness page.** Round 3's (`tools/critic-r3/page`), built over `base-br` (11.2.1), `r3` (round 3's row) and `row4` by `tools/critic-r3/build.sh`.
  - `tools/critic-r4/critic4.mjs` holds the edge cells. `runs.sh` and `pressglide.sh` run one engine's batch inside one guarded call. `sumhold.py` and `sumedges.py` give the lines quoted here.
- **Engines.**
  - Chromium 149.0.7827.55 (Playwright's headless shell): 20:27 to 20:34, then 20:35 to 20:52.
  - Playwright WebKit 26.5, under `guarded --exclusive webkit`: 20:19 to 20:27, then 20:46 to 20:49, after a ten-minute wait for the lock.

### Round 3's items

1. **A held mouse press on a cut seat: cured.** The `hold` scene (round 3's `critic3.mjs`, unchanged, `HOLD_MS` 80 and 120) ran at 390 and 1440, full motion and Reduce Motion, in the document and in a shadow root (`{chromium,webkit}-hold{80,120}.json`). Each row below is 8 cells. "Moved by the up" is how far the run travelled before the button lifted.

   | engine, width | 11.2.1 | round 3's row | round 4's row |
   | --- | --- | --- | --- |
   | Chromium 390 | no cut seat to press | 8 of 8 RED: moved 42 to 80 px, the click on the run | 8 of 8 GREEN: moved 0 px, the pressed seat current, ends within 0.36 px |
   | Chromium 1440 | 8 of 8 select the seat (moved 31 to 89 px) | 8 of 8 RED: moved 321 to 618 px | 8 of 8 GREEN: moved 0 px, ends within 0.45 px |
   | WebKit 390 | no cut seat to press | 8 of 8 RED: moved 46 to 81 px | 8 of 8 GREEN: moved 0 px, ends within 0.36 px |
   | WebKit 1440 | 8 of 8 select the seat (moved 42 to 91 px) | 8 of 8 RED: moved 308 to 619 px | 8 of 8 GREEN: moved 0 px, ends at 0 px |

   - `run-press` on the row: 4 of 4 in each engine.
   - With round 3's `useDockRun.ts`, its two press cases fail in each engine. The run moved 61 and 76 px before the up in Chromium, and 56 and 70 px in WebKit.
2. **The Home Assistant note: cured.**
   - SITES's step 2 now deletes the `reachOf` import (line 12) and the block "the dock's run on a phone (O23)" (lines 95 to 110).
   - The keys line says that each arrow onto a page seat is a key move, which brings the seat to the middle.
   - ROOT's round-3 line is struck in place.
   - Read again at `apx/ui-r17`'s head, now `dc43d1ccc` (20:17). The two commits since `573d3bef9` change nothing under `frontend/src` or `tests`, and the lines stand where SITES puts them.

### What holds

- **Units.** Guarded light vitest, `--maxWorkers=2`, on `row4`, with the dock suite and the dock style tests (`unit-row4.log`): 47 files, 462 passed, 1 expected fail, 1 skipped, as LANDING says. No `[GlassDock]` warning appears.
- **Types.** `vue-tsc --noEmit -p tsconfig.src.json` is clean on `row4`.
- **Browser tests** on `row4`, in each engine: `run-centre` 23 of 23, `exit-clock` 4 of 4.
- **Bytes.** The library build of `row4` (`bytes-row4.tsv`) reads each figure ROOT gives for round 4:
  - `dist/dock.js`: 80,822 B minified, 27,150 B gzipped.
  - The dock's CSS: 9,422 B gzipped.
  - `npm pack`: 3,283,910 B unpacked.
- **Stacking.** The 11.3.0 API lane's `cure.patch` (sha256 `0afc01cf8bb3d1b5…`, 19:50) applies on `row4` on a scratch index with one offset: the dock README hunk, 12 lines down, as LANDING says.
- **The version and the CHANGELOG.** The four struck comments carry `[2026-12-07 · 11.2.2]` (three in `run.css`, one in `touch-floor.css`). The new section's layout matches 11.2.1's.
- **The register lint** finds nothing in LANDING, SITES, ROOT or the row's added `src` lines.
- **The cure's edges.** Each was read on 11.2.1 and the row, in both engines, at 390 and 1440, unless the line says otherwise (`{chromium,webkit}-edges-{full,reduce}.json`, `*-pressglide*.json`, `webkit-wiggle.json`):
  - **A key's focus still reaches.**
    - The scenes: Tab from Home onto the current seat, which the run cuts after the reader wheeled the run to its start; and Shift+Tab from the song. Both ran in the document and in a shadow root.
    - The engine marks the focusin visible in both engines, so the guard lets it through.
    - The row ends with the seat centred within 0.5 px in every cell. In WebKit the run's own glide carries it there; how Chromium gets there is in Notes.
    - A script's focus that the engine marks visible (no interaction before it) glides the seat to the middle in both engines: 83 px at 390, 643 to 646 px at 1440.
  - **A press that drags.**
    - With a 40 px drag, a link drag starts and nothing is chosen, on both refs in both engines. The row moves nothing while the button is down; 11.2.1 moved the run 70 px.
    - With a 3 px wiggle, Chromium starts a link drag on both refs. In WebKit, a wiggle toward the seat's middle chooses the seat on both refs, and the row then centres it.
    - No press left a text selection.
  - **A finger's long press** (Chromium only, a CDP touch held 700 ms, beside a 60 ms tap, 390 coarse).
    - On both refs the run holds still while the finger is down, and the lift's click chooses the seat.
    - The row then centres it: 29 px in 214 to 225 ms.
    - Playwright gives WebKit no trusted touch held longer than a tap, so the WebKit long press is unread.
  - **A press on a seat already centred.**
    - Held 120 ms on the current seat, the run moves 0 px on the row and the click lands, in full motion and under Reduce Motion.
    - Held on a whole neighbour at 1440, the run holds still and the click chooses the seat. The run then glides 106 px to centre it: 266 ms in WebKit and 444 ms in Chromium, 120 to 145 ms under Reduce Motion.
  - **The capsule.**
    - The boxes of Home, day and night, the song, the capsule and the dock are equal to 11.2.1's at 390 and 1440, in both engines.
    - Presses held 120 ms on the song and on day and night move the run 0 px on both refs.
    - ArrowRight from the last page into the capsule moves nothing.
    - ArrowLeft from the capsule onto a page the run cuts glides: 303 to 305 px at 390 and 1,151 to 1,152 px at 1440. Its largest frame is 7 to 13 % of the travel.

### Blocking

1. **A press held while the run glides misses its seat.**
   - **The scene** (`pressglide` in `critic4.mjs`, 1440, page 6 current, in the document). A glide begins, from one of two starts:
     - a click on page 11, five seats along;
     - the page's own `aria-current` move to page 11 (`window.__setCur`, the brief's carousel path).

     150, 200, 250 or 300 ms later the mouse goes down on page 5. It aims at the middle of the part of page 5 that shows at that moment, is held 120 ms, and lifts.
   - **The readings**, the same for both starts and in both engines (`{chromium,webkit}-pressglide-{click,cur}.json`):

     | press after | 11.2.1 | the row, full motion | the row, Reduce Motion |
     | --- | --- | --- | --- |
     | 150 ms | page 5 chosen | the run moves 63 to 73 px during the hold, the button lifts over page 6, the click goes to the run, page 11 stays current | page 5 chosen: the reduced ease has ended |
     | 200 ms | page 5 chosen | the run moves 16 to 21 px, the button lifts between seats, the click goes to the run, page 11 stays current | page 5 chosen |
     | 250 or 300 ms | page 5 chosen | moves 3 px or less, page 5 chosen | page 5 chosen |

     - The row misses 8 of 16 full-motion cells. 11.2.1 chooses page 5 in 32 of 32 cells.
     - With page 8 as the glide's target (two seats along), the run moved 24 px during the hold, and the 93 px seat was still chosen (Chromium, `chromium-pressglide.json`).
   - **Root.**
     - A finger on the run stops a glide where it is (`onTouchStart`) and holds any centring until it lifts. A mouse or pen button does neither.
     - Round 4's guard keeps the press from starting a glide. A glide already running still carries the held seat away: it may have started from a press on another seat, a key move, the page's carousel or a route change.
     - 11.2.1 glides only toward a cut seat, to the start anchor, and never when `aria-current` moves, so the scene holds there.
     - This is round 3's first item with the glide begun elsewhere.
   - **The claims it contradicts.** Each holds once the cure lands:
     - the CHANGELOG lines: "so a press held for a moment still chooses the seat under it";
     - SITES: "so a press held as a hand holds one still chooses the seat under it";
     - ROOT: "The cure moves nothing until the up".
   - **The cure, at the root.** A primary button that goes down in the run holds the run as a finger does: a running glide stops where it is, with the snap held, and any centring waits for the lift. The click then reaches as it does now. A press that lifts with no click (a drag off the seat) leaves the run to settle on the nearest seat, as a finger that stopped a glide does.
   - **The cells.** `pressglide`, both starts, in both engines, full motion: red on the row and green on the cure. `hold` and `run-press` stay green.
2. **The `run-press` key case does not read a key's focus reaching.**
   - **What the records say.**
     - ROOT, round 4: "the two key cases pass, as a key's focus reached there too".
     - LANDING's 11.3.0 list: "the run's reach on a press and a key's focus (`run-press`, …)".
   - **The reading.** With `onActivate` returning on every `focusin`, so that no focus reaches at all, `run-press` passes 4 of 4 in each engine (`browser-run-press-{chromium,webkit}-nofocusreach.log`). The open seat is wholly out of the port before the Tab. The engine's own focus scroll and the run's centred snap put it in the middle with or without the run's reach.
   - **The behaviour holds.** My Tab cells show the row still reaching on a key's focus in WebKit (the glide after the engine's frame, Notes), and on a visible script focus in both engines.
   - **The fix.** Either way, the line in ROOT and LANDING is corrected:
     - say what the case reads: a Tab onto a seat the port hides ends in the middle;
     - or make the case bite: Tab onto a stop seat the port cuts by a few pixels, which no engine scroll moves (my `prog` cells: a seat cut by 2.7 px stays where it was after a focus in both engines), so that only the run's reach can bring it to the middle.

### Notes, not blocking

- **A Tab onto a seat the port hides moves the run in one frame. This is on 11.2.1 too, so it goes to 11.3.0.**
  - **Chromium.** The run moves in one frame on 11.2.1 (208 to 213 px at 390), on round 3's row and on the row (298 to 1,151 px), with full motion and under Reduce Motion. The engine's focus scroll lands before the run reads the seat, so reach finds it in view.
  - **WebKit.** The run shows its destination for one frame, returns to where it was, then glides. On 11.2.1 this is 215 px at 390. On the row it is 305 px at 390 and 1,152 px at 1440; 11.2.1's seat there was partly shown, and it glided 65 px.
  - **The cause.** The engine's scroll lands between the run's reading of where the glide starts and the glide's first frame.
  - LANDING's 11.3.0 list can carry it, with these cells (`tab`, `tabback`).
- **A script's focus after a pointer press no longer reaches.** LANDING says so. The readings at 1440:
  - **Chromium**, `focus()` without `preventScroll`. 11.2.1 glides 89 px. The row leaves seat 7 with 9.1 of 91.7 px showing (23.7 of 88.4 in a shadow root).
  - **WebKit**, the same call. 11.2.1 shows the destination for a frame, then glides 91 px. On the row the engine's own scroll moves the run 137 px in one frame, and the seat rests whole at the port's edge.
  - **With `preventScroll`.** 11.2.1 glides in both engines. The row leaves 6.6 to 9.1 px of the seat showing.
  - **Who focuses a seat from script.**
    - reka's focus return uses `preventScroll`.
    - atlas has its `restoreFocus` (`Dock.vue`, line 441) and its glossary and search seats' click handlers.
    - keyframes.js has `ChromeDock` and `MbabbMenu`.
    - By SITES's reading none of these docks' runs scrolls, except atlas's rail. atlas's `restoreFocus` returns focus to whatever held it when a menu opened.
  - The cure in item 1 would let a press wait for its lift without the `:focus-visible` guard, so a script's focus could reach again. Whether it should is 11.3.0's call.
- **A sliver at the far end.** At 1440 with page 1 current, the first seat the port cuts shows 6.5 px on the row (38 px on 11.2.1). In WebKit a 3 px move toward the port's middle took the pointer off it, and the click went to the run. The same move toward the seat's middle chose it. The peek's width is generic on both versions (run.css, THE PEEK IS GENERIC ON BOTH EDGES).
- **Consumers read again.**
  - The invitation's `refine` is now `f310618`, a copy change. `src/parts/SiteDock.vue` and `scripts/check-public.mjs` are unchanged, and the lines SITES cites (204, 212, 386) stand.
  - Home Assistant: as above.
  - atlas's `u/o45-atlas` is still `2b08f35`.
  - The notes hold.
- **Not re-read this round:** the 1 px WebKit flicker at a morph's end, and the demo's boot graph. The row's `src` is round 3's but for `onActivate`, and the library bytes agree to the byte.

### For the landing

- Item 1's cure and its `pressglide` cells. The CHANGELOG, SITES and ROOT lines then hold as written.
- Item 2's line in ROOT and LANDING, or a key case that bites.

### What remains on disk

- **Deleted**, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv` and each removed with `git -C trees/k2 clean -fdxq` scoped to its path:
  - `trees/k2/dist`, 5.3 MB;
  - the three page builds `k3page-dist-{base-br,r3,row4}`, 1.7 MB;
  - the copied page sources `k3page`;
  - the `node_modules` link I made, the link alone.
- **Remains: `trees/k2`, 30 MB.** It is round 2's tree with branches `r3` and `r4` added (tags `row3` and `row4`), and it holds no build output. Its tracked `node_modules` link is absent from the working tree, as round 3 left it. Nothing outside it points to it, and it can go whole.
- **Kept:**
  - `tools/critic-r4/`: `critic4.mjs`, `runs.sh`, `pressglide.sh`, `sumhold.py` and `sumedges.py`.
  - `readings/critic-r4/`: every log, cell and byte reading cited above.
- **Left untouched:** `trees/c1`, the build seat's tree. No probe, server or browser of mine is left running.
