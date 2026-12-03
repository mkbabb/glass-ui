# Merging 11.1.4 into 11.2.0

The dock hover lane's build seat, rounds 3 to 5, 2026-12-02 and 03. The merge of `release/11.1.2` (11.1.4) into `release/11.2.0` (11.2.0-rc.3), resolved in scratch clones and read there. Nothing here is committed or pushed, and no branch was changed. This merge is rc.4's first step, so it carries as few lines as it can.

Round 5 cures round 4's critic's two blocking items (`critique.md`, round 4):

- **B-1.** On a dock whose summary is empty, a seat pressed under a still pointer opened the dock at the next small move on that seat. One line in `followHover` cures it (below).
- **B-2.** The 10.1.3 spec's rows "with Reduce Motion on" in rounds 3 and 4 ran with it off. Those rows are corrected (Readings, below), and the spec is read again with Reduce Motion carried as a context option, against 11.1.4.

It also takes the critic's notes 1 (the seat-press block as one line) and 4 (the `hoverIntent` prop's doc). The rest stands as round 4 left it.

## The two heads

Read at 05:27 on 2026-12-03, before the round's first tree, and again at 08:32, after the last reading:

| branch | head | what it adds over the merge base (`330a187a5`, v11.1.3) that the merge meets |
| --- | --- | --- |
| `release/11.2.0` | `d515ec44b` (tagged `v11.2.0-rc.3`; rc.3's version at `e595e20db`, then its bundle-ratchet rebind) | rc.2's merge of 11.1.3 and rc.3's rows. In `src/components/dock/`: `run="plain"`, the `hoverIntent` prop (its timer reads the prop), and the hover intent that counts from a pointer move (the root's `pointerenter` and `pointermove`, a page-wide record of where the pointer last stood, `intentArmed`, and its own `startHoverIntent`, which arms the timer). |
| `release/11.1.2` | `7d760cd54` (tagged `v11.1.4`, the tag made at 05:48) | The fix `da59e2d5d` (`cure.patch` byte for byte): a folded dock stays folded while the pointer rests on its persistent end (`hoverArmed`, `pointerAt`, `onPersistentPart`, `followHover`, the root's `mouseover` and `mousemove`, and its own `startHoverIntent`, the timer moved out of `onMouseEnter`). Then 11.1.4's version (`f47c6a164`), a ratchet rebind (`dc0b47007`), the overlay's leave fix (`c55b2add5`: a leaving list, menu, popover or sheet takes no keys or presses, holds its place and sends leave-finished after its last painted frame), its CHANGELOG lines (`8e2f0fbab`) and a second rebind (`7d760cd54`). The leave fix touches no dock file. |

The ratchet commits change `.bundle-ratchet` only, and the resolution takes `release/11.2.0`'s side of it, so merging `f47c6a164` or `dc0b47007` gives the same tree. Merging into `e595e20db` instead of `d515ec44b` gives a tree that differs in `.bundle-ratchet` alone.

## What conflicted

`git merge --no-commit --no-ff release/11.1.2` on `release/11.2.0` at `d515ec44b`, at either 11.1.4 head (`readings/build-r5/setup-merge.log`, `tree-both.log`):

| file | how git left it | resolution |
| --- | --- | --- |
| `src/components/dock/composables/useDockState.ts` | five conflicted hunks: `onMouseEnter`'s doc line in `UseDockStateReturn`, the root's listener adds, its listener removes, `syncDerived`'s line, and `onMouseEnter`'s body | below |
| `package.json`, `package-lock.json`, `CHANGELOG.md`, `.bundle-ratchet` | conflicted (the version, the CHANGELOG's head, both ratchet values) | `release/11.2.0`'s side, for the orchestrator (`git checkout HEAD --`) |
| `src/components/dock/README.md` | merged cleanly: 11.1.4's sentences in the persistent-seat contract beside rc.3's `hoverIntent` paragraphs | edited (below) |
| `tests-visual/release-10-1-3.spec.ts` | merged cleanly: 11.1.4's version (rc.3 does not touch it) | kept as merged |
| `tests/components/custom/dock/GlassDock.persistent-hover.test.ts` | added by 11.1.4 | edited (below) |
| `src/components/dock/composables/useDockShellProps.ts` | not in 11.1.4; rc.3's version | two doc comments edited (below) |
| the leave fix's 17 files (against `7d760cd54`) | merged cleanly | kept as merged |

## The resolution in `useDockState.ts`

One timer and one gate, with distinct names, and the gate in front of the cure:

- **The timer is the cure's `startHoverIntent()`**, where 11.1.4 put it, with `hoverIntent`'s delay (`typeof hoverIntent === "number" ? hoverIntent : hoverIntent.value`, the expression rc.3 wrote) and rc.3's comment on the sweep. `followHover()` is the only caller, as on 11.1.4.
- **The gate is rc.3's `startHoverIntent`, renamed `startHover(e)`.** rc.3's `onPointerEnter` calls it for a pointer that moved into the dock, and `onPointerMove` calls it for the first real move after a still enter, as before. Where it set the timer, it now takes the point from the pointer event itself (`clientX`, `clientY`) into the cure's `pointerAt`, sets the cure's `hoverArmed` and calls `followHover()`. In Chromium's order, the one the Pointer Events specification gives, the `pointerenter` comes before the compatibility `mouseover`, so the persistent part is read at the enter's own point. Called with no point, `followHover()` would start the wait until the `mouseover` that followed dropped it (round 1's critic, note 2). In Playwright WebKit's order the `mouseover` comes first, records its point and follows nothing, since the hover has not started.
- **`followHover()`, `onPersistentPart()`, `onMouseMoveInside()` and the cure's block comment stand**, with one line changed in `followHover()` (B-1, below). The comment's second paragraph says where the point comes from (the move that starts the hover, then the mouse's moves), and "no `#collapsed`" reads "an empty summary", which is what the code tests. The `pointerAt &&` tests in `followHover()` can no longer see a null, since `hoverArmed` is set only by `startHover`, which sets `pointerAt` first (round 3's critic, note 2). They stay: `pointerAt` is typed nullable, and the first test is what narrows it for `onPersistentPart`.
- **An empty summary's seat claim (round 5, B-1).** `followHover()` ended the seat's claim (`seatAct = false`) at any point off a persistent part. `onPersistentPart()` is false everywhere on a dock whose summary is empty, so on such a dock any move after a seat's press ended the claim, and the wait it then started opened the dock under the pointer on the seat it had pressed. 11.1.4 shipped that for a press inside the 60 ms wait of a moved enter (round 3's critic, note 1). Round 4's seat press kept the intent's arm, which gave the same lines a second path: a still enter, a press at any time, then a small move. On 11.1.3 and rc.3 the claim lasts until the pointer leaves the dock or presses elsewhere. The line now leaves the claim alone on an empty summary:

  ```ts
  if (pointerAt && !press && rootEl.value?.dataset.summary !== "empty") seatAct = false;
  ```

  So on such a dock the claim ends where it did on 11.1.3 and rc.3, at a leave or a press elsewhere, and a hover with no press opens the dock as before (the wait is still started there; the timer reads `seatAct`). On a dock with a face the line does what it did: a pointer that pressed a seat and then moves onto the face is hovering the dock. The block comment's last sentence says so: "a hover anywhere on it opens it, and a seat's press holds it folded until the pointer leaves or presses elsewhere, as before."

  The round-4 critic's form (`tools/critic-r4/fix-empty-claim.diff`: the empty test moved out of `onPersistentPart()` and kept for the wait alone, the claim ended only off the regions' parts) cures both paths too, in three lines. The one line is smaller, and it is rc.3's claim on one more path. A region's part runs out to the dock's edge nearer it, so a lone `#persistent-end` region's part takes one of the dock's two pads and leaves the other. On the witness page both pads are 8 px, the tie goes to the start, and the pad after the region is off its part. On the critic's form a press on the seat and then a move onto that pad ends the claim and opens the dock, 65 to 71 ms after the move in Chromium; on rc.3 and on this line it stays folded until the pointer leaves (unit and browser readings, below).
- **`onPressStart()`: a seat's press keeps the intent's arm** (round 4's B-1; one line since round 5, the critic's note 1). On 11.1.3, 11.1.4 and rc.3, `onPressStart` runs `if (seatAct) clearHoverIntent();` to drop a running wait when a persistent seat is pressed. rc.3's move gate (300a377b1) added `intentArmed = false` to `clearHoverIntent()`, so on rc.3 the same line also dropped the arm. After a still enter the arm is the only thing that will start the hover, so a press on the seat before the first move kept the dock folded until the pointer left and came back. The line now reads:

  ```ts
  // A seat's press drops a running wait. No wait runs while the intent is armed,
  // so the arm stays: a move onto the face after it is a hover.
  if (seatAct && hoverIntentTimer) clearHoverIntent();
  ```

  A wait runs only once the hover has started, and `startHover` has disarmed the intent by then, so with a timer running `clearHoverIntent()` clears the timer alone, as round 4's four lines did. Against rc.3 it is one line changed under a two-line comment. The dock suites with both critics' files read the same with the four lines and with the one (Readings).
- **`onMouseEnter()` is rc.3's**, with one change: it arms the intent for an enter the root's `pointerenter` did not see only when neither the intent is armed nor the hover started (`!intentArmed && !hoverArmed`; rc.3 tested `!hoverIntentTimer`). After the gate has passed on a persistent region no timer runs, and rc.3's test would have armed the intent again. The cure's own `onMouseEnter` (arm the hover and follow it) cannot stand as it was: it ran on every `mouseenter`, so it would open a dock scrolled under a still pointer, which is what rc.3's gate exists to stop. The gate does its work.
- **The listener block** carries both pairs: rc.3's `pointerenter` and `pointermove`, then 11.1.4's `mouseover` and `mousemove`, and their removals.
- **`syncDerived()`** clears each flag when the dock opens: `intentArmed` and `hoverArmed`, one line each, under one comment.
- **`onMouseLeave()`** merged cleanly: 11.1.4's two lines (`hoverArmed = false`, `pointerAt = null`) before rc.3's body.
- **Doc lines.** `onMouseEnter`'s doc in `UseDockStateReturn` is rc.3's with the cure's clause added; rc.3's "starts the dwell" in THE INTENT COUNTS FROM A MOVE reads "starts the hover". The `expandOn` option's doc carries the press line (below).

Against `release/11.2.0` the file gains 112 lines and loses 30 (round 4: 114 and 30); against `release/11.1.2` it differs by rc.3's whole intent work (179 and 35). No exported name, prop, emit, slot or signature changes; no public type changes but doc comments.

## The README and the prop docs

- **Both hover rules once**, in the paragraph after the `collapse` list. A pointer opens a collapsed dock once it has moved into or inside it and stayed on the folded face, or the plate around the face, for `hoverIntent`. A dock scrolled under a still pointer stays closed until the pointer moves. A pointer resting on the persistent seats, or the plate around them, leaves the dock folded, and a move from there onto the face starts the wait. A dock whose folded face is its persistent seats (an empty summary) opens on a hover anywhere on it. rc.3's second `hoverIntent` paragraph (which said the count again) and 11.1.4's sentences in the persistent-seat contract are folded into it. "No `collapsed` slot" reads "an empty summary" (round 2's critic, note 5). The contract's line "A press on a persistent seat is the seat's own act: it never expands the dock, by any pointer" stands, and B-1's line keeps it true on an empty summary.
- **The press line** (the wedding session's 21:24 answer, which keeps the idle window under `"press"`; corrected in round 4). The window is armed only at the mount of a dock mounted open and by the `release()` that lets the last hold go; `expand()` arms none. The README reads:

  > `expandOn="press"` opens only on a press or Enter/Space on the collapsed summary, pinned; hover and focus are inert, and Escape, a press outside or focus leaving the dock closes it. Use it where a page carries many docks (one per figure). Under it, a dock open without a press folds on the idle window only where the window is armed: one window after mount for a dock mounted `"open"`, and a short grace and one window after the `release()` that lets its last hold go. `expand()` arms no window, and `keepOpen()` holds the dock open.
- **`useDockShellProps.ts`.** The `expandOn` doc says hover and focus are inert under `"press"` and that "a dock open without a press folds on the idle window only once its mount (`collapse: "open"`) or a `release()` arms it; `expand()` arms nothing". The `hoverIntent` doc (round 5, the critic's note 4) said the wait was "counted from its move into the dock", which is wrong for an enter on the persistent end. It now reads: "how long, in ms, a pointer stays on a collapsed dock's face before the hover opens it (default `HOVER_INTENT_MS`, 60), counted from the move that puts it there: into the dock, inside it when the dock came under a still pointer, or off the persistent seats." 12 lines in and 9 out against rc.3, as in round 4.
- **`useDockState.ts`**, the `expandOn` option: "a dock open without a press folds on the idle window only once the mount (`initialExpanded`) or a `release()` arms it, never after `expand()` alone".

## The unit file

`GlassDock.persistent-hover.test.ts`: 11.1.4's twelve cases, kept; 16 cases, 124 lines in and 33 out against 11.1.4's file.

- On fake timers (round 2's critic, note 3): `wait` advances the clock, so the 30 ms margins before "open before the wait" no longer race a loaded machine. `pastMount` advances one millisecond (Vue drops a DOM event stamped in the millisecond its listener was attached; the fake clock moves `Date` too).
- Each enter is a move, as an engine sends it: a page-level `pointermove` 80 px above the point (where the pointer last stood), then the root's `pointerenter` at the point, then the mouse events as before. The vertical case sends the same before its `mouseover`.
- Four cases read the gate in front of the cure:
  - a `pointerenter` on the switch with no mouse event after it starts no wait (the point is the enter's own);
  - a dock come under a still pointer on the switch stays folded through the pointer's first move there, and opens a wait after the move onto the face;
  - (round 4) a dock come under a still pointer on the switch, its switch pressed before any move, acts once, stays folded, and opens a wait after the pointer moves onto the face;
  - (round 5, B-1) a dock with an empty summary come under a still pointer on its seat, the seat pressed and then a 4 px move on it: one press, and folded six waits later.

## `resolve.sh`

`merge/resolve.sh <absolute path of the tree>`, run in a tree on `release/11.2.0` in which `git merge --no-commit release/11.1.2` has just run. It refuses a path that does not exist, is not a tree's top or has no merge in progress, and it refuses `/Users/mkbabb/Programming/glass-ui` itself. It checks the blob of each resolved file on both sides (`HEAD` and `MERGE_HEAD`) against the ones this resolution was written for, and stops if either has moved; neither side's blobs have moved since round 3. It copies the four resolved files in, runs `git checkout HEAD --` for the four orchestrator files, `git add`s them, checks that nothing is left unmerged, and prints the staged stat and the index's tree hash beside the one below. It never commits. Its only `cd`s are the two inside command substitutions that make its own folder's and the tree's paths absolute, each chained with `&&` under `set -euo pipefail`.

**The merged tree, with `release/11.1.2` at `7d760cd54`: `8d0b0c16b2cf2dc03487ced2f5aaa632b13c809a`** (staged against `d515ec44b`: 22 files, 1710 lines added, 258 removed). It differs from round 4's `953beac7` in three blobs only: `useDockState.ts`, `useDockShellProps.ts` and the hover file (`readings/build-r5/tree-r4-r5.log`).

**With `release/11.1.2` at `dc0b47007` or `f47c6a164` (before the leave fix): `c1984c0964c19bdcd71a2f37861dca8e6c1c8784`** (5 files, 593 lines added, 66 removed). It differs from `8d0b0c16` in the leave fix's 17 files alone. The dock's files, its tests, `tests-visual/release-10-1-3.spec.ts` and the overlay files the dock imports (`index.ts`, `participation.ts` for `useHoldToken`, `isTeleportedTarget.ts`) are the same blobs in both trees; `outside.ts` changes in its doc comment only.

`resolve.sh` prints whichever tree fits the merge's heads (`want()`); round 3's `e0605c34` and round 4's `61ef5f24` and `953beac7` are gone from it. I replayed it in a fresh scratch clone (`trees/r5-replay`: `tools/build-r5/setup.sh`, then `tools/build-r5/replay.sh`). The merge against `7d760cd54` printed `8d0b0c16` with "MERGE.md's". That merge was aborted and the merge against `dc0b47007` run, which printed `c1984c09` with "MERGE.md's". Then it was aborted again (`readings/build-r5/replay.log`). `tools/build-r5/tree-both.sh` gives the same two trees by `git merge-tree` and a throwaway index, `c1984c09` for `f47c6a164` too (`tree-both.log`).

## Readings

Round 5's, read 2026-12-03 from 05:36. Three scratch clones, each made by `tools/build-r5/setup.sh` (a `git clone --shared --no-checkout` of the main checkout, `docs/` out of its sparse checkout, `node_modules` a link to the main checkout's):

- `trees/r5-merge`: `release/11.2.0` at `d515ec44b`, `git merge --no-commit --no-ff 7d760cd54`, then `resolve.sh`; the tree `8d0b0c16`, staged and not committed;
- `trees/r5-rc3`: `d515ec44b`;
- `trees/r5-1114`: `7d760cd54`.

The witness pages `trees/r5-page-{merge,rc3,1114}` were built from each by `tools/build-r5/build-witness.sh`, with the round-4 critic's harness unchanged. Every run went through `~/.claude/guard/guarded`, the WebKit runs under `--exclusive webkit`. Vitest ran with `--maxWorkers=2`, and Playwright with one worker, headless, one browser per run and a context per cell, each closed in a `finally`. The engines are Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Playwright's WebKit is not Safari, and nothing here is a reading of Safari. Tools are in `tools/build-r5/`; `chain.sh` ran each set, and `rest.sh`, then `rest2.sh` and `rest3.sh`, queued the later ones. Logs and JSON are in `readings/build-r5/`, each set's steps with their start, end and exit in `chain-<set>.log`.

**Units.**

| reading | tree | result | should be |
| --- | --- | --- | --- |
| the dock suites whole, with the round-3 and round-4 critics' files (346 cases) | merge | 36 files; 342 pass, 1 expected fail, 1 skipped, 2 fail (`unit-dock-merge.log`). The two: the round-3 critic's "a press dock opened by `expand()`, with no hold taken: folded after three idle windows", which asserts the press line round 4 corrected, and the round-4 critic's note-3 reading, RED on every tree. Both critics' empty-summary cases pass (round 3's 60 ms path, round 4's B-1). Among the files: rc.3's hover-intent, run-plain, intent-move, press-posture and idle-window files, and the merged hover file, 16 of 16 | GREEN but those two |
| the same, with round 4's four-line seat-press block in place of the one line (note 1) | merge | the same: 342 pass, 1 expected fail, 1 skipped, and the same 2 fail (`unit-dock-block.log`) | the same as the line |
| this round's empty-claim file (`tools/build-r5/GlassDock.empty-claim.r5.test.ts`, 6 cases) | merge | 6 of 6 (`unit-r5-merge.log`). On an empty summary: a still enter, a press on the seat and a small move on it; a moved enter, a press inside the wait and a small move; a still enter, a press and a move onto the plate off the seat's part: each folded six waits later. After the press, a leave and a move back in open it a wait later; with no press, the first small move opens it. On a dock with a face: a still enter on the switch, a press and a move onto the face open it a wait later | GREEN |
| the same | rc.3 | 5 of 6: the face case fails, rc.3's seat press dropping the arm (round 3's B-1) (`unit-r5-rc3.log`) | GREEN in the five empty-summary cases |
| the same | 11.1.4 | 2 of 6, the leave and the face cases. 11.1.4 opens the dock at a still enter with no move, so the control and both still-enter press cases fail, and the 60 ms path opens under the pointer (`unit-r5-1114.log`) | RED |
| the same, and the merged hover file (22 cases), with round 4's resolved `useDockState.ts` in the clone | round 4's resolution | 4 fail: the empty-claim file's three press cases and the hover file's B-1 case (`unit-r4.log`) | RED in those four |
| the same, with the round-4 critic's form (`tools/critic-r4/fix-empty-claim.py` on round 4's file) | the critic's form | 1 fails: the move onto the plate off the seat's part opens the dock (`unit-formA.log`) | RED in that one |
| the merged hover file | rc.3 | 9 of 16 fail, the nine round 4 named; the new case passes, since rc.3 keeps an empty summary's claim (`unit-hover-file-rc3.log`) | RED but the new case |
| round 4's press-line file and round 3's open-hold file | merge | 10 of 10 (`unit-press-line-open-hold-merge.log`) | GREEN |

Each copied file went into the tree's dock tests for its run and was removed after it. Each variant was written into the clone's file for one run, and then the resolution was put back and checked against the index (`variant-*.log`, `restore-*.log`).

**vue-tsc** on the merge (`vue-tsc-merge.log`): `-p tsconfig.src.json` and `-p tsconfig.json` exit 0. `-p tsconfig.test.json` exits 2 with two errors, both in `tests/components/fourier-field/FourierField.smoke.test.ts`, which imports the package by its own name (`@mkbabb/glass-ui/fourier-math`), unresolved without a build. They are the two errors 11.1.3 has; that file and `tsconfig.test.json` are unchanged from 11.1.3 to rc.3.

**The intent cells** (`tools/build-r5/probe-intent.mjs`: rc.3's and the critics' cells, with two added, on a folded dock laid 700 px down the page). Each cell ran in light and dark, with Reduce Motion off and on. rc.3 / the merge / 11.1.4:

| cell | Chromium | WebKit |
| --- | --- | --- |
| emptyStillPress (B-1): an empty summary, the Mode seat wheeled under a still pointer, 1.2 s, a press there with no move, then a 4 px move on the seat | 4/4 / 4/4 / 0/4. One press, and shut after the move on rc.3 and the merge; 11.1.4 opens with no move. The round-4 critic's page of its form: 4/4 (`chromium-intent-fixR4.json`) | 4/4 / 4/4 / 0/4, as in Chromium. The critic's page: 4/4 (`webkit-intent-fixR4.json`) |
| emptyPressPad (new): the same press, then a move onto the dock's own pad before the seat's region (8 px, inside the dock) | 4/4 / 4/4 / 0/4. Shut after the move on rc.3 and the merge; 11.1.4 opens with no move. The round-4 critic's page of its form (`trees/critic-r4-page-fix`): 4/4, shut, since on its form the region's part runs over this pad | 4/4 / 4/4 / 0/4, as in Chromium. The critic's page: 4/4, as in Chromium |
| emptyPressPadEnd (new): the same, onto the pad after the region (8 px, off its part) | 4/4 / 4/4 / 0/4. Shut after the move on rc.3 and the merge; 11.1.4 opens with no move. The critic's page: 0/4, open 65 to 71 ms after the move (`chromium-intent-padEnd.json`, which reads `emptyPressPad` again on all four pages, as before) | not run (Not run, below) |
| emptyScroll: an empty summary, its seat wheeled under the pointer, no press, a 4 px move | 4/4 / 4/4 / 0/4. Open 306 to 310 ms (rc.3) and 306 to 308 ms (merge) after the move; 11.1.4 opens with no move | 4/4 / 4/4 / 0/4. Open 311 to 321 ms (rc.3) and 312 to 325 ms (merge) after the move |
| stillPress: Mode wheeled under a still pointer, a press there with no move, then onto the face | 0/4 / 4/4 / 4/4. rc.3 never opens; the merge opens 82 to 88 ms after the move began, 11.1.4 80 to 86 | 0/4 / 4/4 / 4/4. The merge opens 86 to 102 ms after the move began, 11.1.4 88 to 94 |
| stillPressSeat: the same, with a 4 px move on the seat first | 0/4 / 4/4 / 4/4. Shut after the move on the seat; the merge opens 76 to 89 ms after the move onto the face began, 11.1.4 83 to 87 | 0/4 / 4/4 / 4/4. 87 to 108 and 84 to 107 |
| scrollEnd: `hoverIntent` 300, Mode wheeled under the pointer, a move on the seat, then onto the face | 0/4 / 4/4 / 0/4. rc.3 opens after the move on the seat; the merge stays shut there and opens 292 to 297 ms after the face; 11.1.4 stays shut on the seat and opens 55 to 56 ms after the face | 0/4 / 4/4 / 0/4. The merge opens 276 to 298 ms after reaching the face, 11.1.4 36 to 50 |
| ef300: `hoverIntent` 300, onto Mode, 1 s, then onto the face | 0/4 / 4/4 / 0/4. rc.3 opens on the seat, 717 to 725 ms before the face; the merge opens 292 to 295 ms after the face, 11.1.4 49 to 57 ms after it | 0/4 / 3/4 / 0/4. rc.3 opens on the seat, 728 to 742 ms before the face; the merge opens 285 to 338 ms after reaching it, and 11.1.4 47 to 73. The merge's one miss (dark, Reduce Motion off) is the cell's 250 ms check: the dock opened 287 ms after the pointer reached the face, and the check, which reads the class after a 250 ms wait in the probe's own process, found it already open. So that check ran at least 287 ms after the pointer reached the face |
| fe300: `hoverIntent` 300, in on the face, onto Mode at 150 ms, 900 ms, a click, back onto the face | 0/4 / 4/4 / 0/4. On rc.3 the dock opens on the seat and the click misses Mode; the merge takes one press and opens 291 to 296 ms after the face; on 11.1.4 the dock opens on the face before the pointer reaches Mode, and the click misses | 0/4 / 4/4 / 0/4. The merge takes one press and opens 279 to 305 ms after the face |

11.1.4 has no `hoverIntent` prop, so its wait in the three 300 ms cells is 60 ms: they fail on the prop, not on the rule.

**The cure's witnesses** (`tools/build-r5/probe.mjs`: the tracker's 02:03 dock, folded, `collapse="closed"`, the switch and Search in `#persistent-end`). rc.3 / the merge / 11.1.4:

| cell | Chromium | WebKit |
| --- | --- | --- |
| rest: onto the switch, 600 ms, a click | 0/4 / 4/4 / 4/4. rc.3 opens 83 to 90 ms after arrival and the click lands on Photographer; on the merge and 11.1.4 the dock stays folded and the click flips the switch | 0/4 / 4/4 / 4/4. rc.3 opens 45 to 75 ms after arrival and the click lands on Photographer; on the merge and 11.1.4 the click flips the switch |
| slow: onto the switch from 40 px above over about half a second | 0/4 / 4/4 / 4/4. rc.3 opens 395 to 437 ms before arrival | 0/4 / 4/4 / 4/4. rc.3 opens 475 to 536 ms before arrival |
| restSearch: onto Search, a rest, a click | 0/4 / 4/4 / 4/4. rc.3 opens 87 to 99 ms after arrival and the click lands on Photographer; on the merge and 11.1.4 one Search press | 0/4 / 4/4 / 4/4. rc.3 opens 48 to 80 ms after arrival |
| crossEF: the switch 300 ms, then the face | 0/4 / 4/4 / 4/4. rc.3 opens 208 to 223 ms before the move onto the face; the merge opens 99 to 104 ms after it, 11.1.4 96 to 109 | 0/4 / 4/4 / 4/4. rc.3 opens 229 to 260 ms before the move onto the face; the merge opens 76 to 122 ms after it, 11.1.4 78 to 124 |
| crossFE: in on the face, onto the switch inside the wait | 0/4 / 4/4 / 4/4 (onto the switch in 8 to 28 ms). rc.3 opens 98 to 112 ms after the enter on the face, under the pointer on the switch | 0/4 / 4/4 / 4/4 (onto the switch in 18 to 34 ms). rc.3 opens 78 to 113 ms after the enter on the face |
| face: onto the folded face | 4/4 / 4/4 / 4/4. Open 85 to 94 ms (rc.3), 81 to 92 ms (merge) and 86 to 90 ms (11.1.4) after arrival | 4/4 / 4/4 / 4/4. Open 44 to 77 ms (rc.3), 45 to 71 ms (merge) and 45 to 76 ms (11.1.4) after arrival |

**`tests-visual/release-10-1-3.spec.ts`**, whole, one worker, with `tools/build-r5/r1013.config.ts`, which carries Reduce Motion in `contextOptions` (reports `r1013-<engine>-<tree>-<scheme>-<motion>.json`; `r1013-summary.py` and `ctx-compare.py` read them):

| engine | run | the merge | 11.1.4 |
| --- | --- | --- | --- |
| Chromium | light, Reduce Motion off | 62 pass, 2 fail | not run |
| Chromium | dark, Reduce Motion off | 62 pass, 2 fail | not run |
| Chromium | light, Reduce Motion on | 28 pass, 26 fail, 10 time out | the same, all 64 cells alike |
| Chromium | dark, Reduce Motion on | 28 pass, 26 fail, 10 time out | the same, all 64 cells alike |
| WebKit | light, Reduce Motion off | 62 pass, 2 skipped | not run |
| WebKit | light, Reduce Motion on | 28 pass, 24 fail, 10 time out, 2 skipped | the same, all 64 cells alike |
| WebKit | dark, Reduce Motion off and on | not run | not run |

With Reduce Motion off, the two Chromium failures are the D-1 CDP touch-swipe cells, which fail at their first assertion ("the swipe dispatched a press with no click") before any hover, as on 11.1.3 and on every merge before this one; WebKit skips them (Chromium only). In WebKit's light run with Reduce Motion off the four D-2 collapse cells pass, 3.8 s each, the right-anchored one among them, which read RED once in the round-4 critic's runs (its note 6). WebKit's dark runs were not read (Not run, below).

With Reduce Motion on, the spec's motion cells fail on every tree: the dock jumps where they assert a morph. So the row that tells anything is the comparison with 11.1.4, cell by cell. For these runs each cell's limit was cut from 60 s to 20 s. The longest passing cell took 3.4 s, and the ten cells that time out wait for a frame mid-travel that a jump never paints; they timed out at 60 s in the round-4 critic's runs too. In Chromium the merge and 11.1.4 agree in all 64 cells in light and in dark, and the merge's light run agrees cell for cell with the round-4 critic's on `953beac7` (`readings/critic-r4/r1013ctx-chromium-merge-light-reduce.json`). In WebKit, in light, the merge and 11.1.4 agree in all 64 cells too, and the merge's run agrees with Chromium's in every cell but the two swipe cells, which WebKit skips; its longest passing cell took 3.6 s. Of the 36 cells that do not pass, 24 assert a morph ("the hover armed a morph" 8, "the click-away armed a morph" 4, "the hover morphed" 4, "the reversal morphed" 3, "the expand morphed" 3, "the legs morphed" 2), 10 time out, and 2 are the swipe cells. The 28 that pass include the four 11.1.4 cells (the rest on the persistent seat) and D-3. Under Reduce Motion the merge reads as 11.1.4 does. The spec's harness gives every dock a filled summary, so round 5's `followHover` line reaches none of its cells.

**Round 4's readings that stand.** The tree `8d0b0c16` differs from round 4's `953beac7` in `useDockState.ts`, `useDockShellProps.ts` (a doc comment) and the hover file alone. In `useDockState.ts` it differs in the one line of `onPressStart` (the same code by the invariant above, and the same results in the dock suites), the one line of `followHover` (reached only on an empty summary), and two comments. Round 4's readings of paths that reach neither are not taken again, and they stand as `MERGE.md` gave them at 3f8a5434e:

- the cells whose first act is a press on the switch: `tap`, `touchHover` and `pressDesk`, 4/4 on both trees in Chromium (the tracker's dock has a face);
- the intent cells `scroll`, `flick`, `scrollFaceEnd` and `pressMoved`, 4/4 on both trees in both engines, and `along`, which opens before the pointer reaches the switch on rc.3 and on the merge alike (11.2.0's list);
- the leave fix's four test files on `953beac7`: 31 of 31. Their files and every file they import are the same blobs in `8d0b0c16`.

Round 4's spec table is corrected (B-2). Its rows ran as follows:

| engine | run as labelled | what ran | merge, whole | rc.3, the 11.1.4 cells |
| --- | --- | --- | --- | --- |
| Chromium | light, motion | light, Reduce Motion off | 62 pass, 2 fail | 4 fail |
| Chromium | light, reduced | light, Reduce Motion off | 62 pass, 2 fail | 4 fail |
| Chromium | dark, motion | dark, Reduce Motion off | 62 pass, 2 fail | 4 fail |
| Chromium | dark, reduced | dark, Reduce Motion off | 62 pass, 2 fail | 4 fail |
| WebKit | light, motion | light, Reduce Motion off | 62 pass, 2 skipped | 4 fail |
| WebKit | light, reduced | light, Reduce Motion off | 62 pass, 2 skipped | 4 fail |
| WebKit | dark, motion | dark, Reduce Motion off | 62 pass, 2 skipped | 4 fail |
| WebKit | dark, reduced | dark, Reduce Motion off | 62 pass, 2 skipped | 4 fail |

In every one of those runs the spec's own D-3 describe ran with Reduce Motion on, since it sets `contextOptions` itself. Round 3's table (`readings/build-r3/`) ran the same way.

**Not run, and why.**

- **Safari.** Not run: no safaridriver, no Simulator, no headed browser in this seat. Playwright's WebKit is an engine build, not the shipping app. A reading of Safari is left to the owner's phone.
- **The whole unit suite.** Only the dock's suites whole, with both critics' files, and the files named above. Round 5 changes the dock's files alone; the leave fix's suites were read on `953beac7`, whose files for them are the same blobs.
- **vue-tsc on rc.3 itself.** Not run, as in round 4: the two `tsconfig.test.json` errors are 11.1.3's, and that file and `tsconfig.test.json` are unchanged from 11.1.3 to rc.3.
- **The cells round 5's lines do not reach.** `tap`, `touchHover`, `pressDesk`, `scroll`, `flick`, `scrollFaceEnd`, `pressMoved` and `along`, and the round-4 critic's `vRest`, `vFace`, `refold` and `stillFace`, were not read again. Each runs on a dock with a face, where the `followHover` line does what it did, and the `onPressStart` line is round 4's code in one line. Round 4's readings stand (above), and the round-4 critic read them on `953beac7` in both engines.
- **The 10.1.3 spec on rc.3**, and on 11.1.4 with Reduce Motion off. Not run: round 4's rc.3 reports stand for Reduce Motion off (its four 11.1.4 cells RED), and the merge's runs with it off read as round 4's did. Under Reduce Motion the comparison that tells anything is with 11.1.4, which was read.
- **The 10.1.3 spec in WebKit in dark, and `emptyPressPadEnd` in WebKit.** Not run. The machine's one WebKit lock was held by other sessions' runs through the round, and each WebKit step here waited 8 to 23 minutes for it. The last queue (`rest2.sh`, then `rest3.sh`) started no step after 08:15. Its dark run with Reduce Motion off had waited 20 minutes for the lock when I stopped it at 08:32, before any browser started; the dark runs with Reduce Motion on, on the merge and on 11.1.4, and the WebKit far-pad cell were then past 08:15 and were not started (`chain-rest2.log`). An earlier queue (`rest.sh`) was stopped the same way at 07:11, its dark run waiting from 07:01 (`chain-spec-webkit.log`). Nothing was retried. The dark runs are read in Chromium, and WebKit's light runs agree with Chromium's.
- **The consumers.** Not read again. The `followHover` line acts only on a folded hover dock with an empty summary and a persistent seat, and round 4's read found none: the tracker's docks never fold, the invitation's folding dock has no persistent slot, and its other dock never folds. The invitation's preview was not loaded, and no server of either was started.
