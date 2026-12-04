# Surfaces lane, round 2: landing

Every patch is source and tests only (row 86 is a README) and applies with `git apply` from the repo root. The base is release/11.2.0 at `b3939cbb8`, read at 04:00 and again at 04:32. Each patch applies there alone, and all eleven apply stacked in the order below (`readings/r3/stack3-final.txt`). The readings behind each state are in ROOT.md. The first pass's records, on `1520836d4`, are in `r2a/`; round 1's are in `r1/`.

## The patches

| row | patch (sha256, bytes) | state | stacks with |
| --- | --- | --- | --- |
| 85 | `r85.patch` (`e42096c6…`, 28,931) | **ready to land.** In Home Assistant's own nesting the sheet stays in the accessibility tree. The page beside it is hidden at every level, the tile's live headline is kept, and nothing is logged. Three closes in one page leave nothing hidden. As the close starts, focus goes to the trigger glass knows. Chromium and WebKit at 390 and 1440; unit 10 of 10 (base 8 fail); Home Assistant's own test passes. Safari's focus after a click is Home Assistant's to cure (SITES). | MB-08: does not meet it. |
| 71 | `r71.patch` (`635ea815…`, 2,159) | **ready to land.** The ring and a bleeding row are not cut, and nothing scrolls sideways, in both engines. Lands with row 65 for the tall sheet. | — |
| 68 | `r68.patch` (`b887d261…`, 8,921) | **ready to land.** Corners square and the home-bar pad only on a plate flush with its edge. Re-cut over the landed wheel block. | MB-08: one line in `SheetContent.vue` (ROOT, "Row 203 and MB-08"). |
| 203 | `r203.patch` (`200cf0db…`, 7,345) | **ready to land**, the orchestrator's ruling made at 04:00. A refused fling springs back; under Reduce Motion it fades out and in on its rung. Lands before MB-08. | MB-08: cut over it (below). |
| 167 | `r167.patch` (`74a0a06c…`, 6,189) | **in review with sheet-rows.** The code is round 1's. The patch changes one test sheet-rows landed (`sheet-detents.test.ts`, the header's bare surface): the press is moved past the 6 px slop before the capture is read. Sheet-rows agrees, or names the reading it wants. | MB-08: one region in `detents/use.ts`. |
| 64c | `r64c.patch` (`c69c8c52…`, 2,324) | **routed with LF-9.** The plate's `none` stands only under `@supports (anchor-name: --a)`. That is LF-9's first ask, in LF-9's own form. The orchestrator rules whether a plate that frosts by itself where the band cannot stand meets the no-masking rule. LF-9's second ask (a lighter tier for a tall sheet) is a new token, so it goes to a minor. | apart from every other patch. |
| 65 | `r65.patch` (`367607a8…`, 3,985) | **ready to land.** Lands with row 71. | — |
| 67 | `r67.patch` (`7f808f2a…`, 1,267) | **ready to land.** | — |
| 218 (b) | `r218.patch` (`f68d8268…`, 862) | **ready to land.** | — |
| 86 | `r86.patch` (`3b46c9b6…`, 1,164) | **ready to land.** | — |
| LF-2 | `lf2.patch` (`a8b4de66…`, 2,582) | **in review, the owner's look.** A pill Chip is round-ended at every size, so `md` (the default) and `lg` change. If he keeps the 1rem pill rung, the patch is dropped and the Chip README states it. | apart from every other patch. |
| 202 | none | **closed as read** in the first pass. | — |
| 218 (a), 200, 205, 72, L6 | none | as `r2a/LANDING.md` placed them. | — |

## Order

On `b3939cbb8`: 85, 67, 65 with 71, 68, 203, 167, 218, 86; then 64c once LF-9 is ruled, and LF-2 once the owner picks. Each also applies alone.

## Row 203 and MB-08

Row 203 lands first; sheet-rows re-cuts MB-08 over it. This is the order sheet-rows' round 3 already took (`sheet-rows/r3/over203.sh` applies `r203.patch` `200cf0db…`, then their candidate three-way). On their tree their sheet and dialog units pass 145 of 145. MB-08 alone fails row 203's Reduce Motion test, so it cannot go first and keep row 203's fade without a re-cut of row 203.

Their candidate (`38384053…`, copied to `readings/r3/mb-08.cand.38384053.patch`) applies plain on `b3939cbb8`. Over this lane's whole stack it meets rows 68, 203 and 167, in four regions:
- `SheetContent.vue`: keep row 68's `data-flush` where MB-08 drops `data-past-edge`.
- `detents/use.ts`, two regions: row 203's `gone()` and its `fadeTo` guard beside MB-08's `closing()`, its `gone()` and its floor in `leave()`.
- `detents/use.ts`, one region: row 167's armed press beside MB-08's `takeOver(); spring?.stop();`, which move into `beginDrag`, where the press becomes a drag.

So the one cut is MB-08 over release/11.2.0 with 85, 68, 203 and 167 landed. No over cut is kept here. The first pass's four (`r85`, `r68`, `r167` and `r203.over-sheet-rows.patch`) are gone: three were for sheet-rows' rows that have landed, and row 203's was built on MB-08's hold, which the ruling drops. Copies are in `readings/r2/r2a-patches/`.

If sheet-rows lands MB-08 before rows 68, 203 and 167, those three are re-cut here over it, in the same four regions.

## What they stack with

- **phone-register:** its three rows are in the base (`c454c056f`, `a40a378e9`, `11c92fbc3`).
- **sheet-rows:** G-HS-3 and G-HF-SCROLL-1 are in the base (`121063eec`, `b3939cbb8`). MB-08 as above.
- **The train on the head:** the stack (`trees/st3`) is the base with all eleven. Its cells are green in Chromium at 390 (48 of 48) and at 1440 (after one cell's own fix and one timeout's rerun). In WebKit the critic's ring cell fails at both forms because WebKit's Tab skips buttons, on every tree. At 390 the Home Assistant fling cell lost its page mid-cell once, and it passed when run again alone. Units: the base's own failures only. The typecheck is clean. ROOT.md, "The stack", has each run.

## Not reached

As the first pass routed them (`r2a/LANDING.md`, "Not reached", and ROOT.md, "Rows not reached").
