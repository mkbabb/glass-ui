# Paused for a reboot, 2026-12-02 18:45

The owner, relayed by sci-report-93 at 18:36: "Pause all runs--we're going to reboot. Communicate to all sessions." The cause is the kernel zone (14.09M raw at 18:27, rising about 1.1M an hour against the guard's 16M refusal). Resume on the owner's word after the reboot (through glass-ui-47 or directly).

## What is saved

- Published: 11.1.3 (`latest`, 330a187a5) and 11.2.0-rc.2 (`next`, 2ffa97b9e). Both release worktrees are clean at those heads and pushed.
- Ready to land, not on any branch:
  - `design/slider-tint/G-RC1-7.patch` (3252ce2a): atlas's slider tint tween for rc.3, witnessed RED on rc.2's source and GREEN on the cure in Chromium, and read in WebKit (`design/slider-tint/ROOT.md`).
  - `design/dock-hover/press-idle.patch` (5d5173cf): under `expand-on="press"` a dock mounted open no longer folds after the idle window (2 of 4 cases RED on 11.1.3, all GREEN on the fix, the dock suites 270 pass). For 11.1.4, after the hover cure.
- Records are committed on master; `refs/snapshots/records` is current.

## The stopped runs

Resume each with `Workflow({scriptPath, resumeFromRunId, args})`, passing the args below verbatim so the finished seats replay from cache. Only the stopped seat runs again, reading the partial files in its folder.

| run | scriptPath (under `docs/tranches/BL/driver/`) | stopped in | for |
| --- | --- | --- | --- |
| wf_9d5b5df7-c33 | `bl-m1-ports.js` | m1-ports-critic-2 | rc.3 (atlas's build waits on M-8 to M-11) |
| wf_e10ef50b-51e | `bl-1114-dock-hover.js` | dock-hover-critic-2 | 11.1.4 (the owner's dock hover ask) |
| wf_552a71db-ae8 | `bl-repin-leave-r5.js` | repin-leave-critic-6 | the next patch and 11.2.0 (atlas's row 10) |

Args:
- wf_9d5b5df7-c33: `{"resume": {"m1-ports-critic-2": "<the 18:00 note>"}}`. The note's text is in this session's transcript and below.
- wf_e10ef50b-51e: `{"resume": {}}`.
- wf_552a71db-ae8: `{"resume": {"repin-leave-critic-6": "<the 18:00 note>"}, "records": "the records folder named in PAUSE-2026-12-01.md's table"}`.

The m1-ports critic's 18:00 note: "RESUMED 2026-12-02 after the owner's pause (Dec 1 13:40 to Dec 2 17:51). Published since: 11.1.2 (0a1b23b31), 11.2.0-rc.1 (4202b5b64: atlas-minor's M-6, M-3, M-1 and M-2, and m1-asks' M-14), 11.1.3 (330a187a5: the dock's resize gate and the reduced-motion folded face) and 11.2.0-rc.2 (2ffa97b9e: rc.1 with 11.1.3 merged). release/11.2.0 stands at 2ffa97b9e, and on it M-8, M-9.over-dock-frames, M-10.over-dock-frames, M-11, M-12 and M-25 each pass git apply --check (2026-12-02 18:00). Read the round against that head. These rows are wanted in 11.2.0-rc.3 now: atlas cannot build its sci site on 11.x without M-8 to M-11 (its relay, read-only: /Users/mkbabb/Programming/sci-report/atlas/docs/tranches/U/design/o45-1201/GLASS-RELAY.md, group 1; and the two atlas sections at the end of audit/INBOUND.md). Two pending dock patches change useDockState.ts: design/dock-hover/cure.patch (for 11.1.4, in its second critic) and design/dock-hover/press-idle.patch; the hover lane read that M-10.over-dock-frames fails over its cure on one hunk (design/dock-hover/ROOT.md). Say what rc.3's landing order needs."

The repin-leave critic's 18:00 note: "RESUMED 2026-12-02 after the owner's pause (Dec 1 13:40 to Dec 2 17:51). 11.1.2 shipped without this lane (0a1b23b31); since then 11.1.3 (330a187a5) landed on release/11.1.2, and 11.2.0-rc.1 and rc.2 (2ffa97b9e) on release/11.2.0. The freeze this lane was required for has passed: the fix now lands in the next patch release (11.1.4 or 11.1.5) and in 11.2.0. Read whether the release variant applies over release/11.1.2 at 330a187a5 and over release/11.2.0 at 2ffa97b9e, and name any shared hunk with design/dock-hover/cure.patch (11.1.4, in critique). atlas waits on this fix: its row 10, the leave-finished lag, keeps a 400 ms cap until it is filmed on a glass that carries it (audit/INBOUND.md, G-RC1-9 and the O45-W0 relay's leave-fix row)."

At the stop, the leave-fix critic had a detached WebKit cell running (`critic6/wk6.sh`, a vite preview on port 7197 and a probe); it was stopped by PID. Its seat reads its partial files on resume.

## Queued, not started (held for the zone at 18:27)

In order, as seats allow (glass-ui-47 freed three at 18:27): dock-rail (wf_60816c68-a4e, `bl-1120-dock-rail.js`, `{"resume": {}}`, build 2), phone-register (wf_be1eb365-562, `bl-1120-phone-register.js`, `{"resume": {}}`, build 1; it now carries the owner's ruling that the 14 px small step stands), ports-r2 (wf_f8a38f68-9d6, `bl-1112-ports-r2.js`, `{"resume": {}}`, build 2), then LIVE's queue (B25, B4, B5, B7).

## After the reboot, in order

1. Check the zone, the disk flag and both release worktrees' `git status`.
2. Resume the three stopped runs above, then the queue as seats allow.
3. When m1-ports closes: land its rows and G-RC1-7.patch on release/11.2.0, run the tag steps, cut 11.2.0-rc.3, and send its tag and integrity to atlas (sci-report-93) and glass-ui-47.
4. When the hover lane closes: land its cure and press-idle.patch on release/11.1.2, cut 11.1.4, merge into release/11.2.0, and send the version and NOTE-wedding.md to glass-ui-47.

## Crons and loops

None.

## Resumed 2026-12-02 19:27

The owner, in this session after the reboot: "Continue. Redeploy all workflows." Checks: up 42 minutes, zone 1,753 raw elements, no DISK-LOW or ZONE-ARMED flag, 232 GB free, both release worktrees clean at 330a187a5 and 2ffa97b9e. Sessions took new names at the reboot: this one is glass-ui-ea; atlas is sci-report-a0 (four runs resumed); the wedding desk is to be confirmed (glass-ui-54 asked).

- 19:27: wf_9d5b5df7-c33 (m1-ports), wf_e10ef50b-51e (dock-hover) and wf_552a71db-ae8 (repin-leave) resumed with the args above; each replayed its finished seats from the journal and started only its stopped critic.
- About 19:28: the owner's order is to redeploy all workflows, and each held driver runs one seat at a time, so the three held lanes resumed too: dock-rail (wf_60816c68-a4e at dock-rail-build-2), phone-register (wf_be1eb365-562 at phone-register-build-1) and ports-r2 (wf_f8a38f68-9d6 at ports-build-2), each with a note naming the current heads. Glass's peak is six seats, the ceiling. LIVE's queue (B25, B4, B5, B7) waits for the first of the six to close.
- 19:29: stopped again (tasks wtfjyqoqr, w0gr59cw3, wmoq3y24c), a few minutes into their first seats. The wedding desk (glass-ui-54, formerly glass-ui-47) holds four to five seats of its own, and the ceiling spans both sessions: 3 + 4 or 5 is already over. The three resume by id, with the same args as at 19:28, each time the wedding desk reports a seat free: dock-rail first, then phone-register, then ports-r2.
- 20:42: repin-leave (wf_552a71db-ae8) closed its two rounds. Round 6 cured the sub-menu focus return; its critic holds it after fixes with three blocking items against today's heads: the Dialog and the Sheet drop data-leave-key (atlas's whenSurfacesLeft and keyframes' surfacesLeft see nothing, 0/16 per engine), only the merged form applies to 330a187a5 and 2ffa97b9e, and SITES is on v11.1.1's figures. Record committed (5055b0124). Round 7 took the freed seat: wf_2d30f4b0-992 (`bl-repin-leave-r7.js`, task wek0p7b4f, args `{"resume": {}, "records": "/Users/mkbabb/.dev-logs/owner-1112/O62"}`), rounds 7 and 8, landing as one landing.patch for the next 11.1.x and 11.2.0. Glass holds three seats and the wedding desk three; dock-rail, phone-register and ports-r2 wait for the wedding desk's count to drop to two.
- 20:44: m1-ports critic 2 held after fixes (R2-B1 M-11's SITES on the 126 ms exit, R2-B2 M-12's palette past the foot under about 405 px, R2-B3 M-25's tip side on a vertical rail); build 3 cured all three and marked every row ready except M-11-dialog (waits for atlas-minor's M-4); critic 3 is the last round. Landing order it gives for rc.3, on 2ffa97b9e: M-8, M-9.over-dock-frames, M-10.over-dock-frames, M-11, M-12, M-25 in any order, then M-13.over-M-10, G-RC1-7, press-idle and dock-rail's cure before or after. The 11.1.4 hover cure does not apply over rc.3 (useDockState.ts: 1 three-way conflict against M-10, 5 with M-13), so rc.3's rows land first and 11.1.4's forward merge into release/11.2.0 needs a resolution: M-10's wait inside startHoverIntent, M-13's gate before followHover with the point taken from pointerenter, then both lanes' dock suites read on that tree. For atlas with rc.3: the figure's close rides the 126 ms family exit (row 74), so P2A-04's floors (150 ms, 10 sizes) need to drop to about 100 ms and 6 sizes.
- 21:17: m1-ports (wf_9d5b5df7-c33) closed clean at round 3; record ab666619b. Its seat went to dock-rail (wf_60816c68-a4e, task w32pdjmqx, at dock-rail-build-2 with a note naming rc.3). rc.3 landed on release/11.2.0 over 2ffa97b9e: M-8 733e52296, M-9.over-dock-frames 8f74af564, M-10.over-dock-frames c8740ebb0, M-11 0b0db9b70, M-12 fbb8282c8, M-25 e25bcad7d, M-13.over-M-10 300a377b1, G-RC1-7 0ccdc117a, version and CHANGELOG e595e20db. Tag steps in progress, logs in ~/.dev-logs/glass-1120/rel3/. Not in rc.3: M-11-dialog (waits for atlas-minor's M-4), press-idle (rides 11.1.4 and its forward merge). The leave lane's round 7 reads 2ffa97b9e; M-12 also changes DialogContent.vue, so its landing form is read again over rc.3 when it lands.
- 21:20: dock-hover (wf_e10ef50b-51e) closed its two rounds; record 2662dc1a6. The cure holds and ships unchanged; the three blocking items are the note's and ROOT's (the tracker no longer folds any dock; the invitation's refine dock was rebuilt to the owner's 16:56 points; press-idle's routing). 11.1.4 is cut on release/11.1.2 from cure.patch (5545b990) alone: da59e2d5d, version f47c6a164; tag steps after rc.3's. press-idle goes to 11.2.0, pending the wedding desk's answer on the invitation's fold after release() (asked 21:30). Round 3 (wf_f0e60be0-65d, `bl-1114-dock-hover-r3.js`, task w2hpzlp7c, `{"resume": {}}`) takes the seat: the record against both sites as they stand, and the resolution for merging 11.1.4 into 11.2.0 over rc.3's M-10 and M-13 (merge/resolve.sh, MERGE.md). Glass holds three seats: dock-rail, repin-leave r7, dock-hover r3.
- 21:24: the wedding desk answered for the owner's 16:57 note ("collapsible after first interaction"): fold-on-idle. The invitation's cards dock relies on the idle window a mount-open or release() arms under expandOn="press". press-idle.patch is retired; the README's press line is corrected in 11.2.0's merge instead. Hover round 3 restarted with that ruling: wf_f0e60be0-65d (task w0ed1ur3g), args `{"resume": {"dock-hover-build-3": "<the 21:24 ruling>"}}`.
- 21:37: rc.3 step 1 on e595e20db: unit suite 298 files, 2,696 passed, 5 expected fail; package check CLEAN after the ratchet rebind 3,113,093 -> 3,131,947 (d515ec44b). Its browser units, pixel floors and 16 exits parts are running (task bunbv4g1l, logs ~/.dev-logs/glass-1120/rel3/). 11.1.4 step 1 on f47c6a164: unit suite 292 files, 2,624 passed; package check CLEAN after the rebind 3,091,673 -> 3,092,856 (dc0b47007). Its browser chain starts when rc.3's ends (one exits chain at a time; its flakes come under load). Logs ~/.dev-logs/glass-1112/rel1114/.
- 2026-12-03 00:10: dock-rail (wf_60816c68-a4e) closed its two rounds; round 2 does not hold (B1 GM-5's size rule latches; B2 seats and border rim cut under reduced motion; B3 the reduced rule overrides site transitions). GM-4b holds. Round 3 driver written (`bl-1120-dock-rail-r3.js`, rounds 3 and 4, `{"resume": {}}`), ruling the plate's ink (alpha never below rest through the cross-fade) and GM-8 (the press keeps its squish, the list on the rest box); it takes the next free seat. The freed seat went to phone-register (wf_be1eb365-562, task wfr09ch2s, at phone-register-build-1, base rc.3's head). Then ports-r2, then B4 (row 85 first, with Home Assistant's witness).
- rc.3's exits chain: chromium-phone part 1 and webkit-phone part 3 each failed one CommandDialog cell on "Search commands" never showing after "In a dialog" (60 s); the other parts pass so far. Both are re-run alone when the chain ends.
