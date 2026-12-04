# Totality reader: the owner's asks since 2026-11-01

Written 2026-12-04 14:24 by this Mac's clock, by the asks seat (claude-opus-5-5, asserted from its own system identity), read-only. The ledger is `readers/asks.json`: 155 items, done ones included.

| state | items |
| --- | --- |
| done | 70 |
| live | 4 |
| resumable | 0 |
| needs-run | 64 |
| routed | 7 |
| owner-decision | 3 |
| obsolete | 0 |
| dropped | 7 |

The superseded model rules (Fable for orchestration on 11-10, "No fable usage for now" on 11-19) sit inside the done item `ask-model-rules`, so no item is obsolete on its own.

## What I read

- The memory index and every `project_*` and `feedback_*` memory changed since 2026-11-01 (47 files by mtime). The ones that carry glass asks: every-version-this-week, slider-grows-on-use, demo-site-component-first, tween-everything-intent-first, inform-atlas-always, trenchant-design-precepts, full-autonomous-session, full-auth-ssh-publish, battery-invariant, opus-only and fable-design-sparingly (12-01), fable-orchestration (11-10), no-register-announcements, outward-prose-voice, bm-ratified, bl-resume, glassui-1112-published, zone-leak-root-hunt, concurrency-ceiling-all-runs.
- `audit/INBOUND.md` from O-118 (line 98, the first row dated in November) to line 500. I took the owner's own rows by the sender column, followed rows marked "the same" back to their sender (O-404 to O-411 are the owner's 11-19 orders on color.babb.dev), and read the post-table sections: the owner's dock asks (12-02, lines 460-465), his rulings on two calls (lines 487-492) and Home Assistant on 11.1.3 (line 499).
- Every file in `driver/resume/*.md` for the owner's words; `PAUSE-2026-12-03-zone.md` in full.
- `driver/RELEASE-TRAIN.md`: the header, sections 1.2 to 1.7, 4 and 8.
- Lane records for the December asks: `design/capsule-slot/DESIGN.md` (the ask, section 5 on placement), `design/dock-hover/FROM-WEDDING.md` and `ROOT.md` (the invitation's notes), `design/dock-safari/ROOT.md` (the Safari hotfix and its owed list), `audit/demo-site/OWNER-ORDER.md`, `waves/INDEX.md` (which band waves are unplaced), `waves/W-B.18.md` (haptics), `BM/study/choices/RULING-2026-11-23.md` and `BM/study/OPEN.md`.
- Peer readers: `inbound.json` and `inbound.md` (its booking trace for each owner row, which I adopt with the restatements below), `bm.json` and `bm.md`.
- git, read-only: `log -1` of 47 glass commits the ledger cites, `release/11.2.0`'s head (`b172fbfed`), `git grep` of `collapse` at v11.1.3 and v11.0.2, rc.4's CHANGELOG at `0c8e590a6`, `log` of `driver/bl-1112-dock.js`; the tags and dist-tags in `census-git.txt`; the live runs in `census-runs.json`, and the journal tails of the five live runs at 14:18.

## What I did not read

- The owner's frames and screenshots (none opened), and nothing under `~/.dev-logs/owner-1112/O41` or `O62`.
- The full bodies of the longest INBOUND rows past their placement lines. For each owner row I took the inbound reader's booking trace and checked the commits and tags it cites for the done claims I kept.
- The wedding desk's own records (`~/Documents/wedding-venue-scout`, `~/Programming/wedding`) beyond what BL quotes, so the capsule placement answer, if the owner gave one there, is not seen.
- BJ's records: a grep for owner lines dated November found none outside its audit corpus; the bj reader covers BJ.
- Precepts beyond the P0 line of `motion-canon.md` and N-16 of `PROMPT-RECAP-SEED.md`.
- Machine-only asks (the 11-01 zone hunt, "we should not need to reboot the machine like this"): not glass work, so not in the ledger. The guard's 16M line is in `ask-only-refused-stops` because it governs glass's runs.

## How the states were set

- **needs-run** when the ask's release is in the owner's week list (11.2.1 as the fixes' remainder, 11.3.0, 11.4.0, 12.0.0 as a version) and no run carries it. The inbound reader marked the 11.3.0 dock asks routed. I restate them needs-run: the owner's 11-28 order puts the dock-redesign minor in this week, train L8 starts its tenth pass "as soon as a seat frees after 11.2.0's lanes", and neither B19 (`dock-pass-10.js`) nor B20 (`bl-dm-bm1-bm2.js`) exists in `driver/`. Each restated item says so in its evidence.
- **routed** for 12.0.0's Z rows and the 13.0.0 blob run, which wait behind 11.4.0. Train section 1.7 calls the blob run "past the owner's list and not planned here"; BL's PLAN still books it after 12.0.0.
- **dropped** when the only booking is an unplaced band wave, or the release it was booked to closes without it and no lane picked it up.

## Open items by state

**Live (4).**
- `ask-week-11.2.0`: rc.4 is cut (`0c8e590a6`, `b172fbfed`) and held on the slider's press sign (`wf_9a8fcf33-968`, at build 1). rc.5 carries MB-08 (`wf_52bc6987-897`, critic 9), GM-12 (`wf_6c03b5bb-14e`, build 14) and M-26.
- `ask-M-26-capsule`: the tracker's 12-02 17:03 ask, the invitation's 12-03 23:44 ask and the 12-04 ~12:15 "this doesn't fission into the main dock", all in `wf_975d0deb-ffc` (critic 2 held after fixes, build 3 running).
- `ask-O-448`: atlas's hotfix rows riding GM-12 and MB-08.
- `ask-totality`: this audit, `wf_1a745893-1d8`.

**Owner-decision (3).**
- `ask-capsule-placement`: "The wedding desk put it to Mike with the recommendation that the capsule hold still. Until he answers, the build lets a site choose either placement." (`PAUSE-2026-12-03-zone.md:208`)
- `ask-O-404`: the surfaces that are "not quite glassy and transparent like glass-ui". The phone half is cured in 11.1.1; the rest is atlas's G10 paper, train Q-21.
- `ask-disk-residue`: lane trees and the surfaces lane's caches that the seats' permission check refused to delete (`PAUSE-2026-12-03-zone.md:29`, `:264`; `LIVE-2026-11-29.md:36`).

**Dropped (7).**
- `ask-O-253`, haptics in every element (11-11): booked "11.3.0" under the old numbering. F-15 omits it, W-B.18 lists it under "Not in this wave", and no design folder exists.
- `ask-O-174`, the dark aurora too dark (11-05): only in W-0.1 and W-G.4, both unplaced.
- `ask-hotfix-dock-list`, the Safari hotfix's five dock items for 11.2.0 (12-01, `LIVE-2026-11-29.md:85`): the softening while the dock moves, the current seat brought into view on open, the glyph crossing the last label, the one-frame size change under reduced motion, and WebKit's 0.61 px step. `bl-1112-dock.js` predates the list (`fc76e0c4d`, 11-29), no lane record names it, rc.4's CHANGELOG has none of it, and rc.5's plan is MB-08, GM-12 and M-26.
- `ask-O-405`, sheets "not smooth or performant" while scrolling on a phone (11-19): never measured, no row.
- `ask-O-277`: (b) the Safari-only gap above the filter drawer's title, and (c) the display-numeral piece. Neither has a row.
- `ask-O-278-unrowed-W-B.17-pieces`: the glyph's four verbs, the authorized fades, the no-snap check and the held size pieces have no train row.
- `ask-O-428-train-row-164`, the floating Configurator's radius ("not rounded enough"): moved to "the next minor, named by its work" with no row.

**Needs-run (64).**
- **11.3.0, 42 items.** These are the dock redesign's owner asks from 11-05 to 12-02: O-132, O-171, O-182 (the blur half, through T-19), O-195, O-200, O-202, O-221, O-222, O-248, O-251, O-275, O-276, O-278, O-279, O-281, O-290, O-296, O-301 to O-304, O-340, O-344, O-345, O-366a, O-367a, O-368, O-369a, O-370, O-371, O-401, O-407, O-409, O-411 and O-420. Also here are the mixed bookings O-413, O-414 and O-428, the O-448 later-minor readings, Home Assistant's fold on scroll and idle only, and the version item. One run is missing for all of them: B19's tenth dock pass, then rulings-10 and B20. M-26 may answer part of O-222 and O-279 (the theme seat beside the dock), so its landing is read against them.
- **11.4.0, 13 items.** Seven are the slider's grow and thumbless form, all waiting on BM-5's lane: O-254, O-280, O-406, O-408, O-439, O-446 and `ask-O-426-slider`. The others are O-339a (F-12), O-410 (BM-6), O-421 (F-16, F-17), O-438 (B22's design loop, shown to the owner before code), the no-trailing-zero read (no F row) and the version item.
- **11.2.1, 8 items.** O-284 and O-347 (menus, B6), O-339 (controls, B10), O-341 and the O-369 library row (surfaces and demo drivers), O-288 and O-437 (the dock lane B5, whose driver exists but waits for GM-12 and M-26), and the version item.
- **12.0.0, 1 item.** The version: B24's read-only census can run now.

**Routed (7).** O-203 (restraint, Z-7), O-249 (page enter grammar, W-R.1), O-260 (the low-blur register, Z-13, with Q-26 open), O-289 (the theme seat's goo, BM-12, Z-5), and the blob run's O-172, O-204 and O-403 (13.0.0).

## Flags for the merge

- The owner's most repeated subject is the dock: over 30 rows from 11-05 to 12-02, plus the 11-28 order naming the dock-redesign minor. All of it waits on one unwritten driver (B19). Nothing in the four live runs carries a row of W-I.8, except M-26's slot.
- The slider's grow was asked on 11-11 (O-254), 11-19 (O-408), 11-23 (O-426), 11-28 (O-439) and 11-29 (O-446), and BM-5 has no lane. The live slider-press run carries only the press sign, which BM-5 keeps.
- Three asks are booked in INBOUND to a minor with no train row: the no-trailing-zero read (11.4.0), Home Assistant's fold on scroll and idle only (11.3.0), and O-448's later-minor readings.
- O-174 and the hotfix dock list are dropped here and not in the inbound reader's list: the first is booked only in unplaced waves, and the second sits in a resume note, not INBOUND.
- O-168 is done here (both parts shipped by 11.1.0, `waves/INDEX.md:71`), where the inbound reader routes its W-F.1 remainder; the springs' rewrite is BM-3 (F-1).
- The week order is not met for 11.3.0, 11.4.0 or 12.0.0 by 12-05. Train L8's fallback (an rc under `next` as each release's lanes close) has no lane yet. I found no record in BL of new dates given to the owner since 11-29; `PAUSE-2026-12-01.md:41` lists the dates to put to him after that pause.

## The wedding desk's runs (session 1f18eb99)

These are the desk's own runs, not glass work, and none is in `asks.json`. There are 29 incomplete runs in `census-runs.json` (state, first and last, first label to last label):

- `wf_e8d5d4d6-02f` open, 11-29 20:58 to 23:21, rsvp-form to site-fix
- `wf_b529ab65-4df` open, 11-29 21:36 to 11-30 01:14, style to packages (verify:1-3 open)
- `wf_9e94f59f-2d9` open, 11-29 22:36 to 11-30 13:04, orchid-harvest to fix-deploy
- `wf_01a917b0-762` open, 11-30 00:41 to 03:16, messages-emails to deploy-v3
- `wf_9bbcd751-b6e` open, 11-30 00:44, photographers
- `wf_1ee6b44c-976` open, 11-30 10:54 to 13:07, critique-v5 to review-v5
- `wf_271b1d2d-979` open, 11-30 11:31 to 21:22, process-her to review-final
- `wf_8f5e600a-4e4` open, 11-30 13:10 to 12-01 12:14, proto-deck to revise-v6
- `wf_771a0591-7db` open, 12-01 12:16 to 14:48, build-cut1-a to review-cut1
- `wf_12462ad7-e9c` open, 12-01 13:40, survey:caches to survey:misc
- `wf_74a26f46-669` open, 12-01 13:49 to 14:15, restyle-deploy to review-live
- `wf_8ed8dcea-b95` open, 12-01 14:16 to 15:17, build-shell-venues to review-live
- `wf_4c9563ea-231` open, 12-01 14:50 to 15:41, plan-v6-1 to build-foundation
- `wf_3edcf5c2-f59` open, 12-01 15:18 to 21:09, venues-cards-dock to fix-tracker
- `wf_47a5e835-617` open, 12-01 15:34 to 18:24, reply-desk to check-desk
- `wf_28b0efa6-bfc` open, 12-01 15:43 to 15:48, deck-dock-shading to content-notes
- `wf_d5badc19-405` open, 12-01 15:49 to 22:05, design-fable to fix-opus
- `wf_305246bb-0d1` open, 12-02 00:49 to 17:51, dig-0032 to join-0032 (five failed labels)
- `wf_11683158-190` open, 12-02 00:53 to 16:05, design-tracker-0032-fable to ship-tracker-admin-0032 (ship failed)
- `wf_f26898ee-27e` failed, 12-02 08:21 to 14:43, build-c-resume
- `wf_4403891b-d9e` failed, 12-02 10:39 to 17:06, desk-7-front to check-desk-7
- `wf_cea25ecd-dda` failed, 12-02 12:57 to 18:25, desk-8 to check-desk-8
- `wf_0ed72a8c-b87` open, 12-02 17:05 to 12-03 07:33, design-1656-fable to check-1656-3
- `wf_7df43adf-021` open, 12-02 17:14 to 12-03 03:04, design-1703-fable to ship-1703
- `wf_7aa47078-f49` open, 12-02 18:01 to 18:19, edit-rsvp-desc to check-rsvp-desc
- `wf_9255e956-37c` open, 12-02 19:32 to 12-03 13:33, design-1929-fable to ship-1929
- `wf_9d17bbbc-a2a` open, 12-03 13:05 to 23:45, fix-menu-exit
- `wf_ebb30230-9e5` open, 12-03 23:46 to 12-04 08:37, design-2343 to check-2343-3 (check-2343-1 failed)
- `wf_581c47a6-2d2` open, 12-04 12:14 to 12:21, design-1202 to fix-1202
