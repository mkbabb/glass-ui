# The dock's dwell fold: root (BUILD round 7)

Seat: claude-opus-5-5, BUILD round 7 of the dwell-fold row, the last round for 11.2.0, 2026-12-06 from 03:28 by this Mac's clock. Base: release/11.2.0 at `24cb192d1`, tagged `v11.2.0-rc.5`, read again at 03:57 and 04:12 (`LANDING.md`, "The base"). Every branch was read only. The patch and these records are the only files written outside the round's trees, tools and readings, with one line in `~/.dev-logs/disk-reclaim/DELETED.tsv` for a working copy of the patch this seat removed. The orchestrator ruled (03:28): cure the keyboard hold as one rule, state it in one sentence, build to it and read it as a whole; B10 and B11 at their roots; N18, N19 and N21. Every cure of rounds 1 to 6 is kept, and `critique.md` holds the critics' six rounds.

## The keyboard's hold, in one sentence

**Focus holds an open dock only where the keyboard put it since the dock last folded: where focus moved while the last press was a key (other than a modifier alone or a shortcut), or in a field a key typed into; a pointer's press takes that back, and neither the dock's own hand-off of focus as it folds nor the window giving focus back after an app or tab switch puts it anywhere.**

How the code reads it, all in `useDockState.ts` but for the hand-off's one call in `GlassDock.vue`:
- **`keyFocus`**, a module-level record beside `keyed` (the last press was a key, as round 4 built it and round 5 filtered it). A `focusin` sets it to the element focus moved to if `keyed`, and to nothing if not. A `beforeinput` while `keyed` sets it to the field it edits. A pointer's `pointerdown` clears it with `keyed`, and so does the teardown when the last dock unmounts.
- **Two focus moves set nothing.** The fold's hand-off goes through `handFocus(el)`, which marks its own `focus()` call; the `focusin` it raises leaves `keyFocus` empty. The window's own `blur` keeps the element that had focus (`returnTo`); the `focusin` that gives focus back to that same element leaves `keyFocus` as it was.
- **A fold ends it.** When the dock folds (`syncDerived`, open to folded), a `keyFocus` in the dock or its portals is cleared.
- **`focusRests()`** reads the focused element, through open shadow roots, and holds only if it is `keyFocus` and stands in the dock or a portal of its own. Every reader of keyboard focus goes through it: the timer's restart, `onFocusIn`'s cancel (B3), and the dwell tally.
- **`onFocusIn`** returns at once for the hand-off's focus, so the root's `focusin` no longer opens a dock that has just folded.

Read as a whole, every path the six critiques named or the brief lists falls to one clause of the sentence (cell names in brackets; `menupick` and `selpass` are earlier rounds' cells, not run again):

| path | clause | the dock |
| --- | --- | --- |
| Tab into the dock, an arrow along it, Enter opening a popover that takes focus, Enter or Escape closing a menu or popover that hands focus back to its button (`kbreturn`, atlas's panels, the rail's lists) | focus moved while the last press was a key | holds while focus stays (B1, B2) |
| a click into a field, then typing (`field`) | a field a key typed into | holds |
| a click on a control, then Space, Enter, Page Down, a letter (`k1-*`, `k2-*`, `scrollkey`) | a key over focus already standing moves nothing | folds by the wait (B10) |
| a click, then a modifier alone or a shortcut (`modkey`, `cmdkey`) | not a key press | folds by the wait (B7) |
| a click, then a key that moves focus (an arrow along the dock; Tab onto the field) | focus moved while the last press was a key | holds, as the brief's exception says |
| the focus a menu, select or popover hands back after a mouse pick or close (`menupick`, `selpass`, `infodone`, `ratepick`) | moved while the last press was a pointer's | folds by the wait (B3, B5) |
| a fold from inside, by the wait or by Escape, hands focus to the summary or the first persistent seat (`escpers`, `keypers`, `escsum`, `k*-Escape`) | the hand-off puts focus nowhere, and the fold cleared what was there | stays folded; the next hover folds by the wait (B11) |
| a key pressed with focus parked on the persistent seat after such a fold (`keypers`) | a key over focus already standing moves nothing | folds by the wait |
| a mouse click on the persistent seat, then a key (`persseat`) | moved by a pointer; the key moves nothing | folds by the wait |
| Tab onto the persistent seat (`tabpers`, atlas's crest and rail lists) | focus moved while the last press was a key | holds while focus stays there, until the dock next folds |
| a click, a key that moves no focus, an app or tab switch and back (`refocus`) | the window giving focus back puts it nowhere | folds by the wait |
| a pointer press anywhere while the keyboard's focus stands in the dock | a pointer's press takes it back | folds by the wait once the pointer has gone |
| a programmatic `collapse()`, or any other fold, with the keyboard's focus on a persistent seat | the dock folded since | the next hover folds by the wait |

What the sentence leaves as it reads, named so it is not taken for a path the rule missed:
- It reads the last press, not the cause of a move. Focus that code moves while the last press was a key counts as the keyboard's: a menu's return after Escape, a face swap's focus transfer after Enter, and also such a move after a key long past, until the next press, the next fold or focus leaving. No glass path moves focus on a timer into a dock; a site that does so after a key would hold its dock that way.
- A field counts from the first edit a key makes in it. A paste by Cmd+V into a field a click focused is a shortcut, so that field holds the dock only once a key types in it.
- `keyFocus` can name an element that has since left the page (a seat a face swap removed). `focusRests()` compares it with the focused element, so it holds nothing; the next focus move, press or teardown clears it.
- B7's filter stays (a modifier alone, or a key held with Meta, Control or Alt, does not make the last press a key). Under the rule a key that moves no focus already places nothing, so the five modifier and shortcut cases now pass without the filter (`mut-nokeyfilter.log`); it still keeps an app switch's own keys (Cmd+Tab, Alt+Tab) from making the last press a key, beside the window-return clause.

## Round 7: the critic's items, and how each is met

**B10. A key pressed after a mouse use made the mouse's focus the keyboard's, and the dock never folded.**
- **Cause.** `focusRests()` read `keyed` and the focused element, wherever that focus came from. A click put focus on a control, and any later key that is not a modifier or shortcut made `keyed` true, so every lapse started the wait again until the next press.
- **Cure** (the first narrowing of `tools/critic-r6/probe-k6h.diff`, with its window edge closed and its field clause read from the edit): `keyFocus`, above. `focusRests()` reads `at === keyFocus` in place of `keyed`. A field counts from a `beforeinput` while `keyed`, so a text field, a text area or a content-editable region being typed into holds the dock, and a checkbox, a range or a button input, which raise no `beforeinput`, does not. The window edge: the window's `blur` keeps `returnTo`, and a `focusin` to that element leaves `keyFocus` alone and clears `returnTo`.
- **Units.** Five key cases (Page Down, Space, Enter, an arrow the row does not rove on (ArrowDown) and a letter, each pressed over the focus a press left, each folding 400 ms after the leave), a key that moves focus (holds), a typed field (holds), a press ending the keyboard's hold, and the window's return both ways (a mouse's focus stays the mouse's; the keyboard's stays the keyboard's). The critic's `k6-park.test.ts` case 3 passes.
- **Read** in both engines, light and dark (below): `scrollkey`, `refocus` (the app switch played by script, see "Not run"), and the key sweep on both docks.

**B11. The fold's hand-off to the persistent seat opened the dock again, and after a key the cure held it.**
- **Cause.** `GlassDock`'s fold watcher hands focus to the summary, or to the first persistent seat when there is no `#collapsed` face. Its guard, `summaryFocusFromCollapse`, was read only by the summary's own `focusin` handler; the root's `@focusin="onFocusIn"` opened the folded dock on the persistent seat's focus, 10 to 18 ms after the fold, on the base and on every cure. After an Escape, or any key, round 6's `focusRests()` then held it.
- **Cure, at that root.** `handFocus(el)` in `useDockState.ts` marks the hand-off's own `focus()`. `onFocusIn` returns while it runs, so the root's `focusin` opens nothing; the `focusin` record leaves `keyFocus` empty, so the hand-off is never the keyboard's; the summary's guard reads the same mark (`handingFocus()`), and `summaryFocusFromCollapse` is gone. The fold clears the keyboard's focus it leaves on a seat, so a Tab onto the persistent seat keeps its hold until the dock folds and not after. Focus the keyboard places on a persistent seat keeps its hold, so atlas's rail lists keep theirs; the whole-region narrowing (`.dock-persistent` left out of `focusRests()`) is not taken.
- **Units.** The fold's hand-off leaves the dock folded with focus on Home; Escape hands focus to Home and the dock stays folded, then folds 500 ms after a 1 s hover; a key with focus parked on Home places nothing; a Tab onto Home holds the dock until a `collapse()`, and not after. The critic's cases 1 and 2 pass.
- **Read**: `escpers`, `keypers`, `persseat`, `tabpers`, `escsum`, `persface`, and `k2-Escape` (no reopen in any column; the base reopens in every column).
- `persface` in round 6's record said the second hover "opens the dock again"; the hand-off had already opened it. On the cure the hand-off opens nothing, and the second hover opens it.

**N18. An inline `Command` in a dock.** `CommandList` writes the dock's owner stamp with no reveal role, and an inline `Command` shows its list for as long as it is mounted, so `portalOpen()` finds it at every lapse and a dock holding one never folds by the wait. No site mounts one in a dock (read on each site's live line: daraksha's sits in a `CommandDialog`, fourier's paper search in a `Dialog`, and keyframes, value.js and atlas mount none). The README's paragraph says so in one sentence. No code is changed for it.

**N19. value.js's hover previews.** Each action seat in value.js's dock (`demo/shell/dock/ActionButton.vue`, origin/master `b447e4304`) is a glass Popover with `trigger="hover"` (open delay 300 ms, close delay 0) whose `@update:open` takes value.js's own `keepOpen()` when the preview opens and `release()` when it closes; a click on the seat runs the action and closes the preview. reka's `HoverCardTrigger` opens on any focus and closes on blur or on the pointer leaving the trigger. With the pointer, then, the preview closes on the leave from its seat, and value.js's hold goes with it: nothing holds the dock past the next leave, and B9's treatment is not needed. One path does hold: a focus handed back to a seat with the pointer elsewhere (a dialog an action opens, closing) opens the preview, and value.js's hold keeps the dock open until that focus leaves. That is the same on rc.5 and on the cure: the hold is value.js's, not `portalOpen()`'s, and the cure adds nothing to it. fourier's `EquationTools` hover Popover carries `keep-dock-open`, the same shape. The hover preview stays counted by `portalOpen()` (the critic's other choice, leaving out its `role="group"` arm, is not taken): unlike a hint, a pointer moves onto a preview to read it, and leaving it out would let a dock without such a hold of its own fold while the pointer reads the preview.

**N20. B9's wider root has a booking.** The hint that opens on a returned focus is INBOUND O-350 row 9, placed in 11.1.1 as "a tooltip opens on a pointer move or keyboard focus only", and still open on rc.5. It is that row's, not this one's.

**N21. Trees.** No tree was made this round. The cure is read in round 6's `trees/r6` (its round-6 cure is its last commit; round 7 is the working tree over it, and round 6's page build is kept beside it as `slim-dist-r6`), the base in `trees/r6b0` with round 6's build of the same page, and the stack in `trees/r6stk` with its scratch `trees/.r6stk-landed`. What remains is listed under "Trees".

## Rounds 1 to 6, kept

- **The numbers** (round 1, ruled so): half the dwell, at least 400 ms, at most 6,000 ms. Below.
- **B1 and B2** (round 1): the keyboard's focus resting in the dock, or in a menu or popover of its own, holds it, and the wait starts when it leaves. Atlas's panel closed from the keyboard (`kbreturn`) holds.
- **B3** (round 2): only the pointer on the dock, or the keyboard's focus, cancels a running wait in `onFocusIn`.
- **B4** (round 3): atlas's rail waits twice until atlas drops its own linger (`railsim`, round 3). The atlas note says so.
- **B5** (round 4): keyboard focus is read from the keys, not from `:focus-visible`, so the ringed focus a Select hands back after a mouse pick holds nothing. Round 7 reads it from where the keys put focus.
- **B6** (round 4), narrowed by B9: at the timer, an open menu, select or popover of the dock's own starts the wait again (`portalOpen()`).
- **B7** (round 5): a bare modifier, or a key held with Meta, Control or Alt, does not make the last press a key. Kept (above).
- **B8** (round 5): the leave onto a portal of the dock's own starts the wait.
- **B9** (round 6): `portalOpen()` leaves hints out (`:not([data-reveal=tooltip])`).
- **N5, N6, N13 to N17** as round 6 left them: the shadow-rooted control case, the portal-to-page fold delay, the overlay a mounted-open dock's window finds open, the teardown that forgets `keyed` (and now `keyFocus` and `returnTo`), the CHANGELOG line's length, the public doc comments that give the numbers, and the Ctrl+S and Alt+S cases.
- **M-26's wording.** The patch changes M-26's `onPressStart` comment and capsule case title from "the idle window" to "the linger".

## Cause

11.2.0 folds every dock on one fixed wait. `scheduleCollapse` sets one timer of `collapseDelay`, which defaults to `DOCK_COLLAPSE_DELAY_MS` = 6000 (`constants.ts:61`). It does so on every path that ends a reader's use of a dock:
- the pointer leaving (`onMouseLeave`);
- focus leaving (`onFocusOut`);
- the last hold letting go (`release`), which first waits a grace of `min(collapseDelay, 800)` and then the whole window again: 6.8 s.

Nothing in it reads what the reader did. A pointer that brushes a dock on its way across the page and a reader who worked in it for a minute both get six seconds. That is the six seconds atlas saw under its figure dock on rc.3, and rc.4 and rc.5 keep it. Atlas's own glass line folded by dwell (`bd82a5425`: `dockLinger(dwell)`, clamp(0.5 × dwell, 400 ms, 2.4 s)). The owner's ask (O-275, 11-12) is a wait that persists a bit and grows with dwell. The same timer read only the pointer when it lapsed, so it folded a dock under keyboard focus (round 1's B1). Any focus coming into the dock cleared it (B3). A leave onto a portal of the dock's own set no timer at all (B8). And a dock whose folded face is its persistent seat opened again as soon as it folded from inside, because the fold's own focus hand-off reached the root's `focusin` (B11).

## The numbers, and why

Taken: **half the dwell, at least 400 ms, at most 6,000 ms** (`DOCK_COLLAPSE_DELAY_MS`), and ruled so in round 1. The ratio and the floor are atlas's (O-275). The ceiling comes from O-306, in place of atlas's 2.4 s:
- daraksha's dock folded 3.63 s after the pointer left, and the owner wrote that the dwell time to auto collapse after leaving hover "should be increased". daraksha settled on 6.0 s, and 11.0.2 shipped 6 s on that word.
- Atlas's 2.4 s would fold that same dock 2.4 s after a reader who worked in it leaves, shorter than the 3.6 s the owner called too short. With 6 s at the top, a reader who has been in the dock 7.2 s or more gets more than 3.6 s, and from 12 s the six seconds daraksha chose.
- Below 4.8 s of dwell this rule and atlas's line agree. Above it, atlas's line holds at 2.4 s and this one rises to 6 s at 12 s.

The brief's "a minute inside lingers 2.4 s" therefore reads 6 s here, the same as the base, so that cell is not a red-green witness. The red-green cell for the long end is 4.8 s inside: 2.4 s on the cure, 6 s on the base.

**What dwell counts.** The time the pointer or the keyboard's focus has been inside the dock since it last opened, summed across returns, as atlas's line counts it. A hold (`keepOpen`) with neither inside is not dwell, and neither is the pointer on a portal of the dock's own, nor an open portal that holds the dock at the timer. A dock that no pointer or focus has reached since it opened has no dwell, and keeps the idle window.

## The cure

At the one place every fold's wait is set, `useDockState.ts`, with one call in `GlassDock.vue`, `constants.ts`, the README paragraph, two doc comments and a header line in `useDockShellProps.ts`, and the tests (`LANDING.md`, "Files").

- **`constants.ts`**: `dockLinger(dwellMs) = min(DOCK_COLLAPSE_DELAY_MS, max(400, dwellMs / 2))`. `DOCK_COLLAPSE_DELAY_MS` keeps its name, export and value. Its comment says it now times the idle window and caps the linger.
- **The keyboard's focus** (module level, beside the pointer record): `keyed`, `keyFocus`, the hand-off's mark and `returnTo`, as above, and `handFocus` for `GlassDock`'s hand-off.
- **The dwell** (`useDockState.ts`, "THE DWELL"): `pointerInside`, written by the mouse's enter and leave; `focusRests()`; and one tally at each edge: the enter, the leave, focus coming in, focus leaving the dock and its portals, and an opening. The dwell is `null` until either reaches the dock, and starts from nothing at each opening.
- **`linger()`** returns `dockLinger(dwell)`, or `null` where the idle window holds: a press dock, a set `collapseDelay`, or a dock with no dwell.
- **`scheduleCollapse(ms = linger() ?? idleWindow)`**: when the timer fires, a resting pointer folds nothing, and the leave starts the wait again, as before. The keyboard's focus resting, or an open menu, select or popover of the dock's own (`portalOpen()`, which leaves hints out), starts the wait again.
- **`onFocusIn`** ignores the hand-off, and cancels a running wait only for the pointer on the dock or the keyboard's focus (B3).
- **`release()`**: when the last hold lets go on an open hover dock that has a dwell, its linger starts then (atlas's rule; never a same-frame fold). A dock on the idle window keeps 11.2.0's short grace and then the window.
- **`collapseDelay`** loses its default. When set, it is a fixed wait on every path, as before.

**What 11.2.0 keeps, and where.**

| rule | how the cure keeps it | read |
| --- | --- | --- |
| a pointer resting on the dock holds it open | `pointerRests()` at the timer, untouched | browser `rest`; units "a linger that lapses under a resting pointer" |
| a folded dock stays folded under a pointer on its persistent end | the hover path (`followHover`, `onPersistentPart`) untouched | units `persistent-hover`, `persistent-face` |
| `hoverIntent` | untouched | units `hover-intent`, `intent-move`, `figure-props` |
| a dock mounted open arms its window at mount | `scheduleCollapse(idleWindow)` at mount | unit "a dock mounted open folds six seconds after mount" |
| a press-opened dock keeps the window it has | a press dock gets `null` from `linger()` and `false` from `focusRests()`, and `onFocusIn` returns before the new lines for it. One change: a press dock mounted open whose own menu, select or popover is open when its window lapses starts the window again | units `press-posture`, `press-keepalive`, `rest-holds` |
| a deliberate dismissal skips the wait and folds through the eased morph | `collapse()` from Escape and `onPointerDownOutside` untouched; on a dock whose folded face is its persistent seat the fold now stays (B11), where 11.2.0 opened it again 10 to 18 ms later | browser `escape`, `outside`, `k1-Escape`, `k2-Escape`, `escpers`, with the fold's in-between frames |
| a hover-opened dock the pointer leaves after a persistent seat's press folds at once | untouched (11.1.0's rule), except that a leave onto a portal of its own now starts the wait; a capsule seat's press is M-26's exception and takes the linger | units `persistent-face`, `capsule` |
| an overlay of its own holds the dock while open | new with B6, B8 and B9: an open menu, select, popover or command list stamped with the dock's id starts the wait again at the timer. A hint does not | browser `menunohold`, `infodone`, `surfpick`, `ratepick`, `ratepass`, `persface`, `tipexit`, `tipstay`; units |

## DOCK_COLLAPSE_DELAY_MS

It stays: exported from `src/components/dock/constants.ts`, value 6000, read by `useDockState`. It times the idle window: a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached, after the last hold lets go. It is also the linger's ceiling. No package entry exports it, before or after this patch. The `/dock` barrel does not re-export `constants.ts`, and none of the 70 `package.json` entries reaches it; Home Assistant's `dock_fold.ts` notes the same. `dockLinger`, beside it, is likewise on no entry, and so are `handFocus` and `handingFocus`, which `useDockState.ts` exports for `GlassDock` alone (the composables barrel names `useDockState` and three types, no more). No public doc comment names them. No public name is added or removed.

## Readings

### Units (vitest, happy-dom, fake timers, two workers; each run through `guarded`)

The rule file (`GlassDock.linger.test.ts`, 43 cases) with the critic's `k6-park.test.ts` (3 cases), copied into each tree (`tools/r7/rule.sh`):

| side | passed | failed | log |
| --- | --- | --- | --- |
| the cure (`trees/r6`, round 7's working tree) | 46 | 0 | `unit-rule-r7.log` (read again after the last comment moved) |
| the base (`trees/r6b0`, `24cb192d1`) | 7 | 39 | `unit-rule-r6b0.log`. Passing: a minute inside lingers six seconds, as the base does; the hint past the longest wait; a dock no pointer or focus has reached keeps the idle window on its release; a pointer's press ends the keyboard's hold; and the critic's three park cases, which fold on the base's six seconds |
| round 6's cure (its source put back in `trees/r6`, then round 7's again) | 33 | 13 | `unit-rule-r6cure.log`. The 13: the five keys over a press's focus, the window's return, the hand-off, Escape on the persistent seat, a key parked there, the keyboard's focus on it until a fold, and the critic's three |

Mutations of the cure, each run on the rule file and the park cases (1: Escape parks focus on the persistent seat; 2: a fold parks it there and a key follows; 3: a scroll key after a mouse press) and put back from `tools/r7/keep/` (`tools/r7/mutate.py`, `mut-*.log`). Each fails only the cases of its own clause:

| mutation | failed | the cases |
| --- | --- | --- |
| a press leaves `keyFocus` | 1 | a pointer's press ends the keyboard's hold |
| the `focusin` record ignores the hand-off's mark | 2 | Escape on the persistent seat; park 1 |
| `onFocusIn` ignores the hand-off's mark | 2 | Escape on the persistent seat; the hand-off does not open it |
| the window's return is not skipped | 1 | the window giving focus back |
| the window's `blur` keeps nothing | 1 | the same |
| no `beforeinput` record | 1 | a field a key types into |
| the fold leaves `keyFocus` | 1 | the keyboard's focus on the persistent seat until it folds |
| `focusRests()` reads `keyed` (round 6) | 12 | the five keys, the window's return, the hand-off, Escape and a key on the persistent seat, and the three park cases |
| the hand-off calls `focus()` itself | 4 | the hand-off; Escape on the persistent seat; park 1 and 3 |
| the summary's guard drops `handingFocus()` | 0 | `onFocusIn` already returns on the hand-off before the summary's handler can open anything; the guard is kept, so the summary does not depend on the root's order |
| B7's filter dropped (every key sets `keyed`) | 0 | under the rule, a modifier or shortcut moves no focus, so it places nothing either way (above) |

The GlassDock mutations were run before one comment in it moved to a line of its own; the code they change is the same.

The dock folder and the 18 neighbours that mount a dock or import its modules (`tools/r6/units.sh dock`), on the cure, after the last source change: 58 files, 573 passed, 2 expected failures, 1 skipped (`unit-dock-r7.log`). The 58th file is the critic's `k6-park.test.ts`, copied in. Round 6's cure read 57 files and 557 passed; the 16 more are the 13 new rule cases and the 3 park cases. On the base, round 6 read 57 files, 529 passed, with the same files (the base is unchanged).

`vue-tsc` on the cure, after the last change to it: `src` has no errors (`tsc-src-r7.log`); `tests` has two errors, both in `FourierField.smoke.test.ts` (a package self-import), the same two as round 6's reading, and none in a dock file (`tsc-test-r7.log`). The 10.1.5 release spec's `m3 O-159` check, replayed in node on the cure: 11 props named, all 11 in the table, `DOCK_COLLAPSE_DELAY_MS` 6000, and the README names `(6000 ms)` (`m3-O159-replay.log`).

### Browser (headless Chromium and Playwright WebKit, through `guarded`; WebKit with `--exclusive webkit`)

Round 6's page (`tools/r6/slim`): the first dock folds to a `#collapsed` summary, Tools, and opens to Bold, Italic, a field (Find), menus, a select, a popover and hints; the second folds to its persistent seat, Home, and opens to One and Two. Each tree's build of it is served by route (`tools/r7/build.sh`; round 6's build of the cure kept as `slim-dist-r6`), one browser per run, a context per cell, timed by marks in the page (`tools/r7/probe.mjs`, `engine.sh`, `matrix.sh`; `readings/r7/<engine>-<column>.json` and `.log`). Four runs, one at a time, each through `guarded`, none refused or stopped: WebKit light 03:48 to 03:53, Chromium light 03:53 to 04:01, Chromium dark 04:01 to 04:06, WebKit dark 04:06 to 04:15 (it waited for another lane's WebKit run to free the engine's lock).

An entry reads base / round 6's cure / cure where all three ran (the fifteen new cells, in Chromium light and WebKit dark), base / cure in the other two columns, and the cure alone for the twenty-five cells of rounds 1 to 6 (their base and round-6 readings are round 6's, `readings/r6/table.md`, and the critic's, `readings/critic-r6/`). A time runs from the leave (or the key, Escape, the pick, Done) to the class change that starts the fold. For an Escape cell: the fold, `+reopen` if the dock opened again within 500 ms, then the fold after a second hover of 1 s. "open (outside N)": still open 12 s after the leave (15 s for `infodone`, `surfpick`, `ratepick`), and a press outside then folded it in N ms. `f`: in-between width frames in the fold's first 1.2 s; `a`: the most animations running in the dock in any of them (reduced motion fades rather than travels).

| cell | chromium 149.0.7827.55, light, full | chromium 149.0.7827.55, dark, reduce | webkit 26.5, light, full | webkit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| k1-Space | 6,010 ms / open (outside 12) / 410 ms | 6,009 ms / 408 ms | 6,018 ms / 416 ms | 6,013 ms / open (outside 11) / 412 ms |
| k1-Enter | 6,009 ms / open (outside 8) / 410 ms | 6,007 ms / 409 ms | 6,017 ms / 417 ms | 6,013 ms / open (outside 10) / 411 ms |
| k1-PageDown | 6,010 ms / open (outside 7) / 409 ms | 6,009 ms / 408 ms | 6,013 ms / 418 ms | 6,013 ms / open (outside 10) / 412 ms |
| k1-ArrowRight | 6,009 ms / open (outside 8) / open (outside 7) | 6,009 ms / open (outside 6) | 6,015 ms / open (outside 16) | 6,012 ms / open (outside 12) / open (outside 10) |
| k1-k | 6,016 ms / open (outside 8) / 410 ms | 6,009 ms / 408 ms | 6,015 ms / 418 ms | 6,012 ms / open (outside 11) / 411 ms |
| k1-Tab | 6,009 ms / open (outside 7) / open (outside 7) | 6,008 ms / open (outside 6) | 6,025 ms / open (outside 24) | 6,011 ms / open (outside 10) / open (outside 10) |
| k1-Escape | 9 ms; 6,009 ms / 8 ms; 514 ms / 7 ms; 512 ms | 6 ms; 6,009 ms / 6 ms; 518 ms | 13 ms; 6,014 ms / 25 ms; 530 ms | 10 ms; 6,011 ms / 10 ms; 524 ms / 9 ms; 518 ms |
| k2-Space | 6,009 ms / open (outside 5) / 408 ms | 6,011 ms / 409 ms | 6,008 ms / 409 ms | 6,010 ms / open (outside 8) / 410 ms |
| k2-Enter | 6,010 ms / open (outside 5) / 408 ms | 6,009 ms / 410 ms | 6,011 ms / 410 ms | 6,010 ms / open (outside 8) / 410 ms |
| k2-PageDown | 6,009 ms / open (outside 6) / 408 ms | 6,009 ms / 410 ms | 6,007 ms / 412 ms | 6,011 ms / open (outside 8) / 408 ms |
| k2-ArrowRight | 6,008 ms / open (outside 6) / open (outside 5) | 6,010 ms / open (outside 7) | 6,008 ms / open (outside 6) | 6,011 ms / open (outside 8) / open (outside 8) |
| k2-k | 6,007 ms / open (outside 5) / 408 ms | 6,010 ms / 409 ms | 6,008 ms / 408 ms | 6,010 ms / open (outside 8) / 408 ms |
| k2-Tab | 6,010 ms / 408 ms / 408 ms | 6,010 ms / 410 ms | 6,009 ms / 407 ms | 6,010 ms / 408 ms / 410 ms |
| k2-Escape | 8 ms +reopen; 6,009 ms / 6 ms +reopen; open (outside 4) / 6 ms; 700 ms | 7 ms +reopen; 6,008 ms / 7 ms; 689 ms | 7 ms +reopen; 6,010 ms / 5 ms; 711 ms | 8 ms +reopen; 6,010 ms / 7 ms +reopen; open (outside 8) / 8 ms; 706 ms |
| refocus | 6,013 ms / open (outside 7) / 410 ms | 6,009 ms / 409 ms | 6,019 ms / 420 ms | 6,013 ms / open (outside 10) / 412 ms |
| sweep | 409 ms (31 f) | 408 ms (0 f, 8 a) | 415 ms (15 f) | 412 ms (0 f, 8 a) |
| d4800 | 2,420 ms (31 f) | 2,421 ms (0 f, 8 a) | 2,422 ms (15 f) | 2,420 ms (0 f, 8 a) |
| rest | open | open | open | open |
| focus | 1,526 ms (31 f) | 1,519 ms (0 f, 8 a) | 1,525 ms (15 f) | 1,522 ms (0 f, 8 a) |
| escape | 7 ms (31 f) | 6 ms (0 f, 8 a) | 13 ms (15 f) | 11 ms (0 f, 8 a) |
| outside | 7 ms (31 f) | 6 ms (0 f, 9 a) | 15 ms (15 f) | 11 ms (0 f, 9 a) |
| kbreturn | open at 9 s, Esc 7 | open at 9 s, Esc 6 | open at 9 s, Esc 15 | open at 9 s, Esc 12 |
| field | open (outside 7) | open (outside 6) | open (outside 15) | open (outside 11) |
| clickleave | 409 ms | 407 ms | 415 ms | 411 ms |
| modkey | 410 ms | 409 ms | 416 ms | 412 ms |
| cmdkey | 410 ms | 407 ms | 423 ms | 410 ms |
| menunohold | 621 ms | 622 ms | 418 ms | 413 ms |
| tipexit | 798 ms | 802 ms | 826 ms | 823 ms |
| infodone | 660 ms | 658 ms | 682 ms | 681 ms |
| surfpick | 652 ms | 650 ms | 661 ms | 663 ms |
| ratepick | 359 ms | 374 ms | 341 ms | 347 ms |
| ratepass | 582 ms | 1,938 ms | 1,989 ms | 1,995 ms |
| persface | 886 ms | 890 ms | 903 ms | 908 ms |
| tipstay | 799 ms | 802 ms | 818 ms | 816 ms |
| scrollkey | 408 ms | 408 ms | 414 ms | 411 ms |
| persseat | 887 ms | 889 ms | 907 ms | 909 ms |
| escpers | 886 ms | 889 ms | 902 ms | 906 ms |
| keypers | 887 ms | 889 ms | 909 ms | 909 ms |
| tabpers | open (outside 5) | open (outside 7) | 906 ms [Tab gave Home no focus] | 911 ms [Tab gave Home no focus] |
| escsum | 514 ms | 515 ms | 522 ms | 520 ms |

How the columns read:
- **The key sweep.** On the base every key cell waits the six seconds; Escape folds at once, and on the second dock the hand-off opens it again. On round 6's cure, every key that left focus in the dock held it open until the press outside, and the second dock's Escape reopened it and held it. On the cure, Space, Enter, Page Down and the letter fold by the linger (about 410 ms after a 1 s hover); an arrow holds on both docks, because the run's roving moved focus (to Italic, to Two); Tab holds the first dock, because it moved focus into Find, and on the second dock, whose run is one tab stop, it took focus out of the dock, which then folds by the linger; Escape folds at once with no reopen, and the next hover folds by its own dwell. That is the brief's expectation cell for cell, and its one exception (a key that moved focus) is the arrows and the first dock's Tab.
- **`refocus`.** The app switch played by script leaves the mouse's focus the mouse's: the cure folds by the linger, round 6's held.
- **The dock2 cells.** `escpers` and `keypers` fold by the dwell of the second hover with no reopen in any column; on the base and on round 6's cure the hand-off opened the dock 10 to 18 ms after each fold (the critic's reading). `persseat` (a mouse click on Home, then Page Down) folds by the dwell of its hover too; in WebKit the click leaves focus on the body (Playwright's WebKit does not focus a link on a click), so there it reads the hover alone. `tabpers` holds in Chromium, where Tab gives Home focus: the keyboard put it there. Playwright's WebKit moves Tab to fields only (from Bold it reached Find, from One the body), so there Home never takes focus and the dock folds by the dwell.
- **`kbreturn` and `field`** hold in every column; Escape and a press outside fold them at once.
- **The sweep, 4.8 s inside, Escape and a press outside** read as in round 6, with the fold's in-between frames in light and its fade in dark.
- **`ratepass`** races the pass against the one wait after the pick, as the round-5 critic read it (588 to 1,999 ms on one tree, `critique.md`). In WebKit (both columns) the dock folds about 345 ms after the pick, before the pass reaches it, and stays folded through the pass; the figure (1,989 and 1,995 ms) counts from the earlier leave onto the select's list, because the probe takes the last leave before the fold (WebKit dark's marks: the leave onto the list at 1,557 ms, the pick at 3,205, the fold at 3,552). Chromium dark reads the same way (the pass found the dock folded, 1,938 ms after the leave onto the list; that run kept no marks). In Chromium light the fold also comes first, the pass opens the dock afresh, and the leave folds it by the pass's dwell (582 ms). Round 6 read 1,418 and 1,421 ms in Chromium, where the dock was still open when the pass reached it. Each outcome is the rule's: a select closed with the pointer off the dock lets the dock fold within one wait.
- `menunohold` folds in about 620 ms in Chromium and 420 ms in WebKit, as on the critic's tree.

## Not run

- **Safari, an iPhone, an iPad, Firefox.** No device. Every engine reading is Playwright's headless Chromium or WebKit, and Playwright's WebKit is not Safari. Safari does not focus a button on a click, so there the key sweep's clicks leave focus where it stood.
- **A real app or tab switch.** A headless page never loses the window's focus, so `refocus` plays the switch by script: the window's `blur`, then a `focusin` to the focused control, as an engine sends them. The units read the same events both ways. That `document.activeElement` still names the control at the window's `blur` is the engines' documented behaviour, read, not run.
- **Touch in a browser.** The touch paths are read in source and in the unit cells. A touch press clears `keyed` and `keyFocus` as a mouse press does.
- **Control and Alt in a browser.** Pinned in the rule file; in a browser only Shift and Meta were pressed.
- **A shadow-rooted dock or a web-component control in an engine** (N5).
- **The consumers' own pages.** Atlas's rail is read through `railsim` (round 3) and through the second dock's shape on this page. The others are read from source (`SITES.md`).
- **The full unit suite.** Run: the dock folder and the 18 other files that mount a dock or import its modules. Left out: `tests/design/drive-tokens.test.ts`, which reads `docs/`, and the rest of `tests/`.
- **The release specs under `tests-visual/`.** Not run. `release-10-1-5.spec.ts`'s `m3 O-159` source check is replayed above; its `m3 O-176` (a dock mounted open folds within 8 s) holds by reading.
- **The bundle ratchet.** Not measured (`LANDING.md`).
- **The hint's open on a returned focus** (N20). Not built.
- **In a browser:** an inline `Command` in a dock (N18) and value.js's hover preview (N19), both read from source; a minute inside, `railsim` and `panellong` (rounds 1 to 3 and their critics read them; the units pin a minute inside); `menupick` and `selpass`.

## Trees

Under `trees/`, each its own git root, `node_modules` a link to the main checkout's. None was deleted this round: rounds 5 and 6 found the permission check refuses `rm -rf` on them, and this round wrote no new tree. Round 7's one refused removal was a file: the rule-file copy `rule.sh` leaves in `trees/r6b0` (an untracked `tests/components/custom/dock/GlassDock.linger.test.ts`). All of them are regenerable, and all are for the owner to delete.

| tree | size | what it holds |
| --- | --- | --- |
| `r6` | 30 MB | the cure side: the base, round 6's cure as its last commit, round 7 in the working tree (4 files), the critic's `k6-park.test.ts` copied in untracked, the page builds `slim-dist` (round 7) and `slim-dist-r6` (round 6) |
| `r6b0` | 29 MB | the base side, with round 6's build of the page and the untracked rule-file copy above |
| `r6stk` | 29 MB | the stack tree, left reset at its base commit |
| `.r6stk-landed` | 548 KB | the stack's scratch patches |
| `r6x` | 29 MB | round 6's mutation tree, unused this round |
| `c2`, `c2b0`, `c2x` | 30 MB each | round 2's trees |
| `k6`, `k6b0`, `k6h`, `k6stk`, `.k6stk-x` | 28 to 29 MB each, `.k6stk-x` 472 KB | the round-6 critic's trees, not this seat's |
