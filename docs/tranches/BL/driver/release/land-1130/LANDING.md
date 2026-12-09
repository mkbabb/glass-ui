# glass-ui 11.3.0's landing: the build seat, rounds 1 to 5

Built by the build seat (claude-opus-5-5) on 2026-12-08. Round 1 ran from 07:23, stopped at 07:40
on the account's usage limit, and resumed at 09:31; its critic (`critique.md`) did not hold, on
five items. Round 2 ran from 11:54 and cured the five; its critic did not hold, on two. Round 3
ran from 13:32 and cured the two; its critic did not hold, on one. Round 4 ran from 15:05 and
cured the one; its critic did not hold, on two. Round 5 ran from 23:42 and cured the two (below).
The base is release/11.3.0 in `/Users/mkbabb/Programming/.glass-release-1130`, cut from v11.2.2
(`3dcbcec54`). Its head is **`14698ffe7`**, 54 commits over v11.2.2, none pushed, tagged or
published. The worktree is clean.
Round 1 read its head twice, at `2e619d85f` (`readings/head/`) and at `d4f549d19`
(`readings/head2/`, `readings/probes2/`); round 2 read `fb3bb470c` (`readings/r2/head/`), and its
witnesses red and green on three trees (`readings/r2/`); round 3 read `80ec2eb80`
(`readings/r3/head/`) and its witnesses red on `fb3bb470c` and green on its head
(`readings/r3/`); round 4 read `de601cf13` (`readings/r4/head/`) and its witnesses red on
`80ec2eb80` and `fb3bb470c` and green on its head (`readings/r4/`); round 5 read the head
(`readings/r5/head/`) and its witnesses red on `de601cf13` and green on the head
(`readings/r5/`).

The release ships the API lane (`design/m1-api`, M-23 held out) and the marks and depth lane
(`design/t17-1130`), each with the fix its close ruling names, the shadow-root reads outside the
dock (ORCH-LINES-10 item 8), and no R70-5 build (item 9: the token exists, below). The dock
redesign is not in it.

## Round 5: the round 4 critic's two items, and their cure

Round 5 ran from 23:42 on 2026-12-08 to 00:28 on the 9th. The cure is commit 51 with its unit
cases, commit 52 its browser cells and commit 53 the CHANGELOG's and README's lines; commit 54
rebinds the ratchet (+26 B). Each witness is red on round 4's head (`de601cf13`: the cure's
source, `readings/r5/fix-src.patch`, reversed and applied back) and green on the cure, in both
engines, light and dark, at 1440 and 390, with and without Reduce Motion. The cure is the critic's
sketch (`readings/critic-r4/cure-sketch.patch`) and three comments: the re-pin step's, the watch's
(the critic's note 1) and the replacement's.

1. **A count that drops below the pin's index and comes back lost the pin for good.** The
   replacement in `render()` re-pinned `-1` where the old index was past the new field, and
   nothing set it back, since the `pinned` watch acts only on a change of its value. Pinned 5
   with count 10, a count taken to 3 and back to 10 ended with no pin; a page loaded with those
   props pins node 5 and arms its drift. **Cure (commit 51):** the replacement keeps the index,
   `repin(field.pinnedIndex)`. Every reader already bounds it: `stepPinnedDrift` returns when the
   index is past the nodes, and the step pass, the well, `buildEdges` and the accent compare
   `i === pinned`. A field smaller than its pin pins no node, as a load with `pinned` past `count`
   does (`createConstellationField` keeps that index too), and pins the node again once the count
   grows past it, its drift afresh there, as a load does.
2. **`pinNode` to the node already pinned stopped the pin dead mid-leg**, and so did a `pinned`
   that names the same node (`true`, then `0`): both went through `repin`, which clears the leg
   whatever the index. **Cure (commit 51):** `pinNode` re-pins only for another index, and the
   `pinned` watch only when the new index differs from the field's. The leg runs on, through a
   pause or Reduce Motion as well. The critic's note 1 is taken in the same commit: the watch's
   comment says a pin's drift keeps its anchor and its leg "unless the pin moves to another
   node".

**Witnesses:**
- Unit, `Constellation.rerender.test.ts` (happy-dom, the real Canvas2D substrate and lifecycle),
  six cases:
  - a count taken below the pin and back, pinned 5 with count 10 → 3 → 10 and pinned `true`
    with count 24 → 0 → 24: the pin's index, the node count, the armed drift and its anchor
    equal a load's with the final props;
  - the node already pinned, named again mid-leg (1.6 s into a 2.4 s leg) by `pinNode` and by
    `pinned` (`true`, then `0`), running and paused: over the 12 frames after (after the resume's
    first, when paused) no frame stands still, no step is over the largest before, and the leg
    and the anchor are the ones it ran.

  `de601cf13`: 6 red (the count dips end at index −1 against a load's 5 and 0; named again, the
  pin moved 0.38 to 0.41 px a frame before and stood still all 12 frames after, or the 11 after
  the resume's first). The cure: 17 of 17 (`readings/r5/unit-head.txt`, `unit-cure.txt`). The
  critic's `critic4.test.ts` and round 3's `critic3.test.ts` beside Constellation's unit folder on
  the cure: 88 of 88 (`unit-cure-all.txt`); the critic's count dips end on index 5 and 0 with the
  drift armed, as a fresh load, and its `pinNode` to itself reads no still frame (0.62 to 0.53 px
  a frame after, against 0.59 to 0.62 before).
- Browser, `constellation-rerender.browser.test.ts` (commit 52), 24 new cells, light and dark,
  1440 and 390: the page takes its count and pin from its parent (the fixture's `set`, which
  replaces `reseed`):
  - the count dip, pinned 5 with count 10 → 3 → 10, with and without Reduce Motion: the field is
    replaced by three nodes, and ends on the index, node count and armed drift of a page loaded
    with those props, its anchor within a pixel of the load's (8 cells);
  - the node already pinned, named again mid-leg by `pinNode` or by `pinned` (`true`, then `0`):
    no more than two still frames in the 16 after, on the same leg (8 cells);
  - the same, named again while Reduce Motion holds the pin mid-leg: still while held, moving
    within four frames of Reduce Motion turning off, on the same leg (8 cells).

  Chromium: `de601cf13` 24 red (the dip ends at index −1 against the load's 5; named again
  mid-leg, 15 or 16 still frames of 16 against 0.20 to 0.82 px a frame before; under the hold,
  all 8 frames after the release still, where the leg ran 0.06 to 0.25 px a frame before); the
  cure 60 of 60. Playwright WebKit: `de601cf13` the same 24 red (15 or 16 of 16 still against
  0.21 to 1.08 px a frame; 8 of 8 still after the release against 0.06 to 0.31 px); the cure 60
  of 60 (`readings/r5/chromium-*.txt`, `webkit-*.txt`, summed by `tools/r5-summary.py`).
- The critic's `critic4.browser.test.ts` beside it, from the scratch tree's `tests/r5-critic/`:
  on the cure 20 of 20 in each engine (the count dip ends on node 5 with its drift armed when
  motion runs, as the load; `pinNode` to itself, 0 still frames of 16, 0.18 to 0.29 px a frame
  after in Chromium and 0.21 to 0.38 in WebKit); on `de601cf13` its count dip and `pinNodeSame`
  12 red in each engine (index −1; 15 or 16 still frames of 16).
- No consumer at origin/master, nor Home Assistant's `apx/ui-r18` at `97d8cf68b`, imports glass's
  Constellation or calls `pinNode` (`git grep`), so the cure changes no letter. One figure did
  change: Home Assistant's branch had moved to `97d8cf68b` (22:02 on the 8th), which pins 11.2.2,
  and its `@source` list, made again for 11.2.2, names 84 dist chunks, 18 of which are gone from
  the head's `dist/` (the letter said 24, read at `b617a8339` on 11.2.1). Its letter now says 18
  and names `useSpringMount-CbYuZalL.js`; it still imports `dist/collapsible.css`, so that line
  stands. SITES' opening paragraph says so.

## Round 4: the round 3 critic's item and notes, and their cures

Round 4 ran from 15:05. The cure is commit 45 with its unit cases and commit 46 with its browser
cells; the critic's notes are commits 47 to 49; the ratchet is commit 50. Each witness is red on
round 3's head (`80ec2eb80`: the cure's source, `readings/r4/fix-src.patch`, reversed and applied
back) and green on the head. The browser file was also read on round 2's head (`fb3bb470c`:
round 3's `readings/r3/fix-src.patch` reversed after it), where the tightened hold cells must
still be red.

1. **A pinned, drifting Constellation given a new seed or count kept the old field's drift.** The
   replacement in `render()` reseeded the nodes but left `field.pinnedDrift` as it was, with its
   anchor and the leg it was running; `pinNode` cleared the drift's wait (`nextAt`) but not its
   leg (`legStart`). **Cure (commit 45):** one step, `repin(index)`, sets `field.pinnedIndex` and
   clears the drift's `nextAt` and `legStart`, so the next stepped frame anchors the drift where
   the pin then stands, and the pin rests (`minIdle` plus up to `jitter`) before its first leg, as
   a load does. The replacement (with `-1` where the old index is past the new count), the
   `pinned` watch and `pinNode` each call it. A field replaced while held (a pause, a freeze,
   Reduce Motion) anchors on its first stepped frame after the hold, where the held frames drew
   the pin. This also cures the critic's note 1, `pinNode` during a leg, which v11.2.2 had too;
   the CHANGELOG says so. `dist/constellation.js` is 34 B shorter (commit 50). What matches a
   load is the field and the drift's anchor and rest; the legs after it draw from the seeded
   generator where the replacement left it, so with `wander` on (whose wait is not re-armed) or
   after other draws, their targets can differ from a fresh load's.
   **Witnesses:**
   - Unit, `Constellation.rerender.test.ts` (happy-dom, the real Canvas2D substrate and
     lifecycle), three cases:
     - `pinNode` 1.6 s into a 2.4 s leg: over 20 frames the new pin moves no more than the old
       pin's largest step before, its anchor is where it was pinned, and its own legs then run
       within `wanderFrac` of that place;
     - paused during a leg and given a new seed: the new field is drawn while held, and after
       `resume()` no step over 20 frames is larger than before, the anchor where the held frames
       drew the pin;
     - running and given a new seed: the drift's anchor equals a load's with that seed.

     Round 3's head: 3 red (`pinNode` 232.39 px in one frame and the paused reseed 704.25 px,
     against 0.38 to 0.41 px a frame before; the anchor at (778.13, 88.20) against a load's
     (66.95, 178.41)). The head: 3 green. The critic's `critic3.test.ts` beside them: its three
     cases red on round 3's head (245.78 px, 713.85 px, a 716.88 px anchor gap) and green on the
     head (0 px over the 4 frames after `pinNode` and the 3 after the resume; an anchor gap of 0);
     its other five cases green on both (`readings/r4/unit-r3head.txt`, `unit-cure.txt`).
   - Browser, `constellation-rerender.browser.test.ts` (commit 46), three cells beside the hold
     cells, light and dark, 1440 and 390, 12 cells:
     - a pin paused during a leg and given a new seed: the new field is drawn while held, and after
       `resume()` no step is over three times the largest before;
     - a running pin given a new seed: the drift's anchor is within a pixel of a page loaded with
       that seed;
     - a node pinned by `pinNode` during the old pin's leg: no step is over three times its own
       before, and its anchor is where it was pinned.

     Chromium: round 3's head 12 red (after the resume 1,278.2 px at 1440 and 352.9 px at 390,
     against 0.20 to 0.24 px and 0.07 to 0.08 px; the anchor 1,282.16 px and 354.13 px from a
     load's; the new pin 324.2 px and 180.4 px in one frame, against 0.18 px and 0.05 px); round 2's
     head the same 12 red; the head 36 of 36. Playwright WebKit: round 3's head 12 red (1,278.2 px
     and 352.9 px, against 0.42 to 0.44 px and 0.15 px; 1,282.16 px and 354.13 px; 343.2 px and
     187.2 px, against 0.18 px and 0.05 px); round 2's head the same 12 red; the head 36 of 36
     (`readings/r4/cbrowser-*.txt`, summed by `tools/r4-summary.py`).
   - The critic's `reseed.browser.test.ts` beside it, in both engines: round 3's head 8 red
     (1,281.5 px at 1440 and 353.7 px at 390 after the resume; the anchor 1,282.16 px and 354.13
     px from a load's), the head 8 green (0 px after the resume; the anchor's gap and the pin's
     gap from a load's both 0) (`readings/r4/critic-reseed-chromium-cure.txt`,
     `cbrowser-webkit-cure.txt`).
   - No consumer at origin/master passes `pinnedDrift` or calls `pinNode`, `pause()` or
     `resume()` (the round 3 critic's read), so no letter changes.

The critic's notes:
- **Below 30 frames a second the field's clock runs slow** (note 2; commit 49): a README
  paragraph says the clock moves by each stepped frame's time up to one 30 Hz frame, so below 30
  frames a second a leg and a rest take longer than their `durMs`, `minIdle` and `jitter`, as
  the nodes' own drift slows too; the CHANGELOG's sentence says "at most one 30 Hz frame a
  frame" and adds the slow pace. The cap is kept as it is: it is the shared 30 Hz step glass's
  own clocks take, and a looser one would move a parked pin further on its return.
- **"On 11.2.2,"** opens commit 41's sentence (note 3; commit 48, a correction, no amend).
- **The hold cells read the first three frames the pin moves after the release** (note 4;
  commit 47), still under three times its largest step before, and still ask that it moves.
  Round 2's head: 12 red in Chromium (88.5 to 89.7 px at 1440, 31.1 to 31.3 px at 390) and in
  WebKit (88.4 to 90.6 px and 31.1 to 31.9 px); the head 12 green in both.
- **`pinNode` during a leg** (note 1): cured by the same step (above).

## Round 3: the round 2 critic's two items, and their cures

Round 3 ran from 13:32. Each cure is a commit on top (40 to 42), with its witness red on round 2's
head (`fb3bb470c`; the cure's source, `readings/r3/fix-src.patch`, reversed and applied back)
and green on the head, then the ratchet (43) and the critic's note on the trigger (44).

1. **Constellation's `resume()` jumped a pinned node.** The drift read a leg's progress on the
   wall clock, `(now − legStart) / durMs`, and nothing moved the leg's start while the field was
   held. And `pause()` parks a Canvas2D field at once, with no held frame drawn, so `previousNow`
   kept the last stepped time and the first frame after a resume carried the whole held span in
   `deltaMs` as well: the comment "the first frame after a pause steps nothing" held only for a
   freeze. **Cure (commit 40):** the field keeps its own clock, `fieldNow`, which `stepField`
   gets in place of `render`'s `now`, so a pin's drift and the wander's waits (the only times the
   step keeps) run on it. It starts at the first stepped frame's `now` and advances between two
   frames that both step by `frameStep`, the 30 Hz cap glass's own clocks take. So it equals the
   wall clock until the first hold, stands still while the field is held (a pause, a freeze,
   Reduce Motion), and a park or a long frame moves it 33 ms at most. `pause()` and a freeze mark
   the hold (`previousNow = -1`). Commit 37's rebase reads `fieldNow`, the clock the step reads,
   where it read `performance.now()`. `render`'s `now` still reaches the ripples and
   `drawOverlay`, which are a site's wall clock.
   **Witnesses:**
   - Unit, `Constellation.rerender.test.ts` (the real Canvas2D substrate and rAF queue): a
     pause, a thawed freeze and a long frame (3 s with no frame), each 1.6 s into a 2.4 s leg,
     where it slows. The pin holds still while held; its largest step after is no larger than
     its largest before (the long frame: at most 33/16 of it); and it moves again. Round 2's head:
     3 red (8.42 px in one frame, to the leg's end, against 0.38 to 0.41 px before); the head 3
     green. The critic's `pause-drift.test.ts`: round 2's head 38.37 px after the resume and
     after the thaw, red; the head 0.38 px after the resume and 0.77 px over the two frames after
     the thaw, green.
   - Browser, `constellation-rerender.browser.test.ts`: the pin read on every frame across a
     1.2 s hold early in its leg and its release, by `pause()`, by `freeze` and by Reduce Motion
     turned on and off live (`page.emulateMedia`), light and dark, 1440 and 390, 12 cells. It
     holds still while held, and its largest step after is at most three times its largest
     before. Chromium: round 2's head 12 red (88.5 to 89.6 px in one frame at 1440, 31.1 to 31.6
     px at 390, against 0.07 to 0.22 px a frame before), the head 24 of 24. Playwright WebKit:
     round 2's head 12 red (89.7 px against 0.28 to 0.47 px at 1440, and the like), the head 24 of
     24 in test:browser.
   - Constellation's CHANGELOG entry gains the line: the drift and the wander's waits run on the
     field's own time, so a pinned node also runs its leg on after a `freeze` thaws, Reduce
     Motion turns off or a hidden tab comes back, where it jumped along its leg (v11.2.2 jumped
     there too: the critic's 38.38 px on a thawed freeze).
   - No consumer at origin/master pins a drifting node (`git grep` of `pinnedDrift` and
     `pinned` in atlas, value.js, keyframes, fourier, daraksha, gaggle and Home Assistant), so no
     letter changes.
2. **The CHANGELOG and Home Assistant's letter described 11.2.2's bottom sheet wrongly.**
   **Cure (commit 41 and SITES.md):** the CHANGELOG's shadow-root entry says a Dialog and a
   Sheet without detents appeared and left at once, and a detented Sheet slid in from its edge
   and back out at full opacity. The letter says Home Assistant's wide dialog appeared and left
   in one frame, and its phone sheet slid up from the bottom edge and back down at full opacity.
   Both are from the critic's v11.2.2 readings (`readings/critic-r2/ha-*-base.txt`: the phone
   sheet's tops 800, 757, 747 and on at opacity 1; the Dialog at one top, at opacity 1 from the
   first frame). A Sheet without detents takes the spring mount the Dialog takes, and a detented
   one the detent engine (`SheetContent.vue`); the witness read the right Sheet. Row 3's table
   below says the same.

The critic's notes:
- The trigger is back in the shadow-root witness's fade cells (commit 44): the Dialog, the right
  Sheet and the detented Sheet opened by a click on their trigger, light and dark, 1440 and 390,
  12 more cells (below).
- A detented Sheet whose clock does not resolve: booked ("Found at the landing").
- How Home Assistant flips, and the detented Sheet's line on glass's flip: written into Row 1's B1.
- The critic's two trees: deleted at 13:49 and logged in `DELETED.tsv`.

## Round 2: the critic's five items, and their cures

Each cure is a commit on top (34 to 37), with its witness red on round 1's head (`d4f549d19`,
"r1"), and where it applies on v11.2.2 ("base"), and green on the fix, in Chromium and Playwright
WebKit (`tools/r2-run.sh`, on `trees/r2`, a git archive of the head made its own git root, with
`src` set to each state's tree). Then the boot graph (38) and the ratchet (39) were measured again.

1. **Row 3: a surface opened with no trigger, or mounted open, did not fade in a shadow root.**
   At the open the content had not rendered, so the node the clock was read in (the content, else
   the trigger) was null for Home Assistant's markup, which has no trigger, and the clock came from
   the document, which holds none of glass's tokens in that form. **Cure (commit 34):** the node is
   the content, else the layer reka teleports it to: the `ConfigProvider`'s `teleportTo`, known from
   the content's setup (`useTeleportTarget`, `_shared/overlay/shadow-modal.ts`, which `useInShadow`
   now reads too). A detented Sheet's engine reads its fade's clock during its own setup when it
   mounts open; where the layer is made in that same render (the critic's fixture), nothing is
   known yet, so a sheet not drawn whose clock does not resolve waits at 0 for its first frame and
   reads the clock there. The trigger is no longer read for the clock.
   **Witness:** `shadow-root.browser.test.ts` opens the Dialog, the right Sheet and the detented
   Sheet three ways with no trigger: by `open` after mount, mounted open into a box already on the
   page (Home Assistant's sheet, `open = shallowRef(true)` in `tiles/sheet.ts` at `apx/ui-r18`), and
   mounted open in the render that makes the box and its layer. 36 fade cells (three surfaces,
   three ways, light and dark, 1440 and 390), each asserting at least 3 frames between 0.02 and
   0.98 and no one-frame step over 0.6, in and out. The critic's own witness
   (`tests/critic/shadow-bare.*`) was run on the fix as well.
2. **B1: the muted line lagged the plate on a turn to light.** **Cure (commit 35), by the dock's
   precedent:** under `:root[data-glass-scheme-flip]` the plate's legs (`--_plate-fade`: the level
   and the two muted carriers) take `0s`, so the inline list and the reduced-motion carve, which both
   read that list, take no time in the frame glass marks a flip. **Witness:**
   `sheet-flip.browser.test.ts` turns the scheme through glass's own dark mode (`useGlobalDark`, as
   `DarkModeToggle` does in keyframes' controls pane) and reads, each frame for 45 frames, the
   contrast of the muted line over its ground (the page, the scrim and the plate's fill at their
   opacities, composited on a canvas pixel) against the contrast its resting light ink has on that
   same frame's ground; no frame may read under it by more than 0.05. The ground may still turn;
   the ink may not lag it.
3. **B2: TextMark's warning never reached a site.** **Cure (commit 36):** the same gate, in a
   `try`; the gate lists its text and reads `src/` for any `import.meta.env.DEV`, `PROD` or `MODE`;
   the CHANGELOG's list and TextMark's README ("a site's development build says so") updated. The
   head's `dist/text-mark.js` holds `process.env.NODE_ENV !== "production" && console.warn("[TextMark]
   …")`.
4. **Row 3's dark cells were light.** **Cure (in commit 34):** the fixture puts `dark` on the box
   inside the shadow root (`glass-root dark`, as Home Assistant's `KitBox` does,
   `frontend/src/core/define.ts`), and every fade cell asserts the surface's `color-scheme` is
   `dark` in a dark cell and not in a light one.
5. **T-17's B1: a new `durMs` mid-leg jumped the pinned node.** **Cure (commit 37):** when
   `pinnedDrift.durMs` changes during a leg, the leg's start moves so `(now − legStart) / durMs`
   holds (`now` read with `performance.now()`, the clock `render` steps on), and the rest of the leg
   runs at the new pace. **Witness:** a mid-leg case in `Constellation.rerender.test.ts` (the
   share of the leg holds across the change, and the next frame's step is no larger than the
   steps before it), and the critic's `drift-dur.test.ts`.

The critic's notes:
- `deepActive()`'s comment names its callers now (in commit 34).
- The API lane's booked list has a home each (below, "Booked by the lanes, and where each goes").
- `dist/collapsible.css` and the reworded subjects of commits 16 to 18 stay the release seat's
  calls (below).
- MusicStaff throwing in a site's development build is the gate its comment intends and the
  CHANGELOG says so; no consumer read mounts one.

## The commits

Witness columns: "row" is the release with that fix's source patch reversed (red expected),
"fix" the release with it. Every reading is under `readings/`. "Lane" means the row's own tests,
written and witnessed in its lane (its LANDING), which pass in the head's full suite (below).

| # | Commit | Row | Witness | State |
|---|---|---|---|---|
| 1 | `686ce8f46` feat(command): CommandDialog re-emits and declares leave-finished | API G-RC1-4 | lane | landed |
| 2 | `98340fd8d` feat(types): the package root exports LeaveFinishedDetail and LeaveKind | API G-RC1-5 | lane | landed |
| 3 | `4f0c3655a` feat(tooltip): TooltipContent takes collisionPadding, default 16 | API M-18 | lane | landed |
| 4 | `c1012ff84` feat(tooltip): TooltipContent declares reference | API T-30 | lane | landed |
| 5 | `2676d4657` feat(dialog): the dialog family takes a scrim weight | API M-20 | lane | landed |
| 6 | `209e28901` fix(sheet): a light glass Sheet's muted inks hold in every scheme | API ruling's B1 | unit: `ModalOverlay.test.ts`, the carriers' rule not scoped to light, 1 red on the row, 17 of 17 on the fix (`b1/unit-*`). Browser: `sheet-flip.browser.test.ts`, dark to light under an open right, right-strong and detented light glass Sheet, with and without Reduce Motion, 45 frames, no frame under the resting alpha: Chromium 6 red, 6 green (`b1/flip-chromium-*`); WebKit 6 red, 6 green (`wk1/b1-flip-webkit-*`) | landed |
| 7 | `5e854c442` feat(fourier-field): data-unpainted and unpainted | API M-21 | lane | landed |
| — | M-23 `data-dock-reserve` | API M-23 | not applied (ORCH-LINES-10 item 1) | held for 12.0.0 |
| 8 | `6b7435031` feat(card): --type-card-title | API T-29 | lane | landed |
| 9 | `a3d049569` feat(card): Card's corner="room" | API M-17 | lane | landed |
| 10 | `c38fdb9cb` feat(dot-ring): DotRing on ./dot-ring and the root | API T-31 | lane | landed |
| 11 | `db1c892e1` feat(exports): ./alert, ./skeleton and ./accordion | API T-33 | lane | landed |
| 12 | `d857ad73f` docs(migration): the 7.0.0 section's three rows | API T-32 | lane | landed |
| 13 | `2267d3a3d` feat(pager-dots): the #count slot and --pager-text-ink | API O-336 | lane | landed |
| 14 | `cb0f99c1d` feat(dialog): ariaLabel on DialogContent and SheetContent | API M-19 | lane (`hidden-title.test.ts`) | landed |
| 15 | `c07f05e3f` fix(dev): development warnings read process.env.NODE_ENV | API ruling's B2 | `tests/gates/dev-warnings.test.ts` on a built `dist/`: red on the row's build (no warning text in dist, `b2/gate-row.txt`, `b2/dist-row.txt`), green on the fix's (`b2/gate-fix.txt`; each warning's text and its gate in its own chunk, `b2/dist-fix.txt`); the seven unit files that cover them, 82 of 82 on the fix (`b2/unit-fix.txt`). On the head's build: passes in the full suite | landed |
| 16 | `ab0cb4d2a` "Sweep 5 (minor): the search engine's floor, word starts" | API Sweep 5 | lane | landed; message below |
| 17 | `f64de76dd` "G-CH-1 (minor): Command filters and ranks its rows with the" | API G-CH-1 | lane | landed; message below |
| 18 | `557fce23a` "G-CH-2 (minor): CommandList's rows glide to their new rank," | API G-CH-2 | lane | landed; message below |
| 19 | `6f968b632` chore(command): the list-size comment, "moves at once" | API ruling's note | none (a comment) | landed |
| 20 | `2ba6f063e` feat(text-mark): TextMark and its three utilities, on ./text-mark | T-17 W-B.16 | lane | landed |
| 21 | `e79edca1f` feat(depth): depth.css; the precepts take depth and parallax | T-17 W-B.19 depth, and the precepts gitlink | lane | landed; gitlink `docs/precepts` at `af883ee54` |
| 22 | `2beeebaeb` feat(demo): the front page's depth title and the Depth composition | T-17 W-B.19 demo | lane (its boot-graph hunk is commit 29) | landed |
| 23 | `32e1b8e06` feat(motion-core): useScrollProgress takes scroller | T-17 O-388 (e) | lane | landed |
| 24 | `dae47f195` feat(aurora, blob, fourier-field): a new config is taken over frames | T-17 O-375 L3 | lane | landed |
| 25 | `70b10e486` feat(constellation): every prop reaches the running field, pause() and resume() | T-17 O-375 L1 | lane | landed |
| 26 | `e747eb2bb` fix(constellation): a behaviour prop acts on a change of its value | T-17 ruling's B1, and its notes 1 and 2 | unit: `Constellation.rerender.test.ts` (4: the drift through an equal re-render, new drift numbers on the running drift, a pin through an equal re-render and a new `pinned`, a seeded live count change against a fresh load) and `reducedDuringPause.test.ts` (1): 5 red on the row, 5 green (`t1/unit-*`). Browser: `constellation-rerender.browser.test.ts`, a parent passing the demo's inline objects and re-rendering on a ceiling change, light and dark, 1440 and 390, the drift with motion and the pin with and without Reduce Motion: Chromium 12 red (the node stops dead, its anchor moves, the pin goes to node 0), 12 green (`t1/browser-chromium-*`); WebKit 12 red, 12 green (`wk1/t1-constellation-webkit-*`) | landed |
| — | G-C1-5, the note on a zeroed floating blur | T-17 | a CHANGELOG entry only, in commit 28 | landed |
| 27 | `4729d3201` fix(shadow-root): clocks and focus reads outside the dock | ORCH-LINES-10 item 8 | `shadow-root.browser.test.ts` (below) | landed; its Sheet fault is fixed by commit 32 |
| 28 | `c6b8e6b40` chore(release): 11.3.0, version and CHANGELOG entry | the work | `consumer-prose.test.ts` 6 of 6; the register lint | landed |
| 29 | `ebe05c3ef` test(boot-graph): 503 -> 505 KiB; the assembled 11.3.0 reads 516,989 B | the work | the gate on the head's demo build: 14 of 14 | landed |
| 30 | `2e619d85f` chore(build): bundle-ratchet rebind 3284202 -> 3349383 | the work | `npm pack` of the committed tree's build; verify:package (below) | landed |
| 31 | `96c8b11a3` docs(changelog): a page with no replacement for process.env.NODE_ENV logs MusicStaff's line | the work | `consumer-prose.test.ts` 6 of 6 | landed |
| 32 | `85247b764` fix(sheet): a Sheet mounted open under Reduce Motion renders | row 3's regression | `sheet-open-reduced.test.ts` (a right and a bottom Sheet mounted open under Reduce Motion): 2 red on the head before it (`ReferenceError: Cannot access 'contentAnchorEl' before initialization`), 2 green (`s2/unit-*`); the API lane's `plateLive` and `plateOff` right-Sheet cells under Reduce Motion, which threw on `2e619d85f` in Chromium (`probes/api-chromium-*-rm.json`), read again on the head (below) | landed |
| 33 | `d4f549d19` chore(build): bundle-ratchet rebind 3349383 -> 3349366 | the work | `npm pack` of the committed tree's build: the Sheet's chunk 17 B shorter | landed |
| 34 | `11f73c135` fix(shadow-root): a Dialog and a Sheet opened with no trigger read their fade's clock in the layer they teleport to | row 3, the critic's items 1 and 4 | `shadow-root.browser.test.ts`, 64 cells: Chromium fix 64 of 64, r1 20 red (the detented Sheet all three ways, the Dialog and the right Sheet opened by `open`, each in 4 cells), base 56 red (the 36 fades, the reveal and four focus reads) and the 8 control cells green; Playwright WebKit the same: fix 64 of 64, r1 the same 20 red, base the same 56 red (`readings/r2/*-witness.txt`) | landed |
| 35 | `b1b638e77` fix(sheet): on a scheme flip glass marks, a plate's level and muted inks change with the plate | the critic's item 2 | `sheet-flip.browser.test.ts`, 6 cells: Chromium fix 6 of 6, r1 6 red, base 6 green; Playwright WebKit the same: fix 6 of 6, r1 6 red, base 6 green | landed |
| 36 | `0a89fc64f` fix(text-mark): TextMark's development warning reads process.env.NODE_ENV | the critic's item 3 | `dev-warnings.test.ts`: its source check red on r1 (`TextMark.vue`), green on the fix; its dist check green on the head's build, TextMark's text in `dist/text-mark.js` behind the gate | landed |
| 37 | `fb28b7742` fix(constellation): a new pinnedDrift durMs runs the running leg on from where it stands | the critic's item 5 | `Constellation.rerender.test.ts`'s mid-leg case: r1 red (the share of the leg 0.50 → 0.33 at the change), fix green; the critic's `drift-dur.test.ts` on the fix: the step after the change 0.41 px against 0.59 to 0.62 before (12.72 px on r1) | landed |
| 38 | `937a1127f` test(boot-graph): 505 -> 506 KiB; the head reads 517,246 B | the work | the gate on the head's demo build: 14 of 14 | landed |
| 39 | `fb3bb470c` chore(build): bundle-ratchet rebind 3349366 -> 3350682 | the work | `npm pack --dry-run` of the committed tree's build, file by file against round 1's head built in `trees/r2` (`readings/r2/ratchet-diff.txt`); verify:package (below) | landed |
| 40 | `5bcc6100a` fix(constellation): a pinned node's drift runs on the field's own clock, so resume() and a thawed freeze run its leg on from where it stood | round 2 critic's item 1 | unit, `Constellation.rerender.test.ts`'s pause, thawed-freeze and long-frame cases: round 2's head (the source reversed) 3 red, the head 3 green; the critic's `pause-drift.test.ts` 2 red (38.37 px), 2 green (0.38 and 0.77 px) (`readings/r3/unit-row-verbose.txt`, `unit-fix-verbose.txt`) | landed |
| 41 | `2f25c0104` docs(changelog): in a shadow root on 11.2.2 a detented Sheet slid in and out under Reduce Motion; a Dialog and a Sheet without detents appeared and left at once | round 2 critic's item 2 | the critic's v11.2.2 readings (`readings/critic-r2/ha-*-base.txt`); `consumer-prose.test.ts`; the register lint | landed |
| 42 | `df1c22412` test(constellation): a pin held by pause(), a freeze or Reduce Motion runs its leg on from where it stood, in a real engine | round 2 critic's item 1 | `constellation-rerender.browser.test.ts`, 12 new cells: Chromium round 2's head 12 red (88.5 to 89.6 px at 1440, 31.1 to 31.6 px at 390), the head 24 of 24; Playwright WebKit round 2's head 12 red (89.7 px at 1440 and the like), the head 24 of 24 (`readings/r3/cbrowser-*`) | landed |
| 43 | `c7d8cadd4` chore(build): bundle-ratchet rebind 3350682 -> 3350705 | the work | `npm pack --dry-run` of the committed tree's build against round 2's listing: +23 B, `dist/constellation.js` alone (`readings/r3/ratchet-diff.txt`); verify:package (below) | landed |
| 44 | `80ec2eb80` test(shadow-root): the fade cells open each surface by its trigger as well | round 2 critic's note | `shadow-root.browser.test.ts`, 12 more cells (below) | landed |
| 45 | `7ea720d8b` fix(constellation): a new pin, or a new field under it, starts the pin's drift afresh where it stands | round 3 critic's item 1 and note 1 | unit, `Constellation.rerender.test.ts`'s three cases (`pinNode` during a leg, a paused reseed and resume, a running reseed against a load): round 3's head 3 red (232.39 px, 704.25 px, the anchor 717 px off), the head 3 green; the critic's three `critic3.test.ts` cases red (245.78 px, 713.85 px, 716.88 px) and green (0, 0, 0) (`readings/r4/unit-*`) | landed |
| 46 | `978ff5e4e` test(constellation): a new seed under a pinned drift, paused or running, and pinNode during a leg, in a real engine | round 3 critic's item 1 | `constellation-rerender.browser.test.ts`, 12 new cells: Chromium and Playwright WebKit each, round 3's head 12 red (1,278 px and 353 px after the resume, the anchor 1,282 px and 354 px from a load's, the new pin 324 to 343 px and 180 to 187 px), round 2's head 12 red, the head 36 of 36; the critic's `reseed.browser.test.ts` 8 red and 8 green in each (`readings/r4/cbrowser-*`) | landed |
| 47 | `f0f1c39c0` test(constellation): a hold cell judges the first three frames the pin moves after the release | round 3 critic's note 4 | the 12 hold cells: round 2's head 12 red in each engine (88.4 to 90.6 px at 1440, 31.1 to 31.9 px at 390), the head 12 green | landed |
| 48 | `4902ce608` docs(changelog): the shadow-root entry's sentence on how a Dialog and a Sheet moved before says it was 11.2.2 | round 3 critic's note 3 | `consumer-prose.test.ts`; the register lint | landed |
| 49 | `540e897ae` docs(constellation): below 30 frames a second the field's own clock runs slow, so a drift leg and its rests take longer than their ms | round 3 critic's note 2 | the critic's pace reading on the head (`unit-cure.txt`: 3,650 ms a leg and 1,950 ms a rest at 50 ms a frame); the register lint | landed |
| 50 | `de601cf13` chore(build): bundle-ratchet rebind 3350705 -> 3350671 | the work | `npm pack --dry-run` of the committed tree's build against round 3's listing: -34 B, `dist/constellation.js` alone (`readings/r4/head/ratchet-diff.txt`); verify:package (below) | landed |
| 51 | `ec93dde78` fix(constellation): a count that dips below the pin keeps it, and the node already pinned, named again, keeps its leg | round 4 critic's items 1 and 2, and note 1 | unit, `Constellation.rerender.test.ts`'s six cases (the count dips, pinned 5 with 10 → 3 → 10 and `true` with 24 → 0 → 24, against a load; the same node named again by `pinNode` and by `pinned`, running and paused): `de601cf13` 6 red (index −1 against 5 and 0; 12 still frames of 12, or 11 after the resume's first), the head 17 of 17; the critic's `critic4.test.ts` and `critic3.test.ts` with Constellation's unit folder, 88 of 88 (`readings/r5/unit-*`) | landed |
| 52 | `659ce29c0` test(constellation): a count below the pin and back, and the node already pinned named again, in a real engine | round 4 critic's items 1 and 2 | `constellation-rerender.browser.test.ts`, 24 new cells: Chromium and Playwright WebKit each, `de601cf13` 24 red, the head 60 of 60; the critic's `critic4.browser.test.ts` 12 red on `de601cf13` and 20 of 20 on the head in each (`readings/r5/chromium-*`, `webkit-*`) | landed |
| 53 | `20a46669c` docs(constellation): a count below the pin pins no node until it grows back, and the node already pinned, named again, keeps its leg | round 4 critic's item 1 (the three lines it named) | the CHANGELOG's Constellation entry and the README's paragraph, `pinNode` row and `pinnedIndex` row; `consumer-prose.test.ts` in the full suite; the register lint | landed |
| 54 | `14698ffe7` chore(build): bundle-ratchet rebind 3350671 -> 3350697 | the work | `npm pack --dry-run` of the committed tree's build (at `20a46669c`, whose package files equal the head's) against round 4's listing: +26 B, `dist/constellation.js` alone (`readings/r5/head/ratchet-diff.txt`); verify:package at the head, the ratchet equal (below) | landed |

Every row applied over the head three-way (`tools/apply-row.sh`, CHANGELOG.md and
`boot-graph.test.ts` left out), so no row was re-cut. The two hand merges the rulings name are
commit 28 (one 11.3.0 section above 11.2.2's, which stays as published) and commit 29 (11.2.2's
note kept, the lane's block after it, and the assembled reading added).

### Three commit messages to reword

Commits 16 to 18 took their lane patches' subject lines, cut at the first line and carrying the
lane's ids. I did not amend them (the brief forbids amending a commit on the branch). Their
content is the lanes' rows exactly. If the release seat rewords them before the push, the
subjects are:
- `ab0cb4d2a` feat(search): a match holds on to a word's start or a run of letters, and each word of a query finds its own field
- `f64de76dd` feat(command): Command filters and ranks its rows on the text they draw, and marks the matched letters
- `557fce23a` feat(command): a row that stays glides to its new rank, and a shrinking list holds its size until what leaves has faded

Commit 30's group figures are rounded and three are off; the exact sums, from
`readings/head/ratchet-by-name.txt`: Command and search +22,769 B; the substrates and
Constellation +10,834 B; the alert, skeleton, accordion and dot-ring doors +12,227 B; TextMark
and depth +12,280 B; the scroll reader +1,944 B; MIGRATION, README and package.json +3,220 B;
the rest +1,907 B net (the overlays' scrim, title and focus reads, the development warnings,
Card, PagerDots and Tooltip, less code that moved between chunks). The total, +65,181 B in 25
more files, is exact.

## Row 1: the API lane, and its ruling's two fixes

Landed as LANDING.md's rows list them, in order, M-23 held out (ORCH-LINES-10 item 1, the
ruling's added line of 2026-12-08). Row 18 (the CHANGELOG) went into commit 28 and row 19 (the
boot ceiling) is superseded by commit 29.

**B1, the muted-ink carriers** (commits 6 and 35). `--_plate-muted` and `--_plate-muted-strong`
take the on-glass inks on `:where([data-slot="sheet-content"][data-surface="glass"])` with no
scheme scope; the light-only rule keeps the `--muted-foreground` pointers and the strong seat
(commit 6). That stopped the blank but left the line tweening from the dark scheme's light ink
while the plate turned in frame 1, which round 1's witness, reading alpha, could not see. Commit
35 gives the plate's legs no time in the frame glass marks a flip, so the right Sheet's line
changes with its plate. A detented Sheet's fill keeps its own `background-color` tween, so its
line reads 3.86:1 rising to 4.45:1 over the flip, as on v11.2.2 (the round 2 critic's note).
Read as contrast (the witness's ground: page, scrim, plate; the critic's: page and plate),
45 frames at 1440, with and without Reduce Motion (`readings/r2/*-flip-read.json`,
`tools/r2-summary.py`):

| Light glass Sheet, glass's flip | v11.2.2 | r1 (`d4f549d19`) | The head |
|---|---|---|---|
| right, default | 1.52 from frame 1 \| 4.62 | 2.24 at frame 1, down to 1.01, 10 or 11 frames under the resting ink \| 1.36, 8 to 9 frames under 2:1 | 1.52 from frame 1 \| 4.62 |
| right, strong | (no weight on v11.2.2) 1.52 \| 4.62 | 5.25, down to 1.07, 14 frames under \| 1.36, 6 to 7 under 2:1 | 6.22 from frame 1 \| 9.75 |
| detented | 3.86 rising to 4.45 (4.45 under Reduce Motion) | 1.14 or 1.31, 14 or 15 frames under \| the same | 3.86 rising to 4.45 (4.45 under Reduce Motion), as v11.2.2 |

These are Chromium's. WebKit's agree to the second decimal but for the strong Sheet's rest, 6.32
and 9.81 (`readings/r2/webkit-summary.txt`). The detented Sheet's rise from 3.86 is its own
fill's tween (the `[data-detents]` list's `background-color` leg), on v11.2.2 as on the head.

Not cured, for a ruling: a flip a site makes with its own switch carries no mark, and there the
line still lags as on r1 (the same rows of the summary, "site"). Every consumer read flips
through glass's `useGlobalDark` (atlas's dashboards, value.js, keyframes, fourier, daraksha) but
for sci-report's `dashboards/main.ts`, which sets the class at boot. Home Assistant sets its own
`dark` on its box inside the shadow root, with no mark; its light sheets are opaque, so the
carriers do not apply there. Whether the carriers should
tween on anything but a change of weight is the owner's question below.

The witness's ground puts the default-weight right Sheet's muted line at 1.52:1 at rest in light on
the fixture's white page under the 50 % scrim, on v11.2.2 as on the head: the lane's booked "light
glass Sheet at the default weight under the text floor" (below). Without the scrim in the ground,
as the critic read it, the same line reads 4.62:1.

**B2, the development warnings** (commits 15 and 36). Each warning sits behind
`process.env.NODE_ENV !== "production"`, which Vite's library build leaves in place, inside a
`try`, so a page bundled with no replacement neither throws nor warns. The four DEV reads the
ruling names take the gate their comments intend:
- Button's retired-prop warning: `console.error` in a site's development build.
- The second-title warning (DialogContent, SheetContent): once per surface.
- Slider's nameless thumb: `console.warn` on mount.
- Timeline's non-monotone `at`: `console.warn`.
- MusicStaff's `clef` in loading mode: thrown in a development build, `console.error` in a
  production one, as its source had it ("loud in DEV"). No consumer at the commits read mounts
  a MusicStaff.
- TextMark's host that is not an inline box: `console.warn` (commit 36; TextMark landed after
  commit 15 with `import.meta.env.DEV`, which the library build replaced with false). The gate now
  reads `src/` for any `import.meta.env` mode, which its dist check could not see.

The four consumers' bundlers, read at origin/master: value.js (Vite ^8.0.13), keyframes.js (Vite
^8.0.16), fourier's `web/` (Vite ^7.3.6) and daraksha (Vite 7.3.6) build their apps with Vite,
which replaces `process.env.NODE_ENV` in a production build. In development, Vite's dependency
optimizer pre-bundles glass-ui from `node_modules` with `process.env.NODE_ENV` defined as
"development"; none of the four excludes glass-ui from it, and none source-resolves it. atlas
(sci-report) builds with Vite too. The README, the CHANGELOG and value.js's note now say "a
site's development build".

**The ruling's notes.** The list-size comment now says a growing list "moves at once" (commit
19). Booked for the cut, and not built: under Reduce Motion a shrinking list's last step is one
frame (v11.2.1 takes the whole change in frame 1), and the final-sigma case beside a dotted
capital I.

## Row 2: T-17, and its ruling's fix

Landed as its LANDING's rows list them; G-C1-5 is a CHANGELOG entry only. The CHANGELOG went
into commit 28 and the boot ceiling into commit 29.

**B1, Constellation's behaviour watch** (commits 26 and 37). The watch now takes one string per
prop (`JSON.stringify` of its value), so it runs only when a value changes, and a parent that
renders again with equal objects changes nothing. New `pinnedDrift` numbers are written onto the
running drift (its anchor and its leg kept); turning the drift on or off replaces it.
`pinnedIndex` is set only when `pinned` changes, and then the drift re-arms its anchor on the new
node. A new `durMs` written mid-leg moved the node to another point of its leg in one frame (the
critic's item 5); commit 37 moves the leg's start with it, so the share of the leg run so far
holds. `wanderFrac`, `minIdle` and `jitter` act at the next leg and the next rest, so they need
nothing. A hold jumped the node the same way (round 2's critic): commit 40 runs the drift and the
wander's waits on the field's own clock, which stands still while the field is held, and commit
37's rebase reads that clock (Round 3, above). A new seed or count under a pinned drift kept the old field's
anchor and leg, and `pinNode` kept the old pin's leg (round 3's critic): commit 45 re-pins in one
step, as a load does, from the replacement, the `pinned` watch and `pinNode` (Round 4, above).

**Its notes.**
- A seeded field's live count or seed change reseeds from a fresh generator made from the seed at
  the replacement, so it is the field a load with those props shows (built, witnessed).
- Reduce Motion switched on while a pause eases calls `parkHolding()` (built, witnessed).
- LANDING's line that HandMark "names TextMark as its successor" is corrected: HandMark's files
  are untouched; only the CHANGELOG names TextMark as its successor.

Booked, not built: a held frame drops the pointer layer in one frame (the same on the base), and
FourierField's stop count could take its figure fade.

**The precepts.** `precepts.patch` (sha256 `396fff87…`) applied on precepts' main at `576ef9d`,
which was origin/main after a fetch, with a clean tree. Committed in
`/Users/mkbabb/Programming/glass-ui/docs/precepts` as `af883ee54` ("Depth and parallax, spent once
where they mean something", 3 files, +32 −2), on main, one commit ahead of origin/main. The
gitlink on release/11.3.0 points at it, in commit 21 with the depth sheet, written to the index
(`update-index --cacheinfo`), since the worktree's `docs/precepts` is an empty, uninitialised
directory. Nothing is pushed. master's gitlink still names `576ef9d`, so the main checkout shows
`docs/precepts` as moved until the release merges.

The push order for the release seat, as 11.2.0's release did it (`final-1120/RECORD.md`, "The
precepts"):
1. `git -C /Users/mkbabb/Programming/glass-ui/docs/precepts push origin main` (`af883ee54`,
   a fast-forward from `576ef9d`), and check `git -C … rev-parse origin/main` reads it;
2. then the release branch and its tag;
3. then `git -C /Users/mkbabb/Programming/precepts pull --ff-only` in the local clone.

## Row 3: the shadow-root reads outside the dock (ORCH-LINES-10 item 8)

**The clocks.** `useSpringMount` takes `within` (a node, read at each open and close), passed to
`readExitClock`; DialogContent passes its plate or, before the plate renders, the layer reka
teleports it to (the `ConfigProvider`'s `teleportTo`, an element, else the document), and
SheetContent the same (commit 34; round 1 named the trigger, which Home Assistant's sheet does not
have). The sheet's engine (`SheetSlide.within`, internal) reads the Reduce Motion fade's clock
there, and a detented sheet mounted open in the render that makes its layer waits at 0 for its
first frame and reads it then. `useElementMorph` reads the leave's clock in the element it
animates.

**The focus reads.** `deepActive()` (`_shared/focus.ts`, its comment naming its callers since
commit 34) now serves `returnFocusQuietly`,
`useLeavingPopper` (its opener, `lost()` and the reopen's hand-back), DialogContent's and
SheetContent's hand-off at the close, Tabs' roving reset, the Slider's quiet press and its key
refocus, and PagerDots' window recompute. `holdsFocus` keeps its own walk (it asks at each
level). A sub-menu's row is looked up in its own tree rather than the document. Not in this row,
and still reading `document.activeElement`: DataTable's row focus and ExpandableContainer's
(neither is named in item 8).

**The witness** (as round 2 left it). `tests/components/_shared/shadow-root.browser.test.ts`, its
page `shadow-root.fixture.ts`: glass in an open shadow root in Home Assistant's form (every sheet
on the page disabled on the document, `@property` rules on the document, the rest adopted by the
shadow root alone with each bare `:root` rewritten to `:root,:host`), a box in the shadow root
that carries `dark` in a dark cell, overlays teleported to a layer inside the box. Light and dark,
1440 and 390: 16 witnesses in four cells each, 64 cells, and from commit 44 the three surfaces
opened by their trigger as well, 76 cells.

| Witness | 11.2.2 | r1 (`d4f549d19`) | The head |
|---|---|---|---|
| A Dialog under Reduce Motion fades in and out (3 or more frames between, no one-frame step over 0.6), dark resolving `color-scheme: dark`: opened by `open` with no trigger | red: opacity 1 from the first frame | red | green |
| the same, mounted open into its box (Home Assistant's sheet) | red | green | green |
| the same, mounted open with its box | red | green | green |
| the same, opened by its trigger (commit 44, read on the head only) | | | green |
| A right Sheet, the three ways | red: opacity 1 from the first frame | red opened by `open`, green mounted open | green |
| A detented Sheet, the three ways | red: it travels in from its edge and back out at full opacity, over more than 20 frames (the critic's round 2 reading) | red all three | green |
| The right and the detented Sheet opened by their trigger (commit 44, read on the head only) | | | green |
| A reveal from a second trigger: the shown plate leaves over frames | red: the plate jumps to 0 at the new trigger | green | green |
| A popover opened with no trigger, closed by Escape: focus back on its opener | red: focus on `body` | green | green |
| Manual Tabs: the focused tab stays the tab stop when the selection changes | red: the stop jumps to the selected tab | green | green |
| A pressed Slider thumb drops its ring; a key brings it back | red: the ring stays through the press | green | green |
| A PagerDots dot that leaves the window hands focus to the current dot | red: focus on `body` | green | green |
| A menu closed by Escape: focus back on its trigger (control) | green | green | green |
| A Dialog closed by Escape: focus back on its trigger (control) | green | green | green |

Readings (`readings/r2/`): Chromium base 56 red and 8 green, r1 20 red and 44 green, round 2's head
64 of 64 (`chromium-*-witness.txt`); Playwright WebKit the same: base 56 red and 8 green, r1 20 red
and 44 green, round 2's head 64 of 64 (`webkit-*-witness.txt`). Round 3's head, with the trigger
cells: 76 of 76 in Chromium (in `readings/r3/head/test-browser-chromium.txt`) and in WebKit
(`readings/r3/head/shadow-root-webkit.txt`). The trigger cells were not read on v11.2.2 or r1 in
this file; the round 2 critic read a Dialog and a detented Sheet opened by their trigger green on
round 2's head in both engines (`readings/critic-r2/ha-*-cure.txt`). The
critic's own witness on the head, the three surfaces opened by `open` and mounted open, both
widths, its two labelled schemes: every open and close fades in both engines, 5 to 17 frames
between in Chromium and 7 to 9 in WebKit, no step over 0.25 (`*-fix-critic-shadow-bare.json`,
summarized in `*-summary.txt`).

Round 1's readings of the same file, before these modes and with the dark cells light, stand in
`s1/` and `wk2/`: 40 cells, 32 red on v11.2.2, 40 green on round 1's head.

**A regression in this row, found and fixed at the landing.** The Sheet named its node for the
clock through a function written before the anchor's `ref` was made. A Sheet that mounts already
open under Reduce Motion reads its clock during its own setup, so the setup threw
(`Cannot access 'contentAnchorEl' before initialization`) and the Sheet never rendered. The row's
witness opens its sheets after mounting, so it did not meet this; the API lane's `plateLive` and
`plateOff` probes mount theirs open, and their four right-Sheet cells under Reduce Motion threw on
`2e619d85f` in Chromium, light and dark (`readings/probes/api-chromium-*-rm.json`). Commit 32 makes
the `ref` first and adds `sheet-open-reduced.test.ts`; commit 33 rebinds the ratchet for the
Sheet's chunk, 17 B shorter. The Dialog names its plate through `resolveContentEl`, which is made
before its spring mount, and its cells read clean on both heads.

Two of the focus reads have no case that differs: the Dialog's and Sheet's hand-off at the close
and `returnFocusQuietly` already asked `holdsFocus`, which walks the shadow roots, and a focus the
plate drops lands on the document's body in both engines either way. They take the deep reader
for one reading of the focused element; the Dialog control above reads them.

## Row 4: R70-5, a token for the Slider's liquid fill (ORCH-LINES-10 item 9)

Nothing to build. The Slider's fill already has its own token: `--slider-range-bg` paints the
fill and the loupe's fill (`slider/styles.css`, `--liquid-fill-tint:
var(--slider-range-bg, var(--slider-fill-ink))`), wins over the default in both themes, and has
had its README line since 11.0.2 (README.md: "A Slider's colours have tokens of their own:
`--slider-range-bg` paints the fill…"). `liquid-fill.tint-tween.browser.test.ts` and
`tests/styles/slider-thumb-bg.test.ts` pin it. `--glass-capsule-warm` is shared by the capsule,
the overlay plates and the segmented tabs, so it is the wrong knob for the Slider alone.
sci-report's letter says so (SITES.md). Nothing goes to the next minor for it.

## The work

- **Version and CHANGELOG** (commit 28): `package.json` and `package-lock.json`'s root at 11.3.0;
  `## 11.3.0 — 2026-12-08` above 11.2.2's section, which stays as published. From the lanes'
  `CHANGELOG-11.3.0.md` drafts as their rulings correct them: the reserve's entry and the
  deprecation sentence go with M-23; the second title says "a site's development build";
  Constellation's entry says a re-render with equal objects changes nothing and a live reseed is
  the load's field; the loop's entry names a Reduce Motion turn during a pause. Added: a list of
  the defaults a site sees change, the shadow-root entry (with `useSpringMount`'s `within`) and
  the development warnings' entry. Grouped by what a site sees. The register lint finds nothing.
  Round 2's commits carry their own lines: the shadow-root entry names the three ways a surface
  opens and the layer it is read in (34), the warnings' list adds TextMark (36), and
  Constellation's entry says a new `durMs` runs the leg on from where it stands (37). Round 3's:
  Constellation's entry says its drift and the wander's waits run on the field's own time (40),
  and the shadow-root entry says what 11.2.2's surfaces did, a detented Sheet sliding (41). The
  register lint finds nothing in the 11.3.0 section.
- **The boot graph** (commit 29): the fresh `dist-demo/` at the version commit reads 58 + 1 = 59
  files and 516,989 B (516,985 B at the head, after commit 32). 11.2.2's 503 KiB ceiling (515,072 B) does not hold it; T-17's 505 KiB (517,120 B)
  does, with 131 B to spare, so the rebind is T-17's own, with its reason, plus the assembled
  reading: 202 B and one file over the two lanes' rows together (T-17's `both1122`, 516,787 B in
  58 files). The one file is the shared focus module (356 B), which six more components import
  now, so it splits into a chunk of its own. Nothing was slimmed at the cause: the depth preload
  lists are what puts the Blob beside its words (T-17's reason), and the focus module is shared
  code now, not new code. 131 B of room is little: the dock-redesign minor rebinds on its own tree.
  Round 2 (commit 38): the head's demo build reads 58 + 1 files and 517,246 B, 126 B over 505 KiB.
  Round 1's head, built in `trees/r2`, reads 516,985 B in the same files
  (`readings/r2/eager-*.txt`): the 261 B are the shadow-root cure's own code in the entry, which
  carries the Dialog's and Sheet's content (+170), and in the shared overlay chunk (+91). They are
  what makes a surface opened with no trigger fade, so nothing was slimmed; the ceiling goes to
  506 KiB (518,144 B), 898 B over the graph, with that reason in the gate's notes. Round 3: the
  head's demo build reads the same 58 + 1 files and 517,246 B, file for file
  (`readings/r3/eager-head.txt` against `readings/r2/eager-fix.txt`), since Constellation's chunk
  is not eager; no rebind.
- **The ratchet** (commits 30 and 33): `npm pack --ignore-scripts` of the committed tree's build:
  3,349,383 B in 954 files at `2e619d85f` against 11.2.2's published 3,284,202 B in 929 (the
  registry tarball, which equals the old datum), read file by file in
  `readings/head/ratchet-diff.txt` and by name in `ratchet-by-name.txt`; then 3,349,366 B in 954
  files at `d4f549d19`, after commit 32 (`readings/head2/npm-pack.txt`). Round 2 (commit 39):
  3,350,682 B in 954 files at `fb28b7742`, the last commit that changes the package, against
  3,349,366 B for round 1's head built in `trees/r2` (which reproduces its datum exactly), +1,316 B
  file by file: the Sheet's chunk +270, the Dialog's +2, the shared overlay chunk +123 and the
  shadow-modal declaration +324 (`useTeleportTarget`), the dialog sheet +171 (the flip rule),
  `text-mark.js` +177, `constellation.js` +167, the focus declaration +82 (its comment)
  (`readings/r2/ratchet-diff.txt`). Round 3 (commit 43): 3,350,705 B in 954 files for the build
  of `df1c22412`, the last commit that changes the package, against round 2's listing
  (`readings/r2/npm-pack-dry.json`), +23 B, all in `dist/constellation.js`: the field clock and
  the hold `pause()` marks (`readings/r3/ratchet-diff.txt`).
- **regen-exports**: exact reproduction, 75 of 75 export keys, 68 JS subpaths, no drop and no add
  (`readings/head/regen-exports.txt`; at round 2's head and at round 3's, the same,
  `readings/r2/head/regen-exports.txt`, `readings/r3/head/regen-exports.txt`).
- **The roster and the surface.** `.published-roster` 292 → 295 entries: 246 theme rows
  unchanged, 46 → 49 utilities (`mark-underline`, `mark-highlight`, `mark-clear`). The package's
  exports 70 → 75 keys and typesVersions 63 → 68: `./accordion`, `./alert`, `./dot-ring`,
  `./skeleton`, `./text-mark`. The root's runtime surface gains `DotRing` and `fuzzyMatch`
  (`public-surface.spec.ts` lists both, and `/command`'s exact list gains `fuzzyMatch`); its type
  surface gains `LeaveFinishedDetail`, `LeaveKind`, `DialogScrim` and `CardCorner`. The build
  projects 69 public declaration entries. New public options with no new export:
  `useSpringMount`'s `within`, `useScrollProgress`'s `scroller` and `enabled`,
  `AuroraInstance.settling`, the props and tokens the CHANGELOG lists. M-23 being held out,
  nothing in the dock's names changes, so its bound stays at 79, under 80. Round 2 adds no export
  and no public option: `useTeleportTarget` is internal (`_shared/overlay`), though its
  declaration ships in `dist/` as every internal module's does. Round 3 adds none either: the
  field clock is private to `useConstellation`, and the roster reads 295 of 295.

## Reading the head (`14698ffe7`)

Round 5 read the head with `tools/r5-head.sh` in the release worktree (each step under the seat
lock, `tools/r5-step.sh`, and its own guarded call: the build, `npm pack`, typecheck and the demo
build 00:21 to 00:23 at `20a46669c`, the full suite 00:22 to 00:25 at `20a46669c`, verify:package
and regen-exports at `14698ffe7`), and test:browser in both engines on `trees/r5`, a git archive
of `659ce29c0`, whose `src` and tests equal the head's but for Constellation's README (Chromium
through `tools/r5-chromium.sh` 00:13 to 00:21; WebKit inside the one WebKit lock,
`tools/r5-webkit.sh`, 00:03 to 00:11). Commit 54 changes `.bundle-ratchet` alone, so the
`dist/` built at `20a46669c` is the head's. Round 4's reading stands beside it; round 3's is in
`readings/r3/head/`, round 2's in `readings/r2/head/`, round 1's in `readings/head2/`.

| Reading | The head, `14698ffe7` (`readings/r5/head/`) | Round 4's head, `de601cf13` (`readings/r4/head/`) |
|---|---|---|
| The library build (`npm run build`) | exit 0; 69 public declaration entries | exit 0; the same |
| Typecheck after the build (`npm run typecheck`, src and tests) | exit 0 | exit 0 |
| The demo build (`demo:dist:build`) and its eager graph | exit 0; 58 + 1 files, 517,246 B, the same files and bytes as round 4's (`eager-head.txt`), 898 B under 506 KiB | exit 0; 58 + 1 files, 517,246 B |
| vitest, `--maxWorkers=2`, the whole suite | 388 files; 3,329 pass, 5 fail as expected (the 6 more: the two count dips and the four cases of the same node named again); boot-graph, dev-warnings, public-surface and consumer-prose among them | 388 files; 3,323 and 5 |
| test:browser, Chromium (the round 4 critic's witness left out) | 14 files, 271 of 271 (Constellation's file 60, was 36) | 14 files, 247 of 247 |
| test:browser, Playwright WebKit (`GLASS_BROWSER=webkit`, the critic's witness left out) | 14 files, 271 of 271 | 15 files, 255 of 255: the 14 files' 247 and the round 3 critic's witness, 8 |
| verify:package | terminal CLEAN: 212 claims, 480 declarations, 157 CSS files, the roster 295 of 295, the packed tarball's install and type resolution, the ratchet equal at 3,350,697 | CLEAN, the ratchet equal at 3,350,671 |
| regen-exports | exact: 75 of 75 export keys, 68 JS subpaths, no drop and no add | exact |
| The exits gate, part 4 | not run in round 5 (below, "Not run") | chromium-phone 17 passed, 1 skipped; chromium-desktop 18 passed; webkit-phone 16 passed, 2 skipped; webkit-desktop 18 passed |

Round 5 adds no public name and removes none: `pinNode`'s and `repin`'s signatures are as they
were. The published roster (295) and the surface counts are round 4's, unchanged. The boot-graph
ceiling stays at 506 KiB, since the demo's eager graph did not move. The package is 26 B larger,
all of it in `dist/constellation.js`.

The browser suite carries every row's own browser witnesses in the repository: the Sheet's flip
(1440, with and without Reduce Motion, read as contrast), Constellation's re-render and holds
(light and dark, 1440 and 390, the pin under Reduce Motion, a pin held by a pause, a freeze
and Reduce Motion turned on and off live, a new seed under a paused or a running pin,
`pinNode` during a leg, a count taken below the pin and back, with and without Reduce Motion, and
the node already pinned named again by `pinNode` or `pinned`, running and under Reduce Motion), the
shadow-root reads (light and dark, 1440 and 390,
the fades under Reduce Motion, each surface opened by its trigger and three ways with no
trigger), TextMark's draw, and the earlier releases' own (the dock host, the run's
centring and press, the trigger press, the exit clock, a static dock's nested surfaces, the
Slider's size tokens and touch target, the segmented caption floor, the liquid fill's tint).

**The lanes' own probes on the head** (`tools/lane-probes.sh`, `readings/probes2/`; the first read
at `2e619d85f` in `readings/probes/`, Chromium only):
- The API lane's round-4 probe (`tools/api-probe.mjs`, its `tools/r4/probe.mjs` pointed at
  `trees/wk/w-head`, the lane's witness page built over the head by `tools/api-build.sh`):
  `plateLive` and `plateOff` (a light glass Dialog and right Sheet, the weight moved both ways, live
  and with motion off) and `shrink`, light and dark, with and without Reduce Motion, read by the
  lane's `summary.py` (`api-*-summary.txt`). Chromium: 32 of 32 plate cases with no leg landing in
  frame 1 (the level, the plate's fill, the Sheet's muted ink and the scrim over the same frames,
  f2 to f29 at the latest); dark holds the plate still while the scrim cross-fades; `shrink` holds
  384 px to f35, then glides (or under Reduce Motion takes 106 px at f35), no row cut and no frame
  clipped. WebKit 26.5: 32 of 32, the legs over the same frames to f19 at the latest; `shrink` holds 384 px to f18 or f19, then glides to rest at f35 (or under Reduce Motion takes 106 px at f18), no row cut and no frame clipped.
- T-17's Constellation probe (`design/t17-1130/tools/r3/l1/probe.cjs`, on the head's built
  `dist/`), read by its `summarize.py` (`l1-*-summary.txt`): Chromium holds all 20 cells (the pause
  lands the new field at full peak and holds; `link` and `opacityCeiling` take at most 0.05 to 0.24
  of a change in a frame, running or paused, with and without Reduce Motion). WebKit 26.5:
  all 20 hold, at most 0.08 of a change in a frame with motion and 0.43 under Reduce Motion.
  Round 3 ran it again on the head's `dist/` (built at `df1c22412`), since commit 40 changes what
  `pause()` marks (`readings/r3/probes/l1-*-summary.txt`): Chromium all 20 hold, at most 0.08 of
  a change in a frame with motion and 0.24 under Reduce Motion; WebKit 26.5 all 20 hold, at most
  0.14 and 0.45. Each pause lands the field at full peak and holds it still to the end.

Not read again on the head: T-17's depth and marks gates (read by the lane on v11.2.1; nothing in
their files changed at this landing) and its substrate change probe (the landing changed the
shared loop only in its Reduce Motion park, which the Constellation probe and
`reducedDuringPause.test.ts` read), and the API lane's round-3 cells other than these three, whose
code this landing did not change.

## The owner's open questions the lanes booked

- **Command's order** (the API lane): should Command keep a built-in way to filter in the host's
  own order (for example `rank="off"`), beside `ignore-filter`, which leaves filtering to the
  host? Nothing is built for it; daraksha's letter asks whether it would want one.
- **T-17's design asks** (`design/t17-1130/DESIGN-ASKS.md`), for the owner and one design seat:
  1. the Metric's voice (with fourier's, speedtest's, gaggle's and Home Assistant's asks as
     inputs), and whether the plain form is the default;
  2. a token for the held scrubber's grasp blur, and whether a turned-off grasp still shows the
     hand;
  3. one edge on the Input (the border or the rim), and whether Textarea and Select's trigger
     follow;
  4. the three Card elevations on a dark stage.
- **Safari's look at depth** (T-17's OQ-4): the Blob against the words during a fast flick on an
  iPhone; if it shivers, Safari ships the still picture.
- From the API lane's record, standing: M-19's close chip, held for a design pass and the
  owner's look.
- **A scheme flip glass does not mark** (round 2, the critic's item 2): a site that turns the scheme
  with its own switch, under an open light glass Sheet, still sees the muted line take a third of
  a second to reach the light ink (the "site" rows of `readings/r2/*-summary.txt`). The carriers
  exist to tween a change of weight; CSS cannot tell a flip from a weight change without the mark.
  Should they tween on a change of weight alone (the content would mark the weight's change, as
  glass marks the flip), or is the mark the contract for a site's own switch? No consumer read
  flips that way with a sheet open.
- **The ranking's cost on a phone** (the API lane's booked list, below): a reading on an iPhone
  before the tag, since Playwright's WebKit is not the phone.

## Booked by the lanes, and where each goes

The API lane's "Booked for 11.3.0's release cut", its ruling's notes, and T-17's:
- **A row whose label changes in place stays matched on its first label** (`CommandItem` reads its
  text in `onUpdated`). v11.2.1 does the same through reka; not a change in 11.3.0. For the next
  minor.
- **The ranking's cost per keystroke**, about twice v11.2.1's in both engines (daraksha's 115 rows:
  WebKit 33 to 62 ms a key against 10 to 33; 400 rows 138 to 147 ms against 27 to 33). Not read on a
  phone by this seat (no device; the machine's law keeps Safari out). For the owner's phone reading
  before the tag (above); if it drops frames there, unmounting the rows that do not match is
  G-CH-1's named option, for the next minor. daraksha's letter names the ranking, not its cost.
- **DotRing wrapped directly leaves in one frame under Reduce Motion**, as its wrapped-row arm did on
  v11.2.1. For the next minor.
- **The light glass Sheet at the default weight under the text floor**, on v11.2.1 itself. Round 2's
  flip reads put its muted line at 1.52:1 at rest in light over the 50 % scrim on a white page (the
  witness's ground) and the detented one at 4.45:1. For the owner and the sheets work, with
  `scrim="strong"` the way a site holds the floor today.
- **Under Reduce Motion a shrinking Command list takes its last step in one frame**, and **the
  final-sigma case beside a dotted capital I** (the ruling's notes). For the next minor.
- **lightningcss's warning on `::highlight(glass-command-match)`**: the rule survives the minifier
  (the head's dist holds it). Nothing to do.
- T-17's: a held frame drops the pointer layer in one frame (the same on the base), and
  FourierField's stop count could take its figure fade. For the next minor.

## Found at the landing, for the release seat

- **`dist/collapsible.css` is gone from 11.3.0's build.** The Collapsible's rules now come in
  `dist/disclosure-context.css` (3,076 B, the size `collapsible.css` had in 11.2.2's package),
  since the new `./accordion` entry shares that chunk and the bundler names the shared CSS after
  it. The file is not in the package's exports, but Home Assistant's `frontend/src/core/sheet.css`
  imports it by its dist path at `apx/ui-r18`, and that import fails on 11.3.0. Its letter says
  so. A chunk name pinned in the build would keep the old path; I did not build that, since no
  ruling names it.
- **Home Assistant's `@source` list** names glass's dist chunks by their hashed names; 24 of them
  are gone from 11.3.0's dist. Its letter asks it to regenerate the list.
- **A detented Sheet whose clock does not resolve appears with no word** (the round 2 critic's
  note). Where no tree the sheet reads holds glass's tokens, a detented Sheet mounted open waits
  at 0 for its first frame and then sets its opacity to 1 at once; v11.2.2 travelled there. No
  form read reaches it. A development warning, gated as the others are, would name it. Booked
  for the next minor, not built here.

- **A resize during a pinned leg** (read from the code; round 4's scratch probe did not reach it).
  `refitField` scales the nodes, the pin among them, but not the drift's anchor or its leg's
  ends, so the frame after a resize during a leg would put the pin back on the leg as it ran
  before, and later legs would run round the old anchor. v11.2.2 has the same code. The probe
  (`readings/r4/tests/resize.browser.test.ts`, Chromium, `readings/r4/resize-chromium-head.txt`)
  resized the page from 1440 to 390 and back during a leg and read the pin for 500 ms: no step
  over 0.68 px, but the field had not refit in that time (the pin still at x 1,372 in a 390 px
  page), so it proves nothing either way. Scaling the anchor and the leg's ends in `refitField`
  would cure it. For the next minor; no consumer pins a drifting node.

## Not run

- Push, tag and publish: not this seat's. The precepts commit is unpushed too (above).
- Real Safari: no `safaridriver` by the machine's law; Playwright's WebKit stands in, and it can
  differ from the shipping app. The owner's look at depth on an iPhone stands (above).
- No consumer was built against the head, and nothing was deployed. Home Assistant's
  `collapsible.css` import is read from its files, not from a failed build.
- The Sheet's flip witness reads at 1440 only (a scheme change, not a layout one).
- T-17's depth and marks gates and its substrate change probe on the head (above).
- Round 3 ran T-17's Constellation probe again on the head (below, "Machine events", and
  `readings/r3/probes/`), since commit 40 changes what `pause()` marks; it did not run the API
  lane's probe again, since nothing of round 3 reaches a Dialog's or a Sheet's code.
- Round 3's trigger cells (commit 44) were read on the head only, in both engines; the round 2
  critic's trigger cells read green on round 2's head.
- Round 2 did not run the lanes' own probes again (round 1's `readings/probes2/` stand): its
  changes reach the plate's legs only in the frame a flip is marked, which no probe cell makes,
  the detented Sheet's fade only before its first frame, the clock's node only where a
  `ConfigProvider` teleports into a shadow root, and Constellation's drift only when `durMs`
  changes mid-leg. Each has its own witness above.
- Round 4 did not run T-17's Constellation probe or the API lane's probe again: the probe's
  field pins no node (its props hold no `pinned`), so the re-pin step does not reach it, and
  nothing of round 4 reaches a Dialog's or a Sheet's code. The scratch resize probe ran in
  Chromium only.
- Round 5 did not run the exits gate's part 4 again: the round changes `useConstellation.ts`
  alone, and the gate's cells (the dock's site, fade, fold, mark, press and still) mount no
  Constellation; round 4's counts stand. Nor T-17's Constellation probe or the API lane's probe:
  the probe's field pins no node, so neither the kept index nor `pinNode` reaches it, and nothing
  of round 5 reaches a Dialog's or a Sheet's code. The demo's Constellation story
  (`tests-visual/constellation.spec.ts`) was not run in any round.
- Firefox (the machine's law names Chromium and Playwright WebKit).

## Machine events

- 07:23 to 07:40: the first attempt, stopped on the account's usage limit with the
  development-warning gate uncommitted. 09:31: resumed.
- No run was refused or stopped by the guard. The zone stood near 529,000 elements; free disk
  88 GB at 10:58. The guard held one build for headroom (load 37 over 36, at about 10:28) and
  then let it run; the second reading's build and typecheck ran slower under a one-minute load
  near 24.
- WebKit, five locks: the two fixes' witnesses (09:41:44 to 09:42:50), the shadow-root witness on
  the head and on v11.2.2 (09:56:40 to 09:58:56), the first head reading's WebKit step (lock at
  about 10:16, done 10:21:46), the second's (queued 10:47:39, lock at about 10:54, done 10:59:38),
  and the probes' (queued 11:02, lock at about 11:32, done 11:34:47).
- I stopped one run myself: the first probe run's WebKit block, while it waited for the lock
  (about 10:26), once its Chromium cells had found the Sheet throwing, so WebKit would not read a
  build about to change (`readings/probes.log`). It was run again on the fixed head.
- The WebKit batches and the light runs (the boot-graph gate, `npm pack`, regen-exports) overlapped
  for about two minutes at 09:56; no two heavy runs of this seat ran together otherwise.
- Browsers: one per run, a context per cell, each closed in `finally`. The exits gate's demo
  servers were started and stopped by Playwright (`GLASS_UI_DEMO_OWN=1`). No process from this seat
  remains.
- Round 2, from 11:54: no run refused or stopped by the guard; the zone near 530,000 elements,
  free disk 78 GB at 11:54. One WebKit lock: queued 12:40:30, held 12:40:40 (another seat's WebKit
  run had just ended), released 12:56:01. The Chromium head readings waited for it (each step of
  `tools/r2-head.sh` waits while the batch holds the lock), so no two heavy runs of this seat
  overlapped. The flip witness was run three times while it was written (`readings/r2/chromium-try1.txt`,
  `chromium-flip-try2.txt`, `chromium-flip-debug.txt`): its first form asserted 3:1 at rest in dark
  and in every frame, which the fixture's white page under a 50 % scrim cannot meet on any
  version, so it now reads the line against its resting ink on each frame's ground.
- Round 3, from 13:32: no run refused or stopped by the guard; the zone near 533,000 elements,
  free disk 63 GB at 13:40 and 59 GB at 14:34. Three WebKit locks: the batch on `trees/r3`
  (queued 13:50:24, held 13:50:25, done 13:59:08), the shadow-root file after the trigger cells
  (queued 14:05:24, another seat's run held the lock until 14:13:55, done 14:19:03), and T-17's
  Constellation probe (queued 14:26:15, held 14:36:18, done 14:37:02). Every heavy step took the seat lock, so no two of this
  seat's heavy runs overlapped; the second batch held the WebKit lock idle from 14:13:55 to 14:16:35
  while `verify:package` finished, after which `tools/r3-step.sh` makes a Chromium step wait
  while a WebKit batch holds that lock. The unit runs were `--light`; the browser witnesses' red
  and green runs in Chromium ran one at a time before the first WebKit queue.
- Round 4, from 15:05: no run refused or stopped by the guard; the zone near 534,000 to 536,000
  elements, free disk 62 GB at 15:08 and 61 GB at 15:56. One WebKit lock: queued and held at
  15:19:31, done 15:36:05. From that queue on every heavy step took the seat lock, and a Chromium step waited while
  the WebKit batch held its lock, so no two of this seat's heavy runs overlapped. The unit runs
  were `--light`; the browser witnesses' red and green runs in Chromium on the worktree ran one at
  a time before the WebKit queue. `npm pack --dry-run --json` ran the package's `prepare` (a
  second build of the same tree) into the same stream; the listing was taken from its end
  (`readings/r4/head/build-prepare.txt` holds the rest).
- Round 5, from 23:42: no run refused or stopped by the guard; the zone near 540,700 to 541,200
  elements, free disk 66 GB at 23:44 and 54 GB at 00:27. One WebKit lock: queued 23:50:57,
  another seat's run held it until 23:53:42, and the batch then waited for the seat lock while the
  Chromium cure step finished (the lock idle 23:53:42 to 23:56:03), done 00:11:24. Every heavy
  step took the seat lock (`tools/r5-step.sh`), and a Chromium step waited while the WebKit batch
  held its lock, so no two of this seat's heavy runs overlapped; the first Chromium run of the new
  cells (23:48, before the WebKit queue) ran alone. The unit runs were `--light`. `npm pack
  --dry-run --json` ran the package's `prepare` into the same stream again, so `tools/r5-head.sh`
  wrote an empty `ratchet-diff.txt`; the listing was cut from its end into
  `readings/r5/head/npm-pack-dry.clean.json`, and `tools/r3-ratchet.py` read the diff from it.

## The orchestrator's ruling at the close (2026-12-09 01:07)

The run (`wf_b3ed6ec5-133`) ended at about 01:07 after five rounds. Round 5 held after fixes, with no blocking item. release/11.3.0 is at `14698ffe7`, 54 commits over v11.2.2. The worktree is clean and nothing is pushed.

- **Release:** 11.3.0 releases from `14698ffe7` (`driver/glass-11.3.0-final.js`, folder `driver/release/final-1130/`). Before its battery the release seat does four things:
  - It adds the edge-colour lane's row: `design/edge493-1130/rows/01-test-dock-static-edge-witness.patch`, sha256 `3f879a4d…`, with `git am --3way`, then its CHANGELOG entry under 11.3.0's Documentation as its own commit (`design/edge493-1130/LANDING.md`).
  - It takes round 5's three wording notes in one `docs` commit:
    - the CHANGELOG's "On 11.2.2" sentence names the anchor and rest a repeated `pinNode` moved;
    - "falls below" becomes "falls to or below the pinned index", and the README says "at or past";
    - the `repin` comment's "is not a new pin" sentence moves to `pinNode` and the watch.
  - It re-dates the CHANGELOG heading to the day it publishes.
  - It pushes precepts' `af883ee54` to its origin/main first, as this LANDING's push order says, then the branch and the tag.
- **Records:** commits 16 to 18 carry lane-id subjects. They are on the branch and are not rewritten, and the release seat records them. Home Assistant's sheet.css imports `dist/collapsible.css`, which 11.3.0 no longer writes, and its letter gives the fix. R70-5 needs nothing.
- **For the next minor:** the notes in this file's rounds that read the same on v11.2.2, including the field clock below 30 fps if the README line was the cure taken.
