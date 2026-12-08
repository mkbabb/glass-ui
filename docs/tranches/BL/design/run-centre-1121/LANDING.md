# Landing: a scrolling dock run rests its current seat in the middle

Build seat, `claude-opus-5-5`, rounds 1 to 3, 2026-12-07, by this Mac's clock. The lane builds the
owner's 11:45 ask ("Expedite this within glass-ui"): the run centres the seat with `aria-current`,
as the run's default, with no prop and no new public name. Round 2 answers the six blocking items
of `critique.md`'s first round, and round 3 the two of its second (`ROOT.md`, Rounds 2 and 3).

## The row

One row. `rows/01-run-centre.patch` is a `git format-patch` of one commit (author Mike Babb), cut
from tag `row-r3` in the lane tree (branch `rows3` from `base3`, the archive of `fd26daf23`,
`v11.2.1`); `cure.patch` is the same change as a plain diff from `base3`. Their hashes are in
`ROOT.md`.

| # | subject | files | units | cells |
| --- | --- | --- | --- | --- |
| 01 | fix(dock): a scrolling run rests its current seat in the middle | `run.css`, `useDockRun.ts`, `useDockRunMark.ts`, `dockMorphMeasure.ts`, the dock's `constants.ts`, `controls/touch-floor.css`, `composables/motion/spring/exitClock.ts`, the dock README, comment lines in `GlassDock.vue` and `shell.css`; `g-dock-lattice.test.ts` (cases rewritten and added), `dock-compact-slop.test.ts` (a case), `GlassDock.scroll-overflow.test.ts` (a comment), `run-centre.browser.test.ts` and `exit-clock.browser.test.ts` (new) | 68 files: 638 passed, 2 expected fails, 5 skipped; `run-centre` 23 of 23 in Chromium and in WebKit; `exit-clock` 4 of 4 in Chromium and in WebKit, its shadow-root case red on the round-2 row | round 3's shadow cells: the row moves the run in one frame in a shadow root under Reduce Motion, the cure eases it, in both engines (`ROOT.md`, Round 3); round 2's: the critique's 134 cells, 132 GREEN and 2 n/a in each engine, round 1's matrix (148 GREEN, 8 n/a in Chromium; 128 GREEN, 12 n/a in WebKit), the plate's 27 cells in each engine |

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
    run's 150 ms reduced clock (the shared `readReducedMotion`). The clock is read in the run's
    own tree (`readExitClock(…, run)`), so a dock mounted in a shadow root reads the sheet its
    root adopts; where no sheet there resolves it, the move lands in one frame and the dock
    warns once in the console (`[GlassDock] Reduce Motion: …`).
  - THE HOLD: a ResizeObserver on the run and its current seat, and a MutationObserver on the
    measure's readings, put the current seat back in the middle at once when the port, the room
    or the fit changes, unless a glide, a finger or a settle owns the run, or the reader moved it
    away from its current seat.
  - A run with no current seat opens with its first seat centred, or at its start where that
    seat is longer than the port.
  - A key move centres the focused seat; a press or a focus still reaches only for a cut seat. A
    finger defers a centring until it lifts; a finger or a wheel that stops a glide keeps the
    snap held, and the run settles on the nearest seat once the gesture's travel is still for
    120 ms. The wheel's end containment reads a right-to-left run's range. A run that clips
    (`run="plain"`, a folded run) is no port, so nothing glides in it.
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
  it; the slop test pins the anchor; the lattice pins the centred snap, the room, the open seat's
  bound and the caps' ranges; the browser test reads every seat's rest, the snap off the open
  seat, the peek in a 167 px and a 137 px port, a run that fits, a run not yet read and a plain
  run, left to right and right to left.

## CHANGELOG

The lead list (after the static dock's line):

```md
- a dock's run that scrolls rests the seat with `aria-current` in its middle, glides there
  when `aria-current` moves, keeps it there when the dock changes size, and has room at
  each end, so its first and last seats rest in the middle too;
```

The Dock section (after the finger-resting entry):

```md
- **A dock's run that scrolls rests its current seat in the middle.** Where the run's
  seats outgrow the open dock, the seat with `aria-current` rests centred in the run,
  with the seats on either side showing: when the dock opens, whenever `aria-current`
  moves, from a route change, a carousel or the page's own code, and when the dock
  changes size, unless the reader has scrolled the run away from it. A key move brings
  the seat it focuses to the middle, and a press or a focus on a seat the run cuts
  brings that seat. A swipe or a wheel stops with the nearest seat in the middle, and a
  `DockSeparator` is never a rest. While the run scrolls it has room at each end, so its
  first and last seats rest in the middle too, and the plate's cut caps start where the
  end seats rest, so a cap is cut only where a seat lies past the one in the middle. The
  open seat is at most the run's window less one seat pitch, so half a pitch of each
  neighbour shows on a phone; with less than a pitch of seats beside it, it keeps its
  length. A run with no current seat opens with its first seat in the middle, or at its
  start where that seat is longer than the window. A run whose seats sit in one
  `DockLayerGroup` takes no room at its ends and no limit on its open seat. The run's
  `scroll-padding` is the focus ring's room at each end, where it was half a seat more.
  The run glides on the dock spring and turns mid-glide toward a new seat; with Reduce
  Motion on it eases over 150 ms, on the clock the dock's own document or shadow root
  states, so a dock mounted in a shadow root eases too; where that clock does not
  resolve, the run moves in one frame and the console says why, once. A finger on the
  run holds a glide until it lifts, and a wheel or a swipe during a glide stops it and
  travels, and the run then settles on the nearest seat. A reopened run centres its
  current seat again. A vertical run centres on its block axis and a right-to-left run
  the same, and a wheel on a right-to-left run is contained at that run's own ends. A
  run whose seats all fit, and a `run="plain"` one, are unchanged.
- **On a touch screen, a dock's tap area stands over its control right to left.** The
  44 px tap area around a compact seat or a dock trigger stood its own length to the left
  of the control in a right-to-left dock, and past a scrolling run's last seat it let the
  run scroll on into empty room. It now stands over the control in either direction.
```

## How it stacks

- **Over `v11.2.1`, `fd26daf23`.** This is the head part three left and the one the release
  tagged: part three's last commit was `72e05af35`, and `fd26daf23` (16:38, one visual spec,
  `tests-visual/release-11-1-1-reduce.spec.ts`) is the tag's commit. At 18:26 and again at
  18:53 `release/11.2.1`, local and on the remote, read `fd26daf23`, and no `release/11.2.2`
  existed. The lane tree's `base3` is `fd26daf23`'s tree without `docs/` (round 2's `base2`
  plus that spec's diff, checked by its hash), and the row is one commit on it. Both patches
  were checked on a scratch index read from `fd26daf23` in the release worktree's repository
  (`git apply --cached --check`, then applied and written, nothing checked out): each applies
  cleanly, and the two give the same tree, `cea62a124`. The row touches no file the commits
  since `72e05af35` do, so it applies on part three's head the same way.
- **After the row,** the landing's own two rebinds, measured here (`ROOT.md`, Bytes):
  - `.bundle-ratchet` from 3274331 to 3283862 (`npm pack` unpacked, +9,531 B);
  - `MAX_EAGER_JS_BYTES` in `tests/gates/boot-graph.test.ts` from 496 KiB to 502 KiB: the
    demo's eager graph is 513,264 B with the row, 5,558 B over part three's reading of the head.
    501 KiB (513,024 B) is 240 B short since round 3's clock read and its warning; 502 KiB
    leaves 784 B.
  Each is measured again on the landed head, as part three did.
- **The struck comments.** Four struck comments carry `[2026-12-07 · 11.2.2]` (three in
  `run.css`, one in `touch-floor.css`).

## The version

11.2.2. The rule here was 11.2.1 if its release had not started when this lane closed, else
11.2.2. `v11.2.1` was tagged on `fd26daf23` at 17:20 and its release workflow (run 47932987382)
finished green; at 18:53 npm's `latest` read 11.2.1. The row names the version only in the four
struck comments above; the CHANGELOG lines go under a new 11.2.2 section. If the orchestrator
puts the row elsewhere, those four comments and the section heading are what change.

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
- **Reduce Motion and the run.** The ruling here: the run eases over 150 ms on the reduced clock,
  as its exchange does, so nothing changes in one frame, and the clock is read in the run's own
  tree, so a dock in a shadow root eases as one in the document does. If the pass reads a scroll
  as travel to strip, the alternative is a dip: the run fades out where it is, moves, and fades
  in centred. With no resolvable reduced clock the run writes the move in one frame and warns
  once: a throw would leave a key move's focus on a seat the run had not brought into view, as
  `moveTo` reaches before it focuses.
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
- **A component-level browser witness.** The repo's browser test reads the stylesheet's rests;
  the glide, the hold, the deferral, the settle and the first rest are read only by this lane's
  probe. A test that mounts `GlassDock` in a real engine would hold them in CI.
