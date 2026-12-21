# Challenge to RULINGS-13: consumer impact

claude-opus-5-5 (asserted from its own system identity), 2026-12-20, written by 21:20 EST by this Mac's clock (`date` read at 21:20). I am an adversarial challenger of `RULINGS-13.md` and wrote none of it. I read, reasoned and wrote. I built nothing, ran no browser, changed no source and staged nothing.

**Read.** `RULINGS-13.md` in full, its drafts included. `RULINGS-12.md` RU-356, RU-357 and RU-367 with their amendments; `ORCH-LINES-12.md`; `challenge-12-consumers.md`; `census-q26-12.md` with its refutation; `MEASURE-13.md:256`, `:270-285`, `:575-600`; the headings and the RU-385 and RU-393 objections of `challenge-13-measurement.md` and `challenge-13-restraint.md`. `audit/dock-usage/USAGE.md`, `SURFACE.md`, `COMPOSITIONS.md`. `audit/INBOUND.md` rows O-354 to O-435. `audit/triage-1119/PLACED.md`. `~/.dev-logs/owner-1112/IDIOM-TOPBAR.md`.

**Source, read only.** On `bl/dock/wi8` at src `d344b45af`: `GlassDock.vue:420-470`, `:730-755`; `useDockBody.ts:316-337`, `:818-830`, `:1515-1519`; `useDockState.ts:588-600`, `:736-757`; `ControlsDock.vue`; `styles/dock.css:52`, `:58-100`, `:128-172`, `:236-290`; `styles/adaptive-legibility.css:125-145`; `styles/capsule.css:160-180`; `styles/controls/triggers.css:50-75`; `dark-mode-toggle/DarkModeToggle.vue` (template) and `dark-mode-toggle.css:56-160`; `tokens/glass.css:130-150`, `:255-265`; the unit `tests/composables/motion/useSelectionIndicator.layout-measure.test.ts:121-153`. `release/11.4.0`'s `styles/theme/radius.css:136-176`. The harness copy of gregg's branch, `measure/harness/m12/dock-wi8.vue:349-359` at `1ac730457`.

**Consumer sites at their newest refs** (`git show` and `git grep`; no checkout, no fetch; gregg read in its working tree): atlas `u/o95-r11-atlas` @ `1d93e85c` (12-19) and deployed `u/lv-atlas`; Home Assistant `HEAD` @ `e0bab366c` (12-19); the invitation `gallery-paper-1219` @ `31c4ff4` (12-20); daraksha `origin/master` @ `33b37e7`; value.js `origin/master` @ `b447e4304`; fourier `origin/master` @ `8fa4188` and `origin/f62g` @ `fdee343`; keyframes `origin/master` @ `fae4b7c4`; gaggle `site-r-w6` @ `0937715b` and `tranche-c`; speedtest `glass-10.1`; slides `npig`; gregg (files of 19 to 20 December).

I made each objection and then read it again against the ruling and its evidence. Eight did not survive and are listed at the end. *Source* quotes code, *Record* quotes a file, and *Hypothesis* has no reading behind it and is named as such.

---

## Blocking

None. No ruling here removes or renames a published name a site calls, and no changed default breaks a site at the move by itself.

---

## Major

### C13-1. RU-393 names atlas as the site its crescent reaches, but atlas's newest line mounts no glass toggle. fourier's and value.js's drafts promise a face they do not mount. The rule does reach gaggle's own theme button, through glass's class, and paints its sun in the night's indigo.

**Ruling.** RU-393 (`:100-104`): "S writes it in the toggle's own file for a toggle inside `.glass-dock` in dark, below `--toggle-tone`". *Touches*: "`dark-mode-toggle.css`; the atlas draft's question."

**Evidence.**
- **atlas.** `DockThemeToggle.vue`, the only atlas file that imported glass's `DarkModeToggle`, was deleted at `54ac6c51` (12-17, "a White theme and a theme picker"). The rail and the phone bar now mount atlas's own `DockThemePicker` (`Dock.vue:705`, `:813` at `1d93e85c`). `git grep DarkModeToggle` under `src` finds only two comments (`space.css:32`, `useThemeKey.ts:43`). The deployed `u/lv-atlas` (glass 10.1.0) still mounts it. So the atlas draft's question (`:479`, "would you like the coloured toggle in the rail and the phone bar") asks about a part atlas has removed. measurement objection 2's "the rail reading reaches a site" falls with it.
- **fourier.** `AppDock.vue:42` imports `./DarkModeToggle.vue` on both refs. That is fourier's own seat, a `DockControl` drawing `FourierMorphSvg` with `:aria-pressed` (`DarkModeToggle.vue:36-46`). No glass toggle rule reaches it. The draft (`:502`) says "The theme toggle gets a coloured face … End-to-end tests that drive it will meet the new glyph."
- **value.js.** No `DarkModeToggle` or `dark-mode-toggle` import in `demo/` or `src/` at `b447e4304`. The class appears only in a ring rule (`demo/shell/dock/Dock.vue:566`). The draft (`:586`) says "The theme toggle in `Dock.vue` gets the face you passed along."
- **gaggle.** `report/page/dock/ThemeButton.vue:17-20` renders Lucide `<Sun>` (in dark) and `<Moon>` (in light) as direct `svg` children of a `button.dark-mode-toggle-button`. It overrides only `fill` (`:25-27`). It sits in the report dock's `#capsule` (`DockMain.vue:181`) and the failed page's dock (`PageDock.vue:174`). *Source*: `dark-mode-toggle.css:65-76` colours every direct `svg` of that class with `--section-color-5`, or `--section-color-2` in dark. So gaggle's moon turns amber and its sun indigo at the move, and RU-393's in-dock dark step lightens that indigo sun. The draft (`:667`) defers it: "I'll check before the release whether the toggle's new rules reach it". The source already answers yes.
- *Source*: glass's own toggle stamps `data-glyph-mark` on its button (`DarkModeToggle.vue`, template). gaggle's button does not.
- **The docks it does reach:** keyframes `ChromeDock.vue:645`, gaggle `site-r-w6` `shell/Dock.vue:222`, gaggle `tranche-c` `App.vue:152`, slides `npig` `DeckView.vue:164`, and gaggle's `ThemeButton` above.
- RU-418's grep list (RU-367's list, `data-capsule`, a bare-`aria-pressed` word toggle) does not ask which theme seat a dock holds, so the step-10 seat would not catch any of this.

**Remedy.**
- RU-393's rule, and `:65-76` beside it, key on glass's own glyph, `.dark-mode-toggle-button[data-glyph-mark] > svg`, so a site's glyph wearing glass's class keeps its ink. Otherwise gaggle's draft gives the one line, `.r-theme { --toggle-tone: currentColor }`.
- RU-393's *Touches* names the four sites above in place of the atlas question.
- The atlas draft drops the toggle paragraph, or asks about `DockThemePicker` if anything of glass's reaches it. The fourier draft says its seat is its own and nothing changes. The value.js draft drops its line.
- RU-418's grep adds "the component in each dock's theme seat: glass's toggle, glass's class on a site button, or the site's own".

### C13-2. RU-398 strikes `data-capsule`'s README line if no site uses it, and asks H to grep the census's refs. The census's grep excludes tests, and Home Assistant's own tests read the attribute.

**Ruling.** RU-398 (`:127-131`): "H greps `data-capsule` at every site's current ref (the census's refs). If none uses it, the README sentence goes … 79. If one does, it stays, and the names line (80, one over) goes to the owner with question 26."

**Evidence.**
- Home Assistant `e0bab366c`:
  - `tests/frontend/unit/r16/fix6_capsule.test.ts:64`: `expect(dock?.hasAttribute("data-capsule"), …).toBe(true)`;
  - `tests/frontend/unit/r17/dock_seats.test.ts:187`: the same attribute asserted absent on a dock with an empty end.
- Both files last changed at `4fb813f1a` (12-08), so they also stand at the census's own ref `9909c3bf4`.
- *Record*: the census's searches exclude `:!**/*.test.* :!**/tests/** :!tests/**` (`census-q26-12.md`, "The searches"). A grep by that method prints "none" here.
- No other site's code reads the attribute at any ref in the census table. The wedding's hit (`design/tools/capsule-rc5.mjs:571`) is a design probe, not the site.
- Each Home Assistant test already queries the capsule's element beside the attribute: `dock_seats.test.ts:186` (`.dock-capsule`) and `fix6_capsule.test.ts:69` (`.dock-capsule-plate`).

**Claim.** RU-398's outcome turns on whether a site's tests count as use, and the method it points H to would silently answer no. Home Assistant keeps its tests on a hook glass documents today (`README.md:243`, and v11.3.1's `:191`). Removing that line would leave the tests reading an undocumented attribute that a later release could drop without notice.

**Remedy.** RU-398 states that a site's own tests count as use. On that reading the README line stays, the names line reads 80, and it goes to the owner with question 26 (ask 2's branch). If he strikes the line anyway, the Home Assistant draft names both lines. Each is a one-line edit to the element query its test already makes, so the update is allowed under 11.2.0's rule.

### C13-3. RU-382's dark step, and the AA wording in the drafts, reach no dock whose site sets its own current fill. Four site docks do, and RU-418's grep does not look for it.

**Ruling.** RU-382 (`:33-37`) writes the dark step "beside the hover step … or the dock's own dark arm". The drafts tell gregg (`:562`), gaggle's two lines (`:664`, `:682`) and daraksha (`:611`) that the current fill is "a step fainter in dark so its words read at AA's 4.5 to 1".

**Evidence.**
- *Source*: glass sets `--dock-control-active-bg` on `.glass-dock` inside `@layer components` (`dock.css:52`, `:259-262`). An unlayered site rule, or a site rule on the dock, wins over it.
- **gregg.** `src/style.css:518-523` sets `:root:not(.dark) .glass-dock` to 9 % and `.dark .glass-dock` to 24 %, unlayered. Its comment (`:514-517`) says "Delete once the library's active fill steps off the plate in both schemes." The draft cites the two values ("against the 9 % and 24 %") but does not ask for the deletion. So gregg keeps 24 % in dark and the AA line does not hold.
- **gaggle `site-r-w6`.**
  - `report/styles/dock.css:38-40` sets `.r-dock.r-dock { --dock-control-active-bg: var(--plate-press) }`, already on the dock.
  - `report/page/ViewBar.vue:82` sets `var(--paper)`.
  - The draft's press-step paragraph (`:661`) cites a `.r-dock-seat` rule in `PageDock.vue` that is no longer there, and asks gaggle to move it onto the dock, where it already is.
- **gaggle `tranche-c`.** `App.vue:169` sets `--dock-control-active-bg: var(--dock-active)`.
- **daraksha.** The reader's `HeadDock.vue:197` sets its own value, `var(--hd-rest)`, with `--dock-active-shadow: none` (`:199`). The draft speaks of "the current button's fill" without saying the reader's dock keeps its own.
- *Record*: the AA witness reads glass's ink on glass's five grounds (field, flat, grid, daraksha's ground, the paper page: `MEASURE-13.md:256`, RULINGS-12.md:349). No site's own fill is read.
- *Record*: RU-367's grep list names `--dock-active-shadow` and not the fill tokens (`RULINGS-12.md:338`).

**Remedy.**
- RU-418's grep adds `--dock-control-active-bg` and `--dock-control-hover-bg`.
- Each draft says the dark step and its AA reading reach a dock only where the site sets neither token, and names the lines:
  - gregg: `style.css:513-523` can go, since its own condition is met;
  - gaggle (both lines): keep the line and read AA yourselves, or delete it and take glass's step; the press paragraph is rewritten against `report/styles/dock.css:38-40`;
  - daraksha: the reader's dock keeps its own fill.

### C13-4. RU-385's first branch adds a test to B so that gregg's Reduce Motion stand-in can keep running. As worded, the test cannot see gregg's write, and gregg has scheduled the stand-in for deletion.

**Ruling.** RU-385 (`:55`): "If the branch takes the dock's box itself, as atlas's lift does, B does not act while a host has written the dock's inline size or margins in that open (one test in B's callback); otherwise S cures the cause H names." The gregg draft (`:558`): "please keep it for now."

**Evidence.**
- **gregg's write is an animation, not an inline style.** gregg animates the dock's inline size through the Web Animations API (WAAPI). *Source* (gregg): `dockFold.ts:384` calls `widthGlide(d, from, to, foldSpring)`, and `lib/motion.ts:1704-1709` runs `el.animate([{ inlineSize: from }, { inlineSize: to }], …)`. That writes nothing to the dock's `style`. The harness copies the same form (`measure/harness/m12/dock-wi8.vue:349`, `d.animate([{ inlineSize … }])`). So a test on "a host has written the dock's inline size or margins" that reads the inline style never fires for gregg. Only `getAnimations()` would show it, and B's own margin writes (`GlassDock.vue:449-452`) would still have to be told apart, as restraint objection 2 notes.
- **gregg has scheduled the deletion.** *Source* (gregg): `dockFold.ts:32-37`, "Delete its reduce branch once glass keeps the fade and the ease under reduce." *Record*: O-364 (1) placed the stand-in as "the reference behaviour, and is deleted when it serves."
- **The owner's ruling on consumer updates** (2026-07-16): "Never alias, never dual-path, never hold the cut for the consumer's convenience."
- The witness already holds a branch-out cell (RU-385, "branch in and out").

**Claim.** The first branch is a second code path in glass that serves one site's stopgap. As worded it would not detect that stopgap, and the site has already planned to remove it.

**Remedy.**
- Strike the first branch (restraint objection 2 asks the same on its own grounds).
- S cures glass's own reduced open and fold under B, with RU-384's re-read, so that gregg's cells with its branch out hold: the title 0 ± 0.5 px, and the growth carried by the reduced ease. The cell with the branch in is printed beside v11.3.1's reading.
- The gregg draft asks gregg to delete `onFlip`'s reduce half (`dockFold.ts:334-420`) in its bump commit, and later the 6rem seat (`Figure.vue:1649-1651`) once glass reads the figure with it out.
- If the branch-out cells fail, RU-412 sends question 29 back.

---

## Minor

### C13-5. Question 26's text drops the Home Assistant caveat that the census's refutation found and the 19 December text carried

**Ruling and record.** Question 26 (`:442`): "Four parts no app uses could go under B … two branches of the current-page mark". RU-411's B list (`:191`) names the right-to-left arm with no site beside it. `OWNER-READ.md:563`, sent on 19 December, read: "Home Assistant could still reach it for a user whose language reads right to left". The census's refutation explains why: Home Assistant's frontend sets the page's direction from each user's language, and direction inherits into the dock's shadow tree.

**Remedy.** Question 26 keeps the 19 December caveat. RU-411's B list names Home Assistant. If the owner takes the arm, the Home Assistant draft carries one line, `dir="ltr"` on `nav.shell-nav` in `shell_dock.ts`'s render, as daraksha sets on its docks (`SiteDock.vue:232`). A one-line update keeps the removal within 11.2.0's rule.

### C13-6. RU-407 reads the pinned arm on a ControlsDock cell, which cannot reach the arm

**Ruling.** RU-407 (`:174`): "H reads a pinned dock's unit and its `ControlsDock` cell with the arm out".

**Evidence.**
- *Source*: `ControlsDock.vue` has no `defineExpose` at `d344b45af`. The arm runs only when `expand()` is called on a GlassDock ref whose `collapse` is `false` (`useDockState.ts:749-752`).
- *Record*: census §5: "ControlsDock exposes nothing, and nothing in glass calls `expand()`".
- The sites that reach the arm: keyframes `TransportDock.vue:311` (`:collapse="phoneDock ? false : 'closed'"`, `:39`) and parkway `ParkDock.vue:37`, `:93`.
- keyframes reads `isPinned` (`ChromeDock.vue:384-386`), which stays exposed (`GlassDock.vue:732`) and is also stamped as the `pinned` class (`:751`).

**Remedy.** The cell is keyframes's form: a GlassDock with `:collapse="false"` whose ref's `expand()` is called, as Play does on an upright phone. It reads `expanded`, `isPinned` and the root's class list with the arm in and out.

### C13-7. RU-384's re-read moves a layout read and the carrier's writes into a ResizeObserver delivery, the class two sites reported, and its witness has no loop-error read (*Hypothesis* for the effect)

**Ruling.** RU-384 (`:49`): "its callback has the carrier read the root in that delivery".

**Evidence.**
- *Source*: B's callback is a ResizeObserver delivery (`GlassDock.vue:445-453`). The carrier observes the root, the regions and the seats (`useDockBody.ts:1515-1519`). `sync` reads layout (`:824`) and writes the edges.
- *Record*: three loop-error reports of this class:
  - value.js's attribution (O-360c: a capture written inside the dock observer's delivery);
  - Gregg, in WebKit (O-383 (3), a plate observer writing `--dock-plate-cross-px`);
  - glass's own audit (O-391).
- B's cells are gregg's figure docks and atlas's head row. Whether a write inside that delivery changes an observed box is not read.

**Remedy.** RU-384's witness adds ORCH line 5's loop-error reader on q29's rows and on the gregg cells, in WebKit 2311 and 2287: 0 errors.

### C13-8. Draft facts the step-10 grep would not catch, at the sites' current refs

- **fourier (`:496`).** "`AnimationControls.vue:395`'s `shape="card"` dock now folds to a rounded square". It is `:collapse="false"` (`:396`) on both `8fa4188` and `fdee343` ("One plate, never folded", `:388-390`), so it never folds.
- **fourier (`:491`).** The lines are `AppDock.vue:820` (`:817` on `f62g`) and `AnimationControls.vue:540`, not `:564` and `:437`.
- **atlas (`:461`).** "your `--radius-dock` … shapes none of your docks". atlas sets `border-radius: var(--radius-dock)` and `--dock-cap-rest: var(--radius-dock)` on `.glass-dock` in its `atlas.recipes` layer, over glass's (`recipes/containers.css:45-47`). The plate inherits the root's corner (`dock.css:71`), so `--radius-dock` does shape atlas's docks. Its value equals atlas's `--radius-card` (both `--radius-surface`, `tokens/radius.css:28`, `:31`), so nothing visible changes, but the sentence is wrong.
- **gaggle (`:667`).** At `site-r-w6`, KitDock exists only under `dashboard/proto/`. There is none in `dashboard/src`.
- **The invitation (`:701`).** The root shadow is `styles.css:2868` at `31c4ff4`, not `:2744`.

*Remedy*: RU-418's step-10 seat re-reads each cited path and line, and each cited dock's `collapse`, at the current ref.

---

## Dropped on the second judgment

- **B (RU-412) reaching more docks than RU-356 names.** `sideOf` (`GlassDock.vue:432-444`) skips siblings that are not in flow and stops at a fixed ancestor.
  - daraksha's theme seat and neck are `position: absolute` in `.fission`, and `.site-dock` is fixed (`SiteDock.vue:296`, `:682`, `:711`).
  - The invitation's step buttons are absolute (`styles.css:3433-3435`), and `nav.site-dock` is fixed.
  - Home Assistant's dock is alone in `nav.shell-nav` at the top of its shadow tree.
  - keyframes's ChromeDock is alone in its fixed band (`ChromeDock.vue:430-445`).
  - fourier's AppDock is alone in `.app-header`.

  Every site dock that folds is therefore untouched, except gregg's figure and hero docks, and atlas's head-row docks, which atlas's lift takes out of the row.
- **RU-389 read past capsule docks would change atlas's corner.** atlas's root corner and its `--radius-card` are both `--radius-surface`, so the plate's corner is the same either way. No site has a rounded or card capsule dock: the invitation, Home Assistant and gaggle's `DockMain` all pass `shape="pill"`.
- **RU-409's card corner on `--radius-surface` breaks keyframes's `--radius-card: 1rem` and gaggle's 28 px advice.** The default rounded dock reads `--radius-card` (`shell.css:341-343`, `:356-358`; `run.css:746-748`), and 11.4.0 keeps `--radius-card` as a token (`radius.css:143`). Only `shape="card"` reads `--radius-dock-card`.
- **RU-395.** No site sets only `--dock-plate-expanded-border` on a static dock. atlas and the invitation set both ends, and gregg sets a tier. The revert returns v11.3.1's draw.
- **RU-394 delays a site's own ring.** Glass's ring is an `outline` (`index.css:268`). value.js's `--dock-ring` is read by no glass rule at `d344b45af`. No site replaces a tab's or a trigger's transition list at its current ref.
- **RU-414 leaves a site's word toggle bare.**
  - atlas's sheet dock passes `:active="comparing"` (`EntityDetail.vue:893-895`).
  - value.js's Tools toggle carries `.is-active`, which the edge selector reads (`ActionBarToggle.vue:94-99`, `dock.css:278`).
  - daraksha's word options pass `:active` and sit in a PopoverContent, outside the dock's DOM (`TextSeat.vue:85-103`).
- **RU-382 and RU-393's `.dark`-keyed values miss Home Assistant's shadow tree (O-358 (5)).** Home Assistant sets `dark` on its `.glass-root` inside the tree (`styles/tokens.css:70`).
- **RU-396.** The fallback returns v11.3.1's published landing, so no site loses anything against what it runs today.

## Removals and changed defaults, by site

| ruling | what changes | sites it reaches (newest ref) | at the move |
|---|---|---|---|
| RU-382 | dark current fill 10 → 8 or 7 % | docks taking glass's fill: atlas, Home Assistant, value.js, keyframes, fourier, daraksha's site dock, slides, speedtest. The fill does not reach gregg, gaggle (both lines) or daraksha's reader dock (their own) | a fainter fill. The AA wording is false where a site's own fill wins (C13-3) |
| RU-388 | the long press's exemption restored | capsule docks: the invitation, Home Assistant, gaggle `DockMain` | 11.2.1's published behaviour kept |
| RU-389 | a capsule plate's corner kept off the root's | none (all capsule docks are pills) | nothing |
| RU-393 | the crescent's dark step inside a dock | keyframes ChromeDock, gaggle `site-r-w6` shell dock and its own `ThemeButton`, gaggle `tranche-c`, slides | gaggle's sun drawn in indigo (C13-1) |
| RU-394 | the edge fades on tabs and triggers | atlas's sheet dock tab, keyframes's Apply CSS, current tabs at Home Assistant, gaggle and gregg | a 120 ms fade where the edge landed in one frame |
| RU-395 | RU-254's static partner reverted (unpublished) | none | v11.3.1's draw |
| RU-396 | the published landing kept | SegmentedTabs users | nothing against v11.3.1 |
| RU-397 | ids out of comments | none | nothing |
| RU-398 | `data-capsule`'s README line | Home Assistant's two tests | C13-2 |
| RU-400 | the mark's fractional box | Home Assistant, gregg, gaggle's site dock, atlas's rail, value.js's Home | the mark within half a pixel |
| RU-407 | the pinned arm out | keyframes `TransportDock.vue:311`, parkway `ParkDock.vue:93` | nothing on the page (census §5); the cell is C13-6 |
| RU-411 B (owner's) | crossfade outside a dock, the RTL arm, the % corner, the id arm | none, but Home Assistant under a right-to-left language | C13-5 |
| RU-384, RU-412 | B kept, the root re-read | gregg's figure and hero docks; atlas's head row (its lift takes B out) | the glass's 33 px step cured |
| RU-385 | B under Reduce Motion | gregg's figure docks | C13-4 |

## Additions checked for a retired workaround

| ruling | site workaround it retires | named in its draft? |
|---|---|---|
| RU-382 | gregg's G-26 fills (`style.css:513-523`); gaggle's report and dashboard fills; daraksha's reader fill (its own design, kept) | no (C13-3) |
| RU-384, RU-385 | gregg's reduce branch (`dockFold.ts:334-420`) and 6rem seat (`Figure.vue:1649-1651`); atlas's lift | atlas yes (`:466`); gregg told to keep it (C13-4) |
| RU-388 | none (a published cure kept) | — |
| RU-393 | none; it reaches gaggle's own button instead | C13-1 |
| RU-394, RU-399, RU-386, RU-391, RU-400 | none (glass's own faults) | — |
| RU-414 | none (no site has a bare-`aria-pressed` word toggle in a dock) | — |

## INBOUND O-354 to O-435

I traced each dock ask in the range against the rulings that RULINGS-13 adds or reverses.
- **O-364 (1).** gregg's reduced stand-in, "deleted when it serves". RU-385's first branch keeps it alive instead (C13-4).
- **O-366, O-366a and O-386.** B stands (RU-412). At the sites' current refs it reaches only gregg's and atlas's head-row docks (above).
- **O-358 (5).** The dark arm in a shadow root. Home Assistant puts `dark` on its glass root, so RU-382's and RU-393's dark values reach its dock.
- **O-360c, O-383 (3) and O-391.** The observer-delivery class. RU-384's re-read sits in it, and its witness has no read (C13-7).
- **O-417 (3).** daraksha's question on DockControl's pressed look was answered "through the `active` prop". RU-414 extends that answer to word toggles.
- **O-415 (IDIOM-TOPBAR).** Rules 1, 4 and 5 meet the controls preset, which RULINGS-13 does not change.
- **O-427 (2) and O-433.** O-427 (2) is RULINGS-10's seat-width cells; O-433 is RULINGS-9's attributes. Both stand.

I found no consumer ask in the range that the triage or these rulings dropped silently. One finding outside INBOUND was dropped: the census refutation's Home Assistant reach of the right-to-left arm, which the 19 December text carried and question 26's text here leaves out (C13-5).
