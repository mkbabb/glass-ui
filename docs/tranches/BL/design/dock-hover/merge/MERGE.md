# Merging 11.1.4 into 11.2.0

The dock hover lane's build seat, rounds 3 and 4, 2026-12-02 and 03. The merge of `release/11.1.2` (11.1.4) into `release/11.2.0` (11.2.0-rc.3), resolved in a scratch clone and read there. Nothing here is committed or pushed; no branch was changed. Round 4 cures round 3's critic's two blocking items (`critique.md`, round 3): a seat's press before the first move kept the dock folded for good (B-1), and the README's press line named an arm the code does not have (B-2). Both are below, where they fall.

## The two heads

Read at 00:45 on 2026-12-03, unchanged since round 3, and again at 02:06, when `release/11.1.2` had moved (below); neither `v11.1.4` nor `v11.2.0-rc.3` is tagged yet.

| branch | head | what it adds over the merge base (`330a187a5`, v11.1.3) that the merge meets |
| --- | --- | --- |
| `release/11.2.0` | `d515ec44b` (rc.3's version at `e595e20db`, then its bundle-ratchet rebind) | rc.2's merge of 11.1.3 and rc.3's rows. In `src/components/dock/`: `run="plain"`, the `hoverIntent` prop (its timer reads the prop), and the hover intent that counts from a pointer move (the root's `pointerenter` and `pointermove`, a page-wide record of where the pointer last stood, `intentArmed`, and its own `startHoverIntent`, which arms the timer). |
| `release/11.1.2` | `dc0b47007` (11.1.4's version at `f47c6a164`, then its bundle-ratchet rebind) | The fix `da59e2d5d` (`cure.patch` byte for byte): a folded dock stays folded while the pointer rests on its persistent end. `hoverArmed`, `pointerAt`, `onPersistentPart`, `followHover`, the root's `mouseover` and `mousemove`, and its own `startHoverIntent`, the timer moved out of `onMouseEnter`. |

The two ratchet commits change `.bundle-ratchet` only. Merging `f47c6a164` instead of `dc0b47007` gives the same resolved tree: the only file they differ in is `.bundle-ratchet`, and the resolution takes `release/11.2.0`'s side of it. Round 4 read it: `git merge-tree --write-tree` of `d515ec44b` with each, the resolution put into a throwaway index, gives `61ef5f24…` for both (`readings/build-r4/merge-tree-both-sides.log`). Merging into `e595e20db` instead of `d515ec44b` gives a tree that differs in `.bundle-ratchet` alone.

**`release/11.1.2` moved at 01:44 and 01:55**, by three commits over `dc0b47007`: `c55b2add5` (the overlay's leave fix: a leaving list, menu, popover or sheet takes no keys or presses, holds its place and sends leave-finished after its last painted frame), `8e2f0fbab` (11.1.4's CHANGELOG entry for it) and `7d760cd54` (the bundle-ratchet rebind, 3092856 to 3101285). The leave fix touches no dock file. Merged into `d515ec44b`, the same files conflict: `useDockState.ts`, both of whose sides are the blobs they were against `dc0b47007` (so its five hunks are the same, and `resolve.sh`'s blob checks pass unchanged), and the four orchestrator files. The leave fix's 17 files merge cleanly. The resolved tree is `953beac7…` (below).

## What conflicted

`git merge --no-commit --no-ff release/11.1.2` on `release/11.2.0` at `d515ec44b`:

| file | how git left it | resolution |
| --- | --- | --- |
| `src/components/dock/composables/useDockState.ts` | five conflicted hunks: `onMouseEnter`'s doc line in `UseDockStateReturn`, the root's listener adds, its listener removes, `syncDerived`'s line, and `onMouseEnter`'s body | below |
| `package.json`, `package-lock.json`, `CHANGELOG.md`, `.bundle-ratchet` | conflicted (the version, the CHANGELOG's head, both ratchet values) | `release/11.2.0`'s side, for the orchestrator (`git checkout HEAD --`) |
| `src/components/dock/README.md` | merged cleanly: 11.1.4's sentences in the persistent-seat contract beside rc.3's `hoverIntent` paragraphs | edited (below) |
| `tests-visual/release-10-1-3.spec.ts` | merged cleanly: 11.1.4's version (rc.3 does not touch it) | kept as merged |
| `tests/components/custom/dock/GlassDock.persistent-hover.test.ts` | added by 11.1.4 | edited (below) |
| `src/components/dock/composables/useDockShellProps.ts` | not in 11.1.4; rc.3's version | two doc comments edited (below) |

## The resolution in `useDockState.ts`

One timer and one gate, with distinct names, and the gate in front of the cure:

- **The timer is the cure's `startHoverIntent()`**, where 11.1.4 put it, with `hoverIntent`'s delay (`typeof hoverIntent === "number" ? hoverIntent : hoverIntent.value`, the expression rc.3 wrote) and rc.3's comment on the sweep. `followHover()` is the only caller, as on 11.1.4.
- **The gate is rc.3's `startHoverIntent`, renamed `startHover(e)`.** rc.3's `onPointerEnter` calls it for a pointer that moved into the dock and `onPointerMove` for the first real move after a still enter, as before. Where it set the timer, it now takes the point from the pointer event itself (`clientX`, `clientY`) into the cure's `pointerAt`, sets the cure's `hoverArmed` and calls `followHover()`. The `pointerenter` comes before the compatibility `mouseover` in Chromium's order, the one the Pointer Events specification gives, so the persistent part is read at the enter's own point; called with no point, `followHover()` would start the wait until the `mouseover` that followed dropped it (round 1's critic, note 2). In Playwright WebKit's order the `mouseover` comes first, records its point and follows nothing, since the hover has not started.
- **`followHover()`, `onPersistentPart()`, `onMouseMoveInside()` and the cure's block comment stand.** The comment's second paragraph now says where the point comes from (the move that starts the hover, then the mouse's moves), and "no `#collapsed`" reads "an empty summary", which is what the code tests. The two `pointerAt &&` tests in `followHover()` can no longer see a null, since `hoverArmed` is set only by `startHover`, which sets `pointerAt` first (round 3's critic, note 2). They stay: `pointerAt` is typed nullable, and the test is what narrows it.
- **`onMouseEnter()` is rc.3's**, with one change: it arms the intent for an enter the root's `pointerenter` did not see when neither the intent is armed nor the hover started (`!intentArmed && !hoverArmed`; rc.3 tested `!hoverIntentTimer`). After the gate has passed on a persistent region no timer runs, and rc.3's test would have armed the intent again. The cure's own `onMouseEnter` (arm the hover and follow it) cannot stand as it was: it ran on every `mouseenter`, so it would open a dock scrolled under a still pointer, which is what rc.3's gate exists to stop. Its work is done by the gate.
- **`onPressStart()`: a seat's press keeps the intent's arm (round 4, B-1).** On 11.1.3, 11.1.4 and rc.3, `onPressStart` runs `if (seatAct) clearHoverIntent();` to drop a running wait when a persistent seat is pressed. rc.3's move gate (300a377b1) added `intentArmed = false` to `clearHoverIntent()`, so on rc.3 and on round 3's merge the same line also dropped the arm. After a still enter (a dock scrolled or laid out under the pointer) the arm is the only thing that will start the hover; a press on the seat before the first move dropped it, `hoverArmed` was never set, and no later move opened the dock until the pointer left and came back. The line now clears only the running timer:

  ```ts
  // A seat's press drops a running wait and keeps the intent's arm: a move onto the
  // face after it is a hover.
  if (seatAct && hoverIntentTimer) {
      clearTimeout(hoverIntentTimer);
      hoverIntentTimer = null;
  }
  ```

  One line becomes four, under a two-line comment; it is the round-3 critic's form (`tools/critic-r3/fix-seat-press-keeps-arm.diff`) with the comment shortened. It does what the line did on 11.1.3 and 11.1.4, where `clearHoverIntent()` cleared the timer alone. The other callers of `clearHoverIntent()` keep the disarm. A timer runs only once the hover has started, and the gate has disarmed the intent by then, so the change reaches nothing but a seat's press that comes before the first move. The path was RED on rc.3 against rc.3's own rule as well ("the arm lasts while the dock stays collapsed"), and this covers it there too once merged.
- **The listener block** carries both pairs: rc.3's `pointerenter` and `pointermove`, then 11.1.4's `mouseover` and `mousemove`, and their removals.
- **`syncDerived()`** clears each flag when the dock opens: `intentArmed` and `hoverArmed`, one line each, under one comment.
- **`onMouseLeave()`** merged cleanly: 11.1.4's two lines (`hoverArmed = false`, `pointerAt = null`) before rc.3's body.
- **Doc lines.** `onMouseEnter`'s doc in `UseDockStateReturn` is rc.3's with the cure's clause added; rc.3's "starts the dwell" in THE INTENT COUNTS FROM A MOVE reads "starts the hover". The `expandOn` option's doc carries the press line (below).

Against `release/11.2.0` the file gains 114 lines and loses 30; against `release/11.1.2` it differs by rc.3's whole intent work (180 and 34). No exported name, prop, emit, slot or signature changes; no public type changes but doc comments.

## The README and the prop docs

- **Both hover rules once**, in the paragraph after the `collapse` list: a pointer opens a collapsed dock once it has moved into or inside it and stayed on the folded face, or the plate around the face, for `hoverIntent`; a dock scrolled under a still pointer stays closed until the pointer moves; a pointer resting on the persistent seats, or the plate around them, leaves the dock folded, and a move from there onto the face starts the wait; a dock whose folded face is its persistent seats (an empty summary) opens on a hover anywhere on it. rc.3's second `hoverIntent` paragraph (which said the count again) and 11.1.4's sentences in the persistent-seat contract are folded into it. "No `collapsed` slot" reads "an empty summary" (round 2's critic, note 5).
- **The press line** (the wedding session's 21:24 answer, which keeps the idle window under `"press"`; corrected in round 4, B-2). rc.3 said that under `expandOn="press"` "hover, focus and the idle timer are inert", which was wrong. Round 3 replaced it with "a dock open without a press (mounted `"open"`, or opened by `expand()`) still folds on the idle window", which is wrong for `expand()`: `expand()` clears the timer and arms nothing, under `"press"` `onMouseLeave` returns before it could arm one, and `onFocusOut` folds at once. The window is armed only at the mount of a dock mounted open and by the `release()` that lets the last hold go, from the `hover` posture; a press inside re-arms a window already armed; a press opens the dock pinned, and a pinned dock has no window. The README now reads:

  > `expandOn="press"` opens only on a press or Enter/Space on the collapsed summary, pinned; hover and focus are inert, and Escape, a press outside or focus leaving the dock closes it. Use it where a page carries many docks (one per figure). Under it, a dock open without a press folds on the idle window only where the window is armed: one window after mount for a dock mounted `"open"`, and a short grace and one window after the `release()` that lets its last hold go. `expand()` arms no window, and `keepOpen()` holds the dock open.

  "Use it where..." moves up beside the sentence it belongs to. No code changes.
- **`useDockShellProps.ts`**: the `expandOn` doc says hover and focus are inert under `"press"` and that "a dock open without a press folds on the idle window only once its mount (`collapse: "open"`) or a `release()` arms it; `expand()` arms nothing". The `hoverIntent` doc said "a pointer stays in a collapsed dock"; it says "on a collapsed dock's face". 12 lines in, 9 out against rc.3.
- **`useDockState.ts`**, the `expandOn` option: "a dock open without a press folds on the idle window only once the mount (`initialExpanded`) or a `release()` arms it, never after `expand()` alone".

## The unit file

`GlassDock.persistent-hover.test.ts` (11.1.4's twelve cases, kept; 104 lines in and 33 out against 11.1.4's file, 15 cases):

- On fake timers (round 2's critic, note 3): `wait` advances the clock, so the 30 ms margins before "open before the wait" no longer race a loaded machine. `pastMount` advances one millisecond (Vue drops a DOM event stamped in the millisecond its listener was attached; the fake clock moves `Date` too).
- Each enter is a move, as an engine sends it: a page-level `pointermove` 80 px above the point (where the pointer last stood), then the root's `pointerenter` at the point, then the mouse events as before. The vertical case sends the same before its `mouseover`.
- Three cases read the gate in front of the cure: a `pointerenter` on the switch with no mouse event after it starts no wait (the point is the enter's own); a dock come under a still pointer on the switch stays folded through the pointer's first move there, and opens a wait after the move onto the face; and (round 4, B-1) a dock come under a still pointer on the switch, its switch pressed before any move, acts once, stays folded, and opens a wait after the pointer moves onto the face.

## `resolve.sh`

`merge/resolve.sh <absolute path of the tree>`, run in a tree on `release/11.2.0` in which `git merge --no-commit release/11.1.2` has just run. It refuses a path that does not exist, is not a tree's top or has no merge in progress, and refuses `/Users/mkbabb/Programming/glass-ui` itself. It checks the blob of each resolved file on both sides (`HEAD` and `MERGE_HEAD`) against the ones this resolution was written for, and stops if either has moved. It copies the four resolved files in, runs `git checkout HEAD --` for the four orchestrator files, `git add`s them, checks nothing is left unmerged, and prints the staged stat and the index's tree hash beside the one below. It never commits. Its only `cd`s are the two inside command substitutions that make its own folder's and the tree's paths absolute, each chained with `&&` under `set -euo pipefail`.

**The merged tree: `61ef5f245379087c7c06745fcdd9f6a8e13cd37b`** (`git write-tree` of the resolved index; staged against `d515ec44b`: 5 files, 575 lines added, 66 removed). Round 3's was `e0605c34ba1551184b4b420b1a20fde69c560eb7`; the clone below replayed it exactly before round 4's files went in.

**With the leave fix (`release/11.1.2` at `7d760cd54`): `953beac7020e8813d7ccd4ec979a44ed8806a9d9`** (staged against `d515ec44b`: 22 files, 1692 lines added, 258 removed). It differs from `61ef5f24` only in the leave fix's 17 files: `src/components/_shared/overlay/` (`held-leave.ts` and `leaving-popper.ts` new, `outside.ts`), `DialogContent.vue`, `DropdownMenuContent.vue`, `DropdownMenuSubContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SelectContent.vue`, `SheetContent.vue`, `sheet/detents/use.ts`, `sheet/styles.css`, `styles/glass/reveal.css` and their four tests. The dock's files, its tests, `tests-visual/release-10-1-3.spec.ts` (every cell of which is the dock's) and the overlay files the dock imports (`index.ts`, `participation.ts` for `useHoldToken`, `isTeleportedTarget.ts`) are the same blobs in both trees; `outside.ts` changes in its doc comment only, and `DockTrigger`'s `DropdownMenuTrigger.vue` does not change. `resolve.sh` prints whichever of the two trees fits the merge's heads (`want()`).

## Readings

Round 4's, read 2026-12-03 from 00:50, on the merge (`trees/merge-r3`: round 3's clone, its merge aborted with `git -C` on the clone's own path and run again, then `resolve.sh`; the resolved index above, uncommitted, `node_modules` a link to the main checkout's) and, for the cells that should be RED, on rc.3 (`trees/r3-rc3`: round 3's clone at `release/11.2.0`'s head `d515ec44b`, with only the merge's spec and hover file copied in, so its cells read rc.3's dock). Every run went through `~/.claude/guard/guarded`, the WebKit runs under `--exclusive webkit`; Vitest with `--maxWorkers=2`, Playwright with one worker, headless, one browser per run and a context per cell, each closed in a `finally`. Engines: Playwright's Chromium headless shell and Playwright's WebKit. Playwright's WebKit is not Safari, and nothing here is a reading of Safari. Tools in `tools/build-r4/` (the probes and harness are the round-3 critic's, their two targets moved to this round's pages), logs and JSON in `readings/build-r4/`; `tools/build-r4/chain.sh` ran each set in order (`chain-a.log`, `chain-chromium.log`, `chain-webkit.log` give each step's start, end and exit). Once the browser chains were done, `tools/build-r4/reread-953.sh` aborted the clone's merge, ran it again against `7d760cd54`, staged it with `resolve.sh` (`953beac7`, "MERGE.md's"; `remerge-953.log`) and read the units and vue-tsc on it (`chain-b.log`).

**Units.**

| reading | tree | result | should be |
| --- | --- | --- | --- |
| `tests/components/custom/dock/`, whole | merge | 34 files pass; 315 tests pass, 1 expected fail, 1 skipped (`unit-dock-merge.log`). Among them rc.3's `GlassDock.hover-intent.test.ts`, `GlassDock.run-plain.test.ts`, `GlassDock.intent-move.test.ts`, `GlassDock.press-posture.test.ts` and `GlassDock.idle-window.test.ts`, and the merged `GlassDock.persistent-hover.test.ts` | GREEN |
| the merged hover file | round 3's resolution (`e0605c34`) | 14 of 15 pass; the B-1 case fails, "still folded a wait after the move onto the face" (`unit-hover-file-on-r3-resolution.log`) | RED in the B-1 case |
| the merged hover file | rc.3 | 9 of 15 fail: the six of 11.1.4's twelve that read the rule and the three gate cases, the B-1 case among them; the six that read what 11.1.3 already did pass (`unit-hover-file-rc3.log`) | RED |
| the round-3 critic's file (`tools/critic-r3/GlassDock.critic-r3.test.ts`, 17 cases) | merge | 15 pass, B-1's case "a still enter, then a press on the persistent seat" among them (RED on round 3's resolution and on rc.3 in the critic's reading). 2 fail, each as it should: "a press dock opened by `expand()`, with no hold taken: folded after three idle windows" asserts the line B-2 corrects, and the dock stays open, which the README now says; "an empty summary: a press on its seat inside the wait" is 11.1.4's behaviour, which the merge carries (`ROOT.md`, round 4, note 1) (`unit-critic-r3-merge.log`) | GREEN but those two |
| round 3's open-hold file (`tools/build-r3/GlassDock.open-hold.r3.test.ts`) | merge | 4 of 4 (`unit-open-hold-merge.log`) | GREEN |
| the press line, claim by claim (`tools/build-r4/GlassDock.press-line.r4.test.ts`) | merge | 6 of 6: mounted `"open"`, folded 100 ms past one window and open 100 ms inside it; opened by `expand()` alone, open after three windows; opened by `expand()`, held and let go, folded 100 ms past a grace and one window after `release()`; two holds, open three windows after the first `release()` and folded a grace and one window after the second; mounted open and held, open after three windows; opened by a press on the face, pinned, open three windows after a `release()` (`unit-press-line-merge.log`) | GREEN |
| `tests/components/custom/dock/`, whole | `953beac7` (the merge with the leave fix) | 34 files pass; 315 tests pass, 1 expected fail, 1 skipped (`unit-dock-953.log`) | GREEN |
| the leave fix's four files (`held-leave.test.ts`, `leaving-popper.test.ts`, `popover.contract.test.ts`, `sheet/sheet-root.test.ts`) | `953beac7` | 4 files, 31 of 31 (`unit-leave-953.log`) | GREEN |

Each copied file went into the tree's dock tests for its run and was removed after it.

**vue-tsc** on the merge (`vue-tsc-merge.log`): `-p tsconfig.src.json` and `-p tsconfig.json` exit 0. `-p tsconfig.test.json` exits 2 with two errors, both in `tests/components/fourier-field/FourierField.smoke.test.ts`, which imports the package by its own name (`@mkbabb/glass-ui/fourier-math`), unresolved without a build. On `953beac7` the same: exit 0, exit 0, and exit 2 with those two errors alone (`vue-tsc-953.log`). They are the two errors round 2 read on 11.1.3 and on the cure; that file and `tsconfig.test.json` are unchanged from 11.1.3 to rc.3. `tests-visual/` is in no `tsconfig`; Playwright compiled the spec in both engines.

**The intent cells** (`tools/build-r4/probe-intent.mjs`, rc.3's and the round-3 critic's, on a folded dock laid 700 px down the page). Each cell ran in light and dark, with Reduce Motion off and on. rc.3 / the merge:

| cell | Chromium | WebKit |
| --- | --- | --- |
| scroll: `hoverIntent` 300; the face wheeled under a still pointer; a 4 px move | 4/4 / 4/4. Shut with no move; the merge opens 319 to 327 ms after the move | 4/4 / 4/4. Shut with no move; the merge opens 318 to 323 ms after the move |
| scrollEnd: the Mode seat wheeled under the pointer; a move on the seat; then onto the face | 0/4 / 4/4. rc.3 opens after the move on the seat; the merge stays shut there and opens 298 to 307 ms after the face | 0/4 / 4/4. rc.3 opens after the move on the seat; the merge stays shut there and opens 281 to 313 ms after the face |
| flick: the default wait, one move onto the face | 4/4 / 4/4. Open 68 to 79 ms after the enter on the merge | 4/4 / 4/4. Open 100 to 120 ms after the enter on the merge |
| stillPress (B-1): the Mode seat wheeled under a still pointer, a press there with no move, then onto the face | 0/4 / 4/4. One press and shut after it on both; rc.3 never opens; the merge opens 79 to 87 ms after the move began. 11.1.4 (the round-3 critic's page): 4/4, 86 to 104 ms | 0/4 / 4/4. One press and shut after it on both; rc.3 never opens; the merge opens 116 to 138 ms after the move began. 11.1.4: 4/4, 107 to 133 ms |
| ef300: `hoverIntent` 300; onto Mode, 1 s, then onto the face | 0/4 / 4/4. rc.3 opens on the seat; the merge opens 298 to 309 ms after the face | 0/4 / 4/4. rc.3 opens on the seat, 698 to 737 ms before the face; the merge opens 296 to 329 ms after the face |
| fe300: in on the face, onto Mode at 150 ms, 900 ms, a click, back onto the face | 0/4 / 4/4. rc.3 opens on the seat and the click misses Mode; the merge takes one press and opens 301 to 308 ms after the face | 0/4 / 4/4. rc.3 opens on the seat and the click misses Mode; the merge takes one press and opens 301 to 338 ms after the face |
| scrollFaceEnd: `scroll` with a persistent end present | 4/4 / 4/4 | 4/4 / 4/4 |
| emptyScroll: an empty summary, its seat wheeled under the pointer; a 4 px move | 4/4 / 4/4. The merge opens 314 to 319 ms after the move | 4/4 / 4/4. The merge opens 309 to 314 ms after the move |
| pressMoved: a press dock; moved onto the face, then Mode; a click on the face | 4/4 / 4/4 | 4/4 / 4/4 |

**The cure's witnesses** (`tools/build-r4/probe.mjs`: the tracker's 02:03 dock, folded, `collapse="closed"`, the switch and Search in `#persistent-end`). rc.3 / the merge:

| cell | Chromium | WebKit |
| --- | --- | --- |
| rest: onto the switch, 600 ms, a click | 0/4 / 4/4. rc.3 opens 119 to 132 ms after arrival and the click lands on Photographer; on the merge the dock stays folded and the click flips the switch | 0/4 / 4/4. rc.3 opens 59 to 130 ms after arrival and the click lands on Photographer; on the merge the dock stays folded and the click flips the switch |
| slow: onto the switch from 40 px above over about half a second | 0/4 / 4/4. rc.3 opens 402 to 483 ms before arrival | 0/4 / 4/4. rc.3 opens 532 to 694 ms before arrival |
| restSearch: onto Search, a rest, a click | 0/4 / 4/4. rc.3 opens 107 to 141 ms after arrival | 0/4 / 4/4. rc.3 opens 51 to 160 ms after arrival |
| face: onto the folded face | 4/4 / 4/4. Open 110 to 142 ms (rc.3) and 102 to 126 ms (merge) after arrival | 4/4 / 4/4. Open 52 to 133 ms (rc.3) and 53 to 142 ms (merge) after arrival |
| crossEF: the switch 300 ms, then the face | 0/4 / 4/4. rc.3 opens 203 to 222 ms before the move onto the face; the merge opens 92 to 105 ms after it | 0/4 / 4/4. rc.3 opens 205 to 248 ms before the move onto the face; the merge opens 86 to 169 ms after it |
| crossFE: in on the face, onto the switch inside the wait | 0/4 / 4/4 (onto the switch in 8 to 14 ms). rc.3 opens 91 to 106 ms after the enter on the face, under the pointer on the switch | 0/4 / 4/4 (onto the switch in 22 to 51 ms). rc.3 opens 91 to 157 ms after the enter on the face, under the pointer on the switch |
| along: from 40 px left of the dock across the face onto the switch, 12 moves 25 ms apart (no pass line; an 11.2.0 item) | both open before the pointer arrives, 153 to 169 ms (rc.3) and 146 to 160 ms (merge) after the crossing began; the switch moves 445.08 px and the click lands on Photographer | both open before the pointer arrives, 161 to 221 ms (rc.3) and 149 to 225 ms (merge) after the crossing began; the switch moves 445.16 px and the click lands on Photographer |

**The cells whose first act is a press on the switch** (`probe.mjs` again, read after the rest because round 4's change is in a seat's press; `probe-tap-<engine>.log`). rc.3 / the merge:

| cell | Chromium | WebKit |
| --- | --- | --- |
| tap: 390 with touch; a tap on the switch on a fresh page flips the scheme with the dock folded throughout; on a new page a tap on the face opens it and keeps the scheme | 4/4 / 4/4 | not run |
| touchHover: `tap` with the dock forced to `expand-on="hover"` | 4/4 / 4/4 | not run |
| pressDesk: `expand-on="press"` at 1440; a rest on the face, a click on the switch, a click on the face | 4/4 / 4/4 | not run |

**`tests-visual/release-10-1-3.spec.ts`**, whole on the merge and its four 11.1.4 cells on rc.3, in each engine in the four combinations (`tools/build-r4/r1013.config.ts` sets the colour scheme and Reduce Motion; the spec's own reduced-motion describe keeps its setting; `tools/build-r4/r1013-summary.py` reads the reports):

| engine | combination | merge, whole | rc.3, the 11.1.4 cells |
| --- | --- | --- | --- |
| Chromium | light, motion | 62 pass, 2 fail | 4 fail |
| Chromium | light, reduced | 62 pass, 2 fail | 4 fail |
| Chromium | dark, motion | 62 pass, 2 fail | 4 fail |
| Chromium | dark, reduced | 62 pass, 2 fail | 4 fail |
| WebKit | light, motion | 62 pass, 2 skipped | 4 fail |
| WebKit | light, reduced | 62 pass, 2 skipped | 4 fail |
| WebKit | dark, motion | 62 pass, 2 skipped | 4 fail |
| WebKit | dark, reduced | 62 pass, 2 skipped | 4 fail |

On the merge the two Chromium failures are the CDP touch-swipe cells (D-1, "then focus" and "then hover"), which fail at their first assertion ("the swipe dispatched a press with no click"), before any hover, as they did on 11.1.3 and on the cure in round 2 and on the merge in round 3; WebKit skips them (Chromium only). On rc.3 each 11.1.4 cell fails on its first assertion, "frames of a morph under the pointer resting on the seat": the dock opens under a pointer resting on the persistent seat. Reports: `r1013-<engine>-merge-<scheme>-<motion>.json` and `r1013-<engine>-rc3-1114-<scheme>-<motion>.json`. In every run the spec's dev server logs "Build failed with 48 errors" from Vite's dependency scan: it walks every HTML page under `tests-visual/`, and older critics' pages there (`release-10-1-5/critic-10-v1014.html` among them) import trees that are not in the repository. The scan's failure does not stop the server, and the spec's pages load; rc.3's tree logs the same.

**Not run, and why.**

- **Safari.** Not run: no safaridriver, no Simulator, no headed browser in this seat. Playwright's WebKit is an engine build, not the shipping app. A reading of Safari is left to the owner's phone.
- **The whole unit suite.** Only the dock's suites whole (both trees) and, on `953beac7`, the leave fix's four test files. The merge's own change is in the dock's files alone; the leave fix's suites and the rest are read in 11.1.4's own lane.
- **vue-tsc on rc.3 itself.** Not run; round 2 read the same two `tsconfig.test.json` errors on 11.1.3, and that file and `tsconfig.test.json` are unchanged from 11.1.3 to rc.3.
- **The browser cells on `953beac7`.** Not run: the dock's files, the spec, and every file the dock imports are the same blobs as on `61ef5f24`, where they were read.
- **The browser cells on round 3's resolution (`e0605c34`).** No page was built from it; the B-1 path is read there by the unit case (RED), and in the browser on rc.3 (stillPress, 0/4), whose gate and press line are the same.
- **The round-3 critic's `vRest`, `vFace` and `refold`.** Not run again: round 4's code change reaches a seat's press only while the intent is armed and no hover has started, and each of these moves onto the dock before any press. The cells that press a seat first (`tap`, `touchHover`) or under `"press"` (`pressDesk`) were read again in Chromium (above), and `pressMoved`, which presses a seat after a move.
- **`tap`, `touchHover` and `pressDesk` in WebKit.** The run waited for the machine's one WebKit lock from about 02:20 to 03:01, behind other sessions' WebKit runs, and I stopped it before it started a browser (`probe-tap-webkit.log`). They read 4/4 on both trees in Chromium; round 3's critic read them GREEN in WebKit on round 3's merge, and the one line round 4 changes runs on a touch tap of the switch in both engines alike (`onPressStart`, from the root's `pointerdown`).
- **The invitation's preview.** Not loaded this round: `refine` is at 5eb8357, as round 3 read it on 127.0.0.1:4180, and on glass-ui 11.1.3, so round 3's readings stand. The tracker was read from its files only; its server was not started or loaded.
