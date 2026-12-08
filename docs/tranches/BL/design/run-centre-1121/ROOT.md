# ROOT: the dock run's centring for 11.2.x, build seat

Seat `claude-opus-5-5` (Opus), 2026-12-07, by this Mac's clock: round 1 from the lane's launch at
11:45 to 13:14, round 2 from 14:05 to 17:29, round 3 from 18:26 to 18:54, round 4 from 19:32 to
20:09. Nothing was committed, staged or changed on any branch of the repository or of a release
worktree. Everything written is under `docs/tranches/BL/design/run-centre-1121/`, except one line
per deleted build in `~/.dev-logs/disk-reclaim/DELETED.tsv`.

## Round 4

The critique's third round (`critique.md`, Round 3) blocked on two items: the first is cured in
the row, the second in `SITES.md` and in this file. glass-ui 11.2.1 is published (tag `v11.2.1` on
`fd26daf23`), so the row goes to 11.2.2, stacked on `fd26daf23`. It is cut again (below).

1. **A mouse press held on a seat the run cuts chose nothing.**
   - Root, as the critic read it: the engine focuses a pressed seat at `mousedown`, and
     `onActivate` reached on that `focusin`, so the glide started while the button was down.
     Within 80 to 120 ms the seat had left the pointer, and the `click` went to the run.
   - Cure (`r4-1`, `useDockRun.ts`): `onActivate` returns on a `focusin` whose target the engine
     does not mark `:focus-visible`. A pointer's focus reaches for nothing. The press's own
     `click`, which the same capture listener already hears once the button lifts, does the
     reach, as a tap's click does. A key's focus is visible and reaches as before, with its
     ring. The click's reach and the `aria-current` move that follows it target the same seat,
     and `reach` returns at `glideSeat === seat`, as before. The file's header and
     `onActivate`'s comment say so, with no id.
   - What else the guard changes:
     - A script's `focus()` that the engine does not mark visible (after a mouse press, by both
       engines' rules) no longer brings a cut seat into view. One that follows a key does.
     - `moveTo` reaches before it focuses, so a key move is unchanged.
     - A press announced its seat twice (on the focus and on the click); it now announces it
       once.
   - Browser test (new): `tests/components/custom/dock/run-press.browser.test.ts`, with
     `run-press.fixture.ts`.
     - The page: run.css's source bytes on a bare open run of seven link seats in a 167 px
       port (a 390 px phone's), `aria-current` on the fourth, with the measure's readings.
       `useDockRun` is mounted on it from a Vite build in memory, as
       `trigger-press.browser.test.ts` builds its fixture.
     - The press case, under full motion and under Reduce Motion (the dock row's tokens on
       `:root`): the mouse goes down on the visible part of the first seat the port cuts at
       its far end, waits 120 ms, and goes up. The run must hold still while the button is
       down, the click must land on that seat (the page's handler moves `aria-current` to
       it), and the seat must end within 1 px of the port's centre.
     - The key case: the run is scrolled to rest its first seat in the middle, so the open
       seat (the Tab stop) is out of the port, and Tab is pressed from a button before the
       run. The open seat takes focus and must end within 1 px of the centre.
   - Cells, in `tools/r4/`:
     - `probe4.mjs` is the critic's `critic3.mjs` on the critic's page
       (`tools/critic-r3/page`), built over `base3` (11.2.1), `row-r3` (round 3's row) and
       `r4-1` in this tree (`build.sh`, into `trees/c1/c4page-dist-<ref>`). Its `hold` scene
       runs for 80 and 120 ms in turn, timed from the down to the run's first move, and
       `press` (a `mouse.click`) runs beside it. Each runs in the document and in a shadow
       root.
     - `runs.sh` runs one engine's batch in one guarded call: the cells on the three refs at
       `light-390-fine-full`, `light-390-fine-reduce`, `dark-1440-fine-full` and
       `dark-1440-fine-reduce`; the three browser tests on `r4-1`; and `run-press` with
       `useDockRun.ts` taken back to round 3's row, for its red.
     - `sum4.py` gives the verdicts. A hold cell is GREEN when the pressed seat becomes current
       and the run did not move before the up; on a row with the centring the pressed seat
       must also end within 1 px of the centre, and under Reduce Motion no frame may carry
       more than half the travel.
   - **Red on round 3's row, green on the cure, in both engines.** Each `hold` cell below is four
     cells: held 80 and 120 ms, in the document and in a shadow root. "Moved by the up" is how far
     the run travelled before the button lifted.

     | engine, width, motion | 11.2.1 (`base3`) | round 3's row | the cure (`r4-1`) |
     | --- | --- | --- | --- |
     | Chromium 390, full and Reduce Motion | no cut seat to press (a neighbour shows 1.5 px) | 8 of 8 RED: moved 43 to 80 px by the up, the click on the run, page 1 stays current | 8 of 8 GREEN: moved 0 px by the up, the first move 23 to 36 ms after it, the pressed seat current and ends within 0.36 px |
     | Chromium 1440, full motion | 4 of 4 selected; the run moved 28 to 68 px by the up | 4 of 4 RED: moved 325 to 484 px, click on the run | 4 of 4 GREEN: 0 px by the up, first move 20 to 39 ms after, ends within 0.45 px |
     | Chromium 1440, Reduce Motion | 4 of 4 selected; moved 56 to 89 px | 4 of 4 RED: moved 390 to 630 px | 4 of 4 GREEN: 0 px, first move 28 to 37 ms after, ends within 0.45 px, largest frame 20 % of the travel |
     | WebKit 390, full and Reduce Motion | no cut seat to press | 8 of 8 RED: moved 40 to 81 px | 8 of 8 GREEN: 0 px, first move 27 to 39 ms after, ends within 0.36 px |
     | WebKit 1440, full motion | 4 of 4 selected; moved 46 to 70 px | 4 of 4 RED: moved 360 to 506 px | 4 of 4 GREEN: 0 px, first move 16 to 35 ms after, ends at 0 px |
     | WebKit 1440, Reduce Motion | 4 of 4 selected; moved 91 px in one frame | 4 of 4 RED: moved 433 to 638 px | 4 of 4 GREEN: 0 px, first move 34 to 46 ms after, ends at 0 px, largest frame 18 % |

     - On 11.2.1 the press also reaches on its focus, so the run moves before the up there too;
       the seat it cut was the run's last, whose rest was a short way off, so it stayed under
       the pointer. The cure moves nothing until the up.
     - The `press` cells (a `mouse.click`, down and up in one task): the pressed seat current and
       centred within 0.45 px on round 3's row and on the cure, 8 of 8 each in each engine; on
       11.2.1 current and at the run's end (no centring), 4 of 4 at 1440, none cut at 390.
     - Under Reduce Motion the cure's glide runs 111 to 134 ms in Chromium and 146 to 160 ms in
       WebKit, from the frame before the first move to the last; the largest frame is 20 % of the
       travel or less.
     - No page error in any cell. Readings: `readings/r4/{chromium,webkit}-probe4.json`, verdicts
       in `*-probe4-summary.txt`, batch logs `runs-{chromium,webkit}.log`.
2. **The Home Assistant note was wrong about `reachOf()` and about the arrows.**
   - The house's `tests/frontend/unit/tiles/climate_r11_look.test.ts` imports `reachOf` (line
     12), and its block "the dock's run on a phone (O23)" (lines 95 to 110) holds three cases.
     Read again at `apx/ui-r17`'s head, `573d3bef9` (19:16, a render witness and a release
     build over `5fffc69bb`, with no change under `frontend/src` or `tests`). No other file
     imports it; the witness app `tests/frontend/e2e/witness/r11/u7/dock_app.ts` has a
     `reach()` of its own.
   - SITES's step 2 now deletes that block, its import and the header's words about the dock's
     run with the function, and says why. What a missing import does there was read on the
     house's own vitest (5.0.5, its installed binary run on two scratch files in this seat's
     scratchpad, nothing written in the house): a case that calls the missing function fails on
     "is not a function", and a case in the same file that does not call it passes. So the three
     `reachOf` cases fail and fail the file; the climate cases do not, where the critique says
     every case fails. The house's `typecheck` covers `frontend/src` and not `tests`, so it
     would not catch the import. The note's description of the house drops "No test reads
     `reachOf()`".
   - The keys line: the house's arrows are glass's own roving, and `holdStop` in
     `dock_keys.ts` only moves the Tab stop after glass's move. So each arrow onto a page seat
     is a key move, and where the run scrolls it brings that seat to the middle, in view or
     not; an arrow onto a face or the gear moves nothing in the run.
   - Round 3's line below ("`reachOf()` has no test to delete") is corrected in place.

The critique's notes, taken:
- **The reduced clock.** The run eases on `--spring-dock-exit-duration`, held to at most
  150 ms: `clamp(0.12s, settle × 0.293, 0.25s)`, about 126 ms in glass's sheet, and 120 ms in
  Home Assistant, whose motion bridge sets `--spring-dock-settle: 0s` under Reduce Motion
  (`frontend/src/styles/motion/tokens.css`, line 71). The row's message, LANDING (the
  CHANGELOG lines, the `useDockRun.ts` bullet, the 11.3.0 item), SITES's list and the atlas and
  Home Assistant notes now say "about 125 ms, at most 150 ms" or the house's 120 ms.
- **The invitation** was read again at `refine` `b493901` (18:59). `d933f15` (18:54) moved day
  and night and the song into glass's `#capsule` and took the second separator out; Home and its
  separator are still the run's first two children. The dock is still `run="plain"` with its
  reel, `centre()` at line 204 and `draw()` at 212, so the note's main line holds; its
  description and step 4 now match. Its all-JS cap is 212.4 KB gzipped with 212.29 KB used, so
  the note says that the bump needs the cap raised by about 1.8 KB, or a cut that size.
- **LANDING's CHANGELOG** now lays the lines out under a new `## 11.2.2 — 2026-12-07` section
  above 11.2.1's, in 11.2.1's own layout.
- **Stacking with 11.3.0.** LANDING says that the boot-graph and ratchet rebinds are taken by
  whichever of this row and the 11.3.0 API lane lands second, measured again then, and that the
  API lane's dock README hunk applies with an offset.
- **WebKit's 1 px flicker at a morph's end** is booked for 11.3.0 (LANDING). The one-line
  candidate, the hold's threshold from `>= 0.5` to `>= 1`, was read in WebKit (below): the dip
  comes back on the variant as on the cure, so the threshold is not its cure, and the row keeps
  `>= 0.5`.
- **The finger that moved the run while `aria-current` moved** keeps its rest, as ruled in
  round 2.

### The base and the tree, round 4

- **Base:** `release/11.2.1` in `/Users/mkbabb/Programming/.glass-release-1121` read `fd26daf23`
  (`v11.2.1`) at 19:33, local and on the remote; no `release/11.2.2` or `v11.2.2` exists on the
  remote, and npm's `latest` read 11.2.1 at 19:45.
- **Branch `r4`** in `trees/c1`, from `r3-2`: `r4-1` (`93d8ef8`), the `onActivate` guard, the
  header's line and the new browser test and fixture; `r4-2` (`3607975`), the test's wait for the
  glide to settle, 1.3 s where it was 1 s, as the critic's cells wait; `r4-3` (`f18333c`), the
  header's paragraph rewrapped to the file's width. `r4-2` and `r4-3` change no code (`r4-3`'s
  `src` differs from `r4-1`'s in comment lines alone), so the page built over `r4-1` and the
  units read on it stand for `r4-3`.
- **The row:** `row-r4` (`c01e94e`) on branch `rows4` from `base3`, one commit holding `r4-3`'s
  `src` and `tests`, message `tools/r4/msg-01.txt`, cut by `tools/r4/cut4.sh` into
  `rows/01-run-centre.patch` (sha256
  `92ed1bcf9e7fa1b3b34cc989ee3d7bdaa85bed7e1bd0afb67a5d5d3319d35aba`); `cure.patch` is
  `git diff base3 r4-3 -- src tests` (sha256
  `1e56b51017c6ff0a8e159d775b8749b56419779f1739af0014bd19588e291bf1`). 17 files, 1,363 lines
  added and 168 removed. `base3`'s `src` and `tests` trees are `fd26daf23`'s (`0ccc47fb0` and
  `30c0f92ee` in both repositories), and both patches apply on `base3` on a scratch index in
  the lane tree, each giving tree `4f7eab5b6`, `row-r4`'s. This round wrote nothing in the
  release worktree's repository.

### Readings, round 4

- **Units** (`readings/r4/unit-r4-1.log`, guarded light vitest, `--maxWorkers=2`): the dock
  suite and the dock style tests, 47 files, 462 passed, 1 expected fail, 1 skipped, so no unit
  test leans on a pointer's focus reaching.
- **Types:** `vue-tsc --noEmit -p tsconfig.src.json` clean on `r4-1`
  (`readings/r4/typecheck-r4-1.log`). `-p tsconfig.test.json`, which takes the new test and
  fixture, reports two errors, both in `FourierField.smoke.test.ts`: the package's own
  `@mkbabb/glass-ui/fourier-math` export resolves to a `dist/` this tree has not built. None is
  in the row's files.
- **The disk flag.** At 19:34 the guard refused this round's first browser run: free space had
  fallen to 31 GB and `~/.claude/guard/DISK-LOW` was set (it clears above 60 GB). The run was not
  retried. The units, the types, the row's cut and the records went on under light runs, and one
  wait for the flag (at most 25 minutes, no run attempted inside it) ended at 19:54:37, when the
  flag cleared at 73 GB free. The batches then ran once each.
- **Browser tests** (`readings/r4/browser-*.log`), each in Chromium 149.0.7827.55 and Playwright
  WebKit 26.5 (WebKit under `guarded --exclusive webkit`, 19:54:58 to 19:58:57; Chromium 19:59:15
  to 20:02:48):
  - `run-press.browser.test.ts` on the cure: 4 of 4 in each engine. With `useDockRun.ts` taken
    back to round 3's row: 2 of 4 fail in each engine, both press cases ("the run holds still
    while the button is down: expected 56 (WebKit) and 62 (Chromium) to be less than or equal to
    0.5", and 75 and 76 under Reduce Motion); the two key cases pass, as a key's focus reached
    there too.
  - `run-centre.browser.test.ts` 23 of 23 and `exit-clock.browser.test.ts` 4 of 4 on the cure,
    in each engine.
- **The morph's end in WebKit** (`tools/r4/open4.mjs`, `readings/r4/webkit-open4.json`, dips by
  `tools/r4/dips.py` in `webkit-open4-dips.txt`, 20:04 to 20:05): the dock mounted folded with
  page 1, the middle page, page 5 or the last current, opened, each twice, at
  `dark-390-coarse-full`, `light-390-fine-full` and `dark-1440-fine-full`, on the cure and on
  `r4f-1` (the cure with the hold's threshold `>= 1`). The 1 px dip comes back in one cell only,
  `dark-390-coarse-full` `open-5`, where the seat's centre sits half a pixel off: on the cure in
  2 of 2 runs (166, 165, 165, 166 from frame 16; from frame 18), and on the variant in 2 of 2
  (one frame from frame 19; two from frame 16). The hold's threshold is not its cure, so it goes
  to 11.3.0 with this reading (LANDING). Every other cell rests without a dip, the seat within
  0.5 px.
- **Bytes** (`tools/r4/bytes4.sh r4-3`, round 3's script writing to `readings/r4/bytes/`, run
  once the disk flag cleared, 20:06 to 20:07; the builds deleted after):

  | reading | 11.2.1 (`base2`, round 2) | round 3's row (`r3-2`) | round 4's row (`r4-3`) |
  | --- | --- | --- | --- |
  | `dist/dock.js` minified | 75,537 B | 80,785 B | 80,822 B (+5,285 over 11.2.1) |
  | the same, gzipped | 25,296 B | 27,143 B | 27,150 B (+1,854) |
  | the dock's CSS, gzipped | 9,255 B | 9,422 B | 9,422 B (+167) |
  | `npm pack` unpacked | 3,274,331 B | 3,283,862 B | 3,283,910 B (+9,579) |
  | the demo's eager graph | 507,706 B (part three's reading) | 513,264 B | 513,301 B |

  - Round 4 adds 37 B minified and 7 B gzipped to the dock's script, the `onActivate` guard.
    The same 37 B read in the module alone (`tools/r4/module-bytes.mjs`, rolldown's oxc in
    memory, `readings/r4/module-bytes.tsv`), taken while the flag refused the build.
  - On the row the package check refuses the ratchet (3,283,910 over 3,274,331) and the boot
    graph fails its 496 KiB ceiling (513,301 B over 507,904), as on round 3's row: both are the
    landing's rebinds (LANDING). 502 KiB (514,048 B) holds the graph with 747 B to spare.
  - The public-surface spec holds, 100 of 100: no export, type or entry changes.

### What remains on disk, round 4

Read at 20:09. `rm -rf` on a lane tree is refused here (tried once this round on `trees/k2`, at
the orchestrator's ask; the permission check refused it), so the trees stay for the orchestrator's
sweep:
- **`trees/c1`** (31 MB, of it `.git` about 13 MB): the lane tree, on branch `r4` at `r4-3`, with
  tags `r4-1` to `r4-3`, `row-r4` and `r4f-1` beside the earlier ones, and branches `rows4` and
  `r4f` added. Its `node_modules` is a symlink to the main checkout's: unlink it before deleting
  the tree. No build output is left in it.
- **`trees/k2`** (29 MB): the round-3 critic's tree (an archive of `fd26daf23` without `docs/`,
  its own `.git`, no `node_modules` link and no build output). Its critique says it can go whole.
- **`tools/r4/`**: `build.sh`, `probe4.mjs`, `sum4.py`, `runs.sh`, `open4.mjs`, `dips.py`,
  `cut4.sh`, `bytes4.sh`, `module-bytes.mjs` and `msg-01.txt`.
- **`readings/r4/`** (about 0.3 MB): every log, cell, summary and byte reading cited above.
- **Deleted this round**, each a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`, each removed
  with `git -C trees/c1 clean -fdxq` scoped to its path: the round-4 page built over `base3`,
  `row-r3`, `r4-1` and `r4f-1`, its copied sources, and the library and demo builds of `r4-3`,
  about 11 MB in all.
- No probe, server or browser of this seat is left running.

## Round 3

The critique's second round (`critique.md`, Round 2) held the row and blocked on two items. Both are
cured: the first in the row, the second in `SITES.md`. The row is one commit over `v11.2.1`
(`fd26daf23`), cut again (below).

1. **Under Reduce Motion, a dock mounted in a shadow root moved its run in one frame.**
   - Root: `glideTowards` read its reduced clock with `readExitClock("dock", true)`, whose probe
     goes in `document.body`. A host that adopts glass's sheet only in shadow roots, each bare
     `:root` also naming `:host` (Home Assistant's `core/sheet.ts`), states
     `--spring-dock-exit-duration` and `--exit-curve` on the shadow host and nowhere in its
     document, and neither token is registered, so the body read 0 s, the clock was null, and
     the row took its `write(1); land()` branch with no word.
   - Cure (`r3-1`): `readExitClock` takes an optional node to read within, after `stretch`. A
     node in a shadow root puts the probe in that root, where a direct child inherits from the
     host and the root's adopted sheet applies; any other node, or none, reads in the
     document's body as before, so every other caller and every dock in a document reads what
     it read. The glide passes the run. The probe goes at the top of the run's tree, the root
     the run's stylesheet is adopted in, rather than inside the dock: a dock in a document then
     reads exactly as it did, and the probe stays out of the subtrees glass's own observers
     watch (the run's MutationObserver takes a child-list record there as a change of seats,
     and the measure observes its panes). What it does not read is a token a host states on an
     element below the root; that case reads no clock and warns (below).
   - Where no sheet in the run's tree resolves the clock (a host that states the tokens on some
     element below its root, or none), the move still lands in one frame, so the seat a key
     move focuses is in view, and the dock warns once per dock in the console:
     "[GlassDock] Reduce Motion: `--spring-dock-exit-duration` and `--exit-curve` do not
     resolve where the dock is mounted, so its run moves in one frame. Load glass-ui's
     stylesheet in the dock's document or shadow root." A throw was weighed and refused:
     `moveTo` reaches before it focuses, so a throw there would leave focus where it was, and a
     throw in the run's observers reaches every consumer's error monitor on each move. The
     warning follows `useScrollChrome`'s for a write that cannot paint. The spring mount, the
     sheet's fade and the element morph read the same clock in the body and are not changed
     (`LANDING.md`, for 11.3.0).
   - Cells: `tools/r3/shadow.mjs` on `tools/r3/page` (the critic's round-2 page, with a
     `noclock=1` switch that sets `--spring-dock-exit-duration` to `initial` where the sheet
     states it). Each scene runs with the witness in the document (`shadow=0`) and in a shadow
     root with the sheet adopted there (`shadow=1`, Home Assistant's split): `move`, the page
     moves `aria-current` from the first page to the middle one; `key`, one ArrowRight from the
     third page, current and focused; `noclock`, an `aria-current` move with the clock
     unresolved, then a second. Verdicts by `tools/r3/sum3.py`: a move or key cell under
     Reduce Motion is GREEN when no frame carries more than half the travel and the seat ends
     within 1 px of the port's centre; a `noclock` cell is GREEN when the console carries one
     warning from the dock. Red is `r3-0`, the round-2 row on the new base; green is `r3-1`.
2. **SITES's value.js lines promised a centring the row cannot give there.**
   - Root: value.js's shell dock puts one `DockLayerGroup` in its run and every seat in the
     group's layers. The measure reads a layer group as one child with no rest of its own
     (`publishYield`, `rest = 0`), so a run whose only child is a group never reads as scrolling
     with a seat: none of `--_dock-run-seat`, `-lead`, `-trail` or `-beside` is written, the run
     takes no room at its ends and no open-seat limit, and Home, the group's first seat, rests no
     further in than offset 0, as on 11.2.1.
   - Cure (`SITES.md`): the table's value.js row and the other sites' value.js line say that Home
     stays at the run's start, that no other seat of that run is ever current (the view select,
     the tools toggle, the menu and the profile mark none, read at `b447e4304`), and that where
     the run scrolls a swipe or a wheel now stops with the nearest seat in the middle as far as
     the run's range lets it (the group's face seats take `scroll-snap-align: center`). The
     list at the top of SITES gains the rule for any site: a run whose seats sit in one layer
     group takes no room at its ends and no limit on its open seat. The dock README (`r3-2`)
     and the CHANGELOG line say the same.

The critique's notes, taken:
- **Atlas's phone bar** marks no current seat, and atlas's own browser test
  (`Dock.phone.browser.spec.ts` on `u/o45-atlas`) holds its run unscrolled at every width from
  320 to 390 (the theme toggle moves into the Sections list under 372 px). SITES's table and
  the atlas note now say the bar does not change; the table's "a view's route" is struck.
- **The invitation's note** names the head it was read at: `refine` `cbb99da` (18:41, the bump to
  glass-ui 11.2.1), where `src/parts/SiteDock.vue` last changed in `dd60727` (17:29). Its step 1
  bumps from 11.2.1. The dock is still `run="plain"` with its reel, `centre()` (line 204) and
  `draw()` (line 212), so the note holds.
- **Home Assistant's note** is rewritten against the house's round 17 (`apx/ui-r17` `5fffc69bb`,
  18:26), which pins glass-ui 11.2.1 and moved the faces and the gear into `#capsule`: the bump is
  from 11.2.1; the house's own measure says its run scrolls only from 600 px with more than three
  residents; its seats are one pitch under 1104 px (`--dock-open-pitches: 1`) and as long as their
  words from there, so the open-seat limit never reaches them. ~~`reachOf()` has no test to
  delete~~: corrected in round 4. `tests/frontend/unit/tiles/climate_r11_look.test.ts` imports it
  (line 12) and reads it in three cases (lines 95 to 110), and the note's step 2 now deletes that
  block and the import with the function.
  The note says the run's Reduce Motion clock is read in the dock's shadow root, which the house's
  `:root,:host` pairing already serves.
- **A finger that moved the run while `aria-current` moved** keeps its rest and the centring is
  dropped (round 2's ruling, unchanged); the owner may rule the other way.
- **Word tabs under the bound** were not read further; LANDING's phone item carries them.
- **Bytes** are measured again below.

### The base and the tree, round 3

- **Base:** `release/11.2.1` in `/Users/mkbabb/Programming/.glass-release-1121` read `fd26daf23`
  (`v11.2.1`) at 18:26 and at 18:53, local and on the remote; npm's `latest` read 11.2.1. No
  `release/11.2.2` exists. In the lane tree `trees/c1`, branch `base3` (`199949c`) is `base2`
  plus the one spec `fd26daf23` adds over `72e05af35` (`git diff 72e05af35 fd26daf23 -- .
  ':(exclude)docs'`, applied with `git apply --index`; the file's hash matches the release's).
- **Branch `r3`** from `base3`: `r3-0` (`f0165c2`), round 2's row (`row-r2`) cherry-picked, its
  `src` and `tests` equal to `row-r2`'s; `r3-1` (`dae923a`), the clock read in the run's tree,
  the warning, and `exit-clock.browser.test.ts`; `r3-2` (`19affbe`), the README's layer-group
  sentence.
- **The row:** `row-r3` (`4070d26`) on branch `rows3` from `base3`, one commit holding `r3-2`'s
  `src` and `tests`, message `tools/r3/msg-01.txt`, cut by `tools/r3/cut3.sh` into
  `rows/01-run-centre.patch` (sha256
  `899eb1a61946e815d97e31f8ccdb602a9651a32226d61c80d4a68d5978a46afa`); `cure.patch` is
  `git diff base3 r3-2 -- src tests` (sha256
  `de4e216b191da04cebb24177e76d040dc278ef2862c338b075b97b36915b87d2`). 15 files, 1,159 lines
  added and 165 removed. Both apply on `fd26daf23` on a scratch index read from it in the
  release worktree's repository (`git apply --cached --check`, then applied and written,
  nothing checked out); each gives tree `cea62a124`. The write left unreachable objects in the
  repository's object store and touched no ref.
- **Lane tools, round 3** (`tools/r3/`): `page/` (the critic's round-2 page with the `noclock`
  switch), `build.sh` (the page over a ref, into `trees/c1/c3page-dist-<ref>`), `shadow.mjs`
  (the cells), `sum3.py` (their verdicts), `runs.sh` (one engine's batch inside one guarded
  call: the cells, both browser tests on the cure, the exit-clock test on the row's
  `exitClock.ts`), `bytes3.sh` (round 2's `bytes2.sh` writing to `readings/r3/bytes`),
  `cut3.sh` and `msg-01.txt`.

### Readings, round 3

**Chromium** (Playwright's headless shell 149.0.7827.55; `readings/r3/chromium-shadow.json`,
verdicts in `chromium-shadow-summary.txt`; contexts `light-390-fine-reduce`,
`light-390-coarse-reduce`, `dark-1440-fine-reduce` and `dark-390-fine-full`):

| cell, Reduce Motion | `r3-0`, the row | `r3-1`, the cure |
| --- | --- | --- |
| `move`, shadow root, 390 fine | 111 of 111 px in one frame | 16 frames, largest 9 px (8 %), ends 0.09 px off |
| `move`, shadow root, 390 coarse | 115 of 115 px in one frame | 17 frames, largest 9 px, ends 0.47 px off |
| `move`, shadow root, 1440 | 508 of 508 px in one frame | 16 frames, largest 39 px (8 %), ends 0.45 px off |
| `key`, shadow root, 390 fine | 85 of 85 px in one frame | 15 frames, largest 7 px, ends 0.37 px off |
| `key`, shadow root, 390 coarse | 77 of 77 px in one frame | 16 frames, largest 7 px, ends 0.09 px off |
| `key`, shadow root, 1440 | 121 of 121 px in one frame | 16 frames, largest 10 px, ends 0.27 px off |
| `noclock`, document and shadow root, three contexts | one frame, no word | one frame, one warning, none on the second move |

- The same cells in the document (`shadow=0`) read the same on the row and the cure: 15 to 17
  frames, the largest 6 to 48 px (8 to 9 % of the travel), the seat within 0.36 px. The cure
  changes nothing for a dock in a document.
- Full motion (`dark-390-fine-full`): every cell glides on both trees in both mounts, 26 to 28
  frames, the largest 6 to 10 px; no warning, since a full-motion glide reads no clock.
- No page error in any cell.

**WebKit** (Playwright WebKit 26.5, one `guarded --exclusive webkit` run once the lock came,
18:50:57 to 18:53:03, after a wait behind other sessions' WebKit runs; `webkit-shadow.json`,
`webkit-shadow-summary.txt`; contexts `light-390-fine-reduce`, `dark-1440-fine-reduce` and
`dark-390-fine-full`, as Playwright's WebKit takes no coarse phone):

| cell, Reduce Motion | `r3-0`, the row | `r3-1`, the cure |
| --- | --- | --- |
| `move`, shadow root, 390 | 114 of 114 px in one frame | 10 frames, largest 18 px (16 %), ends 0.08 px off |
| `move`, shadow root, 1440 | 525 of 525 px in one frame | 11 frames, largest 87 px (17 %), ends 0.13 px off |
| `key`, shadow root, 390 | 84 of 84 px in one frame | 9 frames, largest 14 px (17 %), ends 0.28 px off |
| `key`, shadow root, 1440 | 122 of 122 px in one frame | 10 frames, largest 21 px (17 %), ends 0.1 px off |
| `noclock`, document and shadow root, both widths | one frame, no word | one frame, one warning, none on the second move |

- In the document the row and the cure read alike: 8 to 10 frames, the largest 14 to 83 px (15 to
  21 % of the travel; WebKit's headless frames are longer), the seat within 0.28 px.
- Full motion glides on both trees in both mounts, 15 to 18 frames; no warning.
- The browser tests in the same run: `run-centre` 23 of 23 on the cure; `exit-clock` 4 of 4 on
  the cure, and 1 of 4 failing on the row's `exitClock.ts`, the shadow-root case, as in Chromium.
- No page error in any cell.

**The repo's tests** on `r3-1` and `r3-2`:
- **Units** (`readings/r3/unit-r3-1.log`, guarded light vitest, `--maxWorkers=2`): 68 files, 638
  passed, 2 expected fails, 5 skipped. Round 2's set (the dock suite, the dock style tests,
  `ToggleGroup`, `native-title`, `coarse-target`, the README readers and the gates) and the seven
  that read or mock `readExitClock` (`exit-clock`, `useSpringMount`, `dialog-spring`, the three
  sheet tests, `useElementMorph`). No `[GlassDock]` warning in the log. On `r3-2` the README's
  readers and the dock suite again (`unit-readme-r3-2.log`): 47 files, 459 passed, 1 expected
  fail, 5 skipped.
- **Browser tests** (`readings/r3/browser-*.log`), in Chromium and in WebKit:
  `run-centre.browser.test.ts` 23 of 23 on the cure; `exit-clock.browser.test.ts` 4 of 4 on the
  cure, and with `exitClock.ts` taken back to the row's, 1 of 4 fails, the shadow-root case
  ("expected null to deeply equal { ms: 200, half: 0.5 }"); the other three hold on both, as
  they read the body.
- **Types:** `vue-tsc --noEmit -p tsconfig.src.json` clean on `r3-1` (`typecheck-r3.log`).
- **Round 2's cells stand for round 3.** `r3-0`'s `src` equals `r2-8`'s, and `r3-1` changes only
  which node the reduced clock's probe sits in for a run in a shadow root, and adds the warning:
  a dock in a document reads the same clock from the same node (the `shadow=0` cells above), and
  a full-motion glide reads no clock. `r3-2` changes only the README.

## Round 2

The critique (`critique.md`, round 1) held the centring itself and blocked on six items. Each is
cured at its root in the row, with cells red on 11.2.1 (or on the row before the cure, where the
row had added the fault) and green on the cure, in Chromium and Playwright WebKit. The cells are
`tools/r2/probe2.mjs` on the lane's witness page; the verdicts are `tools/r2/sum2.py`'s. A
seventh fault, which the row itself had added, was found on the way and is cured the same way
(item 7).

1. **The cut caps at a current end seat.**
   - Root: the caps' ranges started at the terminal, and an end seat longer than the run's
     shortest seat (the open, current one) rests `(its length − shortest) / 2` in from it, past
     the pitch the cap's arm runs over.
   - Cure: the measure writes how far each end seat rests from its terminal (`--_dock-run-lead`,
     `--_dock-run-trail`, to the whole pixel above), and the three `animation-range` lists (the
     plate's caps on each axis, the run's clip) start there. A seat longer than the port has no
     centred rest, so its range starts at the terminal, as on the base.
   - Cells: `caps`, `vcaps`, `rcaps` (horizontal, vertical, right to left) with the first, a
     middle and the last page current. On `r2-7` 54 of 54 GREEN in each engine, and the
     coarse contexts' 27 in Chromium; on `base2` all MISS (2 to 600 px off); on round 1's row
     (`r2-0`) the cap at a current end seat reads cut, 12 MISS in Chromium and 8 in WebKit.
2. **The phone's peek and the swipe's rest under 380 px.**
   - Root: the open seat is three pitches, 148 px, whatever the port; a 167 px port shows 1.5 px
     of each neighbour, and a 137 px one is shorter than the seat, which the engine then treats
     as an oversized snap area.
   - Cure: THE OPEN SEAT GIVES WAY (run.css). The open seat is at most the port less a pitch,
     never under `--dock-seat`, from two private readings the measure already had in hand
     (`--_dock-run-port`, `--_dock-run-beside`). The bound is written in both states and never
     meets a fitting run (its open seat and the seats beside it are no longer than the port),
     so the fit flag cannot turn on it; with less than a pitch of seats beside the open seat it
     releases, as holding it there would let the run fit and fitting would hand the length back.
     `max-*-size` holds the seat at once; the extent eases on the exchange's clock toward the
     same bound, so the seat that leaves the open state shrinks from the length it showed.
   - Cells: `narrow` at 360, 375 and 390 (and 1440, where the bound is far above the seat).
     On `r2-7` 18 of 18 GREEN in each engine: each neighbour shows 15.5 to 18.5 px, every
     swipe or wheel rests within 0.45 px. On `base2` 18 MISS in each; on `r2-0` 6 MISS in
     Chromium (1.3 to 2 px of neighbour at 390, none at 360) and 3 in WebKit (none at 360).
3. **A port that changes while the run is open.**
   - Root: the composable's one ResizeObserver disconnected after its first delivery, and
     nothing re-centred when the port, the room or the fit flag changed; the engine's re-snap
     starts from offset 0 after a fit, and in WebKit it can pick another seat.
   - Cure: THE HOLD (`useDockRun.ts`). The ResizeObserver stays, on the run and on its current
     seat, and a MutationObserver reads the measure's writes on the root (its readings and
     `data-run-fits`). On a change, inside the observer's delivery and before the paint, the
     current seat is put back in the middle, unless a glide, a finger or a settle owns the run,
     or the reader moved the run away from its current seat (a swipe, a wheel, a key or a press
     to another seat). The next open or `aria-current` move centres again and clears that.
   - Cells: `fitresize` (390, 1300, 390, 1300 with the middle page current), `resize2` (two
     round trips at 1440, and 430, 360, 375, 390 on a phone), `vfit` (a vertical run that starts
     and stops fitting as the window's height changes), `grow` (a run that fits gains nine seats
     while open). On `r2-7` all 22 GREEN in each engine (2 n/a: `grow` at 1440 still fits),
     every step within 0.47 px; on `base2` all MISS; on `r2-0` 4 MISS in Chromium (179 px off
     after a fit) and 6 in WebKit (172 px at the phones, up to 642 px at 1440).
4. **A scrolling run with no current seat.**
   - Root: the room arrived after the engine's first snap, and WebKit kept whichever seat it
     had snapped to.
   - Cure: the open writes a defined first rest before the run paints: the first seat
     centred, as the current seat's centring does. A first seat longer than the port (one box
     of a toolbar's controls, gaggle's report dock and fourier's editor dock have this shape)
     has no centred rest, so that run opens at its start, as on the base. That case was found
     in this round: `r2-3` opened such a run at its middle (48 of 97 px) with both caps round
     (`readings/r2/*-wrap-r2-3.json`).
   - Cells: `nocur3` (three loads, and an open from folded), `wrap` (the toolbar's shape, mounted
     open and opened from folded, its leading cap at the start and 30 px along). On `r2-7`
     `nocur3` 24 of 24 and `wrap` 8 of 8 GREEN in each engine. On `r2-0` WebKit misses 11 of 16
     `nocur3` cells, its rest changing from load to load (29 to 534 px); Chromium holds there.
     On `base2` every `nocur3` cell misses in both (offset 0); on `r2-3` every `wrap` cell
     misses in both (opened at its middle).
5. **"ResizeObserver loop completed with undelivered notifications" on a scroll-to-fit resize.**
   - Root: the room was a length on the run's end boxes, so it sized a `fit-content` dock. The
     frame the run stopped scrolling, the measure removed it inside its own observer's
     delivery and the dock shrank in the same frame, an observed size change the delivery could
     not take.
   - Cure: on a horizontal run the room is a share of the run's own box,
     `calc(50% + reserve − seat/2)`, with the reserve as its minimum. A percentage that
     resolves against a box sized by its content is taken as `auto` for that box's intrinsic
     size, so the room adds nothing to the dock's size beyond the reserve it already had, and
     it resolves in the same layout as the port. On a vertical run the room is the block
     padding (a percentage there would read the inline size), and a vertical run that stops
     scrolling inside the measure's delivery owes its reading to the next frame.
   - Cells: `window.__errors` in every scene, and `fitresize`, `resize2` and `vfit` step by
     step. On `r2-7` none in any scene in either engine, and none on `base2`; on `r2-0` the
     error in 5 cells in Chromium and 6 in WebKit.
6. **The invitation's note.** Rewritten against `refine` `195eda5` (`SITES.md`): the site's dock
   is `run="plain"` with its own reel, so nothing changes for it; the note says what handing the
   reel to glass would take. The browser test now holds a plain run: no room and its open seat
   whole, whatever the measure wrote.

7. **The selected plate off its seat** (found in this round, after the critique; on neither
   11.2.1 nor the critic's cells).
   - Root: the run's selected plate (`.dock-run-mark`, `useDockRunMark.ts`) is placed from the
     seat's layout offsets and re-read when a seat or the run resizes. The room at the run's
     ends moves every seat along the run and resizes none, so the plate stayed where its seat
     was before the room changed. In Chromium, on round 1's row the room arrived after the
     plate's first read in every scrolling run; on `r2-1` to `r2-6` the share of the run stood
     in a run's first layout, before the measure flagged it as fitting, so every run that fits
     painted its plate up to half the run away (`r2-6`: 156 px at 1440, 52 at 390). Under
     Reduce Motion the plate is not drawn, so only full motion showed it. Batch b's `fit`
     cells read it as a pixel difference against the base (`chromium-probe-fit-*.png`, the
     `r2-4` and `r2-6` images beside the base's and `r2-7`'s).
   - Cure (`r2-7`): the plate re-reads its seat when the measure's reading on the root
     changes (`dockRunReadingOf` in the dock's `constants.ts`, shared with the hold), and the
     horizontal room waits for the measure: until it has read the run as scrolling the seat
     taken is the whole run, so the room is the reserve alone, as on the base, in a first
     layout, a dock rendered on the server and a host with no ResizeObserver. The browser test
     gains the case (a run not yet read takes no room).
   - Cells: `tools/r2/mark.mjs`, the plate's centre against its seat's in a run that fits, a
     scrolling run with the first, a middle and the last page current, one opened from folded,
     an `aria-current` move, right to left, vertical and a resize round trip, three
     full-motion contexts. On `r2-7` 27 of 27 within 0.5 px in each engine, as on `base2`. In
     Chromium `r2-0` misses 15 (70 to 563 px) and `r2-6` 7 (19 to 156 px); WebKit holds the
     plate on every tree, so this item's red is Chromium's alone.

The notes that did not block:
- `reducedMotion()` is gone; the run reads the shared `readReducedMotion()`.
- The stale comment at `GlassDock.scroll-overflow.test.ts:82` names `scroll-snap-align: center`.
- **Reduce Motion with no resolvable clock** still writes the move in one frame. The spring
  mount (`useSpringMount.ts`) and the sheet's fade (`sheet/detents/use.ts`) read the same clock
  and fall back the same way without an error, so a throw here alone would make the dock the one
  surface that fails on a missing token. Routed to 11.3.0 as one ruling for the three
  (`LANDING.md`).
- `isPort` no longer counts `overflow: clip` as a port, so a plain run (the invitation today)
  runs no glide.
- A scrolling run with no current seat opens with half its strip empty. `SITES.md` tells the
  toolbar sites, and says which of their docks hold one box (they open at the start).
- **What the tests hold.** The lattice pins the stylesheet's and the measure's new rules; the
  browser test now also reads the peek at 167 and 137 px and a plain run. The glide, the hold,
  the deferral, the settle and the first rest are still read only by the lane's probe; a
  component-level browser witness is in LANDING's list for 11.3.0.
- The exchange cell follows one seat across the change (the critic's `exchange` scene, kept).

## The base and the tree, round 2

- **Base:** `release/11.2.1` in `/Users/mkbabb/Programming/.glass-release-1121` at `72e05af35`
  (13:08), read with `git -C` and archived without `docs/` as `base2` (`48ef46b`). Round 1's
  `base` was `fbd940fd7`; the three commits between change only `CHANGELOG.md`. The head read
  `72e05af35` at 15:00. At 17:25 it read `fd26daf23` (16:38, "test(reduce): a Slider holds
  still under reduced motion while its ring's ink fades", one visual spec,
  `tests-visual/release-11-1-1-reduce.spec.ts`), tagged `v11.2.1` on the remote (tagger time
  17:20); the release workflow for `v11.2.1` (run 47932987382) had finished green, and npm's
  `latest` still read 11.2.0 at 17:25. The row goes to 11.2.2 (`LANDING.md`).
- **Tree:** `trees/c1`, its own git root, `node_modules` a symlink to the main checkout's. Branch
  `r2` (round 1's commits rebased on `base2`, then round 2's); tags:
  - `r2-0` (`9e82f1a`): round 1's row on `base2`;
  - `r2-1` (`2767f6b`): the room as a share of the run, the caps at the end seats' rests, the
    open seat gives way, the hold, the first rest;
  - `r2-2` (`a13b31f`): a vertical run's fit flip owed to the next frame; a plain run's open
    seat whole; the browser test reads the measure's new readings;
  - `r2-3` (`22892eb`): comments; the browser test's plain-run case;
  - `r2-4` (`3ec9eb1`): a first seat longer than the port has no centred rest;
  - `r2-5` (`38ad067`): the README;
  - `r2-6` (`b1de67f`): a coarse door's touch slop anchored on the axes its transform moves
    (found in this round's right-to-left caps, below);
  - `r2-7` (`4ea331e`): the room waits for the measure, and the selected plate re-reads its
    seat when the room moves (item 7);
  - `r2-8` (`ba9af64`): the four struck comments name 11.2.2 where they read `11.2.x`; four
    comment lines, so every reading on `r2-7` stands for it (the units were read again on it,
    `unit-dock-r2-8.log`, 61 files, 580 passed);
  - `row-r2` (`c00197c`): one commit on branch `rows2` from `base2` holding `r2-8`'s src and
    tests, cut to `rows/01-run-centre.patch` (sha256
    `f172944acb9a848131008afda67203f0a1c06c15539cdbf5e3dda57920d081ec`); `cure.patch` is
    `git diff base2 r2-8 -- src tests` (sha256
    `02746afab581dc605b87bb12d2e05c2f315468a97dc8fe90e664b4134ea0ff94`). 13 files, 1,031 lines
    added and 161 removed.
    Both apply to `72e05af35` and to `fd26daf23`: `git apply --cached --check`, then
    `git apply --cached` and `git write-tree`, on a scratch index read from each commit in the
    release worktree's repository, with nothing checked out; on each head the two give the
    same tree (`328fabbe6` and `982af0d39`). The writes left unreachable objects in the
    repository's object store and touched no ref.
  - Round 1's branches and tags (`cure`, `rows`, `c0` to `c7`, `row-01`) stay as they were.
- **Lane tools, round 2** (`tools/r2/`): `probe2.mjs` (the cells), `sum2.py` (their verdicts),
  `ranges.py` (the offsets per scene), `mark.mjs` (the plate's cells, item 7), `runs.sh` (one
  batch inside one guarded call), `chain.sh`, `chain2.sh` and `chain4.sh` (the batches in turn,
  on `r2-4`, `r2-6` and `r2-7`; the first two were stopped for a cure, `chain.log`; `chain3.sh`
  was folded into `chain4.sh` unrun), `bytes2.sh` (the byte readings), `cut2.sh` and
  `msg-01.txt` (the row). `tools/page/` gained the `wrap` cell; `tools/browser.sh` takes
  `REDTAG` (default `base2`); `tools/build-pages.sh` takes `LIGHT=1` (a page build takes about
  7 s, a typecheck's length; the heavy pool was held by other sessions' long runs for 12
  minutes).

## Readings, round 2

Each cell reads the page seats' painted centres against the port's centre. A centring cell holds
when the named seat is within 1 px. The witness page is round 1's (`tools/page`: Home and a
separator in `#persistent`, 10 page seats at 390 and 12 at 1440, the switch and the song in
`#capsule`), with a `wrap` cell added.

### Chromium (Playwright's headless shell 149.0.7827.55)

All on `r2-7` against `base2`. These overwrote `r2-4`'s and `r2-6`'s readings of the same
cells, taken before the slop's cure and item 7's.
- **The critique's cells** (`readings/r2/chromium-probe2.json`, 11 scenes, six contexts:
  `light-390-fine-full`, `dark-390-coarse-full`, `light-360-fine-reduce`,
  `dark-375-coarse-full`, `dark-1440-fine-full`, `light-1440-fine-reduce`; verdicts in
  `chromium-probe2-summary.txt`): **134 cells; on `r2-7` 132 GREEN, 2 n/a; on `base2` 124 MISS,
  8 GREEN, 2 n/a.** The 8 GREEN on the base are the `wrap` cells, a guard: the toolbar's shape
  opens at its start on the base and the cure, and at its middle on `r2-3` (8 MISS,
  `chromium-wrap-r2-3.json`). The 2 n/a are `grow` at 1440, where twelve word tabs still fit.
- **The coarse contexts' caps** (`chromium-coarse-caps-r2-7.json`, `caps`, `rcaps` and `narrow`
  at 390, 375 and 360 under a coarse pointer): **27 cells; `r2-7` 27 GREEN, `base2` 27 MISS.** On
  `r2-4` the right-to-left trailing cap at the last page read cut (0.79 at 390, 0.17 at 375)
  over the touch slop's scroll width (pre-existing, below); on `r2-7` it is round, and the run's
  range is 351 px at 390 where it was 388.
- **Round 1's matrix** (`chromium-probe.json`, `tools/probe.mjs`: open, mount, move, key,
  swipe, touch, wheel mid-glide, reopen, fit, vertical, right to left; four contexts):
  **156 cells; 148 GREEN, 8 n/a; 138 of them red on `base2`.** The 8 n/a are `End` and
  `ArrowLeft` where focus lands on a capsule seat. Every glide of the 56 read moves without a
  jump. The four `fit` cells are the same pixels as the base's; on `r2-6` the two with full
  motion differed (item 7).
- **The plate** (`mark-chromium.json`, `tools/r2/mark.mjs`, 9 cells in three full-motion
  contexts per tree): `base2` 27 of 27 within 0.47 px; `r2-0` 15 off, 69.7 to 563 px (every
  scrolling cell); `r2-6` 7 off, 19 to 156 px (every fitting cell, and the scrolling run at
  1440); `r2-7` 27 of 27 within 0.5 px.

| item | scenes | `r2-7` | `base2` |
| --- | --- | --- | --- |
| 1 caps | `caps`, `vcaps`, `rcaps`: first, middle, last page current | 54 cells within 0.5 px; the leading cap and clip round (0) at the first page, the trailing pair at the last, both cut (1) mid-run, on both axes and both directions; no cap runs under Reduce Motion | 2 to 597.5 px off |
| 2 peek | `narrow` at 390 (167 and 179 px ports), 375 (152), 360 (149) and 1440 | the open seat 115, 131, 100 and 101 px, 136 at 1440 (no bound there); each neighbour shows 15.95 to 18.5 px at the phone widths; 24 swipes or wheels rest a seat within 0.45 px, snap handed back | open seat 136 to 148 px; neighbours 0 to 22.8 px; swipes 5.1 to 23 px off |
| 3 port change | `fitresize`, `resize2`, `vfit`, `grow` | every scrolling step within 0.47 px; the run that grows to scroll keeps its current seat within 0.5 px | 39.5 to 459.6 px off |
| 4 no current seat | `nocur3`: three loads and an open from folded | every load and the open at the same offset (1 px at a phone, 10 at 1440), the first seat within 0.07 px | offset 0, the first seat 60 to 553 px off |
| 4 one box | `wrap`, mounted open and opened from folded | offset 0, the leading cap round, cut 0.58 to 0.63 at 30 px | the same |
| 5 errors | `window.__errors`, every scene | none | none |
| 7 plate | `mark.mjs`, nine cells | 27 of 27 within 0.5 px | 27 of 27 within 0.47 px |
| move | `exchange`: the current seat moves from the third page | the followed seat ends within 0.45 px | 94 to 147 px off |

Round 1's row through the same cells (`r2-0`, `chromium-r2-0.json`, `dark-390-coarse-full`,
`light-360-coarse-full`, `dark-1440-fine-full`): **48 cells, 25 MISS, 23 GREEN.**
- Item 1: 12 MISS. With the first page current the leading cap reads cut (1 at the phones,
  0.60 at 1440; 0.54 to 0.60 on the vertical run), and the trailing one at the last page.
- Item 2: 6 MISS. The open seat is 148 px in a 167 px port (each neighbour 1.3 to 2 px) and in
  a 137 px one (no neighbour shows; a swipe rests 9.2 to 9.8 px off).
- Item 3: 4 MISS. A run that fits and scrolls again rests 179 px off at 390, and the resize
  round 9.8 px off at 360.
- Item 5: the ResizeObserver loop error on every scroll-to-fit step of `fitresize` at the
  phones and of `vfit` in all three contexts (5 cells; the two `fitresize` ones are also item
  3's).
- Item 4 holds in Chromium on round 1's row (the first seat within 0.04 px); its red is
  WebKit's (below) and the base's.

### WebKit (Playwright WebKit 26.5, `guarded --exclusive webkit`)

All on `r2-7` against `base2`, each batch its own `--exclusive webkit` run once the lock came
(batch a 16:35 to 16:45, after twelve minutes' wait).
- **The critique's cells** (`readings/r2/webkit-probe2.json`, the same 11 scenes; contexts as
  Chromium's but `dark-375-fine-full` for the coarse 375, as Playwright's WebKit takes no mobile
  viewport): **134 cells; on `r2-7` 132 GREEN, 2 n/a; on `base2` 124 MISS, 8 GREEN, 2 n/a**, the
  same split as Chromium's. Every centring within 0.5 px (caps, vcaps and rcaps 0 to 0.5;
  resizes 0.05 to 0.45; the first rest 0.04 to 0.46; the exchange's end 0 to 0.47). The open seat
  115, 131, 116 and 101 px at the phone ports (167, 179, 164, 149), each neighbour 15.5 to 18.5
  px; 20 wheels rest a seat within 0.45 px. The `wrap` cells hold on the base and the cure and
  MISS on `r2-3` (8 of 8, `webkit-wrap-r2-3.json`: opened at 49 to 64 px, its middle).
- **Round 1's matrix** (`webkit-probe.json`, the same four contexts, 16:55 to 17:05): **140 cells;
  128 GREEN, 12 n/a; 120 of them red on `base2`.** The n/a are `End` and `ArrowLeft` onto a
  capsule seat (8) and the swipe and the wheel mid-glide under a coarse pointer, which
  Playwright's WebKit cannot send (4). The 56 glides move without a jump; the four `fit` cells
  are the same pixels as the base's.
- **The plate** (`mark-webkit.json`, the same 9 cells and contexts, 17:13 to 17:24): every
  tree holds it, `base2`, `r2-0`, `r2-6` and `r2-7` each 27 of 27 within 0.5 px. Item 7's fault
  shows in Chromium alone; why WebKit's plate lands on its seat on `r2-0` and `r2-6` (an
  observer's order, or a later resize) was not read.
- **Round 1's row through the same cells** (`r2-0`, `webkit-r2-0.json`, 17:06 to 17:13,
  `light-390-fine-full`, `light-360-fine-reduce`, `dark-1440-fine-full`,
  `light-1440-fine-reduce`): **64 cells, 32 MISS, 32 GREEN.**
  - Item 1: 8 MISS (caps run only with full motion): the cap at a current end seat reads cut,
    1 at 390, 0.58 at 1440, and 0.54 to 0.58 on the vertical run.
  - Item 2: 3 MISS at 360: the open seat (136 px) in a 149 px port, no neighbour showing.
  - Item 3: 6 MISS: a run that fits and scrolls again rests 172 px off at the phones, and at
    1440 a round trip through 390 and 1300 leaves the current seat 214 to 642 px off.
  - Item 4: 11 MISS of 16: with no current seat the first rest differs from load to load and
    from the open (5 loads rest the first seat centred; the others at offsets 29, 57, 128, 236,
    330 and 534 px, the first seat 28 to 524 px off).
  - Item 5: the ResizeObserver loop error in 6 cells (every scroll-to-fit step of `vfit`, and
    `fitresize` at the phones).

### The repo's tests

- **Units on `r2-7`** (`readings/r2/unit-dock-r2-7.log`, guarded light vitest, `--maxWorkers=2`):
  61 files, 580 passed, 2 expected fails, 5 skipped: the dock suite (`tests/components/custom/dock`),
  the dock style tests (`dock-cap-scroll-timeline-gate`, `dock-compact-slop`, `dock-name-canon`,
  `dock-static-edge`, `layout-canon`), `ToggleGroup`, `native-title`, `coarse-target`, the tests
  that read the dock's README and sheets (`plate-register`, `token-bridges`, `sfc-sheets`,
  `shadow-token-surface`) and the gates `comment-ratio`, `token-hygiene`, `overfit-structure`,
  `orphan-css-partial`, `type-hygiene`, `trap-gates`. Not run here: `gate-register` and
  `tests/docs` read `docs/`, which the tree has none of (ENOENT, `unit-docs-r2-5.log`); the
  public-surface spec and `boot-graph` need fresh builds (Bytes).
- **Red on the base:** with `run.css`, `useDockRun.ts`, `useDockRunMark.ts`,
  `dockMorphMeasure.ts` and `constants.ts` taken back to `base2`'s under `r2-7`'s tests, 8 of the
  lattice's 37 cases fail (`unit-lattice-red-base2.log`); with
  `touch-floor.css` taken back, the slop test's new case fails (`unit-slop-red-base2.log`).
- **The start-anchor pins, rewritten** (round 1, kept): `g-dock-lattice.test.ts` pinned
  `scroll-snap-align: start`, a `scroll-padding` of `P/2` plus the reserve, and an anchor that
  read `scrollPaddingInlineStart`. They pin the centre (the owner asked at 11:40 and 11:45 for
  the current page centred with its neighbours peeking) and the reserve alone as the scroll
  padding. Round 2 rewrites the open seat's width (now `min()` of the open length and the
  bound), the room (the share of the run, the vertical padding from the port) and the
  geometric carrier, and adds the open seat's bound and the caps' ranges.
- **Browser test** (`run-centre.browser.test.ts`): 23 cases. Chromium: 23 of 23 on the cure, 18
  fail on `base2`'s `run.css` (`readings/r2/browser-chromium-{cure,base}.log`); the five that
  pass there are the fitting run, the run not yet read, the plain run and the open seat's own
  rest left to right and right to left. WebKit: 23 of 23 on the cure, 20 fail on the base's
  (`browser-webkit-{cure,base}.log`); there the open seat's own rest fails on the base too
  (20.5 px off), so only the fitting, unread and plain runs pass.
- **Types:** `vue-tsc --noEmit -p tsconfig.src.json`, clean on `r2-4`, `r2-6` and `r2-7`
  (`readings/typecheck-r2-*.log`).

## Bytes

`tools/r2/bytes2.sh base2 r2-7` in the tree, each ref checked out in turn, 16:22 to 16:24
(`readings/r2/bytes/`): the library build, `tools/size.mjs` on `dist/dock.js` (raw, gzip level 9,
and rolldown's minifier as a site's build would run it) and the dock's 20 CSS files, `npm pack
--dry-run`, `scripts/verify-export-types.mjs`, the public-surface spec, the demo's dist build and
the boot-graph gate.

| | `base2` | `r2-7` | change |
| --- | --- | --- | --- |
| `dist/dock.js` | 98,334 B (28,692 gzip) | 104,916 B (30,571 gzip) | +6,582 (+1,879 gzip) |
| the same, minified | 75,537 B (25,296 gzip) | 80,538 B (26,981 gzip) | +5,001 (+1,685 gzip) |
| the dock's CSS | 64,654 B (9,255 gzip) | 66,031 B (9,422 gzip) | +1,377 (+167 gzip) |
| `npm pack` | 1,180,324 B, 3,274,331 unpacked | 1,182,419 B, 3,283,204 unpacked | +2,095, +8,873 unpacked |
| the demo's eager graph | 57 modulepreloads and one entry, under 507,904 B (part 3 read 507,706) | 57 and one, 512,931 B | +5,225 against part 3's reading |

Round 3 (`tools/r3/bytes3.sh r3-2`, `readings/r3/bytes/`; the base's src, demo and package are
`base2`'s on `base3`, so its column stands):

| | `base2` | `r3-2` | change |
| --- | --- | --- | --- |
| `dist/dock.js` | 98,334 B (28,692 gzip) | 105,174 B (30,729 gzip) | +6,840 (+2,037 gzip) |
| the same, minified | 75,537 B (25,296 gzip) | 80,785 B (27,143 gzip) | +5,248 (+1,847 gzip) |
| the dock's CSS | 64,654 B (9,255 gzip) | 66,031 B (9,422 gzip) | +1,377 (+167 gzip), as `r2-7` |
| `npm pack` | 1,180,324 B, 3,274,331 unpacked | 1,182,657 B, 3,283,862 unpacked | +2,333, +9,531 unpacked |
| the demo's eager graph | under 507,904 B (part 3 read 507,706) | 57 and one, 513,264 B | +5,558 against part 3's reading |

Round 3 adds 247 B to the minified dock script (162 gzipped), 658 B to the package unpacked and
333 B to the eager graph: the clock read in the run's tree and the warning's text.

- **The ratchet rebinds.** `verify-export-types.mjs` refuses `r3-2`'s pack: "bundle ratchet
  increase forbidden: 3283862 > 3274331" (round 2: 3283204). The landing writes
  `.bundle-ratchet` as `3283862` and reads `verify:package` again on the landed head.
- **The boot graph's byte ceiling rebinds.** `boot-graph.test.ts` fails on `r3-2`, 13 of 14:
  513,264 B against `MAX_EAGER_JS_BYTES`, 496 KiB (507,904 B). The dock's script is in the
  demo shell's eager graph, so the growth is the composable's. 501 KiB (513,024 B), round 2's
  pick, is now 240 B short; 502 KiB (514,048 B) holds it with 784 B to spare. The module count
  is unchanged.
- The public-surface spec holds on both, 100 of 100: no export, type or entry changes.

## Rulings

- **Reduce Motion.** The run eases to the centre over the run's reduced clock
  (`--spring-dock-exit-duration`, about 126 ms in glass's sheet and held to at most 150 ms, on
  `--exit-curve`), as its exchange does under
  Reduce Motion: no frame carries the whole move. The clock is read in the run's own tree (round
  3): the shadow root that holds the run, or the document's body. Where it does not resolve
  there, the move lands in one frame and the dock warns once in the console. A run that was
  folded takes its offset before it paints. The dip (fade out, move, fade in) is the
  alternative, for 11.3.0 (`LANDING.md`).
- **Reopen.** A reopened run centres its current seat, whatever the reader scrolled while it was
  open, as the dock opens on where they are. A run with no current seat reopens with its first
  seat centred (at its start where that seat is longer than the port): the folded run clips and
  keeps no offset of its own, so a defined first rest replaces whichever seat the engine met.
  The fold stops a glide where it is and keeps the snap held, so the leaving run fades out where
  it shows; the open hands it back.
- **A resize holds the current seat** unless the reader moved the run away from it (the hold,
  item 3). A reader who swiped to look at other seats keeps their place through a rotation.
- **The cut caps** start their ranges at the end seats' rests (item 1): a cap is round while its
  end seat sits centred, and cut while a seat lies past the centred one.
- **The open seat gives way** to a pitch of its neighbours (item 2).
- **A finger** defers any centring while it is down. Lifted without moving the run, the deferred
  centring runs; a finger that moved the run owns its rest. A finger or a wheel that stops a glide
  keeps the snap held; once the run is still for 120 ms it glides to the nearest seat and hands the
  snap back there. Handing a held snap back off a rest makes the engine jump to one in a frame.
- **The snap area.** The scroll padding is the ring's reserve. Symmetric, it moves no centred rest.
- **A separator is no rest.** `DockSeparator` in the run takes `scroll-snap-align: none`.
- **No public name.** The measure's five readings are private (`--_dock-run-*`), written on the
  root like `--_dock-capsule-corner`, and `--_dock-run-open` is private to run.css. No prop.
  `UseDockRunReturn.reach` keeps its type; its doc says it centres.

## Pre-existing, found on the way

- **An auto-width seat's exchange is discrete** on 11.2.1 (a compact seat steps from its open
  length to 20.9 px in one frame when `aria-current` leaves it). Routed to 11.3.0.
- **A right-to-left run's wheel containment** read the range as 0 to max. Cured in the row.
- **A coarse door's touch slop stood beside its door right to left** (`touch-floor.css`). The
  slop (`::after`, the 44 px tap area of a compact seat and a dock trigger) was anchored at
  `inset-inline-start: 50%` and moved by `translate(-50%, -50%)`: right to left the anchor is the
  right and the transform still moves left, so the slop stood its own length left of its door.
  Past a right-to-left run's last seat that was scroll width: on 11.2.1 at 390 with the last
  page current, Chromium's phone run scrolled 115 px past its last seat (`max` 388 against
  273), and on `r2-4` the trailing cap read cut over that empty width (0.79 at 390, 0.17 at
  375, `chromium-probe2-summary.txt`). Cured in the row (`r2-6`): the slop is anchored at
  `left` and `top`, the axes its transform moves. `dock-compact-slop.test.ts` gains the case,
  red on the base's sheet.
- **Which seat is current** is read three ways: the run's tab stop and the row's centring take
  the run child holding any rendered `aria-current`, the open seat's width only a direct one or a
  declared seat holding one. Routed to 11.3.0.

## Consumers

Read-only, each at the commit `SITES.md` names (round 3): the invitation (`~/Programming/wedding`,
`refine` `cbb99da`), Home Assistant (`hassio-config` `apx/ui-r17` `5fffc69bb`, glass-ui 11.2.1;
`hassos/master` `e191ce167` still pins 11.1.4), atlas (`u/o45-atlas` `2b08f35`, its dock as at
`253c41c`), value.js, keyframes.js, fourier-analysis, daraksha (each `origin/master`, unmoved
since round 2), gaggle (`site-r-w6`, local `8b3df119`, its docks as at `fb5e1dbc`), sci-report
(`origin/master` `bbcbd503`, no dock).
`~/Programming/.u-build/lv-atlas` does not exist on this Mac.

## Round 1

Round 1's row (`c7`, cut as `row-01`) centred the current seat on open, on an `aria-current`
move, on a key and after a gesture, with the room from the measure as a length, and the cells in
both engines held its centring (`readings/chromium/`, `readings/webkit/`, `readings/bytes/`, the
summaries beside them). Its record stood here until round 2; what it ruled and measured that
still holds is folded into the sections above, and its readings stay for the comparison.

## What remains to do

- **The landing, for 11.2.2:** apply `rows/01-run-centre.patch` on `v11.2.1` (`fd26daf23`);
  rebind `.bundle-ratchet` to 3283862 and the boot graph's byte ceiling to 502 KiB (Bytes); add
  the CHANGELOG lines under a new 11.2.2 section (`LANDING.md`); then read on the landed head what
  this tree could not: `gate-register` and `tests/docs` (they read `docs/`), the full vitest
  suite, and `verify:package` and the boot graph again.
- **Not run here:** a shipping Safari (Playwright's WebKit only, as the machine's rules allow),
  and Home Assistant's own dock under Reduce Motion (the shadow cells use its sheet split on the
  lane's page). CI is browser-free; both browser tests match `tests/**/*.browser.test.ts`, so
  `npm run test:browser`, which `scripts/release.sh` runs before a tag, takes them.
- **The site notes** in `SITES.md` are drafts; none was sent.
- **11.3.0's dock pass** carries the items in `LANDING.md`: the phone's dock, the discrete
  exchange of an auto-width seat, Reduce Motion's dip, the exit clock's other readers in a
  shadow root, a layer group at a run's end, one predicate for the current seat, atlas's rail
  motion, the plate's placement, and a component-level browser witness.

## What remains on disk

Read at 18:54. `rm -rf` on a lane tree is refused here, so the trees stay for the
orchestrator's sweep:
- **`trees/c1`** (31 MB, of it `.git` 13 MB): the lane tree, on branch `r3` at `r3-2`, with the
  tags above and branches `base2`, `base3`, `cure`, `master`, `r2`, `rows`, `rows2` and `rows3`.
  Its `node_modules` is a symlink to the main checkout's; unlink it before deleting the tree. No
  build output is left in it.
- **`trees/k2`** (29 MB): the round-2 critic's tree (an archive of `fd26daf23` without `docs/`,
  its own `.git`); its critique says it can go whole. Untouched by this seat.
- **`tools/`** (about 350 KB): the lane's scripts, the witness pages' sources, `tools/r2/`,
  `tools/r3/` and the critics' `tools/critic-r1/` and `tools/critic-r2/`; `tools/node_modules` is
  a symlink to the main checkout's.
- **`readings/`** (about 4 MB): every round's logs, probe JSON and summaries; round 3's in
  `readings/r3/`.
- **`rows/01-run-centre.patch`**, **`cure.patch`**, `ROOT.md`, `LANDING.md`, `SITES.md` and the
  critic's `critique.md`.

Deleted once read, each a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`, each removed with
`git -C trees/c1 clean -fdxq` scoped to its path: round 1's nine (the witness page builds and
their copied sources, the library build and the demo build), round 2's eleven, 13.4 MB in all
(the witness page built over `base2`, `r2-0` to `r2-4`, `r2-6` and `r2-7`, its copied sources,
the library build and the demo build), and round 3's five, 9.9 MB (the library build and the
demo build of `r3-2`, the round-3 page built over `r3-0` and `r3-1`, and its copied sources).
No probe, server or browser of this seat is left running.
