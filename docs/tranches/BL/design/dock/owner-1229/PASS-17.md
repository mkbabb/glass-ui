# The dock, pass 17: the capsule, the one mark and the window, on `bl/dock/wi8`

2026-12-30, 03:52 by this Mac's clock (`date`). Written by the fold seat, claude-fable-5-2 (from its own system identity), for the build seat that follows pass 16. The fold ran no browser and changed no source. `DESIGN.md` is the design and its section 10 holds this pass's twenty gates; this file is the order of work, the stops, and what is asked of the orchestrator.

**In one paragraph.** Pass 17 puts the owner's ruling of 29 December on the redesign's branch: every dock a capsule, one mark with one edge, a seat's own colour, and motion the browser plays. A prototype of it exists (`prototype.patch`, 45 files against `ff630cb33`; `PROTOTYPE.md`) and a critic found eleven faults in it (`challenge.md`), each of which `DESIGN.md` now carries. So the pass does three things in order: it reads what nobody has read yet, on the prototype's tree and before any source lands; it lands the prototype over pass 16's tip with the eleven amendments, deleting first; and it measures the one build against all twenty gates. It ends at a ready commit or at a stop below. It tags nothing.

## Before it starts

- **Pass 16 has closed.** Its record names the closing commit (`wi8/pass-16/LANDING.md`; the tip was `91f0697f5` when this was written). Pass 17's base is that commit.
- **Read first:** `RULING.md` and `square.png`, then `DESIGN.md` whole, `PROTOTYPE.md`, `challenge.md`.
- **The owner's three answers, or their defaults** (`OWNER-READ.md`): firm glass; the status dot's `online` as one filled dot; the aurora behind the page and not in a seat. A ruling for frosted glass changes S: see the first stop.
- **The orchestrator's ruling on a hover and a press** (the last section, item 1). Until it comes, `DESIGN.md` section 2 stands: the states that last are held to 3:1, a passing hover is not.

**The machine.** `~/.claude/CLAUDE.md` binds every run. For this pass in particular: Playwright WebKit and the simulator share one lock, `guarded --exclusive webkit`, in holds under 13 minutes, and that line is long, so R1 is queued first and other work goes on while it waits. The simulator is the iOS 26.5 iPhone 17 Pro that `RULING.md` names, booted by `xcrun simctl boot`, never the Simulator app, and shut down in a `finally`; no frame time from it is quoted as a phone's. Frames are read in Chromium's GPU lane, never the software one. Ports 5611 to 5613 are the owner's demo servers. The prototype's tree serves on 5631 (`trees/build.sh`, `trees/up.sh`). A tree is taken with `git archive`, never a fetch or a clone.

## The base

`prototype.patch` was cut against `ff630cb33`. Pass 16 has since changed five files in the dock's folder (the fold's count with `trees/codelines.mjs`, `ff630cb33` against `91f0697f5`):

| File | Pass 16 | The prototype |
|---|---|---|
| `composables/useDockBody.ts` | 1,289 to 1,363 code lines: `followPage`, the things beside two faces, a region carried by its end | deletes the file |
| `composables/useDockRun.ts` | 745 to 757 | does not touch it: pass 16's file stands |
| `DockCrossfade.vue` | 184 to 183 | rewrites it to 81 |
| `styles/layers.css` | 83 to 80 | changes it, at 83 |
| `styles/morph.css` | 112, lines moved | 99 |

The patch touches four of the five, so it does not apply as it is. Its hunks in those four are made again by hand over pass 16's source. What pass 16 cured inside `useDockBody.ts` is kept as behaviour on the new carrier and proven by pass 16's own cells (gate 20).

Pass 17's records go where pass 16's are, in `docs/tranches/BL/design/dock/wi8/pass-17/`.

## What pass 16 left, and what the owner answered (orchestrator, 2026-12-30 07:39)

**Pass 16 is closed at `a5407cb16`**, this pass's base. Its third critic found two faults (`wi8/pass-16/critique.md`, round 3; probes and a tried cure in `critique-3/`). Both live in `useDockBody.ts`, which this pass deletes, so no fourth round is run on it. They are owed here as cells, red first, in both engines, with motion and under Reduce Motion:

1. **A site that answers the dock's opening in the same flush.** A title in the row that leaves as the dock opens, and a class on the wrapper that takes it from a corner to the centre: the glass glides from where it was drawn and never jumps there in one frame. Read at 66 and 659 px on `a5407cb16`, 7.8 and 49 on `ff630cb33`.
2. **Atlas's header at 390 on a fold**, placed by `[data-expanded]` above the root (`ChartFrame.css:473-508` and `StoryCard.vue:391` at atlas `be90b8da`): 60 px in one frame on `ff630cb33`, 4 to 9 on `a5407cb16`. Ruled: the dock is drawn from where it last stood on the screen, whoever moved it; only a move of the page itself (a scroll, a block above it that is not an answer to the dock) is followed at once. The cell that opens in one flush with a 40 px block is kept if the carrier can tell the two apart, and otherwise goes with a line saying so.

Also carried: a seat that arrives in one flush with a crossfade swap fades in, and does not stand at full opacity from its first frame.

**The owner's answers of 2026-12-30** (`RULING.md`, last section) change S: controls stand apart from the navigation, glass lies between firm and frosted, the mark is soft, the parting is one liquid shape. `liquid/DESIGN.md` and `liquid/LIQUID.md` say how, once their run closes (`driver/dock-liquid-1230.js`); S is not started before that and the owner's choice of step. Where they and the text below differ, they win.

## R. Readings first, on the prototype's tree. No source on the branch

Each reading ends in one line: it holds, or a fault with its cause. R1 to R3 decide what S builds, so all three are read before S starts.

1. **The simulator's Safari.** Gates 1 to 4 and 11 on the prototype, and the shadow of gate 9 with Web Inspector's layers open: does the shadow's layer repaint as the glass moves. `proto/sim.mjs` is written and has never run (`proto/sim.log` ends waiting for its lock). If the shadow's layer repaints, form B ships and S9 removes the `filter` (`DESIGN.md` section 9).
2. **The second arm of the glass.** On a copy of the prototype's tree: one `backdrop-filter` on each piece's glass and none on a seat, the strength in the piece's own fill, no cast shadow, and no `opacity` or `filter` on anything that holds a piece. Read a fold, an open and a parting with it, held frame by frame, in Chromium's GPU lane and in the simulator's Safari: does the blur stay whole inside the moving window. Playwright WebKit draws no blur and cannot read this. Then make the two arms' pictures side by side, over 22 px text and over a picture, in light and in dark, for `OWNER-READ.md`'s first question. This arm does not go on the branch unless the owner rules for it.
3. **Pass 16's cells on the prototype's carrier.** Take `tests/components/custom/dock/dock-place.browser.test.ts` and its fixture from the branch with `git show` and run them on the prototype's tree, both engines. By its source the prototype starts a seat change from the boxes of its last read (`trees/proto/src/components/dock/composables/useDockGlass.ts:180-183`, `:391-394`), so a dock the page has moved since should start from its old place. Print which cells fail. That list is S1's work on the carrier.
4. **Four behaviours, each read live before its test is touched** (`challenge.md`, finding 11; the names are the failing tests'):
   - "settles an active morph immediately when reduced motion becomes preferred" and "reverses from the live plate position without reseating its expandedness" (`GlassDock.motion-parity.test.ts`);
   - "preserves the partially entered face across a distinct third switch" (`DockLayerSwitcher.a11y.test.ts`);
   - "a current item inside a seat that is not the run's destination draws no mark" (`GlassDock.run-mark.test.ts`).
   A behaviour that still holds keeps its test, rewritten to read the new carrier. One that is lost is a fault, cured in S.
5. **WebKit's 32 frame callbacks** (`PROTOTYPE.md`, gate 10). Count again with the probe's own polling off. The answer is the dock's count or nobody's.
6. **The literal radius.** On a scratch copy, give the glass and its window the literal and read gate 1's rows, the new ones included, and a fold held frame by frame (gate 2). If the literal does not draw half the shorter side on both pieces in both engines, that is a stop below.
7. **The owner's pictures**, with R2's pairs: icons at 20, 28 and 36 px in a round seat; the keyboard's ring at 2 px beside 3 px on a current seat with no colour set.

## S. Source, one commit each, each printing the folder's code lines

Delete before adding. The ceiling is gate 13's: 4,877 code lines plus what pass 16 leaves outside `useDockBody.ts` (8 at `91f0697f5`). 4,741 is the owner's own limit, and the pass aims at it.

1. **The prototype over pass 16's tip.** The patch's removals and its carrier (`useDockGlass.ts`, `playTravel.ts`, `useDockFit.ts`, `useDockScroll.ts`, the one seat sheet), with the four files above made again by hand, and the carrier brought to R3's list. Gate 20 reads it.
2. **The shape** (finding 1; `DESIGN.md` section 1). The outline's literal; the reader's one number under a private name; the one-row number for a dock of more than one line, with the redesign's line sentence kept (`useDockBody.ts:739-769` at `ff630cb33`); the folded face at its row's cross size; the primary tier's 4 rem out of a dock (`seat.css:167-170` in the prototype); seats on the literal and not on `--radius-stadium`. Gates 1 to 3.
3. **The seat paints its own mark, and a choice travels faint** (findings 3 and 5; sections 3 and 4). Out: the colour copied to the mark and the early return that kept it (`useDockRunMark.ts:69-71` in the prototype), the mark's observing of every seat at rest (`:104-113`), the rule that hides a current seat's fill in a marked run (`seat.css:85-90`), the mark's colour leg (`run.css:588-594`). In: the capsule at the plate's press strength, drawn only while it travels; the leaving fill out and the arriving fill in, in that order; a fill's colour easing over 200 ms. Gates 8, 11, 16 and 18.
4. **The current seat answers, the ring takes the mark's colour, and forced colours draw the word** (findings 8, 4 and 2; section 2). The forced-colours rule goes on the current seat's own selector, and `src/styles/glass/a11y-fallback.css` stops hiding a dock seat's `::before` (`:172-186` in the prototype's tree). Gates 4, 6, 7, 15 and 19.
5. **Round ends beside a fixed seat** (finding 10). The four rules go (`run.css:324-339` in the prototype) and the travel's frames take the arc at a fixed neighbour (`useDockGlass.ts:261-263`). Gate 2's cut edges.
6. **The parting's edge** (finding 7). The piece whose hairline would lie inside the joined shape draws none until its glass is clear. Gate 17.
7. **Icons at seven tenths** (finding 9; `seat.css:139-141`). Gate 3.
8. **The one write at 390** (`--_dock-run-window`; `PROTOTYPE.md`, gate 10). It moves to the first frame or goes.
9. **The shadow, by R1.** Form A stays only on a clean reading.
10. **The tests.** `PROTOTYPE.md` counts 50 failing and two files that do not load, with none changed. Each gets one of three ends, named in the pass's record: deleted with the thing it asserted (the scroll-driven corner, the shape classes, the spring, the grasp, the luminance reader); rewritten for the new form; or kept as a behaviour (R4). A new test stands for each of gates 15 to 19, with a fault planted to show it can fail.
11. **The dock's README**, which still describes the old dock, and the two precept lines (`docs/precepts/affordance-map.md:71`, `:80-84`; `docs/precepts/motion-canon.md:197-198`).
12. **The status dot**, in a commit of its own outside the dock's folder, only if question 2's default stands when S ends: `online` loses its inner ring (`src/components/status-dot/StatusDot.vue`, the `online` rule's `::after`; `:217-224` at `v11.4.1`). The other six states are not touched.

A cure that would pass its estimate by ten lines stops and comes back, as in pass 15 (`wi8/RULINGS-14.md`, RU-454).

## M. One whole measure

On the one build S leaves: every gate of `DESIGN.md` section 10, in Chromium's GPU lane and in Playwright WebKit, at 390 and 1440, light and dark; gates 1 to 4 and 11 and the shadow again in the simulator's Safari; gate 14 on each site's build against the packed tarball, with atlas's rail, slides's deck dock and speedtest's and muster's primary tabs read by gate 1; the code lines and `names14.mjs` (on the branch, `docs/tranches/BL/design/dock/wi8/measure/harness/m14/`). The cells the prototype's probes did not reach are named in gates 2, 7 and 10 and are read here, with what `PROTOTYPE.md` lists as unread everywhere: motion and Reduce Motion in dark, a vertical dock with a capsule, a dock that changes on both axes, and a layer group in a dock.

Then the owner's strips, v11.4.1 beside the build: the three in `OWNER-READ.md` shot again, a choice held frame by frame at 390, an open and a fold of the capsule dock, and R7's and R2's pictures. A verifier with no part in the pass follows.

**Ready** is the commit on `bl/dock/wi8` where each of the twenty gates reads green, or is printed red beside the owner's question it stands on. The owner's look in Safari on his phone blocks the tag and not that commit, as before (`wi8/RULINGS-14.md`, RU-465).

## Stops: come back to design, do not build round it

- **The owner rules for frosted glass.** The glass's rules and the pieces' parts are a different structure (`DESIGN.md` section 9). S stops where it is and the design seat writes that arm's parting and gates.
- **The folder would pass the ceiling**, at any commit.
- **Gate 17 cannot be met without a new node.** `restraint.md` allows the dock two nodes for a motion and no more.
- **A folded face cannot take its row's cross size** without a second read a frame, or it visibly changes a site's dock.
- **The literal does not draw a capsule on both of the glass's pieces** (R6). The other form is the challenge's own: the reader's number on the outline too, with the tokens' row before the first read, which leaves one frame of the tokens' corner on a dock whose row they do not match.
- **The first painted frame of a dock mounted with more than one row is not the one-row end** in a client render.
- **The simulator reads a gate red that Chromium and Playwright WebKit read green.** Print the frames; nothing lands on a guess.
- **A cell of pass 16's needs the new carrier to hold what it read on every frame.** Gate 10 allows no write between the first frame and the landing.

## Not this pass's

- The 11.5.x rows on v11.4.1's dock (`DESIGN.md` section 8): the 11.5.0 lane's.
- The goo's filter (BM-12) and its gates.
- An aurora behind a page: the aurora lane's.
- The layer switcher's removal: `PLAN.md` 3.20's row, counted when 12.0.0 merges.
- Every letter to a site. The drafts of 24 December lose their paragraph on the 10 px corner first.
- The two-chevron menu at 390 on the nav page (`PROTOTYPE.md`, "Faults seen"): the base has the same rule, and it is the demo's.

## Asked of the orchestrator

1. **Rule in writing on a hover and a press.** The brief's second bound names "a selected, pressed or hovered seat" at 3:1. The design holds the states that last to 3:1 and gives a passing hover 1.14. In dark no fill can do both: the ink stands 9.49 off the glass and the two floors need 13.5 (`design/fold.log`). WCAG 1.4.11 does not ask it of a hover. The fold kept section 2 as it is; the challenge asked for this ruling (finding 8).
2. **Gate 13's instrument.** The fold replaced the count of added lines (400, missed at 1,046) with the folder's total, set at the prototype's 4,877, which is 273 under what the 400 stood for (`DESIGN.md` section 6). If that reads as a loosening, the 400 stands and the build needs a cut list before it starts.
3. **Send `OWNER-READ.md`,** and pass on his answers. Question 1 decides S's structure, so an answer before S1 saves a rebuild.
4. **Ask the house session two things:** which "item" he meant by "the background of each item should be a true aurora object" (question 3), and for one reading of the page's jitter on the house's own dock. Its `frontend/src/tiles/dock_fold.ts:109-118` brings a folded dock back when the page's scroll turns up, so the opening on a scroll is the house's rule.
5. **Correct what this design overtakes before anything is sent.** In `wi8/OWNER-READ.md`: "The round dock as an option", whose default is "removed" (`:720`, `:795`); question 24, icons at nine tenths in a rounded-square button (`:773`); question 31's "a site gets by setting one corner token" (`:785`); questions 21 and 23, which rest on the thin outline (`:765`, `:769`). In `wi8/RULINGS-14.md`: "VEHICLES 7" (`:440`) and each draft's paragraph on corners. The fold writes only in this folder.
6. **Tell the 12.0.0 lanes what the branch now carries** (`DESIGN.md` section 8): dock-names, dock-plate, dock-fold and the goo. Tell the 11.5.0 lane its six rows, with row 3's literal. Tell atlas that its two instructions of 29 December hold.
7. **Question 26 may close by itself.** With the layer switcher out, the folder stands within about ten lines of 4,741 (`DESIGN.md` section 6). That is arithmetic on a prototype, so nothing is said to the owner until M has the count.
