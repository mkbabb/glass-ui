# The dock's dwell fold: root (BUILD round 8)

Seat: claude-opus-5-5, BUILD round 8 of the dwell-fold row, 2026-12-06 from 05:10 by this Mac's clock. By the orchestrator's ruling of 05:03 the fold is not in 11.2.0; it lands in 11.2.1, compared against 11.2.0, and every record here says so. Base: release/11.2.0 at `24cb192d1`, tagged `v11.2.0-rc.5`, with no `v11.2.0` tag yet ("Base", below). Every branch was read only. The patch and these records are the only files written outside the round's trees, tools and readings. The orchestrator's binding items for this round: B12 by the round-7 critic's narrowing (`tools/critic-r7/probe-k7h.diff`), stated as one rule sentence; N22 to N24 in the outward text; N25 bound if it reads clean. Every cure of rounds 1 to 7 is kept, and `critique.md` holds the critics' seven rounds.

## The keyboard's hold, in one sentence

**Focus holds an open dock only where the keyboard put it since the dock last folded: where Tab, an arrow, Home or End moved it, where any other key moved it on from focus the keyboard already had, or in a field a key typed into; a modifier alone or a shortcut is no key, a pointer's press takes that focus back, and neither the dock's own hand-off of focus as it folds nor the window giving focus back after an app or tab switch puts it anywhere.**

How the code reads it, all in `useDockState.ts` but for the hand-off's one call in `GlassDock.vue`:
- **`keyed`**, module level: the last press was a key. A `keydown` sets it, unless it is a bare modifier or a key held with Meta, Control or Alt (round 5's B7). A pointer's `pointerdown` clears it.
- **`nav`**: that key was Tab, an arrow, Home or End (`/^(Tab|Arrow\w+|Home|End)$/`), the keys that move focus.
- **`lastFocus`**: the element the last `focusin` reached.
- **`keyFocus`**: where the keyboard put focus. A `focusin` sets it to the element focus moved to when `keyed` and either `nav`, or `keyFocus` was the element focus left (`keyFocus === lastFocus`, focus moving on from the keyboard's); otherwise to nothing. A `beforeinput` while `keyed` sets it to the field it edits. A pointer's press clears it, and so does the teardown when the last dock unmounts, with `nav` and `lastFocus`.
- **Two focus moves set nothing.** The fold's hand-off goes through `handFocus(el)`, which marks its own `focus()` call; the `focusin` it raises leaves `keyFocus` empty. The window's own `blur` keeps the element that had focus (`returnTo`); the `focusin` that gives focus back to that same element leaves `keyFocus` as it was.
- **A fold ends it.** When the dock folds (`syncDerived`, open to folded), a `keyFocus` in the dock or its portals is cleared.
- **`focusRests()`** reads the focused element, through open shadow roots, and holds only if it is `keyFocus` and stands in the dock or a portal of its own. Every reader of keyboard focus goes through it: the timer's restart, `onFocusIn`'s cancel (B3), and the dwell tally.

Read as a whole, every path the seven critiques named or the brief lists falls to one clause of the sentence (the browser cells in parentheses):

| path | clause | the dock |
| --- | --- | --- |
| Tab into the dock, an arrow along it, Home or End (`k1-ArrowRight`, `k1-Tab`, `tabpers`) | Tab, an arrow, Home or End moved it | holds while focus stays (B1) |
| Enter or Space opening a menu or popover from a seat the keyboard reached; Enter or Escape closing it and handing focus back (`kbreturn`, atlas's panels, the rail's lists from the keys) | moved on from focus the keyboard already had | holds while focus stays (B2) |
| a menu, select or popover a click opened, closed by Escape, with the pointer on the dock or already off it (`menuescin`, `viewsescin`, `rateescin`, `shareescin`, `menuesc`, `viewsesc`, `rateesc`, `shareesc`) | the focus the overlay left was not the keyboard's, and Escape is not a navigation key | folds by the wait (B12) |
| the focus a menu, select or popover hands back after a mouse pick or close (`menupick`, `selpass`, `infodone`, `ratepick`) | moved while the last press was a pointer's | folds by the wait (B3, B5) |
| a click-opened menu walked with an arrow, then Enter or Escape | the arrow moved focus; Enter or Escape moved it on | holds while focus stays |
| a click into a field, then typing (`field`) | a field a key typed into | holds |
| a click on a control, then Space, Enter, Page Down, a letter (`k1-*`, `k2-*`, `scrollkey`) | a key over focus already standing moves nothing | folds by the wait (B10) |
| a click, then a modifier alone or a shortcut (`modkey`, `cmdkey`) | no key | folds by the wait (B7) |
| a fold from inside, by the wait or by Escape, hands focus to the summary or the first persistent seat (`escpers`, `keypers`, `escsum`, `k*-Escape`) | the hand-off puts focus nowhere, and the fold cleared what was there | stays folded; the next hover folds by the wait (B11) |
| a key pressed with focus parked on the persistent seat after such a fold (`keypers`) | a key over focus already standing moves nothing | folds by the wait |
| a mouse click on the persistent seat, then a key (`persseat`) | moved by a pointer; the key moves nothing | folds by the wait |
| Tab onto the persistent seat, then Escape (`esctab`) | Escape on a persistent seat now folds the dock (N25); the fold clears the hold | folds at once, focus stays on the seat; the next hover folds by the wait |
| a click, a key that moves no focus, an app or tab switch and back (`refocus`) | the window giving focus back puts it nowhere | folds by the wait |
| a pointer press anywhere while the keyboard's focus stands in the dock | a pointer's press takes it back | folds by the wait once the pointer has gone |
| a programmatic `collapse()`, or any other fold, with the keyboard's focus on a persistent seat | the dock folded since | the next hover folds by the wait |

What the sentence leaves as it reads, named so it is not taken for a path the rule missed:
- **Focus a script placed with no key behind it** (an autofocus at load) is not the keyboard's, and a key that moves focus on from it, Enter opening a popover, is not either, until Tab, an arrow, Home or End places focus. A reader who opens a menu with the mouse and walks it with the arrows does get the hold, because the arrows place focus.
- **Typeahead.** A letter that moves focus in a menu or list a click opened is not a navigation key, so a mouse-opened menu walked by letters and picked with Enter hands back focus that holds nothing. The same menu walked by an arrow holds.
- **A move by code after a navigation key.** `nav` stands until the next key, so focus code moves after a Tab, with no other key between, counts as the keyboard's until the next press, the next fold or focus leaving. No glass path moves focus on a timer into a dock.
- **A field** counts from the first edit a key makes in it. A paste by Cmd+V into a field a click focused is a shortcut, so that field holds the dock only once a key types in it.
- **`keyFocus` can name an element that has since left the page** (a seat a face swap removed, a menu item). `focusRests()` compares it with the focused element, so it holds nothing; the next focus move, press or teardown clears it.
- **A screen reader that moves focus with no key event** places nothing unless an earlier key left `keyed` set and the move qualifies. That is read from source, not run (the round-7 critic's note).

## Round 7's items, and how each is met

**B12. A menu, select or popover the mouse opened and Escape closed made the focus it handed back the keyboard's, and the dock never folded.**
- **Cause.** Round 7's rule read only the last press: any focus that moved while the last press was a key was the keyboard's. Escape makes the last press a key, and the overlay's close then moves focus to its trigger by code, so the `focusin` record set `keyFocus` to it, and the timer started the wait again at every lapse until the next press. Escape and Enter move focus by code (an overlay's return, a face swap, an autofocus); Tab, the arrows, Home and End move it by navigation.
- **Cure** (the round-7 critic's narrowing, as written in `probe-k7h.diff`): `nav` and `lastFocus` beside `keyFocus`; the `focusin` record sets `keyFocus` only where `keyed && !handing && (nav || keyFocus === lastFocus)`. The teardown clears both. The one change from the probe: `nav` is one regular expression in place of four comparisons. The comment above the record states the rule.
- **Units** (`GlassDock.linger.test.ts`): Escape closing a menu a click opened hands back focus that holds nothing (folds 500 ms after the leave of a 1 s hover); Escape closing a menu the keyboard opened hands back focus that holds (open 10 s on, then the linger of its dwell); an arrow in a menu a click opened makes the focus it hands back the keyboard's. The first fails on round 7's cure and on the base; the other two pass on round 7's cure, so the narrowing takes no keyboard path away. The round-7 critic's case 1 (`k7-adv.test.ts`) passes.
- **Mutations** (below): with every key-moved focus counted again (round 7), or with `nav` true for every key, only the mouse-Escape case and the critic's case 1 fail; with `nav` and no onward clause, only the keyboard-Escape and arrow cases fail; with the onward clause and no `nav`, the nine cases that place focus by Tab or an arrow fail.
- **Read** in both engines (below): the eight Escape cells, `kbreturn`, `field`, `k1-ArrowRight`, `k1-Tab`, `k2-ArrowRight`, `tabpers`, the key sweep on both face types, the hint cells, `ratepass`, `persface`, `modkey` and `cmdkey`.

**N22. SITES' general bullet said a dock used with the mouse folds "whatever keys you press after".** False for an arrow or Tab that moves focus. The bullet now ends: after a click in the dock, Tab, an arrow, Home or End that moves focus to another control holds the dock; Space, Enter, Page Down, a letter or Escape leaves it to fold by the wait. Its list of keys that place focus is the rule sentence's.

**N23. The atlas note compared a click and a scroll key with rc.5, which never held the rail on that path.** It now says what 11.2.1 does once atlas lets its bloom go (glass doesn't hold the rail after a click and Page Down or Space), and that atlas's own bloom holds the rail on that path today, because it counts any key (`Dock.vue`'s `onKeyDown` on atlas's newest line, `o65-maps-atlas` `3c13a9b`).

**N24. The CHANGELOG line said the dock folds within one wait after a menu, select or popover closes.** It now says that the focus a menu, select or popover opened with the mouse hands back on a pick or on Escape leaves the dock to fold by the wait, and that one opened from the keyboard hands focus back to the dock, which holds it until focus leaves.

**N25. Escape did nothing while the keyboard's focus stood on a persistent seat.** Bound: `@keydown="onFullKeydown"` on the leading persistent region and on the trailing one, in both of its branches (the capsule had it from M-26). The handler's layer check now reads the region the key came through (`(event.currentTarget as Element).contains(layer)`) in place of the face and the capsule by name, so an open layer inside a persistent region owns its own Escape, as one inside the face or the capsule does. It reads clean in source across every site's persistent seats:
- atlas: the crest, the rail's lists and the foot sit in the rail's `#persistent` and `#persistent-end` (`Dock.vue` on `o65-maps-atlas`). Atlas's own `onEscape` already releases its bloom on an Escape with focus anywhere in the rail and no list open, and a list's own Escape comes from its portalled content, which never bubbles through the region, so glass folding the rail there is what atlas's code already asks for.
- keyframes' Play (`TransportDock.vue`'s `#persistent`) handles Enter and Space only; fourier's pane seat and the stage dock's trailing seat; daraksha's controls seat slots, the motion page's trailing seat and the phrase tray's Close (a press dock, which Escape already folds from its face); Home Assistant's faces seat (`shell_dock.ts`'s `#persistent-end`); gaggle's feed dot and theme toggle (on its branches). None binds Escape on those seats.
- The tracker's docks never fold, so `collapse()` is a no-op there; the invitation's day and night and song sit in the capsule, which had the binding.
- **Units**: Escape with the keyboard's focus on the persistent seat folds the dock within 50 ms, focus stays on the seat, and the next hover folds by its dwell; the round-7 critic's case 2 passes. The posture file's four Escape cases (an open hosted layer keeps the dock open, an accordion does not, a dock inside a Dialog folds) and the capsule's Escape case pass with the new check, and turning the check off fails the hosted-layer case.
- **Read**: `esctab` in both engines (below).

**N26. Trees.** No new tree was made this round. The cure is read in the round-7 critic's `trees/k7h` (round 7's cure with `probe-k7h.diff`, round 8 in its working tree), the base in `trees/k7b0`, round 7's cure in `trees/k7`, the stack in `trees/k7stk` with its scratch `trees/.k7stk-x`. What remains is listed under "Trees".

## Rounds 1 to 7, kept

- **The numbers** (round 1, ruled so): half the dwell, at least 400 ms, at most 6,000 ms. Below.
- **B1 and B2** (round 1): the keyboard's focus resting in the dock, or in a menu or popover of its own, holds it, and the wait starts when it leaves. Atlas's panel closed from the keyboard (`kbreturn`) holds.
- **B3** (round 2): only the pointer on the dock, or the keyboard's focus, cancels a running wait in `onFocusIn`.
- **B4** (round 3): atlas's rail waits twice until atlas drops its own linger (`railsim`, round 3). The atlas note says so.
- **B5** (round 4): keyboard focus is read from the keys, not from `:focus-visible`, so the ringed focus a Select hands back after a mouse pick holds nothing.
- **B6** (round 4), narrowed by B9: at the timer, an open menu, select or popover of the dock's own starts the wait again (`portalOpen()`).
- **B7** (round 5): a bare modifier, or a key held with Meta, Control or Alt, does not make the last press a key.
- **B8** (round 5): the leave onto a portal of the dock's own starts the wait.
- **B9** (round 6): `portalOpen()` leaves hints out (`:not([data-reveal=tooltip])`).
- **B10** (round 7): a key pressed over focus already standing places nothing (`keyFocus`, the field clause from `beforeinput`, the window's return).
- **B11** (round 7): the fold's hand-off (`handFocus`) neither opens the dock nor is the keyboard's; a fold clears the keyboard's focus it leaves on a seat.
- **N5, N6, N13 to N21** as round 7 left them: the shadow-rooted control case, the portal-to-page fold delay, the overlay a mounted-open dock's window finds open, the teardown that forgets the keyboard's record, the CHANGELOG line's length, the public doc comments that give the numbers, the Ctrl+S and Alt+S cases, the inline `Command` sentence in the README, value.js's previews (their hold is value.js's), and B9's wider root booked as INBOUND O-350 row 9.
- **M-26's wording.** The patch changes M-26's `onPressStart` comment and capsule case title from "the idle window" to "the linger".

## Cause

11.2.0 folds every dock on one fixed wait. `scheduleCollapse` sets one timer of `collapseDelay`, which defaults to `DOCK_COLLAPSE_DELAY_MS` = 6000 (`constants.ts:61`). It does so on every path that ends a reader's use of a dock:
- the pointer leaving (`onMouseLeave`);
- focus leaving (`onFocusOut`);
- the last hold letting go (`release`), which first waits a grace of `min(collapseDelay, 800)` and then the whole window again: 6.8 s.

Nothing in it reads what the reader did. A pointer that brushes a dock on its way across the page and a reader who worked in it for a minute both get six seconds. That is the six seconds atlas saw under its figure dock on rc.3; rc.4, rc.5 and 11.2.0 keep it. Atlas's own glass line folded by dwell (`bd82a5425`: `dockLinger(dwell)`, clamp(0.5 × dwell, 400 ms, 2.4 s)). The owner's ask (O-275, 11-12) is a wait that persists a bit and grows with dwell. The same timer read only the pointer when it lapsed, so it folded a dock under keyboard focus (round 1's B1). Any focus coming into the dock cleared it (B3). A leave onto a portal of the dock's own set no timer at all (B8). A dock whose folded face is its persistent seat opened again as soon as it folded from inside, because the fold's own focus hand-off reached the root's `focusin` (B11). And Escape was bound to the face and the capsule only, so it did nothing on a persistent seat (N25).

## The numbers, and why

Taken: **half the dwell, at least 400 ms, at most 6,000 ms** (`DOCK_COLLAPSE_DELAY_MS`), and ruled so in round 1. The ratio and the floor are atlas's (O-275). The ceiling comes from O-306, in place of atlas's 2.4 s:
- daraksha's dock folded 3.63 s after the pointer left, and the owner wrote that the dwell time to auto collapse after leaving hover "should be increased". daraksha settled on 6.0 s, and 11.0.2 shipped 6 s on that word.
- Atlas's 2.4 s would fold that same dock 2.4 s after a reader who worked in it leaves, shorter than the 3.6 s the owner called too short. With 6 s at the top, a reader who has been in the dock 7.2 s or more gets more than 3.6 s, and from 12 s the six seconds daraksha chose.
- Below 4.8 s of dwell this rule and atlas's line agree. Above it, atlas's line holds at 2.4 s and this one rises to 6 s at 12 s.

The brief's "a minute inside lingers 2.4 s" therefore reads 6 s here, the same as the base, so that cell is not a red-green witness. The red-green cell for the long end is 4.8 s inside: 2.4 s on the cure, 6 s on the base.

**What dwell counts.** The time the pointer or the keyboard's focus has been inside the dock since it last opened, summed across returns, as atlas's line counts it. A hold (`keepOpen`) with neither inside is not dwell, and neither is the pointer on a portal of the dock's own, nor an open portal that holds the dock at the timer. A dock that no pointer or focus has reached since it opened has no dwell, and keeps the idle window.

## The cure

At the one place every fold's wait is set, `useDockState.ts`, with `GlassDock.vue` (the hand-off's call and Escape on the persistent regions), `constants.ts`, the README paragraph, two doc comments and a header line in `useDockShellProps.ts`, and the tests (`LANDING.md`, "Files").

- **`constants.ts`**: `dockLinger(dwellMs) = min(DOCK_COLLAPSE_DELAY_MS, max(400, dwellMs / 2))`. `DOCK_COLLAPSE_DELAY_MS` keeps its name, export and value. Its comment says it now times the idle window and caps the linger.
- **The keyboard's focus** (module level, beside the pointer record): `keyed`, `nav`, `lastFocus`, `keyFocus`, the hand-off's mark and `returnTo`, as above, and `handFocus` for `GlassDock`'s hand-off.
- **The dwell** (`useDockState.ts`, "THE DWELL"): `pointerInside`, written by the mouse's enter and leave; `focusRests()`; and one tally at each edge: the enter, the leave, focus coming in, focus leaving the dock and its portals, and an opening. The dwell is `null` until either reaches the dock, and starts from nothing at each opening.
- **`linger()`** returns `dockLinger(dwell)`, or `null` where the idle window holds: a press dock, a set `collapseDelay`, or a dock with no dwell.
- **`scheduleCollapse(ms = linger() ?? idleWindow)`**: when the timer fires, a resting pointer folds nothing, and the leave starts the wait again, as before. The keyboard's focus resting, or an open menu, select or popover of the dock's own (`portalOpen()`, which leaves hints out), starts the wait again.
- **`onFocusIn`** ignores the hand-off, and cancels a running wait only for the pointer on the dock or the keyboard's focus (B3).
- **`release()`**: when the last hold lets go on an open hover dock that has a dwell, its linger starts then (atlas's rule; never a same-frame fold). A dock on the idle window keeps 11.2.0's short grace and then the window.
- **`collapseDelay`** loses its default. When set, it is a fixed wait on every path, as before.
- **Escape** (`GlassDock.vue`): the persistent regions take the face's `onFullKeydown`; an open layer inside the region the key came through owns its Escape.

**What 11.2.0 keeps, and where.**

| rule | how the cure keeps it | read |
| --- | --- | --- |
| a pointer resting on the dock holds it open | `pointerRests()` at the timer, untouched | browser `rest`; units "a linger that lapses under a resting pointer" |
| a folded dock stays folded under a pointer on its persistent end | the hover path (`followHover`, `onPersistentPart`) untouched | units `persistent-hover`, `persistent-face` |
| `hoverIntent` | untouched | units `hover-intent`, `intent-move`, `figure-props` |
| a dock mounted open arms its window at mount | `scheduleCollapse(idleWindow)` at mount | unit "a dock mounted open folds six seconds after mount" |
| a press-opened dock keeps the window it has | a press dock gets `null` from `linger()` and `false` from `focusRests()`, and `onFocusIn` returns before the new lines for it. One change: a press dock mounted open whose own menu, select or popover is open when its window lapses starts the window again | units `press-posture`, `press-keepalive`, `rest-holds` |
| a deliberate dismissal skips the wait and folds through the eased morph | `collapse()` from Escape and `onPointerDownOutside` untouched; Escape now reaches it from the persistent seats too (N25); on a dock whose folded face is its persistent seat the fold now stays (B11), where 11.2.0 opened it again 10 to 18 ms later | browser `escape`, `outside`, `k1-Escape`, `k2-Escape`, `escpers`, `esctab`, with the fold's in-between frames |
| a hover-opened dock the pointer leaves after a persistent seat's press folds at once | untouched (11.1.0's rule), except that a leave onto a portal of its own now starts the wait; a capsule seat's press is M-26's exception and takes the linger | units `persistent-face`, `capsule` |
| an overlay of its own holds the dock while open | new with B6, B8 and B9: an open menu, select, popover or command list stamped with the dock's id starts the wait again at the timer. A hint does not | browser `menunohold`, `infodone`, `surfpick`, `ratepick`, `ratepass`, `persface`, `tipexit`, `tipstay`; units |

## DOCK_COLLAPSE_DELAY_MS

It stays: exported from `src/components/dock/constants.ts`, value 6000, read by `useDockState`. It times the idle window: a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached, after the last hold lets go. It is also the linger's ceiling. No package entry exports it, before or after this patch. The `/dock` barrel does not re-export `constants.ts`, and none of the 70 `package.json` entries reaches it; Home Assistant's `dock_fold.ts` notes the same. `dockLinger`, beside it, is likewise on no entry, and so are `handFocus` and `handingFocus`, which `useDockState.ts` exports for `GlassDock` alone (the composables barrel names `useDockState` and three types, no more). No public doc comment names them. No public name is added or removed.

## Base

`release/11.2.0` read `24cb192d1` at 05:10 (`~/Programming/.glass-release-1120` HEAD and the main checkout's ref), with `v11.2.0-rc.5` on it and no `v11.2.0` tag, and again at 06:02, unchanged, with no `v11.2.0` tag in either. The 11.2.0 close is being prepared from the same commit (`driver/release/final-1120/trees/cand`). At 06:04 it read `71de34c`: its base `0c5e71c` (`24cb192d1` without most of `docs/`), then 11.2.0's version and CHANGELOG entry (`e997e91`), a test commit (`eb390bb`) and a docs commit (`71de34c`), all at 05:32, with `.bundle-ratchet` still 3233902. They change nine files: `CHANGELOG.md`, `DESIGN.md`, `package.json`, `package-lock.json`, the PagerDots README, two release specs and two sheet tests. None is in the dock, as the ruling says, and `git apply --check` of `cure.patch` passes on that tree (a check only; nothing was written there).

## Readings

### Units (vitest, happy-dom, fake timers, two workers; each run through `guarded`)

The rule file (`GlassDock.linger.test.ts`, 47 cases) with the round-6 critic's `k6-park.test.ts` (3 cases) and the round-7 critic's `k7-adv.test.ts` (4 cases), copied into each tree (`tools/r8/rule.sh`; the rule file goes in as `GlassDock.linger8.test.ts`, so no tracked file changes):

| side | passed | failed | log |
| --- | --- | --- | --- |
| the cure (`trees/k7h`, round 8's working tree) | 54 | 0 | `unit-rule-k7h.log` |
| round 7's cure (`trees/k7`) | 50 | 4 | `unit-rule-k7.log`: the mouse-Escape case and Escape on the persistent seat, and the critic's cases 1 and 2 |
| the base (`trees/k7b0`, `24cb192d1`) | 9 | 45 | `unit-rule-k7b0.log`, `unit-rule-k7b0-verbose.log`. Passing: a minute inside lingers six seconds, as the base does; the hint past the longest wait; a dock no pointer or focus has reached keeps the idle window on its release; a pointer's press ends the keyboard's hold; the three park cases, which fold on the base's six seconds; and the critic's cases 1 (the base folds within six seconds) and 4 (a set `collapseDelay`) |

Mutations of the cure, each run on the rule file, the park and critic cases and the posture and capsule files (90 cases), and put back from `tools/r8/keep/` (`tools/r8/mutate.py`, `readings/r8/mutations.txt` and `mut-*.log`). Each fails only the cases of its own clause:

| mutation | failed | the cases |
| --- | --- | --- |
| every key-moved focus is the keyboard's (round 7) | 2 | Escape closing a menu a click opened; critic case 1 |
| `nav` true for every key | 2 | the same two |
| no onward clause (`nav` alone) | 2 | Escape closing a menu the keyboard opened; an arrow in a menu a click opened |
| no `nav` (the onward clause alone) | 9 | every case whose focus Tab or an arrow placed: a dock opened by focus, focus in a menu of its own, focus resting through a release, a key that moves focus, the shadow root, the window's return (keyboard half), the persistent seat until a fold, and the two B12 keyboard cases |
| no Escape on the leading persistent region | 2 | Escape on the persistent seat; critic case 2 |
| the layer check off | 1 | posture: Escape inside an open hosted layer leaves the dock expanded |

The dock folder and the 18 neighbours that mount a dock or import its modules (`tools/r6/units.sh dock`), on the cure, after the last source change: 57 files, 574 passed, 2 expected failures, 1 skipped (`unit-dock-k7h.log`). Round 7's critic read 570 on round 7's cure; the 4 more are this round's rule cases.

`vue-tsc` on the cure (`tools/r8/types.sh`): `src` has no errors (`tsc-src-r8.log`); `tests` has two errors, both in `FourierField.smoke.test.ts` (a package self-import), the same two as rounds 6 and 7, and none in a dock file (`tsc-test-r8.log`). The first run of `types.sh` wrote its two logs over round 7's `readings/r7/tsc-src-r7.log` and `tsc-test-r7.log` (a substitution in the script missed); they were moved to `readings/r8/`, and round 7's two logs are gone. Round 7's readings of them stand in its ROOT (src clean, the same two test errors).

### Browser (headless Chromium and Playwright WebKit, through `guarded`; WebKit with `--exclusive webkit`)

The round-7 critic's page (`tools/critic-r7/slim`, a copy of the build's round-6 page): the first dock folds to a `#collapsed` summary, Tools, and opens to Bold, Italic, a field (Find), menus (Sections, which takes a hold; Views, which takes none), a select that takes no hold (Rate), a keep-dock-open popover (Share) and hints; the second folds to its persistent seat, Home, and opens to One and Two. Each tree's build of it is served by route, with no server (`tools/r8/build.sh` built the cure's; the base's is the round-7 critic's build of the same page on the same base). One browser per run, a context per cell, each closed in a `finally`, timed by marks in the page (`tools/r8/probe.mjs`: the round-7 critic's probe and one more cell, `esctab`; `engine.sh`, `matrix.sh`; `readings/r8/<engine>-<column>.json` and `.log`; the table is `readings/r8/table.md`, from `table.py`).

Five runs, one at a time, each through `guarded`, WebKit with `--exclusive webkit`, none refused or stopped: Chromium light 05:26 to 05:35, Chromium dark 05:35 to 05:39, WebKit dark on the cure 05:39 to 05:47, WebKit dark on the base 05:47 to 05:55, WebKit light 05:55 to 06:01; each WebKit run first waited for the engine's lock. Before them, a smoke run of `esctab` and `menuescin` in Chromium light, ending 05:21 (`chromium-smoke.json`). The matrix's first launch put WebKit first; it waited on the lock, held by another lane's WebKit run, and was stopped before any browser started, and the Chromium runs went first.

An entry reads base / cure; where it reads one figure, the cure alone was read (the hint cells, `ratepass`, `modkey`, `cmdkey`, `clickleave` and the earlier overlay cells, whose base readings are rounds 4 to 6's). A time runs from the leave (or the key, Escape, the pick, Done) to the class change that starts the fold; the Escape cells run from the Escape where it came after the leave (`menuesc` and the like) and from the leave where Escape came first (`menuescin` and the like). For `k*-Escape`: the fold, `+reopen` if the dock opened again within 500 ms, then the fold after a second hover of 1 s. For `esctab`: "Esc" is the fold from the Escape ("open" where Escape folded nothing), then the fold after a hover of 1 s on One and a leave. "open (outside N)": still open 12 s after the leave or the Escape (15 s for `infodone`, `surfpick`, `ratepick`), and a press outside then folded it in N ms; "open Esc N" (`kbreturn`): open at 9 s, and Escape folded it in N ms. `f`: in-between width frames in the fold's first 1.2 s; `a`: the most animations running in the dock in any of them (reduced motion fades rather than travels).

| cell | chromium 149.0.7827.55, light, full | chromium 149.0.7827.55, dark, reduce | webkit 26.5, light, full | webkit 26.5, dark, reduce |
| --- | --- | --- | --- | --- |
| sweep | 6,010 ms (31 f) / 410 ms (31 f) | 6,009 ms (0 f, 8 a) / 408 ms (0 f, 8 a) | 6,015 ms (15 f) / 416 ms (16 f) | 6,013 ms (0 f, 8 a) / 412 ms (0 f, 8 a) |
| d4800 | 6,010 ms (31 f) / 2,421 ms (31 f) | 6,007 ms (0 f, 8 a) / 2,422 ms (0 f, 8 a) | 6,016 ms (15 f) / 2,421 ms (15 f) | 6,012 ms (0 f, 8 a) / 2,423 ms (0 f, 8 a) |
| rest | open / open | open / open | open / open | open / open |
| focus | 6,009 ms (31 f) / 1,519 ms (32 f) | 6,008 ms (0 f, 8 a) / 1,517 ms (0 f, 8 a) | 6,018 ms (15 f) / 1,522 ms (15 f) | 6,012 ms (0 f, 8 a) / 1,521 ms (0 f, 8 a) |
| escape | 7 ms (32 f) / 7 ms (31 f) | 6 ms (0 f, 8 a) / 6 ms (0 f, 8 a) | 14 ms (16 f) / 13 ms (15 f) | 11 ms (0 f, 8 a) / 11 ms (0 f, 8 a) |
| outside | 7 ms (31 f) / 7 ms (31 f) | 6 ms (0 f, 9 a) / 6 ms (0 f, 9 a) | 13 ms (15 f) / 13 ms (15 f) | 9 ms (0 f, 9 a) / 10 ms (0 f, 9 a) |
| k1-Space | 6,010 ms / 409 ms | not run | not run | 6,013 ms / 413 ms |
| k1-Enter | 6,010 ms / 410 ms | not run | not run | 6,012 ms / 412 ms |
| k1-PageDown | 6,010 ms / 410 ms | not run | not run | 6,013 ms / 412 ms |
| k1-ArrowRight | 6,010 ms / open (outside 7) | not run | not run | 6,011 ms / open (outside 10) |
| k1-k | 6,009 ms / 410 ms | not run | not run | 6,012 ms / 412 ms |
| k1-Tab | 6,009 ms / open (outside 7) | not run | not run | 6,013 ms / open (outside 11) |
| k1-Escape | 7 ms; 6,008 ms / 8 ms; 512 ms | not run | not run | 10 ms; 6,013 ms / 10 ms; 519 ms |
| k2-Space | 6,008 ms / 407 ms | not run | not run | 6,010 ms / 410 ms |
| k2-Enter | 6,007 ms / 408 ms | not run | not run | 6,011 ms / 410 ms |
| k2-PageDown | 6,007 ms / 408 ms | not run | not run | 6,010 ms / 410 ms |
| k2-ArrowRight | 6,008 ms / open (outside 5) | not run | not run | 6,010 ms / open (outside 8) |
| k2-k | 6,007 ms / 407 ms | not run | not run | 6,009 ms / 409 ms |
| k2-Tab | 6,008 ms / 408 ms | not run | not run | 6,010 ms / 410 ms |
| k2-Escape | 5 ms +reopen; 6,007 ms / 6 ms; 687 ms | not run | not run | 7 ms +reopen; 6,010 ms / 7 ms; 707 ms |
| refocus | 6,010 ms / 410 ms | not run | not run | 6,011 ms / 412 ms |
| scrollkey | 6,010 ms / 409 ms | not run | not run | 6,012 ms / 411 ms |
| kbreturn | 6,814 ms / open Esc 8 | not run | not run | 6,815 ms / open Esc 12 |
| field | 6,008 ms / open (outside 7) (31 f) | not run | not run | 6,012 ms / open (outside 11) (0 f, 8 a) |
| tabpers | 6,007 ms / open (outside 5) | not run | not run | 6,010 ms [Tab reached body] / 912 ms [Tab reached body] |
| escpers | Esc 6 ms; 6,007 ms / Esc 6 ms; 888 ms | not run | not run | Esc 8 ms; 6,010 ms / Esc 8 ms; 905 ms |
| keypers | 6,005 ms / 886 ms | not run | not run | 6,011 ms / 906 ms |
| persseat | 6,006 ms / 887 ms | not run | not run | 6,009 ms / 908 ms |
| escsum | Esc 8 ms; 6,009 ms / Esc 8 ms; 514 ms | not run | not run | Esc 10 ms; 6,012 ms / Esc 10 ms; 521 ms |
| persface | 6,007 ms / 888 ms | not run | not run | 6,010 ms / 908 ms |
| menuesc | open (outside 8) / 700 ms | open (outside 6) / 694 ms | open (outside 16) / 709 ms | open (outside 11) / 714 ms |
| viewsesc | open (outside 8) / 880 ms | open (outside 6) / 874 ms | open (outside 14) / 881 ms | open (outside 11) / 899 ms |
| rateesc | open (outside 8) / 865 ms | open (outside 7) / 897 ms | open (outside 16) / 889 ms | open (outside 12) / 917 ms |
| shareesc | open (outside 8) / 699 ms | open (outside 6) / 695 ms | open (outside 14) / 712 ms | open (outside 11) / 716 ms |
| menuescin | 6,012 ms / 956 ms | 6,008 ms / 954 ms | 6,014 ms / 964 ms | 6,012 ms / 964 ms |
| viewsescin | 6,008 ms / 955 ms | 6,009 ms / 954 ms | 6,016 ms / 968 ms | 6,013 ms / 968 ms |
| rateescin | 6,008 ms / 960 ms | 6,009 ms / 958 ms | 6,014 ms / 983 ms | 6,013 ms / 993 ms |
| shareescin | 6,010 ms / 957 ms | 6,009 ms / 955 ms | 6,014 ms / 969 ms | 6,013 ms / 978 ms |
| esctab | Esc: open; 6,006 ms / Esc 5 ms; 886 ms | Esc: open; 6,008 ms / Esc 7 ms; 890 ms | Esc: open; 6,007 ms [Home focused by script after the Tab] / Esc 5 ms; 902 ms [Home focused by script after the Tab] | Esc: open; 6,008 ms [Home focused by script after the Tab] / Esc 8 ms; 909 ms [Home focused by script after the Tab] |
| menunohold | 617 ms | not run | not run | 417 ms |
| tipexit | 798 ms | not run | not run | 823 ms |
| tipstay | 799 ms | not run | not run | 823 ms |
| infodone | 658 ms | not run | not run | 673 ms |
| surfpick | 655 ms | not run | not run | 662 ms |
| ratepick | 372 ms | not run | not run | 353 ms |
| ratepass | 589 ms | not run | not run | 1,992 ms |
| modkey | 408 ms | not run | not run | 411 ms |
| cmdkey | 410 ms | not run | not run | 412 ms |
| clickleave | 410 ms | not run | not run | 412 ms |

How the columns read:
- **The brief's witnesses**, in all four columns: a sweep folds 408 to 416 ms after the leave; 4.8 s inside waits 2,421 to 2,423 ms; 3 s of focus waits 1,517 to 1,522 ms after focus leaves; a resting pointer holds the dock; Escape and a press outside fold it in 6 to 14 ms. The base waits 6,007 to 6,018 ms on each wait. The fold travels through 31 in-between frames in Chromium and 15 or 16 in WebKit with full motion, and under Reduce Motion lands in one frame with 8 or 9 animations (GM-12's fade), the same on both trees.
- **B12, the eight Escape cells**, in all four columns. With Escape after the leave, the base holds the dock until a press outside (the focus the overlay hands back cancels the wait, B3's shape), and the cure folds 694 to 917 ms after the Escape. With Escape first, the base folds 6,008 to 6,016 ms after the leave and the cure 954 to 993 ms after it: the linger of a 1 s hover and the time on the trigger. Focus after each Escape is on the overlay's trigger, with a ring; at the end the fold has handed it to the summary. Round 7's cure held every one of the four Escape-first cells open 12 s (the critic's table).
- **The keyboard holds** (Chromium light and WebKit dark): `k1-ArrowRight` (focus moved to Italic), `k2-ArrowRight` (to Two), `k1-Tab` (into Find), `field`, and `kbreturn` (open at 9 s; Escape folds it in 8 and 12 ms), with the base waiting six seconds (6.8 s for `kbreturn`). `tabpers` holds in Chromium, where Tab gives Home focus. Playwright's WebKit moves Tab to fields only, so there Tab from After reaches the body, and the cell reads the hover alone (912 ms).
- **The key-after-mouse sweep on both face types**: Space, Enter, Page Down and a letter fold 407 to 413 ms after the leave of a visit under a second, at the linger's floor, on both docks, as do `scrollkey` and `refocus`. `k2-Tab` takes focus out of the second dock (its run is one tab stop) and folds by the linger. `k1-Escape` and `k2-Escape` fold at once with no reopen (the base reopens the second dock), and the next hover folds by its dwell (512 to 519 ms, 687 to 707 ms).
- **N25, `esctab`**: Escape with the keyboard's focus on Home folds the dock in 5 to 8 ms in all four columns, with no reopen and focus still on Home; the next hover folds by its dwell, 886 to 909 ms after the leave. On the base Escape folds nothing there, and the dock folds 6,006 to 6,008 ms after the next leave. In WebKit Home was focused by script after the Tab's keydown (above).
- **The second dock's cells** (`escpers`, `keypers`, `persseat`, `persface`) fold by the dwell of their hover, 886 to 908 ms, with no reopen, against six seconds on the base; `escsum` folds by its dwell, 514 and 521 ms.
- **On the cure alone**: `tipexit` and `tipstay` 798 to 823 ms, `infodone` 658 and 673 ms, `surfpick` 655 and 662 ms, `ratepick` 372 and 353 ms, `modkey`, `cmdkey` and `clickleave` 408 to 412 ms, `menunohold` 617 and 417 ms, as round 7 read them. `ratepass` reads 589 ms in Chromium; in WebKit the dock folds 344 ms after the pick, before the pass reaches it, and the figure (1,992 ms) counts from the earlier leave onto the select's list (its marks: the leave onto the list at 1,562 ms, the pick at 3,210, the fold at 3,554), as round 7 read it.

## Not run

- **Safari, an iPhone, an iPad, Firefox.** No device. Every engine reading is Playwright's headless Chromium or WebKit, and Playwright's WebKit is not Safari. Safari does not focus a button on a click, so there the key sweep's clicks leave focus where it stood; with Safari's "Press Tab to highlight each item" off, Tab does not reach buttons, as in Playwright's WebKit.
- **A real app or tab switch.** A headless page never loses the window's focus, so `refocus` plays the switch by script: the window's `blur`, then a `focusin` to the focused control, as an engine sends them.
- **Touch in a browser.** The touch paths are read in source and in the unit cells. A touch press clears `keyed` and `keyFocus` as a mouse press does.
- **Control and Alt in a browser.** Pinned in the rule file; in a browser only Shift and Meta were pressed.
- **A shadow-rooted dock or a web-component control in an engine** (N5).
- **Typeahead in a menu, and an autofocus followed by Enter, in a browser.** Named trades above, read from source.
- **The consumers' own pages.** Atlas's rail is read through `railsim` (round 3) and through the second dock's shape on this page. The others are read from source (`SITES.md`).
- **The full unit suite.** Run: the dock folder and the 18 other files that mount a dock or import its modules. Left out: `tests/design/drive-tokens.test.ts`, which reads `docs/`, `tests/public-surface.spec.ts` (the round-7 critic read it on round 7's cure: 93 pass, the 7 that need a built `dist/` fail on both trees; this round adds no export) and the rest of `tests/`.
- **The release specs under `tests-visual/`.** Not run. `release-10-1-5.spec.ts`'s `m3 O-159` reads the README's `(6000 ms)`, which the paragraph keeps; its `m3 O-176` (a dock mounted open folds within 8 s) holds by reading.
- **The bundle ratchet.** Not measured (`LANDING.md`).
- **In a browser:** an inline `Command` in a dock (N18) and value.js's hover preview (N19), both read from source; a minute inside, `railsim`, `panellong`, `menupick` and `selpass` (earlier rounds and their critics read them; the units pin a minute inside).

## Trees

Under `trees/`, each its own git root, `node_modules` a link to the main checkout's. None was made and none deleted this round: rounds 5 to 7 found the permission check refuses `rm -rf` on lane trees, so nothing went into `~/.dev-logs/disk-reclaim/DELETED.tsv`. All are regenerable, and all are for the owner to delete.

| tree | size | what it holds |
| --- | --- | --- |
| `k7h` | 29 MB | the cure: the base, round 7's cure as its last commit, round 8 in the working tree (4 files), the page build `slim-dist` (round 8) |
| `k7b0` | 29 MB | the base, with the round-7 critic's build of the page |
| `k7` | 29 MB | round 7's cure, with the critic's build of the page |
| `k7stk`, `.k7stk-x` | 29 MB and 488 KB | the stack tree, left reset and clean at its base commit, and its scratch patches |
| `r6`, `r6b0`, `r6x`, `r6stk`, `.r6stk-landed` | 29 to 30 MB each, `.r6stk-landed` 480 KB | rounds 6 and 7's build trees, unused this round |
| `c2`, `c2b0`, `c2x` | 30 MB each | round 2's trees |
| `k6`, `k6b0`, `k6h`, `k6stk`, `.k6stk-x` | 28 to 29 MB each, `.k6stk-x` 472 KB | the round-6 critic's trees |
