# Totality reader: BM

Reader seat `bm`, `claude-opus-5-5` (asserted from its own system identity), 2026-12-04 12:34 by this Mac's clock. Read-only. The ledger is `readers/bm.json`: 62 items, 19 done, 4 obsolete, 2 live, 10 routed, 3 owner-decision, 24 needs-run, 0 dropped.

## What I read

- In full: `BM.md`, `CHARTER.md`, `FORMATION.md`, `FINAL.md`, `PROGRESS.md`, every file under `waves/` (BM-0 to BM-15, BM-R1, BM-R2), `answers/` (atlas, Home Assistant, value.js, gaggle), `study/OPEN.md`, `study/choices/RULING-2026-11-23.md`, the messages to slides and dns-analysis, and the ask sections of the messages to fourier, daraksha, keyframes and value.js.
- `fold-part3b.md` (head, its four decisions and its law table) and the dispositions in `fold-part3.md` as `FORMATION.md` summarises them.
- The journals of the five BM runs, the run census, the git census, the precepts repo's `main`, `origin/main` and `bm/precepts-wip`, `git log master..bm/study`, glass's commits on `docs/tranches/BM`, and the release/11.2.0 commits that touch the files BM's waves change.
- BL context: `RELEASE-TRAIN.md` sections 1.4 to 1.6, 2.1, 4, 5 (B19 to B26), 6 and 8; `PAUSE-2026-12-03-zone.md` from 08:10; INBOUND O-439 to O-448; `glass-11.1.1-scope.md` rows MB-09, MB-21, MB-38, MB-44 and M-15; the capsule slot's `DESIGN.md` and `ROOT.md` (lines that name the goo, fission or BM); the rc.4 CHANGELOG at `0c8e590a6`.
- Memory: `project_bm_ratified.md`, `project_every_version_this_week.md`.

## What I did not read in full

- The four part-3 critiques (I took them through the two folds' dispositions), and the rest of `fold-part3.md`'s tables.
- `study/DESIGN.md` (103 KB; BM.md and the waves supersede it where they differ, by `FORMATION.md`), `study/UNION.md`, the union critiques and fold, `study/choices/CHOICES.md`, `PRIOR-STUDIES.md`, the board's two critiques and fold, `study/INBOUND.md`, `study/READINGS.md`.
- `study/pass-1/` to `study/pass-10/` (passes, critiques, folds, sketches, probes, `DESIGN.before-pass*.md`), `study/pages/`, `study/check-all/`, `study/local/`, `study/read/`, and the untracked rida corpus in `study/source/`.
- The full text of the notes to atlas, gaggle, Home Assistant, keyframes (site part), fourier, daraksha and value.js (the answers cover what came back).
- The drivers `bm-passes.js`, `bm-part-3.js` and `bm-part-3b.js`, and their args files.

## Where BM stands

The study (parts 1 and 2), the owner's ratification (O-426), the formation (part 3, challenged and folded twice) and BM-0 are done. BM-0 landed on precepts `main` at `2daa6ac` and glass records it (`1d5b5a3d0`). Six of nine site notes went out and four sets of answers are recorded. No BM wave past BM-0 has a lane, a driver or a run. The train's drivers B20 to B24 (`bl-dm-bm1-bm2.js`, `bm-13-field.js`, `bm-design-14-15.js`, `bm-3-steps.js`, `bl-1200-census.js`) and B19 (`dock-pass-10.js`) are not written. The seat plan gave BM-13 a seat from Dec 4 02:00; it never started.

Three conditions the waves waited on are now met: keyframes.js 6.6.0's sampler (published 2026-12-01, O-447), `@mkbabb/fourier` 0.2.0 (`689fa22b9`), and row 121's Blob reading with its cure (`ac59cf4db`). Several of BM's inputs have moved on release/11.2.0 since BM read `release/11.1.1`: the punch token (row 52a, `5239d467e`), the arrival clocks (`2f2050b53`), the rim's glide (`49cc730ea`), the canvas reveal (`c0583ccaf`), the slider's touch rows (`48226de2a`, `237e9fa69`, `1520836d4`) and the live slider-press row. Each wave re-reads its cites on its base before it builds.

The owner's week goal put BM's parts minor and 12.0.0 on npm by 2026-12-05. The train's L8 says they cannot publish final this week (11.3.0 about Dec 12 to 18, 11.4.0 about Dec 22 to Jan 5) and falls back to an rc under `next` as lanes close. None of those rcs has a lane yet.

## BM's runs in the census

| Run | What | How it ended |
|---|---|---|
| `wf_2265c21a-25a` | part 1, the reads and the union | complete 8/8; `d8363ad76` |
| `wf_19667fc1-a82` | part 2, ten passes and the final fold | done; the census's open `pass-8` is the start the 11-23 reboot cut, and its resumed result is in the journal; `010f537c4` |
| `wf_467e6231-c78` | the choice board | complete 6/6; `4f6a966c2` |
| `wf_8a9eb72e-bbf` | part 3, form, first challenge and fold | done; the open `bm3-form` and `bm3-fold` are starts cut by the 11-24 pause and the usage limits, re-run in the same run; `b53c7d355` |
| `wf_85b4c20d-1bd` | part 3's second challenge and fold | complete 3/3; `edbb1b1d1` |

BL runs that served BM: the carousel study `wf_a5dcad50-105` (complete), the Blob lane `wf_14573378-b01` (failed once at blob-critic-2, carried on) and `wf_771a3c7b-ac8` (clean), the slider lane `wf_2a0989ff-41c`, `wf_3f7223e8-1ff` (failed once at slider-critic-4, re-run) and `wf_bc68c82b-38b`, and the train plan `wf_8e1e5d2c-85f`. Live and touching BM: slider-press `wf_9a8fcf33-968` (BM-5 keeps its fill-ink press sign) and the capsule slot `wf_975d0deb-ffc` (meets BM-12, below).

## Open items, by state

**needs-run (24).**
- 11.3.0, the dock-redesign minor: BM-1 and BM-2 need B20, which stacks on B19's tenth dock pass and question 26.
- 11.4.0, BM's parts minor:
  - BM-3 steps 1 and 3 need B23 (base: master once 11.1.x and 11.2.0 merge; release/11.1.2 is 25 and release/11.2.0 98 commits ahead of master).
  - BM-3 step 2 and BM-4 are unblocked by keyframes 6.6.0, with no lane yet.
  - BM-5 (on 11.2.0's slider, with O-439's floating layer) and BM-6 (with MB-09's form and G7 settled first) have no lane.
  - BM-7 waits on 11.3.0's rim and re-reads `49cc730ea`.
  - BM-13 needs B21 and can start now.
  - BM-14, BM-15 and the spectrum line need B22's design loop, then the owner's word.
  - BM-R1 cuts the candidate.
- 12.0.0: BM-9 (B24's census can run now), BM-10, BM-11, BM-12 and BM-R2, then FINAL.md and the retro.
- Versions: 11.3.0, 11.4.0 and 12.0.0 have no branch.
- Two record items:
  - The true-up: PROGRESS.md stops at 11-24. BM.md still says BM-0 is unjudged and that the steps wait on keyframes, and it puts LF-57 and the coarse target in 11.1.2, where they ship in 11.2.0.
  - M-26 against BM-12: the capsule slot ships a seat that splits and merges in 11.2.0 with no goo. BM.md section 7, BM-12 and four notes still say no two docks couple before 12.0.0.

**routed (10).**
- BM-8 into BM-11 (12.0.0).
- The notes to slides and dns-analysis, booked to 11.2.0's notes. The slides note needs its corner-dock question amended for M-26 first.
- daraksha's occasion spec on each candidate, and G-4's site readings at each candidate.
- The sites' own steps (scoped view-transition rules, fourier's readings and its rim test, atlas's label).
- BL's rows riding 11.4.0 (F-10 to F-18, O-440, O-448) and 12.0.0 (Z-7 to Z-17).
- O-350's unbuilt half, booked to B11 in 11.2.1.
- MB-21, which the scope calls a cell of the dock-redesign minor "(BM's capsule window)" while BM-8 ships the window only in 12.0.0. The tenth pass settles it.
- Q-22's defaults shown with the candidates, with O-1 reported closed.

**owner-decision (3).**
- O-2, the toast's vanish: "today's form ships".
- The artifact published by mistake on 11-24: "Deleting it is the owner's call."
- value.js's list of taste questions: "Glass's defaults stand until he answers."

**live (2).** slider-press and the capsule slot, both BL's.

**dropped (0).** Every item has an owner, a booking or a stated next run.

## The wedding desk's incomplete runs (session 1f18eb99, the desk's, not glass work)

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
- `wf_581c47a6-2d2` design-1202, live now (12-04 12:14)
