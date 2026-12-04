# The capsule slot: landing

Round 2 (build), 2026-12-04. The patch is a `git diff` of `trees/cut12`'s working tree against its GM-12 commit (`7955c40`), cut through a scratch index (`tools/cut.sh`; ROOT.md, "The base"). Every check below ran on `release/11.2.0` at `b172fbfed` (rc.4), the head at the start of the round and at its end. Round 1's records are in `r1/`.

## The patch

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| M-26, the dock's capsule slot | `rows/M-26.patch` | `28efbdb683a18a66b523231c9ace6c3f9e67ca61e11c9cc42022c483d5ac82be` | 13 | +1539 −49, 49 hunks | built over GM-12's current row (`5d289cf5…`), not landed. Read in Chromium and Playwright WebKit, light and dark, 390 and 1440, with motion and under reduced motion. The six blocking items of round 1's critique are cured, and every reading in ROOT.md is inside its bound | **no**: it needs GM-12 under it |

The files:

- `src/components/dock/GlassDock.vue`;
- `composables/dockMorphMeasure.ts`, `useDockRun.ts` and `useDockState.ts`;
- a new `styles/capsule.css`, and its import in `styles/index.css`;
- `dock/README.md`, which names the slot, `--dock-capsule-gap` and `data-capsule`;
- two new unit tests, `tests/components/custom/dock/GlassDock.capsule.test.ts` (13 tests) and `dockMorphMeasure.capsule-fade.test.ts` (4), and the lattice gate `g-dock-lattice.test.ts`;
- the demo's `demo/stories/dock/routes.ts`, and the new `capsule.vue` and `capsule.stage.vue`.

The public surface: the `#capsule` slot, the `--dock-capsule-gap` token (default `0.5rem`), and `data-capsule` on the root while the slot is authored. No prop, emit or exposed member is added. `--dock-capsule-px`, `--dock-capsule-reach`, `--dock-capsule-clip` and `--dock-capsule-corner` are the dock's own inline lengths, written and cleared by the measure for `capsule.css`, as `--dock-morph-origin` is.

## What it stacks with

`tools/stack.sh`, in scratch indexes over `trees/base12`'s two commits: the head archive (`6a5f3d1`) and the head with GM-12 (`8a96826`). The list is `readings/r2/stack.txt`.

- **GM-12** (`design/dock-rail/rows/GM-12.patch`, `5d289cf5…`, the same bytes as that lane's `cure.patch`) goes under it.
  - M-26 applies on the head with GM-12, and not on the bare head.
  - With M-26 applied, GM-12 no longer reverse-applies. The two are one stack, GM-12 first.
  - M-26 also applies over GM-12's previous row (`4fea6c25…`, round 11's), which round 1 was cut over: no hunk of this round touches the lines GM-12 changed between the two rows (the region copy's animations).
- **The other lanes' patches that share a file with M-26** (21, besides GM-12's own two copies) apply forward on neither the head with GM-12 nor that head with M-26. `dock-safari/landing-11.1.3.patch` reverse-applies with M-26 on (it is in the release). The rest are landed in an amended form or cut for another line: dock-frames' two, the hover lane's two, dock-safari's `cure.patch`, the M-13, M-9 and M-10 patches, and the overflow lane's eight.
- **The patches that apply forward on the head with GM-12**, the sheet lane's `cure.patch` (`631a185f…`, the same bytes as its `rows/mb-08.patch`), `blob-1112/row-122.patch` and the surfaces lane's `lf2.patch` and `r64c.patch`, share no file with M-26 and still apply with M-26 on. M-26 applies over the head with GM-12 and the sheet lane's `cure.patch`.

**Hunks shared with GM-12** (`tools/shared.py`): a hunk whose removed lines, or the lines either side of its insertion, are lines GM-12 added, in the GM-12 tree's line numbers. All are in `dockMorphMeasure.ts`. The numbers are that file's own hunks, 1 to 18, with the patch-wide number after them; GlassDock.vue's and README.md's hunks meet none of GM-12's lines.

| file hunk (patch) | GM-12 tree lines | what it changes in GM-12's code |
| --- | --- | --- |
| 1 (15) | 185–192 | `clipOut` cuts a list of overlaps, not one |
| 7 (21) | 763–767 | `first()` reads the pair (`pairOf`) and the seam's corner as the morph arms |
| 8 (22) | 809–810 | the `firstPaint` type gains `pair` |
| 9 (23) | 911–921 | beside a capsule, the fade's old box is the dock plate's and its copies are placed from the root's padding corner |
| 10 (24) | 954–964 | `place()` uses that corner; `copy()` gains the shadow-only `cast` part |
| 11 (25) | 977–982 | beside a capsule the glass copies take no shadow; the cast copy draws the shadow alone |
| 12 (26) | 1001–1002 | a change back finds the cast at the root's box and the glass at either body's |
| 13 (27) | 1014–1015 | a returning cast plays back to full |
| 14 (28) | 1032–1063 | the bodies' overlaps, each held by one copy; the capsule's plate copies; the pair's cast copies |
| 15 (29) | 1197–1198 | the fade's end restores the capsule's plate |

Two more are within 3 lines of a GM-12 line and share none: hunk 6 (patch 20, line 714, the `firstCorner` state) and hunk 18 (patch 32, line 1363, the run's clip and the seam corner's write at the end of `anchorPanes()`). The region loop, where GM-12's current row changed the copies' animations, is untouched. M-26's other 37 hunks are clear of GM-12's changed lines. `useDockRun.ts`, `useDockState.ts` and the tests are not in GM-12 at all.

## Landing order

- **GM-12** lands first, alone, on `b172fbfed`, as the dock-rail lane's LANDING.md has it.
- **M-26** lands after it. When GM-12 lands, M-26 is re-cut over the head that holds it and read again there. Its readings in this round are over GM-12 as the dock-rail lane's patch had it at 10:48 (`5d289cf5…`).

## Release-note line

For the release that takes it, in the changelog's voice:

- **A dock's capsule.** `GlassDock`'s `#capsule` slot holds one to three seats that sit inside the folded dock. When the dock opens they part from its end into a capsule of their own, `--dock-capsule-gap` (default `0.5rem`) away, and when it folds they merge back: the seam rounds first and the gap opens last, on the dock's one spring. A press on a capsule seat is a press inside the dock, so it never folds the dock or moves it. The dock and its capsule are one toolbar under the dock's `aria-label`, with one Tab stop, and the arrow keys cross the gap. Under reduced motion each body's glass fades out where it stood and in where it stands, held at full strength where it covers the same place before and after, and the pair's shadow fades from its old outline to its new one. While the slot is authored the root carries `data-capsule`. The root casts the pair's one shadow, and a rule on `.dock-plate` styles both bodies. A dock without the slot is unchanged.
