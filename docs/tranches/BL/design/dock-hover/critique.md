# Dock hover: critique

## Round 1

Critic: claude-opus-5-5, 2026-12-02, 03:50 to 06:30. Read in full: `ROOT.md`, `NOTE-wedding.md`, `cure.patch`, `FROM-TRACKER.md`, `tools/probe.mjs` and the harness. `FROM-WEDDING.md` does not exist. Worked on my own archive of `release/11.1.2` at 330a187a5 (v11.1.3; its log read first), without `docs/`, its own git root, and a second archive kept as 11.1.3. `release/11.2.0` at 2ffa97b9e read with `git archive` only. Consumers read from `origin/master`; the tracker's `NavDock.vue` and the invitation's `Dock.vue` read as they stand, and the invitation's `refine` worktree (the preview's source) read with `cat` and `git log`. My tools are in `tools/critic-r1/`, my readings in `readings/critic-r1/`.

Verdict: the rule and the code hold. The patch does not ship as it stands: it turns existing release cells RED (B-1), and the note to the wedding session misses the hover shift's cause and the wedding session's own ruling on its dock (B-2, B-3).

### Blocking

**B-1. The cure turns `tests-visual/release-10-1-3.spec.ts` RED, and the patch leaves that spec as it is.** The spec's harness (`release-10-1-3/harness.ts`, fourier's canvas dock) has a `#collapsed` face and "Edit contour" in `#persistent-end` (`#persistent` when left-anchored), and several of its cells open the folded dock by resting the mouse on that seat. The cure keeps the dock folded there, which is its purpose, so those cells lose their premise. Run in Chromium with `tools/critic-r1/r1013.config.ts` (dock-safari's `o101.config.ts` pointed at this spec), the 360 and 1440 right-anchored cells:

| cell | 11.1.3 | cure |
| --- | --- | --- |
| O-110, a click on the anchored persistent seat reaches it | pass, pass | pass, pass |
| O-110, the expand grows from the anchored edge; the seat stays under the pointer | pass, pass | fail, fail: "the hover armed a morph", 0 frames |
| O-110, a press on the anchored persistent seat mid-expand is kept | pass, pass | fail, fail: `waitForFunction` for `data-morphing` times out |

Readings: `readings/critic-r1/r1013-chromium-critic-r1{,-base}.{json,log}`. The D-2 collapse cells (spec line 328), D-3 under reduced motion (447), the critique-4 plate cells (615) and the frozen-travel cells (752) open the dock by the same hover on "Edit contour" (code read, not run), so they lose their premise too. The D-1 critique-6 cell (878) still passes, but its premise ("the press began inside the dwell") no longer holds, since no dwell starts. The build seat ran `release-10-1-2.spec.ts` only. WebKit was not run on this spec; the cure's path does not differ by engine.

Needed in the patch: these cells open the dock by a hover on the summary (`[data-witness="summary"]`) and keep their own assertions (the anchored edge, the seat under the pointer, the press kept mid-expand, the collapse, the plate), and one cell asserts the new rule on this harness (a rest on "Edit contour" leaves the dock folded). Then the whole spec runs in Chromium and Playwright WebKit on 11.1.3 and the cure. `ROOT.md` should say that the 10.1.3 behaviour this reverses, a hover on fourier's anchored seat opening the dock with the seat held under the pointer, is reversed on purpose.

**B-2. (B) has a cause, and it is the invitation's; `ROOT.md` and the note do not name it.** The wedding session's dig (`~/Programming/wedding/design/DIG-0032.md`, section 5, file written by 03:24) measured no box moving on hover (0.00 px in 477 Chromium and 389 WebKit frames), which matches this record, and found what does move: the Home seat's mark. `src/mark/WeddingMark.vue` in the `refine` worktree, with `interactive`, restarts its Fourier drawing on `pointerenter` from 3 terms (`terms = 3 * (max / 3) ** e`, `DRAW_MS` 900), so at +16 ms the mark is a blob low and to the left on the seat's disc, regrowing over about 400 ms. I read that code and the dig's frames (`design/shots/dig-0032/docklook-4180-gpu-1440-dark-rest.png` against `...-hover-Home-16ms.png`: the mark drops to a low-left blob). The owner's screenshot 01 (00:32:54) is this seat, with "hover for this is bad". The master tree's `src/dock/Dock.vue` does the same on `pointerenter` (`mark?.flourish(3)` on the FourierMark). `ROOT.md` lists "The Home mark redraws its path" and moves on because no box changes; the shift the owner saw is drawn, not laid out.

Needed: `ROOT.md`'s B row reads "no box moves (glass and the wedding dig agree); the drop on hover is the invitation's Home mark redrawn from 3 terms", and the note gives the change (do not restart the mark from 3 terms on hover; if it answers the hand, keep the outline whole) and drops the console snippet and the ask for frames, which the wedding session has already answered ("Nothing needs to go to glass-ui's FROM-WEDDING.md").

**B-3. The note to the wedding session is not in Mike's voice, and its advice on the invitation's dock misses the wedding's 01:58 ruling.**

- It is signed "Thanks, Mike" and speaks of Mike in the third person: "Here is where Mike's two dock notes from tonight landed", "which is what Mike asked for", "Could you ask him which browser". It reads as from a third party. It needs to be in the first person throughout.
- `~/Programming/wedding/design/owner-2026-12-02-0032/NOTES.md`, newest section (01:58), rules for the builders: "The dock folds only on its own fold seat and opens only on a press of the folded face." The note recommends `collapse="open"` with the default hover. For "opens only on a press" the invitation needs `expand-on="press"`. For "folds only on its own fold seat" glass 11.1.x has no mode: a dock mounted `"open"` arms the six-second idle fold at mount whatever `expand-on` says, and under `"press"` focus leaving the dock or a press outside also folds it. I read the first part directly: mounted `collapse="open"`, `expand-on="press"`, nothing touching it, the dock is folded 6.1 s later (`tools/critic-r1/GlassDock.open-press.critic.test.ts`, `readings/critic-r1/unit-critic-open-press.log`). The note should say what glass gives (`collapse="open"`, `expand-on="press"`, a fold seat calling the dock's exposed `collapse()`) and what it does not (staying open past the idle window), so the wedding session can weigh it.

### What holds

- **The patch.** sha256 `b3400549a9c7db85d5daaebe97250a4ea6779565f60884d5fd9142997bb69956`, 3 files, 382 added and 15 removed. `git apply --check` passes on `release/11.1.2` and on `release/11.2.0`, each from its own archive. `src/components/dock/` and `tests/components/custom/dock/` do not differ between the branches.
- **Root A is glass's, and the rule matches the owner's words.** On 11.1.3 `onMouseEnter` starts the wait wherever the pointer enters, and the seat's claim begins only at a press. The cure decides only whether the wait starts; every posture change still runs through the morph, so nothing changes instantly. Both crossings resolve as `ROOT.md` says, and the reasons hold: a wait that ran out after the pointer reached the switch would move the switch from under it. Counting the rim around the switch as the switch rests on the slow cell, which I reran (below). The open dock, press mode, a dock that never folds, a dock whose folded face is its persistent seats, keyboard focus and a fold under the pointer read as before, in code and in my unit cases.
- **The cure's unit file.** It fails 6 of 12 on 11.1.3 and passes 12 of 12 on the cure. The dock suites on the cure: 31 files, 277 pass, 1 expected fail, 1 skipped (`readings/critic-r1/unit-dock-cure.log`).
- **My adversarial unit cases** (`tools/critic-r1/GlassDock.persistent-hover.critic.test.ts`), 10 of 10 on the cure. 4 fail on 11.1.3, each a behaviour the cure changes on purpose: a press held on the switch and dragged onto the face opens nothing until it ends, and the next move opens the dock; a press begun on the face and released on the switch leaves the dock folded; a leading `#persistent` region and the pad before it hold the dock folded; after a fold and a leave, a fresh enter on the switch stays folded. 6 hold on both trees: a touch tap's compatibility events on a hover-mode dock (the switch toggles with the dock folded, then a tap on the face opens it), an enter with no `mouseover` before it starts the wait as on 11.1.3, press mode, a dock that never folds, keyboard focus on the switch with the pointer resting on it opening the dock at once, and a control.
- **vue-tsc** on the cure: `tsconfig.src.json` and `tsconfig.json` exit 0; `tsconfig.test.json` has the same two `FourierField.smoke.test.ts` errors as 11.1.3. **The full unit suite**: I compared the build seat's two logs; the 109 failing lines are the same on both trees.
- **The witnesses, rerun on my own builds** (`tools/critic-r1/probe-critic.mjs`; the build seat's cells plus mine: `diag`, from above and left of the face across its rim onto the switch in about 225 ms; `start`, a leading region (`start=1`); `rtl`; `touchHover`, the tracker forced to `expand-on="hover"` at 390 with touch; `pressFace`, a click on the switch, then a move onto the face).
  - Chromium, all four light and dark, Reduce Motion on and off combinations (`readings/critic-r1/chromium.{json,log}`): 11.1.3 0 of 4 and the cure 4 of 4 in `rest`, `slow`, `search`, `diag`, `start`, `rtl`, `crossEF`, `crossFE`, `pressFace`; `face`, `tap` and `touchHover` 4 of 4 on both. One 11.1.3 `rtl` cell timed out loading the page.
  - Playwright WebKit (`readings/critic-r1/webkit.{json,log}`): 11.1.3 read in all four combinations, 0 of 4 in every cell the cure changes, 4 of 4 in `face`, `tap` and `touchHover`. The cure passed every cell in light with Reduce Motion on and off, and `rest`, `slow`, `search`, `diag` and `start` in dark with motion; then WebKit stopped loading pages (a `page.goto` timeout at 10:34:57 UTC, then 17 minutes with nothing). I stopped the run and did not retry it. For the cure in dark, WebKit rests on the build seat's `readings/webkit-cure.json`, which passes every cell in both dark combinations.
  - `kbd`: on both trees Tab reaches the run as one stop (the toolbar's roving tabindex; arrow keys move within it) and then the switch, and the first Tab opens the dock. My cell expected every seat as its own Tab stop; that was my error, not a difference between the trees.
  - `openSeat` (open the dock by the face, then click the switch where it stands): 11.1.3 0 of 4 and the cure 2 of 4, the scheme not flipping in the failures. A rerun with click logging passed its first 11.1.3 cell, then the machine stalled and the guard stopped it at 10 minutes. The open dock never enters the cure's path (`followHover` returns unless the dock is folded), so I do not put this on the cure; it is unexplained.
- **The release cells** the build seat ran: its four reports read 52 of 52 each.
- **The lanes' patches.** Every row of the table in `ROOT.md` reproduces on my archives (`git apply --check` on 11.1.3, on the cure, and on the stacks).
- **Semver.** Fixes only. No exported name or signature changes; the one change in a public type is the doc comment on `onMouseEnter`.

### Notes (not blocking)

1. **The consumer list is short.** Besides the tracker and fourier's `AppDock.vue`, the cure changes daraksha's `src/shell/SiteDock.vue` on the motion page (`#persistent-end` holding Play, a `#collapsed` face, hover) and glass's own demo dock `demo/shell/BottomDock.vue` (`#persistent` with the categories seat and a separator, `#persistent-end` with Previous and Next, a `#collapsed` title, hover on a fine pointer), and the canvas-tools story. Each change is the fix itself. fourier's `#persistent-end` seat is its phone-only pane switch, so on a desk nothing there changes.
2. **`M-10.over-M-13.patch`** does not apply on 11.1.3 with M-13 applied either (`GlassDock.vue:29`), so "does not apply alone (it sits on M-13)" understates it; the lane's own drift, not the cure's. **The M-13 merge sketch** has a gap: M-13 starts from the root's `pointerenter`, which comes before `mouseover`, so a `followHover` called there has no point yet and starts the wait, until the `mouseover` that follows clears it. The merge should take the point from the pointer event itself (`pointerenter` carries `clientX` and `clientY`).
3. **The rule reads where the pointer stands only from mouse events.** A persistent end that moves under a still pointer (a folded face whose name changes width, a fold still in flight when the pointer comes back) is read at the next move. 11.1.3 opened in those cases anyway, so this is not a regression.
4. **Pre-existing, for 11.2.0:** `README.md` says that under `expandOn="press"` "hover, focus and the idle timer are inert", but a dock mounted `"open"` folds on the mount-armed idle window under `"press"` too (B-3's reading). Either the README or `useDockState` (`if (state.value === "hover") scheduleCollapse()` at mount, with no press check) should change.
5. The release will need its bundle-ratchet rebind, as every release on this branch has had. That is outside the patch.

### On disk

My trees under `trees/` are `critic-r1` (the cure, 27 MB), `critic-r1-base` (11.1.3, 27 MB), `critic-r1-apply` (the apply-check stacks, 15 MB), `critic-r1-page-base` and `critic-r1-page-cure` (the witness pages, 780 KB each) and `critic-r1-pw` (Playwright output, 108 KB). I removed the two `node_modules` symlinks and logged them in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Claude Code's safety check refused the `rm -rf` of the trees by literal path, so they are left for the owner with the build seat's `base`, `cure`, `page-*-2` and `pw-out`. Nothing reads them; `tools/critic-r1/build-witness.sh` and an archive remake them.

## Round 2

Critic: claude-opus-5-5, 2026-12-02, 19:27 to 21:19, after the 18:45 reboot. Two earlier attempts at this round left partial readings and no critique (`readings/critic-r2/`, 11:38 to 13:25, and `readings/critic-r2b/`, 17:56 to 18:33, stopped for the reboot); I read them and rely on neither (their probe and harness are the base of mine). Read in full: `ROOT.md`, `NOTE-wedding.md`, `cure.patch`, round 1 above, `FROM-WEDDING.md`, `FROM-TRACKER.md` (sections 5, 17:40, and 6, 20:15, included), `press-idle.patch` and `driver/resume/PAUSE-2026-12-02-reboot.md`. `release/11.1.2` at 330a187a5 (v11.1.3) and `release/11.2.0` at 2ffa97b9e, logs read first, both unchanged since the record. My trees under `trees/`, each an archive without the top-level `docs/` (`tests/docs/` kept), its own git root, `node_modules` a symlink to the main checkout: `r2c-base` (11.1.3 with only the patch's two test files, so its cells read 11.1.3's dock), `r2c-cure`, `r2c-1120` (rc.2 with the cure), `r2c-1114` (the cure with `press-idle.patch`, which the pause plan lands with it in 11.1.4) and `r2c-rc3` (rc.2 with rc.3's six dock rows). The consumers, read at 19:30 and again at 21:15 because both moved during the round: the tracker's `NavDock.vue` (changed at 18:04 and at 20:33) and `FilterDock.vue`; the invitation's master tree (`src/dock/Dock.vue`, unchanged since Dec 1), its `refine` worktree at ca44fb5 and then at 3b2a4cf (21:12), and `design/owner-2026-12-02-1656/NOTES.md`; the other consumers from `origin/master`. Tools in `tools/critic-r2c/`, readings in `readings/critic-r2c/`. Engines: Playwright's Chromium headless shell and Playwright's WebKit. Nothing here is a reading of Safari.

Verdict: round 1's three items are cured, and the cure holds: the root, the rule, the code, the witnesses in both engines, the spec, the suites and the stacks. The patch can ship as it is. The note cannot. It was written at 10:44 against the docks and rulings of that hour. Since then the owner replaced the ruling it answers, both consumers rebuilt their docks (the tracker last at 20:33, the invitation last at 21:12), and the pause plan put a second change into 11.1.4. Three items block, all in the note and the record.

### Blocking

**B-1. The note's tracker section describes a dock the tracker no longer has.** `NavDock.vue` as it stands (20:33): two `GlassDock`s 8 px apart in a centred row, the pages' dock and a capsule holding Search and the `DarkModeToggle`, both `:collapse="false"` at every width. The header gives the reason: on a phone a tap on the switch counted as a press outside the pages' dock, folded it and slid the capsule 59 px (`FROM-TRACKER.md` section 6). `FilterDock.vue` is `:collapse="false"` as well. The cure reads only a folded dock's persistent regions, and `press-idle` only a press dock's idle window, so 11.1.4 reaches none of the tracker's docks. The note says the opposite: its settings (`collapse="closed"`, ... the switch and Search in `#persistent-end`) "are what the fix reads", moving `package.json` from 11.1.3 to 11.1.4 "is the whole change", and its header-comment suggestion names a sentence the file no longer has. `ROOT.md`'s refs and consumer list name the tracker as a dock the cure changes.

Needed: the tracker section rewritten against the file as it stands: 11.1.4 changes nothing for its docks, and there is nothing to drop. It answers `FROM-TRACKER.md` sections 5 and 6, which the note predates: 11.1.4 has no detached end; with `press-idle` (B-3), `collapse="open"` with `expand-on="press"` is section 5's "open at rest, foldable by a press", though a press on a capsule beside it is still a press outside (section 6). `ROOT.md`'s refs follow, and its "For 11.2.0" carries the detached end as the tracker's ask.

**B-2. The note's invitation section answers a ruling the owner has replaced, for a dock the invitation no longer has, and misses the slide its new row has.**

- The owner's 16:56 notes replaced the 01:58 ruling. Point 4: "the dock should be collapsible after first interaction". The wedding session's 17:02 line: "Point 4 replaces the 01:58 ruling ... his word wins". Point 16: "the darkmode area and music area should be fissioned out in the dock, glass-ui style". `refine` has built both (964dcf0 at 19:42, 9e9b026 at 19:49, merged at 21:12). The cards' dock mounts `collapse="open"`, with hover under a fine pointer and press under a coarse one. It is held with `keepOpen()` until the visitor's first press, key, wheel or touch, then let go with `release()`. It has no fold seat and no persistent slot. The moon and the song are a second `GlassDock :collapse="false"` beside it, which holds the cards' dock while a hand is on it. The note's recipe (hold while open, a fold seat calling `collapse()`, the moon and the song in `#persistent-end`) answers the replaced ruling for the dock that was there before.
- What 11.1.4 changes for that dock. The hover cure: nothing. The cards' dock has no persistent region, and the moon is in a dock of its own, so a hand on it never opens the cards' dock; that is the owner's (A), met by the layout. `press-idle`, if it ships: on 11.1.3 `release()` arms the idle window under `"press"` too (`useDockState.ts`, `release`, line 638 on 11.1.3; `press-idle.patch`'s test header says the same), so on a phone the cards' dock folds six seconds after the first touch with nothing pressed. With `press-idle` it stays open until a press elsewhere, Escape or focus leaving. That is what the invitation's header already says ("under a coarse one a press opens it and a press elsewhere folds it").
- The slide. The row is centred (`styles.css`, `@utility site-dock`: `display: flex; justify-content: center; gap: 0.5rem`), so each fold and each open of the cards' dock moves the capsule beside it. Under a fine pointer, a hover onto the folded cards' dock opens it. It is the tracker's row at 18:04 (`collapse="open"` beside a `:collapse="false"` capsule, 0.5rem apart, centred), and I measured that row (`harness/Pair.vue`, cell `pairFold`). The pointer rested on the capsule's switch from load, and the pages' dock folded on the idle window 5.4 to 5.5 s after load with nothing touching it. The switch moved 447.08 px (Chromium) and 447.16 px (WebKit) from under the pointer, and the click landed on the page with no flip. This happened on 11.1.3 and on the cure alike, in all four Chromium combinations and both WebKit ones (`readings/critic-r2c/{chromium,webkit}-extra-summary.txt`). The tracker measured the same on a phone (59 px) and stopped its pages' dock folding at 20:33. The invitation's hold covers a hand resting on the capsule. It does not cover a fold or an open while the hand is elsewhere, or a hover that opens the cards' dock. I did not measure the invitation's own widths.

Needed: the invitation section rewritten against `refine` as it stands. The hold recipe goes. The mark is one line: done in `refine` ("a pointer changes its colour, never its drawing"). The section says what 11.1.4 changes, as above. It names the slide and its cause: the centred row sets the capsule's place from the cards' dock's width. The change is the invitation's to make, in its row: lay the pair so the capsule's place does not depend on that width. 11.1.4 changes no dock's size.

**B-3. The record and the note disagree with what 11.1.4 is planned to carry.** The pause plan (`driver/resume/PAUSE-2026-12-02-reboot.md`, "After the reboot", item 4) lands `press-idle.patch` (5d5173cf) with the cure in 11.1.4 and sends `NOTE-wedding.md` with it. `ROOT.md` routes the same change to 11.2.0 ("For 11.2.0", first bullet). The note tells the wedding session three things that contradict it:
- that a `collapse="open"` dock folds on the idle window under `"press"` "on 11.1.3 and on 11.1.4 alike";
- that the mismatch is "on my list for glass-ui 11.2.0";
- that without the hold "each of those three folds it".

On `trees/r2c-1114` (the cure with `press-idle`), the build seat's reading behind the note's "I tried exactly this" paragraph (`tools/GlassDock.open-press-hold.test.ts`) fails its control row with "open after three idle windows: expected true to be false". A press dock mounted open stays open there. The rest of the dock suites pass on that tree (34 of 35 files, 300 tests, the cure's file and `press-idle`'s among them; `readings/critic-r2c/unit-dock-1114.log`). `press-idle.patch` applies over the cure on both branches and over rc.3's stack.

Needed: `ROOT.md` says what 11.1.4 carries (the cure alone, or the cure and `press-idle`), and its "For 11.2.0" follows. The note's lines on the idle window follow the same decision. If `press-idle` ships, the note says what it changes for the invitation's cards' dock on a phone (B-2).

### What holds

- **Round 1's items.**
  - B-1: the patch carries `release-10-1-3.spec.ts`. The cells that opened the dock by a rest on the persistent seat now open it from the summary, with their assertions kept. The new 11.1.4 cell reads the rule (below).
  - B-2: `ROOT.md` names the mark and the dig.
  - B-3: the note is in the first person and read the 01:58 ruling (since replaced: B-2 above).
- **The patch.** sha256 `5545b99070c7b3d1f4b3f0f58528786e982ef7c1a3d422dec7c2e6125e414554`, 4 files, 462 lines added and 32 removed:
  - `src/components/dock/README.md`;
  - `composables/useDockState.ts`;
  - `tests-visual/release-10-1-3.spec.ts`;
  - the new `tests/components/custom/dock/GlassDock.persistent-hover.test.ts`.

  `git apply --check` passes on `release/11.1.2` and on `release/11.2.0`. The patched paths and `dark-mode-toggle/` are identical on both branches. The source hunks are round 1's byte for byte (`cmp` against round 1's tree), so round 1's readings of them stand. No exported name, prop, emit, slot or signature changes. The one change in a public type is the doc comment on `onMouseEnter`. Fixes only.
- **Root A and the rule.** The root is glass's: on 11.1.3 the root's `mouseenter` starts the 60 ms wait wherever the pointer enters, and the seat's claim waits for a press. The rule matches the owner's words:
  - A rest on the persistent end leaves the dock folded, and the first click acts.
  - A hover elsewhere opens it.
  - Both crossings resolve as `ROOT.md` says. Its reason for the face-then-end crossing holds: an open after the pointer reached the switch moves the switch from under it.

  Every posture change still runs the morph; the cure decides only whether the wait starts. These keep their 11.1.3 paths (code read; cells below): keyboard focus, touch, press mode, a dock that never folds, a persistent-face dock, and a fold under the pointer. The reading holds for an engine that sends the enter before the over, and for an end region laid at the leading edge as right-to-left lays it (my two unit cases, `tools/critic-r2c/GlassDock.persistent-hover.critic-r2c.test.ts`).
- **Units** (`--maxWorkers=2`):
  - The cure's file fails 6 of 12 on 11.1.3 and passes 12 of 12 on the cure.
  - Round 1's 10 cases fail 4 on 11.1.3, and my 2 both fail there. All 12 pass on the cure.
  - The dock suites, on the cure and on rc.2 with the cure: 31 files, 277 pass, 1 expected fail, 1 skipped. On 11.1.3 the same, less the 6.
- **vue-tsc** on the cure: `tsconfig.src.json` and `tsconfig.json` exit 0. `tsconfig.test.json` exits 2, with 11.1.3's two `FourierField.smoke.test.ts` errors only.
- **The full unit suite**, 294 files, with the same test files on both trees (the three hover files on both):
  - the cure: 39 failed, 2,547 passed;
  - 11.1.3: 51 failed, 2,535 passed.

  By name, the cure fails nothing 11.1.3 passes, and 11.1.3's extra failures are exactly the 12 hover cases. The failures common to both trees read files an archive lacks, as round 1 found.
- **The witnesses**, rerun on my own builds (`tools/critic-r2c/probe.mjs`, with `harness/Tracker.vue` rebuilt from `NavDock.vue` as it stood at 02:03, the dock the note answers). Each entry reads 11.1.3 / the cure. Chromium ran all four combinations of light and dark with Reduce Motion on and off. WebKit ran all four for the first eight rows, and two (light with motion, dark reduced) for the rest:

  | cell | Chromium | WebKit |
  | --- | --- | --- |
  | rest: onto the switch, 600 ms, click | 0/4 / 4/4 (11.1.3 opens 74 to 81 ms after arrival; the click lands on Photographer) | 0/4 / 4/4 |
  | slow: onto the switch from 40 px above over about half a second | 0/4 / 4/4 (11.1.3 opens 376 to 429 ms before arrival) | 0/4 / 4/4 |
  | restSearch | 0/4 / 4/4 | 0/4 / 4/4 |
  | face | 4/4 / 4/4 | 4/4 / 4/4 |
  | crossEF: the switch 300 ms, then the face | 0/4 / 4/4 (the cure opens 109 to 131 ms after the move) | 0/4 / 4/4 |
  | crossFE: in on the face, onto the switch in 11 to 20 ms | 0/4 / 4/4 | 0/4 / 4/4 |
  | tap: 390, touch | 4/4 / 4/4 | 4/4 / 4/4 |
  | touchHover: 390, touch, `expand-on="hover"` | 4/4 / 4/4 | 4/4 / 4/4 |
  | vRest / vFace: a vertical dock | 0/4 / 4/4; 4/4 / 4/4 | 0/2 / 2/2; 2/2 / 2/2 |
  | zoomRest / zoomFaceL: a CSS zoom of 1.25 on an ancestor | 0/4 / 4/4; 4/4 / 4/4 | 0/2 / 2/2; 2/2 / 2/2 |
  | tipSearch: seats and Search in Tooltips | 0/4 / 4/4 | 0/2 / 2/2 |
  | pressDesk: `expand-on="press"` at 1440 | 4/4 / 4/4 | 2/2 / 2/2 |
  | openSeat: a persistent seat in the open dock | 4/4 / 4/4 | 2/2 / 2/2 |

  Two cells were read without a pass, and both trees behave alike in them:
  - `refold`: a fold under the pointer is not reopened by its moves; the switch then acts; back on the face, the dock stays folded.
  - `clickFaceLeave` (a click on the switch, then the face, then away): on the cure the switch flips, the face then opens the dock, and it folds after the leave. Chromium's press leaves focus on the switch, WebKit's on the body. On 11.1.3 the dock opens before the click, and the click misses the switch.
- **The 10.1.3 spec**, whole, one worker. On the cure:
  - Chromium: 62 pass. The 2 CDP touch-swipe cells fail at their first assertion, before any hover, as `ROOT.md` reads them on both trees.
  - WebKit: 62 pass, with those 2 skipped.

  The new 11.1.4 cell on 11.1.3 is RED 4 of 4 in both engines: 32 frames of a morph under the resting pointer in Chromium, 17 or 18 in WebKit. The dev server's "Build failed with 48 errors" lines come from its dependency scan of probe pages under `tests-visual/` that import vendored trees an archive does not hold; the spec's own harness loads.
- **The 10.1.2 release cells** (`dock-safari/tools/critic-r1/o101.config.ts`) on the cure: 52 of 52 in Chromium and in WebKit.
- **(B).** Glass's frames and the wedding dig agree that no box moves. The cure does not touch a dock that never folds, or a press dock (`onMouseEnter` returns under `isQuiet()` and `pressOnly()`, and `followHover` under both).

  I loaded the invitation's preview (127.0.0.1:4180, the wedding session's server) read-only and headless, with its RSVP endpoints blocked (`tools/critic-r2c/invite-read.mjs`). It still served a build from before 19:42: its dock has the fold seat. At 1440, in light and dark, the mouse went onto each of its ten seats, rested 900 ms, and left. No box of the root, the plate or any seat moved in any frame, in Chromium (43 to 182 frames a seat) or WebKit (90 to 106), and the dock never folded (`readings/critic-r2c/invite-{chromium,webkit}.json`). The master tree's `Dock.vue` never folds, so the cure does not reach it.
- **The lanes' patches.** On my trees every row of `ROOT.md`'s table reproduces:
  - Over the cure, these fail: `M-10.patch`, `M-10.over-dock-frames.patch` (its `useDockState.ts` hunk at the timer's delay), `M-10.over-M-13.patch`, `M-13.patch` and `M-13.over-M-10.patch`.
  - On 11.1.3, `M-10.over-dock-frames.patch` and `M-13.patch` apply.

  `press-idle.patch` applies over the cure on both branches and over rc.3's stack (`readings/critic-r2c/apply-stacks.log`, `apply-rc3-stack.log`).
- **Consumers** (`origin/master`): the record's list holds.
  - daraksha's `ControlsSeat.vue` has the persistent slots, but its one page (`PortraitsPage.vue`) gives it none.
  - keyframes.js's transport dock has no `#collapsed`: a persistent face, unchanged.
  - value.js has no persistent slot.
  - atlas is on 6.0.0.
  - The tracker and the invitation: B-1, B-2.
- **Laws.**
  - Nothing changes instantly: the cure gates a wait, every open and fold runs the dock's morph, and the reduced-motion cells pass.
  - No masking fallback: an enter with no known point starts the wait as 11.1.3 did, and the next over or move corrects it.
  - At the root, and small: one composable, internal names.

### Notes (not blocking)

1. **The merge into 11.2.0 meets rc.3 first.** The pause plan lands rc.3 (with `M-10.over-dock-frames.patch`) before 11.1.4 merges into `release/11.2.0`. On rc.2 with rc.3's six dock rows, the cure's `useDockState.ts` conflicts in one place: `onMouseEnter`'s timer body, where M-10 has put `typeof hoverIntent === "number" ? hoverIntent : hoverIntent.value` (`git apply -3`, `apply-rc3-stack.log`). The resolution is the one `ROOT.md` gives for the other order: keep the cure's `onMouseEnter`, and give `startHoverIntent` M-10's delay. `ROOT.md` should name the order.
2. **A pointer that reaches the switch along the dock, across the face, still loses it.** The `along` cells (`tools/critic-r2c/probe.mjs`) start 40 px left of the folded dock at the switch's height and cross the face onto the switch, in 12 moves over 355 to 470 ms and in 4 moves over 122 to 163 ms.
   - On 11.1.3 and on the cure alike, in Chromium (all four combinations) and WebKit (two), the dock opens 75 to 171 ms after the move began, before the pointer reaches the switch.
   - The switch moves 445.08 px (445.16 in WebKit), and the click lands on Photographer (`readings/critic-r2c/{chromium,webkit}-along-summary.txt`).

   This is the rule as written, and what 11.1.3 did. The wait starts when the pointer enters the dock, so the face and plate before the end must be crossed inside 60 ms for the dock to stay folded. It is not the cure's regression, and neither wedding dock has a folded dock with a persistent end now. It is still the owner's (A) on one approach: a folded dock opens under a reader on the way to its switch. Taking it away needs the face's wait to measure a rest, starting again on each move. That touches the same lines as M-13's moved-pointer gate, so it belongs in 11.2.0, with M-13.
3. **The new unit file times the wait with real timers and 30 ms margins** (`wait(HOVER_INTENT_MS - 30)`, then "open before the wait"). A 30 ms wait that overruns past 60 ms under load reads as an early open. It held in all my runs, the full suites at a load near 40 included; fake timers would take the margin away.
4. **The critique-6 visual cell no longer runs a dwell across a right-click**: no dwell starts on the seat now. The 11.1.0 guard it covers still matters on a dock whose folded face is its persistent seats (keyframes.js's Play), where a hover on the seat starts the dwell. The unit suites keep it covered (jsdom lays nothing out, so no persistent part is read there).
5. **`README.md` says "(no `collapsed` slot)"; the code reads an empty summary** (`data-summary="empty"`), so a `#collapsed` slot that renders nothing reads as a persistent face. This is a wording point.
6. **`openSeat`** passed on both trees in both engines this time. Earlier runs on both trees disagree, so it is a flake:
   - Round 1: 0 of 4 on 11.1.3 and 2 of 4 on the cure.
   - The first attempt at this round: 0 of 4 on both, then 0 of 2 and 1 of 2, then 4 of 4 on both.

   It is on the open dock, which the cure's path does not enter.

### On disk

My trees under `trees/`:
- `r2c-base`, `r2c-cure`, `r2c-1120` and `r2c-1114` (27 MB each);
- `r2c-rc3` (25 MB);
- `r2c-page-base` and `r2c-page-cure` (1 MB each);
- `r2c-pw` (184 KB).

Once their readings were taken I unlinked their four `node_modules` links, and those of this round's earlier attempts (`c2-base`, `c2-cure`, `critic-r2`, `critic-r2-base`, `critic-r2-1120`), each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The session's safety check refused the `rm -rf` of the trees by literal path, as it did for the earlier rounds' trees, so they are left for the owner with those. Nothing reads them; `tools/critic-r2c/build-witness.sh`, `chain.sh` and an archive remake them. No server or browser of mine is left running.
