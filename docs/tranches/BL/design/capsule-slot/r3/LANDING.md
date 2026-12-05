# The capsule slot: landing

Round 3 (build), 2026-12-04. The patch is a `git diff` of `trees/r3`'s working tree against its GM-12 commit (`0175282`), cut through a scratch index (`tools/cut.sh`; ROOT.md, "The base"). Every check below ran on `release/11.2.0` at `b172fbfed` (rc.4), the head at the start of the round and at its end. Round 1's and round 2's records are in `r1/` and `r2/`.

## The patch

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| M-26, the dock's capsule slot | `rows/M-26.patch` | `6af83e433916aaed8363953de8207b9ff4a0f50afff718d98d609ab80bdb8041` | 13 | +1545 −49, 49 hunks | built over GM-12's current row (`5d289cf5…`), not landed. Round 2's patch with the README's advice to hosts rewritten; every other byte is round 2's. This round's readings are in Chromium and Playwright WebKit, light and dark, 390 and 1440, with motion and under reduced motion. All are inside their bounds but one. In the static backdrop mode under reduced motion, by day, a body's veil changes tier on the change's first frame (ROOT.md, "The static veil"). That is GM-12's fade, which the capsule's hold inherits. Its cure is the dock-rail lane's, and M-26 takes the same addition when it is re-cut over it | **no**: it needs GM-12 under it |

**Against round 2's patch** (`r2/rows/M-26.patch`, `28efbdb6…`), only the README's one hunk changed. The `diff` of the two patches is that hunk's body, its header (`+100,40` to `+100,46`) and its `index` line. Every byte of script, style, test and demo is round 2's. The README's capsule section now:

- says a background or a backdrop filter a host writes on `.dock-plate` paints both bodies;
- names the dock's edge tokens, `--dock-plate-expanded-border`, `--dock-plate-collapsed-border` and `--dock-plate-border-width`, as the way to colour and size the edge on `.glass-dock`, and says a `border` or `border-color` on `.dock-plate` overrides the seam's fade, from an expand's first frame to a fold's last;
- says the root casts one shadow for the pair, so a host's `box-shadow` goes on `.glass-dock`. The line that offered a shadow on `.dock-plate` is gone.

The files:

- `src/components/dock/GlassDock.vue`;
- `composables/dockMorphMeasure.ts`, `useDockRun.ts` and `useDockState.ts`;
- a new `styles/capsule.css`, and its import in `styles/index.css`;
- `dock/README.md`, which names the slot, `--dock-capsule-gap`, `data-capsule` and the edge tokens a host colours both bodies' edges with;
- two new unit tests, `tests/components/custom/dock/GlassDock.capsule.test.ts` (13 tests) and `dockMorphMeasure.capsule-fade.test.ts` (4), and the lattice gate `g-dock-lattice.test.ts`;
- the demo's `demo/stories/dock/routes.ts`, and the new `capsule.vue` and `capsule.stage.vue`.

The public surface: the `#capsule` slot, the `--dock-capsule-gap` token (default `0.5rem`), and `data-capsule` on the root while the slot is authored. No prop, emit or exposed member is added. The three edge tokens the README now names are the dock's own at the head (dock.css and shell.css); the patch does not add or change them. `--dock-capsule-px`, `--dock-capsule-reach`, `--dock-capsule-clip` and `--dock-capsule-corner` are the dock's own inline lengths, written and cleared by the measure for `capsule.css`, as `--dock-morph-origin` is.

## What it stacks with

`tools/stack.sh`, in scratch indexes over `trees/r3`'s two commits: the head archive (`021ed79`) and the head with GM-12 (`0175282`). The list is `readings/r3/stack.txt`.

- **GM-12** (`design/dock-rail/rows/GM-12.patch`, `5d289cf5…`, the same bytes as that lane's `cure.patch`) goes under it.
  - M-26 applies on the head with GM-12, and not on the bare head.
  - With M-26 applied, GM-12 no longer reverse-applies. The two are one stack, GM-12 first.
- **The other lanes' patches that share a file with M-26** (21, besides GM-12's own two copies) apply forward on neither the head with GM-12 nor that head with M-26. `dock-safari/landing-11.1.3.patch` reverse-applies with M-26 on (it is in the release). The rest are landed in an amended form or cut for another line: dock-frames' two, the hover lane's two, dock-safari's `cure.patch`, the M-13, M-9 and M-10 patches, and the overflow lane's eight.
- **The patches that apply forward on the head with GM-12** share no file with M-26 and still apply with M-26 on:
  - `slider-press/cure.patch` (`b83fefdf…`);
  - the sheet lane's `cure.patch` (`5d200f87…`, the same bytes as its `rows/mb-08.patch`; it was `631a185f…` in round 2);
  - `blob-1112/row-122.patch`;
  - the surfaces lane's `lf2.patch` and `r64c.patch`.

**Hunks shared with GM-12** (`tools/shared.py`, `readings/r3/shared.txt`): a hunk whose removed lines, or the lines either side of its insertion, are lines GM-12 added, in the GM-12 tree's line numbers. All are in `dockMorphMeasure.ts`. The numbers are that file's own hunks, 1 to 18, with the patch-wide number after them. GlassDock.vue's and README.md's hunks meet none of GM-12's lines; this round's README change is in the capsule section, which GM-12 does not touch.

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
- **M-26** lands after it. When GM-12 lands, M-26 is re-cut over the head that holds it and read again there. Its readings are over GM-12 as the dock-rail lane's patch has had it since 10:48 (`5d289cf5…`).
- **The static veil.** When the dock-rail lane makes GM-12's fade keep a static plate's veil, M-26's hold of the capsule's plate (file hunk 14, patch hunk 28, which names the two properties it eases) takes the same addition in that re-cut.
- **The bundle ratchet.** M-26 adds a stylesheet and script to the package, so the release's `.bundle-ratchet` (3177153 bytes at `b172fbfed`) takes a rebind when M-26 lands, after GM-12's own. I did not measure the packed size.

## Release-note line

For the release that takes it, in the changelog's voice:

- **A dock's capsule.** `GlassDock`'s `#capsule` slot holds one to three seats that sit inside the folded dock. When the dock opens they part from its end into a capsule of their own, `--dock-capsule-gap` (default `0.5rem`) away, and when it folds they merge back: the seam rounds first and the gap opens last, on the dock's one spring. A press on a capsule seat is a press inside the dock, so it never folds the dock or moves it. The dock and its capsule are one toolbar under the dock's `aria-label`, with one Tab stop, and the arrow keys cross the gap. Under reduced motion each body's glass fades out where it stood and in where it stands, held at full strength where it covers the same place before and after, and the pair's shadow fades from its old outline to its new one. While the slot is authored the root carries `data-capsule`. A background or backdrop filter on `.dock-plate` paints both bodies; their edge takes its colour and width from `--dock-plate-expanded-border`, `--dock-plate-collapsed-border` and `--dock-plate-border-width` on the dock, so the edges at the seam fade with it. The root casts the pair's one shadow. A dock without the slot is unchanged.
