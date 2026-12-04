# The capsule slot: landing

Round 1 (build), 2026-12-04. The patch is a `git diff` of `trees/build`'s working tree against its GM-12 commit, cut through a scratch index (ROOT.md, "The base"). Every check below ran on `release/11.2.0` at `908a3d985`, which was the head through this round (read at the start and at the end).

## The patch

| row | patch | sha256 | files | lines | state | lands alone |
| --- | --- | --- | --- | --- | --- | --- |
| M-26, the dock's capsule slot | `rows/M-26.patch` | `729f079658450118ed7e448f759f0360c410cdedaa9251d195d2b25413536ae5` | see below | +1134 −39, 46 hunks | built over GM-12 as read, not landed. Read in Chromium and WebKit (ROOT.md). One item does not hold: on the fold of a run that overflows, the seam steps from the cut corner to the rest corner in the first frame, as the dock without a capsule does (ROOT.md, "What does not hold", 1) | **no**: it needs GM-12 under it |

The files:

- `src/components/dock/GlassDock.vue`;
- `composables/dockMorphMeasure.ts`, `useDockRun.ts` and `useDockState.ts`;
- a new `styles/capsule.css`, and its import in `styles/index.css`;
- `dock/README.md`;
- a new unit test, `tests/components/custom/dock/GlassDock.capsule.test.ts`, and the lattice gate `g-dock-lattice.test.ts`;
- the demo's `demo/stories/dock/routes.ts`, and the new `capsule.vue` and `capsule.stage.vue`.

## What it stacks with

Each check is `git apply --cached --check` in a scratch index over `trees/base`'s two commits: the head archive (`54caf2f`) and the head with GM-12 (`632d342`). No tree was written.

- **GM-12** (`design/dock-rail/rows/GM-12.patch`, `4fea6c25…`, the same bytes as that lane's `cure.patch`) goes under it.
  - M-26 applies on the head with GM-12, and not on the bare head.
  - With M-26 applied, GM-12 no longer reverse-applies. The two are one stack, GM-12 first.
- **The other lanes' patches that touch any of M-26's files** apply neither forward nor in reverse on the head, except `dock-safari/landing-11.1.3.patch`, which reverse-applies (it is in the release). None applies forward on the head with GM-12, so none stacks with M-26 on this release. The rest are each landed in an amended form or cut for another line:
  - dock-frames' `cure-11.1.2.patch` and `cure-release-11.1.2.patch`;
  - the hover lane's `cure.patch` and `press-idle.patch`;
  - dock-safari's `cure.patch`;
  - the M-13 patches (`m1-asks/`) and the M-9 and M-10 patches (`m1-ports/`);
  - the overflow lane's `cure.patch` and `cure-v11.patch`.
- **The surfaces lane's and the sheet lane's patches** share no file with M-26.

**Hunks shared with GM-12** (a hunk whose changed lines meet GM-12's changed lines, in the GM-12 tree's line numbers). All are in `dockMorphMeasure.ts`. Each is where the reduced-motion fade learns the capsule.

| M-26 hunk | lines | what it changes in GM-12's code |
| --- | --- | --- |
| 5 | 729–737 | `carried()` carries the capsule's plate |
| 6 | 749–764 | `first()` records the dock plate's own box and corners, and the capsule plate's paint and look |
| 7 | 810 | the `firstPaint` type gains `capsule` |
| 8 | 911–916 | the fade's old box and corner on a capsule dock |
| 9 | 954–956 | the copies are placed from that corner |
| 10 | 977–978 | glass copies take no shadow on a capsule dock |
| 11 | 1062–1063 | the root keeps its cast on a capsule dock |
| 12 | 1072–1073 | the carried-region loop reads the capsule's plate |
| 13 | 1109–1113 | the capsule plate's copy holds the look it showed, and leaves when the plate hides |

Hunk 16 (line 1347, `anchorPanes()` carrying the capsule's plate with its region) is 2 lines from a GM-12 line and shares none. M-26's other 37 hunks, including every hunk in `GlassDock.vue` (10), `README.md` (1) and `useDockState.ts` (2), are clear of GM-12's changed lines. `useDockState.ts` is not in GM-12 at all.

## Landing order

- **GM-12** lands first, alone, on `908a3d985`, as the dock-rail lane's LANDING.md has it.
- **M-26** lands after it. When GM-12 lands, M-26 is re-cut over the head that holds it and read again there. Its readings in this round are over GM-12 as the dock-rail lane's patch had it at 09:17 (`4fea6c25…`).
- The step in "What does not hold" is the dock's own behaviour carried to the seam. Whether M-26 waits for that cure or lands with it noted is the orchestrator's call.

## Release-note line

For the release that takes it, in the changelog's voice:

- **A dock's capsule.** GlassDock's `#capsule` slot holds one to three seats that sit inside the folded dock. When the dock opens they part from its end into a capsule of their own, `--dock-capsule-gap` (default 0.5rem) away, and when it folds they merge back. The seam rounds first and the gap opens last, on the dock's one spring. A press on a capsule seat is a press inside the dock, so it never folds the dock or moves it. The dock and its capsule are one toolbar under the dock's `aria-label`, with one Tab stop, and the arrow keys cross the gap. Under reduced motion the capsule fades out where it was and in where it is. The root casts the pair's one shadow, and a rule on `.dock-plate` styles both bodies. A dock without the slot is unchanged.
