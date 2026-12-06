# The dock's dwell fold: root (BUILD round 4)

Seat: claude-opus-5-5, BUILD round 4 of the dwell-fold row for 11.2.0-rc.5, 2026-12-05 from 04:02 by this Mac's clock. Base: release/11.2.0 at `544f552aa`, which carries rc.5's eight rows (`LANDING.md`, "The base"). At 04:38 the head read `3c9481d29`, with the run-mark lane's two rows landed as the cuts the stack read, and the patch applies there. Every branch was read only. The patch and these records are the only files written outside the round's own trees and tools. Rounds 1 to 3 are kept where they hold, and `critique.md` holds the critics' three rounds. The orchestrator ruled this the dwell fold's last round, with the critic's two cures taken as they read and no new scope.

## Round 4: the critic's items, and how each is met

**B5. A glass Select's returned focus held a dock the reader used only with the mouse.**
- **Cause.** Round 3 read keyboard focus as focus that matches `:focus-visible`. After a mouse pick, glass's Select puts focus back on its trigger, and in both engines that focus matches `:focus-visible` (`ringAfterPick: true` on every tree and engine, `readings/r4/*.json`). `focusRests()` took it for the keyboard's, so the timer started the wait again under it for as long as it stayed, and `onFocusIn` cancelled a running wait for it.
- **Cure**, the critic's (`k3k`), in `useDockState.ts`: keyboard focus is read from the reader's last press, as atlas's rail and daraksha's linger already read it.
  - A module flag `keyed`, beside the pointer record.
  - The record's `pointerdown` clears it, and a new record entry, `keydown`, sets it. Both are capture listeners on `window`, installed while any dock is mounted, as the pointer record already is.
  - `focusRests()` asks `keyed && !!at` where it asked `at?.matches(":focus-visible")`. (`!!at` keeps the narrowing the type checker had from `at?.matches`.)
  - Escape and Enter are keys, so the atlas panel's case (round 1's B1 and B2) holds. Typing in a field is keys, so a field being typed in holds the dock (the critic's N9, now named in the README and the CHANGELOG line).
- **Read.**
  - `selpass` and `selheldpass` (hover open, pick from Speed or the held Scene with the mouse, pass back over the dock, leave) fold by half the dwell on the cure, about 1.4 s, where round 3's cure is open 12 s after the leave and the base folds at 6 s.
  - `kbreturn` still holds, and Escape then folds it at once.
  - `clickleave` and `menupick` still fold at about 0.41 s.
  - Tables below.
- **Units.** The five cases that open the dock by Tab (`focusOpen`) now press Tab first, and so does the shadow-root case. With the key taken out of the helper, four fail: three of the five and the shadow case (`readings/r4/unit-rule-r4-nokey.log`). The other two pass either way: focus resting in a menu of its own now also holds through B6, because its menu is open, and the case of focus that left through a menu reads a later opening by hover. The mouse cases press first, with a `press` helper (`pointerdown`, `pointerup`, `click`), because the flag outlives a case. The B3 case is now pressed and its returned focus shows a ring, as glass's does in both engines (the critic's N11). One new case is the pick and pass: "after a pointer pick, the ringed focus a select hands back holds nothing once the pointer leaves".

**B6. The fold took a no-hold menu at glass's default offset.**
- **Cause.** Suppose a no-hold DropdownMenu or Select is open, and the pointer leaves the dock onto the page beside it on its way into the menu. That leave starts the wait, and nothing on the menu holds the dock or cancels the wait. The fold then closes the menu (the dock owns its close) about 0.7 s after the leave, before the pick. The base keeps both, because its six-second window outlasts the pick and the pick's returned focus clears the window. Round 3's record said only an offset wider than the dock's padding met this. In fact any path from the dock onto the page while such a menu is open meets it, at any offset.
- **Cure**, the critic's (`k3p`), in `useDockState.ts`: at the timer, an open overlay of the dock's own starts the wait again, as resting keyboard focus does. `portalOpen()` asks whether the document holds an element stamped `data-glass-dock-owner` with this dock's id, and the timer reads `if (focusRests() || portalOpen()) return scheduleCollapse();`. The stamp is on the content of glass's Popover, DropdownMenu and its submenu, Select, Command list and Tooltip while each is mounted.
  - It counts no pointer time on the portal: the wait it starts again takes the dwell as it stands, and the pointer outside the dock adds nothing. So the 03:55 ruling (b) stands.
  - Once the overlay closes, the next lapse folds the dock: within one linger of the close.
  - A tooltip in the dock is mounted until its close animation ends, so at most it delays a fold by one linger.
- **Read.**
  - `dogleg` (Views, a no-hold DropdownMenu at the default 4 px offset) and `dogleg24` (Layouts, the same 24 px off the dock): hover open, open the menu, move along the dock to 30 px beside the menu, 24 px past the dock's edge onto the page, then into an item, rest 1.5 s, pick.
  - On the cure the menu is open after the rest, the pick lands, and the dock has folded by 8 s. On round 3's cure the dock folds 0.7 s after the leave and takes the menu, so there is no pick. On the base the menu stays and the pick lands, and the dock is open at 8 s.
- **Units.** The new case "an open menu of its own that takes no hold keeps it open; it folds a linger after the menu closes" fails on round 3's cure. The three focus cases whose test menu stood open after focus left it now close it as a menu does, by removing it.

**N8.** The CHANGELOG line says a dock that opens on a press is unchanged: it opens pinned and folds on a press outside, Escape or focus leaving it. Only a dock mounted `"open"` keeps the six-second window.

**N9.** The README and the CHANGELOG line say that a field being typed in holds the dock.

**N10.** LANDING's stack table is re-read on `544f552aa` with the run mark at `e99a0faa…`, which shares `README.md` with the cure in another paragraph, and the caption at `9f4c92d5…`. The shadow-root menu has landed and is in the base.

**N11.** The B3 case's returned focus now shows a ring.

## Rounds 1 to 3, kept

**(a) The ceiling stays six seconds**, as built and as ruled: the owner called daraksha's 3.63 s fold after use too short (O-306).

**(b) B3. An unheld hover dock whose own overlay a mouse closed with the pointer off the dock never folded.** `onFocusIn` cleared any running wait for any focus, including the focus reka hands back to the overlay's trigger, and nothing started it again. Round 3's line stands: `if (pointerInside || focusRests()) clearTimer();`. Only the pointer on the dock, or keyboard focus, now read from the last press, cancels a running wait. `panellong` and `menupick` read it in round 3; `menupick` is read again below.

**The residual, for 11.3.0's dock rows.** The pointer's time on a menu or popover of the dock's own is not dwell: its leave into the portal stops the tally, as atlas's line counts it. So the wait after a pick off the dock counts only the pointer's time in the dock itself, and here it is about 0.4 s. A no-hold menu reached straight from the dock and picked by a mouse leaves no wait running, so the dock stays open until the next press outside or pass over it, on the base and the cure alike (`menunohold`, round 3). Reached across the page, the same menu now holds the dock while open (B6), and the dock folds within one linger after the pick.

**(c) B4. Atlas's rail waits twice** until atlas drops its own linger (`railsim`, round 3: the cure folds at about 4.1 s after 4 s inside, the base at about 8.9 s). The atlas note says so.

**(d) The critic's notes of round 2.**
- **N5, the web-component focus case.** A control inside the dock with a shadow root of its own puts the focused element inside that control's tree, where `rootEl.contains` does not reach, so keyboard focus on it neither holds the dock nor cancels its wait. No glass control has a shadow root, and Home Assistant's dock keeps a hold while mounted, so no site meets it.
- **N6, the portal-to-page fold delay.** Focus that leaves a menu of the dock's own straight for the page sends no `focusout` through the dock's root, so the dock notices on the next lapse: from 0 to one linger after focus left. The fold is still the eased morph.

**M-26's wording.** The patch changes M-26's `onPressStart` comment and capsule case title from "the idle window" to "the linger". The case reads the dock 300 ms after the leave, inside the 400 ms floor.

## Cause

11.2.0 folds every dock on one fixed wait. `scheduleCollapse` sets one timer of `collapseDelay`, which defaults to `DOCK_COLLAPSE_DELAY_MS` = 6000 (`constants.ts:61`). It does so on every path that ends a reader's use of a dock:
- the pointer leaving (`onMouseLeave`);
- focus leaving (`onFocusOut`);
- the last hold letting go (`release`), which first waits a grace of `min(collapseDelay, 800)` and then the whole window again: 6.8 s.

Nothing in it reads what the reader did. A pointer that brushes a dock on its way across the page and a reader who worked in it for a minute both get six seconds. That is the six seconds atlas saw under its figure dock on rc.3. Atlas's own glass line folded by dwell (`bd82a5425`: `dockLinger(dwell)`, clamp(0.5 × dwell, 400 ms, 2.4 s)). The owner's ask (O-275, 11-12) is a wait that persists a bit and grows with dwell. The same timer read only the pointer when it lapsed, so it folded a dock under keyboard focus (round 1's B1). Any focus coming into the dock cleared it, including the focus an overlay hands back after a mouse closed it, so that dock never folded (B3).

## The numbers, and why

Taken: **half the dwell, at least 400 ms, at most 6,000 ms** (`DOCK_COLLAPSE_DELAY_MS`), and ruled so (a). The ratio and the floor are atlas's (O-275). The ceiling comes from O-306, in place of atlas's 2.4 s:
- daraksha's dock folded 3.63 s after the pointer left, and the owner wrote that the dwell time to auto collapse after leaving hover "should be increased". daraksha settled on 6.0 s, and 11.0.2 shipped 6 s on that word.
- Atlas's 2.4 s would fold that same dock 2.4 s after a reader who worked in it leaves, shorter than the 3.6 s the owner called too short. With 6 s at the top, a reader who has been in the dock 7.2 s or more gets more than 3.6 s, and from 12 s the six seconds daraksha chose.
- Below 4.8 s of dwell this rule and atlas's line agree. Above it, atlas's line holds at 2.4 s and this one rises to 6 s at 12 s.

The brief's "a minute inside lingers 2.4 s" therefore reads 6 s here, the same as the base, so that cell is not a red-green witness. The red-green cell for the long end is 4.8 s inside: 2.4 s on the cure, 6 s on the base.

**What dwell counts.** The time the pointer or keyboard focus has been inside the dock since it last opened, summed across returns, as atlas's line counts it:
- Keyboard focus is focus in the dock, or in a menu or popover of its own, while the reader's last press was a key (a pointer's press clears it).
- A hold (`keepOpen`) with neither inside is not dwell, and neither is the pointer on a portal of the dock's own, nor an open portal that holds the dock at the timer (B6).
- A dock that no pointer or focus has reached since it opened has no dwell, and keeps the idle window.

## The cure

At the one place every fold's wait is set: `useDockState.ts` (+107 −29 with comments) and `constants.ts` (+14 −4).

- **`constants.ts`**: `dockLinger(dwellMs) = min(DOCK_COLLAPSE_DELAY_MS, max(400, dwellMs / 2))`. `DOCK_COLLAPSE_DELAY_MS` keeps its name, export and value. Its comment says it now times the idle window and caps the linger.
- **The last press** (module level, beside the pointer record): `keyed`, set by a `keydown` and cleared by a `pointerdown`, both in the record.
- **The dwell** (`useDockState.ts`, "THE DWELL"): `pointerInside`, written by the mouse's enter and leave; `focusRests()`, read from the document and `keyed`; and one tally at each edge: the enter, the leave, focus coming in, focus leaving the dock and its portals, and an opening. The dwell is `null` until either reaches the dock, and starts from nothing at each opening.
- **`linger()`** returns `dockLinger(dwell)`, or `null` where the idle window holds: a press dock, a set `collapseDelay`, or a dock with no dwell.
- **`scheduleCollapse(ms = linger() ?? idleWindow)`**: the leave, the focus leaving and a press inside take the default, and the mount passes the idle window. When the timer fires, a resting pointer folds nothing, and the leave starts the wait again, as before. Resting keyboard focus, or an open portal of the dock's own (`portalOpen()`), starts the wait again.
- **`onFocusIn`** cancels a running wait only for the pointer on the dock or keyboard focus (B3).
- **`release()`**: when the last hold lets go on an open hover dock that has a dwell, its linger starts then (atlas's rule; never a same-frame fold). A dock on the idle window keeps 11.2.0's short grace and then the window.
- **`collapseDelay`** loses its default. When set, it is a fixed wait on every path, as before.
- The README paragraph, two comments (the shell props' "one idle window for every dock" and the `expandOn` prop's), M-26's comment and case title, and the tests (`LANDING.md`, "Files").

**What 11.2.0 keeps, and where.**

| rule | how the cure keeps it | read |
| --- | --- | --- |
| a pointer resting on the dock holds it open | `pointerRests()` at the timer, untouched | browser `rest`; units `rest-holds` (the fixed-wait path) and "a linger that lapses under a resting pointer" (the linger path) |
| a folded dock stays folded under a pointer on its persistent end | the hover path (`followHover`, `onPersistentPart`) untouched | units `persistent-hover`, `persistent-face` |
| `hoverIntent` | untouched | units `hover-intent`, `intent-move`, `figure-props` |
| a dock mounted open arms its window at mount | `scheduleCollapse(idleWindow)` at mount | unit "a dock mounted open folds six seconds after mount" |
| a press-opened dock keeps the window it has | a press opens a dock pinned, and a pinned dock schedules no fold. A press dock gets `null` from `linger()` and `false` from `focusRests()`, and `onFocusIn` returns before the new line for it. One change: a press dock mounted open whose own overlay is open when its window lapses starts the window again (B6), where the base folded it and the overlay with it | units `press-posture`, `press-keepalive`, `rest-holds` "keeps the window on a press dock" |
| a deliberate dismissal skips the wait and folds through the eased morph | `collapse()` from Escape and `onPointerDownOutside` untouched | browser `escape`, `outside`, the Escape after `kbreturn`, and the outside press after `selpass` on round 3's cure, with the fold's in-between frames |
| a hover-opened dock the pointer leaves after a persistent seat's press folds at once | untouched (11.1.0's rule); a capsule seat's press is M-26's exception and takes the linger | units `persistent-face`, `capsule` |
| a glass menu or select that takes no hold, reached straight from the dock and closed by a mouse, leaves it open until the next press outside or pass over it | untouched; the residual above | browser `menunohold` (round 3), the same on both trees |

## DOCK_COLLAPSE_DELAY_MS

It stays: exported from `src/components/dock/constants.ts`, value 6000, read by `useDockState`. It times the idle window: a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached, after the last hold lets go. It is also the linger's ceiling. No package entry exports it, before or after this patch. The `/dock` barrel does not re-export `constants.ts`, and none of the 70 `package.json` entries reaches it; Home Assistant's `dock_fold.ts` notes the same. `dockLinger`, beside it, is likewise on no entry. No public name is added or removed.

## Readings

### Units (vitest, happy-dom, fake timers, two workers)

- **The rule** (`GlassDock.linger.test.ts`, 20 cases):
  - cure: all pass (`readings/r4/unit-rule-r4.log`);
  - round 3's cure on this head (`r4x`), with the file copied in: 16 pass and 4 fail (`unit-rule-r4x.log`): the press case and the B3 case (each now a pointer press, after which happy-dom's focus shows a ring, as glass's Select's does in both engines), the new pick-and-pass case (B5) and the new open-menu case (B6);
  - base, with the file copied in: 18 fail and 2 pass (`unit-rule-r4b0.log`). The 2 that pass are kept rules, equal on both trees: a minute inside folds at 6 s, and a dock nobody reached folds a grace and six seconds after its release;
  - the cure with the key taken out of the test's helper: 4 fail, the focus cases that open by Tab and the shadow case (`unit-rule-r4-nokey.log`).
- **The dock folder and the 18 other files that mount a dock or import its modules** (`tools/r2/neighbours.txt` less `drive-tokens`, which reads `docs/`; `tools/r3/units.sh`):
  - cure: 57 files, 544 passed, 2 expected fails, 1 skipped (`unit-dock-r4.log`);
  - base: 57 files, 526 passed, the same 2 and 1 (`unit-dock-r4b0.log`). The difference is the rule file (20 cases) less the deleted idle-window file (2);
  - the full stack (`544f552aa`, the cure, the run mark and the caption): 57 files, 547 passed, 2 expected fails, 1 skipped (`unit-dock-r4stk.log`).
- **Types**: `vue-tsc --noEmit -p tsconfig.src.json` is clean on the cure (`tsc-src-r4.log`) and on the full stack (`tsc-src-r4stk.log`).

### Browser (headless Chromium and Playwright WebKit, through `guarded`; WebKit with `--exclusive webkit`)

The page (`tools/r4/slim/mounts/r4.vue`) is the round-3 critic's page with one more seat. It is built by Vite from each tree's own `src` (`tools/r4/build.sh`). One `GlassDock` on its defaults (`collapse="closed"`, opening on a 60 ms hover) sits between two plain buttons, with four `DockControl`s and these seats:
- Share, a click Popover with `keep-dock-open` whose panel holds Done and Back;
- Sections, a DropdownMenu held through `keepOpen`/`release` (fourier's recipe);
- Views, a glass DropdownMenu that takes no hold, at the default 4 px offset;
- Layouts, the same, 24 px off the dock (new);
- a text field;
- Speed, a glass Select that takes no hold (glass's transport story);
- Scene, a glass Select that holds the dock while open (keyframes' recipe).

The probe (`tools/r4/probe.mjs`, run by `tools/r4/matrix.sh`) is the round-3 critic's with the `dogleg24` cell and a per-tree cell filter. It launches one browser per run and opens one context per cell, each closed in a `finally`, and serves the build through `page.route`, with no server. Each time is the page's own `performance.now()`, from the event to the class change that starts the fold. In brackets: the frames in the fold's first 1.2 s whose width lies strictly between the open and folded widths (f), and under Reduce Motion the most animations running in the dock in any of those frames (a).

Cells:
- **sweep**: leave as soon as the hover has opened the dock. **d4800**: rest 4.8 s inside, then leave. **rest**: rest 8 s inside.
- **focus**: Tab onto the folded face (it opens), 3 s, Shift+Tab out.
- **escape**: Tab in, 1 s, Escape. **outside**: hover open, 1 s, leave, and press the page about 100 ms later.
- **kbreturn** (round 1's B1): Tab in, arrow to Share, Enter, focus to Back, 3 s, Enter on Back, which closes the panel and puts focus on Share before the hold lets go (atlas's close order). If the dock is still open 9 s later, Escape.
- **clickleave**: hover open, a mouse click on Bold (no ring), leave.
- **menupick** (B3): hover open, click Sections, move to an item, 2 s, click it, then move about the page.
- **selpass**, **selheldpass** (B5): hover open, 1 s, click Speed (no hold) or Scene (held), move to an item, 1.5 s, click it, move back over the dock, 1.5 s, leave. If the dock is open 12 s after the leave, press outside.
- **dogleg**, **dogleg24** (B6): as above, with Views or Layouts.

An entry reads "base / round 3's cure / cure" where round 3's cure (`r4x`) was read, else "base / cure". JSON and logs: `readings/r4/`.

#### chromium 149.0.7827.55

| cell | light, full | dark, reduce |
| --- | --- | --- |
| sweep | 6,013 ms (31 f) / 412 ms (31 f) | 6,013 ms (0 f, 8 a) / 413 ms (0 f, 8 a) |
| d4800 | 6,014 ms (31 f) / 2,430 ms (31 f) | 6,011 ms (0 f, 8 a) / 2,437 ms (0 f, 8 a) |
| rest | open at 8 s / open at 8 s | open at 8 s / open at 8 s |
| focus | 6,010 ms (31 f) / 1,526 ms (31 f) | 6,013 ms (0 f, 8 a) / 1,527 ms (0 f, 8 a) |
| escape | 8 ms (31 f) / 10 ms (31 f) | 11 ms (0 f, 8 a) / 11 ms (0 f, 8 a) |
| outside | 9 ms (31 f) / 13 ms (31 f) | 9 ms (0 f, 9 a) / 10 ms (0 f, 9 a) |
| kbreturn | 6,816 ms / open at 9 s, Esc 10 ms / open at 9 s, Esc 15 ms | 6,813 ms / open at 9 s, Esc 10 ms / open at 9 s, Esc 11 ms |
| clickleave | 6,012 ms / 414 ms | 6,015 ms / 412 ms |
| menupick | open at 15 s / 412 ms | open at 15 s / 413 ms |
| selpass | 6,013 ms / open at 12 s, outside 10 ms / 1,412 ms | 6,012 ms / open at 12 s, outside 11 ms / 1,420 ms |
| selheldpass | 6,012 ms / open at 12 s, outside 8 ms / 1,422 ms | 6,012 ms / open at 12 s, outside 12 ms / 1,425 ms |
| dogleg | menu open, pick lands, open at 8 s / folds 683 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s | menu open, pick lands, open at 8 s / folds 697 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s |
| dogleg24 | menu open, pick lands, open at 8 s / folds 690 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s | menu open, pick lands, open at 8 s / folds 698 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s |

#### webkit 26.5

| cell | light, full | dark, reduce |
| --- | --- | --- |
| sweep | 6,016 ms (15 f) / 419 ms (15 f) | 6,020 ms (0 f, 8 a) / 415 ms (0 f, 8 a) |
| d4800 | 6,018 ms (14 f) / 2,421 ms (15 f) | 6,018 ms (0 f, 8 a) / 2,427 ms (0 f, 8 a) |
| rest | open at 8 s / open at 8 s | open at 8 s / open at 8 s |
| focus | 6,015 ms (15 f) / 1,526 ms (15 f) | 6,018 ms (0 f, 8 a) / 1,526 ms (0 f, 8 a) |
| escape | 14 ms (15 f) / 17 ms (15 f) | 15 ms (0 f, 8 a) / 10 ms (0 f, 8 a) |
| outside | 13 ms (15 f) / 11 ms (16 f) | 16 ms (0 f, 9 a) / 12 ms (0 f, 9 a) |
| kbreturn | 6,816 ms / open at 9 s, Esc 14 ms / open at 9 s, Esc 12 ms | 6,821 ms / open at 9 s, Esc 10 ms / open at 9 s, Esc 13 ms |
| clickleave | 6,014 ms / 413 ms | 6,017 ms / 413 ms |
| menupick | open at 15 s / 420 ms | open at 15 s / 411 ms |
| selpass | 6,020 ms / open at 12 s, outside 12 ms / 1,429 ms | 6,015 ms / open at 12 s, outside 10 ms / 1,414 ms |
| selheldpass | 6,019 ms / open at 12 s, outside 12 ms / 1,431 ms | 6,016 ms / open at 12 s, outside 10 ms / 1,424 ms |
| dogleg | menu open, pick lands, open at 8 s / folds 706 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s | menu open, pick lands, open at 8 s / folds 728 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s |
| dogleg24 | menu open, pick lands, open at 8 s / folds 735 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s | menu open, pick lands, open at 8 s / folds 720 ms after the leave, menu gone, no pick / menu open, pick lands, folded by 8 s |

Read in both engines, light with full motion and dark with Reduce Motion. One browser run at a time: WebKit light (04:08 to 04:14), Chromium light (04:16 to 04:21) and dark (04:21 to 04:26), then WebKit dark (04:33 to 04:38), which waited behind two other sessions' runs for the WebKit lock (`readings/r4/matrix.log`).

- **Red on the base, green on the cure**:
  - A sweep folds 412 to 419 ms after the leave (base 6,013 to 6,020).
  - After 4.8 s inside, the dock waits 2,421 to 2,437 ms (base 6,011 to 6,018).
  - After 3 s of focus, 1,526 to 1,527 ms after focus leaves (base 6,010 to 6,018).
  - `kbreturn`: the base folds at 6,813 to 6,821 ms with focus on Share, showing a ring. The cure is open 9 s after Back, and Escape then folds it in 11 to 15 ms.
  - `clickleave`: the cure folds at 412 to 414 ms, with focus still on the pressed button and no ring (base 6,012 to 6,017).
  - `menupick`: open 15 s after the pick on the base; the cure folds 411 to 420 ms after it.
  - `selpass` and `selheldpass` (B5): the base folds 6,012 to 6,020 ms after the leave. On round 3's cure the dock is open 12 s after the leave, with focus still on the Select's trigger and a ring, and a press outside then folds it in 8 to 12 ms. The cure folds 1,412 to 1,431 ms after the leave, half the dwell, with the same ringed focus on the trigger (`ringAfterPick: true` on every tree).
  - `dogleg` and `dogleg24` (B6): on round 3's cure the dock folds 683 to 735 ms after the leave and takes the menu, so the pick never lands. On the cure the menu is open after the rest, the pick lands, and the dock has folded by 8 s. On the base the menu stays, the pick lands, and the dock is still open at 8 s.
- **Kept, the same on both trees:** a pointer resting 8 s holds the dock open; Escape folds it in 8 to 17 ms and a press outside in 9 to 16 ms.
- **The fold is the eased morph** wherever motion is allowed: 31 in-between frames in Chromium and 14 to 16 in WebKit, for a sweep, a long dwell, focus leaving, Escape or a press outside, on both trees.
- **Dark with Reduce Motion** waits as light with full motion does, within about 15 ms. The width lands in one frame on both trees (0 in-between frames), and 8 to 9 animations run in the dock during the fold: GM-12's fade, so the reduced fold is a fade on both trees, never a cut.

**Read in round 3 on `76414be25` with round 3's cure, and not read again** (`readings/r3/`): `panellong` (B3, 407 to 415 ms on the cure), `menunohold` (open 15 s after the pick on both trees; a press outside then folds it at once), `railsim` (B4) and a minute inside (6,007 to 6,013 ms on both trees). Round 4 changes only the focus read and the timer's portal check. A mouse closes `panellong`'s panel, so its returned focus holds nothing on either cure. `menunohold` runs no wait. `railsim` and a minute inside involve no focus and no portal.

## Not run

- **Safari, an iPhone, an iPad, Firefox.** No device. Every engine reading is Playwright's headless Chromium or WebKit, and Playwright's WebKit is not Safari.
- **Touch in a browser.** The touch paths are read in source and in the unit cells (`touch-gate`, `press-keepalive`, the touch press in the grace case), not in an engine. A touch press clears `keyed` as a mouse press does.
- **A shadow-rooted dock or a web-component control in an engine** (N5). `portalOpen()` reads the document, so a portal teleported into a shadow root is not found there; no site mounts one in a dock that folds.
- **The consumers' own pages.** Atlas's rail is read through `railsim` (round 3), its logic copied over the witness dock. The others are read from source (`SITES.md`).
- **The full unit suite.** Run: the dock folder and the 18 other files that mount a dock or import its modules. Left out: `tests/design/drive-tokens.test.ts`, which reads `docs/`, and the rest of `tests/`, which the cure's files do not reach.
- **The release specs under `tests-visual/`.** Not run. Two read the dock's idle window: `release-10-1-5.spec.ts`'s `m3 O-176` (a dock mounted open folds within 8 s, unchanged) and its `m3 O-159` source check, which needs the README to name `(6000 ms)`. The README still does.
- **`field`, `selpick`, `selheld` and `seldogleg`**, the critic's other cells, were not run. `field` holds on the cure, as on the critic's `k3k`, because typing is keys; the README and the CHANGELOG line now say so.
- **The bundle ratchet.** Not measured (`LANDING.md`).
- **The browser cells on `3c9481d29`.** They ran on `544f552aa`. The two rows landed since add the run's mark (a class on the run's seats, `useDockRunMark.ts` and `run.css`) and the caption's type floor, and set no wait. The units and the type check ran on that content (the full stack).

## Trees

- `trees/r4b0` (the base), `trees/r4x` (round 3's cure, `7ab178e1`, on this head) and `trees/r4` (the cure) are archives of `544f552aa` without `docs/`, each its own git root with `node_modules` a link, with the page built into `slim-dist`. `trees/r4stk` is the stack's. `tools/r4/tree.sh`, `build.sh` and `stack.sh` remake them.
- Deleted this round once their readings were taken, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`: round 3's `trees/r3`, `r3b0`, `r3x`, `r3stk`, `.r3stk-landed` and `.r3stk-jxuU` (round 3's removals were refused by that session's safety check; this round's were not); this round's `trees/r4chk` (the apply check) and the first `trees/r4stk` and `.r4stk-landed` (read with the first cut of the patch, `e5ea0d75`, which differed only in comments and the README; `readings/r4/stack-544f552aa-e5ea0d75.log`).
- This round's `trees/r4b0`, `r4x`, `r4`, `r4stk` and `.r4stk-landed` were deleted at 04:39 once their readings were taken, each with a line in `DELETED.tsv`. `cure.patch` remakes `r4` on `544f552aa`, and `tools/r4/cure-r3.patch` (round 3's patch) remakes `r4x`.
- `trees/c2`, `c2b0` and `c2x` are the round-2 critic's and remain.
