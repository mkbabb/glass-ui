# The dock's dwell fold: landing (BUILD round 6)

Seat: claude-opus-5-5, BUILD round 6 of the dwell-fold row, for 11.2.0 (rc.5 was cut without it), 2026-12-06 from 01:40 by this Mac's clock. Nothing on any branch was changed, staged or committed. The cause, the cure and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `5b91bc3148212d5886b560962b73e791ee05ec015581f39e21a904b5e803e177` | 44,423 | release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), with nothing applied first |

Round 5's patch (`60fbb717…`) is replaced whole. `git apply` from the repo root. It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (8; 654 lines in, 91 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+128 −31): the dwell, `linger()`, `focusRests()` read from the last press, the keydown that sets it, `portalOpen()` (an open menu, select or popover of its own; a hint is left out), the wait each caller schedules, the leave onto a portal of its own, the `onFocusIn` line, the `collapseDelay` doc comment, and M-26's comment (`ROOT.md`, "The cure").
- `src/components/dock/README.md` (+16 −3): the fold paragraph. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads.
- `src/components/dock/composables/useDockShellProps.ts` (+5 −4): the header's `collapseDelay` line and the `expandOn` prop's doc comment, which gives the numbers.
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+488): new, the unit test of the rule (30 cases).
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.
- `tests/components/custom/dock/GlassDock.capsule.test.ts` (+1 −1): M-26's case title, "takes the linger" for "takes the idle window".

Against round 5's patch:
- `useDockState.ts` (+15 −12): `portalOpen()` reads `[data-glass-dock-owner="…"]:not([data-reveal=tooltip])`, and its comment says a hint holds nothing (B9); the leave's comment says an open menu or popover holds the wait; the `collapseDelay` doc comment gives the numbers (N16); two comments rewrapped to 88 columns.
- `useDockShellProps.ts` (+3 −3): the `expandOn` doc comment gives the numbers (N16).
- `README.md` (+8 −6): an open menu, select or popover holds the dock, and a hint holds nothing (B9).
- `TooltipContent.vue`: its hunk is dropped, so the file is the base's.
- the rule file (+50 −13): the header; the menu helper stamps the role glass writes (`data-reveal="menu"`); the leave onto a portal of its own is a menu's; three hint cases (B9); Ctrl+S and Alt+S (N17).

## The base, as read

`release/11.2.0` read `24cb192d1` at 01:41 and again at 02:33 on 2026-12-06 in `~/Programming/.glass-release-1120` and the main checkout's ref, with `v11.2.0-rc.5` tagged on it: rc.5 as published, the base round 5 read. The head carries rc.5's ten rows: MB-08 (`6c1f96f17`), GM-12 (`a763218bb`), M-26 (`a3201a55f`), atlas-minor's three (`a3ef59df9`, `4db900890`, `76414be25`), the touch press (`90cb12268`), the shadow-root menu (`544f552aa`), the run mark (`bd36094db`) and the caption floor (`3c9481d29`); then rc.5's version and CHANGELOG entry (`f13257fad`) and its ratchet rebind, 3178230 to 3233902 (`24cb192d1`). The round's trees were cut from it (`tools/r6/tree.sh`). `cure.patch` applies there, and the cured tree is `bd6d28a0`.

If the head has moved when this lands, check `cure.patch` over it with `git apply --check` first.

## The stack

Read in `trees/r6stk`, cut from `24cb192d1` (`tools/r6/stack.sh` and `stack4.sh`; `readings/r6/stack-24cb192d1.log`). Both rows have landed, so each is read as it landed, with `git show` on the release checkout. Each landed commit has the same patch id over `src` and `tests` as the lane's row file: GM-12 `5e86d0bcf652dfd8` (`dock-rail/rows/GM-12.patch`), M-26 `e5404329f6817d00` (`capsule-slot/rows/M-26.patch`).

| row | how it stacks with the cure |
| --- | --- |
| GM-12, the reduced fold's fade (`a763218bb`) | Before or after. It shares one file, `README.md`, in other paragraphs. With GM-12's README hunks taken out of the head, the cure applies, and those hunks then apply on top, giving the same tree as the cure on the head (`bd6d28a0`). Under the cure, GM-12's README hunks reverse. GM-12 as a whole does not reverse on the head, with or without the cure: the run mark has since changed its `run.css:649`, and M-26 sits on its `dockMorphMeasure.ts:121`. Neither is this patch's. |
| M-26, the capsule (`a3201a55f`) | Before the cure only. It shares `README.md`, `useDockState.ts` and the capsule test. The cure rewrites M-26's `onPressStart` comment and its capsule case title, so on the head without M-26 the cure fails at `useDockState.ts:504`. Under the cure, M-26's `useDockState.ts` and capsule-test hunks do not reverse; its README and `dockMorphMeasure.ts` hunks do. M-26 as a whole reverses on the head without the cure. |
| the other eight rc.5 rows | In the base, under the cure. The run mark shares `README.md` in another paragraph; the rest share no file. |

The cure reverses on the cured head.

## The bundle ratchet

Not measured. The cure adds about 40 lines of code to `useDockState.ts` and one function to `constants.ts`, so the packed figure grows by a few hundred bytes. The landing commit measures the tree it lands with `npm pack` after the committed-tree build and rebinds the ratchet from rc.5's 3233902, as rc.5's rebind did from 3178230.

## Semver

A fix in a minor. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry. No public doc comment names it: `DockProps.expandOn` and `UseDockStateOptions.collapseDelay` give the numbers.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are).

## For the changelog (11.2.0)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that a hover or a focus opened, it now waits half the time they spent inside it since it opened, at least 0.4 s and at most six seconds, then folds. Through rc.5 every dock waited six seconds. A pointer that sweeps past folds the dock about 0.4 s after it leaves, and a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, and the time inside adds up across returns. A pointer resting on the dock still holds it open, and keyboard focus resting in it, or in a menu or popover it opened, now does too, so a dock no longer folds out from under the keyboard. Focus counts as the keyboard's when the last press was a key: the focus a click leaves on a button, or that a menu, select or popover hands back after a mouse pick or close, holds nothing, so a dock you used with the mouse and left folds by the wait, where it could stay open until your next click. A menu, select or popover the dock opened keeps it open while it is open, and the dock folds within one wait after it closes; a hint keeps nothing open. Escape and a press outside still fold it at once. A dock that opens on a press keeps its rules, and a dock mounted `"open"` that no pointer or focus has reached still folds six seconds after mount.
