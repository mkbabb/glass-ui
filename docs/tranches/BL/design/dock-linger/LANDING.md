# The dock's dwell fold: landing (BUILD round 8)

Seat: claude-opus-5-5, BUILD round 8 of the dwell-fold row, 2026-12-06 from 05:10 by this Mac's clock. By the orchestrator's ruling of 05:03 the fold is not in 11.2.0: it lands in 11.2.1, compared against 11.2.0. Nothing on any branch was changed, staged or committed. The cause, the cure, the keyboard rule in one sentence and every reading are in `ROOT.md`; what each site sees is in `SITES.md`.

## The patch

| file | sha256 | bytes | applies on |
| --- | --- | --- | --- |
| `cure.patch` | `126421447c898c0ced8c8e4197b50def8b056951090c944ab412efa7b3797894` | 61,399 | release/11.2.0 at `24cb192d1` (`v11.2.0-rc.5`), with nothing applied first |

Round 7's patch (`b89421b3…`) is replaced whole. `git apply` from the repo root; on the stack tree (the base without `docs/`) the cured tree is `3f0caaf5`, the same tree as the cure's own working tree (`trees/k7h`). It changes source, the dock README and tests only. `CHANGELOG.md` and `.bundle-ratchet` are left alone, so the patch does not collide with another row's entry or rebind. The CHANGELOG line is below.

Files (9; 965 lines in, 108 out):

- `src/components/dock/constants.ts` (+14 −4): `dockLinger(dwellMs)`, new in this module. `DOCK_COLLAPSE_DELAY_MS`' comment says what it now times; its value stays 6000.
- `src/components/dock/composables/useDockState.ts` (+183 −33): the keyboard's focus (`keyed`, `nav`, `lastFocus`, `keyFocus`, the window's return, `handFocus`), the dwell, `linger()`, `focusRests()`, `portalOpen()`, the wait each caller schedules, the leave onto a portal of its own, `onFocusIn`, the fold clearing the keyboard's focus, the `collapseDelay` doc comment, and M-26's comment (`ROOT.md`, "The cure").
- `src/components/dock/GlassDock.vue` (+25 −15): the fold's hand-off goes through `handFocus`, and the summary's guard reads `handingFocus()` in place of its own flag; the persistent regions take the face's Escape (`onFullKeydown`), and its layer check reads the region the key came through (`event.currentTarget`) in place of the face and the capsule by name.
- `src/components/dock/README.md` (+24 −3): the fold paragraph, with the keyboard rule, Escape on the persistent seats and the inline `Command`. It still names `(6000 ms)`, which the 10.1.5 release spec's source check (`m3 O-159`) reads.
- `src/components/dock/composables/useDockShellProps.ts` (+5 −4): the header's `collapseDelay` line and the `expandOn` prop's doc comment, which gives the numbers.
- `tests/components/custom/dock/GlassDock.linger.test.ts` (+711): new, the unit test of the rule (47 cases).
- `tests/components/custom/dock/GlassDock.idle-window.test.ts` (−46): deleted. It pinned the fixed six seconds after a leave, which the cure ends. Its first case (`DOCK_COLLAPSE_DELAY_MS` is 6000) moved into the new file.
- `tests/components/custom/dock/GlassDock.persistent-face.test.ts` (+2 −2): one case reads 200 ms after the leave instead of 1,500 ms. The run press it reads now keeps a 400 ms linger rather than six seconds. Its claim, that a press on the run does not fold the dock on the leave, is unchanged.
- `tests/components/custom/dock/GlassDock.capsule.test.ts` (+1 −1): M-26's case title, "takes the linger" for "takes the idle window".

Against round 7's patch (`tools/r8/delta-r7-to-r8.patch`):
- `useDockState.ts` (+20 −8): `nav` and `lastFocus`; the `keydown` record sets `nav`; the `focusin` record makes focus the keyboard's only where a navigation key moved it or where it moved on from the keyboard's focus; the teardown clears both; the comment states the rule (B12). The probe diff's `nav` test became one regular expression.
- `GlassDock.vue` (+17 −7): `@keydown="onFullKeydown"` on the leading and trailing persistent regions, the layer check by `event.currentTarget`, and its comment (N25).
- `README.md` (+21 −18): the keyboard rule's sentence and Escape on the persistent seats.
- the rule file (+68 −2): the header's rule, and four cases (B12 both ways, an arrow in a menu a click opened, N25).

## The base, as read

`release/11.2.0` read `24cb192d1` at 05:10 and again at 06:02, at the end of the round, in `~/Programming/.glass-release-1120` and in the main checkout's ref, with `v11.2.0-rc.5` tagged on it and no `v11.2.0` tag yet. The head carries rc.5's ten rows: MB-08 (`6c1f96f17`), GM-12 (`a763218bb`), M-26 (`a3201a55f`), atlas-minor's three (`a3ef59df9`, `4db900890`, `76414be25`), the touch press (`90cb12268`), the shadow-root menu (`544f552aa`), the run mark (`bd36094db`) and the caption floor (`3c9481d29`); then rc.5's version and CHANGELOG entry (`f13257fad`) and its ratchet rebind, 3178230 to 3233902 (`24cb192d1`). The 11.2.0 close, being prepared beside it (`driver/release/final-1120/trees/cand`, cut from `24cb192d1`), lands a version, CHANGELOG, spec, test and README patch and nothing in the dock.

When 11.2.0 tags, check `cure.patch` on `v11.2.0` with `git apply --check` first. At 06:04 the close's candidate tree (`71de34c`: 11.2.0's version and CHANGELOG entry, a test commit and a docs commit on `24cb192d1`) changed nine files, none of them this patch's, and `git apply --check` of `cure.patch` passed on it. A later commit to the close could still touch the dock; the check on the tag settles it.

## The stack

Read in the round-7 critic's `trees/k7stk`, reset to its base commit (`git archive` of `24cb192d1`, `docs/` left out) for each check, and cleaned of untracked files between checks (`tools/r8/stack.sh`; `readings/r8/stack-24cb192d1.log`). Both rows have landed, so each is read as it landed, with `git show` on the release checkout. Each landed commit has the same patch id over `src` and `tests` as the lane's row file: GM-12 `5e86d0bcf652dfd8` (`dock-rail/rows/GM-12.patch`), M-26 `e5404329f6817d00` (`capsule-slot/rows/M-26.patch`).

| row | how it stacks with the cure |
| --- | --- |
| GM-12, the reduced fold's fade (`a763218bb`) | Before or after. It shares `README.md`, in other paragraphs, and `GlassDock.vue`, in the fold's hand-off: GM-12 skips the reduced fade's inert copy in the seat query and its comment, and the cure changes only the call that focuses the seat, below them. Under the cure, GM-12's README and `GlassDock.vue` hunks reverse. With either taken out of the head, the cure applies, and those hunks then apply on top, giving the cure's tree on the head (`3f0caaf5`). GM-12 as a whole does not reverse on the head, with or without the cure: the run mark has since changed its `run.css:649`, and M-26 sits on its `dockMorphMeasure.ts:121`. Neither is this patch's. |
| M-26, the capsule (`a3201a55f`) | Before the cure only. It shares `README.md`, `GlassDock.vue`, `useDockState.ts` and the capsule test. The cure rewrites M-26's `onPressStart` comment, its capsule case title and, new this round, its line in the Escape handler's layer check (the face or the capsule by name, now the region the key came through). So on the head without M-26 the cure fails at `GlassDock.vue:517`, at `useDockState.ts:504` and on the capsule test, which M-26 adds. Under the cure, M-26's `useDockState.ts`, `GlassDock.vue` and capsule-test hunks do not reverse; its README and `dockMorphMeasure.ts` hunks do, and with either taken out of the head the cure applies and the hunks go back on top to `3f0caaf5`. M-26 as a whole reverses on the head without the cure. |
| the other eight rc.5 rows | In the base, under the cure. The run mark shares `README.md` in another paragraph; the rest share no file. |

The cure reverses on the cured head.

## The bundle ratchet

Not measured. The landing commit measures the tree it lands with `npm pack` after the committed-tree build and rebinds the ratchet from the 11.2.0 ratchet named in 11.2.0's release record. That record is not written yet: rc.5's figure is 3233902, the close's candidate tree still carries it, and the close's README and CHANGELOG change the packed figure, so take the 11.2.0 figure from the record when it lands. Round 8 adds about ten lines of code to round 7's: two module-level variables, a regular expression, one condition and four template bindings.

## Semver

A fix in a patch release. No name is added to or removed from any package entry.

- `DOCK_COLLAPSE_DELAY_MS` stays exported from `src/components/dock/constants.ts` at 6000. No package entry exports that module, before or after: the `/dock` barrel does not re-export it, and none of `package.json`'s 70 entries reaches it (Home Assistant's code notes the same). It now times the idle window (a dock mounted open, from mount; a press dock wherever a wait runs on it; and a dock no pointer or focus has reached when its last hold lets go) and caps the linger.
- `dockLinger` is new in the same module and is likewise on no entry. No public doc comment names it: `DockProps.expandOn` and `UseDockStateOptions.collapseDelay` give the numbers.
- `handFocus` and `handingFocus` are new exports of `useDockState.ts`, for `GlassDock` alone. The composables barrel names `useDockState` and three types and no more, so neither is on an entry.
- `UseDockStateOptions.collapseDelay` (a type on `/dock`) keeps its type. When set, it is a fixed wait in place of the linger, as it was a fixed wait before; unset, the linger applies. `GlassDock` does not set it. `useDockState` itself is on no entry (only its types are).
- Escape on a persistent seat folding the dock is a behaviour change in a patch release: 11.2.0 did nothing there, and the dock's README already said Escape folds the dock. `SITES.md` tells each site with a persistent seat.

## For the changelog (11.2.1)

- **A dock waits by how long you used it.** When the pointer and focus leave a dock that a hover or a focus opened, it now waits half the time they spent inside since it opened, at least 0.4 s and at most six seconds, then folds, where 11.2.0 waited six seconds. A pointer that sweeps past folds it about 0.4 s after it leaves; a reader who worked in it for 12 seconds or more still finds it waiting six. Coming back within the wait cancels it, and the dwell adds up. A pointer resting on the dock holds it open, and keyboard focus resting in it, or in a menu or popover it opened, now does too. Focus counts as the keyboard's only where Tab, an arrow, Home or End moved it, where another key moved it on from focus the keyboard already had, or in a field being typed in, until the dock next folds: a click and then Space, Enter or Page Down leaves the dock to fold by the wait, and so does the focus a menu, select or popover opened with the mouse hands back on a pick or on Escape. One opened from the keyboard hands focus back to the dock, which holds it until focus leaves. A menu, select or popover the dock opened keeps it open while open; a hint keeps nothing open. Escape and a press outside fold the dock at once, Escape now from its persistent controls too, and a dock whose folded face is its persistent controls stays folded after Escape, where it opened again. A dock that opens on a press, and a dock mounted `"open"` that no pointer or focus has reached, keep the six-second window.

## The orchestrator's ruling at round 8 (2026-12-06 06:35)

Round 8 holds after fixes, and nothing blocks. The fold lands in 11.2.1 from this cure.patch (sha256 `126421447c89…`), with the critic's three fixes made in the landing commit:
- **N27:** add `tools/critic-r8/k8-adv.test.ts` cases 1 and 2 to the rule file. They pin Escape on both trailing persistent bindings.
- **N28:** the README, the SITES general bullet, the CHANGELOG line and fourier's note say that a mouse-opened overlay's returned focus holds the dock where the keyboard moved it (Tab, an arrow, Home, End) or where a key typed into a field inside it. Fourier's About sign-in field is that path, as it was on 11.2.0.
- **N29:** the atlas note says that an Escape fold from a rail list button or the foot drops focus to the page as the rail settles folded (atlas's Dock.css hides the site layer). atlas's onEscape can move focus to the crest first.
