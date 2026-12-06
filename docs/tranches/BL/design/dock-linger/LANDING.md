# The dock's dwell fold: landing (BUILD round 7)

Seat: claude-opus-5-5, BUILD round 7 of the dwell-fold row, for 11.2.0 (rc.5 was cut without it), 2026-12-06 from 03:28 by this Mac's clock. Nothing on any branch was changed, staged or committed. The cause, the cure, the keyboard rule in one sentence and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `b89421b302eb036ca5c9dc3084d49c6329e4413a0f2cf9fe46d073d67b0945a3` | 55,473 | release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), with nothing applied first |

Round 6's patch (`5b91bc31…`) is replaced whole. `git apply` from the repo root; on the stack tree (the base without `docs/`) the cured tree is `2da281b2`. It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (9; 867 lines in, 101 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+171 −33): the keyboard's focus (`keyed`, `keyFocus`, the window's return, `handFocus`), the dwell, `linger()`, `focusRests()`, `portalOpen()`, the wait each caller schedules, the leave onto a portal of its own, `onFocusIn`, the fold clearing the keyboard's focus, the `collapseDelay` doc comment, and M-26's comment (`ROOT.md`, "The cure").
- `src/components/dock/GlassDock.vue` (+8 −8): the fold's hand-off goes through `handFocus`, and the summary's guard reads `handingFocus()` in place of its own flag.
- `src/components/dock/README.md` (+21 −3): the fold paragraph, with the keyboard rule and the inline `Command`. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads; replayed, it passes.
- `src/components/dock/composables/useDockShellProps.ts` (+5 −4): the header's `collapseDelay` line and the `expandOn` prop's doc comment, which gives the numbers.
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+645): new, the unit test of the rule (43 cases).
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.
- `tests/components/custom/dock/GlassDock.capsule.test.ts` (+1 −1): M-26's case title, "takes the linger" for "takes the idle window".

Against round 6's patch (`tools/r7/delta-r6-to-r7.patch` holds the source and rule-file delta):
- `useDockState.ts` (+61 −20): `keyFocus`, `handFocus` and `handingFocus`, `returnTo`; the `focusin`, `beforeinput` and `blur` records; `focusRests()` reads `keyFocus`; `onFocusIn` returns on the hand-off; the fold clears the keyboard's focus.
- `GlassDock.vue` (+8 −8): new in the patch (B11).
- `README.md` (+15 −10): the keyboard rule, its window and press clauses; an inline `Command` holds the dock while mounted (N18).
- the rule file (+165 −8): the mount gains two controls, a field and a persistent or collapsed face; thirteen cases (B10, B11).

## The base, as read

`release/11.2.0` read `24cb192d1` at 03:57 and again at 04:12 on 2026-12-06, in `~/Programming/.glass-release-1120` and in the main checkout's ref, with `v11.2.0-rc.5` tagged on it: rc.5 as published, the base rounds 5 and 6 read. The head carries rc.5's ten rows: MB-08 (`6c1f96f17`), GM-12 (`a763218bb`), M-26 (`a3201a55f`), atlas-minor's three (`a3ef59df9`, `4db900890`, `76414be25`), the touch press (`90cb12268`), the shadow-root menu (`544f552aa`), the run mark (`bd36094db`) and the caption floor (`3c9481d29`); then rc.5's version and CHANGELOG entry (`f13257fad`) and its ratchet rebind, 3178230 to 3233902 (`24cb192d1`). Round 6's trees, cut from it, are reused.

If the head has moved when this lands, check `cure.patch` over it with `git apply --check` first.

## The stack

Read in round 6's `trees/r6stk`, reset to its base commit (`git archive` of `24cb192d1`, `docs/` left out) for each check (`tools/r7/stack.sh`; `readings/r7/stack-24cb192d1.log`). Both rows have landed, so each is read as it landed, with `git show` on the release checkout. Each landed commit has the same patch id over `src` and `tests` as the lane's row file: GM-12 `5e86d0bcf652dfd8` (`dock-rail/rows/GM-12.patch`), M-26 `e5404329f6817d00` (`capsule-slot/rows/M-26.patch`).

| row | how it stacks with the cure |
| --- | --- |
| GM-12, the reduced fold's fade (`a763218bb`) | Before or after. It shares `README.md`, in other paragraphs, and `GlassDock.vue`, in the fold's hand-off: GM-12 skips the reduced fade's inert copy in the seat query and its comment, and the cure changes only the call that focuses the seat, below them. Under the cure, GM-12's README and `GlassDock.vue` hunks reverse. With GM-12's README hunks taken out of the head, the cure applies, and those hunks then apply on top, giving the same tree as the cure on the head (`2da281b2`). GM-12 as a whole does not reverse on the head, with or without the cure: the run mark has since changed its `run.css:649`, and M-26 sits on its `dockMorphMeasure.ts:121`. Neither is this patch's. |
| M-26, the capsule (`a3201a55f`) | Before the cure only. It shares `README.md`, `GlassDock.vue`, `useDockState.ts` and the capsule test. The cure rewrites M-26's `onPressStart` comment and its capsule case title, so on the head without M-26 the cure fails at `useDockState.ts:504`. Under the cure, M-26's `useDockState.ts` and capsule-test hunks do not reverse; its README, `GlassDock.vue` and `dockMorphMeasure.ts` hunks do. M-26 as a whole reverses on the head without the cure. |
| the other eight rc.5 rows | In the base, under the cure. The run mark shares `README.md` in another paragraph; the rest share no file. |

The cure reverses on the cured head. A first draft put a sentence on GM-12's comment line in `GlassDock.vue`, so GM-12's hunk there would not reverse under the cure; the sentence moved to a line comment at the call, and the stack was read again.

## The bundle ratchet

Not measured. Round 7 adds about 30 lines of code to `useDockState.ts` over round 6 and takes one flag out of `GlassDock.vue`, so the packed figure grows by a few hundred bytes more than round 6's estimate. The landing commit measures the tree it lands with `npm pack` after the committed-tree build and rebinds the ratchet from rc.5's 3233902, as rc.5's rebind did from 3178230.

## Semver

A fix in a minor. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry. No public doc comment names it: `DockProps.expandOn` and `UseDockStateOptions.collapseDelay` give the numbers.
- `handFocus` and `handingFocus` are new exports of `useDockState.ts`, for `GlassDock` alone. The composables barrel names `useDockState` and three types and no more, so neither is on an entry.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are).

## For the changelog (11.2.0)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that a hover or a focus opened, it now waits half the time they spent inside it since it opened, at least 0.4 s and at most six seconds, then folds. Through rc.5 every dock waited six seconds. A pointer that sweeps past folds the dock about 0.4 s after it leaves, and a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, and the time inside adds up across returns. A pointer resting on the dock still holds it open, and keyboard focus resting in it, or in a menu or popover it opened, now does too, so a dock no longer folds out from under the keyboard. Focus holds the dock only where a key moved it, or in a field being typed in, until the dock next folds: a click, then Space, Enter or Page Down, leaves the dock to fold by the wait, and so does the focus a menu, select or popover hands back after a mouse pick or close. A menu, select or popover the dock opened keeps it open while it is open, and the dock folds within one wait after it closes; a hint keeps nothing open. Escape and a press outside still fold it at once, and a dock whose folded face is its persistent controls now stays folded after Escape, where it opened again. A dock that opens on a press keeps its rules, and a dock mounted `"open"` that no pointer or focus has reached still folds six seconds after mount.
