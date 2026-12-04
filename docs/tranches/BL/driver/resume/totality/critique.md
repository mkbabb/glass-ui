
## Round 1, coverage

Coverage critic of the totality audit (run `wf_1a745893-1d8`), `claude-opus-5-5`, written 2026-12-04 15:05 EST by this Mac's clock. Read-only on every repository; this section is the only thing written. Read: `TOTALITY.md` and `TOTALITY.json` in full; the ten readers' notes and ledgers; `census-runs.json`, `census-git.txt`; the resume pointers; `git log --since=2026-11-04 --name-only` over BJ, BL and BM (25,814 paths) with `git status`; the journals of the live glass runs and of the wedding desk's newest runs (labels only).

**Verdict: does not hold.** Seven items are missed or stale, one is unchecked, one is a record list.

### Checked and whole (no need to repeat next round)

- **Reader items.** All 1,129 items the readers left not done or obsolete have a line in TOTALITY.md: 1,030 by their key, the other 99 by their title or merged key (M-4, M-5, MB-08, LF-2, 64 (c), the ports and slider 11.1.x cuts and the rest).
- **Waves.** Every BL wave file and every BM wave has a line, except W-0.13, W-A.3, W-B.6, W-E.12 and W-L.7, which blplan closes.
- **Runs.** The census lists 44 glass runs from 11-04 as open or failed. Each one is placed by a reader. None can be resumed beyond the five that TOTALITY names.
- **Branches.** Every branch with commits ahead of master since 11-04 is in `git.json`. Atlas's 18 u/* lines go through CLASSIFY, whose DM and PM halves are T-7 and F-3.
- **Owner asks.** Every owner ask in the resume pointers resolves to an asks or inbound item, except finding 5.
- **Sources no reader read**, checked here, with nothing missing:
  - `audit/ro-loop/`: O-360d is done, and O-391 is row 89.
  - `driver/glass-11.0.1-scope.md` and `glass-11.1.1-exits-scope.md`: both shipped.
  - `driver/private-vite-cache/`: templates.
  - BJ's `GATE-SEMANTIC-ROSTER-C20.json`: `15ee21803`, a gate change.
  - `BM/study/INBOUND.md`: the study's inputs, folded into BM.
  - `design/dock-safari/FROM-TRACKER.md` and `NOTE-tracker.md`: the (a) to (e) list.
  - `design/demo-site/FORM.md`, `PACKETS.md` and `ROUTES.md`: built through P17.
  - `design/intent-motion/PRECEPTS-ADDENDUM.md`: landed with BM-0 at precepts `2daa6ac` (P0a, "The plate and the glyph", "The ceiling").

### Findings

**1. TOTALITY misses the 13:51 stop, the 14:46 resumes and round 9's close. CONFIRMED.**

Sources: `driver/resume/PAUSE-2026-12-03-zone.md:283-292`, committed `6d1ae2b84` at 14:46, three minutes before TOTALITY was written. Also the journals of `wf_9a8fcf33-968`, `wf_6c03b5bb-14e`, `wf_975d0deb-ffc` and `wf_52bc6987-897`.

What happened:
- At 13:51 two seats ended on "You've hit your weekly limit", and neither workflow recorded it: dock-rail build 14 and slider-press build 1.
- At 14:46 both runs were resumed from their run ids, as tasks `wq41bfnoi` and `wll6qbknd`.
- Sheet-rows round 9 (`wf_52bc6987-897`) closed at 14:42, holding after fixes. MB-08 is `5d200f87` on `b172fbfed`, ready for rc.5 with ratchet 3,190,840. The orchestrator applied the critic's two SITES fixes.

What TOTALITY says, from its 14:28 read:
- §0 and §2.1 put slider-press "at build 1 since 11:57".
- §0, §2.2 and §4.1 row 2 hold round 9 live, with critic 9 running.
- §5 says MB-08's `cure.patch` waits on critic 9.
- §4.3 says the next free seat is "sheet-rows round 9 or this audit". Round 9's seat freed at 14:42.
- §7 asks to commit the PAUSE pointer and round 9's records. `6d1ae2b84` already committed them.

Since 14:46 the journals show:
- slider-press build 1 returned, and critic 1 started;
- capsule build 3 returned, and critic 3 started;
- dock-rail build 14 started again.

The weekly limit also cut every seat from 14:11 to 23:05 on 12-03 (PAUSE:33). The plan's thirty runs and its dates in §4.3 have no line for that risk.

Next:
- Refresh §0, §2.1, §2.2, §4.1, §4.3, §5 and §7 from PAUSE:283-292 and the journals.
- Put MB-08 among the patches ready to land.
- State the limit as a risk on §4.3's dates.

**2. §8 is missing one wedding desk run. CONFIRMED.**

Source: `~/.claude/projects/-Users-mkbabb-Programming-glass-ui/1f18eb99-70d2-48f0-8fd8-bb62a194b49f/subagents/workflows/wf_04e6e4d4-d0b/journal.jsonl`.

`wf_04e6e4d4-d0b` (build-1232, then check-1232-1) was launched at 12:40, after the census. It is open: check-1232-1 started at 14:20, and its agent was still writing at 14:54. It is the desk's run, not glass work. §4.3 counts a desk seat for "the tracker run for the owner's meetings" without an id, so this may be that run. The list in §8 still stops at 29.

Next: add it to §8, in one line, as the desk's.

**3. No reader read gaggle's studentsafety note, and one defect in it has no booking. CONFIRMED.**

Source: `driver/consumer-studentsafety-2026-11-10.md`, item 5 at `:29`.

The defect: DarkModeToggle binds `v-bind="{ ...forwardedAttrs, ...press.handlers }"`. A wrapper's eight handlers are overwritten by the press handlers: `onPointerdown`, `onPointerup`, `onPointercancel`, `onPointerleave`, `onPointerenter`, `onKeydown`, `onKeyup` and `onBlur`. reka's `TooltipTrigger as-child` is one such wrapper. Where it stands:
- release/11.2.0 at `b172fbfed`, `src/components/dark-mode-toggle/DarkModeToggle.vue:48`;
- the handler list is `useLiquidPress.ts:113-121`.

No INBOUND row, train row, reader item or TOTALITY line names it. BM-1's sketch (`BM/study/pass-10/toggle/sketch/DarkModeToggle.next.vue:22`) binds `forwardedAttrs` alone, so 11.3.0 may close it, but no record says so.

The note's other six items are covered: O-220, M-26, W-I.8's C2-1, Home Assistant's fold on scroll, 11.1.0's capsule, and O-349 (5).

Next: give it a row in `b10-controls` (merge the handlers, with a unit witness that a consumer's handler still runs), or book it to BM-1 by name.

**4. TOTALITY misses depth's owed precept text. CONFIRMED.**

Source: `design/depth/PRECEPTS-ADDENDUM.md` (44 lines: "to land on the commit that ships W-B.19"). No reader read it.

It holds five edits:
- in `restraint.md`, the Motion line drops "no parallax" and gains the depth rule;
- a Shading line: a frosted plate carries no text over a picture;
- a ceiling row: one moving layer per depth scene;
- in `motion-canon.md`, a P0a row for "a layer at depth";
- a P6 sentence.

Precepts at `2daa6ac` still read "No fade-up on every element, no parallax, no `transition-all`." (`restraint.md:144`) and have no depth row. TOTALITY's `t17-marks-depth` paragraph (§4.2, item 17) names W-B.19 and its six defaults, but not this commit. It does name D7's P5 commit for `close-1120`.

Next: add the precepts commit and the submodule bump to `t17-marks-depth`.

**5. The Switch drag, O-334 (f), has no line. CONFIRMED.**

Sources:
- `audit/animation/OWNER-READ.md:53` (question 3);
- `audit/animation/AUDIT.md:223` (row 47, "unplaced: owner question 3");
- `audit/INBOUND.md:309` (O-334 (f));
- `driver/resume/AFTER-REBOOT-2026-11-13.md:29` ("Switch drag" among the owner's open questions).

The O-334 item in `inbound.json` covers (a), (b) to (d), (e) as row 196, (g) as row 215 and (h) as row 216. It does not cover (f). BM-4 rules on it at `BM/waves/BM-4.md:22`: "The Switch's thumb is the mark of a two-seat group, not dragged (S2)". The owner ratified that through O-426. But no record ties (f) to it, and a touch slide on a Switch still does nothing.

Next, either:
- the placement seat closes (f) against BM-4's S2 and records that a touch slide stays inert; or
- §6.4 puts question 3 to the owner.

**6. §6.6 leaves out housekeeping that the git and lanesB readers named. CONFIRMED.**

From `readers/git.json`:
- branches "can be deleted": `bl/specular/proto`, `bl/specular/proto-b`, `backup/release-11.1.0-fix2-attempt`, `worktree-wf_ca1b0f4b-227-71`;
- worktrees "can be removed": `~/Programming/.glass-port-atlas` and `.claude/worktrees/bl/demo`;
- 621 merged branches that "can be pruned";
- the June to November residue under `glass-ui/.claude/worktrees/`.

From `readers/lanesB.md:94-96`:
- `.claude/worktrees/bl/marks/` (measure-a, -b, -ctl);
- `.claude/worktrees/bl/D4/` (about 608 MB);
- repin-ink's twelve trees (295 MB);
- the trees of the specular, ports, repin-leave and slider critics.

§6.6 asks only about `worktree-agent-ad45af8a27c9ce531`, the ten stashes and the trees under `design/*/trees/`.

Next, either:
- one housekeeping question that lists all of these; or
- the records seat removes what needs no word (the merged branches, the closed lanes' worktrees), with a log line.

**7. §7's dock-rail line lists less than `git status` shows. CONFIRMED.**

Source: `git status --short -- docs/tranches/BL/design/dock-rail` at 15:05.

These untracked paths are not in §7's dock-rail line:
- `tools/r12/` (11:21)
- `tools/r14/` (14:54)
- `tools/critic-r13/` (12:45)
- `r12/` (14:50, the archive build 14 made of round 12)

§2.2 names the three tools folders. §7, which is the commit list, does not.

Next: list them in §7.

**8. No reader checked whether the shipped lanes' letters went out. PLAUSIBLE.**

Sources:
- `design/{carousel,specular,repin-ink,atlas-minor,m1-ports,m1-asks}/SITES.md`
- `design/atlas-rows-1112/NOTE-atlas.md` and `design/dock-hover/NOTE-wedding.md`
- `audit/sp-integ/NOTE-atlas.md` ("Ready to send.") and `audit/phone-scroll/NOTE-atlas.md`

lanesB marked its five lanes' letters needs-run, because no record names a sending. lanesA made no such check for its lanes.

TOTALITY has letter items for: the slider, surfaces, sheet-rows, phone-register, ports, overflow, the Blob, dock-rail and the capsule.

It has none for:
- carousel, specular and repin-ink (11.1.2);
- atlas-minor's SITES (the rc.1 to rc.3 rows);
- m1-ports' and m1-asks' SITES;
- dock-hover's note (11.1.4);
- the atlas notes of atlas-rows and sp-integ.

The only sending on record is value.js moving its sites "from repin-leave's and dock-frames' SITES sections" (`PAUSE-2026-12-02-reboot.md:93`).

Next: the records seat checks each against the peer sessions' replies, then sends what never went with `release-1121`'s notes.

**9. TOTALITY lists none of this month's closed runs. CONFIRMED (a record gap; no work is lost).**

Source: `census-runs.json`.

TOTALITY names the five live runs, and §9 lists forty runs from before the month. It names none of the 38 glass runs from 11-04 that the census lists as open or failed and that the readers closed. Each sits in a reader ledger, so nothing is lost. But §4.1's "No stopped run is resumable" cannot be checked from TOTALITY alone.

Next: list them in §9 with the item that closes each.
- `wf_3b938d9f-fea` (resume-d2-p12c)
- `wf_5f719773-263` (resume-d5-p13c)
- `wf_5bac0619-dea` (resume-1100-merge)
- `wf_950d1f8c-c26` (resume-1100-close)
- `wf_49c0e84b-fee` (resume-d5-p13c)
- `wf_7cf1bea7-c51` (resume-d2-p12c)
- `wf_95e28f2c-9d9` (resume-1015b)
- `wf_48638697-9e1` (resume-1101)
- `wf_63ce26ea-333` (resume-marks)
- `wf_b18d3dd0-1c2` (resume-1016)
- `wf_4ede5549-281` (resume-dock2-first)
- `wf_fc090cc6-e88` (resume-1102)
- `wf_4cf2d226-a00` (resume-1110)
- `wf_d5802202-fbe` (resume-rule6-a)
- `wf_7e1cfb7d-98e` (resume-rule6-b)
- `wf_40272b90-033` (resume-demo-p14)
- `wf_4d85fe1b-393` (resume-pass7)
- `wf_80e47cf4-929` (resume-hassio-r13-triage)
- `wf_dac9f195-7ba` (resume-p17-close)
- `wf_e0aa83eb-d6e` (resume-pass8)
- `wf_7b4b4753-433` (resume-1111-exits)
- `wf_19667fc1-a82` (resume-bm-part2)
- `wf_8a9eb72e-bbf` (resume-bm-part3)
- `wf_4830979b-e00` (resume-round3-pair)
- `wf_3890521a-6d7` (resume-sci-lanes)
- `wf_84061cb1-b1c` (resume-1111-exits)
- `wf_5ca005c1-e07` (resume-dock-safari)
- `wf_552a71db-ae8` (resume-repin-leave-r5)
- `wf_9d5b5df7-c33` (resume-m1-ports)
- `wf_e10ef50b-51e` (resume-dock-hover)
- `wf_60816c68-a4e` (resume-dock-rail-r1)
- `wf_be1eb365-562` (resume-phone-register)
- `wf_f0e60be0-65d` (resume-dock-hover-r3)
- `wf_f8a38f68-9d6` (resume-ports-r2)
- `wf_14573378-b01` (resume-blob)
- `wf_3f7223e8-1ff` (resume-slider-r4)
- `wf_2d654806-0e5` (resume-dock-rail-r7)
- `wf_e4d71bd5-6e8` (resume-surfaces)

## Round 1, evidence

Evidence critic of the totality audit (run `wf_1a745893-1d8`), `claude-opus-5-5`, written 2026-12-04 15:07 EST by this Mac's clock. Read-only on every repository; this section is the only thing written. Read: `TOTALITY.md` and `TOTALITY.json` in full; the ten readers' ledgers and notes; `census-runs.json`, `census-git.txt`; `driver/resume/PAUSE-2026-12-03-zone.md` and `.runs.json`; the journals and agent files of the five resume entries; `RELEASE-TRAIN.md` sections 1.2 to 1.7, 5 and 8; INBOUND, INBOUND-MAP, BL LEDGER, the wave specs named by the routed items; git through `log`, `show`, `tag --contains`, `merge-base --is-ancestor`, `for-each-ref`, `rev-list`, `ls-tree`, `grep` and `status`.

**Verdict: does not hold.** Four of the five resume entries carry a wrong state (E1). Six obsolete items cannot be confirmed (E2 to E4). Four routing findings are wrong or point at text that is not in the tree (E6 to E9), one of them a dropped item that a release row still books. One done item cites a commit no tag holds (E5), and the ledger's own counts disagree (E10). Coverage's finding 1 overlaps E1; E1 adds the evidence it does not give.

### What was checked and holds

- **Obsolete (all 84 reader items).** 78 hold on their sources, among them: the BJ refract latch (`BK/execution/2026-09-17-status-census/CENSUS.md:25`, `f025f3db`, `82bdc93e` on master); the July refinement runs (`BJ/addenda/2026-07-24-refinement/VALIDATION.md:29-37`, SUPERSEDED-CLEAN); ASK-15 to ASK-33 (`BJ/ASK.md`); the two specular prototypes (`697e7b750` first in v11.1.2); the 11.1.0 fix-2 backup (`617d62f73`, `b6393d385`, `78db57edf`, `dd734080e`, `95c3c22f2`, `46234f513`, `3b7ca18c1` all in v11.1.0); `worktree-agent-ad45af8a27c9ce531` (`--glass-engage` has no hit in `src` on master or release/11.2.0); the ten stashes (`c181f0a78`, `9724960f3`, `BG/FINAL.md`, `BK/FINAL.md`); value.js's pinned tree (detached at `2e559f7a3`, six modified colour files); the surfaces lock files (16 files, all zero bytes); W-0.7, W-0.11, W-A.3 (`4db0b22dd`), W-B.6, W-L.7, OW-4 (FORMATION-PROGRESS.md:866, :912, :922, :951-953); D2 pass 14 and D5 pass 15 (`design/dock/LANDING.md:5`, `design/engagement/LANDING.md:5`); every resume-reader superseded run (census: `wf_83b55598-945` 4/4, `wf_aed8f473-833` 7/7, `wf_7cf1bea7-c51`, `wf_49c0e84b-fee`); press-idle (PAUSE-2026-12-02-reboot.md:60); the power hold (STOP-2026-11-19-battery.md:29); B26 (RELEASE-TRAIN.md:1216); the stand-in (`atlas-minor/LANDING.md:11`, `0f76cef5b` on both release lines); M-22 (`553a43b7b` on release/11.2.0); M-24, T-16, D1-B, D8, lane/B8.
- **Branches.** Of 577 `worktree-*` branches only two have commits outside master (`ahead-behind:master`), the two the git reader names. bl/dock/wi8 is 216 ahead with 110 commits in `src`, and holds `254b3f501`.
- **Done (well over forty, every reader and tranche).** A script read every done item whose evidence says "`<sha>` in `vX`" or "`<sha>` on release/X" and checked it with `git tag --contains` and `merge-base --is-ancestor`: 161 such claims hold (train 65, lanesB 47, lanesA 23, inbound 17, resume 4, asks 2, git 2, blplan 1). One fails (E5). By hand, beyond the script:
  - BJ: bj-pclose-battery (`17a11bc5` is v8.0.0, `BK/FINAL.md:37`); bj-f24 (`1ffa4d95`); bj-f41 (no `npm install` under master's `demo/`); bj-reduction-w1 (`f04f05d80`, `a77ae9fe2` on master); bj-gates-w3 (`0a0f95cc`); bj-design-now (`9025efe2`); bj-a11y-w2 (`e369be7b0`, `72105fc4` on master, `237e9fa69` on release/11.2.0); bj-f13 (`1be917656`); bj-branch-engage-bank (`BK/execution/2026-08-05-row27-engage-ladder/RECORD.md`).
  - BM: BM-0 (the `docs/precepts` gitlink is `2daa6ac` on master and release/11.2.0; `1d5b5a3d0` in v11.1.1 onward); bm-gl15-forward (`237e9fa69`); bm-lf57 (`48226de2a` on release/11.2.0, in no v11.1.x tag); bm-fourier-020 (`689fa22b9` on master); bm-row52a (`5239d467e`); bm-iphone-readings (`BM/study/choices/RULING-2026-11-23.md`).
  - BL train and lanes: M-13 (`300a377b1` in v11.2.0-rc.3); row 48 (`bb885e958` on release/11.2.0, not on release/11.1.2); rows 220 and 221 (`cec95c8e5`, `697e7b750` in v11.1.2); row 222 (`5239d467e`); Q-2 (`980ecba68` in v11.1.2); run `wf_1fdf93a4-e78` (journal: critic-7 "holds after fixes"); ma/M-14 (`0aa2253f3` in rc.1); am/M-2 (`101d6f95a` in rc.1); car/atlas-port (`c51ee18a6` = origin's u/sp-integ-glass-carousel and -o29); material/D3 (`material/REGISTRY.md:3662`, "P13-6 · No pass 14").
  - BL inbound and asks: O-133 (`589d95056` in v10.1.5); O-162 and O-176 (v10.1.5 CHANGELOG, its lines 88 and 102); O-392 (`b0748ff69`, `ca17dd857` in v11.1.1); G-SCROLL-1 (`--field-text-floor: 1rem` in `tokens/light-dark.css` on v10.1.5 and release/11.2.0); G-HS-2 (`c454c056f`, untagged); ask-O-199 (v11.1.0 CHANGELOG, the capsule lines); ask-safari-dock-hotfix (`0e661add3`, `330a187a5` in v11.1.3); ask-14px-floor (`11c92fbc3` on release/11.2.0).
  - BL plan, resume and git: BL-CUR-44 (`5269259a0` in v11.1.2 to v11.1.4); BL-OW-3 (`~/Library/WebDriver/com.apple.Safari.plist` reads AllowRemoteAutomation true, modified 11-04 11:16); BL-anim-audit (`audit/animation/AUDIT.md`); resume-1015b (`f9634a005` in v10.1.5); resume-1101 (`e42bc2705` in v11.0.1); resume-dock-rail-r7 (`49cc730ea` on release/11.2.0); resume-dock-hover (`da59e2d5d`, `7d760cd54` in v11.1.4); resume-repin-leave-r5 (`c55b2add5` in v11.1.4); git/branch/release-10.1.6 (`eac224950` = v10.1.6, npm `release-10` 10.1.6 at census-git.txt:1399).
- **Section 9.** The 40 older runs all start and end before 11-04 in the census, and none is named by a reader.
- **Section 8.** The 29 desk runs match the census's 29 incomplete 1f18eb99 runs one for one (coverage's finding 2 adds a 30th, launched after the census).
- **Section 5 hashes.** Every patch's sha256 prefix matches the file on disk, except dock-rail's, which build 14 rewrote to `ed6f8fa8` at 14:55, after the ledger.

### Findings

**E1. Four of the five resume entries carry a wrong state. CONFIRMED.**

Each run id is in a journal under `~/.claude/projects/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/subagents/workflows/<run>/`, and each script exists: `bl-1120-slider-press.js` (`361a22881`), `bl-1120-sheet-rows-r9.js` (`fac22777a`), `bl-1120-dock-rail-r13.js` (`8bb211f9d`), `bl-1120-capsule-slot.js` (`693f99f01`) and `totality-audit-2026-12-04.js` (`5f23b282a`; byte-equal to the session copy that `PAUSE-2026-12-03-zone.runs.json` names). Order 5 holds. The other four states do not:

- **Order 2, `wf_52bc6987-897`, is finished, not live.** Its journal's last line is critic-9's result, verdict "holds after fixes", `blocking: []`; the agent file stopped at 14:45:46. `PAUSE-2026-12-03-zone.runs.json` reads "done 2026-12-04 14:42", committed in `6d1ae2b84` at 14:46:53. So:
  - the entry leaves §4.1 and TOTALITY.json `resume`;
  - item `75` (MB-08) is no longer live: `cure.patch` `5d200f87` holds and waits only on `rc5-release` (§5's "waits on critic 9" is wrong);
  - `git/wc/sheet-rows` and `git/wc/resume-pointer` are committed (`git status` now shows neither), so §7's two lines for them and `rc4-release`'s "commit ... the PAUSE pointer" are void;
  - master is `6d1ae2b84`, 117 ahead of origin, not `fac22777a` and 116 (§0, `records-1204`).
- **Orders 1 and 3 were stopped when the ledger read them.** The slider-press build-1 seat (`agent-a845b5bd78cf2c273.jsonl`, last write 13:51:33) and the dock-rail build-14 seat (`agent-ad37478b008b76223.jsonl`, 13:51:25) both end on "You've hit your weekly limit · resets 5am (America/New_York)". Neither journal has a failed line. So at 14:28 §4.1's "No stopped run is resumable" and "the five runs below are live" were false for both; the orchestrator resumed them at 14:46 (runs.json `resumed` fields, tasks `wll6qbknd` and `wq41bfnoi`). Since then: slider-press build 1 returned at 14:48 (`cure.patch` `b83fefdf` unchanged, head re-read at 14:46) and critic 1 runs from 14:48:26; dock-rail build 14 runs from 14:46:25.
  - The ledger's test for live (a started line with no result) cannot see a dead seat. The plan needs a seat-liveness read (the agent file's last write) before it calls a run live or launches into a freed seat.
- **Order 4's capsule build 3 had returned.** `capsule-build-3` ran 13:14:55 to 14:31:46; critic 3 runs from 14:31:46. §2.2 and §4.1 say "build 3 running". Its result names a fault that is GM-12's, which the ledger does not carry anywhere: in `backdrop-mode="static"` under Reduce Motion, GM-12's fade copies keep `background-color` and `backdrop-filter` but not the static veil (a `background-image`), so every copy paints the open veil (0.10) from the first frame where the folded one was 0.06; by day the plate steps 7.9 to 9.0 levels of an 11 to 13-level travel in one frame, on GM-12 alone. M-26 "takes the same addition when re-cut". No record shows build 14 was given it.
  - Next: add it to GM-12's live paragraph, to §5's waits for dock-rail and M-26, and to `rc5-release`; check that dock-rail's round 14 or 15 reads it.

**E2. `bm/study` is not obsolete. CONFIRMED.**

`bm-branch-study` (bm) and `git/branch/bm-study` (git) are obsolete in the ledger. `BM/waves/BM-10.md:39` runs BM-10's sheet check "with the sheet inside reka's Dialog on `bm/study`, its focus trap and its scroll lock"; `BM/study/DESIGN.md:214` and `:878` say the same. BM-10 is Z-3 (12.0.0, `v1200-lanes`, needs-run). The git reader's own note calls it "kept as BM-10's proof base".

Next: route it to `v1200-lanes` (Z-3) and keep it off any deletion list.

**E3. Q-1 and D9 leave an owed letter and an unread device gate. CONFIRMED.**

Both are obsolete because 11.1.2 shipped before the iPhone read. D9's own terms (RELEASE-TRAIN.md:818, :1214) are: after the hold, "the tag goes on the engine witnesses and atlas is told the phone steps are unread". No record names that message (LIVE-2026-11-29.md, PAUSE-2026-12-01, -02 and -03 have no such line). The gate itself (`audit/phone-scroll/ROOT.md:727`, the last round's form; RELEASE-TRAIN.md:399 and :833: 15 steps, of which 1 and 5 are a swipe on a Select's options that picks nothing and a swipe from a field in the drawer that does not open it) is still unread on a device, and §6.6's iPhone list names only the dock and S7.

Next: a needs-run letter to atlas (with `rc5-release`'s letters) and the phone-scroll steps added to §6.6's iPhone read.

**E4. Two more obsolete items cannot be confirmed. UNCONFIRMED, so wrong by the brief.**

- `G-C2-1` (inbound): the only source, `audit/INBOUND.md:483`, says "no host asks it now; kept for others". Kept is not retired, and no definition of G-C2-1 is in BL's records or `~/Programming/atlas/docs`. Next: owner-decision or routed, with atlas asked what it is.
- `tracker sweep (3)(4)` (inbound): obsolete as "Z-15 deletes useDockSearch and #search". Z-15 is 12.0.0, Q-20's default keeps the 17 names until then, and RELEASE-TRAIN.md:1215 (D11, L4's cost) says keeping them means "rebuilding `#search` on the redesign". The tracker uses the slot behind its own wrapper (`design/dock-hover/FROM-TRACKER.md:54-63`): a 56 to 92 px height step in one frame on arming and closing, an empty run row, and the dock left open after `disarmSearch()`. Those faults live through 11.2 to 11.4 and are inputs to the 11.3.0 rebuild. Next: routed to `b19-dock-pass-10`, beside `tracker sweep (1)(2)`.

**E5. One done item cites a commit that is in no release. CONFIRMED.**

`pager-dots/O-295` (lanesB) says "cured by atlas's `f9c58b03f` and `065ae4240` (O-261), both in v11.0.2". `git tag --contains f9c58b03f` is empty; it sits only on atlas's u/* lines (u/b7-glass, u/ow-integ-glass, u/sp-integ-glass and kin), and `git log --cherry-mark v11.0.2...f9c58b03f` marks it `+`. The item still holds: `065ae4240` and the O-295 test `1a99c064c` are both first in v11.0.2. `f9c58b03f`'s other halves ("the start-anchored rail morph, the run's wheel on its own axis") belong under `git/u-lines/owed`.

Next: correct the citation.

**E6. B16's and B17's briefs are not in the tree. CONFIRMED.**

`lane/B16`, `lane/B17` and the `b16-next-minor` run cite RELEASE-TRAIN.md:1014, which says only that "their round-1 briefs stand". The line is already in the train's first commit (`be50970f2`), and no committed file holds the briefs. The one copy is the release-train run's transcript, `wf_8e1e5d2c-85f/agent-a33e0bfc127c9c8e0.jsonl`: "**B16. `bl-m1-api.js`** ... Folder: `design/m1-api/` ... Builds rows M-17 to M-23 ... Stacks: over surfaces (Dialog, Sheet), menus (Tooltip), dock-rows (the reserve attribute) and B14", and B17 `bl-m1-avatar-stack.js` (LF-55, design loop first).

Next: copy both briefs into RELEASE-TRAIN.md (with the base "master after 11.2.0 merges") before `b16-next-minor` is written; until then the run has no brief on disk.

**E7. T-17's riders are dropped or misplaced, and M-12's held height is not dropped. CONFIRMED.**

RELEASE-TRAIN.md:452 and :500 book into 11.3.0 at T-17: "O-375 L1 and L3; O-388 (e); O-382 (b) with W-B.19; ... atlas's G8". The ledger does this instead:
- `M-12/held` (atlas's G8, `design/m1-ports/LANDING.md:18`) is dropped in §3.2 because "no release names it". T-17 names it, and `audit/triage-1119/PLACED.md:15` places G8 with W-B.17's follow, held behind a layout-cost reading. It is routed, to T-17.
- O-375 sits with `b12-demo` and O-388 with `surfaces-1121`, both 11.2.1 patch lanes. L1 (Constellation's `pause()` and `resume()` and live props) and (e) (a published composable for a scroller's 0 to 1 progress) are new API (INBOUND.md:362, :378), which the patch rule keeps out of 11.2.1. They are T-17's.
- O-382 (b) (the three Card elevations on a dark stage, INBOUND.md:370) rides W-B.19; the ledger files the whole of O-382 under `b9-rings` with (a)'s title.
- `t17-marks-depth`'s brief (§4.2 item 17) names none of G8, O-375 L1 and L3, O-388 (e) or O-382 (b).

Next: move these four into `t17-marks-depth`'s brief and route `M-12/held` there. O-388 (a) to (d) and O-382 (a) stay in the 11.2.1 lanes; O-375 L2 goes with the blob rows, as INBOUND.md:362 books it.

**E8. Multi-part rows routed whole to B19 have halves whose only booking is a dropped wave. CONFIRMED.**

The inbound reader's own evidence splits them; the ledger counts each routed to `b19-dock-pass-10` and lists none of the other halves as a rider in §3.1:
- O-55 R-1 and R-2 (scroll compact, the rim seat) are W-0.8's (LEDGER.md:889-890);
- O-56 G-2 and G-4 go to W-I.1, W-0.1 and W-H.2;
- O-60's non-dock KFA rows go to W-G.3, W-F.7, W-E.12, W-F.6 and W-G.4;
- O-63 to W-I.7; O-65 P-2 to W-L.1; O-66 §1 to W-0.1; O-67 to W-I.1;
- O-81 (4) and (5) to W-0.4 and W-0.6; O-122 G-15 and G-16 to W-0.1 and W-E.11.

W-I.8.md:241-243 says "Not in this wave: the rest of W-0.8's unit and W-I.1". By §1.2's own rule these halves are dropped. Only `placement-1204`'s catch-all `LEDGER-rows` line could reach them, and it names none.

Next: list each half as a rider under its wave in §3.1.

**E9. Three 12.0.0 routings do not hold on their sources. CONFIRMED.**

- O-107 is routed to 12.0.0 (W-G.7). Its INBOUND row (INBOUND.md:80) places it in W-D.1, a dropped wave; W-G.7.md does not name it; PLAN.md:416 says the aurora derive subpath follows W-G.1 (13.0.0).
- O-94a is routed to W-J.1. INBOUND.md:56 says "PLACEMENT OWED (owner) unchanged": owner-decision.
- O-100 is routed whole to W-R.1, which does not name it. Its R-2 (`overflow-anchor: none` on `.card-scroll-host`) was a band-0 one-line defect; it is not on release/11.2.0 (`src/components/card/scroll.css:40-48`). R-2 is dropped by §1.2's rule, a one-line fix for any 11.2.1 lane.

**E10. Counts disagree inside the ledger. CONFIRMED.**

`placement-1204`'s brief (§4.2 item 14) says "the 104 rider rows"; §1.2, §3's heading and §3.1's rider list say 108. §2.10 says the booking seat takes 217 items, "the 212 dropped ones"; §3 gives 91 waves, 108 riders and 15 items of §3.2 to `placement-1204`, which is 214. `ask-full-auth` (asks) says "eleven glass tags since 11-04" and cites census-git.txt:1381-1394, which lists fourteen (thirteen after 11-04).

Next: correct the numbers.

## Round 2, coverage

Coverage critic of the revised ledger (run `wf_1a745893-1d8`), `claude-opus-5-5`, written 2026-12-04 15:47 EST by this Mac's clock. Read-only on every repository; this section is the only thing written. Read: `TOTALITY.md` (revised 15:27) and `TOTALITY.json` in full; round 1's two critiques; the ten readers' notes and ledgers; `census-runs.json` and `census-git.txt`; every resume pointer, with `PAUSE-2026-12-03-zone.md` in full to its 15:23 entry; `git log --since=2026-11-04 --name-only` over BJ, BL and BM (25,636 paths, 53 BL design and audit folders) and `git status`; INBOUND rows O-240 to O-448 for their bookings; the journals and agent files of the live glass runs and the desk's newest runs at 15:41; release/11.2.0 (`b172fbfed`) for each item below.

**Verdict: does not hold.** The state moved after the revision (R2-1). Twelve INBOUND rows carry halves booked to the old "11.2.0" or "11.3.0" that no train row, brief or ledger line names (R2-2); atlas expects two of those halves in this week's 11.2.0. W-B.17's list of new rows was never numbered, so five of them have no row (R2-3). One owner question from 11-13 is not asked (R2-4).

### Checked and whole

- **Runs.** All 44 glass runs the census shows open or failed since 11-04 are in TOTALITY (§4.1, §9.2). All 91 complete glass runs since 11-04 are named in a ledger. No other session under the glass-ui project has a run after 11-02, and no other project folder holds a glass workflow run since 11-04. The desk has no run after `wf_04e6e4d4-d0b`.
- **Branches.** Every branch with commits since 11-04 ahead of master is in `git.json`. `origin/infra/deploy-asset-miss` (11-17) is merged (0 ahead of master).
- **Resume pointers.** The owner's words in the 13 pointers (grepped, each match read against the ledger) resolve to a ledger item or an order already carried out. AFTER-REBOOT-2026-11-13.md:29's open questions: the press shrink (BM's ratified choice), the theme flip (BM-1), reduced fades (O-350), the Switch drag (round 1's finding 5), the Slider's dark thumb in light (`design/slider/OWNER-READ.md` questions 1 and 2, shipped on their defaults, then BM-5's thumbless default), the Metric voice (T-17), the dock's four (Q-12 to Q-20), the CI proof clones (§6.6's residue). The page-sized Card is R2-4.
- **Sources no reader read, checked here with nothing missing:**
  - `audit/atlas-speed/PLACED.md` (the inbound reader: "its table did not parse"): its 11.1.2 half is row 87; its dock-branch half (useDockBody's `sync("mount")` posted to a rAF) is wi8 LEDGER L-60, which T-1 carries.
  - `review/fable-2026-11-10/design-D2.md` and `design-D5.md`: notes to the withdrawn D2 pass 14 and D5 pass 15; their items reached `design/dock/LANDING.md` (OQ-1's strip B) and `design/engagement/LANDING.md`.

### Findings

**R2-1. Slider-press critic 1 returned at 15:31, four minutes after the revision: holds after fixes, two items blocking; build 2 runs. CONFIRMED.**

Sources: the journal of `wf_9a8fcf33-968` (critic-1's result line); `agent-a36f5533e9d6d8bd9.jsonl` (last write 15:31:26); `agent-a287bfdde93f2e687.jsonl` (slider-press-build-2, last write 15:40:09); `design/slider-press/critique.md`, round 1.

The two blocking items:
- B1: on sites whose thumb paints the fill's colour (value.js `foundation.css:495-507`, keyframes.js `style.css:253-255`, fourier-analysis once it updates), every hold shows a disc at the value: a painted seam of 26.9 in light and 30.1 in dark, in both engines. The critic's 14-line candidate (`readings/critic-r1/alt-thumb.diff`) gives the thumb the same press step, or the orchestrator rules the seam acceptable.
- B2: a right-button press takes the hold (`useDockHold.ts:138-151`), and in Playwright WebKit the press sign stays set after the release. The root fix is one line in useDockHold's onPress.

What TOTALITY now gets wrong or leaves out:
- §0, §2.1, §4.1 row 1, §4.2 order 1 and §5 say rc.4 waits on critic 1 and that `cure.patch` is `b83fefdf`. rc.4 waits on round 2, and build 2 rewrites the patch.
- §6.2 asks the owner whether the thumb takes the press step, default "fill only". B1's cure is that step. If build 2 takes it, the question and its default change; if the orchestrator rules the seam acceptable, SITES must say so to value.js and keyframes.
- The critic's notes, absent from TOTALITY:
  - SITES leaves out fourier-analysis (`FourierTimeline.vue:292-293`, `AnimationControls.vue:674-675`, `SliderControl.vue:272`).
  - The slider lane's 11.1.x cuts of 150 and 219 would reopen the red still cell on 11.1.x, where this row has no cut. §5's 11.1.x order and the 11.1.5 ruling must hold them together or leave both out.
  - A right press moves a Slider's value in both engines. It predates this row (reka takes any button) and has no booking.
  - The rest tint clock moved from 200 to 283 ms (Chromium) and 216 to 301 ms (WebKit), so the comment at `liquid-fill.css:48-51` is out of date.
  - The critic's four trees were refused deletion (`DELETED.tsv`), one more entry for §6.6.

Next: refresh those sections from the journal; add the four notes to `rc4-release` (SITES), the 11.1.5 line, `b10-controls` (the right press, with B2's root) and §6.6; §7's slider-press line gains `critique.md` (15:30).

**R2-2. Halves of twelve INBOUND rows booked to the old "11.2.0" or "11.3.0" have no train row, no brief and no ledger line. CONFIRMED.**

The inbound reader's flag: a row booked "11.2.0" before 11-24 means the dock-redesign minor, and "T-17 and F-15 carry most of these". T-17 names Home Assistant's LF-14, LF-21, LF-29 and LF-33, atlas's G8, G9 and G12, the study's G2, G3, G4 and G14, O-375 L1 and L3, O-388 (e), O-382 (b) and W-B.16, and nothing else. Each row below, except O-348 (done in the inbound ledger), is filed whole under an 11.2.1 lane in TOTALITY, and that lane's brief names none of these halves. Each was checked on release/11.2.0 at `b172fbfed`.

- **O-337 and O-337a: MetricStack's across arrangement, and a link mode for SegmentedTabs** (anchors with `aria-current="page"` for route navigation). Sources: `audit/INBOUND.md:312`, `:319`; `audit/inbound-critiques/speedtest-p3-asks/ASK-GU-METRIC-STACK-ACROSS.md`, `ASK-GU-SEGMENTED-NAV-LINKS.md`. On the head, `MetricStack.vue` takes `density` only, and the tabs README offers `semantics="toggle"` or `"tabs"`. Filed under `b5-dock` and `surfaces-1121`.
- **O-348 (6), with O-349 (1)'s swipe and O-358 (6): a bottom Sheet without detents follows a downward drag and closes, with a grip.** Sources: `INBOUND.md:327`, `:328`, `:337`; `audit/inbound-critiques/atlas-phone-audit-2026-11-15.md:96-107`. On the head a sheet drags only with `detents` (`SheetContent.vue:53-58`). The inbound ledger marks O-348 done on row 207 alone. Atlas's plan expects it from 11.2.0: `sci-report/atlas/docs/tranches/U/design/PLAN-2026-11-18.md:713` (R-191, "drag-to-close sheets with a grip").
- **O-350 (6): a mouse-drag path on Carousel.** Sources: `INBOUND.md:329`; `atlas-last-ten-glass-faults-2026-11-15.md:37-41`. The carousel lane says the opposite: "the desktop mouse drag, which is not part of O-421 and no site has asked for" (`design/carousel/ROOT.md:858`). F-13 to F-18 do not name it. Atlas's R-191 (same line) expects "carousel mouse drag" from 11.2.0.
- **O-341 (7), (10) and (12): a leading-icon slot on SelectItem; glass's EasingPicker replaced by keyframes' newer picker (the owner's group 10, "one shared easing picker"); one dock halo token.** Source: `INBOUND.md:320`. `SelectItem.vue` has the default and `description` slots only. The picker is named only inside `L6/R02`'s evidence, as the vehicle R-02 and R-03 wait on. Filed under `surfaces-1121`.
- **O-342 (7): a label slot on LabeledSlider.** Source: `INBOUND.md:321`. `LabeledSlider.vue` forwards the `error` slot only. Filed under `b5-dock`.
- **O-354: LT-6, LT-7, LT-15 and three reads.** Sources: `INBOUND.md:333`; `audit/last-ten/FINDINGS.md:18-34` (no reader read past its index).
  - LT-6: an overlay mounts, then animates on the next frame (Menu's first frame 225 ms at 4x). INBOUND's O-361 L3 ties LT-6 to row 182's script springs only.
  - LT-7: a route paints first, and a canvas fades in after it (aurora 1,126 ms at 4x).
  - LT-15: an open non-modal Menu or Select over a page scroll takes one behaviour, held or closed.
  - Reads: LT-11 and LT-13 in WebKit, LT-22 on a quiet machine.
  - TOTALITY files all of O-354 under `b5-dock`, whose brief names LT-1 alone.
- **O-355 G-9: an option that collapses identical toasts.** Source: `INBOUND.md:334`. Not on the head's Toaster. Filed under `b9-rings`.
- **O-358 (2), (3) and (5), with O-377a's LF-6.** Sources: `INBOUND.md:337`, `:374`.
  - (2) and LF-6: modal surfaces in the top layer.
  - (3): a `to` prop on DialogContent and SheetContent. `DialogContentProps` has none, and the portal mounts with `force-mount` only.
  - (5): a documented class or attribute that carries the dark arm into a shadow root.
  - The release gates' shadow-root harness page.
  - W-E.4's portal host would carry (3), but its riders are O-106 and O-154 only. Filed under `surfaces-1121`.
- **O-377a: LF-1 and LF-5.** LF-1 (one base size a host sets in px) moved to 12.0.0 by `design/dock/wi8/RULINGS-6.md:195`; no Z row and no `v1200-lanes` line names it. LF-5 (a slide-to-confirm control, the old "11.3.0", so 11.4.0) is not in F-15's list. Source: `INBOUND.md:374`.
- **O-293 (a): Aurora creates its WebGL context in setup (about 30 ms at mount), booked to the old "11.2.0" with "the canvas arrives tweened".** Source: `INBOUND.md:268`. Row 92 carries (b) and (c) only. Filed under `b5-dock`.

Next: `placement-1204` takes each half as a rider with its source, or the named lane's brief takes it. Atlas is told, with rc.4's letter, that the drag-to-close sheet and the carousel's mouse drag are not in 11.2.0, and where they go.

**R2-3. W-B.17's eleven "new rows for INBOUND" were never numbered, and five have no row anywhere. CONFIRMED.**

Source: `waves/W-B.17.md:659-670` ("New rows for INBOUND, for the orchestrator to number"). No INBOUND row, train row or TOTALITY line exists for these five:
- (3)'s DataTable half: rows make room by a tween on add, remove and sort (`DataTable.vue:438-470`; O-334 (c); animation `AUDIT.md` row 40);
- (4) a popover or tooltip flips sides in one frame (`PopoverContent.vue:61`, `TooltipContent.vue:40`);
- (7) the Surface's rim class lands in one frame (waits on W-R.1's rim ruling);
- (8) the configurator's section reveal animates `grid-template-rows` (W-R.1 §2.7's height engine);
- (11) a size tween that keeps its speed through a turn (O-334 (d); animation `AUDIT.md` row 50).

O-334 (c) and (d) cite "W-B.17's new-row numbers" (`INBOUND.md:309`), so they rest on rows that do not exist. `O:O-278 (unrowed W-B.17 pieces)` names the glyph's verbs, the authorized fades, the no-snap check and the held size pieces, not these. The other six are carried: 1 (BM-1), 2 (O-351), 3's Toaster half (row 81), 5 (row 82), 6 (row 157), 9 (recorded as kept), 10 (O-286).

Next: name the five in `placement-1204`'s brief beside W-B.17's unrowed pieces, with O-334 (c) and (d) riding them.

**R2-4. O-338's second half, the page-sized plate static by default, is an owner question nobody asks. CONFIRMED.**

Sources:
- `INBOUND.md:313`: "Then a ruling for W-B.17's restraint ceiling: a page-sized plate is static by default and live glass is for small surfaces over moving ground (ties to O-260 ...). The ruled variant: 11.2.0, a read first of whether it is a variant or a consumer's own frame around `surface`."
- `driver/resume/AFTER-REBOOT-2026-11-13.md:29` lists "page-sized Card static by default" among the owner's open questions.

No ruling is in BM's choices, W-B.17, W-R.1 or the train. §6 does not ask it. `surfaces-1121`'s brief names row 84 alone, and Card has no ruled variant on the head.

Next: §6.5 asks it beside Q-26 (the blur register), with a default. The ruled variant's read goes to `placement-1204`.

**R2-5. Two sources no reader read are where R2-2's halves sat. CONFIRMED (the source half of R2-2).**

- `audit/inbound-critiques/` (26 files: speedtest's sixteen pass-3 asks and two pass-6 asks, atlas's five letters, color's, fourier's and value.js's popup marks). The inbound reader took them "beyond their indexes" as not read, and worked from INBOUND rows.
- `audit/last-ten/FINDINGS.md`, likewise.

Next: the booking seat reads both against R2-2's list.

**R2-6. One register word the 11-16 sweep owed is still in a driver. CONFIRMED (records).**

Sources: the result of `wf_de5f1b76-599` (the register sweep, complete), `owed_after_runs`; `driver/glass-11.1.1-exits.js:24`, which `register-lint.pattern` still matches. Both lines owed in `dock-pass-7.js` are done. 11.1.1 shipped on 11-28, so nothing holds the edit.

Next: `records-1204` makes the one-word edit and logs it.

## Round 2, evidence

Evidence critic of the totality audit (run `wf_1a745893-1d8`), `claude-opus-5-5`, written 2026-12-04 15:45 EST by this Mac's clock, against TOTALITY.md and TOTALITY.json as revised at 15:27. Read-only on every repository; this section is the only thing written. Read: `TOTALITY.md` and `TOTALITY.json` in full; the ten readers' ledgers (every obsolete and routed item, and a sample of done items from each); `critique.md` round 1; the journals and agent files of the three resume entries, the capsule, sheet-rows round 9 and the desk's two newest runs; `PAUSE-2026-12-03-zone.md` and `.runs.json`; RELEASE-TRAIN.md (the rows and briefs the plan cites); INBOUND.md, `O-104-TRIAGE.md`, BL LEDGER.md, W-I.8.md, W-R.1.md, PLAN.md, the Fable review folder; git through `log`, `show`, `grep`, `merge-base --is-ancestor`, `tag --contains`, `rev-list`, `for-each-ref`, `ls-tree` and `status`.

**Verdict: does not hold.** One live run moved after the ledger was read (R1, which coverage's R2-1 also gives). Routed rows carry work their vehicle does not plan: O-104, O-182, O-211 and O-236, six more INBOUND rows and nine BJ items (R2 to R5). One done item never shipped (R6), and ten done items cite a tag one release early (R7). One reader action is dropped and one citation is wrong (R8, R9).

### Checked and holds

- **Resume entries (all three).**
  - Each run ID has a journal under `f7246310-…/subagents/workflows/`.
  - Each script is committed: `bl-1120-slider-press.js` (`361a22881`), `bl-1120-dock-rail-r13.js` (`8bb211f9d`), `totality-audit-2026-12-04.js` (`5f23b282a`).
  - No later run has done their work. Dock-rail build 14 (agent `ac1aba9076c4b6885`, started 15:22) carries B3; its prompt names the static plate's `background-image` veil, and the agent file last wrote at 15:40:52. The audit is live. Slider-press is live, but at a later step than the ledger says (R1).
- **Queued and written drivers.**
  - `bl-1120-capsule-slot-r4.js` is in `9b2efce5c` and queued in `PAUSE-2026-12-03-zone.runs.json` ("launches when GM-12 holds").
  - `bl-1112-dock.js` is `fc76e0c4d`; `bl-sci-minor-r7.js` is `0ed726805`.
  - The brief lines 915, 944, 952, 958, 964, 970, 976, 984, 1008, 1014, 1018, 1024, 1032, 1038, 1044, 1052 and 1059 open the briefs the plan names.
  - The capsule closed at 15:21: critic 3 "holds after fixes", with two blocking items, as the ledger says. Sheet-rows round 9 closed at 14:42.
- **Obsolete (all 84 reader items).** The 78 that stay obsolete hold. The six that changed state (bm/study, Q-1, D9, tracker sweep (3)(4), G-C2-1) are placed as the revision says. Read this round, beyond round 1:
  - BJ/PLAN.md:201, and BJ/ASK.md:157, :207, :218, :232, :336, :349.
  - master's MIGRATION.md: CompletionSeal 7 lines, TagsInput 4, `./search` 9.
  - BM/study/DESIGN.md:26 and :41 (refraction refused), and RULING-2026-11-23.md:15.
  - INBOUND.md:247 (O-272) and PAUSE-2026-12-01.md:11 (no HandMark port).
  - LIVE-2026-11-29.md:38 and :77 (no 11.1.2-rc.1), STOP-2026-11-19-battery.md:29 and PAUSE-2026-12-03-zone.md:33 (D8).
  - B8's brief, RELEASE-TRAIN.md:944-950.
  - Branches: 656 local besides master. 35 have commits outside master, and all 35 are itemized; the other 621 have none.
- **Routed (all 427 reader items, mapped to where TOTALITY puts each).**
  - The train rows read as booked: RELEASE-TRAIN.md:252-254, :280-286, :312-320, :440-452, :484-502, :525-542, :554-570, :839 and :1216-1219.
  - O-107 and O-53 go to 13.0.0 on W-R.1.md:194 (OQ-12) and PLAN.md:416.
  - G-C2-1's definition is in atlas's `U/design/o45-1201/GLASS-RELAY.md:56`.
  - `lanesA:dr/o29-GM-6` is dock-rail `SITES.md:82` with `o29/GM-6.patch` on disk.
  - O-297a's rows each have a home elsewhere:
    - C-03 to C-05 are W-I.8's; C-12 and C-13 are W-B.17's.
    - C-09 and C-22 are F-10's; C-20 is row 189 and C-21 row 190.
    - C-28 and R-01 to R-03 are L6's; C-19 is O-350's.
    - C-14 is recorded as not a defect, and the 10.1.7 backport of C-08 and C-30 is moot since color is on 11.1.0 (O-373).
  - The Fable owner questions and the owed precept edits span 11.3.0, 12.0.0 and 13.0.0 (`review/fable-2026-11-10/OWNER-QUESTIONS.md:5-59`, `owed-outside-BL.md` §1 to §4), but Z-7 (OQ-1 to OQ-14) and the blob run's own specs hold the non-dock halves, so nothing is lost by routing them to B19.
- **Done (well over forty, every reader and tranche).**
  - A script read every done item whose evidence says "`<sha>` in `vX`" or "`<sha>` on `<branch>`": 149 claims, 148 hold. The one that fails is O-295's `f9c58b03f`, already corrected in section 10.
  - By hand, none of them named in round 1:
    - asks: O-163 (`src/fonts/ibm-plex-sans/` in v11.1.0); O-369-demo (`f0a2d0273`, `ea78d4015`, `d4b038207` on master).
    - bj: material-w7 (`4442b4510`; master `src/styles/glass.css:123-124` holds both imports); reduction-w6 (`bda718ac1`, no Pulse under master's src); f21 (`19ea4ce1a`); ask-24 (`0a0f95cc`); annotations-c7-g1 (`c9207a00`); material-w4 (`621b8547`).
    - blplan: W-0.13 (`f54c1bb7a`); W-0.10-popover (7 `reference` lines in release/11.2.0's PopoverContent.vue); dock-cluster (0 DockCluster hits in master's src); demo-passes (`b4d29361a`, `0a42c54f7`, `4c8d0d428`); DOCKET-O-88 (FORMATION-PROGRESS.md:730).
    - bm: row52a (`5239d467e` in b172fbfed, CHANGELOG at `0c8e590a6` lines 121-128); run-part2 (`010f537c4`); ruling-o426 (`604dd9ff4`); blob lane (`b83901d7e`, BM-15.md:17); slider lane (`48226de2a`, `237e9fa69`, `1520836d4`, `57a912a60`, `bab9d9678` in b172fbfed).
    - git: atlas-fixes-on-11.1.0 (`8cf140658`, `9d02f4ae9`, `2891db7b0`, `bb885e958`, `a91a0fcfa`, `c61bad04b`; `0b90e33a1` is on release/11.2.0 after rc.3, which the item's last sentence says); worktree/bl-demo (`8eefeb6dc` on master); glass-port-atlas (`c51ee18a6` = u/sp-integ-glass-carousel = origin = -o29).
    - inbound: O-422 (`697e7b750` in v11.1.2, `45843612b`); O-434 (`cec95c8e5` in v11.1.2); O-273 (`--slider-thumb-bg` at v11.0.2 slider/styles.css:253).
    - lanesA: SCI lanes (`653ba082c`); dock-hover rounds 1 and 2 (`2662dc1a6`); blob rows (`ac59cf4db`, `c0583ccaf`, `6fc76cd5b`, `c6a73a157`, `f9115f69a` on release/11.2.0); mp/M-25 (`e25bcad7d` in rc.3); dr/o29-GM-5 (`52f0aa03` on disk).
    - lanesB: surfaces/85 (`0db4bdf0d`); surfaces/218b (`a92e84692`) and ports/53 (`d853acd8d`), each on release/11.2.0 and not in rc.3; slider-1112 run (critique.md:650, "holds after fixes").
    - resume: phone-register (`84753bce2`, `082427e92`, `c454c056f`, `a40a378e9`, `11c92fbc3`).
    - train: 86 (`a3a53575b`, not on release/11.1.2); 146 (`8c2edbd54`, likewise); 46 (`9d02f4ae9` in v11.1.2); 64/a (`f75b7585f`, not in rc.3); lane/B7 (`908a3d985`).
    - The revision's own: letters/dock-hover (PAUSE-2026-12-02-reboot.md:86, "the wedding desk (glass-ui-54) the docks note"); `depth/precepts` (PRECEPTS-ADDENDUM.md holds seven edits).
- **Numbers the plan cites.**
  - master 7764fcd14, 119 ahead; release/11.2.0 b172fbfed, level with origin; no tag after rc.3.
  - release/11.1.2 is 25 commits past master. wi8 is eeda4cc64, 216 past, 110 of them in src.
  - 27 `--focus-ring-shadow` mentions in 17 files on release/11.2.0; 41 docs on master name the private folder.
  - keyframes.js 6.6.1: origin/master's package.json and PAUSE-2026-12-03-zone.md:281.
  - §1.2's table sums by row and column. §2.10's 229 is 224 plus 5; §3's 260 is 224 plus 36.
- **Patches.** All thirteen hashes in section 5 match the files at 15:36.
- **Sections 8 and 9.2.**
  - The desk's two newest runs match their journals.
  - The desk's `wf_d3be6f00-f91` is complete (publish, live-check), so section 8 rightly leaves it out.
  - Every closing item in 9.2 exists in `resume.json` with the stated state.

### Findings

**R1. Slider-press moved after the 15:27 read: critic 1 did not hold clean, and build 2 runs. CONFIRMED (the same state as coverage's R2-1).**

Source: the journal of `wf_9a8fcf33-968`: the result of agent `a36f5533e9d6d8bd9` (15:31: "holds after fixes", B1 the thumb's seam on sites whose thumb paints the fill's colour, B2 a right-button press that takes the hold), and `started slider-press-build-2`, agent `a287bfdde93f2e687` (meta 15:31:26).

Coverage's R2-1 lists the stale sections and the critic's notes. Two more places in TOTALITY.json carry the old state:
- `resume[0].why` says "critic 1 runs from 14:48:26".
- `land[1]` says the slider-press patch `b83fefdf` waits on critic 1. rc.4 now waits on build 2 and critic 2, and build 2 rewrites the patch.

`lanesB:slider-press/thumb-ask` (§6.2, default "fill only") is now critic 1's B1. Build 2 or an orchestrator ruling decides it, so it is not a default that ships if the owner says nothing.

Next: refresh both JSON fields with the MD; take the thumb question out of §6.2 until critic 2 returns.

**R2. O-104 is routed whole to the 13.0.0 blob run, but only two of its rows are the blob run's. CONFIRMED.**

Source: `audit/O-104-TRIAGE.md:15-35` and `:41`: 19 rows to cure and 2 declined.

Only rows 8 and 9 are W-G.5's. The other 17 ride unplaced waves:
- rows 1, 2 and 6: W-K.4;
- rows 3, 4 and 21: W-0.1 (21's dark arm is W-H.2);
- row 5: W-H.1;
- row 7: W-L.2;
- rows 10 and 15: W-E.4;
- row 11: W-K.3;
- rows 13 and 14: W-0.8;
- row 16: W-F.6;
- row 18: W-K.7;
- row 19: W-D.1;
- row 20: W-L.1.

The inbound reader's own target says "mostly unplaced". By §1.2's rule they are dropped. The blob run (§2.9, "no launch this month") would never read the slider and dock rings, the segmented indicator, CardHeader's scroller or the `./accordion` subpath.

Next: split O-104 into riders under those waves in §3.1. Some rows already have a home: rows 1 and 2 via O-225 (row 137 in `b9-rings`, Z-10), row 14 as row 195 (`b5-dock`), and row 13 may be W-I.8's. Keep only rows 8 and 9 in the blob run.

**R3. O-182 is routed to B19, but its open half is W-0.1's. CONFIRMED.**

Sources:
- INBOUND.md:157: "The blur half goes to W-0.1 (O-87, less blur) | placed: 10.1.5; W-0.1".
- `design/dock/REGISTRY.md:4260`: "O-182 (the halo; its blur to W-0.1)".
- The inbound reader's target: "BL W-0.1 (unplaced)".

No W-I.8 record names O-182.

Next: a rider of W-0.1 in §3.1. Or, since O-87's lower blur is now the low-blur register, route it to Z-13 with O-260.

**R4. More halves of rows routed whole ride only an unplaced wave. CONFIRMED.**

This is round 1's E8 pattern. The revision split twelve INBOUND halves and stopped there. The others:

INBOUND rows:
- **O-112 (1)**, the shader compile split: W-G.6 (INBOUND.md:91, "(1) in W-G.6 (W-MOUNT-PATH)"). Routed whole to 13.0.0.
- **O-120 G-14**, a column `key` read as a literal with a `value` accessor (breaking): W-L.1 (INBOUND.md:100). It is still a dotted path on release/11.2.0 (`DataTable.vue:213`, `useDataTableRowIdentity.ts:24`). G-11 is done (`rowHeader`, `9f7fdfdaa`, first in v11.2.0-rc.1). Routed whole to 12.0.0.
- **O-61 R-1** (`contain: paint` clips a seated control's halo; F-21, W-E.2; `material.css:100` still sets it) **and R-3** (DarkModeToggle's menu-row form, W-L.1). Routed whole to `bm5-slider`.
- **O-94 R-3**, one field surface for the Select trigger: D3, W-0.1 §2. R-1 is W-R.1's K1 (`W-R.1.md:132`; INBOUND.md:184) and R-2 is W-J.1's. Routed whole to 12.0.0.
- **C-2 (1)**, the live dock's near-clear veil when sampling is unavailable: F-23 and F-24, W-H.1 (the inbound reader's evidence). Routed whole to B19.
- **O-74a's easing-family rows**, E-3's preset strip and EasingCurve's marker API, with O-89, O-94 and O-97: W-L.1 (INBOUND.md:29). Routed whole to B19.

BJ rows, the same pattern:
- **bj-gf-dock**: #47a to W-I.1 (LEDGER.md:116), #47b to W-C.4.
- **bj-gf-aurora, bj-f08 and bj-a13**: #49a to W-G.4 (LEDGER.md:119).
- **bj-perf-w2**: #60b to W-G.3 (LEDGER.md:158), #69 to W-H.4 (LEDGER.md:176).
- **bj-pex3**: #67a, #67c and #67d to W-I.6 (LEDGER.md:172-175).
- **bj-pex4 and bj-a14**: W-I.1, W-G.4 and W-A.4.

Section 3.1 lists none of these as riders: W-I.6, W-F.6, W-H.1, W-G.6 and W-C.4 have no riders, and W-G.4 lists only bj-ask-20 and bj-ask-28. Also, the bj reader's "#49d to W-G.4" is wrong: LEDGER.md:122 books #49d to W-B.5 (V-A95, RETIRE).

Next: list each half as a rider under its wave in §3.1 and in `placement-1204`'s brief, and correct the rider count.

**R5. O-211 and O-236 are routed to B19, which W-I.8 itself excludes. CONFIRMED.**

Sources:
- W-I.8.md:247, under "Not in this wave": "The two reverts that left 11.1.0 (O-211's switcher import and K12) ride 11.2.0 as their own commits."
- INBOUND.md:211 (O-236): "→ 11.2.0 (K12 and O-211 with W-I.8's dock and control work)".

No RELEASE-TRAIN row names O-211 or K12, and B19's brief does not name them. By §1.2's rule ("a release whose scope no longer lists it") both are dropped, not routed. The same is true of O-236's third item, O-213's shell floor (R6).

Next, either:
- give K12 (keep reka's form input) and O-211's switcher split a T row, or B10's list; or
- record that BM-9 deletes the switcher in 12.0.0 (row 177, Z-2) and close O-211's split on that.

**R6. O-213 is counted done, but its half (1) never shipped. CONFIRMED.**

Sources:
- INBOUND.md:211 (O-236): "O-213's Configurator shell floor (`min-inline-size: min(20rem, 100%)` ignores the shell's margins): not built".
- release/11.2.0 `src/components/configurator/styles.css:54-72` still reads `.configurator-shell { … min-inline-size: min(20rem, 100%); }`. `git log -S` finds only `c6094181f` (BK) for that line.

The inbound item O-213 and the asks item ask-O-213 cite only "placed 11.1.0 and 11.0.1; tags v11.0.1, v11.1.0". Half (2), folded into O-212, holds: `3235cd3a7` "with O-213's overlay cap", in v11.0.2.

Next: O-213 (1) is needs-run, in `b10-controls` or `surfaces-1121`, and fourier is told when it lands.

**R7. Ten done rows cite v11.0.1 but shipped in v11.0.2. CONFIRMED (citations; the done state holds).**

Source: 34 inbound items, and their 15 asks twins, rest only on "placed X; tag vX". This round read all 34 against their tags.

The 10.1.5 and 11.1.0 rows hold. Each is named in its tag's release records:
- `docs/release-10.1.5/critic-10/`, `close/close.md` and `close/reclose.md`;
- `docs/release-11.1.0/close/chain.log` and the lane reruns.

Most also have a source commit naming them (`870411576`, `956b1889a`, `5b21f490b`, `8613021c5`). O-252 is 11.0.1's forward merge of 10.1.5, and O-269 is `8124e3e53` in v11.0.2.

The v11.0.1 rows did not ship in 11.0.1. `driver/glass-11.0.1-scope.md:5` says: "11.0.2 is everything else this file lists below (O-212 and O-214 by cherry-pick, O-219, O-223 with O-244, O-227, O-232, O-235, O-240, O-241's second witness, the O-245 read) … Read '11.0.1' below as '11.0.2'". `git log v11.0.1..v11.0.2 -- src` holds:
- O-212: `3235cd3a7`, "with O-213's overlay cap";
- O-214: `704fa0663`;
- O-219: `a671920c6`;
- O-223 and O-244: `659fed3fa`;
- O-227: `ac27d0868`;
- O-232: `9d0b77e12`;
- O-235: `97d86a66d`.

O-240 and O-241 were reads in 11.0.2's scope.

Next: the readers' cites for these ten (and their asks twins) read v11.0.2.

**R8. bm-study-server's reader action is dropped. CONFIRMED.**

The obsolete state holds: the PID in `BM/study/local/logs/serve.pid` is not running. The bm reader's next action is "orchestrator may drop the two keep-ports lines", and TOTALITY has no line for it. `~/.claude/guard/keep-ports:10-11` still read 4415 and 4416, which keeps the reaper off any server on those ports.

Next: add the two lines to `records-1204`'s housekeeping step.

**R9. Section 9.2 cites the wrong closing item for one run. CONFIRMED (a citation; nothing is lost).**

`wf_a5bc0709-726` (D5 pass 15) is "closed by `resume:resume-d5-p14`", whose `run_id` is `wf_49c0e84b-fee`. Its own item is `resume-d5-p15` (resume.json, obsolete).

Next: cite `resume-d5-p15`.
