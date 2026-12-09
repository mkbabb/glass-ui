# glass-ui 11.3.0's landing: the critic

## Round 1 (claude-opus-5-5, 2026-12-08, 11:36 to 11:53)

Read: LANDING.md, ROOT.md and SITES.md in full; the API lane's LANDING with its close ruling and
the line added on 2026-12-08; T-17's LANDING with its ruling; ORCH-LINES-10; and every one of
the 33 commits on release/11.3.0 (`v11.2.2..d4f549d19`, as `git format-patch`). The commits the
landing wrote itself (6, 15, 19, 26, 27, 28 to 33) were read line by line.

My tree: a git archive of v11.2.2 (`3dcbcec54`) without `docs/`, made its own git root, with the
33 patches applied by `git am --3way`. They apply in order with no conflict, and the result's
top-level tree equals the release head's outside `docs/`. The tree, the patches and a stray file
list are deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. My readings and the
four witness files are in `readings/critic-r1/` (the files under `tests/`, the runner `run.sh`).
Every browser run went through `guarded`; the WebKit run took `guarded --exclusive webkit` at
11:48 and ended at 11:50. No run was refused or stopped. No process of mine remains.

### What holds

- **The lanes' rows land exactly.** Each of the API lane's rows 1 to 17 (M-23 left out) and
  T-17's seven row patches has the same changed lines, file by file, as its commit on the
  branch (CHANGELOG.md and `boot-graph.test.ts` aside, which go to commits 28 and 29 by the
  rulings' hand merge). No row was re-cut. M-23 is wholly out: no `dock-reserve` anywhere.
- **The precepts.** `af883ee54` on precepts' main has the same changed lines as
  `t17-1130/precepts.patch`, its parent is `576ef9d` (origin/main), and commit 21's gitlink
  names it. Nothing is pushed. LANDING's push order puts precepts' main first, as the brief names it
  (I did not read final-1120's record).
- **The B2 gate itself.** The six reads it names (Button, the two title warnings, the Slider,
  the Timeline, MusicStaff) sit behind `process.env.NODE_ENV !== "production"`, each
  in a `try`. Vite 8.1.5's dependency optimizer defines `process.env.NODE_ENV` for pre-bundled
  dependencies (`prepareRolldownOptimizerRun`), so a Vite site's dev server sees these warnings,
  as LANDING says. A page with no replacement throws nothing.
- **The landing's other commits.** The ruling's comment edit (19), the Sheet's
  setup-order fix (32), the boot-graph rebind in its own commit with its reason (29), and the
  ratchet rebinds (30, 33) read as LANDING describes them. No new source line carries an id. The
  one new public option, `useSpringMount`'s `within`, is what item 8 asks for.
- **The landing's own readings, read from their files and not reproduced** (head2: 388 files
  and 3,315 tests, 187 of 187 browser tests in each engine, verify:package clean). I did not
  rebuild the package or the demo; I read the head's own `dist/text-mark.js` (below).

### Blocking

1. **Row 3 (shadow root): the fade-in fails in Home Assistant's own markup.** Home Assistant
   opens its sheet with `Dialog`'s `open` and no `DialogTrigger` (`frontend/src/tiles/sheet.ts`
   at `apx/ui-r18`): a `DialogContent` wider than a phone, a detented bottom `SheetContent` on
   one. At the open, the content has not rendered yet, so
   `within: () => resolveContentEl() ?? dialogRoot.triggerElement.value` (and the Sheet's
   `drawnIn`) returns null. `readExitClock` then reads the document, which in Home Assistant's
   form holds none of glass's tokens, finds no clock, and the surface appears in one frame. My
   witness (`readings/critic-r1/tests/shadow-bare.*`): the same shadow-root adoption as the
   row's fixture, the surfaces opened by `open` with no trigger, and again mounted already open,
   under Reduce Motion, 1440 and 390, both engines:
   - opened by `open`: the Dialog, the right Sheet and the detented Sheet read opacity 1 from the
     first frame, with no frame between 0.02 and 0.98, in all 12 cells in each engine (three surfaces,
     two widths, both labelled schemes). The close fades (6 to 17 frames between, largest step 0.07 to 0.25). On v11.2.2
     neither the open nor the close fades.
   - mounted open: the Dialog and the right Sheet fade in (8 to 17 frames between); the detented
     Sheet appears at once in all 4 of its cells, in each engine.

   The row's witness opens every surface through a `DialogTrigger`, so it never reads this case.
   The CHANGELOG says a Dialog and a Sheet "fade in and out" under Reduce Motion, and Home
   Assistant's letter says its phone sheet on its detents fades too and that each was read in
   its form. Both are untrue for the sheet Home Assistant draws. Cure at the root: name a node
   the content always has from its mount in the tree it is drawn in (its own anchor in the tree
   it is declared in, or the layer it teleports to), or read the clock in the frame the plate
   first renders. Then witness it in Home Assistant's markup: no trigger, opened by `open` and
   mounted open, the detented Sheet included.

2. **B1 (the Sheet's muted-ink carriers): the muted line still blanks as the scheme turns.** The
   cure gives the carriers their dark ink in dark, so a turn to light tweens the line from the
   dark scheme's light ink (L 72) to the light one on the scrim's clock, while the plate under it
   turns in the first frame. The witness reads only the line's alpha, which never drops. Read
   against the ground (the page, the scrim and the plate's fill at their opacities, composited
   each frame; `flip-contrast.browser.test.ts`), at 1440, both engines, with and without Reduce
   Motion, with and without glass's own flip mark (`data-glass-scheme-flip`, as `useGlobalDark`
   sets it):

   | Light glass Sheet | v11.2.2 | The row (commit 5) | The head |
   |---|---|---|---|
   | right, default | 4.62:1 from frame 1 | 1.00:1 at frame 1; under 2:1 for 7 to 9 frames, under 3:1 for 9 to 11 | 1.36:1 at frame 1; under 2:1 for 5 to 9 frames, under 3:1 for 8 to 13 |
   | right, strong | 4.62:1 from frame 1 | 1.00:1; under 2:1 for 6 to 8 frames | 1.36:1; under 2:1 for 5 to 8 frames |
   | detented | 3.86 to 4.45:1 from frame 1 | 1.00:1; under 2:1 for 7 frames | 1.14 to 1.31:1; under 2:1 for 6 to 7 frames |

   (Chromium read v11.2.2 and the row without the mark, the head with and without it; WebKit
   read all three both ways. The ranges span those cells.)

   So the cure turns transparent ink into ink the colour of the new plate: what a person sees
   during the flip is the same as on the row. keyframes' phone controls pane flips through
   glass's `DarkModeToggle`, so the mark is set there, and the head ignores it. Glass already
   ruled on this for the dock (`dock/styles/index.css`, "the ink takes the plate's clock on a
   scheme flip"): in the marked frame the seats' legs take no time. Cure: the plate's legs
   (`--_plate-fade`, so the inline list as well) take no time under `data-glass-scheme-flip`, as
   the dock's seats do. Read the witness as contrast against the plate, not as alpha. An
   unmarked flip by a site's own toggle needs a ruling on whether the carriers tween on
   anything other than a change of weight.

3. **B2: TextMark's development warning still never reaches a site.** Commit 20 (T-17's
   TextMark, landed after the gate in commit 15) keeps `if (import.meta.env.DEV) console.warn(...)`
   for a host that is not an inline box (`TextMark.vue:168`). The head's own build drops it:
   `dist/text-mark.js` reads `getComputedStyle(e).display !== "inline") return O;` with no
   `console.warn` in the file. Yet TextMark's README says "a dev build says so once". This is the
   gap the ruling names, and the ruling's cure is at the root ("gate dev-only warnings on
   `process.env.NODE_ENV`"). The gate cannot see it: its check that no `import.meta.env` is left
   in `dist/` always passes, because the library build replaces `import.meta.env.DEV`. Cure: give
   TextMark's warning the same gate in a `try`, add its text to the gate's list, have the gate
   read `src/` for any `import.meta.env.DEV`, and update the CHANGELOG's list and the README's
   wording ("a site's development build").

4. **Row 3's "dark" cells are light.** The fixture puts `.dark` on `<html>`. A selector in a
   shadow root's adopted sheet cannot match outside the shadow tree, so nothing inside it turns
   dark. In my copy of that adoption, every "dark" cell's shadow tree resolves `color-scheme:
   light`, in both engines. Home Assistant puts `dark` on its `glass-root` inside the shadow root
   (`frontend/src/core/define.ts:110`). So the row's 40 cells are 20 light cells read twice. Yet
   LANDING's table and Home Assistant's letter ("I read each of these in
   your form, light and dark") claim dark readings. My own fixture copied the same adoption, so
   my readings in item 1 are light only as well. Cure: `.dark` on the glass root inside the
   shadow root, as Home Assistant does; then read again.

5. **T-17's B1: a new `pinnedDrift.durMs` jumps the pinned node in one frame.** The fix copies
   `durMs` onto the running drift, and `stepPinnedDrift` computes the leg's progress as
   `(now − legStart) / durMs`, so a new length mid-leg moves the node to a different point of
   its leg at once. Witness (`drift-dur.test.ts`, happy-dom, the lane's own harness): 1.1 s into
   a 2.4 s leg, `durMs` 2400 → 3600 moves the node 12.7 px in one frame (27 % of a 46.8 px leg),
   against 0.59 to 0.62 px a frame before. With the fix's source reversed the same case passes
   (the drift is replaced and the node rests). This breaks "nothing changes instantly", and the
   CHANGELOG says new numbers "ride the drift that is running". Cure: keep the leg's progress
   when `durMs` changes (rebase `legStart` so `(now − legStart) / durMs` holds), and add the
   mid-leg case to `Constellation.rerender.test.ts`.

### Notes (not blocking)

- **The API lane's "Booked for 11.3.0's release cut" list has no disposition.** LANDING carries
  the ruling's two booked items and T-17's two, but not the lane's own:
  - the ranking's cost per keystroke (daraksha's 115 rows at 33 to 62 ms in WebKit against 10 to
    33 on v11.2.1, 138 to 147 ms at 400 rows), booked "for a phone reading before the cut";
  - a row whose label changes in place;
  - DotRing's one-frame leave under Reduce Motion;
  - the default-weight light glass Sheet under the text floor. My flip reads it too: 4.45:1 for
    the detented Sheet at rest in light, both engines.

  Each needs a home in LANDING (read now, or named for a release), and the per-keystroke cost
  reaches daraksha with no phone reading.
- **`dist/collapsible.css` is gone.** The file is not exported, and Home Assistant's letter says
  how to change its import. Pinning that chunk's CSS name in the build would keep 11.3.0 from
  breaking a known site's CSS build. The release seat should rule which way it goes.
- **MusicStaff now throws in a site's development build.** That is the gate its comment intends,
  and the CHANGELOG lists it. Vue rethrows a watcher's error in development, so such a page's
  mount fails there. No consumer read mounts one.
- `deepActive()`'s comment still says "Every read of the focused element in the dock goes through
  it"; it now serves six more callers.
- The flip witness reads 1440 only (recorded). Commit 30's group figures are off (recorded).
  Commits 16 to 18 carry the lane's ids in their subjects; a reword rewrites the branch, which
  is the release seat's call.
- Neither the shadow-root witness nor my copy of it reads `DataTable`'s or
  `ExpandableContainer`'s focus, which item 8 does not name (recorded).

### Verdict

Does not hold. Items 1 and 2 leave the two motion defects the release names visible in the
scenes they were raised for (Home Assistant's sheet, keyframes' controls pane). Item 3 leaves
the defect the B2 ruling names in a row that landed after its cure. Item 4 is a claim with no
reading behind it. Item 5 is a one-frame jump that this landing's own fix adds. Each cure is
small, and none touches another lane's rows.

## Round 2 (claude-opus-5-5, 2026-12-08, 13:09 to 13:31)

Read: LANDING.md (its round 2 section and every table), ROOT.md, SITES.md, round 1's critique,
and the six commits round 2 added on release/11.3.0 (`11f73c135`, `b1b638e77`, `0a89fc64f`,
`fb28b7742`, `937a1127f`, `fb3bb470c`) line by line, source and tests; the head's 11.3.0
CHANGELOG section; Home Assistant's `core/define.ts`, `core/sheet.ts` and `tiles/sheet.ts` at
`apx/ui-r18` (`b617a8339`).

My tree: a git archive of v11.2.2 without `docs/`, made its own git root, `node_modules` a symlink
to the main checkout's, with the 39 commits (`git format-patch v11.2.2..fb3bb470c`) applied in
order by `git am --3way`, with no conflict. Tags: `base` (v11.2.2), `r1` (after 33 commits, blob for
blob equal to `d4f549d19` outside `docs/`) and `cure` (after 39, equal to `fb3bb470c` outside
`docs/`). Each state was set with `git -C <tree> restore --source=<tag> --staged --worktree -- src`
and set back to `cure` on exit. My readings, the runner (`run.sh`), `summary.py` and my three
witness files are in `readings/critic-r2/`. Every run went through `guarded`: Chromium 13:19 to
13:23; WebKit under `guarded --exclusive webkit`, queued 13:23:50, lock held 13:24:58, done
13:29:15; the unit runs `--light`. No run was refused or stopped. No process of mine remains.

### Round 1's five items hold

1. **Home Assistant's sheet fades.** My witness (`ha.fixture.ts`, `ha.browser.test.ts`) copies
   Home Assistant's own parts from `apx/ui-r18`: `core/sheet.ts`'s adoption; `core/define.ts`'s
   KitBox (reka's `ConfigProvider` teleporting into the box's last child once it exists,
   `glass-root dark` on the box); and `tiles/sheet.ts`'s sheet, a component mounted into the
   box with `open = shallowRef(true)`. On a phone that is a bottom opaque `SheetContent` whose
   ladder and opening detent are fitted again from the body's height after it lays out. Wider, it
   is a `DialogContent`, glass in dark and opaque in light. The witness also opens the same
   surfaces by a `DialogTrigger`, because the cure took the trigger out of the node the clock is
   read in. Under Reduce Motion, light and dark, at 390 and 1440 (8 asserted cells):

   | | v11.2.2 | r1 (`d4f549d19`) | The head |
   |---|---|---|---|
   | Chromium | 8 red: the Dialog appears and leaves in one frame; the phone sheets slide in and out at full opacity | 2 red: Home Assistant's phone sheet slides in at full opacity, light and dark | 8 of 8 |
   | Playwright WebKit | the same 8 red | the same 2 red | 8 of 8 |

   On the head every open and close has 6 to 17 frames between 0.02 and 0.98 in Chromium and 8
   or 9 in WebKit. No one-frame step is over 0.25, and the dark cells draw `color-scheme: dark`.
   The fit moves the phone sheet from the 0.55 detent to its own (top 360 to 639) in the frame
   whose opacity is still 0, so the move is never seen. The head's own `shadow-root` and
   `sheet-flip` witnesses read 70 of 70 in each engine on my tree.
2. **The flip.** The flip rule (specificity 0,2,0) overrides the `:where` list, and both the
   inline list and the reduced-motion carve read `--_plate-fade`. The build seat's flip reads
   (`readings/r2/*-summary.txt`) carry my round 1 ground beside its own. On glass's flip the head
   equals v11.2.2 in every cell: the right Sheet at 4.62:1, the detented one rising from 3.86 to
   4.45. The strong weight is the exception, since v11.2.2 had none; the head reads it at
   9.75:1. The unmarked flip is booked as the owner's question, as round 1 asked.
3. **TextMark.** The release worktree's `dist/text-mark.js` (built 12:57 at the head) holds the
   warning behind `process.env.NODE_ENV !== "production"`. Neither `src/` nor `dist/` holds an
   `import.meta.env`, and the gate's new source check fails on any DEV, PROD or MODE read.
4. **The dark cells.** Each fade cell asserts its surface's `color-scheme`. Mine draw dark in
   every dark cell, with `dark` on the box inside the shadow root.
5. **`durMs`.** Round 1's `drift-dur.test.ts` passes on the head. The rebase reads
   `performance.now()`, which is the `now` that `useCanvas2D` passes to `render`.

The rest also holds:
- The boot-graph rebind sits in its own commit with its reason: 261 B (+170 in the entry and
  +91 in the shared overlay chunk), 898 B under 506 KiB.
- The ratchet's +1,316 B is the sum of the eight file deltas in `readings/r2/ratchet-diff.txt`,
  and verify:package reads CLEAN with the ratchet equal at 3,350,682.
- The head's readings in `readings/r2/head/` match LANDING's table: 388 files, with 3,317 pass
  and 5 expected fails; test:browser 211 of 211 in each engine; a clean typecheck;
  regen-exports exact; and part 4 of the exits gate at 17 + 1, 18, 16 + 2 and 18, with no
  unexpected and no flaky results.
- Round 2 adds no public name: `useTeleportTarget` and `SheetSlide.within` are internal.
- I did not rebuild the package or the demo.

### Blocking

1. **Constellation's `resume()` jumps a pinned node.** The CHANGELOG says: "The exposed `pause()`
   holds the field where it is and `resume()` runs it on from there with no jump."
   `stepPinnedDrift` reads a leg's progress as `(now − legStart) / durMs` on the wall clock.
   Nothing moves `legStart` or `nextAt` across a hold, so the first frame after a resume puts the
   pin where the wall clock says the leg has reached.
   - Witness: `pause-drift.test.ts`, on the harness of round 1's `drift-dur.test.ts`. The pin is
     0.64 s into a 2.4 s leg of 46.8 px, paused for 3 s, then resumed. It holds still through
     the pause, then moves 38.37 px in one frame, against 0.34 to 0.37 px a frame before.
   - A `freeze` thawed live does the same within two frames, and does so on v11.2.2 too
     (38.38 px). The defect is old; `pause()` and `resume()` are new in 11.3.0, and their line
     says it is not there.
   - Cure at the root: run the drift's times on the field's own clock, which stands still while
     the field is held, as `deltaMs` already does (the first frame after a hold steps nothing).
     For example, on the first stepped frame after a held one, move `legStart` and `nextAt` on
     by the held span, and read commit 37's rebase in that clock.
   - Add a pause and a thawed freeze to Constellation's tests: the step after a resume is no
     larger than the steps before it.
2. **The CHANGELOG and Home Assistant's letter say 11.2.2's phone sheet appeared at once. It
   slid.** On v11.2.2, in a shadow root under Reduce Motion and in both engines, a bottom Sheet
   travels in from the edge at full opacity for more than 20 frames: tops 800, 757, 747 and on.
   It travels out the same way, from 639, 643, 648 and on. This holds for the detented one and
   for Home Assistant's phone sheet. The CHANGELOG says "a detented Sheet fades as well, where
   they appeared and left at once". The letter says "so they appeared and left in one frame".
   Both are true of the Dialog and the right Sheet. For the bottom sheet, what 11.2.2 got wrong
   was travel under Reduce Motion. Correct the two sentences.

### Notes

- The head's witness no longer opens a surface by its trigger in its fade cells. The cure took
  the trigger out of the clock's node, so that is the case most likely to break later. My
  witness reads it green on the head in both engines (the Dialog and a detented Sheet, light and
  dark). Putting `"trigger"` back in its modes keeps it read.
- When the clock still does not resolve, the detented sheet's first-frame wait ends at once
  (`opacity.value = to`), with no word. On v11.2.2 the same case travelled. No form I read
  reaches it, but under the owner's rule a primary that cannot run says so. A development
  warning, gated like the others, would say it.
- LANDING's list of how each consumer flips leaves out Home Assistant, which sets its own
  `dark` on the box with no mark. Its light sheets are opaque, so the carriers do not apply
  there. The list could say so.
- On glass's flip, the detented sheet keeps its fill's `background-color` tween while its ink
  now takes no time, so its line reads 3.86:1 rising to 4.45:1, as on v11.2.2. "The line
  changes with the plate" is exact only for the right Sheet.

### Trees and deletions

My tree `trees/critic-r2` (34 MB) and its patch folder `trees/critic-r2-patches` (732 KB)
remain, because the permission check refused `rm -rf` on both at 13:30. So nothing of mine is in
`DELETED.tsv` this round. The tree's `node_modules` is a symlink to the main checkout's, and
`rm -rf` on the tree removes the link, not its target. Both can go once read: their readings are
in `readings/critic-r2/`.

### Verdict

Does not hold. Round 1's five items hold: each reads red on round 1's head and green on this
one in both engines, and Home Assistant's own sheet now fades. Item 1 is a 38 px one-frame jump
behind a new public method whose CHANGELOG line says "with no jump". Item 2 is two sentences
that describe the old phone sheet wrongly to the site that will read them. Each cure is small.

## Round 3 (claude-opus-5-5, 2026-12-08, 14:38 to 15:04)

Read: LANDING.md (its round 3 section and every table), ROOT.md, SITES.md, rounds 1 and 2 of this
critique, and the five commits round 3 added on release/11.3.0 (`5bcc6100a`, `2f25c0104`,
`df1c22412`, `c7d8cadd4`, `80ec2eb80`) line by line; `useConstellation.ts` at the head in full,
with `stepField`, `stepPinnedDrift`, `warpStep`, `frameStep`, `useCanvas2D` and the lifecycle's
`suspend`, `resume`, `wake`, held paint and visibility park; the head's 11.3.0 CHANGELOG section in
full. Consumers at origin/master (atlas, value.js, keyframes.js, fourier, daraksha, gaggle, Home
Assistant's repository, and the slides deck): none passes `pinnedDrift` or calls `pinNode`,
`pause()` or `resume()` on a Constellation.

My tree: `trees/critic-r3`, a git archive of v11.2.2 without `docs/`, its own git root,
`node_modules` a symlink to the main checkout's, with the 44 commits (`git format-patch
v11.2.2..80ec2eb80`) applied in order by `git am --3way`. One stop: commit 21's `docs/precepts`
gitlink has no place in a tree without `docs/`; I dropped it from the index and went on (the
precepts commit itself is `af883ee` on precepts' main, one ahead of origin/main `576ef9d`, and the
release's gitlink names it). Tags `base` (v11.2.2), `r2` (after 39 commits) and `cure3` (after
44); `ls-tree` reads `r2` blob for blob equal to `fb3bb470c` and `cure3` equal to `80ec2eb80`,
outside `docs/`. States were set with `git -C <tree> restore --source=<tag> -- src` and set back
to `cure3` after each step. Readings, runners (`run-unit.sh`, `run-browser.sh`, `run-reseed.sh`),
`summary.py` and my witnesses (`tests/`) are in `readings/critic-r3/`.

Every run went through `guarded`: the unit runs, `npm pack` and the typecheck `--light`; the
library build 14:47 to 14:49; Chromium 14:55 to 15:00 and 15:01 to 15:02; WebKit under
`guarded --exclusive webkit`, queued 14:50:49, lock held 14:50:50 to 14:55:35, and again 15:02:37
to 15:03:14. A seat lock (`readings/critic-r3/.seat`, now gone) kept the two engines' steps from
overlapping on the shared tree. No run was refused or stopped. Free disk 60 GB at 14:39.

### Round 2's two items hold

1. **`resume()` and the holds.** Unit (happy-dom, the real Canvas2D substrate and lifecycle):
   - the head's three new cases are red on `r2` (8.42 px in one frame, against 0.38 to 0.41 px)
     and green on the head; round 2's `pause-drift.test.ts` is red on `r2` (38.37 px) and green;
   - my cases (`tests/critic3.test.ts`): a new `durMs` written during a pause, then `resume()`:
     0.25 px on the frame after, against 0.38 to 0.41 before (`r2` 8.42). A hidden tab
     (`visibilitychange`, 3 s): 0.76 px on the first frame, the one 30 Hz frame the design allows
     (33/16 of a step), then 0.35 (`r2` and v11.2.2 8.42). A freeze, then a pause, thawed, then
     resumed: 0.37 px (`r2` 8.42).

   Browser, on my tree:
   - the head's `constellation-rerender.browser.test.ts` reads 24 of 24 in Chromium and in
     Playwright WebKit;
   - on `r2` its 12 hold cells are red in both engines: Chromium 88.3 to 89.1 px at 1440 and
     31.2 to 31.5 at 390; WebKit 88.7 to 91.4 and 31.2 to 31.4.
   - My `offscreen.browser.test.ts` scrolls the field out of view mid-leg for 1.2 s and back. This
     is the IntersectionObserver park, the same unmarked park a hidden tab takes, which round 3
     read only as a long unit frame. On the head the pin holds still while parked, and its first
     step after is 0.96 to 0.99 px at 1440 and 0.34 to 0.35 at 390 in both engines. That is the one 30 Hz frame:
     4 of Chromium's 120 Hz frames, 2 to 2.5 of WebKit's. On `r2` it is 89.0 to 90.0 px and 31.5
     to 31.7, and on v11.2.2 89.5 to 91.1 and 31.3 to 32.1.
   - That file's own assertion (every step in the 500 ms after within three times the largest
     before) fails on the head in 7 of 8 cells. The leg's ease-in grows the steps to 1.27 to 1.36
     px, and Chromium's 120 Hz frames make the first step four. So I read it by its first steps,
     not by its assertion.
2. **The two sentences.** The CHANGELOG's shadow-root entry and Home Assistant's letter now
   describe 11.2.2 as round 2 read it: the Dialog and the right Sheet in one frame, the
   detented and the phone sheet sliding at full opacity.

The rest holds:
- I built the library at the head in my tree; `npm pack --dry-run` reads 3,350,705 B in 954
  files, equal to `.bundle-ratchet`. The typecheck after that build exits 0.
- Commit 44's trigger cells bite: on v11.2.2 all 12 are red in both engines, and on the head all
  12 are green in both.
- The register lint finds nothing in SITES.md, LANDING.md, ROOT.md or the 11.3.0 section. The
  letters carry no internal ids, and each is signed.
- LANDING's round 3 table matches its readings (`readings/r3/head/`): 388 files, 3,320 pass and
  5 expected fails; 235 of 235 in Chromium; 223 in WebKit, then the shadow-root file 76 of 76;
  verify:package CLEAN at 3,350,705; the exits gate's part 4 at 17 + 1, 18, 16 + 2 and 18.
- Round 3 adds no public name.

### Blocking

1. **A pinned, drifting Constellation given a new `seed` or `count` live keeps the old field's
   drift.** The replacement in `render` reseeds the nodes but leaves `field.pinnedDrift` as it
   was: its anchor, and the leg it was running. The `pinned` watch re-arms both (`nextAt = -1`,
   `legStart = -1`); the replacement does not.
   - **Paused, then given a new seed.** The held frames draw the new field, with the pinned node at
     its new seeded place. On `resume()`, the first stepped frame puts it back on the old leg's
     path:
     - 1,281.5 px in one frame at 1440 and 353.7 px at 390, light and dark, in Chromium and
       Playwright WebKit (`reseed.browser.test.ts`, 8 of 8 red in each);
     - against 0.06 to 0.16 px a frame before;
     - unit: 713.85 px against 0.34 to 0.37.
   - The CHANGELOG says `resume()` "runs it on from there with no jump", and that a held field
     draws a change of these props "whether the change came before the pause or during it".
     A `freeze` or Reduce Motion held across the change does the same once it lets go, by the same
     path.
   - **Running.** Once the new field is in, the pin's drift is still anchored where the old
     field had it: 1,282 px from where a page loaded with that seed anchors it at 1440 and 354 px
     at 390, both engines; unit 717 px. The pin keeps wandering round the old place.
   - The CHANGELOG says "a seeded field replaced this way is the one a load with those props
     shows". The lane's witness for that line reads a frozen field with no drift, so it never
     meets this.
   - Live reseeding and `pause()` are both new in 11.3.0, so v11.2.2 had neither. No consumer and
     no demo stage reaches it: the demo's stage remounts on a change of count, and its seed is
     fixed.
   - **Cure at the root:** one re-pin step that re-arms the drift (`nextAt = -1`,
     `legStart = -1`), so the next stepped frame anchors on the node where it stands, as a load
     does. Call it from the replacement, the `pinned` watch and `pinNode` (note 1).
   - **Witness:** a pause, a new seed and a `resume()`, with no step after larger than the steps
     before; and a running reseed whose anchor equals a load's. Both engines, light and dark, 1440
     and 390.

### Notes

1. **`pinNode` mid-leg throws the newly pinned node onto the old pin's leg in one frame**: 309
   to 331 px at 1440 and 175 to 183 px at 390, in both engines, on v11.2.2, `r2` and the head
   alike (unit 245.78 px). `pinNode` clears `nextAt` but not `legStart`, so the next frame arms
   the anchor and the one after eases the new node along the old leg. This is old, and no consumer
   calls `pinNode`. The `pinned` watch clears both. Blocking item 1's one re-pin step cures it at
   no extra cost.
2. **Below 30 frames a second, the field's clock runs slow.** Each frame advances it by at most
   33 ms, so at 20 fps a 2,400 ms leg takes 3,650 ms of wall time and a rest 1,950 ms where
   v11.2.2 took 2,400 and 1,300 (`unit-cure3-verbose.txt`, `unit-base-pace.txt`).
   - The field's other motion is paced by frames already, so the drift now slows with it rather
     than stepping further each frame.
   - The CHANGELOG's "moves at most one 30 Hz frame across a long frame" covers this only if a
     reader takes every frame of a slow page as a long one.
   - `durMs`, `minIdle` and `jitter` are documented in ms. One README line, or a looser cap
     that still holds a park, would settle it.
3. Commit 41's sentence "A Dialog and a Sheet without detents appeared and left at once, and a
   detented Sheet slid in…" has no time. The entry's other sentences describe 11.3.0, so it reads
   better with "Before," (as the warnings' entry has it) or "On 11.2.2,".
4. Commit 42's hold cells read the pin over 400 ms after the release, early in a leg, under a
   bound of three times the largest step before. The leg's ease-in alone grows the steps about
   2.3 times over that window, so the bound has little room. Reading the first three frames after
   the release would keep it tight against a regression.

### Trees and deletions

`trees/critic-r3` (40 MB, its `node_modules` link removed as a link) and
`trees/critic-r3-patches` (772 KB) were deleted at 15:03, and two comparison folders
(`trees/cmp-r2` 18 MB, `trees/cmp-head` 19 MB) at 14:42. Each is logged in `DELETED.tsv`. `trees/`
is empty. The release worktree is clean at `80ec2eb80`. No process of mine remains.

### Verdict

Does not hold. Round 2's two items hold. The field's clock holds the pin through a pause, a
freeze, Reduce Motion, a long frame, a hidden tab and an off-screen park in both engines, and the
two sentences are right. Item 1 is a one-frame jump of 354 to 1,281 px behind `resume()`, and a
false determinism line, both in T-17's live props. Its cure is one re-pin step, which also cures
note 1.

## Round 4, the last (claude-opus-5-5, 2026-12-08, 15:57 to 16:41)

Read: LANDING.md (its round 4 section, the commits table, Row 2, "Reading the head", "Found at the
landing"), ROOT.md, SITES.md's one changed sentence, round 3 of this critique, and the six commits
round 4 added (`7ea720d8b`, `978ff5e4e`, `f0f1c39c0`, `4902ce608`, `540e897ae`, `de601cf13`) line
by line; `useConstellation.ts` at the head in full, with `stepPinnedDrift`, `makePinnedDrift`,
`createConstellationField`, the step pass's and the well's pin reads, and the lifecycle's `wake`,
`suspend`, `resume` and held paint. Consumers at origin/master (atlas, value.js, keyframes.js,
fourier, daraksha, gaggle, Home Assistant's repository, the slides deck): none mounts glass's
Constellation (sci-report's gallery names it in a comment only), so none reaches what follows.

My tree: `trees/critic-r4`, a git archive of v11.2.2 without `docs/`, its own git root,
`node_modules` a symlink to the main checkout's, with the 50 commits (`git format-patch
v11.2.2..de601cf13`) applied in order by `git am --3way`. One stop, as in round 3: commit 21's
`docs/precepts` gitlink has no place in a tree without `docs/`, so I dropped it from the index and
went on. Tags `base` (v11.2.2), `r3` (after 44 commits) and `cure4` (after 50); `ls-tree` reads
each equal to v11.2.2, `80ec2eb80` and `de601cf13` outside `docs/`. States were set with
`git -C <tree> restore --source=<tag> -- src` and set back to `cure4` after each step. Readings,
runners (`run-unit.sh`, `run-browser.sh`), my witnesses (`tests/critic4.test.ts`,
`tests/critic4.browser.test.ts`, `tests/critic4.fixture.ts`) and a cure sketch
(`cure-sketch.patch`) are in `readings/critic-r4/`.

Every run went through `guarded`: the unit runs and `npm pack` `--light`; the library build 16:25
to 16:28; Chromium 16:05 to 16:25 and the sketch's cells from 16:35; WebKit under
`guarded --exclusive webkit`, queued 16:07, lock held 16:11:44 to 16:21:28. A seat lock
(`readings/critic-r4/.seat`, now gone) kept the two engines' steps from overlapping on the shared
tree. No run was refused or stopped. Free disk 54 GB at 15:58 and 58 GB at 16:38.

### Round 3's item holds

**A new seed under a pinned drift.** On my tree, light and dark, 1440 and 390:
- The head's `constellation-rerender.browser.test.ts` and my round 3 `reseed.browser.test.ts`:
  44 of 44 in Chromium and 44 of 44 in Playwright WebKit. On `r3` the same files read 20 red in
  each engine: commit 46's 12 cells and my 8. After the resume the pin moves 1,281.5 px at 1440
  and 353.7 px at 390, and the anchor sits 1,282.16 px and 354.13 px from a load's. On the head
  the step after the resume is 0, and the anchor's and the pin's gaps from a load's are 0.
- Unit (happy-dom, the real Canvas2D substrate): commit 45's three cases and my round 3
  `critic3.test.ts` are green on the head and red on `r3` (245.78 px, 713.85 px, a 716.88 px
  anchor gap), as LANDING says.

**The edges the orchestrator named, on the head, both engines, light and dark, 1440 and 390:**
- A seed change while frozen, then thawed: the held frames draw the new field. After the thaw
  the pin's largest step is 0 and its anchor is where the held frames drew it, 8 of 8. On `r3`
  the thaw throws the pin 1,281.5 px at 1440 and 353.7 px at 390. Unit: 0 after the thaw, where
  `r3` reads 713.85 px.
- A reseed during a park: the field is scrolled out of view mid-leg (the IntersectionObserver
  park), given a new seed, and scrolled back. The first step after is the one 30 Hz frame (0.28 to
  0.32 px against 0.05 to 0.16 before). The new field comes in behind its fade, and its anchor
  equals a load's, 8 of 8. On `r3` the anchor is 1,282.16 px and 354.13 px off. The unit's
  hidden tab reads the same: anchor gap 0, and no step over 0.41 px.
- A count change while pinned, and `pinNode` to the node already pinned: blocking items 1 and 2.

The rest holds:
- I built the library at the head in my tree. `npm pack --dry-run --ignore-scripts` reads
  3,350,671 B in 954 files, equal to `.bundle-ratchet` (commit 50).
- The head's readings in `readings/r4/head/` match LANDING's table: 388 files, with 3,323 pass
  and 5 expected fails; test:browser 247 of 247 in Chromium and 255 of 255 in WebKit; the
  typecheck clean; the exits gate's part 4 at 17 + 1, 18, 16 + 2 and 18.
- Round 4 adds no public name: `repin` is a closure.
- The register lint finds nothing in LANDING.md, ROOT.md, SITES.md, the 11.3.0 section or
  Constellation's README. SITES.md's new sentence agrees with my consumer read.
- The CHANGELOG's "On 11.2.2, `pinNode` during a leg threw the new pin onto the old pin's leg"
  agrees with my v11.2.2 unit reading (245.78 px).

### Blocking

1. **A count that drops below the pin's index and comes back loses the pin for good.**
   - The replacement calls `repin(field.pinnedIndex < field.nodes.length ? field.pinnedIndex :
     -1)`. Commit 25 brought in that clamp and commit 45 kept it.
   - Once the index is −1, nothing brings it back: the `pinned` watch fires only on a change of
     its value.
   - Witness (`critic4.browser.test.ts`, "countDip"): `pinned` 5 with `count` 10. The count goes
     to 3 and back to 10, live. The field ends with no pin (index −1, no drift armed). A page
     loaded with count 10 and pinned 5 pins node 5 and arms its drift.
   - Cells: with and without Reduce Motion, light and dark, 1440 and 390. The head reads 8 red in
     Chromium and 8 red in Playwright WebKit, and so does `r3`. v11.2.2 reads 8 green in each,
     since there a count change does nothing without a remount.
   - Unit: the same, and `pinned: true` with `count` 24 → 0 → 24 loses node 0.
   - The head adds this fault: live count is new in 11.3.0. Three lines say otherwise:
     - the CHANGELOG: "a seeded field replaced this way is the one a load with those props
       shows";
     - round 4's CHANGELOG line: the pin of a field replaced by a new `count` or `seed` starts
       "afresh where the pin stands, as a load does";
     - the README: "a pinned node's drift starts afresh in the new field, as a load does".
   - Cure at the root: keep the index, `repin(field.pinnedIndex)`. Every reader already bounds
     it: `stepPinnedDrift` returns when the index is past the nodes, and the step pass, the well
     and `buildEdges` compare `i === pinned`. A field shrunk under its pin then draws no pin, as a
     load with those props does, and pins the node again when the count returns.
2. **`pinNode` to the node already pinned stops the pin dead in the middle of its leg.**
   - Commit 45 sends `pinNode` through `repin`, which clears the leg whatever the index.
   - Witness ("pinNodeSame"): mid-leg, `pinNode(` the pinned index `)`.
     - On the head the pin stops on the next frame and stays still through all 16 frames read
       (and then rests 1.2 to 2.0 s before a new leg). Before the call it moved 0.15 to 0.26 px a
       frame in Chromium and 0.33 to 0.50 in WebKit. 4 of 4 red in each engine.
     - On `r3` and on v11.2.2 it loses one frame and runs on along its leg: 0, then 0.41 to 0.51
       px in Chromium and 0.79 to 0.97 in WebKit, then its own pace. 4 of 4 green in each engine
       on each.
     - Unit: 0.59 to 0.62 px a frame, then 12 frames at 0 on the head; 0, 1.23, 0.60 and on, on
       both earlier trees.
   - This is the class of fault T-17's ruling cured for the props (a behaviour acts on a change of
     its value). A site that calls `pinNode` with the node it already pins halts the drift each
     time. Examples: a click on the pinned node, or a watcher that runs on unrelated state. Called
     more often than the rest lasts, the drift never runs.
   - It breaks the owner's law that nothing changes instantly. The CHANGELOG restarts the drift
     for "a new pin", and this is not one.
   - Cure: `if (idx !== field.pinnedIndex) repin(idx)` in `pinNode`. In the `pinned` watch, the
     same test against the new index, since `true` to `0` names the same node.

   With both cures (`cure-sketch.patch`, four lines in `useConstellation.ts`):
   - my unit witnesses, round 3's and Constellation's unit suite read 82 of 82;
   - in Chromium, my 20 cells and the head's 36 read 56 of 56. The pin runs on through
     `pinNode` to itself with no still frame, and the count dip ends on node 5 with its drift
     armed, as a load does.

   The cure has no WebKit reading. Each needs a case in `Constellation.rerender.test.ts` and a
   cell in the browser file, red on the head.

### Notes

1. The behaviour watch's comment says that on a change "a pin's drift keeps its anchor and its
   leg". A change of `pinned` re-pins and drops both, as the watch's own line says, so the
   comment could name that case. It dates from round 1.
2. Consumers: none mounts glass's Constellation, so neither block reaches a site today, and no
   letter changes for them.

### Trees and deletions

`trees/critic-r4` (40 MB, its `node_modules` link removed as a link) and `trees/critic-r4-patches`
(820 KB) were deleted at 16:38:59, each logged in `DELETED.tsv`. `trees/` is empty. The release
worktree was read with `git -C` only. No process of mine remains.

### Verdict

Does not hold, on two small items. Round 3's item is cured in both engines, light and dark, at
1440 and 390. A seed change while frozen and a reseed during a park hold. A count change while
pinned loses the pin, which is a fault 11.3.0 adds and which contradicts three lines. And
`pinNode` to the same node halts the drift, which round 4 adds. Together the two cures are four
lines; the sketch is in `readings/critic-r4/cure-sketch.patch`.

## Round 5, the last (claude-opus-5-5, 2026-12-09, 00:29 to 01:07)

Read: LANDING.md's round 5 section and the table's rows 51 to 54, and the four commits round 5
added (`ec93dde78`, `659ce29c0`, `20a46669c`, `14698ffe7`) line by line; `useConstellation.ts` at
the head (`repin`, the behaviour watch, the replacement in `render()`, `pinNode`) and every reader
of `pinnedIndex`: `stepField`, `stepWell`, `stepPinnedDrift`, the accent index, `buildEdges`,
`createConstellationField` and the demo stage's focal mark.

My tree: `trees/critic-r5`, a git archive of v11.2.2 without `docs/`, its own git root,
`node_modules` a symlink to the main checkout's (kept out of its index), with the 54 commits
(`git format-patch v11.2.2..14698ffe7`) applied in order by `git am --3way`. One stop, as in
rounds 3 and 4: commit 21's `docs/precepts` gitlink, dropped from the index. Tags `base`
(v11.2.2), `r4` (after 50 commits) and `cure5` (after 54); `ls-tree` reads each equal to v11.2.2,
`de601cf13` and `14698ffe7` outside `docs/`. The tree's `src` stayed at `cure5`. The `src` of
`r4` and `base` were git archives in `states/<tag>/src`, and each witness took its `@glass` from
`GLASS_SRC`, so no state was set in place. Readings, runners (`run-unit.sh`, `run-browser.sh`,
`summary.py`, `vitest.critic.config.ts`) and my witnesses (`tests/critic5.test.ts`,
`tests/critic5.browser.test.ts`, `tests/critic5.fixture.ts`, and copies of the head's browser
file and round 4's `critic4.browser.test.ts` that take their `src` from `GLASS_SRC`) are in
`readings/critic-r5/`.

Every run went through `guarded`. WebKit ran under `guarded --exclusive webkit`, queued 00:36:37;
the lock came at once and was held 00:36:38 to 00:50:05. Chromium ran 00:50:25 to 01:03:21. A
first Chromium call, started 00:36:39, was stopped before it took a step, so the WebKit lock was
not held through Chromium's steps. The unit runs (`--light`) ran at 00:50:08 and 01:03:23. A
seat lock (`readings/critic-r5/.seat`, now gone) kept the steps from overlapping.

One run was refused: the library build for the ratchet, at 01:04:02. The guard's disk latch had
been set at 00:54:58 (31 GB free; it clears above 60 GB). I stopped that run and did not retry
it. Free disk read 53 GB at 00:31, 40 at 00:51, 32 at 00:56 and 53 at 01:03; my tree was 49 MB.

### Round 4's two items hold

**1. A count that dips below the pin and comes back.** Light and dark, 1440 and 390, with and
without Reduce Motion:
- The head's 8 count-dip cells (pinned 5, count 10 → 3 → 10) and round 4's 8 `countDip` cells
  read 16 of 16 on the head in Chromium and in Playwright WebKit. The field ends on index 5, 10
  nodes and the drift armed when motion runs, as a load does; the anchor sits within a pixel of
  the load's.
- On `de601cf13` the same 16 read red in each engine: index −1.
- Unit: the head's two dip cases are red on `de601cf13` (index −1) and green on the head.

**2. The node already pinned, named again.**
- Browser: the head's 16 cells read 16 of 16 on the head in each engine. They name the pin again
  by `pinNode` and by `pinned` (`true`, then `0`), mid-leg and under a Reduce Motion hold. On
  `de601cf13` the 16 read red in each engine.
- Round 4's `pinNodeSame`, 4 cells in each engine: on the head no frame stands still, and the
  pin moves 0.13 to 0.32 px a frame in Chromium. On `de601cf13` all 16 frames stand still.
- Unit: the head's four cases (running and paused) are red on `de601cf13` and green on the
  head, and round 4's `critic4.test.ts` is 5 of 5 on the head.
- The head's Constellation unit folder with my cases reads 91 of 91. On `de601cf13`, the 14
  cases that bite are red: the head's 6, round 4's 3, and my 5 below.

The figures agree with LANDING's round 5 section and the table's rows 51 and 52: 24 red and 60 of
60 in each engine, 6 red in the unit file and 17 of 17 on the head.

### The cure's edges

My `critic5.browser.test.ts` ran 32 cells in each engine: four edges, light and dark, 1440 and 390,
each without and with Reduce Motion. In the Reduce Motion cells, the motion setting turns reduce
mid-leg (or mid-rest) and back after the change; the count dip loads the page under it. On the
head it reads 32 of 32 in Chromium and 32 of 32 in Playwright WebKit. The unit file
(`critic5.test.ts`, 11 cases) runs the same edges running and paused, plus a pin named again
during a dip. It reads 11 of 11 on the head.
- **A count dip with the pin at index 0** (pinned `true`, count 10 → 0 → 10; unit also pinned
  `0`, and paused through the dip): the dip holds index 0 over no nodes, with no error. The field
  ends on index 0, 10 nodes, the drift armed as a load's, and an anchor gap of 0. On `de601cf13`
  it ends at −1 (8 red in each engine, 3 in the unit).
- **`pinned` toggled `true`, `false`, `true`, `false`, `true` mid-leg:** node 0 never moves more
  than 0.26 px in a frame, the last pin anchors where node 0 stands (gap 0) and rests, in each
  engine, under a hold or not. `de601cf13` reads the same: both re-pin on a change of index, so
  the cure changes nothing here. v11.2.2 took no live `pinned`.
- **`pinNode` to a new node mid-leg** (`pinNode(7)`): node 7 is held where it stands, anchors
  there (gap 0) and rests, with no step over 0.18 px, under a hold or not, in each engine. This
  is the same as `de601cf13`. On v11.2.2 node 7 is thrown onto the old leg: in Chromium 299.6 to
  314.1 px at 1440 and 152.5 to 168.8 at 390, in WebKit 312.4 to 326.7 and 157.4 to 173.5, and
  262.1 px in the unit. The cure keeps round 4's re-pin step there.
- **`pinNode` to the pinned node at rest:** the rest's end and the anchor are kept, nothing moves
  over 0.27 px a frame, and the next leg starts, under a hold or not, in each engine. On
  `de601cf13` and v11.2.2 the call re-anchored the drift where the pin rested (41.25 px from the
  seeded anchor at 1440, 36.81 at 390) and moved the rest's end about 400 ms later. Under a hold
  it cleared the rest. That is red in my cell, but it is a change, not a fault (note 1).
- **Named again during a dip** (unit; pinned 5, count 3, then `pinNode(5)` or `pinned: 5.2`):
  nothing changes, and when the count comes back the field equals a load's.

No edge adds a fault against `de601cf13` or v11.2.2. Nothing moves at once: the only step over a
pixel on the head is a running leg's.

The lines the cure changed hold:
- the CHANGELOG's two new sentences, and the README's paragraph, `pinNode` row and `pinnedIndex`
  row;
- the three comments;
- the commit messages.

The ratchet's 3,350,697 B was not measured again, because the build was refused (above). It rests
on the build seat's readings:
- `npm pack --dry-run` at `20a46669c` reads 3,350,697 B in 954 files, +26 B in
  `dist/constellation.js` alone;
- `20a46669c` and `14698ffe7` differ only in `.bundle-ratchet`;
- verify:package at `14698ffe7` reads CLEAN with the ratchet equal.

Round 5 adds no public name.

My first unit run had one wrong assertion of my own. The running dip case held that the pin still
rested 160 frames after the count came back, but its first leg had begun; the step was 1.1 px.
I loosened it to "no step over 5 px" and ran it again. Both runs are kept (`unit-first/`).

### Blocking

None.

### Notes (next minor)

1. `pinNode` to the pinned node at rest no longer moves the drift's anchor or restarts its rest.
   v11.2.2 did both. This follows the new sentence ("is not a new pin"), and no consumer calls
   `pinNode`. The CHANGELOG's "On 11.2.2" sentence names only the throw during a leg. One clause
   would tell a site that used `pinNode` with the same index to re-centre the drift.
2. A `count` equal to the pinned index also pins no node. The CHANGELOG's "falls below the
   pinned index" and the README's "a `pinned` past `count` … past `nodes.length`" leave that case
   out, though neither is false. "To or below" and "at or past" would cover it.
3. The comment on `repin` says the node already pinned "is not a new pin: its leg runs on". But
   `repin` re-arms whatever index it is given, and the replacement relies on that. The test is in
   `pinNode` and the watch, so the sentence belongs there.

### Trees and deletions

`trees/critic-r5` (49 MB, its `node_modules` link removed as a link) and
`trees/critic-r5-patches` (864 KB) were deleted at 01:06:25. Each deletion is logged in
`DELETED.tsv`, and `trees/` is empty. I read the release worktree with `git -C` only. No process of
mine remains.

### Verdict

Holds. Round 4's two items are cured in Chromium and Playwright WebKit, light and dark, at 1440
and 390, with and without Reduce Motion: a count dip keeps the pin, and the node already pinned,
named again, runs its leg on. The cure's own edges hold too: the dip at index 0, `pinned` toggled
and back, `pinNode` to a new node mid-leg, and `pinNode` to the same node at rest. None adds a
fault against `de601cf13` or v11.2.2, and the lines the cure changed are true. The ratchet's
figure rests on the build seat's readings, since the guard refused my build. The three notes are
for the next minor.
