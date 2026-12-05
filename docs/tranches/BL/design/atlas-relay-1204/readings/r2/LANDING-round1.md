# atlas's 12-04 relay: landing

Build seat, round 1, 2026-12-04 (`claude-opus-5-5`). One patch lands from this round: G-1's. G-2 has no patch of its own; MB-08 carries it (ROOT.md, "G-2").

## The patch

| row | patch | sha256 | files | lines | state |
| --- | --- | --- | --- | --- | --- |
| G-1, opening a dock moves no persistent seat | `rows/G-1.patch` | `9ee81f0e26337db193aff5771cf09154134d05e6d6be05addf618322dd1806a1` | `src/components/dock/styles/run.css`, `src/components/dock/README.md`, `tests/components/custom/dock/dock-persistent-room.browser.test.ts` (new) | +86 −34 (run.css +12 −33 with its comment, README +3 −1, the test +71) | built and read in both engines; its critic owed |

- **Base:** `release/11.2.0` at `b172fbfedf44fcc394e6ac935fb716e2c2da26fb` (rc.4's version commit `0c8e590a6` and its ratchet rebind), read with `git -C ~/Programming/.glass-release-1120 log` at 20:44 and again before each stack check. `v11.2.0-rc.4` is not tagged; the slider press row has not landed. `rows/G-1.patch` is `git diff` of `trees/g1` (an archive of that commit, `docs/` left out) from its root commit to its head; it applies with `git apply` from the repo root.
- **The commit:** "fix(dock): opening a dock moves no persistent seat". A body in the house's voice: "Beside a persistent region the dock kept the family gap while folded and the gap plus the focus ring's reach while open, so every dock that opened grew by that reach and a dock anchored at its end slid its leading seats by it from under the pointer. The room is now the larger of the two, folded and open, in both orientations, so the run's clip still never reaches a persistent seat." A CHANGELOG line for 11.2.0-rc.5: "A dock that opens no longer moves its persistent seats: the room between them and the controls is the same folded and open."
- **Public surface:** none added, renamed or removed. At the house geometry the folded dock is unchanged (the gap, 6 px comfortable and 4 px compact, is never under the 4 px reach), and the open dock is 4 px narrower beside each persistent region. A dock whose gap a site sets under 4 px (a `--dock-local-scale` under 1 on the compact rung) now keeps 4 px folded as well.
- **Ratchet:** CSS only, 21 fewer lines in `run.css`; the package shrinks. The release seat rebinds `.bundle-ratchet` with the stack, as for every rc row.

`trees/rc5g1` was cut with this round's first cut of the patch (`6d43bac4…`), which differs from `rows/G-1.patch` only in the test file's comment (4 lines); its source and its build are the same.

**The head moved at the end of the round.** At 21:32 `release/11.2.0` read `a1f55e7a0` (21:31:50): the slider press row, landed as one commit over `b172fbfed`, five files (`CHANGELOG.md`, `useDockHold.ts`, `slider/styles.css`, the reduce spec, `press-ink.test.ts`; `git diff --stat b172fbfed a1f55e7a0`), `v11.2.0-rc.4` still untagged (`readings/head.txt`). None of the five is a file of `rows/G-1.patch`, so the patch applies on `a1f55e7a0` as it does on `b172fbfed`; the stack checks below already put the slider press row's patch under it.

## What it stacks with

Each check is `git apply --cached` in a scratch index read from `trees/base`'s commit, so no work tree is written (`tools/stack.sh`; `readings/stack-1.txt`, `readings/stack-2.txt`). Hashes as read at 21:03 to 21:15; the inputs are kept under `readings/inputs/` with `readings/inputs.sha256`.

- **Alone:** applies (tree `fdf1d38a`).
- **rc.4's slider press row** (`slider-press/cure.patch`, `48276b44`), **MB-08** (`sheet-rows/cure.patch`, `5d200f87`), **GM-12** (`dock-rail/rows/GM-12.patch`, `d9774934`, the dock-rail lane's round 17 file; it was `c141ea8c` at 20:50) and **atlas-minor's M-5, M-4 and M-11-dialog** (`e127c7d9`, `d19c1a2f`, `cf6dbb29`): G-1 applies after all six and before all six, and both orders give one tree (`5c4f4487`).
- **The live files at 21:15:** the slider press row, MB-08, GM-12, atlas-minor's `cure.patch` (`20a8344d`), the dwell fold's `cure.patch` (`dock-linger`, `e0ab44cc`, a lane still building), then G-1: every one applies (tree `274c1a5f`).
- **Shared files:** GM-12 also changes `run.css` and the README; its hunks lie away from G-1's (the cap and the run near `run.css:609-617`; its own README paragraphs), and the two apply in either order. The capsule slot's `rows/M-26.patch` (`6af83e43`, round 3's cut) applies neither on the base nor over MB-08 and GM-12 (`dockMorphMeasure.ts`), as its own lane records; it needs its re-cut whatever G-1 does. Its one shared file with G-1 is the README: its hunk ends on the line before G-1's, and the two README hunks apply in either order (`readings/stack-2.txt`).

## Landing order

G-1 needs no other row and no row waits on it. It lands in rc.5 before or after any of the rows above, once its critic holds. If anything else lands first, `git apply --check rows/G-1.patch` over the head as it then stands is the check.

## Trees

Every tree is under `trees/`, its own git root, `node_modules` a link to the main checkout's and listed in the tree's `.git/info/exclude`:

| tree | what | used for |
| --- | --- | --- |
| `base` | `b172fbfed`, `docs/` left out | the base, the scratch index |
| `w1` | base + the witness test only | the witness on the base |
| `g1` | base + G-1 | the cure |
| `mb08` | base + MB-08 | G-2 against MB-08 |
| `rc5` | base + the slider press row, MB-08, GM-12 (`d9774934`), M-5, M-4, M-11-dialog | rc.5 as queued, without G-1 |
| `rc5g1` | `rc5` + G-1 | rc.5 with G-1 |
| `dist` | the witness page built from each | the browser cells |

Their readings are taken; the round's deletion of them was refused by the session's permission check, so they stay until the orchestrator or the owner removes them (ROOT.md, "Deleted").
