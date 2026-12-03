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

## Round 3

Critic: claude-opus-5-5, 2026-12-02 23:27 to 2026-12-03 00:46. Read in full: `ROOT.md` (round 3 on top; round 2 below, which I compared with its text at 47abb6531: unchanged), `NOTE-wedding.md`, `merge/MERGE.md`, `merge/resolve.sh` and the four resolved files, `FROM-TRACKER.md`, `FROM-WEDDING.md`, rounds 1 and 2 above, and the pause file's lines from 20:44 to 21:37, the 21:24 ruling that retires `press-idle` among them. Branches, logs read first: `release/11.1.2` at dc0b47007 (da59e2d5d, f47c6a164, then its ratchet rebind) and `release/11.2.0` at d515ec44b (rc.3's rows, e595e20db, then its ratchet rebind); both unchanged when I last read them, at 00:42, and neither `v11.1.4` nor `v11.2.0-rc.3` is tagged yet. My trees under `trees/`, each a `git clone --shared --no-checkout` of the repository with `docs/` out of its sparse checkout and `node_modules` a link to the main checkout's:

- `critic-r3`: a branch at `release/11.2.0`'s head, `git merge --no-commit --no-ff` of `release/11.1.2`, then `merge/resolve.sh`;
- `critic-r3-rc3`: `release/11.2.0`'s head;
- `critic-r3-1114`: `release/11.1.2`'s head (one reading at 330a187a5, checked out in that clone and back);
- `critic-r3-fix`: the same merge and resolution again, then the one change B-1 names.

Witness pages `critic-r3-page-{merge,rc3,1114,fix}`, built by the build seat's `build-witness.sh` from its harness, with `face=0` (an empty summary) and `eo=press` added to `Intent.vue`. Tools in `tools/critic-r3/`, readings in `readings/critic-r3/`. Engines: Playwright's Chromium headless shell and Playwright's WebKit. Nothing here is a reading of Safari.

Verdict: holds after fixes. The record cures round 2's three items at their roots, and every claim the note makes about the tracker and the invitation reads true against their files. The merge replays to the tree `MERGE.md` gives, and its resolution is the one `ROOT.md` names. The cure, M-10's delay and M-13's gate hold together on every cell the build seat read, in both engines and all four colour and motion combinations, and on all of mine but three: B-1's path, B-2's line, and note 1's, which 11.1.4 brought. Two items block, both in the merge: one path where M-13's disarm defeats the cure's "a press on the switch, then a move onto the face" rule, and the corrected press line, which says a dock opened by `expand()` folds on the idle window.

### Blocking

**B-1. A dock that comes under a still pointer on its persistent seat, and is pressed there before any move, never opens on a move onto the face.**

The path: a persistent seat comes under a pointer that has not moved (a page scrolled under it, a dock laid out under it, or any enter at a point the page does not know). The reader presses the seat without moving: the seat acts and the dock stays folded, as it should. Then the pointer moves onto the face. The cure's rule ("a press on the switch, then a move onto the face: the dock opens") and M-13's ("the first pointer move inside that goes somewhere starts it ... the arm lasts while the dock stays collapsed") both open it a wait after that move. It never opens, until the pointer leaves the dock and comes back.

- Unit (`tools/critic-r3/GlassDock.critic-r3.test.ts`, "a still enter, then a press on the persistent seat"): RED on the merge and on rc.3, GREEN on 11.1.4. Its control, the same path with no press, is GREEN on the merge.
- Browser (`probe-intent.mjs` `stillPress`: the intent page's Mode seat wheeled under a still pointer, a press there with no move, then onto the face). Chromium: merge 0/4, rc.3 0/4, 11.1.4 4/4 (open 79 to 88 ms after the move began). WebKit: merge 0/4, rc.3 0/4, 11.1.4 4/4 (open 107 to 136 ms after the move began).
- Root: M-13 (300a377b1) put `intentArmed = false` into `clearHoverIntent()`, and `onPressStart` (11.1.3's line) calls `clearHoverIntent()` on every seat press to drop a running dwell. After a still enter the arm is the only thing that will start the hover. The seat's press clears it, `hoverArmed` was never set, and no later move reaches `startHover` or `followHover`. On 11.1.4 the root's `mouseenter` armed the hover, so a press left it armed. The merge is where the gate took over that enter, so closing the path is the merge's.
- Read with a fix (`trees/critic-r3-fix`, `tools/critic-r3/fix-seat-press-keeps-arm.diff`): in `onPressStart`, a seat's press clears only the running timer and keeps the arm (one line becomes four). On that tree the dock suites pass whole (34 files, 314 pass, 1 expected fail, 1 skipped), and in my file the B-1 cell turns GREEN with no other cell changing. `stillPress` reads 4/4 in Chromium (open 83 to 86 ms after the move began) and 4/4 (108 to 136 ms) in WebKit; `scrollEnd` and `ef300` hold there (4/4 each in Chromium; in WebKit `scrollEnd` 4/4, and `ef300` opened 287 to 341 ms after the face in all four, its probe line 1/4 for the reason the intent table gives). Any form that keeps the arm across a seat's press does as well.

**B-2. The corrected press line says a dock opened by `expand()` folds on the idle window. Unless a hold is taken and let go, it never does.**

- The lines: the README, "A dock open without a press (mounted `"open"`, or opened by `expand()`) still folds on the idle window, armed at the mount and at each `release()`"; `useDockShellProps.ts`, `expandOn`, "A dock open without a press still folds on the idle window."; `useDockState.ts`, the option, "a dock open without a press still folds on the idle window."
- Read (my file, "the README's press line"): a press dock opened by `expand()` with no hold is still open after three idle windows on the merge, on rc.3, on 11.1.4 and on 11.1.3. The same dock held and let go folds one grace and one window after `release()` (GREEN on the merge). In the code, `expand()` clears the timer and arms nothing; under `"press"` `onMouseLeave` returns before `scheduleCollapse()`, and `onFocusOut` folds at once. The window is armed only at the mount and by `release()`; a press inside re-arms a window already armed.
- Needed: the three lines name the two arms the code has, as the note already does ("a dock mounted open, or let go by `release()`, folds one window later"). For the README, for example: "A dock mounted `"open"` still folds one idle window after mount, and a dock let go by `release()` one window after it; `keepOpen()` holds it open." The prop and option docs say the same, shorter. No code changes. `MERGE.md`'s paragraph on the press line follows.

### What holds

- **The replay.** In `trees/critic-r3`, the merge conflicts in `useDockState.ts` and the four orchestrator files; the README and the 10.1.3 spec merge cleanly, and the hover test comes in new. `resolve.sh` leaves nothing unmerged and prints the tree `e0605c34ba1551184b4b420b1a20fde69c560eb7` (5 files staged, 538 lines added, 64 removed), as `MERGE.md` gives. A second clone (`critic-r3-fix`, before its change) gave the same tree. The script refuses a relative path, a missing one, a path that is not a tree's top, a tree with no merge in progress and the main checkout. It checks each resolved file's blob on both sides and never commits. `MERGE.md`'s line counts read true: `useDockState.ts` +107 −29 against rc.3 and +173 −33 against 11.1.4, the prop docs +10 −9, the test +78 −33. da59e2d5d is `cure.patch` applied to 330a187a5 (both trees c9c8f2b1), so 11.1.4 carries the cure alone.
- **The resolution, against the brief.**
  - The cure's `followHover` and its block stand.
  - M-10's delay is in the cure's timer (`startHoverIntent`, its only caller `followHover`).
  - The two old `startHoverIntent`s are one timer (`startHoverIntent`) and one gate (`startHover`).
  - M-13's moved enter, or its first real move after a still one, sets `hoverArmed` and calls `followHover`, with the point taken from the pointer event.
  - `syncDerived` clears each flag on open, one line each.
  - `onMouseEnter` arms the intent only for an enter the root's `pointerenter` did not see (`!intentArmed && !hoverArmed`). The cure's own body could not stand, since it would open a dock scrolled under a still pointer; the gate does its work.
  - The README states both rules once and says "an empty summary".
  - No exported name, prop, emit, slot or signature changes, and `GlassDock.vue` is untouched. The new names are internal: `startHover` beside `startHoverIntent`, `followHover`, `onPersistentPart`, `onMouseMoveInside`, `hoverArmed`, `pointerAt`.
- **Units** (`--maxWorkers=2`):
  - The dock suites whole on the merge: 34 files, 314 pass, 1 expected fail, 1 skipped. The same on the fix tree.
  - The merge's hover file on rc.3: 8 of 14 fail (the cure's six and both new cases).
  - The build seat's open-hold file on the merge: 4 of 4.
  - My file, 17 cases. On the merge 14 pass; 3 fail, each the defect it names (B-1, B-2, note 1). Those that pass read the rules together: each engine's order (Chromium, Gecko, WebKit) onto the switch, then the face; `hoverIntent` 300 counted from the move onto the face, and from the face again after the switch; a still enter on the face of a dock with an end; an empty summary, still and then moved; a press dock; touch's compatibility events; a vertical dock, still on its end and then along it; a leave and a fresh enter; focus at once. On rc.3, 9 of 17 fail; on 11.1.4, 7; on 11.1.3, 12.
- **vue-tsc** on the merge: `tsconfig.src.json` and `tsconfig.json` exit 0; `tsconfig.test.json` exits 2 with the two `FourierField.smoke.test.ts` errors 11.1.3 has.
- **The cure's witnesses** (`probe.mjs` on my builds; 4 cells each, light and dark with Reduce Motion off and on; rc.3 / the merge):

  | cell | Chromium | WebKit |
  | --- | --- | --- |
  | rest: onto the switch, 600 ms, a click | 0/4 / 4/4. rc.3 opens 84 to 93 ms after arrival | 0/4 / 4/4. rc.3 opens 48 to 140 ms after arrival |
  | slow: onto the switch from 40 px above over about half a second | 0/4 / 4/4. rc.3 opens 407 to 434 ms before arrival | 0/4 / 4/4. rc.3 opens 504 to 625 ms before arrival |
  | restSearch: onto Search, a rest, a click | 0/4 / 4/4 | 0/4 / 4/4 |
  | face | 4/4 / 4/4. The merge opens 79 to 82 ms after arrival | 4/4 / 4/4. 58 to 133 ms |
  | crossEF: the switch 300 ms, then the face | 0/4 / 4/4. The merge opens 120 to 141 ms after the move onto the face | 0/4 / 4/4. 100 to 170 ms |
  | crossFE: in on the face, onto the switch inside the wait | 0/4 / 4/4 | 0/4 / 4/4 |
  | tap: 390, touch | 4/4 / 4/4 | 4/4 / 4/4 |
  | touchHover: 390, touch, `expand-on="hover"` | 4/4 / 4/4 | 4/4 / 4/4 |
  | vRest / vFace: a vertical dock | 0/4 / 4/4; 4/4 / 4/4 | 0/4 / 4/4; 4/4 / 4/4 |
  | pressDesk: `expand-on="press"` at 1440 | 4/4 / 4/4 | 4/4 / 4/4 |
  | refold (no pass line) | alike on both trees: folded by `collapse()`, still folded on the face, the switch flips, folded after the click and back on the face | the same |

- **The hover intent's cells, and mine** (`probe-intent.mjs`; rc.3 / the merge / 11.1.4):

  | cell | Chromium | WebKit |
  | --- | --- | --- |
  | scroll: `hoverIntent` 300; the face wheeled under a still pointer; a 4 px move | 4/4 / 4/4 / 0/4 (11.1.4 opens with no move). The merge opens 310 to 330 ms after the move | 4/4 / 4/4 / 0/4. 337 to 376 ms |
  | scrollEnd: the Mode seat wheeled under it; the move stays on the seat; then onto the face | 0/4 / 4/4 / 0/4 (rc.3 opens on the seat; 11.1.4 opens 50 to 56 ms after the face). The merge opens 293 ms after the face | 0/4 / 4/4 / 0/4. 293 to 330 ms |
  | flick: the default wait, one move onto the face | 4/4 / 4/4 / 4/4 | 4/4 / 4/4 / 4/4 |
  | scrollFaceEnd: `scroll` with a persistent end present | 4/4 / 4/4 / 0/4 | 4/4 / 4/4 / 0/4 |
  | emptyScroll: an empty summary; its seat wheeled under the pointer; a 4 px move | 4/4 / 4/4 / 0/4. The merge opens 306 to 310 ms after the move | 4/4 / 4/4 / 0/4. 321 to 343 ms |
  | ef300: `hoverIntent` 300; a move onto Mode, 1 s, then onto the face | 0/4 / 4/4 / 0/4 (rc.3 opens on the seat; 11.1.4 52 to 57 ms after the face). The merge opens 292 to 296 ms after the face | 0/4 / 3/4 / 0/4. The merge opens 290 to 334 ms after the face in all four. The miss is the probe's 250 ms check, which runs on Node's clock after an evaluate round trip, and in WebKit it landed after the open |
  | fe300: in on the face, onto Mode at 150 ms, 900 ms, a click, back onto the face | 0/4 / 4/4 / 0/4. One press; the merge opens 294 to 296 ms after the face | 0/4 / 4/4 / 0/4. 291 to 340 ms |
  | pressMoved: a press dock; moved onto the face, then Mode; a click on the face | 4/4 / 4/4 / 4/4 | 4/4 / 4/4 / 4/4 |
  | stillPress (B-1) | 0/4 / 0/4 / 4/4 | 0/4 / 0/4 / 4/4 |

- **`release-10-1-3.spec.ts`** whole on the merge, one worker, in the four combinations: in Chromium 62 pass and 2 fail in each, the D-1 CDP swipe cells, at their first assertion ("the swipe dispatched a press with no click"), before any hover; in WebKit 62 pass in each, the 2 swipe cells skipped (Chromium only). The build seat's reports (`readings/build-r3/r1013-*.json`) read as `MERGE.md` says, its rc.3 cells failing 4 of 4 in every combination of both engines.
- **The note, against the files** (read only):
  - The tracker. `NavDock.vue` as it stands (changed at 22:38, after the note's read) is still two `GlassDock`s 8 px apart in a centred row, both `:collapse="false"`, with Search and `DarkModeToggle` in the second. `FilterDock.vue` (18:00) is `:collapse="false"`. On 11.1.4 the cure's `onMouseEnter` returns at `isQuiet()`, so `hoverArmed` is never set on those docks and nothing of the cure runs. `GlassDock`'s slots on rc.3 and on the merge are `persistent`, the default, `collapsed`, `search` and `persistent-end`; `#actions` and the detached layout are the Configurator's (`ConfiguratorLayer.vue`). The open-at-rest answer matches the open-hold reading.
  - The invitation. `refine` at 5eb8357; `SiteDock.vue` (21:12) is as the note says. The cards' dock is `collapse="open"`, `:expand-on="coarse ? 'press' : 'hover'"`, held from mount, and let go after the first press, key, wheel or touch (after the leave, under a fine pointer). It has no persistent slot. The second `GlassDock :collapse="false"` takes and drops a hold on `pointerenter` and `pointerleave`. The mark's line is in its header. `@utility site-dock` has `display: flex; justify-content: center; ... gap: 0.5rem`. Points 4 and 16, and the session's lines on them, are in `design/owner-2026-12-02-1656/NOTES.md` as quoted.
  - The preview's numbers (`readings/build-r3/invite-slide-chromium.json`): the fold 6.84 to 6.90 s after the key, the dock 641.91 to 117.72 px wide at 1440, the capsule 262.09 px in 2 frames (59.39 px in 1 at 390), and the refold 6.03 to 6.08 s after the leave. The slide is half the width change, as a centred row gives. In WebKit, light, read only with the same blocking: the fold 6.89 s after the key at 1440 and 6.92 s at 390; the capsule 262.09 px and 59.39 px, each in one frame, and back by the same on the reopen; the refold 6.06 s after the leave at 1440 (`readings/critic-r3/invite-slide-webkit.json`). The requests it aborted were POSTs from the song's video player and Google's script checks; none went to the RSVP form.
  - The voice. First person throughout, "Hi," and signed "Thanks,\nMike", with no internal ids. The register lint finds nothing in any file of round 3 (the note, `MERGE.md`, `resolve.sh`, the four resolved files, `ROOT.md`'s round 3).
- **The record.** `ROOT.md` round 3 cures B-1 to B-3. Its tracker and invitation lines match the files; it says 11.1.4 carries the cure alone. `press-idle` is retired on the 21:24 ruling, as the pause file records. Its "For 11.2.0" carries the detached end, the along cells' wait, the persistent-face docks and the event-only reading. The build seat's deletions (the two trees' `node_modules` links and `r3-pw`) are gone and logged.
- **Laws.** Nothing changes instantly: the merge gates a wait, every open and fold runs the morph, and the reduced-motion cells pass. There is no masking fallback. The timer reads `hoverIntent` at each start.

### Notes (not blocking)

1. **11.1.4 changed a persistent-face dock's seat claim, and the merge carries it.** On a dock whose summary is empty (keyframes.js's transport, atlas's crest), a press on a seat inside the wait, then any move on that seat, opens the dock a wait later, under the pointer. 11.1.3 and rc.3 keep it folded until the pointer leaves or presses elsewhere (my file, "an empty summary: a press on its seat inside the wait": RED on 11.1.4, the merge and the fix tree; GREEN on 11.1.3 and rc.3). The cause: `followHover` ends the seat's claim at any point off a persistent part, and `onPersistentPart` is false everywhere on an empty summary. `ROOT.md`'s "as before" for these docks misses it. Its reach is small: the press must land inside the 60 ms wait, and a longer rest opens such a dock before the press, as on 11.1.3. For 11.2.0: end the claim only off the persistent regions' boxes, and keep the empty-summary test for the wait alone.
2. **Two guards no longer guard.** `hoverArmed` is set only by `startHover`, which sets `pointerAt`, and both are cleared together, so the two `pointerAt &&` tests in `followHover` never see null now that the cure's enter with no known point is gone. A few tokens; drop them or leave them.
3. **The capsule's jump is partly the dock's.** The capsule moves in one or two frames because the cards' dock's box takes its folded width at once while its plate morphs. The note puts it on the row alone ("That is the row's layout, not the dock's"). The remedy it gives holds; the 11.2.0 item for the detached end should carry that the dock's box steps.
4. `NavDock.vue` changed at 22:38, after the note's read ("as it stood at 20:33"); every claim still holds.
5. Wording in `MERGE.md`: git marks five conflicted hunks in `useDockState.ts` (the listener block's adds and removes are two), and `resolve.sh` "does no `cd`" though it runs two inside command substitutions, both chained with `&&` under `set -e`.
6. B-1's path is RED on rc.3 against rc.3's own rule too; the fix covers both.

### Not run, and why

- Real Safari, on the Mac or a phone: excluded by this run's rules; left to the owner's phone.
- The full unit suite: not asked, and the merge changes only the dock's files.
- `release-10-1-3.spec.ts` on rc.3: the build seat's reports read, not rerun.
- The invitation's preview in Chromium (the build seat's reading stands) and in WebKit's dark scheme.

### On disk

My trees under `trees/`:
- `critic-r3`, `critic-r3-rc3`, `critic-r3-1114` and `critic-r3-fix` (28 to 29 MB each);
- `critic-r3-page-merge`, `-rc3`, `-1114` and `-fix` (1 MB each);
- `critic-r3-pw` (160 KB), and `critic-r3-conflicted-useDockState.ts` (44 KB, the conflicted file as git left it, kept to read the hunks).

Once the readings were taken I unlinked the four trees' `node_modules` links, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The session's permission check refused the `rm -rf` of the trees and of `critic-r3-pw` by literal path, so they are left for the owner with the earlier rounds' trees. Nothing reads them; `tools/critic-r3/build-witness.sh`, `chain.sh` and a clone remake them. Two stray empty clones that a mis-split path made at the start (184 KB each) were removed and logged. No server or browser of mine is left running.

## Round 4

Critic: claude-opus-5-5, 2026-12-03 03:03 to 05:17. Read in full: `ROOT.md` (round 4 on top, then rounds 3, 2 and 1; rounds 2 and 1 match the text committed at 2662dc1a6, and so do rounds 1 and 2 of this file, but for one blank line), `NOTE-wedding.md`, `merge/MERGE.md`, `merge/resolve.sh` and the four resolved files, `FROM-TRACKER.md`, `FROM-WEDDING.md`, and rounds 1 to 3 above. Branches, logs read first: `release/11.1.2` at 7d760cd54 (the cure, 11.1.4's version, the overlay's leave fix, its CHANGELOG line and two ratchet rebinds) and `release/11.2.0` at d515ec44b. Neither moved during the round, and neither `v11.1.4` nor `v11.2.0-rc.3` is tagged. My trees under `trees/`, each a `git clone --shared --no-checkout` of the repository with `docs/` out of its sparse checkout and `node_modules` a link to the main checkout's:

- `critic-r4`: a branch at `release/11.2.0`'s head, `git merge --no-commit --no-ff release/11.1.2`, then `merge/resolve.sh`;
- `critic-r4-rc3`: `release/11.2.0`'s head;
- `critic-r4-1114`: `release/11.1.2`'s head.

Witness pages `critic-r4-page-{merge,rc3,1114,fix}`, built by the build seat's `build-witness.sh` from its harness. Tools in `tools/critic-r4/`, readings in `readings/critic-r4/`. Engines: Playwright's Chromium headless shell and Playwright's WebKit. Nothing here is a reading of Safari.

Verdict: holds after fixes. Round 3's two items are cured at their roots. A seat's press before the first move keeps the intent's arm, read GREEN in my unit cases and in both engines. The README's press line names the idle window's two arms, which are the code's. The merge replays to the tree `MERGE.md` gives, and its resolution is the one `ROOT.md` names. The cure's witnesses and the intent cells read as `MERGE.md` says, and so does the 10.1.3 spec, with Reduce Motion off. Every claim the note makes about the tracker and the invitation reads true against the files and branch it names. Two items block. One is in the merge: round 4's change gives the empty-summary seat claim (round 3's note 1) a second path, which the record says the merge does not have. The other is in the record: the 10.1.3 spec's rows "with Reduce Motion on" were read with it off.

### Blocking

**B-1. On a dock whose summary is empty, a seat pressed under a still pointer opens the dock at the next small move on that seat, however long after the enter the press came.**

The path: an empty-summary dock comes under a still pointer on its seat (a page scrolled, a dock laid out or mounted under a resting pointer). The move gate keeps it shut. The reader presses the seat without moving; the seat acts and the dock stays shut. Then the pointer moves a few pixels on the same seat.

- On the merge the dock opens a wait later, under the pointer on the seat it pressed.
- On rc.3 it stays folded until the pointer leaves or presses elsewhere: 11.1.3's seat claim.
- On 11.1.4 it opened at the enter, before the press (11.1.4 has no move gate).
- On round 3's resolution the seat's press dropped the arm, so the move started nothing (code read; that tree is gone).

Readings:

- Unit (`tools/critic-r4/GlassDock.critic-r4.test.ts`, "a press there at any time, then a small move on it: folded (the seat's claim)": a still enter, 2 s, a press, a 4 px move): RED on the merge ("opened under the pointer on the seat it pressed"), GREEN on rc.3, RED on 11.1.4 at its first line (open with no move).
- Browser (`probe-intent.mjs` `emptyStillPress`: `face=0`, the Mode seat wheeled under a still pointer, 1.2 s, a press with no move, then a 4 px move on the seat). Chromium: rc.3 4/4; the merge 0/4, open 69 to 76 ms after the move, the seat 5 px from where it was pressed (this page's dock grows on both sides from the centre); 11.1.4 0/4, open with no move. WebKit: rc.3 4/4; the merge 0/4, open 68 to 74 ms after the move, the seat 5 px from where it was pressed; 11.1.4 0/4, open with no move.
- Root: two lines meet. Round 4's `onPressStart` keeps the intent's arm across a seat's press, so the first move after it starts the hover. `followHover` ends the seat's claim at any point off a persistent part, and `onPersistentPart` is false everywhere on an empty summary (round 3's note 1). Before round 4 the press dropped the arm, and the second line was reached only by a press inside the 60 ms wait of a moved enter.
- The record says otherwise. `ROOT.md` round 4, note 1: "the merge carries 11.1.4's behaviour and no more. Its reach is small: the press must land inside the 60 ms wait". The B-1 row's "the change reaches nothing but a seat's press before the first move" is true of the line and not of what follows it on an empty summary.
- Read with the record's own 11.2.0 item ("end the claim only off the persistent regions' boxes, and keep the empty-summary test for the wait alone"): `tools/critic-r4/fix-empty-claim.diff`, two lines changed and one added in `onPersistentPart` and `followHover`, written into my tree and taken out after (`fix-read.sh`). There the dock suites whole, with the round-3 and round-4 critics' files (345 cases), read 341 pass, 1 expected fail, 1 skipped and 2 fail. The two that fail fail on every tree: the round-3 file's press-line case, which asserts the line round 4 corrected, and my scroll reading (note 3). Both empty-summary paths fold, the 60 ms one and this one. Chromium, on a page built from it: `emptyStillPress`, `emptyScroll`, `stillPress`, `stillPressSeat` and `scrollEnd` 4/4 each. WebKit, the same five: 4/4 each.

Needed, one of two:

- The merge takes the 11.2.0 item (that diff, or any form that ends the claim only off the regions' boxes), and the item comes off 11.2.0's list. This gives back rc.3's behaviour on both paths.
- Or `ROOT.md` and `merge/MERGE.md` say what the merge does: on such a dock, a press on a seat at any time after a still enter, or inside the wait of a moved enter, then any move on that seat, opens the dock under the pointer, where rc.3 keeps it folded.

**B-2. The 10.1.3 spec's rows "with Reduce Motion on" ran with it off.**

`tools/build-r4/r1013.config.ts` (and round 3's, `tools/build-r3/`) passes the setting as `use.reducedMotion`. Playwright 1.61.1 has no `reducedMotion` option: the context's options come from a fixed list of fixtures (`node_modules/playwright/lib/index.js`, `_combinedContextOptions`), which has `colorScheme` and not `reducedMotion`, so the key is dropped without a word. The spec says as much of `test.use({ reducedMotion })` above its D-3 describe, which sets `contextOptions` and so is the one cell that ran reduced. The colour scheme did apply.

- So `MERGE.md`'s four "reduced" rows, and `ROOT.md`'s "in each combination" for the spec in rounds 3 and 4, are second reads with Reduce Motion off. My own spec runs used the same config and have the same flaw (below).
- The probes are not touched: `probe.mjs` and `probe-intent.mjs` set it in `browser.newContext`, so the cure's witnesses and the intent cells were read under Reduce Motion as the record says. The hover rules were read there.
- Read with Reduce Motion on (`tools/critic-r4/r1013-reduce.config.ts`, the same config with `contextOptions: { reducedMotion }`, run by `reduce-read.sh`), Chromium: light only. The merge: 28 pass, 26 fail and 10 time out. 11.1.4: the same, and all 64 cells alike (`ctx-compare.py`). Every cell that fails asserts a morph ("the hover armed a morph", "the click-away armed a morph", "the expand morphed") or waits a minute for a frame mid-travel that a jump never paints, but for the two swipe cells, which fail as they do without it. The 28 that pass are the cells that assert no morph: the four 11.1.4 cells (the rest on the persistent seat), the clicks and taps on the seats, D-3, and the focus, drag and right-click cells. So under Reduce Motion the merge reads as 11.1.4 does. Dark was not read this way: four runs would outlast the guard's 30 minutes, so I stopped `reduce-read.sh` after the merge's light run, as its dark run began, and read 11.1.4's light run next (`reduce-1114.sh`; `reduce-read.log` says so). WebKit was not read this way (below).

Needed: `MERGE.md`'s table and `ROOT.md`'s two spec lines say the "reduced" rows ran with Reduce Motion off, and either drop them or read the spec again with the setting in `contextOptions`. Read that way, the spec's motion cells fail on every tree, so the row that tells anything is a comparison with 11.1.4's, as above, not a pass count.

### What holds

- **Round 3's items.**
  - B-1. `onPressStart` clears only a running timer on a seat's press, and the arm stays. My cases, each a still enter on the switch and a press there before any move, then:
    - straight onto the face: open a wait after the move;
    - with `hoverIntent` 300: shut at 250 ms, open by 350;
    - a first move that stays on the switch: shut; then onto the face: open;
    - a press that focuses the switch, as Chromium's does: shut through it, focus on the switch, then the face opens it;
    - a vertical dock, the same path along its column;
    - a press dock: moves on the face open nothing, and a press on the face opens it;
    - keyboard focus on the switch: open at once.

    One more case: a dock opened by focus and folded by `collapse()` under the pointer, whose moves then open nothing. All 8 are GREEN on the merge. On rc.3 the five that need the arm are RED. On 11.1.4 all are GREEN but `hoverIntent` 300, a prop 11.1.4 does not have.
  - B-2. The README's press line, the `expandOn` prop's doc and the option's doc name the mount and `release()` as the window's arms, and say `expand()` arms none. The code arms the window in two places: at mount (`if (state.value === "hover") scheduleCollapse()`) and in `release()`'s grace. `onPressStart` re-arms only a window already armed. Under `"press"`, `onMouseLeave` and `onFocusOut` return before they could arm one.
- **The replay.**
  - In `trees/critic-r4`, the merge of `release/11.1.2` at 7d760cd54 conflicts in `useDockState.ts` (five hunks) and the four orchestrator files. `resolve.sh` leaves nothing unmerged and prints `953beac7020e8813d7ccd4ec979a44ed8806a9d9` with "MERGE.md's" (22 files, 1692 lines added, 258 removed).
  - Against dc0b47007 and against f47c6a164, `git merge-tree --write-tree` with the resolution put into a throwaway index gives `61ef5f245379087c7c06745fcdd9f6a8e13cd37b` for both (5 files, 575 and 66).
  - The two trees differ in the leave fix's 17 files and in no file of the dock's. Of those 17, `outside.ts` changes in its doc comment only, and the overlay's `index.ts`, which the dock imports, does not change.
  - `MERGE.md`'s counts read true: `useDockState.ts` +114 −30 against rc.3 and +180 −34 against 11.1.4, the prop docs +12 −9, the hover file +104 −33 against 11.1.4's with 15 cases.
  - `resolve.sh` refuses a relative path, a missing one, the main checkout, a subdirectory of a tree and a tree with no merge in progress, each before any git write. It never commits.
- **The resolution, against the brief.** As round 3's critic read it, with round 4's change:
  - the cure's `followHover` stands, and `startHoverIntent` is the one timer with `hoverIntent`'s delay;
  - `startHover(e)` is the gate, taking the point from the pointer event;
  - `onMouseEnter` arms only an enter the root's `pointerenter` did not see;
  - each `syncDerived` line clears its own flag;
  - the README states both hover rules once and says "an empty summary".

  No exported name, prop, emit, slot or signature changes, and no public type changes but doc comments. The lines the merge adds to `src/` carry no ids.
- **Units** (`--maxWorkers=2`).
  - The dock suites whole on the merge: 34 files, 315 pass, 1 expected fail, 1 skipped. Among them are rc.3's hover-intent, run-plain, intent-move, press-posture and idle-window files and the merged persistent-hover file.
  - The merged hover file on rc.3: 9 of 15 fail, the nine `MERGE.md` names.
  - The round-3 critic's file on the merge: 15 of 17. The two that fail are the ones `MERGE.md` names: the press line it corrects, and the 60 ms empty-summary path.
  - My file, 11 cases: 9 pass on the merge. The two that fail are B-1 and the reading in note 3. On rc.3, 6 fail: five need the arm, plus the reading. On 11.1.4, 3 fail: `hoverIntent`, the empty summary opening with no move, and the reading.
- **vue-tsc** on the merge: `tsconfig.src.json` and `tsconfig.json` exit 0. `tsconfig.test.json` exits 2 with the two `FourierField.smoke.test.ts` errors 11.1.3 has.
- **The intent cells** (`probe-intent.mjs`, the dock 700 px down the page; light and dark, Reduce Motion off and on; rc.3 / the merge):

  | cell | Chromium | WebKit |
  | --- | --- | --- |
  | scroll: `hoverIntent` 300, the face wheeled under a still pointer, a 4 px move | 4/4 / 4/4. The merge opens 318 to 326 ms after the move | 4/4 / 4/4. The merge 317 to 326 ms after the move |
  | scrollEnd: Mode wheeled under it, a move on the seat, then the face | 0/4 / 4/4. rc.3 opens after the move on the seat; the merge 300 to 311 ms after the face | 0/4 / 4/4. The merge 274 to 287 ms after reaching the face |
  | flick | 4/4 / 4/4. The merge 74 to 82 ms after the enter | 4/4 / 4/4. The merge 73 to 77 ms |
  | stillPress (round 3's B-1) | 0/4 / 4/4. The merge opens 92 to 101 ms after the move began. 11.1.4: 4/4 | 0/4 / 4/4. The merge 80 to 87 ms. 11.1.4: 4/4 |
  | stillPressSeat (mine): the same, with a 4 px move on the seat first | 0/4 / 4/4. Shut after the move on the seat; open 91 to 101 ms after the move onto the face began. 11.1.4: 4/4 | 0/4 / 4/4. 73 to 81 ms. 11.1.4: 4/4 |
  | stillFace (mine): Mode wheeled under it, no press, the first move onto the face | 4/4 / 4/4. The merge opens 291 to 312 ms after reaching the face | 3/4 / 4/4. The merge 276 to 294 ms. rc.3's one miss is its 250 ms check: rc.3 counts from the first move, which is still on the seat |
  | ef300 | 0/4 / 4/4. rc.3 opens on the seat; the merge 298 to 303 ms after the face | 0/4 / 4/4. The merge 272 to 278 ms after the face |
  | fe300 | 0/4 / 4/4. On rc.3 the click misses Mode; the merge takes one press and opens 290 to 295 ms after the face | 0/4 / 4/4. The merge takes one press and opens 270 to 305 ms after the face |
  | scrollFaceEnd, emptyScroll, pressMoved | 4/4 / 4/4 each | 4/4 / 4/4 each |
  | emptyStillPress (mine, B-1) | 4/4 / 0/4 | 4/4 / 0/4 |

- **The cure's witnesses** (`probe.mjs`, the tracker's dock of 02:03; rc.3 / the merge):

  | cell | Chromium | WebKit |
  | --- | --- | --- |
  | rest | 0/4 / 4/4. rc.3 opens 120 to 131 ms after arrival | 0/4 / 4/4. rc.3 opens 46 to 88 ms after arrival |
  | slow | 0/4 / 4/4. rc.3 opens 402 to 470 ms before arrival | 0/4 / 4/4. rc.3 opens 448 to 545 ms before arrival |
  | restSearch | 0/4 / 4/4 | 0/4 / 4/4 |
  | face | 4/4 / 4/4. The merge opens 110 to 136 ms after arrival | 4/4 / 4/4. 48 to 98 ms |
  | crossEF | 0/4 / 4/4. The merge opens 133 to 148 ms after the move onto the face | 0/4 / 4/4. 80 to 120 ms |
  | crossFE | 0/4 / 4/4 | 0/4 / 4/4 |
  | tap, touchHover: 390, touch | 4/4 / 4/4 each | 4/4 / 4/4 each (the build seat did not run these in WebKit) |
  | pressDesk | 4/4 / 4/4 | 4/4 / 4/4 (likewise) |
  | vRest / vFace | 0/4 / 4/4; 4/4 / 4/4 | 0/4 / 4/4; 4/4 / 4/4 |
  | refold (no pass line) | alike on both trees: folded by `collapse()`, still folded on the face, the switch flips, folded after the click and back on the face | the same |
  | along (no pass line; 11.2.0's list) | both open before the pointer reaches the switch, 169 to 222 ms after the crossing began; the switch moves 445.08 px | the same, 138 to 183 ms; 445.16 px |

- **`release-10-1-3.spec.ts`**, whole on the merge, one worker, in the config's four combinations, which by B-2 are light and dark with Reduce Motion off, each twice.
  - Chromium: 62 pass and 2 fail in each run. The two are the D-1 CDP touch-swipe cells, failing at their first assertion ("the swipe dispatched a press with no click") before any hover.
  - WebKit: 62 pass and those 2 skipped (Chromium only) in three runs. In the fourth (the config's "light, reduced", so light with Reduce Motion off) 61 pass and one fails; see note 6.
- **The note, against the files** (read only).
  - The tracker. `NavDock.vue` (22:38) is two `GlassDock`s, both `:collapse="false"`, in a centred row 0.5rem apart, with Search and `DarkModeToggle` in the second. `FilterDock.vue` (18:00) is `:collapse="false"`. The tracker is on glass-ui 11.1.3.
  - `GlassDock`'s slots on the merge (so on rc.3) are `persistent`, the default, `collapsed`, `search` and `persistent-end`. The open-at-rest answer matches the open-hold reading and the code above. The 447 px is the round-2 critic's `pairFold` reading.
  - The invitation. `refine` at 5eb8357, `SiteDock.vue` and `@utility site-dock` as the note says: the cards' dock `collapse="open"`, `:expand-on="coarse ? 'press' : 'hover'"`, held from mount and let go after the first press, key, wheel or touch. It has no persistent slot. The second dock is `:collapse="false"` and holds the first on `pointerenter`. The mark's line is in its header.
  - The preview on 127.0.0.1:4180 serves a build of 21:14 from `refine` (its CSS has `site-dock` and `dock-actions`, and no `cards-seat`). The note's preview numbers are round 3's readings (`readings/build-r3/invite-slide-chromium.json`, the reopen at 390 included). The invitation's worktree has moved since; see note 2.
  - Voice: first person, "Hi," and "Thanks,\nMike", no internal ids.
  - The register lint finds nothing in the note, `MERGE.md`, `resolve.sh`, the four resolved files or `ROOT.md`'s round 4.
- **The record.** `ROOT.md` round 4 cures round 3's two items and reads true on the branches, the tags, the tree hashes and the trees left on disk. `merge-r3` holds `953beac7` staged, with no `node_modules` link, and the build seat's deletions are logged. It is false on B-1's reach and on the spec's reduced rows (B-2), and its consumer line holds for 00:50 only (note 2).
- **Laws.** Nothing changes instantly: the merge gates a wait, every open and fold runs the morph, and the probes' cells under Reduce Motion pass, as does D-3. No masking fallback.

### Notes (not blocking)

1. **The seat-press block is six lines where one reads the same.** `if (seatAct && hoverIntentTimer) clearHoverIntent();` does what the block does, by the invariant the record states (a timer runs only once the gate has disarmed the intent). Read on my tree (`chain.sh`, `oneline`): the dock suites whole with both critics' files, 345 cases: the same 339 pass and the same 4 fail as with the block. The two-line comment can stay over it.
2. **The invitation's own worktree now holds the capsule still.** Since the build seat's read at 00:50, the `refine` worktree has uncommitted changes: `SiteDock.vue` at 02:01, `styles.css` at 01:53. They set the cards' dock in a `.cards-seat` as wide as the dock stands open, "so nothing beside it moves through a fold or an opening: the capsule of day, night and the song keeps its place". Its header also says glass-ui 11.1.3 has no detached `#actions` slot. Neither change is on the branch or the preview. The note's capsule bullet is true of both, and its remedy is the one the worktree takes. Before the note goes, that bullet could say the seat in their worktree is the layout it means (not measured here). `ROOT.md` round 4's "the `refine` worktree's `src/parts/SiteDock.vue` and `src/styles.css` equal the branch's" holds for 00:50 only.
3. **A face carried under a still pointer after a moved enter on the end opens the dock with no move.** This is a vertical dock in a scroller: the pointer moves onto its end, then a scroll brings the face under the still pointer. The engine's boundary `mouseover` reaches `followHover`, and the wait starts. The README says "a move from there onto the face starts the wait". The case is RED on the merge, on rc.3 (which had already opened on the end) and on 11.1.4 alike, so it is not the merge's. It belongs with 11.2.0's item on reading the pointer only from events. Unit only.
4. **The `hoverIntent` prop's doc** says the wait is "counted from its move into the dock". For an enter on the persistent end it counts from the move onto the face, as the README says. Wording.
5. **My own two slips.** zsh did not split a pair in my first clone loop, and git made two empty clones at paths with a space (184 KB each). I removed both and logged them. I also edited `chain.sh` while bash was running it. I stopped that run while the guard was still holding it for headroom, before any step had run, and started it again (`chain-a.log` says so).
6. **One WebKit cell of the 10.1.3 spec read RED once.** D-2, 390, the right-anchored collapse: "the last morph frame is the settled box", 1.03 px against a bound of 1 (`readings/critic-r4/r1013-webkit-merge-light-reduce.log`). The same cell, under the same conditions (B-2), passed in my other three WebKit runs, in Chromium's four, and in the build seat's run of that combination. The merge changes no file of the morph's: its `src/` diff against rc.3 is the dock's state, README and prop docs, the overlay's leave fix, the dialog, menus, popover and select contents, and the sheet. I take it for a frame-sampling margin, not the merge's. It is not read again: my re-read of it on the merge and on 11.1.4 (`d2-reread.sh`) waited 23 minutes for the WebKit lock behind other sessions' runs; I stopped it seconds after it was admitted, before it ran a cell, so that my one heavy run at a time could be the Chromium read in B-2, and I did not queue it again (`chain-webkit.log` says so).

### Not run, and why

- Real Safari, on the Mac or a phone: excluded by this run's rules; left to the owner's phone.
- The full unit suite: the merge changes the dock's files and the leave fix's; the dock suites were read whole, and the leave fix's own suites belong to 11.1.4's lane.
- The invitation's preview: not loaded. Its build (21:14) is the one round 3 read, and the worktree's seat is not built or served; I built nothing of the invitation's. The tracker: read from its files; no server of its started or loaded.
- `release-10-1-3.spec.ts` on rc.3: the build seat's reports stand (its four 11.1.4 cells RED in every combination; B-2 applies to its reduced rows too).
- The 10.1.3 spec with Reduce Motion carried in `contextOptions`, in dark and in WebKit: not read. Dark: B-2. WebKit: the lock kept my one-cell re-read waiting 23 minutes (note 6), and I did not queue the whole spec behind it.
- The re-read of WebKit's one D-2 failure: stopped before it ran a cell (note 6).

### On disk

- Kept, as the record: `tools/critic-r4/` (the scripts and configs, my unit file, `fix-empty-claim.diff`) and `readings/critic-r4/`.
- Not deleted: my trees `trees/critic-r4` (30 MB; the merge staged and not committed, `MERGE_HEAD` set, its index the tree `953beac7` and its working files equal to it), `trees/critic-r4-rc3` (29 MB) and `trees/critic-r4-1114` (28 MB), each with `node_modules` a link to the main checkout's, and the four witness pages `trees/critic-r4-page-{merge,rc3,1114,fix}` (1 MB each). Every reading from them is taken. This session's permission check refused their removal, and I did not try it another way, so they are left for the owner to remove; nothing in them is needed.
- Playwright's output for my runs is in this session's scratchpad (`critic-r4-pw`, 1.3 MB), which is not kept.
- The stopped WebKit re-read left its run marker in `~/.claude/guard/runs/` (73e50f457d) and no process; the reaper clears markers.

## Round 5

Critic: claude-opus-5-5, 2026-12-03 08:35 to 13:10. Read in full: `ROOT.md` round 5, and rounds 3 and 4 where round 5 corrects them; `merge/MERGE.md`; `merge/resolve.sh`; the four resolved files and their change against round 4's, as committed at d394fd679; round 4 above; `tools/build-r5/`'s `setup.sh`, `replay.sh`, `tree-both.sh`, `unit.sh`, `build-witness.sh`, `r1013.config.ts` and empty-claim file, and the parts of its `chain.sh`, `rest2.sh` and two probes that ran the readings cited; the logs and reports in `readings/build-r5/` that `MERGE.md` cites. Branches, logs read first, at 08:35 and again at 13:10: `release/11.1.2` at 7d760cd54 (tagged `v11.1.4` at 05:48) and `release/11.2.0` at d515ec44b (tagged `v11.2.0-rc.3` at 04:35). Neither moved. My trees under `trees/`, each a `git clone --shared --no-checkout` of the main checkout with `docs/` out of its sparse checkout and `node_modules` a link to the main checkout's (`tools/critic-r5/setup.sh`):

- `critic-r5`: a branch at d515ec44b, `git merge --no-commit --no-ff` of 7d760cd54, then `merge/resolve.sh`;
- `critic-r5-rc3`: d515ec44b;
- `critic-r5-1114`: 7d760cd54.

Witness pages `critic-r5-page-{merge,rc3,1114}`, built from the round-4 critic's harness with two options added to the intent page (`start=1`, a leading seat; `v=1`, a column). Tools in `tools/critic-r5/`, readings in `readings/critic-r5/`. Engines: Playwright's Chromium headless shell 149.0.7827.55 and Playwright's WebKit 26.5. Nothing here is a reading of Safari.

Verdict: clean. Both items are cured at their roots. B-1: the one line in `followHover` keeps an empty summary's seat claim on a move. Every empty-summary edge I put to it reads folded on the merge and on rc.3, in my unit cases and in both engines, where 11.1.4 opens; on a dock with a face the line is round 4's. B-2: the corrected rows say what ran, and the setting is read in the page itself. The merge replays to `MERGE.md`'s tree, and every count in `MERGE.md` reads true. Notes 1 and 4 are taken as the brief asks. Nothing blocks. The notes below are wording and one path the record could name.

### What holds

- **The replay.** In `trees/critic-r5`, `git merge --no-commit --no-ff` of 7d760cd54 on d515ec44b conflicts in `useDockState.ts` and the four orchestrator files. `resolve.sh` leaves nothing unmerged and prints `8d0b0c16b2cf2dc03487ced2f5aaa632b13c809a` with "MERGE.md's", 22 files, 1710 lines added and 258 removed (`setup.log`). With `git merge-tree` and a throwaway index, dc0b47007 and f47c6a164 both give `c1984c0964c19bdcd71a2f37861dca8e6c1c8784` (5 files, 593 and 66), and 7d760cd54 gives `8d0b0c16` again (`tree-check.log`). Round 4's four files, read from d394fd679, give round 4's `953beac7`, and it differs from `8d0b0c16` in `useDockState.ts`, `useDockShellProps.ts` and the hover file alone (`tree-check.log`). `MERGE.md`'s counts read true: `useDockState.ts` +112 −30 against rc.3 and +179 −35 against 11.1.4, the prop docs +12 −9, the README +14 −10, the hover file +124 −33 against 11.1.4's with 16 cases. The four files beside `resolve.sh` equal the index's blobs. The build seat's `trees/r5-merge` holds `8d0b0c16` staged, `MERGE_HEAD` 7d760cd54.
- **B-1's cure, in the code.** One line in `followHover`, `if (pointerAt && !press && rootEl.value?.dataset.summary !== "empty") seatAct = false;`. On a dock with a face the test is true and the line is round 4's, so no path of a filled summary changes. On an empty summary no move ends the claim; the claim ends at a leave (`onMouseLeave`), at a press inside the dock off a seat (`onPressStart` sets it from the press's target), and at a press outside (`onAnyPressStart`). That is the code's own rule ("until the pointer leaves the dock or presses anywhere else"). The wait still starts on such a dock, and the timer returns while `seatAct` holds. The block comment's last sentence says the same. Against the round-4 critic's form, the line holds the claim on every point where that form holds it, and on the pad after a lone end region too, which that form does not (the build seat's `unit-formA.log`, and `emptyPressPadEnd` below). It is the smaller form and it reads rc.3's claim on more paths.
- **B-1, units** (`tools/critic-r5/GlassDock.critic-r5.test.ts`, 14 cases; `--maxWorkers=2`). On an empty summary: two seats, the end seat pressed after a still enter, then a move onto the leading seat, and onto the plate between the two regions (off both regions' parts on the round-4 critic's form); a column; WebKit's event order on the 60 ms path; `hoverIntent` 300 with the press at 200 ms; a press that focuses the seat; a touch tap and its compatibility mouse events; a long press (still pins); a press on the plate after the seat's, which ends the claim (note 1); a press dock; a scroll that carries the plate under the still pointer after the press, then a move; a moved enter with no press (opens a wait later). A summary that fills while the claim holds: once there is a face, a move onto it opens the dock a wait later. On a dock with a face: the switch pressed, then the end pad (folded), then the plate before the face (opens a wait later). The merge: 14 of 14 (`unit-mine2-merge.log`). rc.3: 11 of 14; the three that fail need a hover after the claim ends, which rc.3's seat press disarms (round 3's B-1). 11.1.4: 5 of 14; it opens at a still enter, on the 60 ms path, and has no `hoverIntent`.
- **B-1, the build seat's files.** Its empty-claim file: rc.3 5 of 6 (the face case), 11.1.4 2 of 6 (`unit-b5-*.log`), as `MERGE.md` gives them. The merged hover file on rc.3: 9 of 16 fail, the new case passes (`unit-hover-rc3.log`). Its variant logs (round 4's resolution, the critic's form, the four-line block) say what `MERGE.md` says of them.
- **B-1 in the browser** (`tools/critic-r5/probe-intent.mjs`; rc.3 / the merge / 11.1.4):

  | cell | Chromium | WebKit |
  | --- | --- | --- |
  | emptyStillPress (four combinations) | 4/4 / 4/4 / 0/4 | not read by me; the build seat's 4/4 / 4/4 / 0/4 stands |
  | emptyPressPad (four combinations) | 4/4 / 4/4 / not reached | not read by me; the build seat's stands |
  | emptyPressPadEnd: onto the pad after the end region | 2/2 / 2/2 / 0/2 | 2/2 / 2/2 / 0/2 (the build seat's gap) |
  | emptyTwoSeats: Play and Mode, Mode pressed after a still enter, then the 6 px gap between them, then Play | 2/2 / 2/2 / 0/2. One press of Mode, none of Play, folded at each step | 2/2 / 2/2 / 0/2, as in Chromium |
  | emptyColumn: a vertical dock, its seat pressed after a still enter, then 4 px along the column | 2/2 / 2/2 / 0/2 | 2/2 / 2/2 / 0/2 |
  | emptyMovedPress: onto Mode and pressed at once, inside the 60 ms wait, then 4 px | 2/2 / 2/2 / 0/2. Pressed 11 to 15 ms after arrival; 11.1.4 opens 68 to 72 ms after the small move (round 3's note 1, now read in the browser) | 2/2 / 2/2 / 0/2. Pressed 5 to 15 ms after arrival; 11.1.4 opens 69 to 73 ms after the move |
  | facePressEndPad: a face, Mode pressed after a still enter, onto the pad after Mode, then the face | 0/2 / 2/2 / 2/2. Folded on the pad on all three; the merge opens 58 to 62 ms after the face, 11.1.4 56 to 59; rc.3 never opens (round 3's B-1) | 0/2 / 2/2 / 2/2. The merge 54 to 61 ms, 11.1.4 57 to 60 |
  | emptyTouch: a touch tap on Mode | 2/2 / 2/2 / 2/2. One press, folded | 2/2 / 2/2 / 2/2 |

  The new cells ran in two combinations (light with Reduce Motion off, dark with it on), set in each context.
- **Round 4's rules, read again on the merge** (Chromium, four combinations each; rc.3 / the merge / 11.1.4). The intent cells: `scroll` 4/4 / 4/4 / 0/4 (the merge opens 307 to 309 ms after the move; 11.1.4 has no move gate and no `hoverIntent`); `scrollEnd` 0/4 / 4/4 / 0/4 (the merge 292 to 317 ms after the face, 11.1.4 49 to 53); `flick` 4/4 each (66 to 70 ms). `stillPress` and `stillPressSeat` 0/4 / 4/4 / 4/4 (the merge opens 77 to 82 ms after the move onto the face began, 11.1.4 76 to 83); `ef300` and `fe300` 0/4 / 4/4 / 0/4 (the merge opens 290 to 294 ms after the face; rc.3 opens on the seat, 718 to 760 ms before the face in `ef300`; 11.1.4's wait is 60 ms); `scrollFaceEnd` 4/4 / 4/4 / 0/4; `pressMoved` 4/4 each; `stillFace` 4/4 / 4/4 / 0/4 (the merge 290 to 292 ms after the face); `emptyScroll` 4/4 / 4/4 / 0/4 (306 to 308 ms after the move on rc.3 and the merge). The cure's witnesses (`probe.mjs`, the tracker's dock): `rest`, `slow`, `restSearch`, `crossEF` and `crossFE` 0/4 / 4/4 / 4/4 (rc.3 opens 71 to 82 ms after arrival on the switch, 375 to 389 ms before arrival on the slow approach; the merge opens 86 to 97 ms after the move onto the face in `crossEF`); `face` 4/4 each (72 to 76 ms); `tap` and `touchHover` 4/4 each; `pressDesk` 4/4 on rc.3 and the merge. `vRest` 0/4 / 4/4 / 4/4 and `vFace` 4/4 each. `refold` (no pass line) reads alike on all three: folded by `collapse()`, still folded on the face, the switch flips, folded after the click and back on the face. `along` (no pass line): all three open before the pointer reaches the switch, 154 to 156 ms after the crossing began, and the switch moves 445.08 px (11.2.0's list).
- **B-2.** The root reads directly in the page (`rm-check.spec.ts`): in both engines, with `colorScheme: "dark"` applied in both, `use.reducedMotion: "reduce"` leaves `(prefers-reduced-motion: reduce)` false and `contextOptions.reducedMotion: "reduce"` makes it true (`rm-check-*.json`). The round-3 and round-4 configs pass `use.reducedMotion`; round 5's passes `contextOptions`. The reports read as the corrected rows say: round 4's eight merge runs 62 pass each (Chromium 2 fail, WebKit 2 skipped) and the 11.1.4 cells on rc.3 4 of 4 RED in each; round 3's runs the same. Round 5's reports: Chromium 62 pass in light and dark with Reduce Motion off; under it 28 pass, 26 fail, 10 time out, the merge and 11.1.4 alike in all 64 cells in light and in dark, and the merge's light run alike with the round-4 critic's on `953beac7` in all 64; WebKit light 62 pass and 2 skipped off, 28, 24, 10 and 2 skipped on, the merge and 11.1.4 alike, and alike with Chromium but for the two swipe cells (`spec-read.py`). Of the failures, 24 assert a morph, in the six messages and counts `MERGE.md` gives. No other line of `ROOT.md` says the spec ran under Reduce Motion. The gap the record left, read here: WebKit in dark under Reduce Motion, 28 pass, 24 fail, 10 time out and 2 skipped on the merge and on 11.1.4, alike in all 64 cells, and alike with WebKit in light and with Chromium in dark but for the two swipe cells (`r1013-webkit-{merge,v1114}-dark-reduce.json`). WebKit in dark with Reduce Motion off, on the merge: 62 pass and 2 skipped, cell for cell as in light, the four D-2 cells among the passes (`r1013-webkit-merge-dark-no-preference.json`).
- **Notes 1 and 4.** The seat-press block is the one line under a two-line comment, and the dock suites read the same with the four lines (the build seat's `unit-dock-block.log`). The `hoverIntent` doc counts the wait from the move that puts the pointer on the face, the enter on the persistent end among them.
- **Units and vue-tsc.** The dock suites whole on the merge, with the round-3 and round-4 critics' files, the build seat's empty-claim file and the first version of mine: 38 files, 366 cases, 360 pass, 1 expected fail, 1 skipped, 4 fail (`unit-dock-merge.log`). Two are the ones `MERGE.md` names (the round-3 press line, the round-4 note-3 reading). The other two were slips in my own file (note 4), which on its corrected version reads 14 of 14 alone. vue-tsc on the merge: `tsconfig.src.json` and `tsconfig.json` exit 0; `tsconfig.test.json` exits 2 with the two `FourierField.smoke.test.ts` errors (`vue-tsc-merge.log`, `vue-tsc-merge-2.log`). On rc.3, `tsconfig.test.json` exits 2 with the same two errors (`vue-tsc-test-rc3.log`), which the record left unread.
- **Parsimony.** Round 5 takes two lines out of `useDockState.ts` against round 4 (+112 −30 against rc.3, from +114). No exported name, prop, emit, slot, signature or public type changes but doc comments. The lines the merge adds to `src/` carry no ids. The register lint finds nothing in `MERGE.md`, `resolve.sh`, the four resolved files, the empty-claim file or `ROOT.md`'s round 5.
- **The record.** `ROOT.md` round 5 and `MERGE.md` read true, but for notes 1 and 3, on the branches, the tags and their times, the trees, the counts, the unit and spec readings, and what was not run. The trees the build seat could not remove are logged in `DELETED.tsv` as not deleted, with the reason.
- **Laws.** Nothing changes instantly: the line gates a claim, and every open still runs the morph. There is no masking fallback.

### Notes (not blocking)

1. **On an empty summary, a press on the plate after a seat's press lets a hover open the dock.** After a still enter on the seat and its press, the pointer moves onto the dock's own pad, or the gap between two seats, and presses there. That press ends the claim, and the dock opens a wait after the next move, or at the end of a wait the move onto the plate had already started (my unit case; its first version expected only the first). rc.3 keeps the dock folded until the pointer leaves, since its seat press disarms the intent and nothing starts a wait again; so does 11.1.3 after a press inside the wait of a moved enter. The merge follows the code's own rule ("until the pointer leaves the dock or presses anywhere else") and does what a dock with a face does after a press off its seats. `ROOT.md`'s "as on 11.1.3 and rc.3" is true of the claim and not of what follows a press elsewhere; one clause in `MERGE.md`'s B-1 paragraph would name it. Unit only.
2. **Two spellings of one read.** `onPersistentPart` tests `root.getAttribute("data-summary") === "empty"` and the new line `rootEl.value?.dataset.summary !== "empty"`. Either would do for both.
3. **"The longest passing cell took 3.4 s."** 11.1.4's Chromium run in dark under Reduce Motion has one passing cell at 3.9 s. The 20 s limit stands.
4. **My own slips.** The first vue-tsc run went through `npx`, sat idle in `tsconfig.json` and was stopped by the guard at 15 minutes (exit 124); I read both files again with vue-tsc's own binary and stdin closed, in 21 s. My unit file's first version sent a tap in the millisecond its listener was attached, which Vue drops, and timed the plate case's wait from the wrong move; both are corrected and read again. A rename of the stopped cure run's files was refused, so `chromium-cure.json` is that run's. The stopped runs' JSON (`chromium-intent-stopped.json`, `chromium-intentA.json`, `chromium-cure.json`) holds an error row for each cell after the stop; `tally.py` counts those apart.
5. **The Mac slept through most of the round.** From 09:54 it slept in stretches of about 15 minutes between short dark wakes (`pmset -g log`: "Maintenance Sleep", "Dark Wake Thermal Emergency"), until the lid opened at 12:02. The guard and zone logs are silent through each stretch. The guard stopped my first Chromium intent run at 45 minutes and its cure run at 40, each after reading part of its set; I stopped the next chain by hand when it read 11 cells in 11 minutes. None was retried; the narrower sets above were each read once.

### Not run, and why

- Real Safari, on the Mac or a phone: excluded by this run's rules; left to the owner's phone.
- In WebKit, the intent cells but the six edge cells above, and the cure's cells. The build seat's WebKit readings on its own pages of `8d0b0c16` stand for the cells it read (`emptyStillPress`, `emptyPressPad`, `emptyScroll`, `stillPress`, `stillPressSeat`, `scrollEnd`, `ef300`, `fe300` and the cure's witnesses), and the round-4 critic's on `953beac7` for the rest (`scroll`, `flick`, `scrollFaceEnd`, `pressMoved`, `stillFace`, `tap`, `touchHover`, `pressDesk`, `vRest`, `vFace`, `refold`, `along`). Each of the round-4 critic's cells runs on a dock with a face, where the `followHover` line is round 4's, and the one-line seat press is round 4's block by the invariant the record states. Not run here because the Mac slept until 12:02 and the WebKit lock was held by other sessions' runs for parts of the hour after.
- In Chromium, `pressDesk` on 11.1.4: the guard stopped the cure run before it (note 5).
- The new edge cells in the other two combinations (light with Reduce Motion on, dark with it off).
- The 10.1.3 spec on rc.3, and in Chromium: the build seat's reports, read above, stand.
- The full unit suite; the leave fix's suites (round 4's critic read them on `953beac7`, whose files for them are the same blobs). The consumers: the line acts only on a folded hover dock with an empty summary and a persistent seat, and the record's read of 00:50 found none among them; no server of theirs was started or loaded.

### On disk

- Kept, as the record: `tools/critic-r5/` (the scripts, configs, probes, my unit file, `rm-check.*`, `spec-read.py`, `tally.py`, the harness) and `readings/critic-r5/`.
- Not deleted: my trees `trees/critic-r5` (30 MB; the merge staged and not committed, `MERGE_HEAD` 7d760cd54, its index the tree `8d0b0c16`), `trees/critic-r5-rc3` (29 MB) and `trees/critic-r5-1114` (28 MB), and the witness pages `trees/critic-r5-page-{merge,rc3,1114}` (1 MB each). Every reading from them is taken and their `node_modules` links are gone. The permission check refused their removal by literal path, and I did not try it another way; they are left for the owner. Logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`, with the three unlinked links and Playwright's output in the session scratchpad (`critic-r5-pw`, 1.1 MB), which I removed.
- No process of mine is left running. The other `critic-r5` processes on the machine are the dock-rail lane's.
