# Lanes B: eighteen BL design lanes, read 2026-12-04

Seat: claude-opus-5-5, the lanesB reader of the totality audit. Written at 14:06 EST (`date`). The ledger, 168 items, is `lanesB.json` beside this file: 85 done, 4 obsolete, 3 live, 11 routed, 10 owner-decision, 33 needs-run, 22 dropped.

## What was read

- **The 11.x train lanes**, LANDING.md in full and the last critic round in full: sheet-rows (round 9's LANDING, round 7's critic), slider-press (round 1's LANDING and SITES; no critic yet), phone-register (round 4), ports-1112 (round 3), slider-1112 (round 6), surfaces-1112 (round 4, with r1 and r2a's LANDING and their "Rows not reached"), repin-ink (round 2), repin-leave (round 8), specular (round 4, with RULING.md and ROOT's close and open questions), overflow (the v12 critic in critique-sci.md, fold.md, STUDY's owner choices).
- **The small lanes in full**: slider-tint, pager-dots (one owner frame, traced to INBOUND O-295 and O-336), reference/apple-homeview (CRITIQUE-9).
- **The design lanes**: marks (OWNER-READ, SPEC-SUMMARY, the paused-run note), slider (BRIEF, OWNER-READ), material, structure and tile (each REGISTRY's convergence record and its last part).
- **Driver records**: PAUSE-2026-12-03-zone.md whole, RELEASE-TRAIN.md sections 1.1, 1.2, 1.3, 1.6, 4, 5 (11.2.1 and 11.2.0 briefs) and 8, driver/release/rc4/RECORD.md, waves/INDEX.md for each wave a lane handed over.
- **Git, read-only**: the logs of release/11.2.0 past master and of release/11.1.2, `tag --contains` for the older rows, the rc.4 CHANGELOG and DESIGN.md at b172fbfed, `git grep` at b172fbfed for D3's token names, the three prototype branches. Every landed commit in the ledger is in those logs.
- **Runs**: census-runs.json for every run in these lanes, and the journals of the two live runs and of the marks and slider design runs.
- **The sibling ledgers** (train, inbound, lanesA, bj, bm) to keep shared items in the same state. Where the train reader holds the same item (the surfaces rows not reached, the N/ items), this ledger uses its state.

## What was not read

- The full ROOT.md and critique.md of the large lanes (sheet-rows, phone-register, repin-leave, specular, slider-1112); only the parts LANDING or the last critic cite.
- material, structure and tile's 12 to 13 pass folders and their PORTFOLIO files; the marks AB, challenge and fold files; the slider design's MEASURE, PROTOTYPE and fold files.
- overflow's SWEEP.md and critique.md (round 1's critique); STUDY was read only for its owner choices and fault table.
- Readings, films, screenshots and the owner's frames.
- The SITES letters' sending: no record names which letters went out beyond Home Assistant's and atlas's notes, so each lane's letter item is marked needs-run.

## The live runs

- **sheet-rows round 9** (`wf_52bc6987-897`, `bl-1120-sheet-rows-r9.js`) is at build 9. Round 7 (`wf_1fdf93a4-e78`), which the task lists as live, has finished: its critic returned, and its S1 is round 9's work.
- **slider-press** (`wf_9a8fcf33-968`) is at build 1; its cure.patch and LANDING are written, no critic yet. rc.4's tag waits on it.

## Open items by state

**live** (3): MB-08 (sheet-rows round 9, rc.5); the slider press row (rc.4); its letter asking value.js and keyframes whether the thumb should take the press step too.

**needs-run** (33):
- **The 11.1.x cuts**: ports' twelve and the slider's five are ready for release/11.1.2 and not on it. Both wait on the orchestrator's 11.1.5 call.
- **No 11.2.1 driver exists for the routes these lanes left.**
  - Surfaces: the B4 rows not reached, 64c and LF-9 (the no-masking ruling), 218 (a), 72, the non-modal focus return and the server-render throw.
  - Sheets: the modal sheets' wheel listener; row 167's armed press under an uncancelled menu.
  - Slider: the hover after a tap on a hover-capable touch screen; row 169 (the GPU lane).
  - Menus (B6): ports 64 (b).
  - Rings (B9): 64 (d), and 146's ring and palette contrast.
  - Dock (B5): ports 57, the long pager, a finger resting on a dock's other controls.
  - Reduced motion (B11): repin-ink's two reduced fades.
  - The menu-ink read: repin-ink's menu ink with LF-13.
  - Row 69 and the O-341 padding.
  - The pager-dots restyle (O-336).
- **Records before the 11.2.0 letters go:**
  - phone-register's S1 paragraph;
  - ports' three SITES corrections (line 22 still promises the chip pop and fill settle that 152 and 150 removed);
  - DESIGN.md:109 and :1286 for the slider.
- **The letters themselves**, one per lane: phone-register, ports, sheet-rows, slider, surfaces.

**owner-decision** (10):
- marks' four questions;
- material's confirmations;
- overflow's seven open choices (defaults shipped in 11.1.2, never put to him);
- `--type-caption-floor` as a second public name;
- repin-leave's reopen glide under reduced motion;
- LF-2 (the pill Chip);
- LF-15 (the light Dialog's pool);
- specular's Q-3 and Q-11;
- tile's owed items.

None of these is in RELEASE-TRAIN section 4 except Q-3 and Q-11.

**routed** (11):
- 11.3.0: TextMark (T-17); the selected seat's rim and the vertical accent bar (B19); LF-7; C-28.
- 11.4.0: the slider's expanded view and its prototype branch (BM); F-10; row 188 (F-12); row 205 (F-15, LF-27).
- 12.0.0: HandMark's removal (Z-11); W-J.1 (Z-9).

**dropped** (22):
- **D3's converged material** (W-0.1, W-0.11, W-H.1, W-H.2) is unplaced in waves/INDEX.md. 10.2.0 was never cut, and none of its values is in src at b172fbfed. BM's study names this floor as BM's own material.
- **W-D.1** (D1) is unplaced, and so is W-F.1, the wave the reference study's M-08-RV review was given to.
- **Specular**:
  - the two deprecations "until 12.0.0", which BM-9's list does not name;
  - round 4's N1 on the coarse reduced-motion press;
  - the disabled held state's cut;
  - O-341's lattice.
- **Repin-ink**: the sheet-animate comment, and its round-2 should-fix notes.
- **Repin-leave**: the SITES frame counts; the same-frame re-lay and scroll.
- **Overflow**: the v12 critic's letter items, keyframes' WebKit reveal note among them.
- **Ports**: the two reads left from source.
- **Sheet-rows**: the frost sampler residual.
- **Slider**:
  - row 210's forced-colours half;
  - useDragVelocity's comment;
  - finer travel.
- **Surfaces**: row 68's one-step flip; R-02 and R-03.

**obsolete** (4):
- specular's V-B;
- specular's pre-landing cure.patch;
- the bl/specular/proto and proto-b branches;
- repin-leave round 8's B1, which MB-08's cut over the landed leave fix answers.

## Left for the owner (housekeeping, no ledger rows)

These trees and worktrees the seats could not remove: `.claude/worktrees/bl/marks/` (measure-a, -b, -ctl), `.claude/worktrees/bl/D4/` (about 608 MB by tile's C-8), repin-ink's twelve trees (295 MB), the specular, ports, repin-leave and slider critics' trees, and surfaces' Vite caches.
