# Landing: a scrolling dock run rests its current seat in the middle

Build seat, `claude-opus-5-5`, rounds 1 to 4, 2026-12-07, by this Mac's clock. The lane builds the
owner's 11:45 ask ("Expedite this within glass-ui"): the run centres the seat with `aria-current`,
as the run's default, with no prop and no new public name. Round 2 answers the six blocking items
of `critique.md`'s first round, round 3 the two of its second, and round 4 the two of its third
(`ROOT.md`, Rounds 2 to 4).

## The row

One row. `rows/01-run-centre.patch` is a `git format-patch` of one commit (author Mike Babb), cut
from tag `row-r4` in the lane tree (branch `rows4` from `base3`, the archive of `fd26daf23`,
`v11.2.1`); `cure.patch` is the same change as a plain diff from `base3`. Their hashes are in
`ROOT.md`, Round 4.

| # | subject | files | units | cells |
| --- | --- | --- | --- | --- |
| 01 | fix(dock): a scrolling run rests its current seat in the middle | `run.css`, `useDockRun.ts`, `useDockRunMark.ts`, `dockMorphMeasure.ts`, the dock's `constants.ts`, `controls/touch-floor.css`, `composables/motion/spring/exitClock.ts`, the dock README, comment lines in `GlassDock.vue` and `shell.css`; `g-dock-lattice.test.ts` (cases rewritten and added), `dock-compact-slop.test.ts` (a case), `GlassDock.scroll-overflow.test.ts` (a comment), `run-centre.browser.test.ts`, `exit-clock.browser.test.ts` and `run-press.browser.test.ts` with `run-press.fixture.ts` (new) | round 4, on the row: the dock suite and style tests, 47 files, 462 passed, 1 expected fail, 1 skipped. Round 3, on its row: 68 files, 638 passed, 2 expected fails, 5 skipped; `run-centre` 23 of 23 in Chromium and in WebKit; `exit-clock` 4 of 4 in Chromium and in WebKit, its shadow-root case red on the round-2 row. Round 4, in Chromium and in WebKit: `run-press` 4 of 4 on the row, its two press cases red with round 3's `useDockRun.ts`; `run-centre` 23 of 23; `exit-clock` 4 of 4. | round 4's hold cells (`ROOT.md`, Round 4: a mouse press held 80 or 120 ms on a cut seat, in the document and in a shadow root, with full motion and under Reduce Motion, at 390 and 1440: 16 of 16 RED on round 3's row and 16 of 16 GREEN on the row in each engine; 11.2.1 selects the seat in 8 of 8 at 1440 in each); round 3's shadow cells: the row moves the run in one frame in a shadow root under Reduce Motion, the cure eases it, in both engines (`ROOT.md`, Round 3); round 2's: the critique's 134 cells, 132 GREEN and 2 n/a in each engine, round 1's matrix (148 GREEN, 8 n/a in Chromium; 128 GREEN, 12 n/a in WebKit), the plate's 27 cells in each engine |

What the row does, by file:
- **`run.css`:**
  - Each seat's snap position is its centre (`scroll-snap-align: center`, a layer group's face
    seats too); a `DockSeparator` in the run is no rest; the run's `scroll-padding` is the
    ring's reserve on each axis, where it was half a pitch plus the reserve.
  - THE ROOM AT THE ENDS: a run that scrolls has room at each end for its end seats to centre,
    half the port less half the shortest seat. On a horizontal run the two end boxes are
    `calc(50% + reserve − seat/2)`, a share of the run's own box, which adds nothing to a
    `fit-content` dock's size; on a vertical run the block padding is
    `max(reserve, (port − seat)/2)` from the measure's readings. Until the measure has
    read the run as scrolling (a first layout, a dock rendered on the server, a host with
    no ResizeObserver) the seat taken is the whole run (`100%`), so the room is the
    reserve alone.
  - THE OPEN SEAT GIVES WAY: the open seat is at most the port less a pitch
    (`max-*-size` at once, the extent easing on the exchange's clock toward the same bound),
    never under `--dock-seat`, and whole when less than a pitch of seats lies beside it. A plain
    run takes no bound.
  - THE RANGE STARTS AT THE END SEAT'S REST: the cut cap's and the run clip's three
    `animation-range` lists start at `--_dock-run-lead` and end at `--_dock-run-trail` from
    the far terminal.
  - The comments that described the start anchor and the exact leading peek are struck and
    rewritten.
- **`dockMorphMeasure.ts`:** `publishYield` reads a scrolling run's shortest seat, its first and
  last seats' rests (a seat longer than the port has none), its port, and the length of the
  seats beside its open seat, and writes them on the root as five private values
  (`--_dock-run-seat`, `-lead`, `-trail`, `-port`, `-beside`), the `--_dock-*` form, like
  `--_dock-capsule-corner`. A vertical run that stops scrolling inside the observer's delivery
  owes its reading to the next frame, so its padding never resizes the dock inside the delivery.
- **`useDockRun.ts`:**
  - `centreFor` replaces `anchorFor`. The current seat is centred when the run opens (at once
    when the run was not painted, before its first frame) and whenever `aria-current` moves,
    gliding on the dock spring with the target re-read each frame; under Reduce Motion on the
    run's reduced clock, about 126 ms in glass's sheet and at most 150 ms (the shared
    `readReducedMotion`). The clock is read in the run's
    own tree (`readExitClock(…, run)`), so a dock mounted in a shadow root reads the sheet its
    root adopts; where no sheet there resolves it, the move lands in one frame and the dock
    warns once in the console (`[GlassDock] Reduce Motion: …`).
  - THE HOLD: a ResizeObserver on the run and its current seat, and a MutationObserver on the
    measure's readings, put the current seat back in the middle at once when the port, the room
    or the fit changes, unless a glide, a finger or a settle owns the run, or the reader moved it
    away from its current seat.
  - A run with no current seat opens with its first seat centred, or at its start where that
    seat is longer than the port.
  - A key move centres the focused seat. A key's focus, and a press on its click once the button
    lifts, reach only for a cut seat. A focus the engine does not mark `:focus-visible` (a
    pointer's, which lands while the button is down) reaches for nothing, so a held press no longer
    moves its seat from under the pointer before the click. A finger defers a centring until it
    lifts; a finger or a wheel that stops a glide keeps the snap held, and the run settles on the
    nearest seat once the gesture's travel is still for 120 ms. The wheel's end containment reads a
    right-to-left run's range. A run that clips (`run="plain"`, a folded run) is no port, so nothing
    glides in it.
- **`useDockRunMark.ts` and `constants.ts`:** the run's selected plate re-reads its seat when the
  measure's reading on the root changes. The room moves every seat along the run and resizes none,
  so the plate's ResizeObserver never saw it: in Chromium, on round 1's row the plate stood where
  the seat was before the room arrived in every scrolling run, and on the row before this step in
  every run that fits (WebKit held it on both). `dockRunReadingOf` (the fit and plain flags and
  the four lengths, as one string) is shared by the plate and the hold in `useDockRun.ts`, which
  read the same writes.
- **`composables/motion/spring/exitClock.ts`:** `readExitClock` takes an optional node to read
  within (`within`, after `stretch`). A node in a shadow root puts the probe in that root, where
  a host that adopts glass's sheet in its shadow roots (each bare `:root` also naming `:host`)
  resolves the motion tokens; any other node, or none, reads in the document's body, as every
  caller did. The function is internal (no entry exports it); its other callers are unchanged.
- **`controls/touch-floor.css`:** the coarse pointer's tap slop (`::after`) is anchored at
  `left` and `top`, the axes its `translate(-50%, -50%)` moves, where it was anchored at the
  logical inline start; right to left it stood its own length beside its door, and past a
  run's last seat it was scroll width (`ROOT.md`, pre-existing).
- **Tests:** `exit-clock.browser.test.ts` (new) reads the dock row's clock in a real engine in a
  shadow root, in the document and with no node, and checks the probe leaves the root as it found
  it; `run-press.browser.test.ts` (new) mounts `useDockRun` on a bare run in a real engine and holds
  a press 120 ms on a cut seat (down, a wait, up): the run holds still until the up, the click
  chooses the seat, and the seat ends in the middle, with full motion and under Reduce Motion; a Tab
  onto a cut seat still brings it there; the slop test pins the anchor; the lattice pins the centred
  snap, the room, the open seat's bound and the caps' ranges; the browser test reads every seat's
  rest, the snap off the open seat, the peek in a 167 px and a 137 px port, a run that fits, a run
  not yet read and a plain run, left to right and right to left.

## CHANGELOG

A new section at the top of `CHANGELOG.md`, between `# Changelog` and `## 11.2.1 — 2026-12-07`,
laid out as 11.2.1's is: a line saying what the patch is, the lead list of defaults that change on
their own, then the `### Dock` subsection with an entry for each. If another row lands in 11.2.2
first, these lines join its section: the lead line goes in its list and the two entries in its
`### Dock`.

```md
## 11.2.2 — 2026-12-07

A patch on 11.2.1. Nothing is removed or renamed, and the package exports no new name.

These defaults change how a page looks or answers without you doing anything, and each
has its own entry below:

- a dock's run that scrolls rests the seat with `aria-current` in its middle, glides there
  when `aria-current` moves, keeps it there when the dock changes size, and has room at
  each end, so its first and last seats rest in the middle too;
- on a touch screen, the tap area around a dock's compact seat or trigger stands over it
  right to left.

### Dock

- **A dock's run that scrolls rests its current seat in the middle.** Where the run's
  seats outgrow the open dock, the seat with `aria-current` rests centred in the run,
  with the seats on either side showing: when the dock opens, whenever `aria-current`
  moves, from a route change, a carousel or the page's own code, and when the dock
  changes size, unless the reader has scrolled the run away from it. A key move brings
  the seat it focuses to the middle, and so does a key's focus on a seat the run cuts. A
  press on a cut seat brings it there once the button lifts, so a press held for a
  moment still chooses the seat under it. A swipe or a wheel stops with the nearest seat
  in the middle, and a `DockSeparator` is never a rest. While the run scrolls it has room
  at each end, so its first and last seats rest in the middle too, and the plate's cut
  caps start where the end seats rest, so a cap is cut only where a seat lies past the
  one in the middle. The open seat is at most the run's window less one seat pitch, so
  half a pitch of each neighbour shows on a phone; with less than a pitch of seats beside
  it, it keeps its length. A run with no current seat opens with its first seat in the
  middle, or at its start where that seat is longer than the window. A run whose seats
  sit in one `DockLayerGroup` takes no room at its ends and no limit on its open seat.
  The run's `scroll-padding` is the focus ring's room at each end, where it was half a
  seat more. The run glides on the dock spring and turns mid-glide toward a new seat;
  with Reduce Motion on it eases on the dock's short reduced clock (about 125 ms, at most
  150 ms), read where the dock's own document or shadow root states it, so a dock mounted
  in a shadow root eases too; where that clock does not resolve, the run moves in one
  frame and the console says why, once. A finger on the run holds a glide until it
  lifts, and a wheel or a swipe during a glide stops it and travels, and the run then
  settles on the nearest seat. A reopened run centres its current seat again. A vertical
  run centres on its block axis and a right-to-left run the same, and a wheel on a
  right-to-left run is contained at that run's own ends. A run whose seats all fit, and
  a `run="plain"` one, are unchanged.
- **On a touch screen, a dock's tap area stands over its control right to left.** The
  44 px tap area around a compact seat or a dock trigger stood its own length to the left
  of the control in a right-to-left dock, and past a scrolling run's last seat it let the
  run scroll on into empty room. It now stands over the control in either direction.
```

## How it stacks

- **Over `v11.2.1`, `fd26daf23`.** glass-ui 11.2.1 is published from it (tag `v11.2.1`, npm's
  `latest` at 19:45), and the row goes to 11.2.2, stacked on it. At 19:33 `release/11.2.1`, local
  and on the remote, read `fd26daf23`, and no `release/11.2.2` or `v11.2.2` existed. The lane
  tree's `base3` is `fd26daf23`'s tree without `docs/`: its `src` and `tests` trees have the same
  hashes as `fd26daf23`'s (`0ccc47fb0`, `30c0f92ee`). The row is one commit on `base3`, and both
  patches apply there on a scratch index, each giving `row-r4`'s tree (`4f7eab5b6`). The row
  touches only `src` and `tests`, so it applies on `fd26daf23` the same way.
- **After the row, the landing's own two rebinds**, read on the row's build (`ROOT.md`, Round
  4, Bytes). Each is measured again on the landed head, as 11.2.1's part three did:
  - `.bundle-ratchet` from 3274331 to 3283910 (`npm pack` unpacked, +9,579 B);
  - `MAX_EAGER_JS_BYTES` in `tests/gates/boot-graph.test.ts` from 496 KiB to 502 KiB: the
    demo's eager graph is 513,301 B with the row, and 502 KiB (514,048 B) leaves 747 B. 501 KiB
    (513,024 B) is 277 B short.
- **The 11.3.0 API lane** (`design/m1-api/cure.patch`, cut on 11.2.1) applies over this row with
  one offset: its dock README hunk lands 12 lines further down, after this row's README lines
  (checked on a scratch index read from `row-r4`, at 20:09, against that patch as it stood at
  19:50, sha256 `0afc01cf8bb3d1b5…`). Its own patch carries a boot-graph rebind,
  496 to 497 KiB, on the same line as this landing's 496 to 502 KiB. The boot-graph and
  ratchet rebinds are taken by whichever of this row and the API lane lands second, measured
  again on the stacked head then; the one that lands first rebinds for its own head alone.
- **The struck comments.** Four struck comments carry `[2026-12-07 · 11.2.2]` (three in
  `run.css`, one in `touch-floor.css`).

## The version

11.2.2, stacked on `fd26daf23`. The rule here was 11.2.1 if its release had not started when this
lane closed, else 11.2.2, at once. `v11.2.1` was tagged on `fd26daf23` at 17:20 and its release
workflow (run 47932987382) finished green; npm's `latest` reads 11.2.1. The row names the version
only in the four struck comments above, and the CHANGELOG lines go under the new 11.2.2 section
(above). If the orchestrator puts the row elsewhere, those four comments and the section heading
are what change.

## What 11.3.0's dock pass must carry (`docs/tranches/BL/design/dock/wi8/`)

- **The phone's dock.** The row's bound is the smallest change that lets a centred seat show its
  neighbours: at 390 under a coarse pointer the open seat goes from 148 px to 115 px in a 167 px
  window, and at 360 from 136 px to 101 px in a 149 px one. The pass sizes the phone dock and its
  open seat as a design (beside the many-seats input, `INPUT-many-seats-2026-11-15.md`); the bound
  stays as the floor under it.
- **An auto-width seat's exchange is discrete (pre-existing on 11.2.1).** A compact icon seat
  goes from its open length to 20.9 px, and a word tab from 136 px to 99 px, in one frame when
  `aria-current` leaves it, because the open width eases to `auto`. The run's glide follows the
  seats, so the run does not jump, but the seats do. The followed seat's centre steps the same
  on the base and the cure (`critique.md`).
- **Reduce Motion and the run.** The ruling here: the run eases on the dock's reduced clock (about
  126 ms in glass's sheet, 120 ms where a host zeroes the dock's settle, held to at most 150 ms), as
  its exchange does, so nothing changes in one frame, and the clock is read in the run's own tree,
  so a dock in a shadow root eases as one in the document does. If the pass reads a scroll as travel
  to strip, the alternative is a dip: the run fades out where it is, moves, and fades in centred.
  With no resolvable reduced clock the run writes the move in one frame and warns once: a throw
  would leave a key move's focus on a seat the run had not brought into view, as `moveTo` reaches
  before it focuses.
- **The other readers of the exit clock read it in the document's body (pre-existing).** The
  spring mount (`useSpringMount.ts`), the sheet's Reduce Motion fade (`sheet/detents/use.ts`)
  and the element morph's leave (`useElementMorph.ts`) call `readExitClock` with no node, so in
  a host that adopts glass's sheet only in shadow roots (Home Assistant) they read no clock:
  the mount and the sheet take their path for a missing clock, silently, and the morph skips
  its leave. `readExitClock` now takes the node to read within; each can pass its element. Not
  read in this lane, and not changed by the row.
- **A layer group in the run.** The room and the caps' ranges are measured from the run's
  children, and a group is one child with no rest of its own, so a group at an end takes the
  terminal as its range start, and its face's first and last seats cannot rest centred at
  that end; a run whose only child is a group takes no room and no open-seat limit at all.
  value.js's shell dock and daraksha's site dock hold their seats in one group; value.js's
  run may scroll on a phone, with Home, its current seat on the home page, first in the group,
  so Home stays at the run's start there (`SITES.md`). The pass reads a group's face seats as
  the run's rests if a centred Home is wanted there.
- **Which seat is current.** The row centres the run child that holds a rendered
  `aria-current` anywhere inside it, as the run's tab stop already reads it (`openIndexOf`),
  while the open seat's width reads only a direct `aria-current` or a declared seat that holds
  one. The pass makes the three one predicate.
- **Atlas's rail now follows the stepper.** Each chapter change glides the rail. If that is too
  much motion while reading, the option is to centre only on open; the owner's call.
- **The selected plate follows its seat by sizes and by the measure's reading.** It re-reads
  its seat when a seat or the run resizes or `dockRunReadingOf` changes. A later rule that
  moves the seats along the run without resizing one has to be in that reading, or the pass
  places the plate another way (anchor positioning, where both engines hold it).
- **A component-level browser witness.** The repo's browser tests read the stylesheet's rests
  (`run-centre`) and the run's reach on a press and a key's focus (`run-press`, which mounts
  `useDockRun` alone on a bare run); the glide, the hold, the deferral, the settle and the first
  rest are read only by this lane's probe. A test that mounts `GlassDock` in a real engine would
  hold them in CI.
- **WebKit's 1 px flicker at a morph's end.** In Playwright WebKit, at 390 under a coarse pointer
  with full motion, a dock opened with its fifth seat current read the run's offset 166, 165, 166
  over three frames at the morph's end (round 2's `webkit-probe.json`, `open-5`, frames 18 to 20).
  The seat's centre sits half a pixel off the port's, and WebKit keeps whole-pixel offsets. Round
  4 read it again on the row: the dip comes back in that cell in 2 of 2 runs (one or two frames
  at 165), and in no other of the 22 cells read. The one-line candidate, the hold's threshold
  `>= 0.5` to `>= 1`, does not cure it: the dip comes back on that variant in 2 of 2 runs
  (`ROOT.md`, Round 4), so the write that rounds the offset down is not the hold's. The pass
  finds which write it is (the glide's last frame and the snap's hand-back are the candidates)
  and reads it in WebKit and Chromium at the morph's end.
- **A press and the run.** The row's rule, from round 4: a focus the engine does not mark
  `:focus-visible` reaches for nothing, and a press reaches on its click, after the button
  lifts. A redesigned run keeps both, so a seat never moves while a button holds it; and a
  script's focus that the engine does not mark visible brings no cut seat into view, which the
  pass can revisit if a site focuses seats from script.

## The orchestrator's ruling at the close (2026-12-07 20:57)

The run (`wf_48b136e2-f54`) ended at about 20:55 after four rounds. Round 4 cured round 3's two items and held after fixes, with two blocking items left. glass-ui 11.2.1 is published (v11.2.1 on `fd26daf23`). The row lands in 11.2.2 on release/11.2.2, cut from v11.2.1 in `~/Programming/.glass-release-1122` (sparse like 11.2.1's worktree, node_modules a symlink). The landing (`driver/release/land-1122/`) builds these fixes in the row's place, each with its witness red on the row and green on the fix, in Chromium and Playwright WebKit:

- **B1, a press held while the run glides.** At 1440 with page 6 current, a glide starts (a click on page 11, or the page's own aria-current move to it), and page 5 is pressed 150 or 200 ms later. The press misses in 8 of 16 full-motion cells, while 11.2.1 chooses it in 32 of 32. The CHANGELOG, SITES and ROOT lines say a held press chooses its seat, so they are false until this is cured.
  - **Cure at the root, as the critic names it:** a primary button down in the run holds the run as a finger does (`onTouchStart`). A running glide stops where it is with the snap held, and any centring waits for the lift. The click then reaches as now.
  - **Readings:** `readings/critic-r4/{chromium,webkit}-pressglide-{click,cur}.json`, at 150 and 200 ms, with motion on and under Reduce Motion, in a document and in a shadow root.
- **The `:focus-visible` guard.** With the run held under any pressed button, round 4's guard is no longer what keeps a held press on its seat. Drop the guard if round 3's hold scene, round 4's press-glide scene and `run-press.browser.test.ts` all stay green without it. A script's `focus()` then reaches again as on 11.2.1. That matters for atlas's `restoreFocus` (`Dock.vue` ~441) and its glossary and search handlers, keyframes' ChromeDock and MbabbMenu, and reka's focus return. If any of the three goes red without the guard, keep it and record the reading. LANDING, SITES and the CHANGELOG then say which holds.
- **B2, a record line.** ROOT's round-4 line says the run-press key cases pass "as a key's focus reached there too", and the 11.3.0 list here says run-press reads the reach on a key's focus. Both are contradicted: with no focus reaching at all, run-press still passes 4 of 4 (`browser-run-press-*-nofocusreach.log`), because the engine's focus scroll and the centred snap land the seat. Either make the key case bite with a stop seat cut by a few pixels, which no engine scroll moves, or correct the two lines. The first is preferred.
- **For 11.3.0:**
  - A Tab onto a seat the port hides moves the run in one frame in Chromium, and WebKit shows the destination for a frame; 11.2.1 does the same.
  - The far peek at 1440 can be a 6.5 px sliver.
  - WebKit's 1 px flicker at a morph's end.
  - A phone's 148 px open seat in a 167 px run, which leaves about 1.5 px of peek (the tenth pass's seat size).
- **Bytes:** as round 4 read them, about +5.2 KB minified and +1.85 KB gzipped on `dist/dock.js`, and 3,283,910 B unpacked. The landing measures again after the fixes. The invitation's note gives its all-JS cap (212.29 of 212.4 KB used at refine `b493901`) against the measured growth.
- **What remains on disk:** `trees/c1` and `trees/k2` (30 MB each, no build output). The landing's ROOT lists them; they can go whole in a sweep.
