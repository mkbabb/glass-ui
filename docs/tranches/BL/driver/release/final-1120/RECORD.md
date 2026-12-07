# 11.2.0 final close, round 2: the build seat's record

Seat: claude-opus-5-5, asserted at the start. Round 2 began at 07:53 on 2026-12-06 (times from
`date`), from round 1's record, patches and letters and the critic's `critique.md`. release/11.2.0
had not moved: its head is still 24cb192d1 (= v11.2.0-rc.5). Nothing was committed, tagged,
pushed or published, and no branch was changed. The release worktrees were read with `git -C`,
`git log`, `git show` and `git archive` only. Round 2's readings and scripts are in
`~/.dev-logs/glass-1120/final-1120/r2/`; round 1's stay one folder up.

Every guarded run printed the zone ARMED warning, a warning only (`zone.log` read 117,582 raw
elements at 07:54, far under the 16,000,000 line). No run was refused. One was stopped: the
guard ended `r2/usfi-aba.sh` at its 30-minute limit (exit 124) before its last gate (G-4); it was
not rerun.

## The critic's blocking items

**C1. The sci dashboards' phone captions (G-4).** Cured in glass, at the root, and the atlas
letter asks for the rest.
- The root, read again: sci's build inlines a critical slice of its entry sheet, and the slice
  carries glass's coarse-pointer block only when its media is exactly `(pointer: coarse)`
  (`dashboards/vite/critical-css.mjs:205`). rc.5 (3c9481d29) moved `--type-caption-floor:
  0.875rem` out of that block into a new `(pointer: coarse), (width < 768px)` block in
  `tokens/light-dark.css`, so the slice lost the touch floor and its plain 12 px floor won on
  every sci route.
- The cure, `floor.patch`: the touch floor goes back into the `(pointer: coarse)` block with the
  other touch tokens, and the new block carries only `(width < 768px)`. On a page that loads the
  whole sheet nothing computes differently (both arms set the same value). A test in
  `tests/styles/typography.test.ts` holds the two arms: on rc.5's `light-dark.css` both of its
  cases fail ("expected '…--ui-scale: var(--ui-coarse…' to match /--type-caption-floor…/" and
  "expected '' to match …", `r2/floor-test-red.log`); on the cure both pass.
  `proportion-register.test.ts`'s width-query list names the new block.
- Read on sci (`r2/g4-critical-slice.txt`): built on this round's candidate, the inline slice is
  rc.4's byte for byte (47,896 B, sha256 0d343801b560e56c on both); round 1's candidate gave
  47,867 B without the floor. The linked sheet carries the coarse block with the floor and
  `@media not all and (min-width:768px){:root{--type-caption-floor:.875rem}}`.
- /bead's A-B-A and the at-rest reading are in G-4 below.
- What the cure leaves: a mouse window under 768 px on the sci dashboards keeps the 12 px caption,
  as it did on rc.4, because the slice still leaves the width block on the linked sheet. The atlas
  letter says so, asks the slice to carry `@media (width < 768px)` if sci wants it, and keeps the
  two `md` carries until then. The CHANGELOG's Type entry names where each arm sits.

**C2. The return-focus wait.** Cured as the critic tried it. `sheet-return-focus.test.ts` takes
the `.t-sheet` scope before the close, waits for the first hand-back, then waits for reka's
FocusScope to clear `data-focus-scope-unmounting` (it sets it as it dispatches the unmount
event and clears it in the same `setTimeout(0)` as its own deferred focus) before the spy is
restored.
- Planted, a bare `focus()` in a `setTimeout(0)` after the quiet one in `focus-return.ts`: round
  1's form passes (`r2/late-plant-r1form.log`), the cure fails, "focus options: expected
  undefined to match object { preventScroll: true }" (`r2/late-plant-cure.log`).
- Planted, `@close-auto-focus` taken off `SheetContent.vue`: the cure fails the same way
  (`r2/early-plant-cure.log`).
- Clean, with `sheet-plate.test.ts`: 6 of 6 three times (`r2/cure-clean-{1,2,3}.log`). The
  plants were reverted before the commit.

**C3. The precepts commands.** Rewritten and run on a replica of the release worktree's state
(a gitlink at an uninitialised, empty `docs/precepts` inside the sparse set, `git ls-files -t`
reading `H docs/precepts`; the main checkout's submodule on `main`). Round 1's commands stop
with "error: 'docs/precepts' does not have a commit checked out", the gitlink staged and not
committed (`r2/prec-old.log`). The new ones (below) check the index holds only that path and
commit without a pathspec, and push precepts' `main` last, once both commits stand; they ran
clean, with origin's `main`, the worktree's HEAD gitlink and the main checkout's HEAD gitlink
all at the new commit (`r2/prec-new.log`). The replicas were deleted with lines in
`DELETED.tsv`.

**C4. Gaggle.** `ports-1112/SITES.md:92` now says what `origin/site-redesign` (15780887, the line
that note read) has: the freshness readout in `Lamp.vue` is a popover from 768 px up and a
one-point bottom sheet only below (`Lamp.vue` 22, 44, 61). The gaggle letter is rewritten
against gaggle's newest line, `site-r-w6` as it stands in gaggle's checkout (b4ebd351,
5 December, glass 11.1.4; 61 commits past `origin/site-r-w6` e76a0294, which pins 11.1.1), the
line the run-mark notes read. Its build makes the report page (`vite.config.ts`
`DEFAULT_PAGE = "report"`, `src/report/main.ts`), so the letter reads that page:
- the desk popup is a `DialogContent` with no corner of its own, so it takes 11.2.0's 24 px;
- the phone popup is a two-point bottom sheet (`PopupHost.vue`), which takes the whole slide,
  the 6 px drag start and the home-bar pad. The carousel foot already pads for the home bar
  (`popup.css:119`), so the letter asks to drop that inset;
- the three docks are static (the hairline fix), and the main dock opens on hover (the resting
  pointer fixes);
- the tooltips read the caption step (`--tooltip-text: var(--type-caption)`), while the page's
  own caption tokens already floor at 14 px (`page.css` 12 to 14).
- `Lamp.vue` there is a hover popover with no sheet, and there is no "Go to today" (the place
  seat is "Back to today", a plain `DockControl`, not glass's compact door), so neither is in
  the letter. The page mounts no glass canvas.
- The letter no longer attaches `sheet-rows/SITES.md` § gaggle (it read `origin/master`, where
  gaggle has no glass) or `dock-press-1204/SITES.md` § gaggle (a views dock with a Filters
  popover that the report page does not have). It says in one line why the dock-press fault
  never reached the report dock: its triggers open popovers, on the tap's click.

**C5. Two asks.**
- atlas: 37f58ec (3 December) set P2A-04's floors to 6 sizes and 100 ms under the 450 ms
  ceiling, and it is on `u/rc4-atlas`, `u/o45-atlas` and the three newer `u/` lines
  (`git merge-base --is-ancestor`; `VizPlate.st-p2.browser.spec.ts:211-213` at b5fbdd4). The
  letter's paragraph now says the floors already clear the family exit in both engines.
- Home Assistant: `ownPress` (`phases.ts:179`, `:319`) and the `test.fails` at
  `day_menu.component.ts:214` are on `apx/ui-r16` (a67ecc175, 33 commits past `master`
  9f8ab52e8) and not on `master`. The letter names both lines and asks for the removals once
  round 16 lands with 11.2.0. It also says the 11.1.5 the attached menu-shadow note offers is not
  needed, by the ruling that 11.1.5 is cut only if fourier asks.

**The critic's should-fix items.**
1. The WebKit ground: it differs by up to 6 summed over the three channels between two
   captures (the patch's comment and the banked captures), which is the sum `plateOf` compares
   against its threshold of 8, a margin of 2. Round 1's "per channel" was wrong.
2. The CHANGELOG moves `data-slot="modal-scrim"` out of the detented sheet's entry into its own
   line in "Dialog, sheets and overlays": the scrim under a modal `Dialog` or `Sheet` carries it
   (`ModalScrim.vue:32`, under every `ModalOverlay`).
3. Inside a letter the headings are `###` now (slides, dns-analysis, gaggle), so a split at
   `## ` keeps each letter whole.
4. The visual runs' "Failed to run dependency scan" is routed to 11.2.1 as its own row (below);
   the reload guard in `specs.patch` stays a harness fix and does not stand in for it.
5. The integration critic and the release battery: see "Not run".
6. atlas's own `build/critical-css.mjs`: answered from atlas b5fbdd4 after round 2. Nothing
   imports it (`git grep critical-css` finds the file and two comments), and atlas's `build`
   (`vite build -c vite.lib.config.mts`, `vue-tsc`, `scripts/build-styles.mjs`) makes no page.
   The atlas letter says so in place of its question.

## The candidate

24cb192d1 plus five patches, in this order: `floor.patch`, `version.patch`, `specs.patch`,
`docs.patch`, `ratchet.patch`. Built in `trees/cand2`: a git archive of 24cb192d1 with `docs/`
left out except the eight files CI's sparse checkout takes (`ci.yml`), its own git root, with
`node_modules` linked to the main checkout's. A second fresh archive took the five patches with
`git am` and gave the candidate's tracked files blob for blob (`apply-check`, deleted after).

| patch | lines | sha256 (first 16) | files |
| --- | --- | --- | --- |
| `floor.patch` | 118 | 98eff4d5f879538e | `src/styles/tokens/light-dark.css`, `src/styles/tokens/sizing.css` (its comment), `tests/styles/typography.test.ts`, `tests/styles/proportion-register.test.ts` |
| `version.patch` | 627 | 6870ee02de7e36c4 | `package.json`, `package-lock.json`, `CHANGELOG.md` |
| `specs.patch` | 334 | 5011621a8ead1fc7 | `tests/components/select/sheet-plate.test.ts`, `tests/components/sheet/sheet-return-focus.test.ts`, `tests-visual/release-11-0-2.spec.ts`, `tests-visual/release-11-0-1-critic-1.spec.ts` |
| `docs.patch` | 82 | 060b08829cfa7737 | `DESIGN.md`, `src/components/pager-dots/README.md` (round 1's, its `From` line aside) |
| `ratchet.patch` | 22 | e3ac7c60dd6d79b5 | `.bundle-ratchet` |

### Readings

`r2/read.sh <tree> cand2` (07:59 to 08:01): `npm run build`, `npm run demo:dist:build`,
`npm run typecheck`, `npx vitest run --maxWorkers=2`, each under the guard, then
`npm pack --ignore-scripts`. rc.5's column is round 1's reading of the same archive (`base2-*`).

| | rc.5 as archived | the candidate |
| --- | --- | --- |
| build, demo build | rc 0, rc 0 | rc 0, rc 0 |
| typecheck | 0 errors | 0 errors |
| unit | 345 files; 3,007 passed, 5 expected fail, 1 skipped (3,013) | 345 files; 3,009 passed, 5 expected fail, 1 skipped (3,015) |
| pack, unpacked | 3,233,902 B | 3,233,910 B |
| pack, entries and tarball | 927; 1,171,040 B | 927; 1,171,039 B |
| `test:browser` (`r2/cand2-browser.log`) | | 3 files, 42 passed (08:37 to 08:38, under the guard) |
| `npm run verify:package` | | before the rebind: rc 1, "G-BUNDLE-RATCHET: bundle ratchet increase forbidden: 3233910 > 3233902"; after it: rc 0, CLEAN, ratchet equal, roster 292 = 292 |

- The unit suites differ by the two new floor tests and nothing else: per test, no name is only
  in rc.5's report and no test changes status (`r2/cand2-unit.json` against `base2-unit.json`).
  The skip is `consumer-paths-exist`'s sibling check, as in round 1 (the archive sits inside the
  record folder).
- The ratchet: `verify-export-types.mjs` holds `.bundle-ratchet` to exact equality and fails a
  shrink as loudly as a growth ("bundle ratchet shrink — rebind down deliberately"). Round 1's
  "5 B under it, no rebind" would have failed `release.sh` at `verify:package`. This round's
  candidate measures 3,233,910 B: the version string's 5 bytes fewer, and 13 more from the
  floor's declaration in the coarse block and the shorter width query. `ratchet.patch` rebinds
  3233902 to 3233910, measured by `npm pack` after the committed-tree build, as rc.5's rebind
  was; `.bundle-ratchet` is not packed, so the rebind does not move the figure.

## (a) `version.patch`

Round 1's entry (one `## 11.2.0 — 2026-12-06` section folding rc.1 to rc.5 for a reader coming
from 11.1.4, in 11.1.0's layout, every new public name and M-6's markup named, `data-past-edge`'s
removal in the opening paragraph and the sheet's entry) with two changes:
- the scrim's `data-slot="modal-scrim"` is its own line under "Dialog, sheets and overlays";
- the Type entry adds where the floor's two arms sit, so a site that inlines the coarse block as
  critical CSS knows it carries the touch floor.
Checks: consumer-prose's id families find nothing in the section, `register-lint.pattern` finds
nothing in it, and no line in it passes 90 columns.

## (b) `specs.patch`: row 213's sweep

Round 1's four changes stand as its record read them (the plants, red then green), with C2's
cure in the second:
1. The two fixed waits: `sheet-plate.test.ts` waits for the open plate (`vi.waitFor`), and
   `sheet-return-focus.test.ts` waits for the hand-back and then for the scope's unmount to end
   (C2 above). Round 1's plants (`SHEET_QUERY` broken; `@close-auto-focus` removed) still fail.
2. The WebKit `__frames` guard (`sampleAcrossReload`): red then green in Chromium with a planted
   one-shot reload; 17 cells green unplanted in WebKit 2287 (round 1, `frames-*.log`); the
   critic's WebKit plants and the second-reload failure by name (`critique.md`, Held).
3. `plateOf` in WebKit: the ground differs by up to 6 summed over the three channels between
   two captures; the form reads above a threshold of 8 and takes the unbroken run of inked rows
   around the row with the most ink. Red, then green ×3 in WebKit (round 1); the critic's
   `border-radius: 50%` plant fails all four cells in each engine.
4. The hairline reading: no spec change. The two hairlines are relative colours, which Firefox
   reads from 128 while the build's floor names `firefox114`; the choice (raise the floor or
   give the hairlines an `@supports` arm) is routed to 11.2.1.

## (c) `docs.patch`

Unchanged from round 1: `src/components/pager-dots/README.md:81` names the tooltip's sides (above
a horizontal rail, to the left of a vertical one, or the other side where that one has no room;
`:side="vertical ? 'left' : 'top'"`); `DESIGN.md` takes the held slider's ink exception at `:93`
and `:109` and the build's keep-dock-open contract at `:1284` to `:1289`. The critic checked both
against `Slider.vue`, `useDockHold` and PagerDots' binding.

## (d) Record corrections, in place in the main checkout

- `design/ports-1112/SITES.md` 22 and 23 as round 1 wrote them; 92 re-corrected this round
  (C4). Lint clean.
- `design/phone-register/SITES.md` 94 to 96, `design/repin-leave/SITES.md` 72 and 188: round 1's
  corrections stand (the critic held them). `design/m1-asks/SITES.md:7` already carried the
  WebKit condition.
- Each file's text before round 1 is in `~/.dev-logs/glass-1120/final-1120/*-SITES.before.md`.

## (e) `LETTERS.md`

Eleven letters, each opening "Hi" and signed "Thanks,\nMike". This round:
- its head says 11.2.0 is rc.5's build with one fix;
- "To every site" says where the floor's two arms sit, for a site that inlines CSS;
- atlas: the caption floor on the dashboards (C1), the `md` carries held until the slice
  carries the width block, the P2A-04 paragraph as one that says the floors hold (C5), atlas's
  own slice (nothing imports it, and its build makes no page), and "What I read here" from this
  round's G-4 with the /usf-integrity totals (2 of 10, 0 of 8, 0 of 6);
- color: the two sentences of `blob-1112/SITES.md:36` and `:37` that bound the ease's cost
  (reduced motion lands in one frame; page load is unchanged while the colour settles by the
  park);
- Home Assistant: `master` and `apx/ui-r16` named, and the removals tied to round 16 (C5);
- gaggle: rewritten against `site-r-w6` b4ebd351's report page (C4);
- slides and dns-analysis: `###` inside each letter.
Checks: `register-lint.pattern` finds nothing; consumer-prose's id families find nothing in the
letter bodies; the dwell fold is in none as an 11.2.0 change (atlas's letter moves it to 11.2.1).

## G-4: atlas's /sci at mount and check:boxes on the candidate

**Which line.** As in round 1, and nothing newer since: atlas `u/o45-atlas` (b5fbdd4, 5 December
02:13, the rc.4 adoption) and the dashboards at sci-report `u/o45-sci` (a881a81c, glass
11.2.0-rc.4). The atlas and sci lines newer by the clock pin rc.3 (`u/o65-*`, `u/o68-*`) or 10.1.0
(`u/p3-sci`).

**How** (`r2/g4-setup.sh`, `r2/g4-build.sh`). `trees/sci`: a git archive of a881a81c (`dashboards/`,
`vite.config.ts`, the package files, `tsconfig.json`; no `.env`), `node_modules` cloned (APFS) from
`.u-build/o45-sci`. `trees/atlas`: a git archive of b5fbdd4's `scripts/box-identity` and
`package.json`, with `playwright` and `playwright-core` cloned from `.u-build/o45-atlas`. The
dashboards were built three times under the guard (`vite build`, the stamp pinned to a881a81c):
on rc.4 as installed (`dist-rc4`), on round 1's candidate, which is rc.5's build
(`dist-cand1`), and on this round's candidate (`dist-cand2`), each by extracting the packed
tarball over the package directory; vite read "built in" 11.9 s, 11.0 s and 10.8 s. One
preview server at a time, stopped before the next started; one Chromium headless shell per
script, a context per cell, both closed in `finally`. The trees are deleted (see Trees).

**/bead by touch at 390, A-B-A** (`r2/bead-aba.sh`; atlas's `shift-gate.mjs <url>/bead --cell
touch390 --root main --cap 60`, as `run.mjs` calls it), the three builds alternated three times:

| | run 1 | run 2 | run 3 |
| --- | --- | --- | --- |
| rc.4 | 19 shifts, no rungs, list −369 | 19, no rungs, −369 | 19, no rungs, −369 |
| round 1's candidate (rc.5) | 21, rungs on release, −311 | 21, rungs, −311 | 21, rungs, −311 |
| this round's candidate | 19, no rungs, −369 | 19, no rungs, −369 | 19, no rungs, −369 |

- "list" is the state list's height change as it closes on release (it opens 58 px shorter on
  rc.5's build); "rungs" are the card's rung shifts on release.
- With reka's and the dock's generated ids taken out (`tools/shift-diff.py`), the candidate's
  shifts are rc.4's, line for line, in runs 1 and 3. In run 2 one line differs in its figure
  only: the figure dock's summary at the focus sample moves its box by −156 px on the candidate
  and −52 px on rc.4, the same element at the same state, the dock's open read at a different
  moment of its motion. rc.5's build differs from rc.4 by 10 to 12 lines in every run.

**At rest** (`r2/bead-root.mjs`, /bead after 3 s; `--type-caption-floor`, and a probe's computed
`var(--type-caption)` and `var(--control-text-sm)`):

| | touch 390 | mouse 600 | mouse 1440 |
| --- | --- | --- | --- |
| rc.4 | `.875rem`; 14 px, 14 px | `.75rem`; 12.62 px, 12.62 px | `.75rem`; 14.38 px, 14.38 px |
| rc.5's build | `.75rem`; 12.18 px, 12.18 px | as rc.4 | as rc.4 |
| this round's candidate | as rc.4 | as rc.4 | as rc.4 |

- The mouse 600 cell is the one the cure leaves: on the dashboards the slice still out-orders the
  narrow window's block, so a mouse window under 768 px reads 12.62 px on all three builds. In a
  page that loads glass's whole sheet it reads 14 px from 11.2.0 on.

**/sci at mount** (`r2/g4-mount-*.json` by `tools/sci-mount.mjs`, 08:38; `r2/g4-dom-cand2.json`):

| | rc.4 | this round's candidate |
| --- | --- | --- |
| requests (1440 and 390) | 114 | 115 |
| script, uncompressed | 1,841,680 B | 1,871,278 B (+29,598) |
| CSS, uncompressed | 550,433 B | 563,774 B (+13,341) |
| elements, 1440 / 390 | 799 / 710 | 800 / 711 |
| console messages, page errors | 0, 0 | 0, 0 |

- The added request is a chunk of glass's popover code the routes share, which the bundler now
  splits out (4,682 B); against round 1's candidate this build carries 8 B less script and 21 B
  more CSS (the floor's declaration in the coarse block).
- Main-thread work at mount, three loads: 298 to 308 ms of tasks and 72 to 75 ms of script on the
  candidate, ending 10:04; round 1 read 334 to 342 ms and 78 to 82 ms on rc.4 and on its candidate at
  06:30 and 07:03.

**`check:boxes` on the candidate** (`r2/g4-boxes.sh`: atlas's `run.mjs` against one preview of
`dist-cand2`, 08:38 to 09:28, 2,960 s, under `guarded --timeout 80`): exit 1, as on rc.4 and on
round 1's candidate.
- Hover boxes, 18 cells: one failure, 1440 /vft-germination stop 2, the Enlarge button in the
  figure dock's seat moving −4 px during the card's hover. Round 1 read the same failure on its
  candidate and twice on rc.4 (`g4-follow-vft-rc4-{a,b}.log`). It is the dock's 4 px step on open,
  routed to 11.2.1.
- Shift gates, 18: 242 shifts against rc.4's 244 (round 1's `g4-boxes-rc4.log`) and round 1's
  candidate's 244. Per gate the counts are rc.4's except /usf fine (31 against 32) and
  /vft-germination fine (0 against 1). With generated ids taken out
  (`r2/g4-shift-diff-rc4-cand2.txt`):
  - /sci, both cells, and /, /ecf, /demand and /speedtest: rc.4's lines exactly;
  - /bead touch 390: one line, the figure dock's summary read at another moment of its open
    (−156 px against −52), as in the A-B-A's run 2;
  - /usf touch 390: two lines on the same elements as rc.4's (the support cell's focus names a
    different in-flow element; the figure dock's summary read mid-open); /usf fine and
    /vft-germination fine: one rc.4 line each that the candidate does not have;
    /vft-germination touch 390: the card's press, the same −31 px read on a different box;
  - /usf-integrity fine: the "69%" numeral cell's hover, focus and press move four boxes by 4 px
    (five lines), where rc.4 reads a scroll-size change alone.

**The /usf-integrity reading, followed** (`r2/usfi-aba.sh`, the gate by mouse at 1440, the three
builds alternated): rc.4 3 of 3 and round 1's candidate 3 of 3 without the 4 px lines; this
round's candidate with them in run 1 and without in run 2. The guard stopped the run at its
30-minute limit (exit 124) before the candidate's third run; it was not rerun. One more gate on
the candidate with `--json` (ending 10:04) read without them, so the boxes are not named. The tally:
the candidate 2 of 4 runs (with `check:boxes`), rc.4 and round 1's candidate 0 of 4 each. At
1440 under a mouse this build's CSS computes as round 1's candidate's (neither floor arm
matches; the at-rest probe reads `.75rem` and 14.38 px on all three), and its glass code is
rc.5's, since the five patches change CSS, tests, docs, the version and the ratchet only; the
bundler named some of sci's chunks differently (`lazy-shared-7` is `lazy-shared-7~2`). Recorded
here as an open reading. The round-2 critic's 12 more runs (`critique.md`, round 2, G-4) close
it: the candidate 2 of 10 in all, rc.5's build 0 of 8, rc.4 0 of 6, with the two builds' scripts
identical at that width once the chunk names are normalised. It is run-to-run spread.

**What G-4 shows.** On the candidate, the touch caption floor on atlas's dashboards is rc.4's
again: the inline slice is rc.4's byte for byte, /bead by touch at 390 reads rc.4's shift count and
list height in three runs of three (its lines in two, the third differing in one dock reading),
and /sci's own gates are rc.4's line for line. `check:boxes`
fails as rc.4's does, on the dock step routed to 11.2.1. Left open: the narrow mouse window's
floor on the dashboards (atlas's slice, the letter's ask). The /usf-integrity reading above is
closed as run-to-run spread (2 of 10 against 0 of 8 and 0 of 6).

## The precepts (Q-4, D7)

`precepts-p5.patch` is round 1's (38 lines, sha256 e65ff66c56b960ae, over precepts 2daa6ac): DESIGN
§9's text, word for word, as P5's third bullet, and the lead naming the table's fold as shipping
in 11.2.0 as built (D7). The commands, for whoever lands it before the tag; they stop at the first
check that fails, and nothing is pushed until both commits stand:

```bash
set -euo pipefail
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/final-1120
P=/Users/mkbabb/Programming/glass-ui/docs/precepts
W=/Users/mkbabb/Programming/.glass-release-1120
G=/Users/mkbabb/Programming/glass-ui
OLD=2daa6acdfaf1f62e3fa183bfc71e19cc41241ec6
test "$(git -C "$P" symbolic-ref -q HEAD)" = refs/heads/main
test "$(git -C "$P" rev-parse HEAD)" = "$OLD"
test "$(git -C "$P" rev-parse origin/main)" = "$OLD"
test "$(git -C "$W" ls-files -s docs/precepts | cut -d' ' -f2)" = "$OLD"
test -z "$(git -C "$W" diff --cached --name-only)"
git -C "$P" apply --check "$R/precepts-p5.patch"
git -C "$P" apply "$R/precepts-p5.patch"
git -C "$P" commit -q -m "P5: the table's fold stands past the rule, as 11.2.0 ships it (D7)" -- motion-canon.md
NEW=$(git -C "$P" rev-parse HEAD)
# release/11.2.0: docs/precepts there is an empty, uninitialised directory, so the gitlink is
# written to the index and committed without a pathspec (a pathspec re-reads the work tree).
git -C "$W" update-index --cacheinfo "160000,$NEW,docs/precepts"
test "$(git -C "$W" diff --cached --name-only)" = docs/precepts
git -C "$W" commit -q -m "chore(precepts): P5 names the table's fold (D7)"
test "$(git -C "$W" rev-parse HEAD:docs/precepts)" = "$NEW"
# master: the main checkout's submodule sits at NEW, so the pathspec form reads it.
git -C "$G" commit -q -m "chore(precepts): P5 names the table's fold (D7)" -- docs/precepts
test "$(git -C "$G" rev-parse HEAD:docs/precepts)" = "$NEW"
# last, once both commits stand: precepts' main to its origin.
git -C "$P" push origin main
```

The script as run on the replica is `r2/prec-cmds-new.sh` (the same lines with the paths passed
in); round 1's is `r2/prec-cmds-old.sh`.

## For the orchestrator

- **Landing the patches** on release/11.2.0, before or after the precepts bump (neither touches
  the other's files, and `docs/` is not packed):
  `git -C /Users/mkbabb/Programming/.glass-release-1120 am <R>/floor.patch <R>/version.patch
  <R>/specs.patch <R>/docs.patch <R>/ratchet.patch`, where `<R>` is this folder. The ratchet is
  rebound in the last of them; `verify:package` read CLEAN on the candidate with it.
- **The release battery** is `scripts/release.sh`'s steps on the landed head (ruling 5): the
  demo build, `prepublishOnly`, `verify:package`, `test:browser`, the pixel floors and
  `gate:exits`. Its regex takes `v11.2.0`, but run as one command it also makes the tag: it
  stops on an unclean tree, and once every step passes it ends with
  `git tag -a "$VERSION"`. So its steps run one at a time, and the tag is made by hand once the
  branch's CI has passed.
- **D12** was not run, as ruled. release/11.2.0 already holds v11.1.4, and master holds nothing
  outside `docs/` that release/11.2.0 lacks.
- **`~/Programming/.glass-release-1112`**, listed and left in place: a worktree of the main repo
  on `release/11.1.2` at 7d760cd54 (= v11.1.4), 0 changed files, about 527 MB with its
  `node_modules`, `dist` and `dist-demo`. `release/11.1.2` and v11.1.4 are both inside
  release/11.2.0.
- **11.1.5**: none, the default. The value.js letter says fourier's #39 fix is in 11.2.0 and an
  11.1.5 is cut on request; the Home Assistant letter says it does not need one.
- **The dwell fold** is not in 11.2.0; nothing of `design/dock-linger` is in these patches.
- **The reading on atlas's /usf-integrity** (G-4), closed: the "69%" numeral cell's hover moved
  four boxes by 4 px in 2 of 10 runs on the candidate, against 0 of 8 on rc.5's build and 0 of 6
  on rc.4 (this seat's runs with the round-2 critic's 12). At 1440 the candidate's CSS computes
  as rc.5's and its glass code is rc.5's, so it reads as run-to-run spread, not a change. The
  atlas letter gives the totals and asks atlas to say if the row shifts.
- **For 11.2.1**: the hairline floor (`firefox114` against relative colour from Firefox 128);
  the visual runs' "Failed to run dependency scan. Skipping dependency pre-bundling" (the demo
  stories import `@mkbabb/glass-ui/*`, and a dependency found at runtime reloads the page),
  its own row so the reload guard does not stand in for its cause.

## Not run by this seat

- The integration critic, and the release battery beyond `verify:package` and `test:browser`
  (the pixel floors, `gate:exits`, the A-B-A and the demo probe): `release.sh`'s steps, which
  the orchestrator runs on the landed head.
- The candidate's third run of `r2/usfi-aba.sh`: the guard stopped the run at 30 minutes
  (exit 124) after 8 of its 9 gates, and it was not rerun.
- G-4 for daraksha, gaggle and Home Assistant; atlas's own box-identity browser suites
  (`test:engines`), which need atlas's built library on the candidate.
- The tag, the publish, the merges and the letters' send (ruled out).

## Trees

Deleted at 10:06 once their readings were banked, each with a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/cand2` (39,284 KB; its `node_modules` was a link to
the main checkout's, which stands), `trees/sci` (370,040 KB as `du` counts the APFS clone; the
clone's source, `.u-build/o45-sci`, stands) and `trees/atlas` (17,616 KB), then the empty
`trees/`. Kept: the logs and scripts in `~/.dev-logs/glass-1120/final-1120/r2/`, the candidate's
tarball in `r2/cand2-pack/`, and round 1's folder. No preview server, browser or script of this
seat is left running.
