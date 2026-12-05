# atlas's 12-04 relay: landing

Build seat, round 2, 2026-12-04 (`claude-opus-5-5`), written from 23:46 EST by this Mac's clock. One patch lands from this run: G-1's, re-cut this round on its critic's first item. G-2 has no patch of its own; MB-08 carries it (ROOT.md, "G-2"). Round 1's landing is kept as `readings/r2/LANDING-round1.md`.

## The patch

| row | patch | sha256 | files | lines | state |
| --- | --- | --- | --- | --- | --- |
| G-1, opening a dock whose seats fit moves no leading persistent seat | `rows/G-1.patch` | `33a13d4718a2120525fbf393b7c95b8798fa3974f3daf7af56bbfd6153658f86` | `src/components/dock/styles/run.css`, `src/components/dock/composables/dockMorphMeasure.ts`, `src/components/dock/README.md`, `tests/components/custom/dock/dock-persistent-room.browser.test.ts` (new), `tests/components/custom/dock/dockMorphMeasure.test.ts` | +223 −14: run.css +20 −11 (2 rule lines, a selector wrapped over 4, its comment), dockMorphMeasure.ts +10 −2 (one call and its comment, the flag's docblock), README +2 −1, the browser witness +159, the measure case +32 | built and read in both engines; its critic owed |

- **Base:** `release/11.2.0` at `7985347cf7e4c5116e62a9e6245608c1549ab0fc`, read with `git -C ~/Programming/.glass-release-1120 log` at 22:25 and again at 23:30. That is the slider press row `a1f55e7a0` and its ratchet rebind over round 1's `b172fbfed`. `v11.2.0-rc.4` is not tagged. `rows/G-1.patch` is `git diff` of `trees/r2-fix` (an archive of that commit, `docs/` left out) from its root commit to its head. It applies with `git apply` from the repo root.
- **What changed from round 1's cut** (`9ee81f0e`, kept as `readings/r2/G-1-round1.patch`):
  - The room beside the leading region is `max(gap, reserve)` in both postures, and `calc(gap + reserve)` on an open run that can clip (`:not([data-run-fits])`). Round 1 used `max(gap, reserve)` open as well, so a scrolled seat took Enlarge's edge.
  - The trailing region and the vertical dock keep the base's rules. Round 1 changed them, and a fitting run's last seat could then overlap a trailing region by up to 4 px.
  - `capture` publishes the run's fit before it reads the root, so a dock's first open reserves the box it rests in.
  - The witness gains the seam half and the trailing room, and the measure's unit test gains the first-expand case.
- **The commit:** "fix(dock): opening a dock whose seats fit moves no persistent seat". A body in the house's voice: "Beside the leading persistent region the dock kept the family gap while folded and the gap plus the focus ring's reach while open, so a dock that opened grew by that reach, and a dock anchored at its end slid its leading seats from under the pointer. The reach is room for the run's clip, and a run whose seats all fit clips nothing: there the room is now the larger of the gap and the reach, folded and open. A run that can clip keeps the gap between its clip and the region, and the measure reads the dock's fit before its size, so a first open reserves the box the dock rests in."
- **CHANGELOG line for 11.2.0-rc.5 (Fixes, dock):** "A dock whose controls all fit no longer moves its leading persistent controls when it opens: the room between them and the controls is the same folded and open. A dock that never folds rests those controls 4 px nearer its other controls, and a dock whose gap is set under 4 px keeps 4 px beside them while folded."
- **Public surface:** no name added, renamed or removed. At the house geometry every folded dock is unchanged. An open dock whose seats fit keeps the gap beside its leading region, 4 px less than today. A dock whose run scrolls or is cut is unchanged.
- **Ratchet:** about +60 bytes of source CSS less the old rule's selector, and one call in the measure. The release seat rebinds `.bundle-ratchet` with the stack, as for every rc row.

## What it stacks with

Each check is `git apply --cached` in a scratch index read from `trees/r2-base`'s commit, so no work tree is written (`tools/r2/stack.sh`, `readings/r2/stack.txt`, 23:45:58, with every input's sha256 at its foot).

- **Alone:** applies (tree `45582b8e`).
- **The rc.5 queue as it stands:** MB-08 (`sheet-rows/cure.patch`, `5d200f87`), GM-12 (`dock-rail/rows/GM-12.patch`, `d9774934`), atlas-minor's `cure.patch` (`20a8344d`, which is M-5, M-4 and M-11-dialog), the dwell fold (`dock-linger/cure.patch`, `88a75ae8`, rewritten by its lane at 23:45:49), and the touch press (`dock-press-1204/rows/press-1120.patch`, `5d63e5d2`).
  - G-1 last and G-1 first give one tree, `4b0c23f9`.
  - atlas-minor's three rows in place of its `cure.patch` give the same tree.
  - G-1 and GM-12 in either order give one tree, `efd4d748`.
- **Shared files.** GM-12 also changes `run.css`, `dockMorphMeasure.ts` and the README. Its hunks lie away from G-1's: in `run.css` near the cap at 609 to 617 and 648; in `dockMorphMeasure.ts` at `restSize`, after `release` and at the end, none in `capture` or the flag's docblock; and its own README paragraphs. The dwell fold shares the README, in its own paragraphs.
- **The capsule slot's `rows/M-26.patch`.** At 23:45 the file (`6af83e43`) applied nowhere. Its lane rewrote it at 23:48 (`8247dc97`), cut over GM-12, which it needs under it. Read at 00:00:
  - over MB-08 and GM-12, with the rest of the queue and G-1 last or first, it gives one tree, `1d2d2b47`;
  - GM-12, M-26 and G-1 in either order give one tree, `dd07c0ba`.
  
  It changes neither `run.css` nor `capture`, and its `g-dock-lattice.test.ts` hunks pin keyframed radii, not the measure.
- **The rc.5 tree read in the browser** (`trees/r2-rc5fix`) carries the dwell fold's earlier `76f9cfa8`, cut at 22:58 before that lane's rewrite. The dwell fold touches neither the room nor the measure.

## Landing order

G-1 needs no other row and no row waits on it. It lands in rc.5 before or after any row above, once its critic holds. If anything else lands first, the check is `git apply --check rows/G-1.patch` over the head as it then stands.

## Trees

Every tree is under `trees/`, its own git root, with `node_modules` a link to the main checkout's, listed in the tree's `.git/info/exclude`. Sizes are from `du -sk` at 23:46.

| tree | what | size |
| --- | --- | --- |
| `r2-base` | `7985347cf`, `docs/` left out; the scratch index for the stack checks | 29.0 MB |
| `r2-r1` | the base with round 1's cut (`9ee81f0e`) | 27.9 MB |
| `r2-fix` | the base with this patch, as three commits: the CSS cut, the measure call, the call moved above the rest read | 28.0 MB |
| `r2-rc5q` | the base with MB-08, GM-12, atlas-minor's `cure.patch`, the dwell fold (`76f9cfa8`) and the touch press | 28.7 MB |
| `r2-rc5fix` | `r2-rc5q`'s rows with this patch | 28.9 MB |
| `r2-dist` | the witness page built from each | 16.2 MB |

Round 1's trees (`base`, `w1`, `g1`, `mb08`, `rc5`, `rc5g1`, `dist`, `.stack-index`, `.stack-err`, about 190 MB) are still here. This round's removal of them was refused by the session's safety check (ROOT.md, "Deleted"). Every reading from both rounds' trees is taken. The orchestrator or the owner removes them and logs each in `~/.dev-logs/disk-reclaim/DELETED.tsv`.
