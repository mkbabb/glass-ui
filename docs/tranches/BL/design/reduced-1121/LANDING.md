# The 11.2.1 reduced-motion lane: landing

Round 3 (build), 2026-12-06. Each row is one commit on `trees/r3c` (an archive of `release/11.2.0` at `24cb192d1`, docs/ left out) over its root commit, cut by `tools/r3/cut.sh` as a `git diff` of the commit against its parent; `cure.patch` is the tree against its root, all thirteen rows. Full hashes are in `readings/r3b/cut.txt`, the commits in `readings/r3b/cure-log.txt`. ROOT has each row's cause, cure and readings, and how each critic's blocking items were met. Round 1's patches are kept in `readings/round1-rows/`, round 2's in `readings/round2-rows/`.

## The rows

| row | patch | sha256 | files | lines | state | stack |
| --- | --- | --- | --- | --- | --- | --- |
| 01, the Dialog's and the Sheet's reduced fade on 150 ms (Q-7, with L5) | `rows/01-q7.patch` | `2c63686f…` | `exitClock.ts`, comments in `useSpringMount.ts` and `sheet/detents/use.ts` | +12 −8 | built, read in both engines (round 2) | alone over the base; with the sheets lane (`sheet/detents/use.ts`) in either order |
| 02, the reveal's and the disclosure's reduced fades on 150 ms (repin-ink) | `rows/02-ri-fades.patch` | `05475cd3…` | `glass/reveal.css`, `_shared/disclosure/disclosure.css` | +6 −6 | built, read in both engines (round 2) | alone; no shared file |
| 03, an entrance or exit that names no fade fades (repin-ink round 2) | `rows/03-fadeless.patch` | `95428d15…` | `utilities/a11y-overrides.css` | +13 | built, read in both engines (round 2) | alone; with 06 in either order |
| 04, Aurora's entrance, the field's arrival and a ground change fade (P0) | `rows/04-aurora.patch` | `24c4693e…` | `aurora/Aurora.vue` | +7 −8 | built, read in both engines; the field's arrival read in WebKit only (the round-1 critic's run) | alone; no shared file |
| 05, a held light fades out when its control is disabled, and fades under reduced motion (specular) | `rows/05-specular.patch` | `699d1a70…` | `glass/material.css`, `glass-specular-track.css` | +24 −4 | built, read in both engines (round 2) | alone; no shared file |
| 06, a control's colours fade on the control clock under reduced motion, its press, lift and size at rest, a utility's travel included, a Vue fade kept (Gregg's pass 45, rc.4's toggle line, placement row 241's members) | `rows/06-controls.patch` | `285f1111…` | `a11y-overrides.css`, `control-surfaces.css`, `utilities/base.css`, `control-bit.css`, `transitions.css`, `_shared/menu/menu.css`, `_shared/field/control.css`, `tabs/styles/segmented.css`, `expandable-container/styles.css`, the three dock control sheets, `dock/styles/run.css` | +99 −17 | rebuilt in round 2 (its B1) and round 3 (B2: the Vue fade's list; the private `--_transition-reduced`), read in both engines | alone; with 03 and with 11 in either order; with the menus lane (`menu.css`) in either order |
| 07, under reduced motion a view transition glass starts cross-fades the page in place over 150 ms (row 162, the report value.js read on fourier) | `rows/07-vt-reduced.patch` | `c2160dbd…` | `useViewTransition.ts`, `view-transition.css`, two tests | +90 −23 | rebuilt in round 3 (B1: glass's own transitions only, by a mark on `<html>`), read in both engines | alone; **before 08** (its last context line is the one 08 changes, so 08 then 07 does not apply) |
| 08, every view transition the grammar does not type rides one clock (row 171) | `rows/08-vt-clock.patch` | `215c3b9b…` | `view-transition.css` | +13 −6 | built, read in both engines; round 3 moves only its hunk's line numbers | alone; after 07 |
| 09, the dock's reduced fade stands its shadow down by a rule, and keeps a seat filter's priority (GM-12's root cure) | `rows/09-gm12-fading.patch` | `86b887b5…` | `dockMorphMeasure.ts`, `dock/styles/layers.css`, `dock/README.md`, two tests | +81 −20 | built, read in both engines (round 2); round 3 adds the stylesheet case to its README line | alone; with 12 in either order; with the dwell fold (README) in either order |
| 10, a dock menu's submenu at sheet width wears the firm plate (repin-ink round 2) | `rows/10-submenu.patch` | `62f0f562…` | `menu/DropdownMenuSubContent.vue` | +5 −1 | built, read in both engines (round 2) | alone; no shared file |
| 11, ExpandableContainer fades in at home on its way back under reduced motion (atlas's row 250) | `rows/11-expandable.patch` | `963784b6…` | `ExpandableContainer.vue`, `styles.css` | +10 | built, read in both engines (round 2); round 3 moves only its index line | alone; with 06 in either order |
| 12, a ring on the dock's plate cross-fades with its edges under reduced motion (the capsule slot's note) | `rows/12-plate-ring.patch` | `1a62c407…` | `dockMorphMeasure.ts`, a test | +27 −3 | built, read in both engines (round 2) | alone; with 09 in either order |
| 13, the deck's turn, the staff's busy breath and a liquid entrance fade as their sheets state (O-332 (1)'s last three) | `rows/13-authored-fades.patch` | `b73b7291…` | `deck/styles/turn.css`, `music-staff/styles.css`, `glass/liquid-enter.css` | +23 −11 | built, read in both engines (round 2) | alone; no shared file |
| all thirteen | `cure.patch` | `6e6446fc…` | 35 files | +410 −107 | as the rows | applies over the base; over and under every other lane's patch that applies alone |

Rows 01 to 05, 10, 12 and 13 are round 2's bytes; rows 08 and 11 differ from round 2's only in a hunk's line numbers or an index line; 09 by its README line. Each row applies alone over the base (`readings/r3b/cut.txt`). Every two rows that share a file were applied in both orders (`tools/r3/pairs.sh`, `readings/r3b/row-pairs.txt`): all apply, but 08 then 07. Land them in their numbers' order.

## Not built, closed, and for a re-book

- **Row 163** (the OS scheme flip's long task on atlas's `/usf`): not built. Its trace needs atlas built over this tree, and atlas's only builds near 11.2.x are other sessions' trees. I ask the orchestrator to re-book it in writing to a lane that holds an atlas build over 11.2.1; ROOT (round 2's B4) has a lead for that lane.
- **GM-12's two residuals** (the shadow's step when a site turns it off during the fade; a seat filter the page writes during the fade): not built. ROOT (round 2's B5) has the design. I ask the orchestrator to re-book them in writing to the 11.2.1 dock lane.
- **Atlas's row 250, its way in**: not built. ROOT (round 2's B5) has the design; it changes the open's timing for every consumer, so it needs the owner's word.
- **A switch's thumb** under Reduce Motion still lands at its new end in one frame on both trees, while its track fades: named, not built.
- **A `<Transition name="fade">` around an `.interactive-item` or a menu row with motion on** still cuts on both trees (their own shorthand replaces the fade's list): 11.2.0's, for the next controls lane. Under Reduce Motion row 06 now makes it fade.
- **Placement row 242**: closed. The Tooltip plays its reveal (150 ms on the cure, 200 on the base).
- **Placement row 241**: its members are row 06's and row 13's; the carousel member is carved on 11.2.0 (closed on its source, not mounted); the reveal's exit is opacity-only on the register's own clock held to 150 ms (row 02), closed on the reading rather than moved to `--duration-instant`.
- **Readings with no patch**: `sheet-animate`'s 150 ms line holds; G-MB128-1 and the sheet's exit fade on 11.2.0; the Accordion's push is for the disclosure's next lane; repin-leave's reduced glide is the owner's.

## The head the rows are cut over

`release/11.2.0` read with `git log` in `~/Programming/.glass-release-1120` at 03:53 and 04:19: its head is `24cb192d1` both times, the newest tag `v11.2.0-rc.5`. The dwell fold has not landed; its `design/dock-linger/cure.patch` read `aa95985c…` at 04:00 and `b89421b3…` at 04:19, its only shared file is `dock/README.md`, and `cure.patch` applies before and after it.

The other lanes' patches as they stood at 04:19 (`tools/r3/stack.sh`, `readings/r3b/stack.txt`: 28 patches, each against the final `cure.patch` in both orders):
- the menus lane's `cure.patch` is `7905e0ad…`, sharing `menu.css` with row 06 (as do its rows 102 and 110); each applies before and after `cure.patch`;
- the sheets lane's `cure.patch` is `a50c23d8…` (it read `dd179de6…` at 04:00) and its `cure-without-d15.patch` `f310ee71…`, sharing `sheet/detents/use.ts` with row 01 (a comment; as do its rows `armed-ctx`, `d15-handover`); each applies before and after `cure.patch`;
- 52 of the 56 checks apply. The four that do not are the menus lane's row 108 and the sheets lane's `d15-handover-stacked`, in both orders: neither applies alone over the base, each stacked on its own lane's earlier rows.

The dwell fold, the menus lane and the sheets lane apply with `cure.patch` together in four orders: first, last, second (with `cure-without-d15.patch`) and third (`tools/r3/stack3.sh`, `readings/r3b/stack3.txt`). If the dwell fold or another lane lands first, `git apply --check` of `cure.patch` over the head as it then stands is the check.

## The ratchet

Rows 01, 04 and 08 remove bytes; rows 05, 06, 07, 09, 11, 12 and 13 add a few rules and lines. The release's `.bundle-ratchet` takes its rebind at landing, as rc.5's did. I did not measure the packed size.

## Witnesses

Round 3 read rows 06 and 07 and the critic's five cells again, with two new cells, on `r3b` (the base) and `r3c` (the cure), light and dark, under Reduce Motion and with motion: eighteen cells (`tools/r3/chain.sh`). Chromium is Playwright's headless shell 149.0.7827.55; WebKit is Playwright's WebKit 26.5, not Safari. Every browser run was guarded, WebKit's under `--exclusive webkit`, one at a time; the guard refused or stopped none, and no cell errored or relaunched its browser (`readings/r3b/chain.log`). The rows round 3 did not change keep round 2's readings (ROOT, and `readings/r2b/`).

**Chromium** (`readings/r3b/chromium.json`, 03:59 to 04:02, 144 contexts; `runs-chromium.txt` and `verdict-chromium.txt`) is in ROOT's round-3 section and rows 06 and 07.

**WebKit, the view-transition cells** (`readings/r3b/webkit-vt.json`, 04:02 to 04:05, 64 contexts, frames of 15 to 17 ms; `runs-webkit.txt`, `verdict-webkit-vt.txt`), base against cure, light and dark:
- `c2-kf` under Reduce Motion: the same on both trees, the old image at 1 under normal blend and keyframes' own 160 ms WAAPI fade on the new, `finished` at 174 to 177 ms. With motion the root group runs 250 ms against 0, `finished` 273 to 275 ms against 22 to 23.
- `c2-named` under Reduce Motion: the same on both trees, over in 23 to 25 ms with no animation. With motion 250 against 300 ms, `finished` 274 to 278 against 323 to 324.
- `c-vtd`: daraksha's `vd-out` and `vd-in` at 377 ms on both trees, both motions, the film named `film` in every frame.
- `vt-rerank`, `vt-zoom` and its way back, `vt-cb`, `c2-route` and `route-bare` under Reduce Motion: no transition on the base; on the cure the root's `gl-vt-fade-out` and `gl-vt-fade-in` at 150 ms and nothing else, `finished` at 161 to 177 ms. In `vt-cb` the window's name reads `none` through the transition.
- With motion: `route-bare` finishes at 274 to 275 ms on the base and 223 to 224 on the cure; `c2-route` at 275 to 277 and 326 to 330. A re-rank's root runs 250 ms against 300, its rows 300 on both; the zoom's root group 250 against 0, its other clocks the same.

**WebKit, the controls cells** (`readings/r3b/webkit-ctl.json`, 04:05 to 04:07, 80 contexts, frames of 15 to 25 ms; `runs-webkit-ctl.txt`, `verdict-webkit-ctl.txt`), base against cure, light and dark, under Reduce Motion unless named:
- `c2-fade`: the control surface fades in over 100 to 101 ms and out over 81 to 99 on the base, 99 to 100 and 83 to 99 on the cure. The `.interactive-item` and the menu row change in one frame (16 to 17 ms) on the base and fade with it on the cure. The plain box reads as the surface on both. With motion the surface and the box fade over 182 to 202 ms and the item and the row change in one frame, on both trees.
- `c-ctl`: one frame (16 to 17 ms) on both trees; with motion 316 to 317 ms on both.
- `toggle`: the fill one frame against 132 to 151 ms, the label against 114 to 117; with motion 166 to 200 ms on both. `toggle-still`: one frame against 150 to 151 and 115 to 117; with motion one frame on both.
- `menurow`: one frame against 150 ms; with motion 82 to 87 and 200 to 201 ms on both.
- `pair`: the fill 149 to 168 ms on both, the icon's ink one frame against 165 to 168; with motion 200 to 218 on both.
- `cb`: the face and the mark one frame against 133 to 134 ms, the mark's scale held at 1; with motion 215 to 217, and the scale 0.6 to 1 over 300, on both.
- `field`: one frame against 133 to 146 ms; with motion 300 to 303 on both. `tab`: one frame against 133 to 134; with motion 215 to 218 on both. `trig`: one frame against 116 to 118; with motion 182 to 197 on both.

**The final cure.** A first cut of row 06 also took out `menu.css`'s dead reduced list; the engage ladder's gate reads that list, so the final cure keeps it (ROOT, round 3's notes). Every reading above but these two was taken on that first cut, whose only difference from the final cure is the restored list, which the family rule outranks under Reduce Motion and which is 11.2.0's own with motion. `menurow` and `c2-fade` were read again on the final cure in both engines, light and dark, both motions (`tools/r3/chain2.sh`; `readings/r3b/chromium-final.json`, 04:11, and `webkit-final.json`, 04:16 after a wait for the WebKit lock): the menu row's highlight fades over 133 to 134 ms in Chromium and 135 to 150 in WebKit under Reduce Motion, and lights over 75 to 84 ms and goes over 192 to 200 with motion; `c2-fade` reads as above.

**Units and type-check** (each a guarded run, one at a time; `tools/r3/units.sh`, `chain2.sh`):
- The whole suite on the final cure (vitest, two workers): 2983 tests, 39 failing in 12 files, the base archive's 39 to the line and no other (`readings/r3b/suite-r3c.txt`; `suite-r3c-only.txt` and `suite-base-only.txt` both empty, against `readings/units/suite-base-fails.txt`). On the first cut one more failed, the engage ladder's menu-row case (`suite-r3c-first.txt`, `suite-r3c-first-only.txt`).
- The view-transition test, the route census and the no-resurrection gate on the cure: 44 of 44 pass (`units-cure-vt.txt`). The cure's view-transition test over the base source fails its two reduced-motion cases that read the mark and passes the other 13 (`units-base-with-cure-vt-test.txt`); the test file was then taken back with `git -C` on the base tree.
- The src type-check (`vue-tsc --noEmit`) on the final cure is clean (`tsc-src-r3c.txt` holds only the guard's zone warning). The test project's type-check reports the same two errors on both trees, both from a fourier-math import the archive cannot resolve (`tsc-test-r3b.txt`, `tsc-test-r3c.txt`).

## For the 11.2.1 notes

`CHANGELOG-11.2.1.md` has one line per row, in the release notes' voice. `SITES.md` is the note to the sites.
