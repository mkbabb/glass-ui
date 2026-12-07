# The dock's capsule fission: root, cure and readings (BUILD round 2)

Seat: claude-opus-5-5, BUILD round 2, 2026-12-07 from 00:24 to 03:33 EST. The patches and how they land are in `LANDING.md`. Round 1's root is `r1/ROOT.md`; what still holds of it is carried here, and what changed is marked.

## The base and the tree

- **The base.** release/11.2.0 at `8c931641b` (`v11.2.0`), read with `git -C ~/Programming/glass-ui diff 24cb192d1 8c931641b` outside `docs/` and applied to round 1's base through a scratch index (`tools/rebase-r2.sh`). Its file list equals `git ls-tree -r 8c931641b` without `docs/`.
- **The tree.** `trees/c1`, reused from round 1, a plain directory made its own git root (identity lane/lane@local); `node_modules` a symlink to the main checkout's.
  - Tag `base2` (`4952dc0`) is the base. Branch `r2`: rows 01 to 03 (`8c9e7a6`, `add3006`, `7aa16f8`, picked from round 1), row 04 (`c246b5e`, round 1's with the lede corrected), row 05 (`6832918`, tag `b1`) and row 06 (`edccb53`, tag `r2top`).
  - Tag `r1on2` (`5647f8c`) is round 1's four rows over `base2`: the RED for B1.
  - Tags `land1121` (`468f14c`, the 11.2.1 landing stack's head, fetched read-only), `land-r1` (round 1's `src` over it, the stacked RED) and `land-cure` (`262a0fd`, this cure over it; the first cut, `5797c24`, is tag `land-cure-0`: it failed the type build, `LANDING.md`).
  - Round 1's tags `base`, `r1`, `cure`, `fold-cure` and `stack-cure` stay.
  - `.git/info/exclude` keeps `node_modules`, `.red.*`, `cpage/`, `cpage-dist-*/`, `dist/` and `dist-*/` out of the rows.

## What rc.5 and 11.2.0 do, and why (round 1, holds)

11.2.0 ships rc.5's capsule unchanged. It makes the capsule part of the folded face: folded, the region stands in flow after the summary, so the root's box is `pad | summary | pad | seat | gap | seat | pad`, and the measure takes its width as `--dock-capsule-px`.

| 11.2.0 behaviour, two seats | 1440 | 390 |
| --- | --- | --- |
| folded width beyond a dock with no capsule | 79.76 px | 82.4 px |
| first bud of the expand, against the rest corner | 87.76 px, corner 28 | 90.41 px, corner 30 |
| seat travel under Reduce Motion | 138.69 px | 112.6 px |

- Folded, the seats are live: the theme switch is a Tab stop on the folded dock and in its accessibility tree.
- The morph carries the capsule with a translate along the root's trailing edge, whole from T 0.
- A focused capsule seat keeps focus through the fold, and through the Escape that folds the dock.
- Its overlays stay open through a fold. Rendered outside both `DockFace` providers, the capsule's popovers, menus and tooltips are in the persistent class, which on 11.2.0 is true to the posture: the seat stays painted and live under them.

## The cure

Rows 01 to 03 are round 1's, byte for byte (`r1/ROOT.md`, "The cure"):
- **Row 01:** the region is `inert` unless the dock's outer layer is `full`; the roving set, the hover's persistent-part test (`.dock-persistent:not([inert])`) and `data-persistent` leave it out; the collapse hand-off counts a focused capsule seat as held focus and moves it to the summary, or to the first persistent seat that is not the capsule's.
- **Row 02:** the geometry, all in `capsule.css` on `--dock-expand-t` (T): the bud b = min(r, K) + (K − min(r, K))·T; the windows neck = clamp(T/w) and part = clamp(1 − (1 − T)/w), w = 0.55; the dock's plate scaled by m/s about its leading edge, the capsule's by grow/s about its trailing edge with its corners counter-scaled by g; folded and still, the region out of flow at the root's trailing edge and hidden; the run's clip with the bud term.
- **Row 03:** under Reduce Motion the measure's `first()` records which carried regions are hidden before the change, and the fade shows a region the change shows at its new place and hides one it hides at its old place.

**Row 04** is round 1's README section and demo story. This round corrected the story's lede: round 1's, "Two seats part from the dock's end while it is open and hide in it when it folds.", is 17 words, and `tests/demo/landing.test.ts` allows 16 (RED on round 1, `readings/r2/unit-landing-r1.log`; GREEN now, `unit-landing-b1.log`). It now reads "Seats part from the dock's end as it opens and merge back as it folds."

**Row 05 (B1): what a capsule seat opened closes as the dock folds.**
- **Cause.** `GlassDock.vue` rendered `<slot name="capsule" />` outside both `DockFace` providers. `useDockParticipation` closes an overlay on the collapse only when it was authored in the expanded face (`useDockFace() === "expanded"`); outside both faces it is a `#persistent` control's and is never closed. Row 01 hid the folded capsule and made it inert but left its overlays in that class, so a popover opened from Music stayed open after the fold, over a seat that was hidden (`checkVisibility()` false) and inert. The fold's focus hand-off reads the same stamp (`data-glass-dock-face` on the portal), so focus inside such a popover was not moved either.
- **Why round 1 missed it.** Round 1's page wired its own hold on the popover (`@update:open="hold"`, the dock's `keepOpen()`), so the idle window never folded under it, and the record's "the dock stays open while it's up" was the page's hold. `keepDockOpen` is false by default.
- **Cure.** `<DockFace><slot name="capsule" /></DockFace>`. `DockFace` adds no DOM; it provides the face name the two readers inject. Nothing else changes: the capsule's overlays now take the face's stamp and its close, and the hand-off moves focus held inside one. The comments that named only the default slot (`dockContext.ts` "THE FACE", `participation.ts` `close`, the hand-off's in `GlassDock.vue`) now name the capsule, and the README says what the merge closes and what a host does about a browser popover.
- **S3, in the same row.** `onPressStart` read `seatAct = onSeat(e.target) && !(state.value !== "collapsed" && onCapsule(e.target))` with the comment "Folded, it is a seat's press like any other". A folded capsule is inert and takes no press, so the posture test was always true when a capsule press arrived; the line is now `onSeat(e.target) && !onCapsule(e.target)`, and the comment says the folded capsule takes no press.

**Row 06: any number of seats.** The 11.2.0 CHANGELOG entry said the slot "holds one to three seats"; the code sets no limit. Row 06 drops the count there and says in the README that the capsule holds any number of seats, keeps them whole, and that the run gives way where they outgrow the open dock (readings below). The capsule-slot lane's own records (`design/capsule-slot/DESIGN.md`, `LANDING.md`, its round records) also say "one to three"; they are outside this lane's folder and are left to that lane or the orchestrator.

## B1: the witnesses

**The unit witness** (vitest `--maxWorkers=2`, `guarded --light`; `tools/unit.sh`):
- `GlassDock.capsule.test.ts` and `GlassDock.collapse-closes-overlays.test.ts`: 25 of 25 GREEN on the cure (`readings/r2/unit-capsule-green.log`).
- With `GlassDock.vue` taken back to round 1 (`REDTAG=r1on2`): the two new cases RED, 15 GREEN (`unit-capsule-red-b1.log`). The popover case fails at the face stamp (`data-glass-dock-face` absent), the tooltip case at the close.
- The dock suite on the cure: 40 files, 372 passed, 1 expected fail, 1 skipped (`unit-dock-b1.log`).
- An unfiltered run of the whole suite (a shell glob that matched nothing left vitest with no file list; it ran under `guarded --light` and finished): 2,926 passed and 40 failed in 13 files. Every failure but one reads `docs/` or a built `dist`/`dist-demo`, which this tree has none of (`unit-dockish-b1.log`). The one that does not was round 1's lede (above).

**The browser witness** (`tools/pop2.mjs`; the page with `hold=none`, a default Popover with a Play button inside it):
- Each cell opens the dock, opens the popover from Music, by a press (focus lands on Play, which the popover focuses on open) or by Enter with focus then moved onto Play, then folds the dock by `collapse()` or by the idle window (the pointer moved off the dock, then left alone), and reads the popover, Music and focus 1.3 s after the fold.
- GREEN: the dock folded, the popover closed, and focus on the summary where it stood in the dock or the popover. RED: the popover open over a hidden Music seat. OPEN-ON-LIVE-SEAT: 11.2.0's posture, the popover open over a seat that is still painted and live.
- Contexts: light-1440-fine-full, dark-1440-fine-reduce, dark-390-coarse-full, light-390-coarse-reduce. Trees: `base2` (11.2.0), `r1on2` (round 1), `b1` (this cure).

Chromium (`readings/r2/pop-chromium.json`; a count is the number of contexts):

| engine | fold, opened by | base2 | r1on2 | b1 |
| --- | --- | --- | --- | --- |
| chromium 149.0.7827.55 | collapse-press | OPEN-ON-LIVE-SEAT 4 | RED 4 | GREEN 4 |
| chromium 149.0.7827.55 | collapse-keyboard | OPEN-ON-LIVE-SEAT 4 | RED 4 | GREEN 4 |
| chromium 149.0.7827.55 | idle-press | OPEN-ON-LIVE-SEAT 2, NOFOLD 2 | RED 2, NOFOLD 2 | GREEN 2, NOFOLD 2 |
| chromium 149.0.7827.55 | idle-keyboard | NOFOLD 4 | NOFOLD 4 | NOFOLD 4 |

Playwright WebKit 26.5 (`readings/r2/pop-webkit.json`, run 02:07 to 02:10; `idle-keyboard` left out, as it is NOFOLD on every tree in Chromium):

| engine | fold, opened by | base2 | r1on2 | b1 |
| --- | --- | --- | --- | --- |
| webkit 26.5 | collapse-press | OPEN-ON-LIVE-SEAT 4 | RED 4 | GREEN 4 |
| webkit 26.5 | collapse-keyboard | OPEN-ON-LIVE-SEAT 4 | RED 4 | GREEN 4 |
| webkit 26.5 | idle-press | OPEN-ON-LIVE-SEAT 2, NOFOLD 2 | RED 2, NOFOLD 2 | GREEN 2, NOFOLD 2 |

Every GREEN cell ends with focus on the summary, the Music seat hidden and inert; the verdicts match Chromium's cell for cell.

- **The idle window** folded the fine-pointer docks 6.02 s after the pointer left, under the open popover, on all three trees.
- **Where the idle window does not fold** (NOFOLD, the same on every tree, so no part of B1): on a coarse pointer no idle window runs while the popover is up; and a keyboard's focus inside the popover holds the dock open on a fine pointer too (the idle waits for focus to leave). Those cells are kept in the JSON as readings and left out of the verdicts.

**B1 over the 11.2.1 stack** (`land-r1` against `land-cure` at `262a0fd`, `pop-stack-*.json`; the first cut, `5797c24`, read the same in Chromium and failed the type build, `LANDING.md`):

On the stack the fold's `portalOpen` holds the dock open while the popover is up, so the idle window never folds under it (NOFOLD on both trees, every context). `collapse()` still folds under it; round 1's cure leaves the popover open over the hidden Music seat, and this cure closes it with focus on the summary. Contexts: the same four.

| engine | fold, opened by | land-r1 | land-cure |
| --- | --- | --- | --- |
| chromium 149.0.7827.55 | collapse-press | RED 4 | GREEN 4 |
| chromium 149.0.7827.55 | collapse-keyboard | RED 4 | GREEN 4 |
| chromium 149.0.7827.55 | idle-press | NOFOLD 4 | NOFOLD 4 |

Playwright WebKit (light-1440-fine-full and dark-390-coarse-reduce): (`readings/r2/pop-stack-webkit.json`, on `262a0fd`):

| engine | fold, opened by | land-r1 | land-cure |
| --- | --- | --- | --- |
| webkit 26.5 | collapse-press | RED 2 | GREEN 2 |
| webkit 26.5 | collapse-keyboard | RED 2 | GREEN 2 |
| webkit 26.5 | idle-press | NOFOLD 2 | NOFOLD 2 |

The GREEN cells end with focus on the summary and Music hidden and inert.

**Round 1's popover witness, run again without the page's hold** (`tools/probe.mjs` with `QUERY=hold=none`, all six contexts, verdicts by `tools/summarize2.mjs`): on a fine pointer the popover opens on its seat, the idle window folds the dock under it after the pointer leaves, and the fold closes it on the cure, where round 1 leaves it open over the hidden seat and 11.2.0 over a live one; on a coarse pointer the dock stays open under it and Escape closes it. The full table is below.

## The witness, round 2

The page is `tools/page` (`tools/build-pages2.sh` builds it over a tag's `src` into `trees/c1/cpage-dist-<tag>`). It is round 1's page with switches, each off by default so a round 1 load reads as before:
- it mounts the dock folded (`collapse="closed"`); `mount=open` mounts it open, as the invitation and the demo do. Round 1's ROOT said the page mounts open; it never did. The open mount was read by round 1's critic in both engines (`critic/r1/`, `mountopen`): the first fold after an open mount settles with a step of 0.05 px at 1440 fine and 0.26 px at 390 coarse in Chromium (the twin's 0.01 and 0.10), 0.41 and 0.31 px in WebKit (the twin's 0.14 and 0), the bud ends at the rest corner within 0.16 px, and the folded room is 0;
- `hold=none` drops the page's own hold on the popover, and `hold=keep` sets the popover's `keep-dock-open` in its place;
- `people=N` puts N people in the capsule, an `Avatar` in each `DockControl` seat, in place of the toggle and the popover.

It holds a site-centred dock with no reserve (a pill, `fit-content`, expanding on hover with a fine pointer and on press with a coarse one), a summary, five run seats and the capsule, and a twin with no capsule after it. Served through Playwright's request routing; no server runs. Headless, one browser per run, a new context per cell, each context and the browser closed in a `finally`. Chromium (headless shell 149.0.7827.55) under `guarded`; Playwright WebKit 26.5 under `guarded --exclusive webkit`, by `tools/webkit2.sh` (the popover witnesses) and `tools/webkit2b.sh` (the people runs and the witness, two calls in place of webkit2.sh's last seven, since each call waited 10 to 20 minutes for the lock; `readings/r2/webkit2.log`).

**Thresholds** (round 1's, `tools/summarize2.mjs`):
- **room:** the folded box against the twin, |room| ≤ 0.5 px.
- **folded:** the capsule's seats not painted, inert, no Tab stop, not in the accessibility tree. **open:** painted, live, in the tree.
- **law (full motion):** every frame of the expand, the fold and both reversals within 1 px of the scalar's law, and the silhouette's centre within 0.5 px through all of them (the dock centred by the site stays centred with no jump).
- **reduce:** the seats' strength moves ≤ 0.34 a frame, the seats move ≤ 0.5 px while painted, the capsule's glass at its open place moves ≤ 0.34 a frame.
- **press:** a capsule seat's press acts once, the dock open and still (≤ 0.5 px).
- **popover (round 2):** open on its seat; on a fine pointer, the idle window folds the dock under it and the fold closes it; on a coarse pointer, the dock stays open under it and Escape closes it.
- **focus:** focus on a capsule seat ends on the folded face after a fold and after an Escape.
- **dwell:** fine, hover opens, the leave after a capsule press keeps the idle window, the idle window folds; coarse, a press opens, a press away folds.

**Chromium, two seats, `hold=none`** (`readings/r2/witness-chromium.json`, `witness.tsv`):

| criterion | 11.2.0 (`base2`) | round 1 (`r1on2`) | this cure (`b1`) |
| --- | --- | --- | --- |
| room | RED: 79.76 (1440), 82.4 (390) | GREEN: 0 | GREEN: 0 |
| folded | RED: stops "Open the dock" and "Theme"; Theme and Music in the folded tree | GREEN: one stop, "Open the dock" | GREEN: the same |
| open | GREEN | GREEN | GREEN; the seats' strength runs 0 to 0.998 or more across the expand |
| law | RED: bud residual 59.76 (1440), 60.41 (390) | GREEN: residual ≤ 0.02, drift ≤ 0.01 | GREEN: residual ≤ 0.02, drift ≤ 0.01; first bud = rest corner (28, 30) |
| reduce | RED: seat travel 138.69 (1440), 112.61 (390) | GREEN | GREEN: seat step ≤ 0.15, travel ≤ 0.01, glass step ≤ 0.13 |
| press | GREEN | GREEN | GREEN |
| popover | fine: OPEN-LIVE (the dock folds under it, Music stays live); coarse: GREEN | fine: RED (open over the hidden Music seat after the fold); coarse: GREEN | GREEN in all six |
| focus | RED: fold music → music; Escape folds with focus on the theme switch | GREEN: music → summary; Escape → summary | GREEN: the same |
| dwell | GREEN | GREEN | GREEN |

Press, dwell and the coarse popover are guards: they check that the split keeps the press, the anchor and the dwell rules, so they are GREEN on 11.2.0 too. The popover at 390 sits 67.8 px off its seat's centre in every tree, as it meets the viewport's edge.

**Playwright WebKit 26.5, two seats, `hold=none`** (`readings/r2/witness-webkit.json`, `witness-webkit.tsv`; contexts light-1440-fine-full, light-390-coarse-full, light-1440-fine-reduce, light-390-coarse-reduce, dark-1440-fine-full and dark-390-coarse-reduce). 11.2.0 was not run again in WebKit: its RED is round 1's `readings/witness-webkit.json` on rc.5, whose dock and overlay files are 11.2.0's byte for byte (room 79.78 at 1440 and 82.41 at 390, and RED on folded, law, reduce and focus in every context, `r1/ROOT.md`).

| criterion | round 1 (`r1on2`) | this cure (`b1`) |
| --- | --- | --- |
| room | GREEN: 0 | GREEN: 0 |
| folded | GREEN: one stop, "Open the dock" | GREEN: the same |
| open | GREEN | GREEN; the seats' strength runs 0 to 0.995 or more across the expand |
| law | GREEN: residual ≤ 0.19, drift ≤ 0.16 | GREEN: residual ≤ 0.19, drift ≤ 0.16; first bud = rest corner (28, 30) |
| reduce | GREEN | GREEN: seat step ≤ 0.15, travel 0, glass step ≤ 0.15 |
| press | GREEN | GREEN |
| popover | fine: RED in all three (open over the hidden Music seat after the idle fold); coarse: GREEN | GREEN in all six |
| focus | GREEN: music → summary; Escape → summary | GREEN: the same |
| dwell | GREEN | GREEN |

The law's residual and drift are WebKit's own size, as round 1 read them there (≤ 0.18 and ≤ 0.16), and well inside the thresholds.

## Any number of seats (the orchestrator's ruling of 00:06)

`people=1`, `3` and `6`, on `base2` and the cure, at light-1440-fine-full, dark-390-coarse-full and light-390-coarse-reduce (`readings/r2/people{1,3,6}-{chromium,webkit}.json`; the probe without its popover and dwell reads).

Chromium, this cure (`b1`) against 11.2.0 (`base2`):

| seats | K, 1440 / 390 | folded room, 11.2.0 → cure | law residual, cure (full motion) | first bud, 11.2.0 → cure, against the rest corner | reduce, cure (seat step, travel, glass step) | open at 390: the run's port / its seats, whole seats in the port | focus after the fold and Escape |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | 56 / 60 | 48, 52 → 0 | ≤ 0.02, drift 0 | 56, 60 → 28, 30 | 0.11, 0.02, 0.1 | 306 / 364, 3 | summary |
| 3 | 148 / 160 | 140, 152 → 0 | ≤ 0.02, drift 0 | 148, 160 → 28, 30 | 0.1, 0.02, 0.07 | 206 / 364, 2 | summary |
| 6 | 286 / 310 | 278, 302 → 0 | ≤ 0.02, drift 0 | 286, 310 → 28, 30 | 0.11, 0.02, 0.11 | 56 / 364, 0 | summary |

Every cell of the cure is GREEN on room, folded, open, law, reduce, press and focus (`readings/r2/people-chromium.tsv`); 11.2.0 is RED on room, folded, law or reduce, and focus. At 1440 every count fits: the open dock is 416, 508 and 646 px, the run's five seats whole. A seat's press acts once with the dock open and still in every cell.

**A probe correction.** The probe's first summary read the cure's capsule glass under Reduce Motion as a step of 1 with three and six seats at 390. That was the probe: it counted the fade's `hold` copy, which `dockMorphMeasure.ts` places at the capsule's open box but clips to where the folded plate and the open capsule overlap (`roundedPath(overlap, …)`), and holds at full strength there by design. `tools/summarize2.mjs` reads the glass again from the frames without the `hold` copy; 11.2.0's own fade has the same copy. With one seat, and with two, the folded plate and the open capsule do not overlap and there is no `hold` copy.

Playwright WebKit 26.5, this cure (`b1`) against 11.2.0 (`base2`), the same three contexts (`readings/r2/people-webkit.tsv`):

| seats | folded room, 11.2.0 → cure | law residual, cure (full motion) | first bud, 11.2.0 → cure, against the rest corner | reduce, cure (seat step, travel, glass step) | open at 390: the run's port / its seats, whole seats in the port | focus after the fold and Escape |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 48, 52 → 0 | ≤ 0.01, drift 0.01 | 56, 60 → 28, 30 | 0.14, 0, 0.14 | 306 / 364, 3 | summary |
| 3 | 140, 152 → 0 | ≤ 0.01, drift 0.01 | 148, 160 → 28, 30 | 0.2, 0, 0.2 | 206 / 364, 2 | summary |
| 6 | 278, 302 → 0 | ≤ 0.02, drift 0.01 | 286, 310 → 28, 30 | 0.21, 0, 0.21 | 56 / 364, 0 | summary |

As in Chromium, every cell of the cure is GREEN on room, folded, open, law, reduce, press and focus, and 11.2.0 is RED on room, folded, law or reduce, and focus. The run's port and its whole seats match Chromium's to the pixel at every count.

**Where many seats outgrow the room at 390.** The capsule keeps every seat whole (it is counted chrome, `flex: 0 0 auto`), and the run, the dock's one flexible member, gives way and scrolls in what is left. No seat of the capsule leaves the viewport and the page never scrolls sideways; what suffers is the run. That is the form the dock already takes beside any trailing region, so it is the form this lane keeps, and the README now says so. The owner's question, with the recommended default, is in `LANDING.md` ("Open").

## Who sees the change

`#capsule` authors and planners, read-only from each live line at about 00:55 on 2026-12-07:
- **The invitation** (`~/Programming/wedding`): `refine` at `b05b2b8` holds the theme switch and the song in the run after a `DockSeparator`, as a bridge until this lands (its `SiteDock.vue` header says so). Only `capsule-rc5` (`fe72529`) authors `#capsule`. glass-ui pinned at `11.2.0-rc.5`; its all-JS cap is 208.5 KB.
- **Home Assistant** (`~/Programming/hassio-config`, `apx/ui-r16` at `9fcbd19be`, and `apx/ui-r17` at `27b27612a`): `frontend/src/tiles/shell_dock.ts` puts a `DockSeparator`, the residents' faces seat (a stack, at most two faces on a phone) and, from 600 px, an administrator's gear in `persistent-end`, "until a published glass-ui carries the capsule". It folds the dock itself by `collapse()` (on a scroll down and on its idle), holds glass's own hold for good, roves the arrow keys itself (`dock_keys.ts`) and, on `ui-r17`, skips `.dock-persistent` in its mouse rule (`dock_fold.ts`). glass-ui pinned at `11.1.4`.
- **No capsule:** atlas (`sci-report` `origin/master` `bbcbd503`, and the live line `.u-build/lv-atlas`), value.js (`b447e4304`), keyframes.js (`fae4b7c4`), fourier-analysis (`8fa4188`), daraksha (`2ae018b`) and gaggle (`648b2b05`), each on `origin/master`.

## What remains on disk

- `trees/c1`, reused (round 1's tree; no new tree this round), 37 MB, its `.git` 19 MB with the 11.2.1 stack's objects. It is clean and checked out at branch `r2` (`edccb53`), with no build output left in it. `rm -rf` on lane trees is refused here, so it stays for the orchestrator's sweep, with round 1's critic's `trees/k1` (30 MB).
- Deleted once read, each a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`: the library build `trees/c1/dist` (5.2 MB, after the byte readings), the five witness page builds `trees/c1/cpage-dist-{base2,b1,r1on2,land-r1,land-cure}` (about 0.66 MB each) and the page sources copied into `trees/c1/cpage` (20 KB), after the WebKit readings.
- `readings/r2`, 24 MB, the frame JSON the tables are read from, kept as the record.
- `tools/node_modules`, `tools/diag/node_modules`, `critic/r1/node_modules`: symlinks to the main checkout's.
- No server or browser was left running.

## Not run

- Safari itself and real devices: no safaridriver, by the seat's terms.
- The rounded and card shapes (routed to dock-1112 row 01's re-cut, with round 1's critic's readings as its RED).
- The invitation's and Home Assistant's own pages on the cure.
- `hold=keep` (the popover's own `keep-dock-open`): the switch is on the page but no cell reads it this round.
- In WebKit: 11.2.0 (`base2`) in the two-seat witness (its RED is round 1's rc.5 reading, above); the popover's `idle-keyboard` scene (NOFOLD on every tree in Chromium); and the stacked popover witness in two contexts of the four (light-1440-fine-full and dark-390-coarse-reduce).
- The axes (a vertical dock, a right-to-left dock, an overflowing run) were not read again this round; rows 01 to 03 are round 1's byte for byte, so round 1's readings (`r1/ROOT.md`, `readings/axes-*.json`) stand for them. Row 05's change is the slot's wrapper, which adds no DOM.
