# Sheets for 11.2.1: critique

## Round 1

Seat: claude-opus-5-5, critic, 2026-12-06, 02:31 to 02:55. Base: `release/11.2.0` at
`24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5), read from the release checkout and
`ls-remote` at 02:31: no `v11.2.0` tag, the dwell fold not landed. My tree was a `git archive`
of that commit without `docs/` (`trees/k1`, its own git root, `node_modules` linked), one
branch per patch made by `git apply` (`critic/r1/branches.sh`). Every tree id matches ROOT.md
and LANDING.md: rel `6b9a985c7079`, wheel `8ceaf2a7b3d6`, armed `23c01bdc8c46`, handover
`1688a3810154`, offscrim `c246d1c646ab`; `cure-without-d15.patch` and the three rows applied in
turn both give `dfaef9a0934b`; `cure.patch` and the three plus `d15-handover-stacked.patch`
both give `c718387e06dc`. All seven patch hashes match LANDING.

My cells are in `critic/r1/`: `k-attack.test.ts` and `units.sh` (units), `rootscrim.sh` (a
one-line scratch cure), and `probe.mjs` on a copy of the lane's page (`critic/r1/app/Page.vue`,
which adds motion off to the Dialog and a header strip of plain chips that scrolls sideways),
built per branch by `build.sh` and run by `run.sh`. Readings: `units.log`, `rootscrim.log`,
`kw1.json` (WebKit), `kc1.json` to `kc3.json` (Chromium), `tsc-*.log`.

### The cut, as I read it

| patch | verdict |
| --- | --- |
| `rows/sheet-wheel.patch` | holds alone |
| `rows/armed-ctx.patch` | holds alone; one device read to name (note 2) |
| `rows/off-scrim.patch` | does not hold as cut: not at its root (B1) |
| `rows/d15-handover.patch`, `rows/d15-handover-stacked.patch` | do not hold (B2 to B5) |
| `cure-without-d15.patch` | does not hold: it carries the off-scrim row as cut. The wheel and armed rows may land alone, in that order |
| `cure.patch` | does not hold |

### What held

- Units. Each row's new cells fail on rel's source and pass on its branch: wheel 2 of 10 red
  then 10 of 10; armed 4 of 6 red then 6 of 6; hand-over 5 of 5 red then 5 of 5; off-scrim 2 of
  2 red then 2 of 2 (`units.log`). On the cure the sheet, dialog, `_shared`, select and slider
  folders pass; the 7 `public-surface.spec.ts` cells that fail in my tree need a built `dist/`
  ("has a built dist/ to accept"). The record's `heavy-3.log` built one and read 438 of 438. I
  accept it.
- vue-tsc. The source is clean on the three-row tree and on the cure. The tests carry 2 errors on
  both, `FourierField.smoke.test.ts` importing `@mkbabb/glass-ui/fourier-math`, which resolves
  only through a built `dist/` (environment, the same on rel).
- The wheel row. The record's counts, in both engines, show the modal sheets lose the listener,
  the non-modal sheet keeps it, and a wheel on a modal sheet's head still moves the page 0 px.
  So the root lock holds the page without the listener. I read the lock
  (`root-scroll-lock.ts`): `overflow: hidden` on the root. It also holds for a sheet that a
  site portals into a shadow root, because the scrim takes the declared modality there
  (`useDialogRoot`) and the plate is `fixed`, so its scroll chain ends at the viewport. No
  consumer's modal sheet loses anything: value.js's history drawer and daraksha's two sheets are
  modal and held by the lock, and keyframes' controls sheet is `:modal="false"` and keeps its
  listener. The witness is the listener count, not a timing read. I accept it as the mechanism.
- The armed row. `onPointerup` reads only `pointerId` from the stand-in event (velocity is
  zeroed first), so the synthetic release is safe. The record's WebKit image drag (real input,
  no `pointercancel`) is red on rel (−150 px, dragging) and green on the branch. My long-press
  cells (`kc2`, `kc3`: a finger held 100 ms or 900 ms on the title or the grip, then moved
  150 px up) read the same on rel and the three-row tree (held at 187.61, rests at 84.41).
  Headless Chromium sends no `contextmenu` for a CDP long press, so they reach neither side of
  the row.

### Blocking

**B1. The off-scrim row is not at its root: a Dialog with motion off keeps the same ghost fade.**
`DialogContent`'s `scrimAlpha` is null under motion off, exactly as the sheet's was, and
`ModalOverlay` turns null into the `sheet-animate` keyframe. The audit's own note for W7 (c)
names that line as the site ("ModalOverlay.vue:81 still applies sheet-animate whenever opacity
is null"). After the host closes the Dialog with motion off, on the cure, frames still show the
scrim:

| engine | rel | cure (light) | cure (dark) | the sheet on the cure |
| --- | --- | --- | --- | --- |
| Chromium 390 | 24 frames, last at 197 ms | 24, last at 193 ms | 24, 194 ms | 0 |
| WebKit 390 | 12, 195 ms | 13, 209 ms | 12, 196 ms | 0 |

(`kc1.json`, `kw1.json`, cells `dlgoff`; my unit cell, `k-attack.test.ts` "a Dialog with motion
off", is red on every branch, the cure included.) `ModalOverlay` is private and only these two
callers mount it, and each passes null only under motion off. Deleting its one keyframe line
(`props.opacity == null ? 'sheet-animate' : ''`) cures the Dialog, the side sheet and the
detented sheet: on that scratch branch all three scrims have no `sheet-animate` and are gone with
the close. On rel all three carry the keyframe (`rootscrim.log`). That cut is fewer lines than
the row's and covers both surfaces. It inverts one base unit, `ModalOverlay.test.ts` "keeps the
sheet-animate fade keyframe and no opacity override when the alpha is null", which pins the
mechanism of the defect. Re-cut the row there, with a Dialog witness in both engines and a
CHANGELOG line naming the Dialog.

**B2. The hand-over decides on the first sample, so a first move that leans one pixel across
gives the press away.** `sheetTakes` reads the first move that differs from the press at all,
and `|along| <= |across|` hands the press to the list. A mouse reports whole pixels and a finger
jitters, so a slow drag often opens with a move of one pixel sideways. With a first move one
pixel across, then a straight drag:

| cell | rel and the three-row tree | handover and cure |
| --- | --- | --- |
| mouse, middle rung, 120 px up (Chromium; WebKit) | drags (held 217.61), rests at the top rung (84.41) | no drag; stays at 337.61 |
| mouse, middle rung, 120 px down (Chromium; WebKit) | drags (457.61), rests at the low rung (590.81) | no drag; stays at 337.61 |
| finger, CDP with stamped times, 220 px up (Chromium) | the box runs 337.61 to 83.7, rests at 84.41 | the box never moves (337.61); the list stays at 0 |
| finger, 220 px down (Chromium) | rests at 590.81 | the box never moves |
| the same two straight, no lean | as above | as above (the row works) |

(`kc1.json`, `kw1.json`, cells `lean` and `leantouch`; units: 6 cells in `k-attack.test.ts`,
one-pixel-across, a tie, and two-across-one-along, each rising below the top rung and falling at
it. All 6 pass on rel and fail on handover and cure.) So the CHANGELOG line, "below the top rung
a swipe up raises the sheet", fails on input as ordinary as a slow mouse drag. The finger case
does nothing at all: the sheet stays and the list does not scroll. ROOT.md names the trade ("a
first move of a pixel or two decides too") but does not measure it. The decision wants a few
pixels of travel, inside the browser's own pan slop, before it reads direction.

**B3. The hand-over cancels the header strip's sideways pan.** A press on the grip or the header
is `taken` at once, so `onTouchmove` cancels every touchmove of it, sideways ones included. The
base's stylesheet promises a scroller in the header its sideways pan (`styles.css`, "a strip
that scrolls keeps its sideways pan"). On my page's header strip of plain chips (overflow
852 px), a finger swiped 150 px sideways scrolls the strip 273 px on rel and 260 px on the
three-row tree, and **0 px** on handover and on the cure (`kc1.json`, cell `strip`). A chip that
is a button escapes (`onControl`), but a press on a plain chip, a label or the strip's padding
does not. A header press that moves mostly across is not the sheet's drag, and the first-move
read in B2 should cover it.

**B4. The hand-over adds a public member in a patch release.** `useSheetDetents` is exported from
the `./sheet` subpath (`src/components/sheet/index.ts:17`), and the row adds `onTouchmove` to
`UseSheetDetentsReturn`. A site that drives the engine headless now has to bind it to get the
hand-over, and anything that builds that return type breaks at compile time, as the row's own
`sheet-floor-reopen.test.ts` did. The brief grants no new public name for this row. LANDING and
CHANGELOG do not mention it, and `.published-roster` covers CSS names only, so no gate saw it.

**B5. The hand-over needs a consumer change before a patch release can carry it.** The record's
own condition: on atlas's drawer the first swipe up after each open lifts the sheet behind its
cap, and nothing moves on screen. In a patch release that is a regression atlas must cure on its
side first. I also could not find the drawer as reproduced ([0.9, 1] at 0.9, `90dvh`) on
sci-report's `origin/master` (its `atlas/` holds only docs) or on atlas's `origin/master`
(2026-07-16, no detented sheet), and the live line `.u-build/lv-atlas` does not exist. So the
condition rests on the record's copy of atlas's film. Name where the drawer lives before asking
atlas to drop a rung.

**B6. SITES is not sendable as written.** The atlas note asks atlas to drop a rung or its cap for
a row that does not hold (B2 to B5). The Home Assistant and value.js notes describe the
hand-over as shipping or in review. The value.js note's motion-off line names only the sheet.
Rewrite them after round 2 settles the two rows.

### Notes

1. **The off-scrim row and the owner's tween law.** The law of 2026-11-12 reads "a cure that
   deletes an animation must leave an eased change behind". The row deletes the scrim's 200 ms
   fade and leaves a cut. Under `motion="off"` the plate already cuts, so the row makes the two
   channels agree. The other coherent reading is that both channels take one short fade, as
   reduced motion does. `motion="off"` is a site's explicit opt-down and no consumer sets it on a
   sheet or a Dialog today (`origin/master` of all seven). LANDING should name this as the
   owner's ruling instead of leaving it unstated.
2. **The armed row on Android.** Chrome on Android sends `contextmenu` for a touch long press.
   On a grip, which has no text and no link, nothing opens and the release still comes. The
   row would end that press, so a finger held on the grip for half a second and then dragged
   would drag nothing; the base keeps it. Headless Chromium cannot show it (above). Name it as a
   device read in LANDING, or limit `onLost` to mouse and pen, where a menu keeps the release
   from the page.
3. **W7 (b) is not closed.** Its second half asks to "kill the dead spring an `off` side sheet
   constructs", and ROOT.md reads that spring still running under motion off. Book it; do not
   close it.
4. **O-216.** `3c703c282` (the gripless side sheet) is on neither `release/11.2.0` nor
   `origin/master`, only on `origin/u/sp-integ-glass-carousel` and `-o29`. Closed for 11.2.1;
   the item travels with that merge.
5. **A change the hand-over makes that is not a defect.** A 220 px finger swipe down from the
   middle rung closed the sheet on handover and cure (the box ran to 844), where rel set it on
   the low rung (590.81), one run each. The cure honours the finger's speed now that no pan
   cuts the stream with `pointercancel`. The iPhone read of the hand-over should include it.
6. **The frost split.** 15 to 30 px going up and up to 58 px going down, in WebKit's painted
   frames, is far larger than the 2.2 to 4.2 px item it came from. Until the owner's Safari look
   says whether Safari shows it, the 11.2.1 notes should say nothing about the sampler.

### For round 2

- The off-scrim row re-cut at `ModalOverlay`, with `ModalOverlay.test.ts`'s null cell turned and
  a Dialog witness in both engines, light and dark. Then `cure-without-d15.patch` rebuilt and
  re-checked over the head of `release/11.2.0` (or `v11.2.0`) as it then stands.
- The hand-over: decide on a few pixels of travel, not on the first sample; a header press that
  moves mostly across is not the sheet's; no new public member without the brief's leave; where
  atlas's drawer lives. Witnesses: B2's lean cells and B3's strip cell red on this cut and green
  on the next.
- SITES rewritten to what lands.

### Machine notes

No guard refusal. The WebKit run was queued first under `--exclusive webkit` (02:41:28 to
02:42:30), and each Chromium run ran alone after it. Units, builds and vue-tsc went through the
guard, two workers. My trees (`trees/k1`, 29M, and `trees/k1-dist`, 13M) were deleted at 02:54
with lines in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `trees/` is empty and removed. No server
or browser of mine is left running.

## Round 2

Seat: claude-opus-5-5, critic, 2026-12-06, 03:31 to 04:00. Base: `release/11.2.0` at
`24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5), read from the release checkout and
`ls-remote` at 03:32 and again at 03:56: no `v11.2.0` tag, the dwell fold not landed. My tree was
a `git archive` of that commit without `docs/` (`trees/k2`, its own git root, `node_modules`
linked), one branch per patch made by `git apply` (`critic/r2/setup.sh`). Every tree id matches
ROOT.md and LANDING.md: rel `6b9a985c7079`, wheel `8ceaf2a7b3d6`, armed `30afc3912dfb`, offscrim
`f562f4b3172a`, handover `6305fd55a52a`; `cure-without-d15.patch` and the three rows in turn both
give `16768dae18f1`; `cure.patch` and the three plus `d15-handover-stacked.patch` both give
`6cec8caf5ce5`. The stacked and plain hand-over patches add and remove the same lines. All seven
patch hashes match LANDING (`critic/r2/setup.log`).

My cells are in `critic/r2/`: `k-attack2.test.ts` and `units.sh` (units), `probe.mjs` on a copy of
the lane's page that adds a starting rung and a site's `max-block-size` (`app/Page.vue`), built
per branch by `build.sh` (each build checked for its branch's code) and run by `run.sh`; `heavy.sh`
(build, pack, vue-tsc). Readings: `kw1.json` (WebKit), `kc1.json` and `kc2.json` (Chromium, the
headless shell), `units.log`, `heavy.log`.

### The cut, as I read it

| patch | verdict |
| --- | --- |
| `rows/sheet-wheel.patch` | holds alone |
| `rows/armed-ctx.patch` | holds alone |
| `rows/off-scrim.patch` | holds alone; the motion-off cut is the owner's ruling, as LANDING names it |
| `cure-without-d15.patch` | holds; the three rows land in that order |
| `rows/d15-handover.patch`, `rows/d15-handover-stacked.patch` | do not hold (B1, B2) |
| `cure.patch` | does not hold: it carries the hand-over |

### What held

- **Round 1's six.** B1: on the off-scrim row a Dialog, the detented sheet and the plain right
  sheet with motion off show the scrim on 0 frames after the close (rel 24 to 25 in Chromium, 12
  to 13 in WebKit), light and dark, and stand whole on their first frame on the open (rel 50 to 65
  partial frames to about 530 ms). B2: a first move 1 px across, then 120 px up or down by mouse,
  drags and rests as rel does in both engines, and with Reduce Motion on; by finger (Chromium) the
  box runs to 80.16 and rests at 84.41. B3: the header strip scrolls 279 px on the cure (rel 273).
  B4: `git diff rel cure` adds no export; the package's only sheet subpath is `./sheet`, and
  `SheetSlideReturn` is not re-exported. B5: on atlas's drawer shape with its `90dvh` cap, the
  first finger swipe scrolls the list 420 px on the cure and the rung stays 0.9; a mouse no longer
  moves the rung to 1. I found the drawer where the record says, in atlas's
  `src/filter/ui/FilterPanel.vue` on `u/o45-atlas` (2026-12-05) and `u/o65-maps-atlas`, with
  `max-block-size: 90dvh` on the sheet root below 768 px.
- **The wheel row.** The modal bottom sheet carries no wheel listener on the cure; the non-modal
  side sheet keeps its one, in both engines. The scrim holds the root lock for as long as it is
  present (`ModalScrim.vue`), and Home Assistant's phone sheet (`hassos/master`,
  `frontend/src/tiles/sheet.ts`) is `modal: true`, so SITES tells it the right thing.
- **The armed row.** A context menu sent with the release eaten: rel −150 px and dragging, the cure
  0 px, in both engines. WebKit's native image drag: rel −150 px, the cure 0. Chromium sends
  `pointercancel` for the image, so 0 on both there.
- **The off-scrim row under Reduce Motion.** With motion left on, the scrim fades on every branch
  (Chromium 21 to 26 frames, WebKit 13 to 15, the plate with it): the row does not reach it,
  because Reduce Motion resolves to `reduced`, never `off` (`useMotionAxis.ts`), and only `off`
  hands `ModalOverlay` a null. With motion off under Reduce Motion, rel's scrim faded 144 to 161 ms
  after the plate had gone and the cure cuts it with the plate.
- **Units.** Each row's cells fail on rel and pass on its branch (wheel 2, armed 4, off-scrim 4,
  hand-over 5 red on rel); on the cure the five row files pass. vue-tsc is clean over the source on
  rel, three and cure. The packed bytes read as the record has them: rel 3,233,902 (the ratchet),
  three 3,233,449 (−453), cure 3,234,383 (+481).
- **Consumers.** No consumer sets `motion="off"` on a Dialog or a sheet, and none reads the scrim's
  `sheet-animate` class (`origin/master` of value.js, keyframes.js, fourier-analysis, daraksha,
  gaggle, sci-report, atlas; Home Assistant's `hassos/master`). The detented sheets in use cap
  themselves in pixels or in `calc()` of viewport units and pixel variables: atlas `90dvh`, Home
  Assistant `calc(100dvh - var(--chrome-room) - var(--keyboard, 0px))`, keyframes
  `calc(100dvh - var(--stage-top-inset) - var(--stage-bottom-inset))`.
- **The top rung by finger.** A 220 px swipe up on the list at the top rung scrolls it 429 to
  438 px on rel and on the cure, modal and not, the list at 0 px or 1 px (`kc2.json`). (The lane's
  own two-swipe cell, `c-hand.json` "handover", reads the list at 0 there on every branch, rel
  included; the record does not cite it for this claim.)

### Blocking

**B1. The hand-over reads the site's cap with `parseFloat`, so a cap in percent or in `calc()` of
a percentage is misread.** `sheetTakes` compares `t × viewport` with
`parseFloat(getComputedStyle(root).maxHeight)`. `max-height` computes to the specified percentage,
not to pixels, so `95%` reads as 95 px, and `calc(100% - 10vh)` computes to
`calc(100% - 84.4px)`, which reads as NaN, which the row takes as no cap. Both are ordinary forms
for a fixed sheet (`max-h-[95%]`, `max-h-full`).

| cell (bottom sheet at 390 by 844) | rel and three | handover and cure |
| --- | --- | --- |
| `[0.3, 0.6, 0.9]` at 0.6, `max-block-size: 95%` (802 px, room to 0.9), mouse 120 px up (both engines) | drags (217.61), rests at 0.9 (84.41) | no drag; stays at 0.6 (337.61) |
| the same, a 220 px finger swipe (Chromium) | the box runs to 83.69, rests at 0.9 | the box never moves |
| atlas's drawer shape, `[0.9, 1]` at 0.9, capped at `calc(100% - 10vh)` (759.6 px, the same as `90dvh`), the first 220 px finger swipe up on the list (Chromium) | the list scrolls 429 to 438 px | the list 0 px; the rung goes to 1 behind the cap |
| the same drawer at `90dvh` | the list 402 to 429 px; the rung goes to 1 | the list 420 to 429 px; the rung stays 0.9 |

(`kw1.json`, `kc1.json`, groups `cap`, `captouch`, `calcdrawer`, `calcmouse`; units in
`k-attack2.test.ts`: the 95% cell passes on rel and fails on handover and cure; the `calc()` cell
fails on every branch.) The second row of the drawer is round 1's B5 condition, back on the cure
for a cap the row cannot read, where rel scrolls the list. No consumer uses either form today, so
nothing regresses on the sites; but CHANGELOG states the rule for "a maximum size the site has
set". Read the cap's used size rather than parse its text: for a fixed sheet a percentage resolves
against the viewport, and a form that cannot be resolved (a `calc()` or `min()` holding a
percentage) can be measured by laying the box out once at the top rung inside the decision and
putting it back in the same task, which paints nothing.

**B2. The hand-over's direction rules apply to a mouse, where nothing pans, so a mouse loses
drags rel gives it.** A body press decides at the slop whether it is the sheet's; mostly across, or
toward expansion at the top rung, it is let go. A finger let go pans the list. A mouse let go
starts a text selection.

| cell (mouse, bottom sheet at 390) | rel and three | handover and cure |
| --- | --- | --- |
| at 0.6, a first move 8 px across and 4 px up, then 116 px up (both engines) | drags, rests at 0.9 | no drag; the selection scrolls the list 32 px (Chromium) |
| at the top rung, 12 px up, then 300 px down (both engines) | drags down, rests at 0.3 (590.81) | no drag; the selection scrolls the list 418 px (Chromium), 55 px (WebKit) |

(`kw1.json`, `kc1.json`, groups `diag`, `rev`; two unit cells pass on rel and fail on handover and
cure.) ROOT.md names the top rung's 120 px up as the one mouse change and counts it a gain; these
two are not named or measured. keyframes' controls sheet is detented below 1024 px wide, so a
narrow desktop window reaches it with a mouse. Decide direction only for a touch or a pen press,
where a pan competes, and give a mouse the base's slop along the axis; the cap rule, which cures
atlas's mouse case, can stay for every pointer.

**B3. The record, for the hand-over.** (a) RELEASE-TRAIN's D15 holds `detents.patch` until atlas's
(d) is rooted, and the brief puts that first. The lane shows the engine never takes a press on a
scrolled list and offers atlas a cause (the list already at its end, a 150 px range) for atlas to
read in its trace; that excludes glass, but (d) is not rooted until atlas reads it. LANDING marks
the hand-over ready alone without naming the hold or how it is met; name it, or route it to the
owner. (b) SITES says its three notes are ready to send once 11.2.1 is published, but the Home
Assistant note's second change and the value.js note's last line describe the hand-over. If the
three rows land without it, those lines are untrue as written; keep a version of each without the
hand-over.

### Notes

1. **The hand-over's listener.** It binds the first non-passive `touchmove` on every detented
   sheet, modal ones included (counted from `addEventListener` in both engines; rel binds none,
   and every touch listener glass binds on rel is passive). That is the main-thread cost the wheel
   row removes for wheels, now on every touch scroll that starts in a detented sheet, including a
   scrolled list the sheet never arms for. I could not measure it headless: with a 300 ms task on
   the main thread, CDP's first touch event takes 269 to 272 ms to return on every branch, the plain
   sheet included (`kc1.json`, group `block`). Name the cost in LANDING, and add a scroll inside a
   sheet on a busy page to the iPhone read, which already carries O-405's feel.
2. **The off-scrim row and the tween law** stand as LANDING names them: under motion off the plate
   cuts and the row makes the scrim cut with it. Under Reduce Motion with motion off, rel's 150 ms
   scrim fade is also gone on the cure; the ruling covers both.
3. **The release checkout.** ROOT.md records a `git fetch origin release/11.2.0` in
   `~/Programming/.glass-release-1120`. It moved no ref, but the brief allows only `git log`,
   `git show` and `git archive` there; `git ls-remote` reads the remote head without writing.

### For round 3

- The hand-over: read the cap's used size (a percentage against the viewport; a form that does not
  resolve, measured); direction decided only for a touch or a pen press. Witnesses: the `cap`,
  `captouch`, `calcdrawer`, `diag` and `rev` cells and the four `k-attack2.test.ts` cells red on
  this cut and green on the next, with round 2's lean, strip, flick and drawer cells still green.
- LANDING names D15's hold and how it is met, and the listener's cost; SITES keeps notes that
  stand without the hand-over.
- The three ready rows need nothing more. Check `cure-without-d15.patch` with `git apply --check`
  over `release/11.2.0` (or `v11.2.0`) as it stands when it lands.

### Machine notes

No guard refusal. The WebKit run took the exclusive lock at once and ran 03:42:33 to 03:44:33.
Chromium (the headless shell) ran after it, 03:44:59 to 03:50:35, and a short Chromium run
(`kc2`) 03:52:19 to 03:52:39. Units, builds, packs and vue-tsc ran through the guard, two workers,
none overlapping another of my runs. My trees are **not** deleted: the session's permission check
refused the removal of `trees/k2` (29M) and `trees/k2-dist` (13M) twice, and I did not work
around it. Their readings are taken, and `critic/r2/setup.sh` and `build.sh` remake them. The
round-3 build seat or the owner may remove both and log them in
`~/.dev-logs/disk-reclaim/DELETED.tsv`; no line is written there for them. The tree is on `rel`,
clean. No server or browser of mine is left running.

## Round 3

Seat: claude-opus-5-5, critic, 2026-12-06, 04:37 to 05:09. Base: `release/11.2.0` at
`24cb192d1c9a67ec7dcd33c3240bb11a473122ba` (11.2.0-rc.5), read from the release checkout's `log`
and `ls-remote` at 04:38 and again at 05:06: no `v11.2.0` tag, the dwell fold not landed. My tree
was a `git archive` of that commit without `docs/` (`trees/k3`, its own git root, `node_modules`
linked), one branch per patch made by `git apply` (`critic/r3/setup.sh`, `setup.log`). Every tree
id matches ROOT.md and LANDING.md: rel `6b9a985c7079`, wheel `8ceaf2a7b3d6`, armed
`30afc3912dfb`, offscrim `f562f4b3172a`, round 2's hand-over `6305fd55a52a`, h3 `2e05dd961720`;
`cure-without-d15.patch` and the three rows in turn both give `16768dae18f1`; `cure.patch` and the
three plus `d15-handover-stacked.patch` both give `b68c68730d6a`. The plain hand-over applies over
the armed press and over the scrim, not over the wheel row; the stacked and plain patches add and
remove the same lines. All seven hashes match LANDING.

My cells are in `critic/r3/`: `probe.mjs` (the build seat's round-3 probe, every group kept, with
`footclamp`, `diagtouch`, `diag2`, `pen`, `cost`, `pagepan` and `zoom` added) on `app/Page.vue`
(round 3's page with `&rows=`), built per branch by `build.sh` (each build checked for its
branch's code) and run by `run.sh`; `units.sh` (row tests across branches, the unit folders, a
library build and pack, vue-tsc). Readings: `kw1.json` and `kw2.json` (WebKit), `kc1.json` to
`kc3.json` (Chromium, the headless shell), `units.log`.

### The cut, as I read it

| patch | verdict |
| --- | --- |
| `rows/sheet-wheel.patch` | holds alone |
| `rows/armed-ctx.patch` | holds alone |
| `rows/off-scrim.patch` | holds alone; the motion-off cut is the owner's ruling, as LANDING names it |
| `cure-without-d15.patch` | holds; the three rows land in 11.2.1 in that order |
| `rows/d15-handover.patch`, `rows/d15-handover-stacked.patch` | do not hold (B1 to B3), apart from D15's hold |
| `cure.patch` | does not hold: it carries the hand-over |
| `SITES.md` | the atlas note does not go as written (B4); the Home Assistant and value.js notes stand in their versions without the swipe change |

### What held

- **Round 2's B1 and B2, read again in both engines** (`kw1.json`, `kc1.json`). The 95% cap at
  0.6, mouse 120 px up: rel drags (217.61) and rests at 0.9; round 2's cut stays at 337.61; the
  cure drags and rests at 0.9, in WebKit also dark and under Reduce Motion. By finger (Chromium)
  the cure's box runs to 80.11 and rests at 0.9. atlas's drawer shape under `calc(100% - 10vh)`,
  the first finger swipe: rel 429 px with the rung to 1, round 2 0 px with the rung to 1, the cure
  420 px with the rung at 0.9; under `90dvh` the cure 429 px at 0.9. `calcmouse` holds the rung at
  0.9 under both caps in both engines (rel moves it to 1). The side sheet at 0.35: under 95% it
  drags to 0.7 (round 2 no drag); under 35% it holds 0.35 where rel moves the rung to 0.7 behind a
  plate that stays 136.5 wide. `diag`, `rev`, `caprev` and the four `lean` cells drag and rest as
  rel does in both engines. `spill` films one height (506.39), one top and no inline height in both
  engines. Round 2's finger cells stay green: `leantouch` (80.13, rests 0.9), `strip` (273 px on
  all three), `flick` (the box at 157.61 at the lift and the list at 0, where rel scrolls the list
  to 855), `topswipe` (429 or 430 px on every branch), `drawer2` (429, 858, a wheel to 150 and a
  swipe to 579, a swipe down to 150, the rung at 0.9; rel moves it to 1).
- **The three ready rows on the cure, in both engines.** Motion off, closed by the host: the
  Dialog, the detented sheet and the plain right sheet show the scrim on 0 frames, light and dark
  (rel 24 to 25 frames to about 200 ms in Chromium, 12 to 13 in WebKit), and on the open it stands
  whole on its first frame (rel 54 to 65 partial frames to about 530 ms). The armed press with the
  release eaten and a context menu sent: rel −150 px and dragging, the cure 0, in both engines;
  WebKit's native image drag rel −150, the cure 0. The modal bottom sheet binds no wheel listener
  and the non-modal side sheet keeps its one (`kc2.json`, `kw2.json`).
- **Units, types and bytes** (`units.log`). The hand-over's two test files from the cure fail 8 of
  20 over rel's source, 5 over round 2's, none over h3's. The wheel, armed and scrim files fail 2 of
  10, 4 of 8 and 4 of 9 over rel's source. On the cure 454 of 454 over a built `dist/`, on the three
  436 of 436; vue-tsc 0 errors over the cure's source and tests. Packed: the cure 3,234,564 (+662),
  the three 3,233,449 (−453), as the record has them.
- **The stack ahead.** The dwell fold's `cure.patch` touches only dock files, none of the lane's,
  so the three rows should apply over `v11.2.0` as they do over rc.5; LANDING's `git apply --check`
  over the tag stands as the step.
- **The GPU lane.** `readings/r3/g-gpu.json` reads as ROOT.md has it (rows 169 and 180, O-405 and
  the halo, ANGLE on Metal).
- **Two attacks that found nothing.** The cap rule compares `t` times `innerHeight` with a box
  the stylesheet sizes in `dvh`. Under a page scale of 2, Chromium keeps `innerHeight` at 844 (the
  visual viewport reads 422), and Home Assistant measures its keyboard as `innerHeight` less the
  visual viewport, so on its phones `innerHeight` does not follow the keyboard; I have no witness
  of the two parting. (My zoomed swipe cells pressed outside the viewport and read nothing.) A
  finger swipe up on a non-modal sheet at its top rung, its list at the end, moves the page 0 px on
  rel and on the cure (`pagepan`).
- **The record.** LANDING names D15's hold, how it is met and where the row goes; it names the
  listener's cost; SITES keeps a version of each 11.2.1 note without the swipe change. The lint is
  clean on every record file, and the outward notes carry no internal ids.

### Blocking

**B1. The cap read moves a scrolled list in WebKit, at once.** `sheetTakes` sets the box's height
to the top rung, reads it and puts the height back. WebKit clamps the scroll offset of a list
inside the box during that forced layout, and putting the height back does not give the offset
back. A press outside the list (a footer, a caption) arms the sheet whatever the list's scroll,
so the read runs with the list scrolled. The bottom sheet with its list at its end, a mouse
pressed on the footer and moved 10 px up, then let go (`footclamp`, `kw2.json`):

| rest | rel (WebKit) | cure (WebKit) | Chromium, both branches |
| --- | --- | --- | --- |
| 0.6 | the list 1178 to 1167 over five frames (the drag's own growth); the sheet settles at 0.6 | the list 1178 to 924 in one frame (254 px, the box's room to the top rung); it stays at 924 after the sheet settles at 0.6 | the list returns to 1178 |
| 0.3 | 1431 to 1420 | 1431 to 924 in one frame (507 px) | returns to 1431 |

Chromium holds the clamp until its next lifecycle update, by which time the height is back, so the
Chromium cells and the record's `spill` cell (which films the plate, not the offsets inside it)
show nothing. In WebKit the list's content jumps in one frame, which breaks the law that nothing
changes at once, and the row's line that the box is "put back before anything paints" holds for the
plate only. The same read clamps a side sheet's sideways scrollers. No consumer's sheet on
`origin/master` has this shape (keyframes' sheet scrolls as one region, atlas's drawer has no room
to grow, Home Assistant's body is one scroller), so this is the row's own defect, not a site's.
Read the cap without resizing the sheet, for instance from a box laid out beside it with the
sheet's computed `max-height` and `min-height` (for a fixed sheet a percentage and a `calc()` of
one resolve against the same viewport there), or give the offsets back. Witness: `footclamp` in
WebKit, the list losing only what the drag itself grows (about 11 px), with `cap`, `calcdrawer`,
`calcmouse`, `side` and `spill` still green.

**B2. A finger whose first move leans across moves nothing when nothing in the body pans
across.** A finger press in the body that leaves the slop with more travel across than along is
let go. Where the body has no sideways scroller, nothing takes the press. The bottom sheet at 0.6,
a finger on a list row (`diagtouch`, `diag2`, `kc3.json`, Chromium, CDP touch):

| first move, then | rel | h3 and the cure |
| --- | --- | --- |
| 7 px across and 6 up, then 220 px up | the box runs to 83.7 and rests at 0.9 | the box never moves (337.61); the list stays at 0; rests at 0.6 |
| 7 px across and 6 down, then 220 px down | the box runs to 591.52 and rests at 0.3 | the box never moves |
| 5 across and 6 up, or straight, then 220 px up | rests at 0.9 | rests at 0.9 |

Chromium rails the pan that the row lets go to the sideways axis, and nothing scrolls sideways, so
the swipe is lost. On an iPhone, which scrolls a vertical-only list by its vertical part, the same
press would scroll the list while the sheet stays below its top rung, the half of the mix the row
sets out to end. The across rule exists so that "a row of chips pans that way"; let a press go
across only when a box on its path from the target to the sheet scrolls across (as
`scrollIsAtLeadingEdge` reads the vertical axis), and otherwise read it along the axis as rel does.
Witness: these two cells red now and green next, with `strip` and `lean` still green;
`sheet-handover.test.ts`'s "moving mostly across the axis is not the sheet's" then needs a
sideways scroller in its body. (A slow start that reaches 6 across and 5 up in 1 px steps fails on
rel too: the sheet lifts 25 px and drops back on the browser's `pointercancel`. That one is not
the row's.)

**B3. A pen that pans nothing loses the drags round 2 restored for the mouse.** The re-cut reads
direction for a finger or a pen. LANDING names the desktop tablet's pen as unread; Chromium reads
it with a pen sent by CDP (`Input.dispatchMouseEvent`, `pointerType: "pen"`, `pen`, `kc2.json`):

| cell (bottom sheet at 390) | rel | cure |
| --- | --- | --- |
| at the top rung, 12 px up, then 300 px down | drags (384.41), rests at 0.3 | no drag; 681 characters of the list selected, the list scrolled 392 px |
| at 0.6, a first move 8 px across and 4 up, then 116 px up | drags, rests at 0.9 | no drag; 451 characters selected, the list scrolled 32 px |
| at 0.6, 120 px up | drags, rests at 0.9 | the same |

These are round 2's B2 rows, now for a pen. A Mac tablet's pen moves a pointer and pans nothing,
as here; an iPad's pencil pans. Read direction, and cancel touchmoves, only for a touch press, so
a pen reads as rel reads it (an iPad's pencil then keeps today's behaviour, both moving below the
top rung, and nothing regresses), or put the trade to the owner with these numbers. Either way the
CHANGELOG line says which pointers it covers.

**B4. SITES' atlas note states a fact the record does not hold.** It tells atlas that in its
trace "a swipe the other way brought it back to 0". The record's sources on atlas's trace
(`audit/phone-scroll/NOTE-atlas.md:21`, `VERIFY.md:342`, `ROOT.md:3977`) name only the list at
150 px before and after a 273 px finger swipe up, and I found no swipe back to 0 in them, in
atlas's branches or in sci-report. The note goes now; cite the source or cut the clause.

### Notes

1. **The cap read's cost.** With 3,000 body rows and the CPU slowed 4x, the move that crosses the
   slop takes 12.2 to 13.8 ms to dispatch on the cure and 6.3 to 7.8 ms on rel (`cost`, three runs
   each); the other moves read the same. Name it in LANDING beside the listener's cost. A cure for
   B1 that lays out a small box beside the sheet should cost less.
2. **The waiting mouse selects text.** Under a cap at the rung, the mouse's 12 px up starts a text
   selection that scrolled the drawer's list 58 px in WebKit before the drag down (rel 29 px,
   `caprev`). The CHANGELOG says the drag up is left to the page, which covers it.
3. **The iPhone read.** Add a thumb's arced swipe up at the middle rung to it: B2's cure decides
   how that goes on a phone, and the slow diagonal start above fails on rel already.

### For round 4

- The hand-over: B1 to B3 cured, with `footclamp` in WebKit, `diagtouch` and `diag2`, and the
  `pen` cells red on this cut and green on the next, and every cell listed under "What held" still
  green.
- SITES: the atlas note's clause on a swipe back to 0 sourced or cut (B4), before it goes.
- The three ready rows need nothing more. Check `cure-without-d15.patch` with `git apply --check`
  over `v11.2.0` when it tags.

### Machine notes

No guard refusal. The first WebKit run waited for the exclusive lock and ran 04:51:15 to 04:53:24;
Chromium ran after it, 04:53 to 04:57:12, then 04:57:28 to 04:59:53 (under `--cpu-cores 0`, for
the cost cells); the second WebKit run took the lock at once, 05:01:17 to 05:02:20; a short
Chromium run 05:02:57 to 05:03:34; units, the build and pack and vue-tsc 05:03:55 to 05:06:13. Two workers, no two of my runs overlapping. My trees are **not** deleted: the session's
permission check refused the removal of `trees/k3` (29M) and `trees/k3-dist` (16M), and I did not
work around it, so no line is written in `~/.dev-logs/disk-reclaim/DELETED.tsv` for them. Their
readings are taken; `critic/r3/setup.sh` and `build.sh` remake them. `trees/k3` is on `rel`,
clean. `trees/k2` and `trees/k2-dist` (round 2's) are not mine and stay. No server or browser of
mine is left running.
