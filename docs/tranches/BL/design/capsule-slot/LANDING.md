# The capsule slot: landing

Round 4 (build), 2026-12-04 to 12-05. The patch is a `git diff` of `trees/r4`'s working tree against its GM-12 commit (`563c7aa`), cut through a scratch index (`tools/cut.sh`). `trees/r4` is a `git archive` of `release/11.2.0` at `7985347cf` (the `v11.2.0-rc.4` tag), docs/ left out, with GM-12's final row committed on it (deleted once read; ROOT.md, "Trees"). Round 3's records and patch are in `r3/`, round 2's in `r2/`, round 1's in `r1/`.

## The patch

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| M-26, the dock's capsule slot | `rows/M-26.patch` | `744e3df20877e8830d0a6393b655d27151a7a59ea443f46064821316a965046f` | 13 | +1601 −51, 49 hunks | re-cut over `release/11.2.0` at `7985347cf` with GM-12's final row (`d9774934…`) under it; not landed. The static veil under reduced motion is cured in the capsule's own hold. Every reading of this round is in its bounds, in Chromium and Playwright WebKit, but one at the capture's floor: by night a static veil's change of 1.6 levels or less moves in steps under one 8-bit level, each over a third of it (ROOT.md, "What does not hold", 1) | **no**: it needs GM-12 under it |

**The two rows under it**, by sha256:

- `release/11.2.0` at `7985347cf7e4c5116e62a9e6245608c1549ab0fc`, read with `git -C ~/Programming/.glass-release-1120 log` at the start of the round and at its end.
- GM-12: `design/dock-rail/rows/GM-12.patch`, `d9774934a93c6046714f6ac4142b40540364d77afc737d387d673921525caa33`, the same bytes as that lane's `cure.patch`, kept as read in `readings/r4/GM-12.as-read.patch`.

**Against round 3's patch** (`r3/rows/M-26.patch`, `6af83e43…`):

- **The re-cut over GM-12's final row.** `dockMorphMeasure.ts` merged three ways (round 3's GM-12 as the base, GM-12's final row as one side, round 3's tree as the other) and met seven places, the seven the dock-rail lane's LANDING.md names. Each is taken as that lane's table says:
  - the read lifts the capsule plate's stand-down beside the plate's, after `shadowBack(root)`;
  - `copy()` keeps the cast part and writes the veil's tier on every copy;
  - a returning copy, the cast's included, takes GM-12's `fadeIn(el, from)` (M-26 no longer changes that line);
  - the overlap loop over each pair of bodies keeps GM-12's tier clause;
  - each hold eases the veil's tier on `--dock-t` (B1, below);
  - the stand-down is `visibility: hidden` on both plates, then GM-12's own two lines (the root's own shadow kept, then `none !important`), then the pair's cast, faded with `fadeOut(castOut)` and `fadeIn(castIn)`;
  - the fade's end lifts both plates' `visibility`, then GM-12's `shadowBack(root)`.
  The patch adds no `root.style.removeProperty("box-shadow")` and no `box-shadow: none` on the root without its priority.
- **The static veil (B1).** `bodyOf` records each body's `--dock-expand-t` with its colours. Each side of an overlap carries it on `--dock-t`, and each hold sets `--dock-expand-t: var(--dock-t)` and eases `--dock-t` from the leaving body's tier to the entering one's. A leaving capsule copy keeps the tier it painted through `copy()`'s look.
- **The capsule plate's opacity stays the host's.** Its copies are marked (`ofCapsule`) and take the capsule plate's opacity when they are made and on every frame (`follow`), as GM-12's plate copies take the dock plate's.
- **`--dock-capsule-corner` is gone.** The fold's armed corner is written over `--_dock-capsule-corner` in the root's own style for the fold's length and cleared by `release()`, and the rule's own value is `var(--dock-cap-rest)`, so no host value is read.
- **The README.** A background or backdrop filter on `.glass-dock .dock-plate` paints both bodies; the bullet now says the child form `.glass-dock > .dock-plate` reaches the dock's own plate and not the capsule's. The placement bullet drops `justify-content: flex-end`: `display: flex` on the wrapper and `margin-inline: auto 0` on `.glass-dock`. The demo's end rule and snippet drop it too.
- **The measure's publish of the capsule's size** moved two lines up `capture()`, above `const a = axis.value`, so it no longer sits between the two lines the atlas relay's G-1 inserts after. The two now apply in either order.
- **The fade's unit test** reads the fade's strength from the `opacity()` filter, the capsule plate's stand-down as `visibility`, and the stylesheet's folded `visibility` in place of an inline one. It gains: the cast's start strengths (1 and 0), the stand-down's `important` priority, each hold's `--dock-t` keyframes, a leaving capsule copy's tier, and a case where the dock's own `box-shadow` and each plate's own opacity stay the host's.

The files:

- `src/components/dock/GlassDock.vue`;
- `composables/dockMorphMeasure.ts`, `useDockRun.ts` and `useDockState.ts`;
- a new `styles/capsule.css`, and its import in `styles/index.css`;
- `dock/README.md`, which names the slot, `--dock-capsule-gap`, `data-capsule`, the edge tokens a host colours both bodies' edges with, and which plate selectors reach which body;
- two new unit tests, `tests/components/custom/dock/GlassDock.capsule.test.ts` (13 tests) and `dockMorphMeasure.capsule-fade.test.ts` (5), and the lattice gate `g-dock-lattice.test.ts`;
- the demo's `demo/stories/dock/routes.ts`, and the new `capsule.vue` and `capsule.stage.vue`.

The public surface: the `#capsule` slot, the `--dock-capsule-gap` token (default `0.5rem`), and `data-capsule` on the root while the slot is authored. No prop, emit or exposed member is added. The three edge tokens the README names are the dock's own at the head; the patch does not add or change them. `--dock-capsule-px`, `--dock-capsule-reach` and `--dock-capsule-clip` are the dock's own inline lengths, written and cleared by the measure, as `--dock-morph-origin` is: the first always written while the slot is authored, the other two only read under `[data-morphing]`.

## What it stacks with

`tools/stack.sh` and `tools/stack-rc5.sh`, in scratch indexes over `trees/r4`'s two commits: the head archive (`144d116`) and the head with GM-12 (`563c7aa`). The lists are `readings/r4/stack.txt` and `readings/r4/stack-rc5.txt`.

- **GM-12** goes under it. M-26 applies on the head with GM-12, and not on the bare head. With M-26 applied, GM-12 no longer reverse-applies: the two are one stack, GM-12 first.
- **The rc.5 queue as it stands**: MB-08 (`sheet-rows/cure.patch`, `5d200f87…`), GM-12, atlas-minor's `cure.patch` (`20a8344d…`), the dwell fold (`dock-linger/cure.patch`, `88a75ae8…`), the touch press (`dock-press-1204/rows/press-1120.patch`, `bb4a4d2b…`) and the atlas relay's G-1 (`atlas-relay-1204/rows/G-1.patch`, `33a13d47…`). With M-26 last, right after GM-12, or between the touch press and G-1, nothing fails, and all three orders give one tree (`d9bfaa6d`). GM-12 with G-1 and M-26 in either order gives one tree (`14b36a9e`), and so does GM-12 with the dwell fold and M-26 (`4a031b18`).
  - G-1 and the dwell fold share files with M-26 (G-1 the README and `dockMorphMeasure.ts`; the dwell fold the README and `useDockState.ts`), each in hunks of its own.
- **The patches that apply forward on the head with GM-12 and share no file with M-26** still apply with M-26 on: the blob lane's `row-122.patch`, the touch press's two rows, the sheet lane's `cure.patch` and `rows/mb-08.patch`, and the surfaces lane's `lf2.patch` and `r64c.patch`.
- **The other lanes' patches that share a file with M-26** apply forward on neither base, as in round 3: dock-frames' two, the hover lane's two, dock-safari's `cure.patch`, the M-13, M-9 and M-10 patches and the overflow lane's eight. `dock-safari/landing-11.1.3.patch` reverse-applies with M-26 on (it is in the release).

**Hunks shared with GM-12** (`tools/shared.py`, `readings/r4/shared.txt`): a hunk whose removed lines, or the lines either side of its insertion, are lines GM-12 added, in the GM-12 tree's line numbers. All are in `dockMorphMeasure.ts`. The numbers are that file's own hunks, 1 to 18, with the patch-wide number after them. GlassDock.vue's and README.md's hunks meet none of GM-12's lines. GM-12's hand-off (its `facesOf`, `ownFilters`, `letGo` and the region loop) is met by none.

| file hunk (patch) | GM-12 tree lines | what it changes in GM-12's code |
| --- | --- | --- |
| 1 (15) | 185–192 | `clipOut` cuts a list of overlaps, not one |
| 7 (21) | 777–781 | `first()` reads the pair (`pairOf`) and the seam's corner as the morph arms |
| 8 (22) | 832–833 | the `firstPaint` type gains `pair` |
| 9 (23) | 970–980 | beside a capsule the fade's old box is the dock plate's, its copies are placed from the root's padding corner, and the read lifts the capsule plate's stand-down after `shadowBack(root)` and the plate's |
| 10 (24) | 1023–1034 | `place()` uses that corner; `copy()` gains the shadow-only `cast` part |
| 11 (25) | 1050–1055 | beside a capsule the glass copies take no shadow; the cast copy draws the shadow alone |
| 12 (26) | 1074–1075 | a change back finds the cast at the root's box and the glass at either body's |
| 13 (27) | 1112–1146 | the bodies' overlaps, each held by one copy whose ink and veil's tier ease on `--dock-t`; the capsule plate's copies at its opacity; the capsule plate's stand-down beside the plate's; the pair's cast copies |
| 14 (28) | 1276–1279 | each frame the capsule plate's copies take its opacity |
| 15 (29) | 1288–1289 | the fade's end lifts the capsule plate's stand-down, before `shadowBack(root)` |

Two more are within 3 lines of a GM-12 line and share none: hunk 6 (patch 20, line 714, the `firstCorner` state and the `ofCapsule` set) and hunk 18 (patch 32, line 1455, the run's clip and the seam corner's write at the end of `anchorPanes()`). M-26's other 37 hunks are clear of GM-12's lines. `useDockRun.ts`, `useDockState.ts` and the tests are not in GM-12 at all.

## Landing order

- **GM-12** lands first, alone, in rc.5, over `release/11.2.0` as it then stands, as the dock-rail lane's LANDING.md has it.
- **M-26** lands after it. If anything else lands between, `git apply --check rows/M-26.patch` over the head as it then stands is the check; over every order of the rc.5 queue read here it applies.
- **The bundle ratchet.** M-26 adds a stylesheet and script to the package, so the release's `.bundle-ratchet` (3178230 bytes at `7985347cf`) takes a rebind when M-26 lands, after GM-12's own. I did not measure the packed size.

## Release-note line

For the release that takes it, in the changelog's voice:

- **A dock's capsule.** `GlassDock`'s `#capsule` slot holds one to three seats that sit inside the folded dock. When the dock opens they part from its end into a capsule of their own, `--dock-capsule-gap` (default `0.5rem`) away, and when it folds they merge back: the seam rounds first and the gap opens last, on the dock's one spring. A press on a capsule seat is a press inside the dock, so it never folds the dock or moves it. While every child of the run and of the capsule is a declared seat, the dock and its capsule are one toolbar under the dock's `aria-label`, with one Tab stop, and the arrow keys cross the gap. Under reduced motion each body's glass fades out where it stood and in where it stands, held at full strength where it covers the same place before and after, its tint and a static dock's veil easing across, and the pair's shadow fades from its old outline to its new one. While the slot is authored the root carries `data-capsule`. A background or backdrop filter on `.glass-dock .dock-plate` paints both bodies (`.glass-dock > .dock-plate` reaches the dock's own); their edge takes its colour and width from `--dock-plate-expanded-border`, `--dock-plate-collapsed-border` and `--dock-plate-border-width` on the dock, so the edges at the seam fade with it. The root casts the pair's one shadow. A dock without the slot is unchanged.
