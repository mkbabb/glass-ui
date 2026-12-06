# The dock's dwell fold: landing (BUILD round 5)

Seat: claude-opus-5-5, BUILD round 5 of the dwell-fold row, for 11.2.0 (rc.5 was cut without it), 2026-12-06 from 00:15 by this Mac's clock. Nothing on any branch was changed, staged or committed. The cause, the cure and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `60fbb71726577a3e6ed865222670d06536f12c1fb6dde8636548b78641cb7484` | 43,556 | release/11.2.0 at `24cb192d1`, which carries rc.5's version and ratchet commits, with nothing applied first |

Round 4's patch (`ef3d56a6…`) is replaced whole. `git apply` from the repo root. It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (9; 614 lines in, 92 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+125 −31): the dwell, `linger()`, `focusRests()` read from the last press, the keydown that sets it, `portalOpen()`, the wait each caller schedules, the leave onto a portal of its own, the `onFocusIn` line, and M-26's comment (`ROOT.md`, "The cure").
- `src/components/dock/README.md` (+14 −3): the fold paragraph. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads.
- `src/components/dock/composables/useDockShellProps.ts` (+4 −3): two comments, one that named "one idle window for every dock" and the `expandOn` prop's.
- `src/components/tooltip/TooltipContent.vue` (+3 −2): the hint's comment. It takes no hold, and the dock's wait counts it as open while it is mounted.
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+451): new, the unit test of the rule (25 cases).
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.
- `tests/components/custom/dock/GlassDock.capsule.test.ts` (+1 −1): M-26's case title, "takes the linger" for "takes the idle window".

Against round 4's patch the change is four files (+79 −19):
- `useDockState.ts` (+22 −6): the keydown skips a bare Shift, Control, Alt or Meta and any key held with Meta, Control or Alt (B7); the leave onto a portal of its own starts the wait (B8); the teardown that forgets the pointer forgets the last press too (N14); three comments.
- `README.md` (+8 −9): the fold paragraph's middle. The no-hold menu's residual sentence goes, the hint is named beside the menu and popover, and a modifier alone or a shortcut is named as no key.
- `TooltipContent.vue` (+3 −2): the comment (N12).
- the rule file (+46 −2): the header, the Meta, Shift and Meta+S cases, the forgotten-key case, and the leave onto a portal of its own.

## The base, as read

`release/11.2.0` read `24cb192d1` at 00:16 on 2026-12-06, the same in `~/Programming/.glass-release-1120`'s HEAD, the main checkout's branch and its `origin/release/11.2.0`. The newest tag in both was then `v11.2.0-rc.4`. At 00:43 both held `v11.2.0-rc.5`, tagged at 00:21 on that same commit, so the base is rc.5 as published. The head carries rc.5's ten rows: MB-08 (`6c1f96f17`), GM-12 (`a763218bb`), M-26 (`a3201a55f`), atlas-minor's three (`a3ef59df9`, `4db900890`, `76414be25`), the touch press (`90cb12268`), the shadow-root menu (`544f552aa`), the run mark (`bd36094db`) and the caption floor (`3c9481d29`); then rc.5's version and CHANGELOG entry (`f13257fad`) and its ratchet rebind, 3178230 to 3233902 (`24cb192d1`). The round's trees were cut from it (`tools/r5/tree.sh`). `cure.patch` applies there, and the cured tree is `604efcdd`.

If the head has moved when this lands, check `cure.patch` over it with `git apply --check` first.

## The stack

Read in `trees/r5stk`, cut from `24cb192d1` (`tools/r5/stack.sh`; `readings/r5/stack-24cb192d1.log`). Both rows have landed, so each is read as it landed, with `git show` on the release checkout. Each landed commit has the same patch id over `src` and `tests` as the lane's row file: GM-12 `5e86d0bcf652dfd8` (`dock-rail/rows/GM-12.patch`), M-26 `e5404329f6817d00` (`capsule-slot/rows/M-26.patch`).

| row | how it stacks with the cure |
| --- | --- |
| GM-12, the reduced fold's fade (`a763218bb`) | Before or after. It shares one file, `README.md`, in other paragraphs. With GM-12's README hunks taken out of the head, the cure applies, and those hunks then apply on top, giving the same tree as the cure on the head (`604efcdd`). Under the cure, GM-12's README hunks reverse. GM-12 as a whole does not reverse on the head, with or without the cure: the run mark has since changed its `run.css:649`, and M-26 sits on its `dockMorphMeasure.ts:121`. Neither is this patch's. |
| M-26, the capsule (`a3201a55f`) | Before the cure only. It shares `README.md`, `useDockState.ts` and the capsule test. The cure rewrites M-26's `onPressStart` comment and its capsule case title, so on the head without M-26 the cure fails at `useDockState.ts:504`. Under the cure, M-26's `useDockState.ts` and capsule-test hunks do not reverse; its README and `dockMorphMeasure.ts` hunks do. M-26 as a whole reverses on the head without the cure. |
| the other eight rc.5 rows | In the base, under the cure. The run mark shares `README.md` in another paragraph; the rest share no file. |

The cure reverses on the cured head.

## The bundle ratchet

Not measured. The cure adds about 40 lines of code to `useDockState.ts` and one function to `constants.ts`, so the packed figure grows by a few hundred bytes. The commit that lands it measures the tree it lands and rebinds the ratchet from rc.5's 3233902, as rc.5's rebind did from 3178230.

## Semver

A fix in a minor. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are).

## For the changelog (11.2.0)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that folds, it now waits half the time they spent inside it since it opened, at least 0.4 s and at most six seconds, then folds. Through rc.5 every dock waited six seconds. A pointer that sweeps past folds the dock about 0.4 s after it leaves, and a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, the time inside adds up across returns, and keyboard focus in a menu or popover the dock opened counts as time inside. A pointer resting on the dock holds it open, and keyboard focus resting in it now does too, so a dock no longer folds out from under the keyboard. Focus counts as the keyboard's when the last press was a key, so a field being typed in holds the dock; a click or tap, a modifier pressed alone and a shortcut don't count. So the focus a click leaves on a button doesn't hold the dock, and neither does the focus a menu, select or popover hands back after a mouse pick or close, ring or none: a dock whose held menu or popover you closed with the pointer elsewhere now folds by its wait, where it stayed open until your next click. A menu, select, popover or hint the dock opened, from any of its seats, keeps it open while it is open, whichever way the pointer took to reach it, and the dock folds within one wait after it closes. So a pointer that leaves the dock across one of its hints, or a menu that takes no hold picked straight from the dock, now lets it fold, where it stayed open until your next click. When the last hold on a dock someone has used lets go with the pointer and focus gone, the wait starts then, where it waited 0.8 s and then six seconds. Escape or a press outside still folds it at once. A dock that opens on a press keeps its rules: it opens pinned and folds on a press outside, Escape or focus leaving it. A dock mounted `"open"` that no pointer or focus has reached keeps the six-second window, which is also the longest wait. For it, and for a press dock mounted open, a menu or popover of its own that is still open when the window ends now keeps the dock open until it closes.
