# Surfaces lane, round 1: landing

Every patch is source and tests only (row 86 is a README) and applies with `git apply` from the repo root. The base is `release/11.2.0` at `88bb811f3`. Rows 85, 68, 203 and 167 were first built on `8a6228b55`, and their patches apply to `88bb811f3` unchanged. The readings behind each state are in ROOT.md.

## The patches

| row | patch | state | 11.1.x |
| --- | --- | --- | --- |
| 85 | `r85.patch` | **ready to land.** Green in Chromium and WebKit, at the unit and on Home Assistant's own witness. Conflicts with sheet-rows (see below): over sheet-rows it is `r85.over-sheet-rows.patch`. | applies alone on `7d760cd54`. A fault cure, so it can ride an 11.1.x patch. |
| 68 | `r68.patch` | **ready to land.** Green in both engines on Home Assistant's sheet. | applies alone. A fault cure; sites that pad for the home bar themselves drop it (SITES.md). |
| 203 | `r203.patch` | **in review, with a ruling owed.** Green in both engines on `88bb811f3`. sheet-rows' MB-08 asks the opposite of a refused fling (see "Row 203 and MB-08"), so the two cannot both land as they stand. | applies alone. |
| 167 | `r167.patch` | **ready to land** on `88bb811f3`. Green in Chromium and WebKit at both forms in the stack; red on the base in both engines. Its drag is measured from the press as of 23:35; the suites, the WebKit cells, the stack's Chromium cells at 390 and the train's at both forms ran on that cut. Over sheet-rows it is `r167.over-sheet-rows.patch`, which amends two of sheet-rows' tests, so that cut is **in review** with sheet-rows. | applies alone. |
| 67 | `r67.patch` | **ready to land.** Green in Chromium and WebKit at both forms (in the stack, for WebKit). | applies alone. |
| 65 | `r65.patch` | **ready to land.** Green in Chromium alone and in the stack, and in WebKit in the stack, at both forms. Lands with row 71 for row 207's witness. | applies alone. It changes the sliding sheet's spring row (a ruled fault), so it can ride 11.1.x if the patch rule's reader counts O-264's ruling as the fault. |
| 71 | `r71.patch` | **ready to land.** Green with row 65 in Chromium and WebKit at both forms; the region scrolls to its end in WebKit. | applies alone. |
| 218 (b) | `r218.patch` | **ready to land.** The same computed colour in both engines. | applies alone. |
| 86 | `r86.patch` | **ready to land.** A new README, nothing compiled. | applies alone. |
| ports' 64 (c) | `r64c.patch` | **ready to land.** A glass sheet's plate took its rung's blur beside its graded band; the cure states the plate's `none` on the attribute pair's weight and moves the graded-edge test's pin to it. Base: the plate computes `blur(20px)` beside the band in both engines; cure: `none` in Chromium and WebKit, the band's frost unchanged past its ramp (Chromium). Suites as the base. | applies alone on `7d760cd54`. A fault cure: the plate is meant to take no sample. |
| 218 (a) | none | **routed for a ruling** (ROOT.md): a live dock with no field canvas samples nothing, in the light DOM too; the fallback O-358 asks for overturns aa34d832c's rule. | — |
| 200 | none | **closed as read.** 6.48:1 light, 12.87:1 dark on the head, both engines. | — |
| 205 | none | **routed:** glass has no ruled Card; Card publishing the relay is booked for 11.3.0. | — |
| 72 | none | **read, round 2:** the modal sheet is above every dock by the z scale; atlas's case is the non-modal arm under its in-flow dock. | — |
| 202 | none | **closed as read** (the hover gate is in). A touch leaves no light on the sheet, in Chromium and WebKit, on the base and the stack. | — |

All nine patches apply to `88bb811f3` in one stack (85, 67, 65, 71, 68, 203, 167, 218, 86) and to release/11.1.2's head `7d760cd54` alone and in the same stack (`readings/apply-1112.txt`). `r64c.patch` came last: it applies after the nine, before and after phone-register's patch and each of sheet-rows', and alone on `7d760cd54` (`readings/check-r64c.txt`, on its first cut; the test hunk it gained since touches a file no other patch touches).

## What they stack with

The check: each neighbour alone on `88bb811f3`, then each of this lane's patches after it and before it, by `git apply --check` (`readings/stack-check-3.tsv`, 23:44). sheet-rows' `cure.patch` was read as it stood at 23:35, sha256 `ded6d08cf53fb629ecee259bb3255bcf3b4fe98c915389fad73e423c98818672`, kept as `readings/sheet-rows-cure.ded6d08c.patch`; it changed twice during this round (23:17, 23:35), so the check should be rerun on the copy that lands.

- **phone-register's `cure.patch`** (`ae79b66d…`): every patch here applies before and after it. The shared file is `sheet/styles.css` (rows 68 and 71); their hunks are apart.
- **sheet-rows' `cure.patch` and `rows/mb-08.patch`**: rows 85, 203 and 167 conflict in either order. The shared hunks:
  - Row 85, `SheetContent.vue`, the content's outside handlers: sheet-rows adds the wheel listener beside `@pointer-down-outside`, and row 85 widens the outside handler. Also `rows/g-hf-scroll-1.patch` at the same lines.
  - Row 203, `detents/use.ts`, the release toward 0: MB-08 rewrites the release, and row 203 changes it.
  - Row 167, `detents/use.ts`, `startDrag`: MB-08's `takeOver()` at pointerdown, against row 167's arming. Also `rows/g-hs-3.patch`, at the drag's guard line beside it.
- **Over sheet-rows** (cut by `scripts/make-over-3.sh` from the snapshot, by script only):
  - `r85.over-sheet-rows.patch`: keeps sheet-rows' wheel listener and row 85's handler. sheet-rows' sheet suites pass over it (91 of 91).
  - `r167.over-sheet-rows.patch`: the drag, once it begins, takes MB-08's slide over where it stands (`takeOver()` moves into `beginDrag`), and a press that is not yet a drag holds the slide, as MB-08 holds any other press. It amends two of sheet-rows' tests that press and read a drag at once: they now move the press 7 to 10 px first. sheet-rows' sheet suites pass over it (91 of 91).
  - `r203.over-sheet-rows.patch`: adds the spring back after MB-08's hold. Two of sheet-rows' tests fail over it, by design: see the next section.
- **The train stack** (`trees/ov`, `readings/train-stack.txt`): phone-register, the sheet-rows snapshot, the three over cuts and rows 68, 67, 65, 71, 218 and 86 apply in that order. Overlay suites: 271 tests, 269 pass and the two of row 203's ruling fail (`readings/ov-unit.log`); typecheck clean (`readings/ov-typecheck.log`). Chromium at 390 and 1440: every cell of this lane passes on the train (`readings/ov-chromium-*.log`).
- **ports-1112's sheet patches** (49, 55, 56): already in `88bb811f3` (55 and 56 reverse clean; 49 landed as `a91a0fcfa` and was reworked by the 11.1.4 merge), so none applies, alone or beside these. Taken as they stand.

## Row 203 and MB-08

A release toward the edge that the host refuses:
- **Row 203** (Home Assistant's held sheet): springs back to the rung it left, on the next tick, if the sheet is still open.
- **MB-08** (sheet-rows): stays where the finger let it go until the host answers, so a close the host starts later leaves from there at the finger's speed. Its tests "stays where the finger let it go while the host keeps the sheet open" and "leaves from where it was let go, toward the edge, when the host closes later" encode that.

Each serves a real host, and they disagree on a host that answers late. A ruling picks one, or a form of both: spring back when the host refuses at once, and hold when the host defers. glass cannot see a deferral today (`requestClose` returns nothing), so that form would add a return value to the close request, which is an API change for a minor. Until it is ruled, land row 203 without MB-08, or MB-08 without row 203; not both.

## Order

85, 67, 65 with 71, 68, 203, 167, 218, 86 on `88bb811f3` alone. With sheet-rows: sheet-rows' `cure.patch` first, then the three over cuts in place of rows 85, 203 and 167.

## Not reached

Rows 180, 187, 69, 73, 74, 181, 84, 160, 170, 182, 185, 82, 83, 78 to 81, 66, 77 and 189, L6's reads, the two repin-ink routes and ports' second routed item (the ✕ under a host's sticky header, with row 69) have no patch from this round. They go to round 2, or to 11.2.1 where round 2 cannot reach them. Rows 69, 83 and 181 have their roots named in ROOT.md.
