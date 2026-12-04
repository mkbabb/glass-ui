# Surfaces lane, round 2: landing

Every patch is source and tests only (row 86 is a README) and applies with `git apply` from the repo root. The base is release/11.2.0 at `1520836d4`. Each patch applies there alone, and all eleven apply stacked in the order below (`readings/r2/stack2.txt`). The readings behind each state are in ROOT.md; round 1's are in `r1/ROOT.md`.

## The patches

| row | patch | state | stacks with |
| --- | --- | --- | --- |
| 85 | `r85.patch` | **ready to land.** The critic's item 1 is cured: the hide keeps live regions and their ancestors and hides the rest beside them, as aria-hidden does. Unit 8 of 8 (base 6 fail, round 1's cut 3 fail); "r2 live" and the critic's "c1 live" green in Chromium at both forms and WebKit at 390; Home Assistant's own test passes. | sheet-rows: use `r85.over-sheet-rows.patch`. |
| 71 | `r71.patch` | **ready to land.** WEBKIT-71 The critic's item 2 is cured: the region scrolls across the plate's padding box, so the ring and a bleeding row are not cut and nothing scrolls sideways. Lands with row 65 for row 207's tall cell. | phone-register: apart. |
| 68 | `r68.patch` | **ready to land.** The critic's item 3 is cured: corners squared and the home-bar pad added only on a plate flush with its edge (`data-flush`). Eight sheets read in Chromium at both forms and WebKit at 390; unit 9 of 9 (base 9 fail). | sheet-rows: use `r68.over-sheet-rows.patch` (new this round). |
| 203 | `r203.patch` | **in review, the MB-08 ruling owed.** The critic's item 5 is cured: under Reduce Motion a refused fling fades out where it was let go and in on its rung, never moving while it shows (Chromium at both forms, WebKit at 390; unit red on the base and on round 1's cut). | sheet-rows: `r203.over-sheet-rows.patch` builds on MB-08's close; two of MB-08's tests fail over it by design. |
| 64c | `r64c.patch` | **routed with LF-9.** The critic's item 4: the plate's `none` now stands only under `@supports (anchor-name: --a)`, so where the band cannot be placed the plate keeps its rung's blur. The orchestrator rules whether that fallback meets the no-masking rule. The unsupported arm was not reached in any engine here. | apart from every other patch. |
| 65 | `r65.patch` | **ready to land.** Its comment's numbers now match the readings. Lands with row 71. | — |
| 67 | `r67.patch` | **ready to land**, as round 1. | — |
| 167 | `r167.patch` | **ready to land**, as round 1. Its over cut is **in review** with sheet-rows (it amends two of their tests). | sheet-rows: `r167.over-sheet-rows.patch`. |
| 218 (b) | `r218.patch` | **ready to land**, as round 1. | — |
| 86 | `r86.patch` | **ready to land**, as round 1. | — |
| LF-2 | `lf2.patch` | **in review, the owner's look.** A pill Chip round-ended at every size; `md` (the default) and `lg` change. If he keeps the 1rem pill rung, the patch is dropped and the Chip README states it. | apart from every other patch. |
| 202 | none | **closed as read.** Row 43 (`697e7b750`) took the light off; "r2 touch" is red at `980ecba68` (0.1 after a tap) and green on the base and the stack. | — |
| 218 (a) | none | **routed for a ruling**, as round 1. | — |
| 200, 205, 72 | none | as round 1. | — |
| L6 items | none | placed in ROOT.md, "L6": LF-7 to the slider lane; LF-13 with the repin-ink routes; LF-15 / O-390 (e) for the owner's look; C-28 to 11.3.0; R-02 and R-03 with the picker that replaces EasingPicker; R-01 and O-341's padding with row 74; O-292a row 14 holds; O-341's rim to the dock lane and its lattice to specular. | — |

## What they stack with

- **phone-register's `cure.patch`** (`ae79b66d…`): every patch here applies before and after it.
- **sheet-rows' `cure.patch`**, checked on `b857b0106d4e…` (unchanged since 00:23; kept as `readings/r2/sheet-rows-cure.b857b010.patch`). Rows 85, 203, 167 and 68 conflict with it in `SheetContent.vue` or `detents/use.ts`. Over it, use the over cuts, each cut by `scripts/make-over-r2.sh` from that snapshot:
  - `r85.over-sheet-rows.patch` (`b3743b84…`): the wheel listener and row 85's outside handlers side by side.
  - `r203.over-sheet-rows.patch` (`c72eb2e1…`): MB-08's `closing()` and `leave()` kept; MB-08's faded end is `gone()`, shared with `springBack()`; the spring back follows MB-08's `requestClose()`.
  - `r167.over-sheet-rows.patch` (`62a9d102…`): as round 1.
  - `r68.over-sheet-rows.patch` (`bdc44fdf…`): sheet-rows' wheel block kept, row 68's comment and `data-flush` line added.
  If sheet-rows' patch changes again, rerun `scripts/make-over-r2.sh` on the copy that lands.
- **The train** (`trees/ov2`): phone-register, sheet-rows, the four over cuts, then 67, 65, 71, 218, 86, 64c and LF-2, all clean. Units 819 pass; 4 fail: the base's two (`dist`, `docs/`) and MB-08's two that row 203 contradicts. Typecheck clean. Chromium at 390 and 1440: every cell passes.

## Row 203 and MB-08

Unchanged from round 1. A release toward the edge that the host refuses either springs back to its rung (row 203, for Home Assistant's held sheet) or holds where the finger left it until the host answers (MB-08). The two disagree on a host that answers late. A ruling picks one, or both through a close request that can answer "later", which is an API change for a minor. Until then land row 203 without MB-08's two holding tests, or MB-08 without row 203.

## Order

On `1520836d4` alone: 85, 67, 65 with 71, 68, 203, 167, 218, 86; then 64c once LF-9 is ruled, and LF-2 once the owner picks. With sheet-rows: its `cure.patch` first, then the over cuts in place of rows 85, 203, 167 and 68, then the rest in the same order.

## Not reached

Rows 180, 187, 69, 73, 74, 181, 84, 160, 170, 182, 185, 82, 83, 78 to 81, 66, 77 and 189, LF-13 and the repin-ink routes have no patch from this round. ROOT.md, "Rows not reached", gives each one's route: 11.2.1 or a third round for most; 187, 77 and 189 are reads first; 182 and 180 need a clock or the GPU lane this lane does not own.
