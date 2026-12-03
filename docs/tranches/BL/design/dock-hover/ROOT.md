# Dock hover: roots and cure

Rooted 2026-12-02 by the build seat (claude-opus-5-5), rounds 1 and 2. For 11.1.4, then 11.2.0.

The owner, 2026-12-02 00:40 to 00:43, relayed verbatim by the wedding session:

> (A) if you go to hover over the dock's darkmode toggle when collapsed, it should stay collapsed and allow you to toggle--if you hover elsewhere, it should expand--communicate with glass-ui

said of the tracker's dock (`NavDock.vue`: folded at rest, `collapse="closed"`, the dark-mode switch in `#persistent-end`), and

> (B) the dock shifts down on hover, too, communicate with glass-ui;

said of the invitation's dock, which never folds (`:collapse="false"`).

## Round 2

The round-1 critic (`critique.md`) held the rule and the code and blocked the round on three items. Each is cured here at its root:

| item | root | cure |
| --- | --- | --- |
| B-1. The cure turns `tests-visual/release-10-1-3.spec.ts` RED and the patch leaves it as it was | The spec's harness opens the folded dock by resting the mouse on its persistent "Edit contour" seat, which 10.1.3 did and 11.1.4 stops on purpose. Seven cells (the O-110 expand and mid-expand press cells, D-2, D-3, the critique-4 plate and frozen-travel cells, and the critique-7 zoom cell, which the critic's list did not name) lost their premise. | The patch now carries the spec: those cells open the dock by a hover on the summary and keep their assertions; one new cell reads the rule on this harness; the critique-6 dwell cell's comment says what changed. Run whole in Chromium and Playwright WebKit on 11.1.3 and on the cure (below). |
| B-2. (B) has a cause, the invitation's, and neither file named it | Round 1 read boxes and paint per seat and set the redrawn Home mark aside because no box moved. The shift the owner saw is drawn, not laid out: the Home seat's mark restarts its Fourier drawing from 3 terms on `pointerenter`. | The B verdict below names it, with the wedding session's dig and the frames; the note gives the change and drops the console snippet and the ask for frames. |
| B-3. The note talks about Mike in the third person and misses the wedding session's 01:58 ruling | Written as a relay, not as Mike; the ruling ("folds only on its own fold seat and opens only on a press of the folded face") was not read. | `NOTE-wedding.md` is in the first person throughout, and its invitation section says what glass gives for the ruling and what it does not, read on both trees (`tools/GlassDock.open-press-hold.test.ts`). |

**Refs read.**

- glass `release/11.1.2` at 330a187a5 (v11.1.3; its log read first, unchanged since round 1), archived without `docs/` (the filter also left out `tests/docs/`; see the full unit suite) into `trees/r2-base` and `trees/r2-cure`, each its own git root, `node_modules` a symlink to the main checkout. `trees/r2-cure` is the archive with `cure.patch` applied; `trees/r2-base` carries only the patch's spec change, so the spec's new cell reads 11.1.3's dock. `release/11.2.0` at 2ffa97b9e (11.2.0-rc.2), read with `git log`, `git diff` and `git archive`. The patched paths (`src/components/dock/`, `tests/components/custom/dock/`, `tests-visual/release-10-1-3.spec.ts`) are the same on both branches (an empty `git diff --stat`).
- `src/components/dock/`: `GlassDock.vue`, `composables/useDockState.ts`, `useDockClickIntegrity.ts`, `useDockMorph.ts`, and the listeners of `dockMorphMeasure.ts`, `useDockRun.ts`, `useDockRunMark.ts` and `useDockHold.ts`; `constants.ts`; every hover rule in `styles/`; `README.md`. `dark-mode-toggle/` and `useLiquidPress.ts` (their hover paths). The records `dock-safari/ROOT.md` and `dock-frames/ROOT.md`.
- `tests-visual/`: `release-10-1-3.spec.ts` and its harness in full; every spec whose harness has a folded hover dock with a `#collapsed` face and a persistent seat, screened for a hover on that seat (below).
- The tracker: `~/Documents/wedding-venue-scout/dashboard/src/components/NavDock.vue` (glass-ui 11.1.3), unchanged since 02:03 (a Search button between the separator and the switch, the seats in a `role="group"` wrapper with tooltips, a `#search` slot). `FROM-TRACKER.md` (the tracker's own dock sweep, nothing asked of 11.1.4).
- The invitation, read-only: the master working tree's `src/dock/Dock.vue` (other sessions are editing it; `:collapse="false"`, the Home seat's `FourierMark` with `flourish(3)` on `pointerenter`) and the repo's log (master at 25b8e98); the `refine` worktree at e510e43, which the preview on 127.0.0.1:4180 serves (`src/parts/SiteDock.vue`, `src/mark/WeddingMark.vue`); `design/DIG-0032.md` sections 2.7 and 5 and its frames `design/shots/dig-0032/docklook-4180-gpu-1440-dark-{rest,hover-Home-16ms}.png`; `design/owner-2026-12-02-0032/NOTES.md` in full, its 01:58 rulings included, and the owner's screenshot 01. `FROM-WEDDING.md` (03:25).
- The paused lanes' patches `m1-ports/M-10*.patch` and `m1-asks/M-13*.patch`, and the consumers' docks with persistent slots at `origin/master` (fourier-analysis, keyframes.js, daraksha, atlas), read with `git grep` and `git show`.

**Engines.** Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Playwright's WebKit is not Safari. Real Safari cannot be driven on this Mac; nothing below claims a reading of it.

## The verdicts

| fault | whose | root | cure | release |
| --- | --- | --- | --- | --- |
| A. A pointer resting on the folded dock's switch opens the dock, and the click lands elsewhere | glass's | `onMouseEnter` (`useDockState.ts:514-540` on 11.1.3) starts the 60 ms hover wait (`HOVER_INTENT_MS`) on any enter of the root, wherever the pointer enters. The open carries the persistent end out to the open dock's edge. The seat's claim (`:210-224`) starts only at a press, so a pointer that rests 60 ms before pressing has already opened the dock. | The wait runs only while the pointer is off a folded dock's persistent regions, each region's part of the pill taken out to the dock's edge and across its cross extent. `useDockState.ts`, internal. | 11.1.4 |
| B. The invitation's dock shifts down on hover | the invitation's | No box of the dock moves: glass's frames (round 1) and the wedding session's dig agree, 0.00 px in every frame in Chromium and Playwright WebKit. The drop is drawn: the Home seat's mark restarts its Fourier drawing from 3 terms on `pointerenter` (and `focusin`), so 16 ms into a hover it is a blob low and to the left on the seat's disc, regrowing over 900 ms. | None in glass. In the invitation, the mark does not restart from 3 terms on hover or focus; if it answers the hand, its outline stays whole. | the invitation |

## A. The folded dock's switch

### What happens on 11.1.3

The tracker's dock rests folded: the current section's icon and name (`#collapsed`), then `#persistent-end` with a `DockSeparator`, a Search button and the `DarkModeToggle`. Under a fine pointer it is `expand-on="hover"`.

1. The pointer comes onto the switch. The root's `mouseenter` runs `onMouseEnter`, which starts the hover wait wherever the pointer entered.
2. 60 ms later the wait opens the dock. `seatAct`, the seat's claim, is still false: a `pointerdown` on a persistent seat sets it (`:391`), and no press has come.
3. The morph carries the persistent end out to the open dock's end: the tracker's switch moves 516 px right at 1440 (495 px with Search beside it).
4. The click aimed at the switch lands on what now stands there: the Food tab (with Search present, Photographer under the switch and Food under Search). The click-integrity guard lets it through: the press began after the morph settled, on the control under the pointer, so the identity check passes (`useDockClickIntegrity.ts:290`). The scheme does not change and the page goes to Food.

A pointer coming down slowly onto the switch is worse: it crosses the plate's rim above the switch first, and the wait started there opens the dock before the pointer reaches the switch (378 to 404 ms before in Chromium, 491 to 524 in WebKit).

Touch was never affected: the tracker sets `expand-on="press"` under a coarse pointer, and under `"hover"` a tap's compatibility `mouseenter` comes after its `pointerdown`, which has already set the seat's claim (dock-safari, section 2).

### The rule

The owner's rule is about where the pointer rests. While the dock is folded:

- **On a persistent region** (the switch, Search, the separator, the gaps between them, and the plate around them out to the dock's edge): the dock stays folded however long the pointer rests, and the seat takes the first click where it stands.
- **Anywhere else** (the folded face, and the plate around the face): the dock opens after the usual wait.
- **Entering on the persistent end, then moving onto the face**: the wait starts at the move onto the face, and the dock opens a wait later.
- **Entering on the face, then reaching the persistent end before the wait ends**: the wait is dropped and the dock stays folded. The wait measures a rest on the face; an open that landed after the pointer reached the switch would move the switch from under it, which is the fault itself. A move back onto the face starts a whole wait again.
- **A press on the switch, then a move onto the face**: the dock opens. The pointer has left the seat for the dock, so the seat's claim ends there; on 11.1.3 it lasted until the pointer left the dock. This is the owner's "if you hover elsewhere, it should expand".

Why the plate around the switch belongs to the switch: the pointer reaches the switch across the plate's rim (8 px above and below the tracker's switch, 8 px at its end). Counted as the face, the rim opened the dock under any approach slower than about 8 px in 60 ms (the slow cell). A region's part therefore runs along the dock's axis from the region's inner edge out to the dock's edge on its side, and across the dock's whole cross extent.

Kept as they were:

- **An open dock** behaves as before; the rule reads only while the dock is folded.
- **Keyboard.** Focus on a persistent seat opens the dock at once, as before (`onFocusIn`), so Tab reaches every seat whichever way it enters the dock: the run is one Tab stop (the toolbar's roving tabindex, arrow keys within it), then each persistent seat. Tab onto the folded face (a `#collapsed` disclosure) opens it and hands focus to the first seat, as before. A mouse press on the switch focuses it in Chromium; that focus waits for the press and lapses with the seat's claim, as before, so the click does not open the dock.
- **Touch.** Unchanged: a press-mode dock never reads hover; in a hover-mode dock a tap's compatibility `mouseover` lands on the tapped seat, which the rule reads as the persistent end.
- **A dock folded under the pointer** (Escape, `collapse()`) is not reopened by the pointer's moves inside it, as before: the rule reads from an enter until the dock opens or the pointer leaves.
- **A dock whose folded face is its persistent seats** (no `#collapsed`, the summary empty): any hover on it opens it, as before. It has no face to hover, and keeping it folded would leave hover nothing to open it with. keyframes.js's transport dock (Play in `#persistent`, no `#collapsed`) and atlas's rail (its crest in `#persistent`) are such docks; for them the seat still moves under a resting pointer. Whether those docks want another rule is a design question with no consumer report behind it, for 11.2.0.

### What this reverses on purpose

10.1.3 (value.js's edge-anchored dock, `tests-visual/release-10-1-3.spec.ts`) made a hover on fourier's anchored persistent seat open the folded dock and hold the seat under the pointer through the open: the anchored seat does not move when the dock grows from its anchored edge. 11.1.4 reverses the first half on purpose. A rest on a persistent seat of a folded dock with a face no longer opens it, on any edge: the owner asked that a folded dock stay folded while the pointer rests on its persistent end, and a dock whose open carries the persistent end away (the tracker's, any dock not anchored at that end) moved the seat from under the pointer before the click. The second half stands: the expand still grows from the anchored edge and the anchored seat stays where it rested, now read with the dock opened from its summary. fourier's canvas dock that the harness models is no longer on fourier's `origin/master` (its stage docks open on a press); its `AppDock.vue` keeps a `#persistent-end` seat that shows on a phone only.

Consumers the cure changes (round 1's read, with the critic's note 1): the tracker; fourier's `AppDock.vue` (`collapse="closed"`, hover, its phone-only `#persistent-end` seat, so a desk sees nothing change); daraksha's `src/shell/SiteDock.vue` on the motion page (`#persistent-end` holding Play, a `#collapsed` face, hover); glass's own demo dock `demo/shell/BottomDock.vue` (`#persistent` with the categories seat, `#persistent-end` with Previous and Next, a `#collapsed` title, hover on a fine pointer); and the canvas-tools story. In each, a pointer resting on a persistent seat now leaves the folded dock folded, which is the fix itself. daraksha's `HeadDock.vue` never folds; its `PhraseTray.vue` and fourier's `StageDock.vue` open on a press and read no hover.

### The cure

`useDockState.ts`, internal names only:

- `onPersistentPart(point)`: whether a point lies on a persistent region's part of the folded pill. It reads the root's box and each `.dock-persistent` region's box on the dock's axis (the root's `vertical` class), takes the region's part out to the dock's edge nearer it (so a leading region and a trailing one, and right-to-left, read alike), and returns false for a dock whose `data-summary` is `"empty"`.
- `mouseover` and `mousemove` listeners on the root record the pointer's point and call `followHover`. UI Events orders `mouseover` before `mouseenter`, so the enter knows its point.
- `onMouseEnter` arms the hover (`hoverArmed`) on a folded dock and calls `followHover`; `onMouseLeave` disarms it; `syncDerived` disarms it whenever the dock opens.
- `followHover`: while armed and folded, a point on a persistent part drops the wait (and a hover open a held press had deferred); a point off it ends a finished seat claim and starts the wait if none runs.
- `startHoverIntent`: the 11.1.3 timer body, unchanged, moved into a function.

`README.md`'s interaction contract states the rule. No public name is added and `onMouseEnter` keeps its signature. Every posture change still runs the dock's morph; the cure only decides whether the wait starts, so nothing changes instantly.

### Witnesses

`tools/probe.mjs`, on a page rebuilt from NavDock.vue (`tools/harness/Tracker.vue`, the couple's mark a Heart), built against each tree (`tools/build-witness.sh`) and served through page routes. Each row is 4 cells: light and dark, Reduce Motion on and off. A pass in the rest cells is: the dock never opens, the first click acts (the scheme flips once; Search counts one press), and the dock is folded after. Read in round 1; the round-2 patch changes no source file, so these readings stand (the critic reran them on its own builds with the same verdicts, `readings/critic-r1/`).

| cell | Chromium, 11.1.3 / cure | WebKit, 11.1.3 / cure |
| --- | --- | --- |
| rest: 1440, a mouse onto the switch, 600 ms, a click | 0/4 / 4/4. 11.1.3: opens 65 to 78 ms after arrival, the switch moves 516.33 px, the click lands on Food, no flip. Cure: never opens, the switch does not move, one flip | 0/4 / 4/4. 11.1.3: opens 36 to 144 ms after arrival, the switch moves 516.42 px, Food. Cure: as Chromium |
| slow: the same, coming down from 40 px above over 600 to 900 ms | 0/4 / 4/4. 11.1.3: opens 378 to 404 ms before the pointer reaches the switch, Food | 0/4 / 4/4. 11.1.3: opens 491 to 524 ms before, Food |
| restSearch (`search=1`): onto Search, 600 ms, a click | 0/4 / 4/4. 11.1.3: opens 67 to 76 ms after arrival, Search moves 494.66 px, the click lands on Food. Cure: never opens, one Search press | 0/4 / 4/4. 11.1.3: opens 35 to 58 ms after, Food. Cure: one Search press |
| restSwitchS (`search=1`): onto the switch beside Search | 0/4 / 4/4. 11.1.3: the click lands on Photographer. Cure: one flip | 0/4 / 4/4, as Chromium |
| face: onto the folded face | 4/4 / 4/4; opens 63 to 81 ms after arrival on 11.1.3, 61 to 70 on the cure | 4/4 / 4/4 |
| crossEF: onto the switch, 300 ms, then onto the face | 0/4 / 4/4. 11.1.3: already open on the switch. Cure: folded on the switch, opens 83 to 94 ms after the move onto the face | 0/4 / 4/4. Cure: opens 81 to 107 ms after the move |
| crossFE: into the dock on the face and onto the switch inside the wait, 600 ms, a click | 0/4 / 4/4 (12 to 15 ms from the enter to the switch). 11.1.3: opens 73 to 75 ms after the enter, the click lands on Food. Cure: never opens, one flip | 0/4 / 4/4 (28 to 32 ms). 11.1.3: opens 71 to 174 ms after the enter, Food |
| tap: 390, touch; a tap on the switch, and on a new page a tap on the face | 4/4 / 4/4: `(pointer: coarse)` matches, the switch flips the scheme with the dock folded throughout, the face opens it | 4/4 / 4/4 |

"After arrival" counts from the last of the pointer's moves; the wait starts at the first move that enters the dock, so in WebKit, whose moves take 16 to 50 ms each, an open can read sooner than 60 ms after arrival. On the cure, the switch's box moved 0.13 px at most, under the half-pixel the witnesses count. Readings: Chromium `readings/chromium.{json,log}`, `readings/chromium-crossfe.*`, `readings/chromium-search.*`; WebKit: 11.1.3 from `readings/webkit-run2.json` and `readings/webkit-base-search.*`, the cure from `readings/webkit-cure.*`; summaries by `tools/summary.mjs` in `readings/*-summary.txt`. Playwright's WebKit stalled twice in round 1 (`webkit-run1.log`, `webkit-run2.log`); the cure's own WebKit run read all 56 of its cells.

Unit (`tests/components/custom/dock/GlassDock.persistent-hover.test.ts`, 12 cases, jsdom with the root's and the end region's boxes given): the rest and its first click, the rim and the pad, the face and the plate around it, both crossings, a press then the face, the vertical dock, and what stays (the persistent-face dock, keyboard focus, a fold under the pointer, a leave inside the wait). On 11.1.3, 6 fail and 6 pass (`readings/unit-persistent-hover-on-11.1.3.log`); on the cure, 12 pass.

### The 10.1.3 spec on this harness

`tests-visual/release-10-1-3.spec.ts`, changed in the patch:

| cell (spec lines on the cure) | change |
| --- | --- |
| O-110, the expand grows from the anchored edge; the seat stays under the pointer (169) | The hover is on the summary. The seat's rest centre is still the point every morph frame must keep inside the seat, so "the seat stays under the pointer" reads a pointer resting where the seat rests. |
| O-110, a press on the anchored persistent seat mid-expand is kept (230) | The hover is on the summary; once `data-morphing` is set the pointer moves onto the seat and presses. The same three events on the seat and one edit. |
| 11.1.4, a pointer resting on the persistent seat (276; new; right 390 and 1440, left 390, bottom 390) | A rest on "Edit contour" for 1100 ms paints no morph frame and leaves the dock folded; the press then gives pointerdown, pointerup and click on the seat, one edit, the dock still folded; a move onto the summary opens it. |
| D-2 collapse (384), D-3 reduced motion (499), critique-4 plate (670), critique-4 frozen travel (797), critique-7 ancestor zoom (1007) | The opening hover is on the summary; every assertion as it was. |
| critique-6, a hover dwell across a right-click (941) | Unchanged in what it does and asserts. Its comment says that from 11.1.4 no dwell starts on the persistent seat, so the right-click lands with none running, and the assertion's message no longer claims a dwell. |

Run whole, one worker, in Chromium and Playwright WebKit, on `trees/r2-base` (11.1.3 with the changed spec) and `trees/r2-cure` (`tools/r1013.sh`, `tools/r1013.config.ts`; the critic's config with its port and output set by the caller; WebKit under `guarded --exclusive webkit`):

| cells | Chromium, 11.1.3 | Chromium, cure | WebKit, 11.1.3 | WebKit, cure |
| --- | --- | --- | --- | --- |
| the 11.1.4 cell (4) | RED, 4 of 4: 33 or 34 frames of a morph under the pointer resting on the seat | GREEN, 4 of 4 | RED, 4 of 4: 17 frames of a morph | GREEN, 4 of 4 |
| every other cell but the two swipe cells (58), the seven now opened from the summary among them | pass, 58 of 58 | pass, 58 of 58 | pass, 58 of 58 | pass, 58 of 58 |
| the two touch-swipe cells (critique-2, a CDP touch sequence) | fail: the swipe records `pointerdown` and no `pointerup` | the same | skipped | skipped |

How the table was read (`readings/r1013-summary.txt`, by `tools/r1013-summary.py` from every run's log):

- Run 1 was the whole spec, once per tree and engine. The machine's load average was 15 to 35 from other sessions, and over runs 1 and 2 eleven reads of ten cells, spread over both trees and both engines (three cells on Chromium 11.1.3, one of them twice; three on the Chromium cure; one on WebKit 11.1.3; three on the WebKit cure), failed at the spec's 60 s limit after a stall of one to sixteen minutes. The guard stopped Chromium's run 1 on 11.1.3 at its 40-minute limit after 57 cells; its last seven cells were read in run 2.
- Run 2 read the O-110, D-2, critique-6 and critique-7 groups again, once per tree and engine; run 3 read the 360 right-anchored group again on 11.1.3 in Chromium, whose mid-expand press had timed out in runs 1 and 2 (it passed in 1.5 s). Every cell that timed out passed when read again, on the same tree and engine.
- Four of the ten timeouts were D-2 collapse cells (bottom-anchored on both trees in Chromium, top- and left-anchored on the cure in WebKit); in the two whose error was printed, the page did not answer the next box read after the press outside. Each passed on its reread, so I put them on the load, but they are the one cell family that timed out more than once; a quiet machine would settle it.
- The two swipe cells fail the same way on both trees, at their first assertion, before any hover: Chromium 149 ends the CDP touch swipe without the `pointerup` the cell records (it records `pointerdown`, `pointerup` and `click` only). Not the cure's, and for the owner.

Readings: `readings/r1013-{chromium,webkit}-r2-{base,cure}-run{1,2,3}.{log,json}` (a run the guard stopped wrote no JSON).

### Other visual specs that hover a folded dock

Screened by code read (`git grep` for `persistent`, `.hover(` and `mouse.move` over `tests-visual/`): every other spec whose harness has a folded hover dock with a `#collapsed` face and a persistent seat opens it by a hover or tap on the summary (`release-11-0-2.spec.ts`'s press, cutcap and hover harnesses), or hovers a dock that never folds (`release-10-1-5.spec.ts`'s persistent scene, `release-11-0-1.spec.ts`'s figure, mounted open), or hovers the folded dock's centre, which is its face (`ro-loop.spec.ts`'s unfold). The `release-10-1-5-critic-*` specs are probes that bank to `docs/` and assert only that they read something. `release-10-1-2.spec.ts` (dock-safari's release cells) read 52 of 52 on 11.1.3 and on the cure in both engines in round 1 (`readings/release-{chromium,webkit}-{base,cure}.*`); its source is unchanged since.

## B. The invitation's dock on hover

### What moves

No box. Round 1 read every animation frame of a mouse going onto each seat and off it (`tools/probe.mjs` `invite`): on the preview the owner looked at (127.0.0.1:4180, read-only, headless) and on a harness rebuilt from both dock files (`tools/harness/Invite.vue`), 1440 and 390, light and dark, Reduce Motion on and off. The root's, the plate's and each seat's boxes held to 0 px in every frame in Chromium and Playwright WebKit, with every seat holding `:hover` during its rest (`readings/chromium.json`, `webkit-*.json`, `webkit-preview.*`; WebKit read the preview in light only, its dark cells left after a stall); the hover tints fill each seat's box, centred on the plate (`readings/paint-{chromium,webkit}.*`). The wedding session's dig (`~/Programming/wedding/design/DIG-0032.md`, section 5) read the same: 0.00 px for the nav, the dock, its regions and every seat and its contents, over 477 and 464 Chromium frames and 389 WebKit frames, the plate at 498.36, 826, 443.28 x 58.

What does move is drawn. `src/mark/WeddingMark.vue` in the `refine` worktree (the build the preview serves), with `interactive`, adds `pointerenter` and `focusin` listeners to its seat (`:69-70`) that restart its Fourier drawing: each frame draws `terms = 3 * (max / 3) ** e` circles (`:55`) over `DRAW_MS` 900 (`:34`). At +16 ms the mark is a 3-term blob low and to the left on the seat's grey hover disc, and it is near whole by 400 ms. Compared directly, `design/shots/dig-0032/docklook-4180-gpu-1440-dark-rest.png` against `...-hover-Home-16ms.png`: the plate, Menu, RSVP, Theme, the moon and the song are the same; the Home seat's meem and dal become a small low-left blob. The owner's screenshot 01 (00:32:54, "hover for this is bad") is this seat. The master tree's `src/dock/Dock.vue` does the same on the Home seat's `pointerenter`, through `mark?.flourish(3)` on its `FourierMark` (a mouse pointer only, and not under reduced motion).

Round 1 listed "The Home mark redraws its path" among what the invitation does on hover and moved on because no box changed. That was the miss: the owner's "shifts down" is the mark's ink dropping inside a seat that holds still.

### What glass does on hover in a dock that never folds

- `collapse={false}` makes the dock force-pinned: `onMouseEnter` and `onMouseLeave` return at once (`isQuiet`), so the posture never changes and no morph runs. The cure leaves that path as it was.
- The seat hover rules (`controls/tab-button.css:79-84`, `controls/icon-button.css:114-118`, `dark-mode-toggle.css:24-29`) change `background` and `color` only. The hover scale and the folded dock's hover scale are deleted (`morph.css:337-387`).
- `useLiquidPress` acts on a press, or an enter with the button held; it writes `scale` only, which the invitation pins to `1 !important`.

### Verdict

The invitation's. The change, in the note: the mark does not restart from 3 terms on hover or focus; if it answers the hand, its outline stays whole throughout (the dig's own suggestion is daraksha's lens at the mark's scale). The wedding session has the cause (`FROM-WEDDING.md`: "The invitation's builder is fixing it"); nothing goes to glass.

## The invitation's dock and the 01:58 ruling

The wedding session's ruling for its builders (`NOTES.md`, 01:58): "The dock folds only on its own fold seat and opens only on a press of the folded face." Read on 11.1.3 and on the cure (`tools/GlassDock.open-press-hold.test.ts`, 8 cases, happy-dom with timers, frames and `performance.now()` faked; a consumer component mounting `collapse="open"`, `expand-on="press"`, a fold seat in the run, a `#collapsed` face):

| case | no hold | held: `keepOpen()` while `expanded`, `release()` when it folds |
| --- | --- | --- |
| three idle windows with nothing touching it | folded | open |
| a press outside | folded | open |
| focus leaving the dock | folded | open |
| the fold seat calling `collapse()`, then a hover on the face, a press on the face, two idle windows and a press outside | | folded; the hover opens nothing; the press opens it; still open, the hold back |
| Escape in the run | | folded |

`readings/unit-open-press-hold-r2-{base,cure}-{1..4}.log`: 4 of 4 runs pass 8 of 8 on 11.1.3; on the cure 3 runs pass 8 of 8 and run 2 printed nothing and was stopped by the guard at its 5-minute limit, not retried. Two earlier runs of this file (before `performance.now()` was faked) failed the press on the face now and then: the fold's morph runs on the real clock, so the press began mid-morph and the click-integrity guard held it, as it does for a press that lands mid-morph on any dock.

So glass 11.1.x gives `collapse="open"` (mounts open), `expand-on="press"` (only a press on the face or Enter/Space opens it), and `keepOpen()`/`release()`/`collapse()` on the dock's ref, which together meet the ruling except for Escape. It does not give a mode that stays open until a fold seat folds it: on its own a dock mounted `"open"` folds on the idle window armed at mount (`useDockState.ts:802`, under `"press"` too, which the README says is inert there), and under `"press"` on a press outside or focus leaving. The README's line is pre-existing and goes to 11.2.0 (below).

## The patch

`cure.patch`, against `release/11.1.2` (330a187a5, v11.1.3), sha256 `5545b99070c7b3d1f4b3f0f58528786e982ef7c1a3d422dec7c2e6125e414554`, 4 files, 462 lines added, 32 removed:

| file | change |
| --- | --- |
| `src/components/dock/composables/useDockState.ts` | The hover wait runs only while the pointer is off a folded dock's persistent regions (above). |
| `src/components/dock/README.md` | The interaction contract states the rule. |
| `tests/components/custom/dock/GlassDock.persistent-hover.test.ts` | New: the 12 cases. |
| `tests-visual/release-10-1-3.spec.ts` | The cells that opened the dock by a rest on its persistent seat open it from the summary; a cell reads the rule (above). |

The source and unit-test hunks are round 1's, unchanged. Fixes only, no new public name; the one change in a public type is the doc comment on `onMouseEnter`. `git apply --check` passes on `release/11.1.2` (330a187a5) and on `release/11.2.0` (2ffa97b9e), each read with `git archive` of the patched paths into its own git root and removed once read (`tools/apply-check.sh`, `readings/apply-check-r2.log`).

On the cure tree:

- **The dock's unit suites** (`tests/components/custom/dock/`, `--maxWorkers=2`): 31 files pass, 277 tests pass, 1 expected fail, 1 skipped (`readings/unit-dock-r2-cure.log`), as in round 1. 11.1.3: 30 files, 265 pass, the same expected fail and skip (round 1, `readings/unit-dock-base.log`).
- **The full unit suite**: 37 failed, 2,512 passed, 5 expected fail, 14 skipped, in 286 files (`readings/unit-full-r2-cure.log`). Four files never started: their workers timed out at a load average of 82, and run alone they pass, 19 tests (`readings/unit-full-r2-cure-unstarted.log`). The failing tests are round 1's on both trees (`readings/unit-full-{base,cure}.log`, 39 each) less the two in `tests/docs/`: my archive's `--exclude docs` also left out `tests/docs/`, whose two files read the top-level `docs/` that no archive tree has (the tree is otherwise round 1's, file for file, but the spec). Every failure reads what an archive tree lacks (`docs/`, an unbuilt `dist/`, the package's own name).
- **vue-tsc**: `-p tsconfig.src.json` and `-p tsconfig.json` exit 0. `-p tsconfig.test.json` exits 2 with the two errors 11.1.3 has, in `FourierField.smoke.test.ts`, which imports the package by its own name, unresolved without a build (`readings/vue-tsc-r2-cure.log`; 11.1.3 in round 1, `readings/vue-tsc-tests-base.log`). `tsconfig.*.json` do not include `tests-visual/`; the spec is compiled by Playwright, which ran it in both engines.
- **The hold read for the invitation** (above): `readings/unit-open-press-hold-r2-{base,cure}-{1..4}.log`.

## The paused lanes' hover patches

Read with `git apply --check` on 11.1.3 and the cure, alone and in the lanes' two stacks (`tools/apply-lanes.sh`, `readings/apply-lanes-r2.log`; the patches are not edited):

| patch | on 11.1.3 | over the cure |
| --- | --- | --- |
| `m1-ports/M-10.patch` | does not apply (its base predates 11.1.2's dock-frames rows; the lane's rebase is `M-10.over-dock-frames.patch`) | does not apply |
| `m1-ports/M-10.over-dock-frames.patch` | applies | one hunk fails: `useDockState.ts` hunk 3, the timer's delay (`HOVER_INTENT_MS` to the prop's value). Over the cure the same one-line change goes in `startHoverIntent`. |
| `m1-ports/M-10.over-M-13.patch` | does not apply alone, nor over `M-13.patch` (`GlassDock.vue:29` fails in both): the lane's own drift, not the cure's | does not apply |
| `m1-asks/M-13.patch` | applies | four hunks fail in `useDockState.ts`: the `onMouseEnter` doc line, the root's listener block, `syncDerived`, and the `onMouseEnter` rewrite |
| `m1-asks/M-13.over-M-10.patch` | applies over `M-10.over-dock-frames.patch` | does not apply, and its base (`M-10.over-dock-frames.patch`) does not apply over the cure |

The patch's spec change touches no file the lanes touch (`M-13` changes `tests-visual/dock-morph-family.spec.ts`, not `release-10-1-3.spec.ts`).

What M-13 needs over the cure. Both change when the wait starts and touch the same lines. M-13 starts it from a pointer that moved into the dock, or from the first real move after a still enter; the cure runs it only while the pointer is off the persistent end. Merged, M-13's test is a gate in front of the cure's: M-13's moved enter, or its first real move after a still one, is what sets the cure's `hoverArmed`, and where M-13 calls its own `startHoverIntent` it calls the cure's `followHover` (the two patches each define a `startHoverIntent`: the cure's is the timer, M-13's is the gate). M-13 starts from the root's `pointerenter`, which comes before `mouseover`, so the merged gate takes the point from that event (`pointerenter` carries `clientX` and `clientY`) and sets the cure's `pointerAt` before calling `followHover`; called with no point, `followHover` would start the wait until the `mouseover` that follows cleared it. Each `syncDerived` line clears its own flag when the dock opens. M-13's tests dispatch no `mouseover` and jsdom lays nothing out, so they read no persistent part and need no change; the cure's tests would add M-13's `pointerenter` at a moved screen point to their `enterAt`. M-10 needs only its one line moved.

## For 11.2.0

- **The idle window under `expandOn="press"`.** `README.md` says that under `"press"` "hover, focus and the idle timer are inert", but a dock mounted `"open"` arms the idle window at mount whatever `expandOn` says (`useDockState.ts:802`) and folds 6 s later. Either the README or the mount arm changes; a consumer that wants "open until the fold seat" holds it with `keepOpen()` meanwhile (the note).
- **A dock whose folded face is its persistent seats** (keyframes.js's Play, atlas's crest): whether a hover rule of its own is wanted, if anyone asks.
- **The rule reads where the pointer stands only from mouse events** (critic note 3): a persistent end that moves under a still pointer is read at the next move. 11.1.3 opened in those cases anyway.
- The release needs its bundle-ratchet rebind, as every release on this branch has had; that is outside the patch.

## On disk

Round 2's trees under `trees/`: `r2-base` and `r2-cure` (27 MB each, each its own git root) and `pw-r2` (320 KB, the Playwright output, whose `error-context.md` files the run table cites). Once their readings were taken I unlinked both trees' `node_modules` symlinks and logged them in `~/.dev-logs/disk-reclaim/DELETED.tsv`; the safety check refused the `rm -rf` of `r2-base`, so the trees are left for the owner. The check folders `tools/apply-check.sh` and `tools/apply-lanes.sh` make are removed by the scripts once read, and logged.

Round 1's trees are still on disk: `base` and `cure` (27 MB each; their `node_modules` symlinks unlinked in round 2 and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`), `page-base-2`, `page-cure-2` (776 KB each) and `pw-out` (16 KB); the round-1 critic's `critic-r1`, `critic-r1-base`, `critic-r1-apply`, `critic-r1-page-*` and `critic-r1-pw`. Claude Code's safety check refused `rm -rf` of a tree by literal path in round 1 and again in round 2, so they are left for the owner. Nothing reads them; `tools/build-witness.sh`, `tools/apply-check.sh` and an archive remake what the witnesses need.

## Left to the owner

- Whether the docks whose folded face is their persistent seat (keyframes.js's Play, atlas's crest) want a hover rule of their own: 11.2.0, if anyone asks.
- Whether 11.2.0 should give a dock mounted open a way to stay open until its own fold seat folds it (the invitation's ruling), or only correct the README.
