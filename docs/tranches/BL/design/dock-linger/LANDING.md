# The dock's dwell fold: landing (BUILD round 2)

Seat: claude-opus-5-5, BUILD round 2 of the dwell-fold row for 11.2.0-rc.5, 2026-12-04 from 23:05 to 01:17 on 12-05 by this Mac's clock. Nothing on any branch was changed, staged or committed. The cause, the cure and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `88a75ae8c32ff9b039fea6a8fc9ef2064477fe6af3d0b01898f6556f827648ab` | 32,802 | release/11.2.0 at `7985347cf` (`v11.2.0-rc.4`), with the sheet lane's MB-08 (`sheet-rows/cure.patch`, `5d200f87…`) and then atlas-minor's rows (`atlas-minor/cure.patch`, `20a8344d…`: M-5, M-4 and M-11-dialog) applied in that order |

Round 1's patch (`76f9cfa8…`) is replaced whole. `git apply` from the repo root. It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (7; 465 lines in, 84 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+86 −26): the dwell, `linger()`, `focusRests()`, and the wait each caller schedules (`ROOT.md`, "The cure").
- `src/components/dock/README.md` (+10 −4): the fold paragraph, which now says keyboard focus resting in the dock holds it. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads.
- `src/components/dock/composables/useDockShellProps.ts` (+2 −2): one comment that named "one idle window for every dock".
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+351): new, the unit test of the rule (17 cases), including the critic's four edges and the two guards on `focusRests()`.
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.

Against round 1's patch the change is three files: `useDockState.ts` (+31 −21), `README.md` (+7 −6) and the unit file (+213 −29).

## The base, as read

`release/11.2.0` read `7985347cf7e4c5116e62a9e6245608c1549ab0fc` at 23:06, 23:46 and 01:00, in both `~/Programming/.glass-release-1120`'s HEAD and the main checkout's `release/11.2.0` ref. That is the slider press row's bundle-ratchet rebind, and `v11.2.0-rc.4` was tagged on it at 23:03. The trees, each its own git root with `node_modules` a link to the main checkout (`tools/r2/tree.sh`), are:
- `trees/r2b0`: `git archive 7985347cf` without `docs/`, then MB-08 and atlas-minor's rows committed (tree `ec6e49af`);
- `trees/r2`: the same with the cure.

The round's trees (`r2`, `r2b0`, and the stack's `r2stk`) were deleted once their readings were taken, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`; `tools/r2/` remakes them. If the head has moved when this lands, check `cure.patch` over it with `git apply --check` first.

## The stack

Read in a scratch tree cut from `7985347cf` (`tools/r2/stack.sh`; `readings/r2-stack.log`), at 00:53 on 12-05, with each patch at the sha below. Three neighbouring patches were re-cut in their lanes during the round: M-26 (from `6af83e43`), the touch-press row (from `5d63e5d2`) and G-1 (from `865e30a9`). The earlier read against those is kept in `readings/r2-stack-2345.log` and `r2-unit-stack-2345.log`. Its one unit failure (`g-dock-lattice.test.ts`, a source-text check on `dockMorphMeasure.ts`) came from G-1's earlier cut. With the cure reversed it still failed, and with G-1's current cut it passes in every order.

| patch | sha256 (16) | before the cure | after the cure |
| --- | --- | --- | --- |
| dock-rail `rows/GM-12.patch` | `d9774934a93c6046` | applies on MB-08, and on MB-08 with atlas-minor's rows; the cure applies over MB-08, GM-12, M-26 and atlas-minor | applies over the cure; on rc.5's order with the cure, both the cure and GM-12 reverse |
| capsule-slot `rows/M-26.patch` (its re-cut) | `744e3df20877e883` | applies whole on MB-08 with GM-12, which it is cut on; the cure applies over MB-08, GM-12, M-26 and atlas-minor. Without GM-12 its `dockMorphMeasure.ts` hunks fail at 182, a file the cure does not touch | applies whole after the cure and GM-12. Cure first, then GM-12 and M-26, gives the same tree as rc.5's order (`9fcef37b`); there both the cure and M-26 reverse |
| sheet-rows `cure.patch` (MB-08) | `5d200f87f8275a43` | under the cure | no shared file |
| atlas-minor `cure.patch` | `20a8344d45f72f46` | under the cure | no shared file |
| dock-press-1204 `rows/press-1120.patch` (the touch-press row) | `bb4a4d2bdb597253` | applies on the cure's base | applies over the cure and over rc.5's order with it; no shared file (it touches `useDockClickIntegrity.ts` and the keepalive test) |
| atlas-relay-1204 `rows/G-1.patch` (in its lane) | `33a13d4718a21205` | applies on the cure's base | applies over the cure and over rc.5's order with it (the README, other paragraphs) |

**The order in rc.5** (atlas-minor's LANDING: MB-08, GM-12, M-26, M-5, M-4, M-11-dialog). This row lands after all of them. The full stack is rc.5's order with the cure, then the touch-press row and G-1 (`fullW`, tree `d9bfaa6d`). On it, the dock folder and the 18 other files that mount a dock pass (57 files, 542 tests, 2 expected fails, 1 skipped; `readings/r2-unit-stack.log`), and the src type check is clean (`readings/r2-tsc-src-stack.log`).

**M-26 shares `onPressStart` with this patch.** This patch now changes only one comment word there ("an armed wait starts again from it") and leaves 11.2.0's `scheduleCollapse()` call as it was. M-26's hunk below it applies either way. Two pieces of M-26's wording need fixing when both land: its `onPressStart` comment ("the pointer that leaves after it takes the idle window, never the fold at once") and its capsule test's title ("takes the idle window, not the fold at once"). With this row the leave takes the linger, 400 ms in that test. The test reads the dock 300 ms after the leave and passes on the stack. The code is right either way, since the press only decides whether the leave folds at once. The wording is M-26's to change, or the landing commit's.

## The bundle ratchet

Not measured. The cure adds about 30 lines of code to `useDockState.ts` and one function to `constants.ts`, so the packed figure grows by a few hundred bytes. The commit that lands it measures the tree it lands, as the rc.4 rebind did.

## Semver

A fix in a minor's candidate. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, a press dock, and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are), so only the unit tests that mount the composable pass it, and they read as before.

## For the changelog (11.2.0-rc.5)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that folds, it now waits half the time they spent inside it since it opened, at least 0.4 s and at most six seconds, then folds. Every dock waited six seconds before. A pointer that sweeps past folds the dock about 0.4 s after it leaves, and a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, the time inside adds up across returns, and focus in a menu or popover the dock opened counts as time inside. A pointer resting on the dock holds it open, and keyboard focus resting in it now does too, so a dock no longer folds out from under the keyboard. The focus a click leaves on a button doesn't hold it. When the last hold on a dock someone has used lets go with the pointer and focus gone, the wait starts then, where it waited 0.8 s and then six seconds. Escape or a press outside still folds it at once. A dock that opens on a press, and a dock mounted `"open"` that no pointer or focus has reached, keep the six-second window, which is also the longest wait.
