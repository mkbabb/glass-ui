# Totality: the open work of BJ, BL and BM, merged, and the plan to deploy it

Merge seat of the totality audit (run `wf_1a745893-1d8`), `claude-opus-5-5`, first written 2026-12-04 14:49, revised 15:27 after round 1's two critics and again 2026-12-04 16:03 EST by this Mac's clock after round 2's (Revisions, at the end). Read-only on every repository; the only files written are this one and `TOTALITY.json` beside it. Inputs: the ten reader ledgers in `readers/` (bj, bm, train, resume, inbound, lanesA, lanesB, blplan, git, asks), `census-runs.json`, `census-git.txt`, the resume pointers (PAUSE-2026-12-03-zone.md through its 15:23 entry, commits 6d1ae2b84 to 7764fcd14), the live runs' journals and agent files at 16:03, the critics' `critique.md`, and the sources read again where readers or critics disagreed (section 10 and Revisions).

The owner's order (2026-12-04, about 12:20): "Continue. Re-deploy all workflows. Ensure that we pick up our tranches from the last month in totality, too. Ensure no work is dropped."

## 0. What moved since the census

- At 16:03 two glass lanes are live, each read by its agent file as well as its journal. Slider-press (`wf_9a8fcf33-968`): Critic 1 (agent `a36f5533e9d6d8bd9`) returned at 15:31 "holds after fixes" with two blocking items: B1, on sites whose thumb paints the fill's colour (value.js, keyframes.js, fourier-analysis) the held fill steps and the thumb does not, a seam of 26.9 in light and 30.1 in dark in both engines; B2, a right-button press takes the hold (`useDockHold.ts:138-151`) and in Playwright WebKit the press sign stays set after the release. Build 2 (agent `a287bfdde93f2e687`) runs from 15:31:26: by its ROOT.md (15:48) it gives the thumb the same step on the press clock and gates useDockHold's onPress to the main button, one patch in six files; its SITES (15:42) adds fourier-analysis, and its agent file last wrote at 15:59. `cure.patch` is still round 1's `b83fefdf` (12:17) until build 2 writes it. Critic 2 follows. rc.4's tag waits on round 2 holding (ruling 11:57, RELEASE-TRAIN section 8). Dock-rail rounds 13 and 14 (`wf_6c03b5bb-14e`): critic 13 did not hold; build 14's seat died at 13:51 on the same limit and was resumed at 14:46 (task `wq41bfnoi`, `cure.patch` rewritten to `ed6f8fa8` at 14:55); at 15:22 build 14 was stopped and resumed with B3, the static veil, added (task `wvquehs11`); its agent file (`ac1aba9076c4b6885`) last wrote at 16:01.
- The capsule slot (`wf_975d0deb-ffc`) closed at 15:21: round 3 holds after fixes with two blocking items, B1 the static veil (GM-12's, inherited) and B2 SITES' step 3 for the tracker. Its patch `6af83e43` is cut over GM-12 `5d289cf5` and does not apply over round 14's cut (`ed6f8fa8` at 14:55, `5c45888f` at 15:36). Capsule round 4 (`bl-1120-capsule-slot-r4.js`, committed in 9b2efce5c) is written and queued until GM-12 holds (PAUSE-2026-12-03-zone.md:294-302). The capsule's records are committed (9b2efce5c, 7764fcd14).
- Sheet-rows round 9 (`wf_52bc6987-897`) closed at 14:42: critic 9 holds after fixes, nothing blocking. MB-08 is `cure.patch` `5d200f87` on b172fbfed, ready for rc.5 after rc.4's tag, its landing rebinding the ratchet to 3,190,840 (PAUSE-2026-12-03-zone.md:290). The orchestrator applied the critic's two SITES fixes. Round 7 (`wf_1fdf93a4-e78`) closed at 12:46.
- At 13:51 two seats ended on "You've hit your weekly limit · resets 5am (America/New_York)" (the last line of `agent-a845b5bd78cf2c273.jsonl` and `agent-ad37478b008b76223.jsonl`), and neither journal recorded a failure. A started line with no result is therefore not proof of a live seat; section 4.3 adds the check, and the limit is the plan's first risk.
- The static veil: in `backdrop-mode="static"` under Reduce Motion GM-12's fade copies keep `background-color` and `backdrop-filter` but drop the static veil (a `background-image`), so every copy paints the open veil (0.10) from the first frame where the folded one was 0.06; by day the plate steps 7.9 to 9.0 levels of an 11 to 13-level travel in one frame. Capsule build 3 found it at 14:31; dock-rail build 14 first recorded it as outside its brief (`design/dock-rail/LANDING.md:66`); the 15:22 ruling put it into build 14 as B3. M-26 takes the same addition in round 4.
- master is 7764fcd14 (15:23:29), 119 commits ahead of origin/master: 6d1ae2b84 (14:46:53, sheet-rows round 9, the PAUSE pointer and its runs.json), 9b2efce5c and 7764fcd14 (the capsule's three rounds and round 4's driver). release/11.2.0 is at b172fbfed, level with origin; no tag after v11.2.0-rc.3; npm `next` is 11.2.0-rc.3 (census).
- keyframes.js 6.6.1 reached npm at 12:49 (springs a rounding error off critical damping settle as critical; no API change). Glass owes nothing; BM-3 step 2 no longer needs its near-critical guard.
- The wedding desk opened `wf_04e6e4d4-d0b` at 12:40, after the census (build-1232, check-1232-1 and fix-1232-1 returned; check-1232-2 runs from about 15:52), and its invitation round `wf_581c47a6-2d2` is at build-1202 (last write 15:52). Both are the desk's (section 8).

## 1. Counts

### 1.1 The ten ledgers as written

| reader | items | done | obsolete | live | resumable | needs-run | routed | owner-decision | dropped |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| bj | 208 | 89 | 21 | 0 | 0 | 0 | 91 | 3 | 4 |
| bm | 62 | 19 | 4 | 2 | 0 | 24 | 10 | 3 | 0 |
| train | 442 | 157 | 9 | 7 | 0 | 171 | 66 | 19 | 13 |
| resume | 125 | 65 | 12 | 6 | 0 | 8 | 29 | 2 | 3 |
| inbound | 485 | 168 | 3 | 4 | 0 | 119 | 174 | 4 | 13 |
| lanesA | 102 | 46 | 4 | 5 | 0 | 7 | 20 | 6 | 14 |
| lanesB | 168 | 85 | 4 | 3 | 0 | 33 | 11 | 10 | 22 |
| blplan | 156 | 26 | 9 | 0 | 0 | 5 | 14 | 10 | 92 |
| git | 42 | 7 | 18 | 7 | 0 | 4 | 5 | 0 | 1 |
| asks | 155 | 70 | 0 | 4 | 0 | 64 | 7 | 3 | 7 |
| all | 1945 | 732 | 84 | 38 | 0 | 435 | 427 | 60 | 169 |

### 1.2 Merged

1945 ledger items merge into 1620 distinct items, 93 of them written by this seat in rounds 1 and 2 from sources the readers did not read or did not split (Revisions). The 29 wedding-desk runs the resume reader listed and the three desk runs lanesA listed are left out of the count; they are the desk's (section 8).

| tranche | done | obsolete | live | resumable | needs-run | routed | owner-decision | dropped | all |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| BJ | 89 | 22 | 0 | 0 | 0 | 28 | 3 | 74 | 216 |
| BL | 485 | 49 | 11 | 0 | 314 | 198 | 43 | 239 | 1339 |
| BM | 22 | 3 | 1 | 0 | 27 | 9 | 3 | 0 | 65 |
| all | 596 | 74 | 12 | 0 | 341 | 235 | 49 | 313 | 1620 |

Not in the table: 40 older glass runs (2026-08-03 to 10-29) that no reader named because they sit before the month. Each fed a release that is tagged (v8.0.0 to v10.1.3) or a tranche that closed (BG, BK). They are obsolete (section 9.1). The month's stopped glass runs, each closed by a reader item, are listed in section 9.2.

How the merge counts:

- **One item per piece of work.** A train row, the lane item that built it, the INBOUND row it answers and the owner ask behind it are one item (`75` holds rows 75 and 215, O-314, O-444, MB-08 and the sheet-rows lane item; `M-26` holds the capsule from five ledgers). Each BM wave is the same item as its train row (BM-5 is `F-3`, BM-10 is `Z-3`).
- **Live** is work inside one of the live runs, plus the uncommitted records those runs and this audit wrote.
- **Needs-run** is wanted work with no run: every lane, wave or release step with no driver or run, and every row or ask meant for 11.2.0 or 11.2.1 whose lane has not run.
- **Routed** is a row or ask booked into a vehicle that exists in a planned release (11.3.0, 11.4.0, 12.0.0, 13.0.0, or the next minor's B16 and B17). The vehicle itself is counted needs-run. The asks reader counted the owner's 11.3.0 dock asks needs-run because the owner wanted 11.3.0 this week; here they are routed to B19 and B19 is the needs-run item.
- **Dropped** is wanted work whose only booking is an unnamed "later minor", a closed lane, a release whose scope no longer lists it, or a BL band wave that has no release. 146 rows (63 from BJ, 46 from INBOUND, and 37 halves of INBOUND and BJ rows otherwise routed whole to a later vehicle, split out in rounds 1 and 2) ride only such waves; the bj and inbound readers counted them routed. They count dropped here and are listed under their waves in section 3.1. Another 27 are halves booked to the old "11.2.0" or "11.3.0" numbering, or W-B.17's unnumbered rows, that no train row, brief or ledger line names (section 3.2).
- **Owner-decision** is a question that waits on the owner and that a later step reads. Questions whose default already shipped and that gate nothing are counted done and listed for him in section 6.7.

## 2. Every item not done or obsolete, by target

Each run named here is described in section 4 (its brief, base, script, wait and seats). Lines give the item key, its title, its state, its first source and the readers that hold it. Shared evidence and the next action sit in each run's paragraph.

### 2.1 11.2.0-rc.4

**Slider press sign, live.** Run `wf_9a8fcf33-968` (`bl-1120-slider-press.js`). Build 1 wrote `cure.patch` `b83fefdf` (five files, +99 −24) at 12:17 on b172fbfed; its seat died at 13:51 on the weekly limit, the run was resumed at 14:46 (task `wll6qbknd`), and build 1 returned at 14:48. Critic 1 (agent `a36f5533e9d6d8bd9`) returned at 15:31 "holds after fixes" with two blocking items: B1, on sites whose thumb paints the fill's colour (value.js, keyframes.js, fourier-analysis) the held fill steps and the thumb does not, a seam of 26.9 in light and 30.1 in dark in both engines; B2, a right-button press takes the hold (`useDockHold.ts:138-151`) and in Playwright WebKit the press sign stays set after the release. Build 2 (agent `a287bfdde93f2e687`) runs from 15:31:26: by its ROOT.md (15:48) it gives the thumb the same step on the press clock and gates useDockHold's onPress to the main button, one patch in six files; its SITES (15:42) adds fourier-analysis, and its agent file last wrote at 15:59. `cure.patch` is still round 1's `b83fefdf` (12:17) until build 2 writes it. Critic 2 follows. rc.4's tag waits on round 2 holding (ruling 11:57, RELEASE-TRAIN section 8).

- `SLIDER-PRESS` A held slider's press sign in its fill's ink (live; BL/driver/RELEASE-TRAIN.md:1288; readers bm/lanesB/resume/train)
- `lanesB:slider-press/thumb-ask` slider-press: value.js and keyframes asked whether glass should carry the thumb along with the fill's press step (live; BL/design/slider-press/SITES.md:5; readers lanesB; round 2: critic 1's B1 (15:31) makes the thumb step the cure, and build 2 takes it (ROOT.md round 2); SITES (15:42) tells value.js, keyframes.js and fourier-analysis that the thumb steps with the fill. It is no longer an owner question: critic 2 decides, or the orchestrator rules the seam acceptable and SITES says so)
- `git/wc/slider-press` Main checkout: slider-press' untracked folder (live; git status --short (14:15); readers git)
- `slider-press/B1-thumb-seam` Critic 1's B1: on sites whose thumb paints the fill's colour (value.js foundation.css:495-507, keyframes.js … (live; BL/design/slider-press/critique.md (round 1, 15:30); readers merge)
- `slider-press/B2-right-hold` Critic 1's B2: a right-button press takes the hold (useDockHold.ts:138-151 acquires on any button) and shows the press … (live; BL/design/slider-press/critique.md (round 1, 15:30); readers merge)
- `slider-press/sites-fourier` SITES left out fourier-analysis, whose FourierTimeline.vue:292-293, AnimationControls.vue:674-675 and … (live; BL/design/slider-press/critique.md (round 1, 15:30); readers merge)

**11.2.0-rc.4 release seat** — run `rc4-release`, order 1 in section 4.2. Script: none; a release seat on `release/rc4/RECORD.md` step 4. Waits on: slider-press round 2 (`wf_9a8fcf33-968`: build 2 from 15:31:26, then critic 2) holding.

- `D9` D9's owed letter: atlas is told the 11.1.2 phone steps are unread on a device (needs-run; BL/driver/RELEASE-TRAIN.md:818, :1244; readers train; round 1: D9's own terms owe atlas a letter that the phone steps are unread (RELEASE-TRAIN.md:818, :1244); no record names it sent)
- `version/11.2.0-rc.4` glass-ui 11.2.0-rc.4 (needs-run; BL/driver/release/rc4/RECORD.md:91; readers git/resume/train)
- `lanesB:slider-1112/letters` slider: SITES letters (value.js's touch locks and its smoke fence at a11y-select-title.spec.ts:536-542, which goes red … (needs-run; BL/design/slider-1112/LANDING.md:111; readers lanesB)
- `lanesB:surfaces/letters` surfaces: SITES letters (value.js, fourier, gaggle, daraksha, keyframes) (needs-run; BL/design/surfaces-1112/SITES.md:1; readers lanesB)

### 2.2 11.2.0-rc.5

**Dock-rail rounds 13 and 14 (GM-12), live.** Run `wf_6c03b5bb-14e` (`bl-1120-dock-rail-r13.js`). Critic 13 (13:07) does not hold: B1, a removed copy's animations are never cancelled; B2, a site's own opacity fade is held 140 ms at the new place then cut. Build 14's seat died at 13:51 on the weekly limit and the run was resumed at 14:46 (task `wq41bfnoi`); build 14 rewrote `cure.patch` to `ed6f8fa8` at 14:55. At 15:22 the orchestrator ruled that GM-12's fade carries the static tier's veil, stopped build 14 and resumed it with B3, the static veil, added (task `wvquehs11`; PAUSE-2026-12-03-zone.md:294-302). Build 14 wrote `cure.patch` and `rows/GM-12.patch` again at 15:36 (`5c45888f`), its agent file still writing at 16:01. Critic 14 follows. GM-12 lands alone in rc.5; capsule round 4 follows it.

- `GM-12` GM-12: a dock never cuts under Reduce Motion (the hand-off scope and the running copy) (live; BL/driver/RELEASE-TRAIN.md:1287; readers lanesA/resume/train)
- `git/wc/dock-rail` Main checkout: dock-rail's modified LANDING, ROOT, SITES, critique, cure.patch and rows/GM-12.patch, and untracked r11/, r12/, readings r12/, r14/, critic-r13/, suites r12-* and r14-cure.*, tools r12/, r14/, critic-r13/ (live; git status --short (15:05, 15:24); readers git)
- `GM-12/static-veil` GM-12's fade copies drop a static plate's veil under Reduce Motion (backdrop-mode="static"): every copy paints the open … (live; BL/driver/resume/PAUSE-2026-12-03-zone.md:294-302; readers merge)

**Dock-rail round 15, only if critic 14 does not hold** — run `dock-rail-r15`, order 2 in section 4.2. Script: new `bl-1120-dock-rail-r15.js` from `bl-1120-dock-rail-r13.js` (one build, one critic). Waits on: critic 14 in `wf_6c03b5bb-14e` not holding; it takes dock-rail's freed seat.

No items of its own: it would carry whatever critic 14 leaves blocking on `GM-12` and `GM-12/static-veil`, which stay live in `wf_6c03b5bb-14e` until then.

**Capsule round 4: M-26 re-cut over GM-12's final fade** — run `capsule-r4`, order 3 in section 4.2. Script: written `bl-1120-capsule-slot-r4.js` (9b2efce5c), queued in PAUSE-2026-12-03-zone.runs.json. Waits on: GM-12 holding (dock-rail critic 14, or round 15 if 14 does not hold).

- `M-26` The owner's ask, 2026-12-03 23:44, of the invitation's dock: "darkmode and now playing (needs-run; BL/driver/RELEASE-TRAIN.md:436; readers asks/bm/lanesA/resume/train; round 1: the capsule run closed at 15:21 (round 3 holds after fixes with two blocking items, B1 the static veil and B2 the tracker's step 3); round 4 (bl-1120-capsule-slot-r4.js, 9b2efce5c) re-cuts M-26 over GM-12's final fade once GM-12 holds)
- `M-26/static-veil` M-26's hold of the capsule's plate takes the same veil addition, re-cut over GM-12's final fade (needs-run; BL/driver/resume/PAUSE-2026-12-03-zone.md:296-302; readers merge)
- `capsule/B2-tracker-step3` Capsule critic 3's B2: SITES' step 3 for the tracker tells it to take out the role="group" div for the toolbar role … (needs-run; BL/design/capsule-slot/critique.md (round 3); readers merge)

**Atlas-minor round 9: the Dialog's motion chain** — run `atlas-minor-r9`, order 4 in section 4.2. Script: new `bl-1120-atlas-minor-r9.js` (B13's round 9; last driver `bl-sci-minor-r7.js`). Waits on: this audit's seat when the audit ends; base release/11.2.0 after rc.4's tag.

- `M-4` GL-10: the Dialog enters from, and returns to, its opener's rect (origin). (needs-run; BL/driver/RELEASE-TRAIN.md:423; readers lanesA/train)
- `M-5` useSpringMount's preset as a getter. Every useSpring and the detent engine take the (needs-run; BL/driver/RELEASE-TRAIN.md:424; readers lanesA/train)
- `M-11/dialog` the Dialog reads the shared origin module (needs-run; BL/driver/RELEASE-TRAIN.md:430; readers lanesA/train)
- `Q-9` The panel row on a room-sized plate: does atlas's plate ride bloom? (needs-run; BL/driver/RELEASE-TRAIN.md:841; readers train)
- `Q-10` A guard against document.body as a Dialog origin (DESIGN §5.1, §9). (needs-run; BL/driver/RELEASE-TRAIN.md:842; readers train)
- `lane/B13` Lane brief B13 (needs-run; BL/driver/RELEASE-TRAIN.md:984; readers resume/train)
- `O:O-429` Settled: GL-1 (atlas declines the specular interim and takes 11.1.2, then reruns its radial probe), GL-2 (takes the ... … (needs-run; BL/audit/INBOUND.md:419; readers inbound)
- `O:O-442` (1) BLOCKER, regression from 11.1.0 (from value.js (value-js-4d)) (needs-run; BL/audit/INBOUND.md:432; readers inbound)

**11.2.0-rc.5 release seat** — run `rc5-release`, order 5 in section 4.2. Script: none; a release seat like rc.4's. Waits on: GM-12 holding (dock-rail round 14, or 15), capsule round 4 holding and atlas-minor round 9 holding, or a cut hour the orchestrator sets; MB-08 is ready.

- `O:O-448` The owner resumed all work at about 11:10. Atlas's production (68600d2c) plants the carousel port c51ee18a6: 0 ... (from … (live; BL/audit/INBOUND.md:438; readers asks/inbound)
- `75` The detented sheet opens and closes by a compositor transform at its rung's fixed size (needs-run; BL/driver/RELEASE-TRAIN.md:106; readers inbound/lanesB/resume/train; round 1: round 9 closed 14:42 holding (PAUSE-2026-12-03-zone.md:290); cure.patch 5d200f87 lands in rc.5)
- `version/11.2.0-rc.5` glass-ui 11.2.0-rc.5 (needs-run; BL/driver/resume/PAUSE-2026-12-03-zone.md:249; readers train)
- `lanesB:sheet-rows/letters` sheet-rows: SITES letters (atlas's route-wait cap, Home Assistant's later leave-finished, keyframes, value.js, daraksha, … (needs-run; BL/design/sheet-rows/SITES.md:1; readers lanesB)
- `lanesA:dr/o29-GM-6` Dock-rail o29/GM-6.patch (run mark on layout boxes) for atlas's line (routed; BL/design/dock-rail/SITES.md:78; readers lanesA)

### 2.3 11.2.0 final (atlas's minor)

11.2.0 is atlas's minor. Atlas's own side of it: atlas runs `check:boxes` and `/sci` at mount on the candidate (G-4); atlas lowers its P2A-04 floors or row 74's reversal goes to the owner; atlas takes or leaves dock-rail's o29 GM-6 port; atlas retires its four stopgaps on rc.4's publish (`release/rc4/ATLAS-STOPGAPS.md`). Each is in the runs below.

**The 11.2.0 close (B18)** — run `close-1120`, order 6 in section 4.2. Script: new `glass-11.2.0-close.js`. Waits on: rc.5 published and read by atlas (atlas needs 11.2.0 before 9 December); the owner's word on `--type-caption-floor` and LF-2, or their defaults.

- `Q-4` The table's fold under P5: name it in P5 with DESIGN §9's text, or move it to a FLIP of (needs-run; BL/driver/RELEASE-TRAIN.md:836; readers train)
- `D7` name the table's fold in P5 (precepts commit and submodule bump) (needs-run; BL/driver/RELEASE-TRAIN.md:1243; readers lanesA/train)
- `N/merge-1112` Merge release/11.1.2 into master; remove its worktree (needs-run; BL/driver/RELEASE-TRAIN.md:1143; readers git/train)
- `N/11.1.5` 11.1.5: whether the ready 11.1.x cuts ship (needs-run; BL/design/ports-1112/LANDING.md:21; readers lanesA/lanesB/train; round 2: slider-press critic 1 (15:31): the slider lane's 11.1.x cuts of 150 and 219 would reopen the red still cell on 11.1.x (11.1.2's reduce spec :481 still films the transform), and 11.1.x has no registered --liquid-fill-paint, so slider-press has no 11.1.x cut. If 11.1.5 ships, 150 and 219 stay out of it, or ship only with a press sign built for 11.1.x. useDockHold's any-button hold is on release/11.1.2 too (read in the code only))
- `N/slider-docs` DESIGN.md slider lines after rows 149 and 150 (needs-run; BL/design/slider-1112/LANDING.md:85; readers lanesB/train)
- `lane/B18` Lane brief B18 (needs-run; BL/driver/RELEASE-TRAIN.md:1008; readers train)
- `version/11.2.0` glass-ui 11.2.0 final (atlas's minor) (needs-run; BL/driver/RELEASE-TRAIN.md:414; readers asks/git/train)
- `lanesB:phone-register/r4-S1` phone-register round 4 S1: SITES' atlas bullet runs on, and its 'please look at it after the move' can become round 3's … (needs-run; BL/design/phone-register/critique.md:817; readers lanesB)
- `lanesB:phone-register/letters` phone-register: SITES letters to atlas, daraksha, value.js, keyframes, fourier, Home Assistant, gaggle (needs-run; BL/design/phone-register/SITES.md:1; readers lanesB)
- `lanesB:ports/sites-fixes` ports: SITES corrections owed at landing (52b under Reduce Motion; line 22's chip pop and fill settle, which 152 and 150 … (needs-run; BL/design/ports-1112/LANDING.md:92; readers lanesB)
- `lanesB:ports/letters` ports: SITES letters (value.js's and keyframes' punch-easing lines among them) (needs-run; BL/design/ports-1112/SITES.md:1; readers lanesB)
- `213` The spec sweep: the rAF samplers in release-11-0-2.spec.ts keep window.__frames across (dropped; BL/driver/RELEASE-TRAIN.md:274; readers train; was: B8 (glass-11.1.2-close.js) was never written; 11.1.2 to 11.1.4 shipped by the release path; the two fixed waits, the WebKit __frames guard, …)
- `lanesA:ma/sites-webkit` m1-asks SITES test sentence: hover() opens a dock after a prior move only once a dock is on the page (WebKit) (dropped; BL/design/m1-asks/critique.md:300-303; readers lanesA; was: Round 3 should-fix 1 not taken: SITES.md:7 still says the earlier move counts in WebKit without the condition. The lane closed at round 3.)
- `lanesA:mp/pagerdots-readme` m1-ports: PagerDots README still says the name shows "above the rail" (dropped; BL/design/m1-ports/critique.md:290-292; readers lanesA; was: Round 3 should-fix not taken: release/11.2.0 src/components/pager-dots/README.md:81 says "above the rail"; a vertical rail puts it to the …)
- `lanesB:overflow/v12-letter` overflow: the v12 critic's letter and record items (N1 the widening and nested cure, N2 keyframes' ChannelOptions … (dropped; BL/design/overflow/critique-sci.md:808; readers lanesB; was: SITES.md (20:56, 11-28) has no N2 line for keyframes (no 'ChannelOptions' or 'drill-in'); 11.1.2 published 12-01; no later record takes them)
- `lanesB:repin-leave/r8-sites` repin-leave round 8 should-fix: SITES' frame counts ('one or two frames' should read one to three, most often two) (dropped; BL/design/repin-leave/critique.md:1215; readers lanesB; was: SITES.md:72 and :188 still read 'one or two frames' / 'now and then two'; 11.1.4 shipped)
- `N/site-notes` Notices to dns-analysis and slides (routed; BL/driver/RELEASE-TRAIN.md:1141; readers bm/train)
- `lanesA:am/check-boxes` atlas-minor: atlas check:boxes on the candidate (routed; BL/design/atlas-minor/LANDING.md:43; readers lanesA)
- `lanesA:blob/sites` Blob SITES notes to color and atlas (software-tier cost question, chroma check, hover diff, WebKit mask) (routed; BL/design/blob-1112/SITES.md:32-45; readers lanesA)
- `lanesA:mp/P2A-04` m1-ports: atlas's P2A-04 floors (150 ms, 10 sizes) against the family exit (about 130 ms) (routed; BL/design/m1-ports/LANDING.md (For the orchestrator); readers lanesA)
- `git/u-lines/owed` atlas's u/* lines: the halves glass still owes (routed; BL/audit/sp-integ/CLASSIFY.md §2 (DM, PM, 12.0.0); readers git)

### 2.4 11.2.x: 11.2.1, the remainder patch

**B5, the dock lane** — run `b5-dock`, order 7 in section 4.2. Script: written `bl-1112-dock.js` (fc76e0c4d, 11-29), with a resume note. Waits on: GM-12 and M-26 on release/11.2.0 (they edit run.css, crossfade.css and useDockState.ts).

- `57` 3c24e5b4c: the ring-off end dot. (needs-run; BL/driver/RELEASE-TRAIN.md:156; readers git/lanesB/train)
- `2` The dock plate's border mix takes a host's color-mix token as an arm: no glass mix takes two host-settable tokens as both arms (O-436 (1)) (needs-run; BL/driver/RELEASE-TRAIN.md:211; readers train)
- `217` LT-1: /dock/dock-search throws at mount (useDockState.ts's root watcher calls (needs-run; BL/driver/RELEASE-TRAIN.md:212; readers train)
- `168` O-353 (2) to (5), the dock-focus row: Escape inside a dock's Select closes the Select (needs-run; BL/driver/RELEASE-TRAIN.md:213; readers train)
- `96` Escape folds a press-opened dock, after an open menu has taken its own Escape. With row (needs-run; BL/driver/RELEASE-TRAIN.md:214; readers train)
- `87` The document.fonts.ready subscription is deleted, with O-247 and the RO loop in one (needs-run; BL/driver/RELEASE-TRAIN.md:215; readers train)
- `88` A :collapse="false" GlassDock runs no pane measurer. (needs-run; BL/driver/RELEASE-TRAIN.md:216; readers train)
- `89` No ResizeObserver callback reads layout in its delivery: the ten observers, the loop in (needs-run; BL/driver/RELEASE-TRAIN.md:217; readers train)
- `90` The morph writes only on a change (G-08, +13 −7). (needs-run; BL/driver/RELEASE-TRAIN.md:218; readers train)
- `35` A selected seat's ring is whole while the dock morphs: the morph clip leaves room on (needs-run; BL/driver/RELEASE-TRAIN.md:219; readers train)
- `195` Every dock target meets the coarse minimum: DockTrigger (17 px tall today), the (needs-run; BL/driver/RELEASE-TRAIN.md:220; readers train)
- `201` O-298: the #search field and the layers never share the stage (gaggle's field drawn (needs-run; BL/driver/RELEASE-TRAIN.md:221; readers train)
- `194` O-349 (2): the expanded dock at 360 to 430 never clips a control. With row 98. (needs-run; BL/driver/RELEASE-TRAIN.md:222; readers train)
- `98` O-271's remainder, and seat D's vertical dock first frame (2.45 px short of a round (needs-run; BL/driver/RELEASE-TRAIN.md:223; readers train)
- `183` O-361 L5: a dock seat's opacity and scale end on one clock. (needs-run; BL/driver/RELEASE-TRAIN.md:224; readers train)
- `198` O-337: dock seats shift 4 px when a popover opens. Read why first. (needs-run; BL/driver/RELEASE-TRAIN.md:225; readers train)
- `211` O-342 (9): no clipped label fragments under the collapsed seal mid-fold. Read on (needs-run; BL/driver/RELEASE-TRAIN.md:226; readers train)
- `177` LT-19: DockLayerGroup's switcher takes a tap on its third tab. BM-9 removes the (needs-run; BL/driver/RELEASE-TRAIN.md:227; readers train)
- `91` The dock's muted ink is a muted step, and dock control opacity runs on --duration-fast. (needs-run; BL/driver/RELEASE-TRAIN.md:228; readers train)
- `92` The backdrop sampler defers its first sample, and LabeledSwitch's plain-string label (needs-run; BL/driver/RELEASE-TRAIN.md:229; readers train)
- `93` On a coarse pointer the dock folds when the window blurs, and a touched Slider folds (needs-run; BL/driver/RELEASE-TRAIN.md:230; readers train)
- `95` The dock separator's square caps are rounded. (needs-run; BL/driver/RELEASE-TRAIN.md:231; readers train)
- `97` The dock layer paints no outline under programmatic focus, and DataTable's idle sort (needs-run; BL/driver/RELEASE-TRAIN.md:232; readers train)
- `99` A dock Select picked at 1440 does not hop 10 px on its first exit frame. (needs-run; BL/driver/RELEASE-TRAIN.md:233; readers train)
- `100` DockControl shape="tab" puts a gap between its icon and its word. (needs-run; BL/driver/RELEASE-TRAIN.md:234; readers train)
- `214` O-308 (6): the dock tabs' 300 ms sheen takes a token. O-353 (17)'s "300 ms gleam" is (needs-run; BL/driver/RELEASE-TRAIN.md:235; readers train)
- `193` O-292a 18: fourier's /equation play control. Read whose it is; if glass's, 44 px and (needs-run; BL/driver/RELEASE-TRAIN.md:236; readers train)
- `94` The reserve attribute: the 11.1.2 cure narrows the old selector to wrappers that hold a (needs-run; BL/driver/RELEASE-TRAIN.md:237; readers train)
- `128` O-395, the reserve attribute (needs-run; BL/driver/RELEASE-TRAIN.md:312; readers train)
- `N/dock-finger` A resting finger on a dock's other controls (needs-run; BL/design/slider-1112/LANDING.md:107; readers lanesB/train)
- `N/long-pager` A long pager at the coarse floor (needs-run; BL/design/ports-1112/LANDING.md:62; readers lanesB/train)
- `lane/B5` Lane brief B5 (needs-run; BL/driver/RELEASE-TRAIN.md:915; readers resume/train)
- `O:O-215` Boot long task 1471 ms at 390/4× CPU: the dock size read 230 ms, the scroll-port measure 109 ms, the luminance sample ... … (needs-run; BL/audit/INBOUND.md:190; readers inbound)
- `O:O-238` (1) After a click in a dock the layer (div.dock-layer.dock-run, tabindex="-1") keeps focus and matches :focus-visible ... … (needs-run; BL/audit/INBOUND.md:213; readers inbound)
- `O:O-243` A tap on a cross-origin iframe never reaches the host document, so tap-away cannot collapse the dock (390, touch: stays … (needs-run; BL/audit/INBOUND.md:218; readers inbound)
- `O:O-247` Adds to O-215 (the dock's forced layout at first mount), with the case that decides it. (1) GlassDock runs its pane ... … (needs-run; BL/audit/INBOUND.md:222; readers inbound)
- `O:O-256` Adaptive legibility flattens the dock's muted ink (from Gregg pass 26) (needs-run; BL/audit/INBOUND.md:231; readers inbound)
- `O:O-257` Dock controls fade opacity on --duration-normal (300 ms) (from Gregg pass 26) (needs-run; BL/audit/INBOUND.md:232; readers inbound)
- `O:O-271` REGRESSION in 11.0.1: dock rows overflow by 4 to 8 px on fourier (from value.js on 11.0.1 prod) (needs-run; BL/audit/INBOUND.md:246; readers inbound)
- `O:O-288` A touched Slider in a dock does not fold with the dock (from owner on daraksha) (needs-run; BL/audit/INBOUND.md:263; readers asks/inbound)
- `O:O-293` Four mount-time costs that make long frames (from value.js's trace of keyframes scene swaps) (needs-run; BL/audit/INBOUND.md:268; readers inbound; round 2: (a) is split out (O:O-293 (a)); row 92 carries (b) and (c))
- `O:O-298` Thirteen items against 11.0.1 as published, among them: Metric value weight 650 and labels in capitals; DataTable card … (needs-run; BL/audit/INBOUND.md:273; readers inbound)
- `O:O-299` (a) A sibling pinned dock cannot follow the main dock's collapse: a 140 px orphan through the morph and a 116 px jump ... … (needs-run; BL/audit/INBOUND.md:274; readers inbound)
- `O:O-308` Glass-owned cases by cause. (1) Under reduced motion a11y-overrides.css sets transition-duration: 0s !important, which … (needs-run; BL/audit/INBOUND.md:283; readers inbound)
- `O:O-337` Sixteen asks. Already booked and confirmed by a second measurer: SPRING-LINEAR-TAIL (O-311's spring tail, 2.45 % last ... … (needs-run; BL/audit/INBOUND.md:312; readers inbound; round 2: MetricStack's across arrangement is split out (O:O-337/metric-across))
- `O:O-292a` Eighteen rows and two confirmations, each placed. Ownership read from source: the text Button's ink is --button-accent … (needs-run; BL/audit/INBOUND.md:316; readers inbound)
- `O:O-342` Blocks color's bump (mkbabb/value.js#5) (from value.js adopting 11.0.1 in color) (needs-run; BL/audit/INBOUND.md:321; readers inbound; round 2: (7), the label slot, is split out)
- `O:O-354` 23 findings, 12 new. Broken: LT-1 /dock/dock-search throws at mount (useDockState.ts:403-415 calls addEventListener on … (needs-run; BL/audit/INBOUND.md:333; readers inbound; round 2: LT-6, LT-7, LT-15 and the reads are split out; LT-1 stays here; LT-16 and LT-17 are W-B.17's)
- `O:O-360b` Not reproduced in glass alone (from the diagnostic seat on O-360a (Opus; bl/ro-loop) (needs-run; BL/audit/INBOUND.md:342; readers inbound)
- `O:O-372` Typecheck and build clean on atlas's side; unit failures are its sparse checkout's; NO browser run made: the deck snap … (needs-run; BL/audit/INBOUND.md:359; readers inbound)
- `O:O-389` Exactly one square corner is glass's: .dock-separator has square caps, a 1 px bar with square ends in every open dock. … (needs-run; BL/audit/INBOUND.md:379; readers inbound)
- `O:O-391` WebKit gives nodes mounted while a stylesheet is still loading no box, so a ResizeObserver delivers them at 0x0; a ... … (needs-run; BL/audit/INBOUND.md:381; readers inbound)
- `O:O-413` Thirteen rows, each with steps. Seen on atlas's production: G4 (SegmentedTabs labels overlap when equal shares cannot ... … (needs-run; BL/audit/INBOUND.md:403; readers asks/inbound)
- `O:O-414` Seventeen asks, G1 to G17: the thumbless Slider in detail (with O-408: the fill's end under the finger, a fixed band 44 … (needs-run; BL/audit/INBOUND.md:404; readers asks/inbound)
- `O:O-418` Triage wf_776a1826-3da (audit/atlas-speed/triage.js): find the read from atlas's trace stacks, map it to master, 11.1.1 … (needs-run; BL/audit/INBOUND.md:408; readers inbound)
- `O:O-436` (1) A Playwright WebKit 26.5 page crash on hovering .control-surface: --control-surface-bg-hover (tokens/glass.css:263) … (needs-run; BL/audit/INBOUND.md:426; readers inbound)
- `O:G-RC1-6` atlas rc.1: two translucent color-mix() inputs in dock.css abort Playwright WebKit 26.5 (needs-run; BL/audit/INBOUND.md:453; readers inbound)
- `O:rc.1 dock notes` atlas rc.1 notes: a vertical dock's cross axis steps 44 to 72 px in one frame; a host translate on --dock-expand-t fails … (needs-run; BL/audit/INBOUND.md:456; readers inbound)
- `O:G-C1-1` atlas: a horizontal dock's close steps its width at both ends, production too (needs-run; BL/audit/INBOUND.md:483; readers inbound)
- `O:O-104 (14)` O-104 row 14: no pointer: coarse rung on DockTrigger and the tab DockControl (needs-run; BL/audit/O-104-TRIAGE.md:28; readers merge)
- `N/dock-safari` Dock-safari's 11.2.0 dock list (a) to (e) and the blur cure (dropped; BL/driver/resume/LIVE-2026-11-29.md:85; readers asks/lanesA/resume/train; was: "11.2.0's dock list from the hotfix (owed, with the dock lanes when they resume)": the softening while the dock moves (the blur cure), the …)
- `N/dock-frames-minors` Dock-frames residuals: Aurora's reduced-motion entrance, data-summary at mount (dropped; BL/design/dock-frames/ROOT.md:861; readers lanesA/train; was: "data-summary is stamped on mount: Not built" and "Aurora's entrance under reduced motion: Not changed: it still appears in one frame" …)
- `lanesA:dh/residuals` Dock hover 11.2.0 residuals: the along cells' rest-measured wait; a hover rule for a dock whose face is its persistent … (dropped; BL/design/dock-hover/ROOT.md (Round 5, For 11.2.0); readers lanesA; was: Listed for 11.2.0 by round 5; no train row, no driver names them (the second is "if anyone asks").)
- `lanesB:ports/unread` ports: reads left from source only (64a on a touch laptop holds a tapped dock open; 146's key in a hover dock can cancel … (dropped; BL/design/ports-1112/critique.md:303; readers lanesB; was: round 3 critic, read from source only; no lane or row takes them)

**B6, menus** — run `b6-menus`, order 8 in section 4.2. Script: new `bl-1121-menus.js` from brief B6 (RELEASE-TRAIN.md:952). Waits on: a free seat; base release/11.2.0's head.

- `64/b` a hover note's link by keyboard (needs-run; BL/driver/RELEASE-TRAIN.md:163; readers lanesB/train)
- `129` O-393, the menu's icon column (needs-run; BL/driver/RELEASE-TRAIN.md:313; readers train)
- `102` DropdownMenuItem has a gap between glyph and label, and shows aria-current="page". (needs-run; BL/driver/RELEASE-TRAIN.md:332; readers train)
- `206` O-347: the menu row marked aria-current="page" is inert by default. With row 102. (needs-run; BL/driver/RELEASE-TRAIN.md:333; readers train)
- `103` Command opens with its selected item in view. (needs-run; BL/driver/RELEASE-TRAIN.md:334; readers train)
- `104` An EasingPicker's seeded curve keeps its name. (needs-run; BL/driver/RELEASE-TRAIN.md:335; readers train)
- `105` A menu's icons share one column, and the check moves to the trailing side. (needs-run; BL/driver/RELEASE-TRAIN.md:336; readers train)
- `106` A Select opens within 100 ms to its first frame at 390 with 4x CPU. (needs-run; BL/driver/RELEASE-TRAIN.md:337; readers train)
- `108` A Select inside a Sheet on a phone names the field it sets. Its form (a sheet over a (needs-run; BL/driver/RELEASE-TRAIN.md:338; readers train)
- `109` A long Select at 390 does not open over the full viewport edge to edge. Read first. (needs-run; BL/driver/RELEASE-TRAIN.md:339; readers train)
- `192` O-292a 17: SelectContent bounded at 390 with its trigger in view. (needs-run; BL/driver/RELEASE-TRAIN.md:340; readers train)
- `190` O-292a 13: a floor on the Popover and menu plate's opacity, so text behind never reads. (needs-run; BL/driver/RELEASE-TRAIN.md:341; readers train)
- `175` LT-14: the Command list contains its scroll. (needs-run; BL/driver/RELEASE-TRAIN.md:342; readers train)
- `184` O-361 L6: a DropdownMenu plate is at its final place on its first painted frame. (needs-run; BL/driver/RELEASE-TRAIN.md:343; readers train)
- `186` O-363 (5): DataTable's sort button honours headerClass. (needs-run; BL/driver/RELEASE-TRAIN.md:344; readers train)
- `110` A pointer-opened Select's focused row paints under forced colours; --corner-shape-thumb (needs-run; BL/driver/RELEASE-TRAIN.md:345; readers train)
- `111` Name what DropdownMenu's click-open waits on, and cure it if it is a needless timer. (needs-run; BL/driver/RELEASE-TRAIN.md:346; readers train)
- `112` A PopoverTrigger nested inside a Tooltip keeps its anchor. (needs-run; BL/driver/RELEASE-TRAIN.md:347; readers train)
- `113` A liquid reveal's episode runs on the row's settle clock, and a new trigger starts a (needs-run; BL/driver/RELEASE-TRAIN.md:348; readers train)
- `114` A control nested in a select-style trigger takes the press state (read first). (needs-run; BL/driver/RELEASE-TRAIN.md:349; readers train)
- `115` MB-10: a panel never grows on a pick. (needs-run; BL/driver/RELEASE-TRAIN.md:350; readers train)
- `116` MB-27: options, triggers and field text compute to 16 px on a coarse pointer. (needs-run; BL/driver/RELEASE-TRAIN.md:351; readers train)
- `118` The Tooltip ignores non-keyboard focus. (needs-run; BL/driver/RELEASE-TRAIN.md:352; readers train)
- `119` CommandDialog forwards its attributes to its inner Command. (needs-run; BL/driver/RELEASE-TRAIN.md:353; readers train)
- `120` Every :has() rule carries a subject compound. (needs-run; BL/driver/RELEASE-TRAIN.md:354; readers train)
- `L6/LF13` LF-13, the light menu's dark band (needs-run; BL/driver/RELEASE-TRAIN.md:1249; readers lanesB/train)
- `RI/ink` Repin-ink route: menu row ink over a light page (needs-run; BL/driver/RELEASE-TRAIN.md:1264; readers lanesB/train)
- `lane/B6` Lane brief B6 (needs-run; BL/driver/RELEASE-TRAIN.md:952; readers resume/train)
- `O:O-336` pager-dots: the restyle (short pill, ends that shrink), with O-336's #count slot and --pager-text-ink (needs-run; BL/audit/INBOUND.md:311; readers inbound/lanesB)
- `BL-W-R.1-patch` W-R.1's moved-out cures: G2, G7, G8, K2 and O-225's paint (every `--focus-ring-shadow` reader to the outline recipe) (needs-run; BL/waves/W-R.1.md:11; readers blplan)
- `O:O-208` G2 Tooltip collision padding; G4 ToggleGroup bold/tint; G5 DockControl hover≈active, tab-seat height; G6 ... (from … (needs-run; BL/audit/INBOUND.md:183; readers inbound)
- `O:O-209` K1/K2 EasingPicker (hide-presets prop, seeded points keep their name, one curve per mode) → W-R.1; K4 Sheet handle has … (needs-run; BL/audit/INBOUND.md:184; readers inbound)
- `O:O-229` Unscoped :has() rules force a style pass on every DOM insertion: src/styles/glass/grasp.css:110, :132, :195, :199 have … (needs-run; BL/audit/INBOUND.md:204; readers inbound)
- `O:O-234` A PopoverTrigger nested inside a Tooltip loses the popover's anchor, so the panel is never positioned (it opened above … (needs-run; BL/audit/INBOUND.md:209; readers inbound)
- `O:O-237` useLiquidReveal (over useElementMorph): (a) it scales each axis by trigger over surface, so a small text plate blooming … (needs-run; BL/audit/INBOUND.md:212; readers inbound)
- `O:O-284` Icons in menus and triggers animate; a control nested in a trigger takes the press shrink (from owner on keyframes.babb.dev) (needs-run; BL/audit/INBOUND.md:259; readers asks/inbound)
- `O:O-309` Under forced colors a pointer-opened Select marks its focused row with nothing (the O-214 change adds outline: none; ... … (needs-run; BL/audit/INBOUND.md:284; readers inbound)
- `O:O-393` A checkable item (menu/DropdownMenuCheckboxItem.vue:45-51, data-indicator="wide", a 24 px .menu__indicator column ... … (needs-run; BL/audit/INBOUND.md:383; readers inbound)
- `O:O-399` A Select inside a Sheet opens its own phone sheet over the drawer and does not name the field it sets. Booked for ... … (needs-run; BL/audit/INBOUND.md:389; readers inbound)
- `O:O-412` Read and placed with an adversarial verify per group: audit/hassio-r13/PLACED.md. 11.1.2: LF-38 (= O-358), LF-40 (= ... … (needs-run; BL/audit/INBOUND.md:402; readers inbound)
- `O:O-416` K1 the spring tokens' linear() tails (--spring-dock 6.7x, --spring-present 9.6x, --spring-press 4.3x speed step into 1) … (needs-run; BL/audit/INBOUND.md:406; readers inbound)
- `O:O-425` (1) A Select's open in the sheet form (18 rows) takes 192 ms to its first frame at the median against a 100 ms aim: ... … (needs-run; BL/audit/INBOUND.md:415; readers inbound)
- `O:G-RC1-4` atlas rc.1: CommandDialog does not re-emit or declare leave-finished (needs-run; BL/audit/INBOUND.md:451; readers inbound)
- `O:G-RC1-5` atlas rc.1: LeaveFinishedDetail and LeaveKind reach no package entry (needs-run; BL/audit/INBOUND.md:452; readers inbound)
- `O:tracker sweep (5)` the tracker's sweep: the search engine (no floor, scattered letters outrank word starts, fuzzyMatch not exported) (needs-run; BL/audit/INBOUND.md:475; readers inbound)
- `O:G-D1` atlas: menu rows hold their places, no slide or scale (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `O:G-CH-1` atlas G-CH-1, with the tracker's search-engine item (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `O:G-CH-2` atlas G-CH-2 (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `O:MB-10` atlas: the growth on a pick and the exit shape (needs-run; BL/audit/INBOUND.md:485; readers inbound)
- `lanesB:repin-leave/relay-scroll` repin-leave: a re-lay and a carrying scroll set in the same frame still mix (the plate moves 30 px with its trigger); a … (dropped; BL/design/repin-leave/ROOT.md:350; readers lanesB; was: known gap since round 6; the guard refused its cell (SCROLL_N=2); no row or lane takes it)

**B10, controls** — run `b10-controls`, order 9 in section 4.2. Script: new `bl-1121-controls.js` from brief B10 (RELEASE-TRAIN.md:964). Waits on: a free seat.

- `153` The drag-morph release does not jump back. (needs-run; BL/driver/RELEASE-TRAIN.md:365; readers train)
- `174` LT-2 and LT-3: a Tabs drag ended by pointercancel returns to its starting tab; a (needs-run; BL/driver/RELEASE-TRAIN.md:366; readers train)
- `154` The sortable drop does not jump a further row. (needs-run; BL/driver/RELEASE-TRAIN.md:367; readers train)
- `155` ToggleGroup item's merged transition list. (needs-run; BL/driver/RELEASE-TRAIN.md:368; readers train)
- `156` The Button's press has one writer, and its squash is uniform. (needs-run; BL/driver/RELEASE-TRAIN.md:369; readers train)
- `157` O-328's single legs: Timeline, Progress, and the rest of its list. (needs-run; BL/driver/RELEASE-TRAIN.md:370; readers train)
- `197` O-337: the Timeline disc's hover tweens (a scale(1.08) cut today). (needs-run; BL/driver/RELEASE-TRAIN.md:371; readers train)
- `158` SortableHandle's default glyph; InfiniteScroll's end line and Timeline's pane get (needs-run; BL/driver/RELEASE-TRAIN.md:372; readers train)
- `173` O-353 (6): InfiniteScroll's first load reserves its rows (layout shift 0.453 today). (needs-run; BL/driver/RELEASE-TRAIN.md:373; readers train)
- `196` O-349 (7): useAnimatedNumber's element holds its final width (tabular figures, no (needs-run; BL/driver/RELEASE-TRAIN.md:374; readers train)
- `159` HandMark measures layout boxes, and a mark out of view runs no settling transform. (needs-run; BL/driver/RELEASE-TRAIN.md:375; readers train)
- `161` No accidental text selection on the dock, Slider, Tabs list or sortable handles. (needs-run; BL/driver/RELEASE-TRAIN.md:376; readers train)
- `N/hybrid-hover` Slider hover after a tap on a hover-capable touch screen (needs-run; BL/design/slider-1112/LANDING.md:97; readers lanesB/train)
- `lane/B10` Lane brief B10 (needs-run; BL/driver/RELEASE-TRAIN.md:964; readers resume/train)
- `O:O-230` (1) HandMark has no inset or offset, so an underline crosses descenders in every engine (the comma in "4,485", the y in … (needs-run; BL/audit/INBOUND.md:205; readers inbound)
- `O:O-285` Button squashes on press, not a uniform shrink (from keyframes round) (needs-run; BL/audit/INBOUND.md:260; readers inbound)
- `O:O-312` The drag-morph release. SegmentedTabs dragged onto another tab settles, rests 230 ms, jumps back to the old tab (88 px … (needs-run; BL/audit/INBOUND.md:287; readers inbound)
- `O:O-315` The sortable drop. At release the parted rows jump a further row (57 px) and glide back over 240 ms; the ghost's glass … (needs-run; BL/audit/INBOUND.md:290; readers inbound)
- `O:O-322` A shared class's transition replaces the control's list (from animation audit (O-305)) (needs-run; BL/audit/INBOUND.md:297; readers inbound)
- `O:O-323` The Button's press has two writers (from animation audit (O-305)) (needs-run; BL/audit/INBOUND.md:298; readers inbound)
- `O:O-328` Single legs, each a line or two (from animation audit (O-305)) (needs-run; BL/audit/INBOUND.md:303; readers inbound)
- `O:O-334` Faults no wave owns. (a) The frost of every floating surface is missing for most of its fade: absent until opacity 0.98 … (needs-run; BL/audit/INBOUND.md:309; readers inbound; round 2: (c) and (d) cite W-B.17's new-row numbers, which were never given: they ride W-B.17/new-3 and W-B.17/new-11 (dropped, to the booking seat); (f) is O:O-334 (f) (BM-4))
- `O:O-339` His words, by frame. [47] keyframes: "hovering over a pane introduces a strange cirucalar specular item. communicate ... … (needs-run; BL/audit/INBOUND.md:314; readers asks/inbound)
- `O:O-385` (a) Carousel's v-model:active is one-way: the model is read once (carousel/useCarousel.ts), so a PagerDots bound to the … (needs-run; BL/audit/INBOUND.md:375; readers inbound)
- `O:R-384` atlas: segmented tabs' option radius (needs-run; BL/audit/INBOUND.md:485; readers inbound)
- `studentsafety/5` DarkModeToggle's v-bind="{ ...forwardedAttrs, ...press.handlers }" overwrites a wrapper's onPointerdown, onPointerup, … (needs-run; BL/driver/consumer-studentsafety-2026-11-10.md:29; readers merge)
- `slider/right-press-value` A press of any button but the main one moves a Slider's value through reka in both engines, and in WebKit that slide … (needs-run; BL/design/slider-press/critique.md (round 1, 15:30); readers merge)
- `slider/liquid-fill-comment` The comment at liquid-fill.css:48-51 says the tint tweens on the fast clock; after slider-press the slider's paint rides … (needs-run; BL/design/slider-press/critique.md (round 1, 15:30); readers merge)
- `N/dragvel` useDragVelocity's stale header comment (dropped; BL/design/slider-1112/LANDING.md:110; readers lanesB/train; was: useDragVelocity's header comment still describes the fill's stretch; routed to "a later cleanup" …)
- `lanesA:dr/G-HF-CAR-1` Dock-rail G-HF-CAR-1: a deck row for 11.2.x (WebKit travel-scale reversals with atlas's wheel) (dropped; BL/design/dock-rail/r1/ROOT.md:166; readers lanesA; was: The brief said to record it as a deck row for 11.2.x; it is recorded only in dock-rail ROOT (still stands at b172fbfed). No train row, no …)
- `O:O-121` RETIRE glass's K-1 compensation 9d93e6097 (useDragMorph.ts release handler: if (!spring.settled && spring.value === ... … (dropped; BL/audit/INBOUND.md:101; readers inbound; was: retire glass's K-1 compensation 9d93e6097 once the U lane retires; disposition 'placed: U lane retires before landing; 10.2.0 carries it'. …)
- `O:tracker primary Button hover` the tracker's sweep: the primary Button's hover shows no change on a host --primary fill (dropped; BL/audit/INBOUND.md:475; readers inbound; was: named at the end of the tracker's sweep; no booking in INBOUND, the train or W-I.8)
- `git/branch/bank-segmented-tabs-8.0.2` bank/segmented-tabs-8.0.2: an idle 8.0.2 seat's uncommitted fixes, banked 11-16 (dropped; BL/driver/resume/totality/census-git.txt:43; readers git; was: 67f8f34cf (11-16) banks a tree idle since 2026-08-11 (parent e73ec80c0, the 8.0.0 publish); pushed. 8.0.2 was never tagged (tags v8.0.0, …)

**B9, rings** — run `b9-rings`, order 10 in section 4.2. Script: new `bl-1121-rings.js` from brief B9 (RELEASE-TRAIN.md:958). Waits on: a free seat.

- `59` The chip's contrast measured at 4.5:1. (needs-run; BL/driver/RELEASE-TRAIN.md:158; readers train)
- `64/d` the selected tab pill against its track (needs-run; BL/driver/RELEASE-TRAIN.md:163; readers lanesB/train)
- `146/rings` Row 146's two rings under 3:1 (the fill side and the light palette) (needs-run; BL/driver/RELEASE-TRAIN.md:164; readers lanesB/train)
- `137` O-225: every focus ring still painted through --focus-ring-shadow moves to the outline (needs-run; BL/driver/RELEASE-TRAIN.md:355; readers train)
- `138` A focus ring follows the control's radius. (needs-run; BL/driver/RELEASE-TRAIN.md:356; readers train)
- `139` The scroller and SegmentedTabs take glass's ring at 3:1, and a pointer-opened dock list (needs-run; BL/driver/RELEASE-TRAIN.md:357; readers train)
- `140` Focus rings on the dock and form controls reach 3:1, read over a tinted card and a dark (needs-run; BL/driver/RELEASE-TRAIN.md:358; readers train)
- `141` The light glass Dialog's words read 4.5:1. (needs-run; BL/driver/RELEASE-TRAIN.md:359; readers train)
- `142` A disabled Switch's thumb plate, shadow and face recede. (needs-run; BL/driver/RELEASE-TRAIN.md:360; readers train)
- `143` The light-theme Chip's border, fill and shadow stack (tokens only); an icon Chip's (needs-run; BL/driver/RELEASE-TRAIN.md:361; readers train)
- `144` A quiet Button paints a state for aria-pressed, and sort headers get a hover. The dock (needs-run; BL/driver/RELEASE-TRAIN.md:362; readers train)
- `145` One step between Badge sm and md; disabled and destructive ink; muted ink on Chip (needs-run; BL/driver/RELEASE-TRAIN.md:363; readers train)
- `147` Under reduced motion a pressed Button's fill step is legible. (needs-run; BL/driver/RELEASE-TRAIN.md:364; readers train)
- `lane/B9` Lane brief B9 (needs-run; BL/driver/RELEASE-TRAIN.md:958; readers resume/train)
- `O:O-225` The remaining readers of --focus-ring-shadow (Slider track and thumb, SortableList handle, popover content, .input-bar … (needs-run; BL/audit/INBOUND.md:200; readers inbound)
- `O:O-287` Chip, light theme, reads heavy (from keyframes round) (needs-run; BL/audit/INBOUND.md:262; readers inbound)
- `O:O-355` G-1 a Tooltip nested between Popover and PopoverTrigger loses the popover's anchor (renders at y -404). G-2 ... (from … (needs-run; BL/audit/INBOUND.md:334; readers inbound; round 2: G-9's de-duplication option is split out (O:O-355 G-9))
- `O:O-382` O-382 (a) an icon-shaped Chip squeezes its glyph (row 143) and (c) a static Chip ignores tone ((b) is T-17's) (needs-run; BL/audit/INBOUND.md:370; readers inbound)
- `O:O-397` A square focus ring around a rounded control: the first control of atlas's closed filter drawer at 360x740 light ... … (needs-run; BL/audit/INBOUND.md:387; readers inbound)
- `O:G-SD1` whether the pill Chip's border reads --glass-accent (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `O:O-104 (1)(2)` O-104 rows 1 and 2: the slider's focus ring at 30 % alpha (1.91:1) and the dock ring's 48 % mix, each under 3:1 (needs-run; BL/audit/O-104-TRIAGE.md:15-16; readers merge)
- `210/fc` Row 210's forced-colours half (CSP15) (dropped; BL/driver/RELEASE-TRAIN.md:247; readers lanesB/train; was: ports' 146 routes it to "row 210's lane"; the slider lane says it "has no owner" (docs/tranches/BL/design/slider-1112/LANDING.md:96); no …)
- `lanesB:specular/r4-N1` specular round 4 N1: on a touch screen under reduced motion a press moves a glass Button 19 to 22 levels in dark and 2 to … (dropped; BL/design/specular/critique.md:693; readers lanesB; was: the critic: "the release seat should choose whether light carries the hover step too"; ROOT.md:109 still says 'rest + one step' for both; …)

**Surfaces for 11.2.1** — run `surfaces-1121`, order 11 in section 4.2. Script: new `bl-1121-surfaces.js` (no brief letter; written from surfaces-1112/ROOT.md:81 and r2a/ROOT.md:192-194). Waits on: a free seat; the orchestrator's rulings on 64 (c) with LF-9 and on 218 (a) (section 4.4).

- `64/c` a Sheet sampling twice (needs-run; BL/driver/RELEASE-TRAIN.md:163; readers lanesB/resume/train)
- `218/a` a live-backdrop GlassDock in a shadow root walks elements when no canvas path exists (needs-run; BL/driver/RELEASE-TRAIN.md:174; readers lanesB/train)
- `69` The Dialog's Close paints above the body and stays in view while the body scrolls. (needs-run; BL/driver/RELEASE-TRAIN.md:182; readers lanesB/train)
- `73` MB-15: ExpandableContainer's cut. (needs-run; BL/driver/RELEASE-TRAIN.md:185; readers train)
- `74` MB-16: Accordion and Collapsible tween their height with the head still. Also the (needs-run; BL/driver/RELEASE-TRAIN.md:186; readers train)
- `181` O-356: a glass surface at level 0 (glass-opaque, Card's opaque tier, the Configurator's (needs-run; BL/driver/RELEASE-TRAIN.md:187; readers train)
- `84` The Card's static mode keeps the plate's warmth. (needs-run; BL/driver/RELEASE-TRAIN.md:188; readers train)
- `160` A glass control inside a glass plate drops its own backdrop sampling, keeping fill and (needs-run; BL/driver/RELEASE-TRAIN.md:189; readers train)
- `170` O-353 (10): the Dialog's blur layer does not repaint through its open (needs-run; BL/driver/RELEASE-TRAIN.md:190; readers train)
- `185` O-363 (4): a resting, non-interactive Card runs no box-shadow or border-colour (needs-run; BL/driver/RELEASE-TRAIN.md:193; readers train)
- `82` The Card's condensing header glides the title's offset. (needs-run; BL/driver/RELEASE-TRAIN.md:196; readers train)
- `83` CardHeader arms its scroll trigger only when shrink is set. (needs-run; BL/driver/RELEASE-TRAIN.md:197; readers train)
- `78` sheet-animate's out leg holds its faded end and carries the frost. The halo is row 28's. (needs-run; BL/driver/RELEASE-TRAIN.md:198; readers train)
- `79` LabeledField's error line enters and leaves on the disclosure tween. (needs-run; BL/driver/RELEASE-TRAIN.md:199; readers train)
- `80` The Toaster anchors bottom positions to the bottom on phones (a). (f) is read with (needs-run; BL/driver/RELEASE-TRAIN.md:200; readers train)
- `81` The Toaster's stack moves on a measured move, and a swipe applies from the press point. (needs-run; BL/driver/RELEASE-TRAIN.md:201; readers train)
- `66` The Sheet rows of value.js's review, without the new prop (M-19). (needs-run; BL/driver/RELEASE-TRAIN.md:202; readers train)
- `72` MB-14: an open Sheet paints above every glass dock. (needs-run; BL/driver/RELEASE-TRAIN.md:184; readers lanesB/train)
- `189` O-292a 10: in light the glass and control fills take the ground's hue. Read the token (needs-run; BL/driver/RELEASE-TRAIN.md:204; readers train)
- `L6/R01` O-297a R-01, the Accordion's tall open (needs-run; BL/driver/RELEASE-TRAIN.md:1249; readers train)
- `L6/LF9` LF-9, a glass Sheet's lens without anchor positioning (needs-run; BL/driver/RELEASE-TRAIN.md:1249; readers train)
- `L6/O341pad` O-341, the disclosure row's inline padding (needs-run; BL/driver/RELEASE-TRAIN.md:1249; readers lanesB/train)
- `N/nonmodal-focus` Non-modal overlay steals focus back at unmount (needs-run; BL/design/surfaces-1112/LANDING.md:37; readers lanesB/train)
- `N/ssr` Server render of an open Dialog or Sheet throws (needs-run; BL/design/surfaces-1112/LANDING.md:38; readers lanesB/train)
- `surfaces/not-reached` surfaces: B4 rows not reached (69, 73, 74, 82, 83, 84, 160, 181, 170, 185, 78 to 81, 66; reads 187, 77, 189; clocks 182, 180) (needs-run; BL/design/surfaces-1112/ROOT.md:81; readers lanesB)
- `O:O-100` O-100 R-2: CardHeader's shrink hysteresis and scroll anchoring loop on .card-scroll-host, which authors no overflow-anchor (R-1 is O-350's; R-3 rides W-0.1) (needs-run; BL/audit/INBOUND.md:63; readers inbound; round 1: R-2 (overflow-anchor: none on .card-scroll-host) is a band-0 one-line defect not on release/11.2.0 (scroll.css:40-48; 0 hits under src); R-1 is O-350's (b11-reduced); R-3 rides W-0.1)
- `O:O-213` (1) .configurator-shell min-inline-size: min(20rem, 100%) ignores the shell's own margins (320 in a 313 column) → ... … (needs-run; BL/audit/INBOUND.md:188; readers asks/inbound; round 2: half (1), the shell floor, was never built (INBOUND.md:211; configurator/styles.css:72 on b172fbfed still reads min-inline-size: min(20rem, 100%)); half (2), the overlay cap, shipped with O-212 as 3235cd3a7 in v11.0.2, not v11.0.1)
- `O:O-319` Disclosure. (a) An accordion or collapsible reversed mid-motion restarts from the far end: the content flashes empty or … (needs-run; BL/audit/INBOUND.md:294; readers inbound)
- `O:O-320` The Toaster. (a) When a toast arrives or leaves, the others jump 113 to 249 px in one frame; Chromium, WebKit and touch … (needs-run; BL/audit/INBOUND.md:295; readers inbound)
- `O:O-326` The Card's condensing header (from animation audit (O-305)) (needs-run; BL/audit/INBOUND.md:301; readers inbound)
- `O:O-338` A Card holding moving content loses more than half its frame rate (from daraksha's page cards) (needs-run; BL/audit/INBOUND.md:313; readers inbound; round 2: its first half is row 84 (static mode keeps the warmth, in this lane); the page-sized plate ruling (owner) and the ruled variant (booking seat) are split out)
- `O:O-337a` Five small asks, each measured. A glass Button inside a glass Card blurs again (17.75 px inside 16 px; three blur ... … (needs-run; BL/audit/INBOUND.md:319; readers inbound; round 2: SegmentedTabs' link mode is split out (O:O-337a/segmented-links))
- `O:O-341` Supersedes O-339's first placement. keyframes, fourier and color are on 10.1.3; daraksha on 11.0.1. Corrections: frame … (needs-run; BL/audit/INBOUND.md:320; readers asks/inbound; round 2: (7), (10) and (12) are split out; (8)'s slider rows ride the slider lanes)
- `O:O-356` An opaque glass surface keeps its backdrop filter (from fourier's cure seat) (needs-run; BL/audit/INBOUND.md:335; readers inbound)
- `O:O-358` A new consumer class: glass inside a host app's shadow roots. (1) Modal Dialog and Sheet: reka's hideOthers unwraps one … (needs-run; BL/audit/INBOUND.md:337; readers inbound; round 2: (2), (3), (5) and the harness page are split out; (6) rides O:O-348 (6))
- `O:O-379` (a) LabeledField's error line mounts and unmounts by v-if with no tween: the line vanishes and the field's height drops … (needs-run; BL/audit/INBOUND.md:366; readers inbound)
- `O:O-377a` LF-1 geometry in rem against the page root (a 14px root draws everything at 87.5 %). LF-2 a Chip past 32 px is not a ... … (needs-run; BL/audit/INBOUND.md:374; readers inbound; round 2: LF-1 and LF-5 are split out; LF-6 rides O:O-358 (2))
- `O:O-388` O-388 (a) to (d) and (f): the Toaster's phone anchor, HandMark and the SegmentedTabs indicator under an ancestor scale, Chip shape=icon, a toast's close control ((e) is T-17's) (needs-run; BL/audit/INBOUND.md:378; readers inbound)
- `O:O-440` Placed in driver/glass-11.1.1-scope.md, section "atlas's phone rows (O-440)". Most join rows already placed: 11.1.1 ... … (needs-run; BL/audit/INBOUND.md:430; readers inbound)
- `O:G-C1-6` atlas: DataTable's narrow cards grow 104 to 107 px at 390 (needs-run; BL/audit/INBOUND.md:483; readers inbound)
- `O:MB-15 inline half` atlas: MB-15's inline-size half (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `lanesA:ar/N1` atlas-rows-1112 N1: a body with scroll range stops GL-18's reveal (narrow form is the orchestrator's call) (dropped; BL/design/atlas-rows-1112/critique-sci.md:630; readers lanesA; was: Round 4 critic: ROOT should name the condition; a narrow form (take the body only when its scrollport is no larger than the root's) is the …)
- `O:O-277` Readings and one proposal: (a) "the scroll bars on each viz flash": atlas is checking whether a glass dock run or Table … (dropped; BL/audit/INBOUND.md:252; readers asks/inbound; was: (a) atlas reads its own scroll bars; (b) 'a Sheet reading owed in real Safari' (a tall empty area above the filter drawer's title, Safari …)

**Sheets for 11.2.1** — run `sheets-1121`, order 12 in section 4.2. Script: new `bl-1121-sheets.js`. Waits on: MB-08 on release/11.2.0.

- `180` The side Sheet's open: its travel runs on the compositor from the same preset and opens (needs-run; BL/driver/RELEASE-TRAIN.md:180; readers train)
- `187` O-363 (1) and (2): at 390 the leaving sheet stalls as a 100 px stub and animates width. (needs-run; BL/driver/RELEASE-TRAIN.md:181; readers train)
- `182` O-361 L3: every script spring starts its clock on its first painted frame, never at (needs-run; BL/driver/RELEASE-TRAIN.md:191; readers train)
- `77` The side sheet without GPU raster. Read first: name what paints. (needs-run; BL/driver/RELEASE-TRAIN.md:203; readers train)
- `169` O-353 (9): no full-page blur layer or per-frame paint during a Slider drag (needs-run; BL/driver/RELEASE-TRAIN.md:252; readers lanesB/train)
- `D15` detents.patch and O-353 (8)'s flick halves (needs-run; BL/driver/RELEASE-TRAIN.md:824; readers lanesA/train)
- `L6/G1` O-434 G-1's two contexts (MB-09) (needs-run; BL/driver/RELEASE-TRAIN.md:1249; readers train)
- `L6/foot` CLASSIFY row 39's foot-dock seating read (O-352) (needs-run; BL/driver/RELEASE-TRAIN.md:1249; readers train)
- `N/sheet-wheel` The sheet's wheel listener on modal sheets (needs-run; BL/design/sheet-rows/LANDING.md:92; readers lanesB/train)
- `N/armed-ctx` Row 167's armed press and a context menu (needs-run; BL/design/sheet-rows/LANDING.md:96; readers lanesB/train)
- `O:O-349` (1) SheetContent [F08, F09]: the open is a script slide of 650 to 710 ms with 15 to 21 dropped frames (longest 50 to 60 … (needs-run; BL/audit/INBOUND.md:328; readers inbound; round 2: (1)'s swipe to dismiss rides O:O-348 (6))
- `O:O-353` New: (1) Playwright WebKit 2311 crashes at load on nested color-mix() (daraksha, gaggle; atlas pins 2287); real Safari … (needs-run; BL/audit/INBOUND.md:332; readers inbound)
- `O:O-361` L1 the blanket reduced-motion rule in a11y-overrides.css sets every animation and transition to about 0: a cut, and a ... … (needs-run; BL/audit/INBOUND.md:343; readers inbound)
- `O:O-363` Adoption read: on 11.0.2, WebKit 2311 loads 12 of 12 first screens (both roles, 1440 and 390), where 11.0.1 crashed; ... … (needs-run; BL/audit/INBOUND.md:347; readers inbound)
- `O:O-441` 11.1.1 cures MB-09, MB-10's snap-back, MB-12, MB-08's stub and one-frame exit and MB-15's cut, in both engines. Open ... … (needs-run; BL/audit/INBOUND.md:431; readers inbound)
- `O:G-MB128-2` atlas hotfix: in Playwright WebKit at 390 a finger tap on a modal's scrim does not close it (needs-run; BL/audit/INBOUND.md:471; readers inbound)
- `O:G-R2-1` atlas O45-W0 group 3 (first relay) (needs-run; BL/audit/INBOUND.md:483; readers inbound)
- `O:G-CH-3` atlas: a sheet's field above the iOS keyboard (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `O:HA WebKit 390 sheet reading` Home Assistant: the WebKit reading at 390 of the house's bottom detented opaque sheet (needs-run; BL/audit/INBOUND.md:500; readers inbound)
- `lanesB:sheet-rows/frost-sampler` sheet-rows: in WebKit's fastest slide frames the frost sampler's box reads 2.2 to 4.2 px ahead of the plate (dropped; BL/design/sheet-rows/ROOT.md:144; readers lanesB; was: a residual since round 6, not read in paint; no row)
- `bj-fm-w7a` FM W7(a) SHEET-EXIT-CLOCK: a brisker exit register vs one clock both ways (dropped; BJ/waves/BAND-FEEDBACK-MOTION.md:391; readers bj; was: no BK or BL row names it; PORT maps only the wave; master's sheet now runs per-leg presets (src/components/sheet/detents/use.ts:174, :299), …)
- `bj-fm-w7b` FM W7(b) SPRING-ARM-FROZEN: springPreset/placement captured once at setup (dropped; BJ/waves/BAND-FEEDBACK-MOTION.md:398; readers bj; was: no BK or BL row names it; the cited sites have moved: DialogContent.vue on master carries no springPreset prop, side sheets live in …)
- `bj-fm-w7c` FM W7(c) OFF-SCRIM-COHERENCE: an off-motion side sheet's scrim keeps the clocked fade (dropped; BJ/waves/BAND-FEEDBACK-MOTION.md:403; readers bj; was: no BK or BL row names it; master's ModalOverlay.vue:81 still applies sheet-animate whenever opacity is null)
- `bj-fm-w7d` FM W7(d) SHEET-PAINT-HOLES: center springPreset and motion-off stories, stage stacking probe, Safari pass (also ledger … (dropped; BJ/waves/BAND-FEEDBACK-MOTION.md:407; readers bj; was: no BK or BL row names the two stories or the stacking probe; the Safari half matches #39c (docs/tranches/BL/LEDGER.md:104) in W-A.6; …)
- `O:O-216` Detented side sheets stop scrolling in Firefox. 3c703c282 (grabber on block-edge sheets only) leaves grid-template-rows … (dropped; BL/audit/INBOUND.md:191; readers inbound; was: gripless detented side sheet stops scrolling in Firefox; placed 'u/dp intake', but the u/dp fix e8618e283 is in neither release/11.2.0 nor …)
- `O:O-405` Sheets on a phone: "as you scroll on mobile the half screen popups are not smooth or performant". 11.1.1 moves a ... … (dropped; BL/audit/INBOUND.md:395; readers asks/inbound; was: 'scrolling inside an open sheet is not yet measured. Placed after the split'; triage-1119/PLACED.md has no row for it and no lane measures …)

**B11, reduced motion** — run `b11-reduced`, order 13 in section 4.2. Script: new `bl-1121-reduced.js` from brief B11 (RELEASE-TRAIN.md:970). Waits on: a free seat.

- `162` O-350's rest: view-transition's reduced block. If it is not green by its cut, it (needs-run; BL/driver/RELEASE-TRAIN.md:377; readers train)
- `171` O-353 (16): view transitions on one clock. (needs-run; BL/driver/RELEASE-TRAIN.md:378; readers train)
- `163` An OS colour-scheme flip finishes in one frame (today one long task of 51 to 68 ms). (needs-run; BL/driver/RELEASE-TRAIN.md:379; readers train)
- `L5` O-350's reduced-motion half (row 162) owned by B11 (needs-run; BL/driver/RELEASE-TRAIN.md:1248; readers bm/lanesA/train)
- `RI/fades` Repin-ink route: reduced fades over 150 ms (needs-run; BL/driver/RELEASE-TRAIN.md:1264; readers lanesB/train)
- `lane/B11` Lane brief B11 (needs-run; BL/driver/RELEASE-TRAIN.md:970; readers resume/train)
- `O:O-350` (1) Reduced motion cuts everywhere, and a consumer cannot override it: a11y-overrides.css:46-52 sets ... (from atlas's … (needs-run; BL/audit/INBOUND.md:329; readers inbound; round 2: (6), the mouse-drag path, is split out (O:O-350 (6)))
- `O:O-400` An OS colour-scheme flip runs one long task of 51 to 68 ms (2 to 6 frames dropped) while glass surfaces re-resolve ... … (needs-run; BL/audit/INBOUND.md:390; readers inbound)
- `O:G-MB128-1` atlas hotfix: a modal sheet has no fade under reduced motion (restates R-131) (needs-run; BL/audit/INBOUND.md:470; readers inbound)
- `RI/comment` Repin-ink route: sheet-animate's unbacked 150 ms comment (dropped; BL/driver/RELEASE-TRAIN.md:1264; readers lanesB/train; was: "The 11.1.2 close corrects the comment or reads the clock"; no close lane ran; a11y-overrides.css:23-24 on release/11.2.0 still states the …)
- `lanesB:repin-ink/should-fix` repin-ink round 2 should-fix 1 and 4 to 7 (where the shortcut rises, the space-sheet ambient, the S8 scope line, … (dropped; BL/design/repin-ink/critique.md:189; readers lanesB; was: the lane landed at 07:11 (952126cf2) and the record was not amended; the two 'name it' items (the submenu for the minor, the fade-less …)
- `lanesB:specular/disabled-cut` specular: a disabled held state still cuts (transition: none) (dropped; BL/design/specular/ROOT.md:346; readers lanesB; was: named in 'Not run', as on v11.1.1; no row)
- `Q-7` The Dialog's fade under Reduce Motion: the shared 200 ms hold, or P6's 150 ms. (routed; BL/driver/RELEASE-TRAIN.md:839; readers train)

**B12, the demo** — run `b12-demo`, order 14 in section 4.2. Script: new `bl-1121-demo.js` from brief B12 (RELEASE-TRAIN.md:976). Waits on: a free seat.

- `165` The demo serves a real icon set and answers 404 for missing assets; the Substrates tile (needs-run; BL/driver/RELEASE-TRAIN.md:380; readers lanesA/train)
- `166` The demo rebuild's library rows not listed above, each read against INBOUND before it (needs-run; BL/driver/RELEASE-TRAIN.md:381; readers lanesA/train)
- `lane/B12` Lane brief B12 (needs-run; BL/driver/RELEASE-TRAIN.md:976; readers resume/train)
- `O:O-369` Thirteen points: two pages unreadable (paper-glass, buttons); the demo's own docks have no collapse state and do not ... … (needs-run; BL/audit/INBOUND.md:354; readers asks/inbound)
- `O:O-390` (a) W1: in dark, the Blob's --blob-shadow-color (tokens/shadow.css:108-109) is a color-mix whose two arms are both ... … (needs-run; BL/audit/INBOUND.md:380; readers inbound)
- `O:O-428` (1) "glass.babb.dev has an error, communicate" (frame: only a compass glyph in a faint dark circle); clarified 23:18: ... … (needs-run; BL/audit/INBOUND.md:418; readers asks/inbound)
- `lanesA:demo/P17-next` Demo P17 close: owed live reads and the next pass's list (dropped; BL/design/demo-site/build/P17-close-verify.md (Owed); readers lanesA; was: Owed after deploy: cold first paint of / and /data/metric, a cold Code press at 390, two Dialog arrival captures. Next pass: one …)

**11.2.1 release seat** — run `release-1121`, order 15 in section 4.2. Script: none; a release seat. Waits on: 11.2.0 `latest` and the 11.2.1 lanes landed.

- `version/11.2.1` glass-ui 11.2.1, the remainder patch (needs-run; BL/driver/RELEASE-TRAIN.md:473; readers asks/train)

### 2.5 The first minor after 11.2.0 (B16, B17)

**B16 and B17: the first minor after 11.2.0** — run `b16-next-minor`, order 21 in section 4.2. Script: new B16 `bl-m1-api.js` and B17 `bl-m1-avatar-stack.js`, from the briefs `records-1204` copies into RELEASE-TRAIN.md. Waits on: master after 11.2.0 merges, and the two briefs on disk (`records-1204`, step 1).

- `O:O-381` (a) DialogContent has no scrim weight: ModalOverlay always paints the one scrim (dialog/ModalOverlay.vue:80); a host ... … (needs-run; BL/audit/INBOUND.md:368; readers inbound)
- `O:O-395` src/components/dock/styles/dock.css:260 sets pointer-events: none on any element with a bare [data-reserve] attribute, … (needs-run; BL/audit/INBOUND.md:385; readers inbound)
- `O:O-437` (1) "the currently selected text container needs to be more rounded--glass-ui should handle this--communicate to our ... … (needs-run; BL/audit/INBOUND.md:427; readers asks/inbound)
- `131` O-341's screen-reader-only title prop and the Close redesign (routed; BL/driver/RELEASE-TRAIN.md:315; readers train)
- `133` O-381 (a), a scrim prop on the dialog family (routed; BL/driver/RELEASE-TRAIN.md:317; readers train)
- `134` O-390 (c): FourierField says when it cannot paint (routed; BL/driver/RELEASE-TRAIN.md:318; readers train)
- `M-16` AvatarStack, with LF-30's first half: it seats in a DockControl. hassio-r14/PLACED.md:7 (routed; BL/driver/RELEASE-TRAIN.md:442; readers train)
- `M-17` A floating Card's room corner. Its name is set by its design seat. (routed; BL/driver/RELEASE-TRAIN.md:443; readers train)
- `M-18` The Tooltip's collision padding as a prop (default 16). (routed; BL/driver/RELEASE-TRAIN.md:444; readers train)
- `M-19` A screen-reader-only title prop on Sheet and Dialog, and the Close redesign. (routed; BL/driver/RELEASE-TRAIN.md:445; readers train)
- `M-20` A scrim weight on the dialog family. (routed; BL/driver/RELEASE-TRAIN.md:446; readers train)
- `M-21` FourierField says when it cannot paint (an attribute and an event). (routed; BL/driver/RELEASE-TRAIN.md:447; readers train)
- `M-23` The reserve attribute's dock-owned name (the old one stays until 12.0.0). (routed; BL/driver/RELEASE-TRAIN.md:449; readers train)
- `lane/B16` Lane brief B16 (routed; BL/driver/RELEASE-TRAIN.md:1014; readers train)
- `lane/B17` Lane brief B17 (routed; BL/driver/RELEASE-TRAIN.md:1014; readers train)
- `O:O-431` LF-55 an AvatarStack (two sites: the dock's faces, People's group row); LF-23 and LF-24 amended (windows on tracks ... … (routed; BL/audit/INBOUND.md:421; readers inbound)

### 2.6 11.3.0, the dock-redesign minor

**B19, the tenth dock pass and rulings-10** — run `b19-dock-pass-10`, order 18 in section 4.2. Script: new `dock-pass-10.js` and `dock-rulings-10.js` (B19, RELEASE-TRAIN.md:1048). Waits on: a seat after 11.2.0's lanes (L8); the reading may start before the master merge.

- `T-1` W-I.8, the dock redesign on bl/dock/wi8 (254b3f501, ninth pass). The tenth pass runs H1 (needs-run; BL/driver/RELEASE-TRAIN.md:484; readers blplan/git/lanesA/train)
- `T-2` Rulings-10, and question 26 with the tenth pass's count. On code lines the release (needs-run; BL/driver/RELEASE-TRAIN.md:485; readers train)
- `L8` the three later releases' fallback (needs-run; BL/driver/RELEASE-TRAIN.md:1254; readers train)
- `lane/B19` Lane brief B19 (needs-run; BL/driver/RELEASE-TRAIN.md:1048; readers resume/train)
- `O:tracker sweep (1)(2)` the tracker's sweep: a shape="tab" seat set in the run loses its content size when current; worded runs cut the last word … (dropped; BL/audit/INBOUND.md:475; readers inbound; was: design/dock-hover/FROM-TRACKER.md; not in W-I.8's LEDGER.md or RULINGS-9 (RULINGS-9:971 sets tab seat height only) and no train row)
- `199` O-337a: .dock-tab-button sizes a direct svg to the dock's glyph token and owns its gap. (routed; BL/driver/RELEASE-TRAIN.md:285; readers train)
- `T-6` O-430 items 3, 11 (a) and (c), and 12. (routed; BL/driver/RELEASE-TRAIN.md:489; readers train)
- `T-7` The DM inputs: the cut cap on the box, two-axis growth, a pill strip in a dock, dwell (routed; BL/driver/RELEASE-TRAIN.md:490; readers train)
- `T-8` MB-21: a dock in the flow keeps one box (a hard cell, atlas's films as its witness). (routed; BL/driver/RELEASE-TRAIN.md:491; readers bm/train)
- `T-9` O-383 (2) and (4), and the snap. (routed; BL/driver/RELEASE-TRAIN.md:492; readers train)
- `T-10` The control under the pointer stays put, and the dock has one cross extent in both (routed; BL/driver/RELEASE-TRAIN.md:493; readers train)
- `T-11` The stage-dock composition, keepOpen on DropdownMenu, fold on release, and a (routed; BL/driver/RELEASE-TRAIN.md:494; readers train)
- `T-13` The owner's dock words: motion (O-407), padding and glyphs (O-409), contextual controls (routed; BL/driver/RELEASE-TRAIN.md:496; readers train)
- `T-14` A vertical rail of only persistent seats can be opened by a tap. (routed; BL/driver/RELEASE-TRAIN.md:497; readers train)
- `T-15` The size gate and the split of the dock's measuring code. (routed; BL/driver/RELEASE-TRAIN.md:498; readers train)
- `T-18` O-330's frames for W-I.8, (a) to (d). (routed; BL/driver/RELEASE-TRAIN.md:501; readers train)
- `T-12` GL-9: overflowing seats fold into a menu (question 27, default no). (routed; BL/driver/RELEASE-TRAIN.md:495; readers train)
- `T-19` W-R.1's paint half of O-221, booked "11.2.0" under the old numbering. (routed; BL/driver/RELEASE-TRAIN.md:502; readers blplan/train)
- `L6/O341rim` O-341, the scroll-progress rim through the morph (routed; BL/driver/RELEASE-TRAIN.md:1249; readers train)
- `lanesA:dock/OQ-1` W-I.8 OQ-1: content exchange (A) or timed fade (B); strip B never shot (routed; BL/design/dock/LANDING.md:17-24; readers lanesA)
- `T-1-cluster` Dock cluster survivors: face-swap width glide (O-202) and O-224 (Play in the collapsed face) (routed; BL/design/dock-cluster/orchestrator-note-fable-review.md:items 5-6; readers lanesA)
- `lanesA:df/hard-cells` Dock frames hard cells 1 to 9 for the dock redesign's measure (layout box, no seat rides the edge, no edge jump, end … (routed; BL/design/dock-frames/ROOT.md:278-288,870-872; readers lanesA)
- `specular/seat-rim` specular: the selected dock seat's rim (with daraksha's active-ring ask) and the vertical dock's accent bar painted on … (routed; BL/design/specular/RULING.md:7; readers lanesB)
- `bj-gf-dock` GF-DOCK greenfield (occlusion, reveal-on-intent, lens, fission fork) (routed; BJ/formation/greenfields/GF-DOCK-PASS3.md; readers bj; round 2: #47a (W-I.1) and #47b (W-C.4) are split out as riders; W-I.8's dock work stays with B19)
- `BL-owed-outside` Edits owed outside BL's records: motion-canon P5 and P6 sentences (with W-I.8), the P2 sentence (with W-R.1), the blob … (routed; BL/review/fable-2026-11-10/owed-outside-BL.md:1; readers blplan)
- `BL-fable-OQ` The Fable owner questions 1 to 13 (W-I.8 OQ-1, -4, -8, -9; W-R.1 OQ-1, -2, -3, -6, -8; the blob run's OQ-1, -4, -5, -7) (routed; BL/review/fable-2026-11-10/OWNER-QUESTIONS.md:1; readers blplan)
- `O:O-55` R-1 an opt-in scroll-driven compact state on GlassDock (shrink past a threshold with hysteresis, expand on ... (from … (routed; BL/audit/INBOUND.md:12; readers inbound)
- `O:O-56` G-1 the dock layer morph (tools and others) is not a smooth iOS-27 morph; G-2 the dock login and @user pills paint an ... … (routed; BL/audit/INBOUND.md:13; readers inbound)
- `O:O-60` the frame-by-frame animation audit's 33 glass-touching rows of 228 (register ... (from value.js (for keyframes.js)) (routed; BL/audit/INBOUND.md:16; readers inbound)
- `O:C-2` the default backdropMode="live" dock: (1) with sampling unavailable (source-unavailable, re-stamped about every 270 ms … (routed; BL/audit/INBOUND.md:19; readers inbound; round 2: (1) is split out as a W-H.1 rider; (2), the hover lens, rides W-I.1 through W-I.8 (B19))
- `O:O-63` DOCK-TRIGGER-CLIP: dock trigger hover, selected and focus capsules are cut at top and bottom (owner: "buttons in the ... … (routed; BL/audit/INBOUND.md:20; readers inbound)
- `O:O-64` DOCK-MORPH-ROOT at 10.0.1 on keyframes' served page, headed Chromium on a real GPU, 8 runs: R-1 the first morph of each … (routed; BL/audit/INBOUND.md:22; readers inbound)
- `O:O-65` DOCK-COLLAPSED-FORM: the collapsed dock's plate does not wrap its seats (frame: Play/Pause face inside, track and count … (routed; BL/audit/INBOUND.md:23; readers inbound)
- `O:O-66` §1 GLASS-SELECT-GREY: in keyframes' Controls pane (light), Select triggers holding a value paint a grey plate beside ... … (routed; BL/audit/INBOUND.md:24; readers inbound)
- `O:O-67` SIDE-DOCK-EDGE (frame: a dark side/canvas dock with expand and pencil seats). The plate's left and top edges fade into … (routed; BL/audit/INBOUND.md:26; readers inbound)
- `O:O-74a` AUDIT-2 ERRATUM AND ADDENDUM: items the AUDIT-2 completeness critic found after the letter (E-1 compact dock seats, E-3 … (routed; BL/audit/INBOUND.md:29; readers inbound; round 2: its easing-family rows are split out as a W-L.1 rider; its dock rows ride B19)
- `O:O-81` SLIDES-REPIN, five rows. (1) DOCK-END-INSET: the horizontal run has no inline end padding, so a hover-scaled control ... … (routed; BL/audit/INBOUND.md:38; readers inbound)
- `O:O-74e` DOCK-PILL-SHORT-HEIGHT (MEDIUM). At 844×390 the shell spends about a third of the height on chrome: band [47,8,750,67] … (routed; BL/audit/INBOUND.md:44; readers inbound)
- `O:O-85` DOCK-PRIORITY-OVERFLOW. CONFIRMED at source (2026-09-25): no priority prop and no More menu in src/components/dock/ ... … (routed; BL/audit/INBOUND.md:45; readers inbound)
- `O:O-88` DOCK-COLLAPSE-MOTION. Owner, verbatim (2026-10-06): "the shrunken and dock animations, and all facilities thereof--are … (routed; BL/audit/INBOUND.md:49; readers inbound)
- `O:O-91` DOCK-OUTSIDE-PRESS-DURING-MORPH. CONFIRMED at source (2026-10-13): src/components/dock/composables/useDockState.ts:373 … (routed; BL/audit/INBOUND.md:52; readers inbound)
- `O:O-99` U-BATCH: 11 rows, 8 questions, 3 notices, measured on published 10.1.0 (cited at tag v10.1.0; git diff v10.1.0 HEAD -- … (routed; BL/audit/INBOUND.md:61; readers inbound)
- `O:O-99a` ADDENDUM (amends O-99, does not rewrite it). Atlas amended H-A1 (H-A1′): rc.1 waits only on G-1 and G-2; G-3/G-4 gate ... … (routed; BL/audit/INBOUND.md:62; readers inbound)
- `O:O-122` GREGG PASS-5, rows G-15..G-18, each folded into the wave that owns its object. G-15 (.glass-overlay-plate / ... (from … (routed; BL/audit/INBOUND.md:102; readers inbound)
- `O:O-124` DOCK, three more. OD-5b (the expanded action-bar dock at rest shows an elliptical leading cap and a squared 16 px ... … (routed; BL/audit/INBOUND.md:104; readers inbound)
- `O:O-129` TEN ROWS. Rows 1 and 2 (the rest cut-cap ellipse, a 50% radius on a 188x60 plate armed by a 2 px rest overflow; the ... … (routed; BL/audit/INBOUND.md:105; readers inbound)
- `O:O-132` OD-16 (the collapsed plate in Safari is a squared rounded rectangle with a darker square ghost behind it at the ... (from … (routed; BL/audit/INBOUND.md:108; readers asks/inbound)
- `O:O-170` (1) fourier's AppDock moves to collapse="open" with a #collapsed glyph seal. → a census row in the W-0.8 addendum. (2) … (routed; BL/audit/INBOUND.md:145; readers inbound)
- `O:O-171` the data-reveal="menu" plate grows from its trigger as geometry (no blur, opacity held). R-2: the expanded ... (from … (routed; BL/audit/INBOUND.md:146; readers asks/inbound)
- `O:O-180` The into-cube scene swap spends 247–356 ms in forced style and layout from four glass sites: useLiquidFlex's ... (from … (routed; BL/audit/INBOUND.md:155; readers inbound)
- `O:O-195` The "fission dock": separate GlassDock plates fuse into one and fission back as the dock collapses, expands, changes ... … (routed; BL/audit/INBOUND.md:170; readers asks/inbound)
- `O:O-198` Under PRM, hover-expanding a collapsed fit-content dock still animates border-*-radius (Chromium, 10.1.4). Owner bar: ... … (routed; BL/audit/INBOUND.md:173; readers inbound)
- `O:O-200` "We should likely have ONE dock, not two, with layers of controls"; the dark-mode toggle fissions out to the side; ... … (routed; BL/audit/INBOUND.md:175; readers asks/inbound)
- `O:O-202` "the dock animations from tools to the tool view is not well defined, glassy, eased, and smooth … it should appear as ... … (routed; BL/audit/INBOUND.md:177; readers asks/inbound)
- `O:O-217` The u/dp design line goes into the next glass minor once its landing is verified in production. Its contents: the home … (routed; BL/audit/INBOUND.md:192; readers inbound)
- `O:O-221` "a bit too blurred and a bit too AI--more deft, apple-like--communicate with glass-ui in generality for this." The ... … (routed; BL/audit/INBOUND.md:196; readers asks/inbound)
- `O:O-222` "darkmode toggle should be fissioned animated, in an adjacent icon in the dock container but not with the dock bg, like … (routed; BL/audit/INBOUND.md:197; readers asks/inbound)
- `O:O-224` A page layer wants one of its seats in the collapsed face (daraksha's Play on Motion: a collapsed dock hides it and the … (routed; BL/audit/INBOUND.md:199; readers inbound)
- `O:O-226` The u/dp line (O-217) is a three-way reconciliation, not a merge. (a) Border progress has two public names: 11.1.0's ... … (routed; BL/audit/INBOUND.md:201; readers inbound)
- `O:O-233` On (pointer: coarse) the root --ui-scale of 1.5 (src/styles/tokens/light-dark.css:19) flows into --dropdown-text ... … (routed; BL/audit/INBOUND.md:208; readers inbound)
- `O:O-239` At dock size DarkModeToggle's light-mode sun (an eight-point star with a ring cut out) reads as a settings cog. Ask: a … (routed; BL/audit/INBOUND.md:214; readers inbound)
- `O:O-248` "the collapse dock animations are not smooth in the end or beginning; the right side is squared and not round (wrong)" … (routed; BL/audit/INBOUND.md:223; readers asks/inbound)
- `O:O-259` First keyboard open of the dock menu plate costs a ~61 ms GPU raster task (from Gregg pass 26) (routed; BL/audit/INBOUND.md:234; readers inbound)
- `O:O-274` (1) A rest-fill token on DockControl, so a seat carries a colour at rest without an override (daraksha's coloured page … (routed; BL/audit/INBOUND.md:249; readers inbound)
- `O:O-275` The dock lingers after the pointer leaves, by dwell, then eases closed (from owner on atlas (production)) (routed; BL/audit/INBOUND.md:250; readers asks/inbound)
- `O:O-276` One standard figure dock, with its states owned by glass (from owner on atlas (production)) (routed; BL/audit/INBOUND.md:251; readers asks/inbound)
- `O:O-279` The theme toggle is a fissioned seat with its own dock plate, to the right, and it fuses on collapse (from owner) (routed; BL/audit/INBOUND.md:254; readers asks/inbound)
- `O:O-281` Every site: clear nav, a Home seat, animated hover on every icon; free-standing controls on the dock plate (from owner) (routed; BL/audit/INBOUND.md:256; readers asks/inbound)
- `O:O-290` Dock page icons: flatter, with labels (from owner) (routed; BL/audit/INBOUND.md:265; readers asks/inbound)
- `O:O-291` atlas's note on the standard figure dock and the rail: its answer on figure docks opening on hover, the eight changes ... … (routed; BL/audit/INBOUND.md:266; readers inbound)
- `O:O-296` Thin dividing lines between dock groups where they help hierarchy; daraksha's Name seat carries her-name mark as its ... … (routed; BL/audit/INBOUND.md:271; readers asks/inbound)
- `O:O-300` (a) A seat placed directly in a dock's run gets transition: inline-size, which replaces the control's own transition ... … (routed; BL/audit/INBOUND.md:275; readers inbound)
- `O:O-301` Dropdowns close with the dock, tweened; options panels are contained (from owner) (routed; BL/audit/INBOUND.md:276; readers asks/inbound)
- `O:O-302` Dock dwell and layer transitions, tweaked dramatically (from owner) (routed; BL/audit/INBOUND.md:277; readers asks/inbound)
- `O:O-303` The labelled seat. "potentially have the text not displayed, but on hover display larger and to the left, and shift the … (routed; BL/audit/INBOUND.md:278; readers asks/inbound)
- `O:O-304` "the dock transitions and goo thereof and fission could be smoother too" (on daraksha's site-level neck). "each app ... … (routed; BL/audit/INBOUND.md:279; readers asks/inbound)
- `O:O-306` Eleven measured readings of the dock on 11.0.1. The owner's linger answer is settled by them: the dock folds 3.63 s ... … (routed; BL/audit/INBOUND.md:281; readers inbound)
- `O:O-307` A page that teleports its controls into the dock is outside the dock's context (from daraksha's composition) (routed; BL/audit/INBOUND.md:282; readers inbound)
- `O:O-330` Frames for W-I.8. Confirmed by frame on both trees and in WebKit: the plate steps 9 to 72 px whole on a face, label, ... … (routed; BL/audit/INBOUND.md:305; readers inbound)
- `O:O-297a` Nineteen rows, measured on 10.1.3; color is now on 10.1.6 (from O-297 split row by row) (routed; BL/audit/INBOUND.md:317; readers inbound)
- `O:O-340` His words: "incorporate more glass-ui docks into the filters, etc, with collapse state--the glass ui docks used should … (routed; BL/audit/INBOUND.md:318; readers asks/inbound)
- `O:O-357` (1) Escape on a dock control whose own popover is open also folds the dock (the family of O-353 row 2). (2) A ... (from … (routed; BL/audit/INBOUND.md:336; readers inbound)
- `O:O-368` "our icons sohuld be 2x bigger with not so much padding around the icon like that. Show them more". value.js reads it ... … (routed; BL/audit/INBOUND.md:353; readers asks/inbound)
- `O:O-370` "the dock is a bit too transparent. Smooth out the animations; communicate with glass-ui for dock work." value.js asks … (routed; BL/audit/INBOUND.md:355; readers asks/inbound)
- `O:O-369a` 21 dock components, 37 docks on screen. 49 of 92 named public items are used by no app (about 203 of 305 counting ... … (routed; BL/audit/INBOUND.md:356; readers asks/inbound)
- `O:O-371` Not glass's: three races in atlas's own code (a scroll-fold rule that sums across gestures and fires on the touch that … (routed; BL/audit/INBOUND.md:358; readers asks/inbound)
- `O:O-374` Glyph 40 px in a 44 px seat (0.91), plate 56 px, veil one step up (0.10 to 0.14 light, 0.14 to 0.18 dark; two steps ... … (routed; BL/audit/INBOUND.md:361; readers inbound)
- `O:O-380` Clock-driven sliders HOLD on both sites (within 1.7 to 4.3 px of the pointer, no drift, no jump at release); both ... … (routed; BL/audit/INBOUND.md:367; readers inbound)
- `O:O-366a` Every Card tier and every other component holds its layout box on hover, focus and press. Five shifts: three are one ... … (routed; BL/audit/INBOUND.md:369; readers asks/inbound)
- `O:O-383` Retired on 11.1.0, checked on ANGLE Metal and WebKit: the root radius tokens and the WebKit pin (hover holds 28/28 px ... … (routed; BL/audit/INBOUND.md:371; readers inbound)
- `O:O-384` 11.1.0's dock.js grew about 1.6 KB gzipped on first load; the fourth site's budgets (472 KB total, 125 KB a page) read … (routed; BL/audit/INBOUND.md:372; readers inbound)
- `O:O-367a` V-A removes the pointer light from every control (248 CSS lines); found: the glass Button and icon button then have NO … (routed; BL/audit/INBOUND.md:373; readers asks/inbound)
- `O:O-386` Agrees with O-366a: no Card or component moves a box. Dock: the folded face is 40 px and the open row 48 px, so opening … (routed; BL/audit/INBOUND.md:376; readers inbound)
- `O:O-387` Four asks for the redesign: a named floating stage-dock composition; keep-dock-open on DropdownMenu as on Popover; fold … (routed; BL/audit/INBOUND.md:377; readers inbound)
- `O:O-398` A long press on a dock control shows no tip: Filters held 600 ms fires on lift with no name shown. Joins the dock's ... … (routed; BL/audit/INBOUND.md:388; readers inbound)
- `O:O-401` The dock's corner reads two values through a morph from the open home rail (72x531) to the disc: the open rail's half ... … (routed; BL/audit/INBOUND.md:391; readers asks/inbound)
- `O:O-407` Dock motion: "dock transitions are slow, fade too much, and are not iOS animated and liquid": joins the dock redesign's … (routed; BL/audit/INBOUND.md:397; readers asks/inbound)
- `O:O-409` Controls: "not have so much padding ... better icon/colour usage": less padding around glyphs in docks and control ... … (routed; BL/audit/INBOUND.md:399; readers asks/inbound)
- `O:O-411` The dock: "the tabs toggle for controls should potentially be re-integrated into the top dock", and fourier's "strange … (routed; BL/audit/INBOUND.md:401; readers asks/inbound)
- `O:O-420` Five items: (1) rough first and last frames of open and close; (2) the plate drifts sideways in the page while it ... … (routed; BL/audit/INBOUND.md:410; readers asks/inbound)
- `O:O-427` (1) "the dock doesn't have a collapse state, and when clicking on a page it changes the entire dock state": HA turns on … (routed; BL/audit/INBOUND.md:417; readers asks/inbound)
- `O:O-430` Fourteen items for glass. Placed in design/dock-frames/inbound/value-js-2026-11-24-four-sites.md: covered by the 11.1.2 … (routed; BL/audit/INBOUND.md:420; readers inbound)
- `O:O-448 (later minors)` O-448's placed readings with no train row (G-HF-MAP-2, G-O29 readings 1-2, GM-7, GM-11) (routed; BL/audit/INBOUND.md:438; readers asks/inbound)
- `O:G-RC1-8` atlas rc.1: an open dock's content change grows it in one frame (GS-03) (routed; BL/audit/INBOUND.md:450; readers inbound)
- `O:tracker sweep (3)(4)` the tracker's sweep (3) the #search slot's second row, one-frame height step, empty run row and open dock after disarmSearch(); (4) useDockSearch asks for a dockState no consumer can get (routed; BL/audit/INBOUND.md:475; BL/design/dock-hover/FROM-TRACKER.md:54-63; readers inbound; round 1: D11 (RELEASE-TRAIN.md:1245): keeping the 17 names means rebuilding #search on the redesign; the tracker uses the slot through 11.2 to 11.4 (FROM-TRACKER.md:54-63); Z-15 deletes it only in 12.0.0)
- `O:GO-1` atlas: GO-1, the dock minor with GM-11 (routed; BL/audit/INBOUND.md:484; readers inbound)
- `O:G-SD5` atlas: G-SD5, a design question for the dock minor (routed; BL/audit/INBOUND.md:484; readers inbound)
- `O:HA fold on scroll and idle only` Home Assistant: a dock option to fold on scroll and idle only (routed; BL/audit/INBOUND.md:499; readers asks/inbound)

**B20: BM-1 and BM-2** — run `b20-bm1-bm2`, order 20 in section 4.2. Script: new `bl-dm-bm1-bm2.js` (B20, RELEASE-TRAIN.md:1054). Waits on: B19's tip.

- `T-3` BM-1: the toggle's new face, and the theme's one crossfade. This includes O-353, O-333 (needs-run; BL/driver/RELEASE-TRAIN.md:486; readers bm/train)
- `T-4` BM-2: the plate's strengths, with W-B.17's plate and O-376 (a)'s dock ink at 4.5:1 for (needs-run; BL/driver/RELEASE-TRAIN.md:487; readers blplan/bm/git/lanesA/train)
- `lane/B20` Lane brief B20 (needs-run; BL/driver/RELEASE-TRAIN.md:1054; readers train)
- `O:O-278` Intent-first motion: a design study, and a law (from owner) (needs-run; BL/audit/INBOUND.md:253; readers asks/inbound)
- `O:O-286` ToggleGroup item: the radial hover glow reads as an effect, not an affordance (from keyframes round) (needs-run; BL/audit/INBOUND.md:261; readers inbound)
- `O:O-333` The theme flip. The page's ink and canvas change in one frame while glass surfaces tween for 120 ms, so for three ... … (needs-run; BL/audit/INBOUND.md:308; readers inbound)
- `O:O-376` (a) The dock plate is too thin over a field in dark: dock ink reads 1.9 to 4.1 on five pages (nav's current tab 2.74, ... … (needs-run; BL/audit/INBOUND.md:363; readers inbound)
- `107` The Select's plate drops its stepped shadow and matches the menu's. No floor or (routed; BL/driver/RELEASE-TRAIN.md:281; readers train)
- `191` O-292a 15: the primary Button's one neutral shadow and regular weight. O-337 placed the (routed; BL/driver/RELEASE-TRAIN.md:284; readers train)
- `T-5` The seat values through --dock-control-hover-bg and --dock-control-active-bg. .plate (routed; BL/driver/RELEASE-TRAIN.md:488; readers train)

**T-17: TextMark, depth, the Metric voice, and the rows booked "11.2.0" before 11-24** — run `t17-marks-depth`, order 19 in section 4.2. Script: new `bl-1130-marks-depth.js`. Waits on: master after 11.2.0 merges.

- `BL-W-B.19` Depth and parallax (W-B.19): three placements, one stylesheet; six owner questions with defaults (needs-run; BL/design/depth/OWNER-READ.md; readers blplan/git/lanesA)
- `BL-W-B.16` marks: TextMark and the mark-underline / mark-highlight / mark-clear classes (additive) (needs-run; BL/design/marks/SPEC-SUMMARY.md:3; readers blplan/lanesB)
- `O:G-C1-5` atlas: the repin note's wording (a zeroed chrome rung needs the paper) (needs-run; BL/audit/INBOUND.md:484; readers inbound)
- `depth/precepts` Depth's precept text: seven edits to restraint.md (Motion drops 'no parallax' and gains the depth rule; a Shading line; a … (needs-run; BL/design/depth/PRECEPTS-ADDENDUM.md; readers merge)
- `M-12/held` M-12's held height while open (atlas's G8), behind W-B.17's layout-cost reading (routed; BL/driver/RELEASE-TRAIN.md:500; BL/audit/triage-1119/PLACED.md:15; readers lanesA/train; round 1: T-17 names atlas's G8 (RELEASE-TRAIN.md:500); triage-1119/PLACED.md:15 places it with W-B.17's follow, held behind a layout-cost reading)
- `T-17` Rows booked as "11.2.0" before 2026-11-24: Home Assistant's LF-14, LF-21, LF-29 and (routed; BL/driver/RELEASE-TRAIN.md:500; readers train)
- `L6/C28` O-297a C-28, Input paints one edge (routed; BL/driver/RELEASE-TRAIN.md:1249; readers lanesB/train)
- `L6/LF7` LF-7, a token to turn off a held scrubber's grasp blur (routed; BL/driver/RELEASE-TRAIN.md:1249; readers lanesB/train)
- `bj-f34` F34 handmark looks awful (routed; BJ/FEEDBACK-LEDGER.md:68; readers bj)
- `bj-f35` F35 handmark should be pen-like (routed; BJ/FEEDBACK-LEDGER.md:69; readers bj)
- `bj-f36` F36 handmark does not work (routed; BJ/FEEDBACK-LEDGER.md:70; readers bj)
- `bj-f37` F37 handmark disjointed (routed; BJ/FEEDBACK-LEDGER.md:71; readers bj)
- `bj-f38` F38 handmark greenfield (routed; BJ/FEEDBACK-LEDGER.md:72; readers bj)
- `bj-f39` F39 handmark layering (routed; BJ/FEEDBACK-LEDGER.md:73; readers bj)
- `bj-f40` F40 handmark meta text (routed; BJ/FEEDBACK-LEDGER.md:74; readers bj)
- `O:O-251` Owner's words on glass's parts of atlas: (1) "underline and highlighting within glass-ui needs to be re-designed from ... … (routed; BL/audit/INBOUND.md:226; readers asks/inbound)
- `O:O-265` HandMark under descenders breaks into dashes (from atlas U/OW-R2) (routed; BL/audit/INBOUND.md:240; readers inbound)
- `O:O-344` The Metric voice change moves to 11.2.0 (from owner) (routed; BL/audit/INBOUND.md:323; readers asks/inbound)
- `O:O-345` "let's study and implement elements of parallax, and depth--like having text behind and in front of figures and ... (from … (routed; BL/audit/INBOUND.md:324; readers asks/inbound)
- `O:O-375` O-375 L1 (Constellation has no pause()/resume() and reads ten props once at setup) and L3 (a substrate config change lands in one frame); L2 is row 126, done (routed; BL/audit/INBOUND.md:362; BL/driver/RELEASE-TRAIN.md:452, :500; readers inbound; round 1: L1 and L3 are T-17 (RELEASE-TRAIN.md:452, :500); L2 is row 126, done on release/11.2.0 (c6a73a157))
- `O:O-388 (e)` no published composable gives an element scroller's 0 to 1 progress (routed; BL/audit/INBOUND.md:378; readers merge)
- `O:O-382 (b)` the three Card elevations are barely told apart on a dark stage (routed; BL/audit/INBOUND.md:370; readers merge)

**11.3.0 candidate and final** — run `release-1130`, order 22 in section 4.2. Script: none; a release seat. Waits on: B19, B20, T-17 and B16 landed on the 11.3.0 branch.

- `version/11.3.0` glass-ui 11.3.0, the dock-redesign minor (bl/dock/wi8) (needs-run; BL/driver/RELEASE-TRAIN.md:480; readers asks/bm/train)
- `ask/week-goal` The owner's week goal: every version by 2026-12-05 (needs-run; BL/driver/RELEASE-TRAIN.md:3; readers train)
- `Q-22` The defaults he sees with their candidate (BM FINAL §6): the theme crossfade with (routed; BL/driver/RELEASE-TRAIN.md:854; readers bm/train)
- `BM:bm-daraksha-occasion` daraksha runs e2e/veil-webkit.spec.ts on each candidate (the occasion-mode crash) (routed; BM/BM.md §10; readers bm)
- `BM:bm-g4-readings` each site's budget reading at each candidate (gaggle's vendor build, Home Assistant's entry, daraksha's route, atlas's boxes) (routed; BM/FINAL.md:67; readers bm)
- `BM:bm-site-own-steps` The sites' own steps before the candidates: view-transition rules scoped (daraksha, fourier, keyframes), fourier's two … (routed; BM/answers/value-js-2026-11-27.md:5; readers bm)

### 2.7 11.4.0, BM's parts minor

**B21: BM-13, FourierField on fourier 0.2.0** — run `b21-bm13-field`, order 23 in section 4.2. Script: new `bm-13-field.js` (B21, RELEASE-TRAIN.md:1062). Waits on: any spare seat now (no BM dependency).

- `F-6` BM-13: FourierField on @mkbabb/fourier 0.2.0 (689fa22b9). (needs-run; BL/driver/RELEASE-TRAIN.md:530; readers bm/train)
- `lane/B21` Lane brief B21 (needs-run; BL/driver/RELEASE-TRAIN.md:1062; readers train)

**B22: the parts minor's design loop** — run `b22-design`, order 24 in section 4.2. Script: new `bm-design-14-15.js` (B22, RELEASE-TRAIN.md:1068). Waits on: any spare seat now.

- `F-7` BM-14: the discrete slider. Design first; it is shown to the owner before code. (needs-run; BL/driver/RELEASE-TRAIN.md:531; readers bm/train)
- `F-8` BM-15: the Blob's body. Design first, after row 121's reading; shown before code. (needs-run; BL/driver/RELEASE-TRAIN.md:532; readers bm/train)
- `F-9` BM-5's spectrum thin line, shown before building. (needs-run; BL/driver/RELEASE-TRAIN.md:533; readers bm/train)
- `lane/B22` Lane brief B22 (needs-run; BL/driver/RELEASE-TRAIN.md:1068; readers train)
- `O:O-360` Adoption read: WebKit 2287 loads all 9 views at 390 and 1440 on 11.0.1 and 11.0.2 with 0 crashes; slider thumbs are ... … (needs-run; BL/audit/INBOUND.md:340; readers inbound)
- `O:O-438` (1) The hero Blob: "more substantial, larger satellites, less jittery." It is glass's Blob (11.1.0 on color), which ... … (needs-run; BL/audit/INBOUND.md:428; readers asks/inbound)
- `122` The idle chroma at hue 150. (routed; BL/driver/RELEASE-TRAIN.md:261; readers lanesA/train)
- `O:O-373` Color is LIVE on 11.1.0: nothing worse than 11.0.2; o21's rail test passes unmarked (the resize loop cured); WebKit ... … (routed; BL/audit/INBOUND.md:360; readers inbound)

**B23: BM-3, springs Safari's compositor takes** — run `b23-bm3-steps`, order 25 in section 4.2. Script: new `bm-3-steps.js` (B23, RELEASE-TRAIN.md:1074). Waits on: the 11.1.x and 11.2.0 merges to master (the 11.2.0 close).

- `F-1` BM-3: springs on curves Safari's compositor takes. Step 1 is the tokens, step 2 the (needs-run; BL/driver/RELEASE-TRAIN.md:525; readers bm/train)
- `lane/B23` Lane brief B23 (needs-run; BL/driver/RELEASE-TRAIN.md:1074; readers train)
- `BM:BM-3-step2` BM-3 step 2: the settle player on keyframes.js's sampler (needs-run; BM/waves/BM-3.md:38; readers bm)

**BM-5: the slider while held** — run `bm5-slider`, order 26 in section 4.2. Script: new `bm-5-slider.js`. Waits on: slider-press landed; release/11.2.0's slider merged to master.

- `F-3` BM-5: the slider while held, with its finger target and the thumbless default (GL-15 (needs-run; BL/driver/RELEASE-TRAIN.md:527; readers asks/blplan/bm/lanesB/train)
- `O:O-254` Sliders: the expanded granular view (from owner) (needs-run; BL/audit/INBOUND.md:229; readers asks/inbound)
- `O:O-280` Slider rounding, from first principles (from owner) (needs-run; BL/audit/INBOUND.md:255; readers asks/inbound)
- `O:O-406` Slider thumbs: "the slider thumbs should not be fully circles", and the colour slider's thumb on the extract page. A ... … (needs-run; BL/audit/INBOUND.md:396; readers asks/inbound)
- `O:O-408` The Slider: "the thumbs should not be so fully rounded--though they should be capped and invisible, like your's just ... … (needs-run; BL/audit/INBOUND.md:398; readers asks/inbound)
- `O:O-426` "Ratify the design study changes, and ensure an apotheosis of the reference sites. The slider magnify UI should be kept … (needs-run; BL/audit/INBOUND.md:416; readers inbound)
- `O:O-439` "this should happen outside of the page flow, as an element that floats above ... This is to increase interactability." … (needs-run; BL/audit/INBOUND.md:429; readers asks/inbound)
- `O:O-446` "We need all of this done far before Dec 4, mark and communicate to all sessions. Target Dec 2 maybe?" Atlas asks for ... … (needs-run; BL/audit/INBOUND.md:436; readers asks/inbound)
- `188` O-292a 8: the Slider's empty track reads at 3:1 on a light warm ground. (routed; BL/driver/RELEASE-TRAIN.md:254; readers lanesB/train)
- `F-10` W-B.18's slider removals (internal only), and R-9's step (O-331). (routed; BL/driver/RELEASE-TRAIN.md:534; readers bm/lanesB/train)
- `F-12` O-339a: the Slider's fill takes the accent by default. (routed; BL/driver/RELEASE-TRAIN.md:536; readers train)
- `git/branch/bl-slider-proto` branch bl/slider/proto (4 ahead of master: the 11.1.1 geometry cure and the 11.2.0 expanded-view prototype) (routed; resume/totality/census-git.txt; readers git/lanesB)
- `bj-carry-engage-modal` Tier-2 MODAL: the slider modal and expanded view (routed; BJ/PLAN.md:196; readers bj)
- `bj-f23` F23 enlarged slider view; track dedup (routed; BJ/FEEDBACK-LEDGER.md:57; readers bj)
- `bj-a01` A01 engagement affordance; slider modal and grow (routed; BJ/FEEDBACK-LEDGER.md:90; readers bj)
- `O:O-61` R-1 contain: paint on .glass-wash/.glass-quiet/.glass-resting/.glass-card (material.css) clips the halo of shadowed ... … (routed; BL/audit/INBOUND.md:17; readers inbound; round 2: R-1 (W-E.2) and R-3 (W-L.1) are split out as riders; R-2's spectrum fill hook stays with BM-5)
- `O:O-236` Three late items left 11.1.0 whole, each reverted, per the scope freeze. K12 (a playing Slider writes layout every ... … (routed; BL/audit/INBOUND.md:211; readers inbound; round 2: K12 rides W-B.18 (W-B.18.md:10; R-9 and the G-FORM gate at :231), which BM-5 (F-3) carries into 11.4.0; O-211's half is O:O-211 (dropped, to the booking seat); O-213's shell floor is O:O-213 (needs-run))
- `O:O-331` Frames for W-B.18. A key step, Page, Home, End and a press on the track land the thumb and fill whole (4.4 to 444 px). … (routed; BL/audit/INBOUND.md:306; readers inbound)
- `O:O-339a` [47] the Card gleam paints as a centred radial light with visible concentric bands on a near-black plate: a banding ... … (routed; BL/audit/INBOUND.md:315; readers asks/inbound)

**BM-6: presentations** — run `bm6-presentations`, order 27 in section 4.2. Script: new `bm-6-presentations.js`. Waits on: M-4 landed (rc.5).

- `F-4` BM-6: presentations (the veil and presence), with O-410's menus opening from their (needs-run; BL/driver/RELEASE-TRAIN.md:528; readers bm/train)
- `O:O-343` Speedtest's own loop has stopped converging (56, 60, 58 %); what the owner still sees is glass's: the Metric voice ... … (needs-run; BL/audit/INBOUND.md:322; readers inbound)
- `O:O-410` Dropdowns: "better dropdown opening animations ... better dropdown fluidity": menus and popovers open from their ... … (needs-run; BL/audit/INBOUND.md:400; readers asks/inbound)
- `70` The Dialog leaves on one channel family (today opacity, a 5 % scale and an 11 px drop). (routed; BL/driver/RELEASE-TRAIN.md:280; readers train)
- `F-11` MB-44: a SegmentedTabs that does not fit becomes a select on a phone. (routed; BL/driver/RELEASE-TRAIN.md:535; readers train)
- `O:O-351` ExpandableContainer: (a) no exit: the overlay is gone in one frame on collapse; (b) the scrim arrives in one frame; (c) … (routed; BL/audit/INBOUND.md:330; readers inbound)

**11.4.0's other rows** — run `f-rows-1140`, order 28 in section 4.2. Script: new `bl-1140-rows.js`. Waits on: a free seat after 11.3.0's lanes.

- `O:O-347` (1) Frame 115: "when you scroll some elements, like the gallery, you scroll the entire screen and it goes beyond the ... … (needs-run; BL/audit/INBOUND.md:326; readers asks/inbound)
- `lanesA:car/harness` Carousel study harness: build-tree.sh copies a deleted audit/animation/harness/app (dropped; BL/design/carousel/critique-r3.md (round 11, Minor 1); readers lanesA; was: Round 11 critic: the harness entry was lost in the 11-29 16:00:50 reset; no copy tracked; not restored before the lane closed.)
- `205` O-347: a ruled Card's inner rule takes the card's radius. (routed; BL/driver/RELEASE-TRAIN.md:194; readers lanesB/train)
- `F-13` The carousel's reduced press dip, 100 ms out and 100 ms in. (routed; BL/driver/RELEASE-TRAIN.md:537; readers lanesA/train)
- `F-15` Rows booked as "11.3.0" before 2026-11-24 (the minor after the dock redesign): Home (routed; BL/driver/RELEASE-TRAIN.md:539; readers train)
- `F-16` The carousel's moving signal for heavy live members (near-snap.patch, +30 B), on (routed; BL/driver/RELEASE-TRAIN.md:540; readers lanesA/train)
- `F-17` The carousel commits the slide the finger lifts over (law 3): scrollsnapchanging or the (routed; BL/driver/RELEASE-TRAIN.md:541; readers lanesA/train)
- `F-18` The one-pass autoplay with a pause control (CR-06), from atlas's 9235d026c after review (routed; BL/driver/RELEASE-TRAIN.md:542; readers train)
- `O:O-421` The circles and the live figures are atlas's. Glass's: the jitter between slides (by swipe, trackpad and pager press), … (routed; BL/audit/INBOUND.md:411; readers asks/inbound)
- `O:G-F1` atlas O45-W0 group 4: G-F1 (routed; BL/audit/INBOUND.md:484; readers inbound)
- `O:G-F3` atlas O45-W0 group 4: G-F3 (routed; BL/audit/INBOUND.md:484; readers inbound)
- `O:owner ruling: no trailing .0` the owner: no face shows a trailing '.0' (NumberField, Slider and chart defaults) (routed; BL/audit/INBOUND.md:492; readers asks/inbound)

**BM-4 and BM-7** — run `bm4-bm7`, order 29 in section 4.2. Script: new `bm-4-7.js`. Waits on: B23's step 2 and 11.3.0's run and rim.

- `F-2` BM-4: the one selection mark. It lands with BM-3 step 2. (needs-run; BL/driver/RELEASE-TRAIN.md:526; readers bm/train)
- `F-5` BM-7: the rim's window, on W-I.8's rim. (needs-run; BL/driver/RELEASE-TRAIN.md:529; readers bm/train)
- `O:O-447` keyframes builds the three asks as 6.6.0, a minor, aimed at npm by Dec 1: one spring sampler (response, damping, start … (needs-run; BL/audit/INBOUND.md:437; readers inbound)
- `O:GM-7` atlas: the run mark's host ink (routed; BL/audit/INBOUND.md:484; readers inbound)
- `O:O-334 (f)` the Switch's thumb does not follow a drag, and a slide on touch does nothing (the animation audit's owner question 3) (routed; BL/audit/animation/OWNER-READ.md:53; readers merge)

**BM-R1: 11.4.0 candidate and final** — run `release-1140`, order 30 in section 4.2. Script: none; a release seat. Waits on: 11.3.0 published; BM-3 to BM-7, BM-13 and the design-approved waves landed.

- `F-14` BM-R1, the candidate. (needs-run; BL/driver/RELEASE-TRAIN.md:538; readers bm/train)
- `version/11.4.0` glass-ui 11.4.0, BM's parts minor (needs-run; BL/driver/RELEASE-TRAIN.md:521; readers asks/bm/train)

### 2.8 12.0.0

**B24: 12.0.0's census** — run `b24-census`, order 31 in section 4.2. Script: new `bl-1200-census.js` (B24, RELEASE-TRAIN.md:1082), read-only. Waits on: any spare seat now.

- `Z-2` BM-9, the removals, each with its census and MIGRATION row. The Slider's loupe prop (needs-run; BL/driver/RELEASE-TRAIN.md:555; readers bm/train)
- `lane/B24` Lane brief B24 (needs-run; BL/driver/RELEASE-TRAIN.md:1082; readers train)
- `lanesB:specular/deprecations` specular: .glass-capsule-hover outside a dock and the Button's --glass-btn-press-t write, deprecated until 12.0.0 (dropped; BL/design/specular/ROOT.md:323; readers lanesB; was: the 11.1.2 CHANGELOG lists both as deprecated until 12.0.0, but BM's documents never name them, so BM-9's removal list (Z-2) does not carry …)
- `bj-colo-w2` COLOCATION W2 COLO-2: the ./sidebar demotion (dropped; BJ/waves/BAND-COLOCATION.md:261; readers bj; was: never landed: ./sidebar is still exported on master; docs/tranches/BL/design/structure/PORTFOLIO.md:72 (L13-01) holds it as a decided row …)
- `BL-W-L.6` W-L.6: the P-6 census, every published symbol has a reader or leaves (dropped; BL/waves/INDEX.md:118; readers blplan; was: BM-9 and B24's census remove named symbols only; no wave counts every export. INDEX release column 'unplaced'; no commit under src names …)
- `Z-10` --focus-ring-shadow, --dock-ring and --shadow-focus-ring are deleted. (routed; BL/driver/RELEASE-TRAIN.md:563; readers train)
- `Z-11` HandMark is removed (W-B.16). TextMark is additive and rides an earlier minor. (routed; BL/driver/RELEASE-TRAIN.md:564; readers lanesB/train)
- `Z-14` The old [data-reserve] name is removed, if row 128's proposal is taken. (routed; BL/driver/RELEASE-TRAIN.md:567; readers train)
- `Z-16` --ease-cartoon-punch leaves (BM-9), after BM-3 reads it nowhere. (routed; BL/driver/RELEASE-TRAIN.md:569; readers train)
- `Z-15` The dock release's 17 deletions: useDockSearch and its types, the #search slot (routed; BL/driver/RELEASE-TRAIN.md:568; readers train)

**12.0.0's lanes** — run `v1200-lanes`, order 32 in section 4.2. Script: new drivers, written after 11.4.0. Waits on: 11.4.0 published.

- `Z-3` BM-10: sheets as native scroll, with MB-13's detents. (needs-run; BL/driver/RELEASE-TRAIN.md:556; readers bm/train)
- `Z-4` BM-11: the fold, on the capsule window. (needs-run; BL/driver/RELEASE-TRAIN.md:557; readers bm/train)
- `Z-5` BM-12: the goo. G-6 comes first; if it fails, no goo ships. (needs-run; BL/driver/RELEASE-TRAIN.md:558; readers bm/train)
- `Z-6` BM-R2, the candidate. (needs-run; BL/driver/RELEASE-TRAIN.md:559; readers bm/train)
- `Z-7` W-R.1, restraint: OQ-1 to OQ-14; the disclosure engine replaced (§2.7); the press (needs-run; BL/driver/RELEASE-TRAIN.md:560; readers blplan/bm/lanesA/train)
- `Z-8` W-G.7: CSS per subpath (stylesheet paths move). (needs-run; BL/driver/RELEASE-TRAIN.md:561; readers blplan/train)
- `Z-9` W-J.1, the tile (its design D4 has converged). (needs-run; BL/driver/RELEASE-TRAIN.md:562; readers blplan/lanesB/train)
- `version/12.0.0` glass-ui 12.0.0 (needs-run; BL/driver/RELEASE-TRAIN.md:550; readers asks/bm/train)
- `BM:bm-final-close` BM's close: FINAL.md filled from readings, and audit/BM-retro.md (needs-run; BM/FINAL.md:1; readers bm)
- `Z-1` BM-8, the capsule window, built inside BM-11. (routed; BL/driver/RELEASE-TRAIN.md:554; readers bm/train)
- `Z-12` W-I.8's 12.0.0 row: the beside slot (R-6), and .plate moves. (routed; BL/driver/RELEASE-TRAIN.md:565; readers train)
- `Z-13` The low-blur register (O-260; W-R.1 OQ-2). (routed; BL/driver/RELEASE-TRAIN.md:566; readers train)
- `Z-17` W-J.2, the engagement register, inside W-R.1 §2.3. (routed; BL/driver/RELEASE-TRAIN.md:570; readers blplan/train)
- `bj-fm-w5` FM W5 IDLE-BREATH (with ASK-27) (routed; BJ/waves/BAND-FEEDBACK-MOTION.md:257; readers bj)
- `bj-gf-aurora` GF-AURORA greenfield (routed; BJ/formation/greenfields/GF-AURORA-PASS3.md; readers bj; round 2: #49a is split out as a W-G.4 rider; W-G.7 stays in 12.0.0. The bj reader's '#49d to W-G.4' is wrong: LEDGER.md:122 books #49d to W-B.5 (V-A95, RETIRE))
- `bj-pex3` P-EX3 IOS27-MICRO FINAL W-1..W-7 (with V-PERCH-PRIMITIVE, FINAL W-5) (routed; BJ/EXECUTION-PROGRESS.md:247; readers bj; round 2: #67a, #67c and #67d (W-I.6) are split out as one rider; #67b stays with W-J.2 in 12.0.0)
- `bj-carry-engage-grow` BI.W-ENGAGE-AFFORD Tier-1 GROW (routed; BJ/PLAN.md:186; readers bj)
- `bj-ask-27` ASK-27 idle-engagement precedence (routed; BJ/ASK.md:278; readers bj)
- `bj-f08` F08 aurora presets duplicative (routed; BJ/FEEDBACK-LEDGER.md:42; readers bj; round 2: its W-G.4 half is the rider bj-gf-aurora #49a; W-G.7 stays in 12.0.0)
- `bj-a11` A11 breath of life (routed; BJ/FEEDBACK-LEDGER.md:100; readers bj)
- `bj-a13` A13 aurora modes (routed; BJ/FEEDBACK-LEDGER.md:102; readers bj; round 2: its W-G.4 half is the rider bj-gf-aurora #49a; W-G.7 stays in 12.0.0)
- `O:O-58` the selectable multi-line preset tiles (Smooth/Snappy/Bouncy/Gentle, two lines + a slider) render as stadiums; rule the … (routed; BL/audit/INBOUND.md:21; readers inbound)
- `O:O-94` EASING-CATALOGUE-SEAMS. R-1 CONFIRMED (2026-10-13): EasingPicker.vue:60-78 props are initial, playback, label, surface … (routed; BL/audit/INBOUND.md:55; readers inbound; round 2: R-3 is split out as a W-0.1 rider; R-1 is W-R.1's K1 (W-R.1.md:132) and R-2 the tile's, both 12.0.0)
- `O:O-120` GREGG PASS-3, five rows G-10..G-14, each read at source on master. G-10 (the ./styles barrel ships deck, music-staff ... … (routed; BL/audit/INBOUND.md:100; readers inbound; round 2: G-14 is split out as a W-L.1 rider; G-10 stays with W-G.7 in 12.0.0; G-11 shipped as 9f7fdfdaa in v11.2.0-rc.1)
- `O:O-142` TILE-PRIMITIVE under glass id O-142. The kf preset tiles (spring presets: two-line name + params, selected register; ... … (routed; BL/audit/INBOUND.md:118; readers inbound)
- `O:O-151` FW14H-OA50 beside O-59/O-63. Already carried: LEDGER value.js:O-65 FOLD W-J.1 and W-J.1 §1 (inbound, handed from W-B.2 … (routed; BL/audit/INBOUND.md:126; readers inbound)
- `O:O-203` The restraint precept binds every glass seat. glass amended its own docs at the root: affordance-map.md retires ... (from … (routed; BL/audit/INBOUND.md:178; readers asks/inbound)
- `O:O-210` G13 Configurator left-aside keeps the right-aside widths (confirmed at configurator/styles.css 64rem flip) → 11.1.0 ... … (routed; BL/audit/INBOUND.md:185; readers inbound)
- `O:O-218` Metric is over-marked: .metric__label caps with wide tracking at 550, .metric__value mono at 650. Under the restraint ... … (routed; BL/audit/INBOUND.md:193; readers inbound)
- `O:O-220` (1) --type-weight-display 600 against "size carries emphasis, not weight": weigh 400 as the library default. (2) A ... … (routed; BL/audit/INBOUND.md:195; readers inbound)
- `O:O-228` Page crossings on the lateral route grammar end near 600 ms on the world clock; the owner's "more deft, Apple-like" ... … (routed; BL/audit/INBOUND.md:203; readers inbound)
- `O:O-231` The 314 kB index stylesheet sets a 27 ms first style pass at 4x, the floor of Gregg's boot frame (94 ms). This is G11's … (routed; BL/audit/INBOUND.md:206; readers inbound)
- `O:O-242` The route grammar's clocks, measured: lateral does not read --route-world-exit-clock (only collapse does, ... (from daraksha) (routed; BL/audit/INBOUND.md:217; readers inbound)
- `O:O-245` In dark a PopoverContent card shows a warm radial glow the host does not draw: the plate's own lighting. A gradient on … (routed; BL/audit/INBOUND.md:220; readers inbound)
- `O:O-249` "animation between pages and views should be better defined and not animate quickly in from the bottom right. They ... … (routed; BL/audit/INBOUND.md:224; readers asks/inbound)
- `O:O-260` The low-blur register is the library default (from owner) (routed; BL/audit/INBOUND.md:235; readers asks/inbound)
- `O:O-289` The theme seat's fission is goo, Safari-compatible (from owner) (routed; BL/audit/INBOUND.md:264; readers asks/inbound)
- `git/branch/bm-study` bm/study: BM pass 6's slider byte-reading prototype (2 commits), the base BM-10's sheet check runs on (routed; BM/waves/BM-10.md:39; BM/study/DESIGN.md:214, :878; readers bm/git; round 1: BM-10.md:39 and BM/study/DESIGN.md:214, :878 run BM-10's sheet check on bm/study (Z-3, 12.0.0))

### 2.9 13.0.0, the blob run (after 12.0.0; no lane this month)

**The blob run (W-G.1, W-B.9, W-G.5, W-G.5b).** Booked by BL PLAN.md:415-416 to a branch cut after v12.0.0 merges; the train calls it past the owner's list (RELEASE-TRAIN.md:580-582). W-R.1's OQ-12 (W-R.1.md:194) sends W-G.7's aurora derive subpath here too, after W-G.1, which carries O-53 R-1 and O-107. No launch this month.

- `version/13.0.0` glass-ui 13.0.0, the blob run (routed; BL/driver/RELEASE-TRAIN.md:580; readers train)
- `bj-perf-w2` PERF W2 SHELL-FIELD-GOVERN (routed; BJ/waves/BAND-PERF.md:211; readers bj; round 2: #60b (W-G.3) and #69 (W-H.4) are split out as riders; #60c stays with W-G.1 in 13.0.0)
- `bj-gf-blob` GF-BLOB greenfield (routed; BJ/formation/greenfields/GF-BLOB-PASS3.md; readers bj)
- `bj-pex4` P-EX4 the four greenfields (routed; BJ/EXECUTION-PROGRESS.md:248; readers bj; round 2: its W-I.1 and W-G.4 halves are the riders bj-gf-dock #47a and bj-gf-aurora #49a; the blob greenfield stays in 13.0.0)
- `bj-ask-10` ASK-10 Constellation (routed; BJ/ASK.md:103; readers bj)
- `bj-ask-29` ASK-29 blob default identity (routed; BJ/ASK.md:312; readers bj)
- `bj-ask-30` ASK-30 blob thinking mood (routed; BJ/ASK.md:319; readers bj)
- `bj-ask-31` ASK-31 blob grab-and-fling (routed; BJ/ASK.md:325; readers bj)
- `bj-a12` A12 blob greenfield (routed; BJ/FEEDBACK-LEDGER.md:101; readers bj)
- `bj-a14` A14 procedural components (routed; BJ/FEEDBACK-LEDGER.md:103; readers bj; round 2: its W-G.4 half is the rider bj-gf-aurora #49a and its W-A.4 half the rider bj-a14 W-A.4; the blob half stays in 13.0.0)
- `BL-W-B.9` W-B.9: the constellation moved onto WebGPU; the Canvas2D module deleted with its last caller (routed; BL/waves/INDEX.md:43; readers blplan)
- `BL-W-G.1` W-G.1: W-ONE-ENGINE (WebGL2 deleted, device limits, the CSS ground, the run's harness) (routed; BL/waves/INDEX.md:78; readers blplan)
- `BL-W-G.5` W-G.5: W-BLOB-GREENFIELD (the colony, one settle signal, no shader shadow, one neutral stamp) (routed; BL/waves/INDEX.md:82; readers blplan)
- `BL-W-G.5b` W-G.5b: blob interaction (membrane modes, pointer, stir()) (routed; BL/waves/INDEX.md:83; readers blplan)
- `O:O-53` O-53 R-1: a shader-free aurora derive subpath (deriveAurora, paletteToCssGradient and types) (routed; BL/audit/INBOUND.md:10; BL/waves/W-R.1.md:194; readers inbound; round 1: R-1 is the same derive-subpath ask; OQ-12 sends it to 13.0.0 after W-G.1)
- `O:O-104` SS-8 GLASS ROWS, 21 asks (B24 0674 and Z4 AUP-22 are one ask, I-20). A11y floors (text 4.5:1, non-text 3:1): slider ... … (routed; BL/audit/INBOUND.md:76; readers inbound; round 2: only rows 8 and 9 (a parked Blob that a config write does not wake, and the Blob's dark tone) are W-G.5's, the blob run's; the other 17 cure rows are split out (O-104-TRIAGE.md:15-41), and rows 12 and 17 were declined)
- `O:O-104a` TRIAGE ACCEPTED as sorted, both declines (Z-Dock-13, B17 0483) accepted; value.js sets --ink-seam on its own tile. 0073 … (routed; BL/audit/INBOUND.md:77; readers inbound)
- `O:O-105` BLOB-LIT-LIGHTNESS. On the lit meatball the painted core sits about +0.17 L above the body stop it was given ... (from … (routed; BL/audit/INBOUND.md:78; readers inbound)
- `O:O-107` O-107: deriveAurora and its config ship beside the shader sources; a shader-free derive subpath (routed; BL/audit/INBOUND.md:80; BL/waves/W-R.1.md:194; readers inbound; round 1: INBOUND.md:80 placed it in W-D.1; W-R.1's OQ-12 (W-R.1.md:194, PLAN.md:416) sends the aurora derive subpath after W-G.1 into 13.0.0)
- `O:O-112` TWO W-G ROWS. (1) AURORA/BLOB-ARRIVAL-COMPILE: the arrival's shader compile and link run in one main-thread task, the ... … (routed; BL/audit/INBOUND.md:91; readers inbound; round 2: (1), the compile split, is split out as a W-G.6 rider; (2) stays with W-G.1 in 13.0.0)
- `O:O-115` TIER-PROBE-SYNC-LOSECONTEXT. probeWebGL2Renderer (src/composables/glass/webgl/useWebGLCanvas.ts:56-74, verified) ... … (routed; BL/audit/INBOUND.md:95; readers inbound)
- `O:O-153` HEROBLOB G-3 beside O-56. Consumer half CURED at value dda1f85c (HeroBlob parks on settled, not a wall clock; UIA-V-48 … (routed; BL/audit/INBOUND.md:128; readers inbound)
- `O:O-172` A blob interaction wave after W-G.5: the membrane modes, pointer physics, stir(), with A-1 to A-4 and S ruled YES (the … (routed; BL/audit/INBOUND.md:147; readers asks/inbound)
- `O:O-204` Three engine causes of fused-looking satellites: (1) orbit opacity 0.75 inflates the SDF by (1−q)·0.3, shrinking a 0.09 … (routed; BL/audit/INBOUND.md:179; readers asks/inbound)
- `O:O-403` Blob: "the blob should be far more fun to interact with, more engaging, squishy, have more depth": folded into the blob … (routed; BL/audit/INBOUND.md:393; readers asks/inbound)

### 2.10 Unbooked: the booking seat, records, and the owner

**The booking seat for every unplaced wave and "later minor" item** — run `placement-1204`, order 16 in section 4.2. Script: new `bl-placement-1204.js`. Waits on: any free seat (no code; it may start before the 11.2.0 close).

282 items. The 277 dropped ones are listed in section 3 with where each was last seen (36 other dropped items are taken by the runs named there). The rest:

- `BL-records-INDEX` waves/INDEX.md and PLAN.md out of step with the train (needs-run; BL/waves/INDEX.md:1; readers blplan)
- `O:O-74c` G-1 SHEET-POSITION (HIGH): SheetContent renders in flow (box top 1772 in an 844-tall viewport) because a ladder rung's … (owner-decision; BL/audit/INBOUND.md:30; readers inbound)
- `O:O-74d` Ten adoption rows read at 10.1.0, none shipped (ConfirmDialog, dock attribution menu, CopyButton, Aurora followPointer … (owner-decision; BL/audit/INBOUND.md:31; readers inbound)
- `O:tracker Popover tap mode` the tracker: a coarse-pointer Popover mode where the first outside tap also reaches the control under it (needs-run; BL/audit/INBOUND.md:465; readers inbound)
- `O:G-PV-1` atlas: DataTable column groups (needs-run; BL/audit/INBOUND.md:484; readers inbound)

**Records on master** — run `records-1204`, order 17 in section 4.2. Script: none; a records seat (or the orchestrator by hand). Waits on: none for the first three steps; M-26 landed for the BM-12 fold.

- `BM:bm-records-trueup` BM's records are stale after 2026-11-27 (needs-run; BM/PROGRESS.md:15; readers bm)
- `BM:bm-m26-vs-bm12` M-26's capsule slot (11.2.0) against BM-12's goo, BM.md section 7 and four notes that say no two docks couple before 12.0.0 (needs-run; BL/driver/RELEASE-TRAIN.md:436; readers bm)
- `git/push/master` Local master is 119 commits ahead of origin/master, at 7764fcd14 (needs-run; git -C glass-ui rev-list --count origin/master..master (15:24); readers git)
- `lane/B16-B17-briefs` B16's and B17's round-1 briefs are in no committed file (needs-run; BL/driver/RELEASE-TRAIN.md:1014; readers merge)
- `letters/carousel` Letter owed: carousel (11.1.2): the three notes to atlas and the sites, "ready to send" (needs-run; BL/design/carousel/SITES.md; readers merge)
- `letters/specular` Letter owed: specular (11.1.2): SITES notes (needs-run; BL/design/specular/SITES.md; readers merge)
- `letters/repin-ink` Letter owed: repin-ink (11.1.2): SITES notes (needs-run; BL/design/repin-ink/SITES.md; readers merge)
- `letters/atlas-minor` Letter owed: atlas-minor (M-1, M-2, M-3 and M-6, shipped in rc.1): SITES notes (needs-run; BL/design/atlas-minor/SITES.md; readers merge)
- `letters/m1-ports` Letter owed: m1-ports: SITES notes (needs-run; BL/design/m1-ports/SITES.md; readers merge)
- `letters/m1-asks` Letter owed: m1-asks: SITES notes (with the WebKit hover() sentence corrected first) (needs-run; BL/design/m1-asks/SITES.md; readers merge)
- `letters/atlas-rows` Letter owed: atlas-rows-1112: NOTE-atlas (needs-run; BL/design/atlas-rows-1112/NOTE-atlas.md; readers merge)
- `letters/sp-integ` Letter owed: sp-integ: NOTE-atlas ("Ready to send.") (needs-run; BL/audit/sp-integ/NOTE-atlas.md; readers merge)
- `letters/phone-scroll` Letter owed: phone-scroll: NOTE-atlas (needs-run; BL/audit/phone-scroll/NOTE-atlas.md; readers merge)
- `housekeeping/git` Git leftovers with every commit landed: branches bl/specular/proto, bl/specular/proto-b, … (needs-run; BL/driver/resume/totality/readers/git.json; readers merge)
- `housekeeping/keep-ports` ~/.claude/guard/keep-ports lines 10 and 11 still hold 4415 and 4416 for the BM study server, whose PID in … (needs-run; ~/.claude/guard/keep-ports:10-11; readers merge)
- `records/register-word-1111-exits` The 11-16 register sweep (wf_de5f1b76-599) owed a one-word edit after its runs ended; the word is still in … (needs-run; BL/driver/glass-11.1.1-exits.js:24; readers merge)
- `N/private-paths` Private log paths out of the committed docs (dropped; BL/driver/resume/LIVE-2026-11-29.md:75; readers resume/train; was: "those paths come out of the docs in a cleanup commit on master" (LIVE-2026-11-29.md:75); master still holds …)

**This audit.** Run `wf_1a745893-1d8` (`totality-audit-2026-12-04.js`): the merge at 14:49, round 1's critics at 15:05 and 15:07, the first revision at 15:27, round 2's critics at 15:45 and 15:47 (`critique.md` beside this file), and this second revision (Revisions, at the end).

- `TOTALITY` The totality audit (this run) (live; BL/driver/resume/PAUSE-2026-12-03-zone.md:274; readers asks/resume)
- `git/wc/totality-readers` Main checkout: totality/readers/ (this audit's ledgers) (live; git status --short (14:15); readers git)

**The owner's questions.** Every item here waits on him; section 6 groups them into questions as he would read them, each with its default.

47 items.

- `Q-1` The iPhone gate on the 11.1.2 build (15 steps; steps 1 and 5: a swipe on a Select's options picks nothing, a swipe from a Select's field in the drawer does not open it), unread on a device (owner-decision; BL/driver/RELEASE-TRAIN.md:833; BL/audit/phone-scroll/ROOT.md:727; readers train; round 1: the 15-step iPhone gate (audit/phone-scroll/ROOT.md:727) is unread on a device; steps 1 and 5 gate a ship)
- `Q-5` P6's size question: the fold's widths under Reduce Motion (ease over 120 ms with the (owner-decision; BL/driver/RELEASE-TRAIN.md:837; readers train)
- `Q-11` The real-Safari read of specular's dark Button rule (color-mix(in oklab (owner-decision; BL/driver/RELEASE-TRAIN.md:843; readers lanesB/train)
- `Q-12` Question 26, the dock's size: the code and bytes over 11.1.0's, with the list of (owner-decision; BL/driver/RELEASE-TRAIN.md:844; readers train)
- `Q-13` Question 23, a hovered icon against the current page's, with the reading that blocks (owner-decision; BL/driver/RELEASE-TRAIN.md:845; readers train)
- `Q-14` Question 24, icons at nine tenths beside words. (owner-decision; BL/driver/RELEASE-TRAIN.md:846; readers train)
- `Q-15` Question 25, a dock taller than one row. (owner-decision; BL/driver/RELEASE-TRAIN.md:847; readers train)
- `Q-16` Question 27, a dock with more buttons than fit (GL-9). (owner-decision; BL/driver/RELEASE-TRAIN.md:848; readers train)
- `Q-17` Question 28, a menu that opens over a live stage. (owner-decision; BL/driver/RELEASE-TRAIN.md:849; readers train)
- `Q-18` Question 29, a dock that pushes its row. (owner-decision; BL/driver/RELEASE-TRAIN.md:850; readers train)
- `Q-19` Question 30, Play under the pointer. (owner-decision; BL/driver/RELEASE-TRAIN.md:851; readers train)
- `Q-20` Question 12, the 17 names no site uses: delete them in the dock release (a major) or in (owner-decision; BL/driver/RELEASE-TRAIN.md:852; readers train)
- `Q-21` Paper on floating surfaces (atlas's G10, CLASSIFY's paper rows). (owner-decision; BL/driver/RELEASE-TRAIN.md:853; readers train)
- `Q-23` BM-14's discrete slider, BM-15's Blob body and BM-5's spectrum line, each shown before (owner-decision; BL/driver/RELEASE-TRAIN.md:855; readers train)
- `Q-24` O-2, the toast's vanish. O-1 is closed on the law, and he is told. (owner-decision; BL/driver/RELEASE-TRAIN.md:856; readers bm/train)
- `Q-25` W-R.1's OQ-1: a held control moves with the page, or glides. (owner-decision; BL/driver/RELEASE-TRAIN.md:857; readers lanesA/train)
- `Q-26` W-R.1's OQ-2: the blur register (u/dp or master's rungs). (owner-decision; BL/driver/RELEASE-TRAIN.md:858; readers train)
- `L6/LF15` LF-15 / O-390 (e), the light Dialog's dark pool (owner-decision; BL/driver/RELEASE-TRAIN.md:1249; readers lanesB/train)
- `L6/LF2` LF-2, a Chip past 32 px is not a capsule (owner-decision; BL/driver/RELEASE-TRAIN.md:1249; readers lanesB/resume/train)
- `N/S7` O-442 S7, read on a device (owner-decision; BL/driver/RELEASE-TRAIN.md:385; readers train)
- `ask-disk-residue` Trees and caches the permission check would not let the seats delete (owner-decision; BL/driver/resume/PAUSE-2026-12-03-zone.md:27; readers asks/resume)
- `lanesA:cm/webkit-report` Colour-mix WebKit report (reduced.html) for bugs.webkit.org (owner-decision; BL/design/colormix-crash/WEBKIT-REPORT.md:5-7; readers lanesA)
- `lanesA:df/tooltip` Dock frames item 5: fourier's theme-seat tooltip at the screen's left edge (owner-decision; BL/design/dock-frames/ROOT.md:239; readers lanesA)
- `lanesA:ds/phone` Dock-safari and dock-hover: the owner's iPhone read (iOS version, tab layout, first tap near the minimized bar, safe-area … (owner-decision; BL/design/dock-safari/ROOT.md:279-284; readers lanesA)
- `lanesA:ds/centring` Dock-safari 4c: whole-pill centring of a folded dock with a persistent end (owner-decision; BL/design/dock-safari/ROOT.md:219-241; readers lanesA)
- `lanesB:marks/owner-4q` marks: the owner's four questions (plain rule or round-ended; drop strike and ring; mark-clear for descenders; … (owner-decision; BL/design/marks/OWNER-READ.md:27; readers lanesB)
- `lanesB:material/owner` material: the owner's confirmations F-1', D-1', C-2 and the safaridriver checkbox (owner-decision; BL/design/material/REGISTRY.md:3630; readers lanesB)
- `lanesB:phone-register/caption-floor` phone-register: --type-caption-floor as a second new public name (owner-decision; BL/design/phone-register/critique.md:670; readers lanesB)
- `lanesB:repin-leave/reduced-glide` repin-leave: a reopen while the plate leaves glides to its trigger under reduced motion too (travel) (owner-decision; BL/design/repin-leave/ROOT.md:683; readers lanesB)
- `lanesB:tile/owner` tile: the owner's items (PRT-tint floor fix, Q-11 the travelling body, the safaridriver checkbox, an on-device capture of … (owner-decision; BL/design/tile/REGISTRY.md:1; readers lanesB)
- `BM:bm-artifact-mistake` A private artifact published by mistake on 2026-11-24 (the first BM.md text) (owner-decision; BM/FORMATION.md:87; readers bm)
- `BM:bm-valuejs-taste` value.js's taste list with the owner: knobs, the gilt's gold, the seat's pill, the theme split, BLOB_HERO and fission … (owner-decision; BM/answers/value-js-2026-11-27.md:3; readers bm)
- `BL-OW-5` OW-5 the three R-7 captures for IOS27-MICRO (W-I.6) (owner-decision; BL/LEDGER.md:326; readers bj/blplan)
- `BL-OW-6` OW-6 the Sigma-width denominator for GF-TIMELINE (ASK-7) (owner-decision; BL/LEDGER.md:327; readers bj/blplan)
- `BL-OW-8` OW-8 the W-FROST-II glance with F48's blur ladder (owner-decision; BL/LEDGER.md:329; readers bj/blplan)
- `BL-W-B.13` W-B.13: npm Trusted Publisher, then the NPM_TOKEN secret and release.yml's env pair deleted (OW-1, OW-2) (owner-decision; BL/waves/INDEX.md:47; readers blplan)
- `BL-OW-7` LEDGER OW-7: the F-15 glances: the rim, the cartoon under-stamp, one aurora per category and the header size, O-74 §4 and §9 (owner-decision; BL/LEDGER.md:328; readers blplan)
- `BL-OW-9a` LEDGER OW-9a: an owner quote for W-B.14's RETIRE of its owner asks (owner-decision; BL/LEDGER.md:330; readers blplan)
- `BL-OW-9b` LEDGER OW-9b: an owner quote for W-B.15's R11 RETIRE (owner-decision; BL/LEDGER.md:331; readers blplan)
- `BL-OW-9c` LEDGER OW-9c: an owner quote for W-H.3's RETIREs (owner-decision; BL/LEDGER.md:332; readers blplan)
- `BL-OW-9d` LEDGER OW-9d: an owner quote for W-I.4's RETIREs (owner-decision; BL/LEDGER.md:333; readers blplan)
- `BL-DOCKET-Q063` LEDGER DOCKET-Q063: the 07-27 exemplar recording's preservation (RETIRE, shown to the owner in W-L.8) (owner-decision; BL/LEDGER.md:341; readers blplan)
- `O:O-94a` ERRATUM beside O-94 R-2 (O-94 not rewritten): R-2 narrows to the ToggleGroup ITEM's selected fill and pill radius ... … (owner-decision; BL/audit/INBOUND.md:56; readers inbound; round 1: INBOUND.md:56: 'Rides O-94 R-2: D4 (selection on a tile, the bare item). PLACEMENT OWED (owner) unchanged')
- `O:O-364` Adoption read, holds: the dark hover fill lightens the plate in both engines; all 20 docks and their seats are full ... … (owner-decision; BL/audit/INBOUND.md:349; readers inbound)
- `O:O-404` Surfaces: "the dropdowns, popups, etc, are not quite glassy and transparent like glass-ui". Placed after value.js's ... … (owner-decision; BL/audit/INBOUND.md:394; readers asks/inbound)
- `ask-capsule-placement` The capsule's placement on the invitation: hold still or ride the pair (put to the owner by the wedding desk) (owner-decision; BL/driver/resume/PAUSE-2026-12-03-zone.md:208; readers asks)
- `O:O-338/page-plate` O-338's second half: a ruling for W-B.17's restraint ceiling, a page-sized plate static by default and live glass for … (owner-decision; BL/audit/INBOUND.md:313; readers merge)

## 3. Dropped items, with where each was last seen

313 items: 91 BL band waves and wave pieces, 146 rows that ride only those waves, and 76 others. Every one is given to a run in section 4; none stays without a home. By run: `placement-1204` 277, `sheets-1121` 7, `close-1120` 5, `b10-controls` 5, `b5-dock` 4, `b11-reduced` 3, `b24-census` 3, `b9-rings` 2, `surfaces-1121` 2, `records-1204` 1, `f-rows-1140` 1, `b12-demo` 1, `b6-menus` 1, `b19-dock-pass-10` 1. A wave or rider taken by a run other than `placement-1204` is marked so below.

### 3.1 The BL band waves with no release, and the rows that ride them

BL was formed as 110 wave specs for 10.2.0 and 11.0.0. 10.2.0 was never cut and 11.0.0 shipped without the band waves; `waves/INDEX.md` still reads "unplaced" for 94 of its 106 rows, and no train row, lane, driver or run carries them (blplan). The bj and inbound readers routed rows into these waves; until a wave has a release, its rows have no vehicle either. Last seen for every wave: `BL/waves/INDEX.md` (release column "unplaced") and its own spec. Taken by: `placement-1204`, which places each in 11.2.1, 11.3.0, 11.4.0 or 12.0.0 with a lane, or retires it with its reason.

- `W-0.1` material: W-0.1, the converged floor's minor split (card pole, light rungs and bound, state fills, one field surface, … Last read: waves/INDEX.md:15 marks W-0.1 unplaced; its release 10.2.0 was never cut; at b172fbfed `--glass-bound` has 0 hits in src and `--ink-perimeter` is 0.48 … Riders: `O:O-62`, `O:O-66a`, `O:O-98`, `O:O-109`, `O:O-111`, `O:O-114`, `O:O-130`, `O:O-135`, `O:O-146`, `O:O-174`, `O:O-182`, `O:O-56 G-2`, `O:O-66 §1`, `O:O-122 G-15`, `O:O-100 R-3`, `O:O-104 (3)(4)(21)`, `O:O-94 R-3`.
- `W-H.2` material: W-H.2, floor v11's dark arm (R-32 focus veil tone, dark perimeter 0.60) and the --control-surface-blur / … Last read: waves/INDEX.md:87 marks W-H.2 unplaced; at b172fbfed `--glass-focus-veil-tone` has 0 hits and `--control-surface-blur` is still in src (7 hits)
- `W-H.1` material: W-H.1, the sampler, clamp, knee and --glass-backdrop-luma deleted (FL-1, FL-16) Last read: waves/INDEX.md:86 marks W-H.1 unplaced; `--glass-backdrop-luma` still has 17 hits in src at b172fbfed Riders: `O:O-104 (5)`, `O:C-2 (1)`.
- `W-D.1` structure: W-D.1, colocation and the placement seal (F-55 to F-59) Last read: waves/INDEX.md:55 marks W-D.1 unplaced; its §0 gate is met by D1's record Riders: `bj-colo-w1`, `bj-colo-w2` (taken by `b24-census`), `bj-colo-w3`, `bj-doctruth-idioms`, `bj-a07`, `O:O-93`, `O:O-104 (19)`.
- `W-0.2` W-0.2: the pressed ToggleGroupItem takes a consumer tint (O-76; loop D3) Last read: `--toggle-tint` has 0 hits under src on release/11.2.0 (b172fbfed) and master (fac22777a). INDEX release column 'unplaced'; no commit under src names the wave … Riders: `O:O-76`.
- `W-0.3` W-0.3: Configurator layer header, row token name and easing literal never ellipsize (O-77, O-77a, O-89) Last read: release/11.2.0 src/components/configurator/ConfiguratorLayer.vue:154 and :157 still carry `truncate` on the label and the token name. INDEX release column … Riders: `O:O-77`, `O:O-77a`, `O:O-89`, `O:O-138`, `O:O-141`.
- `W-0.4` W-0.4: menu content on its z rung; `data-reveal` namespaced (O-78, O-81 (4)) Last read: `data-reveal` still has 50 hits under src on release/11.2.0. The wave's carried obligation (CUR:44, the menu contract's fixed 30 ms wait) landed separately in … Riders: `O:O-81 (4)`.
- `W-0.5` W-0.5: MIGRATION rows for the 7.0.0 aged-paper line and the Button variant to emphasis-and-tone table (O-79) Last read: release/11.2.0 MIGRATION.md has 0 'paper-aged' lines and no variant-to-emphasis-and-tone table (only the 7.0.0 removal line at :2057). INDEX release column … Riders: `O:O-79`.
- `W-0.6` W-0.6: seedField keeps the 3.13.0 draw order; depth draws from its own stream (O-81 (5)) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; … Riders: `O:O-81 (5)`.
- `W-0.8-rest` W-0.8's remainder: scroll compact, the rim as an opt-in plate seat, the press direction, the state attribute, Q-10's … Last read: W-I.8.md:241-243 'Not in this wave: the rest of W-0.8's unit and W-I.1'; design/dock/LANDING.md:15 'The rest of the loop's unit (scroll compact, the rim, the … Riders: `O:O-84`, `O:O-84a`, `O:O-55 R-1 R-2`, `O:O-104 (13)`.
- `W-0.9` W-0.9: the card title rung as a named token `--type-card-title` (O-74b) Last read: `--type-card-title` has 0 hits under src on release/11.2.0 and master. INDEX release column 'unplaced'; no commit under src names the wave (git log --all … Riders: `O:O-74b`.
- `W-0.10-tooltip` W-0.10's TooltipContent half: the same declared `reference` Last read: release/11.2.0 src/components/tooltip/TooltipContent.vue has 0 'reference' lines; INDEX:23 'TooltipContent's half is unplaced' Riders: `O:O-82`, `O:O-96`.
- `W-0.12` W-0.12: the zero-width morph window (L04-M33, a disease row), decided on W-0.8's carrier Last read: W-I.8.md names neither W-0.12 nor L04-M33; the carrier it was to read is replaced by W-I.8's. INDEX release column 'unplaced'; no commit under src names the …
- `W-A.1` W-A.1: the visual harness repaired (typechecked, manifest-routed, engines by name, one colour source, one output root) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-A.2` W-A.2: W-REGISTER-COLLAPSE, one roster of 40 to 60 invariants each seen red on its shipped detector Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; … Riders: `bj-gates-w1`, `bj-pex1`, `bj-row93-scrim`, `bj-luna-backlog`.
- `W-A.4` W-A.4: the GPU leg (aurora, blob and fourier floors on the WebGPU primary, a chroma floor, a tag receipt) Last read: The GPU lane exists ad hoc (dock pass 9 read G-11 on it, FORMATION-PROGRESS.md:1178) but the wave's floors, chroma floor and receipt check are unbuilt. INDEX … Riders: `bj-ask-9`, `bj-a14 W-A.4`.
- `W-A.5` W-A.5: W-PAYLOAD-INVARIANT, one CI gate on what a consumer loads and an exact surface per subpath Last read: the exact-equality `.bundle-ratchet` still rebinds each release (memory: glass-ui 11.1.x notes). INDEX release column 'unplaced'; no commit under src names the …
- `W-A.6` W-A.6: W-SAFARI-BAND, the owed real-Safari cells in one serialized session Last read: Step 0 is met: ~/Library/WebDriver/com.apple.Safari.plist reads AllowRemoteAutomation => true (mtime 2026-11-04 11:16; LEDGER OW-3). No Safari-app run since. … Riders: `BL-OW-3-device`.
- `W-B.1` W-B.1: verify-ledger.mjs on the committed LEDGER's four terminals Last read: no verify-ledger file in the tree at release/11.2.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no …
- `W-B.2` W-B.2: W-MAIL-INTAKE and the reply letter answering O-53 to O-68, O-74 and C-2 with landing versions (LEDGER CUR:41) Last read: audit/replies/ holds only the 2026-11-04 value-js-e7 letters; no reply to value-js-30 or lot-assay-e0 for O-53 to O-68. INDEX release column 'unplaced'; no …
- `W-B.3` W-B.3: W-RECAP-CARRY, every owner ask carried to a wave or declined in his words; D-3's eight laws as text of record Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-B.4` W-B.4: owner glances with paired captures (rim, cartoon under-stamp, aurora per category, header text, confirm, slider floor) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; …
- `W-B.5` W-B.5: V-A95 decided (RETIRE with a tracked drag e2e) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-carry-va95`.
- `W-B.7` W-B.7: the tags field decided (RETIRE; tombstones leave src) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-B.8` W-B.8: DotRing's export built with the direct-wrap leave arm (RT-28D, RT-28E) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-B.10` W-B.10: the Σwidth denominator kept; `useAnisotropicExtent` folded into W-I.6 Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; … Riders: `bj-reduction-w5`, `bj-ask-7`.
- `W-B.11` W-B.11: the design canon decided (RETIRE the salvaged body and emitter; canon derived) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-B.12` W-B.12: the shadcn IDIOM-CLEARED column decided (RETIRE) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-B.14` W-B.14: the source-derived colour registers decided (RETIRE under E-5, his words asked) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; …
- `W-B.15` W-B.15: scroll glide decided (the run's glide to the dock loop; no scripted page scroller) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; …
- `W-C.1` W-C.1: one scratch root; no tooling and no media under docs/ Last read: driver scripts and design media still live under docs/tranches/BL (driver/ holds about 200 files). INDEX release column 'unplaced'; no commit under src names …
- `W-C.2` W-C.2: W-DEMETA-II, no tranche meta in live artefacts; comments state the present Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-ask-8`.
- `W-C.3` W-C.3: W-DOC-TRUTH invariants; generated value tables Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-doctruth-truthup`, `bj-ask-17`.
- `W-C.4` W-C.4: W-TOKEN-HYGIENE, every token declared once, read, and read without a literal fallback Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-gf-dock #47b`.
- `W-C.5` W-C.5: one dark authority, one colour leaf, one randomness source, generated tables Last read: O-175 (1) shipped in 10.1.5 and O-175 (2), (3) in 11.1.0 (INDEX:54); the rest is unbuilt. INDEX release column 'unplaced'; no commit under src names the wave …
- `W-D.2` W-D.2: W-PERIPHERY, config, workflows, harness and demo on W-D.1's shape Last read: the demo was rebuilt since (b4d29361a, 0a42c54f7, 4c8d0d428), so its 40-file move list is stale. INDEX release column 'unplaced'; no commit under src names the …
- `W-E.1` W-E.1: W-SAFE-EDGE, four root safe-area tokens read by every edge-anchored surface Last read: on release/11.2.0 only the deck stage and the Sheet read env(safe-area-inset-*) (src/components/sheet/styles.css:665, :788, :857); no root tokens. INDEX …
- `W-E.2` W-E.2: W-SURFACE-GEOMETRY and the containment row Last read: O-184 (the rounded table) shipped ahead in 11.1.0 (INDEX:58). INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, … Riders: `O:O-61 R-1`.
- `W-E.3` W-E.3: the Sheet (dock-reach inset, resolved detent ladder, anchored-edge bleed) Last read: O-179 shipped in 11.1.0; audit/triage-1119/PLACED.md:33 (G10 (4)) books its floor part with LF-16 under the old '11.3.0', which D10 maps to 11.4.0 … Riders: `bj-fm-w7`, `O:O-137`.
- `W-E.4` W-E.4: the overlay layer contract (z, edge, dismissal, host, outside, block ceilings, one cast) Last read: O-178 shipped ahead in 11.1.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, … Riders: `O:O-106`, `O:O-154`, `O:O-104 (10)(15)`.
- `W-E.5` W-E.5: W-TOAST (one viewport, a queue, one announce channel, placement below sm) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-fm-w1`, `bj-f20`, `O:O-90`, `O:O-145`.
- `W-E.6` W-E.6: W-CHIP (per-instance composites, cn() shorthands, the chip's X-gates) Last read: O-158 (the bare Badge) shipped ahead in 11.1.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no …
- `W-E.7` W-E.7: W-DENSITY-DECIDE and the sweep; one coarse type model Last read: audit/triage-1119/PLACED.md:31 books its SegmentedTabs and caption-floor line into the old '11.3.0' (now 11.4.0 by D10); the rest of the sweep has no booking. … Riders: `O:O-131`.
- `W-E.8` W-E.8: the off-role 12 px radius rung re-seated; a role invariant replaces the latch Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-material-w1`, `bj-f15`.
- `W-E.9` W-E.9: W-CEL-CONTAINER, specimens and components lay out by their container Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-story-width-hierarchy`, `bj-f14`.
- `W-E.10` W-E.10: the demo remainder (a preview on every card, OKLCH stills, per-page aurora, the shell at the phone cell) Last read: the demo rebuild P0 to P17 (merged b4d29361a, 0a42c54f7, 4c8d0d428; live 2026-11-22) changed its ground and may meet some items; none re-measured. The bj … Riders: `bj-reduction-w3`, `bj-story-taxonomy`, `bj-story-copy-canon`, `bj-story-configurator-std`, `bj-story-preview-card`, `bj-ask-13`, `bj-f01`, `bj-f03`, `bj-f09`, `bj-f10`, `bj-f11`, `bj-f29`, `bj-f43`, `bj-f44`, `bj-f45`, `bj-a05`, `bj-a06`.
- `W-E.11` W-E.11: the brand face (one path, preloaded, a display ruling) Last read: O-173 G2 (fonts as files) shipped in 11.1.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no … Riders: `O:O-122 G-16`.
- `W-E.13` W-E.13: W-PRINT (the deck's page geometry on a named page; one library print arm) Last read: the deck @page half shipped in 10.1.4 (FORMATION-PROGRESS.md:735-751, tag at fd494d7ab); the print arm is unbuilt. INDEX release column 'unplaced'; no commit …
- `W-E.14` W-E.14: the configurator envelope keeps its controls (a disease row) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-F.1` W-F.1: W-SPRING-ONE (one step-able spring, one clock); also holds REF study's M-08-RV review Last read: O-168 (2) and O-180's three sites shipped in 11.1.0; BM-3 may meet O-168 (1). INDEX release column 'unplaced'; no commit under src names the wave (git log …
- `W-F.2` W-F.2: W-INTERRUPT and the end-of-gesture helper Last read: O-181 shipped ahead in 11.1.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, …
- `W-F.3` W-F.3: offsets and releases from position (scroll chrome, carousel lag, worm trail, detent throw) Last read: the carousel lag is the carousel lane's (11.1.2 cure, F-16 to F-18 in 11.4.0); the rest is unbuilt. INDEX release column 'unplaced'; no commit under src names … Riders: `bj-reduction-w9`, `bj-ask-4`, `bj-f42`.
- `W-F.4` W-F.4: W-EXTENT-OWNED Last read: O-171 R-1 and O-189 shipped ahead in 11.1.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no …
- `W-F.5` W-F.5: W-DIRECTION (direction and writing mode as inputs to every axis) Last read: O-173 G1 shipped ahead in 11.1.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, …
- `W-F.6` W-F.6: compositor-only idle life Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-104 (16)`.
- `W-F.7` W-F.7: W-THEME-SWAP, every theme flip atomic Last read: release/11.2.0 src/components/dark-mode-toggle/DarkModeToggle.vue:19 still defaults disableTransitions to false. INDEX release column 'unplaced'; no commit …
- `W-G.2` W-G.2: one device-loss subscription Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-54`, `O:O-136`.
- `W-G.3` W-G.3: W-LUMA-EVENTED and W-AURORA-CLOCK Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-108`, `O:O-117`, `O:O-60 non-dock rows`, `bj-perf-w2 #60b`.
- `W-G.4` W-G.4: W-AURORA-GREENFIELD Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; … Riders: `bj-ask-20`, `bj-ask-28`, `bj-gf-aurora #49a`.
- `W-G.6` W-G.6: the mount-path pass Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-112 (1)`.
- `W-H.3` W-H.3: W-GLASS-REGISTER-DECIDE on the converged ladder Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; … Riders: `bj-material-w3`.
- `W-H.4` W-H.4: W-PERF (count gates, the boot shell, the low-power register) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it; … Riders: `bj-perf-w1`, `bj-perf-w3`, `bj-a17`, `bj-perf-w2 #69`.
- `W-H.5` W-H.5: the transmissive well (a disease row; loop D3) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-H.6` W-H.6: the backdrop's edge sample (T-45, a disease row; loop D3) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-I.1` W-I.1: the rest of the dock on the carrier (plate and port drawing, edges, the state attribute, the crash-free edge, … Last read: O-169 (border progress) and O-188 (the gliding mark) shipped in 11.1.0; the cut cap's strike moved into W-I.8; W-I.8.md:241-243 leaves the rest out. INDEX … Riders: `O:O-67 edges`, `bj-gf-dock #47a`.
- `W-I.2` W-I.2: one marker-based member query; the named toolbar Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-a11y-w5`.
- `W-I.3` W-I.3: W-HOVER-GUARD, CSS and script Last read: O-161 shipped ahead (inbound reader: done). INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no …
- `W-I.4` W-I.4: W-DOCK-COMPOSE-DECIDE (link verb, dock-as-hub; loop D2) Last read: D2 closed into W-I.8 without it. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, …
- `W-I.5` W-I.5: the retired dock facilities (#48 fission, V-H morph; a disease row) Last read: fission now lives in W-I.8 R-6 (12.0.0 seat, Z-12) and BM-12's goo; the wave's decision is unrecorded. INDEX release column 'unplaced'; no commit under src … Riders: `bj-ask-14`.
- `W-I.6` W-I.6: the dock hallmarks, OWED-3 and the R-7 captures (disease rows) Last read: hallmark 1 (the squish) conflicts with the restraint precept (O-203), which no record has applied to this wave; docket OW-5 pending. INDEX release column … Riders: `bj-pex3 #67a #67c #67d`.
- `W-I.7` W-I.7: the dock run's box (border-box, the seat transition, the ring reserve; a disease row) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-63 ring reserve`.
- `W-K.1` W-K.1: W-ROOT-RELATIVE (the host read from the node's own root) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-K.2` W-K.2: W-COMMAND (a non-modal listbox; the dialog palette owns focus) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-K.3` W-K.3: W-FOCUS-LIFECYCLE Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-104 (11)`.
- `W-K.4` W-K.4: one ring register with its forced-colours arm Last read: lane B9 (rings, 11.2.1) carries ring paint rows 137 to 147, not this register. INDEX release column 'unplaced'; no commit under src names the wave (git log … Riders: `O:O-92`, `O:O-104 (6)`.
- `W-K.5` W-K.5: one current-row channel Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-K.6` W-K.6: the a11y sweep and one keystroke predicate Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-K.7` W-K.7: W-ARRIVAL (one owner per arrival) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `bj-story-transitions`, `bj-perf-w4`, `bj-f05`, `bj-f06`, `bj-f07`, `O:O-104 (18)`.
- `W-K.8` W-K.8: W-FORM-PARTICIPATION Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-K.9` W-K.9: W-FINDABLE (closed is a platform state) Last read: no `hidden="until-found"` under src on release/11.2.0. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); …
- `W-K.10` W-K.10: W-TEXT-ONCE Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-K.11` W-K.11: an option's focus model is its listbox's; Card's role and tabindex (a disease row) Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-L.1` W-L.1: each API ask cured, answered or declined (useConfirm, CardHeader actions, the DataTable contract §3.21-3.22, and … Last read: some asks were answered in INBOUND as they came; the wave's cures are unbuilt; the inbound reader routes 11 rows into it. INDEX release column 'unplaced'; no … Riders: `O:O-86`, `O:O-97`, `O:O-150`, `O:O-65 P-2`, `O:O-104 (20)`, `O:O-120 G-14`, `O:O-61 R-3`, `O:O-74a easing`.
- `W-L.2` W-L.2: the type surface, runtime witnesses, the strictTemplates fixture Last read: no checkUnknownEvents in src. INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, … Riders: `O:O-57`, `O:O-140`, `O:O-152`, `O:O-104 (7)`.
- `W-L.3` W-L.3: W-PEER-TRUTH, the consumer matrix and SSR hydration Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it
- `W-L.4` W-L.4: W-DRAG-MORPH-SETTLE and scaena's fork fix upstream Last read: INDEX release column 'unplaced'; no commit under src names the wave (git log --all --grep, 2026-12-04); no RELEASE-TRAIN row, lane, driver or run carries it Riders: `O:O-116`.
- `W-L.5` W-L.5: the value.js colour boundary (GlassColorError published; the 4.1.0 lock bump) Last read: release/11.2.0 package-lock.json resolves @mkbabb/value.js to 4.0.0; GlassColorError is exported from no entry (only a doc line at …
- `W-L.6` W-L.6: the P-6 census, every published symbol has a reader or leaves Last read: BM-9 and B24's census remove named symbols only; no wave counts every export. INDEX release column 'unplaced'; no commit under src names the wave (git log … (taken by `b24-census`)
- `W-L.8-close` W-L.8's close: the command checklist, the P-6 overfitting audit, the archaeology duty, BL's FINAL.md Last read: PLAN.md:24 'BL closes when the 11.0.0 tag is live ... and FINAL.md lands'; 11.0.0 shipped without BL's waves and no docs/tranches/BL/FINAL.md exists; no train … Riders: `bj-carry-overfit`.
- `LEDGER-rows` BL's LEDGER rows (808 carried rows and 442 INBOUND-MAP rows) whose terminal is BUILD or FOLD in a wave listed above as … Last read: each row names its wave; this reader did not re-measure rows one by one. Rows into routed waves (W-R.1, W-J.1, W-J.2, W-G.7, the blob run, W-B.16 to W-B.19, …
- `DOCKET-Q-10` LEDGER DOCKET-Q-10: D2 rules Q-10, the collapsed summary's square Last read: D2 closed without ruling it (design/dock/LANDING.md:15 hands Q-10 to INDEX); rides W-0.8's dropped remainder
- Riders booked to `BL band waves (by family)` (the wave is listed under a family): `bj-pex2`, `bj-annotations`, `bj-atlas-grows`, `bj-refinement-waves`, `O:O-59`, `O:O-74`, `O:O-119`.
- Riders booked to `W-0.11` (the wave is obsolete or shared; see section 10): `bj-f48`, `O:O-87`.

Rider titles, for the booking seat:

- `bj-gates-w1` GATES W1 GATE-COLLAPSE: the invariant-set collapse (booked to BL W-A.2 (unplaced); BJ/waves/BAND-GATES.md:60)
- `bj-material-w1` MATERIAL W1 RADIUS-ROLE (booked to BL W-E.8 (unplaced); BJ/waves/BAND-MATERIAL.md:73)
- `bj-material-w3` MATERIAL W3 GRADED-BACKDROP-JUDGE (booked to BL W-H.3, W-A.6, W-B.3 (unplaced); BJ/waves/BAND-MATERIAL.md:499)
- `bj-reduction-w3` REDUCTION W3 DELETE (and the compositions prune) (booked to BL W-E.10 (unplaced); BJ/waves/BAND-REDUCTION.md:362)
- `bj-reduction-w5` REDUCTION W5 TIMELINE (GF-TIMELINE) (booked to BL W-B.10 (unplaced); BJ/waves/BAND-REDUCTION.md:663)
- `bj-reduction-w9` REDUCTION W9 SCROLL-REVEAL (booked to BL W-F.3, W-C.2, W-B.12, W-C.5, W-C.4 (unplaced); BJ/waves/BAND-REDUCTION.md:858)
- `bj-story-taxonomy` STORY W1 TAXONOMY (booked to BL W-E.10 (unplaced); BJ/waves/BAND-STORY.md:97)
- `bj-story-copy-canon` STORY W2 COPY-CANON (booked to BL W-E.10, W-C.2 (unplaced); BJ/waves/BAND-STORY.md:196)
- `bj-story-configurator-std` STORY W3 CONFIGURATOR-STD (booked to BL W-E.10, W-E.14 (unplaced); BJ/waves/BAND-STORY.md:279)
- `bj-story-width-hierarchy` STORY W4 WIDTH-HIERARCHY-TRUTH (booked to BL W-E.9, W-E.7 (unplaced); BJ/waves/BAND-STORY.md:350)
- `bj-story-preview-card` STORY W5 PREVIEW-CARD (booked to BL W-E.10 (unplaced); BJ/waves/BAND-STORY.md:410)
- `bj-story-transitions` STORY W7 STORY-TRANSITIONS (booked to BL W-K.7, W-C.3, W-A.2 (unplaced); BJ/waves/BAND-STORY.md:549)
- `bj-perf-w1` PERF W1 BOOT-DIET (booked to BL W-H.4 (unplaced); BJ/waves/BAND-PERF.md:70)
- `bj-perf-w3` PERF W3 DEFERRED-PAINT (booked to BL W-H.4 (unplaced); BJ/waves/BAND-PERF.md:337)
- `bj-perf-w4` PERF W4 ROUTE-PENDING (booked to BL W-K.7, W-H.4 (unplaced); BJ/waves/BAND-PERF.md:461)
- `bj-a11y-w5` A11Y W5 (W5-A dock keyboard) (booked to BL W-I.2 (unplaced); BJ/waves/BAND-A11Y.md:276)
- `bj-colo-w1` COLOCATION W1 COLO-1 (booked to BL W-D.1 (unplaced); BJ/waves/BAND-COLOCATION.md:76)
- `bj-colo-w2` COLOCATION W2 COLO-2: the ./sidebar demotion (booked to BL W-D.1 (unplaced; needs a major); BJ/waves/BAND-COLOCATION.md:261)
- `bj-colo-w3` COLOCATION W3 COLO-3 (G-COLOCATED) (booked to BL W-D.1 (unplaced); BJ/waves/BAND-COLOCATION.md:348)
- `bj-doctruth-truthup` DOC-TRUTH W-DOC-TRUTHUP (booked to BL W-C.3 (unplaced); BJ/waves/BAND-DOC-TRUTH.md:38)
- `bj-doctruth-idioms` DOC-TRUTH W-IDIOMS-COLOCATION-REWRITE (booked to BL W-D.1 (unplaced); BJ/waves/BAND-DOC-TRUTH.md:243)
- `bj-fm-w1` FM W1 TOAST-DIALOG-PARITY (booked to BL W-E.5 (unplaced); BJ/waves/BAND-FEEDBACK-MOTION.md:57)
- `bj-fm-w7` FM W7 SHEET-MOTION-DEBT (wave level) (booked to BL W-E.3, W-H.4, W-A.6 (unplaced); BJ/waves/BAND-FEEDBACK-MOTION.md:384)
- `bj-pex1` P-EX1 BAND-GATES first (booked to BL W-A.2 (unplaced); BJ/EXECUTION-PROGRESS.md:245)
- `bj-pex2` P-EX2 the wide band pipeline (booked to BL band waves; BJ/EXECUTION-PROGRESS.md:246)
- `bj-carry-va95` V-A95 RETIRE-OR-CONFIRM (the reverse-drag black backdrop) (booked to BL W-B.5 (unplaced); BJ/PLAN.md:286)
- `bj-carry-overfit` The overfitting audit owed at close (booked to BL W-L.8 (unplaced); BJ/PLAN.md:351)
- `bj-row93-scrim` Row 93 IMMERSIVE-SCRIM (booked to BL W-A.2 (unplaced); docs/tranches/BK/PORT.md:181)
- `bj-annotations` Ledger annotations owed at band-open: K4, K5, K6, J1, J3, J5, K1 (booked to BL band waves; BJ/EXECUTION-PROGRESS.md:303)
- `bj-atlas-grows` Atlas Q G-rows G-1..G-4, G-6, G-CLOSE (booked to BL band waves; BJ/EXECUTION-PROGRESS.md:270)
- `BL-OW-3-device` Safari device lane (the conditional device-capture lane; OW-3) (booked to BL W-A.6 (unplaced); BL/LEDGER.md:324)
- `bj-ask-4` ASK-4 reveal/scroll family (booked to BL W-F.3, W-C.2 and kin (unplaced); BJ/ASK.md:50)
- `bj-ask-7` ASK-7 timeline shape (booked to BL W-B.10 (unplaced); BJ/ASK.md:79)
- `bj-ask-8` ASK-8 DataTable (booked to 11.2.0 atlas lane, BL W-C.2; BJ/ASK.md:88)
- `bj-ask-9` ASK-9 FourierField (booked to BL W-A.4, W-E.10, W-F.1 (unplaced); BJ/ASK.md:96)
- `bj-ask-13` ASK-13 compositions prune (booked to BL W-E.10 (unplaced); BJ/ASK.md:123)
- `bj-ask-14` ASK-14 dock fission fork (booked to BL W-I.5 (unplaced); BJ/ASK.md:137)
- `bj-ask-17` ASK-17 dock keyboard comment truth-up (booked to BL W-C.3 (unplaced); BJ/ASK.md:164)
- `bj-ask-20` ASK-20 aurora crayon scope (booked to BL W-G.4 (unplaced); BJ/ASK.md:190)
- `bj-ask-28` ASK-28 aurora DUSK/DAWN quartet (booked to BL W-G.4 (unplaced); BJ/ASK.md:300)
- `bj-f01` F01 preview cards expressive; slow load (booked to BL W-E.10, W-H.4 (unplaced); BJ/FEEDBACK-LEDGER.md:35)
- `bj-f03` F03 most of this is worthless (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:37)
- `bj-f05` F05 animations shift the screen; no aurora (booked to BL W-K.7, W-H.4, W-I.1 (unplaced); BJ/FEEDBACK-LEDGER.md:39)
- `bj-f06` F06 dock-page transitions flash (booked to BL W-K.7, W-H.4 (unplaced); BJ/FEEDBACK-LEDGER.md:40)
- `bj-f07` F07 story-page transitions (booked to BL W-K.7 (unplaced); BJ/FEEDBACK-LEDGER.md:41)
- `bj-f09` F09 configurator over-rounded and cramped (booked to BL W-E.10, W-E.8 (unplaced); BJ/FEEDBACK-LEDGER.md:43)
- `bj-f10` F10 section hierarchy (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:44)
- `bj-f11` F11 no gap between items (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:45)
- `bj-f14` F14 all pages horizontal and mobile-first (booked to BL W-E.9 (unplaced); BJ/FEEDBACK-LEDGER.md:48)
- `bj-f15` F15 reset button unrounded; rounding and type audit (booked to BL W-E.8 (unplaced); BJ/FEEDBACK-LEDGER.md:49)
- `bj-f20` F20 toast animation like the dialog (booked to BL W-E.5 (unplaced); BJ/FEEDBACK-LEDGER.md:54)
- `bj-f29` F29 springs page with configurator (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:63)
- `bj-f42` F42 motion/scroll vs other scrolling (booked to BL W-F.3, W-C.2 (unplaced); BJ/FEEDBACK-LEDGER.md:76)
- `bj-f43` F43 auth-shell colours; own category (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:77)
- `bj-f44` F44 settings composition overfit (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:78)
- `bj-f45` F45 gate-pattern rounding; prune compositions (booked to BL W-E.10 (unplaced); BJ/FEEDBACK-LEDGER.md:79)
- `bj-f48` F48 hierarchy, blur, rounding app-wide (booked to BL W-0.11, W-H.2; BJ/FEEDBACK-LEDGER.md:82)
- `bj-a05` A05 component DAG and reduction (booked to BL W-E.10, W-L.8 (unplaced); BJ/FEEDBACK-LEDGER.md:94)
- `bj-a06` A06 story meta-framework (booked to BL W-E.10, W-E.9 (unplaced); BJ/FEEDBACK-LEDGER.md:95)
- `bj-a07` A07 colocation edict (booked to BL W-D.1 (unplaced); BJ/FEEDBACK-LEDGER.md:96)
- `bj-a17` A17 slow-load stutter (booked to BL W-H.4 (unplaced); BJ/FEEDBACK-LEDGER.md:106)
- `bj-luna-backlog` The returned-Luna backlog (EXEC-STATE:65-68) (booked to BL W-A.2, W-D.1, W-E.2, W-A.6 (unplaced); docs/tranches/BK/PORT.md:221)
- `bj-refinement-waves` The refinement corpus WAVES.md Bands 0-6 (booked to BL LEDGER.md section 1; docs/tranches/BK/PORT.md:243)
- `O:O-54` R-1 on the WebGPU substrate a page can only force GPUDevice.destroy() ("destroyed"), which useWebGPUCanvas treats as ... … (booked to BL W-G.2 (unplaced); BL/audit/INBOUND.md:11)
- `O:O-57` R-1 glass components that render a native root and inherit attrs do not type that fallthrough surface, so consumer ... … (booked to BL W-L.2 (unplaced); BL/audit/INBOUND.md:14)
- `O:O-59` the full UI audit's glass-owned rows: 290 (value.js 163, keyframes.js 53, fourier 74) over 97 pages, headed real-GPU ... … (booked to BL band waves via INBOUND-MAP families (mostly unplaced BL band waves ; BL/audit/INBOUND.md:15)
- `O:O-62` GLASS-VEIL-GREY: since the 10.x veil, light-theme glass composites grey over paper; the light veil ink is ... (from … (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:18)
- `O:O-66a` In the frame (keyframes ChannelOptions.vue, glass 10.0.1) every field is a glass part with no consumer class. ... (from … (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:25)
- `O:O-74` 62 glass rows from the three apps' mobile, cogency and hierarchy audit, in 14 groups (Sheet 4, Dock 9, ... (from value.js … (booked to BL band waves (mostly unplaced BL band waves (waves/INDEX.md: no relea; BL/audit/INBOUND.md:28)
- `O:O-76` TOGGLE-PRESSED-TINT. Owner: "What happened to the fourier colors in the configurator and the sliders and the like". ... … (booked to BL W-0.2 (unplaced); BL/audit/INBOUND.md:33)
- `O:O-77` LAYER-HEADER-LABEL. Owner: "Ensure proper design hierarchy and usage of space in all UIs hereof". Measured on fourier ... … (booked to BL W-0.3 (unplaced); BL/audit/INBOUND.md:34)
- `O:O-79` MIGRATION GAPS. (1) --paper-aged-texture (with <PaperBackdrop frequency="aged">) was retired in the 7.0.0 cut ... (from … (booked to BL W-0.5 (unplaced); BL/audit/INBOUND.md:36)
- `O:O-82` POPOVER-ANCHOR. CONFIRMED at source (2026-09-24): PopoverContent.vue takes placement, portal and ariaLabel only, and ... … (booked to BL W-0.10 TooltipContent half (unplaced); BL/audit/INBOUND.md:39)
- `O:O-84` DOCK-SUMMARY-SQUARE. CONFIRMED at source (2026-09-25): dock/styles/morph.css:180-198 locks .dock-layer--summary to a ... … (booked to BL W-0.8 remainder (unplaced); BL/audit/INBOUND.md:41)
- `O:O-84a` METRIC-TOKEN-JOIN. CONFIRMED at source (2026-09-25): metric/styles.css:65-67 gives .metric__value min-inline-size: 3ch … (booked to BL W-0.8 remainder (unplaced); BL/audit/INBOUND.md:42)
- `O:O-74b` CARD-TITLE-RUNG. CONFIRMED at source (2026-09-25): card/styles.css:217 sets .card-title to calc(var(--type-body) * ... … (booked to BL W-0.9 (unplaced); BL/audit/INBOUND.md:43)
- `O:O-86` TIMELINE-TRANSPORT. CONFIRMED at source (2026-09-25): Timeline has no play/pause, scrub or speed; Timeline.vue:19 and ... … (booked to BL W-L.1 (unplaced); BL/audit/INBOUND.md:46)
- `O:O-77a` LAYER-HEADER-NO-ELLIPSIS. CONFIRMED at source (2026-09-25): ConfiguratorLayer.vue:152 puts truncate on the label and ... … (booked to BL W-0.3 (unplaced); BL/audit/INBOUND.md:47)
- `O:O-87` FLAT-LIGHTING. Owner, verbatim (2026-10-06): "the cube and other items in ALL of our UIs (value, keyframes, fourier) ... … (booked to BL W-0.11 (unplaced); BL/audit/INBOUND.md:48)
- `O:O-89` EASING-PICKER-LITERAL-ELLIPSIS. CONFIRMED at source (2026-10-06): EasingPicker.vue:574 renders the readout literal as ... … (booked to BL W-0.3 (unplaced); BL/audit/INBOUND.md:50)
- `O:O-90` TOAST-FOCUS-PROXY. CONFIRMED at source (2026-10-13), cause upstream: the Toaster's head and tail proxies are reka-ui's … (booked to BL W-E.5 (unplaced); BL/audit/INBOUND.md:51)
- `O:O-92` FOCUS-REGISTER. CONFIRMED at source (2026-10-13, HEAD = 10.1.0 tree for these files): ... (from value.js (for keyframes.js) (booked to BL W-K.4 (unplaced); BL/audit/INBOUND.md:53)
- `O:O-93` ALERT-SKELETON-SUBPATHS. CONFIRMED at source (2026-10-13): package.json exports has 68 keys and none matches ./alert or … (booked to BL W-D.1 (unplaced); BL/audit/INBOUND.md:54)
- `O:O-96` POPOVER-ANCHOR. CONFIRMED at source (2026-10-15): src/components/popover/index.ts exports Popover, PopoverTrigger and ... … (booked to BL W-0.10 (unplaced half); BL/audit/INBOUND.md:58)
- `O:O-97` EASING-CURVE-GLYPH. CONFIRMED at source (2026-10-15): src/components/easing/EasingCurve.vue props are strokes, progress … (booked to BL W-L.1 (unplaced); BL/audit/INBOUND.md:59)
- `O:O-98` CONTRAST-FLOOR PRODUCER ROWS, ADOPT-AT-LANDING (fourier holds R-1/R-2 by pair id until the 10.2.0 repin). Confirmed at … (booked to BL W-0.1 and W-H.1 (unplaced); BL/audit/INBOUND.md:60)
- `O:O-106` DELIBERATE-TRAILING-ACTIVATION. dismiss="deliberate" treats the opening double activation's own second press as an ... … (booked to BL W-E.4 (unplaced); BL/audit/INBOUND.md:79)
- `O:O-108` O-102 PERF SUB-ROWS, measured on the real-GPU cell (headless Chrome channel chrome, ANGLE Metal, Apple M5 Max). (1) ... … (booked to BL W-G.3, W-G.6 (unplaced); BL/audit/INBOUND.md:86)
- `O:O-109` PLATE-TEXT-FLOOR-OVER-MIDTONE. Two value.js text cells cannot reach 4.5:1 because the ground under them is a mid-tone ... … (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:87)
- `O:O-111` FLOATER-TEXT-FLOOR-OVER-SATURATED. value.js certifies every floating text pair against the composite it sits on and ... … (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:90)
- `O:O-114` AURORA-GRAIN-FLICKER. The owner saw the page background flicker in a real browser. Verified at source: all four Aurora … (booked to BL W-0.1 addendum (unplaced); BL/audit/INBOUND.md:94)
- `O:O-116` SEGMENTED-CAPSULE-STRANDED. At 1440, pill, toggle semantics, guard lifted: two presses 40 ms apart on the active tab ... … (booked to BL W-L.4 (unplaced); BL/audit/INBOUND.md:96)
- `O:O-117` DOCK-SAMPLER-READBACK + MOUNT. GlassDock.vue:126 runs useGlassBackdropLuminance; the live sample ... (from value.js … (booked to BL W-G.3 (unplaced); BL/audit/INBOUND.md:97)
- `O:O-119` GREGG-ROOT-FIX INVENTORY, nine items, each verified at source and folded into the wave that owns its object (no second … (booked to 10.1.4 done; rest in BL waves (mostly unplaced); BL/audit/INBOUND.md:99)
- `O:O-130` (1) the dark resting rung (ink oklch(0.17 0.03 70), base 0.18, step 0.04) over light dark-scheme fields gives plates at … (booked to BL W-0.1, W-G.4 (unplaced); BL/audit/INBOUND.md:106)
- `O:O-131` Gregg ADOPTED 10.1.4, so G-6 and G-13 are retired (the FindingsTable nudge and the @page override are deleted). ... (from … (booked to BL W-E.7, W-I.3 (unplaced); dock rows to W-I.8; BL/audit/INBOUND.md:107)
- `O:O-135` THE 10.2.0 GATES VALUE READS, two questions. (1) O-130 (1) plate L-floor: W-0.1 addendum (IN:106), 10.2.0; value flips … (booked to BL W-0.1, W-0.11 (unplaced) + W-I.8; BL/audit/INBOUND.md:111)
- `O:O-136` THE 11.0.0 PLACEMENT CHECK, read row by row. e2e producer-held rows 1-4: o29:395 (no repaint after restore) is O-112 ... … (booked to BL waves (W-G.2, W-G.5, W-G.6, W-I.1, W-0.8); BL/audit/INBOUND.md:112)
- `O:O-137` KF-M-R1, THE PEEK FLOOR (D-28 residual). On keyframes.babb.dev (kf 36a73f89, glass 10.1.3) the easing and sequence ... … (booked to BL W-E.3 (unplaced); BL/audit/INBOUND.md:113)
- `O:O-138` KF-M-R2, a witness beside O-77a / I-63. At 844×390 the kf side sheet's ConfiguratorLayer titles ellipsise beside their … (booked to BL W-0.3 (unplaced); BL/audit/INBOUND.md:114)
- `O:O-140` TOOLTIP-REVEAL-STATE (re-send; booked here under glass id O-140). The Tooltip content never plays its reveal: ... (from … (booked to BL W-L.2 (unplaced); BL/audit/INBOUND.md:116)
- `O:O-141` BOOKING value O-69 / O-70 AND PLACING KF'S ROWS. value O-69 (LEDGER value.js:O-69 FOLD W-B.2), the 33 KFA rows (LEDGER … (booked to BL waves W-0.3, W-L.1, W-K.4, W-D.1, W-0.10, W-0.7, W-G.6 (unplaced); BL/audit/INBOUND.md:117)
- `O:O-145` O-90 TOAST-FOCUS-PROXY re-asked: reka's ToastViewport proxies (tabindex="0" inside an aria-hidden subtree) give axe a ... … (booked to BL W-E.5 (unplaced); BL/audit/INBOUND.md:121)
- `O:O-146` CONTRAST-FLOOR PAIRS: --tier-featured 1.384:1, --tier-saved 2.461:1, HLG-37 --card against --background 1.000:1 ... (from … (booked to BL W-0.1, W-H.1 (unplaced); BL/audit/INBOUND.md:122)
- `O:O-150` UI-AUDIT-ADDENDUM-FW14U beside O-59. Already carried: LEDGER value.js:O-63 FOLD W-B.2 ("FW14U: 48 routed rows plus ... … (booked to BL W-L.1 (unplaced); BL/audit/INBOUND.md:125)
- `O:O-152` TEXT-TRIGGER-ROOT beside O-59. The owner ruled value's large colour-space dropdown "should just be text" (display type … (booked to BL W-L.2, W-L.1 (unplaced); BL/audit/INBOUND.md:127)
- `O:O-154` Tooltip tier under the popover tier (--z-tooltip 120 < --z-popover 130, tokens/scheme-motion.css:210-211), so a tooltip … (booked to BL W-E.4 (unplaced); BL/audit/INBOUND.md:129)
- `O:O-174` (1) The finding on the O-130 floor, plus the T-37 seam flip at L 0.41: lifting the ceiling to 0.98 through the floor ... … (booked to BL W-0.1, W-G.4 (unplaced); BL/audit/INBOUND.md:149)
- `O:O-182` The root is O-175 (1): --shadow-color: var(--foreground) paints light shadows in dark. The owner can see it, so O-175 ... … (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:157; round 2: its halo half shipped in 10.1.5; its blur half was placed in W-0.1 (INBOUND.md:157; design/dock/REGISTRY.md:4260), which has no release. T-19 is O-221's enter blur, not the dock's resting blur, and no W-I.8 record names O-182. The booking seat places it, most likely with Z-13's low-blur register (O-260) in 12.0.0)
- `O:O-55 R-1 R-2` O-55 R-1 (an opt-in scroll-compact state on GlassDock) and R-2 (the rim as an opt-in plate seat) (booked to BL W-0.8 (unplaced); BL/LEDGER.md:889)
- `O:O-56 G-2` O-56 G-2's producer half (the login and @user pill plates) (booked to BL W-0.1 (unplaced); BL/audit/INBOUND-MAP.md:537)
- `O:O-60 non-dock rows` O-60's non-dock KFA rows (KFA-23 and -74 to W-G.3; others to W-F.7, W-F.6, W-G.4; W-E.12's are closed with it) (booked to BL W-G.3 (unplaced); BL/audit/INBOUND.md:16)
- `O:O-63 ring reserve` O-63's ring reserve (W-I.7) (booked to BL W-I.7 (unplaced); BL/audit/INBOUND.md:20)
- `O:O-65 P-2` O-65 P-2: an edge drawer under a content surface (booked to BL W-L.1 (unplaced); BL/audit/INBOUND.md:23)
- `O:O-66 §1` O-66 §1: Select triggers holding a value paint a grey plate on the field surface (GLASS-SELECT-GREY) (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:24)
- `O:O-67 edges` O-67's edges and badge seat (SIDE-DOCK-EDGE) (booked to BL W-I.1 (unplaced); BL/audit/INBOUND.md:26)
- `O:O-81 (4)` O-81 (4): namespace the data-reveal attribute (booked to BL W-0.4 (unplaced); BL/audit/INBOUND.md:38)
- `O:O-81 (5)` O-81 (5): the constellation's z draw stream restores the 3.13.0 order (booked to BL W-0.6 (unplaced); BL/audit/INBOUND.md:38)
- `O:O-122 G-15` O-122 G-15 (.glass-overlay-plate, with O-111) (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:102)
- `O:O-122 G-16` O-122 G-16 (the brand face) (booked to BL W-E.11 (unplaced); BL/audit/INBOUND.md:102)
- `O:O-100 R-3` O-100 R-3: the under-shadow's key direction (-1.5 px, left of the demo's stamp), and whether --glass-key-direction is a … (booked to BL W-0.1 (unplaced); BL/audit/INBOUND.md:63)
- `O:O-104 (3)(4)(21)` O-104 rows 3, 4 and 21: --ink-perimeter 0.48 at 2.15:1 on translucent grounds, the focus-ring utility that reads it, and … (booked to W-0.1 (unplaced); BL/audit/O-104-TRIAGE.md:17-18, :35)
- `O:O-104 (5)` O-104 row 5: the resting dock-select trigger ink at 4.23:1 on the light band (booked to W-H.1 (unplaced); BL/audit/O-104-TRIAGE.md:19)
- `O:O-104 (6)` O-104 row 6: the Button's disabled recipe is ink alpha only, with no GrayText under forced colours (booked to W-K.4 (unplaced); BL/audit/O-104-TRIAGE.md:20)
- `O:O-104 (7)` O-104 row 7: a Slider's aria-label falls through to both the root and the thumb (booked to W-L.2 (unplaced); BL/audit/O-104-TRIAGE.md:21)
- `O:O-104 (10)(15)` O-104 rows 10 and 15: a dock's Select content overlaps the plate by 14 px, and PopoverContent has no height contract (O-59) (booked to W-E.4 (unplaced); BL/audit/O-104-TRIAGE.md:24, :29)
- `O:O-104 (11)` O-104 row 11: a dock layer change ignores the consumer's entry-focus target (booked to W-K.3 (unplaced); BL/audit/O-104-TRIAGE.md:25)
- `O:O-104 (13)` O-104 row 13: DockLayerGroup has no inline-size morph or reserve prop (the redesign on W-I.8 may own it) (booked to W-0.8 (unplaced); BL/audit/O-104-TRIAGE.md:27)
- `O:O-104 (16)` O-104 row 16: Skeleton's breathe and shimmer ignore --skeleton-shimmer-delay (booked to W-F.6 (unplaced); BL/audit/O-104-TRIAGE.md:30)
- `O:O-104 (18)` O-104 row 18: the segmented indicator sits 5.14 px taller and 5.19 px lower than the active button (booked to W-K.7 (unplaced); BL/audit/O-104-TRIAGE.md:32)
- `O:O-104 (19)` O-104 row 19: no ./accordion subpath (booked to W-D.1 (unplaced); BL/audit/O-104-TRIAGE.md:33)
- `O:O-104 (20)` O-104 row 20: CardHeader's shrink reads only .card-scroll-host and wants a document-scroller source (booked to W-L.1 (unplaced); BL/audit/O-104-TRIAGE.md:34)
- `O:O-112 (1)` O-112 (1): the arrival's shader compile and link run in one main-thread task (344 to 433 ms at HeroBlob mount, the … (booked to W-G.6 (unplaced); BL/audit/INBOUND.md:91)
- `O:O-120 G-14` O-120 G-14: a DataTable column key is read as a dotted path against its documented contract; the cure reads it as a … (booked to W-L.1 (unplaced); BL/audit/INBOUND.md:100)
- `O:O-61 R-1` O-61 R-1: contain: paint on the glass surfaces clips the halo of a shadowed control seated in a Card by about 10 px (F-21) (booked to W-E.2 (unplaced); BL/audit/INBOUND.md:17)
- `O:O-61 R-3` O-61 R-3: DarkModeToggle has no menu-item form, so a theme row in a dropdown needs a second actuation path (booked to W-L.1 (unplaced); BL/audit/INBOUND.md:17)
- `O:O-94 R-3` O-94 R-3: one field surface for the Select trigger (D3's ruling; SelectTrigger is the only field-look trigger, and Button … (booked to W-0.1 (unplaced); BL/audit/INBOUND.md:55)
- `O:C-2 (1)` C-2 (1): with sampling unavailable the default live dock falls to a near-clear veil (/ 0.14 dark), and text behind reads … (booked to W-H.1 (unplaced); BL/audit/INBOUND.md:19)
- `O:O-74a easing` O-74a's easing-family rows: E-3's preset strip and EasingCurve's marker API, with O-89, O-94 and O-97 (booked to W-L.1 (unplaced); BL/audit/INBOUND.md:29)
- `bj-gf-dock #47a` #47a: data-dock-state, the g-dock-lattice.test.ts:925 latch subject and the ten enqueued π cells in the frame strips … (booked to W-I.1 (unplaced); BL/LEDGER.md:116)
- `bj-gf-dock #47b` #47b: the dead --dock-morph-max-stretch and the phantom --dock-vertical-* reads (W-C.4 §8) (booked to W-C.4 (unplaced); BL/LEDGER.md:117)
- `bj-gf-aurora #49a` #49a: the aurora disease row, decided in W-G.4 (W-G.4 §9; π-FIELD is its capture), for GF-AURORA, F08 (presets … (booked to W-G.4 (unplaced); BL/LEDGER.md:119)
- `bj-perf-w2 #60b` #60b: the quiescence arm, the idle loops (W-G.3 §9) (booked to W-G.3 (unplaced); BL/LEDGER.md:158)
- `bj-perf-w2 #69` #69: the count gates and the low-power register, decided in W-H.4 (booked to W-H.4 (unplaced); BL/LEDGER.md:176)
- `bj-pex3 #67a #67c #67d` #67a (hallmarks 1, 2 and 5 and OWED-3, I6-G1 to I6-G3), #67c (useAnisotropicExtent as hallmark 1's mechanism) and #67d … (booked to W-I.6 (unplaced); BL/LEDGER.md:172-175)
- `bj-a14 W-A.4` A14, procedural components: its W-A.4 half (the greenfields and ASK-9 and ASK-10) (booked to W-A.4 (unplaced); bj reader item bj-a14 (target BL W-G.4, W-A.4, 13.0.0))

### 3.2 The other dropped items

- `210/fc` Row 210's forced-colours half (CSP15). Last seen: BL/driver/RELEASE-TRAIN.md:247: ports' 146 routes it to "row 210's lane"; the slider lane says it "has no owner" (docs/tranches/BL/design/slider-1112/LANDING.md:96); no ruling or lane took it. Taken by: `b9-rings`.
- `213` The spec sweep: the rAF samplers in release-11-0-2.spec.ts keep window.__frames across. Last seen: BL/driver/RELEASE-TRAIN.md:274: B8 (glass-11.1.2-close.js) was never written; 11.1.2 to 11.1.4 shipped by the release path; the two fixed waits, the WebKit __frames guard, plateOf and the hairline reading have …. Taken by: `close-1120`.
- `117` MB-28's arrow: only the sorted column carries a sort arrow. A new default of. Last seen: BL/driver/RELEASE-TRAIN.md:282: moved to "the next minor with DataTable work; B13 takes it only if round 5 has room"; B13's rows hold no 117 (design/atlas-minor/LANDING.md) and no later release lists it. Taken by: `placement-1204`.
- `164` The floating Configurator takes the card's radius. The owner's order of a value ("not. Last seen: BL/driver/RELEASE-TRAIN.md:283: moved to "the next minor, named by its work"; no T, F or Z row and no brief carries it. Taken by: `placement-1204`.
- `216` O-334 (h): SegmentedTabs ships no panel, so a consumer's panel swaps whole. A panel is. Last seen: BL/driver/RELEASE-TRAIN.md:286: moved to "a minor, named by its work, design first (unspecified)"; no design or brief exists. Taken by: `placement-1204`.
- `L6/R02` O-297a R-02 and R-03, EasingPicker's selected curve. Last seen: BL/driver/RELEASE-TRAIN.md:1249: "moved ... it goes with O-341 (10), the picker that replaces it" (docs/tranches/BL/design/surfaces-1112/r2a/ROOT.md:133); no release names that picker. Taken by: `placement-1204`.
- `L6/O341lattice` O-341, the lattice in the pane. Last seen: BL/driver/RELEASE-TRAIN.md:1249: routed to specular (docs/tranches/BL/design/surfaces-1112/r2a/ROOT.md:138), which had closed at round 4 on 11-29 and has no later round. Taken by: `placement-1204`.
- `RI/comment` Repin-ink route: sheet-animate's unbacked 150 ms comment. Last seen: BL/driver/RELEASE-TRAIN.md:1264: "The 11.1.2 close corrects the comment or reads the clock"; no close lane ran; a11y-overrides.css:23-24 on release/11.2.0 still states the 150 ms clock for sheet-animate. Taken by: `b11-reduced`.
- `N/private-paths` Private log paths out of the committed docs. Last seen: BL/driver/resume/LIVE-2026-11-29.md:75: "those paths come out of the docs in a cleanup commit on master" (LIVE-2026-11-29.md:75); master still holds docs/release-11.1.1/critic-8/chain.sh and part.sh naming the folder. Taken by: `records-1204`.
- `N/dock-safari` Dock-safari's 11.2.0 dock list (a) to (e) and the blur cure. Last seen: BL/driver/resume/LIVE-2026-11-29.md:85: "11.2.0's dock list from the hotfix (owed, with the dock lanes when they resume)": the softening while the dock moves (the blur cure), the current seat brought into view, the …. Taken by: `b5-dock`.
- `N/flip-tween` Row 68's edge flip in one step. Last seen: BL/design/surfaces-1112/LANDING.md:39: row 68's corner and pad flip in one step when a plate reaches its edge; "it goes to a later minor" (docs/tranches/BL/design/surfaces-1112/LANDING.md:39); no release names it. Taken by: `placement-1204`.
- `N/atlas-minor-later` DataTable: fold remount and empty cards' caption. Last seen: BL/design/atlas-minor/LANDING.md:55: a moving column's content mounting again, and the cards' caption while they hold no rows, "left for a later minor" (docs/tranches/BL/design/atlas-minor/LANDING.md:55); no release …. Taken by: `placement-1204`.
- `N/dock-frames-minors` Dock-frames residuals: Aurora's reduced-motion entrance, data-summary at mount. Last seen: BL/design/dock-frames/ROOT.md:861: "data-summary is stamped on mount: Not built" and "Aurora's entrance under reduced motion: Not changed: it still appears in one frame" …. Taken by: `b5-dock`.
- `N/dragvel` useDragVelocity's stale header comment. Last seen: BL/design/slider-1112/LANDING.md:110: useDragVelocity's header comment still describes the fill's stretch; routed to "a later cleanup" (docs/tranches/BL/design/slider-1112/LANDING.md:110). Taken by: `b10-controls`.
- `lanesA:ar/N1` atlas-rows-1112 N1: a body with scroll range stops GL-18's reveal (narrow form is the orchestrator's call). Last seen: BL/design/atlas-rows-1112/critique-sci.md:630: Round 4 critic: ROOT should name the condition; a narrow form (take the body only when its scrollport is no larger than the root's) is the orchestrator's call. No ruling or …. Taken by: `surfaces-1121`.
- `lanesA:car/harness` Carousel study harness: build-tree.sh copies a deleted audit/animation/harness/app. Last seen: BL/design/carousel/critique-r3.md (round 11, Minor 1): Round 11 critic: the harness entry was lost in the 11-29 16:00:50 reset; no copy tracked; not restored before the lane closed.. Taken by: `f-rows-1140`.
- `lanesA:car/media-dock` Carousel: an entrance for a carousel's media dock. Last seen: BL/design/carousel/ROOT.md:936: ROOT: "Held: an entrance for a carousel's media dock, until glass has one." No booking.. Taken by: `placement-1204`.
- `lanesA:demo/P17-next` Demo P17 close: owed live reads and the next pass's list. Last seen: BL/design/demo-site/build/P17-close-verify.md (Owed): Owed after deploy: cold first paint of / and /data/metric, a cold Code press at 390, two Dialog arrival captures. Next pass: one enter-curve constant, the leave's two-frame hold, …. Taken by: `b12-demo`.
- `lanesA:dh/residuals` Dock hover 11.2.0 residuals: the along cells' rest-measured wait; a hover rule for a dock whose face is its persistent …. Last seen: BL/design/dock-hover/ROOT.md (Round 5, For 11.2.0): Listed for 11.2.0 by round 5; no train row, no driver names them (the second is "if anyone asks").. Taken by: `b5-dock`.
- `lanesA:dr/G-HF-CAR-1` Dock-rail G-HF-CAR-1: a deck row for 11.2.x (WebKit travel-scale reversals with atlas's wheel). Last seen: BL/design/dock-rail/r1/ROOT.md:166: The brief said to record it as a deck row for 11.2.x; it is recorded only in dock-rail ROOT (still stands at b172fbfed). No train row, no lane.. Taken by: `b10-controls`.
- `lanesA:ma/sites-webkit` m1-asks SITES test sentence: hover() opens a dock after a prior move only once a dock is on the page (WebKit). Last seen: BL/design/m1-asks/critique.md:300-303: Round 3 should-fix 1 not taken: SITES.md:7 still says the earlier move counts in WebKit without the condition. The lane closed at round 3.. Taken by: `close-1120`.
- `lanesA:mp/pagerdots-readme` m1-ports: PagerDots README still says the name shows "above the rail". Last seen: BL/design/m1-ports/critique.md:290-292: Round 3 should-fix not taken: release/11.2.0 src/components/pager-dots/README.md:81 says "above the rail"; a vertical rail puts it to the left.. Taken by: `close-1120`.
- `lanesB:overflow/v12-letter` overflow: the v12 critic's letter and record items (N1 the widening and nested cure, N2 keyframes' ChannelOptions …. Last seen: BL/design/overflow/critique-sci.md:808: SITES.md (20:56, 11-28) has no N2 line for keyframes (no 'ChannelOptions' or 'drill-in'); 11.1.2 published 12-01; no later record takes them. Taken by: `close-1120`.
- `lanesB:ports/unread` ports: reads left from source only (64a on a touch laptop holds a tapped dock open; 146's key in a hover dock can cancel …. Last seen: BL/design/ports-1112/critique.md:303: round 3 critic, read from source only; no lane or row takes them. Taken by: `b5-dock`.
- `lanesB:reference/M-08-RV` reference: M-08-RV, a human review of every tickDt / tickToTime / tickVector call, owned by W-F.1's seat. Last seen: BL/design/reference/apple-homeview/CRITIQUE-9.md:38: W-F.1 is unplaced (waves/INDEX.md:71). Taken by: `placement-1204`.
- `lanesB:repin-ink/should-fix` repin-ink round 2 should-fix 1 and 4 to 7 (where the shortcut rises, the space-sheet ambient, the S8 scope line, …. Last seen: BL/design/repin-ink/critique.md:189: the lane landed at 07:11 (952126cf2) and the record was not amended; the two 'name it' items (the submenu for the minor, the fade-less entrance for P6) have no row. Taken by: `b11-reduced`.
- `lanesB:repin-leave/r8-sites` repin-leave round 8 should-fix: SITES' frame counts ('one or two frames' should read one to three, most often two). Last seen: BL/design/repin-leave/critique.md:1215: SITES.md:72 and :188 still read 'one or two frames' / 'now and then two'; 11.1.4 shipped. Taken by: `close-1120`.
- `lanesB:repin-leave/relay-scroll` repin-leave: a re-lay and a carrying scroll set in the same frame still mix (the plate moves 30 px with its trigger); a …. Last seen: BL/design/repin-leave/ROOT.md:350: known gap since round 6; the guard refused its cell (SCROLL_N=2); no row or lane takes it. Taken by: `b6-menus`.
- `lanesB:sheet-rows/frost-sampler` sheet-rows: in WebKit's fastest slide frames the frost sampler's box reads 2.2 to 4.2 px ahead of the plate. Last seen: BL/design/sheet-rows/ROOT.md:144: a residual since round 6, not read in paint; no row. Taken by: `sheets-1121`.
- `lanesB:slider/finer-travel` slider: finer travel ('granular'), left open by the owner read's question 3 as its own piece of work. Last seen: BL/design/slider/OWNER-READ.md:46: "finer travel stays open as its own piece of work"; no row or wave names it. Taken by: `placement-1204`.
- `lanesB:specular/deprecations` specular: .glass-capsule-hover outside a dock and the Button's --glass-btn-press-t write, deprecated until 12.0.0. Last seen: BL/design/specular/ROOT.md:323: the 11.1.2 CHANGELOG lists both as deprecated until 12.0.0, but BM's documents never name them, so BM-9's removal list (Z-2) does not carry them. Taken by: `b24-census`.
- `lanesB:specular/r4-N1` specular round 4 N1: on a touch screen under reduced motion a press moves a glass Button 19 to 22 levels in dark and 2 to …. Last seen: BL/design/specular/critique.md:693: the critic: "the release seat should choose whether light carries the hover step too"; ROOT.md:109 still says 'rest + one step' for both; no choice recorded. Taken by: `b9-rings`.
- `lanesB:specular/disabled-cut` specular: a disabled held state still cuts (transition: none). Last seen: BL/design/specular/ROOT.md:346: named in 'Not run', as on v11.1.1; no row. Taken by: `b11-reduced`.
- `bj-fm-w7a` FM W7(a) SHEET-EXIT-CLOCK: a brisker exit register vs one clock both ways. Last seen: BJ/waves/BAND-FEEDBACK-MOTION.md:391: no BK or BL row names it; PORT maps only the wave; master's sheet now runs per-leg presets (src/components/sheet/detents/use.ts:174, :299), which may or may not settle it. Taken by: `sheets-1121`.
- `bj-fm-w7b` FM W7(b) SPRING-ARM-FROZEN: springPreset/placement captured once at setup. Last seen: BJ/waves/BAND-FEEDBACK-MOTION.md:398: no BK or BL row names it; the cited sites have moved: DialogContent.vue on master carries no springPreset prop, side sheets live in src/components/sheet. Taken by: `sheets-1121`.
- `bj-fm-w7c` FM W7(c) OFF-SCRIM-COHERENCE: an off-motion side sheet's scrim keeps the clocked fade. Last seen: BJ/waves/BAND-FEEDBACK-MOTION.md:403: no BK or BL row names it; master's ModalOverlay.vue:81 still applies sheet-animate whenever opacity is null. Taken by: `sheets-1121`.
- `bj-fm-w7d` FM W7(d) SHEET-PAINT-HOLES: center springPreset and motion-off stories, stage stacking probe, Safari pass (also ledger …. Last seen: BJ/waves/BAND-FEEDBACK-MOTION.md:407: no BK or BL row names the two stories or the stacking probe; the Safari half matches #39c (docs/tranches/BL/LEDGER.md:104) in W-A.6; docs/tranches/BJ/EXECUTION-PROGRESS.md:313 …. Taken by: `sheets-1121`.
- `O:O-278 (unrowed W-B.17 pieces)` W-B.17's other 11.2.0-era pieces: the glyph's verbs, the authorized fades, the no-snap check, the held size pieces. Last seen: BL/waves/W-B.17.md:1: FORMATION-PROGRESS.md:949 split them into 11.2.0 under the old numbering; no train row names them (the inbound reader records the same gap under O-278); the press spring's …. Taken by: `placement-1204`.
- `O:O-121` RETIRE glass's K-1 compensation 9d93e6097 (useDragMorph.ts release handler: if (!spring.settled && spring.value === ... …. Last seen: BL/audit/INBOUND.md:101: retire glass's K-1 compensation 9d93e6097 once the U lane retires; disposition 'placed: U lane retires before landing; 10.2.0 carries it'. 10.2.0 was never cut, and the line is …. Taken by: `b10-controls`.
- `O:O-211` DockLayerGroup always pulls its switcher machinery (useSelectionGroup, useDragMorph, useDockCtaReceive, ... (from daraksha). Last seen: BL/audit/INBOUND.md:186: placed 11.1.0, but reverted from it (fix 2, O-236); the W-I.8 ledger L-62: 'Two 11.1.0 reverts ride 11.2.0 with the dock: a DockLayerGroup with no switcher stops pulling the …. Round 2: W-I.8 excludes it ('The two reverts that left 11.1.0 (O-211's switcher import and K12) ride 11.2.0 as their own commits', W-I.8.md:249); wi8 LEDGER L-62 lists it with no gate; no train row or B19 brief names it. The booking seat gives the switcher split a row (it needs a public shape change, O-236) or closes it on BM-9's removal of the switcher in 12.0.0 (row 177, Z-2), and tells daraksha which Taken by: `placement-1204`.
- `O:O-216` Detented side sheets stop scrolling in Firefox. 3c703c282 (grabber on block-edge sheets only) leaves grid-template-rows …. Last seen: BL/audit/INBOUND.md:191: gripless detented side sheet stops scrolling in Firefox; placed 'u/dp intake', but the u/dp fix e8618e283 is in neither release/11.2.0 nor bl/dock/wi8 (`git merge-base …. Taken by: `sheets-1121`.
- `O:O-253` Haptics. "for all of our sites, see if you can integrate haptics into every element." One glass haptics facility that ... …. Last seen: BL/audit/INBOUND.md:228: owner order: haptics in every element. Booked 'research now; design loop after 11.0.1 publishes; 11.3.0' and W-I.8.md:250 'Haptics (O-253): 11.3.0'. 11.3.0 then named the minor …. Taken by: `placement-1204`.
- `O:O-255` DataTable column head takes no markup (from Gregg pass 26). Last seen: BL/audit/INBOUND.md:230: DataTable column head takes no markup (Gregg's wholeHead stopgap): placed '11.2.0' when that number named the dock minor; the atlas minor's DataTable rows M-1 to M-3 and M-6 carry …. Taken by: `placement-1204`.
- `O:O-277` Readings and one proposal: (a) "the scroll bars on each viz flash": atlas is checking whether a glass dock run or Table …. Last seen: BL/audit/INBOUND.md:252: (a) atlas reads its own scroll bars; (b) 'a Sheet reading owed in real Safari' (a tall empty area above the filter drawer's title, Safari only) has no lane or row; (c) a …. Taken by: `surfaces-1121`.
- `O:O-332` Frames for W-B.17. (1) Reduced motion cuts on every component of all seven families, and the blanket rule ... (from …. Last seen: BL/audit/INBOUND.md:307: (3) joins W-B.17's site tables, whose fades and no-snap check have no train row (see 'O-278 (unrowed W-B.17 pieces)'); (1) the movement-only fallback went to OWNER-READ question 2 …. Taken by: `placement-1204`.
- `O:O-405` Sheets on a phone: "as you scroll on mobile the half screen popups are not smooth or performant". 11.1.1 moves a ... …. Last seen: BL/audit/INBOUND.md:395: 'scrolling inside an open sheet is not yet measured. Placed after the split'; triage-1119/PLACED.md has no row for it and no lane measures it. Taken by: `sheets-1121`.
- `O:tracker sweep (1)(2)` the tracker's sweep: a shape="tab" seat set in the run loses its content size when current; worded runs cut the last word …. Last seen: BL/audit/INBOUND.md:475: design/dock-hover/FROM-TRACKER.md; not in W-I.8's LEDGER.md or RULINGS-9 (RULINGS-9:971 sets tab seat height only) and no train row. Taken by: `b19-dock-pass-10`.
- `O:tracker primary Button hover` the tracker's sweep: the primary Button's hover shows no change on a host --primary fill. Last seen: BL/audit/INBOUND.md:475: named at the end of the tracker's sweep; no booking in INBOUND, the train or W-I.8. Taken by: `b10-controls`.
- `O:G-C2-1` atlas O45-W0 group 3: kept for others. Last seen: BL/audit/INBOUND.md:483: 'no host asks it now; kept for others'. Round 1: atlas's relay (sci-report/atlas/docs/tranches/U/design/o45-1201/GLASS-RELAY.md:56): 'No ask. Atlas no longer needs a host-asked collapse with a focus hand-off ... Glass keeps the row for other hosts or closes it'. INBOUND.md:483 'kept for others' with no row or lane Taken by: `placement-1204`.
- `git/branch/bank-segmented-tabs-8.0.2` bank/segmented-tabs-8.0.2: an idle 8.0.2 seat's uncommitted fixes, banked 11-16. Last seen: BL/driver/resume/totality/census-git.txt:43: 67f8f34cf (11-16) banks a tree idle since 2026-08-11 (parent e73ec80c0, the 8.0.0 publish); pushed. 8.0.2 was never tagged (tags v8.0.0, v9.0.0). Landed later by other commits: …. Taken by: `b10-controls`.
- `O:O-337/metric-across` MetricStack's across arrangement (a three-reading ledger is a hand grid today; MetricStack.vue takes density only on …. Last seen: BL/audit/INBOUND.md:312, :319: booked to the old '11.2.0' as additive API; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-337a/segmented-links` SegmentedTabs' link mode: anchors with aria-current="page" for route navigation (the tabs README offers semantics toggle …. Last seen: BL/audit/INBOUND.md:319: booked to the old '11.2.0' as additive API; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-348 (6)` A bottom Sheet without detents follows a downward drag and closes, with a grip (with O-349 (1)'s swipe to dismiss and …. Last seen: BL/audit/INBOUND.md:327, :328, :337: booked to the old '11.2.0'; atlas's PLAN-2026-11-18.md:713 (R-191) expects it from 11.2.0; the inbound ledger counted O-348 done on row 207 alone. Taken by: `placement-1204`.
- `O:O-350 (6)` A mouse-drag path on Carousel. Last seen: BL/audit/INBOUND.md:329: booked to the old '11.2.0'; carousel/ROOT.md:858 says no site asked for it, but atlas did, and atlas's PLAN-2026-11-18.md:713 (R-191) expects it from 11.2.0; F-13 to F-18 do not …. Taken by: `placement-1204`.
- `O:O-341 (7)` A leading-icon slot on SelectItem (SelectItem.vue has the default and description slots only). Last seen: BL/audit/INBOUND.md:320: booked to the old '11.2.0' (additive); no train row or brief names it. Taken by: `placement-1204`.
- `O:O-341 (10)` One shared easing picker: glass's EasingPicker replaced by keyframes' newer picker (its EasingField.vue over …. Last seen: BL/audit/INBOUND.md:320, :321: booked to the old '11.2.0'; named only inside L6/R02's evidence, as the vehicle R-02 and R-03 wait on. Taken by: `placement-1204`.
- `O:O-341 (12)` One dock halo token. Last seen: BL/audit/INBOUND.md:320: booked to the old '11.2.0', one value; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-342 (7)` A label slot on LabeledSlider (it forwards the error slot only). Last seen: BL/audit/INBOUND.md:321: booked to the old '11.2.0'; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-354 LT-6` An overlay mounts, then animates on the next frame (Menu's first frame 225 ms at 4x). Last seen: BL/audit/INBOUND.md:333: booked to the old '11.2.0'; O-361 L3 ties LT-6 to row 182's script springs only. Taken by: `placement-1204`.
- `O:O-354 LT-7` A route paints first, and a canvas fades in after it (aurora 1,126 ms at 4x). Last seen: BL/audit/INBOUND.md:333: booked to the old '11.2.0'; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-354 LT-15` An open non-modal Menu or Select over a page scroll takes one behaviour, held or closed. Last seen: BL/audit/INBOUND.md:333: booked to the old '11.2.0'; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-354 reads` Reads: LT-11 (the scroll-driven reveal story) and LT-13 (a Carousel caught mid-snap) in WebKit, LT-22 on a quiet machine. Last seen: BL/audit/INBOUND.md:333: no run has read them. Taken by: `placement-1204`.
- `O:O-355 G-9` An option that collapses identical toasts (G-9's de-duplication, additive). Last seen: BL/audit/INBOUND.md:334: booked to the old '11.2.0'; the head's Toaster has none. Taken by: `placement-1204`.
- `O:O-358 (2)` Modal Dialog and Sheet in the top layer (dialog or popover), with O-377a's LF-6. Last seen: BL/audit/INBOUND.md:337, :374: booked to the old '11.2.0' as a structural change with its own design read; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-358 (3)` A to prop on DialogContent and SheetContent (DialogContentProps has none; the portal mounts with force-mount only). Last seen: BL/audit/INBOUND.md:337: booked to the old '11.2.0'; W-E.4's portal host would carry it, but its riders are O-106 and O-154 only. Taken by: `placement-1204`.
- `O:O-358 (5)` A documented class or attribute that carries the dark arm into a shadow root (:host-context is not in Safari). Last seen: BL/audit/INBOUND.md:337: booked to the old '11.2.0'; no train row or brief names it. Taken by: `placement-1204`.
- `O:O-358/harness` The release gates' shadow-root harness page, so the shadow-root consumer class cannot regress unseen. Last seen: BL/audit/INBOUND.md:337: booked to the old '11.2.0'; no release record names the page. Taken by: `placement-1204`.
- `O:O-377a LF-1` One base size a host sets in px, which the library's geometry multiplies (a 14 px root draws everything at 87.5 %). Last seen: BL/audit/INBOUND.md:374: RULINGS-6:195 moved it to 12.0.0; no Z row and no 12.0.0 brief names it. Taken by: `placement-1204`.
- `O:O-377a LF-5` A slide-to-confirm control. Last seen: BL/audit/INBOUND.md:374: booked to the old '11.3.0', so 11.4.0; F-15's list does not name it. Taken by: `placement-1204`.
- `O:O-293 (a)` Aurora creates its WebGL context synchronously in setup (about 30 ms at mount, 40 to 68 ms per swap to keyframes' Home); …. Last seen: BL/audit/INBOUND.md:268: booked to the old '11.2.0' as a design change; row 92 carries (b) and (c) only. Taken by: `placement-1204`.
- `W-B.17/new-3` W-B.17 new row 3, DataTable's half: rows added, removed or re-sorted make room by a tween, not a jump of 69 to 207 px in …. Last seen: BL/waves/W-B.17.md:663: 'New rows for INBOUND, for the orchestrator to number' (W-B.17.md:659); never numbered, and no INBOUND row, train row or ledger line names it. Taken by: `placement-1204`.
- `W-B.17/new-4` W-B.17 new row 4: a popover or tooltip flips sides in one frame when its room changes (PopoverContent.vue:61, …. Last seen: BL/waves/W-B.17.md:664: 'New rows for INBOUND, for the orchestrator to number' (W-B.17.md:659); never numbered, and no INBOUND row, train row or ledger line names it. Taken by: `placement-1204`.
- `W-B.17/new-7` W-B.17 new row 7: the Surface's rim class appears and leaves in one frame (atlas AuroraVeilStage.vue:76); it waits on …. Last seen: BL/waves/W-B.17.md:667: 'New rows for INBOUND, for the orchestrator to number' (W-B.17.md:659); never numbered, and no INBOUND row, train row or ledger line names it. Taken by: `placement-1204`.
- `W-B.17/new-8` W-B.17 new row 8: the configurator's section reveal animates grid-template-rows (ConfiguratorLayer.vue:236-247) and …. Last seen: BL/waves/W-B.17.md:668: 'New rows for INBOUND, for the orchestrator to number' (W-B.17.md:659); never numbered, and no INBOUND row, train row or ledger line names it. Taken by: `placement-1204`.
- `W-B.17/new-11` W-B.17 new row 11: a size tween that keeps its speed through a turn (O-334 (d); animation AUDIT row 50); a row only if …. Last seen: BL/waves/W-B.17.md:671: 'New rows for INBOUND, for the orchestrator to number' (W-B.17.md:659); never numbered, and no INBOUND row, train row or ledger line names it. Taken by: `placement-1204`.
- `O:O-338/ruled-variant` O-338's opt-in ruled Card (a three-rule frame with card-scroll-host's fade inside it): first a read of whether it is a …. Last seen: BL/audit/INBOUND.md:313: booked to the old '11.2.0'; surfaces-1121's brief names row 84 alone, and Card has no ruled variant on b172fbfed. Taken by: `placement-1204`.

## 4. The deployment plan

Release order: rc.4, then rc.5, then 11.2.0 final, then 11.2.1, then the minors (the first minor's B16, 11.3.0), then BM (11.4.0, 12.0.0). Four runs need no code base and no release slot and may take any spare seat earlier: the booking seat (`placement-1204`), the records seat's first three steps (`records-1204`), `b21-bm13-field` and `b24-census`; `b22-design` likewise, since its output is designs for the owner. Every run is Opus except B22's design seat and the design passes inside B19 and T-17, which are Fable with the frontend design plugin (the owner's 12-01 rule). Every run follows the machine law: heavy and browser runs through `guarded`, one WebKit run at a time with `--exclusive webkit`, vitest at two workers, Playwright at one, bash with `set -euo pipefail`, git through `git -C` on a checked root, nothing durable in /tmp.

### 4.1 Recorded runs to keep or resume

Two runs stopped today and were resumed: slider-press and dock-rail, whose seats died at 13:51 on the weekly limit and were resumed at 14:46 by their run IDs. No other stopped run is resumable: every glass run the census lists open or failed since 11-04 is closed by a reader item (section 9.2, with the item for each), and the forty older ones fed tagged releases or closed tranches (section 9.1). D2 pass 14 (`wf_24206b87-2c0`) and D5 pass 15 (`wf_a5bc0709-726`) were withdrawn on purpose; their after-reboot args files are not to be used. Sheet-rows round 9 (`wf_52bc6987-897`) finished at 14:42 and the capsule (`wf_975d0deb-ffc`) at 15:21; dock-rail was stopped and resumed once more at 15:22 to add the static veil to build 14. Slider-press's critic 1 returned at 15:31 holding after fixes with two blocking items, and its build 2 runs from 15:31:26. The three runs below are live: they continue, and if one stops (a usage limit, a login expiry, a reboot) it is resumed by its run ID with its own script so the finished steps replay from cache. Section 4.3 says how a dead seat is told from a live one.

| order | run | script | why |
| ---: | --- | --- | --- |
| 1 | `wf_9a8fcf33-968` | `docs/tranches/BL/driver/bl-1120-slider-press.js` | Live. Its build-1 seat died at 13:51 on the weekly limit with no failed line; it was resumed at 14:46 (task `wll6qbknd`) and build 1 returned at 14:48. Critic 1 returned at 15:31 "holds after fixes" with two blocking items (B1, the thumb's seam on sites whose thumb paints the fill's colour; B2, a right-button press that takes the hold and sticks in WebKit). Build 2 (agent `a287bfdde93f2e687`) runs from 15:31:26 and takes both; critic 2 follows. rc.4's tag waits on round 2. If it stops, resume by this ID with this script. |
| 2 | `wf_6c03b5bb-14e` | `docs/tranches/BL/driver/bl-1120-dock-rail-r13.js` | Live again. Build 14's seat died at 13:51 on the weekly limit and was resumed at 14:46 (task `wq41bfnoi`); at 15:22 the orchestrator stopped it and resumed it with B3, the static veil, added (task `wvquehs11`). Critic 14 follows. If it stops, resume by this ID. |
| 3 | `wf_1a745893-1d8` | `docs/tranches/BL/driver/totality-audit-2026-12-04.js` | Live: this audit, in its second revision round. If it stops, resume by this ID. |

### 4.2 New runs, in release order

| order | run | script | target | waits on | peak seats | items |
| ---: | --- | --- | --- | --- | ---: | ---: |
| 1 | `rc4-release` | none; a release seat on `release/rc4/RECORD.md` step 4 | 11.2.0-rc.4 | slider-press round 2 (`wf_9a8fcf33-968`: build 2 from 15:31:26, then critic 2) holding | 1 | 4 |
| 2 | `dock-rail-r15` | new `bl-1120-dock-rail-r15.js` from `bl-1120-dock-rail-r13.js` (one build, one critic) | 11.2.0-rc.5 | critic 14 in `wf_6c03b5bb-14e` not holding; it takes dock-rail's freed seat | 1 | 0 |
| 3 | `capsule-r4` | written `bl-1120-capsule-slot-r4.js` (9b2efce5c), queued in PAUSE-2026-12-03-zone.runs.json | 11.2.0-rc.5 | GM-12 holding (dock-rail critic 14, or round 15 if 14 does not hold) | 1 | 3 |
| 4 | `atlas-minor-r9` | new `bl-1120-atlas-minor-r9.js` (B13's round 9; last driver `bl-sci-minor-r7.js`) | 11.2.0-rc.5 | this audit's seat when the audit ends; base release/11.2.0 after rc.4's tag | 1 | 8 |
| 5 | `rc5-release` | none; a release seat like rc.4's | 11.2.0-rc.5 | GM-12 holding (dock-rail round 14, or 15), capsule round 4 holding and atlas-minor round 9 holding, or a cut hour the orchestrator sets; MB-08 is ready | 1 | 5 |
| 6 | `close-1120` | new `glass-11.2.0-close.js` | 11.2.0 final | rc.5 published and read by atlas (atlas needs 11.2.0 before 9 December); the owner's word on `--type-caption-floor` and LF-2, or their defaults | 1 | 21 |
| 7 | `b5-dock` | written `bl-1112-dock.js` (fc76e0c4d, 11-29), with a resume note | 11.2.1 | GM-12 and M-26 on release/11.2.0 (they edit run.css, crossfade.css and useDockState.ts) | 1 | 64 |
| 8 | `b6-menus` | new `bl-1121-menus.js` from brief B6 (RELEASE-TRAIN.md:952) | 11.2.1 | a free seat; base release/11.2.0's head | 1 | 50 |
| 9 | `b10-controls` | new `bl-1121-controls.js` from brief B10 (RELEASE-TRAIN.md:964) | 11.2.1 | a free seat | 1 | 33 |
| 10 | `b9-rings` | new `bl-1121-rings.js` from brief B9 (RELEASE-TRAIN.md:958) | 11.2.1 | a free seat | 1 | 23 |
| 11 | `surfaces-1121` | new `bl-1121-surfaces.js` (no brief letter; written from surfaces-1112/ROOT.md:81 and r2a/ROOT.md:192-194) | 11.2.1 | a free seat; the orchestrator's rulings on 64 (c) with LF-9 and on 218 (a) (section 4.4) | 1 | 43 |
| 12 | `sheets-1121` | new `bl-1121-sheets.js` | 11.2.1 | MB-08 on release/11.2.0 | 1 | 26 |
| 13 | `b11-reduced` | new `bl-1121-reduced.js` from brief B11 (RELEASE-TRAIN.md:970) | 11.2.1 | a free seat | 1 | 13 |
| 14 | `b12-demo` | new `bl-1121-demo.js` from brief B12 (RELEASE-TRAIN.md:976) | 11.2.1 | a free seat | 1 | 7 |
| 15 | `release-1121` | none; a release seat | 11.2.1 | 11.2.0 `latest` and the 11.2.1 lanes landed | 1 | 1 |
| 16 | `placement-1204` | new `bl-placement-1204.js` | records; bookings into 11.2.1, 11.3.0, 11.4.0, 12.0.0 | any free seat (no code; it may start before the 11.2.0 close) | 1 | 282 |
| 17 | `records-1204` | none; a records seat (or the orchestrator by hand) | master | none for the first three steps; M-26 landed for the BM-12 fold | 1 | 17 |
| 18 | `b19-dock-pass-10` | new `dock-pass-10.js` and `dock-rulings-10.js` (B19, RELEASE-TRAIN.md:1048) | 11.3.0 | a seat after 11.2.0's lanes (L8); the reading may start before the master merge | 1 | 108 |
| 19 | `t17-marks-depth` | new `bl-1130-marks-depth.js` | 11.3.0 | master after 11.2.0 merges | 1 | 22 |
| 20 | `b20-bm1-bm2` | new `bl-dm-bm1-bm2.js` (B20, RELEASE-TRAIN.md:1054) | 11.3.0 | B19's tip | 1 | 10 |
| 21 | `b16-next-minor` | new B16 `bl-m1-api.js` and B17 `bl-m1-avatar-stack.js`, from the briefs `records-1204` copies into RELEASE-TRAIN.md | the first minor after 11.2.0 (11.3.0 unless the orchestrator names another) | master after 11.2.0 merges, and the two briefs on disk (`records-1204`, step 1) | 1 | 16 |
| 22 | `release-1130` | none; a release seat | 11.3.0 | B19, B20, T-17 and B16 landed on the 11.3.0 branch | 1 | 6 |
| 23 | `b21-bm13-field` | new `bm-13-field.js` (B21, RELEASE-TRAIN.md:1062) | 11.4.0 | any spare seat now (no BM dependency) | 1 | 2 |
| 24 | `b22-design` | new `bm-design-14-15.js` (B22, RELEASE-TRAIN.md:1068) | 11.4.0 | any spare seat now | 1 | 8 |
| 25 | `b23-bm3-steps` | new `bm-3-steps.js` (B23, RELEASE-TRAIN.md:1074) | 11.4.0 | the 11.1.x and 11.2.0 merges to master (the 11.2.0 close) | 1 | 3 |
| 26 | `bm5-slider` | new `bm-5-slider.js` | 11.4.0 | slider-press landed; release/11.2.0's slider merged to master | 1 | 19 |
| 27 | `bm6-presentations` | new `bm-6-presentations.js` | 11.4.0 | M-4 landed (rc.5) | 1 | 6 |
| 28 | `f-rows-1140` | new `bl-1140-rows.js` | 11.4.0 | a free seat after 11.3.0's lanes | 1 | 12 |
| 29 | `bm4-bm7` | new `bm-4-7.js` | 11.4.0 | B23's step 2 and 11.3.0's run and rim | 1 | 5 |
| 30 | `release-1140` | none; a release seat | 11.4.0 | 11.3.0 published; BM-3 to BM-7, BM-13 and the design-approved waves landed | 1 | 2 |
| 31 | `b24-census` | new `bl-1200-census.js` (B24, RELEASE-TRAIN.md:1082), read-only | 12.0.0 | any spare seat now | 1 | 10 |
| 32 | `v1200-lanes` | new drivers, written after 11.4.0 | 12.0.0 | 11.4.0 published | 1 | 38 |

**1. `rc4-release`** (11.2.0-rc.4; 1 seat). Resume rc.4 at its release record's step 4 once slider-press round 2 holds. Land the round-2 `slider-press/cure.patch` (the fill's step, the thumb's matching step and useDockHold's main-button gate) on release/11.2.0 at b172fbfed (the base it was cut on) with its bundle-ratchet rebind; take CI green; re-run the two desktop part-4 exits cells (`-g "still"`) and the A-B-A against rc.3 (the new cell reads the fill's ink, so rc.3 reads red there by the 11:57 ruling, not as a regression); tag v11.2.0-rc.4 by hand and publish under `next`. Then send atlas `ATLAS-STOPGAPS.md` with D9's owed line: 11.1.2 shipped without the iPhone gate's read (`audit/phone-scroll/ROOT.md:727`, 15 steps), so its phone steps are unread on a device. In the same letter tell atlas that two halves its PLAN R-191 expects from 11.2.0 are not in it: the drag-to-close sheet with a grip (O-348 (6)) and the carousel's mouse drag (O-350 (6)); the booking seat names their release, and rc.5's letter carries it. Send the rc.4 letters: the slider lane's (value.js's touch locks and its smoke fence at a11y-select-title.spec.ts:536-542, which goes red with 11.2.0; keyframes' two scrubs), the surfaces lane's to value.js, fourier, gaggle, daraksha and keyframes, and slider-press's SITES as round 2 left them (value.js, keyframes.js, daraksha, atlas and fourier-analysis; the thumb now steps with the fill, so the question value.js asked is answered by the build). Commit the slider-press records with the landing, `critique.md` included (the PAUSE pointer and sheet-rows' round 9 are already in 6d1ae2b84). Opus.

**2. `dock-rail-r15`** (11.2.0-rc.5; 1 seat). Only if critic 14 leaves an item blocking (B1, B2 or B3, the static veil): build 15 takes those items on release/11.2.0 as it stands, reading the static veil in `backdrop-mode="static"` under Reduce Motion by day and night in Chromium and Playwright WebKit at 390 and 1440 (the capsule's cells are the RED), then critic 15. If critic 14 holds, this run is not launched and capsule round 4 starts at once. Opus.

**3. `capsule-r4`** (11.2.0-rc.5; 1 seat). The capsule run (`wf_975d0deb-ffc`) closed at 15:21: round 3 holds after fixes with two blocking items, B1 the static veil (GM-12's, inherited) and B2 SITES' step 3 for the tracker. `rows/M-26.patch` `6af83e43` is cut over GM-12 `5d289cf5` and does not apply over round 14's cut (`ed6f8fa8` at 14:55, `5c45888f` at 15:36); the re-cut changes fadeIn's start and the visibility stand-down. Launch the written driver when GM-12 holds: re-cut M-26 over GM-12's final fade with the veil in its hold, take B1, B2 and the critic's README notes, then a critic. Opus.

**4. `atlas-minor-r9`** (11.2.0-rc.5; 1 seat). Re-cut M-5 (`atlas-minor/rows/4-M-5.over-repin.patch`, c20f845d) on release/11.2.0's head and read it in both engines over the landed phone cure (cec95c8e5) and leave fix (c55b2add5). Then M-4 (`5-M-4.patch` with `rows/5-M-4.c8-fix.diff`, 14d74ddd: the hold watch no longer calls stopLead(), the handover does), reading the late-body cells with and without Reduce Motion and the dark-page cells. Then M-11-dialog (`m1-ports/M-11-dialog.patch`, 310d8f8d) right after M-4. Q-9 (bloom kept), Q-10 (no guard) and Q-7 (the shared 200 ms hold in 11.2.0, L5) on their defaults. Round 8's should-fix records: LANDING's base line, M-2's type-check note, DESIGN §5.2, NOTE-atlas. Surfaces' rows 85 and 68 are now in DialogContent.vue, so the old cut does not apply (surfaces round 4). MB-08 is ready and lands first in rc.5, so cut over it: M-5 steps the detent engine on frameStep. Build then critic, up to three rounds. Opus.

**5. `rc5-release`** (11.2.0-rc.5; 1 seat). Land, in this order, each with its own commit: MB-08 (`sheet-rows/cure.patch` `5d200f87`, rows 75 and 215, cut on b172fbfed; ratchet rebind to 3,190,840, re-read after rc.4's rebind); GM-12 from dock-rail's holding round, with its rebind; M-26 from capsule round 4, with its rebind; M-5, M-4, M-11-dialog. CI, gate:exits, the A-B-A against rc.4, tag v11.2.0-rc.5 by hand, publish under `next`. A row whose critic has not held by the cut rides rc.6 or 11.2.1 (the train lets M-26 ride the next minor). Letters: sheet-rows' SITES (atlas's route-wait cap, Home Assistant's later leave-finished, keyframes, value.js, daraksha, gaggle, fourier; the critic's two corrections are in); dock-rail's SITES with its atlas paragraph offering o29/GM-6.patch; the capsule slot's name and adoption steps to the wedding desk and atlas (SITES tells the invitation the static veil is the library's fix); atlas-minor's NOTE-atlas; atlas told O-448's rows are in. Commit each lane's records with its landing. Opus.

**6. `close-1120`** (11.2.0 final; 1 seat). Before the tag: rule 11.1.5 (section 4.4; default none; if it ships, the slider's 150 and 219 stay out of it). Merge release/11.1.2 (v11.1.2 to v11.1.4, 25 commits) into master, then master into release/11.2.0 (D12), and remove `~/Programming/.glass-release-1112`. Commit D7's P5 text (DESIGN §9's `fit`) to the precepts repo and bump the submodule (Q-4). Correct the records the letters quote: ports SITES lines 22, 23 and 92; phone-register SITES 94-96 (round 4 S1); slider DESIGN.md:109 and :1286 after slider-press; PagerDots README:81 ("above the rail"); m1-asks SITES:7 (the WebKit hover() condition); repin-leave SITES:72 and :188 (one to three frames, most often two). Fold row 213's spec sweep (the two fixed waits, the WebKit `__frames` guard, plateOf, the hairline reading). Integration critic, release battery, atlas's check:boxes and /sci at mount on the candidate (G-4). Tag v11.2.0, publish `latest`, merge release/11.2.0 into master. Send the letters not yet sent: phone-register's, ports' (with value.js's and keyframes' punch-easing lines), the Blob lane's to color (the held frames' cost on its software tier) and atlas, overflow's keyframes note (the 0fr/1fr reveal with min-height: 0), BM's notes to slides and dns-analysis (the slides note's corner-dock question amended for M-26), and atlas's P2A-04 floors against the family exit. Build then critic. Opus.

**7. `b5-dock`** (11.2.1; 1 seat). Launch the written driver with a resume note that moves its base to release/11.2.0's head, names the dock rows landed since its brief (11.1.3, 11.1.4, the hover merge, GM-4b, GM-5, GM-8, GM-12, M-9, M-10, M-13, M-26), and adds: dock-safari's 11.2.0 list (a) to (e) with its round-2 critic's B6 to B8 and the onset witness (the morph's `will-change: transform` at layers.css:106 and shape.css:137, :143 behind (a)); dock-hover round 5's rest-measured wait; ports' two source-only reads (64a on a touch laptop, a key in a hover dock cancelling a fold); dock-frames' data-summary stamped at mount; G-RC1-6 with O-436 (translucent color-mix in dock.css under WebKit 26.5); G-C1-1; atlas's rc.1 dock notes; a finger resting on a dock's other controls; the long pager at the coarse floor; row 57's patch against a page that shows the cut. O-104 row 14 (no coarse rung on DockTrigger and the tab DockControl) closes with row 195. bash with `set -euo pipefail`, every git through `git -C` on a checked root. Opus.

**8. `b6-menus`** (11.2.1; 1 seat). Write from the B6 brief, naming the phone cure's DropdownMenu.vue and DropdownMenuContent.vue (section 7 of the train). Adds: W-R.1's moved-out G7 and G8 (O-208); CommandDialog's leave-finished and the LeaveFinishedDetail and LeaveKind export (G-RC1-4, G-RC1-5); the Command search engine (G-CH-1, G-CH-2, the tracker's sweep item 5); G-D1; menu ink over a light page with LF-13 (repin-ink's 1.31 to 1.63:1 row names and the 3.15 shortcut); repin-leave's same-frame re-lay and scroll, read with SCROLL_N=2; PagerDots' restyle with O-336's #count slot (a new slot is a minor's, so it goes to B16 if it adds API). Opus.

**9. `b10-controls`** (11.2.1; 1 seat). Write from the B10 brief. Adds: the slider's hover after a tap on a touch screen that also hovers (key the rule to the last pointer's type); useDragVelocity's stale header comment; a read of `bank/segmented-tabs-8.0.2`'s two unreleased fixes on release/11.2.0 (SegmentedTabs' drag interrupt; Input's `enterkeyhint` declared for older Vue 3.5 pins), booked one commit per row or retired; the primary Button's hover over a host --primary fill; O-121, retiring the K-1 compensation in useDragMorph that keyframes cured at the root; G-HF-CAR-1 (WebKit's travel-scale reversals with atlas's wheel); R-384; O-334 (a); gaggle's studentsafety item 5: DarkModeToggle's `v-bind="{ ...forwardedAttrs, ...press.handlers }"` (DarkModeToggle.vue:48 on b172fbfed) overwrites a wrapper's eight pointer, key and blur handlers, so merge them (the consumer's first, then the press's) with a unit witness that a consumer's handler still runs, and tell gaggle; the Slider's right press: a press of any button but the main one moves a Slider's value through reka in both engines, and in WebKit that slide never commits (it predates slider-press, whose round 2 gates only the hold), so give the Slider's root the main-button gate its own grab has (Slider.vue:133), with a unit witness; the comment at liquid-fill.css:48-51, which says the tint tweens on the fast clock, now true of Progress only. Opus.

**10. `b9-rings`** (11.2.1; 1 seat). Write from the B9 brief. Adds: row 210's forced-colours half (CSP15), which no lane owned; specular round 4's N1 (does light carry the hover step on a coarse press under reduced motion; correct specular ROOT:109); G-SD1 (the pill Chip's border and --glass-accent); the unselected chip at 4.09:1 (row 59); 64 (d); 146's two rings; W-R.1's G2, K2 and O-225's paint (27 `--focus-ring-shadow` readers on release/11.2.0); O-104 rows 1 and 2 (the slider's ring at 30 % alpha, 1.91:1, and the dock ring's 48 % mix), read against row 137's outline recipe; what row 137 does not reach stays a W-K.4 rider. Opus.

**11. `surfaces-1121`** (11.2.1; 1 seat). The rows the surfaces lane did not reach at round 4: 66, 69 (with ports' close rung against a sticky header), 72 (rule whether fixed chrome docks alone rank above a non-modal sheet, after reading atlas's PlateDock seat), 73 with MB-15's inline half, 74 with R-01 and O-341's padding, 78 to 84, 160, 170, 181, 185, 189; the non-modal overlay that takes focus back at unmount; the server render that throws at useKeyboardShortcuts.ts:351; 64 (c) with LF-9 (`r64c.patch` c69c8c52) and 218 (a) with O-358 on their rulings; GL-18's N1 on its ruling; G-C1-6's read at 390; O-277 (b), the Safari-only gap over the filter drawer's title; O-100 R-2, `overflow-anchor: none` on `.card-scroll-host` (card/scroll.css:40 authors none) with a witness that CardHeader's 20/12 shrink hysteresis holds `scrollTop` across the threshold, beside rows 82 and 83; O-213 (1), never built: `.configurator-shell`'s `min-inline-size: min(20rem, 100%)` (configurator/styles.css:72 on b172fbfed) ignores the shell's own margins (320 in a 313 column at fourier), with a witness at that width, and fourier told when it lands. Opus.

**12. `sheets-1121`** (11.2.1; 1 seat). D15's `detents.patch` with O-353 (8)'s flick halves (root atlas's (d) first); the non-passive wheel listener on modal sheets; row 167's armed press ending on an uncancelled contextmenu or dragstart; the frost sampler's 2.2 to 4.2 px lead in WebKit, read in paint on MB-08's tree; O-434 G-1's two contexts; CLASSIFY row 39's foot-dock read; Home Assistant's WebKit reading at 390; G-CH-3 and G-MB128-2 (WebKit reads first); O-216 (a gripless side sheet in Firefox); BJ FEEDBACK-MOTION W7 (a) to (d), re-read on master's sheet and booked or closed; rows 77, 187 and 182; and on the GPU lane (one guarded browser run) rows 169 and 180 and O-405's scroll inside an open phone sheet. Opus.

**13. `b11-reduced`** (11.2.1; 1 seat). Rows 162, 163 and 171; O-350's unbuilt half (L5) with Q-7 (the Dialog's reduced fade moves to P6's 150 ms); repin-ink's tooltip and Accordion fades (183 to 200 ms); O-400; G-MB128-1 (a modal sheet with no fade); Aurora's entrance in one frame under reduced motion (a P0 fault); sheet-animate's 150 ms comment at a11y-overrides.css:23-24 (read the clock or correct the line); specular's disabled held state that still cuts; repin-ink round 2's submenu and fade-less entrance. Repin-leave's reduced glide waits on the owner (section 6.2). Opus.

**14. `b12-demo`** (11.2.1; 1 seat). Rows 165 and 166 (LIBRARY-FAULTS F1 to F11, each read against release/11.2.0 and INBOUND before it is built; some are met already); demo P17's owed live reads (cold first paint of / and /data/metric, a cold Code press at 390, two Dialog arrival captures) and its next-pass list; row 166's demo reads of O-375 to O-388 (O-375 L1 and L3 and O-388 (e) are T-17's new API, not this patch's); O-390's demo parts; O-428 (1); O-369's library half. Opus.

**15. `release-1121`** (11.2.1; 1 seat). CI, release battery, tag v11.2.1, publish `latest`, notes to every site (each lane's SITES letter goes with it). Opus.

**16. `placement-1204`** (records; bookings into 11.2.1, 11.3.0, 11.4.0, 12.0.0; 1 seat). Read-only on src; writes BL records and train rows. For each of the 91 BL band waves and wave pieces with no release (W-0.8's remainder with DOCKET Q-10, W-0.10's Tooltip half, W-B.17's unrowed pieces with O-332, W-L.8's close; W-L.6 goes to B24), re-measure on release/11.2.0's head (the symbol checks blplan began), retire what later releases met, and place the rest in 11.2.1, 11.3.0, 11.4.0 or 12.0.0 with a lane, or retire it with its reason in waves/INDEX.md. Rewrite INDEX's release column from the train and add rows for W-B.16 to W-B.19. Give the 146 rider rows their terminal with their wave, among them the halves split out of rows routed whole to a later vehicle: in round 1, O-55 R-1 and R-2, O-56 G-2, O-60's non-dock rows, O-63's ring reserve, O-65 P-2, O-66 §1, O-67's edges, O-81 (4) and (5), O-122 G-15 and G-16 and O-100 R-3; in round 2, O-104's seventeen cure rows other than 8 and 9 (O-104-TRIAGE.md:15-41; rows 1 and 2 go to B9 with row 137 and row 14 to B5 with row 195), O-182's blur half (W-0.1; most likely Z-13 with O-260), O-112 (1), O-120 G-14, O-61 R-1 and R-3, O-94 R-3, C-2 (1), O-74a's easing rows, and BJ's #47a, #47b, #49a (for GF-AURORA, F08, A13, P-EX4 and A14), #60b, #69, #67a, #67c, #67d and A14's W-A.4 half; and BL LEDGER's carried rows. Book with its source, or close with its reason, each half booked to the old "11.2.0" or "11.3.0" that no train row or brief names: MetricStack across (O-337), SegmentedTabs' link mode (O-337a), the non-detented Sheet that drags closed with a grip (O-348 (6), O-349 (1), O-358 (6)), Carousel's mouse drag (O-350 (6)), SelectItem's leading-icon slot, the shared easing picker and the dock halo token (O-341 (7), (10), (12)), LabeledSlider's label slot (O-342 (7)), LT-6, LT-7, LT-15 and the reads LT-11, LT-13 and LT-22 (O-354), the toast de-duplication option (O-355 G-9), top-layer modals with LF-6, a `to` prop on DialogContent and SheetContent, the shadow-root dark class and the shadow-root harness page (O-358 (2), (3), (5)), LF-1 (12.0.0 by RULINGS-6:195, no Z row) and LF-5 (a slide-to-confirm control, not in F-15) (O-377a), and Aurora's synchronous WebGL context (O-293 (a)); read `audit/inbound-critiques/` (26 files) and `audit/last-ten/FINDINGS.md` against this list first, since no reader read past their indexes. Tell atlas, in rc.5's letter, where the drag-to-close sheet and the carousel's mouse drag go. Number W-B.17's five unnumbered new rows (W-B.17.md:663-671: (3)'s DataTable half with O-334 (c), (4) the popover and tooltip side flip, (7) the Surface's rim class, (8) the configurator's reveal on W-R.1's height engine, (11) the size tween through a turn with O-334 (d)) and book them beside W-B.17's unrowed pieces. Give O-211's switcher split a row or close it on BM-9's removal of the switcher in 12.0.0 (row 177, Z-2), and tell daraksha. Order the read of O-338's ruled Card (a variant, or a consumer's frame around `surface`). Book or close each "later minor" item: rows 117, 164 and 216, row 68's edge flip, DataTable's fold remount and empty caption, R-02 and R-03, O-341's lattice, the carousel's media-dock entrance, O-253 (haptics; B22 forms its design), O-255, slider finer travel, M-08-RV, O-174, the tracker's Popover tap mode, G-PV-1, O-74c and O-74d; and G-C2-1 (a host-asked collapse with a focus hand-off, which atlas no longer needs: keep a row for other hosts or close it). Rule BL's close vehicle. Write the docket questions (OW-5 to OW-9d, DOCKET Q063) with their defaults as one note for the owner, and mark OW-3 met (the Safari plist reads AllowRemoteAutomation true since 11-04). Booking seat, then a critic. Opus.

**17. `records-1204`** (master; 1 seat). First, copy B16's and B17's round-1 briefs from `wf_8e1e5d2c-85f/agent-a33e0bfc127c9c8e0.jsonl` (B16 `bl-m1-api.js`, folder `design/m1-api/`, rows M-17 to M-23 with their witnesses and stacks; B17 `bl-m1-avatar-stack.js`, folder `design/avatar-stack/`, LF-55 with a design loop first) into RELEASE-TRAIN.md beside line 1014, with the base "master after 11.2.0 merges". Second, the owed letters of shipped lanes: read the peer sessions' replies for each, then send what never went (carousel, specular and repin-ink from 11.1.2; atlas-minor's SITES for rc.1 to rc.3; m1-ports' and m1-asks' SITES, the latter with its WebKit hover() sentence corrected; the atlas notes of atlas-rows, sp-integ and phone-scroll), and log each sending in the resume pointer. Third, the git leftovers whose work has landed: delete bl/specular/proto, bl/specular/proto-b, backup/release-11.1.0-fix2-attempt and worktree-wf_ca1b0f4b-227-71; remove the `~/Programming/.glass-port-atlas` and `.claude/worktrees/bl/demo` worktrees; prune the 621 merged branches; keep bm/study (BM-10's proof base) and the proto branches whose lanes have not landed; one log line each; what the permission check refuses goes into the owner's housekeeping question. The orchestrator drops lines 10 and 11 (4415 and 4416) from `~/.claude/guard/keep-ports`: the BM study server they protected (PID 75834 in BM/study/local/logs/serve.pid) is not running. Make the one-word register edit the 11-16 sweep (`wf_de5f1b76-599`) owed at `driver/glass-11.1.1-exits.js:24`, with a log line. Then BM's true-up: PROGRESS.md for 11-27 to 12-04, BM.md's header and sections 5 to 7, and each wave's status line (BM-0 landed at 2daa6ac; keyframes 6.6.0 and 6.6.1 shipped; LF-57 and the coarse target ship in 11.2.0, not 11.1.2; D13 moved AvatarStack and the Card corner). After M-26 lands, the BM-12 fold: re-place the goo on #capsule or record why not, amend BM.md section 7, BM-12 and the unsent slides note, and tell daraksha, value.js and keyframes. Rewrite the private log paths in the 41 committed docs on master to a neutral placeholder without opening the folders. Then commit and push master (119 commits ahead of origin at 7764fcd14 when this was read, all docs; a push runs no workflow). Opus.

**18. `b19-dock-pass-10`** (11.3.0; 1 seat). Per L8, H1 to H10 start on `bl/dock/wi8` (eeda4cc64; ninth pass 254b3f501, 216 commits past master, 110 in src) as soon as a seat frees after 11.2.0's lanes; M0 merges every dock change since 11-19 into wi8 (11.1.1 to 11.1.4, dock-frames, M-9, M-10, M-13, ports' dock rows, GM-4b, GM-5, GM-8, GM-12, M-26). The brief names: dock-frames' hard cells 1 to 9 as gates (T-8 names only cell 1); strip B for OQ-1, never shot; the cluster's face-swap glide and O-224; specular's selected-seat rim and the vertical accent bar; O-341's rim; T-5 to T-15, T-18, T-19; MB-21's box against BM-8's window; W-0.12's window and W-I.7's box, read on the carrier; the additive parts of W-0.8's remainder and W-I.1; W-I.5 kept clear of the capsule slot (its DESIGN.md:379); the tracker's sweep (1) to (4) (a tab seat set in the run; worded runs that cut the last word; the `#search` slot's one-frame height step on arming and closing, its empty run row and the dock left open after `disarmSearch()`; `useDockSearch` asking for a `dockState` no consumer can get), as inputs to rebuilding `#search` on the redesign, which D11 names as the cost of keeping the 17 names to 12.0.0; O-448's later readings, GO-1, G-SD5 and Home Assistant's fold on scroll and idle, each given a T row; the INBOUND rows booked to W-I.8 and the owner's dock asks from 11-05 to 12-02; question 26's code and byte count for the owner. Opus for the pass; a Fable design seat only where a ruling needs a picture.

**19. `t17-marks-depth`** (11.3.0; 1 seat). T-17 in full (RELEASE-TRAIN.md:500): W-B.16's TextMark (additive; HandMark leaves in 12.0.0) on the four marks questions' defaults; W-B.19's depth and parallax from `bl/depth/proto` (e4275ac40) on its six defaults, with a Safari look at the close, and its precept text in the same commit (`design/depth/PRECEPTS-ADDENDUM.md`: restraint.md's Motion line drops "no parallax" and gains the depth rule, a Shading line, a ceiling row; motion-canon's P0a row and P6 and P7 sentences; affordance-map's wiring line), committed to the precepts repo with the `docs/precepts` submodule bumped; O-382 (b), the three Card elevations on a dark stage, with W-B.19; Home Assistant's LF-14, LF-21, LF-29 and LF-33 (O-412); atlas's G8 (M-12's held height while open, behind W-B.17's layout-cost reading, triage-1119/PLACED.md:15), G9 and G12, and the study's G2, G3, G4 and G14 (O-413/414; their other rows stay with b5-dock); O-375 L1 (Constellation's pause() and resume() and live props) and L3 (a substrate config change on a tween); O-388 (e) (a published composable for a scroller's 0 to 1 progress); the Metric voice (O-344) after a design pass; LF-7's token for a held scrubber's grasp blur; C-28's one-edge Input (a new resting look, shown to the owner). Opus; the design pass by a Fable seat.

**20. `b20-bm1-bm2`** (11.3.0; 1 seat). BM-1 (the toggle's new face and the theme's one crossfade; O-333) and BM-2 (the plate's strengths, 6.5 % / 5 % hover and 10 % on, the on-mark attribute, W-B.17's plate from `bl/intent/proto`, O-376 (a)'s dock ink at 4.5:1), rows 107, 189 and 191, T-5's seat values, O-286, and W-B.17's unrowed pieces once the booking seat gives them rows. Re-read its release/11.1.1 cites on release/11.2.0 first (toggle name 9cbb5a314, dock 0f76cef5b). Opus.

**21. `b16-next-minor`** (the first minor after 11.2.0 (11.3.0 unless the orchestrator names another); 1 seat). M-17 to M-21 and M-23 (B16), M-16 AvatarStack with LF-30's first half (B17, design loop first), O-381's scrim weight, O-395's dock-owned reserve name, O-437's minor half, O-431. Opus.

**22. `release-1130`** (11.3.0; 1 seat). Cut release/11.3.0; publish an rc under `next` as the lanes close (L8); send daraksha's veil-webkit run and each site's G-4 reading; show Q-22's defaults with the candidate and tell the owner O-1 closed on the law; put question 26 and Q-13 to Q-20 with the tenth pass's numbers; then the final. Opus.

**23. `b21-bm13-field`** (11.4.0; 1 seat). FourierField on `@mkbabb/fourier` 0.2.0 (689fa22b9), re-reading 6fc76cd5b's field clock on release/11.2.0. Its Dec 4 02:00 seat never started. Opus.

**24. `b22-design`** (11.4.0; 1 seat). One Fable seat with the frontend design plugin (owner, 12-01 15:47): BM-14's discrete slider (atlas's full-width-with-labels question), BM-15's Blob body (row 121's reading, `row-122.patch` 9cdbc9ee, O-438, fission 0.8 against the 9 November order), BM-5's spectrum line, and a haptics design for O-253 with its row. Each design goes to the owner and value.js before any code (Q-23); a design without his word rides the next minor.

**25. `b23-bm3-steps`** (11.4.0; 1 seat). Step 1 (springs as single cubic-beziers), step 2 (the settle player on keyframes.js 6.6.x's sampler; 6.6.1 settles a near-critical rounding error as critical, so the 1e-10 guard is no longer needed), step 3 (P6's reduced rule on what B11 lands). Rebase the reader lists over 5239d467e, 2f2050b53, 952126cf2 and c0583ccaf. Opus.

**26. `bm5-slider`** (11.4.0; 1 seat). The ChatGPT construction with the growth floating above the page (O-439), the thumbless default and the knob prop; W-B.18's removals (F-10); F-12's accent fill with row 188's empty track at 3:1; O-254, O-280, O-406, O-408, O-426, O-446; the expanded view from `bl/slider/proto` (fcea8de25, 576c9b99a, fe30f9882); and whether the expanded view covers the owner's "finer travel". Re-count the press legs with the fill-ink press sign. W-B.18's K12 (O-236): a playing Slider writes no layout per frame (R-9) and keeps reka's hidden form input (the G-FORM gate, W-B.18.md:231). Opus.

**27. `bm6-presentations`** (11.4.0; 1 seat). Presence on its own legs, exits fading where they are, the menu's grow (O-410), the touch slide, one blur under a dialog; row 70; F-11 (MB-44, settled with MB-09's form and value.js's G7 before building); O-343; O-351 (e). Opus.

**28. `f-rows-1140`** (11.4.0; 1 seat). The carousel: F-13's reduced dip (rebuild dip-trial on the landed cure, after restoring the study harness entry lost in the 11-29 reset), F-16 (`near-snap.patch` 48f0b439), F-17 (commit the slide the finger lifts over; O-421), F-18 only if a site asks. F-15's rows booked "11.3.0" before 11-24, with LF-27 and row 205; G-F1, G-F3; the no-trailing-".0" read over NumberField, the Slider's readout and chart labels (give it an F row); O-347's Card half. Opus.

**29. `bm4-bm7`** (11.4.0; 1 seat). BM-4, the one selection mark (SegmentedTabs, a dock run that fits, the Switch), with GM-7 (the run mark's host ink) and tabs-seam arm (e) amended. BM-7, the rim's window, re-read against 49cc730ea before building; tell fourier its e2e property goes. Record O-334 (f) closed by S2 (the Switch's thumb is the mark of a two-seat group, not dragged; a touch slide stays inert) in INBOUND and the animation audit's row 47. Opus.

**30. `release-1140`** (11.4.0; 1 seat). Cut release/11.4.0, publish an rc under `next`, tell each site the number the day it is cut (atlas asked), re-read G-1 to G-5, run daraksha's veil-webkit, then the final. Opus.

**31. `b24-census`** (12.0.0; 1 seat). BM-9's removals (useSpringMount, useSelectionIndicator, useTabDragMorph, the CTA seat, fourier-math, :draggable, the switcher, --ease-cartoon-punch) with Z-2's loupe prop; Z-10, Z-11, Z-14, Z-15 (the 17 dock names, on Q-20) and Z-16; specular's two deprecations (.glass-capsule-hover outside a dock, the Button's --glass-btn-press-t write), which BM-9's list missed; the `./sidebar` demotion (COLO-2) as a 12.0.0 candidate; W-L.6's whole-surface P-6 pass. Each removal with its MIGRATION row. Opus.

**32. `v1200-lanes`** (12.0.0; 1 seat). W-R.1's budget design pass and OQ-1 to OQ-14, then W-R.1 with W-J.2 inside its §2.3 (Z-7, Z-17); W-G.7 (Z-8); W-J.1 (Z-9, with the tile's owed owner items); W-I.8's 12.0.0 row (Z-12); the low-blur register (Z-13, Q-26); BM-10 (its sheet check runs on `bm/study`, so the branch stays until it lands), BM-11 with BM-8, BM-12 (the goo, as the records seat re-places it), BM-R2; then BM's FINAL.md and retro. Not this week; one seat per lane.

### 4.3 Seats

The ceiling is six concurrent seats across every session. At 16:03 glass holds three (slider-press build 2, dock-rail build 14, and this audit's revision), and the wedding desk holds two (`wf_04e6e4d4-d0b` at check-1232-2 and `wf_581c47a6-2d2` at build-1202); atlas's own runs count too. One seat is free; glass counts every session's seats at each launch.

- **Read each seat before counting it.** A started line with no result is not a live seat: at 13:51 two seats ended on "You've hit your weekly limit · resets 5am (America/New_York)" and neither journal recorded a failure. Before calling a run live, and before launching into a seat thought free, read each open step's agent file (`<runId>/agent-*.jsonl`): its last write time and its last line. A last line naming a usage limit, a login or an API error, or a file silent for longer than its step's longest wait, means the seat is dead; resume that run by its run ID with its own script, so the finished steps replay from cache.
- **As seats free now:** the free seat goes to `records-1204`'s first three steps or to `placement-1204` (no code base, no release slot). Slider-press's seat goes to `rc4-release`. Dock-rail's seat, after critic 14, goes to `capsule-r4` if GM-12 holds, else to `dock-rail-r15` and then `capsule-r4`. This audit's seat goes to `atlas-minor-r9`.
- **rc.5:** `capsule-r4` (or `dock-rail-r15` first) and `atlas-minor-r9` hold; `rc5-release` takes one of their seats. Glass peak: three code seats and one records or booking seat.
- **11.2.0 final and 11.2.1:** `close-1120` takes one seat; `b5-dock` and `b6-menus` start beside it; then `b10-controls`, `b9-rings`, `surfaces-1121`, `sheets-1121`, `b11-reduced` and `b12-demo` as each lane closes, never more than three lanes at once. With the close seat and the booking or records seat, glass peaks at four while the desk holds two.
- **The minors:** `b19-dock-pass-10` starts when 11.2.0's lanes leave a seat (L8); `t17-marks-depth` and `b16-next-minor` follow the master merge; `b20-bm1-bm2` follows B19. Glass peak: four.
- **BM:** `b21-bm13-field` and `b22-design` take spare seats as soon as any exist; `b23-bm3-steps`, `bm5-slider` and `bm6-presentations` after the master merge and M-4; `f-rows-1140` and `bm4-bm7` after 11.3.0's lanes; `b24-census` in any spare seat. Glass peak: four.
- **Dates** (train 3.6 and L8): 11.2.0 final this week, before atlas's 9 December; 11.2.1 after it; 11.3.0 about Dec 12 to 18; 11.4.0 about Dec 22 to Jan 5; 12.0.0 mid-January. Each later release puts an rc under `next` as its lanes close.
- **The weekly limit is the risk to these dates.** It cut every seat from 14:11 to 23:05 on 12-03 (PAUSE-2026-12-03-zone.md:31-33) and two seats at 13:51 on 12-04; the 12-04 notice says it resets at 5am America/New_York. Each cut moves every date above by the hours lost. If one comes, the seats go first to rc.4, GM-12, the capsule's round 4, rc.5 and the 11.2.0 close, so atlas's 9 December holds, and the later releases' rc dates slide.

### 4.4 Rulings the orchestrator makes (not the owner's)

- **Slider-press B1, if critic 2 does not take the thumb step:** build 2 gives the thumb the fill's step, so a site that paints the thumb in the fill's colour keeps one segment. If critic 2 finds the step wrong, rule between it and an accepted seam, and SITES says which to value.js, keyframes.js and fourier-analysis before rc.4's letters go.
- **LF-9 and row 64 (c):** which form the no-masking law allows for a Sheet's lens without anchor positioning (surfaces critique.md:52). `r64c.patch` is built with an `@supports` band fallback. Proposed: allow it, since the plate frosts itself where the band cannot stand and nothing is hidden.
- **Row 218 (a), O-358:** a live-backdrop dock in a shadow root with no field canvas samples nothing; a fallback would overturn aa34d832c's rule. Proposed: keep the rule and document it, unless a site needs the fallback.
- **Row 72 (MB-14):** whether fixed chrome docks alone rank above a non-modal sheet; read atlas's PlateDock seat first.
- **GL-18's N1 (atlas-rows round 4):** take the body as the reveal's scroller only when its scrollport is no larger than the root's, or keep the rule and correct ROOT's sentence.
- **11.1.5:** proposed none (section 2.3). If it ships, the slider's 150 and 219 stay out of it, since on 11.1.x they reopen the red still cell and slider-press has no cut there; useDockHold's any-button hold is on release/11.1.2 too (read in the code, not in a browser).
- **rc.5's cut hour:** land what holds by a set hour and let the rest ride rc.6 or 11.2.1, so 11.2.0 final stays ahead of atlas's 9 December.

## 5. Patches ready to land, and onto what

One patch is ready and waits only on its release step: MB-08 (`sheet-rows/cure.patch` `5d200f87`), first onto release/11.2.0 after rc.4's tag. Three are built and apply on a word: `r64c.patch` on the orchestrator's LF-9 ruling, `lf2.patch` on the owner's LF-2 answer, and the 11.1.x cuts on the 11.1.5 ruling. Slider-press waits on its round 2 (build 2 from 15:31:26, then critic 2); GM-12 waits on critic 14 (build 14 now carries the static veil as B3); M-26 waits on capsule round 4's re-cut over GM-12. Hashes read at 16:03.

| patch | file (sha256, first 8) | onto | waits on |
| --- | --- | --- | --- |
| sheet-rows `cure.patch`, MB-08 (rows 75 and 215) with round 9's S1, and its bundle-ratchet rebind (3,190,840 as cut) | `docs/tranches/BL/design/sheet-rows/cure.patch (5d200f87)` | release/11.2.0 right after rc.4's tag (cut on b172fbfed), first in rc.5 | rc.4's tag only; critic 9 held at 14:42 with nothing blocking |
| slider-press `cure.patch` (the held slider's press sign; round 2 adds the thumb's matching step and useDockHold's main-button gate), with the bundle-ratchet rebind | `docs/tranches/BL/design/slider-press/cure.patch (b83fefdf, round 1 at 12:17; build 2 rewrites it)` | release/11.2.0 at b172fbfed, before tagging v11.2.0-rc.4 | build 2 in wf_9a8fcf33-968 (agent a287bfdde93f2e687, from 15:31:26) writing the round-2 patch, then critic 2 holding |
| dock-rail `cure.patch`, GM-12 (the running copy), and its ratchet rebind | `docs/tranches/BL/design/dock-rail/cure.patch (5c45888f at 15:36, build 14 with B3; ed6f8fa8 at 14:55 before it)` | release/11.2.0 after rc.4's tag and MB-08, alone, for rc.5 | critic 14 in wf_6c03b5bb-14e (or round 15) holding |
| capsule slot `rows/M-26.patch`, re-cut over GM-12's final fade, with its ratchet rebind | `docs/tranches/BL/design/capsule-slot/rows/M-26.patch (6af83e43, round 3, cut over GM-12 5d289cf5)` | release/11.2.0 after GM-12, for rc.5 | capsule round 4 (bl-1120-capsule-slot-r4.js) re-cutting it once GM-12 holds; 6af83e43 is cut over 5d289cf5 and does not apply over round 14's cut |
| surfaces `r64c.patch`: a Sheet sampling twice (64 c) with LF-9's band fallback | `docs/tranches/BL/design/surfaces-1112/r64c.patch (c69c8c52)` | release/11.2.0 (applies on b172fbfed and over MB-08, per the surfaces lane); rc.5 if ruled before its cut, else 11.2.1 | the orchestrator's no-masking ruling on LF-9 (surfaces critique.md:52) |
| surfaces `lf2.patch`: every pill Chip round-ended | `docs/tranches/BL/design/surfaces-1112/lf2.patch (a8b4de66)` | release/11.2.0, before 11.2.0 final | the owner's LF-2 answer (section 6.1) |
| The 11.1.x order: ports' twelve rows (44, 45, 47, 48, 51, 52a, 53, 54, 60, 61, 62, 64a), the slider's 149, 152 and 148, and the Blob's nine fixes with 127d's test (ten patches). The slider's 150 and 219 stay out: on 11.1.x they reopen the red still cell, and slider-press has no 11.1.x cut | `docs/tranches/BL/design/ports-1112/patches/, slider-1112, blob-1112 (each lane's LANDING names its cut)` | release/11.1.2 at 7d760cd54, as 11.1.5 | the 11.1.5 ruling (default: none; all are already on release/11.2.0; 150 and 219 ship on 11.1.x only with a press sign built for it) |

Not ready, and why: dock-rail's round-13 cut (`5d289cf5`, GM-12) did not hold (copies' animations outlive the copies; a site's own fade held 140 ms then cut); build 14 rewrote `cure.patch` and `rows/GM-12.patch` to `ed6f8fa8` at 14:55 and, resumed at 15:22 with B3, to `5c45888f` at 15:36, the static veil built in; critic 14 has not read it. The capsule's `rows/M-26.patch` is round 3's cut (`6af83e43`, over GM-12 `5d289cf5`); it does not apply over round 14's cut, and capsule round 4 re-cuts it with the veil in its hold once GM-12 holds. atlas-minor's `4-M-5.over-repin.patch` (`c20f845d`), `5-M-4.c8-fix.diff` (`14d74ddd`) and m1-ports' `M-11-dialog.patch` (`310d8f8d`) predate the phone and leave landings and need round 9's re-cut. `ports-1112/patches/57-pager-end-dot-whole.patch` (`5dd6b36e`) applies on b172fbfed but has no red on either head; B5 lands it against a page that shows the cut. `blob-1112/row-122.patch` (`9cdbc9ee`) changes every palette Blob and waits for BM-15. `carousel/near-snap.patch` (`48f0b439`) is 11.4.0's F-16. `specular/cure.patch` does not apply on b172fbfed and is obsolete.

## 6. The owner's decisions

Each is put as a question with what ships if he says nothing. Keys in brackets tie it to the ledger.

### 6.1 Before 11.2.0 final

- The week's dates. "11.2.0 ships this week, ahead of atlas's 9 December. The dock redesign (11.3.0), the parts release (11.4.0) and 12.0.0 cannot publish final by 5 December: 11.3.0 lands about Dec 12 to 18, 11.4.0 about Dec 22 to Jan 5, 12.0.0 in mid-January, each with a release candidate under `next` as its work closes. Is that the plan, or should one of them be cut down to ship sooner?" Default: candidates under `next` as lanes close, nothing folded. [L8, ask/week-goal]
- "rc.4 adds a second new public CSS name, `--type-caption-floor`, beside the one export the brief allowed. Keep it in 11.2.0, or take it out before the final makes it permanent?" Default: keep it (it is in rc.4's CHANGELOG). [phone-register/caption-floor]
- "Should a pill Chip be round-ended at every size (the patch is built), or keep its 16 px corner above 32 px tall, said so in the Chip README? Home Assistant was told we would pick before the release." Default: none recorded; the 16 px corner stays until you pick. [L6/LF2]
- "In the light theme a glass Dialog casts a dark pool around itself. Take it out of light, narrow it to the plate, or keep it?" Default: keep it. [L6/LF15, O-390 (e)]
- "Under Reduce Motion, should the table's column widths ease over about 120 ms with the fade (as built), or stop at the end state? And the two related box changes: value.js's S2 and Gregg's box ease." Default: ease over 120 ms. [Q-5, O-364]

### 6.2 For the 11.2.1 patch

- "When a menu or popover is reopened while it is still leaving, it glides back to its trigger, under Reduce Motion too. Should it fade in place at the trigger instead?" Default: the known gap stays until you answer; the reduced-motion lane builds the fade if you say yes. [repin-leave/reduced-glide]

### 6.3 For the dock redesign (11.3.0), asked with the tenth pass's numbers

- "The dock's size: the redesign adds code and bytes over 11.1.0. Here is the count and the list of behaviours. Ship it at this size?" Default: the release waits for your word. [Q-12, question 26]
- "Some selected names in dials read 4.48 and 4.36 to 1 in dark on the warm page. Hover 6.5 % in light and 5 % in dark, current 10 %, a press 2 % over it; where a name cannot reach 4.5 the highlight is the faintest that still reads as selected. Agree?" Default: as stated. [Q-13]
- "Icons at nine tenths of their size beside words?" Default: yes, as ratified. [Q-14]
- "A dock taller than one row?" Default: choice 37 as rulings-9 restates it. [Q-15]
- "A dock with more buttons than fit: fold the extras into a menu?" Default: no. [Q-16, T-12]
- "A dock that pushes its row: change anything?" Default: no change. [Q-18]
- "Play under the pointer?" Default: as ratified, and the release carries what the reading allows. [Q-19]
- "The 17 dock names no site uses: delete them in the dock release (which makes it a major) or in 12.0.0? Keeping them costs at least 453 restored lines." Default: 12.0.0. [Q-20]
- "Text marks (11.3.0): a plain rule or round-ended ends; drop the strike and the ring; a clear zone for descenders; keep the light-theme ink?" Defaults: the plain rule; yes, drop both; yes, and the automatic choice waits; keep it. [marks/owner-4q]
- "Depth and parallax has six questions with defaults, and one look in Safari before it ships." Defaults as in design/depth/OWNER-READ.md. [W-B.19]
- "The dock's content exchange: (A) the contents swap, or (B) a timed fade? Strip B has never been filmed; it will be in the tenth pass." Default: B. [dock/OQ-1]

### 6.4 For the parts release (11.4.0)

- "A menu opened from a dock over a live stage stops at half the screen's height. Agree?" Default: yes. [Q-17]
- "Floating surfaces in atlas: opaque paper, or the glass the rest of the library uses? You said dropdowns and popups are not glassy enough on color." Default: today's surfaces ship until you answer. [Q-21, O-404]
- "The discrete slider, the Blob's body and the thin spectrum line will each come to you as a design before any code. Each waits for your word." Default: none; each rides the next minor without it. [Q-23]
- "The toast's vanish is the one part that animates frost. Keep today's form?" Default: today's form ships. [Q-24, O-2]
- "value.js sent you its taste list (the knobs, the gilt's gold, the seat's pill, the theme split, the hero preset and fission 0.8, the discrete-form exceptions). Any you want changed?" Default: glass's defaults stand. [bm-valuejs-taste]

### 6.5 For 12.0.0

- "A control you are holding: does it move with the page, or glide?" Default: it moves with the page, and the grow is block-only. [Q-25, W-R.1 OQ-1]
- "The blur register: atlas's lower-blur rungs, or master's?" Default: master's rungs stay; atlas carries its own as overrides. [Q-26, O-260]
- "A page-sized glass plate (a Card the size of a page): static by default, with live glass kept for small surfaces over moving ground? A live Card over moving content drops daraksha's page from 121 to about 40 frames a second in Chromium; static mode drops the cost and, after row 84 in 11.2.1, keeps the plate's warmth." Default: Cards stay live unless a site sets `backdrop-mode="static"`, and the default is settled with the blur register in 12.0.0. [O-338, W-B.17's restraint ceiling]
- "The tile has four items owed to you: the PRT tint floor, the travelling body, the safaridriver checkbox, and a capture of Apple's option cards on a device." Default: asked with W-J.1's landing. [tile/owner]
- "npm publishing: turn on the npm Trusted Publisher for @mkbabb/glass-ui on npmjs.com, so the NPM_TOKEN secret can go?" Default: the token stays. [W-B.13, OW-1, OW-2]
- "BL's older docket, each with a default the booking seat will state: the three R-7 captures (default: not needed), the Σwidth denominator for the timeline (kept), the F-15 glances, the frost glance with F48's blur ladder (D3's ladder), four quotes for retiring asks (W-B.14, W-B.15, W-H.3, W-I.4), and whether the 07-27 exemplar recording is kept." [OW-5 to OW-9d, DOCKET Q063; asked only when each wave is placed]
- "value.js's old adoption list: ten primitives (ConfirmDialog, CopyButton, TocTree, Pagination, a compact Tooltip and more), the chip role and the storage guard. Which ship, and when?" Default: none placed; the booking seat proposes. [O-74d]
- "A Sheet rendered in flow, and `text-wrap: balance` on headings: place them?" Default: the booking seat places the one-line `text-wrap` cure in the next patch. [O-74c]
- "keyframes narrowed its old ask on the ToggleGroup (O-94 R-2) to the item's selected fill and pill radius, and withdrew the track half. Place it with the tile in 12.0.0, or sooner?" Default: it rides O-94 R-2 into the tile (W-J.1, 12.0.0). [O-94a]

### 6.6 Reads only he can make, and housekeeping

- "On your iPhone, when you can: the dock in Safari (iOS version, tab layout, a first tap near the minimized bar, the safe-area inset, the jitter on 11.1.3); the sheet's S7; and the phone gate 11.1.2 shipped without (15 steps in audit/phone-scroll/ROOT.md:727; steps 1 and 5 matter most: a swipe on a Select's options picks nothing, and a swipe that starts on a Select's field in the drawer does not open it)." Atlas is told with rc.4 that the phone steps are unread. [ds/phone, N/S7, Q-1, D9]
- "In real Safari, when you can: the dark Button's colour-mix rule, and reduced.html in Safari and Safari Technology Preview (file the WebKit report only if one aborts)." [Q-11, cm/webkit-report]
- "fourier's theme-seat tooltip at the screen's left edge: which browser and version, page zoom and display were you on? Or drop it." [df/tooltip]
- "A folded dock with a persistent end: (1) leave it as it is, (2) centre it on the whole pill, or (3) fold the switch away?" Default: 1. [ds/centring]
- "The invitation's capsule: hold still, or ride with the pair? The wedding desk recommended holding still; the slot supports both." [ask-capsule-placement; the desk relays]
- "A private artifact was published by mistake on 24 November (the first BM.md text; no site data). Delete it?" [bm-artifact-mistake]
- "Material's four confirmations (F-1', D-1', C-2 and the safaridriver checkbox): confirm or change them? Each default leaves the converged material as specified, and nothing waits on them until its waves are placed." [material/owner]
- "May the trees and caches the seats' permission check would not delete go? The dock-rail trees from rounds 1 to 10, the phone lane's round-4 trees, capsule round 2's trees, the surfaces lane's Vite caches, `design/dock-frames/trees/`, `.claude/worktrees/bl/marks/` (measure-a, -b, -ctl), `.claude/worktrees/bl/D4/` (about 608 MB), repin-ink's twelve trees (295 MB), the specular, ports, repin-leave and slider critics' trees, slider-press critic 1's four (`trees/critic-r1`, `cdist`, `cvite-cells-base`, `cvite-cells-cure`), and the June to November residue under `.claude/worktrees/`. Their readings are banked." Landed branches, closed worktrees and the 621 merged branches the records seat removes itself, with a log line. [ask-disk-residue, housekeeping/git]
- "Two old git leftovers with work of their own: the branch worktree-agent-ad45af8a27c9ce531 (the July engaged-material prototype) and the ten stashes from June and July (all closed or landed elsewhere). Delete them?" [git reader; bj reader]

### 6.7 Defaults that shipped without his word (nothing waits on these)

- The carousel's five questions shipped on their defaults in 11.1.2: no trailing picture; the browser's smooth scroll for a press; one card per flick; today's worm for the dots; neighbours dim at 0.7 on a 0.15 s fade under reduced motion. A side-by-side page on his phone was never built; it can be on request. [Q-2]
- Specular's four questions shipped on their defaults in 11.1.2 (the light hover step unchanged, read at the sampled cadence, the vertical accent bar booked for the dock redesign, a hovered selected seat as built). [Q-3]
- Overflow's seven open choices (a word wider than its control, PagerDots windowFit, LabeledField's fold, Button min-inline-size, EasingPicker's Steps row, the dock run's 1 to 8 px band, vertical scrollers' inline axis) shipped on their defaults in 11.1.2 and were never put to him. [overflow/choices]

## 7. Records to commit

- `docs/tranches/BL/driver/resume/totality/TOTALITY.md`, `TOTALITY.json`, `critique.md` and `readers/` (the ten ledgers and their notes) — this audit, after its critics. `census-runs.json` and `census-git.txt` are already in 5f23b282a.
- `docs/tranches/BL/design/dock-rail/` — rounds 12 to 14: the modified LANDING, ROOT, SITES, critique, cure.patch and rows/GM-12.patch, and the untracked `r11/`, `r12/` (14:50, build 14's archive of round 12), `readings/r12/`, `readings/r14/`, `readings/critic-r13/`, `readings/suites/r12-*` and `r14-cure.*`, `tools/r12/`, `tools/r14/` and `tools/critic-r13/`; with GM-12's landing (or at round 14's close, so a round-15 seat reads them committed).
- `docs/tranches/BL/design/slider-press/` — LANDING, ROOT, SITES, `critique.md` (round 1, 15:30), cure.patch, `readings/` (r2/ and critic-r1/), `tools/` (untracked); build 2 rewrites ROOT, SITES and cure.patch from 15:31; with the row's landing, before rc.4's tag. The `trees/` folder is not a record (section 6.6).
- `docs/tranches/BL/driver/release/rc4/RECORD.md` — the tag and publish steps, when rc.4 publishes.
- `docs/tranches/BL/driver/RELEASE-TRAIN.md` — B16's and B17's briefs (the records seat), and the train rows the booking seat writes.
- `docs/tranches/BL/design/surfaces-1112/cache/` — 16 empty lock files from the closed lane; delete, nothing to commit.
- `docs/tranches/BM/PROGRESS.md`, `BM.md`, `waves/*.md` — the records seat's true-up.
- `docs/tranches/BL/waves/INDEX.md` — the booking seat.
- Already committed, nothing to do: sheet-rows round 9's records and the PAUSE pointer with its runs.json (6d1ae2b84, 14:46:53); the capsule slot's three rounds, its records and round 4's driver `bl-1120-capsule-slot-r4.js` (9b2efce5c 15:23:21, 7764fcd14 15:23:29).
- `docs/tranches/BL/driver/glass-11.1.1-exits.js` — the one-word register edit the 11-16 sweep owed (records-1204).
- master — push after these commits (119 local commits at 7764fcd14, docs only, last pushed 12-01 12:01).

## 8. The wedding desk's incomplete runs (session 1f18eb99; the desk's own, not glass work)

- `wf_e8d5d4d6-02f` rsvp-form to site-fix, open at site-build (11-29 20:58 to 23:21)
- `wf_b529ab65-4df` style to packages, open at verify:1 to 3 (11-29 21:36 to 11-30 01:14)
- `wf_9e94f59f-2d9` orchid-harvest to fix-deploy, open at design-pass-3 (11-29 22:36 to 11-30 13:04)
- `wf_01a917b0-762` messages-emails to deploy-v3, open at critique-v3 (11-30 00:41 to 03:16)
- `wf_9bbcd751-b6e` photographers, open (11-30 00:44)
- `wf_1ee6b44c-976` critique-v5 to review-v5, open at build-v5 and review-v5 (11-30 10:54 to 13:07)
- `wf_271b1d2d-979` process-her to review-final, open at review-1 (11-30 11:31 to 21:22)
- `wf_8f5e600a-4e4` proto-deck to revise-v6, open at revise-v6 (11-30 13:10 to 12-01 12:14)
- `wf_771a0591-7db` build-cut1-a to review-cut1, open at review-cut1 (12-01 12:16 to 14:48)
- `wf_12462ad7-e9c` survey, open at caches, repos and misc (12-01 13:40)
- `wf_74a26f46-669` restyle-deploy to review-live, open at review-live (12-01 13:49 to 14:15)
- `wf_8ed8dcea-b95` build-shell-venues to review-live, open at review-live (12-01 14:16 to 15:17)
- `wf_4c9563ea-231` plan-v6-1 to build-foundation, open at build-foundation (12-01 14:50 to 15:41)
- `wf_3edcf5c2-f59` venues-cards-dock to fix-tracker, open at check-tracker (12-01 15:18 to 21:09)
- `wf_47a5e835-617` reply-desk to check-desk, open at check-desk (12-01 15:34 to 18:24)
- `wf_28b0efa6-bfc` deck-dock-shading to content-notes, open at both (12-01 15:43 to 15:48)
- `wf_d5badc19-405` design-fable to fix-opus, open at build-content and build-deck-dock-shading (12-01 15:49 to 22:05)
- `wf_305246bb-0d1` dig-0032 to join-0032, open at design-0032-fable, five steps failed (12-02 00:49 to 17:51)
- `wf_11683158-190` design-tracker-0032-fable to ship-tracker-admin-0032, open at design and build, ship failed (12-02 00:53 to 16:05)
- `wf_f26898ee-27e` build-c-resume, failed (12-02 08:21 to 14:43)
- `wf_4403891b-d9e` desk-7-front to check-desk-7, failed at rest, nudges and check (12-02 10:39 to 17:06)
- `wf_cea25ecd-dda` desk-8 to check-desk-8, failed (12-02 12:57 to 18:25)
- `wf_0ed72a8c-b87` design-1656-fable to check-1656-3, open at build-1656-d-motion and -e-look (12-02 17:05 to 12-03 07:33)
- `wf_7df43adf-021` design-1703-fable to ship-1703, open at design, data and build (12-02 17:14 to 12-03 03:04)
- `wf_7aa47078-f49` edit-rsvp-desc to check-rsvp-desc, open at both (12-02 18:01 to 18:19)
- `wf_9255e956-37c` design-1929-fable to ship-1929, open at build, checks and ship (12-02 19:32 to 12-03 13:33)
- `wf_9d17bbbc-a2a` fix-menu-exit, open at fix and check (12-03 13:05 to 23:45)
- `wf_ebb30230-9e5` design-2343 to check-2343-3, open at build-2343, check-2343-1 failed (12-03 23:46 to 12-04 08:37)
- `wf_581c47a6-2d2` design-1202 to build-1202, the desk's live invitation round: design-1202 and fix-1202 returned, build-1202 runs (12-04 12:14 to now)
- `wf_04e6e4d4-d0b` build-1232 to check-1232-2, launched after the census: build-1232 (four asks built on the local tracker, nothing deployed), check-1232-1 and fix-1232-1 returned, check-1232-2 runs (12-04 12:40 to now)

## 9. Stopped glass runs, and where each closed

### 9.1 Older runs, outside the month (obsolete)

Forty glass runs the census lists open or failed and that no reader named. All end before 2026-11-04. The August and early September ones are BK's (BK closed at 10.0.0, `dcb0f711`, with FINAL.md); 09-17 to 09-23 are BK's census and BL's formation registry; 10-20 to 10-29 are the 10.1.1, 10.1.2 and 10.1.3 runs, each tagged (v10.1.1 10-20, v10.1.2 10-27, v10.1.3 10-30). None is to be resumed.

`wf_fb0278aa-ba1` (08-03), `wf_387b58c8-117` (08-03), `wf_d4f1d557-b8f` (08-03), `wf_c8776281-7df` (08-04), `wf_1ed973a8-d73` (08-04), `wf_ce9e8261-66c` (08-04), `wf_5b41c14d-594` (08-04), `wf_b2c1fb63-3dd` (08-04), `wf_ee5e4822-02c` (08-05), `wf_5201ca33-c89` (08-06), `wf_055c0c3e-8d1` (08-06), `wf_a1409d85-ad2` (08-07), `wf_1d6501d8-5bb` (08-07), `wf_52b4dcca-98a` (08-09), `wf_72ed5585-f1a` (08-10), `wf_dec4715f-9f9` (08-10), `wf_d34f444c-0ae` (08-10), `wf_3baa8b1f-057` (08-12), `wf_18911e03-402` (08-12), `wf_b51da4ba-707` (08-24), `wf_5c966acd-441` (08-24), `wf_1bb25103-dca` (08-24), `wf_aa4d5bcc-5b9` (08-24), `wf_5a668ac2-469` (08-24), `wf_e787e621-52f` (08-24), `wf_f37b07ee-e5f` (08-24), `wf_06a03513-2ea` (08-25), `wf_a3befd37-ff4` (08-25), `wf_d9e58d89-688` (08-25), `wf_e9e29b07-16b` (08-25), `wf_e3bb4ebc-ffd` (08-28), `wf_abf37dd9-d5f` (09-17), `wf_a3d6f5e8-d29` (09-18), `wf_168eaf8a-2c4` (09-18), `wf_80c4f4a2-1e9` (09-18), `wf_a4668a47-faa` (09-22), `wf_8b48212e-151` (09-23), `wf_6de02e99-821` (10-20), `wf_5f34f05d-64a` (10-21), `wf_cde0774b-67a` (10-27).

### 9.2 The month's stopped runs (11-04 to 12-04), each closed by a reader item

42 glass runs in the census are open or failed and ended after 11-03, beside the two live lanes and this audit; the census marks a run failed if any step failed once and open if a later round replaced it. Each is closed by the reader item named (its state there in brackets). Sheet-rows round 9 (`wf_52bc6987-897`), launched after the census, finished holding at 14:42.

- `wf_3b938d9f-fea` D2-Bp-P12-crit-complete to D2-P12c-agglomerate (11-03 21:33 to 11-04 12:19, census failed): closed by `resume:resume-d2-p12c` (obsolete), and 1 more.
- `wf_5f719773-263` D5-P13c-H13 to D5-P13c-agglomerate (11-03 21:33 to 11-04 14:59, census failed): closed by `resume:resume-d5-p13c` (obsolete), and 1 more.
- `wf_49c0e84b-fee` D5-P13c3b-C-A13 to D5-P14-agglomerate (11-04 19:13 to 11-06 23:50, census failed): closed by `resume:resume-d5-p13c` (obsolete), and 2 more.
- `wf_7cf1bea7-c51` D2-Bp-P13-build to D2-P13-agglomerate (11-04 19:13 to 11-07 06:14, census failed): closed by `resume:resume-d2-p12c` (obsolete), and 2 more.
- `wf_95e28f2c-9d9` witness-fix2-webkit to critic-1015-7 (11-04 19:13 to 11-08 23:40, census open): closed by `resume:resume-1015b` (done).
- `wf_5bac0619-dea` merge-1100 to critic-1100-4 (11-05 09:29 to 11-06 11:56, census open): closed by `resume:resume-1100-merge` (done).
- `wf_950d1f8c-c26` release-close-1100 to release-close-1100 (11-06 11:56 to 11-06 16:04, census open): closed by `resume:resume-1100-close` (done).
- `wf_24206b87-2c0` D2-Bp-P14-remeasure to D2-Bp-P14-crit (11-08 23:40 to 11-10 22:48, census open): closed by `resume:resume-d2-p14` (obsolete), and 1 more.
- `wf_a5bc0709-726` D5-P14c5-C-A14-complete to D5-P15-PE15-build (11-08 23:40 to 11-10 22:48, census open): closed by `resume:resume-d5-p15` (obsolete; D5 pass 15, withdrawn on purpose).
- `wf_4cf2d226-a00` build-1110-L1 to release-close-1110 (11-09 11:41 to 11-15 19:13, census open): closed by `resume:resume-1110` (done).
- `wf_63ce26ea-333` marks-propose-A to marks-fold (11-11 14:00 to 11-12 09:31, census open): closed by `resume:resume-marks` (done), and 3 more.
- `wf_48638697-9e1` merge-1101 to release-close-1101 (11-11 14:48 to 11-12 06:31, census open): closed by `resume:resume-1101` (done).
- `wf_fc090cc6-e88` build-1102-A to release-close-1102 (11-12 06:44 to 11-15 06:37, census failed): closed by `resume:resume-1102` (done).
- `wf_b18d3dd0-1c2` build-1016-1 to critic-1016-1 (11-12 11:08 to 11-12 19:08, census open): closed by `resume:resume-1016` (done).
- `wf_4ede5549-281` dock2-rule to dock2-proto (11-15 04:08 to 11-15 05:54, census open): closed by `resume:resume-dock2-first` (obsolete), and 2 more.
- `wf_7b4b4753-433` build-1111-A to release-close-1111 (11-15 19:18 to 11-22 15:47, census open): closed by `resume:resume-1111-exits` (done).
- `wf_d5802202-fbe` rule-6 to rule-6 (11-16 14:07 to 11-16 14:07, census open): closed by `resume:resume-rule6-a` (obsolete), and 1 more.
- `wf_7e1cfb7d-98e` rule-6 to rule-6 (11-16 14:07 to 11-16 14:38, census open): closed by `resume:resume-rule6-b` (obsolete), and 1 more.
- `wf_4d85fe1b-393` measure-7 to verify-7 (11-16 15:08 to 11-17 05:28, census open): closed by `resume:resume-pass7` (done), and 1 more.
- `wf_40272b90-033` p14-rule to p14-verify (11-16 16:55 to 11-17 01:30, census open): closed by `resume:resume-demo-p14` (done), and 1 more.
- `wf_e0aa83eb-d6e` harness-8 to verify-8 (11-17 07:29 to 11-22 05:27, census open): closed by `resume:resume-pass8` (done), and 2 more.
- `wf_dac9f195-7ba` p17-close-fix to p17-close-verify (11-18 12:10 to 11-21 19:22, census failed): closed by `resume:resume-p17-close` (done), and 2 more.
- `wf_80e47cf4-929` place:sheets-dialogs to verify:sheets-dialogs (11-19 14:29 to 11-19 15:36, census failed): closed by `resume:resume-hassio-r13-triage` (done).
- `wf_19667fc1-a82` pass-1 to final-fold (11-22 16:33 to 11-24 04:15, census open): closed by `resume:resume-bm-part2` (done), and 1 more.
- `wf_84061cb1-b1c` fix-1111-13 to release-close-1111-b (11-23 10:16 to 11-28 14:00, census open): closed by `resume:resume-1111-after-merge` (done), and 1 more.
- `wf_8a9eb72e-bbf` bm3-pages to bm3-fold (11-24 06:00 to 11-27 19:30, census open): closed by `resume:resume-bm-part3` (done), and 1 more.
- `wf_4830979b-e00` colormix-fix-1 to carousel-critic-2 (11-24 10:22 to 11-27 20:05, census open): closed by `resume:resume-round3-pair` (done), and 1 more.
- `wf_3890521a-6d7` overflow-build-1 to atlas-minor-critic-2 (11-24 10:43 to 11-28 11:41, census open): closed by `resume:resume-sci-lanes` (done), and 1 more.
- `wf_552a71db-ae8` repin-leave-build-5 to repin-leave-critic-6 (11-29 20:15 to 12-02 20:42, census open): closed by `resume:resume-repin-leave-r5` (done), and 2 more.
- `wf_9d5b5df7-c33` m1-ports-build-1 to m1-ports-critic-3 (11-29 20:44 to 12-02 21:16, census open): closed by `resume:resume-m1-ports` (done), and 3 more.
- `wf_f8a38f68-9d6` ports-build-2 to ports-critic-3 (11-29 22:09 to 12-03 13:05, census open): closed by `resume:resume-ports-r2` (done), and 3 more.
- `wf_60816c68-a4e` dock-rail-build-1 to dock-rail-critic-2 (12-01 11:19 to 12-03 00:10, census open): closed by `resume:resume-dock-rail-r1` (done), and 2 more.
- `wf_be1eb365-562` phone-register-build-1 to phone-register-critic-2 (12-01 13:18 to 12-03 04:29, census open): closed by `resume:resume-phone-register` (done), and 2 more.
- `wf_5ca005c1-e07` dock-safari-build-1 to dock-safari-critic-2 (12-01 14:42 to 12-01 19:59, census open): closed by `resume:resume-dock-safari` (done), and 3 more.
- `wf_e10ef50b-51e` dock-hover-build-1 to dock-hover-critic-2 (12-02 00:49 to 12-02 21:20, census failed): closed by `resume:resume-dock-hover` (done), and 2 more.
- `wf_f0e60be0-65d` dock-hover-build-3 to dock-hover-critic-4 (12-02 21:22 to 12-03 05:17, census open): closed by `resume:resume-dock-hover-r3` (done), and 2 more.
- `wf_e4d71bd5-6e8` surfaces-build-1 to surfaces-critic-4 (12-03 13:09 to 12-04 10:20, census failed): closed by `resume:resume-surfaces` (done), and 5 more.
- `wf_14573378-b01` blob-build-1 to blob-critic-3 (12-03 13:34 to 12-04 05:42, census failed): closed by `resume:resume-blob` (done), and 5 more.
- `wf_2d654806-0e5` dock-rail-build-7 to dock-rail-critic-8 (12-04 01:00 to 12-04 06:03, census failed): closed by `resume:resume-dock-rail-r7` (done), and 2 more.
- `wf_3f7223e8-1ff` slider-build-4 to slider-critic-5 (12-04 02:00 to 12-04 06:02, census failed): closed by `resume:resume-slider-r4` (done), and 4 more.
- `wf_975d0deb-ffc` capsule-build-1 to capsule-critic-2 (12-04 09:08 to 12-04 12:21, census failed): closed by its 15:21 close, round 3 holding after fixes with two blocking items that the written round 4 (`capsule-r4`) takes (PAUSE-2026-12-03-zone.md:294-302).
- `wf_1fdf93a4-e78` sheet-rows-build-7 to sheet-rows-critic-7 (12-04 10:17 to 12-04 12:19, census open): closed by `resume:resume-sheet-rows-r7` (done), and 10 more.

## 10. Where the readers disagreed, and what the sources say

- **Sheet-rows' live run.** The task listed `wf_1fdf93a4-e78` (round 7) as live. Its journal returned the round-7 critic at 12:46 (holds after fixes); round 9 ran as `wf_52bc6987-897` and closed at 14:42 holding (PAUSE-2026-12-03-zone.md:290). Of the four live runs the task named, two remain live at this revision: `wf_6c03b5bb-14e` and `wf_9a8fcf33-968`; the capsule (`wf_975d0deb-ffc`) closed at 15:21.
- **W-0.11.** lanesB counts it dropped; blplan counts it obsolete. INDEX:24 reads it as O-87's token refinement; O-260's low-blur register (Z-13) and W-R.1's budgets (W-R.1.md:121) supersede it. Obsolete.
- **Carousel Q-2 and specular Q-3.** lanesA and lanesB count them owner-decisions; the train counts them done. Both shipped on their defaults and block nothing (train section 4); the carousel ROOT §10 says each default ships if he says nothing. Done, and listed for him in 6.7.
- **Dock-safari's 11.2.0 list (a) to (e).** The train counts it needs-run for B5; resume, lanesA and asks count it dropped. B5's driver predates the list (fc76e0c4d, 11-29), no train row names it, and rc.5's list excludes it. Dropped, and given to `b5-dock`.
- **The private log paths in master's docs.** The train counts it needs-run; resume counts it dropped. Its only booking is a sentence in LIVE-2026-11-29.md:75 with no vehicle. Dropped, and given to `records-1204`.
- **Row 64 (c) with LF-9.** resume counts it dropped; the train and lanesB count it needs-run. The train still holds the row in 11.2.1 with a built patch and a ruling owed. Needs-run.
- **GF-DOCK (bj).** The bj reader placed W-I.8 in "the live dock-rail run". The dock-rail run carries GM-12 only; W-I.8 is the dock redesign on `bl/dock/wi8`, booked to 11.3.0 (T-1). Routed to `b19-dock-pass-10`.
- **O-168.** asks counts it done (both parts shipped by 11.1.0, waves/INDEX.md:71); inbound routes W-F.1's remainder. The ask is done; W-F.1 is a dropped wave in 3.1.
- **The owner's 11.3.0 dock asks.** asks counts 34 of them needs-run; inbound counts them routed. Same work; counted routed to B19, with B19 the needs-run item (section 1.2).
- **rc.4 and rc.5 as versions.** The train counts both live. Neither release seat is in a live run; their rows are. Needs-run (`rc4-release`, `rc5-release`).
- **BM waves against train rows.** The bm reader counts BM-7, BM-R1 and BM-10 to BM-R2 needs-run; the train counts F-5, F-14 and Z-3 to Z-6 routed. Each wave is a vehicle with no driver: needs-run.
- **OW-3.** The BL docket still reads pending. `~/Library/WebDriver/com.apple.Safari.plist` reads AllowRemoteAutomation true (modified 11-04; bj and blplan read it). Done; the booking seat corrects the cell. The simulator's switch was not checked.
- **O-295 (pager-dots).** lanesB counts it done, citing "atlas's `f9c58b03f` and `065ae4240`, both in v11.0.2". `git tag --contains f9c58b03f` is empty: it sits only on atlas's u/* lines. The item holds on `065ae4240` and the O-295 test `1a99c064c`, both first in v11.0.2. `f9c58b03f`'s other halves (the start-anchored rail morph, the run's wheel on its own axis) are under `git/u-lines/owed`.
- **O-56 G-4.** The evidence critic books it to an unplaced wave. INBOUND-MAP.md:540 maps it to F-71, consumer-side ("maroon, never black, at both versions"), so glass owes nothing; only G-2's producer half rides W-0.1.
- **ask-full-auth (asks).** Its evidence says "eleven glass tags since 11-04"; census-git.txt:1381-1394 lists fourteen since 11-01, thirteen after 11-04 (v10.1.4 is on 11-04). The item stays done; only the count was wrong.
- **The v11.0.1 cites.** The inbound reader and its asks twins cite "placed 11.0.1; tag v11.0.1" for ten rows that shipped in v11.0.2 (`driver/glass-11.0.1-scope.md:5`: "Read '11.0.1' below as '11.0.2'"; `git tag --contains` gives v11.0.2 first): O-212 `3235cd3a7`, O-214 `704fa0663`, O-219 `a671920c6`, O-223 and O-244 `659fed3fa`, O-227 `ac27d0868`, O-232 `9d0b77e12`, O-235 `97d86a66d`, and O-240 and O-241, reads in 11.0.2's scope. Each stays done; the cite is v11.0.2.
- **O-213.** inbound and asks count it done on "placed 11.1.0 and 11.0.1". Its half (2), the overlay cap, shipped with O-212 as `3235cd3a7` in v11.0.2. Its half (1), the Configurator shell's floor, was never built (INBOUND.md:211, O-236: "not built"); release/11.2.0's `configurator/styles.css:72` still reads `min-inline-size: min(20rem, 100%)`. Needs-run, in `surfaces-1121`.
- **O-211 and K12 (O-236).** The inbound reader routed both to W-I.8 by the wi8 LEDGER's L-62. W-I.8's own spec lists them under "Not in this wave" (W-I.8.md:249). K12 is W-B.18's (W-B.18.md:10, :231), which BM-5 carries: routed to `bm5-slider`. O-211 has no vehicle: dropped, to the booking seat.
- **O-182.** The asks reader carried its blur half with T-19. T-19 is W-R.1's paint half of O-221, the enter blur (INBOUND.md:196), not the dock's resting blur; INBOUND.md:157 and `design/dock/REGISTRY.md:4260` put the blur half in W-0.1. Dropped, a W-0.1 rider for the booking seat, with Z-13 (O-260) as its likely home.
- **#49d (bj).** The bj reader books #49d to W-G.4. BL LEDGER.md:122 books it to W-B.5 as RETIRE (V-A95). Only #49a is W-G.4's.

## Revisions

Round 1's two critics (evidence and coverage, `critique.md` beside this file, 15:05 and 15:07) found these. Each was read against its source before the change. "Taken" means the ledger now says what the source says; "changed" means the critic was right in substance and the fix differs from its proposal, with the reason.

### Round 1: what changed

- **The 14:28 snapshot was stale (E1; coverage 1, both CONFIRMED). Taken.** Sources: PAUSE-2026-12-03-zone.md:283-292 (commit 6d1ae2b84, 14:46:53), `PAUSE-2026-12-03-zone.runs.json`, and the journals and agent files of the four runs. Sheet-rows round 9 (`wf_52bc6987-897`) finished at 14:42 holding (critic 9, `blocking: []`), so it leaves the resume table, item `75` moves from live to needs-run in `rc5-release`, and section 5 lists MB-08 as ready after rc.4's tag. `git/wc/sheet-rows` and `git/wc/resume-pointer` are done (6d1ae2b84); section 7 and `rc4-release` no longer ask to commit them; master was 6d1ae2b84, 117 ahead, when the critics read it. Slider-press and dock-rail are described as their agent files show them: dead at 13:51 on the weekly limit, resumed at 14:46 (tasks `wll6qbknd`, `wq41bfnoi`); slider-press is at critic 1 and dock-rail at build 14. The capsule was at critic 3, build 3 having returned at 14:31:46. Dock-rail's `cure.patch` hash is now `ed6f8fa8` (14:55).
- **State moved again while this revision was written (15:21 to 15:23; PAUSE-2026-12-03-zone.md:294-302, commits 9b2efce5c and 7764fcd14).** The capsule run closed at 15:21 (round 3 holds after fixes, with B1 the static veil and B2 SITES' tracker step 3 blocking); at 15:22 the orchestrator ruled the veil into GM-12 and resumed dock-rail build 14 with it as B3 (task `wvquehs11`); capsule round 4 (`bl-1120-capsule-slot-r4.js`) is written and queued until GM-12 holds. So `GM-12/static-veil` is live in the dock-rail run, `M-26`, `M-26/static-veil` and the new `capsule/B2-tracker-step3` are needs-run in `capsule-r4`, `git/wc/capsule-slot` is done, master is 7764fcd14 (119 ahead), and the round-15 run this revision first added for the veil (`dock-rail-r15`) now runs only if critic 14 does not hold.
- **The weekly-limit stop and the liveness test (coverage 1, E1). Taken.** The last line of `agent-a845b5bd78cf2c273.jsonl` and `agent-ad37478b008b76223.jsonl` reads "You've hit your weekly limit · resets 5am (America/New_York)" (13:51:33, 13:51:25) and neither journal has a failed line. Section 4.3 now reads each seat's agent file (last write and last line) before calling a run live or launching into a seat, and states the limit as the first risk to the dates, with the 12-03 cut (PAUSE-2026-12-03-zone.md:31-33).
- **The static veil, GM-12's (E1). Taken; the run that carries it changed while this revision was written.** Capsule build 3's result (journal of `wf_975d0deb-ffc`) names it; dock-rail's round 14 records it as "not in this round's brief and is not cured or read here" (`design/dock-rail/LANDING.md:66`), and the r13 driver runs only rounds 13 and 14. This revision first added a round 15 for it; the 15:22 ruling (the "State moved again" entry above) put the veil into build 14 instead, so `GM-12/static-veil` is live there, `M-26/static-veil` goes to capsule round 4, and `dock-rail-r15` stays in the plan only for the case where critic 14 does not hold. `rc5-release` waits on GM-12 and capsule round 4.
- **D9 and Q-1 (E3). Taken.** RELEASE-TRAIN.md:818 and :1244 owe atlas "the phone steps are unread"; no resume pointer or release record names it sent. `D9` is now needs-run, carried by `rc4-release` with atlas's ATLAS-STOPGAPS letter, the next letter atlas gets (the critic proposed rc.5's letters; rc.4's comes first). `Q-1` is owner-decision: the 15-step gate (`audit/phone-scroll/ROOT.md:727`) joins section 6.6's iPhone read.
- **B16's and B17's briefs (E6). Taken.** `git log -S "bl-m1-api"` finds no commit; the one copy is `wf_8e1e5d2c-85f/agent-a33e0bfc127c9c8e0.jsonl`. New item `lane/B16-B17-briefs` in `records-1204` (step 1), and `b16-next-minor` waits on it.
- **T-17's riders (E7). Taken.** RELEASE-TRAIN.md:452 and :500. `M-12/held` moves from dropped to routed (`t17-marks-depth`; triage-1119/PLACED.md:15). `O:O-375` moves from `b12-demo` to T-17 (L1 and L3; L2 is row 126, done as c6a73a157). `O:O-388 (e)` and `O:O-382 (b)` are split out to T-17; (a) to (d) and (f) of O-388 stay in `surfaces-1121`, O-382 (a) and (c) in `b9-rings`. `t17-marks-depth`'s brief now lists T-17 in full, including LF-33, G9, G12 and the study's G2, G3, G4 and G14, which the round-0 brief also left out.
- **Halves of rows routed whole to B19 (E8). Taken, with one correction.** Twelve halves are split out as dropped riders under their waves in section 3.1 and named in `placement-1204`'s brief: O-55 R-1 and R-2 (W-0.8; LEDGER.md:889-890), O-56 G-2 (W-0.1), O-60's non-dock rows (W-G.3, W-F.7, W-F.6, W-G.4), O-63's ring reserve (W-I.7), O-65 P-2 (W-L.1), O-66 §1 (W-0.1), O-67's edges (W-I.1), O-81 (4) (W-0.4) and (5) (W-0.6), O-122 G-15 (W-0.1) and G-16 (W-E.11), and O-100 R-3 (W-0.1). Correction: O-56 G-4 is consumer-side (INBOUND-MAP.md:540, F-71, "maroon, never black"), so it is not a glass half.
- **O-107, O-94a, O-100 (E9). Taken, O-107 placed differently.** W-R.1's OQ-12 (W-R.1.md:194, ruled 11-11) and PLAN.md:416 send W-G.7's aurora derive subpath after W-G.1 into 13.0.0, so `O:O-107` is routed to the blob run, not dropped; `O:O-53` (R-1, the same ask) moves with it. `O:O-94a` is owner-decision ("PLACEMENT OWED (owner)", INBOUND.md:56), asked in 6.5. `O:O-100` is needs-run: R-2's one line (`overflow-anchor: none`; scroll.css:40-48 on release/11.2.0 has none) goes to `surfaces-1121` beside rows 82 and 83; R-1 is O-350's; R-3 rides W-0.1.
- **bm/study (E2). Taken.** BM-10.md:39 and BM/study/DESIGN.md:214, :878 run BM-10's sheet check on it. `bm-branch-study` and `git/branch/bm-study` are one item, routed to `v1200-lanes` (Z-3), kept off every deletion list.
- **G-C2-1 (E4). Changed.** The critic found no definition. Atlas's relay defines it (`sci-report/atlas/docs/tranches/U/design/o45-1201/GLASS-RELAY.md:56`): "No ask. Atlas no longer needs a host-asked collapse with a focus hand-off ... Glass keeps the row for other hosts or closes it". It is glass's call, not the owner's, so it is dropped (kept, with no row) and given to `placement-1204` to keep a row or close it.
- **Tracker sweep (3)(4) (E4). Taken.** D11 (RELEASE-TRAIN.md:1245) rebuilds `#search` on the redesign while the 17 names stay; the tracker uses the slot until then (FROM-TRACKER.md:54-63). Routed to `b19-dock-pass-10`, whose brief now carries (1) to (4).
- **O-295's citation (E5). Taken.** It stays done on `065ae4240` and `1a99c064c` (v11.0.2); section 10 corrects the `f9c58b03f` cite, which is only on atlas's u/* lines.
- **Counts (E10). Taken.** The rider and wave counts in `placement-1204`'s brief are now computed from the ledger (section 1.2 and 3 give the same numbers). Section 2.10 and section 3 now say how many dropped items `placement-1204` takes and which runs take the rest, so the two add up. `ask-full-auth`'s "eleven" tags is corrected in section 10 (fourteen since 11-01, thirteen after 11-04).
- **Wedding desk run `wf_04e6e4d4-d0b` (coverage 2). Taken.** Added to section 8 with `wf_581c47a6-2d2`'s current step; the desk's seats in section 4.3 are named by run.
- **Gaggle's studentsafety item 5 (coverage 3). Taken.** DarkModeToggle.vue:48 on b172fbfed still spreads `press.handlers` over `forwardedAttrs`; new item `studentsafety/5` in `b10-controls` (11.2.1, a fix with a unit witness). BM-1's sketch binds `forwardedAttrs` alone, but no record says 11.3.0 closes it, and a fix should not wait for a redesign.
- **Depth's precept text (coverage 4). Taken.** `design/depth/PRECEPTS-ADDENDUM.md` holds seven edits (the critic counted five; P7 and affordance-map's wiring line are the other two); restraint.md:144 at 2daa6ac still says "no parallax". New item `depth/precepts` in `t17-marks-depth`, with the submodule bump.
- **O-334 (f), the Switch drag (coverage 5). Changed.** BM-4.md:22 rules it ("not dragged (S2)") and the owner ratified BM wholesale, so it is not put to him again: new item `O:O-334 (f)`, routed to `bm4-bm7`, which records (f) closed by S2 in INBOUND and the audit's row 47.
- **Housekeeping (coverage 6). Changed.** Landed branches (bl/specular/proto, -proto-b, backup/release-11.1.0-fix2-attempt, worktree-wf_ca1b0f4b-227-71), the two closed worktrees and the 621 merged branches go to `records-1204` to remove with a log line (new item `housekeeping/git`); the trees the permission check refused (lanesB.md:94-96, the git reader's residue) are added to the owner's disk question in 6.6. bm/study and the proto branches of unlanded lanes stay.
- **Section 7 (coverage 7). Taken.** The dock-rail line names `r12/`, `tools/r12/`, `tools/r14/` and `tools/critic-r13/`; `critique.md` joins this audit's line; the census files are noted as already committed (5f23b282a).
- **Letters of shipped lanes (coverage 8, PLAUSIBLE). Taken after a check.** No resume pointer records the 11.1.2 lanes' letters (carousel, specular, repin-ink), atlas-minor's, m1-ports', m1-asks', or the atlas notes of atlas-rows, sp-integ and phone-scroll as sent; nine `letters/*` items go to `records-1204` (check the peers' replies, then send). Dock-hover's NOTE-wedding is on record as sent with 11.1.4 ("the wedding desk ... the docks note", PAUSE-2026-12-02-reboot.md:86), so `letters/dock-hover` is done.
- **The month's closed runs (coverage 9). Taken.** Section 9.2 lists every glass run the census shows open or failed that ended after 11-03, with the reader item that closes each.

### Round 1: what was not changed

- E8 put O-56 G-2 under W-I.1 as well as W-0.1 and W-H.2; INBOUND-MAP.md:537 maps G-2 to F-18 only, so it is listed under W-0.1, with W-H.2 named in its evidence.
- Coverage 6 offered either one owner question or removal by the records seat. Both are used, split by whether the permission check allows the removal; the memory rule on banked regenerable trees covers the seat's part.

Round 2's two critics (evidence at 15:45, coverage at 15:47, `critique.md` beside this file) read the 15:27 revision. Each finding was read against its source before the change: the slider-press journal and agent files, `design/slider-press/critique.md` and its round-2 ROOT and SITES, INBOUND.md rows 17, 19, 29, 55, 76, 91, 100, 157, 186, 188, 196, 211, 268, 309, 312, 313, 319 to 321, 327 to 329, 333, 334, 337 and 374, `O-104-TRIAGE.md`, BL LEDGER.md:116-176, `waves/W-I.8.md:240-250`, `waves/W-B.17.md:659-671`, `waves/W-B.18.md`, `design/dock/wi8/LEDGER.md:121` and `RULINGS-6.md:195`, atlas's PLAN-2026-11-18.md:713, `carousel/ROOT.md:858`, `~/.claude/guard/keep-ports`, and release/11.2.0 at b172fbfed (material.css:100, configurator/styles.css:72, DataTable.vue:213, useDataTableRowIdentity.ts:24, SheetContent.vue, MetricStack.vue, SelectItem.vue, LabeledSlider.vue, DialogContent.vue); git through `tag --contains`, `merge-base --is-ancestor` and `show`.

### Round 2: what changed

- **Slider-press moved at 15:31 (evidence R1, coverage R2-1). Taken.** Critic 1 (agent `a36f5533e9d6d8bd9`) returned "holds after fixes" with B1, the thumb's seam on sites that paint the thumb in the fill's colour, and B2, a right-button press that takes the hold and sticks in WebKit. Build 2 (agent `a287bfdde93f2e687`, from 15:31:26) takes both: its ROOT.md (15:48) gives the thumb the same step and gates useDockHold's onPress to the main button, and its SITES (15:42) adds fourier-analysis. Sections 0, 2.1, 4.1 (and `resume[0]`), 4.2 order 1, 5 (and `land[1]`) now say rc.4 waits on round 2, and the patch on disk is still round 1's `b83fefdf`. Three live items record B1, B2 and fourier's SITES section.
- **The thumb question (evidence R1; coverage R2-1 and its WRONG on 6.2). Taken.** It leaves section 6.2: B1's cure is the thumb step and build 2 builds it, so it is critic 2's to judge. If critic 2 does not take the step, section 4.4 has the orchestrator rule between the step and an accepted seam, with SITES saying which to value.js, keyframes.js and fourier-analysis. `lanesB:slider-press/thumb-ask` stays live in the slider-press run.
- **The critic's notes (coverage R2-1). Taken, one changed.** The 11.1.x cuts of 150 and 219: section 5's 11.1.x line, the 11.1.5 ruling (4.4), its brief and the close's brief now hold them out of any 11.1.5, since on 11.1.x they reopen the red still cell and slider-press has no cut there. The right press that moves a Slider's value, and the comment at liquid-fill.css:48-51, are new needs-run items in `b10-controls`. Changed: coverage proposed giving B10 the right press "with B2's root"; build 2 already carries B2's root (useDockHold), so B10 takes only the value move, which build 2 records as outside its row. Slider-press critic 1's four trees join the disk question in 6.6, and section 7's slider-press line names `critique.md`.
- **O-104 (evidence R2). Taken.** O-104-TRIAGE.md:15-41 gives W-G.5 rows 8 and 9 only. `O:O-104` stays routed to the blob run for those two. Rows 1 and 2 go to `b9-rings` with row 137, row 14 to `b5-dock` with row 195 (needs-run), and the other fourteen rows ride their waves as eleven dropped riders (W-0.1, W-H.1, W-K.4, W-L.2, W-E.4, W-K.3, W-0.8, W-F.6, W-K.7, W-D.1, W-L.1). Row 13 is listed under W-0.8 with a note that the redesign on W-I.8 may own it.
- **O-182 (evidence R3). Taken, placed as a rider.** INBOUND.md:157 and `design/dock/REGISTRY.md:4260` send its blur half to W-0.1, and T-19, which the asks reader named, is O-221's enter blur (INBOUND.md:196). `O:O-182` is now a dropped W-0.1 rider for the booking seat, whose brief names Z-13 (O-260) as its likely home. Routing it to Z-13 here was not taken: Z-13's row names O-260 only.
- **Halves routed whole that ride only an unplaced wave (evidence R4). Taken.** Seven INBOUND halves (O-112 (1), O-120 G-14, O-61 R-1 and R-3, O-94 R-3, C-2 (1), O-74a's easing rows) and seven BJ halves (#47a, #47b, #49a, #60b, #69, #67a with #67c and #67d, A14's W-A.4 half) are dropped riders under their waves in section 3.1, and the parent items carry a note. bj-pex4's and bj-a14's W-I.1 and W-G.4 halves are the same LEDGER rows as #47a and #49a, so they are named inside those riders, not twice. The bj reader's "#49d to W-G.4" is corrected in section 10 (LEDGER.md:122: W-B.5, RETIRE).
- **O-211 and K12 (evidence R5). Changed.** W-I.8.md:249 does exclude both. K12 is W-B.18's (W-B.18.md:10; R-9 and the G-FORM gate at :231), which BM-5 (F-3) carries into 11.4.0, so `O:O-236` stays routed, to `bm5-slider` instead of B19, and BM-5's brief now names K12. `O:O-211` has no vehicle: it is dropped and goes to the booking seat, which gives the switcher split a row or closes it on BM-9's removal of the switcher in 12.0.0 (row 177, Z-2) and tells daraksha.
- **O-213 (evidence R6). Taken.** Half (1) was never built (INBOUND.md:211; configurator/styles.css:72 on b172fbfed); `O:O-213` is needs-run in `surfaces-1121`, whose brief takes it with a witness at 313 px and a note to fourier. Half (2) shipped with O-212 as `3235cd3a7` in v11.0.2.
- **The v11.0.1 cites (evidence R7). Taken.** `git tag --contains` gives v11.0.2 for all seven commits, and `driver/glass-11.0.1-scope.md:5` says to read 11.0.1 as 11.0.2. The ten items stay done with the v11.0.2 cite noted on each and listed in section 10 (done items are not listed one by one in this ledger).
- **keep-ports (evidence R8). Taken.** `~/.claude/guard/keep-ports:10-11` read 4415 and 4416 at 15:52, and PID 75834 is not running. New item `housekeeping/keep-ports` in `records-1204`; the orchestrator drops the lines.
- **Section 9.2's cite (evidence R9). Taken.** `wf_a5bc0709-726` is closed by `resume:resume-d5-p15` (obsolete).
- **Halves booked to the old "11.2.0" or "11.3.0" (coverage R2-2, with R2-5 and the WRONG on O-348). Taken.** Twenty halves are split out of twelve INBOUND rows, each read on its INBOUND line and checked absent on b172fbfed: O-337's MetricStack across and O-337a's link mode; O-348 (6) with O-349 (1) and O-358 (6); O-350 (6); O-341 (7), (10) and (12); O-342 (7); O-354's LT-6, LT-7, LT-15 and reads; O-355 G-9; O-358 (2) with LF-6, (3), (5) and the harness page; O-377a's LF-1 and LF-5; O-293 (a). Each is dropped and goes to the booking seat, whose brief lists them and tells it to read `audit/inbound-critiques/` and `audit/last-ten/FINDINGS.md` against the list. `O:O-348` stays done for rows 1, 2, 4, 7, 8 and 207, with (6) split out. `rc4-release` tells atlas that the drag-to-close sheet and the carousel's mouse drag are not in 11.2.0; rc.5's letter names their release. Not taken: placing them in lanes here. Most are new API or a design change booked to a minor, and the booking seat chooses between B16, 11.3.0's lanes, the F rows and 12.0.0.
- **W-B.17's unnumbered rows (coverage R2-3). Taken.** Five items (new rows 3, 4, 7, 8 and 11, W-B.17.md:663-671) are dropped and go to the booking seat to be numbered beside W-B.17's unrowed pieces; `O:O-334` notes that (c) and (d) ride new rows 3 and 11.
- **O-338's second half (coverage R2-4). Taken.** Section 6.5 asks the page-sized plate question beside Q-26, with a default (`O:O-338/page-plate`, owner-decision); the ruled Card's read goes to the booking seat (`O:O-338/ruled-variant`, dropped).
- **The register word (coverage R2-6). Taken.** New item `records/register-word-1111-exits` in `records-1204`, and section 7 names the file.
- **Counts.** Section 1.2 and 3 are recomputed: 61 items written in round 2 (25 riders under their waves, 26 other dropped halves and rows, 6 needs-run, 3 live and 1 owner-decision), and the state changes above (`O:O-182` and `O:O-211` to dropped, `O:O-213` to needs-run, `O:O-236` to `bm5-slider`).
- **Section 10's first line.** It still described sheet-rows round 9 as running; it now says round 9 closed at 14:42 and which of the task's four live runs remain live.

### Round 2: what was not changed

- Evidence R3's alternative (route O-182 to Z-13 now): not taken, since no Z-13 record names O-182; the booking seat is pointed at Z-13.
- Evidence R5's "both dropped": K12 keeps its W-B.18 booking, which BM-5 carries, so it is routed, not dropped.
- Coverage R2-1's "take the thumb question out of 6.2 until critic 2 returns": it is taken out for good. If critic 2 rejects the step, the choice between the step and the seam is the orchestrator's (4.4), not a new owner question.
- Coverage R2-2's proposal that the named lanes' briefs take the halves: the halves are new API or design changes the 11.2.1 patch lanes cannot carry, so the booking seat books them.

