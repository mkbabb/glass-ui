# The new dock's prerelease: what the reviews found

## Before round 1: three notes the build seat may not have seen (2026-12-31 08:47, from the orchestrator)

**For the critic: read these before your verdict and check the branch for each. What is not done there goes in `blocking`, so the next build seat gets it.**

1. `INBOUND-CORNERS.md`: the branch draws square panels, fields and items, and the owner has asked for round ones. It blocks the tag.
2. `INBOUND-ICON-TONE.md`: a chosen seat's colour is on its icon alone, by `--seat-tone`.
3. `INBOUND-ANIMATIONS.md`: three page-wide animation calls to narrow. It does not hold the tag alone.

**For a build seat that reads this first:** do all three now.

## Round 1 (2026-12-31 11:08, claude-opus-5-6)

Verdict: holds after fixes. The code stands at 5e04455d8 and three texts do not. Nothing in `src` has to change if the folded ControlsDock is cured in the migration page.

Read: `npm pack` at 5e04455d8, installed in a Vue page with vue-router (`critic/site`), written from MIGRATION's section. It typechecks with `skipLibCheck` off and builds. Opened in Chromium on the GPU at 390 (touch) and 1440 (`critic/open.mjs`, `critic/open-2.log`, `critic/corner.log`).

### Blocks

1. **A menu trigger cannot be written from MIGRATION.** Its 12.0.0-dock.1 section never names `DockTrigger`. Written without `for` inside a `DropdownMenu`, it takes `for="select"`, throws "Injection SelectRootContext not found", and the whole page stays blank. That default is 11.4.2's too, so the text is the cure. The dropdown trigger also draws an arrow now (`DockTrigger.vue`, the `DisclosureChevron` in the dropdown arm), which 11.4.2 did not. TRIAL.md has that row; MIGRATION and CHANGELOG lost it. Add the row, the import from `/dock-trigger`, and a three-line example with `for="dropdown"`.
2. **A ControlsDock of two controls or more is an empty circle while folded.** MIGRATION names `label`, `corner` and `within` alone. Written so, the folded dock at 1440 is a 52 px disc with no icon (`data-summary="empty"`, `critic/corner.log`). Say that it needs a `#collapsed` icon, with an example, or give it a glyph by default. The README's ControlsDock paragraph does not say it either.
3. **RC.md says each dropped behaviour has a line, and two tests now claim the opposite of what they claimed, with no line.** `GlassDock.intent-move`: a dock opened by focus and folded under a resting pointer "is not reopened by a move inside", now "opens again". `GlassDock.click-integrity`: the capsule stayed live when a press opened the dock, now it is off the pointer. Both pass and both are deliberate by their comments. Add them to RC.md's table, and to MIGRATION where a reader would feel them. Also unlisted there: `search/engine`'s ghost text (gone with `#search`) and `run-mark-pager`'s real destination beside a pager (its comment sends it to `run-mark`, which has no pager in the run).

### Fix with them, small

- Two more TRIAL.md lines are missing from MIGRATION: an empty slider track may not show on the new glass (`--glass-slider-track-background`), and a row on a phone may use the window's whole width. The second was seen: the example dock at 390 is 0 to 390 px, its glass on both edges of the screen. So RC.md's "the migration page and the package agree" is not yet true.

- `--field-h` and `--btn-hover-color` were read by 11.4.2's sheets (`overlay-plate.css:498`, which calls the first a documented property to set on any ancestor; `icon-button.css:123`) and nothing reads them now. MIGRATION does not name them.

### Held

- Bottom dock: folds, opens on a hover, parts from its capsule; links change the page and take the mark. The lens lifts from Notes, lands on Work and the page is /work. Reached at both widths; the menu opens from the dock and picks.
- Side dock: three whole seats, 12 px in, the pick moves. Tab strip: picks. Dark toggle: turns the page at both widths. DockOutlet puts a page's control in the run and takes it away.
- No console warning or page error once the trigger has its `for`.
- The three inbound notes: corners (the menu's panel measures 20 px here), icon tone (test and rule read), animations (the Slider's page-wide call is gone; `useGlobalDark` keeps its two, as RC.md says).
- `scripts/dist-tag.mjs 12.0.0-dock.1 11.4.2` prints `next`. The tree is clean at the commit RC.md names.
- Tests read against their claims: motion-parity, dock-lens, idle-window, DockOutlet, run-fit-ends, run-mark, dock-hover-corner, capsule, backdrop-mode, DockLayerSwitcher, posture, contrast-computed. Each reads what its name says. The names of all removed tests were read against RC.md's table; the misses are in block 3.

### Notes

- In one run of two the corner dock did not open under a single jump of the pointer; ten tries after that all opened (`critic/corner.log`). Not reproduced.
- ControlsDock is new and public, and no test reads its fold, its count or its corners; `DockOutlet.test.ts` only mounts it.
- Not read: WebKit, a route change through `routeTransition()`, Reduce Motion.

## Round 2 (2026-12-31 11:33, claude-opus-5-6)

Verdict: holds after fixes. Every block of round 1 is cured at a99cf73a6. One sentence about how a dock folds is false in MIGRATION, in CHANGELOG and in the dock's README. The cure is in the text; no code has to change.

Read: `npm pack` at a99cf73a6 in a Vue page with a menu, a popover and a select in the dock, a corner dock and a capsule, all from MIGRATION (`critic/round2/site`, `run.sh`, `read.log`). Opened in Chromium on the GPU at 1440 with a mouse and at 390 with touch.

### Blocks

1. **A dock that a mouse press opened never folds by itself, and four texts say it folds after 6 s.** MIGRATION.md:113, CHANGELOG.md:28, the dock's README.md:95 to 98 and RC.md's `linger` row. In `critic/round2/fold.log` a dock with a `#collapsed` face was opened by a click and the pointer left: still open, class `pinned`, after 11 s, in three cases of three. The same dock opened by a hover folded in 2.4 s. The code says so: a click on the face sets `pinned` (`useDockState.ts:1008`), and the wait ends only a `hover` state (its `lapse()`, `state.value !== "hover"`). 11.4.2 pins on a click too, so the behaviour is kept and the sentence is wrong. A site that reads it would set `--dock-linger` and see nothing change.
   What each opening does now, from `useDockState.ts`: a hover or a focus, 2.4 s; a finger's tap, `collapse="open"` or `expand()`, 6 s by `--dock-linger`; a mouse's click, open until a press outside, Escape or `collapse()`.
   The tap is a change that no page names: 11.4.2 pinned the dock on a tap as on a click (its `onClickCollapsed` has no touch arm), and now it folds 6 s after the lift. Say that in MIGRATION and CHANGELOG.
   RC.md also says `GlassDock.idle-window` holds the press's 6 s. That file tests a hover, and reads the two constants.
   MIGRATION is in the tarball, so `.bundle-ratchet` moves with it, and the commit in RC.md's first lines too.

### Fix with it, small

- `linger` lost its case "coming back within the wait cancels it". RC.md files it under the half-time rule, but the dock's README still promises it (README.md:98) and no test by that name is left. One case brings it back.
- A `ControlsDock` waits 3 s, not 6, after a tap (`src/components/dock/styles/density.css:251`). MIGRATION's "A corner dock" does not say it.

### Held

- Round 1's three blocks and its small ones: each is in the text at the commit. `for="dropdown"`, `"popover"` and `"select"` each open, hold the dock open, and pick or close, at both widths. The corner dock shows its icon folded and opens to 104 px at both. The dock stands 16 px in at 390.
- The two changed waits, in a browser for the first time. Focus opens the dock, it folds 2.4 s after focus leaves, and a move inside opens it again (`read.log`). After a press that opens it, the capsule is off the pointer, and a 9 px move gives it back (`press.log`).
- No console warning and no page error in `read.log`.
- What a site reads by name: every custom property and class of 11.4.2 that atlas's branch u/audit-1230 (dc2f75d41) uses and this commit lost is named in MIGRATION. Five properties, no class.
- The tree is clean at the commit RC.md names; `package.json` and the lock both say 12.0.0-dock.1. The workflow's parts were read from the logs, not run again.
- Tests read against their claims this round: click-integrity, intent-move, linger, fonts-wait, touch-gate, scroll-overflow, idle-window, run-mark-pager, the new pager case in run-mark, glass-subtlety. Each reads what its name says.

### Notes

- With `skipLibCheck` off, vue-tsc gave four errors, all in `@vueuse/core`'s own types (web-bluetooth), none in glass's.
- Step 7 of `read.log` failed by the script's own fault: the folded face there is the Home seat, so the press was Home's. `press.mjs` reads the case on a dock with its own face. Its second pass found the dock still open, which led to block 1.
- Not read: WebKit, Reduce Motion, `routeTransition()`, `npm ci` on Ubuntu.
