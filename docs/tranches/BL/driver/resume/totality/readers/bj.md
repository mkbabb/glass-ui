# Totality reader: BJ

Reader seat `bj`, `claude-opus-5-5` (asserted from its own system identity), 2026-12-04 12:54 EST by this Mac's clock. Read-only. The ledger is `readers/bj.json`: 208 items, 89 done, 21 obsolete, 91 routed, 3 owner-decision, 4 dropped, 0 live, 0 resumable, 0 needs-run.

## Where BJ stands

BJ was cut into BK on 2026-07-28 (`99706211`); `BK/PORT.md` maps every BJ wave and parked row to a BK row (49 waves: 44 ported, 4 landed in BJ, 1 ceded). BK closed at 10.0.0 (`dcb0f711`) and carried its PARTIAL, OPEN, BLOCKED and OWNER-GATED rows into BL's `LEDGER.md`, which splits each into BL rows on BL waves. The last commits to touch BJ files are `5d1467b77` (2026-11-16, the reduced-motion register on FEEDBACK-MOTION) and `15ee21803` (2026-11-13). No BJ run is open: every July run is complete, closed or superseded in `addenda/2026-07-24-refinement/VALIDATION.md` and `WORKFLOWS.md:111-117`.

So every open BJ item lives on as a BL row. The catch is where those rows sit: most BL band waves have no release in `BL/waves/INDEX.md` and no lane or driver in `driver/RELEASE-TRAIN.md`. I marked them routed, with the target written as `BL W-x.y (unplaced)`; they are booked, not scheduled.

## What I read

- In full or by the sections cited in the JSON: `PLAN.md`, `EXECUTION-PROGRESS.md` (the phase ledger and the parked rows, :240-335), `FEEDBACK-LEDGER.md` (F01-F50, A01-A17, CFR-01), `ASK.md` (ASK-1 to ASK-33 and the roll-up), `ASK-REDUCTION.md` (its rows are ASK-1 to ASK-13 and are not listed twice), `formation/ASSEMBLY-CROSSWALK.md:23-89`, `formation/stability/TERMINAL-ROUTINGS.md` headings.
- The nine band files by their wave headers and the sections the ledger cites; FEEDBACK-MOTION W7 in full.
- `addenda/2026-07-24-refinement/VALIDATION.md` section 1, `WORKFLOWS.md:111-117`, and `TERMINAL-ROSTER.md` row 39 and the collision note in `COMPONENT-WAVES-TERMINAL-2.md:24`.
- BK: `PORT.md`, `FINAL.md` (sections 7 and MIGRATION), `ASK.md` g1-g12, the 2026-09-17 status census, the row27 and row31 records.
- BL: `LEDGER.md` (the BK carries and the owner docket, :322-336), `waves/INDEX.md`, `driver/RELEASE-TRAIN.md` rows named in the JSON, `design/structure/PORTFOLIO.md:72`, `design/dock/REGISTRY.md` Q-9, the capsule slot's `DESIGN.md`.
- The git census, the run census, and `git log` and `git grep` on master and `release/11.2.0` for each commit and file cited. The Safari plist with `plutil -p`.
- Memory: `project_bj_formation.md`, `project_bj_paused_2026_07_19.md`, `project_sol_luna_dissolved.md`.

## What I did not read

- `formation/` beyond the crosswalk and the terminal routings (about 270 files, 102 MB), the convergent-hardening archive (206 files), `audits/` (60 files).
- Most of the refinement addenda (87 files) beyond VALIDATION, WORKFLOWS and the roster rows cited.
- The band-file bodies beyond the headers and sections cited; the coordination letters (titles only); `evidence/` (index only); the `feedback/` PNGs (not opened).

## Open items

### Owner decisions (3)

- OW-5: "supply the three R-7 captures or rule them unneeded" (IOS27-MICRO, W-I.6; seat default: unneeded).
- OW-6: "the Σwidth denominator for GF-TIMELINE" (ASK-7, W-B.10; seat default: kept).
- OW-8: "the W-FROST-II glance: a light frost at every level with F48's blur ladder" (W-H.2).

### Dropped (4): FEEDBACK-MOTION W7's sub-items

`PORT.md:167` sends W7 to BK #39, and BL's #39 rows (`LEDGER.md:102-104`) name RT-39F, RT-39C and the Safari pair. None of W7's four sub-items is named in BK or BL.

- (a) the sheet exit clock: a brisker exit vs one clock for both directions. Master's sheet now runs per-leg presets (`sheet/detents/use.ts:174`, `:299`), which may settle it; nothing records that.
- (b) `springPreset` and `placement` captured once. The cited sites have moved (`DialogContent.vue` has no such prop on master), so it likely closes on a re-read.
- (c) an off-motion side sheet's scrim keeps the clocked fade. `ModalOverlay.vue:81` still applies `sheet-animate` whenever no opacity is passed; unchecked for the off case.
- (d) the two missing sheet stories, the stage stacking probe and the Safari pass (ledger annotation J2 rides here). Only the Safari half has a home (#39c, W-A.6).

Next: book them into the sheet-rows lane or W-E.3 section 8, or record each closed.

### Routed (91)

Two of them are corpus-level: the returned-Luna backlog (`BK/PORT.md:221`), absorbed into BK rows whose open halves sit in W-A.2, W-D.1, W-E.2 and W-A.6, and the refinement `WAVES.md` bands, which `TERMINAL-ROSTER.md` routed to BK. Those are left to the BK reader.

Placed in a release:

- 11.2.0: GF-DOCK's carrier W-I.8 (the live dock-rail run); ASK-8 via the atlas DataTable lane. A11Y W2-F (the 44 px slider target, `237e9fa69`) is on `release/11.2.0` and counted done.
- 11.3.0: F34-F40, the HandMark feedback, to TextMark (W-B.16, T-17, specified, no lane).
- 11.4.0: Tier-2 MODAL and F23's enlarged slider, both to BM-5 (F-3).
- 12.0.0: W-J.2 (Z-17, no lane) for IDLE-BREATH, ASK-27, Tier-1 GROW, A01 and A11; W-G.7 for the aurora.
- 13.0.0: the blob run (W-G.1, W-G.5, W-G.5b, W-B.9): GF-BLOB, ASK-10, ASK-29 to ASK-31, A12.

Unplaced BL waves:

- W-E.10, the story and compositions prune: REDUCTION W3, STORY taxonomy, copy canon, configurator, preview card, ASK-13, F01, F03, F09-F11, F29, F43-F45, A05, A06.
- W-H.4 (perf): PERF W1-W4, F01, F05, F06, A17.
- W-K.7: story transitions, F05-F07.
- W-D.1 (colocation): COLO W1-W3, IDIOMS.
- W-E.8, the radius role: MATERIAL W1, F09, F15.
- W-E.5 (toast): FM W1, F20.
- W-G.4 (aurora): ASK-20, ASK-28, F08, A13.
- Others: W-A.2, W-B.5, W-B.10, W-C.3, W-E.9, W-F.3 with the scroll family, W-H.3, W-I.2, W-I.5, W-I.6, W-L.8.

### Flags for the merge

1. OW-3 is stale. The docket reads "pending" from a check at `dabfc26f`. `~/Library/WebDriver/com.apple.Safari.plist` now reads `AllowRemoteAutomation => true` (modified 2026-11-04 11:16). The simulator's switch was not checked.
2. The `./sidebar` demotion (COLO-2) never landed. `PORTFOLIO.md:72` keeps it as a decided W-D.1 row, but it is a breaking change and no 12.0.0 row names it.
3. ASK-14, the dock fission fork, was ruled by Q-9 (a), which strikes fission; W-I.5 is to enact it. The live capsule slot (M-26, `wf_975d0deb-ffc`) is a separate split facility, and its `DESIGN.md:379` rewrites the comments that read as forbidding it. W-I.5 should be read against it before it runs.
4. Two obsolete leftovers can go at the owner's word: the branch `worktree-agent-ad45af8a27c9ce531` (BK row27 RECORD:319, moot) and `stash@{1}`/`stash@{2}` (the salvage landed at BK row 1).

## The wedding desk's incomplete runs (session 1f18eb99, the desk's, not glass work)

- `wf_e8d5d4d6-02f` rsvp-form, open at site-fix (11-29)
- `wf_9bbcd751-b6e` photographers, open (11-30)
- `wf_b529ab65-4df` style, open at packages (11-30)
- `wf_01a917b0-762` messages-emails, open at deploy-v3 (11-30)
- `wf_9e94f59f-2d9` orchid-harvest, open at fix-deploy (11-30)
- `wf_1ee6b44c-976` critique-v5, open at review-v5 (11-30)
- `wf_271b1d2d-979` process-her, open at review-final (11-30)
- `wf_8f5e600a-4e4` proto-deck, open at revise-v6 (12-01)
- `wf_12462ad7-e9c` survey:caches, open at survey:misc (12-01)
- `wf_74a26f46-669` restyle-deploy, open at review-live (12-01)
- `wf_771a0591-7db` build-cut1-a, open at review-cut1 (12-01)
- `wf_8ed8dcea-b95` build-shell-venues, open at review-live (12-01)
- `wf_4c9563ea-231` plan-v6-1, open at build-foundation (12-01)
- `wf_28b0efa6-bfc` deck-dock-shading, open at content-notes (12-01)
- `wf_47a5e835-617` reply-desk, open at check-desk (12-01)
- `wf_3edcf5c2-f59` venues-cards-dock, open at fix-tracker (12-01)
- `wf_d5badc19-405` design-fable, open at fix-opus (12-01)
- `wf_f26898ee-27e` build-c-resume, failed (12-02)
- `wf_11683158-190` design-tracker-0032, open at ship-tracker-admin-0032, one failure (12-02)
- `wf_4403891b-d9e` desk-7-front, failed at check-desk-7 (12-02)
- `wf_305246bb-0d1` dig-0032, open at join-0032, five failures (12-02)
- `wf_7aa47078-f49` edit-rsvp-desc, open at check-rsvp-desc (12-02)
- `wf_cea25ecd-dda` desk-8, failed at check-desk-8 (12-02)
- `wf_7df43adf-021` design-1703, open at ship-1703 (12-03)
- `wf_0ed72a8c-b87` design-1656, open at check-1656-3 (12-03)
- `wf_9255e956-37c` design-1929, open at ship-1929 (12-03)
- `wf_9d17bbbc-a2a` fix-menu-exit, open (12-03)
- `wf_ebb30230-9e5` design-2343, open at check-2343-3, one failure (12-04)
- `wf_581c47a6-2d2` design-1202, open at fix-1202 (12-04)
