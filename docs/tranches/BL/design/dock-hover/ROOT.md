# Dock hover: roots and cure

Rooted 2026-12-02 and 03 by the build seat (claude-opus-5-5), rounds 1 to 5. 11.1.4 carries the cure and, since 01:44 on 2026-12-03, the overlay's leave fix; 11.2.0 takes both by the merge in `merge/`.

The owner, 2026-12-02 00:40 to 00:43, relayed verbatim by the wedding session:

> (A) if you go to hover over the dock's darkmode toggle when collapsed, it should stay collapsed and allow you to toggle--if you hover elsewhere, it should expand--communicate with glass-ui

said of the tracker's dock (`NavDock.vue`: folded at rest, `collapse="closed"`, the dark-mode switch in `#persistent-end`), and

> (B) the dock shifts down on hover, too, communicate with glass-ui;

said of the invitation's dock, which never folds (`:collapse="false"`).

## Round 5

Round 4's critic (`critique.md`, round 4) held round 4 after fixes: round 3's two items cured, the replay and the resolution as the record gives them, the cure's witnesses and the intent cells as read, every claim of the note true against the consumers' files. It blocked the round on two items, one in the merge (B-1) and one in the record (B-2). Each is cured here at its root, and the critic's notes 1 and 4 are taken. The rest stands as round 4 left it.

**Where the branches stand** (read at 05:27 on 2026-12-03, before the round's first tree, and again at 08:32, after the last reading): `release/11.2.0` at `d515ec44b`, now tagged `v11.2.0-rc.3` (the tag made at 04:35); `release/11.1.2` at `7d760cd54`, tagged `v11.1.4` at 05:48, after the first read. Neither branch moved during the round.

| item | root | cure |
| --- | --- | --- |
| B-1. On a dock whose summary is empty, a seat pressed under a still pointer opened the dock at the next small move on that seat, where rc.3 keeps it folded | Two lines met. `followHover` (11.1.4's) ended the seat's claim at any point off a persistent part, and `onPersistentPart` is false everywhere on an empty summary, so on such a dock any move after a seat's press ended the claim and started the wait. 11.1.4 reached that only by a press inside the 60 ms wait of a moved enter (round 3's critic, note 1), and the merge carried it. Round 4's seat press kept the intent's arm, so after a still enter and a press at any time, the first move started the hover and reached the same line. | One line in `followHover`: on an empty summary a move no longer ends the claim (`if (pointerAt && !press && rootEl.value?.dataset.summary !== "empty") seatAct = false;`). On such a dock the claim lasts until the pointer leaves or presses elsewhere, on both paths, as on 11.1.3 and rc.3, and a hover with no press still opens it. The cure's block comment says so in its last sentence. The critic's three-line form cures both paths too. On one more path it opens the dock where rc.3 and this line keep it folded: a press on the seat, then a move onto the dock's own 8 px pad after the seat's region, which the region's part does not reach. A new case in the merged hover file reads B-1's path, and 11.2.0's list loses the item. |
| B-2. The 10.1.3 spec's rows "with Reduce Motion on" in rounds 3 and 4 ran with it off | The configs (`tools/build-r3/r1013.config.ts`, `tools/build-r4/r1013.config.ts`) passed the setting as `use.reducedMotion`. Playwright 1.61.1 has no such option and drops it without a word; only `contextOptions.reducedMotion` applies it, as the spec's own D-3 describe says and does. Neither round read whether the setting reached the page; the colour scheme, set on the same line, did. | Rounds 3's and 4's spec lines (below) and `merge/MERGE.md`'s table say what ran: light and dark, each twice, with Reduce Motion off. The spec is read again here with the setting in `contextOptions` (`tools/build-r5/r1013.config.ts`), the merge against 11.1.4 cell by cell, since under Reduce Motion the spec's morph cells fail on every tree. |

The critic's notes taken:

- **1.** The seat-press block is the one line `if (seatAct && hoverIntentTimer) clearHoverIntent();`, under a two-line comment that says why it keeps the arm: no wait runs while the intent is armed. The dock suites with both critics' files read the same with the block and with the line.
- **4.** The `hoverIntent` prop's doc counts the wait "from the move that puts it there: into the dock, inside it when the dock came under a still pointer, or off the persistent seats".

Notes 2, 3, 5 and 6 stand as the critic left them. Note 3's path joins 11.2.0's last item (below). Note 6's WebKit D-2 cell is read again in this round's spec runs (below).

### The merge, round 5

`merge/resolve.sh` keeps round 4's checks and steps. Its blob checks pass unchanged, since neither side of the four resolved files has moved since round 3. Three of the resolved files changed this round: `useDockState.ts` (the `followHover` line, the `onPressStart` line and two comments), `useDockShellProps.ts` (the `hoverIntent` doc) and the hover file (one case).

- With `release/11.1.2` at `7d760cd54` the merged tree is **`8d0b0c16b2cf2dc03487ced2f5aaa632b13c809a`** (22 files, 1710 lines added and 258 removed against `d515ec44b`). It differs from round 4's `953beac7` in those three blobs alone (`readings/build-r5/tree-r4-r5.log`).
- With `dc0b47007` or `f47c6a164` it is **`c1984c0964c19bdcd71a2f37861dca8e6c1c8784`** (5 files, 593 and 66).
- `useDockState.ts` is +112 −30 against rc.3.

I replayed it in a fresh scratch clone (`trees/r5-replay`, a `git clone --shared --no-checkout` of the main checkout, with `tools/build-r5/replay.sh`): first against `7d760cd54`, then aborted and run against `dc0b47007`. `resolve.sh` printed each tree with "MERGE.md's" (`readings/build-r5/replay.log`).

**Readings** (in full in `merge/MERGE.md`; logs and JSON in `readings/build-r5/`). Playwright's Chromium headless shell and Playwright's WebKit 26.5, light and dark, Reduce Motion off and on, set in each context (the 10.1.3 spec's too, this round; in WebKit the spec ran in light only). Nothing here is a reading of Safari.

- **Units.** The dock suites with both critics' files, 346 cases: 342 pass, 1 expected fail, 1 skipped. The 2 that fail are the round-3 critic's press-line case (it asserts the line round 4 corrected) and the round-4 critic's note-3 reading, RED on every tree. Both critics' empty-summary cases pass, and the suites read the same with round 4's four-line block (note 1).
- **This round's empty-claim file** (6 cases):
  - the merge, 6 of 6;
  - rc.3, 5 of 6 (its face case is round 3's B-1);
  - 11.1.4, 2 of 6;
  - round 4's resolution fails its three press cases and the hover file's new case;
  - the critic's form fails the pad case alone.
- **Other unit files.** The merged hover file on rc.3: 9 of 16 fail, and the new case passes. Round 4's press-line file and round 3's open-hold file: 10 of 10.
- **vue-tsc** as in round 4: `tsconfig.src.json` and `tsconfig.json` exit 0; `tsconfig.test.json` exits 2 with the two `FourierField.smoke.test.ts` errors 11.1.3 has.
- **B-1 in the browser.** `emptyStillPress` (the critic's cell): rc.3 4/4, the merge 4/4, 11.1.4 0/4 (it opens with no move), and the critic's own page of its form 4/4, in both engines. `emptyPressPad`, onto the pad before the seat's region, the same in both engines: rc.3 and the merge 4/4, 11.1.4 0/4, and the critic's page 4/4, since its region's part covers that pad. `emptyPressPadEnd`, onto the pad after the region: rc.3 and the merge 4/4 in Chromium, and the critic's page 0/4, open 65 to 71 ms after the move; not read in WebKit.
- **The other intent cells.** `stillPress` and `stillPressSeat`: rc.3 0/4, the merge and 11.1.4 4/4, in both engines. `scrollEnd`, `ef300` and `fe300`: rc.3 0/4, the merge 4/4, and 11.1.4 0/4 on its 60 ms wait (it has no `hoverIntent`). In WebKit `ef300` reads 3/4 on the merge: in one combination the dock opened 287 ms after the pointer reached the face, inside the cell's window, and the cell's 250 ms check ran after that and read it open. `emptyScroll`: rc.3 and the merge 4/4, 11.1.4 0/4 (it opens with no move).
- **The cure's witnesses** (rest, slow, restSearch, crossEF, crossFE): rc.3 0/4, and the merge and 11.1.4 4/4, in each cell, in both engines. face reads 4/4 on all three.
- **The 10.1.3 spec**, with Reduce Motion off: on the merge, 62 pass in light and in dark in Chromium, where the 2 swipe cells fail as before, and 62 in light in WebKit, which skips the swipe cells. WebKit's four D-2 cells pass, the one that read RED once in the critic's runs among them (note 6). With Reduce Motion on: 28 pass, 26 fail and 10 time out in Chromium, the merge and 11.1.4 alike in all 64 cells, in light and in dark. In WebKit, in light, 28 pass, 24 fail, 10 time out and 2 are skipped, the merge and 11.1.4 alike in all 64 cells, and the merge as in Chromium in every cell but the two swipe cells. WebKit's dark runs were not read. Every failure but the swipe cells asserts a morph or waits for a frame mid-travel that a jump never paints. Under Reduce Motion the merge reads as 11.1.4 does.
- **Not run** (each reason in `merge/MERGE.md`): Safari, since Playwright's WebKit is not Safari and a reading of Safari is left to the owner's phone; the 10.1.3 spec in WebKit in dark, and `emptyPressPadEnd` in WebKit, because the WebKit lock was held by other sessions' runs (the last queue started nothing after 08:15, and I stopped its dark run at 08:32, after 20 minutes' wait and before any browser started); the spec on rc.3, and on 11.1.4 with Reduce Motion off; the cells round 5's lines do not reach, whose round-4 readings stand; the whole unit suite; vue-tsc on rc.3; the consumers.

### For 11.2.0

This list replaces round 4's (below).

- **The merge of 11.1.4** (`merge/`, `merge/MERGE.md`): the cure and rc.3's hover intent as one timer behind one gate, a seat's press keeping the intent's arm, an empty summary's seat claim as on 11.1.3, the README's hover rules stated once, its press line naming the window's two arms. The orchestrator's files (`package.json`, `package-lock.json`, `CHANGELOG.md`, `.bundle-ratchet`) are left at `release/11.2.0`'s side; the CHANGELOG entry for the merged fix and the bundle-ratchet rebind after the merge are the orchestrator's.
- **`press-idle` stays retired** (round 3, on the wedding session's 21:24 answer): the idle window keeps running under `"press"` after a mount open or a `release()`, because the invitation's fold relies on it, and the README says so. A consumer that wants a press dock open until its own fold holds it with `keepOpen()`.
- **The tracker's detached end** (`FROM-TRACKER.md` section 5): a capsule of the dock's own beside it, one toolbar and one name for the pair, holding its place while the dock folds or opens, a press on it a press inside, and 11.1.4's rule carried to it. Both wedding consumers built the pair as two docks in a centred row, and in both the row moves the capsule when the first dock changes width. The move is a step, not a glide: the dock's box takes its new width in one or two frames while its glass morphs (on the invitation's preview, 262 px at 1440).
- **The along cells' rest-measured wait** (round 2's critic, note 2): a pointer that crosses the face toward the switch in more than one wait opens the dock before it arrives. Taking it away needs the face's wait to measure a rest, starting again on each move; with the merge, those lines are the one timer behind the gate.
- **A dock whose folded face is its persistent seats** (keyframes.js's Play, atlas's crest): whether a hover rule of its own is wanted, if anyone asks.
- **The rule reads where the pointer stands only from pointer and mouse events** (round 1's critic, note 3): a persistent end that moves under a still pointer is read at the next move, and a face carried under a still pointer after a moved enter on the end is read at the engine's boundary `mouseover`, which starts the wait with no move (round 4's critic, note 3; on rc.3 and 11.1.4 alike).

11.1.4 itself keeps the 60 ms path of B-1 (a press on an empty summary's seat inside the wait of a moved enter, then a move on it). It is not a branch this lane changes, and the path is small: 11.1.4 opens such a dock under any rest longer than the wait, as 11.1.3 did.

### On disk (round 5)

- `merge/`: the four resolved files at their repo paths. Three changed this round: `useDockState.ts` (the `followHover` line, the `onPressStart` line and two comments), `useDockShellProps.ts` (the `hoverIntent` doc) and the hover file (one case). The README is as round 4 left it. `resolve.sh` (its tree table) and `MERGE.md` are rewritten for round 5.
- This file: round 5, and rounds 3 and 4's spec lines corrected (B-2).
- `tools/build-r5/`:
  - `setup.sh`, `tree-both.sh`, `replay.sh`, `chain.sh`, `rest.sh`, `rest2.sh`, `rest3.sh`, `unit.sh`, `build-witness.sh`;
  - the harness (the round-4 critic's, unchanged);
  - `probe.mjs` and `probe-intent.mjs` (the critic's, their targets moved to this round's pages; `emptyPressPad` and `emptyPressPadEnd` added, and the critic's page of its form as a read-only target);
  - `r1013.config.ts` (Reduce Motion in `contextOptions`), `r1013-summary.py`, `ctx-compare.py`, `summary.py`, `cure-summary.py`;
  - `GlassDock.empty-claim.r5.test.ts`.
- `readings/build-r5/`: every log and JSON cited.
- `trees/`: this round's clones `r5-merge` (the tree `8d0b0c16`, staged, not committed), `r5-rc3`, `r5-1114` and `r5-replay` (merge aborted), 28 to 30 MB each, and the witness pages `r5-page-merge`, `r5-page-rc3` and `r5-page-1114`, 1 MB each. Their readings are taken and their `node_modules` links are gone. The session's safety check refused deleting the trees, so they are left to the owner, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Playwright's output for the spec runs was deleted (the reports are in `readings/build-r5/`).

### Left to the owner

- The merge itself: `merge/resolve.sh` stages it in a tree where `git merge --no-commit release/11.1.2` has run on `release/11.2.0`; the commit, its CHANGELOG entry, the version and the bundle-ratchet rebind are the release's.
- Sending `NOTE-wedding.md`. This seat did not change it this round; its capsule paragraph carries the out-of-date mark another seat added at 05:58. No claim in it reaches the lines round 5 changed, and the open-hold steps it cites read 4 of 4 on the new tree.
- 11.2.0's list above.
- Committing this folder's records.
- The trees under `trees/` that the session's safety check would not remove (On disk, here and in rounds 2 to 4).

## Round 4

Round 3's critic (`critique.md`, round 3) held the record (round 2's B-1 to B-3 cured, every claim of the note true against the consumers' files) and the merge's resolution, and blocked the round on two items, both in the merge. Each is cured here at its root. The record's items from round 2 stand as round 3 left them; round 4 reread both consumers and changed the note in three lines (below).

**The record was set back at 01:55.** At 01:55 the main checkout's modified tracked files were reverted to `HEAD` by a process outside this seat, which runs no git command in the main checkout: in this folder `ROOT.md`, `NOTE-wedding.md` and `critique.md`, and other lanes' records beside them (`phone-scroll`'s `VERIFY.md` and `ports-1112`'s `ROOT.md` among them). Untracked files (`merge/`, `tools/`, `readings/`) were kept. I restored this folder's three from this session's own reads of them at 00:45: `critique.md` byte for byte (53,319 bytes, round 3's section included), this file's rounds 1 to 3 byte for byte (50,819 bytes as read, under a header line that now names round 4), and the note as round 3 left it with round 4's three lines. The other lanes' files are theirs to restore.

**Where the branches stand** (read at 00:45 on 2026-12-03, and again at 02:06): at 00:45 both were as round 3 left them. `release/11.2.0` is still at `d515ec44b` (rc.3 at `e595e20db`, the ratchet rebind). `release/11.1.2` moved at 01:44 and 01:55 by three commits over `dc0b47007` (`da59e2d5d`, `f47c6a164`, the ratchet rebind): `c55b2add5` (the overlay's leave fix: a leaving list, menu, popover or sheet takes no keys or presses, holds its place and sends leave-finished after its last painted frame), `8e2f0fbab` (11.1.4's CHANGELOG entry for it) and `7d760cd54` (the ratchet rebind, 3092856 to 3101285). 11.1.4 now carries the cure and the leave fix. Neither `v11.1.4` nor `v11.2.0-rc.3` is tagged yet.

| item | root | cure |
| --- | --- | --- |
| B-1. A dock that comes under a still pointer on its persistent seat, and is pressed there before any move, never opens on a later move onto the face | rc.3's move gate (300a377b1) put `intentArmed = false` into `clearHoverIntent()`. `onPressStart` (11.1.3's line, kept by 11.1.4 and rc.3) calls `clearHoverIntent()` on every seat press to drop a running wait. After a still enter the intent's arm is the only thing that will start the hover; the seat's press dropped it, `hoverArmed` was never set, and no later move reached `followHover`. On 11.1.4 the root's `mouseenter` armed the hover, so the press left it armed; the merge is where the gate took over that enter. | In `onPressStart` a seat's press clears only the running timer and keeps the arm (the critic's form, one line become four under a two-line comment). The line again does what it did on 11.1.3 and 11.1.4, where `clearHoverIntent()` cleared the timer alone. The other callers keep the disarm: a timer runs only once the hover has started, by which time the gate has disarmed the intent, so the change reaches nothing but a seat's press before the first move. A new case in the merged hover file reads the path. |
| B-2. The corrected press line said a dock opened by `expand()` folds on the idle window; it never does unless a hold is taken and let go | Round 3 wrote the line from the posture `expand()` leaves (`hover`, which `release()` reads) and did not read that `expand()` clears the timer and arms none. Under `"press"` `onMouseLeave` returns before it could arm one and `onFocusOut` folds at once, so only the mount of a dock mounted open and the `release()` that lets the last hold go arm the window. | The three lines name those two arms and say `expand()` arms none: the README ("one window after mount for a dock mounted `"open"`, and a short grace and one window after the `release()` that lets its last hold go. `expand()` arms no window, and `keepOpen()` holds the dock open"), the `expandOn` prop's doc in `useDockShellProps.ts`, and the option's doc in `useDockState.ts`. No code changes. `merge/MERGE.md`'s paragraph follows. Each claim is read on the merge (`tools/build-r4/GlassDock.press-line.r4.test.ts`). |

The critic's notes:

1. **11.1.4 changed a persistent-face dock's seat claim, and the merge carries it.** On a dock whose summary is empty, a press on a seat inside the wait, then any move on that seat, opens the dock a wait later under the pointer; 11.1.3 and rc.3 keep it folded until the pointer leaves or presses elsewhere. `followHover` ends the seat's claim at any point off a persistent part, and `onPersistentPart` is false everywhere on an empty summary. Round 2's "as before" for these docks (the rule, "Kept as they were") misses this one path. It stays as 11.1.4 shipped it, in the merge too, and goes to 11.2.0's list (below): the merge carries 11.1.4's behaviour and no more. Its reach is small: the press must land inside the 60 ms wait, and a longer rest opens such a dock before the press, as on 11.1.3.
2. **The two `pointerAt &&` tests in `followHover`** can no longer see a null. They stay: `pointerAt` is typed nullable, and the test is what narrows it (`merge/MERGE.md`).
3. **The capsule's jump is partly the dock's.** The note now says the cards' dock's box steps to its new width instead of gliding with its glass, and the row carries the capsule with the box; the remedy stands, and 11.2.0's detached end carries it.
4. **`NavDock.vue` changed at 22:38.** Reread: still two `GlassDock`s 8 px apart in a centred row, both `:collapse="false"`, Search and `DarkModeToggle` in the second; `FilterDock.vue` (18:00) `:collapse="false"`. The note says it read the file as it stands, last changed at 22:38. Every claim holds.
5. **`merge/MERGE.md`'s wording**: five conflicted hunks in `useDockState.ts`; `resolve.sh`'s two `cd`s inside command substitutions, each chained with `&&` under `set -euo pipefail`.
6. **B-1's path is RED on rc.3 against rc.3's own rule** ("the arm lasts while the dock stays collapsed"). The cure covers it there once merged.

### The consumers, as they stand (round 4's read, 00:50)

- **The tracker**: `NavDock.vue` (22:38) and `FilterDock.vue` (18:00) as in note 4; glass-ui 11.1.3 in its `package.json`. 11.1.4 reaches none of its docks, and the note's answers to `FROM-TRACKER.md` sections 5 and 6 hold.
- **The invitation**: `refine` at 5eb8357, unchanged since round 3; the `refine` worktree's `src/parts/SiteDock.vue` and `src/styles.css` equal the branch's. glass-ui 11.1.3. The note's invitation section holds as round 3's critic read it.
- The note's three changed lines: the tracker's file as it stands (22:38), the idle window's two arms and `expand()` arming none (B-2), and the capsule's step (note 3).

### The merge, round 4

`merge/resolve.sh` on a fresh replay (round 3's clone `trees/merge-r3`, its merge aborted and run again on `release/11.2.0` at `d515ec44b` against `release/11.1.2` at `dc0b47007`): round 3's files gave round 3's tree, `e0605c34ba1551184b4b420b1a20fde69c560eb7`; round 4's give **`61ef5f245379087c7c06745fcdd9f6a8e13cd37b`** (staged against `d515ec44b`: 5 files, 575 lines added, 66 removed). `useDockState.ts` is +114 −30 against rc.3. `resolve.sh` now prints the tree it staged beside the one `merge/MERGE.md` gives for that pair of heads.

Against `release/11.1.2` at `7d760cd54` the same files conflict (`useDockState.ts`, both of whose sides are the blobs they were against `dc0b47007`, so its five hunks are the same, and the four orchestrator files); the leave fix merges cleanly (`readings/build-r4/merge-tree-both-sides.log`). `resolve.sh` gives **`953beac7020e8813d7ccd4ec979a44ed8806a9d9`** (22 files, 1692 lines added, 258 removed, against `d515ec44b`). It differs from `61ef5f24` only in the leave fix's 17 files (overlay, dialog, menu, popover, select and sheet, and their four tests). The dock's files, its tests, `release-10-1-3.spec.ts` (every cell of which is the dock's) and the overlay files the dock imports (`index.ts`, `participation.ts`, `isTeleportedTarget.ts`) are the same blobs in both trees, and the one change to `outside.ts` is in its doc comment. So the browser readings taken on `61ef5f24` stand for `953beac7`; the units and vue-tsc were read again on it.

**Readings** (in full in `merge/MERGE.md`; logs and JSON in `readings/build-r4/`). Playwright's Chromium headless shell and Playwright's WebKit, light and dark, Reduce Motion off and on for the probes (the 10.1.3 spec ran with it off; corrected in round 5); nothing here is a reading of Safari.

- The dock's unit suites whole: 34 files, 315 pass, 1 expected fail, 1 skipped, on `61ef5f24` and on `953beac7`. The merged hover file (15 cases): on round 3's resolution the B-1 case fails and the other 14 pass; on rc.3, 9 fail. The round-3 critic's file: 15 of 17 pass on the merge, B-1's case among them; the two that fail assert the press line B-2 corrects and the empty-summary seat claim 11.1.4 shipped (note 1). Round 3's open-hold file 4 of 4; the press line, claim by claim, 6 of 6 (B-2). On `953beac7` the leave fix's four test files: 31 of 31.
- vue-tsc, on both trees: `tsconfig.src.json` and `tsconfig.json` exit 0; `tsconfig.test.json` exits 2 with the two `FourierField.smoke.test.ts` errors 11.1.3 has.
- B-1 in the browser (stillPress: the Mode seat wheeled under a still pointer, a press there with no move, then onto the face): rc.3 0/4, the merge 4/4, 11.1.4 4/4, in both engines.
- rc.3's other intent cells: scroll, flick, scrollFaceEnd, emptyScroll and pressMoved GREEN on both trees; scrollEnd, ef300 and fe300 RED on rc.3 and GREEN on the merge, in both engines.
- The cure's witnesses (rest, slow, restSearch, crossEF, crossFE): 0/4 on rc.3 and 4/4 on the merge in each cell, in both engines. face GREEN on both. along: the dock opens before the pointer reaches the switch on both trees (For 11.2.0).
- The cells whose first act is a press on the switch (tap and touchHover, a touch tap on a fresh page at 390) and pressDesk, read again because round 4's change is in a seat's press: 4/4 on both trees in Chromium. In WebKit not run: the run waited for the machine's one WebKit lock from about 02:20 to 03:01, behind other sessions' runs, and I stopped it before it started a browser.
- `release-10-1-3.spec.ts`, whole on the merge, in light and in dark, each read twice in each engine, every run with Reduce Motion off. Corrected in round 5: the runs this line called "reduced" passed the setting as `use.reducedMotion`, which Playwright 1.61.1 drops without a word, so they ran with Reduce Motion off (round 4's critic, B-2); only the spec's own D-3 describe, which sets `contextOptions`, ran reduced. In Chromium 62 pass in each run and the 2 CDP touch-swipe cells fail before any hover, as on 11.1.3; in WebKit 62 pass and those 2 are skipped (Chromium only). Its four 11.1.4 cells fail on rc.3 in each run of both engines. Round 5 reads the spec with Reduce Motion on.
- Not run: Safari (left to the owner's phone); the whole unit suite; the browser cells on `953beac7`, whose dock code is the same; the invitation's preview, unchanged since round 3's reading (`merge/MERGE.md`, "Not run, and why").

### For 11.2.0

This list replaces round 3's (below).

- **The merge of 11.1.4** (`merge/`, `merge/MERGE.md`): the cure and rc.3's hover intent as one timer behind one gate, a seat's press keeping the intent's arm, the README's hover rules stated once, its press line naming the window's two arms. The orchestrator's files (`package.json`, `package-lock.json`, `CHANGELOG.md`, `.bundle-ratchet`) are left at `release/11.2.0`'s side; the CHANGELOG entry for the merged fix and the bundle-ratchet rebind after the merge are the orchestrator's.
- **`press-idle` stays retired** (round 3, on the wedding session's 21:24 answer): the idle window keeps running under `"press"` after a mount open or a `release()`, because the invitation's fold relies on it, and the README now says so. A consumer that wants a press dock open until its own fold holds it with `keepOpen()`.
- **The tracker's detached end** (`FROM-TRACKER.md` section 5): a capsule of the dock's own beside it, one toolbar and one name for the pair, holding its place while the dock folds or opens, a press on it a press inside, and 11.1.4's rule carried to it. Both wedding consumers built the pair as two docks in a centred row, and in both the row moves the capsule when the first dock changes width. The move is a step, not a glide: the dock's box takes its new width in one or two frames while its glass morphs (on the invitation's preview, 262 px at 1440).
- **The along cells' rest-measured wait** (round 2's critic, note 2): a pointer that crosses the face toward the switch in more than one wait opens the dock before it arrives (read again on the merge, above). Taking it away needs the face's wait to measure a rest, starting again on each move; with the merge, those lines are the one timer behind the gate.
- **A persistent-face dock's seat claim** (note 1): end the claim only off the persistent regions' boxes, and keep the empty-summary test for the wait alone, so a press on such a dock's seat inside the wait keeps it folded under the pointer again, as on 11.1.3 and rc.3.
- **A dock whose folded face is its persistent seats** (keyframes.js's Play, atlas's crest): whether a hover rule of its own is wanted, if anyone asks.
- **The rule reads where the pointer stands only from pointer and mouse events** (round 1's critic, note 3): a persistent end that moves under a still pointer is read at the next move.

### On disk (round 4)

- `merge/`: the four resolved files at their repo paths (`src/components/dock/README.md`, `src/components/dock/composables/useDockState.ts`, `src/components/dock/composables/useDockShellProps.ts`, `tests/components/custom/dock/GlassDock.persistent-hover.test.ts`), `resolve.sh` and `MERGE.md`, each rewritten for round 4.
- `NOTE-wedding.md`: round 3's note with three lines changed (the tracker's file as it stands, the idle window's two arms, the capsule's step). `critique.md`: restored as it stood before 01:55 (above).
- `tools/build-r4/`: `chain.sh`, `unit.sh`, `build-witness.sh`, `reread-953.sh`, `probe.mjs`, `probe-intent.mjs` and the harness (the round-3 critic's, their two targets moved to this round's pages), `r1013.config.ts`, `r1013-summary.py`, `summary.py` and `GlassDock.press-line.r4.test.ts`. `readings/build-r4/`: every log and JSON cited.
- Trees under `trees/`. The safety check refused the `rm -rf` of round 3's trees at the start of the round, so I reused `merge-r3` (30 MB; its merge aborted and run again with `git -C` on its own path after checking that path is the clone's top, first against `dc0b47007`, then against `7d760cd54`, where it now holds `953beac7`, staged and uncommitted) and `r3-rc3` (29 MB; rc.3 with round 4's hover file over round 3's). New: the witness pages `r4-page-merge` and `r4-page-rc3` (1 MB each). Once the readings were taken I unlinked both clones' `node_modules` links and removed Playwright's output (`r4-pw`, 704 KB, in the session scratchpad), each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The safety check refused the `rm -rf` of `merge-r3` by literal path, as it did in rounds 1 to 3, so I left it and its three siblings for the owner. Nothing reads them; `merge/resolve.sh` and `tools/build-r4/build-witness.sh` remake them.

### Left to the owner

- The merge itself: `merge/resolve.sh` stages it in a tree where `git merge --no-commit release/11.1.2` has run on `release/11.2.0`; the commit, its CHANGELOG entry, the version and the bundle-ratchet rebind are the release's.
- Sending `NOTE-wedding.md`.
- 11.2.0's list above.
- Committing this folder's records, which a revert of the main checkout's tracked files took once this round (above).
- The trees of rounds 1 to 4 under `trees/` that the session's safety check would not remove (On disk, here and in rounds 2 and 3).

## Round 3

Round 2's critic (`critique.md`, round 2) held the cure, root, rule, code, witnesses, spec and suites, and said the patch ships as it is. It blocked the round on the note and the record (B-1 to B-3). 11.1.4 has since been cut from the cure unchanged. Round 3 cures the three items at their roots, takes the wedding session's 21:24 answer on the idle window, and writes the merge of 11.1.4 into 11.2.0 (`merge/`, `merge/MERGE.md`).

**Where the branches stand** (read at 21:31, at 21:36, when both had moved by one bundle-ratchet commit, and at 23:26, unchanged):

- `release/11.1.2` (`~/Programming/.glass-release-1112`): `da59e2d5d` (the fix), `f47c6a164` (11.1.4's version and CHANGELOG), `dc0b47007` (the bundle-ratchet rebind, 3091673 to 3092856). `da59e2d5d` is `cure.patch` (sha256 `5545b990…`) byte for byte: applied to 330a187a5 in a scratch index, its four files' blobs equal the commit's. **11.1.4 carries the cure alone.** No tag `v11.1.4` in the repository yet.
- `release/11.2.0` (`~/Programming/.glass-release-1120`): rc.2 (`2ffa97b9e`), then `733e52296` (StillConstellation), `8f74af564` (`run="plain"`), `c8740ebb0` (`hoverIntent`), `0b0db9b70`, `fbb8282c8`, `e25bcad7d`, `300a377b1` (the hover intent counts from a pointer move), `0ccdc117a` (the slider's tint), `e595e20db` (11.2.0-rc.3's version and CHANGELOG), `d515ec44b` (the bundle-ratchet rebind, 3113093 to 3131947).
- `press-idle.patch` (sha256 `5d5173cf…`): **retired** (below). The file stays in this folder as the record.

| item | root | cure |
| --- | --- | --- |
| B-1. The note's tracker section answers a dock the tracker no longer has | Written at 10:44 against `NavDock.vue` of 02:03 (folded, the switch and Search in `#persistent-end`). At 18:04 and 20:33 the tracker split the switch and Search into a capsule of their own and stopped every dock folding. | Rewritten against `NavDock.vue` (20:33) and `FilterDock.vue` (18:00) as they stand: 11.1.4 changes nothing for them and nothing is dropped; `FROM-TRACKER.md` sections 5 and 6 answered (no detached end in 11.1.4; open at rest and foldable is `collapse="open"` held with `keepOpen()`, read on the merge). |
| B-2. The note's invitation section answers the replaced 01:58 ruling and misses the row's slide | Written before the owner's 16:56 notes. Point 4 ("the dock should be collapsible after first interaction") replaced the 01:58 ruling, and points 4 and 16 are built on `refine` (refine-d, merged at 21:12). | Rewritten against `refine`'s `SiteDock.vue` and `styles.css`: the hold recipe is gone, the mark is one line, 11.1.4 changes nothing for it, its fold stays as built (the ruling), and the capsule's slide in the centred row (`@utility site-dock`, `justify-content: center`) is named as the invitation's layout with its measure from the preview. |
| B-3. The record and the note disagreed on what 11.1.4 carries | The pause plan put `press-idle` into 11.1.4; this record put it in 11.2.0; the note said the fold stayed on 11.1.4. | 11.1.4 carries the cure alone (above). `press-idle` is retired by the 21:24 ruling, so the behaviour stays in 11.2.0 too and the README is what changes; this record, the note and the merge say the same. |

### The idle window under `expandOn="press"`: `press-idle` retired

The wedding session's answer (21:24), for the owner's 16:57 note "the dock should be collapsible after first interaction": fold-on-idle. The invitation's cards' dock (refine-d at fd71dbb, merged into `refine` at 21:12) stays open with no interaction, folds 7.0 to 7.1 s after the first press, reopens under the hand or a press, and at 1440 folds again about 6.1 s after the hand leaves. It relies on the idle window that a mount open or a `release()` arms under `expandOn="press"`, which `press-idle.patch` would have taken away (under `"press"` its `scheduleCollapse()` returns at once).

So `press-idle.patch` is **retired**: the behaviour stays, in 11.1.x and in 11.2.0, and the README is what changes. The file stays here as the record. In the merge the README's press line says that under `"press"` hover and focus are inert, and that a dock open without a press (mounted `"open"`, or opened by `expand()`) still folds on the idle window, armed at the mount and at each `release()`; `keepOpen()` holds it open. The two doc comments that said the same thing wrongly (the `expandOn` prop's in `useDockShellProps.ts`, and the option's and `pressOnly`'s in `useDockState.ts`) say it rightly. No code changes. Read on the merge (`tools/build-r3/GlassDock.open-hold.r3.test.ts`, copied into the tree to run and removed after; `readings/build-r3/unit-open-hold-merge.log`), a dock mounted `collapse="open"`, `expand-on="press"`:

| case | on the merge |
| --- | --- |
| no hold | open 100 ms before one idle window, folded 100 ms after it |
| held with `keepOpen()` from mount | open past three windows, and after a press on a button beside it |
| held, then `release()` | open 100 ms before 800 ms plus one window, folded 100 ms after |
| held, then `release()` and `collapse()` | folded at once; a press on the face opens it (pinned), still open two windows later; a press outside folds it |

### The consumers, as they stand (round 3's read)

- **The tracker** (`~/Documents/wedding-venue-scout/dashboard`, glass-ui 11.1.3; read only, its data folder not touched): `NavDock.vue` (20:33) is two `GlassDock`s 8 px apart in a centred flex row, the pages' dock and a capsule holding Search and `DarkModeToggle`, both `:collapse="false"` at every width (its header gives the reason: on a phone a tap on the switch was a press outside the pages' dock, folded it and slid the capsule 59 px). `FilterDock.vue` (18:00) is `:collapse="false"`. The cure reads only a folded dock's persistent regions (`followHover` returns unless the dock is folded, and a dock that never folds returns at `isQuiet()`), so 11.1.4 reaches none of the tracker's docks. Round 2's list of the docks the cure changes loses the tracker; the rest of it stands.
- **The invitation** (`~/Programming/wedding`, read with `git show` and `git log` from its own checkout; nothing checked out or written): `refine` at 5eb8357, with refine-d (fd71dbb) and refine-e merged at 21:12. `src/parts/SiteDock.vue`: the cards' dock `collapse="open"`, `:expand-on="coarse ? 'press' : 'hover'"`, held with `keepOpen()` from mount and let go with `release()` after the first press, key, wheel or touch (once the pointer has left the dock); no fold seat, no persistent slot; a second `GlassDock :collapse="false"` (`.dock-actions`) with the `DarkModeToggle` and the song, whose `pointerenter` and `pointerleave` take and let go a hold on the cards' dock. `src/styles.css`, `@utility site-dock`: `position: fixed; display: flex; justify-content: center; align-items: center; gap: 0.5rem`. The Home mark is drawn at rest ("a pointer changes its colour, never its drawing"). The master tree's `src/dock/Dock.vue` never folds. The owner's 16:56 notes (`design/owner-2026-12-02-1656/NOTES.md`), points 4 and 16, and the session's lines on them (point 4 replaces the 01:58 ruling; point 16's "glass-ui's dock has an `#actions` slot and a detached mode", which is the Configurator's, not `GlassDock`'s).
- The other consumers (`origin/master`): unchanged since round 2's critic read them.

### The merge of 11.1.4 into 11.2.0

`merge/MERGE.md` gives each conflict, its resolution and the readings; `merge/resolve.sh` reproduces it in a tree where `git merge --no-commit release/11.1.2` has just run on `release/11.2.0`, and never commits. The cure's `followHover()` and its block stand, with rc.3's `hoverIntent` delay in the cure's timer (`startHoverIntent`); rc.3's moved-pointer test (`onPointerEnter`, `onPointerMove`) is the gate in front of it, renamed `startHover(e)`, which takes the point from the pointer event, sets `hoverArmed` and calls `followHover()`; `onMouseEnter` arms the intent only for an enter the root's `pointerenter` did not see; `syncDerived` clears each flag on open. The cure's own `onMouseEnter` body (arm the hover and follow it on every `mouseenter`) gives way to the gate: standing as it was, it would open a dock scrolled under a still pointer, which the gate exists to stop. Its work is the gate's `startHover`, which arms the same hover from the moving pointer's own point. The order is the one round 2's critic named (note 1): rc.3, with M-10's prop, is on `release/11.2.0` first, and 11.1.4 merges into it. The merged tree is `e0605c34ba1551184b4b420b1a20fde69c560eb7`.

**Readings on the merge** (in full in `merge/MERGE.md`; logs in `readings/build-r3/`). Playwright's Chromium headless shell and Playwright's WebKit, light and dark, Reduce Motion off and on for the probes (the 10.1.3 spec ran with it off; corrected in round 5); nothing here is a reading of Safari.

- The dock's unit suites whole: 34 files, 314 pass, 1 expected fail, 1 skipped. The merged hover file on rc.3: 8 of 14 fail, as they should (rc.3 has no rule). The open-hold reading: 4 of 4.
- vue-tsc: `tsconfig.src.json` and `tsconfig.json` exit 0; `tsconfig.test.json` exits 2 with the two `FourierField.smoke.test.ts` errors 11.1.3 has.
- The cure's witnesses (rest, slow, restSearch, crossEF, crossFE): RED on rc.3 and GREEN on the merge, 0/4 and 4/4 in each cell, in both engines. face: GREEN on both.
- rc.3's intent cells: scroll and flick GREEN on both trees; scrollEnd (a persistent seat scrolled under a still pointer) RED on rc.3, where the first move on the seat opens the dock, and GREEN on the merge, in both engines.
- along: the dock opens before the pointer reaches the switch on rc.3 and on the merge alike (For 11.2.0, below).
- `release-10-1-3.spec.ts`, in light and in dark, each read twice in each engine, every run with Reduce Motion off. Corrected in round 5: the runs this line counted as "reduced" passed the setting as `use.reducedMotion` (`tools/build-r3/r1013.config.ts`), which Playwright 1.61.1 drops without a word, so they ran with Reduce Motion off (round 4's critic, B-2). On the merge 62 pass in each Chromium run, with the 2 CDP touch-swipe cells failing before any hover as they did on 11.1.3; in each WebKit run 62 pass and those 2 are skipped (Chromium only). Its four 11.1.4 cells fail on rc.3 in every run of both engines, as they should.
- The invitation's row on the preview (`tools/build-r3/invite-slide.mjs`, Chromium, read only, every request that sends anything blocked, the RSVP endpoints included; none was made): the cards' dock folds 6.84 to 6.90 s after a first key, at 1440 and at 390; it goes from 641.91 to 117.72 px wide at 1440 (236.5 to 117.72 at 390), and the capsule beside it moves 262.09 px (59.39 at 390) in one or two frames, then back when the dock reopens; at 1440 the dock folds again 6.03 to 6.08 s after the hand leaves (`readings/build-r3/invite-slide-chromium.json`).

### For 11.2.0

This list replaces round 2's (below), which predates the ruling and the merge.

- **The merge of 11.1.4** (`merge/`, `merge/MERGE.md`): the cure and rc.3's hover intent as one timer behind one gate, the README's hover rules stated once, its press line corrected. The orchestrator's files (`package.json`, `package-lock.json`, `CHANGELOG.md`, `.bundle-ratchet`) are left at `release/11.2.0`'s side; the CHANGELOG entry for the merged fix and the bundle-ratchet rebind after the merge are the orchestrator's.
- **`press-idle` is retired** (above): the idle window keeps running under `"press"` after a mount open or a `release()`, because the invitation's fold relies on it, and the README now says so. A consumer that wants a press dock open until its own fold holds it with `keepOpen()`.
- **The tracker's detached end** (`FROM-TRACKER.md` section 5): a capsule of the dock's own beside it, one toolbar and one name for the pair, holding its place while the dock folds or opens, a press on it a press inside, and 11.1.4's rule carried to it. The tracker and the invitation both built the pair as two docks in a centred row, and in both the row moves the capsule when the first dock changes width (on the invitation's preview, 262 px at 1440 in one or two frames).
- **The along cells' rest-measured wait** (round 2's critic note 2): a pointer that crosses the face toward the switch in more than one wait opens the dock before it arrives (read again on the merge, above). Taking it away needs the face's wait to measure a rest, starting again on each move; with the merge, those lines are the one timer behind M-13's gate.
- **A dock whose folded face is its persistent seats** (keyframes.js's Play, atlas's crest): whether a hover rule of its own is wanted, if anyone asks.
- **The rule reads where the pointer stands only from pointer and mouse events** (round 1's critic note 3): a persistent end that moves under a still pointer is read at the next move.

### On disk (round 3)

- `merge/`: the four resolved files at their repo paths (`src/components/dock/README.md`, `src/components/dock/composables/useDockState.ts`, `src/components/dock/composables/useDockShellProps.ts`, `tests/components/custom/dock/GlassDock.persistent-hover.test.ts`), `resolve.sh` and `MERGE.md`.
- `NOTE-wedding.md`, rewritten (B-1, B-2, the ruling).
- `tools/build-r3/`: the witness harness (round 2's critic's, with `Intent.vue` added), `build-witness.sh`, `probe.mjs`, `probe-intent.mjs`, `invite-slide.mjs`, `r1013.config.ts`, `chain.sh`, `summary.py` and `GlassDock.open-hold.r3.test.ts`. `readings/build-r3/`: every log and JSON cited above.
- `press-idle.patch`: kept as the record, retired.
- Round 3's trees under `trees/`: `merge-r3` (29 MB; a `git clone --shared` of this repository with `docs/` left out of its sparse checkout, holding the resolved merge, uncommitted) and `r3-rc3` (29 MB; the same at `release/11.2.0`'s head with the merge's two test files copied in), and the witness pages `r3-page-rc3` and `r3-page-merge` (1 MB each). Once the readings were taken I unlinked both trees' `node_modules` links and removed the Playwright output `r3-pw`, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The session's safety check refused the `rm -rf` of `r3-page-rc3` by literal path, as it did for the earlier rounds' trees, so these four are left for the owner. Nothing reads them; `merge/resolve.sh` and `tools/build-r3/build-witness.sh` remake them.

### Left to the owner

- The merge itself: `merge/resolve.sh` stages it in a tree where `git merge --no-commit release/11.1.2` has run on `release/11.2.0`; the commit, its CHANGELOG entry, the version and the bundle-ratchet rebind are the release's.
- Sending `NOTE-wedding.md`.
- 11.2.0's list above: the detached end (the tracker's ask), the along cells' rest-measured wait, a hover rule for the docks whose folded face is their persistent seats if anyone asks.
- The trees of rounds 1 to 3 under `trees/`, which the session's safety check would not remove (On disk, here and in round 2).

## Round 2

The round-1 critic (`critique.md`) held the rule and the code and blocked the round on three items. Each is cured here at its root:

| item | root | cure |
| --- | --- | --- |
| B-1. The cure turns `tests-visual/release-10-1-3.spec.ts` RED and the patch leaves it as it was | The spec's harness opens the folded dock by resting the mouse on its persistent "Edit contour" seat, which 10.1.3 did and 11.1.4 stops on purpose. Seven cells (the O-110 expand and mid-expand press cells, D-2, D-3, the critique-4 plate and frozen-travel cells, and the critique-7 zoom cell, which the critic's list did not name) lost their premise. | The patch now carries the spec: those cells open the dock by a hover on the summary and keep their assertions; one new cell reads the rule on this harness; the critique-6 dwell cell's comment says what changed. Run whole in Chromium and Playwright WebKit on 11.1.3 and on the cure (below). |
| B-2. (B) has a cause, the invitation's, and neither file named it | Round 1 read boxes and paint per seat and set the redrawn Home mark aside because no box moved. The shift the owner saw is drawn, not laid out: the Home seat's mark restarts its Fourier drawing from 3 terms on `pointerenter`. | The B verdict below names it, with the wedding session's dig and the frames; the note gives the change and drops the console snippet and the ask for frames. |
| B-3. The note talks about Mike in the third person and misses the wedding session's 01:58 ruling | Written as a relay, not as Mike; the ruling ("folds only on its own fold seat and opens only on a press of the folded face") was not read. | `NOTE-wedding.md` is in the first person throughout, and its invitation section says what glass gives for the ruling and what it does not, read on both trees (`tools/GlassDock.open-press-hold.test.ts`). |

**Refs read.**

- glass `release/11.1.2` at 330a187a5 (v11.1.3; its log read first, unchanged since round 1), archived without `docs/` (the filter also left out `tests/docs/`; see the full unit suite) into `trees/r2-base` and `trees/r2-cure`, each its own git root, `node_modules` a symlink to the main checkout. `trees/r2-cure` is the archive with `cure.patch` applied; `trees/r2-base` carries only the patch's spec change, so the spec's new cell reads 11.1.3's dock. `release/11.2.0` at 2ffa97b9e (11.2.0-rc.2), read with `git log`, `git diff` and `git archive`. The patched paths (`src/components/dock/`, `tests/components/custom/dock/`, `tests-visual/release-10-1-3.spec.ts`) are the same on both branches (an empty `git diff --stat`).
- `src/components/dock/`: `GlassDock.vue`, `composables/useDockState.ts`, `useDockClickIntegrity.ts`, `useDockMorph.ts`, and the listeners of `dockMorphMeasure.ts`, `useDockRun.ts`, `useDockRunMark.ts` and `useDockHold.ts`; `constants.ts`; every hover rule in `styles/`; `README.md`. `dark-mode-toggle/` and `useLiquidPress.ts` (their hover paths). The records `dock-safari/ROOT.md` and `dock-frames/ROOT.md`.
- `tests-visual/`: `release-10-1-3.spec.ts` and its harness in full; every spec whose harness has a folded hover dock with a `#collapsed` face and a persistent seat, screened for a hover on that seat (below).
- The tracker: `~/Documents/wedding-venue-scout/dashboard/src/components/NavDock.vue` (glass-ui 11.1.3), unchanged since 02:03 (a Search button between the separator and the switch, the seats in a `role="group"` wrapper with tooltips, a `#search` slot). `FROM-TRACKER.md` (the tracker's own dock sweep, nothing asked of 11.1.4).
- The invitation, read-only: the master working tree's `src/dock/Dock.vue` (other sessions are editing it; `:collapse="false"`, the Home seat's `FourierMark` with `flourish(3)` on `pointerenter`) and the repo's log (master at 25b8e98); the `refine` worktree at e510e43, which the preview on 127.0.0.1:4180 serves (`src/parts/SiteDock.vue`, `src/mark/WeddingMark.vue`); `design/DIG-0032.md` sections 2.7 and 5 and its frames `design/shots/dig-0032/docklook-4180-gpu-1440-dark-{rest,hover-Home-16ms}.png`; `design/owner-2026-12-02-0032/NOTES.md` in full, its 01:58 rulings included, and the owner's screenshot 01. `FROM-WEDDING.md` (03:25).
- The paused lanes' patches `m1-ports/M-10*.patch` and `m1-asks/M-13*.patch`, and the consumers' docks with persistent slots at `origin/master` (fourier-analysis, keyframes.js, daraksha, atlas), read with `git grep` and `git show`.

**Engines.** Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Playwright's WebKit is not Safari. Real Safari cannot be driven on this Mac; nothing below claims a reading of it.

## The verdicts

| fault | whose | root | cure | release |
| --- | --- | --- | --- | --- |
| A. A pointer resting on the folded dock's switch opens the dock, and the click lands elsewhere | glass's | `onMouseEnter` (`useDockState.ts:514-540` on 11.1.3) starts the 60 ms hover wait (`HOVER_INTENT_MS`) on any enter of the root, wherever the pointer enters. The open carries the persistent end out to the open dock's edge. The seat's claim (`:210-224`) starts only at a press, so a pointer that rests 60 ms before pressing has already opened the dock. | The wait runs only while the pointer is off a folded dock's persistent regions, each region's part of the pill taken out to the dock's edge and across its cross extent. `useDockState.ts`, internal. | 11.1.4 |
| B. The invitation's dock shifts down on hover | the invitation's | No box of the dock moves: glass's frames (round 1) and the wedding session's dig agree, 0.00 px in every frame in Chromium and Playwright WebKit. The drop is drawn: the Home seat's mark restarts its Fourier drawing from 3 terms on `pointerenter` (and `focusin`), so 16 ms into a hover it is a blob low and to the left on the seat's disc, regrowing over 900 ms. | None in glass. In the invitation, the mark does not restart from 3 terms on hover or focus; if it answers the hand, its outline stays whole. | the invitation |

## A. The folded dock's switch

### What happens on 11.1.3

The tracker's dock rests folded: the current section's icon and name (`#collapsed`), then `#persistent-end` with a `DockSeparator`, a Search button and the `DarkModeToggle`. Under a fine pointer it is `expand-on="hover"`.

1. The pointer comes onto the switch. The root's `mouseenter` runs `onMouseEnter`, which starts the hover wait wherever the pointer entered.
2. 60 ms later the wait opens the dock. `seatAct`, the seat's claim, is still false: a `pointerdown` on a persistent seat sets it (`:391`), and no press has come.
3. The morph carries the persistent end out to the open dock's end: the tracker's switch moves 516 px right at 1440 (495 px with Search beside it).
4. The click aimed at the switch lands on what now stands there: the Food tab (with Search present, Photographer under the switch and Food under Search). The click-integrity guard lets it through: the press began after the morph settled, on the control under the pointer, so the identity check passes (`useDockClickIntegrity.ts:290`). The scheme does not change and the page goes to Food.

A pointer coming down slowly onto the switch is worse: it crosses the plate's rim above the switch first, and the wait started there opens the dock before the pointer reaches the switch (378 to 404 ms before in Chromium, 491 to 524 in WebKit).

Touch was never affected: the tracker sets `expand-on="press"` under a coarse pointer, and under `"hover"` a tap's compatibility `mouseenter` comes after its `pointerdown`, which has already set the seat's claim (dock-safari, section 2).

### The rule

The owner's rule is about where the pointer rests. While the dock is folded:

- **On a persistent region** (the switch, Search, the separator, the gaps between them, and the plate around them out to the dock's edge): the dock stays folded however long the pointer rests, and the seat takes the first click where it stands.
- **Anywhere else** (the folded face, and the plate around the face): the dock opens after the usual wait.
- **Entering on the persistent end, then moving onto the face**: the wait starts at the move onto the face, and the dock opens a wait later.
- **Entering on the face, then reaching the persistent end before the wait ends**: the wait is dropped and the dock stays folded. The wait measures a rest on the face; an open that landed after the pointer reached the switch would move the switch from under it, which is the fault itself. A move back onto the face starts a whole wait again.
- **A press on the switch, then a move onto the face**: the dock opens. The pointer has left the seat for the dock, so the seat's claim ends there; on 11.1.3 it lasted until the pointer left the dock. This is the owner's "if you hover elsewhere, it should expand".

Why the plate around the switch belongs to the switch: the pointer reaches the switch across the plate's rim (8 px above and below the tracker's switch, 8 px at its end). Counted as the face, the rim opened the dock under any approach slower than about 8 px in 60 ms (the slow cell). A region's part therefore runs along the dock's axis from the region's inner edge out to the dock's edge on its side, and across the dock's whole cross extent.

Kept as they were:

- **An open dock** behaves as before; the rule reads only while the dock is folded.
- **Keyboard.** Focus on a persistent seat opens the dock at once, as before (`onFocusIn`), so Tab reaches every seat whichever way it enters the dock: the run is one Tab stop (the toolbar's roving tabindex, arrow keys within it), then each persistent seat. Tab onto the folded face (a `#collapsed` disclosure) opens it and hands focus to the first seat, as before. A mouse press on the switch focuses it in Chromium; that focus waits for the press and lapses with the seat's claim, as before, so the click does not open the dock.
- **Touch.** Unchanged: a press-mode dock never reads hover; in a hover-mode dock a tap's compatibility `mouseover` lands on the tapped seat, which the rule reads as the persistent end.
- **A dock folded under the pointer** (Escape, `collapse()`) is not reopened by the pointer's moves inside it, as before: the rule reads from an enter until the dock opens or the pointer leaves.
- **A dock whose folded face is its persistent seats** (no `#collapsed`, the summary empty): any hover on it opens it, as before. It has no face to hover, and keeping it folded would leave hover nothing to open it with. keyframes.js's transport dock (Play in `#persistent`, no `#collapsed`) and atlas's rail (its crest in `#persistent`) are such docks; for them the seat still moves under a resting pointer. Whether those docks want another rule is a design question with no consumer report behind it, for 11.2.0.

### What this reverses on purpose

10.1.3 (value.js's edge-anchored dock, `tests-visual/release-10-1-3.spec.ts`) made a hover on fourier's anchored persistent seat open the folded dock and hold the seat under the pointer through the open: the anchored seat does not move when the dock grows from its anchored edge. 11.1.4 reverses the first half on purpose. A rest on a persistent seat of a folded dock with a face no longer opens it, on any edge: the owner asked that a folded dock stay folded while the pointer rests on its persistent end, and a dock whose open carries the persistent end away (the tracker's, any dock not anchored at that end) moved the seat from under the pointer before the click. The second half stands: the expand still grows from the anchored edge and the anchored seat stays where it rested, now read with the dock opened from its summary. fourier's canvas dock that the harness models is no longer on fourier's `origin/master` (its stage docks open on a press); its `AppDock.vue` keeps a `#persistent-end` seat that shows on a phone only.

Consumers the cure changes (round 1's read, with the critic's note 1): the tracker; fourier's `AppDock.vue` (`collapse="closed"`, hover, its phone-only `#persistent-end` seat, so a desk sees nothing change); daraksha's `src/shell/SiteDock.vue` on the motion page (`#persistent-end` holding Play, a `#collapsed` face, hover); glass's own demo dock `demo/shell/BottomDock.vue` (`#persistent` with the categories seat, `#persistent-end` with Previous and Next, a `#collapsed` title, hover on a fine pointer); and the canvas-tools story. In each, a pointer resting on a persistent seat now leaves the folded dock folded, which is the fix itself. daraksha's `HeadDock.vue` never folds; its `PhraseTray.vue` and fourier's `StageDock.vue` open on a press and read no hover.

### The cure

`useDockState.ts`, internal names only:

- `onPersistentPart(point)`: whether a point lies on a persistent region's part of the folded pill. It reads the root's box and each `.dock-persistent` region's box on the dock's axis (the root's `vertical` class), takes the region's part out to the dock's edge nearer it (so a leading region and a trailing one, and right-to-left, read alike), and returns false for a dock whose `data-summary` is `"empty"`.
- `mouseover` and `mousemove` listeners on the root record the pointer's point and call `followHover`. UI Events orders `mouseover` before `mouseenter`, so the enter knows its point.
- `onMouseEnter` arms the hover (`hoverArmed`) on a folded dock and calls `followHover`; `onMouseLeave` disarms it; `syncDerived` disarms it whenever the dock opens.
- `followHover`: while armed and folded, a point on a persistent part drops the wait (and a hover open a held press had deferred); a point off it ends a finished seat claim and starts the wait if none runs.
- `startHoverIntent`: the 11.1.3 timer body, unchanged, moved into a function.

`README.md`'s interaction contract states the rule. No public name is added and `onMouseEnter` keeps its signature. Every posture change still runs the dock's morph; the cure only decides whether the wait starts, so nothing changes instantly.

### Witnesses

`tools/probe.mjs`, on a page rebuilt from NavDock.vue (`tools/harness/Tracker.vue`, the couple's mark a Heart), built against each tree (`tools/build-witness.sh`) and served through page routes. Each row is 4 cells: light and dark, Reduce Motion on and off. A pass in the rest cells is: the dock never opens, the first click acts (the scheme flips once; Search counts one press), and the dock is folded after. Read in round 1; the round-2 patch changes no source file, so these readings stand (the critic reran them on its own builds with the same verdicts, `readings/critic-r1/`).

| cell | Chromium, 11.1.3 / cure | WebKit, 11.1.3 / cure |
| --- | --- | --- |
| rest: 1440, a mouse onto the switch, 600 ms, a click | 0/4 / 4/4. 11.1.3: opens 65 to 78 ms after arrival, the switch moves 516.33 px, the click lands on Food, no flip. Cure: never opens, the switch does not move, one flip | 0/4 / 4/4. 11.1.3: opens 36 to 144 ms after arrival, the switch moves 516.42 px, Food. Cure: as Chromium |
| slow: the same, coming down from 40 px above over 600 to 900 ms | 0/4 / 4/4. 11.1.3: opens 378 to 404 ms before the pointer reaches the switch, Food | 0/4 / 4/4. 11.1.3: opens 491 to 524 ms before, Food |
| restSearch (`search=1`): onto Search, 600 ms, a click | 0/4 / 4/4. 11.1.3: opens 67 to 76 ms after arrival, Search moves 494.66 px, the click lands on Food. Cure: never opens, one Search press | 0/4 / 4/4. 11.1.3: opens 35 to 58 ms after, Food. Cure: one Search press |
| restSwitchS (`search=1`): onto the switch beside Search | 0/4 / 4/4. 11.1.3: the click lands on Photographer. Cure: one flip | 0/4 / 4/4, as Chromium |
| face: onto the folded face | 4/4 / 4/4; opens 63 to 81 ms after arrival on 11.1.3, 61 to 70 on the cure | 4/4 / 4/4 |
| crossEF: onto the switch, 300 ms, then onto the face | 0/4 / 4/4. 11.1.3: already open on the switch. Cure: folded on the switch, opens 83 to 94 ms after the move onto the face | 0/4 / 4/4. Cure: opens 81 to 107 ms after the move |
| crossFE: into the dock on the face and onto the switch inside the wait, 600 ms, a click | 0/4 / 4/4 (12 to 15 ms from the enter to the switch). 11.1.3: opens 73 to 75 ms after the enter, the click lands on Food. Cure: never opens, one flip | 0/4 / 4/4 (28 to 32 ms). 11.1.3: opens 71 to 174 ms after the enter, Food |
| tap: 390, touch; a tap on the switch, and on a new page a tap on the face | 4/4 / 4/4: `(pointer: coarse)` matches, the switch flips the scheme with the dock folded throughout, the face opens it | 4/4 / 4/4 |

"After arrival" counts from the last of the pointer's moves; the wait starts at the first move that enters the dock, so in WebKit, whose moves take 16 to 50 ms each, an open can read sooner than 60 ms after arrival. On the cure, the switch's box moved 0.13 px at most, under the half-pixel the witnesses count. Readings: Chromium `readings/chromium.{json,log}`, `readings/chromium-crossfe.*`, `readings/chromium-search.*`; WebKit: 11.1.3 from `readings/webkit-run2.json` and `readings/webkit-base-search.*`, the cure from `readings/webkit-cure.*`; summaries by `tools/summary.mjs` in `readings/*-summary.txt`. Playwright's WebKit stalled twice in round 1 (`webkit-run1.log`, `webkit-run2.log`); the cure's own WebKit run read all 56 of its cells.

Unit (`tests/components/custom/dock/GlassDock.persistent-hover.test.ts`, 12 cases, jsdom with the root's and the end region's boxes given): the rest and its first click, the rim and the pad, the face and the plate around it, both crossings, a press then the face, the vertical dock, and what stays (the persistent-face dock, keyboard focus, a fold under the pointer, a leave inside the wait). On 11.1.3, 6 fail and 6 pass (`readings/unit-persistent-hover-on-11.1.3.log`); on the cure, 12 pass.

### The 10.1.3 spec on this harness

`tests-visual/release-10-1-3.spec.ts`, changed in the patch:

| cell (spec lines on the cure) | change |
| --- | --- |
| O-110, the expand grows from the anchored edge; the seat stays under the pointer (169) | The hover is on the summary. The seat's rest centre is still the point every morph frame must keep inside the seat, so "the seat stays under the pointer" reads a pointer resting where the seat rests. |
| O-110, a press on the anchored persistent seat mid-expand is kept (230) | The hover is on the summary; once `data-morphing` is set the pointer moves onto the seat and presses. The same three events on the seat and one edit. |
| 11.1.4, a pointer resting on the persistent seat (276; new; right 390 and 1440, left 390, bottom 390) | A rest on "Edit contour" for 1100 ms paints no morph frame and leaves the dock folded; the press then gives pointerdown, pointerup and click on the seat, one edit, the dock still folded; a move onto the summary opens it. |
| D-2 collapse (384), D-3 reduced motion (499), critique-4 plate (670), critique-4 frozen travel (797), critique-7 ancestor zoom (1007) | The opening hover is on the summary; every assertion as it was. |
| critique-6, a hover dwell across a right-click (941) | Unchanged in what it does and asserts. Its comment says that from 11.1.4 no dwell starts on the persistent seat, so the right-click lands with none running, and the assertion's message no longer claims a dwell. |

Run whole, one worker, in Chromium and Playwright WebKit, on `trees/r2-base` (11.1.3 with the changed spec) and `trees/r2-cure` (`tools/r1013.sh`, `tools/r1013.config.ts`; the critic's config with its port and output set by the caller; WebKit under `guarded --exclusive webkit`):

| cells | Chromium, 11.1.3 | Chromium, cure | WebKit, 11.1.3 | WebKit, cure |
| --- | --- | --- | --- | --- |
| the 11.1.4 cell (4) | RED, 4 of 4: 33 or 34 frames of a morph under the pointer resting on the seat | GREEN, 4 of 4 | RED, 4 of 4: 17 frames of a morph | GREEN, 4 of 4 |
| every other cell but the two swipe cells (58), the seven now opened from the summary among them | pass, 58 of 58 | pass, 58 of 58 | pass, 58 of 58 | pass, 58 of 58 |
| the two touch-swipe cells (critique-2, a CDP touch sequence) | fail: the swipe records `pointerdown` and no `pointerup` | the same | skipped | skipped |

How the table was read (`readings/r1013-summary.txt`, by `tools/r1013-summary.py` from every run's log):

- Run 1 was the whole spec, once per tree and engine. The machine's load average was 15 to 35 from other sessions, and over runs 1 and 2 eleven reads of ten cells, spread over both trees and both engines (three cells on Chromium 11.1.3, one of them twice; three on the Chromium cure; one on WebKit 11.1.3; three on the WebKit cure), failed at the spec's 60 s limit after a stall of one to sixteen minutes. The guard stopped Chromium's run 1 on 11.1.3 at its 40-minute limit after 57 cells; its last seven cells were read in run 2.
- Run 2 read the O-110, D-2, critique-6 and critique-7 groups again, once per tree and engine; run 3 read the 360 right-anchored group again on 11.1.3 in Chromium, whose mid-expand press had timed out in runs 1 and 2 (it passed in 1.5 s). Every cell that timed out passed when read again, on the same tree and engine.
- Four of the ten timeouts were D-2 collapse cells (bottom-anchored on both trees in Chromium, top- and left-anchored on the cure in WebKit); in the two whose error was printed, the page did not answer the next box read after the press outside. Each passed on its reread, so I put them on the load, but they are the one cell family that timed out more than once; a quiet machine would settle it.
- The two swipe cells fail the same way on both trees, at their first assertion, before any hover: Chromium 149 ends the CDP touch swipe without the `pointerup` the cell records (it records `pointerdown`, `pointerup` and `click` only). Not the cure's, and for the owner.

Readings: `readings/r1013-{chromium,webkit}-r2-{base,cure}-run{1,2,3}.{log,json}` (a run the guard stopped wrote no JSON).

### Other visual specs that hover a folded dock

Screened by code read (`git grep` for `persistent`, `.hover(` and `mouse.move` over `tests-visual/`): every other spec whose harness has a folded hover dock with a `#collapsed` face and a persistent seat opens it by a hover or tap on the summary (`release-11-0-2.spec.ts`'s press, cutcap and hover harnesses), or hovers a dock that never folds (`release-10-1-5.spec.ts`'s persistent scene, `release-11-0-1.spec.ts`'s figure, mounted open), or hovers the folded dock's centre, which is its face (`ro-loop.spec.ts`'s unfold). The `release-10-1-5-critic-*` specs are probes that bank to `docs/` and assert only that they read something. `release-10-1-2.spec.ts` (dock-safari's release cells) read 52 of 52 on 11.1.3 and on the cure in both engines in round 1 (`readings/release-{chromium,webkit}-{base,cure}.*`); its source is unchanged since.

## B. The invitation's dock on hover

### What moves

No box. Round 1 read every animation frame of a mouse going onto each seat and off it (`tools/probe.mjs` `invite`): on the preview the owner looked at (127.0.0.1:4180, read-only, headless) and on a harness rebuilt from both dock files (`tools/harness/Invite.vue`), 1440 and 390, light and dark, Reduce Motion on and off. The root's, the plate's and each seat's boxes held to 0 px in every frame in Chromium and Playwright WebKit, with every seat holding `:hover` during its rest (`readings/chromium.json`, `webkit-*.json`, `webkit-preview.*`; WebKit read the preview in light only, its dark cells left after a stall); the hover tints fill each seat's box, centred on the plate (`readings/paint-{chromium,webkit}.*`). The wedding session's dig (`~/Programming/wedding/design/DIG-0032.md`, section 5) read the same: 0.00 px for the nav, the dock, its regions and every seat and its contents, over 477 and 464 Chromium frames and 389 WebKit frames, the plate at 498.36, 826, 443.28 x 58.

What does move is drawn. `src/mark/WeddingMark.vue` in the `refine` worktree (the build the preview serves), with `interactive`, adds `pointerenter` and `focusin` listeners to its seat (`:69-70`) that restart its Fourier drawing: each frame draws `terms = 3 * (max / 3) ** e` circles (`:55`) over `DRAW_MS` 900 (`:34`). At +16 ms the mark is a 3-term blob low and to the left on the seat's grey hover disc, and it is near whole by 400 ms. Compared directly, `design/shots/dig-0032/docklook-4180-gpu-1440-dark-rest.png` against `...-hover-Home-16ms.png`: the plate, Menu, RSVP, Theme, the moon and the song are the same; the Home seat's meem and dal become a small low-left blob. The owner's screenshot 01 (00:32:54, "hover for this is bad") is this seat. The master tree's `src/dock/Dock.vue` does the same on the Home seat's `pointerenter`, through `mark?.flourish(3)` on its `FourierMark` (a mouse pointer only, and not under reduced motion).

Round 1 listed "The Home mark redraws its path" among what the invitation does on hover and moved on because no box changed. That was the miss: the owner's "shifts down" is the mark's ink dropping inside a seat that holds still.

### What glass does on hover in a dock that never folds

- `collapse={false}` makes the dock force-pinned: `onMouseEnter` and `onMouseLeave` return at once (`isQuiet`), so the posture never changes and no morph runs. The cure leaves that path as it was.
- The seat hover rules (`controls/tab-button.css:79-84`, `controls/icon-button.css:114-118`, `dark-mode-toggle.css:24-29`) change `background` and `color` only. The hover scale and the folded dock's hover scale are deleted (`morph.css:337-387`).
- `useLiquidPress` acts on a press, or an enter with the button held; it writes `scale` only, which the invitation pins to `1 !important`.

### Verdict

The invitation's. The change, in the note: the mark does not restart from 3 terms on hover or focus; if it answers the hand, its outline stays whole throughout (the dig's own suggestion is daraksha's lens at the mark's scale). The wedding session has the cause (`FROM-WEDDING.md`: "The invitation's builder is fixing it"); nothing goes to glass.

## The invitation's dock and the 01:58 ruling

The wedding session's ruling for its builders (`NOTES.md`, 01:58): "The dock folds only on its own fold seat and opens only on a press of the folded face." Read on 11.1.3 and on the cure (`tools/GlassDock.open-press-hold.test.ts`, 8 cases, happy-dom with timers, frames and `performance.now()` faked; a consumer component mounting `collapse="open"`, `expand-on="press"`, a fold seat in the run, a `#collapsed` face):

| case | no hold | held: `keepOpen()` while `expanded`, `release()` when it folds |
| --- | --- | --- |
| three idle windows with nothing touching it | folded | open |
| a press outside | folded | open |
| focus leaving the dock | folded | open |
| the fold seat calling `collapse()`, then a hover on the face, a press on the face, two idle windows and a press outside | | folded; the hover opens nothing; the press opens it; still open, the hold back |
| Escape in the run | | folded |

`readings/unit-open-press-hold-r2-{base,cure}-{1..4}.log`: 4 of 4 runs pass 8 of 8 on 11.1.3; on the cure 3 runs pass 8 of 8 and run 2 printed nothing and was stopped by the guard at its 5-minute limit, not retried. Two earlier runs of this file (before `performance.now()` was faked) failed the press on the face now and then: the fold's morph runs on the real clock, so the press began mid-morph and the click-integrity guard held it, as it does for a press that lands mid-morph on any dock.

So glass 11.1.x gives `collapse="open"` (mounts open), `expand-on="press"` (only a press on the face or Enter/Space opens it), and `keepOpen()`/`release()`/`collapse()` on the dock's ref, which together meet the ruling except for Escape. It does not give a mode that stays open until a fold seat folds it: on its own a dock mounted `"open"` folds on the idle window armed at mount (`useDockState.ts:802`, under `"press"` too, which the README says is inert there), and under `"press"` on a press outside or focus leaving. The README's line is pre-existing and goes to 11.2.0 (below).

## The patch

`cure.patch`, against `release/11.1.2` (330a187a5, v11.1.3), sha256 `5545b99070c7b3d1f4b3f0f58528786e982ef7c1a3d422dec7c2e6125e414554`, 4 files, 462 lines added, 32 removed:

| file | change |
| --- | --- |
| `src/components/dock/composables/useDockState.ts` | The hover wait runs only while the pointer is off a folded dock's persistent regions (above). |
| `src/components/dock/README.md` | The interaction contract states the rule. |
| `tests/components/custom/dock/GlassDock.persistent-hover.test.ts` | New: the 12 cases. |
| `tests-visual/release-10-1-3.spec.ts` | The cells that opened the dock by a rest on its persistent seat open it from the summary; a cell reads the rule (above). |

The source and unit-test hunks are round 1's, unchanged. Fixes only, no new public name; the one change in a public type is the doc comment on `onMouseEnter`. `git apply --check` passes on `release/11.1.2` (330a187a5) and on `release/11.2.0` (2ffa97b9e), each read with `git archive` of the patched paths into its own git root and removed once read (`tools/apply-check.sh`, `readings/apply-check-r2.log`).

On the cure tree:

- **The dock's unit suites** (`tests/components/custom/dock/`, `--maxWorkers=2`): 31 files pass, 277 tests pass, 1 expected fail, 1 skipped (`readings/unit-dock-r2-cure.log`), as in round 1. 11.1.3: 30 files, 265 pass, the same expected fail and skip (round 1, `readings/unit-dock-base.log`).
- **The full unit suite**: 37 failed, 2,512 passed, 5 expected fail, 14 skipped, in 286 files (`readings/unit-full-r2-cure.log`). Four files never started: their workers timed out at a load average of 82, and run alone they pass, 19 tests (`readings/unit-full-r2-cure-unstarted.log`). The failing tests are round 1's on both trees (`readings/unit-full-{base,cure}.log`, 39 each) less the two in `tests/docs/`: my archive's `--exclude docs` also left out `tests/docs/`, whose two files read the top-level `docs/` that no archive tree has (the tree is otherwise round 1's, file for file, but the spec). Every failure reads what an archive tree lacks (`docs/`, an unbuilt `dist/`, the package's own name).
- **vue-tsc**: `-p tsconfig.src.json` and `-p tsconfig.json` exit 0. `-p tsconfig.test.json` exits 2 with the two errors 11.1.3 has, in `FourierField.smoke.test.ts`, which imports the package by its own name, unresolved without a build (`readings/vue-tsc-r2-cure.log`; 11.1.3 in round 1, `readings/vue-tsc-tests-base.log`). `tsconfig.*.json` do not include `tests-visual/`; the spec is compiled by Playwright, which ran it in both engines.
- **The hold read for the invitation** (above): `readings/unit-open-press-hold-r2-{base,cure}-{1..4}.log`.

## The paused lanes' hover patches

Read with `git apply --check` on 11.1.3 and the cure, alone and in the lanes' two stacks (`tools/apply-lanes.sh`, `readings/apply-lanes-r2.log`; the patches are not edited):

| patch | on 11.1.3 | over the cure |
| --- | --- | --- |
| `m1-ports/M-10.patch` | does not apply (its base predates 11.1.2's dock-frames rows; the lane's rebase is `M-10.over-dock-frames.patch`) | does not apply |
| `m1-ports/M-10.over-dock-frames.patch` | applies | one hunk fails: `useDockState.ts` hunk 3, the timer's delay (`HOVER_INTENT_MS` to the prop's value). Over the cure the same one-line change goes in `startHoverIntent`. |
| `m1-ports/M-10.over-M-13.patch` | does not apply alone, nor over `M-13.patch` (`GlassDock.vue:29` fails in both): the lane's own drift, not the cure's | does not apply |
| `m1-asks/M-13.patch` | applies | four hunks fail in `useDockState.ts`: the `onMouseEnter` doc line, the root's listener block, `syncDerived`, and the `onMouseEnter` rewrite |
| `m1-asks/M-13.over-M-10.patch` | applies over `M-10.over-dock-frames.patch` | does not apply, and its base (`M-10.over-dock-frames.patch`) does not apply over the cure |

The patch's spec change touches no file the lanes touch (`M-13` changes `tests-visual/dock-morph-family.spec.ts`, not `release-10-1-3.spec.ts`).

What M-13 needs over the cure. Both change when the wait starts and touch the same lines. M-13 starts it from a pointer that moved into the dock, or from the first real move after a still enter; the cure runs it only while the pointer is off the persistent end. Merged, M-13's test is a gate in front of the cure's: M-13's moved enter, or its first real move after a still one, is what sets the cure's `hoverArmed`, and where M-13 calls its own `startHoverIntent` it calls the cure's `followHover` (the two patches each define a `startHoverIntent`: the cure's is the timer, M-13's is the gate). M-13 starts from the root's `pointerenter`, which comes before `mouseover`, so the merged gate takes the point from that event (`pointerenter` carries `clientX` and `clientY`) and sets the cure's `pointerAt` before calling `followHover`; called with no point, `followHover` would start the wait until the `mouseover` that follows cleared it. Each `syncDerived` line clears its own flag when the dock opens. M-13's tests dispatch no `mouseover` and jsdom lays nothing out, so they read no persistent part and need no change; the cure's tests would add M-13's `pointerenter` at a moved screen point to their `enterAt`. M-10 needs only its one line moved.

## For 11.2.0

- **The idle window under `expandOn="press"`.** `README.md` says that under `"press"` "hover, focus and the idle timer are inert", but a dock mounted `"open"` arms the idle window at mount whatever `expandOn` says (`useDockState.ts:802`) and folds 6 s later. Either the README or the mount arm changes; a consumer that wants "open until the fold seat" holds it with `keepOpen()` meanwhile (the note).
- **A dock whose folded face is its persistent seats** (keyframes.js's Play, atlas's crest): whether a hover rule of its own is wanted, if anyone asks.
- **The rule reads where the pointer stands only from mouse events** (critic note 3): a persistent end that moves under a still pointer is read at the next move. 11.1.3 opened in those cases anyway.
- The release needs its bundle-ratchet rebind, as every release on this branch has had; that is outside the patch.

## On disk

Round 2's trees under `trees/`: `r2-base` and `r2-cure` (27 MB each, each its own git root) and `pw-r2` (320 KB, the Playwright output, whose `error-context.md` files the run table cites). Once their readings were taken I unlinked both trees' `node_modules` symlinks and logged them in `~/.dev-logs/disk-reclaim/DELETED.tsv`; the safety check refused the `rm -rf` of `r2-base`, so the trees are left for the owner. The check folders `tools/apply-check.sh` and `tools/apply-lanes.sh` make are removed by the scripts once read, and logged.

Round 1's trees are still on disk: `base` and `cure` (27 MB each; their `node_modules` symlinks unlinked in round 2 and logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`), `page-base-2`, `page-cure-2` (776 KB each) and `pw-out` (16 KB); the round-1 critic's `critic-r1`, `critic-r1-base`, `critic-r1-apply`, `critic-r1-page-*` and `critic-r1-pw`. Claude Code's safety check refused `rm -rf` of a tree by literal path in round 1 and again in round 2, so they are left for the owner. Nothing reads them; `tools/build-witness.sh`, `tools/apply-check.sh` and an archive remake what the witnesses need.

## Left to the owner

- Whether the docks whose folded face is their persistent seat (keyframes.js's Play, atlas's crest) want a hover rule of their own: 11.2.0, if anyone asks.
- Whether 11.2.0 should give a dock mounted open a way to stay open until its own fold seat folds it (the invitation's ruling), or only correct the README.
