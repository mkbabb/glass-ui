# Totality reader: BL's own plan

Reader seat `blplan`, `claude-opus-5-5` (asserted from its own system identity), written 2026-12-04 14:08 EST by this Mac's clock. Read-only. The ledger is `readers/blplan.json`: 156 items, 26 done, 9 obsolete, 14 routed, 5 needs-run, 10 owner-decision, 92 dropped, 0 live.

## The finding

BL was formed as 110 wave specs over 85 mechanism families, to ship as 10.2.0 (band 0) and 11.0.0 (bands A to L). 10.2.0 was never cut, and 11.0.0 shipped on 2026-11-09 as the u/b7 merge without the band waves. Since then the release train has carried the design-pass waves (W-I.8, W-R.1, W-B.16 to W-B.19, W-G.7, W-J.1, W-J.2, the blob run) and many single INBOUND rows "ahead of" their waves. It has not carried the waves themselves.

- 94 of INDEX's 106 rows read "unplaced" in the release column: 82 with nothing else, 12 with parts shipped ahead. Five are obsolete, one has landed (W-E.12) and one waits on the owner (W-B.13). The other 87 have no commit under `src` that names them (`git log --all --grep`), and no train row, lane, driver or run carries them. By this audit's definitions they are **dropped**. So are three more pieces: W-0.8's and W-0.10's unplaced halves and W-B.17's unrowed parts. That makes 90 dropped wave items. Among them are:
  - D3's converged material landing: W-0.1, W-0.2, W-H.1, W-H.2, W-H.5 and W-H.6;
  - D1's converged colocation, W-D.1, which carries the owner's structure edict;
  - every accessibility wave, W-K.1 to W-K.11.
- The sibling readers (`inbound`, `bj`) count rows booked into these waves as routed ("lands when the wave gets a release slot"). Here the wave itself is counted dropped, because it has no release. The merge should read both together: until a wave is placed, the rows routed into it have no vehicle either.
- Two of the "unplaced" waves have in fact landed by other routes: W-E.12 (the pager worm, cured in 11.0.2 by `065ae4240`) and W-0.10's Popover half (11.1.0). Others landed in part (INDEX's "Ahead of it" notes; the deck `@page` half of W-E.13 in 10.1.4; the menu test's focus wait from W-0.4 in `5269259a0`, v11.1.2).
- Four are obsolete: W-0.7 (the 10.2.0 cut), W-0.11 (superseded by O-260's low-blur register and W-R.1's budgets), W-A.3 (superseded by O-310's browser-free CI, `4db0b22dd`) and W-B.6 (HandMark leaves in 12.0.0 by W-B.16). W-L.7 is also obsolete: 11.0.0's notices went out without BL's waves.
- BL has no close. PLAN.md:24 ties it to 11.0.0 and `FINAL.md`. 11.0.0 shipped otherwise, no `FINAL.md` exists, and no train row names one.

## What was read

- `CHARTER.md` in full. `PLAN.md` §1 and §2, and §3 through the band table. `waves/INDEX.md` in full.
- `LEDGER.md` header, §0, §4 (the owner docket) and §5 (carried obligations). The 808 carried rows were not read one by one (see below).
- `FORMATION-PROGRESS.md`: lines 1 to 140 and 690 to 1242 (the progress table, the loop convergence lines, the resume block, and every line from 11-03 to 11-29). The lines between were searched, for the D1 to D5 passes, the REF study and the formation audit.
- `review/fable-2026-11-10/` in full: plans, owner questions, edits owed outside BL. `design/dock/LANDING.md` and `design/engagement/LANDING.md` (heads). `design/specular/RULING.md` (head) and `bl-design-marks-paused.md`.
- Every wave spec's header. The "What it closes" table of every band A to L spec, and W-0.1 to W-0.13's headers and addenda list. W-I.8's "Not in this wave" and its sources. W-R.1's lines on moved-out rows, budgets and OQ-2. W-D.1's header with its re-point and fifth critique, and W-B.16's head.
- `driver/RELEASE-TRAIN.md`: every line that names a wave, rows T, F, Z and Q, rulings D10 to D15, and the 13.0.0 line.
- `BM/BM.md` (the lines naming BL waves), `BM/waves/BM-9.md` (head), `audit/triage-1119/PLACED.md:29-34`, and `audit/replies/` (listing).
- `census-runs.json`: every glass run from 09-22, and every open or failed run whose labels are D1 to D5, marks, dock2, pass, harness, REF, rule, measure, verify, demo or BL. `census-git.txt` was not needed beyond the tags.
- The sibling readers: `train.md`, `lanesA.md`, `bm.md`, `resume.md`, and the wave-linked items in `inbound.json` and `bj.json`.
- Git, read-only, on `release/11.2.0` (`b172fbfed`) and `master` (`fac22777a`): wave ids across all commit messages; a symbol check per wave subject (`--toggle-tint`, `--type-card-title`, `data-reveal`, `--focus-ring-shadow`, `useCanvas2D`, `webgl2`, `TextMark`, `HandMark`, `DockCluster`, `safe-area-inset`, `until-found`, `GlassColorError`, `disableTransitions`, `reference` on Popover and Tooltip content, `truncate` in ConfiguratorLayer); MIGRATION.md; release.yml's auth lines; the value.js lock; and `tag --contains` for `697e7b750`, `5269259a0` and `065ae4240`. Every commit cited in the ledger resolves. `2aa0e5c9`, `8f838dcf` and `6fdd4ec7` are patch and replay digests from the design records, not commits, and are cited as such.
- `~/Library/WebDriver/com.apple.Safari.plist`: `AllowRemoteAutomation => true`, modified 2026-11-04 11:16. LEDGER OW-3 is met, though its cell still reads pending.

## What was not read

- The bodies of most wave specs, past their headers and §1. No born-RED gate was re-run, and no wave was re-measured at head beyond the symbol checks above. A wave counted dropped here may be partly met by later releases. W-E.10 and W-D.2 in particular sit on a demo that has since been rebuilt.
- `LEDGER.md` §1 to §3 and §6 to §8 row by row, and its 442-row appendix. These rows carry the state of their waves (item `BL-LEDGER-rows`).
- `PLAN.md` §4 and §5 (the loop waves and the DAG), and §6 and §7. `formation-audit/` beyond its convergence line. `ledger/` and `audit/REGISTRY.md`.
- The design loops' REGISTRY, PORTFOLIO and pass folders. Convergence and closure are taken from FORMATION-PROGRESS and the LANDING files.
- The run journals. Run states come from the census, FORMATION-PROGRESS and the LANDING files.
- The design lanes after 11-19 (lanesA's and train's), the INBOUND rows (inbound's), BJ and BM (their readers').

## Open items, by state

**needs-run (5)**
- W-I.8: the dock redesign on `bl/dock/wi8`. Ninth pass NOT READY at `254b3f501`. B19's `dock-pass-10.js` is not written (T-1).
- W-B.17's plate: T-4, which needs B20 after B19.
- W-B.18's remainder: BM-5's lane for 11.4.0, with F-10.
- W-R.1's moved-out cures: G2, G7, G8, K2 and O-225's paint. 27 `--focus-ring-shadow` readers remain. They need lane B6 or the rings lane in 11.2.1.
- Records: INDEX has no rows for W-B.16 to W-B.19. It still puts W-I.8 and W-0.8's carrier in 11.2.0, and counts 106 rows against 110 specs.

**routed (14)**
- To 12.0.0:
  - W-R.1 (Z-7)
  - W-G.7 (Z-8)
  - W-J.1 (Z-9)
  - W-J.2 (Z-17)
- To 11.3.0:
  - W-R.1's paint half of O-221 (T-19)
  - W-B.16's TextMark (T-17; HandMark's removal is Z-11)
  - W-B.19 (T-17)
  - W-0.8's carrier, through W-I.8
- To 13.0.0, the blob run: W-G.1, W-B.9, W-G.5, W-G.5b. These are booked by INDEX, but the train does not plan 13.0.0 (RELEASE-TRAIN.md:582).
- Each with its wave's landing:
  - the edits owed outside BL (motion-canon P5, P6 and P2; the blob run's notices)
  - the Fable owner questions 1 to 13. Question 9, a real-Safari read of the dock, can now run.

**owner-decision (10)**
- W-B.13 with OW-1 and OW-2: "enable the npm Trusted Publisher for @mkbabb/glass-ui". `release.yml:92` still publishes with `NPM_TOKEN`.
- OW-5 to OW-9d, eight docket rows:
  - the R-7 captures
  - the Σwidth denominator
  - the F-15 glances
  - the frost glance
  - four owner quotes for decide-wave RETIREs

  Each has a seat default. Each belongs to a dropped wave, so nobody is asking it.
- DOCKET-Q063: the 07-27 exemplar recording. It waits on BL's close.

**dropped (92)**
- **Band 0:**
  - W-0.1, W-0.2 and W-0.3 (the header still truncates at `ConfiguratorLayer.vue:154`, `:157`)
  - W-0.4's z rung and namespace
  - W-0.5, W-0.6 and W-0.9
  - W-0.10's Tooltip half
  - W-0.12
  - W-0.8's remainder: scroll compact, the rim seat, the press direction, the state attribute, Q-10, the cap's length, the metric token and two MIGRATION breaks. W-I.8.md:241-243 and the D2 LANDING both hand these back to an INDEX that leaves them unplaced.
- **Band A:** W-A.1, W-A.2, W-A.4, W-A.5 and W-A.6. W-A.6's step 0 is now met.
- **Band B:** W-B.1 to W-B.5, W-B.7, W-B.8, W-B.10 to W-B.12, W-B.14, W-B.15, and the unrowed pieces of W-B.17.
- **Band C:** W-C.1 to W-C.5.
- **Band D:** W-D.1 and W-D.2. The colocation edict has no vehicle, and D1's kit replays on the 10.1.0 base.
- **Bands E to H:**
  - Band E, every wave but W-E.12: W-E.1 to W-E.11, W-E.13 and W-E.14
  - Band F: W-F.1 to W-F.7
  - Band G: W-G.2, W-G.3, W-G.4 and W-G.6
  - Band H: W-H.1 to W-H.6
- **Bands I, K and L:**
  - Band I: W-I.1's remainder and W-I.2 to W-I.7. W-I.6's squish conflicts with the restraint precept, and no record has ruled it.
  - Band K: W-K.1 to W-K.11
  - Band L: W-L.1 to W-L.6, and W-L.8's close (BL's `FINAL.md`)
- **Records and docket:** the LEDGER rows riding the dropped waves, and DOCKET-Q-10.
- **Next for all of them:** the orchestrator places each wave in a named release with a lane, or retires it with the reason written in INDEX. Then it rules BL's close.

**done (26)** and **obsolete (9)** are in the JSON:
- D1, D3 and D4 converged. D2 and D5 closed into W-I.8 and W-R.1.
- The formation and its audit; the W-D.1 re-point; the Fable second look.
- The REF, marks, slider, intent-motion, depth, specular and animation studies.
- The dock, cluster and demo passes.
- W-0.13, W-E.12 and W-0.10's Popover half.
- The 11.0.0 cut, OW-3 and DOCKET-O-88.
- Every superseded design run in the census. D2 pass 14 and D5 pass 15 were withdrawn on purpose, and their after-reboot args are not to be used.

## The wedding desk's incomplete runs (session 1f18eb99; the desk's own, not glass work)

- wf_e8d5d4d6-02f rsvp-form, open at site-build (11-29)
- wf_9bbcd751-b6e photographers, open (11-30)
- wf_b529ab65-4df style to packages, open at verify:1 to 3 (11-30)
- wf_01a917b0-762 messages-emails, open at critique-v3 (11-30)
- wf_9e94f59f-2d9 orchid-harvest, open at design-pass-3 (11-30)
- wf_1ee6b44c-976 critique-v5, open at build-v5 and review-v5 (11-30)
- wf_271b1d2d-979 process-her, open at review-1 (11-30)
- wf_8f5e600a-4e4 proto-deck, open at revise-v6 (12-01)
- wf_12462ad7-e9c survey, open at caches, repos and misc (12-01)
- wf_74a26f46-669 restyle-deploy, open at review-live (12-01)
- wf_771a0591-7db build-cut1-a, open at review-cut1 (12-01)
- wf_8ed8dcea-b95 build-shell-venues, open at review-live (12-01)
- wf_4c9563ea-231 plan-v6-1, open at build-foundation (12-01)
- wf_28b0efa6-bfc deck-dock-shading, open at both steps (12-01)
- wf_47a5e835-617 reply-desk, open at check-desk (12-01)
- wf_3edcf5c2-f59 venues-cards-dock, open at check-tracker (12-01)
- wf_d5badc19-405 design-fable, open at build-content and build-deck-dock-shading (12-01)
- wf_f26898ee-27e build-c-resume, failed (12-02)
- wf_11683158-190 tracker 0032, failed at ship, open at design and build (12-02)
- wf_4403891b-d9e desk-7, failed at rest, nudges and check (12-02)
- wf_305246bb-0d1 dig-0032, failed at five steps, open at design-0032-fable (12-02)
- wf_7aa47078-f49 edit-rsvp-desc, open (12-02)
- wf_cea25ecd-dda desk-8, failed (12-02)
- wf_7df43adf-021 design-1703, open at build, data and design (12-03)
- wf_0ed72a8c-b87 design-1656, open at build-1656-d-motion and -e-look (12-03)
- wf_9255e956-37c design-1929, open at build, checks and ship (12-03)
- wf_9d17bbbc-a2a fix-menu-exit, open (12-03)
- wf_ebb30230-9e5 design-2343, failed at check-2343-1, open at build-2343 (12-04)
- wf_581c47a6-2d2 design-1202, open at design and fix (12-04 12:21)
