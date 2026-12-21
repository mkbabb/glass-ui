# The 11.4.0 landing, part 4 of 4: what the release's battery found

The build seat (claude-opus-5-5, asserted from its own system identity), round 1, from 09:15 on
21 December (times are this Mac's, EST, from `date`). This folder was empty when the round began.

**Round 2** (the same seat, from 16:16) answers the round-1 critique (`critique.md`), whose one
blocking item, B1, found a false sentence under item 1: this record said the width is held while
the list is open. It is not. `useSheetWidth` follows the width while the list is open and holds
it only through the exit. The sentence is corrected under item 1, and the turn it missed is read
and recorded there ("A turn across 30rem while the list is open"), on the head, `e107a8169` and
v11.3.1, in each engine. As B1 asks, no code changed: the branch is still at `380ec2b57`, nothing
committed, pushed, tagged or published. The plate under a turn and the critique's note 1 are
questions 3 and 4. The two commit messages `texts/` lacked (note 6) are now there. The round's
readings are in `readings/r2/`, and its cell and runner are `tools/turn.spec.ts`,
`tools/turn.config.ts` and `tools/turn.sh`.

**The branch is at `380ec2b57`, 121 commits on v11.3.1; version 11.4.0; nothing pushed, tagged or
published.** Seven commits went on top of `e107a8169` (115 to 121), none amended or moved: the
cure for items 1 and 2, its CHANGELOG and MIGRATION lines, the cells items 2 and 3 name, a fix to
the opaque switch's setter in the new cell, and the ratchet's rebind. The whole exits gate, 16
parts, passes on the head with no failed cell, and the release's readings hold: verify:package
`CLEAN`, the unit suite 3,493 passed and 4 expected failures, test:browser 545 of 545 (one
constellation cell missed its frame count once at a load near 96 and held in a five-leg A-B-A and
a full second read), the boot graph 431 B under its ceiling. The worktree is clean.

The disk watch set DISK-LOW at 09:06:53 and cleared it at 13:09:32. For those four hours every
build and browser run of this seat waited in `g.sh` (`readings/disk-waits.log`); the unit witness
and the type check ran as light runs meanwhile, and commits 115 to 119 were made at 09:40 to
09:41 from the unit witness, before the browser reads, which then confirmed them (120 at 13:15,
121 at 13:46). No run
was refused for the kernel zone. At 09:52 the seat stopped seven queued waiters (none had
started) and ran its reads as one serial queue, so that no more than one of its runs held a
guard slot at a time once the flag cleared.

The round read `git log` on `release/11.4.0` first: the worktree
`/Users/mkbabb/Programming/.glass-release-1140` at `e107a8169` (`cc6edbad5` and the release seat's
re-dating of the CHANGELOG), 114 commits on v11.3.1, clean, not pushed. It then read the release
seat's record (`final-1140/PUBLISH.md`) and its critique, the logs and scripts in
`~/.dev-logs/glass-1140/rel-final/`, part 3's LANDING, ROOT and SITES, the corner ruling
(`BL/design/owner-95-1215/VEHICLES.md`, sections 1, 5 and 7) and the short Select's ruling
(`BL/audit/triage-1119/PLACED.md`, lines 30 and 40, and `BL/design/rows-1140/LANDING.md`).

By the brief, the commits go on the branch in the release worktree, on top, none amended or moved;
nothing is pushed, tagged or published. The worktree's own `node_modules` (the 11.4.0 lock:
keyframes.js 6.6.1, value.js 4.3.0, `@mkbabb/fourier` 0.2.0) is kept, and nothing was installed
anywhere. Every git command named its tree with `git -C` and a checked absolute path; no checkout,
reset, clean or stash ran in the worktree, the main checkout or any tree.

## The commits

| # | commit | what | witness | state |
|---|---|---|---|---|
| 115 | `b816aae38` | fix(select): below 30rem a short list keeps the sheet's firm plate (items 1 and 2) | `sheet-plate.test.ts` red on `e107a8169`, green with the Select folder (33 of 33); the phone Select's glass cells red on `e107a8169` in Chromium (3.75 and 2.97:1), green on the head (7.65:1 or more); the reduced-transparency cell red on `e107a8169` in Chromium, green on the head; the plate probe at 390 from 28 red to 0 in Chromium (20 list reads, 8 under reduced transparency) and from 20 red to 0 in WebKit | landed |
| 116 | `576956615` | test(exits): a phone Select or dock menu is read solid under the opaque switch too, in both engines (item 2) | the cell itself: red on `e107a8169` in Chromium (reduced transparency), green on the head in each engine | landed |
| 117 | `ec2198ec4` | test(controls): a touch SegmentedTabs strip seats its ends round tabs at the control corner (item 3, restated by the corner ruling) | the old cell fails on `e107a8169` and passes on v11.3.1 (the battery); the restated cell passes on `e107a8169` and the head in each engine | landed |
| 118 | `295244594` | test(exits): a dock Select's short list leaves at its field, and a long list's sheet keeps its clauses (item 3, restated by the short-list ruling) | the old cell fails on `e107a8169` and passes on v11.3.1 (the battery); the restated cell and its long form pass on `e107a8169` and the head in each engine | landed |
| 119 | `789334306` | docs(select): a short Select on a phone opens at its field on the firm plate its sheet wore (items 1 and 2) | the CHANGELOG entry and its list of defaults, and MIGRATION's line, read against the probe's figures | landed |
| 120 | `319aba37e` | test(exits): the cell sets the opaque switch as the root element appears (item 2) | WebKit read the root's `data-glass` as `null` under the first form, so the switch was never set there; with the fix the cell and the probe read `none` and alpha 1 under the switch in WebKit | landed |
| 121 | `380ec2b57` | chore(build): bundle-ratchet rebind 3427087 -> 3427117 | `npm pack --dry-run` after the library build of the committed tree at commit 120 (+30 B); `verify:package` `CLEAN` at the datum | landed |

The messages are in `texts/msg-<commit>.txt`. Commit 116 holds the exits spec with item 2's cell
alone (`texts/stage/spec.item2.ts`, staged through `git hash-object` and `git update-index`, with
no interactive add), and commit 118 the rest of that file.

## Item 1: the phone Select's rows under 4.5:1

**The cause.** `b585625e2` opened a Select of seven options or fewer at its field below 30rem, and
`SelectContent.vue` stamped the firm plate on the sheet form alone (`:data-plate="sheet ? 'firm' :
undefined"`). The short list at phone width therefore wore the floating plate a wide screen's
list wears: alpha 0.22 in light and 0.26 in dark, where 11.3.1's sheet wore 0.80 and 0.82. The
ruling that made the change had put the short list on the firm plate: the default the owner said
yes to on 2026-11-19 reads "a list of seven rows or fewer with no search field opens anchored at
its trigger on 11.1.1's firm plate" (`BL/audit/triage-1119/PLACED.md:30`, the owner's words at
`:40`). The build of that row kept the form and dropped the plate.

**The cure, at that root** (`b816aae38`). The plate follows the width, as the dock's menu does
(`DropdownMenuContent.vue`, the firm plate from the dock stamp and the width): below 30rem a
Select's list wears the firm plate in either form, the sheet and the short list at its field
alike; above 30rem the anchored list keeps the floating plate, as in 11.3.1. The width is read
as the list opens and followed while it is open: `useSheetWidth` listens to `(width < 30rem)`
from the open until the close, and the plate binds to that live value. At the close the listener
goes and the value stays, so a list leaves on the plate it wore when it closed, which is the plate
it opened on unless the viewport crossed 30rem while it was open. A list the viewport turns
across 30rem while it is open changes plate in one frame (below). The firm plate is the one
11.3.1's sheet wore (`glass/surface-axis.css`): the overlay
rung's ink and blur at level 0.25, its muted and error inks seated for 4.5:1. No new rule and no
new value; the comments in `SelectContent.vue`, `sheet-width.ts` and `surface-axis.css` say the
plate is the width's.

**The witnesses.** The unit clause in `tests/components/select/sheet-plate.test.ts` (a
seven-option list at sheet width opens at its trigger on the firm plate): red on `e107a8169`'s
source ("expected null to be 'firm'", `readings/unit-red.txt`), green on the cure with the Select
folder, 8 files and 33 tests (`unit-green.txt`), and with the nine files that read the touched
sources, 208 tests (`unit-green-near.txt`). The exits cells
`glass · a phone Select is glass with its rows at 4.5:1 over a busy ground`, light and dark, as
the gate has them, and the plate probe (`tools/plate-probe.mjs`), which reads the dock's
five-option Select and the plain five-option Select on the exits harness's busy ground, and the
demo's routes that open a short Select at 390: `/dock/chrome` (the App Chrome's View, 3
options), `/dock/dials` (the figure page's Range, 3), `/forms/select` (4) and `/dock/transport`
(its dock rests folded, so no Select shows; not read). The probe reads every cell at 390 and
1440, under a coarse and a fine pointer (`matchMedia` confirms each), light and dark, one browser
an engine and a context a cell: Chromium 149.0.7827.55 with `--use-gl=angle --use-angle=metal
--enable-unsafe-webgpu --ignore-gpu-blocklist`, and Playwright WebKit 26.5 (build 2287, as the
gate runs it). The red reads ran on `trees/base`, `e107a8169` with the witnesses as written; the
green on the head; the same on the v11.3.1 archive.

| Read | `e107a8169` | head | v11.3.1 |
|---|---|---|---|
| unit clause | red | green | (no clause) |
| Chromium cells, light | red: alpha 0.22, rows 6.45 and 3.75:1 | green: alpha 0.80, rows 10.97 and 11.42:1 | green: the sheet, 11.05 and 13.20:1 |
| Chromium cells, dark | red: alpha 0.26, rows 3.09 and 2.97:1 | green: alpha 0.82, rows 8.29 and 7.65:1 | green: the sheet, 7.61 and 6.50:1 |
| WebKit cells, light and dark | pass (material read, contrast recorded) | pass | pass |
| probe at 390, Chromium, 20 list reads (five lists, both pointers, both schemes) | 20 red: no firm plate; rows from 3.75:1 in light and 2.23:1 in dark on the harness, 3.61:1 on `/dock/dials` and 4.20:1 on `/dock/chrome` in light | 0 red: every list at its field on the firm plate, alpha 0.804 light and 0.816 dark, `blur(22px) saturate(1.5)`, nothing nested; rows 6.52:1 or more (harness 10.32 to 12.14 light, 6.52 to 8.29 dark; demo 9.46 to 14.03 light, 8.99 to 11.36 dark) | every list a sheet on the firm plate; rows 6.50 to 13.83 (harness 10.97 to 13.53 light, 6.50 to 7.61 dark) |
| probe at 390, WebKit, 20 list reads | 20 red: no firm plate (alpha 0.22, 0.259) | every list at its field on the firm plate, the same alpha and blur as Chromium's | the sheet, the same plate |
| probe at 1440, both engines | the floating plate, alpha 0.22 and 0.259 | the same, unchanged | the same |

The head's figures are `readings/green-chromium-probe.table.txt` and `green-webkit-probe.json`
(`tools/plate-table.mjs` gives the table), `e107a8169`'s `red-chromium-probe.table.txt` and
`red-webkit-probe.json`, v11.3.1's `v1131-chromium-probe.table.txt` and `v1131-webkit-probe.json`;
the cells' logs and reports are `<label>-<engine>-cells.log` and `.json`. Playwright WebKit paints
no backdrop blur, so its contrast figures (rows over the unblurred bars) are recorded, not judged,
as the cell itself does.

**At 1440, recorded and not changed.** A wide screen's anchored list keeps the floating plate, as
in 11.3.1, and over the harness's busy ground its rows read 4.25 to 4.95:1 in light and 1.95 to
3.25:1 in dark in Chromium, on the head and on v11.3.1 alike, cell for cell; on the demo's pages
they read 5.67:1 or more. The cells read the phone alone ("the firm plate is the phone form's"),
and this part changes nothing at 1440. It is a question below.

**A turn across 30rem while the list is open (round 2, B1).** The critic read it first
(`critique.md`, B1, and `critic-r1/cp-*.log`, `wp-*.log`): a short list open at 390, set to
844×390, goes from `data-plate="firm"` to none in one frame in each engine, alpha 0.804 to 0.22
(step 0.584); on `e107a8169` the same list keeps its plate (step 0). Round 2 read it again with
its own cell (`tools/turn.spec.ts`, run by `tools/turn.sh`): the exits harness's five-option dock
Select, opened, then the viewport turned while it is open (390×844 to 844×390, and 844×390 to
390×844), sampled on every frame for 900 ms, then closed with Escape and sampled through its exit.
It ran light and dark on chromium-phone and webkit-phone (the gate's projects, the Chromium GPU and
ANGLE flags, WebKit build 2287 under `guarded --exclusive webkit`), one guarded run a tree and an
engine, 16:19 to 16:22, all 4 cells passing in every run (the cell records and asserts nothing).
The head was read on the critic's tree at `cure` (blob for blob `380ec2b57` outside `docs/`, read
with `git ls-tree`), `e107a8169` on its `wbase`, and v11.3.1 on the release seat's archive. Logs and
reports are in `readings/r2/` (`r2-<tree>-<engine>.log` and `.json`, with every frame in the
`turn` attachment). The figures are the same in each engine.

| Read (each engine) | `e107a8169` | head `380ec2b57` | v11.3.1 |
|---|---|---|---|
| open at 390, turned to 844 | anchored, floating plate, 0.22 light and 0.259 dark throughout (step 0) | anchored throughout; `firm` to none in one frame, alpha 0.804 to 0.22 light (step 0.584) and 0.816 to 0.259 dark (step 0.557) | a sheet on `firm` to anchored and floating in one frame, the same alphas and steps |
| open at 844, turned to 390 | anchored, floating plate throughout (step 0) | anchored throughout; none to `firm` in one frame, 0.22 to 0.804 light, 0.259 to 0.816 dark | anchored and floating to a sheet on `firm` in one frame, the same steps |
| the exit after the turn | one alpha on every exit frame (the floating plate) | one alpha and one plate on every exit frame, the plate the list wore at the close (22 to 27 frames) | the same |

So the short list now does under a turn what 11.3.1's sheet did: it changes plate in one frame
when the viewport crosses 30rem while it is open, and leaves on the plate it wore at the close.
Its form holds (anchored at its field on each side of the line), where 11.3.1's five-option list
changed form as well. It is no regression against v11.3.1. On `e107a8169` the short list held its
plate under a turn because it never wore the firm plate at all, the loss item 1 cures. Whether a
list's plate should hold for the whole open, or ease, under the owner's law that nothing changes
in one frame is question 3. `sheet-width.ts`'s comment carries the same imprecision as this
record's first sentence did, from 11.3.1 ("a surface leaves in the form it opened in"), true for
an open the viewport does not turn under; the critique asked for no code change in this part, so
the comment is left for question 3's patch.

## Item 2: the phone Select under reduced transparency

**The cause.** The same binding. Under reduced transparency the root's level falls to 0, which
makes every plate solid, but a rung's blur token then computes `blur(0px) saturate(1.5)`, not
`none` (the orchestrator's ruling at the close of `owner-95-1215/VEHICLES.md` section 7, item 1,
names the same reading). The firm plate has its own bracket, which sets `backdrop-filter: none`
under `prefers-reduced-transparency: reduce` and `forced-colors: active`, and the opaque switch's
twin of it (`:root[data-glass="opaque"] [data-plate="firm"]`, with the five blur tokens set to
`none` from `<body>` once the level reaches 0). The short list never reached either.

**The cure** is item 1's commit: the rule that gives the anchored list its rung is the `data-plate`
binding, and with the firm plate the list takes the firm plate's brackets. **The cell**
(`576956615`) now reads both phone projects: reduced transparency first in Chromium (through CDP,
the emulation lifted after), then the opaque switch set from the first frame, in each engine,
each with no backdrop filter and alpha 1. It reads the dock's DropdownMenu the same way.

**The witnesses.** The cell as `576956615` and `319aba37e` leave it, and the probe's `reduced`
(Chromium) and `opaque` (both engines) cells on the dock's and the plain Select, at 390 and 1440,
both pointers, both schemes.

| Read | `e107a8169` | head |
|---|---|---|
| Chromium cell, the Select | red: reduced transparency `blur(0px) saturate(1.5)`, alpha 1; the opaque switch `none`, alpha 1 | green: `none` and alpha 1 under each |
| Chromium cell, the dock's DropdownMenu | green (already on the firm plate) | green |
| WebKit cell, the Select and the menu (the switch alone) | green: `none`, alpha 1 | green |
| probe at 390, Chromium | reduced: 8 red (`blur(0px) saturate(1.5)`); opaque: 8 green | reduced and opaque: 16 green, each list `none` and alpha 1 on the firm plate |
| probe at 390, WebKit | opaque: 8 green | opaque: 8 green |
| probe at 1440, Chromium | reduced: `blur(0px) saturate(1.5)` at alpha 1; opaque: `none`, alpha 1 | the same, unchanged (as v11.3.1 under reduced transparency; v11.3.1 has no switch) |

So the loss under reduced transparency was Chromium's emulated media path alone, and on the phone
it is cured; the opaque switch already left the short list solid in each engine on `e107a8169`,
and the cell now reads it there and holds it. The cell's first form set the switch from an init
script on `document.documentElement`, which WebKit runs before the root element exists: the
switch was never set there (the probe read the root's `data-glass` as `null`), so the cell's first
WebKit reads (`red-webkit-cells`, `green-webkit-cells`) and the first red WebKit probe say nothing
of the switch. `319aba37e` sets it as the root appears; the reads that count are `red2-webkit-*`,
`green2-webkit-cells` and the head's probes, which ran after the fix. A desktop list under
reduced transparency keeps `blur(0px) saturate(1.5)` over a solid fill, as in 11.3.1; the cell
reads the phone alone.

## Item 3: two cells written for 11.3's design

**The SegmentedTabs strip on touch** (`ec2198ec4`, `release-11-1-1-controls.spec.ts`). The cell
asked every strip, tab and plate for round ends on touch: in 11.3 a touch tab grew to half the
touch floor. The corner ruling on the owner's order of 2026-12-15 (`owner-95-1215/VEHICLES.md`
section 1.1: the control role, 6 px, on "SegmentedTabs tab and indicator in both orientations";
question 1's default, 6 px) gives every control the control corner, and `f7818e03b` and
`26faba0f5` built it: a touch tab keeps the desktop tab's corner and the track stays concentric
round it (CHANGELOG "Controls have 6 px corners": "A tab keeps 6 px under a touch pointer too").
The restated cell reads each tab and the plate at the control corner the strip's own scope
resolves (a probe with `border-radius: var(--radius-control)` set beside the strip), the strip's
corner seated round them (the tab's corner plus the strip's trim, its padding), the strip at
least 44 px tall, and each tab a 44 px target, at the compact width and as a bar. Its comment
names the ruling.

**The dock Select's leave** (`295244594`, `release-11-1-1.spec.ts:77`). The cell expected the
harness's five-option dock Select to open as a sheet on the phone and stopped on that line, so its
exit clauses were never read at 390. The owner ruled on 2026-11-19 that a short list opens at its
trigger and the bottom sheet is for long lists and large items (`triage-1119/PLACED.md:40`, study
G7, "answered yes by the owner on 2026-11-19 evening", `driver/resume/STOP-2026-11-19-battery.md:13`);
`b585625e2` built it for 11.4.0 (CHANGELOG "A short Select opens at its field on a phone"). The
restated cell reads the five-option list at its field at both widths, its form, material
attribute, backdrop and fill on every exit frame, its x within 12 px and width within 1 px, and its
place at its trigger within 12 px. So that the sheet's leave stays read at 390, the harness takes
`?long=1`, which gives the same dock Select eight options, past the seven a phone opens at the
field; the cell's long form reads it as a sheet on the phone with the sheet's clauses (x within
1 px, no rise, no frame further than its own height). Its comment names the ruling.

Nothing else in either cell changed. No other failed cell was restated.

**The readings.** A restated cell reads the ruled design, so it holds on `e107a8169` as on the
head; its red is the old cell's, which the release battery read failing on every `e107a8169` run
and passing on every v11.3.1 run (`final-1140/PUBLISH.md`, step 4e). The restated cells, run in
the witness reads above:

| Cell | `e107a8169` (Chromium, WebKit) | head (Chromium, WebKit) |
|---|---|---|
| `round` compact and wide, phone (desktop skips) | 2 of 2, 2 of 2 | 2 of 2, 2 of 2 |
| `form` short dock Select, phone | 5 of 5, 3 of 3 (WebKit skips `outside` and `trigger`, as before) | 5 of 5, 3 of 3 |
| `form` short dock Select, desktop | 5 of 5, 5 of 5 | 5 of 5, 5 of 5 |
| `form` long dock Select, phone (the sheet) | 5 of 5, 3 of 3 | 5 of 5, 3 of 3 |
| `form` long dock Select, desktop | 5 of 5, 5 of 5 | 5 of 5, 5 of 5 |

The corners read in each engine: the control corner 6 px, the trim 3 px; the strip 50 px tall at
9 px, the plate and each tab 44 px at 6 px, compact and wide. The short dock Select's leave at
390, read for the first time, keeps its form (anchored), its material, backdrop and fill on every
exit frame and stays at its trigger in each engine, on `e107a8169` and on the head, which is the
leave the battery could not read. The film of each is in the cells' JSON reports (attachments
`film` and `corners`).

## Item 4: the whole exits gate

`release-11-1-1/gate.sh`'s four parts by its four projects, on the head at `380ec2b57`, one
Playwright process a part, `--workers=1`, through the private-cache wrappers
(`driver/private-vite-cache/`, copied into the worktree untracked; the cache `trees/vite-cache-head`),
`GLASS_UI_DEMO_OWN=1` on a free port a part. WebKit (build 2287, the gate's own config) one
`guarded --exclusive webkit --timeout 75` call a project (`tools/wk-batch.sh`); Chromium one
`guarded --timeout 60` call a part (`tools/x-project.sh`); one at a time (`tools/queue2.sh`,
14:44 to 15:21). Logs `readings/b-x-<project>-<part>.log`, reports `x-<project>-<part>.json`,
the tallies `b-summary.txt`, and every cell set against `e107a8169` (the release battery's
reports) and v11.3.1 (11.3.1's release reports) in `x-diff.txt` (`tools/x-diff.mjs`).

| Project | part 1 | part 2 | part 3 | part 4 |
|---|---|---|---|---|
| webkit-phone | 30 passed, 16 skipped (`e107a8169`: 20, 5 failed; v11.3.1: 25) | 33, 11 | 27, 17 | 16, 2 |
| webkit-desktop | 34, 12 (29 on both) | 43, 1 | 44, 0 | 18, 0 |
| chromium-phone | 43, 3 (`e107a8169`: 27, 11 failed; v11.3.1: 38) | 33, 11 | 41, 3 | 17, 1 |
| chromium-desktop | 34, 12 (29 on both) | 43, 1 | 44, 0 | 18, 0 |

**No cell fails on the head.** Parts 2 to 4 are `e107a8169`'s and v11.3.1's count for count, cell
for cell, but the one cell 11.4.0 renamed before this part (`still · a Slider changes nothing in
one frame under reduced motion`, 11.3.1's `holds still`), which passes on all three. Part 1 grows
by the long dock Select's five routes on each project (three on webkit-phone, which skips
`outside` and `trigger` as the short list does) and by the opaque switch on webkit-phone. Every
cell the battery found failing passes: the glass cells and the dock Select's leave as they were
or as restated, the reduced-transparency cells under their wider name, and the strip's cells as
restated. With no failed cell, no cell needed reading alone or an
A-B-A against v11.3.1. The A-B-A of the witnesses (e107a8169, head, v11.3.1) is under items 1 to
3.

**The detented Sheet's tap** (`sheet · a detented Sheet rises into place at its rung's size`,
`release-11-1-1.spec.ts:752` at `e107a8169`, chromium-phone) passed in this gate. It failed in the
battery's gate run on `e107a8169` and on 11.3.1's A1 leg, and passed on four of five candidate
legs (`final-1140/PUBLISH.md`, 4e): a tap at open plus 120 ms that sometimes misses the close
button, on 11.3.1 too. Not a regression; recorded.

No WebKit page ended in any log (no closed target, no crash), so no cell needed a read in 2370 or
2388. Every WebKit read here, the witnesses' included, ran on build 2287.

## The release's readings

On the committed tree, in the release worktree, each its own guarded run, one at a time
(`tools/head.sh`; the library build, typecheck and pack at `319aba37e`, the rest at `380ec2b57`;
the two trees differ in `.bundle-ratchet` alone). Logs in `readings/head1/` and `readings/head2/`.

| Read | Result | Log |
|---|---|---|
| the library build | rc 0, generation `b99410785c95…` | `head1/build.txt` |
| the type check (sources, then tests) | rc 0, no error (also at 09:52 as a light run on `789334306`) | `head1/typecheck.txt`, `head1/typecheck-early.txt` |
| `npm pack --dry-run` after the build | 3,427,117 B over 957 files, +30 against part 3's pack at `cc6edbad5` (whose packed files `e107a8169` does not change): MIGRATION +33, `dist/select.js` −3 (the binding's name). Commit 121 rebinds the ratchet to it | `head1/pack.json`, `head1/pack-diff.txt` |
| the demo build and its eager boot graph | 563,793 B over 58 modulepreloads and one entry, part 3's graph file for file; 431 B under the 551 KiB ceiling, so no slimming and no rebind | `head2/demo.txt`, `head2/eager.jsonl` |
| the whole unit suite, two workers | 401 files; 3,493 passed, 4 expected failures (3,497), none failed: the release battery's counts | `head2/vitest.txt`, `.json` |
| `verify:package` | `CLEAN`: 212 claims, 484 declarations, 157 sheets; the roster 297 of 297; the ratchet equal at 3,427,117, no increase; the pack 1,225,291 B, sha256 `ac0bdddb72a6…` | `head2/verify.txt` |
| `test:browser` (Chromium, two workers) | 20 files, 544 of 545 at 14:35 to 14:44, the 1-minute load near 96: one constellation cell (below). The file alone, A-B-A'd against `e107a8169` (head, `e107a8169`, head, `e107a8169`, head, 15:21 to 15:39, load 7 to 16): 60 of 60 on every leg. The whole suite again on the head, 15:40 to 15:48, load near 10: 20 files, 545 of 545 | `head2/browser.txt`, `abab-*.txt`, `abab-summary.txt`, `head3/browser.txt` |

**The roster.** 297 names: 248 theme names and 49 utilities. It is 11.3.1's 295 and the two
corner roles `--radius-mark` and `--radius-surface` that `996842654` adds to `.published-roster`,
as part 3 and the release seat read it. This part adds no name: the firm plate, its brackets and
`data-glass="opaque"` were all in 11.4.0 before it.

**The constellation cell** (`constellation-rerender.browser.test.ts`, "at 1440 px, dark, the node
already pinned, named again by pinNode, while Reduce Motion holds it mid-leg, runs its leg on when
Reduce Motion turns off"): the node began to move on its fifth frame after the hold let go, where
the cell allows four. No commit of this part reaches the constellation, which imports nothing of
the Select, the overlay or the firm plate. Read alone it passes on every leg of an A-B-A against
`e107a8169`, and the whole suite passes on the head at a lower load, so it is a frame count that
a heavy machine can push over, on either tree. Not a regression; recorded. The legs were given a
Vite cache under `trees/` through an untracked wrapper; it stayed empty, since vitest's browser
mode kept its deps in the worktree's own `node_modules/.vite`, which the base tree reached through
its link; the legs ran one at a time.

## Questions

1. **A wide screen's list over a busy ground reads under 4.5:1, as in 11.3.1.** At 1440 the
   anchored Select keeps the floating plate (alpha 0.22 light, 0.26 dark), and over the exits
   harness's bars its rows read 4.25 to 4.95:1 in light and 1.95 to 3.25:1 in dark in Chromium,
   on the head and on v11.3.1 cell for cell (on the demo's pages, 5.67:1 or more). The owner's
   order of 2026-12-15 asks for AA. *Default: unchanged in 11.4.0, since it is 11.3.1's reading
   and not this release's loss; a firm plate for an anchored list over a page that moves under
   it is a design question for a later minor.* The critique (note 3) asks that this go to the
   owner before the publish rather than stand unread, since the order of 2026-12-15 covers it;
   that is the orchestrator's call, and this seat has sent nothing.
2. **A wide screen's list under reduced transparency keeps `blur(0px) saturate(1.5)`** over its
   solid fill, as in 11.3.1, where the phone's list now computes `none`. The fill is solid, so
   nothing shows through. *Default: as is; the floating rung's bracket can take `none` in a
   later minor, beside question 1.* The critique (note 4) places the root:
   `glass/a11y-fallback.css`'s Reduce Transparency bracket sets the root's level alone, where the
   opaque switch also sets the five blur tokens to `none` from `<body>`; a twin of that body rule
   under the media query would end it for every floating plate.
3. **A list's plate changes in one frame when the viewport crosses 30rem while it is open**
   (round 2, under item 1): firm to floating or back, a step of 0.584 in light and 0.557 in dark,
   in each engine. 11.3.1's sheet did the same, with its form, and so does 11.4.0's long list.
   *Default: as is in 11.4.0, since it is 11.3.1's behaviour and not this release's loss. The
   owner's tween law asks that nothing change in one frame, so a later patch either holds the
   plate (and the form) for the whole open, reading the width once as it opens, or eases the
   plate across the line. Holding the short list's plate alone while the long list re-forms
   would split one rule in two (the critique, B1), so the answer covers both. The comment in
   `sheet-width.ts` goes with it.*
4. **The opaque switch flipped while a phone list is open firms its fill in one frame**
   (critique, note 1): 0.804 to 1 in one frame on the head, where `e107a8169`'s short list eased
   0.22 to 1 over about 190 ms (largest step 0.086 Chromium, 0.106 WebKit), because the firm
   plate sets its own `--glass-level` at the element and the switch's twin sets it to 0 there
   with no clock. 11.4.0's sheet and dock menu already did this before part 4, and v11.3.1 has no
   switch, so it is no regression against v11.3.1. *Default: as is in 11.4.0; the root of a cure
   is one transition on the registered `--glass-level` (`tokens/property-regs.css`) at
   `[data-plate="firm"]`, on the effect clock the root's level rides, beside question 3.*

## Left on disk

`ROOT.md` lists it: the records and readings in this folder; one tree, `trees/critic`, the round-1
critic's, whose removal the permission check refused at 16:15 and which round 2 read the turn on
(round 1's base tree and five caches were deleted at 15:48, and round 2's one cache at 16:22, each
logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`);
the release worktree on `release/11.4.0` at `380ec2b57`, clean, its ignored `dist/`,
`dist-demo/`, `tests-visual/.cache/` and `tests-visual/test-results/` from this seat's builds and
runs, and its own `node_modules` as the brief keeps it. The two private-cache wrappers this seat
copied into the release seat's v11.3.1 archive stay there, as that seat's own A-B-A leaves them.
Nothing of this seat runs: no server, browser, queue or guard run.

## The orchestrator's ruling at the close (2026-12-21 16:46)

Part 4 (`wf_e7a1aa18-ff8`) closed clean in its second round. `release/11.4.0` is at `380ec2b57`, 121 commits on v11.3.1. The whole exit gate passes on the head, and the phone Select reads 7.65:1 or more and is solid under Reduce Transparency. The release seat runs again on this head. Two of the round-2 critic's notes are booked for 11.4.1 (`audit/INBOUND.md`):
- a gate clause that asserts the firm plate at 390 for both the dock's and the plain Select, in each engine;
- the SelectContent.vue and sheet-width.ts comments that call the width "held" while a list is open.

The owner's two questions here, the anchored list at 1440 over a busy ground and the desktop list's blur under Reduce Transparency, are as on 11.3.1 and ship on their defaults.
