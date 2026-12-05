# The dock's dwell fold: root (BUILD round 2)

Seat: claude-opus-5-5, BUILD round 2 of the dwell-fold row for 11.2.0-rc.5, 2026-12-04 from 23:05 to 01:17 on 12-05 by this Mac's clock. Base: release/11.2.0 at `7985347cf`, which is `v11.2.0-rc.4` (tagged at 23:03), with MB-08 and atlas-minor's rows applied (`LANDING.md`). Read only on every branch; the patch and these records are the only files written outside the round's own trees and tools. Round 1's records were read first and are kept where they hold; `critique.md` is the round-1 critic's.

## The critic's items, and how each is cured

**B1. Keyboard focus resting in the dock did not hold it.** When the wait lapsed, the timer read only `pointerRests()`. So a dock whose last hold let go with keyboard focus still inside folded under that focus. On 11.2.0 that took 6.8 s, and round 1 cut it to as little as 0.4 s. The cure is at the timer, where the pointer is already read. `focusRests()` holds the dock when focus that matches `:focus-visible` rests in it or in a menu or popover of its own. It reads `document.activeElement`, walking down through open shadow roots, and keeps no flag. A wait that lapses under a resting focus starts again (`scheduleCollapse()`) rather than ending. The focus leaving through the dock's root (`onFocusOut`) starts a fresh wait, as before. Escape still folds at once.

- **Why `:focus-visible`.** Chromium focuses a button on a mouse press, and Playwright's WebKit does too (`clickleave`: focus on `dock:Bold`, no ring, in both engines). Without the ring test, a dock someone clicked in and moved away from would stay open until focus moved. That breaks the sweep fold this row exists for. The unit "the focus a press leaves on a control does not hold it" fails with the ring test taken out (`readings/r2-unit-linger-nogate.log`, 1 failed). The dock already treats `:focus-visible` as the reader's reach: `onSummaryFocusIn` in `GlassDock.vue` opens a folded dock only for a focus that matches it. Atlas's own code relies on that reading as well. A text field matches `:focus-visible` when clicked, so a field the reader is typing in holds the dock.
- **Why it starts again rather than ending.** Focus can leave the dock's portal for the page without passing the dock's root, so no `focusout` reaches `onFocusOut`. A wait that dropped under a resting focus, as the pointer's does, would then leave the dock open for good. The pointer needs no such loop, because its leave always reaches the root. The unit "focus resting in a menu of its own holds it; leaving the menu for the page folds it" reads this path.
- **Shadow roots.** A dock inside an open shadow root sees `document.activeElement` as the host, which it does not contain. The walk (`while (at?.shadowRoot?.activeElement) …`) is the one Home Assistant's `sheet.ts` uses. The dock already reads presses through shadow roots (`GlassDock.shadow-root-press.test.ts`). The unit "keyboard focus in a dock inside a shadow root holds it too" fails without the walk (`readings/r2-unit-linger-noshadowwalk.log`).
- **Read.** In `kbreturn` a panel closes and focus goes back to its control before the hold lets go, which is the order of atlas's `closePanel`. On the base the dock folds at 6.8 s in both engines, with focus on the control. On the cure it is open 9 s after Back, and Escape then folds it in 8 to 61 ms (tables below). The units read the same order: "focus resting in it holds it when the last hold lets go; its leaving starts the linger" is open 10 s after the release on the cure. It folded by 6.8 s on the base and by 1 s on round 1's cure (`readings/r2-unit-linger-base.log`, `r2-unit-linger-r1cure.log`).

**B2. Atlas's panel bullet.** Rewritten in `SITES.md`. A press anywhere in atlas's tray pins it (`onPressInside`, `@pointerdown.capture` on the plate dock, on atlas's current line `u/o45-atlas` at `207caa6`). So a panel opened with the mouse closes into a pinned tray, and nothing changes there. From the keyboard there is no pin, and the tray now stays open while focus is in it until the next Escape, which is what atlas's `closePanel` comment expects.

**N1. A stuck focus flag.** `focusInside` is gone. The dwell's tally asks `focusRests()` at each edge, and an opening starts the tally from zero, so nothing carries from one opening to the next. The unit "focus that left through a menu of its own is not counted in a later opening" folds 400 ms after the release on the cure. The critic read 5,000 ms on round 1's cure; there the unit fails with the dock still open 450 ms after the release (`r2-unit-linger-r1cure.log`).

**N2. The stale `armedMs`.** It is gone. A press inside re-arms the wait at its default, the linger or else the idle window, which is 11.2.0's `scheduleCollapse()` line. The source change there is one comment word. The unit "a press in the release's grace starts the idle window again, never an earlier linger" folds 6 s after the press on the cure. On round 1's cure it has folded before 5,950 ms (the critic read 1.5 s).

**N3. The linger path's rest guard.** Unit "a linger that lapses under a resting pointer folds nothing; the leave starts it again", on `useDockState` with no `collapseDelay`. It holds 8 s under a resting pointer; after 10 s inside, the leave folds the dock between 4,950 and 5,050 ms. On the base the leave waits 6 s.

**N4. Site facts.** `SITES.md` now says:
- gaggle's dock is on its `host-wk10` and `tranche-c` branches (glass 11.0.0); its master has no GlassDock.
- The tracker has three docks set never to fold.
- The invitation's dock is on the wedding repo's `refine` branch (glass 11.1.3).

Home Assistant's note is read from its local `master` (`725c24320`, 2026-12-04): `frontend/src/tiles/dock_fold.ts`, `IDLE = 6000`, one hold while mounted. Its `origin/master` (`a820751bb`, 2026-07-05) predates that file.

**The orchestrator's notes.** The CHANGELOG line no longer names `DOCK_COLLAPSE_DELAY_MS`, which no package entry exports (`LANDING.md`). The ceiling stays at six seconds (below). Atlas's note tells it that its plate dock's header comment promises 400 to 2,400 ms.

## Cause

11.2.0 folds every dock on one fixed wait. `scheduleCollapse` (`useDockState.ts:600-609` on the base) sets one timer of `collapseDelay`, which defaults to `DOCK_COLLAPSE_DELAY_MS` = 6000 (`constants.ts:61`). It does so on every path that ends a reader's use of a dock:
- the pointer leaving (`onMouseLeave`);
- focus leaving (`onFocusOut`);
- the last hold letting go (`release`). This one first waits a grace of `min(collapseDelay, 800)` and then the whole window again: 6.8 s.

Nothing in it reads what the reader did. A pointer that brushes a dock on its way across the page and a reader who worked in it for a minute both get six seconds. That is the six seconds atlas saw under its figure dock on rc.3. Atlas's own glass line folded by dwell (`bd82a5425`: `dockLinger(dwell)`, clamp(0.5 × dwell, 400 ms, 2.4 s)). The owner's ask (O-275, 11-12) is a wait that persists a bit and grows with dwell. The same timer read only the pointer when it lapsed, so it folded a dock under keyboard focus (B1).

## The numbers, and why

Taken: **half the dwell, at least 400 ms, at most 6,000 ms** (`DOCK_COLLAPSE_DELAY_MS`). The ratio and the floor are atlas's (O-275). The ceiling comes from O-306, in place of atlas's 2.4 s:
- daraksha's dock folded 3.63 s after the pointer left, and the owner wrote that the dwell time to auto collapse after leaving hover "should be increased". So a reader who has used a dock wants more than 3.6 s after leaving it. daraksha settled on 6.0 s, and 11.0.2 shipped 6 s on that word.
- Atlas's 2.4 s would fold that same dock 2.4 s after a reader who worked in it leaves, shorter than the 3.6 s the owner called too short. With 6 s at the top, a reader who has been in the dock 7.2 s or more gets more than 3.6 s, and from 12 s the six seconds daraksha chose.
- O-306 says nothing about a glance (when the owner answered, every leave waited 3.6 s). The glance is what O-275 and atlas's rc.3 reading speak to, and the 400 ms floor and the half ratio answer it.
- Below 4.8 s of dwell this rule and atlas's line agree. Above it, atlas's line holds at 2.4 s and this one rises to 6 s at 12 s.

The brief's "a minute inside lingers 2.4 s" therefore reads 6 s here. The base also waits 6 s, so that cell is the same on both trees and not a red-green witness. The red-green cell for the long end is 4.8 s inside: 2.4 s on the cure, 6 s on the base. If the orchestrator rules for atlas's 2.4 s, the change is one token in `dockLinger` (`DOCK_COLLAPSE_DELAY_MS` → `2400`) and the unit expectations for dwells past 4.8 s (the 9, 12 and 60 s entries, the minute case, and the 6,000 ms after the B1 case's focus leaves).

**What dwell counts.** The time the pointer or keyboard focus has been inside the dock since it last opened, summed across returns, as atlas's line counts it:
- Keyboard focus is focus that matches `:focus-visible`, in the dock or in a menu or popover of its own.
- A hold (`keepOpen`) with neither inside is not dwell: a site's own hold is not a reader in the dock.
- A dock that no pointer or focus has reached since it opened has no dwell, and keeps the idle window.

## The cure

At the one place every fold's wait is set: `useDockState.ts` (+86 −26 with comments) and `constants.ts` (+14 −4).

- **`constants.ts`**: `dockLinger(dwellMs) = min(DOCK_COLLAPSE_DELAY_MS, max(400, dwellMs / 2))`. `DOCK_COLLAPSE_DELAY_MS` keeps its name, export and value. Its comment says it now times the idle window and caps the linger.
- **The dwell** (`useDockState.ts`, "THE DWELL"): `pointerInside`, written by the mouse's enter and leave; `focusRests()`, read from the document; and one tally at each edge: the enter, the leave, focus coming in, focus leaving the dock and its portals, and an opening. The dwell is `null` until either reaches the dock, and starts from nothing at each opening.
- **`linger()`** returns `dockLinger(dwell)`, or `null` where the idle window holds: a press dock, a set `collapseDelay`, or a dock with no dwell.
- **`scheduleCollapse(ms = linger() ?? idleWindow)`**: the leave, the focus leaving and a press inside take the default, and the mount passes the idle window. When the timer fires, a resting pointer folds nothing and the leave starts the wait again, as before. A resting keyboard focus starts the wait again.
- **`release()`**: when the last hold lets go on an open hover dock that has a dwell, its linger starts then (atlas's rule; never a same-frame fold). A dock on the idle window keeps 11.2.0's short grace and then the window. So a press dock, and a dock mounted open that nobody reached, read exactly as on the base.
- **`collapseDelay`** loses its default. When set, it is a fixed wait on every path, as before.
- The README paragraph, the shell-props comment that said "one idle window for every dock", and the tests (`LANDING.md`, "Files").

**What 11.2.0 keeps, and where.**

| rule | how the cure keeps it | read |
| --- | --- | --- |
| a pointer resting on the dock holds it open | `pointerRests()` at the timer, untouched; a wait that lapses under it folds nothing and the leave starts it again | browser `rest`; units `rest-holds` (the fixed-wait path) and "a linger that lapses under a resting pointer" (the linger path) |
| a folded dock stays folded under a pointer on its persistent end | the hover path (`followHover`, `onPersistentPart`) untouched | units `persistent-hover`, `persistent-face` |
| `hoverIntent` | untouched | units `hover-intent`, `intent-move`, `figure-props` |
| a dock mounted open arms its window at mount | `scheduleCollapse(idleWindow)` at mount | unit "a dock mounted open folds six seconds after mount" (equal on both trees) |
| a press-opened dock keeps the window it has | a press opens a dock pinned, and a pinned dock schedules no fold (untouched). A press dock (`expandOn: "press"`) gets `null` from `linger()` and `false` from `focusRests()`, so its mount window and its release's grace and window are 11.2.0's | units `press-posture`, `press-keepalive`, `rest-holds` "keeps the window on a press dock" |
| a deliberate dismissal skips the wait and folds through the eased morph | `collapse()` from Escape and `onPointerDownOutside` untouched | browser `escape`, `outside` and the Escape after `kbreturn`, with the fold's in-between frames |
| a hover-opened dock the pointer leaves after a persistent seat's press folds at once | untouched (11.1.0's published rule) | unit `persistent-face` |
| a glass Popover that closes by mouse with the pointer off the dock leaves it open until the next leave or outside press | untouched: the focus reka returns to the trigger (no ring) clears the wait in `onFocusIn`, as on the base | browser `panel`, open 9 s after Done on both trees |

## DOCK_COLLAPSE_DELAY_MS

It stays: exported from `src/components/dock/constants.ts`, value 6000, read by `useDockState`. It times the idle window: a dock mounted open, from mount; a press dock, and a dock no pointer or focus has reached, after the last hold lets go. It is also the linger's ceiling. No package entry exports it, before or after this patch. The `/dock` barrel does not re-export `constants.ts`, and none of the 70 `package.json` entries reaches it; Home Assistant's `dock_fold.ts` notes the same. So it is not on the public surface. `dockLinger`, beside it, is likewise on no entry. No public name is added.

## Readings

### Units (vitest, happy-dom, fake timers)

- **The rule** (`GlassDock.linger.test.ts`, 17 cases): all pass on the cure (`readings/r2-unit-linger-cure.log`).
  - On the base, 15 fail and 2 pass (`r2-unit-linger-base.log`). The 2 that pass are kept rules, equal on both trees: a minute inside folds at 6 s, and a dock nobody reached folds a grace and six seconds after its release. The 15 fail because the base folds later, has no `dockLinger`, or folds under keyboard focus. The N2 case fails at its first step, since its earlier opening needs a 400 ms linger.
  - On round 1's cure (`76f9cfa8…`, applied over the same base), 5 fail and 12 pass (`r2-unit-linger-r1cure.log`): the two B1 cases, the shadow case, N1 and N2.
  - Each guard on `focusRests()` bites when its line is taken out. Without the `:focus-visible` test, the press-focus case fails (`r2-unit-linger-nogate.log`, 1 of 17). Without the shadow walk, the shadow case fails (`r2-unit-linger-noshadowwalk.log`, 1 of 17).
- **The dock folder and its neighbours** (the 36 dock files and the 18 other files that mount a dock or import its modules, `tools/r2/neighbours.txt`):
  - cure: 54 files, 504 passed, 2 expected fails, 1 skipped (`r2-unit-dock-r2.log`);
  - base: 54 files, 489 passed, the same 2 and 1 (`r2-unit-dock-r2b0.log`).
  The difference is the deleted idle-window file (2 cases) and the new file (17). On the full rc.5 stack: 57 files, 542 passed (`LANDING.md`, "The stack").
- **Types**: `vue-tsc -p tsconfig.src.json` clean on the cure (`r2-tsc-src-cure.log`). `-p tsconfig.test.json` reports the same two errors as on the base, both `@mkbabb/glass-ui/fourier-math` unresolved in `FourierField.smoke.test.ts` (a package path that needs a built `dist/`); none is in a dock file (`r2-tsc-test-cure.log`).

### Browser (headless Chromium and Playwright WebKit, through `guarded`; WebKit with `--exclusive webkit`)

The witness page is the round-1 critic's, built by Vite from each tree's own `src` (`tools/r2/build.sh`, `tools/r2/slim/`). It holds one `GlassDock` on its defaults (`collapse="closed"`, opening on a 60 ms hover) between two plain buttons. The dock has four `DockControl`s and a fifth seat: a click Popover with `keep-dock-open` whose panel holds a Done and a Back button.

The probe (`tools/r2/probe.mjs`, run by `tools/r2/engine.sh`) launches one browser per run and opens one context per cell, each closed in a `finally`. It serves the build through `page.route`, with no server. Each time is the page's own `performance.now()`, from the event to the class change that starts the fold. The event is the dock's `mouseleave`, a `focusout` leaving it, the Escape `keydown`, the outside `pointerdown`, or the panel's Back or Done. In brackets: the frames in the fold's first 1.2 s whose width lies strictly between the open and folded widths. "ring": whether the focused element matched `:focus-visible`.

Cells:
- **sweep**: leave as soon as the hover has opened the dock.
- **d4800**, **d60000**: rest 4.8 s or 60 s inside, then leave.
- **rest**: rest 8 s inside.
- **focus**: Tab onto the folded face (it opens), 3 s, Shift+Tab out.
- **escape**: Tab in, 1 s, Escape.
- **outside**: hover open, 1 s, leave, and press the page about 100 ms later (inside the 400 ms floor).
- **kbreturn** (B1): Tab in, arrow to Share, Enter opens the panel, focus moves to its Back button, 3 s, Enter on Back. Back closes the panel and puts focus on Share in the same task, before the Popover's hold lets go, which is atlas's `closePanel` order. If the dock is still open 9 s later, Escape.
- **clickleave**: hover open, 300 ms, a mouse click on Bold (both engines focus it, with no ring), leave.
- **panel**: hover open, click Share, move onto the panel, 6 s, click Done.

The WebKit matrix read the cure's page built before the shadow walk was added; that line never runs on this page, which has no shadow root. Chromium, the WebKit minute cell and the WebKit focus cells below read the final build. JSON and logs: `readings/r2/`.

#### chromium 149.0.7827.55

| cell | tree | light, full | light, reduce | dark, full | dark, reduce |
| --- | --- | --- | --- | --- | --- |
| sweep | base | 6,007 ms (30 f) | 6,025 ms (0 f) | 6,010 ms (30 f) | 6,015 ms (0 f) |
| sweep | cure | 413 ms (30 f) | 412 ms (0 f) | 414 ms (30 f) | 412 ms (0 f) |
| d4800 | base | 6,009 ms (30 f) | 6,028 ms (0 f) | 6,010 ms (30 f) | 6,014 ms (0 f) |
| d4800 | cure | 2,431 ms (30 f) | 2,444 ms (0 f) | 2,428 ms (30 f) | 2,430 ms (0 f) |
| d60000 | base | 6,008 ms (30 f) | – | – | – |
| d60000 | cure | 6,012 ms (30 f) | – | – | – |
| rest | base | open at 8 s | open at 8 s | open at 8 s | open at 8 s |
| rest | cure | open at 8 s | open at 8 s | open at 8 s | open at 8 s |
| focus | base | 6,010 ms | 6,030 ms | 6,017 ms | 6,013 ms |
| focus | cure | 1,540 ms | 1,535 ms | 1,527 ms | 1,529 ms |
| escape | base | 8 ms (30 f) | 20 ms (0 f) | 11 ms (30 f) | 12 ms (0 f) |
| escape | cure | 11 ms (30 f) | 12 ms (0 f) | 9 ms (30 f) | 13 ms (0 f) |
| outside | base | 6 ms (30 f) | 24 ms (0 f) | 12 ms (30 f) | 11 ms (0 f) |
| outside | cure | 9 ms (30 f) | 12 ms (0 f) | 10 ms (30 f) | 13 ms (0 f) |
| kbreturn | base | 6,815 ms, ring | 6,833 ms, ring | 6,813 ms, ring | 6,816 ms, ring |
| kbreturn | cure | open at 9 s; Escape 10 ms | open at 9 s; Escape 15 ms | open at 9 s; Escape 8 ms | open at 9 s; Escape 9 ms |
| clickleave | base | 6,008 ms, no ring | 6,028 ms, no ring | 6,013 ms, no ring | 6,016 ms, no ring |
| clickleave | cure | 415 ms, no ring | 416 ms, no ring | 410 ms, no ring | 407 ms, no ring |
| panel | base | open at 9 s | open at 9 s | – | – |
| panel | cure | open at 9 s | open at 9 s | – | – |

#### webkit 26.5

| cell | tree | light, full | light, reduce | dark, full | dark, reduce |
| --- | --- | --- | --- | --- | --- |
| sweep | base | 6,018 ms (14 f) | 6,036 ms (0 f) | 6,015 ms (14 f) | 6,030 ms (0 f) |
| sweep | cure | 416 ms (14 f) | 452 ms (0 f) | 417 ms (14 f) | 434 ms (0 f) |
| d4800 | base | 6,018 ms (14 f) | 6,065 ms (0 f) | 6,013 ms (14 f) | 6,031 ms (0 f) |
| d4800 | cure | 2,420 ms (14 f) | 2,461 ms (0 f) | 2,423 ms (14 f) | 2,443 ms (0 f) |
| rest | base | open at 8 s | open at 8 s | open at 8 s | open at 8 s |
| rest | cure | open at 8 s | open at 8 s | open at 8 s | open at 8 s |
| focus | base | 6,013 ms | 6,059 ms | 6,024 ms | 6,027 ms |
| focus | cure | 1,526 ms | 1,557 ms | 1,525 ms | 1,566 ms |
| escape | base | 13 ms (15 f) | 39 ms (0 f) | 11 ms (15 f) | 33 ms (0 f) |
| escape | cure | 16 ms (15 f) | 44 ms (0 f) | 17 ms (15 f) | 33 ms (0 f) |
| outside | base | 7 ms (15 f) | 45 ms (0 f) | 12 ms (16 f) | 32 ms (0 f) |
| outside | cure | 16 ms (15 f) | 56 ms (0 f) | 18 ms (15 f) | 49 ms (0 f) |
| kbreturn | base | 6,824 ms, ring | 6,855 ms, ring | 6,820 ms, ring | 6,837 ms, ring |
| kbreturn | cure | open at 9 s; Escape 16 ms | open at 9 s; Escape 49 ms | open at 9 s; Escape 19 ms | open at 9 s; Escape 61 ms |
| clickleave | base | 6,016 ms, no ring | 6,046 ms, no ring | 6,015 ms, no ring | 6,033 ms, no ring |
| clickleave | cure | 419 ms, no ring | 456 ms, no ring | 417 ms, no ring | 446 ms, no ring |
| panel | base | open at 9 s | open at 9 s | – | – |
| panel | cure | open at 9 s | open at 9 s | – | – |

#### webkit 26.5, the final build (cure only)

| cell | tree | light, full | light, reduce | dark, full | dark, reduce |
| --- | --- | --- | --- | --- | --- |
| sweep | cure | 415 ms (15 f) | 420 ms (0 f) | 411 ms (15 f) | 420 ms (0 f) |
| d60000 | cure | 6,015 ms (14 f) | – | – | – |
| focus | cure | 1,522 ms | 1,533 ms | 1,517 ms | 1,533 ms |
| kbreturn | cure | open at 9 s; Escape 11 ms | open at 9 s; Escape 23 ms | open at 9 s; Escape 12 ms | open at 9 s; Escape 23 ms |
| clickleave | cure | 413 ms, no ring | 423 ms, no ring | 412 ms, no ring | 424 ms, no ring |

- **Red on the base, green on the cure**, in both engines, light and dark, with and without Reduce Motion:
  - A sweep folds about 410 to 455 ms after the leave (base about 6,010 to 6,040).
  - After 4.8 s inside, the dock waits about 2,420 to 2,465 ms (base 6,010 to 6,065).
  - After 3 s of focus, about 1,525 to 1,565 ms (base 6,010 to 6,060).
  - `kbreturn` (B1): the base folds at 6,813 to 6,855 ms with focus on the panel's control, showing a ring. The cure is open 9 s after Back, and Escape then folds it in 8 to 61 ms.
  - `clickleave`: the base waits 6,008 to 6,046 ms. The cure folds at 407 to 456 ms with focus still on the pressed button, so a press's focus holds nothing.
- **Kept, the same on both trees:**
  - A pointer resting 8 s holds the dock open.
  - Escape folds it in 8 to 44 ms and a press outside in 6 to 56 ms.
  - A minute inside waits six seconds: Chromium 6,012 ms on the cure and 6,008 on the base, and WebKit 6,015 on the cure. WebKit's base minute was not read this round; round 1 read 6,014 on its base.
  - `panel`, a glass Popover closed by mouse with the pointer off the dock, is open 9 s after Done on both.
- **The fold is the eased morph** wherever motion is allowed: 30 in-between frames in Chromium and 14 to 16 in WebKit for a sweep, a long dwell, Escape or a press outside, the same on both trees. Under Reduce Motion the wait is the same within about 40 ms, and the fold lands in one frame on both trees (0 in-between frames). That one-frame fold is 11.2.0's reduced fold, which GM-12's 140 ms fade replaces; this patch does not touch it.
- Each reading is the wait plus 7 to 66 ms of timer and frame; WebKit's headless frames come later under Reduce Motion.

## Not run

- **Safari, an iPhone, an iPad, Firefox.** No device. Every engine reading is Playwright's headless Chromium or WebKit, and Playwright's WebKit is not Safari. Safari does not focus a button on a mouse press, so there `clickleave` has no focus to test; the ring test matters for Chromium, Firefox and Playwright's WebKit.
- **Touch in a browser.** The touch paths are read in source and in the unit cells (`touch-gate`, `press-keepalive`, and the N2 case's touch press), not in an engine. Those paths are a press re-arming a wait at its default, and a tap's compatibility `mouseenter` setting the pointer inside until a later `mouseleave`.
- **A shadow-rooted dock in an engine.** The walk is read in a unit with `:focus-visible` stood in by hand, because happy-dom matches it only against the document's active element. glass's existing shadow-root browser witness lives under `docs/`, outside the archive.
- **The consumers' own pages.** The witness page is one hover dock between two buttons, with a click Popover seat (`tools/r2/slim/mounts/witness.vue`), built from each tree's own source. Atlas's plate dock and the others are read from their source only (`SITES.md`).
- **The full unit suite.** Run: the dock folder (36 files) and the 18 other files that mount a dock or import its modules (`tools/r2/neighbours.txt`). Left out: the 19th such file, `tests/design/drive-tokens.test.ts`, which reads `docs/`, and the rest of `tests/`, which the cure's files do not reach.
- **The release specs under `tests-visual/`.** Not run. Two read the dock's idle window: `release-10-1-5.spec.ts`'s `m3 O-176` (a dock mounted open folds within 8 s, unchanged) and its `m3 O-159` source check, which needs the README to name `(6000 ms)`. The README still does.
- **The bundle ratchet.** Not measured (`LANDING.md`).
- **GM-12 under the browser cells.** The cells ran without GM-12, which lands before this row. GM-12 changes no fold timing (none of its files is `useDockState.ts`), so the times carry. On the stack the reduced fold would be GM-12's 140 ms fade, which these cells do not read.
