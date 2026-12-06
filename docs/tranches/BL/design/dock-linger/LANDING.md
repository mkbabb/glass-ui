# The dock's dwell fold: landing (BUILD round 4)

Seat: claude-opus-5-5, BUILD round 4 of the dwell-fold row for 11.2.0-rc.5, 2026-12-05 from 04:02 by this Mac's clock. Nothing on any branch was changed, staged or committed. The cause, the cure and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `ef3d56a6d0ef378161e656598686280ec16f09e8bfabfc62548c869fb532a407` | 39,099 | release/11.2.0 at `544f552aa`, and at `3c9481d29` as it stands at 04:38, with nothing applied first |

Round 3's patch (`7ab178e1…`) is replaced whole. `git apply` from the repo root. It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (8; 550 lines in, 88 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+107 −29): the dwell, `linger()`, `focusRests()` read from the last press, `portalOpen()`, the wait each caller schedules, the `onFocusIn` line, and M-26's comment (`ROOT.md`, "The cure").
- `src/components/dock/README.md` (+15 −3): the fold paragraph. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads.
- `src/components/dock/composables/useDockShellProps.ts` (+4 −3): two comments, one that named "one idle window for every dock" and the `expandOn` prop's.
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+407): new, the unit test of the rule (20 cases).
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.
- `tests/components/custom/dock/GlassDock.capsule.test.ts` (+1 −1): M-26's case title, "takes the linger" for "takes the idle window".

Against round 3's patch the change is three files:
- `useDockState.ts` (+21 −6): the `keyed` flag, its clear in the pointer record's `pointerdown` and its set in a new `keydown` entry; `focusRests()` asks `keyed && !!at` where it asked `at?.matches(":focus-visible")`; `portalOpen()`; the timer's `focusRests() || portalOpen()`; two comments.
- `README.md` (+11 −8): the fold paragraph's middle, rewritten and rewrapped to its end.
- the rule file (+62 −24): the key in `focusOpen` and the shadow case, a mouse `press` helper, menus that close when focus leaves them, the B3 case pressed and ringed, and two new cases (`ROOT.md`).

## The base, as read

`release/11.2.0` read `544f552aa` at 04:02, in `~/Programming/.glass-release-1120`'s HEAD and the main checkout's ref; newest tag `v11.2.0-rc.4`. That head carries rc.5's eight rows: MB-08 (`6c1f96f17`), GM-12 (`a763218bb`), M-26 (`a3201a55f`), atlas-minor's three (`a3ef59df9`, `4db900890`, `76414be25`), the touch-press row (`90cb12268`) and the shadow-root menu (`544f552aa`). The round's trees were cut from it (`tools/r4/tree.sh`).

At 04:38 it read `3c9481d29`: the run-mark lane's two rows had landed, the run mark as `bd36094db` and the caption as `3c9481d29`. Each has the same patch id as the cut stacked below (`cc099f70e5cf0c16` and `747e8305b2aeaeb5`, `git patch-id --stable` over `src` and `tests`). So the full stack below, with its units and type check, is that head with the cure. `cure.patch` applies there (`git apply --check` on an archive of the dock folder and its tests at `3c9481d29`). If the head has moved again when this lands, check `cure.patch` over it the same way first.

## The stack

Read in `trees/r4stk`, cut from `544f552aa` (`tools/r4/stack.sh`; `readings/r4/stack-544f552aa.log`), with each patch at the sha below. GM-12's and M-26's patches are read as they landed, with `git show` on the release checkout.

| row | patch | sha256 (16) | how it stacks with the cure |
| --- | --- | --- | --- |
| GM-12, the reduced fold's fade | landed, `a763218bb` | – | Under the cure. It shares one file, `README.md`, in other paragraphs. GM-12's README hunks reverse under the cure. GM-12 as a whole does not reverse on the head, with or without the cure, because M-26 sits on its `dockMorphMeasure.ts:121`; that is M-26's, not this patch's. |
| M-26, the capsule | landed, `a3201a55f` | – | Under the cure, which must land after it. The cure rewrites M-26's `onPressStart` comment and its capsule case title, so on the head without M-26 the cure fails at `useDockState.ts:504`. Under the cure, M-26's `useDockState.ts` and capsule-test hunks do not reverse; its README hunks do. M-26 whole reverses on the head without the cure. |
| the touch-press row, the shadow-root menu, MB-08, atlas-minor's rows | landed | – | Under the cure; no shared file. |
| the run mark (landed as `bd36094db`, the same patch id) | `run-mark-1205/rows/r68-1-1120.patch` | `e99a0faaedcdfa6b` | It shares one file, `src/components/dock/README.md`, in another paragraph. It applies before the cure and after it, and both orders give the same tree (`9001cc4c`). |
| the caption floor (landed as `3c9481d29`, the same patch id) | `run-mark-1205/rows/gr-1-1120.patch` | `9f4c92d59559d64e` | No shared file. It applies before the cure and after it, and both orders give the same tree (`89d3ee41`). |

**The full stack**: `544f552aa`, the cure, the run mark and the caption, in either order (the rows first, or the cure first), gives tree `0c1855d6`. On it the caption, the run mark and the cure each reverse. It is release/11.2.0 at `3c9481d29`, less `docs/`, with the cure.

## The bundle ratchet

Not measured. The cure adds about 35 lines of code to `useDockState.ts` and one function to `constants.ts`, so the packed figure grows by a few hundred bytes. The commit that lands it measures the tree it lands, as the rc.4 rebind did.

## Semver

A fix in a minor's candidate. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are).

## For the changelog (11.2.0-rc.5)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that folds, it now waits half the time they spent inside it since it opened, at least 0.4 s and at most six seconds, then folds. Every dock waited six seconds before. A pointer that sweeps past folds the dock about 0.4 s after it leaves, and a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, the time inside adds up across returns, and keyboard focus in a menu or popover the dock opened counts as time inside. A pointer resting on the dock holds it open, and keyboard focus resting in it now does too, so a dock no longer folds out from under the keyboard. Focus counts as the keyboard's when the last press was a key rather than a click or tap, so a field being typed in holds the dock. The focus a click leaves on a button doesn't hold it, and neither does the focus a menu, select or popover hands back after a mouse pick or close, ring or none. So a dock whose held menu or popover you closed with the pointer elsewhere now folds by its wait, where it stayed open until your next click. A menu, select or popover the dock opened keeps it open while it is open, whichever way the pointer took to reach it. When the last hold on a dock someone has used lets go with the pointer and focus gone, the wait starts then, where it waited 0.8 s and then six seconds. Escape or a press outside still folds it at once. A dock that opens on a press is unchanged: it opens pinned and folds on a press outside, Escape or focus leaving it. A dock mounted `"open"` that no pointer or focus has reached keeps the six-second window, which is also the longest wait.
