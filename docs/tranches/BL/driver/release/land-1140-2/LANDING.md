# The 11.4.0 landing, part 2: the owner's order of 15 December, then the release

The build seat (claude-opus-5-5), round 1 on 19 December from 17:26, round 2 from 18:55,
resumed on 20 December from 19:50 after the usage limit cut it, and round 3 from 23:54 on 20
December (the three sections after this one). **The branch is at `b8dbb0ef3`, 105 commits on
v11.3.1; version 11.4.0; nothing pushed, tagged or published.** Part 1's record is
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

## Round 3, on 21 December: C1, the pointer rule's wording, and the head read again

The build seat (claude-opus-5-5), round 3, from 23:54 on 20 December. It read `git log` on
`release/11.4.0` first (`ebd08c707`, 102 commits on v11.3.1, clean), then the round-2 critic's
section of `critique.md` and this record, and kept what held. Three commits went on, each
built on the scratch tree and taken by `git am` (`tools/am-land.sh r3-base c1-ratchet
ebd08c707`, `readings/am.log`, "build seat round 3"); the branch is at `b8dbb0ef3`, 105 commits
on v11.3.1, its tree outside `docs/` the scratch tree's hash for hash (`fb035b4d7276c037`).
None was amended or moved. Nothing is pushed, tagged or published.

| # | commit | what |
|---|---|---|
| 103 | `21dd119aa` | C1: at rest the focus veil takes no inline opacity, so the opaque switch fades it out and back (the critic's patch) |
| 104 | `f63921a66` | the critic's note: the latch's pointer rule outranks a site's normal `pointer-events` declarations |
| 105 | `b8dbb0ef3` | the bundle ratchet after commit 103, 3,425,871 to 3,425,889 |

**C1, a modal Dialog's focus veil under a runtime flip** (commit 103). The critic's patch
(`critique-r2/critic-r2.patch`, sha256 `bf0865f241988d3d`), taken unchanged by `git am`.
`ModalOverlay.vue` handed the veil the scrim's spring opacity inline with `transition: none`
and kept both at rest, where they outranked commit 93's rule: under `data-glass="opaque"` the
veil left the page in the flip's frame, and when the switch cleared it was back in the first
frame at opacity 1. Now the veil takes the inline opacity and `transition: none` only while
the scrim moves (an opacity under 1); at rest the sheet holds its opacity and its clocks, so the
switch's rule fades it out and then removes it, and its `@starting-style` fades it back from 0.
- Unit witness: `ModalOverlay.test.ts` "hands the veil the scrim's alpha only while the scrim
  moves", red on commit 102's source, 1 of 18 (`expected '1' to be ''`,
  `readings/round3/c1-unit-red.txt`); on the cure the dialog and sheet files with
  `focus-veil` and `opaque-flip`, 263 of 263 over 35 files (`c1-unit-green.txt`).
- The `flip` cell, amended as the critic asks (`tools/shape/fixes.mjs`): an element drawn in one
  frame and not drawn in the next while its opacity is still the one it rested at before the
  flip is a jump, and so is one not drawn and then drawn at the opacity it rests at after. The
  cell had dropped every frame in which an element is not drawn, so a veil that leaves at once
  left it one drawn frame and nothing to judge; that is how commit 93 read green.
- Read on commit 102's page (`trees/shape-dist-c1red`) and the cure's (`shape-dist-c1cure`),
  light and dark, at 1440 and 390, at the default motion and under Reduce Motion:
  - Chromium (149.0.7827.55, the headless shell): commit 102's `dialog` form red 8 of 8, the
    veil gone at frame 1 and back at frame 1 at opacity 1 in each direction; the cure green 24
    of 24, the veil fading over 2 to 19 frames between its ends before it leaves (its last drawn
    opacity 0.09 or less) and back from 0 over 4 to 30 frames
    (`readings/round3/flip-chromium.log`, `.json`).
  - WebKit 26.5 (build 2311): the same 8 of 8 red on commit 102, and the cure green 24 of 24,
    the veil fading over 10 to 18 frames before it leaves and back from 0 over 14 to 29
    (`flip-webkit.log`, `.json`). No cell met build 2311's colour-mix abort, so none was read
    again in 2370.
  - The `page` and `sheet` forms read green on both trees in both engines; the halo's return in
    one frame (owner question 4 under "The landing") is still recorded apart.
- A Dialog's own close, with no switch, which the critic read green on both, is unchanged: the
  veil takes the spring's opacity again as soon as the scrim moves. On the head it is read in
  BM-6's `dialog-leave` presentation (`test:browser`) and the exits gate's fades, below.
- The head's page (`trees/shape-dist-head3`, commit 105) is the cure's file for file (`diff -rq`
  finds no difference, `readings/round3/shapehead.txt`), so the cure's reading is the head's.

**The pointer rule's wording** (commit 104, the critic's note). An `!important`
`pointer-events` in a style attribute outranks glass's `!important` rule in a layer, so a
button whose style attribute carries one takes the point inside an out unit (the critic read it
in both engines). The rule outranks every normal declaration, a style attribute's included. The
CHANGELOG's two lines, the motion README's and `scroll-choreography.css`'s comment now say a
normal declaration where they said any `pointer-events` of a site's, and so do round 2's section
above and the atlas letter. No behaviour changes.

**The ratchet** (commit 105). `npm pack --dry-run` after the library build of the committed tree
at commit 104 reads 3,425,889 B over 957 files: +18 B, all in `title.js`, the chunk that
carries `ModalOverlay` (`readings/round3/pack-c1.json`, `pack-diff-c1.txt`). Commit 104 changes
no file the package ships. The library build of the head reads the same generation hash
(`034fd67e`), and its pack the same 3,425,889 B (`readings/round3/head/pack-diff.txt`).

**The critic's other notes.**
- *The hints' eight Chromium columns*: put to the owner with a default (the hints lane's
  question 3 below), with where the column lies: 3 to 4 px inside the end that hides nothing.
- *`v-latch` in a site's unit test*, read from the source, no change: `play()` reaches
  `el.animate()` only for a flip after the first, while `matchMedia` matches the moving media
  and the unit resolves glass's `--spring-present` or `--exit-curve`. jsdom has no
  `matchMedia`, and a site's unit run loads none of glass's sheets (vitest processes no CSS by
  default), so the reads stop first and no `animate` is called.
- *The letters*: each letter whose sliders show their value while held now carries part 1's
  readout note (a slider within 6 px of the screen's top shows it mostly above the edge; no
  site at the refs in SITES.md mounts a vertical glass slider); the atlas letter says to set
  the switch before the page first draws, and that its hover card's plate
  (`elevation.css:172`, its own tokens) still switches in one frame. atlas's newest line is now
  `u/o95-r12-atlas` (`e860464d`, 20 December 22:45), on glass 11.3.1; its letter and the table
  in SITES.md say so.
- *An engine without container style queries* and *the Card's `corner` prop*: put to the owner
  with defaults ("The landing", 7 and 8).
- Part 3 (`ORCH-NOTE-PART3.md`: the latch's `held` and the 14 px label floor) is outside this
  round, as the note says; nothing here builds it.

**The head read again.** Commit 103 changes the Dialog's veil at rest, so the head was read
again where a Dialog or a Sheet is on the page, and in full where the brief names a gate; each
run through the guard, one heavy run of this seat at a time, WebKit under `--exclusive webkit`
and started only when the lock was free (`tools/queue-round3.sh`, `readings/round3/queue.log`).

| Read | Result | Log (under `readings/round3/`) |
|---|---|---|
| the library build | rc 0; the same generation (`034fd67e`) as the build of commit 104 the ratchet was measured on | `head/build.txt` |
| the type check after the build (sources, then tests, the 11.4.0 packages' types in the overlay) | rc 0, no error | `head/typecheck.txt` |
| the demo build and its eager graph | 563,793 B over 58 modulepreloads and one entry: +14 B, all in the Dialog's chunk (`DialogDescription.js`), 431 B under the 551 KiB ceiling; the boot gate holds in the unit suite | `head/demo.txt`, `head/eager-head.jsonl`, `eager-diff.txt` |
| the whole unit suite, two workers, with CI's eight docs files | 400 files; 3,483 passed (round 2's 3,482 and the veil case), 4 expected failures, 1 skipped, none failed | `head/vitest.txt` |
| `npm pack --dry-run` | 3,425,889 B over 957 files, +18 B in `title.js` against round 2's head | `head/pack.json`, `head/pack-diff.txt` |
| `verify:package` | `CLEAN`: 212 claims, 484 declarations, 157 sheets, roster 297 of 297, the pack at its datum | `head/verify.txt` |
| `regen-exports --check` | exact, 75 of 75; fail-closed and fidelity PASS | `head/regen.txt` |
| `test:browser`, the whole browser suite (BM-6's presentations among them) | 20 files, 545 of 545, in each engine | `head/browser.txt`, `head/browser-webkit.txt`, `bm6/` |
| C1, the amended `flip` cell | commit 102 red 8 of 8 (the `dialog` form), the cure green 24 of 24, in each engine; the head's page is the cure's | `flip-*.log`, `.json`, `shapehead.txt` |
| the corners fixes on the head (`option`, `stadium` with the bars, `subtree`, `opaque`, `flip`) | Chromium 64 of 64; WebKit `option`, `stadium` and `subtree` 16 of 16 and `opaque` 24 of 24, `flip` the cure's 24 of 24 | `c-fixes.txt`, `w-fixes-a.txt`, `w-fixes-b.txt`, `shape/` |
| the corners lane's cells (`controls`, `theme`, `bar`, `seated`, `reach`, `opaque`, `focus`) | 32 of 32 in each engine, each beside round 2's reading of commit 100, which also holds | `shape/lane-cells-head3-*.md`; the runs in `../shape/lane-cells-head3-*.json` |
| BM-3's cells that open a Dialog or a Sheet (`entrance`, `origin`, `reduced`) | entrance 16 of 16, origin 8 of 8, reduced 36 of 36, in each engine | `bm3-*.json`, `c-bm3.txt`, `w-bm3.txt` |
| the exits gate's part 4, through the private-cache wrappers (the Dialog's and the Sheets' fades among them) | WebKit phone 16 passed, 2 skipped; desktop 18 passed. Chromium phone 17 passed, 1 skipped; desktop 18 passed: round 2's counts | `exits/exits4-summary.txt` |
| the corners captures (in this folder's `captures/head/`) | retaken on the head: 48 pictures, the lane's 12 pages at 390 and 1440, light and dark (Chromium, motion reduced, each the settled page), beside `BL/design/shape-1140/captures/v11.3.0/`; the Dialog page shows the modal open, its veil at rest drawn at the sheet's opacity 1 where it was drawn at an inline 1 | `c-captures.txt` |

The other lanes' witnesses read on commit 100 in round 2 stand for the head (the hints, the
latch, the glide, BM-5, BM-13 and the carousel rows, in "The head's readings" below): commits 101
to 105 change no file their pages load but the Card's notes and the Dialog's overlay, and none of
their cells opens a modal Dialog but BM-5's round-4 cell, whose Dialog runs with its motion off,
where the veil takes no inline opacity before the change or after it.

## Round 2, resumed on 20 December: B7's ruling, the release gate, and the readings

The first pass of round 2 was cut by the weekly usage limit on 19 December, after it had taken
some readings once the disk flag cleared (19:28 to 20:35: the corners, BM-5 and the hints in
WebKit, and a head read that ran on a half-written `dist/`). The orchestrator resumed the round
at 19:50 on 20 December (63 GB free, no flag) with its ruling on B7. This pass read `git log` on
`release/11.4.0` first (`aeff7b39b`, 95 commits on v11.3.1, clean), then this record, and kept
what held. Two commits the first pass had made on the scratch tree and not taken (a roster
rebind, and a ceiling rebind whose message was cut off) were set aside under the tags
`old-roster` and `old-boot` and made again below. The 19 December readings of the head are kept
apart (`readings/head-cut-1219/`, `readings/r2/`), since the head has moved.

Seven commits went on, built on the scratch tree and taken by `git am` (`readings/am.log`,
"round 2, second attempt"); the branch is at `ebd08c707`, 102 commits on v11.3.1, its tree
outside `docs/` the scratch tree's hash for hash (`42c3e6abaf836d3b`). Nothing is pushed,
tagged or published.

| # | commit | what |
|---|---|---|
| 96 | `3712ec013` | B7: a latched unit that is out takes no pointer, whatever `pointer-events` a site gives it or its parts |
| 97 | `996842654` | B2: `.published-roster` binds `--radius-mark` and `--radius-surface` |
| 98 | `e5d9b7147` | B2: gate:boot-graph's ceiling 550 to 551 KiB, with the reason |
| 99 | `6ede37774` | B2: the bundle ratchet after part 1's item, 3,381,604 to 3,381,678 |
| 100 | `dc9f65765` | B2: the bundle ratchet after the release, 3,381,678 to 3,425,740 |
| 101 | `57a86ce2f` | the Card's notes: `corner="room"` sets the room's padding, and every Card draws the surface corner |
| 102 | `ebd08c707` | the bundle ratchet after commit 101, 3,425,740 to 3,425,871 |

**Commits 101 and 102.** The carousel rows' `card` cell read red on the head in both engines,
4 of 80 forms: it holds a room Card at 24 px, part 1's corner, which the corners rows moved to
the surface corner (10 px) with every Card. Its concentric rules and the room's padding hold
(`readings/rows-head/head.*.json`). Reading why turned up three notes the corners rows left
behind: the `corner` prop's notes in `Card.vue`, which ship in the Card's types, and the
Card's README still gave a room Card 24 px and a Card 16 px, and the CHANGELOG set the room's
padding "one family step under its corner", which no longer holds at 10 px. Commit 101 makes
each say what a room Card draws: the room's padding, 20 px on a wide screen and 12 px on a
narrow one, and the surface corner. The Card's types grew 131 B, so commit 102 rebinds the
ratchet by `npm pack` after the committed tree's build (3,425,871 B over 957 files); the type
check after the build reads clean, the Card's and the docs' tests 39 of 39, and
`verify:package` `CLEAN` on it.

**B7, by the orchestrator's ruling** (commit 96). `data-latch-live` goes, with the keep-live path
it served and its `getComputedStyle` read after each batch's writes. The out rule is now one
rule: the unit, its `::before` and `::after`, and every descendant's box with its own `::before`
and `::after` take `pointer-events: none !important` while the unit is out, in `components`
under the same media as the hidden state. `!important` in a layer outranks a site's own normal
declaration, unlayered or in `utilities` or in a style attribute, so no normal declaration of a
site's keeps an out unit live; an `!important` one in a style attribute does (the round-2
critic's note, and commit 104's wording, in round 3). `v-latch` writes `data-latch` and `data-latch-from` and nothing else. The
README says in one sentence that a latched unit that is out takes no pointer, nor any box in it,
and that a unit that must stay live is not latched; the CHANGELOG's line and MIGRATION's line
drop the attribute; `scroll-choreography.css` says the same; the atlas letter says a unit it
wants live goes without `v-latch`. Unit witness: `latch-pointer.test.ts`, rewritten to read the
one rule's six selectors and its `none !important`, and that a unit with `pointer-events: auto`
of a site's own goes out with only its two attributes and with one style read before the
writes: red 2 of 2 on commit 95's code (`readings/r3/b7-red.txt`), the motion files 150 of 150
on the fix (`b7-green.txt`). Browser witness: the critic's `inverse` cell (a unit kept visible
and live from `utilities`), a new `siteauto` cell (a unit and its button each with
`pointer-events: auto` in their style attribute) and `pseudo`, at 1440 and 390, light and dark,
on commit 95's tree (`trees/latch-dist-r2`) and the head. On commit 95's tree the button of
`inverse` and of `siteauto` takes the click while its unit is out, 8 of 8 forms red in each
engine; on the head it takes none while out and the click once in, 8 of 8 green in each, and
`pseudo` stays green (`readings/latch/attack-r2-wide-webkit.json`,
`attack-head-wide-webkit.json`, `attack-r2-chromium.json`, `attack-head-chromium.json`). The
lane's focus cells read green beside them at both widths. Reduce Motion hides no unit, so the
rule does not apply there; the lane's `prm` cell reads that on the head.

**B2, the release gate.** The library build on commit 96 stopped: it reads the emitted roster
against `.published-roster` and found `theme --radius-mark` and `theme --radius-surface`, the
corners lane's two role tokens, not bound (as it had on 19 December at commit 95,
`readings/r2/head-1.txt`). So the branch had not built since the corners rows; commit 97 binds
the two names, and no name leaves the roster. Then the demo, built fresh on the head, read
563,779 B eager over 58 modulepreloads, 579 B past 550 KiB; the gate failed 1 of 14
(`readings/r3/boot-graph-head.txt`). The first pass's build of the demo after each row in turn
(`readings/r2/eager-steps.jsonl`) puts 1,206 B of the 1,235 on one row, the hint that takes no
pointer: its reading of the triggers round it is the Tooltip's own code, and the demo's shell
mounts hints at boot. That is the hint's behaviour, which every page that mounts a hint at boot
pays, so commit 98 rebinds the ceiling to 551 KiB with the reason in the gate's comment and a
line in the CHANGELOG's boot group; the gate reads 14 of 14 (`boot-graph-rebound.txt`). The
bundle ratchet: `npm pack --dry-run` after the library build of commit 50's tree reads 3,381,678
B over 954 files (+74 B, all in `slider.js`; `readings/r3/pack-item.json`), and after the
library build of the head 3,425,740 B over 957 files (`readings/head/pack.json`, the per-file
account in `readings/r3/pack-diff-item-head.txt` and commit 100's subject). Commits 99 and 100
bind each. `verify:package` on the head reads `CLEAN`: 212 claims, 484 declarations, 157 sheets,
a roster of 297 of 297, the pack at its datum (`readings/head/verify.txt`).

**B3 to B6** stand as round 2's first pass built them (commits 91 to 94); this pass read their
browser witnesses on the head (below).

**B1, the readings.** Every reading the critic listed was taken on the head (commit 100,
`f114a89` on the scratch tree, the branch's `dc9f65765` outside `docs/`), each through the
guard, WebKit under `--exclusive webkit`, one heavy run of this seat at a time
(`tools/queue-r3.sh`, `queue-r3b.sh`, `readings/r3/queue.log`). The table is in "The head's
readings" below. The build, the type check after it, the demo and its eager graph, the whole
unit suite (3,482 passed), the pack and `verify:package` read clean after commits 97 to 100; `test:browser` reads 545 of 545 in each engine; every fix's browser cell is red on its
red and green on the head in both engines, light and dark, at 1440 and 390, under Reduce Motion
where it moves; the nine lanes' own witnesses read on the head in both engines, each red
accounted for in the table (the readout across the axis, the owner's note; the glide critic's
`miss` bound and a Reduce Motion first frame; the carousel rows' `reverse` flash, their owner
question; the rows' room Card at 24 px, cured in commit 101; one antialiased column of the
hints' strip in Chromium); the exits gate's part 4 passes in both; the corners captures are
retaken. WebKit build 2311 stalls after about 90 pages in one browser on this release's pages,
so its longer runs were read in 2370 as well, as the brief asks.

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

**B2, the release gate.** Owed in this pass, since no build could run; the resumed pass built it
(commits 97 to 100).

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
Slider tests under jsdom were not read (the head's readings say why).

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
`@starting-style`). For a modal Dialog at the default motion this held only from commit 103:
until then the Dialog's inline opacity and `transition: none` outranked the rule, so its veil
left and came back in one frame (round 3, C1). The file's laws stand (one backdrop sample, opacity the only transition with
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

**B7, `data-latch-live`.** Not changed in this pass: the name was the orchestrator's to rule. The
ruling came on 20 December, and commit 96 builds it (the section "Round 2, resumed" above).

**The critic's notes.** The `static` note and `useBarShape`'s comment: commit 92. The glide's
"a frame": commit 95 (`aeff7b39b`) gives the bound its figure, 1000/60 ms, a frame at 60 Hz and
two at 120, in the source comment and the CHANGELOG. The hints' direction signal: no simpler
form was found to try (a `dir` attribute or `:dir()` misses a CSS `direction`, and `direction`
itself runs no transition), so it is kept with its comment, and the resumed pass read it on the
head: the `turn` cell, by `dir` and by CSS `direction`, at rest and mid-pan, 16 of 16 in each
engine. The stale `data-latch-live` mark under Reduce Motion turned on while a unit
is out went with the mark (commit 96). LANDING's questions now carry B4's kept steps.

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
| 96 | `3712ec013` fix(motion): a latched unit that is out takes no pointer, whatever pointer-events a site gives it or its parts | round 2 resumed, B7 by the orchestrator's ruling | `latch-pointer.test.ts`: red 2 of 2 on commit 95's code, the motion files 150 of 150; the `inverse`, `siteauto` and `pseudo` cells, red on commit 95's tree and green on the head | landed |
| 97 | `996842654` chore(release): .published-roster rebind, adding theme --radius-mark and theme --radius-surface | round 2 resumed, B2: the library build stopped on the two names | the library build: rc 1 on commit 95's tree (19 December, `readings/r2/head-1.txt`) and on commit 96's (20 December, ".published-roster: 2 name(s) in the emitted roster are not in the datum"), rc 0 here; `verify:package`'s roster 297 of 297 | landed |
| 98 | `e5d9b7147` chore(build): gate:boot-graph byte ceiling 550 -> 551 KiB (the hint that takes no pointer, +1,206 B in the entry) | round 2 resumed, B2 | `boot-graph.test.ts` on the head's demo build: 13 of 14 at 550 KiB, 14 of 14 here | landed |
| 99 | `6ede37774` chore(build): bundle-ratchet rebind 3381604 -> 3381678 | round 2 resumed, B2: the rebind after part 1's item | `npm pack` after the library build of commit 50's tree | landed |
| 100 | `dc9f65765` chore(build): bundle-ratchet rebind 3381678 -> 3425740 | round 2 resumed, B2: the release's rebind | `npm pack` after the library build of the head; `verify:package` `CLEAN` | landed |
| 101 | `57a86ce2f` docs(card): corner="room" sets the room's padding, and every Card draws the surface corner | round 2 resumed: three notes the corners rows left behind | `tests/components/card`, `docs`, `design`: 39 of 39 | landed |
| 102 | `ebd08c707` chore(build): bundle-ratchet rebind 3425740 -> 3425871 | round 2 resumed: the rebind after commit 101 | `npm pack` after the library build of commit 101's tree; `verify:package` `CLEAN` | landed |
| 103 | `21dd119aa` fix(dialog): at rest the focus veil takes no inline opacity, so the opaque switch fades it out and back | round 3, C1: the round-2 critic's patch | `ModalOverlay.test.ts`: red 1 of 18 on commit 102's source, the dialog, sheet, veil and flip files 263 of 263; the amended `flip` cell, red on commit 102's page and green on the cure, in both engines | landed |
| 104 | `f63921a66` docs(motion): the latch's pointer rule outranks a site's normal pointer-events declarations | round 3, the round-2 critic's note | none needed (the CHANGELOG, the motion README and a CSS comment) | landed |
| 105 | `b8dbb0ef3` chore(build): bundle-ratchet rebind 3425871 -> 3425889 | round 3: the rebind after commit 103 | `npm pack` after the library build of commit 104's tree; `verify:package` on the head | landed |

Every browser witness this table calls owed was read on 19 and 20 December ("The head's
readings"). `readings/commit-map.txt` maps each to its scratch commit; `readings/witness-units.txt` holds
each unit witness with its red and its green, and `readings/unit-*.txt` the runs.

The three commits this list once owed are 98 to 100: the boot graph's ceiling read against the
demo build and rebound with its reason, and the bundle ratchet rebound after part 1's item and
after the release, each by `npm pack` after the library build of its tree.

## Part 1's item: the readout's reach inside a clipping card

Part 1's ruling put this first: the critic's two-commit patch on `Slider.vue`
(`land-1140/critique-r3/critic-r3.patch`, sha256 `de3a676ae6eddcb5`), built as the critic drew
it. It applied with `git am` on `fc7dbd380` unchanged (commits 49 and 50). The critic's
Chromium readings stand for it (`land-1140/critique-r3/readings/clip-head+cure-chromium.log`:
the clip cells 0 of 56 on the head and 56 of 56 on the cure, the controls 40 of 40 on both, the
deep cuts 24 of 24, BM-5's own cells 12, 20 and 132 of their counts). Its WebKit reading, refused
in part 1 and in round 1 here, was taken on 19 December once the disk flag cleared
(`tools/battery.sh webkit clip`: `clip.mjs` on BM-5's page from `base`, part 1's head, and from
the cure, the deep cuts, then BM-5's own cells, the page carrying the critic's fixtures,
`tools/bm5/harness.ts`): part 1's head 48 of 128, the cure 112 of 128 with its 16 reds all the
readout across the axis (`topcut`, `vright`, the owner's note), the deep cuts 24 of 24, and on
the cure BM-5's round 4 12 of 12, the landing's cells 20 of 20, rounds 1 to 3 126 of 132 (the six
WebKit cannot read); `readout` on the cure 48 of 48 on 20 December
(`readings/bm5/*-cut-webkit.log`). The ratchet commit after it is commit 99.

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
Each browser witness was refused in rounds 1 and 2 and read on 19 and 20 December, on the
head and on the red its row names ("The head's readings").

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
   either does. The `turn` cell reads it on the head in both engines, 16 of 16 each (round 2,
   resumed).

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
   rule does. **Superseded by commit 96** (the orchestrator's ruling of 20 December): the mark,
   its style read and the keep-live path are gone, and every box of an out unit takes
   `pointer-events: none !important`.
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
- **The boot graph** (commit 98). The demo built fresh on the head reads 563,779 B over 58
  modulepreloads and one entry, 579 B past 550 KiB. Built again after each row in turn (19
  December, `readings/r2/eager-steps.jsonl`): part 1's head 562,544 B; the corners rows +8; the
  hint's 300 ms opening and the pager dots' provider +21; the hint that takes no pointer +1,206
  (its reading of the triggers round it is the Tooltip's own code, which the demo's shell loads at
  boot); the strips' reader, the latch and the glide none, each in a chunk the shell does not
  load at boot. No cut keeps the hint's behaviour, so the ceiling is rebound to 551 KiB (564,224
  B, 445 B of room) with the reason in the gate's comment, and the CHANGELOG's boot group names
  the 1.2 KB a page that mounts a hint at boot pays. The gate reads 14 of 14 on the head.
- **The bundle ratchet** (commits 99 and 100), each by `npm pack --dry-run` after the library
  build of its tree. After part 1's item (commit 50's tree): 3,381,678 B over 954 files, +74 B
  in `slider.js`. After the release (the head): 3,425,740 B over 957 files, +44,062 B, the
  per-file account in commit 100's subject (`readings/r3/pack-diff-item-head.txt`).
  `verify:package` on the head reads `CLEAN`.
- **regen-exports** reads exact on the head: `exportKeys 75/75, jsSubpaths=68, drops=0 adds=0
  targetMismatch=0`, fail-closed PASS and fidelity PASS, and `verify:package` reads the built
  package `CLEAN`.
- **The published roster and the surface counts** (`verify:package` on the head, against part 1's
  head): 212 claims (212), 484 declaration files (481: `useScrollLatch.d.ts`, `vLatch.d.ts` and
  the tabs' `useStripOverflow.d.ts` are new), 157 sheets (157), and a roster of 297 names (295:
  `theme --radius-mark` and `theme --radius-surface`; no name leaves it). The library build reads
  the emitted roster against `.published-roster` and stopped on those two, so the branch did not
  build from the corners rows until commit 97 bound them. The new public names this part adds, each by its
  lane's brief: on `@mkbabb/glass-ui/motion-core`, `useStripOverflow` and the type
  `StripOverflow` (the hints lane, R-16), `useScrollLatch` and `vLatch` with their types (the
  latch lane, R-18); the tokens `--radius-mark` and `--radius-surface` (the corners lane, R-6);
  the Chip's `shape="rounded"` (R-2); the attributes `data-glass="opaque"` on `<html>` (R-21),
  `data-seats` (R-25), `data-latch` and `data-latch-from` (R-18), and `data-hoverable` on a hint
  (R-7); the class `.segmented-tabs__port` (R-15). The one name this landing minted,
  `data-latch-live`, went by the orchestrator's ruling (commit 96), so every new public name is a
  lane's. `tests/public-surface.spec.ts` gains the three functions' rows by the lanes' own rows.
  The glide lane adds no public name.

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

**Round 2 resumed (20 December): the head.** Every reading below is of the head at commit 100
(`f114a89` on the scratch tree; the branch's `dc9f65765` outside `docs/`), each through the
guard, one heavy run of this seat at a time, WebKit under `--exclusive webkit`. Commits 101 and
102 change notes only (the Card's prop notes, its README, the CHANGELOG, a test's header, the
ratchet); on them the library build, the type check after it, the pack and `verify:package`
were read again (`readings/head/`, the commit-100 reads kept in `readings/r3/*-f114a89.*`). Chromium is the Playwright 1.61.1 headless
shell (149.0.7827.55); WebKit is build 2311 (26.5) unless a row says 2370. "Both engines" means
light and dark, at 1440 and 390, with motion allowed and under Reduce Motion where the cell
moves, unless the row says otherwise.

| Read | Result | Log |
|---|---|---|
| the library build | rc 1 on commit 96 (the roster, B2), rc 0 from commit 97 | `readings/head/build.txt` |
| the type check after the build (sources, then tests, the 11.4.0 packages' types in the overlay) | rc 0, no error | `readings/head/typecheck.txt` |
| the demo build and its eager graph | 563,779 B over 58 modulepreloads and one entry; gate:boot-graph 13 of 14 at 550 KiB, 14 of 14 at 551 (commit 98) | `readings/head/demo.txt`, `eager-head.jsonl`, `r3/boot-graph-*.txt` |
| the whole unit suite, two workers, with CI's eight docs files | 400 files; 3,482 passed, 4 expected failures, 1 skipped, none failed | `readings/head/vitest.txt` |
| `npm pack --dry-run` | 3,425,740 B over 957 files (commit 50's tree: 3,381,678 over 954) | `readings/head/pack.json`, `r3/pack-item.json` |
| `verify:package` | `CLEAN`: 212 claims, 484 declarations, 157 sheets, roster 297 of 297, the pack at its datum | `readings/head/verify.txt` |
| `regen-exports --check` | exact, 75 of 75; fail-closed and fidelity PASS | `readings/head/regen.txt` |
| `test:browser`, the whole browser suite (BM-6's presentations, the shadow-root, sheet and trigger files among them) | 20 files, 545 of 545, in each engine | `readings/r3/w-browser.txt`, `c-browser.txt`, `readings/bm6/head-*/` |
| B7's cells (`inverse`, `siteauto`, `pseudo`) | red on commit 95's tree, 8 of 8 forms a engine; green on the head, 8 of 8 a engine, `pseudo` green on both | `readings/latch/attack-*` |
| B4, B5, B6 and round 1's corners fixes (`option`, `stadium` with the bars and the vertical strip, `subtree`, `opaque`, `flip` with the resident-filter read) | head 64 of 64 in each engine. Their reds, read on 19 December: the corners rows 4 of 64 green, commit 90's tree 20 of 64 (the bars and every `flip` form red), both engines | `readings/shape/fixes-*-final.log`; `fixes-*.log` (19 December) |
| the hints' fixes (`reshow`, `turn`, `flip`) | head 16, 16 and 6 green in each engine; on the hints rows `reshow` 8 of 16 red in WebKit and 10 of 16 in Chromium | `readings/hint/probe-land-*.json` |
| the latch's focus fixes (`focusstop`, `focusleft`, `focusbox`) | head green at 1440 and 390 in both engines; red on the latch rows (`focusstop`, `focusleft` and `pseudo`) in both | `readings/latch/attack-*` |
| part 1's item, the readout in a clipping card (`clip`, deep cuts, `readout`) | WebKit 2311 on 19 December: part 1's head 48 of 128, the cure 112 of 128, deep cuts 24 of 24; `readout` on the cure 48 of 48 (20 December). On the head: Chromium 112 of 128, WebKit 2370 112 of 128; each engine's 16 reds are the `topcut` and `vright` cells, the readout across the axis (owner question "The landing", 2). WebKit 2311 stalls on the head's 90th page (below) | `readings/bm5/clip-*.log`, `readout-*.log` |
| BM-5's cells on the head | round 4: 12 of 12 in each engine; the landing's cells: 20 of 20 in each; rounds 1 to 3: Chromium 132 of 132, WebKit 2370 126 of 132 (the six are the cells WebKit cannot read: a held touch, forced colours, the performance metrics, as on 19 December) | `readings/bm5/r4-head-*`, `land-head-*`, `r3-head-*` |
| the exits gate's part 4, through the private-cache wrappers | WebKit phone 16 passed, 2 skipped; desktop 18 passed. Chromium phone 17 passed, 1 skipped; desktop 18 passed | `readings/exits/exits4-summary.txt` |
| the corners lane's cells (`controls`, `theme`, `bar`, `seated`, `reach`, `opaque`, `shadow`, `focus`) | 32 of 32 in each engine, each beside the lane's own round-3 cure reading, which also holds | `readings/shape/lane-cells-head-*.md` |
| the corners lane's census (Chromium, the 64 story pages, light) | every claimed corner holds: controls 266 of 266 at 1440 and 262 of 262 at 390, rows 142, surfaces 31, marks 29, round 96; no surface over one outer layer (v11.3.0: none of the controls, rows, surfaces or marks, and 28 surfaces over one) | `readings/shape/lane-census-head-chromium.md` |
| the hints and strips lane's witness | 96 of 96 in each engine, judged by the lane's `judge.mjs` | `readings/hint/lane-head-*.md` |
| the hints lane's `r3.mjs` and `versus.mjs` | `r3`: lit 6 of 6, flip 6 of 6, fast 4 of 4, turn 4 of 4, in each engine. `versus` against the tree before the hints rows (`pre-hint`): WebKit 117 of 117 (paintdir 108, raildir 3, bridgedir 2, docktap 4); Chromium 109 of 117, the 8 reds one column each (44 to 52 of 255) at the end of the strip that hides nothing, in light, right to left (by `dir` and by CSS `direction`), with the first or last tab chosen. The same 8 read on the hints lane's own rows and on commit 95's tree, twice each (`versus-paint-a`, `paint-b`), so they come with the port on the corners' 6 px strip, not with a later fix; the lane's own reading, against a tree with 11.3's corners, was 108 of 108 | `readings/hint/r3-head-*.json`, `versus-head-*.json` |
| the latch lane's whole witness | Chromium 63 verdicts, all green; WebKit 60 green and `turn` red in the full run (a 19 ms frame under load gave a 0.327 step against the 0.3 bound), then `turn` alone three times, 6 of 6 green. The other 8 entries a engine are readings with no verdict | `readings/latch/witness-head-*.log`, `tools/latch/readings/turn-head-*` |
| the glide lane's seeking cells | 72 of 80 in each engine. The 8 reds are the glide critic's `miss` cell, whose bound (half again the stream's step) the release does not claim: the head reads 1.18, 2.12 and 2.09 times the stream's step after 2, 3 and 5 missed frames (2.93 under Reduce Motion at 60 Hz), the glide critic's figures on the cure, and what the CHANGELOG's missed-frame line says | `readings/glide/seek-*.json` |
| the glide lane's real-time cells, and the heavy cell | Chromium 102 of 104 on the head. The two reds are `heavyIdleRender` under Reduce Motion, whose first frame shows 0.56 and 0.58 of the travel against the cell's 0.5: the 100 ms ease-out's first frame, which the glide critic's trial of the same two lines reads at 0.44 to 0.59 by frame phase and its note names. The heavy cell red against head: the glide rows 16 of 24 red, the head 22 of 24 green. WebKit: in 2370, 104 of 104 on the head, `heavyIdleRender` under Reduce Motion included; in 2311 the run stalled at its 90th page (below), the 89 read before it all green. The heavy cell in WebKit reads the rows and the head 24 of 24 each, in 2311 and in 2370: the fault the fix cures was Chromium's alone, as round 1 found | `readings/glide/probe-head-*.json`, `heavy-*.json` |
| part 1's lanes: the carousel rows' witnesses, BM-3's cells (with the sweep in Chromium) and player fixes | The rows: 76 of 80 in each engine, the 4 reds the `card` cell's room Card at 24 px (commits 101 and 102 above); the two-finger cells 28 of 28 in WebKit and 29 of 36 in Chromium, whose 7 reds are the `reverse` cell's flash of the slide under the finger (25 to 51 ms, the carousel rows' owner question 1; part 1 read 6 of these forms red); the three fixes 8 of 8 each. BM-3: tokens 8, entrance 16, running 4, canvas 4, cast 4, player 36, cold 4, reduced 36, all green in each engine; origin 8 of 8 in WebKit and 7 of 8 in Chromium, as part 1's full run read it (8 of 8 alone). The sweep (Chromium): 84 short legs and 10 cut legs a view as in part 1; the legs off G-2 rise from 34 to 55 and the reduced legs that still run from 17 to 36, every one added a `backdrop-filter` leg on a glass plate (200 ms, 150 ms under Reduce Motion), the Dialog's and Sheet's `border-color` leg, and at 390 the strip's direction signal (`left`): the opaque switch's ease (B4 and the corners ruling's item 4), which BM-3's sweep counts with the spatial properties. BM-3's player fixes: B9 24 of 24, B10 28 of 28, control 4 of 4, in each engine | `readings/p1/`, `readings/rows-head/` |
| BM-13's fit | not run again: no file it reads (`src/components/fourier-field/`, the fourier-field stories, `src/composables/glass/procedural/`) differs between part 1's head and this one (`git diff --stat base land` is empty), and it runs on the same fourier 0.2.0, so part 1's reading in both engines stands | part 1's `readings/head-summary-*.txt` |
| the corners captures on the head | 48 pictures, the lane's 12 pages at 390 and 1440, light and dark (Chromium, motion reduced so each is the settled page), beside `BL/design/shape-1140/captures/v11.3.0/` and the lane's `captures/cure/` | `captures/head/` |

**WebKit build 2311 stalls on the head's longer runs.** In one browser, 2311 stops loading a page
after about 90 pages: BM-5's clip run at `vcut` dark 390 (twice, the same page each time), its
rounds 1 to 3 at `lens` dark 390 (twice; the second time the browser process exited), and the
glide's real-time run at `heavyIdleBefore` (the probe then waited with no timeout of its own and
was stopped by this seat). No crash report was written. Build 2370 reads every one of those runs
through to the end, with the results above. In a fresh 2311 browser the two pages it stalled on
(`vcut` @100 and `lens`, dark, 390) load and read green (`readings/bm5/diag-*-2311.log`), so the
stall comes with the count of pages in one browser, not with a page. The same runs on part 1's
cure on 19 December read through in 2311 (256 pages in one browser for the clip run), so this
release's page brings it on sooner; no reading here ties that to one change, and 2370 does not
show it at any count.

Not read: keyframes.js's two tests that drive the real Slider under jsdom
(`playback-ribbon-contract.test.ts`, `transport-phone-dock.test.ts`) against the packed 11.4.0.
keyframes.js's checkout carries glass 10.1.3 in its `node_modules`, which this seat may not
install into, and its tests stub glass's barrel at fixed seams, so a run against 11.4.0 needs a
tree with its own install. B3's own witness covers the path they take: the hover, leave, key
focus and focus-out case in `no-web-animations.test.ts`, with glass's setup stub taken away.

## For the owner

- **The corners captures** are retaken on the head: `captures/head/`, 48 pictures (the lane's 12
  pages at 390 and 1440, light and dark), to set beside v11.3.0's (`BL/design/shape-1140/captures/v11.3.0/`,
  the same names). Controls draw 6 px, surfaces 10 px and marks 4 px; the fields' bound under a
  site's stadium line and the Select option's corner, which no page shows at rest, are read by
  the `stadium` and `option` cells instead.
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
3. In Chromium, in light, a right-to-left strip whose tabs run past it, at the end of its pan
   where the far end hides nothing, differs from the same strip before the hints rows in one
   pixel column 3 to 4 px inside that end, by 44 to 52 of 255 (eight of the `versus` cell's 117
   forms, by `dir` and by CSS `direction`, a fine and a coarse pointer). The same eight read on
   the hints lane's own rows and on commit 95's tree, so they come with the port on the 6 px
   strip; the lane's reading against 11.3's round strip had none, and WebKit, dark and left to
   right read none. *Default: as built.* (Round 3, the round-2 critic's note.)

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
   letter names it. Part 2 moved it once more, to 551 KiB (commit 98): the hint that takes no
   pointer reads where it stands against the triggers round it, 1,206 B of the Tooltip's own
   code, which every page that mounts a hint at boot loads. *Default: ship it; the CHANGELOG's
   boot group names the cost.*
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
7. Under the switch, the five blurs and the deep rung's and the veil's take `none` by a
   container style query on the root's level (`@container style(--glass-level: 0)`). An engine
   without style queries keeps `blur(0) saturate(…)` on every plate at rest under the switch,
   where commit 67 set `none` at the root: a backdrop layer that draws nothing. Chromium and
   WebKit, the brief's two engines, read none left. *Default: as built.* (Round 3, the round-2
   critic's note.)
8. The Card's `corner` prop now sets only the padding (`corner="room"`, the room's); every Card
   draws the surface corner. The name predates 11.4.0, so it is no new public name. *Default:
   the name stays in 11.x; 12.0.0 decides a rename.* (Round 3, the round-2 critic's note.)

`data-latch-live`, a question in round 2's list, is no longer one: the orchestrator
ruled on 20 December that the attribute and the keep-live path go, and commit 96 builds it (the
section "Round 2, resumed" above).

## The orchestrator's ruling at the close (2026-12-21 01:54)

Part 2 (`wf_4c45fc94-c4f`) ended after three rounds. Round 1 did not hold: every heavy run was refused under DISK-LOW, and the B7 ruling followed. Rounds 2 and 3 held after fixes. `release/11.4.0` is at `b8dbb0ef3`, 105 commits on v11.3.1, version 11.4.0. Round 3's critic took no build, pack or browser reading (DISK-LOW from 01:34), so the head's whole reading is part 3's.

**Part 3** (`driver/release/land-1140-3/`) takes, in order:
1. **This round's three items:**
   - **D3:** the veil under a flip made while a modal Dialog moves, cured at its root so the switch outranks the inline motion, as the halo's rule does;
   - **D1:** the readout's measured reach in the letters and the question;
   - **D2:** the atlas letter's hover-card sentence dropped.
2. **The latch's `held` option and the group label's 14 px floor**, both asked by atlas (`ORCH-NOTE-PART3.md`). The B7 ruling's "no site asked for a hold" was wrong, so the hold comes as a binding option, with no DOM attribute.
3. **The release's whole reading on the head**, the boot graph (431 B of room) and the ratchet.
4. **The letters**, read again against atlas's r12 branches. They tell atlas that its `DockSearchPalette.vue:214` veil rule matches nothing on 11.4.0.
