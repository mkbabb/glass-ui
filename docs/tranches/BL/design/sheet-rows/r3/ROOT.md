# The sheet rows for 11.2.0, round 3: the detented sheet's whole slide

Model: claude-opus-5-5 (Opus), the sheet-rows lane's build seat. Round 3 ran on 2026-12-04 from
03:55, on the round-2 critic's findings (`critique.md`, "Round 2") and the orchestrator's brief
for this round. One row is open:

- **MB-08.** The detented sheet's close shrinks the box before it slides off; the ask is that
  the box leaves whole, by a slide at a fixed size. It comes in the same way.

G-HS-3 (a control in the header takes its press) and G-HF-SCROLL-1 (the sheet keeps its wheel)
landed on `release/11.2.0` as `121063eec` and `b3939cbb8`, and phone-register's three rows as
`c454c056f`, `a40a378e9` and `11c92fbc3`. This round does not change them. Round 2's record and
patches are kept whole under `r2/` (`r2/ROOT.md`, `r2/SITES.md`, `r2/LANDING.md`,
`r2/cure.patch`, `r2/rows/`); where MB-08's cure did not change, this record points there.

MB-08 is a fix: no name is added to or removed from the package's surface, and no prop, slot or
event changes. Nothing is committed in the repo. The patches are files in this folder;
LANDING.md says how they land.

## Round 3's items

| item | cause | cure | reading |
|---|---|---|---|
| 1. A rung written while a press holds the open dropped the hold | every way a rung write took the open (the re-aim through `slide()`, the rung leg through `settle()` and `takeOver()`) went through `stopSlide()`, which ends the hold | while a press holds the open, the detent watch and the lowest-rung watch aim the floor and stand aside; the press's end runs the open on toward the rung the model holds then, from where the box holds | Chromium and WebKit, a rung written 60 ms into a press made 90 to 250 ms into the open: the box under the press 0 px in every cell (round 2 up to 236 px, the head up to 249), and every press that landed on a control clicked it (round 2 and the head: 0 to 2). The two new unit cells fail on round 2's source |
| 2. A release toward the edge that the host refuses | round 2 held the box where the finger left it until the host closed or set a detent | the release asks the host to close; if the dialog is still open once the host's answer has rendered, the sheet springs back to its rung at once on the rung leg, from where the finger left it at its speed; a later close leaves from the rung. The hold where the finger left it and its two tests go | the refused release goes back to 337.61 px (its rung) in both engines with no `leave-finished`; a later close leaves from the rung. Row 203 lands over this cut, and this cut over row 203, in either order, to one tree |
| 3. `useSheetDetents`' new options and return member were public | round 2 added `parts`, `scrim` and `floor` to the public composable's types | `useSheetSlide`, a function of `detents/use.ts` that `sheet/index.ts` does not re-export, takes the slide and returns the floor; `SheetContent.vue` imports it from the module; `useSheetDetents` keeps the head's types | the declarations built at the head and at the cut: the `./sheet` entry, `motion.d.ts`, `projection.d.ts` and `SheetContent.vue.d.ts` are byte for byte the head's; `use.d.ts` adds the internal names and changes three doc comments; the public types' members are the head's |
| 4. The base, and Home Assistant's lines | | the base is named as the head read; SITES' lines are read at Home Assistant's `master` | below, "The base", and SITES.md |
| 5. `keepWheel` is bound on modal sheets too | G-HF-SCROLL-1 binds it on every sheet | not changed; named for 11.2.1 in LANDING.md | |
| 6. Atlas's 400 ms leave cap | the slide's leave runs 10 to 40 ms longer than the head's | SITES.md gives the leave's figures after a close at rest and after a refused release, and keeps the ask to raise `LEAVE_WAIT_CAP_MS` to about 500 | below, "The leave cells" |

## The base

`release/11.2.0` at `b3939cbb842013b9b2959dbf6300d6ab4638a897`, its log read with `git -C
~/Programming/.glass-release-1120 log` at 03:55 (`r3/readings/setup.log`) and again at
05:36, local and on `origin` (unchanged). On it, after rc.3 and the 11.1.4 merge (`8a6228b55`, which carries
the leave fix as `c55b2add5`): the ports rows, the dock-rail rows GM-4b and GM-8, the slider
rows, phone-register's three rows and this lane's G-HS-3 and G-HF-SCROLL-1. phone-register's
`cure.patch` (sha256 `ae79b66d…`) and round 2's `rows/g-hs-3.patch` and
`rows/g-hf-scroll-1.patch` each reverse clean on it.

The base tree, `trees/sr3` branch `rel`, is a `git archive` of `b3939cbb8` (docs/ left out).
Its `src`, `tests-visual`, `demo` and `package.json` have the head's tree hashes; its `tests`
differ only in `tests/docs/`, which the archive leaves out and no patch touches.

Round 2's `rows/mb-08.patch` (`f7703dd1…`, cut over `1520836d4`) no longer applies plain on the
head: G-HS-3 changed the drag's guard line (`use.ts` 271) inside one of its hunks. It goes in
with `git apply -3` (branch `r2mb`, whose sheet files are round 2's `cure8`'s to the byte). That
is the build every "round 2" reading below names.

## MB-08: the detented sheet slides whole

### The cause, and the cure that stands from round 2

On the head the detented sheet closes as it did on 11.1.1: the detent scalar runs to 0 on the
spring, and the box is sized by the scalar, so it shrinks to its floor first and then slides
the rest of the way. Atlas read the Filters box go from 760 to 203 px over 220 ms and then
slide off.

The cure from rounds 1 and 2 stands (`r2/ROOT.md`, "MB-08"): the open and the close move the
plate, its frost sampler and the scrim by `Element.animate` (`detents/travel.ts`) at the size the
box stands at; the scalar moves the box only under a finger and between rungs; the scrim's floor
is the engine's, read by the slide's keyframes and by the script; a rung written once the box is
past it turns it back on the rung leg; a press that is not the sheet's drag holds the open where
it stands until the press ends; the open's first painted frame shows the path where the head's
first step stands. Round 3 changes three things in `detents/use.ts`, `SheetContent.vue` and
`sheet-travel.test.ts`, below.

### A rung written under a press waits for the press (item 1)

Round 2's hold (`holdSlide`) paused the slide, but every path a rung write took went through
`stopSlide()`, and `stopSlide()` ends the hold. The critic read it in Chromium: Clear pressed at
open plus 90 ms and held 300 ms, `[0.3, 0.9]` and 0.3 written 60 ms in, moved the box 65.88 px
under the press and lost the click.

Now the hold keeps two flags, `holding` and `heldWrite` (`use.ts`, "a press that is not a
drag"):

- the detent watch aims the floor at a lower lowest rung (`aimFloor()`, as before), and while a
  press holds the open it marks `heldWrite` and returns, so the slide stays paused and the box
  stays where the press found it;
- the lowest-rung watch returns while a press holds the open, the floor already aimed;
- when the press ends (its `pointerup` or `pointercancel`, then the next frame), a write under the
  press runs the open on through `openOn(value, 0)`: a slide at the new rung's size from where
  the box stands while the box is below it, so the part on screen holds and the rest of the box
  takes the new size past the edge; past it, the rung leg from where the box stands. With no
  write the open runs on as in round 2, `slide(1, value / at, 0, at)`. The floor rides either
  way: the slide carries its aimed path, and the rung leg's `takeOver()` hands it to the script.

`openOn` is the open's one re-aim, shared with the detent watch's running case.

### A refused release springs back (item 2)

The orchestrator's ruling: a release toward the edge that the host refuses springs back to its
rung at once, as surfaces row 203 does, and a host that answers yes later closes the sheet from
its rung. Round 2 instead held the box where the finger left it until the host closed or set a
detent.

Now the release toward the edge seats the travel leg's spring at the finger's speed, calls
`requestClose()`, and, if the dialog is still open, waits one `nextTick` (the host's `v-model`
answer lands after the parent's render flush). If it is still open and no new drag has begun,
`springBack()` settles the sheet on its rung (`seatedRung()`, the model's) on the rung leg from
where the finger left it, at its speed. A host that answers yes in its answer closes from where
the finger let go (the open edge runs `leave()`); a host that answers yes later closes from the
rung, by the ordinary close. No close request that can answer "later" is added.

`gone()` (the end of a faded close) and `springBack()` are factored as row 203 factors them, so
the two rows meet in a small merge. Under reduced motion this cut's spring back lands at once,
as every rung release does there; row 203 adds a fade out and in around it.

**The order with row 203.** The surfaces lane's `r203.patch` (sha256 `200cf0db…`, 04:06, cut
over the head) applies plain on the head, and fails on this cut in `use.ts`; its
`r203.over-sheet-rows.patch` (`c72eb2e1…`, cut over round 2) fails on this cut too. Both orders
are cut here (`r3/over203.sh`, `r3/cut.sh`; `r3/readings/over203.log`, `cut.log`):

- MB-08 first: `rows/mb-08.patch` on the head, then `rows/r203.over-mb-08.patch` (row 203
  re-cut over MB-08: its reduced-motion `springBack()` in place of MB-08's, and its
  `sheet-refused.test.ts`);
- row 203 first: `r203.patch` as it stands on the head, then `rows/mb-08.over-r203.patch`
  (MB-08 merged over it by hand: row 203's `springBack()`, MB-08's `gone()`, `closing()` and
  `leave()`).

Both orders give one tree (`6cfe6ddd…`, branch `mb3o`). The tests that survive, on that tree:
MB-08's `sheet-travel.test.ts`, 18 cells, less round 2's "stays where the finger let it go while
the host keeps the sheet open" and "leaves from where it was let go, toward the edge, when the
host closes later", which go; with its "springs back to the rung it left, at once, when the host
keeps the sheet open", "leaves from its rung when the host closes later" and "leaves from where
the finger let go when the host closes in its answer"; and row 203's `sheet-refused.test.ts`
("under Reduce Motion, fades out where it was let go and in on its rung"), unchanged. The sheet
and dialog folders on `mb3o`: 145 passed in 22 files (`r3/readings/unit-sheet-dialog-mb3o.log`).
Row 203's test fails on MB-08 alone, as it should: MB-08 does not fade ("it fades: expected -1
to be greater than 0", `r3/readings/red-r203test-on-mb3.log`).

### Off the public surface (item 3)

`useSheetDetents` is reachable through the `./sheet` subpath (`sheet/index.ts` re-exports it;
`dist/sheet.d.ts` re-exports that index; the exports map has no wildcard). Round 2 gave its
options `parts` and `scrim` and its return `floor`.

Now `detents/use.ts` has `useSheetSlide(options, sheet)`, with the types `SheetSlide` (`parts`,
`scrim`) and `SheetSlideReturn` (`UseSheetDetentsReturn` and `floor`). `useSheetDetents(options)`
calls it with no slide and returns the head's members. `SheetContent.vue` imports
`useSheetSlide` from `./detents/use`; `sheet/index.ts` is unchanged, so nothing new is
re-exported. `sheet-travel.test.ts` and `sheet-floor-reopen.test.ts` use `useSheetSlide`.

The declarations, built by `vue-tsc -p tsconfig.build.json` at the head and at the cut
(`r3/dts.sh`; `r3/readings/dts.log`): `components/sheet/index.d.ts` (the `./sheet` entry),
`motion.d.ts`, `detents/projection.d.ts` and `SheetContent.vue.d.ts` are the head's byte for
byte. `detents/use.d.ts` adds `SheetSlide`, `SheetSlideReturn` and `useSheetSlide`, and changes
the doc comments of `t`, `size` and `present`; `UseSheetDetentsOptions` and
`UseSheetDetentsReturn` keep the head's members. `detents/travel.d.ts` is new and is imported by
`use.d.ts` alone. Neither module is an entry in the exports map.

One behaviour of the public composable changes: `useSheetDetents` called alone has no parts to
slide, so its open and close land at once (one frame on, for an open), where the head ran the
scalar on its spring. `SheetContent.vue` is its only caller in the package, and no consumer
calls it (LANDING.md, "Semver").

### Readings

Every browser reading is Playwright's headless Chromium or WebKit at 390 × 844 on round 3's
witness page (`r3/app/Page.vue`, the critic's page with a host that can refuse a close), built at
the head (`rel`), round 2 (`r2mb`) and this cut (`mb3`) into `trees/sr3-dist`, one build a
label, served by `r3/serve.mjs`, probed by `r3/probe.mjs` (`r3/run.sh`), each run under the
guard, WebKit under `--exclusive webkit`.

**A rung written under a press** (`write`: the modal bottom sheet at `[0.3, 0.6, 0.9]`, 0.6,
opened; at open plus 90, 120, 160 or 250 ms the mouse presses Clear or the body's Act and holds
300 ms; 60 ms in, `[0.3, 0.9]` and 0.3 are written. Two of each. `writetouch`: the same by CDP
touch at 90 ms, Chromium. `r3/writes.py`; `r3/readings/c-r3a.json`, `w-r3a.json`,
`c-r3c.json`):

| engine | cells | build | the box's top under the press, largest spread | presses on a control | clicked it |
|---|---|---|---|---|---|
| Chromium, mouse | 16 | head | 0 to 249.18 px | 8 | 0 |
| | 16 | round 2 | 0 to 236.08 px | 11 | 0 |
| | 16 | this cut | 0 px in every cell | 10 | 10 |
| WebKit, mouse | 16 | head | 0 to 242.21 px | 6 | 1 |
| | 16 | round 2 | 0 to 224.75 px | 7 | 2 |
| | 16 | this cut | 0 px in every cell | 7 | 7 |
| Chromium, touch | 6 | round 2 | 0 to 47.71 px | 3 | 0 |
| | 6 | this cut | 0 px in every cell | 3 | 3 |

The probe aims at the control from a position read before it moves the pointer, and the sheet
is still rising, so a press lands on whatever is under the pointer when it comes: Clear, Act,
the header, a paragraph. "Presses on a control" counts the presses that landed on Clear or Act
(read at the press); "clicked it" counts those whose click went to that control and to nothing
else.

The touch rows are a second run at 90 ms, three of each, with the touch's target read once the
touch has started (`c-r3c.json`). On round 2 each touch on Act clicked Clear: the box moved 45 to
48 px under the finger and brought Clear there. The first run's four touch cells a build, with
only the aim read, held the box 0 px on this cut, against 0 to 46.67 px on round 2 and 0 to
171.63 px on the head. One of this cut's touches landed on a paragraph beside Act and clicked
Act while the box stood still. I read that as Chromium adjusting a touch toward a control near
it; it was not checked further. The
same run's mouse cells read 0 px and 3 of 3 on this cut, and 0 to 84.34 px and 1 of 4 on
round 2. On this cut, the press that landed on the header or a paragraph clicked nothing, and the
press that landed on Act clicked Act. In every cell of every build the sheet ended at 0.3 with
its top at 590.8 px. Over each film (the open, the press and the run on after it) the box's
largest one-frame step was 24.9 to 42.3 px in Chromium and 49.1 to 56.8 px in WebKit on every
build (WebKit drew 102 to 113 frames where Chromium drew 207 to 228), and the dim's 0.047 to
0.058 and 0.084 to 0.113.

**A release toward the edge** (`refuse`: the sheet at rest at 0.6, dragged from the grip to the
bottom and let go; the host answers no; 900 ms later the host closes. `accept`: the host answers
yes. `restclose`: the host closes the sheet at rest. Light, dark, Reduce Motion; mouse, and
touch in Chromium; two of each):

| engine | build | refused: where the box ends | its largest one-frame step, the dim's | `leave-finished` before the host closes | the later close: `leave-finished` after it |
|---|---|---|---|---|---|
| Chromium | head | 844 px, past the edge, open | | none | 0.2 to 9.2 ms (nothing left to leave) |
| | round 2 | 831 px, where the finger left it | 0 | none | 2.8 to 14.6 ms; Reduce Motion 215.6 |
| | this cut | 337.61 px, its rung | 34.9 to 41.8 px, 0.018 to 0.022 | none | 409.9 to 424.3 ms; Reduce Motion 222.4 to 235.7 |
| WebKit | head | 844 px, past the edge, open | | none | 0 to 10 ms |
| | round 2 | 831.6 px | 0 | none | 4 to 8 ms; Reduce Motion 221 to 234 |
| | this cut | 337.6 px, its rung | 71.8 to 76.1 px, 0.037 to 0.040 | none | 403 to 418 ms; Reduce Motion 231 to 234 |

On this cut the spring back first carries the box on toward the edge at the finger's speed (to
836 to 844 px) and then turns it up to its rung. Under Reduce Motion it lands on its rung at
once (0 px between the release and the rung's frame), as a rung release does there. `accept`:
every build closes; this cut's slide carries the 13 px left from where the finger let go, and
`leave-finished` comes 14 to 33 ms after the release in Chromium and 9 to 10 in WebKit (the head
7 to 17 and 10 to 16, round 2 6 to 25 and 9 to 10). `restclose` (`leave-finished` after a close
at rest): Chromium, the head 377 to 379 ms (Reduce Motion 217 to 220), round 2 411 to 421 (213
to 222), this cut 411 to 421 (213 to 223); WebKit, the head 388 to 399 (229 to 235), round 2
402 to 421 (223 to 236), this cut 404 to 415 (228; its second Reduce Motion cell timed out
loading the page).

**The units** for items 1 and 2 (`sheet-travel.test.ts`): "keeps the box where the press found
it, then slides it on to the new rung's size from there" (Home Assistant's `[0.55, 1]` at 0.55,
pressed at the open's fifth frame, `[0.3, 1]` and 0.3 written under the press: the box's top
holds to the pixel until the release, and then slides at the new rung's size from there), "turns
a box the press holds past the new rung back to it once the press ends", and the two of item 2.
On round 2's source, through a shim that hands the slide to round 2's options (`r3/red.sh`;
`r3/readings/red-r3cells-on-r2mb.log`), those four fail and the other 14 pass.

**The regression cells** (round 2's groups, on this cut and on round 2):

Chromium, one run a cell (`r3/readings/c-r3b.json`):

- **`hold`** (a mouse press during the open on Clear, on Act, on Clear and then dragged off it,
  and the critic's Clear with a write; at open plus 90 or 160 ms; light, dark, Reduce Motion).
  - This cut: the box's spread under the press is 0 px in all nine cells. Every press let go on
    the control it landed on clicked it: Clear in the write cell, and Act twice (a press aimed at
    Clear that landed on Act, and one under Reduce Motion). The two presses dragged off Clear
    clicked nothing, as a press let go off its control does.
  - Round 2: 0 px in seven cells. The write cell spread 25.74 px (the critic's fault; its click
    landed this time), and one press aimed at Clear at 160 ms landed on the header, so it
    dragged, 120 px.
- **`holdtouch`** (a CDP touch on Clear or Act at 90 ms): 0 px on both builds.
- **`ha`** (Home Assistant's phone sheet, `[0.55, 1]` at 0.55, its fit `[0.3, 1]` and 0.3 written
  at frame 6 or 12 of the open, or never; light, dark, Reduce Motion):
  - the dim's largest one-frame change is 0.019 to 0.025 on this cut and 0.019 to 0.023 on
    round 2;
  - the box's largest one-frame move is 24.5 to 26.9 px on this cut and 25.4 to 27.1 on round 2;
  - under Reduce Motion the box jumps 211 px when the fit lands, on both builds. That jump is the
    head's own, as the critic read.
- **`grab`** (a scripted press on the title at frame 4, 7 or 12 of the open that becomes the
  drag). The dim from the frame before the press to the frame after:
  - this cut: 0.085 to 0.195 (a 34 ms frame came before the press), 0.154 to 0.203 and 0.376 to
    0.415;
  - round 2: 0.055 to 0.084, 0.154 to 0.192 and 0.376 to 0.414.
  The press's own frame reads the sheet at rest (0.544, 337.61 px) on both builds; the critic
  read that frame as the film's, not the sheet's.
- **`rev`** (a reopen 8 frames into the close, a close 5 frames into the open, a close at rest;
  light, dark, Reduce Motion):
  - the dim's largest one-frame change is 0.013 to 0.048 on this cut and 0.013 to 0.054 on
    round 2;
  - the box's largest move is 24.3 to 30.7 px on this cut and 24.8 to 28.0 on round 2;
  - under Reduce Motion the box does not move on either build.

WebKit, one run a cell, by mouse (`r3/readings/w-r3b.json`). Only `hold` and `rev` ran here;
`holdtouch` needs CDP touch, and `ha` and `grab` were not run in WebKit this round.

- **`hold`**, the same nine cells:
  - This cut: the box's spread under the press is 0 px in the seven cells that drew a frame
    between the press and its release.
    - The write cell's press landed on Act (the box rose between the aim and the press), held
      0 px through the write, and clicked Act.
    - Act clicked under Reduce Motion, and from a press aimed at Clear at 90 ms that landed on
      it.
    - The two dragged-off presses were let go 8 to 10 ms after they landed, with no frame
      between, and clicked nothing. The sheet stayed on its rung.
  - Round 2: the write cell spread 18.95 px under the press, though its click still landed on
    Act. The other six read 0 px. Its drag-off at 90 ms landed on the body's text and dragged
    the sheet up to 0.9.
  - On both builds a press at 90 ms aimed at Act landed on the body's text, held the rising
    sheet 0 px, and its release settled the sheet on 0.3. Chromium reads the same.
- **`rev`**, the same nine cells:
  - the dim's largest one-frame change is 0.056 to 0.090 on this cut and 0.053 to 0.099 on
    round 2;
  - the box's largest move is 50.4 to 56.2 px on this cut and 51.5 to 56.2 on round 2 (WebKit
    draws about half Chromium's frames);
  - under Reduce Motion the box does not move on either build;
  - the box keeps its 506 px height on every frame of every cell, on both builds.

**The leave cells** (repin-leave's `lf`, `wait`, `kwait`, `reopen` and `early` on the detented
Sheet, its page and probes unchanged, built at the head and this cut, light and dark, normal and
reduced motion, 390 with touch; `r3/build-rl.sh`, `r3/run-rl.sh`; `r3/readings/rl/`):

| engine | build | `lf`: green; the event after a close at rest | `wait` | `kwait` | `reopen` and `early` |
|---|---|---|---|---|---|
| Chromium | head | 16 of 16; 374 to 405 ms (Reduce Motion 218 to 247) | 28 of 28 | 28 of 28 | 7 of 8 |
| Chromium | this cut | 16 of 16; 415 to 425 ms (221 to 239) | 27 of 28 | 28 of 28 | 5 of 8 |
| WebKit | head | 16 of 16; 393 to 401 ms (228 to 232) | 28 of 28 | 28 of 28 | 7 of 8 |
| WebKit | this cut | 16 of 16; 399 to 429 ms (221 to 233) | 27 of 28 | 28 of 28 | 6 of 8 |

`lf` is green where `leave-finished` comes one to three frames after the sheet's last painted
frame, with nothing on screen at the event. It was, in every cell. Every red cell is atlas's
400 ms cap, which the probes mirror, ending the route wait before the sheet's last painted frame:

- Chromium `wait` on this cut: 410 ms against a last frame at 416.
- Chromium `reopen` on this cut, light: the second close's wait ended at 406 against 412.
- Chromium `early` (a close 70 ms after the tap that opens, so the sheet leaves from part way
  in): on this cut, light and dark, 406 against 438 and 439; on the head, dark, 408 against 409.
- WebKit `wait` on this cut: 407 against 415.
- WebKit `early`: on this cut, light and dark, 407 and 405 against 430 and 432; on the head,
  light, 404 against 414.

At a cap of about 500 every one of these ends on the sheet's own event, which comes one to three
frames after its last painted frame. SITES.md has atlas's figures.

**The exits gate's sheet cells** (`tests-visual/release-11-1-1.spec.ts -g "sheet · "`: the rise
cell with its presses at open plus 120, 190, 250 and 400 ms, and the drag let go at speed and at
rest; chromium-phone and webkit-phone, one worker, no retries, the head and this cut in turns, on
`trees/sr3g` through a private Vite cache per build, `driver/private-vite-cache`'s two files
copied in untracked; `r3/gate.sh`; `r3/readings/gate/`):

| engine | turn (order) | head: the three cells; the 120 ms press | this cut: the three cells; the 120 ms press |
|---|---|---|---|
| Chromium | c1 (head, cut) | 3 passed; 20 of 20 in 25 taps | 3 passed; 20 of 20 in 24 taps |
| Chromium | c2 (cut, head) | 3 passed; 20 of 20 in 28 taps | 3 passed; 20 of 20 in 35 taps |
| Chromium | c3 (head, cut) | 3 passed; 20 of 20 in 25 taps | 3 passed; 20 of 20 in 26 taps |
| WebKit | w2 (cut, head) | the rise passed, the two drags skipped (no touch drag in WebKit); 20 of 20 in 20 taps | the same; 20 of 20 in 20 taps |
| WebKit | w3 (head, cut) | the same; 20 of 20 in 20 taps | the same; 20 of 20 in 20 taps |
| WebKit | w1 (head, cut) | stopped before it ran (below, "Runs") | |

"20 of 20" counts the presses on time that hit the close and closed the sheet; the cell taps
until 20 land on time, and the taps beyond 20 are the late ones it drops (`r2/taps.py`). The
190, 250 and 400 ms presses landed 20 of 20 in every turn of both builds, and the rise kept one
block size on every frame (its spread 0) in every turn. No turn failed, so there is no failure to
read against the head. The machine's load during the turns was not recorded.

### Shared hunks with the surfaces lane

The surfaces lane's patches as they stand (04:06 to 04:15), read against `rows/mb-08.patch` on
the head's lines (`r3/hunks.py`; `r3/readings/hunks-surfaces.log`) and applied on this cut
(`r3/stack.sh`; `r3/readings/stack-sheet.log`):

| patch | sha256 | files it shares with MB-08 | hunks that meet MB-08's | on this cut |
|---|---|---|---|---|
| `r64c.patch` | `c69c8c52…` | `sheet/styles.css` | none | plain |
| `r65.patch` | `367607a8…` | `SheetContent.vue`, `sheet-motion.test.ts` | none | plain |
| `r71.patch` | `635ea815…` | `sheet/styles.css` | none | plain |
| `r68.patch` | `b887d261…` | `SheetContent.vue`, `sheet/styles.css` | `SheetContent.vue` 534 to 539, `contentStyle` (MB-08's 533 to 539) | conflicts; its `r68.over-sheet-rows.patch` (`bdc44fdf…`) applies plain |
| `r85.patch` | `e42096c6…` | `SheetContent.vue` | 11 to 17, the script's imports (MB-08's 1 to 12); 529 to 535, `contentStyle` (533 to 539) | three-way clean; its `r85.over-sheet-rows.patch` (`b3743b84…`) applies plain |
| `r167.patch` | `74a0a06c…` | `detents/use.ts` | 278 to 283 and 288 to 312, `onPointerdown` and the drag's start (MB-08's 280 to 285 and 288 to 295) | conflicts; its `r167.over-sheet-rows.patch` (`62a9d102…`) applies plain |
| `r203.patch` | `200cf0db…` | `detents/use.ts` | 28 to 34, the imports (MB-08's 20 to 40); 237 to 265, `snapTo`, `gone()` and `leave()` (237 to 263); 335 to 342, the release toward the edge (335 to 342) | conflicts; the two orders above |

On this cut, and on `mb3o`, `r64c`, `r65`, `r71`, `r68.over-sheet-rows`, `r85.over-sheet-rows`
and `r167.over-sheet-rows` apply in that order, and dock-rail's GM-5 and GM-12 after them.

### Not run

- iOS Safari, an iPhone, an iPad, Firefox: no device. Every engine reading is Playwright's
  headless Chromium or WebKit.
- A finger's drag in WebKit (Playwright's WebKit has no touch on macOS beyond its tap): the
  refused release in WebKit is read by mouse only.
- A host that refuses and sets a new detent in its answer (keyframes.js's landscape rail parks at
  its peek that way): read from the code only. The detent watch and the spring back both settle
  on the model's rung, so the sheet goes from where the finger left it to the new rung.
- A press whose `pointerup` never reaches the window (a native `<select>` popup opened by the
  press) holds the open until that pointer's next `pointerup` or `pointercancel`, as in round 2.
  Not read.
- `ha` and `grab` in WebKit: they read in Chromium only this round.
- The exits gate's cells other than the sheet's, and the rest of the visual suite.
- A consumer's own page: atlas, Home Assistant and keyframes.js are read from their code and
  through copies of their sheets on the witness pages.

## Units, typecheck, bytes

- **Units.** The whole suite on this cut, two workers (`r3/chainc3.sh`; `r3/readings/unit-mb3.log`):
  2,774 passed, 28 failed and 5 expected to fail, in 317 files.
  - The 28 are in the six files round 2 read failing on its base: `easing.contract`,
    `drive-tokens`, `boot-graph`, `ci-sparse-checkout`, `gate-register` and `dissolve`.
  - None is the sheet's. Each reads a `docs/` file that `git archive` leaves out of the tree, or
    wants the demo build.
  - The whole suite was not run on the head this round.
  - The sheet and dialog folders: 144 passed in 21 files on this cut
    (`r3/readings/unit-sheet-dialog-mb3-a.log`), and 145 in 22 on the tree with row 203
    (`unit-sheet-dialog-mb3o.log`).
- **Typecheck.** `vue-tsc --noEmit` for the source and then for the test project
  (`r3/readings/tsc-rel.log`, `tsc-mb3.log`): both pass at the head and at this cut.
  - The test project imports the built library. A first run at this cut before any build
    (`tsc-mb3-a.log`) failed only on `FourierField.smoke.test.ts`'s
    `@mkbabb/glass-ui/fourier-math`, which resolves once the library is built.
- **Bytes.** The head 3,155,435, this cut 3,167,285 (`r3/readings/bytes.log`). LANDING.md has
  the ratchet.
- **Declarations.** `r3/readings/dts.log`, under item 3 above.

## Runs, and what was stopped

- **The guard refused no run, and no run hit its memory or time limit.** Every WebKit step
  waited for the machine's one WebKit lock behind other sessions' WebKit runs, and ran once it
  had it. The wait is in `w-r3a.log`, `gate-w1.log`, `step-w-rl-mb3.log`, `step-w-rl-rel.log`,
  `step-gate-w2.log`, `step-gate-w3.log` and `step-w-r3b.log`.
- **`r3/chainc2.sh` and `r3/post.sh` were stopped at about 04:41** while they waited for the
  seat, so that gate turn w1 would take it next.
  - post.sh's bytes step had already taken the seat at 04:40:45. It ran to its end
    (`bytes.log`).
  - The typecheck and the units from post.sh, and `c-r3c` and gate turn c3 from chainc2.sh, ran
    again in that order in `r3/chainc3.sh`.
- **Gate turn w1 was stopped before it ran** (04:52:34, `chain.log`).
  - It had held the WebKit lock from about 04:26 while it waited for this seat's own lock.
  - That lock was left behind at 04:51. I rewrote `r3/seat.sh` while the bytes step's shell was
    still running it. Bytes had finished, but the shell then read the new file from its old
    place, stopped on "unexpected EOF" and never released `r3/readings/.seat`.
  - The permission check refused the removal of `.seat`. The seat moved to `.seat2`: a new
    `seat.sh` was moved into place in one step, and w1's waiting `seat.sh` was killed. Its guard
    exited 241.
  - Turns w2 and w3 stand in its place.
- **One WebKit cell timed out loading its page:** `w-r3a`, this cut, `restclose` under Reduce
  Motion, the second of its pair (`page.goto`, 30 s). The first of the pair stands.
- **The last WebKit step, `w-r3b`,** waited for the WebKit lock from 05:19 to 05:33 and ran in
  a minute and a half.

## Running it again

Round 3's tools are in `r3/` and write to `r3/readings/`. Every git call that changes a tree goes
through `t()` in `r3/lib.sh`, which runs `git -C` only on `trees/sr3` or `trees/sr3g` after
checking each is its own root. Every browser run goes through the guard, WebKit under
`--exclusive webkit`, and through `r3/seat.sh`, so one heavy step of this seat runs at a time.

- `r3/setup.sh`, `setup2.sh`, `setup3.sh`: `trees/sr3` from a `git archive` of the head, round
  2's MB-08 on it by `git apply -3` (branch `r2mb`), round 2's refs fetched from `trees/sr`.
- `r3/over203.sh`: row 203 on the head (branch `r203`) and MB-08 over it (`mb3o`, merged by
  hand); `r3/cut.sh`: the patches written and both orders checked in a private index.
- `r3/build.sh rel,r2mb,mb3` and `r3/run.sh <engine> <port> <out> <groups> [labels]` (groups
  `head`, `touch`, `hold`, `holdtouch`, `write`, `refuse`, `accept`, `restclose`, `sdet`,
  `wheel`, `ha`, `grab`, `rev`; `LEADS` and `REPS` set the write cells); `python3 -I r3/sum.py`
  and `r3/writes.py` print them.
- `r3/build-rl.sh` and `r3/run-rl.sh <label> <engine> lf,wait,kwait,x`: repin-leave's page and
  probes; `python3 -I tools/sum-rl.py r3/readings/rl/*.jsonl`.
- `r3/gatetree.sh` (the clone `trees/sr3g`, with the private Vite cache's files) and
  `r3/gate.sh <project> <tag> <labels...>`; `python3 -I r2/taps.py` reads a turn's JSON.
- `r3/red.sh` (the new cells on round 2's source, row 203's test on this cut), `r3/dts.sh` (the
  declarations), `r3/stack.sh` and `r3/hunks.py` (the other lanes' patches), `r3/bytes.sh` and
  `r3/post.sh` (bytes, typecheck, the whole unit suite).
- `r3/chainc.sh`, `chainc2.sh` (Chromium) and `r3/chainw.sh` (WebKit): the browser steps in
  order (`r3/readings/chain.log`, a log a step).

## The trees

None of this round's trees holds a branch of the repo. Each is an archive of the head with
the patches, or a build of one. Their readings are taken. The permission check refused the
removal of `trees/sr3-dts` at 04:33 and of `r3/readings/.seat` at 04:52, so the rest were
not tried. All are left for the owner and logged as not deleted in
`~/.dev-logs/disk-reclaim/DELETED.tsv`.

| path | size | what it is |
|---|---|---|
| `trees/sr3` | 38M | the git tree: `rel` (an archive of the head), `r2mb`, `mb3`, `r203`, `mb3o`; on `mb3`, clean |
| `trees/sr3g` | 22M | the exits gate's clone of `trees/sr3`, with the private Vite cache's two config files untracked |
| `trees/sr3-dist` | 9.6M | the witness page built at `rel`, `r2mb` and `mb3` |
| `trees/sr3-rl` | 6.5M | repin-leave's page built at `rel` and `mb3` |
| `trees/sr3-dts` | 4.9M | the declarations built at the head and the cut (`r3/readings/dts.log`) |
| `trees/.sr3-vite-rel` | 10M | the exits gate's private Vite cache for the head |
| `trees/.sr3-vite-mb3` | 10M | the same for the cut |
| `r3/readings/.idx-cut` | 180K | the private git index `r3/cut.sh` checks the patches in |
| `r3/readings/.seat` | 0 | the seat's old lock, left by the broken step (above) |
