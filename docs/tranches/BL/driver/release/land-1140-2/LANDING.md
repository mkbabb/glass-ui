# The 11.4.0 landing, part 2: the owner's order of 15 December, then the release

The build seat (claude-opus-5-5), round 1 on 19 December from 17:26, and round 2 from 18:55
(the section after this one). Part 1's record is
`BL/driver/release/land-1140/LANDING.md`; its last section, the orchestrator's ruling at its
close, was read first, and this part lands by it, by the four owner-95 lanes' rulings and by the
owner-95 table's section 7.

`release/11.4.0` (the worktree `/Users/mkbabb/Programming/.glass-release-1140`) was at
`fc7dbd380`, 48 commits on `6d061ebb1` (v11.3.1), when this round started; its log was read
first. It is now at `df9374dc1`: 90 commits on v11.3.1, part 1's 48 and this round's 42 (49 to
90 below), all on top, none amended or moved. Nothing is pushed, tagged or published. The version
is 11.4.0.

**The guard refused every heavy and browser run of this round.** At 17:17 the disk watch set
`~/.claude/guard/DISK-LOW` (36 GB free; it clears above 60 GB). Free space rose to 53 GB by
17:26 and stood at 56 to 58 GB from 17:42 to 18:33 (the watch's log reads 57 GB at every tick
from 18:02), and the flag stayed set. One library build was tried at 17:53 and
refused (`readings/refused/build-1753.txt`, rc 75); no run was retried in a loop. So every reading
this round took is a light one: the unit files each fix touches, red before it and green on it,
the type check, `regen-exports` and the tree comparisons. Every witness that needs a build or a
browser is written, ready and not run: part 1's item's WebKit reading, the four lanes' browser
cells, the boot graph, the bundle ratchet, the pack, `verify:package`, `test:browser`, the
exits gate's part 4, the head's reading of the nine lanes and the corners captures. "The head's
readings" says which, and ROOT.md how to run them.

Each commit was built on a scratch tree (`trees/t`, a git archive of `fc7dbd380` without `docs/`
but for `ci.yml`'s eight files and `docs/design/tunable-anim.md`, its own git root, branch
`land`, `node_modules` a link to the main checkout's), then taken onto the branch with `git am`
(`tools/am-land.sh`, `readings/am.log`). The branch's tree outside `docs/` is the scratch tree's,
hash for hash after each `git am` (`readings/am.log`; at commit 90, `4d94b8a3e04625a5`, the two
listings read with unquoted paths), and the nine `docs/` files the scratch tree carries are the
branch's.

## Round 2: the critic's seven items, and how each was cured

Round 2 (claude-opus-5-5, from 18:55) read `critique.md` first and kept what held. The branch was
at `df9374dc1`, clean; round 2 put five commits on it (91 to 95), each built on the scratch tree
`trees/t` and taken onto the branch by `git am` (`tools/am-land.sh docs-changelog land
df9374dc1`, `readings/am.log` under "round 2"). It is now at `aeff7b39b`: 95 commits on
v11.3.1, none amended or moved. Its tree outside `docs/` is the scratch tree's, hash for hash
(`945852b70121f471`). Nothing is pushed, tagged or published.

`~/.claude/guard/DISK-LOW` was still set when round 2 began (58 GB free, the watch's log flat at
58 GB from 18:47; the flag clears above 60 GB) and stayed set through this round, so the guard
would refuse every heavy and browser run. None was tried; the flag was read before each step
(`ls ~/.claude/guard/DISK-LOW`). Every reading below is a light one (`guarded --light`), with
the red reading taken on the sheets or source before the fix and the green on the fix
(`readings/r2/`).

**B1, the readings past the unit files.** Still owed, all of them, in ROOT.md's order. Round 2
added two cells the cures need to the corners probe (`tools/shape/fixes.mjs`): `stadium` now
reads a wrapped Button and toggle item, a strip past 20rem and the vertical strip's tabs, and a
new `flip` cell reads a new harness page (`tools/shape/harness/pages/flip.vue`): a pill
SegmentedTabs's track and indicator, the search bar's plate, the primary and secondary Buttons,
a veil Card and a bare veil plate, the Configurator's aside, the pager, an
ExpandableContainer's trigger, the liquid fill, a Card and a resting rung, with nothing open, a
strong-scrim Sheet and a modal Dialog. It sets and clears the switch at run time and reads 48
frames each way: background, top border colour, backdrop filter, opacity and box shadow. A
property that changes with no frame between its ends is a jump. Then, at rest under the
switch, it reads every drawn element's backdrop filter outside a dock. With motion allowed and
under Reduce Motion, light and dark, 1440 and 390. Red is `shape-rows` and `df9374dc1`'s tree,
green the head.

**B2, the release gate.** Still owed with B1: the boot graph's ceiling against the demo build,
and the bundle ratchet rebound by `npm pack` after the committed tree's build, each its own
commit. No build could run.

**B3, the Slider's three unguarded `getAnimations`** (commit 91, `78af6a547`). The critic's
patch (`critique-r1/critic-r1.patch`, sha256 `88d4baf3203076ab`), applied unchanged: the fold's
landing after a mouse leaves (`landWhenFolded`), the shell's transition end (`onShellEnd`) and
the check that waits for a moving ancestor (`moving()`) each read `?.getAnimations?.()`, and
`no-web-animations.test.ts` gains the hover, leave, key focus and focus-out case. Red on
`df9374dc1`, 1 of 3 (`TypeError: shellRef.value?.getAnimations is not a function`,
`readings/r2/b3-red.txt`); green on the fix, the Slider's 15 files 93 of 93 (`b3-green.txt`).
Every `getAnimations` call in `src/` on the head is now guarded or sits beside an
`el.animate()` that needs the same API (`playSpring`'s `keep`, part 1's, which runs only after
its own `animate()`); 11.3.1's unguarded ones in the dock and the Command are as they were.
The CHANGELOG's "a site's own unit tests keep passing" holds for such a test. keyframes.js's two
Slider tests under jsdom are owed with the built package.

**B6, the stadium line and the bars** (commit 92, `1c5a7ade9`). `--radius-bar` and
`--radius-strip` read `min(var(--radius-control), var(--radius-xl))`: 6 px at the default, and
12 px under `--radius-control: var(--radius-stadium)` (and under the pill line), where 11.3 drew
12, so a two-line Button stays a rounded rectangle. `radius.css`, DESIGN.md (the paragraph and
the two rows), the CHANGELOG (the stadium line and the wrapped control's line), MIGRATION (the
two rows and the stadium paragraph), the tabs README and the Button's and the strip's comments
say so. The same commit corrects the two notes the critic found false: `radius.css`'s `static`
note (no glass file reads `var(--radius-field)` now) and `useBarShape.ts`'s "the panel corner".
Unit witness: `radius-role-canon.test.ts` "bounds a bar and the vertical strip at 12 px", which
resolves both under a stadium-sized control corner: red on `df9374dc1` (`b6-red.txt`), 48 of 48
on the fix, and `tests/styles`, `docs` and `design` 542 of 543 with the one dist-reading case
(`b6-green.txt`, `b6-styles-docs.txt`). Browser witness: `stadium`, as above. The letters'
"for every button" is true with the bound, so they stand.

**B5, the focus veil under the switch** (commit 93, `9cc9609e8`). Under `data-glass="opaque"` the
veil takes `opacity: 0` and `display: none`, with `transition: opacity var(--duration-fast)
var(--ease-standard), display var(--duration-fast) allow-discrete`: the critic's cure. A veil
up when the switch flips fades on its out clock and then leaves the page; one mounted under the
switch, a modal Dialog's, is never drawn, so the mount law and "no backdrop filter at rest" hold.
When the switch clears, an engaged veil comes back from 0 on its in clock (its existing
`@starting-style`). The file's laws stand (one backdrop sample, opacity the only transition with
a clock). Unit witness: `focus-veil.test.ts` "under the site's opaque switch, fades on its out
clock and then leaves the page", red on `df9374dc1`, green 17 of 17. Browser witness: the `flip`
cell's `dialog` page, and its resident-filter read.

**B4, the runtime flip** (commit 94, `edb327e62`). Of the critic's two cures, the level is tweened
at the root once, because enumerating legs could not reach every reader: besides the eight the
critic named, every overlay plate (`.glass-reveal` lists no fill or filter leg), the Table, the
Avatar, the Metric, a menu row, the fields' control surface and a site's own `bg-glass-*`
utilities read tokens the switch moves at the root. The cure:
- `:where(:root)` lists `--glass-level` and `--glass-grain-opacity` on the effect clock (200 ms,
  150 under Reduce Motion), in `components` at zero weight; `--glass-grain-opacity` is
  registered as a `<number>` (`--glass-level` already was). Every plate colour, rim and blur
  composed at `:root` from the level follows it, in both directions, and the brackets ease too.
- The switch no longer sets the five blurs at the root. A style query on `<body>` reads the
  root's level (`@container style(--glass-level: 0)`, a house idiom: `ladder.css` and the dock
  read `--glass-backdrop` the same way) and sets the five blurs and `--control-surface-blur`
  (composed from one of them at the root) to `none` once the level has reached 0. So a blur
  thins to `blur(0)` with the plate and leaves the page only then, and a flip back lifts the
  query in the first frame the level leaves 0. The deep rung and the veil, which compose their
  blur at their element, take `none` by the same query there.
- The firm plate's twin drops its own `backdrop-filter: none` (its blur is the overlay rung's).
- A strong-scrim Sheet's halo fades (`opacity: 0 !important`, over the inline fade glass
  writes on a detented or reduced sheet) and then takes `display: none` with
  `allow-discrete`.
- The grain: only the dock reads `--glass-grain-opacity` bare (the paper reads
  `--paper-grain-opacity` first); it now eases at the root.
- Commit 67's element legs stay; under the root's tween they follow it.
The CHANGELOG, MIGRATION and the README say what a flip does, with the two small steps left:
cleared while a strong-scrim Sheet is open, the halo comes back in one frame (no before-change
style from `display: none`, and an `@starting-style` would also delay the halo on every Sheet's
own open, out of step with its plate); and a Select or menu open as a phone-width sheet (the firm
plate, level 0.25) takes the last quarter of its firming in the flip's frame. Both go to the
owner with a default (below). MIGRATION names the root `transition` (a site's own `transition`
on `<html>` replaces it) and the grain's registration. Unit witness: the new
`tests/styles/opaque-flip.test.ts`, four cases: red 4 of 4 on `df9374dc1`'s sheets
(`b4-red.txt`), green 4 of 4. The orphan-partial gate first read the body rule unlayered; it
sits in `components` now, and the touched files read 936 of 942 with the six cases that read a
built `dist/` or demo (`b4-touched-2.txt`). Browser witness: the `flip` cell. Two things only a
browser can read: that each engine re-resolves the root's composed tokens on every frame of the
level's transition, and that the style query follows the animated level; if either fails, the
flip steps where it stepped before and the cell reads red.

**B7, `data-latch-live`.** Not changed: the name is the orchestrator's to rule, and the question
is below ("The landing", 7) with its two costs and the cheap change on each side.

**The critic's notes.** The `static` note and `useBarShape`'s comment: commit 92. The glide's
"a frame": commit 95 (`aeff7b39b`) gives the bound its figure, 1000/60 ms, a frame at 60 Hz and
two at 120, in the source comment and the CHANGELOG. The hints' simpler direction signal is
still owed with B1. The stale `data-latch-live` mark under Reduce Motion turned on while a unit
is out is harmless, as the critic found, and is part of question 7. LANDING's questions now carry
B4's kept steps and B7's name.

## The commits

| # | commit | what | witness | state |
|---|---|---|---|---|
| 49 | `56c905c74` fix(slider): a readout that stands back from the screen's edge is let out by every clip it stands past | part 1's close, item 1, the critic's first commit | the critic's `clip.mjs`, Chromium, in `land-1140/critique-r3/readings/` | landed as the critic's patch; WebKit owed |
| 50 | `5a8037766` fix(slider): a clipping box lets out the whole of a readout longer than its slider while the slider is inside it | the same, its second commit | the same | landed; WebKit owed |
| 51 to 63 | `393482246` … `f261ebcf9` | the corners lane's 13 rows, `git am` of `rows/` | the lane's | landed clean; the tree equals the lane's `cure.patch` on the same base |
| 64 | `0c2cf6ccc` fix(select): an option takes the list row's corner rule | the corners ruling, item 1, and `tokens/offsets.css`'s comment (item 5) | `picker-lane.test.ts` "G4": red on the rows, 10 of 10 on the fix; the theme cells with a Select open, owed | landed |
| 65 | `90dbe70fb` fix(field): the Textarea reads --radius-control, as the Input does | item 3 | `radius-role-canon.test.ts` "reads one name on both fields": red on commit 64, green here; the subtree cell, owed | landed |
| 66 | `3446c8ec8` feat(field): every field is bounded at the pill corner | item 2, choice 2, and `utilities/components.css`'s comment (item 5) | `radius-role-canon.test.ts` "bounds every field at the pill corner" and `radius-dialog-bind`'s pin; the stadium cells, owed | landed |
| 67 | `940b3345a` fix(glass): a runtime flip of data-glass="opaque" firms each plate over its clock | item 4 | `ModalOverlay.test.ts`'s plate legs; the runtime flip read frame by frame, owed | landed |
| 68 to 75 | `4368506ea` … `13e1f92bf` | the hints and strips lane's 8 rows | the lane's | 7 clean; row 07 re-cut (below); the tree equals the lane's `cure.patch` by `--3way` |
| 76 | `b0dc18f5c` fix(tabs): a strip with no layout gives no reading | the hints ruling, item 1 (the critic's eight lines) | `useStripOverflow.test.ts` "gives no reading while the strip has no layout": red on the rows (1 of 9), 24 of 24 with the tab and reveal files; the show-again cell, owed | landed |
| 77 | `f5d27075c` refactor(tabs): the feather's settle reads the port's own transitions, and only for SegmentedTabs | the ruling's notes 2 and 3 | the two settle cases and "reads no animation for the public reader": 2 of 10 red on commit 76, 25 of 25 | landed |
| 78 to 80 | `05a396420`, `5952bb7c5`, `8e0c512f7` | the latch lane's 3 rows | the lane's | row 01 by `--3way`, 02 and 03 clean; the tree equals the lane's `cure.patch` by `--3way` |
| 81 | `0c2e18ced` fix(motion): a latched unit the focus leaves is read again, and a unit the focus reaches is read rather than set | the latch ruling, item 1, and its notes 1 and 2 | four focus cases in `useScrollLatch.test.ts`: 4 of 40 red on the rows, 40 of 40; `focusleft` and `focusstop`, owed | landed |
| 82 | `f161409ca` fix(motion): a latched unit that is out takes the pointer from every box in it, and a unit kept live keeps each part's own pointer-events | item 2 | `pseudo` and `inverse`, owed | landed |
| 83 | `f59677d32` feat(slider): a value written from outside glides there | the glide lane's row | the lane's | landed clean, its author set to Mike Babb; the tree equals the lane's `cure.patch` |
| 84 | `fd224c808` fix(slider): a glide written in or after a long task starts no more than a frame before its write | the glide ruling, item 1 | the `heavy` cell, owed | landed |
| 85 | `702a8e8ec` fix(slider): a travel's frame check reads no animation where the page has none | item 2 | `no-web-animations.test.ts`: red on commit 84 (`root.getAnimations is not a function`), 92 of 92 in the slider's 15 files; the glide critic's site-style test with no setup file: 2 unhandled errors on commit 84, clean here | landed |
| 86 | `7fda34014` chore(release): 11.4.0 — version and CHANGELOG entry | the release | `tests/docs` and `tests/design`, 19 of 19 | landed |
| 87 | `b011f7263` docs(migration): 11.4.0 — each default that moved, with the line that keeps 11.3's | the release | the same | landed |
| 88 | `65d6c5b58` test(motion): the pointer rule reaches an out unit's pseudo-elements, and v-latch marks only a unit kept live | the latch ruling, item 2, its unit witness | `latch-pointer.test.ts`: 2 of 2 red on commit 81's code, 150 of 150 in the motion files on the head | landed, after commit 87, while the browser runs waited |
| 89 | `b9f275071` docs(design): the radius section gives the stadium line for 11.3's round ends, and the field corner's bound | the corners ruling, item 2, in DESIGN.md (the shape lane's canon row rewrote that section) | `radius-role-canon`, `token-hygiene`, `tests/docs`: 54 of 54 | landed |
| 90 | `df9374dc1` docs(changelog): 11.4.0's opaque switch names the one step left, and the boot line drops the demo's figure | the CHANGELOG's two lines a reading here corrected: the halo's step (the switch's fix leaves it), and the demo's eager graph, part 1's figure, which this release's lanes move and no build here could read | none needed | landed |
| 91 | `78af6a547` fix(slider): a mouse that leaves and a focus that goes read no animation where the page has none | round 2, B3: the critic's patch | `no-web-animations.test.ts`: red 1 of 3 on commit 90, 93 of 93 in the Slider's files | landed |
| 92 | `1c5a7ade9` fix(tokens): a bar and the vertical strip are bounded at 12 px, so the stadium line keeps 11.3's corner there | round 2, B6, and the critic's two comment notes | `radius-role-canon.test.ts` "bounds a bar and the vertical strip at 12 px": red on commit 91, 48 of 48; the `stadium` cell, owed | landed |
| 93 | `9cc9609e8` fix(glass): under data-glass="opaque" the focus veil fades and then leaves the page, so a modal mounts no backdrop filter | round 2, B5 | `focus-veil.test.ts`: red on commit 92, 17 of 17; the `flip` cell's `dialog` page, owed | landed |
| 94 | `edb327e62` fix(glass): a runtime flip of data-glass="opaque" eases the level at the root, so every surface firms over its clock and a blur leaves only at level 0 | round 2, B4 | `opaque-flip.test.ts`: red 4 of 4 on commit 93's sheets, 4 of 4; the `flip` cell, owed | landed |
| 95 | `aeff7b39b` docs(slider): a glide's start is bounded at 1000/60 ms before its write, a frame at 60 Hz and two at 120 | round 2, the critic's note | none needed | landed |

`readings/commit-map.txt` maps each to its scratch commit; `readings/witness-units.txt` holds
each unit witness with its red and its green, and `readings/unit-*.txt` the runs.

Owed, each its own commit when a build can run: the bundle ratchet rebound after part 1's item,
the boot graph's ceiling read against the assembled demo build (slimmed or rebound with its
reason), and the ratchet rebound after the release's commits, measured by `npm pack` after the
committed tree's build. Until then `verify:package` on the branch reads the ratchet at part 1's
3,381,604 against a package that has grown.

## Part 1's item: the readout's reach inside a clipping card

Part 1's ruling put this first: the critic's two-commit patch on `Slider.vue`
(`land-1140/critique-r3/critic-r3.patch`, sha256 `de3a676ae6eddcb5`), built as the critic drew
it. It applied with `git am` on `fc7dbd380` unchanged (commits 49 and 50). The critic's
Chromium readings stand for it (`land-1140/critique-r3/readings/clip-head+cure-chromium.log`:
the clip cells 0 of 56 on the head and 56 of 56 on the cure, the controls 40 of 40 on both, the
deep cuts 24 of 24, BM-5's own cells 12, 20 and 132 of their counts). Its WebKit reading, refused
in part 1, was refused again here: `tools/battery.sh webkit clip` runs it, `clip.mjs` on BM-5's
page from `base` (part 1's head) and from the cure, the deep cuts, then BM-5's own cells, with
the page carrying the critic's fixtures (`tools/bm5/harness.ts`, from
`land-1140/critique-r3/tools/bm5/`). The ratchet commit after it is owed with the others.

## Each lane's rows, and what was re-cut

Each lane's `rows/` went onto the scratch tree by `git am` (`tools/am-rows.py`,
`readings/am-rows.log`), each row as Mike Babb with a conventional subject in place of the row's
internal one (`tools/rows/subjects.tsv`); the glide row's own message stands. Then each lane's
range was set against its `cure.patch` applied to the same base in a scratch index
(`tools/cure-tree.sh`, `readings/rows-vs-cure.txt`): the trees are the same, hash for hash, in
all four.

| Lane | `cure.patch` sha256 (first 16) | Rows | On the head |
|---|---|---|---|
| corners | `2281d97eab7e94dd` | 13 | all clean |
| hints and strips | `1891abdba877eda3` | 8 | row 07 re-cut, the rest clean |
| latch | `8bfa7c85fbbca0de` | 3 | row 01 by `--3way`, 02 and 03 clean |
| glide | `e9392cfbe1e8d8d5` | 1 | clean |

- **The hints lane's row 07** (the port) failed plain at `segmented.css:57`, where the corners
  rows rewrote the comment over `--bouncy-slider-radius`, and `--3way` could not build its
  ancestor: the row names the lane's own blob of `tabs/README.md` after its row 06 (`c7731c0`),
  which the scratch tree did not have, since the corners rows had changed that file under it.
  Re-cut at its root: the lane's three tabs files after its rows 01 to 06 were rebuilt from
  v11.3.0's blobs with the six rows (`trees/anc`, read with `git show`, since deleted), which
  gave the three blobs the row names (`c7731c0`, `da6e4d6`, `15ff23e`), and `--3way` then
  applied with nothing unmerged and no marker.
- **The latch lane's row 01** failed plain at `tests/public-surface.spec.ts:395`, beside the hints
  lane's row, and applied by `--3way`.
- **The latch lane's row 03** is against `docs/design/tunable-anim.md`, which the scratch tree
  carries for it; it applied clean, as on the branch's sparse worktree.

## The fixes, each with its witness

Each fix is built at its root as its own commit, in the order its ruling names it. Each unit
witness below is red on the commit before the fix and green on it (`readings/witness-units.txt`).
Each browser witness is written and was not run: the guard refused it.

**The corners** (the ruling of 16 December 07:54).

1. *The Select option follows the list-row rule* (commit 64). A Select's list publishes its corner
   and its 4 px inset to the relay, and an option reads
   `min(var(--radius-control), max(var(--radius-floor), calc(var(--radius-ctx) - var(--radius-inset))))`:
   6 px by default, 2 px under `--radius-control: 2px`, 4 px under the three roles at 4 px, where
   it drew 6, 6 and 0. The row rule's comment in `utilities/base.css` says so. `tokens/offsets.css`'s
   comment, which gave the option's corner as 16 less 4, now says what bounds it. Browser witness:
   `tools/shape/fixes.mjs`, cell `option`, the surfaces page with a Select open under the defaults,
   `theme=4` and `site=ctl2` (a line added to the lane's harness).
2. *Question 2 on choice 2* (commit 66). Every field reads
   `min(var(--radius-control), var(--radius-pill))` at its element, so
   `--radius-control: var(--radius-stadium)` alone brings back 11.3's round-ended Buttons, icon
   Buttons, toggle items, touch Buttons and close button and keeps the fields at 16 px. The ruling
   names the Input, the Select trigger and the Textarea; the bound also reaches the NumberField
   (the shared field), the Command's field (which takes the Select trigger's corner), `.input-pill`
   and `.input-bar`, which drew 16 px in 11.3 and would otherwise take round ends under the line,
   and `--radius-field` itself, which value.js and keyframes.js read for their own tiles. The
   Select trigger's `rounded-control` utility gave way to a rule in `control-surfaces.css`, so a
   class a site passes still wins. `theme/radius.css` gives the stadium line and says what the
   pill line does; the CHANGELOG, MIGRATION and the letters give it too, and MIGRATION has a line
   for each part that still differs from 11.3 under it (the Badge, a menu row and a Select
   option, `.glass-well`, the DataTable's sort button, a Toast's action). The search bar's comment
   (`utilities/components.css:16-17`), which called its corner the stadium, is corrected in the
   same commit. Browser witness: cell `stadium`, the controls page under the line and under the
   defaults.
3. *Both fields on one name* (commit 65, before 66 since 66 rewrites the same lines). The
   Textarea reads `--radius-control`, as the Input does. Browser witness: cell `subtree`,
   `--radius-control: 12px` on the page's wrapper, not the root.
4. *The opaque switch tweens* (commit 67). The five rungs list their edge and their backdrop filter
   beside their fill, on the effect clock (`--duration-fast`, 200 ms, 150 ms under Reduce
   Motion); the Card's three lists and `.glass-card`'s add the fill and the frost; the Dialog's and
   the Sheet's plate legs (`--_plate-fade`, which their springs write inline) add the edge and the
   frost on the scrim's clock; and under the switch a focus veil that is up fades out on its own out
   clock where it was removed from the page. Browser witness: cell `opaque`, the surfaces page with
   nothing open, a Dialog and a Popover, the attribute set and cleared at run time and every frame
   read for 40 frames, a property judged a jump when no frame shows a value between its ends, with
   motion allowed and under Reduce Motion; the two Buttons, controls, are recorded beside the
   surfaces. Two changes the switch makes are still a step and are not reached by this commit: a
   strong-scrim Sheet's graded halo is removed by `display: none`, and the grain's opacity token
   moves at once. Round 2's critic found more (B4, B5); commits 93 and 94 cure them, in the
   round 2 section above.
5. *The two false comments*: in commits 64 and 66, above.

VEHICLES §1.4's sentence was already corrected in that file on 16 December 07:54, to the stadium
line; it is not touched here.

**The hints and strips** (the ruling of 16 December 09:58).

1. *A strip with no layout gives no reading* (commit 76): the critic's eight lines
   (`hint-strip-1140/critique-r3/tools/fix-nolayout.patch`, applied unchanged), and a unit case
   that hides a fitting strip with its padding standing, so a reading would find the tabs' span
   past its room, and the end observer reporting both members out of view. The browser witness is
   the critic's show-again cell, `tools/hint/probe.mjs` (the critic's probe, reading this seat's
   builds), `reshow` on the lane's rows and on the head, both directions, motion on and reduced,
   with `turn` and `flip` beside it. KeepAlive: the cell's second path takes the strip out of the
   document and puts it back.
2. *The critic's notes.* The feather's settle now reads the port's own transitions of a custom
   property: SegmentedTabs hands its port to the reader, and the public reader, which has none,
   reads no animation (commit 77). That also names the ramps once: their names are in
   `segmented.css` alone, where the reader matched them by a regular expression. A run-time turn of
   the direction lags one frame: the turn's own frame draws the window the old way, and `data-rtl`
   lands on the next, when the port's `transitionrun` reaches the reader. The CHANGELOG says the
   feather follows "a frame after the change".
3. *The direction signal.* Kept, with its comment. `direction` is not animatable, so no
   transition runs on it, and a `dir` attribute alone misses a CSS `direction`; the logical
   `inset-inline-start` read through a physical `left` is the smallest property that changes when
   either does. No simpler form was read in a browser (refused).

**The latch** (the ruling of 16 December 09:36).

1. *The focus hold ends when the focus leaves* (commit 81). The root hears `focusout` and reads
   the units on its path again, so one held in while wholly out of view goes out, and arrives with
   its siblings. In the same commit, the ruling's first two notes: both listeners are in the
   capture phase, and a `focusin` asks for a reading of the out units on its path rather than
   setting them in. For a unit that shows, the reading brings it in where it is (the critic's
   trial's rule: an out unit that holds the focus comes in on any edge reading that shows any of
   it, with no room); one wholly out of view stays out until it is seen. The hold itself stays.
   Browser witnesses: the critic's `focusleft`, `focusstop` and `focusbox` cells
   (`tools/latch/attack3.mjs`) on the lane's rows and on the head, and the lane's whole witness on
   the head, whose `focus`, `focus-top`, `focus-below` and `focus-hold` cells read the rest.
2. *The pointer rule reaches every box, and the keep-live path keeps each part's own* (commit 82).
   The out rule covers the unit's own `::before` and `::after` and its descendants'. For the
   keep-live path, `v-latch` reads, once per batch after its writes, whether a unit that is out
   still takes the pointer under glass's sheet (`pointer-events` not `none` with glass's tokens
   present), and marks it `data-latch-live`; the descendant rule leaves a live unit's parts alone.
   CSS cannot see a site's `pointer-events` on the unit, so the mark is the directive's. It is a
   new attribute on the DOM; MIGRATION names it. A unit a site's own listener drives through
   `useScrollLatch().observe` gets no mark. Unit witness: commit 88, which reads the rule's
   selectors and the mark on a live unit and not on a plain one, red on commit 81's code. Browser
   witnesses: the critic's `pseudo` and `inverse` cells. The README, the CHANGELOG, `scroll-choreography.css` and the atlas letter say what the
   rule does.
3. *The other notes.* The CHANGELOG says in one clause that find in page can highlight a match in
   the part of a hidden unit still on screen. SITES gives atlas's refs as of this landing
   (`u/lv-atlas` `d581ebb8`, the newest `u/o95-r11-atlas` `1d93e85c`). The lane's `trees/k` and
   `kdist-*` builds were already gone from the lane's folder when this round read it, so there was
   nothing to remove.

**The glide** (the ruling of 16 December 12:53).

1. *A glide's start is never dated before its write* (commit 84): the critic's two lines, the
   start the timeline's time or a frame before the write, whichever is later. The ruling's words
   are "clamped to the write's own time, as the critic's two-line trial does"; the trial clamps to
   a frame before the write, which keeps the lane's reason for dating a start back (a value
   written between frames holds no frame still), and that is what is built. Browser witness: the
   critic's `heavy` cell (`tools/glide/witness/probe.mjs`, 150 ms and 50 ms of work before, after
   and in the same flush), red on the lane's row and green on the head in Chromium, WebKit read
   unchanged, under `--cpu-cores 0`.
2. *No unguarded `getAnimations`* (commit 85): `travelRunning` returns no travel where the page
   has none, which covers BM-5's key step as well as the set. `tests/components/ui/slider/no-web-animations.test.ts`
   takes the setup's stub away and writes a value and steps a key; glass's own stub stays.
3. *The departures, ruled accepted*, stand as the lane built them. The ruling's text says a clock
   that writes every frame "glides one frame behind"; the code, the lane's readings and the
   CHANGELOG say a frame and a half.
4. *The notes.* The CHANGELOG's missed-frame line now says one missed frame no longer holds and
   jumps the thumb, and a stall of several frames holds it one frame fewer than before and then
   steps at most about twice the clock's step, three times under Reduce Motion. The value.js
   letter says a typed colour glides on a straight line over 200 ms, and only a write after 400 ms
   of quiet rides the spring. The atlas letter corrects the reply's sentence on a clock that writes
   every frame.

## The release work

- **The version and the CHANGELOG** (commit 86). `package.json` and the lock's two lines read
  11.4.0. The `## 11.4.0 — 2026-12-19` section (the date from `date`) sits above 11.3.1's, which
  stays as written. It is composed from the nine lanes' drafts: part 1's five as part 1's
  `CHANGELOG-11.4.0.md` corrects them, and this part's four as their rulings and the fixes above
  correct them, grouped by what a site sees (Corners, Glass, Hints, Strips, Scroll reveal, Motion,
  Slider, Overlays and Dialogs, Carousel and touch, FourierField, The boot), with a list of the
  defaults that change at its head. Beyond the rulings' corrections: BM-3's line that three parts
  keep their reduced form names two, since BM-5's row 7 gives the Slider its reduced glide in the
  same release; BM-5's row 1 line drops "a value written from outside still lands", which the glide
  row ends; and the readout's line says the capsule stays whole in a card that clips. The text is
  `texts/changelog-11.4.0.md`.
- **MIGRATION** (commit 87): an 11.4.0 section, above 11.0.0's, from the corners lane's table as
  its ruling corrects it (`--radius-control`'s line is now the stadium line, `--radius-field`'s
  value is the bound), a line for each part the stadium line leaves different from 11.3, and the
  lines the other lanes give a site to keep 11.3's (the keyframes.js floor, the hint delay, the
  port's direct-child selectors, `--ease-cartoon-punch`, Reduce Motion's own transitions,
  `useSpringMount`'s row, the Slider's `knob`, `expand`, `loupe`, a site transition on the thumb,
  a test by role, `--ui-coarse-scale`, `CarouselContext`). `MIGRATION.md` ships in the package, so
  the ratchet is measured after it. The text is `texts/migration-11.4.0.md`.
- **The boot graph** is owed: it reads a demo build, refused. Part 1 left 656 B of room under
  550 KiB at 562,544 B; this part adds the latch's chunk (its own, lazily loaded in the demo), the
  strip's reader and the hint's reading to the demo's entry where the entry imports them. The
  CHANGELOG no longer gives the demo's figure (commit 90); the cost a site pays stands.
- **The bundle ratchet** is owed, in its own commit, by `npm pack` after the committed tree's
  build.
- **regen-exports** reads exact on the head: `exportKeys 75/75, jsSubpaths=68, drops=0 adds=0
  targetMismatch=0`, fail-closed PASS and fidelity PASS (a light read of the source; the post-build
  symbol set is `verify:package`'s, owed).
- **The published roster and the surface counts** need the built package (`verify:package`'s
  claims, declarations, sheets and roster), owed. The new public names this part adds, each by its
  lane's brief: on `@mkbabb/glass-ui/motion-core`, `useStripOverflow` and the type
  `StripOverflow` (the hints lane, R-16), `useScrollLatch` and `vLatch` with their types (the
  latch lane, R-18); the tokens `--radius-mark` and `--radius-surface` (the corners lane, R-6);
  the Chip's `shape="rounded"` (R-2); the attributes `data-glass="opaque"` on `<html>` (R-21),
  `data-seats` (R-25), `data-latch` and `data-latch-from` (R-18), and `data-hoverable` on a hint
  (R-7); the class `.segmented-tabs__port` (R-15). One name is this landing's, not a lane's:
  `data-latch-live`, the mark the latch ruling's item 2 needs; it is named in the CHANGELOG and
  MIGRATION. `tests/public-surface.spec.ts` gains the three functions' rows by the lanes' own
  rows. The glide lane adds no public name.

## The head's readings

What this round read (light runs, `guarded --light`):

| Read | Result | Log |
|---|---|---|
| the type check, sources and tests, with the 11.4.0 packages' types in the overlay, before the build | sources rc 0; tests rc 2 with two errors, both the FourierField smoke test's import of the built `@mkbabb/glass-ui/fourier-math`, which part 1's head read clean after its build; the new slider test's one error was fixed in its own commit before landing | `readings/typecheck-pre.txt`, `typecheck-pre-2.txt` |
| the unit files the fixes touch, on the head, in one run at 18:09 (`tests/styles`, `gates`, `glass`, `docs`, `design`, `composables/motion`, and the dialog, sheet, card, select, command, tooltip, tabs and slider files) | 156 files, 1,267 passed, 2 expected failures, 14 skipped, 6 failed; the 6 read a built `dist/` or demo the tree has not built (the boot graph's three, the backdrop prefix, the dev warnings, the lightningcss polyfill), as on part 1's tree before its build | `readings/unit-touched-head.txt`, `witness-units.txt` |
| `regen-exports`, on the head | exact, 75 of 75 | this file |
| the four lanes' rows against their `cure.patch` | the same tree in all four | `readings/rows-vs-cure.txt` |
| the branch against the scratch tree | the same tree outside `docs/`, and the nine `docs/` files the same | `readings/am.log` |
| round 2: each cure's unit witness, red before and green on it | B3 1 of 3 red, 93 of 93; B6 red, 48 of 48; B5 red, 17 of 17; B4 4 of 4 red, 4 of 4 | `readings/r2/` |
| round 2: the unit files the flip and the bound touch (`tests/styles`, `gates`, `glass`, `tokens`, `docs`, `design`, the sheet, dialog and surface files) | 96 files, 936 passed, 2 expected failures, 14 skipped, 6 failed: the six that read a built `dist/` or demo, as before | `readings/r2/b4-touched-2.txt` |
| round 2: the branch against the scratch tree | the same tree outside `docs/` (`945852b70121f471`), and the `docs/` files the same | `readings/am.log` |

Owed, each written and ready (`tools/builds.sh`, `tools/battery.sh`, `tools/head.sh`,
`tools/exits/part4.sh`, `tools/shape/capture.mjs`, `tools/glide/witness/probe.mjs`; ROOT.md gives
the order):

- the library build, the type check after it, the demo build and its eager graph, the whole unit
  suite (`--maxWorkers=2`, with CI's eight docs files in the tree), the pack and
  `verify:package`, `test:browser` in Chromium and WebKit;
- each fix's browser witness above, red on its lane's rows and green on the head, in Chromium and
  Playwright WebKit, light and dark, at 1440 and 390, under Reduce Motion where it moves;
- part 1's item in WebKit, and BM-5's cells on the head;
- the four lanes' own witnesses on the head (the corners' cells and census, the hints and strips'
  `witness.mjs`, `versus.mjs` and `r3.mjs`, the latch's whole witness, the glide's seeking and
  real-time cells) and part 1's five lanes' (the rows' `witness.mjs`, BM-3's cells and sweep,
  BM-13's fit, BM-5's cells, BM-6's battery), in both engines;
- the exits gate's part 4 through the private-cache wrappers, phone and desktop, WebKit under
  `--exclusive webkit`;
- the corners captures retaken on the head (`tools/shape/capture.mjs`, the lane's 12 pages at 390
  and 1440, light and dark), to sit beside `shape-1140/captures/v11.3.0/`.
- round 2's cells: `stadium` with its bars and the vertical strip, and `flip` (nothing open, a
  strong-scrim Sheet, a modal Dialog; the resident-filter read at rest), red on `shape-rows`
  and on commit 90's tree, green on the head, in both engines;
- keyframes.js's two tests that drive the real Slider under jsdom
  (`playback-ribbon-contract.test.ts`, `transport-phone-dock.test.ts`), against the packed
  11.4.0.

A WebKit cell that meets build 2311's colour-mix abort is read again in 2370 or 2388; none ran.

## For the owner

- **The corners captures** are owed (above). The lane's own captures of its cure
  (`shape-1140/captures/cure/`, 48 pictures, its round 3) and of v11.3.0 (`captures/v11.3.0/`)
  stand until then; the head moves no corner those pages show at rest beyond the cure but the
  fields' bound under a site's stadium line, which no capture page sets, and the Select option's
  corner, which the Select page shows only open.
- **The questions** follow, each with its default.
- **The letters** are in SITES.md, one per site.


## The owner's open questions, each with its default

Every question the nine lanes put to the owner, and the owner-95 table's seven, as they stand at
this landing. None is answered here; each is built on its default.

**The owner-95 table** (`BL/design/owner-95-1215/VEHICLES.md`, section 5)

1. The control corner: 6 px or 8 px on buttons, tabs, fields and chips. *Default: 6 px, as
   built.*
2. The new corners become glass's default for every app in 11.4.0, each able to keep its round
   ends with one line; or atlas alone moves now and the other apps in 12.0.0. *Default: every app
   in 11.4.0, and the one line is `--radius-control: var(--radius-stadium)`, which brings back
   11.3's round-ended buttons and keeps the fields at 16 px (the corners lane's choice 2, built
   here).* The corners lane's two other choices stay his: rounder, not round
   (`--radius-control: var(--radius-pill)`, 16 px corners, a full pill only on a small control),
   or atlas alone in 11.4.0.
3. The hint's fade: 120 ms in and 100 ms out, or atlas card's 48 and 64 ms. *Default: 120 and
   100, as built.*
4. How long a dock waits before it folds: 2.4 s for a dock a hover opened, 6 s (3 s for a controls
   dock) for one a press opened. *Default: as stated; it ships with the dock redesign.*
5. A dock that sits in a row opens over its row and moves nothing beside it. *Default: it opens
   over its row; the dock redesign.*
6. Icons at nine tenths in a rounded-square button. *Default: nine tenths stays.*
7. The round dock and the round chip (`shape="pill"`) as options: kept round until 12.0.0, then
   removed, each app told to drop them as it takes the new releases. *Default: removed in
   12.0.0.*

**The corners lane** (`BL/design/shape-1140/LANDING.md`)

1. Question 2's line, as above. Built on choice 2 at this landing.
2. A seat carries the perimeter rung at 0.55, and the 11.3.1 WCAG lane's selected tab its own
   light share (0.72); inside a seat the seat's 0.55 wins. Both hold 3:1. *Default: as built.*
3. A light glass Card that seats nothing reads its checkbox, radio and switch edges at 2.78 to
   3.07 against its plate, and an unseated field's edge at 2.44. *Default: as built in 11.4.0;
   whether a glass Card carries the rung is the WCAG lane's to rule.*

**The hints and strips lane** (`BL/design/hint-strip-1140/LANDING.md`)

1. R-20, a plus face for the disclosure glyph, is optional and not built. *Default: the next
   minor.*
2. The indicator's frost switches in one frame when the strip's feather arrives and when it
   leaves (a masked box is a backdrop root). *Default: as built; a feather that is not a mask is
   later work.*

**The latch lane** (`BL/design/latch-1140/LANDING.md`): no question to the owner. Its departures
from the relay (Web Animations, a frame's flips told on the next frame, `room`, the focus rules)
are described in the atlas letter.

**The glide lane** (`BL/design/glide-1140/LANDING.md`): its departures were ruled accepted at its
close (a set after 400 ms of quiet; a stream gliding over one and a half intervals, up to
200 ms; a clock that writes every frame gliding a frame and a half behind rather than landing).
The ruling's text says "one frame behind"; the code and the CHANGELOG say a frame and a half,
which is what the lane measured.

**The carousel rows** (`BL/design/rows-1140/LANDING.md`)

1. The caption and dots change at the finger's lift, and a flick turned back at the lift shows the
   slide under the finger for 25 to 51 ms first. *Default: at the lift, as built.*
2. One curve pair for the two reduced dips, the Carousel's and the settle player's. *Default: the
   player takes `--ease-in` and `--ease-apple`. Not built: 11.4.0 ships two pairs.*
3. A box inside a Card reads the Card's corner, not the Dialog's round it. *Default: yes, as
   built.*
4. A room Card pads 20 px, 12 on a narrow screen. *Default: as built.*
5. A short Select is counted by its options alone. *Default: the count alone.*
6. The touch scale moves to 1.25 in a minor. *Default: 11.4.0, with the letters.*

**BM-3** (`BM/build/bm-3/LANDING.md`)

1. Each spring's clock is its band settle. *Default: as built.*
2. The keyframes.js floor goes to 6.6.1 in a minor. *Default: as built, each letter asking for
   the bump first.*
3. A site's own transition keeps its clock under Reduce Motion. *Default: as built, each line
   named in its letter.*
4. A site's fade on a spring clock lands at once under Reduce Motion. *Default: as built, with
   `--duration-normal` given as the fix.*
5. The 17 cut legs and the moves the rule does not reach. *Default: each goes with the work that
   owns the part.*
6. A clamped control meets its rest at the speed it had. *Default: as built.*
7. The Command list runs on a 280 ms fallback. *Default: a row of its own after 11.4.0.*
8. A canvas paints at once under Reduce Motion. *Default: a row with the Blob's next body.*
9. On bloom a Popover is at 0.84 of its rise and 0.93 of its fade at 200 ms. *Default: as
   built.*
10. `--ease-cartoon-punch` is read nowhere. *Default: 12.0.0 removes it.*
11. The canvas's brightness lift is gone. *Default: as built, with value.js told.*
12. A site that fades one view-transition picture itself brightens the shared page under Reduce
    Motion. *Default: as built, named in keyframes.js's letter and the CHANGELOG.*

**BM-13**: the demo's Heart preset takes the package's order for its tied terms. *Default: land
as built.*

**BM-5**

1. A slider with a knob and a readout starts four motions on a press. *Default: all stay.*
2. Under Reduce Motion a step glides and colours fade over 100 ms. *Default: ship both.*
3. The expanded view is bigger, not finer. *Default: finer travel is its own work, shown first.*
4. No lens and no frosted page on a held slider. *Default: as built; `loupe` goes in 12.0.0.*
5. A colour slider keeps its ring. *Default: the ring.*
6. Every site's single-value sliders lose their knob unless the site sets `knob`. *Default:
   thumbless where no site asks.*
7. A slider inside a blended group stays in the page. *Default: as built.*
8. A slider in use is cut by its scroll panels. *Default: as built.*
9. Where the browser cannot anchor, a fast scroll can leave the track a frame or two behind.
   *Default: placed by script.*
10. fourier's timeline says its value twice. *Default: no switch in 11.4.0; its letter asks.*

**BM-6**

1. A Dialog opened from a control fades where it stands rather than returning to it. *Default:
   fade where it stands.*
2. `useSpringMount`'s presence stays in the Dialog and the Sheet. *Default: it goes in 12.0.0.*
3. The touch slide through a menu is a prop on the trigger. *Default: yes, next round.*
4. ExpandableContainer still returns to its origin as it closes. *Default: keep it.*
5. The side Sheet keeps two blurs. *Default: unchanged in 11.4.0, asked of Home Assistant.*
6. The form a SegmentedTabs takes when it does not fit a phone. *Default: not in 11.4.0.*
7. The stacked swap (`<Presence swap>`). *Default: its own lane.*
8. A Dialog grown from its opener keeps its own blur beside the veil's. *Default: keep it.*
9. The frost round a small Dialog is the plate and a 7rem ramp, so on a phone the words just above
   it are mostly sharp. *Default: the plate's own size, named in the letters as the largest change
   a phone sees.*
10. A popover or menu closed before its entrance lands finishes its travel as it fades.
    *Default: leave it.*

**The landing**

1. The boot graph's ceiling went from 506 to 550 KiB in part 1, because value.js 4.3.0's colour
   grammar reaches the shell through `oklchToLinear`'s module; a site that draws the aurora's
   still ground at boot pays about 40 KB too. *Default: ship it, with a value.js leaf for the
   conversions as the next row.* No site at its origin/master mounts glass's aurora, so no
   letter names it.
2. A readout across the slider's axis can still leave the screen: a slider 6 px from the top
   shows its readout at −18 to 6 px, and a vertical slider 12 px from the right edge shows it past
   that edge. No site at origin/master mounts a vertical glass slider. *Default: as built in
   11.4.0, with a later row that stands the readout on the side with room.*
3. Where the screen's edge cuts a slider, a readout narrower than the slider stops at the
   screen's edge, beside its thumb over the cut end. *Default: as built.*
4. The opaque switch cleared while a strong-scrim glass Sheet is open: its edge halo comes
   back in one frame (a faint band, the card's colour at 10 to 34 %, then the frost grows with
   the level). Fading it back would need an `@starting-style` that also delays the halo on
   every Sheet's own open, out of step with its plate. *Default: as built.*
5. The opaque switch flipped while a Select or menu is open as a phone-width sheet (the firm
   plate, already at a quarter of glass's level): the last quarter of its firming lands in the
   flip's frame; its blur eases. *Default: as built; a private root scalar would ease it.*
6. glass sets `transition` on `<html>` (zero weight, `components`) so the level and the grain
   ease at the root. A site's own `transition` on `<html>` replaces it, and the switch then
   steps for that site; MIGRATION tells it to list `--glass-level` and `--glass-grain-opacity`.
   No site at the refs in SITES.md sets one. *Default: as built.*
7. **For the orchestrator: `data-latch-live`.** A public DOM attribute this landing minted for
   the latch ruling's item 2 (a unit a site keeps live keeps each part's own `pointer-events`);
   R-18 allowed `data-latch` and `data-latch-from`, and the ruling names no mechanism. CSS
   cannot see a site's `pointer-events` on the unit, so `v-latch` reads it at the flip. Its
   costs: one `getComputedStyle` per batch with an out flip, read after the batch's writes, so
   it forces a style pass (the latch lane's "no added style time" was read before it
   existed); and a mark read only at the flip, so a site's `pointer-events` set while the unit
   is out reads stale (as does Reduce Motion turned on while it is out, harmless until the
   media turns back). The cheap change on each side: keep it and read it in the next frame
   before that frame's writes, which adds no style pass and leaves a kept-live unit's
   click-through layers live for one frame; or drop it for the critic's trial (`inherit
   !important` on every box of an out unit, three lines), which hands a kept-live unit's `auto`
   to a layer that lets clicks through while the unit is out. *Default: as built, pending the
   ruling; the README, the CHANGELOG, MIGRATION and the atlas letter name it.*
