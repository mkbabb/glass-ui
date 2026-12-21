# Critique of the 11.4.0 landing, part 4

## Round 1

The critic: claude-opus-5-5, asserted from its own system identity; an independent seat that wrote
none of the part. 15:51 to 16:20 on 21 December (times from `date`, EST).

**Verdict: holds after fixes.** The cure is at the root the brief names, both witnesses bite on
`e107a8169` and hold on the head in Chromium, and every restated cell is restated by a ruling that
exists and says what the record says. One claim in LANDING is false and has to be corrected
(B1). The rest are notes: two one-frame plate changes the short list takes from the firm plate,
a WebKit gate cell that does not bite on item 1, and the owner's question at 1440.

### What was read

- `release/11.4.0` by `git log`: `380ec2b57`, seven commits on `e107a8169`; every patch read in
  full (`git show b816aae38 576956615 ec2198ec4 295244594 789334306 319aba37e 380ec2b57`).
- LANDING.md, ROOT.md and SITES.md whole or at every part-4 line; the readings
  (`x-diff.txt`, `b-summary.txt`, the probe tables, `head1/pack-diff.txt`, `head2/verify.txt`,
  the unit and cell logs).
- The rulings: `BL/audit/triage-1119/PLACED.md:30` (study G7, "Default offered: a list of seven
  rows or fewer with no search field opens anchored at its trigger on 11.1.1's firm plate") and
  `:40` (the owner's answer of 2026-11-19); `b585625e2` (2026-12-16, which asserted the short
  list "on the glass rung", the plate dropped); `BL/design/owner-95-1215/VEHICLES.md:39` (the
  control role, 6 px, "SegmentedTabs tab and indicator in both orientations") and `:124` (R-3, "a
  44 px touch tab takes the desktop tab's corner; the track stays concentric"); `f7818e03b` and
  `26faba0f5`. Each matches the record and each restated cell's comment names its ruling.
- The source the cure reaches: `SelectContent.vue` whole, `sheet-width.ts`,
  `glass/surface-axis.css:1-190`, `glass/a11y-fallback.css:1-110`.

### The tree and the runs

`trees/critic`: `git archive e107a8169` without `docs/`, its own git root, the seven patches
applied with `git am` (tag `cure`), and `wbase` = `e107a8169`'s source with the head's `tests/`
and `tests-visual/` (the witnesses as written). The tree at `cure` is file for file the archive of
`380ec2b57` (`diff -r`, IDENTICAL). `node_modules` linked to the release worktree's own install,
not the main checkout's: the main checkout holds keyframes.js 6.0.0, value.js 4.0.0 and no
`@mkbabb/fourier`, where the 11.4.0 lock is 6.6.1, 4.3.0 and 0.2.0. Vite and vitest wrote to a
cache inside the tree (`critic-r1/critic-*.config.ts`); nothing was written to that
`node_modules`. Every run went through the guard, one at a time, WebKit under
`--exclusive webkit` (build 2287, the gate's config); Chromium is the gate's project with the
ANGLE Metal flags. Logs and reports are in `critic-r1/` (`runs.log`, `<label>.log`, `.json`;
`att.mjs` reads an attachment frame by frame).

| Read | `wbase` (e107a8169 + witnesses) | `cure` (380ec2b57) |
|---|---|---|
| `sheet-plate.test.ts` | 1 failed, 6 passed: "expected null to be 'firm'" | the Select and menu folders, 11 files, 66 of 66 |
| chromium-phone, the form, glass and round cells | 3 failed: glass light (rows 6.45 and 3.75:1, alpha 0.22), glass dark (3.09 and 2.97:1, alpha 0.26), solid (reduced transparency `blur(0px) saturate(1.5)`, alpha 1; the switch `none`) | all pass: light 10.97 and 11.42:1, dark 8.29 and 7.65:1, alpha 0.80 and 0.82; solid `none` and 1 under each |
| webkit-phone, the same cells | 19 passed, 4 skipped (`outside`, `trigger`) | 19 passed, 4 skipped |
| the restated cells, both engines | pass (round 2 of 2; the short and long dock Select at their fields and as a sheet) | pass |

The figures match LANDING's to the hundredth. The gate's other parts were not run again: the
kernel zone read 15.36M at 16:09 against the guard's 16M line, rising about 130 a second, so the
part-1 cells were read and parts 2 to 4 were taken from the seat's reports. `x-diff.txt` sets every
head cell against the release battery's `e107a8169` reports and 11.3.1's: no failed cell on the
head in any of the 16 parts, and every cell that failed on `e107a8169` passes as it was or as
restated. The release readings were read from their logs, not rebuilt: the pack +30 B (MIGRATION
+33, `dist/select.js` −3), the ratchet at 3,427,117, `verify:package` `CLEAN` with the roster 297
of 297.

The critic's own cells (`critic-r1/critic-r1.spec.ts`, untracked, never in any branch):

| Read | `wbase` | `cure` |
|---|---|---|
| a short list at 390, then the viewport set to 844×390 while it is open | the plate holds (alpha 0.22, step 0), both engines | `data-plate` `firm` to none, alpha 0.804 to 0.22 in one frame (step 0.584), both engines |
| a long list (eight) at 390, the same turn | sheet and firm to anchored and floating in one frame (0.584), both engines | the same |
| a short list at 390 under Reduce Motion: every open and exit frame on one fill and one backdrop | holds (the floating plate) | holds (firm, 0.805, `blur(22px)`), both engines |
| a short list at 390, `data-glass="opaque"` set on the root while it is open | the fill eases 0.22 to 1 over about 190 ms, the blur thins to `none` (largest step 0.086 Chromium, 0.106 WebKit) | the fill goes 0.804 to 1 in one frame (0.196, the whole travel), the blur then thins over the clock |
| a long list, the same switch | 0.804 to 1 in one frame | the same |
| `/substrates/aurora` at 390 (the live aurora behind it), Chromium, its short Selects | light 4.74 to 6.05:1, dark 2.69 to 4.33:1 | light 10.20 to 12.41:1, dark 7.48 to 9.07:1 |
| `/containers/configurator` at 390 | light 2.45 and 3.27:1, dark 5.67:1 | light 9.12 and 11.19:1, dark 9.07 and 9.67:1 |

The cure holds over the busiest ground the demo has, which the seat's probe did not read. The
same cell could not open a Select on `/substrates/blob` or `/fourier-field` in either tree (a
fault of the critic's cell, the same on both); `/substrates/constellation` shows no Select at 390.

### Blocking

**B1. LANDING says the width is held while the list is open; it is held only through the exit.**
LANDING, item 1, "The cure": "The width is held while the list is open and through its exit
(`useSheetWidth`), so a list leaves on the plate it opened on." `useSheetWidth` listens to the
query while the overlay is open (`sheet-width.ts`: `query.addEventListener("change", sync)` on
open, released on close), and `SelectContent.vue` binds `:data-plate="narrow ? 'firm' :
undefined"` to that live value. Read: a short list open at 390, turned to 844×390, drops the firm
plate in one frame in each engine (the first row above). The exit half holds (the form cells'
backdrop and fill on every exit frame at 390). Correct the sentence, and record the turn: the
short list now changes plate in one frame when the viewport crosses 30rem while it is open. It is
the sheet's own behaviour on `e107a8169` and on v11.3.1 (a five-option list was a sheet there and
re-formed in one frame), so it is no regression against v11.3.1. Whether the plate should hold for
the open, or ease, is the owner's tween law and belongs with the questions; holding the plate
alone while the long list re-forms would split one rule in two, so this critique does not ask for
a code change in this part.

### Notes (not blocking)

1. **The opaque switch flipped while a short list is open now changes its fill in one frame.**
   The firm plate sets its own `--glass-level` at the element, and the switch's twin sets it to 0
   there, with no clock; the comment says so ("the level is its own, so it firms in the flip's
   frame"). The sheet and the dock menu did this on `e107a8169` already; the short list eased
   until this part. v11.3.1 has no switch, so it is no regression against it. A run-time Reduce
   Transparency change goes through the firm bracket the same way (by the CSS; not read).
   `--glass-level` is registered (`tokens/property-regs.css:154`), so the root of a cure is one
   transition on the level at `[data-plate="firm"]` on the effect clock the root's level rides. A
   question for a later patch, with B1's turn beside it.
2. **The committed gate does not guard item 1 in WebKit.** On `e107a8169` the WebKit glass cells
   pass (alpha 0.22; rows 1.19:1 in light and 1.76 to 2.32:1 in dark over the unblurred bars,
   recorded and not judged); the WebKit red is the probe in `tools/`, which is not in the repo.
   On the head the Select's rows read 7.94 and 9.40:1 in light and 7.50 and 6.48:1 in dark in
   WebKit even unblurred, so a WebKit clause on the Select (its alpha at the firm plate, or its
   unblurred contrast) would bite on `e107a8169` and hold. The dock menu reads 4.14 to 4.28:1
   unblurred in dark, so the clause cannot cover it. Item 2 cannot bite in WebKit at all: Playwright
   WebKit emulates no reduced transparency, and the switch was solid on `e107a8169`. LANDING says
   both.
3. **Question 1 is an AA failure the owner's order covers.** At 1440 the floating plate reads
   1.95 to 3.25:1 in dark over the harness's bars, as on v11.3.1. Not this part's loss, and the
   brief's item is the phone; the orchestrator should put the question to the owner before the
   publish rather than let the default stand unread.
4. **Question 2's root is an asymmetry in `a11y-fallback.css`.** The Reduce Transparency bracket
   sets the root's level alone; the opaque switch also sets the five blur tokens to `none` from
   `<body>` once the level reaches 0. Every floating plate under the media query therefore keeps
   `blur(0px) saturate(1.5)`. The phone list now takes the firm plate's own bracket, which is the
   rule the brief named; the body query's twin under the media query would end it for every plate.
5. **Commits 115 to 119 went on before any browser read**, and 116's opaque half never set the
   switch in WebKit; 120 fixed it on top. The brief allows new commits on top and LANDING records
   it.
6. `texts/` holds no message file for `319aba37e` or `380ec2b57`, where LANDING says the messages
   are there.

### Also checked

- Semver: no new public name; `data-plate` is an internal attribute, and no type changes.
- Consumers, read-only at `origin/master` (sci-report, atlas, value.js, keyframes.js,
  fourier-analysis, daraksha, gaggle, hassio-config): none styles `data-plate` or the Select's
  plate (value.js's `data-plate-ink` is another attribute), so the binding meets no site rule.
- The register lint (`register-lint.pattern`) finds nothing in LANDING, ROOT, SITES, the commit
  messages or the lines the patches add. The part-4 sentences in the letters are in Mike's voice,
  name no internal id, and each letter is signed "Thanks,\nMike".
- Nothing of the seat runs; the release worktree is clean but for its ignored build trees; the
  seat's trees are gone, each logged in `DELETED.tsv`.

### Left on disk by this round

- `critic-r1/`: the logs, reports and the critic's configs, runner and cell.
- `trees/critic` (54 MB, 23 MB of it Vite caches in `.cache/`): the permission check refused its
  removal at 16:15, so it stays; nothing runs from it. Its `node_modules` is a link to the release
  worktree's; remove the link first, never follow it.

## Round 2

The critic: claude-opus-5-5, asserted from its own system identity; an independent seat that
wrote none of the part and not round 1's critique. 16:24 to 16:47 on 21 December (times from
`date`, EST).

**Verdict: clean.** B1 is answered. LANDING's sentence now says what `useSheetWidth` does, and
the turn table it adds matches round 2's own reports figure for figure in each engine and tree.
My own tree (`git archive e107a8169` without `docs/`, the seven patches applied by `git am`) is
file for file the archive of `380ec2b57`. The unit witness fails on the base and passes on the
cure. A cell of my own reads item 2 on every frame of the open and the exit, not once at rest,
for both of the harness's Selects in light and dark. It fails on the base under Reduce
Transparency in Chromium and passes on the cure; under the opaque switch it passes on both, in
each engine. The gate's 16 reports, parsed apart from the seat's
`x-diff.mjs`, hold no failed or flaky cell. Nothing blocks. Three notes follow.

### What was read

- `release/11.4.0` by `git log`: still `380ec2b57`, the seven commits on `e107a8169`, none
  added or moved since round 1. The worktree is at `380ec2b57` with an empty `git status
  --porcelain`. Every patch was read again in full (`git show` of each).
- LANDING whole (round 2's preface, the corrected cure paragraph, "A turn across 30rem while the
  list is open", questions 3 and 4), ROOT.md whole, SITES.md's head and every part-4 sentence in
  the letters, and `texts/msg-319aba37e.txt` and `msg-380ec2b57.txt` (note 6 of round 1: now
  there).
- The source the cure reaches, at the head:
  - `SelectContent.vue` whole.
  - `sheet-width.ts`.
  - `_shared/overlay/outside.ts`: the `narrow` the plate binds to is `useSheetWidth` alone, with
    no touch or modal term.
  - `glass/surface-axis.css`: the firm bracket and its opaque twin. Only `surface-axis.css`
    styles `data-plate`.
  - `glass/reveal.css`: the reveal transitions `filter`, never `backdrop-filter`, so no open or
    exit frame can carry a backdrop under the bracket.
  - `ladder.css` and `a11y-fallback.css` on the prefix: the build writes
    `-webkit-backdrop-filter` beside the unprefixed declaration in the same rule, so in WebKit
    no prefixed rung declaration outranks the bracket's `none`.
  - `SelectScrollButton.vue`: no backdrop of its own. On a phone a short list that overflows
    now mounts its scroll buttons, and still nests no blur.
- The rulings and commits the restated cells cite:
  - `b585625e2` (2026-12-16, on the branch), `f7818e03b` and `26faba0f5` (2026-12-19).
  - `triage-1119/PLACED.md:40` and `owner-95-1215/VEHICLES.md:124` (R-3).
  - The release battery's A-B-A logs (`~/.dev-logs/glass-1140/rel-final/aba-*-B1-cand.log`):
    the old `round` cell failed on the candidate on its corner clause alone ("strip: corner 9
    on a 50 px box"; the strip 50 px, the plate and tabs 44 px at 6 px). Its height clause
    passed, so the restatement hides no other fault.

### My tree and runs

`trees/critic-r2`: `git archive e107a8169` without `docs/`, its own git root, tag `base`.
- The seven patches: `git format-patch e107a8169..380ec2b57` into `critic-r2/patches/`, applied
  by `git am` on `master` (tag `cure`). `diff -r` against an archive of `380ec2b57` reads
  IDENTICAL.
- `wbase`: the base's source with the cure's `tests/` and `tests-visual/`.
- `node_modules` links to the release worktree's own install of the 11.4.0 lock. Vite and vitest
  wrote to `.cache/` inside the tree.
- Every run went through the guard, one at a time: the unit run `--light`, Chromium as a heavy
  run, and WebKit under `--exclusive webkit`.
- The gate's own projects: chromium-phone with the GPU and ANGLE flags, webkit-phone build 2287.
- The configs, the cell (`critic-r2.spec.ts`), the runner (`run.sh`), `runs.log` and every log
  and report are in `critic-r2/`.

| Read | `wbase` (e107a8169 + witnesses) | `cure` (380ec2b57) |
|---|---|---|
| `sheet-plate.test.ts`, two workers | 1 failed of 7: "expected null to be 'firm'" | 7 of 7 |
| my cell, chromium-phone, Reduce Transparency through CDP: every frame from the press through the open (800 ms) and the Escape exit (900 ms), about 126 frames; the dock's and the plain Select, light and dark | 4 failed: `blur(0px) saturate(1.5)` on every frame, fill alpha 1, no plate | 4 passed: `none` and alpha 1 on every frame, `data-plate="firm"` throughout |
| the same cell, the opaque switch from the first frame | 4 passed: `none` and alpha 1 on every frame | 4 passed: the same, `firm` throughout |
| the same cell, webkit-phone, the switch (Reduce Transparency skips) | 4 passed (about 103 frames each): `none` and alpha 1 on every frame, no plate; the WebKit lock was held by another seat from 16:33 to 16:45, a wait | 4 passed: the same, `firm` throughout |

So item 2 holds on every frame, open and exit, for both Selects and in both schemes, not only at
the 700 ms the committed cell reads. LANDING's reading that the switch already left the short
list solid on `e107a8169` is right in each Select.

**The gate, parsed apart from the seat's tool.** The 16 reports (`readings/x-*.json`) count
0 unexpected and 0 flaky each, and every count matches LANDING's table. Their `rootDir` is the
release worktree, and they started at 15:05, after `380ec2b57` (13:46). The four grep parts of
`gate.sh` take every restated title (`round · `, `form · `).

**The turn, checked against its reports.** `readings/r2/r2-*.json`, tabulated:
- On `e107a8169` the plate holds (0.22 light, 0.259 dark, step 0).
- On the head, the firm plate to none or back in one frame (0.804 to 0.22, step 0.584; 0.816 to
  0.259, step 0.557), the form anchored throughout.
- On v11.3.1, the same steps, with a sheet to anchored or back.
- In each tree, the exit keeps one alpha and one plate, the plate at the close, over 22 to 28
  frames.
- Chromium and WebKit alike.

The table under item 1 says this.

### Blocking

None.

### Notes (not blocking)

1. **A second comment carries B1's sentence.** `SelectContent.vue`, in the block this part
   re-flowed: "The count is read as the list opens and held, as the width is, so the list leaves
   in the form it opened in." The width is followed while the list is open (B1), so "as the
   width is" is false for a turn. LANDING's question 3 names the comment in `sheet-width.ts`
   alone. The patch that answers question 3 should take both comments.
2. **The committed gate reads item 1 on the dock's Select alone.** The glass cells' "Select" is
   `x-select`, the dock's. The plain five-option Select (`x-plain-select`) is read on the phone
   only by the seat's probe and by this round's cell, and neither is in the repo. With round 1's
   note 2 (the gate's WebKit glass cells do not fail on `e107a8169`), a later loss of the plain
   Select's plate, or of either Select's in WebKit, passes the gate. A clause on the plate at 390
   for both Selects in each engine would fail on `e107a8169` and pass on the head: `data-plate`
   firm, or alpha 0.75 or more. It belongs with the 11.4.1 tests lane, not this part.
3. **Question 4 is the tween law, and this part brought it to the short list.** On `e107a8169`
   the short list eased to solid when the opaque switch flipped while it was open. On the head it
   firms in one frame (0.804 to 1), as the sheet and the dock menu already did before part 4. It
   is not a loss against v11.3.1, which has no switch, and the record holds it as a question
   with a default. The orchestrator should put it to the owner with question 3 before the
   publish rather than let the default stand unread. Both are one-frame changes of the firm
   plate, and one transition on the registered `--glass-level` at `[data-plate="firm"]` is the
   root the record names.

### Also checked

- Semver: no new public name. `data-plate` is internal, no type changed, and `?long=1` is the
  test harness's.
- Consumers, read-only at `origin/master` with `git grep`:
  - sci-report `bbcbd503d`, value.js `b447e4304`, keyframes.js `fae4b7c4`, fourier-analysis
    `8fa4188`, daraksha `33b37e7`, gaggle `648b2b05`, hassio-config `a820751bb`. No site rule
    styles `data-plate` or the Select's list.
  - value.js's `e2e/smoke/c40-popups-are-glass.spec.ts` reads the Select's material at 1440,
    where part 4 changes nothing.
  - Its `e2e/smoke/mobile/space-sheet.spec.ts` meets the form ruling of `b585625e2`, not this
    part.
  - `~/Programming/.u-build/lv-atlas` is not on disk, so the atlas live line was read through
    sci-report alone.
- The register lint finds nothing in LANDING, ROOT, SITES, this file, the seven messages or the
  lines the patches add. The added `src/`, `tests/` and `tests-visual/` lines name no internal
  id.
- The letters' part-4 sentence ("opens at its field ... on the firm plate the sheet wore") holds
  under a turn: the list leaves on the plate it wore at the close. SITES's head says so.
- `trees/critic` is as ROOT.md says: on `master`, clean, 54 MB. A Playwright worker running
  from the release worktree's `node_modules` at 16:28 was another lane's
  (`BL/design/tests-1141/trees/cure-380ec2b57`), not this seat's. Nothing of the seat runs.

### Left on disk by this round

- `critic-r2/`: the patches, configs, cell, runner, `runs.log`, and the logs and reports.
- `trees/critic-r2` (55 MB, its Vite caches with it): deleted at 16:45 once its readings were
  taken, its `node_modules` link removed first. The deletion is logged in
  `~/.dev-logs/disk-reclaim/DELETED.tsv`, as is the `380ec2b57` archive it was compared with
  (16:30). Nothing of this round runs.
