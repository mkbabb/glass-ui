# glass-ui 11.2.2's landing: critique

## Round 1

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-08 from 03:53 to
04:40 EST by this Mac's clock. I read:
- `ROOT.md`, `LANDING.md` and `SITES.md` in full; the centring lane's `LANDING.md` with the ruling
  at its close; `audit/INBOUND.md`'s entries on Home Assistant's two gaps (20:53), the theme toggle
  (21:00) and the run's ends (23:03); the house's R17-D66 and the probe that read it
  (`tools/live/render/r17_partd.mjs` on `apx/ui-r17`, its D5 case).
- The twelve commits on `release/11.2.2` over `v11.2.1`, `57e24e864` to `73a944ce8`: every `src`
  hunk line by line, the new and changed test cases, CHANGELOG, README, the boot-graph and
  ratchet commits; the head's `useDockRun.ts` whole, and the parts of `useDockState.ts`,
  `dockMorphMeasure.ts` (the reduced-motion fade, the capsule's copies) and `GlassDock.vue` the
  rows touch.

The release worktree and branches were read with `git -C … log` and `git show` only; consumers with
`git show`, `git grep` and `git log`. Nothing was committed, staged or changed on any branch, in a
release worktree or in a consumer. What I wrote is in this folder: `tools/critic-r1.sh`,
`tools/critic-r1/` (the three test files below), `readings/critic1/` (files named `*-head1122-*`,
`*-probebase-*`, `*-r1-*`) and this section.

**Verdict: holds after fixes.** Rows 2, 3 and 4 and the end rule hold in Chromium and in
Playwright WebKit 26.5, light and dark, at 1440 and 390, on the page and in a house's shadow root,
with motion on and under Reduce Motion where motion is involved. One item blocks: a claim the
landing writes in six places, that a press made while the run glides chooses the seat it was made
on, is false for a seat between the leaving and the arriving current seat, and the B1 witness that
stands for it presses such a seat and failed once in six WebKit runs.

### Base and tree

- `trees/c1`: `v11.2.1` (`fd26daf23`) without `docs/` as a plain directory made its own git root
  (tag `base`; `tests/docs` restored, tag `base1121`), `node_modules` a link to the main checkout's.
  The twelve commits as `git format-patch` (`trees/c1-patches/`), applied in order with `git am`,
  tag `head1122`. Its tree is the release head's less `docs/`, compared path by path at 03:55:
  identical. Tag `probebase` is 11.2.1's `src` with the head's `dock-host` test and fixture. The
  tree, the patches and a first `critic.browser.test.ts` were cut from 00:49 by an earlier start of
  this round, which stopped at 01:13 waiting on WebKit and wrote no critique (its readings are
  `readings/critic1/*-fixbase-*` and `*-probe-base-*`). I checked the tree against the head, read
  that test whole, and extended it (`tools/critic-r1/`).
- `master`'s `src` and `tests` equal `v11.2.1`'s, so the commits stack on `master` as on the
  release line. The 11.3.0 API lane's `cure.patch` applies over the head but for its CHANGELOG and
  boot-graph hunks, which its own note leaves to whichever lands second.
- Runs, each through `~/.claude/guard/guarded` (WebKit under `--exclusive webkit`), the browser
  config with `--maxWorkers=1`, one browser per file and a context per case closed in a `finally`:
  Chromium 04:01 to 04:09 and 04:33 to 04:34; WebKit 04:13 to 04:22 and 04:32 to 04:33.

### What holds

1. **The tests the landing names, read again.** Chromium, head: `dock-host` 20 of 20, `run-press`
   6 of 6, `run-centre` 37 of 37, `exit-clock` 4 of 4. WebKit, head: `dock-host` 20 of 20,
   `run-press` 5 of 6 once and 6 of 6 in five runs after (blocking item below). 11.2.1 with the
   head's `dock-host`: 10 of 20 fail in each engine, the 10 `LANDING.md` names (the theme with
   motion on 2, the shadow-root focus 4, the end cases 4).
2. **Row 2, focus in a shadow root.** No `document.activeElement` is left under
   `src/components/dock`; the fold's hand-over, the run's roving and DockCrossfade read
   `deepActive`, which `_shared/focus.ts` holds and no entry exports (the package's only wildcard
   export is `./fonts/*`). Escape and `collapse()` with focus on the song hand focus to the folded
   face in a shadow root on the head and drop it on 11.2.1, both engines, both motions.
3. **Row 3, the capsule under Reduce Motion: not glass's fault, and the record reads the house
   right.** The house's D5 case reads the capsule's computed `opacity`, its first seat's `opacity`,
   the real plate's `opacity` and `visibility`; the fade leaves those at 1 and hidden while the
   plate's copies and the controls' `filter: opacity()` carry it. I read the screen
   (`critic-pixels.browser.test.ts`): the capsule plate's box captured as fast as the engine gives
   frames while the folded dock opens by the pointer under Reduce Motion, each capture's distance
   from the folded picture over the open one's. On the page and in the house's form, light and
   dark, 1440 and 390, 8 of 8 cells in each engine on the head and on 11.2.1: Chromium 7 captures
   between 5 % and 95 % in every cell, the capsule coming in over about 130 ms; WebKit 7 to 9 on the
   head, 5 to 7 on 11.2.1. The element read agrees: the capsule plate's two copies and the
   controls pass 13 to 15 frames between rest and nothing in Chromium, 8 to 9 in WebKit, in both
   roots. The letter's "or read the pixels" holds.
4. **Row 4, the theme toggle.** On the head, two turns pressed on day and night in an open dock
   leave it open and turn the theme both ways, on the page and in a shadow root, at 1440 and 390,
   in both engines; a real leave after them still folds the dock (1.80 to 1.86 s later), and a
   press on a page seat followed by a real leave folds it 0.33 to 0.39 s later, as on 11.2.1. On
   11.2.1 the first turn folds the dock. Read in the code: a leave is held only at the recorded
   point and on the dock's box; a leave the pointer makes is sent before the move the record takes,
   so its point differs and it is never held; a pointer leaving the window drops the record (a
   `pointerout` to nothing) before its leave; an enter, a fold, a leave the pointer made and the
   root's clean-up drop the presence.
5. **The end rule.** Net over 11.2.1, `run.css` changes the snap to centre, the scroll padding to
   the reserve, a separator to no rest and adds the open seat's bound; the caps' ranges and the end
   boxes are 11.2.1's again. Beyond the record's cells, in both engines on the head:
   - atlas's form, a vertical rail of twelve rungs capped at 340 px, on the page and in a shadow
     root, light and dark: rung 1 rests flush at the start (offset 0, leading cap 0), rung 6
     centred (0 px off, 40 px of each neighbour), rung 12 flush at the end (trailing cap 0);
     `aria-current` 6 to 12 to 1 glides with motion on (16 to 32 offsets between) and eases under
     Reduce Motion (9 to 18), flush at each end. 11.2.1 fails rung 12 and the follow, as expected.
   - six pages at 390, dark, under Reduce Motion: page 1 and page 6 open flush; 3 to 6 to 1 eases
     through 10 to 17 offsets to each flush end.
   - pages 2 and 5 of six at 390, light and dark: centred (offset 0, the run at 28 and 172 of 200),
     16 px of each neighbour, the near end's cap part cut (0.58).
   - no page error on those cells but the fixture's own `localStorage` refusal on a blank page.
6. **Semver and the release commit.** No new public name; `readExitClock`'s `within` and
   `deepActive` are internal. `package.json` and the lock read 11.2.2; the CHANGELOG diff only adds
   lines 3 to 72, so 11.2.1's section stands as published. The record files lint clean.
7. **The head's reads as banked** (`~/.dev-logs/glass-1122/head3/`, `part4/`): vitest 362 files,
   3,171 passed, 5 expected fails; boot-graph 14 of 14; part 4 `chromium-phone` 17 and 1 skipped,
   `chromium-desktop` 18, `webkit-phone` 16 and 2 skipped, `webkit-desktop` 18.

### Blocking

**B1. "A press chooses the seat it was made on, during a glide too" is false for a seat between the
old and the new current seat.**
- **Scene** (`tools/critic-r1/critic.browser.test.ts`, "a press held during a glide in a mounted
  dock"): GlassDock in the site's form with twelve pages at 390, mounted open; the page moves
  `aria-current` (6 to 11, 6 to 2, 1 to 6, 1 to 4, 1 to 3); 90 ms later (40 under Reduce Motion) a
  seat is pressed at the middle of what shows of it and held 120 ms. Green when the click lands on
  the seat under the pointer at the down. On the page and in a shadow root, both motions.
- **The head.** The run holds under the button in every cell (0 px between the down and the up),
  as B1's cure says. But the seat moves: as the leaving seat shrinks and the arriving one grows,
  the seats between them slide 20 to 24 px with motion on and 54 to 60 px under Reduce Motion, the
  up lands on a neighbour or on no seat, and no click reaches any seat. Chromium: 19 cells had a
  seat under the pointer at the down, 0 chose it. WebKit: 30 had one, 11 chose it, 19 missed the
  same way (`readings/critic1/critic-{chromium,webkit}-head1122.json`, `seatShift` and `runMoved`
  in each cell).
- **11.2.1, the same cells:** Chromium 14 with a seat at the down, 0 chose it (12 by the same
  exchange, 31 to 71 px; 2 by the run moving 69 to 70 px under Reduce Motion, which the head
  cures); WebKit 13, 1 chose it (`critic-{chromium,webkit}-probebase.json`). Not a regression.
- **The landing's own witness presses such a seat.** `run-press.browser.test.ts`'s glide case moves
  `aria-current` three seats on and presses the seat past the old one, between the two. In WebKit
  it failed once under Reduce Motion ("the click lands on the pressed seat: expected [] to deeply
  equal [4]", `webkit-head1122-run-press.log`, the run held) and passed in the five runs after
  (`webkit-r1-runpress-repeat.log`): it passes when the exchange has not yet carried the seat past
  its edge.
- **Where the claim stands:** the CHANGELOG's lead line and its Dock entry ("a press chooses the
  seat it was made on, during a glide too"); README line 121; `SITES.md` lines 18 to 19; and the
  letters to Home Assistant (lines 110 to 111), atlas (248 to 249: atlas's stepper moves
  `aria-current` a rung at a time, so the leaving and arriving rungs are exactly the case) and the
  other sites (288 to 289); `LANDING.md`'s row 1.
- **The fix.** Say what holds, in those places: a button held in the run holds the run, so a glide
  no longer carries the pressed seat away; while `aria-current` moves, the seats between the old
  and the new current seat still slide as the two exchange lengths, as on 11.2.1, so a press there
  can miss. Move `run-press`'s glide case to a seat the exchange does not move (before both
  current seats, as the ruling's page 5 for a glide from 6 to 11), so it is deterministic, and put
  the exchange under a held press on the 11.3.0 list. Holding the exchange under a press would cure
  it; keeping the pressed seat still by scrolling cannot at a run's start (1 to 4, seat 2 pressed
  with the run at 0).

### Notes, not blocking

1. The boot-graph comment's 503 KiB reason names "its room", and its figures (514,568 B, 504 B
   under) are the second attempt's; the head's graph is 514,041 B, 1,031 B under. The ceiling
   holds.
2. The invitation's letter says "in Chrome's and Safari's engines"; the reads were Playwright's
   WebKit 26.5, not Safari. "Chromium and WebKit", as the house's letter has it.
3. A press made during a glide the page began, on a seat whose click does not move
   `aria-current`: the run keeps one deferred reach, the press's, so after the lift it settles on
   the nearest seat and is left off its current seat until `aria-current` moves or the dock
   reopens. A finger does the same today. For the 11.3.0 list.
4. `_shared/overlay/focus-return.ts` walks shadow roots in its own `holdsFocus` beside
   `deepActive`, and the overlay helpers and other components still read `document.activeElement`
   (`leaving-popper.ts`, `focus-return.ts` line 17, Dialog, Sheet, Tabs, Slider, PagerDots). Outside
   the dock and this brief; a shadow-root pass for 11.3.0 can make them one reader.
5. Page 2 of six at 390 rests centred with page 1 showing 16 px under a part-cut cap. That is the
   rule as ruled; noted in case the owner reads a short peek under a cut corner as the blank he
   sent.
6. `dock-host.fixture.ts` (and my fixture) call `useGlobalDark` on a blank page, whose
   `localStorage` both engines refuse: one console error per page. It does not reach the dock.

### For round 2

B1's lines and the `run-press` glide case, read again in both engines with the critic scene
(`tools/critic-r1/critic.browser.test.ts`, its press describe) and `run-press` repeated in WebKit.

### What remains on disk

- `trees/c1` (31 MB, no build output, `node_modules` a link) and `trees/c1-patches` (276 KB): the
  permission check refused their removal at 04:34, so nothing was logged as deleted. Both can go
  whole in a sweep; the tests are banked in `tools/critic-r1/`, and the patches regenerate with
  `git format-patch v11.2.1..73a944ce8`.
- No run of mine is left going.

## Round 2

Critic: `claude-opus-5-5` (Opus), independent of the build seat. Written 2026-12-08 from 05:51 to
06:18 EST by this Mac's clock. I read:
- `ROOT.md`, `LANDING.md` (its "Round 2" whole) and `SITES.md` in full; round 1 above; the
  ruling at the centring lane's close; the house's `apx/ui-r17` at its head (`04b74feca`) where a
  letter names its code.
- The four commits round 2 put on `release/11.2.2` (`553cbacdd`, `9e2e325c2`, `19218a4da`,
  `6f79d9e95`), line by line; the head's `run-press.browser.test.ts` whole; the head's 11.2.2
  CHANGELOG section whole; `patches/run-press-glide-before-both.patch`, which equals the joint
  diff of `19218a4da` and `6f79d9e95` line for line; round 2's logs in `readings/r2/`,
  `~/.dev-logs/glass-1122/head-r2/` and `part4-r2/`.

The release worktree, the release branches and consumers were read with `git -C … log`, `git
show`, `git grep`, `git diff` and `git ls-tree` only. Nothing was committed, staged or changed on
any branch, in a release worktree or in a consumer. What I wrote is in this folder:
`tools/critic-r2.sh`, `tools/critic-r2/` (two test files), `readings/critic2/` and this section.

**Verdict: clean.** B1 is cured as round 1 asked: the text says what holds in every place it
stood, the glide case presses a seat the exchange does not move, and it bites on the row and holds
on the head in both engines and both motions. Reading the corrected claim in a mounted dock, on
the page and in a house's shadow root, a seat before or after both current seats holds under a
press held during a glide in 24 of 24 cells in each engine, and the row fails all 24. No `src`
changed in round 2. Nothing blocks. Five notes follow, one of them a letter to correct before it
is sent.

### Base and tree

- No new tree. I used round 1's `trees/c1` (`v11.2.1` without `docs/`, its own git root,
  `node_modules` a link), at its tag `head1122`, and applied the four commits with `git
  format-patch | git am` (tag `head1122r2`). Its tracked blobs equal the release head's
  (`6f79d9e95`) less `docs/`, path by path (the only extra entry is the tree's own
  `node_modules` link). The release worktree stayed clean at `6f79d9e95` throughout.
- Three more tags in that tree, each the head's tests over another `src`, each `src` checked
  blob for blob against the release branch: `row-r2t` (`57e24e864`, the row), `hold-r2t`
  (`6c0d3e368`, the row with the hold) and `v1121-r2t` (`fd26daf23`).
- Runs, each through `~/.claude/guard/guarded` (WebKit under `--exclusive webkit`, which waited
  for the house's witness), the browser config with `--maxWorkers=1`, one browser per file, a
  context per case closed in a `finally`: Chromium 05:59 to 06:03 (my two files' first reads)
  and 06:04 to 06:09; WebKit 06:09 to 06:15. A lock in `tools/critic-r2.sh` kept the two
  batches from sharing the tree.

### What holds

1. **The text.** The CHANGELOG's Dock entry, the dock README, `SITES.md`'s press line and the
   three letters (Home Assistant, atlas, the other sites) now say the run holds under a held
   button so the glide no longer carries the pressed seat away, and that the seats between the
   old and the new current seat still slide as the two exchange lengths, so a press there can
   miss, as on 11.2.1. The CHANGELOG's lead line says only that a held button holds the run
   still until it lifts, which holds. `run-press`'s header says the same. Commit 2's subject
   still says "so a press during a glide chooses its seat"; it is history and is not shipped.
2. **The moved glide case, on the committed tree** (`head1122r2`), in both engines:
   - the head: `run-press` 6 of 6 in each of 3 Chromium runs and each of 6 WebKit runs;
   - `hold-r2t` (the hold alone, commit 2's `src`): 6 of 6 in Chromium;
   - the row: the glide case fails in both motions in both engines, the other four pass
     (Chromium: the run 75 and 85 px under the button; WebKit: 63 and 80 px), as `LANDING.md`
     reads;
   - 11.2.1: 6 of 6 fail in Chromium, for the reasons `LANDING.md` gives (no centring at open; no
     glide on an `aria-current` move).
3. **The case's margins** (`critic-r2-bare.browser.test.ts`: the case's own page and steps,
   repeated, each repeat's margins written; `readings/critic2/bare-*.json`). 16 repeats an
   engine, 8 in each motion:
   - Chromium: the run travels 4 to 6 px between the read that aims and the engine's
     `pointerdown`, and the pointer lands 7 to 9 px into seat 1;
   - WebKit: 10 to 14 px of travel, the pointer 13 to 17 px into seat 1, 7 to 11 px short of
     its far edge (note 2);
   - every repeat: the down on seat 1, the run still from the down through the hold (0 px), the
     seat still (0 px), the click on seat 1.
   - Two more cases on the same page, both engines, both motions, all green: a press made later
     in the glide (12 px along) on seat 1 or 2, and a glide back from seat 6 to seat 3 with
     seat 7 or 8, after both current seats, pressed. Each seat held to 0 px and was chosen.
4. **The corrected claim in a mounted dock** (`critic-r2-mounted.browser.test.ts`, round 1's
   `critic.fixture.ts`; `readings/critic2/mounted-*.json`). A GlassDock on the page and in the
   house's shadow-root form, motion on and under Reduce Motion. Two forms: twelve pages at
   640 px, where the run scrolls and shows seats beyond the open one, and atlas's rail, twelve
   rungs capped at 340 px, at 1440. The page moves `aria-current` (6 to 11 and 9 to 4; rung 6
   to 7 and 7 to 6). Once the run is 4 px along, the button goes down on a seat before or after
   both current seats, aimed at the part of it the run's travel keeps under the pointer, and is
   held 120 ms. The seat pressed is the one the engine's `pointerdown` names.

   | 24 cells an engine | head | the row | 11.2.1 |
   | --- | --- | --- | --- |
   | Chromium | 24 chosen; the run 0 px under the button; the seat at most 0.02 px (page seats), 0.37 px (rungs) | the run 31 to 202 px under the button in all 24; 1 chose its seat | no glide on these moves (all 32 not applicable) |
   | WebKit 26.5 | 24 chosen; the run 0 px; the seat at most 0.01 px (page seats), 0.46 px (rungs) | the run 25 to 213 px in all 24; 6 chose their seat | not read |

   Eight cells an engine found no seat on the asked side to aim at (twelve pages at 640: 9 to 4
   with a seat before both, 3 to 8 with a seat after both), the same on the head and the row.
   They pass as not applicable and are counted in neither column. The sub-pixel drift of the
   rungs is the same before and after the pair, in both directions, so it is the rail's box, not
   the exchange.
5. **`dock-host.browser.test.ts` on the committed tree:** 20 of 20 in Chromium and in WebKit.
6. **Round 2's own reads as banked.** `head-r2/` holds the build (rc 0), the typecheck after it
   (rc 0), the demo build and `boot-graph` 14 of 14, vitest 362 files with 3,171 passed and 5
   expected fails, and `verify:package` CLEAN at 3,284,202 B (the tarball 1,182,814 B, as round
   1). `part4-r2/` holds part 4 at 17 + 1 skipped, 18, 16 + 2 skipped and 18. The boot-graph
   note's figures check: 503 KiB is 515,072 B, 1,031 B over 514,041 B; 502 KiB would be 7 B
   over. In my tree the test files typecheck (the one error is
   `FourierField.smoke.test.ts`'s import of the package's own built `fourier-math`, which a tree
   with no build cannot resolve).
7. **Semver and the laws.** Round 2 changed no `src`, so no public name and no byte of the
   package; the ratchet holds. The record files and the shipped text lint clean against
   `register-lint.pattern`. The letters carry no internal id but "(O23)", which quotes the title
   of the house's own test block so the house can find it. Each letter is signed "Thanks,\nMike".

### Blocking

None.

### Notes, not blocking

1. **The Home Assistant letter is stale against the house's head.** It says: "By your own
   measure the run scrolls only from 600 px with more than three residents' faces in the
   capsule, so that's where you'll see it". The house read is `da966160b` (20:32). At 22:35 the
   house committed `1a73ca11f` (its `SEATS_FIT`, now in `apx/ui-r17` at `04b74feca`). More
   residents than three faces and the gear now take the one stacked seat, "as on a phone: any
   number of residents leaves the page seats whole". So by the house's own measure its run no
   longer scrolls at any width, and the centring changes nothing it can see today. Step 2
   (delete `reach()` and `reachOf()`) still stands: the code becomes dead weight that would write
   into glass's glide if the run ever scrolled. The same commit makes `holdStop` run on
   `focusin` too (`onFocusin: holdStop`), so a script's focus on a face holds the tab stop there.
   That is the house's own roving, kept by its own hand, and does not conflict with glass's.
   Fix: before the letter goes out, re-read the house at its head and replace that sentence
   ("as the house stands the run doesn't scroll, so you won't see the centring; the steps
   below remove code it no longer needs"), and update the note's "Read at" line.
2. **The glide case's margin in WebKit is about 7 to 11 px of travel.** The pointer goes down 3 px
   inside seat 1 and the run travels 10 to 14 px in WebKit before the down, leaving 21 px of
   seat. Travel of 21 to 29 px lands on the gap before seat 2, and the case then fails with no
   seat under the pointer. My 16 repeats, the 12 glide cases in my six WebKit runs of
   `run-press` and the 12 in round 2's six all held, but on a heavier machine WebKit's round
   trips could grow that much. Two robustness touches
   for 11.3.0's list:
   - aim so the travel stays inside one seat over a wider range, for example 3 px inside
     seat 1 when the run is slow and seat 0's leading part when it shows;
   - assert `downOn !== null` before using it. A `pointerdown` that never reaches the run
     leaves `downOn` null, `null >= 0 && null < 3` is true, and the case then fails on a later
     line with a misleading message.
3. **Commit 16's reads ran on the uncommitted worktree.** `LANDING.md` labels the Chromium runs
   at 05:35 to 05:36, the WebKit runs at 05:45 to 05:46 and the WebKit browser suite at 05:46
   "`6f79d9e95`". That commit was made at 05:46:54, and `webkit-batch.log` names the suite's
   head `19218a4da` ("the case already in the worktree", as `LANDING.md` says). My reads of the
   committed tree (point 2 above) close that: they read the same.
4. **The `tests/docs` line overstates what it read.** `LANDING.md` says `tests/docs` passed 8 of 8
   and gives as the reason that the 11.2.2 entry carries no internal id. But
   `consumer-prose.test.ts` scans the 11.0.0 entry (`changelogEntry("11.0.0")`), MIGRATION.md
   and README.md, not 11.2.2's. I ran its seven id patterns over the 11.2.2 entry myself: no hit.
   The claim holds; the test does not show it. Whether that test should read the newest entry,
   as its header says ("the CHANGELOG's newest entry on the registry page"), is for 11.3.0.
5. **The entry's date.** `## 11.2.2 — 2026-12-07` is the date of the version commit. If the
   publish falls on 2026-12-08 or later, the heading reads a day early; the publish step can
   re-date it.

### What remains on disk

- `trees/c1` (32 MB, no build output, `node_modules` a link), now at `head1122r2` with my tags
  `head1122r2`, `row-r2t`, `hold-r2t` and `v1121-r2t` beside round 1's. Round 1's three
  untracked critic files are still in it; my two copies were taken back out after the reads
  (they are banked in `tools/critic-r2/`). It can go whole in a sweep, with `trees/c1-patches`.
  I made no tree, so nothing was logged as deleted.
- `readings/critic2/` (256 KB) and `tools/critic-r2/` with `tools/critic-r2.sh`.
- No run of mine is left going, and the tree's lock (`trees/c1.critic2.lock`) is gone.
