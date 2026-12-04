# The resume reader, 2026-12-04 13:09

Seat: claude-opus-5-5. Read-only. The ledger is `resume.json` beside this file: 125 items (65 done, 12 obsolete, 6 live, 8 needs-run, 3 dropped, 2 owner-decision, 29 routed to the wedding desk).

## What was read

- Every resume pointer in `driver/resume/`: AFTER-REBOOT-2026-11-13, HALT-2026-11-17, PAUSE-2026-11-18, STOP-2026-11-19-battery, QUEUE-2026-11-24, SCI-FIRST-2026-11-24, QUEUE-2026-11-28, LIVE-2026-11-29, PAUSE-2026-11-29, PAUSE-2026-12-01, PAUSE-2026-12-02-reboot, PAUSE-2026-12-03-zone (.md and .runs.json), bl-design-marks-paused.md, and every args file (`*.json`: D2 pass 14, D5 pass 15, dock cluster p2, demo P17 close, dock passes 8 and 9, 10.1.5c, 10.1.6, 11.0.1 carry, 11.0.2 three, 11.1.0 five, 11.1.1, surfaces build 2).
- `totality/census-runs.json`: the 135 glass runs (session f7246310) whose last event is on or after 11-04 (91 complete, 44 not), and the wedding desk's 62 (29 not complete).
- Journals of the runs no pointer placed: `wf_24206b87-2c0` (D2 pass 14), `wf_80e47cf4-929` (Home Assistant round-13 triage), `wf_40272b90-033` (demo P14), `wf_4ede5549-281` and `wf_83b55598-945` (dock2), `wf_5ca005c1-e07` (dock-safari).
- `FORMATION-PROGRESS.md` (lines 790 to 922, for D2, D5, marks and the 11.0 to 11.1 releases), `driver/RELEASE-TRAIN.md` sections 1.2 to 1.7 and 5, `driver/release/rc4/RECORD.md` and `ATLAS-STOPGAPS.md`, the atlas-minor, m1-ports, surfaces-1112 and repin-leave LANDING or ROOT lines on M-4, M-5, M-11-dialog and 64c, and the sibling readers `bm.json` and `bj.json` (for BM parts 2 and 3).
- git, read only: tag commits v10.1.5 to v11.2.0-rc.3; release/11.2.0's history of `DialogContent.vue` and `useSpringMount.ts`; its dock `will-change` rules; master's docs for the private review folder's paths (41 files); every cited hash resolves.

## What was not read

- The owner's open questions listed in AFTER-REBOOT-2026-11-13 (press shrink, theme flip, Switch drag and the rest) and the notices owed to dns-analysis and slides (QUEUE-2026-11-28): the owner's-asks reader's.
- The runs' full journals where a pointer or a later run placed them; the BL lanes' own critiques beyond the lines cited.
- `wf_0d2e9370-925` (atlas's production deploy, named in PAUSE-2026-12-03-zone.md:265): atlas's run, not in the census.
- Nothing under the owner's private review folders.

## Open items, by state

### live (6)

- Capsule slot M-26, `wf_975d0deb-ffc` (`bl-1120-capsule-slot.js`), resumed 12:21.
- dock-rail rounds 13 and 14 (GM-12), `wf_6c03b5bb-14e`.
- Slider press sign, `wf_9a8fcf33-968`; rc.4's tag waits on it.
- sheet-rows round 9 (MB-08's S1), `wf_52bc6987-897` (launched after the census; round 7, `wf_1fdf93a4-e78`, closed 12:45).
- The totality audit, `wf_1a745893-1d8`.
- 11.2.0-rc.4: cut at b172fbfed, held before the tag (RECORD.md step 4); the atlas stopgap list goes out on publish.

### needs-run (8)

- **B5, the dock lane** (`bl-1112-dock.js`): queued in every pointer since LIVE-2026-11-29:18, never launched. Waits for dock-rail and the capsule slot (same files). Its Nov 29 brief needs a note naming the current head.
- **atlas minor's motion chain: M-5, M-4 (with the round-8 c8-fix) and M-11-dialog.** LIVE-2026-11-29:65 held them for the phone and repin-leave landings, both met. Neither row is on release/11.2.0, no run carries them, and the rc.5 list (PAUSE-2026-12-03-zone:249) names only MB-08, GM-12 and the capsule slot. They need one re-cut and land seat.
- **The 11.2.1 lanes B6 (menus), B9 (rings, with ports' row 146 contrast), B10 (controls), B11 (reduced), B12 (demo):** queued at LIVE-2026-11-29:18; no driver files exist.
- **B19, dock pass 10 and rulings 10** (train T-1, T-2): no driver exists.

### dropped (3)

- **The dock hotfix's 11.2.0 list** (LIVE-2026-11-29:85, items a to e: the blur while the dock moves, the current seat into view, the glyph crossing a label, the reduced shell's one-frame size step, the 0.61 px step). It was booked "with the dock lanes when they resume". No driver or train row carries it, and the morph's `will-change: transform` rules behind (a) still stand on release/11.2.0. Next: fold it into B5's note.
- **Surfaces 64c with LF-9** (PAUSE-2026-12-03-zone:240). B4 closed without reading LF-9, and nothing holds either now. Next: the orchestrator rules the no-masking form (surfaces critique.md:52), then one seat.
- **The private log paths in the committed docs** (LIVE-2026-11-29:75, value.js). 2d6bc2e3f only recorded the debt. 41 files under master's `docs/` still name the folder.

### owner-decision (2)

- Surfaces LF-2: "LF-2 waits on the owner's look" (PAUSE-2026-12-03-zone:240). It is not in the train's section 4.
- The trees and caches the permission check refused, under "Left for the owner" (PAUSE-2026-12-03-zone:27).

### Placed as done or obsolete (77)

Every other non-complete glass run is closed:
- The releases: 10.1.5, 10.1.6, 11.0.0, 11.0.1, 11.0.2, 11.1.0 and 11.1.1, each tagged.
- D2 and D5: closed into W-I.8 and W-R.1 by the 11-11 Fable re-cut (FORMATION-PROGRESS:890-892). Their after-reboot args are not to be used.
- Marks: W-B.16 is specified. TextMark sits at train T-17 with no lane.
- The demo and dock passes, and the Home Assistant triage.
- BM parts 2 and 3.
- The December lanes, each closed and landed, or continued by a later round.

Every run a pointer said to resume was resumed or superseded. The exceptions are D2 pass 14 and D5 pass 15, which were withdrawn on purpose.

## The wedding desk's incomplete runs (session 1f18eb99; the desk's own, not glass work)

- wf_e8d5d4d6-02f rsvp-form..site-fix, open 11-29 20:58..23:21
- wf_b529ab65-4df style..packages, open 11-29 21:36..11-30 01:14
- wf_9e94f59f-2d9 orchid-harvest..fix-deploy, open 11-29 22:36..11-30 13:04
- wf_01a917b0-762 messages-emails..deploy-v3, open 11-30 00:41..03:16
- wf_9bbcd751-b6e photographers, open 11-30 00:44
- wf_1ee6b44c-976 critique-v5..review-v5, open 11-30 10:54..13:07
- wf_271b1d2d-979 process-her..review-final, open 11-30 11:31..21:22
- wf_8f5e600a-4e4 proto-deck..revise-v6, open 11-30 13:10..12-01 12:14
- wf_771a0591-7db build-cut1-a..review-cut1, open 12-01 12:16..14:48
- wf_12462ad7-e9c survey:caches..survey:misc, open 12-01 13:40
- wf_74a26f46-669 restyle-deploy..review-live, open 12-01 13:49..14:15
- wf_8ed8dcea-b95 build-shell-venues..review-live, open 12-01 14:16..15:17
- wf_4c9563ea-231 plan-v6-1..build-foundation, open 12-01 14:50..15:41
- wf_3edcf5c2-f59 venues-cards-dock..fix-tracker, open 12-01 15:18..21:09
- wf_47a5e835-617 reply-desk..check-desk, open 12-01 15:34..18:24
- wf_28b0efa6-bfc deck-dock-shading..content-notes, open 12-01 15:43..15:48
- wf_d5badc19-405 design-fable..fix-opus, open 12-01 15:49..22:05
- wf_305246bb-0d1 dig-0032..join-0032, open 12-02 00:49..17:51
- wf_11683158-190 design-tracker-0032-fable..ship-tracker-admin-0032, open 12-02 00:53..16:05
- wf_f26898ee-27e build-c-resume, failed 12-02 08:21..14:43
- wf_4403891b-d9e desk-7-front..check-desk-7, failed 12-02 10:39..17:06
- wf_cea25ecd-dda desk-8..check-desk-8, failed 12-02 12:57..18:25
- wf_0ed72a8c-b87 design-1656-fable..check-1656-3, open 12-02 17:05..12-03 07:33
- wf_7df43adf-021 design-1703-fable..ship-1703, open 12-02 17:14..12-03 03:04
- wf_7aa47078-f49 edit-rsvp-desc..check-rsvp-desc, open 12-02 18:01..18:19
- wf_9255e956-37c design-1929-fable..ship-1929, open 12-02 19:32..12-03 13:33
- wf_9d17bbbc-a2a fix-menu-exit, open 12-03 13:05..23:45
- wf_ebb30230-9e5 design-2343..check-2343-3, open 12-03 23:46..12-04 08:37
- wf_581c47a6-2d2 design-1202..fix-1202, open 12-04 12:14..12:21 (the desk's live invitation round)
