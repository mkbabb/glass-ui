# Pause for the zone reboot, 2026-12-03 14:07

The kernel zone read 15.50M raw at 14:05 and 15.55M at 14:07, climbing about 1.26M an hour since 12:12, so the guard would refuse every run at 16M near 14:29. The wedding desk (glass-ui-54) asked the owner to reboot at 14:05. All five glass runs were stopped at 14:06 by their task ids, the sheet-rows seat's detached chain (`r2/chain5.sh`, PID 10372) and its guarded tap probe (PID 33258) were stopped by PID, and every lane's records were committed (f3bd8cf1a; caches and trees left out). Nothing of glass's is running.

Resume on the owner's word, after the reboot. Each run resumes from its run id with the exact args in `PAUSE-2026-12-03-zone.runs.json` beside this note: pass `args` as the JSON object there (not a string), with no key added or changed, or the cached calls miss. The seat that was live reruns and reads its own files from the stopped attempt first, as each driver tells it to.

| lane | driver | run id | stood at | cached results |
| --- | --- | --- | --- | --- |
| Blob (B7) | `bl-1112-blob.js` | `wf_14573378-b01` | build 1 (started 13:34) | 0 |
| dock-rail rounds 5 and 6 | `bl-1120-dock-rail-r5.js` | `wf_c76151e5-1dd` | critic 6 (build 5, critic 5 and build 6 done) | 3 |
| slider (B25) | `bl-1112-slider.js` | `wf_2a0989ff-41c` | build 2 | 2 |
| sheet-rows | `bl-1120-sheet-rows.js` | `wf_562fe5a0-cbc` | build 2 | 2 |
| surfaces (B4) | `bl-1112-surfaces.js` | `wf_e4d71bd5-6e8` | build 1 (started 13:08) | 0 |

The resume call for each: `Workflow({scriptPath: "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/<driver>", resumeFromRunId: "<run id>", args: <its args object>})`.

## Where 11.2.0-rc.4 stands

- release/11.2.0 is pushed at `88bb811f3`, CI green (run 47172323303): rc.3, the merge of 11.1.4 (`8a6228b55`), the ports lane's 14 rows (`8cf140658` to `8c2edbd54`) and the demo's dependency-scan fix.
- Still to land: dock-rail's GM-4b, GM-8.over-leave and GM-5 when its critic 6 closes; phone-register's cure once sheet-rows' critic reads the three items its build seat cured there; sheet-rows; the slider rows; the CHANGELOG (ports' 52a line among the rest) and the version commit; then the release chain by hand.
- Atlas (sci-report-a0, both its runs stopped at 14:08 for the reboot) wants word and the stopgap list by file and line when rc.4 publishes, and word when its o29 rim port (`design/dock-rail/o29/GM-5.patch`) is sound, which waits on dock-rail closing with GM-5's linear() guard for Safari and iOS 16.4 to 17.1.

## Seats after the reboot

Five glass lanes plus the wedding desk's invitation menu round (its four fixes are committed on the invitation's `refine`, and it resumes by its own run id). The six-seat ceiling holds machine-wide. The dock lane (B5) waits for dock-rail to close, since both edit run.css, crossfade.css and useDockState.ts.

## Left for the owner

The surfaces lane's private Vite caches under `design/surfaces-1112/cache/` (52 MB, regenerable) and the lanes' trees under each `design/*/trees/` that the permission check would not let the seats remove.

## 14:11 to 23:05: resumed, cut by the weekly limit, resumed again

At 14:11 all five runs were resumed with their exact args. Mike's rule is that only a guarded REFUSED stops a run, so the 14:06 pause at 15.55M was early. Every live seat then failed on the weekly usage limit ("resets Dec 6 at 12pm (America/New_York)"): slider build 2 and critic 2, surfaces build 1 and critic 1, sheet-rows build 2 and critic 2, dock-rail critic 6, Blob build 1 and critic 1. The cached seats kept each lane's findings:

- **dock-rail.** Round 5's critic does not hold, on GM-12 B1: the leaving face hides on the page's clock through settle()'s visibility transition, and WebKit cuts it. GM-4b (`dae84744`), GM-5 (`0b05682d`, with the linear() → ease-out → none fallback) and GM-8.over-leave (`08ac83a6`) hold, and each can land alone. `o29/GM-5.patch` (`8fd076aa`) is sound to port, with S1 and S2 named (critique.md 658, 743). Build 6 is cached; critic 6 is next.
- **slider.** Round 1's critic holds after fixes with three blocking items:
  - 149, a stuck hold under value.js's capture-phase touch install;
  - M-15, the coarse target of the later end covers the lower thumb;
  - a flaky slider.stream.test.ts.
  148, 152 and 150 hold. Build 2 is next.
- **sheet-rows.** Round 1's critic does not hold, on MB-08 B1 to B3. G-HS-3 (`21501a5b`) and G-HF-SCROLL-1 (`146a0be2`) hold and can land alone. Build 2 is next.
- **surfaces and Blob.** Both are at build 1, with no round finished.

At 23:05 on 2026-12-03, after the reboot (uptime 4 minutes, zone 1,326 raw), Mike said: "Continue. Re-deploy all workflows. The limit has been fully reset." All five runs were resumed from their run ids with the args in the .runs.json, and each started a live seat:

| lane | run id | task id | live seat |
| --- | --- | --- | --- |
| dock-rail r5 | `wf_c76151e5-1dd` | `wis6np2yl` | critic 6 |
| sheet-rows | `wf_562fe5a0-cbc` | `w5h7mrmwk` | build 2 |
| slider | `wf_2a0989ff-41c` | `wyq07ftvo` | build 2 |
| surfaces | `wf_e4d71bd5-6e8` | `wb3jkx1yw` | build 1 |
| Blob | `wf_14573378-b01` | `wazxvp29k` | build 1 |

Atlas (sci-report-6e) was told that the o29 port is sound, with S1 and S2. The wedding desk (glass-ui-ef) and Home Assistant (hassio-config-5d) were told the seat count: glass holds five of the six, and Blob pauses first if a peer needs seats. An empty untracked `main.ts` at the repo root (0 bytes, made 02:21) was removed and logged.

### 23:07: the seat sum, and Blob parked

- **Seats.** Home Assistant (hassio-config-5d) relaunched four runs, and the wedding desk (glass-ui-ef) resumed its invitation menu round (`wf_9d17bbbc-a2a`), both by 23:07 on this Mac's clock (their messages give 23:12 and 23:16). With glass's five that made ten, against the owner's six-seat ceiling.
- **Blob parked.** Blob (`wazxvp29k`) was stopped at 23:07, two minutes into build 1. Its seat had only read files: no detached process, no guarded run. It resumes by `wf_14573378-b01` with its args in the .runs.json once seats free.
- **The ask to Home Assistant.** It was asked to run two of its four until dock-rail's last critic ends, or else to say if it would rather have surfaces parked.
- **Home Assistant's leave-finished reading, owed to row 85's lane** (its `apx/ui-sched` at `1091243ed`, O-23):
  - The sheet's close rides `onLeaveFinished` again.
  - WebKit at 390: every exit drew whole in 34 to 38 frames. The plate was gone 405 to 424 ms after Escape. Focus returned 6 of 6.
  - Chromium read the same at 390 and 1440.
  - LF-38's third close still hides its page, kept as `test.fails`. Row 85's cure should turn F2 green in `tests/frontend/unit/r15/sheet_shadow.test.ts`.
- **Blob resumed, then parked again.** At 23:08 Blob was resumed (`w92rhohax`), because atlas and the wedding desk asked for it to keep running. It was parked again the same minute: the wedding desk asked for its seat, for new wedding work the owner had just given it (a decor vendor's quote to study and inspiration pictures to prepare). Blob resumes by `wf_14573378-b01` when the wedding desk hands the seat back.
- **Home Assistant.** It went to two runs, then reported all four back by its 23:27. Glass holds four seats and launches nothing more, and it sends Home Assistant "seat free" as each lane ends, dock-rail first.
- **Atlas.** Its two runs (W0's three-seat check and /svf's build) are back and wait in the guard for a free slot. It records the o29 port as sound to take: GM-5 reaches its W0 through rc.4, and S1 and S2 are filed as owed hardening rows.
- **Blob back.** The wedding desk handed the seat back after its floral run (`wf_41658fde-e3b`). Blob resumed at 23:28 as task `wtojziqaf`, by `wf_14573378-b01`, with the same args. Glass holds five seats, and the wedding desk holds one.
- **Blob lent again (23:47).** The wedding desk asked for a second seat, for the owner's notes from tonight (design and bug-fixing side by side). Blob (`wtojziqaf`) was stopped 26 minutes into build 1. Its records are on disk for the resumed seat: `design/blob-1112/row-121.patch`, `ROOT.md`, `readings/`, and the trees `life` and `reveal`. It resumes by `wf_14573378-b01` when the seat comes back.
- **The owner's dock ask (23:44, via the wedding desk).** "darkmode and now playing should fission out of the dock on expand" is placed as M-26 in RELEASE-TRAIN.md section 1.2. It starts when dock-rail closes.
- **Blob back (23:48).** The wedding desk's round runs one seat at a time, so it returned the seat. Blob resumed as task `wn09uzly0`, by `wf_14573378-b01`, with the same args.

## 2026-12-04 00:51 to 01:00: dock-rail round 6 closed, two rows landed, round 7 launched

- **Round 6** (`wf_c76151e5-1dd`, ended at its two-round cap) does not hold:
  - **B1:** the fold's copy at the old box draws a rim jump whole, because cloneNode does not carry GM-5's running glide.
  - **B2:** in WebKit, 7 of 64 jump cells draw the fill whole for one frame, then draw back. That holds GM-5 as well as GM-12.
  - GM-4b and GM-8 hold and land alone. Records at `a5287f236`.
- **Landed on release/11.2.0 and pushed** (`88bb811f3..64ba4a8df`):
  - GM-4b as `2f2050b53` (each spring publishes its arrival clock);
  - GM-8 as `64ba4a8df` (a pressed trigger's list holds still).
  - On an archive of the head, both rows' test files pass (11 tests) and the spring-token generator writes nothing.
  - The src type-check's two errors are in `FourierField.smoke.test.ts`, which imports `@mkbabb/glass-ui/fourier-math`. That resolves into `dist/`, which the archive does not build, and neither row touches it.
  - Script: `~/.dev-logs/glass-1120/rc4-land-dock-rail.sh`.
- **Atlas corrected.** Its o29 GM-5 port waits on B2's cure, so GM-5 is not in rc.4 until round 7 holds.
- **Round 7 launched:** `bl-1120-dock-rail-r7.js`, run `wf_2d654806-0e5`, task `wxys8j07e`, args `{"resume": {}}`. Its base is the pushed head. The owner's capsule slot (M-26) follows it on the same files.
- **Task ids now:** sheet-rows `w5h7mrmwk`, slider `wyq07ftvo` (at critic 3, its last), surfaces `wb3jkx1yw`, Blob `wn09uzly0`. The .runs.json is updated.

## 2026-12-04 01:55 to 02:00: slider rounds 1 to 3 closed, three rows landed, round 4 launched

- **Slider** (`wf_2a0989ff-41c`) ran its three rounds. Round 3 holds after one fix: onPress stops the trusted touch press before reka's preventDefault reaches it, so a tap sends compatibility mouse events, and in WebKit the slider stays :hover. Records at `4cb2223d8`.
- **Landed on release/11.2.0 and pushed** (`64ba4a8df..1520836d4`):
  - 152 as `57a912a60`;
  - 148 as `bab9d9678`;
  - 150 as `1520836d4`.
  - On an archive of the head, the src type-check is clean and five slider and floor test files pass (36 tests). Script: `~/.dev-logs/glass-1120/rc4-land-slider.sh`.
  - CI on `64ba4a8df` (GM-4b and GM-8) is green: run 47278019861.
- **Slider round 4 launched:** `bl-1112-slider-r4.js`, run `wf_3f7223e8-1ff`, task `wkegavbxn`, args `{"resume": {}}`. It covers the one-line fix and its WebKit reading, three owed record items, the touch :hover rule, and value.js's two SITES lines. 149, 219 and M-15 are re-cut over the head.

## 2026-12-04 02:57 to 04:05: the login lapse, five rows landed, two rulings

- **The login lapse.** At about 02:57 every live seat failed with "Login reached its time limit · Please run /login". The seats were dock-rail critic 7, slider critic 4, surfaces build 2 and critic 2, and Blob critic 2. Sheet-rows had already finished both its rounds. At 03:44 a one-line test seat answered, so seats were starting again. Dock-rail, slider and Blob resumed by run id with the same args. Each re-ran only its failed critic.
- **Sheet-rows** (`wf_562fe5a0-cbc`) closed round 2, holding after fixes with nothing blocking. phone-register's round 4 holds with nothing blocking (one paragraph break in SITES).
- **Landed on release/11.2.0 and pushed** (`1520836d4..b3939cbb8`):
  - phone-register's G-HS-2 `c454c056f`, G-HF-SCROLL-2 `a40a378e9` (useRootScrollLock, a new public export) and the touch captions `11c92fbc3`;
  - sheet-rows' G-HS-3 `121063eec` and G-HF-SCROLL-1 `b3939cbb8`.
  - On an archive of the head the src type-check is clean, and the sheet, dialog, overlay and public-surface tests pass 293 of 300. All 7 failures are in `public-surface.spec.ts` and assert a built `dist/`; the roster tracks theme tokens and utilities only. Script: `~/.dev-logs/glass-1120/rc4-land-sheets.sh`.
  - CI on `1520836d4` (the slider rows) is green: run 47285671363.
- **Ruling on surfaces row 203 against MB-08.** Row 203's spring back wins. A release the host refuses springs back to its rung at once, and a later yes closes the sheet from the rung. No close request that answers "later" is added. MB-08 drops its hold-where-left and the two tests that hold for a late answer.
- **Ruling on sheet-rows S4.** useSheetDetents' new options (parts, scrim) and its return member (floor) stay off the public surface.
- **Sheet-rows round 3 launched:** `bl-1120-sheet-rows-r3.js`, run `wf_8f0512a9-cae`, task `wzymm45te`, args `{"resume": {}}`. It covers MB-08 alone, its S1 (a rung write keeps the open hold), both rulings, and the record.
- **Surfaces resumed** (task `w5a49ksgp`) at build 2. Its args gained a `surfaces-build-2` note: the 203 ruling, the moved head, Home Assistant's live LF-38 evidence for row 85 (the sheet hidden inside its own host, the third close, WebKit's focus return to body), and 64c routed with LF-9. Those args are in the .runs.json and in `surfaces-build-2.args.json`.
- **Task ids now:** dock-rail r7 `wzdn4e9cc` (critic 7), slider r4 `w6cjxw6ck` (critic 4), Blob `wnh5c5bcq` (critic 2), surfaces `w5a49ksgp` (build 2), sheet-rows r3 `wzymm45te` (build 3).
- Records at `a1f6aaa14`.

## 2026-12-04 05:40 to 05:50: Blob round 3 closed, five rows landed, round 4 launched

- **Blob** (`wf_14573378-b01`) closed round 3, holding after fixes with one blocking item. K1: a Blob mounted paused stays frozen after its play when the substrate falls from WebGPU to WebGL2, which is Playwright's default Chromium path. The critic's trial cure is `tools/critic-r3/fall-cure.patch`. Should fix: S1, the shorter hue turn; S2, a paused colour eased; S3, ROOT's validation line; S4, 127d's test.
- **Landed on release/11.2.0 and pushed** (`b3939cbb8..f9115f69a`):
  - 121 as `ac59cf4db`;
  - 127b as `c0583ccaf`;
  - 127d as `6fc76cd5b`;
  - 126 as `c6a73a157`;
  - 126b as `f9115f69a`.
  - On an archive of the head, the src type-check is clean, and 12 of 13 Blob, WebGL and FourierField test files pass (67 tests and 1 expected fail). The one failure is `FourierField.smoke.test.ts`, which needs a built `dist/`. Script: `~/.dev-logs/glass-1120/rc4-land-blob.sh`.
  - CI on `b3939cbb8` (the sheet rows) is green: run 47301542731.
- **Blob round 4 launched:** `bl-1112-blob-r4.js`, run `wf_771a3c7b-ac8`, task `wrih17jtm`, args `{"resume": {}}`. It covers K1, S1 to S4, and re-cuts 209, 124, 127c and 127a over the head.
- **Lanes at 05:46:** sheet-rows at critic 3, slider at critic 5 (its last), dock-rail at critic 8 (its last), and surfaces at critic 2.

## 2026-12-04 06:00 to 06:10: slider and dock-rail closed their rounds, GM-5 landed, both relaunched

- **Slider** (`wf_3f7223e8-1ff`) closed rounds 4 and 5, holding after fixes each time.
  - Round 5 cures round 4's two blocking items. A finger resting on a dock slider holds the dock open with a plain keepOpen token. A press left to the page now has its end reach the page.
  - One new item blocks 149, and 219 and M-15 with it. A tap inside a wrapper that captures the pointer at the press (keyframes.js's two scrubs) leaves the slider grabbed for good in Chromium. The critic's three-line candidate is `record/critic-r5/fixk.diff`.
- **Dock-rail** (`wf_2d654806-0e5`) closed rounds 7 and 8, holding after fixes.
  - GM-5 holds alone.
  - GM-12 is blocked on B1. A change back finishes a site's own animation in a persistent seat: one paused at 300 ms is played to its end.
- **Landed and pushed:** GM-5 as `49cc730ea` (`f9115f69a..49cc730ea`), with its five wrong-way cases in the commit body. On an archive of the head, the src type-check is clean and the rim's two test files pass 46 of 46. Script: `~/.dev-logs/glass-1120/rc4-land-gm5.sh`. CI on `f9115f69a` (the Blob rows) is green: run 47319692087.
- **Atlas told** that GM-5 changes the rim's default: a jump glides where it used to cut. Its port is `o29/GM-5.patch` (52f0aa03).
- **Slider rounds 6 and 7 launched:** `bl-1112-slider-r6.js`, run `wf_bc68c82b-38b`, task `wvt0a02up`. It covers the capturing wrapper, the dock held until the last finger lifts, and owed records.
- **Dock-rail rounds 9 and 10 launched:** `bl-1120-dock-rail-r9.js`, run `wf_6a2ff87a-991`, task `wd77jlr02`. It covers B1: held times go only to running animations, and a site's animation is never finished. The capsule slot (M-26) follows once GM-12 holds.

## 2026-12-04 07:58 to 08:08: slider closed, three rows landed; the capsule slot's design started; two sheet rulings

- **Slider** (`wf_bc68c82b-38b`) closed round 6 holding, with nothing blocking.
  - A tap inside a wrapper that captures the pointer now lets go.
  - Two fingers resting on a dock slider keep the dock open until the last one lifts.
  - Two owed record items were fixed here. SITES' palm lines now hold only for a palm read as one or two contacts. ROOT's dock-slide figure varies run to run with the model's clock.
- **Landed on release/11.2.0 and pushed** (`49cc730ea..237e9fa69`):
  - 149 as `48226de2a`;
  - 219 as `0ade24dd8`;
  - M-15 as `237e9fa69` (a new default: a 44 px touch target).
  - On an archive of the head, the src type-check is clean and 18 slider, dom, dock, coarse-target and subtlety test files pass (135 tests). Script: `~/.dev-logs/glass-1120/rc4-land-slider-2.sh`.
  - CI on `49cc730ea` (GM-5) is green: run 47321863552.
  - Atlas was told of M-15's default.
- **The capsule slot (M-26):** a Fable design seat started at 08:05 with the frontend-design skill. It writes `design/capsule-slot/` (DESIGN.md and a static mock) and touches no src. The Opus build follows once dock-rail closes.
- **Mid-run readings:**
  - Sheet-rows critic 3 does not hold. B1 in MB-08: a second press during the open freezes the sheet partway. Build 4, its last round, is running.
  - Surfaces critic 3 holds after fixes, with row 85 blocked: a composed contains is needed for focus return through a web component. Rows 71, 68, 203, 65, 67, 218 (b) and 86 hold. Build 4 is running.
  - Blob critic 4 holds after fixes, with 127a blocked: a pause that parks at once stops a colour partway. Rows 209, 124, 127c and 127d's test hold. Critic 5, its last, is running.
  - Dock-rail critic 9 does not hold. B1 in GM-12: script pause() and play() take a CSS animation off its animation-play-state. Build 10, its last, is running.
- **Rulings** (RELEASE-TRAIN section 8, amended 08:05): MB-08 lands only with or after row 203. `useSheetDetents` called alone keeps its spring.

## 2026-12-04 08:10 to 08:20: Blob closed clean, five more rows landed

- **Blob** (`wf_771a3c7b-ac8`) closed round 5 clean. Round 4 cured K1: a pause set before the fall to WebGL2 now carries to the new canvas. Round 5 cured 127a's pause that parks at once.
- **Ruled:** 127a's held frames ease on every tier (RELEASE-TRAIN section 8, 08:15). The record's three owed lines were fixed here:
  - LANDING: 127a lands only after 209.
  - SITES: color's load condition.
  - ROOT: the cost after a drag.
- **Landed on release/11.2.0 and pushed** (`237e9fa69..908a3d985`):
  - 209 as `70ed19f20`;
  - 124 as `ce82ae7ee`;
  - 127c as `430f9f037`;
  - 127a as `6609c921f`;
  - 127d's test as `908a3d985`.
  - On an archive of the head, the src type-check is clean, and 23 of 24 Blob, canvas and FourierField test files pass (125 tests and 1 expected fail). The one failure is `FourierField.smoke.test.ts`, which needs a built `dist/`. Script: `~/.dev-logs/glass-1120/rc4-land-blob-2.sh`.
- The Blob lane is done for 11.2.0. 122 goes to BM-15.
- Clock note: the times in these two sections were first written ahead of this Mac's clock, as 08:10, 08:30 and 08:35. They were corrected at 08:20 to this Mac's clock.

## 2026-12-04 08:45 to 08:50: sheet-rows round 4 closed, round 5 launched

- **Sheet-rows** (`wf_8f0512a9-cae`) closed round 4 without holding.
  - Round 3's freeze is cured: a second press joins the hold. `useSheetDetents` called alone plays its path, as ruled.
  - New blocker B1: a landed close leaves its fill-both fade on the scrim. Under a Dialog root with unmount-on-hide false, each later open drops the dim to 0 in one frame.
  - S1: cure.patch is the cut that must not land alone.
  - S2: a native select keeps the release, so the hold never ends.
- **Sheet-rows rounds 5 and 6 launched:** `bl-1120-sheet-rows-r5.js`, run `wf_1b106ab0-2e3`, task `w3jub8x3t`. MB-08 lands only over row 203. If it has not held when rc.4 is cut, it goes to the next candidate or 11.2.1.
- CI on `908a3d985` (the Blob's last five rows) is green: run 47342523412. The wedding desk is at 0 seats.

## 2026-12-04 09:05 to 09:06: dock-rail rounds 9 and 10 closed, a scope ruling, round 11 launched

- **Dock-rail** (`wf_6a2ff87a-991`) closed rounds 9 and 10 without holding on GM-12. Each round cured the last one's block and found a new way the hand-off overrides a site's own animation:
  - round 8: `finish()`;
  - round 9: `pause()` and `play()` take a CSS animation off its play state;
  - round 10: a per-frame time write over a page's seek, restart or reverse.
- **Ruled** (RELEASE-TRAIN section 8, 09:06): the hand-off takes up only glass's own animations (the rim's glide and the fade's) and leaves every site animation alone.
- **Dock-rail rounds 11 and 12 launched:** `bl-1120-dock-rail-r11.js`, run `wf_ffb64325-831`, task `wckl8e799`. The capsule slot's build waits on it.

## 2026-12-04 09:06 to 09:08: the capsule slot designed, its build launched

- **Design** (Fable, frontend-design skill): `design/capsule-slot/DESIGN.md` and `mock.html`, commits `381acc625` and `fcd6714bc`.
  - The slot is one `#capsule` with no prop, one token (`--dock-capsule-gap`), and `data-capsule` on the root when the slot is authored.
  - The motion runs on the dock spring's one scalar: the seam rounds, then the gap opens.
- **The orchestrator's calls:**
  - One shadow, cast by the root.
  - Placement is the invitation's CSS. The wedding desk put it to Mike with the recommendation that the capsule hold still. Until he answers, the build lets a site choose either placement.
- **Wedding desk told:** the slot's name, the adoption sections and the mock.
- **Build launched over GM-12 as it stands:** `bl-1120-capsule-slot.js`, run `wf_975d0deb-ffc`, task `wvayhf04u`, max 3 rounds. It is re-cut over the head when GM-12 lands.
- Clock note: the last two sections first carried times ahead of this Mac's clock (09:10 to 09:30). They were corrected at 09:09 to its clock. Two running drivers keep the early stamps in their text, left so their runs can resume from cache: dock-rail round 11's "09:10" and the capsule build's "09:25". Every record time from here is taken from `date` at the moment of writing.

## 2026-12-04 10:15 to 10:17: sheet-rows round 5 holds, round 7 launched for one should-fix

- **Sheet-rows** (`wf_1b106ab0-2e3`) closed round 5 holding, with nothing blocking.
  - A landed close now lifts its scrim fade.
  - A hold ends on its press's click.
  - A mouse press on a native select is not held.
  - MB-08 lands as cure.patch (45924a80, which is `rows/mb-08.over-r203.patch`) once the surfaces lane's row 203 lands.
- **Should-fix S1:** a hold has no end when both the release and the click are lost (a Control-click's context menu, a native drag).
- **Sheet-rows rounds 7 and 8 launched:** `bl-1120-sheet-rows-r7.js`, run `wf_1fdf93a4-e78`, task `wsbegnkwg`. It covers S1 (end the hold on contextmenu and dragstart) and two record lines.

## 2026-12-04 10:19 to 10:24: surfaces closed, nine rows landed

- **Surfaces** (`wf_e4d71bd5-6e8`) closed round 4, holding after fixes.
  - Row 85 holds: focus inside a web component returns to the opener through open shadow roots (holdsFocus).
  - One blocking item: row 68's square flush corner put the release exits spec's (4, 4) outside press on a top or left sheet's plate. The critic's six-line spec change cures it and was read green on both trees.
- **Landed on release/11.2.0 and pushed** (`908a3d985..a3a53575b`):
  - 85 as `0db4bdf0d`, with the critic's holdsFocus test;
  - 67 as `553a43b7b`;
  - 65 as `05c892185`;
  - 71 as `aa180856a`;
  - 68 as `9cb4ac354`, with the critic's spec change;
  - 203 as `ead767fbb`;
  - 167 as `f62032287`;
  - 218 (b) as `a92e84692`;
  - 86 as `a3a53575b`.
  - On an archive of the head, the src type-check is clean. The sheet, dialog, overlay and public-surface tests pass 329 of 336; all 7 failures are public-surface's built-dist checks, as at the earlier sheet landing. Script: `~/.dev-logs/glass-1120/rc4-land-surfaces.sh`.
  - CI on `908a3d985` is green: run 47342523412.
- **Routed:** 64c with LF-9; LF-2 waits on the owner's look.
- **Record changes:**
  - SITES drops the single-blur line, which is 64c's, and names open shadow roots only for the focus return.
  - LANDING points MB-08's cuts to sheet-rows' LANDING.
- **Told:** Home Assistant (row 85 and the steps on its side) and atlas (the default changes).
- MB-08 now lands over the nine as sheet-rows' over-surfaces cut, once its round 7 holds.

## 2026-12-04 10:24 to 10:28: rc.4 cut started; GM-12 holds, takes S1

- **rc.4:** an Opus release seat is cutting 11.2.0-rc.4 from `a3a53575b` (54 commits past rc.3). It writes the CHANGELOG section, the version and the ratchet rebind, runs release.sh's steps one by one, then tags by hand. Its record goes to `driver/release/rc4/RECORD.md`. MB-08, GM-12 and the capsule slot ride rc.5.
- **Dock-rail round 11** (`wf_ffb64325-831`) holds after fixes, with nothing blocking. GM-12 is `4fea6c25…`, and its hand-off takes up only glass's own animations.
- **Ruling (10:28):** GM-12 takes the round-11 critic's S1 before it lands: the fade's copy runs a page's animation on the page's clock. That is the root of the residual the 09:10 ruling accepted, a step of up to about 130 ms on a quick reopen. S2 (the slow-page figure) and S3 (the capsule line shifts) go to the records.
- **Dock-rail rounds 13 and 14 launched:** `bl-1120-dock-rail-r13.js`, run `wf_6c03b5bb-14e`, task `wq9q176g0`. GM-12 cannot land before rc.4 is tagged, so the round runs alongside the release steps.

## 2026-12-04 10:29 to 11:57: rc.4 held on the slider's press sign

- **rc.4's release seat stopped before tagging.** It committed the version and CHANGELOG as `0c8e590a6` and the ratchet rebind (3131947 to 3177153) as `b172fbfed`, both pushed. CI is green (run 47365761396). The unit suite, verify:package, test:browser, the pixel floors (Chrome for Testing on the GPU lane) and the demo boot all pass. gate:exits passes 15 of 16 parts.
  - **The one red cell:** "still · a Slider holds still under reduced motion", red in both desktop engines and green on rc.3 (A-B-A). Row 150 (`1520836d4`) removed the fill's reduced-motion squash, which is what the cell films.
  - The known-red CommandDialog cell passes on rc.4 and fails on rc.3.
  - Record: `driver/release/rc4/RECORD.md`.
- **Ruling (11:57):** a held slider shows its press in its fill's ink (RELEASE-TRAIN section 8). The slider-press row was launched as `bl-1120-slider-press.js`, run `wf_9a8fcf33-968`, task `w4bulspj7`. rc.4 resumes on it: the row lands, CI runs on the new head, the desktop part-4 cells and the A-B-A run again, then the tag.
- **Capsule round 1** does not hold, with six blocking items. Round 2's build started at 10:34.
- **Dock-rail round 13** is built (GM-12 `5d289cf5…`, the running copy, plus the copy's stylesheet restart cancelled); its critic started at 11:32.
- **Atlas's stopgap list** for rc.4 is drafted at `driver/release/rc4/ATLAS-STOPGAPS.md`, read on atlas's `df36993`.
- **Disk:** the blob and slider lanes' trees were deleted (1.6 GB, logged). The permission check refused the dock-rail trees from rounds 1 to 10.
- **Atlas production moves to rc.3 (11:58, from sci-report-6e):** on the owner's order to deploy all partial progress, atlas.friday.institute moves to W0's partial line on glass 11.2.0-rc.3 (run `wf_0d2e9370-925`, rollback `39a9b5a2`). From that deploy on, reports from the live site are rc.3's behaviour. Atlas adopts rc.4 and retires the four stopgaps on the publish word.
- **Atlas deploys moved to today (12:07, from sci-report-6e):** dp1 (W0 and /svf) deploys once its privacy gate passes; dp2 (the /svf change-tracking tool) tonight, rolling back to dp1. Production is still `39a9b5a2` on glass `c51ee18a6` until dp1. rc.4 adoption unchanged.
- **Wedding desk run (12:15):** new invitation notes from the owner, run `wf_581c47a6-2d2`, 2 seats for its first step, then 1. With atlas's deploy checks, the shared count is over six until that step ends; glass launches nothing new until then. The owner saw the capsule missing on the live site ("this doesn't fission into the main dock"), so the rc.5 capsule slot is wanted.

## 2026-12-04 12:18 to 12:23: login expiry; the owner's totality order

- **Login expiry, about 12:18.** The capsule's round-2 critic failed on "Not logged in". The other three runs kept going (their transcripts advanced at 12:19). The capsule run was resumed from `wf_975d0deb-ffc` (task `wpq1i2978`): build 1, critic 1 and build 2 replay from cache, and critic 2 runs again.
- **The owner (about 12:20):** "Continue. Re-deploy all workflows. Ensure that we pick up our tranches from the last month in totality, too. Ensure no work is dropped."
- **The census** is in `resume/totality/`. `census-runs.json` holds 470 runs, 197 of them since Nov 4. `census-git.txt` holds the worktrees, stashes, branches, tags and dist-tags.
- **The totality audit was launched:** `driver/totality-audit-2026-12-04.js`, run `wf_1a745893-1d8`, task `wi93wp2er`.
  - Ten readers, two at a time: BJ, BM, the BL train, the BL runs, BL's inbound rows, the BL lanes in two halves, BL's own plan, git, and the owner's asks.
  - Then a merge into `resume/totality/TOTALITY.md`, with a deployment plan.
  - Then two adversarial critics (evidence and coverage), up to two rounds.
- The deployment follows the ledger under the six-seat ceiling, in release order: rc.4, then rc.5, then 11.2.0, then the minors, then BM.
- **Sheet-rows round 7** (`wf_1fdf93a4-e78`) holds after fixes, with nothing blocking. MB-08 is `631a185f…` on `b172fbfed`, and its landing rebinds the bundle ratchet (3,190,754). S1 is taken in round 9: the contextmenu and dragstart ends skip an event the page cancelled (the critic's `sketch.diff`). Round 9's driver, `bl-1120-sheet-rows-r9.js`, is queued until a seat frees (12:47). The wedding desk holds three seats (the invitation round and the tracker run for the owner's meetings today).
- **Sheet-rows round 9 launched** in the seat round 7 freed: run `wf_52bc6987-897`, task `w8kny8yh8`.
- **keyframes.js 6.6.1 on npm (12:49, from value-js-b4 through the wedding desk):** springs a rounding error off critical damping now sample and settle as critical ones, and there is no API change. glass peers on `^6.0.0` and calls none of the spring sampling functions (`durationToSpringOptions`, `springKeyframes`, `settleTime`), so nothing is owed. Sites pick it up in range. 6.6.2 brings solver precision just above critical damping.

## 2026-12-04 13:51 to 14:46: a usage limit stopped two seats; MB-08 holds

- **13:51:** the dock-rail build 14 seat and the slider-press build 1 seat each ended on "You've hit your weekly limit", and neither workflow recorded it. Seats started later ran: the sheet round 9 from 12:48 to 14:42, the capsule critic 3, and the audit's merge. At 14:46 both runs were stopped and resumed from their run IDs, each build seat told to read its partial work first: dock-rail as task `wq41bfnoi`, slider-press as task `wll6qbknd`.
- **Dock-rail round 13's critic** does not hold, on two older blocks:
  - B1: a copy's animations outlive the copy. The cure is `alt-drop.diff`, which was read.
  - B2: a site's opacity fade on the dock is held off and then cut, as with daraksha's veil.
  Build 14 takes both.
- **Sheet-rows round 9** (`wf_52bc6987-897`) holds after fixes, with nothing blocking. MB-08 is `5d200f87…` on `b172fbfed`; it lands in rc.5 after rc.4's tag, and its commit rebinds the ratchet (3,190,840).
  - The critic's two letter fixes are applied to SITES by the orchestrator: keyframes.js's listener sits outside the portalled sheet, and Home Assistant's tiles cancel the menu, so the hold is live there.
- **Capsule round 2's critic** returned; its round 3 build and critic are running.

## 2026-12-04 15:21 to 15:23: the capsule's three rounds; the static veil goes to GM-12

- **Capsule** (`wf_975d0deb-ffc`, three rounds): round 1 did not hold (six items); round 2 held after fixes (one item); round 3 holds after fixes with two blocking items.
  - B1: under Reduce Motion in the static backdrop mode, by day, the plate's veil steps in one frame. This is GM-12's fault, inherited: its paint record and hold do not carry the static tier's background-image veil.
  - B2: the tracker's step 3 in SITES.
  - The capsule is M-26 `6af83e43…` over GM-12 `5d289cf5…`. It does not apply over round 14's GM-12 (`ed6f8fa8…`), and the re-cut changes behaviour (fadeIn's start, the visibility stand-down).
- **Ruling (15:22):** GM-12's fade carries the static tier's veil. Dock-rail build 14 was stopped and resumed with B3 added, so the veil is cured in the same round as B1 and B2 (task `wvquehs11`).
- **Capsule round 4** (`bl-1120-capsule-slot-r4.js`) is written and queued until GM-12 holds. It re-cuts M-26 over GM-12's final fade and takes B1, B2 and the critic's README notes.

## 2026-12-04 16:04 to 16:09: the totality ledger; the first two of its runs

- **The totality audit** (`wf_1a745893-1d8`, 17 agents) wrote `resume/totality/TOTALITY.md` and `TOTALITY.json`. It holds 1,620 distinct items over BJ, BL and BM: 596 done, 74 obsolete, 12 live, 341 needs-run, 235 routed, 49 owner-decision and 313 dropped. No item is resumable that is not already live.
  - Neither critic round converged: round 2's critics found 9 missed and 11 wrong, the second revision took them, and no critic read that revision. So the ledger is the working plan, and each run reads its own sources first.
  - The plan is 32 runs in release order, with glass peaking at four seats: rc.4, rc.5 and 11.2.0 final; eight 11.2.1 lanes; the booking and records seats; then 11.3.0, 11.4.0 and 12.0.0 (BM).
  - The dates (L8): 11.2.0 this week, ahead of atlas's 9 December. 11.3.0 about Dec 12 to 18, 11.4.0 about Dec 22 to Jan 5, and 12.0.0 in mid-January, each with candidates under `next` as its lanes close. The week goal does not hold for those three; this is put to the owner.
  - The owner's list is 40 questions with defaults (section 6).
- **Launched into the free seats (16:09):** atlas's minor round 9 (`bl-1120-atlas-minor-r9.js`, run `wf_5fce86c8-4f5`, task `w3o88vdy7`) and the booking seat (`bl-1204-placement.js`, run `wf_9787dde2-02a`, task `wgai8sbdm`).
  - The booking seat writes train rows to `RELEASE-TRAIN-PLACEMENT.md` for the orchestrator to merge, and its account to `resume/totality/placement/`.
- **Glass seats:** slider-press round 2, dock-rail build 14, atlas-minor and the booking seat (four). The desk holds two.
- **Queued:** rc4-release (after slider-press round 2), capsule round 4 (after GM-12 holds), dock-rail round 15 (only if critic 14 blocks), rc5-release, close-1120, and the records seat once a seat frees.
  - The records seat never removes atlas's `~/Programming/.glass-port-atlas`, deletes branches only with `-d`, and pushes master only after the private-path rewrite.

## 2026-12-04 17:07 to 17:10: GM-12 round 14 does not hold; round 15

- **Dock-rail round 14** (`wf_6c03b5bb-14e`) does not hold. Round 13's leak and daraksha's veil are cured, and B3, the static veil, is built, though its band was not read in a browser. Two blocks are new from moving the fade's strength to a filter on each child:
  - B1: a seat in a `display: contents` wrapper, daraksha's `#persistent-end`, gets no fade at its new place.
  - B2: in WebKit the fade's inline filter starts a site's own filter or `all` transition, and the seat drops to 0 for a frame at the fade's end.
  - The critic read a 15-line cure for both, `readings/critic-r14/alt-faces.diff`.
- **Ruling (17:10) on S1:** the dock's shadow dropping about 0.05 in one frame at the fade's end, only when a site turns the shadow off during the 140 ms fade, is accepted for 11.2.0 as a named residual. Its cure rides 11.2.1's reduced-motion lane.
- **Cut rule:** if GM-12 does not hold after round 16, it moves to 11.2.1, and capsule round 4 re-cuts M-26 over the bare head, so rc.5 and 11.2.0 final keep atlas's 9 December.
- **Dock-rail rounds 15 and 16 launched:** `bl-1120-dock-rail-r15.js`, run `wf_d0613766-a84`, task `woxvq821j`.

## 2026-12-04 17:23 to 17:25: the booking seat closes; the records seat

- **The booking seat** (`wf_9787dde2-02a`) placed every one of its 282 keys: 246 booked, 29 retired, 3 closed, 2 written, 1 drafted and 1 ruled.
  - Its rows are 225 to 248 (11.2.1), T-20 to T-50 (11.3.0, T-23 withdrawn), F-19 to F-37 (11.4.0) and Z-18 to Z-28 (12.0.0), with new lanes B27 to B37 and 23 retired wave rows.
  - Critic 2 holds after fixes with one item: owner note item 1 misstates the November restraint ruling, so the stretch's default becomes not built.
  - The booking seat itself ruled that BL closes with 12.0.0.
- **Merged into RELEASE-TRAIN.md (17:25):**
  - section 9 points at `RELEASE-TRAIN-PLACEMENT.md` as part of the train;
  - section 8 rules B27's and B28's seats (each takes a seat T-17's lane or B16 frees; a row that misses 11.3.0's cut goes to 11.4.0) and records the GM-12 shadow residual.
- **The records seat launched:** `bl-1204-records.js`, run `wf_a4514b18-e09`, task `wahmco6b4`. It writes only, and the orchestrator commits and pushes. It never touches atlas's `.glass-port-atlas` and deletes branches only with `-d`.
  - Its work: B16's and B17's briefs, the owed letters, the landed branches, BM's true-up, the booking critic's fixes and the private-path rewrite.
- **keep-ports:** 4415 and 4416 were dropped. The BM study server's PID 75834 is not running and nothing listens on either port; a backup is at `~/.dev-logs/keep-ports.bak-20261204`, with a log line.

## 2026-12-04 17:35 to 17:54: the records seat's letters and git housekeeping

- **17:53, sent to atlas (sci-report-6e):** one letter for the notes that never went: the carousel's (11.1.2), specular's atlas section (11.1.2), atlas-rows' and phone-scroll's atlas notes (11.1.2), and what rc.1 to rc.3 brought from m1-ports and m1-asks, with sp-integ's settings that still apply until 12.0.0 and eleven asks. Left out as answered or superseded: the carousel cure (GL-2, O-448), the P2A-04 floors (12-02 04:49), the toggle's name (BM answers 11-27), and sp-integ's lines that M-13, M-14 and M-15 overtook. Text: `resume/totality/records/letters/atlas.md`.
- **17:53, sent to value.js (value-js-b4):** one letter with a section each for value.js and colour, keyframes.js, fourier and daraksha, from the carousel's, specular's and repin-ink's SITES (11.1.2), atlas-minor's SITES for rc.1 to rc.3 (fourier's tables), and m1-ports' and m1-asks' SITES, the latter with its WebKit hover() sentence corrected (SITES.md:7 corrected to match). Text: `records/letters/value-js.md`.
- **17:53, sent to Home Assistant (hassio-config-5d):** specular's Home Assistant section (11.1.2) and m1-ports' and m1-asks' (11.2.0). Text: `records/letters/home-assistant.md`.
- **17:53, sent to gaggle (gaggle-fd):** atlas-minor's gaggle section for rc.1's DataTable, and m1-ports' and m1-asks' gaggle lines. Specular's gaggle section said nothing changes on its origin/master and was not sent. Text: `records/letters/gaggle.md`.
- **Not sent:** daraksha, keyframes.js and fourier have no listed session, so nothing went to them directly; their sections ride value.js's letter for value.js to pass on, as value.js moved those sites to 11.1.4 on 12-02. atlas-minor's rows that have not shipped (M-4's opener and M-5's spring clock) were left for rc.5's notes. The wedding desk (glass-ui-ef) is owed nothing from these lanes.
- **Git housekeeping (17:35):** 592 branches deleted with `git branch -d`: 575 worktree-*, bl/demo-* (11), bl/ro-loop, ci/no-playwright, ci/sparse-checkout, prototype/liquid-dock, and bl/specular/proto and proto-b, whose tips stay on origin. Refused and put to the owner's housekeeping question: backup/release-11.1.0-fix2-attempt and worktree-wf_ca1b0f4b-227-71 (not fully merged), and the `.claude/worktrees/bl/demo` worktree (untracked files; no --force). Kept: master, the release/*, tranche/*, u/* and infra lines, bm/study, the unlanded proto branches, and atlas's `~/Programming/.glass-port-atlas`. One line each in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## 2026-12-04 17:52 to 17:55: the slider press sign, round 3; two site notes

- **Slider-press** (`wf_9a8fcf33-968`, rounds 1 and 2):
  - Round 1 held after fixes on two items: the seam on sites whose thumb paints the fill's colour, and a right press taking the hold.
  - Round 2 cured both: a thumb layer over the site's thumb, and useDockHold taking the main button only and ending on contextmenu. Its critic holds after fixes on two items in that thumb layer:
    - B1: every thumb's computed background-image is now a clear gradient at rest, which fails keyframes.js's and fourier-analysis's thumb specs and erases image thumbs;
    - B2: a translucent thumb steps 2.6 times the fill.
  - The build named two residues: a WebKit crash when a site sets `--foreground` to a color-mix() and holds a slider in dark (no consumer does), and a 5.5 gap while the press spring settles.
- **Ruling (17:55), round 3:**
  - the thumb's own background stays as the site set it;
  - the held step goes on a layer that is not the thumb's background, or through the fill's paint channel;
  - translucent thumbs step no more than the fill;
  - the crash is cured with a private registered colour if one resolves it, or else caught by the colour-mix gate with a README line;
  - a cancelled menu keeps the hold, as in the sheet lane.
  - The 5.5 settle gap is accepted as a named residual.
  - Launched as `bl-1120-slider-press-r3.js`, run `wf_bce5e991-870`, task `wcyukg2ki`. rc.4 waits on it.
- **Home Assistant (hassio-config-5d):** filed the 11.1.2 and rc.3 notes for its round 16 (UI-R16), which adopts 11.2.0 when it publishes. Its round 15 Schedule went live on 11.1.4.
- **Atlas (sci-report-6e), a correction:** production is still `39a9b5a2` on glass `c51ee18a6`. The first production on rc.3 is dp1b (atlas `df36993`), deploying tonight, and atlas will say when it is live (the build to film the deck on).
  - Asks 6, 8 and 9 go into its run on the owner's twelve findings of today. Its dismiss rule closes on a tap outside only.
  - Checks 1 to 5, 10 and 11 run on the first build with rc.3 and those fixes.
  - If the dock jitter it is measuring is GlassDock's own (morph or spring), the frames and the file and line come to glass as one relay.

## 2026-12-04 18:20 to 18:21: atlas's minor round 9 is clean; BM's design seat

- **Atlas-minor round 9** (`wf_5fce86c8-4f5`, two rounds). Critic 1 held after fixes on K9-1 (the scrim stopped when a dialog was reopened mid-close after a late body). Critic 2 is clean.
  - Ready for rc.5 after MB-08, in the order MB-08, GM-12, M-5, M-4, M-11-dialog: M-5 `e127c7d9` (needs MB-08), M-4 `d19c1a2f` and M-11-dialog `cf6dbb29`, with cure.patch `20a8344d`. The rows' tree is the same with GM-12 before or after them.
  - Q-9 is read as bloom on a plate at least half the viewport each way, and its revert is one preset line. Q-10 and Q-7 stay on their defaults.
- **BM's design seat B22** went to the seat atlas-minor freed: `BM/driver/bm-b22-design.js`, run `wf_f0651b37-4eb`, task `wyfcpuhb6`.
  - One Fable design seat and one Fable review, per the owner's 12-01 rule. The designs are the discrete slider (BM-14), the Blob's body (BM-15), the spectrum line (BM-5) and haptics (O-253).
  - Its output is `BM/design/b22/` (each design's DESIGN.md and mock.html, and OWNER.md). It goes to the owner and value.js before any code.
- **Glass seats:** slider-press round 3, dock-rail round 15 (critic), the records seat and B22 (four). The desk holds one.
- **The owner, relayed by hassio-config-5d (about 18:35):** "Communicate to all sessions to resume." At 18:42 glass's four runs were all live, each seat writing within minutes: slider-press build 3 (in a WebKit run under the exclusive lock), dock-rail critic 16, records critic 2 and B22's design seat. Nothing needed resuming.
- **value-js-b4** filed the per-site notes, one id each, and routed them:
  - c21 (value.js #21, c62g) keeps the firm-plate form;
  - k51 (keyframes #51) carries the embed bound and the reduced-motion film;
  - f39 (fourier #39) checks the equation layers and the featured row;
  - daraksha's shell and motion lanes take the dot, the budget re-measure and glide.ts's hand-over jump;
  - the 11.2.0 spec moves wait for each site's adoption;
  - the fourier carousel question (one clickable card or all) goes to the owner.
- **gaggle (gaggle-fd, 18:42):** filed the 11.2.0 notes in its site branch (rw6, commit `24ea5b3a`). It is pinned at 11.1.1; when the pin moves it scopes page.css's reach-row rule to `td:not(:first-child)` and adds the mouse.move before dock hovers. Nothing is owed.

## 2026-12-04 18:40 to 18:45: atlas live on rc.3; the dock's dwell fold moves to rc.5

- **Atlas production is on 11.2.0-rc.3** (sci-report-6e): Cloudflare deployment 7773f33f, live since 18:19, entry index-CvGaAD8H.js, atlas 8.0.0-rc.1 (`df36993`), sci `580cc701`. This is the build to film the home deck on.
  - One behaviour change was seen: the 1440 figure dock stays open about 6 s after the pointer leaves.
- **Read:** 11.2.0 folds every dock after one fixed idle window (`DOCK_COLLAPSE_DELAY_MS = 6000`, constants.ts:61). Atlas's own line folded by dwell (G-03, `bd82a5425`: clamp(0.5 x dwell, 400 ms, 2.4 s)), from the owner's ask O-275 of 11-12. The booking had it in 11.3.0 (T-7).
- **Ruling (18:45):** the dwell fold moves to rc.5. Its driver, `bl-1120-dock-linger.js`, is written and queued for the next free glass seat, and is cut over MB-08 and atlas-minor's rows.
  - Atlas was told, will not work around the hold, and asks for word when rc.5 is built and when it publishes. Every site with a dock gets a SITES note.
- **Wedding desk at four seats (18:46):** the owner sent new invitation asks at 18:38. The desk runs four seats for about an hour (fix, Fable design, contract reader, tracker), so glass and the desk hold eight. Glass keeps its four mid-seat runs and refills no seat, holding the queued dwell fold too, until the desk is back to two.

## 2026-12-04 18:55 to 18:57: the records seat closes

- **Records seat** (`wf_a4514b18-e09`, two rounds, holds after fixes):
  - B16's and B17's briefs are in RELEASE-TRAIN.md below line 1014, which moved the train's later lines by 30; TOTALITY.md's 47 citations are re-pointed by `records/totality-repoint.patch`, applied.
  - The booking critic's items are fixed: owner note item 1 quotes the November restraint ruling, and the stretch is not built by default.
  - Four letters went out at 17:53, to atlas, value.js (with keyframes', fourier's and daraksha's sections), Home Assistant and gaggle.
  - 592 landed branches were deleted with `-d` and logged. Refused: backup/release-11.1.0-fix2-attempt and worktree-wf_ca1b0f4b-227-71 (not merged), and the bl/demo worktree (untracked files). These go to the owner's housekeeping question.
  - The register word is fixed. BM's PROGRESS, BM.md and each wave's status line are trued. The BM-12 fold waits for M-26.
  - The private log paths in 57 docs are rewritten to a placeholder.
- **Critic 2's item, corrected by the orchestrator** (RECORD.md section 10): rc.1's DataTable rows reached fourier and gaggle, not atlas, so close-1120's notes send them to atlas. That step also says the dwell fold moves to rc.5 and that the long-press name shows outside a folded dock.
- **The master push is held.** Six of master's 124 unpushed commits name owner folders in path strings, the O62 folder among them, and the repository is public. The tip rewrite cures five of the six; `BM/driver/bm-b22-design.js:13` is cured once B22 ends. History still holds the old lines, so the push waits for the owner's word on a history rewrite. No release depends on master.
- **Atlas's relay (19:37, sci-report-6e):**
  - Two rows owed since W0's repair 2 are on production on rc.3: G-1 (the open reserve moves a figure dock's persistent seats) and G-2 (the detented sheet's exit ignores the host's inset).
  - About twenty never-sent rows; its answers to the 12-04 notes; and its question of which of G1 to G16 and GL-5, GL-9, GL-10 and GL-15 are in rc.4 or rc.5.
  - Filed whole in `audit/INBOUND.md`'s new section. A triage run, `bl-1204-atlas-relay.js`, is written and queued for the next free seat, ahead of the dwell fold: it reads G-1 and G-2 for rc.5, books every row and drafts the answer. Atlas was told.
- **Gregg pass 45 (19:37, sci-report-09):** four rows, filed in `audit/INBOUND.md`. Gregg is on 11.1.0 and re-pins to 11.1.4 after its pass.

## 2026-12-04 19:47 to 19:50: GM-12 rounds 15 and 16; round 17 is the last

- **Dock-rail rounds 15 and 16** (`wf_d0613766-a84`):
  - Round 15 cured round 14's two blocks (the contents wrapper and the WebKit filter transition) and S3, and held after fixes on one more WebKit case: a second change before the fade's second frame.
  - Round 16 cured that case. Its critic does not hold on two older blocks no round had read: B1, a seat filter the page writes during the fade is lost; B2, a box-shadow in the dock root's own style is removed at the first change under Reduce Motion. No consumer does either today.
  - The critic read a cure in both engines (`readings/critic-r16/alt.diff`, +21 -7) with three unit cases. GM-12 is `c141ea8c` at round 16.
- **Ruling (19:50):** one exception to the 17:09 cut rule. Round 17 takes the critic's read cure as it reads, with one critic and no new scope. If it does not hold, GM-12 moves to 11.2.1 with no further round.
  - Why: a read cure is in hand, and the capsule needs GM-12's fade, or else it cuts under Reduce Motion.
  - The critic's note that a page's new filter lands in one frame at the fade's end is accepted as a named residual for 11.2.1.
- **Queue for free glass seats, in order:** rc4-release (once slider-press round 3 holds), `bl-1120-dock-rail-r17.js`, capsule round 4 (over GM-12's final form), the atlas relay triage, and the dwell fold.
- **Seats:** glass runs slider-press round 3 and B22. The desk holds four until it reports two.
- **The desk is back to two seats (20:38).** Launched: GM-12 round 17 (`wf_8f0fb4a6-1c7`, task `wp5s1kylv`) and the atlas relay triage (`wf_5506397d-2dd`, task `wcb0z7ag1`). Glass holds four: slider-press round 3, B22, GM-12 round 17 and the relay. Still queued: rc4-release (on slider-press), capsule round 4 (on GM-12), and the dwell fold.

## 2026-12-04 20:43 to 20:45: BM's four designs are ready for the owner

- **B22** (`wf_f0651b37-4eb`): the Fable design seat wrote four designs, each with a DESIGN.md and a mock.html, plus ACCEPTANCE.md (his verbatim asks) and OWNER.md (four questions with defaults). The Fable review rated them ready after fixes and made every fix in place: the mocks' own instant cuts were tweened, the discrete slider's question names both references (iOS 27 swallows passed dots; the ChatGPT app keeps them), and the haptics question became whether glass should borrow the switch tick on an iPhone (default no).
- **Follow-ups** went into `RELEASE-TRAIN-PLACEMENT.md` section 8: row 249 (the Blob's breath clock replays on every mood change; 11.2.1, the Blob lane), F-35 (haptics, waits on the owner and a device reading), F-36 (slide-to-confirm, a second B22 pass), and BM-5's note on the held step over a `currentColor` fill.
- **The owner was given the four questions** with the mock paths.
- `bm-b22-design.js`'s private-path line is rewritten now that its run has ended.
- **The dwell fold launched** in B22's seat: `wf_193a8e0c-75e`, task `wwvd20vr5`. Glass holds four: slider-press critic 3, GM-12 round 17, the atlas relay and the dwell fold.
- **value-js-b4 (20:59): a touch-opened dock trigger keeps its press.** On a phone, a pick from a touch-opened dock menu folds the dock and leaves the trigger drawn and pressable outside the plate. Chromium 12 of 12 on 11.1.4, 0 of 6 on 11.1.0; WebKit 10 of 10. It blocks fourier PR #39.
  - Cause, per value.js's trace and confirmed on read: the opening tap's click lands on the menu's portal layer, so useDockClickIntegrity never clears its press target.
  - The lane `bl-1204-dock-press.js` is written and queued first for the next free seat. It is cut for rc.5 and an 11.1.5, and reads value.js's two smaller rows (the seal's glyph sliver under Reduce Motion; the bare view-transition swap, which goes to 11.2.1). value.js was told.

## 2026-12-04 21:10 to 21:30: the slider press sign is clean; rc.4 resumes

- **Slider-press round 3** (`wf_bce5e991-870`) is clean. `cure.patch` is `48276b44` on `b172fbfed`.
  - The held press is a `::before` plate of the page's ink at 12 % (`--fill-selected`) on the fill and the thumb, the Dialog close button's construction. It eases on the press clock and runs on a zero clock under reduced motion.
  - The thumb's own background is untouched, so keyframes.js's and fourier-analysis's thumb specs hold. The translucent thumb steps less than the fill. The mixed-ink WebKit crash is cured at the root, because the plate never mixes, and the settle seam is 0.
  - useDockHold takes the main button only, and a cancelled menu keeps the hold.
- **rc4-release seat launched (21:30, Opus agent):** it lands the row with a shorter CHANGELOG sentence, rebinds the ratchet, takes CI green, reruns what the change reaches, A-B-As against rc.3, then tags v11.2.0-rc.4 and publishes under `next`. Letters and the main checkout's commit stay with the orchestrator.
- **Queue:** `bl-1204-dock-press.js` (fourier's touch press) takes the next free seat, then capsule round 4 once GM-12 round 17 holds.

## 2026-12-04 21:40 to 21:39: GM-12 holds; the touch-press lane launched

- **GM-12 round 17** (`wf_8f0fb4a6-1c7`) holds after fixes. `rows/GM-12.patch` is `d9774934…`, round 16's cure plus the round-16 critic's read cure, and it applies over release/11.2.0's new head `a1f55e7a0` (the slider press row landed by the rc4-release seat at 21:31).
  - The critic's one blocking item, F1, is a record item: a `box-shadow` given in the dock's `style` through Vue shows twice during the 140 ms fade. No consumer does this, so under the 19:50 ruling it is a residual for 11.2.1.
  - The orchestrator corrected ROOT, SITES and LANDING's release-note line, and added a landing note.
  - The critic's root cure (`readings/critic-r17/alt.diff`: a `data-fading` attribute and a layered `box-shadow: none !important`, so glass never writes the root's style) and S1 (the priority of a site's `!important`) ride 11.2.1's reduced-motion lane.
  - GM-12 lands in rc.5.
- **The touch-press lane launched** in the seat GM-12 freed: `bl-1204-dock-press.js`, run `wf_904b85f5-59d`, task `wta2d61nn`.
- **Capsule round 4** takes the next free seat, re-cut over GM-12 `d9774934`.
- **Glass seats:** the rc4-release agent, the atlas relay, the dwell fold and the touch-press lane (four).

## 2026-12-04 23:09 to 23:14: 11.2.0-rc.4 is published

- **11.2.0-rc.4 is on npm under `next`, with provenance.**
  - Release run 47476568340; tag v11.2.0-rc.4 (object 7b5dd3f07) on `7985347cf`.
  - Integrity `sha512-9yfQVncT…dIEU3Q==`, shasum `2274f6ff…`.
  - dist-tags: next 11.2.0-rc.4, latest 11.1.4, release-10 10.1.6. CI 47469433351 green; deploy-demo 47476855631 green (it skips prerelease tags).
- **Commits:** the slider press row as `a1f55e7a0` (48276b44, with the critic's shorter CHANGELOG sentence) and the ratchet rebind to 3178230 as `7985347cf`.
- **Re-runs:** exits part 4 is green in all four projects; test:browser 6 of 6; verify:package clean; unit suite green after a stale dist-demo was rebuilt. A-B-A against rc.3: the still cell is red on rc.3 by the 11:57 ruling, and no other cell regresses.
- **Found by the seat:** 13 of 19 thumbs in the aurora demo's Motion and Finish panels have no accessible name, on rc.3 as on rc.4. Booked to 11.2.1's demo lane (B12).
- **Letters sent (23:14):**
  - atlas: the stopgap list, the two pieces not in 11.2.0, the iPhone-gate line, and rc.5's contents.
  - value.js: notes for value.js, keyframes, fourier and daraksha.
  - Home Assistant, gaggle and the wedding desk.
- **Capsule round 4 launched** in the release seat's place: `wf_32978566-f5c`, task `wm8ny79x0`, re-cut over GM-12 `d9774934` on `7985347cf`.
- **Home Assistant (23:14):** round 16 stays on 11.1.4 for tomorrow's release and adopts 11.2.0 final; no release candidate goes to the live house. It also reported a DropdownMenu inside a shadow root that its own trigger cannot close, filed in INBOUND.
- **The wedding desk** asks the owner the capsule placement again, and the invitation stays on 11.1.3 until rc.5.
- **HA's full report on HA-DDM-1 (23:14):**
  - Cause: reka's DismissableLayer reads `event.target` from a document listener, and DropdownMenuContent's trigger exemption uses `contains()`. The same pattern is in Popover's non-modal content and the Drawer. Glass's `outside()` never cancels.
  - Fix: cancel `interactOutside` when the composed path holds the trigger. The lane `bl-1204-menu-shadow.js` is written and queued for the next free seat; HA was told.
- **Atlas (23:14):** it is adopting rc.4 on u/rc4-atlas, pinned to exactly 11.2.0-rc.4 (npm's integrity matches).
  - Stopgaps 1 to 4 are deleted, with no fallback kept. The phone action size should also cure its live F-4.
  - It keeps the 22 caption floors under the owner's 14 px rule.
  - Production is Pages f13b7437 on rc.3 since 21:22 (W0 plus /svf), the build to film the deck on.
  - Its W1 and W2 briefs move the drag-to-close sheet and the carousel's mouse drag to 11.3.0.
- **Atlas O68 (00:49):**
  - R68-1 (the owner's squared run mark under a pager's dot) goes to rc.5 as `bl-1205-run-mark.js`, queued after the shadow-root menu lane.
  - R68-2 (a vertical dock's leaving pane steps on its cross axis) goes to 11.3.0 beside GS-03.
  - Both are filed in INBOUND.

## 2026-12-05 00:50 to 00:54: the atlas relay closes; G-1 to 11.2.1; the shadow-root menu lane

- **The atlas relay triage** (`wf_5506397d-2dd`, two rounds):
  - G-2 is MB-08's (rc.5).
  - Question 7 is answered in full.
  - Every never-sent row is booked: rows 250 to 254 (11.2.1), T-51, F-38, and changed rows across 11.3.0 to 12.0.0, with twelve closed with reasons.
  - G-1 does not hold after round 2: keying the room on `data-run-fits` brought a 4 px step and a ResizeObserver loop at the fit edge, and the run abutting Enlarge at the cockpit gap.
- **Ruling (00:54):** G-1 has been in glass since 10.1.5, so it moves to 11.2.1 with the critic's one-rule shape, `max(gap, reserve + 2px)`. That costs atlas's figure dock 2 px at rest (150 px); the owner's call, 150 by default. RELEASE-TRAIN.md section 10 points at `RELEASE-TRAIN-ATLAS-1204.md`.
- **The reply to atlas** was corrected (G-1 in 11.2.1, rc.4 published, the PlateDock fit note) and sent.
- **The shadow-root menu lane launched** in the relay's seat: `wf_5f1f0d5c-5c1`, task `wh8invp5d`.
- **Not deleted:** the permission check refused the relay's trees (about 490 MB, `design/atlas-relay-1204/trees/`); they go to the owner's housekeeping question.
- **Atlas (00:56):**
  - It filed the reply and holds 150 px as G-1's default.
  - PlateDock's fit() reading `columnGap` off a `display: contents` element is booked in its own lane.
  - holdEnterOnSeat goes after its hover census on rc.4.
  - It deletes three carries: the print transition, the `:empty` copies and SvfTable's sticky.
  - It reads PagerDots at 320 on rc.4 and films G-2's drag close on rc.5.
  - R-340's study is `~/.dev-logs/design-study/PRECEPTS.md`, filed in INBOUND for the next booking pass.
- **GR-1 (01:43):** atlas's rc.4 adoption reads the -sm rung at 12.2 px in a narrow mouse window. Ruled: the caption floors at 14 px below 768 px for every pointer (the owner's 14 px rule). Added as a second row to the queued `bl-1205-run-mark.js` (not yet launched, so its text could change). Atlas and Gregg's asks close with it. Atlas keeps its two md carries until then and lands the rest of rc.4.

## 2026-12-05 01:45 to 01:58: the capsule is clean; rc.5's first six rows land

- **Capsule round 4** (`wf_32978566-f5c`) is clean. M-26 is `744e3df2` over `7985347cf` with GM-12 `d9774934` under it.
  - The static veil is cured: by day the capsule's plate takes at most 0.207 of the change in any frame.
  - The tracker's step 3 is corrected, and the README notes are taken.
  - The unauthored dock is identical to the head on every frame.
- **rc.5's first landing** (`~/.dev-logs/glass-1120/rc5-land-1.sh`, pushed), in atlas-minor LANDING's order:
  - MB-08 `6c1f96f17`, GM-12 `a763218bb`, M-26 `a3201a55f`, M-5 `a3ef59df9`, M-4 `4db900890`, M-11-dialog `76414be25`.
  - On an archive of the head: both type-checks are clean. The dock, sheet, dialog, composable and public-surface tests pass 1018; the 7 public-surface built-dist checks need dist/, and with a build they pass 100 of 100.
  - The ratchet rebind is left to the rc.5 release seat.
- **The dwell fold** (`wf_193a8e0c-75e`, two rounds) holds after fixes on two items:
  - B3: a hover-opened dock never folds once a mouse closes one of its own overlays with the pointer off the dock, on the base too, against the row's README;
  - B4: the atlas rail note.
- **Ruling (01:58):** the 6 s ceiling stays (O-306). Round 3 takes B3's one-line cure and B4. Pointer time on a portal counted as dwell is a residual for 11.3.0. Launched as `bl-1120-dock-linger-r3.js` (`wf_63ff4f46-662`), re-cut on the landed head.
- **The run-mark lane** (R68-1 and GR-1) launched in the capsule's seat: `wf_30013262-c34`.
- **Glass seats:** the touch-press critic 2, the shadow-root menu build, the run-mark lane and the dwell fold round 3.
- **The touch-press row** (`wf_904b85f5-59d`, two rounds) holds after fixes.
  - Cure: choice (a), read at the press's own pointerup, plus the critic's variant that a pointerup off the dock retires the keepalive. `cec95c8e5` (11.1.2's touch clear layer) is what exposed it. The patch `bb4a4d2b` is the same bytes for 11.2.0 and 11.1.2.
  - The two blocking items are prose and record: the CHANGELOG clause "or is never sent" (read only in Playwright WebKit), and LANDING's base. The rc.5 release seat writes the CHANGELOG line with those corrections, three older mouse cases, and "a scroll that folds it".
- **Landed** as `90cb12268` on release/11.2.0 (`rc5-land-2.sh`) and pushed. Its src type-check is clean and the dock suite passes 363. CI on the six rows (`76414be25`) is green (47491559301).
- **value.js told:** it re-reads #39 against rc.5, and an 11.1.5 is cut if fourier must stay on 11.1.x. The keepalive's paint-order defect (a quick press that folds the dock never clicks the kept control, on the base too) goes to 11.2.1's dock rows.
- **B21 launched (02:06)** in the spare seat the touch-press row freed: `BM/driver/bm-13-field.js`. BM-13 moves FourierField onto @mkbabb/fourier 0.2.0 (on npm as latest) for 11.4.0, cut on release/11.2.0 because master's source trails the release line until 11.2.0 merges. Glass seats: the shadow-root menu row, the run-mark lane, dwell-fold round 3 and B21.
- **The shadow-root menu row** (`wf_5f1f0d5c-5c1`, two rounds) holds with nothing blocking.
  - Cure: `keepTriggerPress` reads the press's composed path in the leaving popper's `outside()` (DropdownMenu, Popover) and in Dialog's and Sheet's `@interact-outside`. A non-modal Dialog or Sheet tapped in Chromium was also reopening, and is cured.
  - Its witness has 36 cases in Chromium and WebKit.
  - Landed as `544f552aa` (`rc5-land-3.sh`) and pushed. The src type-check is clean, and the overlay, dialog, sheet and dock suites pass 641. CI on `90cb12268` is green.
  - Home Assistant was told, and its ownPress and tripwires go when it adopts 11.2.0. HA-DDM-2 (focus to body after an item closes a menu in a shadow root) is booked for 11.2.1.
- **rc.5 so far:** eight rows on release/11.2.0. The run-mark lane (R68-1, GR-1) and dwell-fold round 3 are still in review.
- **B24 launched (03:47)** in the shadow-root row's seat: `bl-1200-census.js`, the read-only census of 12.0.0's removals with their MIGRATION rows, in `BM/build/census-12/`. Glass seats: the run-mark lane, dwell-fold round 3, B21 and B24.

## 2026-12-05 03:55 to 04:02: the dwell fold's last round

- **Dwell-fold round 3** (`wf_63ff4f46-662`) holds after fixes. B3 is cured: the focus an overlay hands back after a mouse closes it no longer cancels the wait, and panellong and menupick fold at about 0.41 s. The critic read two new regressions against the base, each with a cure it witnessed:
  - B5: a glass Select hands back ringed (`:focus-visible`) focus after a mouse pick, which focusRests reads as the keyboard's, so the dock never folds (the base folds at 6 s). The cure (k3k) reads keyboard focus from the last input.
  - B6: at glass's default 4 px offset, a pointer leaving the dock for its own open no-hold menu folds the dock under it before the pick. The cure (k3p): an open portal of the dock's own re-arms the wait.
- **Ruling (04:02):** round 4 is the last. It takes both cures as they read, with one critic and no new scope. If it does not hold, the dwell fold moves to rc.6 or 11.2.1, and rc.5 ships without it (atlas's 6 s hold stays until then). Launched as `bl-1120-dock-linger-r4.js`, `wf_890d3ea7-727`.

## 2026-12-05 04:33 to 04:38: R68-1 and GR-1 land; rc.5 waits on the dwell fold

- **The run-mark lane** (`wf_30013262-c34`, two rounds) holds after fixes.
  - R68-1: the mark reads only the run's seats. The pager-only guard rc.4 added goes, and the claim is limited to a composite that is not a declared seat.
  - GR-1: the caption floor sits under `@media (pointer: coarse), (width < 768px)`.
  - Its one blocking item is the records' advice to declare a link's wrapper, which would make the wrapper a roving tab stop. The orchestrator corrected SITES, LANDING and ROOT to "declare the link itself".
- **Landed** `bd36094db` (R68-1) and `3c9481d29` (GR-1) by `rc5-land-4.sh`, and pushed. The src type-check is clean. The dock and styles suites pass 855; the 2 failures are the archive's own (no dist/; a file under docs/) and fail on `544f552aa` too.
- **Atlas told:** its two md carries go at rc.5, and its floors stay for the 768 to 1258 px mouse band.
- **rc.5 now carries ten rows.** The dwell fold's round 4 (its last) decides whether it joins. Then the rc.5 release seat: the CHANGELOG with every row's corrected line (the touch-press clause, the run mark's link advice), the ratchet rebind, the release steps and the tag.
