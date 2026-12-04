# Lanes A: eighteen BL design lanes, read 2026-12-04

Seat: claude-opus-5-5, the lanesA reader of the totality audit. Written at 13:33 EST (`date`). The ledger, 102 items, is `lanesA.json` beside this file.

## What was read

- For each lane: LANDING.md, the last critic round in critique.md (or critique-sci.md, critique-r3.md), and the parts of ROOT.md and SITES.md that LANDING or the critic cite. The lanes are atlas-minor, atlas-rows-1112, blob-1112, capsule-slot, carousel, colormix-crash, demo-site, depth, dock, dock-cluster, dock-frames, dock-hover, dock-rail, dock-safari, engagement, intent-motion, m1-asks and m1-ports.
- Also: demo-site OWNER-READ.md, LIBRARY-FAULTS.md and build/P17-close-verify.md; colormix-crash WEBKIT-REPORT.md; dock-cluster orchestrator-note-fable-review.md; depth and intent-motion OWNER-READ.md; dock/wi8/LEDGER.md around line 221.
- From the driver: RELEASE-TRAIN.md (rows, T, F, Z, Q, the lane briefs and the D rulings), the PAUSE and LIVE resume files the lanes point to, and `census-runs.json` for every run in these lanes.
- The sibling readers' `train`, `resume`, `bm` and `bj` ledgers, to keep the states consistent.
- Git, read-only: every commit cited in the ledger was checked with `merge-base --is-ancestor` against release/11.1.2, release/11.2.0 and the rc.4 cut b172fbfed, and against the tags v11.1.2 to v11.2.0-rc.3. All 34 sit where the ledger puts them. The rc.4 rows are under b172fbfed, which is untagged.

## What was not read

- The full ROOT.md and critique.md of most lanes. Only their last rounds were read, plus the earlier lines those rounds cite.
- The dock (D2) and engagement (D5) REGISTRY and PORTFOLIO files, and the dock-cluster pass records.
- The SITES files in full. Only the lines the critics cite were read.
- The capsule-slot DESIGN.md.
- The run journals of the live runs and of the closed runs. Run states come from `census-runs.json` and the PAUSE and FORMATION records.
- Readings, films and screenshots.

## Open items by state

**live** (5): M-26, the capsule slot (`wf_975d0deb-ffc`); GM-12, the running copy (`wf_6c03b5bb-14e`, round 13 does not hold, round 14 running); dock-hover's detached end, which is M-26; the two runs themselves.

**needs-run** (7):
- M-5 and M-4 (atlas-minor). No run since 11-29. M-4 has round 8's blocking R8-1, a two-line cure read in `trees/c8-fix` and never taken. Both need an atlas-minor round 9.
- M-11-dialog (m1-ports). Lands after M-4, in the same seat.
- D7's P5 precepts commit. 11.2.0's tag waits on it, and no brief owns it (B18).
- The Blob 11.1.x patch. The orchestrator's 11.1.5 call.
- Demo LIBRARY-FAULTS F1 to F11 (row 166), and row 165. Both go to B12, which is not written.

**owner-decision** (6): Carousel Q-2's five questions; the colour-mix WebKit report (only if Safari or STP aborts); the dock-frames tooltip reading (browser, zoom, display); the iPhone checks for dock-safari and dock-hover; dock-safari 4c, whole-pill centring; engagement OQ-1 (Q-25).

**routed** (20):
- atlas-minor: check:boxes to G-4; D15 to 11.2.1; L5 to B11.
- blob-1112: row 122 to BM-15 / F-8; the SITES notes to 11.2.0's notes (B18).
- carousel: near-snap (F-16), the dip (F-13), the lift commit and autoplay (F-17, F-18).
- 11.3.0: depth W-B.19 (T-17); the W-I.8 carrier and OQ-1's strip B (T-1, B19); the dock-cluster glide and O-224 (T-1); dock-frames hard cells 1 to 9. T-8 names only cell 1, so B19's brief should name all nine.
- 12.0.0: engagement W-R.1 (Z-7, Z-17).
- 11.3.0, 11.4.0 and 12.0.0: intent-motion W-B.17 (T-4, F-1, F-4, Z-7).
- atlas: dock-rail's o29 GM-6 port, through SITES.md:78, not sent; m1-ports' P2A-04 floors.
- The wedding desk (session 1f18eb99): three of its runs carry dock labels. They are the tracker's own and belong to the desk.

**dropped** (14):
- atlas-minor: the fold's content remount; the empty cards' caption.
- atlas-rows: GL-18 N1.
- carousel: the study harness entry; the media dock's entrance.
- demo-site: P17's next-pass list and its owed live reads.
- dock-frames: data-summary at mount; Aurora's reduced-motion entrance.
- dock-hover: the 11.2.0 residuals.
- dock-rail: G-HF-CAR-1's deck row.
- dock-safari: the 11.2.0 list (a) to (e). B5's driver names none of it.
- m1-asks: should-fix 1, the SITES WebKit `hover()` sentence.
- m1-ports: M-12's held height (G8); the PagerDots README "above the rail".

**obsolete** (4): atlas-minor's frameStep stand-in; DockCluster; press-idle; the HandMark port to o29.
