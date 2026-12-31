# 12.0.0-dock.1

Commit `9b6c8143ae0f52dc32d040694caa4f1bd54bedbd` on `release/12.0.0-dock`. Tag `v12.0.0-dock.1`, npm tag `next`.

```sh
cd /Users/mkbabb/Programming/.glass-release-dock
git tag -a v12.0.0-dock.1 -m "glass-ui v12.0.0-dock.1" 9b6c8143ae0f52dc32d040694caa4f1bd54bedbd
git push origin release/12.0.0-dock
git push origin v12.0.0-dock.1
```

The second push starts `.github/workflows/release.yml`, which publishes. The tree is clean at that commit. The build, the types, the package check, the demo build and the units, which are the parts the workflow asks for, pass here; the table below says at which commit each was read.

## What the branch is

`release/12.0.0-dock`, worktree `/Users/mkbabb/Programming/.glass-release-dock`, from tag v11.4.2 (d5a781554). Nothing is pushed.

- **The code is the trial's tree** (`../trial-1231/tree`), not the arm's alone. The trial is the arm (`../owner-1229/lens/trees/arm`) with 11.4.2 merged over the 11.4.0 it was cut from, the rounder corners (`../../warm-1230/warm/rows`, 1 to 12) and the trial's five cures (`../trial-1231/rows`). TRIAL.md describes that tree, and MIGRATION was written from it. `tools/merge.py` made the merge; `logs/merge.log` lists each file.
- **Two things were missing from the trial and are here.** 11.4.2's cure 8a6ef277e, a press announced once with the name the seat ends with (`src/components/dock/composables/useDockRun.ts`). And the pads that go with the 28 px corner: a Dialog and a Sheet were still padded 12 px on a phone, and a Card 8; they read `--pad-room` and `--pad-plate` now, 20 and 12 at every width.
- **11.4.1's and 11.4.2's other cures** came with the merge: every file 11.4.2 changed and the arm did not is 11.4.2's own.
- **MIGRATION.md, `## 12.0.0-dock.1`,** is the page a site moves its dock from: props, slots, tokens, CSS, the lens, page changes.

- **The three notes in this folder.** Corners (`INBOUND-CORNERS.md`): this branch has the warm rows, and its radius sheet gives the same values as release/11.5.0's, name for name, but for the two dock names it removed. The square panels were filmed on a page built from the arm, which has none of them. The CHANGELOG names each corner. Icon tone (`INBOUND-ICON-TONE.md`): done in d0fa509db; `--seat-tone` colours the icon alone, 3:1 on the fill in any hue, by a test in `tests/styles/contrast-computed.test.ts`. Animations (`INBOUND-ANIMATIONS.md`): the Slider's cure is 11.5.0's 617d1e1df (ec6ac5ce9 here). `useGlobalDark.ts` keeps its two page-wide calls, as 11.5.0's does. `_shared/disclosure/found.ts` is not on this branch.

## What a prerelease tag runs

`.github/workflows/release.yml`, on a tag `v*.*.*`: `npm ci` (which builds, by `prepare`), tag against version, `typecheck`, `build`, `verify:package`, `demo:dist:build`, `npm test`, then `npm publish` with provenance. `scripts/dist-tag.mjs` gives a prerelease the tag `next`. It runs no browser and no exits gate. `scripts/release.sh` refuses a prerelease version, so the tag is made by hand. `deploy-demo.yml` skips a prerelease.

### Read here, 2026-12-31 11:09 to 11:24

At a99cf73a6 (the types one commit earlier; the last commit changes `.bundle-ratchet` alone), through the guard, on macOS with node 26. The workflow has Ubuntu and node 24.

| Part | Result | Log |
|---|---|---|
| `npm run typecheck` | passes | `logs/types-7.log` |
| `npm run build` | passes | `logs/build-9.log` |
| `npm run verify:package` | CLEAN, 212 claims, 12.0.0-dock.1 | `logs/verify-9.log` |
| `npm run demo:dist:build` | passes | `logs/demo-9.log` |
| the unit suite | 407 files: 3,485 pass, 4 expected to fail, none skipped, 1 failed | `logs/units-8.log` |
| that one, again | passes | `logs/units-9.log` |

The one failure was `tests/gates/boot-graph.test.ts`: it asks that the demo build be newer than `src`, and the dock's README had been edited since. It passes after the demo is built again, and the workflow builds the demo before the units. `npm ci` was not run: `node_modules` is a link to another worktree's, and the two lockfiles differ in the version alone.

## Round 2: the critic's items

Three texts, `.bundle-ratchet` (3,407,518 to 3,410,501; 11.4.2 has 3,436,781) and one test changed since 5e04455d8, in three commits; no code in `src` did.

| Item | Cure |
|---|---|
| A menu trigger could not be written from MIGRATION | "A menu in the dock": the import from `/dock-trigger`, an example with `for="dropdown"`, and what happens without `for`. The arrow has its row there and a line in CHANGELOG. The arrow shows in the dock's row alone (`src/components/dock/styles/controls/seat.css`, `.dock-dropdown-trigger:not(.dock-run *)`) |
| A folded `ControlsDock` was an empty circle | "A corner dock" in MIGRATION, with a `#collapsed` icon; the README and CHANGELOG say it too. No default icon was added: which icon it would be is a design choice nobody has made |
| Tests with no line here | five lines added to the table below. The two changes of behaviour are rows in MIGRATION's "The parts" and lines in CHANGELOG |
| The slider's empty track; a row as wide as a phone | the first is in MIGRATION's "The glass"; the example dock now stands 16 px in |
| `--field-h`, `--btn-hover-color` | rows in "Tokens that left" |

**Read once**, at 390 px with touch in Chromium: `cure/site`, a page with the package installed and those two examples in it (`tools/cure.sh`, `cure/look.mjs`, `logs/cure.log`). It typechecks and builds, with no warning or error in the console. The dock is 358 px wide at 16 px from the edge; the menu opens and picks; the corner dock is a 52 px circle with a 22 px icon, and a tap opens it to 104 px (`cure/rest-390.png`, `cure/menu-390.png`).

Not cured: no unit test reads `ControlsDock`'s fold, count or corners. The two changed waits were read by their unit tests and not in a browser. The critic saw the corner dock stay shut once under a single jump of the pointer, and it did not happen again in ten tries.

### Looked at in Chromium, on the GPU, at 1280 by 800, light and dark

`tools/look.mjs`; `logs/look-3.log`, `look-4.log`, `look-5.log`; pictures in `shots/`. The branch's demo stood beside release/11.5.0's.

| Read | This branch | release/11.5.0 |
|---|---|---|
| Menu's panel, its row | 20 px, 8 px | 20 px, 8 px |
| Command's panel, field, row | 20, 16, 8 px | 20, 16, 8 px |
| A field on the Inputs page | 16 px | 16 px |

So nothing is square here. On the dock's own page: a slide lifts the lens, and the seat takes its mark back after. With `--seat-tone: orange` the chosen icon is `oklch(0.42 …)` in light and `oklch(0.78 …)` in dark, at rest and under the lens; its word and fill stay in the ink. That dock never folds, so the fold and the hover opening were read by the units alone. The Menu's rows are 44 px tall here, as in 11.4.2, and 32 px on release/11.5.0.

## Not run

- `gate:exits`, `test:browser` and the pixel floor. The workflow asks for none; `release.sh` runs them for a full release.
- WebKit. Nothing here was read in it.
- The `*.browser.test.ts` files changed on this branch are typechecked and not run.
- The specs in `tests-visual` for 10.1.1 to 11.0.2 came changed from the arm and were not run. Some still name `.dock-plate`.

## Open

- **A side dock's icons shift** as it is hovered, opened and folded. The cure is `../../still-fast-1231/rows/1-still-dock.patch`, written over the arm and not yet read by its critic. It is not in this version.
- The lens costs 3.5 ms of style work a frame on a dock (TRIAL.md, "Not right yet").
- The parting from the capsule has not been read in Safari on a phone.
- Registers moved with the dock: `.published-roster` loses 3 names, the boot graph's ceiling goes 553 to 554 KiB (566,857 B measured), and the gate roster's dialog row names its new test (`scripts/gate-register.mjs`, its pin with it).
- The dock's folder is 252 lines over the size its brief gave it (LENS.md:58).

## Where 11.5.0 clashes

`tools/clash.sh`, against release/11.5.0 at 88d748fe6: 127 places in 57 files, and three files changed there and deleted here (`logs/clash.txt`).

| Part | Places | Which side |
|---|---|---|
| Dark toggle: `useGlobalDark.ts`, `DarkModeToggle.vue`, its CSS and README, `view-transition.css`, five test files | 45 or so | 11.5.0's. Its toggle is the newer one. |
| Tabs: `SegmentedTabs.vue`, `segmented.css`, `types.ts`, `useSelectionIndicator.ts` | 8 | this branch's lens, with 11.5.0's hover rule |
| Corners, pads, edges: `sizing.css`, `radius.css`, `glass.css`, `glass-fx.css`, `dark-arm.css`, `shadow.css`, `overlay-plate.css`, `sheet/styles.css`, `card`, `button`, `toggle-group`, `chip` | about 35 | 11.5.0's where it has the same warm row in a later form; the names this branch removed stay removed |
| Dock: `dock.css`, `morph.css`, `touch-floor.css`, its README | 5 | this branch's |
| `dockMorphMeasure.ts`, `tab-button.css`, `glass-specular-track.css` | deleted here | stay deleted; read what 11.5.0 changed in each first |

## The tests of the old dock

LENS.md counted 107 failures on the arm, 22 of them because that tree had no docs. On this branch the first run gave 86 in the files it touches (`logs/focus-1.json`), and the first whole suite 7 of 3,487, all registers and ceilings (`logs/units-1.json`). Each was read. A behaviour the new dock keeps has its test rewritten, in the same file. These are dropped or turned round, because the dock changed the behaviour on purpose:

| Test | Why it is gone |
|---|---|
| `DockBackgroundToggle.a11y` (4) and its title test | the component is deleted; a `DockControl` does it |
| `dockMorphMeasure`, `.fade`, `.capsule-fade` (three files) | the measuring and the plate copies are gone: one layer is cut to one outline. What a reader sees of it (up until the landing, turned round from where it is drawn, at once under Reduce Motion) is in `GlassDock.motion-parity` |
| `useDockSpring.frame-cap`, the spring's part (10) | the script's spring loop is gone; the browser runs the travel. The exit clock's part moved to `tests/composables/motion/exitClock.frame-cap.test.ts` |
| `dock-cap-scroll-timeline-gate` (2) | no scroll timeline is left in the dock. `g-dock-lattice` holds that none comes back |
| `dock-static-edge` (1) | the adaptive edge is gone. `GlassDock.backdrop-mode` holds that a static dock is solid with one even edge |
| `motion-parity`: an exact reversal makes no busy window; a stray `transitionend` | the browser ends its own travel, and nothing listens for `transitionend` |
| `run-mark`: the mark at rest, its first measure, one observer a seat, `--dock-run-mark-*`, `data-marked` | the seat paints its own fill at rest; the mark is on the page only while it crosses |
| `posture`: `#search`, `armSearch`, `disarmSearch` (3) | the slot is deleted |
| `intent-move`: a dock opened by focus and folded under a resting pointer is not reopened by a move inside | **turned round**: it opens again. A fold the wait started is not a dismissal; after Escape or `collapse()` it still stays shut |
| `click-integrity`: the capsule stays live when a press opened the dock | **turned round**: it is off the pointer until the opening ends or the pointer moves 6 px, since a second press could not have been aimed at a seat not yet drawn |
| `click-integrity`: a capsule seat's click is held back when it is pressed as the dock opens | the capsule takes no press then, so there is no click to hold; the test above holds that |
| `search/engine`: the ghost text that completes a word | it was `useDockSearch`'s, deleted with the `#search` slot |
| `run-mark-pager`: the mark on a real destination beside a pager, at rest | the seat paints itself at rest. The crossing beside a pager is a new test in `run-mark` |
| `linger`: half the time spent in it, 0.4 to 6 s (9) | 2.4 s after a hover or a focus, and 6 s after a finger's tap, a mount open or `expand()`; `GlassDock.linger` holds both, and a return within the wait cancels it. A mouse's click pins the dock, as in 11.4.2 (`GlassDock.figure-props`) |
| `touch-gate`: a press outside waits for a hold | it folds the dock; the test says so |
| `fonts-wait`: waits on the fonts with no ResizeObserver | it reads none; the test says so |
| `scroll-overflow`: `shape` on the root | the prop is gone |
| `g-dock-lattice`: the pitch pair, the cap's timeline and keyframes, the open seat's width (7), the two posture endpoints | no pitch token, no cap, no open seat, no endpoints |
| `run-centre.browser`: the open seat's peek, a plain run's open seat | the seat no longer opens to its name |
| `dock-hover-corner`: finite shapes (2) | every one-line dock is a capsule |
| `glass-subtlety`: one white leg a plate; the dock mounts the grasp carriers | no painted light; the dock answers a hold by its seat's fill |
| `contrast-computed`: the selected pill's rim | the pill has no rim. The test now holds its fill and its word's full ink |
| `radius-role-canon`: `shape=rounded`, the dock's stadium, the second squircle | the names are gone |
| `dock-name-canon`: an anchored separator (2) | `DockSeparator` has no `anchor` |
| `dark-mode-toggle.contract`: the press spring (2) | the toggle's plate answers a hover and focus, and its glyph the state |

`tests/components/custom/dock/travel.fixture.ts` is new: it plays `Element.animate` on the test's clock, since happy-dom plays none.
