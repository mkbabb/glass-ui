# The dock's dwell fold: landing (BUILD round 3)

Seat: claude-opus-5-5, BUILD round 3 of the dwell-fold row for 11.2.0-rc.5, 2026-12-05 from 01:58 to 03:15 by this Mac's clock. Nothing on any branch was changed, staged or committed. The cause, the cure and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `7ab178e10142c847275a58cb44d2ba2ddad6b6a46b4d3b967ae6adb01df0903b` | 36,413 | release/11.2.0 at `76414be25` and at `90cb12268`, as it stands, with nothing applied first |

Round 2's patch (`88a75ae8…`) is replaced whole. It no longer needs MB-08 or atlas-minor's rows applied first, because they are in the head now. `git apply` from the repo root. It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (8; 494 lines in, 88 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+92 −29): the dwell, `linger()`, `focusRests()`, the wait each caller schedules, the one-line `onFocusIn` change, and M-26's comment (`ROOT.md`, "The cure").
- `src/components/dock/README.md` (+12 −3): the fold paragraph. It says keyboard focus resting in the dock holds it, and what a menu or popover of its own does when a mouse closes it off the dock. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads.
- `src/components/dock/composables/useDockShellProps.ts` (+4 −3): two comments, one that named "one idle window for every dock" and the `expandOn` prop's.
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+369): new, the unit test of the rule (18 cases).
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.
- `tests/components/custom/dock/GlassDock.capsule.test.ts` (+1 −1): M-26's case title, "takes the linger" for "takes the idle window".

Against round 2's patch the change is five files:
- `useDockState.ts` (+6 −3): the `onFocusIn` line with its comment, and M-26's comment;
- `README.md` (+8 −5: four new lines and the rewrap of the paragraph's last four);
- `useDockShellProps.ts` (+2 −1);
- the rule file (+18, the B3 case);
- the capsule test (+1 −1).

## The base, as read

`release/11.2.0` read `76414be257859d5d4ad37395c4491c8136cb92d5` at 01:58, in `~/Programming/.glass-release-1120`'s HEAD and the main checkout's ref. That head carries rc.5's first six rows: MB-08 (`6c1f96f17`), GM-12 (`a763218bb`), M-26 (`a3201a55f`) and atlas-minor's three (`a3ef59df9`, `4db900890`, `76414be25`). The round's trees were cut from it (`tools/r3/tree.sh`).

At 02:29 it read `90cb12268c26f1bea45c0780ffb973c533723d79`, the touch-press row, which changes `useDockClickIntegrity.ts` and its keepalive test and nothing this patch touches. The patch applies there unchanged, and the stack below and its units were read on it. At 03:11 it still read `90cb12268`, in both places. If the head has moved again when this lands, check `cure.patch` over it with `git apply --check` first.

## The stack

Read in `trees/r3stk`, cut from `90cb12268` (`tools/r3/stack.sh`; `readings/r3/stack-90cb12268-final.log`), at 03:09, with each patch at the sha below. GM-12's and M-26's patches are read as they landed, with `git show` on the release checkout.

| row | patch | sha256 (16) | how it stacks with the cure |
| --- | --- | --- | --- |
| GM-12, the reduced fold's fade | landed, `a763218bb` | – | Under the cure. It shares one file, `README.md`, in other paragraphs. GM-12's README hunks reverse under the cure, and the cure applies with them reversed. GM-12 as a whole does not reverse on the head, with or without the cure, because M-26 sits on its `dockMorphMeasure.ts:121`; that is M-26's, not this patch's. (Round 2's line said GM-12 reverses on rc.5's order with the cure. That held only with M-26's two shared files.) |
| M-26, the capsule | landed, `a3201a55f` | – | Under the cure, which must land after it. The cure rewrites M-26's `onPressStart` comment and its capsule case title, so on the head without M-26's three shared files the cure fails at `useDockState.ts:504`. Under the cure, M-26's `useDockState.ts` and capsule-test hunks do not reverse; its README hunks do. M-26 whole reverses on the head without the cure. |
| the touch-press row | landed, `90cb12268` | – | Under the cure; no shared file. |
| MB-08 and atlas-minor's rows | landed | – | Under the cure; no shared file. |
| the shadow-root menu | `menu-shadow-1204/rows/menu-shadow-1120.patch` | `524249bfc8bcd021` | No shared file (it touches the overlay's `leaving-popper.ts` and `outside.ts`, `DialogContent.vue`, `SheetContent.vue` and their tests). It applies before the cure and after it, and both orders give the same tree. |
| the run mark | `run-mark-1205/rows/r68-1-1120.patch` | `bee5177321d8f4c2` | No shared file. It applies before the cure and after it, and both orders give the same tree. |
| the caption floor | `run-mark-1205/rows/gr-1-1120.patch` | `9f4c92d59559d64e` | No shared file. It applies before the cure and after it, and both orders give the same tree. |

**The full stack**: `90cb12268`, the cure, the shadow-root menu, the run mark and the caption, in that order, tree `af687b64`. Each of the three rows in review reverses on it, and so does the cure. On it, the dock folder and the 18 other files that mount a dock pass (57 files, 544 passed, 2 expected fails, 1 skipped; `readings/r3/unit-dock-stack.log`), and the src type check is clean (`readings/r3/tsc-src-stack.log`). The three rows in review were still in their lanes when read, and their patches may be re-cut: the shadow-root menu's was re-cut during this round (`9c00a713…` at 02:28, `524249bf…` at 03:09), and both cuts stack the same way. A re-cut that keeps to its files keeps this table. The first read, with this patch before its README rewrap (`c9df3130…`), is kept in `readings/r3/stack-90cb12268.log`.

## The bundle ratchet

Not measured. The cure adds about 30 lines of code to `useDockState.ts` and one function to `constants.ts`, so the packed figure grows by a few hundred bytes. The commit that lands it measures the tree it lands, as the rc.4 rebind did.

## Semver

A fix in a minor's candidate. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, a press dock, and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are).

## For the changelog (11.2.0-rc.5)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that folds, it now waits half the time they spent inside it since it opened, at least 0.4 s and at most six seconds, then folds. Every dock waited six seconds before. A pointer that sweeps past folds the dock about 0.4 s after it leaves, and a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, the time inside adds up across returns, and keyboard focus in a menu or popover the dock opened counts as time inside. A pointer resting on the dock holds it open, and keyboard focus resting in it now does too, so a dock no longer folds out from under the keyboard. The focus a click leaves on a button doesn't hold it, and neither does the focus a menu or popover hands back after a mouse closed it. So a dock whose held menu or popover you closed with the pointer elsewhere now folds by its wait, where it stayed open until your next click. When the last hold on a dock someone has used lets go with the pointer and focus gone, the wait starts then, where it waited 0.8 s and then six seconds. Escape or a press outside still folds it at once. A dock that opens on a press, and a dock mounted `"open"` that no pointer or focus has reached, keep the six-second window, which is also the longest wait.
