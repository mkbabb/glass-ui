# Totality reader: the release train

Reader seat `train`, `claude-opus-5-5` (asserted from its own system identity), 2026-12-04 13:14 EST by this Mac's clock. Read-only. The ledger is `readers/train.json`: 442 items, 157 done, 9 obsolete, 7 live, 171 needs-run, 66 routed, 19 owner-decision, 13 dropped.

Every row of `RELEASE-TRAIN.md` has an item: rows 1 to 224, M-1 to M-26, T-1 to T-19, F-1 to F-18, Z-1 to Z-17 and Q-1 to Q-26. Rows 64, 146, 210, 218, M-11 and M-12 are split where their halves went different ways. The ledger also holds lane briefs B1 to B26, the section-8 rulings that still owe work, the lines the lanes routed onward, thirteen runs whose census state is stale, and the versions.

## What I read

- In full:
  - `RELEASE-TRAIN.md`: 1,258 lines, every section and row, and section 8's rulings through 11:57 today.
  - `RELEASE-TRAIN-CHECK.md` (rounds 1 and 2) and `driver/README.md`.
  - `release/rc4/RECORD.md` and `release/rc4/ATLAS-STOPGAPS.md`.
- Git, read-only:
  - `git -C ~/Programming/.glass-release-1120 log` for release/11.2.0 since `697e7b750`, and release/11.1.2 since v11.1.1.
  - `census-git.txt` (worktrees, branch counts, tags, dist-tags) and `census-runs.json` (every run since 11-28).
  - The precepts repo's `main`.
- Resume notes: `LIVE-2026-11-29.md`, `PAUSE-2026-12-01.md`, `PAUSE-2026-12-02-reboot.md`, and `PAUSE-2026-12-03-zone.md` through 12:49.
- Lane records:
  - The LANDING files of ports-1112 (with round 1's ROOT at `60cec5651`), surfaces-1112 (with its r1 and r2a LANDING and ROOT), slider-1112, blob-1112, atlas-minor, m1-ports, m1-asks, sheet-rows, dock-rail and capsule-slot.
  - Slider-press's SITES head, the close sections of dock-frames' ROOT, and parts of phone-scroll's ROOT and VERIFY.
- `readers/bm.md`, for BM's waves and the wedding desk's runs.

## What I did not read

- Each lane's `ROOT.md` and `critique.md` in full. I read the LANDING files and the cited sections only.
- The run journals, apart from the tails of the live runs.
- Phone-scroll's `VERIFY.md` in full, and the full ROOT of dock-rail, capsule-slot and sheet-rows.
- `CLASSIFY`, `INBOUND` (one search only), and the BM tranche's own files (`bm.md` covers them).
- The resume notes QUEUE, SCI-FIRST, STOP-battery, HALT and AFTER-REBOOT.
- bl/dock/wi8's own records, beyond its commit log and its counts.

## The versions

- **11.1.x.**
  - 11.1.2, 11.1.3 and 11.1.4 are published; latest is 11.1.4 (run 47089767485).
  - release/11.1.2 is 25 commits ahead of master and its worktree is still in place. Its merge to master is owed (section 6, steps 9 and 10).
  - Ports, slider and Blob each left an 11.1.x cut ready. No 11.1.5 is booked; that is the orchestrator's call.
- **11.2.0, atlas's minor.**
  - rc.1 to rc.3 are on npm; `next` is rc.3.
  - rc.4 is cut (`0c8e590a6`, `b172fbfed`, CI 47365761396 green) and held untagged on the slider's press cell. The slider-press run `wf_9a8fcf33-968` carries that row, ruled at 11:57.
  - rc.5 carries MB-08 (`wf_52bc6987-897`), GM-12 (`wf_6c03b5bb-14e`) and the capsule slot (`wf_975d0deb-ffc`).
  - The final release waits on:
    - M-4 and M-5, which have had no run since atlas-minor round 8, and M-11-dialog, which follows M-4;
    - D7's P5 precepts commit;
    - the close lane B18, which is not written;
    - master merged in after 11.1.x.
- **11.2.1, the remainder.**
  - B5's driver is written but has never run. It waits for GM-12 and the capsule.
  - B6, B9, B10, B11 and B12 are not written.
  - The surfaces lane did not reach 15 of its rows.
  - The lanes routed ten more lines here.
- **11.3.0, the dock-redesign minor, on bl/dock/wi8.**
  - The branch is 216 commits ahead of master; 110 of them touch src. Since merge base `aeb6f3ee7` (11-19) it changes +3,049 −4,684 lines in src and tests.
  - The ninth pass is at `254b3f501` (11-24); the records were banked at `eeda4cc64` (12-01).
  - It waits on:
    - the tenth pass, B19 (`dock-pass-10.js` is not written);
    - M0's merge of every dock change since 11-19: dock-frames, 11.1.3, 11.1.4, M-9, M-10, M-13, ports' dock rows, GM-4b, GM-5, GM-8, GM-12 and the capsule;
    - the owner's Q-12 and Q-20 (keeping the 17 names restores 453 lines);
    - B20 (BM-1, BM-2);
    - 11.1.x and 11.2.0 merged to master.
- **11.4.0, BM's parts minor.** B21, B22 and B23 are not written, and no wave has a lane.
- **12.0.0.** B24's census could run now, but it is not written.
- **13.0.0.** The blob run, after 12.0.0.
- **The owner's week goal** (every version by 12-05) cannot be met for 11.3.0, 11.4.0 or 12.0.0 (L8). The resume notes hold no message to the owner with L8's dates.

## Open items, by state

**live (7).**
- MB-08 (rows 75 and 215), in `wf_52bc6987-897`. It succeeds sheet-rows round 7, `wf_1fdf93a4-e78`, whose round 7 held.
- GM-12, in `wf_6c03b5bb-14e`.
- M-26, the capsule slot, in `wf_975d0deb-ffc`.
- The slider's press sign, in `wf_9a8fcf33-968`.
- rc.4's tag.
- rc.5.

**needs-run (171).**
- **11.2.0:**
  - M-4, M-5, M-11-dialog, Q-9 and Q-10, which need one atlas-minor round 9 (lane B13);
  - D7 and Q-4 (the P5 commit);
  - B18 and the 11.2.0 version item;
  - the slider's two `DESIGN.md` lines.
- **11.2.1, by lane:**
  - Dock lane B5 (`bl-1112-dock.js`): rows 2, 35, 87 to 100, 168, 177, 183, 193 to 195, 198, 201, 211, 214 and 217. With them go row 57, row 128, dock-safari's dock list, a resting finger on a dock and the long pager.
  - Menus, B6: rows 102 to 106, 108 to 116, 118 to 120, 175, 184, 186, 190, 192 and 206, with 129 and 64 (b).
  - Rings, B9: rows 137 to 145 and 147, with row 146's two rings, row 59's unselected chip and 64 (d).
  - Controls, B10: rows 153 to 159, 161, 173, 174, 196 and 197.
  - Reduced motion, B11: rows 162, 163 and 171, with L5 and the reduced fades.
  - Demo, B12: rows 165 and 166.
- **11.2.1, surfaces rows the lane did not reach:**
  - Rows 66, 69, 72, 73, 74, 77, 78 to 84, 160, 170, 181, 182, 185, 187 and 189, with R-01 and O-341's padding.
  - Rows 169 and 180 need the GPU lane.
  - Row 218 (a), row 64 (c) and LF-9 need the orchestrator's ruling.
- **11.2.1, other lines:**
  - D15 (`detents.patch`), G-1's two contexts, CLASSIFY row 39's foot-dock read, and LF-13 with repin-ink's menu ink.
  - The lanes' new rows: focus returning from a non-modal overlay, a server render that throws, the wheel listener on modal sheets, an armed press and a context menu, and hover after a tap on a hybrid screen.
- **master:** merge release/11.1.2 and remove its worktree; take the private log paths out of `docs/release-11.1.1`.
- **11.1.5:** the orchestrator's call on the ready cuts.
- **11.3.0:** T-1 to T-4, B19, B20, the version item and L8.
- **11.4.0:** F-1 to F-4, F-6 to F-9, B21 to B23 and the version item.
- **12.0.0:** Z-2, B24 and the version item.
- **The owner's week goal.**

**routed (66).**
- To 11.3.0: rows 107, 191 and 199; T-5 to T-15 and T-17 to T-19; C-28, LF-7 and O-341's rim.
- To 11.4.0: rows 70, 122, 188 and 205; F-5 and F-10 to F-18.
- To 12.0.0: Z-1 and Z-3 to Z-17.
- To the next minor after 11.2.0: rows 131, 133 and 134; M-16 to M-21 and M-23; B16 and B17.
- Elsewhere: Q-7 to B11, Q-22 with the candidates, the notes to the sites in 11.2.0's notes, and 13.0.0.

**owner-decision (19).**
- Q-5, Q-11, Q-12 to Q-21 and Q-23 to Q-26.
- LF-15 (O-390 (e), the light Dialog's dark pool).
- LF-2 (a Chip past 32 px is not a capsule).
- S7, read on a device.

**dropped (13).** None of these has an owner, a booking or a run:
- Rows 117, 164, 213 and 216, and row 210's forced-colours half.
- M-12's held height, and R-02 and R-03.
- O-341's lattice (routed to specular after specular closed).
- Sheet-animate's 150 ms comment and row 68's edge flip.
- DataTable's fold remount and the empty cards' caption.
- Dock-frames' residuals: Aurora's reduced-motion entrance, and data-summary stamped at mount.
- useDragVelocity's stale header comment.

**Runs.** Thirteen runs that `census-runs.json` lists as open or failed have closed or been succeeded. They are in the ledger as done, each with the run or commit that closed it. Among them is `wf_1fdf93a4-e78` (sheet-rows round 7), which held and handed MB-08 to `wf_52bc6987-897`.

## The wedding desk's incomplete runs (session 1f18eb99; the desk's, not glass work)

- `wf_e8d5d4d6-02f` rsvp-form, open at site-build (11-29)
- `wf_9bbcd751-b6e` photographers, open (11-30)
- `wf_b529ab65-4df` style to packages, open at verify:1-3 (11-30)
- `wf_01a917b0-762` messages-emails, open at critique-v3 (11-30)
- `wf_9e94f59f-2d9` orchid-harvest, open at design-pass-3 (11-30)
- `wf_1ee6b44c-976` critique-v5, open at build-v5 and review-v5 (11-30)
- `wf_271b1d2d-979` process-her, open at review-1 (11-30)
- `wf_8f5e600a-4e4` proto-deck, open at revise-v6 (12-01)
- `wf_12462ad7-e9c` survey, open at caches, repos and misc (12-01)
- `wf_74a26f46-669` restyle-deploy, open at review-live (12-01)
- `wf_771a0591-7db` build-cut1-a, open at review-cut1 (12-01)
- `wf_8ed8dcea-b95` build-shell-venues, open at review-live (12-01)
- `wf_4c9563ea-231` plan-v6-1, open at build-foundation (12-01)
- `wf_28b0efa6-bfc` deck-dock-shading, open at both steps (12-01)
- `wf_47a5e835-617` reply-desk, open at check-desk (12-01)
- `wf_3edcf5c2-f59` venues-cards-dock, open at check-tracker (12-01)
- `wf_d5badc19-405` design-fable, open at build-content and build-deck-dock-shading (12-01)
- `wf_f26898ee-27e` build-c-resume, failed (12-02)
- `wf_11683158-190` tracker 0032, failed at ship, open at design and build (12-02)
- `wf_4403891b-d9e` desk-7, failed at rest, nudges and check (12-02)
- `wf_305246bb-0d1` dig-0032, failed at five steps, open at design-0032-fable (12-02)
- `wf_7aa47078-f49` edit-rsvp-desc, open (12-02; restored by `wf_fd1b9132-834`)
- `wf_cea25ecd-dda` desk-8, failed (12-02)
- `wf_7df43adf-021` design-1703, open at build, data and design (12-03)
- `wf_0ed72a8c-b87` design-1656, open at build-1656-d-motion and -e-look (12-03)
- `wf_9255e956-37c` design-1929, open at build, checks and ship (12-03)
- `wf_9d17bbbc-a2a` fix-menu-exit, open (12-03)
- `wf_ebb30230-9e5` design-2343, failed at check-2343-1, open at build-2343 (12-04)
- `wf_581c47a6-2d2` design-1202, live (12-04 12:14)
