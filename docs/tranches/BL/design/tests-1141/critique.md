# 11.4.1 tests: critique

## Round 1

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-21 from 14:40 to 15:05 by `date`. I read `LANDING.md`, both rows, `cure.patch`, the plant, the diagnostic spec and configs, and the build seat's logs. Then I tried to break the rows on my own archives.

**Verdict: does not hold.** Row 1's set-up restatement stands. Row 1's hover clause and row 2 are restated over faults in glass: one in the dock's focus handling and one that 11.2.2 brought in. Neither was changed by a ruling, and each test is right to fail. The brief allows a restatement only for a ruled change or a wrong test, so both are blocking.

### What I ran

- **Trees**, each a `git archive` without `docs/`, made its own git root, with `node_modules` linked to `/Users/mkbabb/Programming/.glass-release-1140/node_modules`:
  - `trees/critic-380ec2b57`: release/11.4.0 at `380ec2b57`, still its head at 15:03.
  - `trees/critic-cure-380ec2b57`: the same archive with `cure.patch` applied.
  - `trees/critic-v11.2.1` and `trees/critic-v11.2.2`: the two tags.
  - `trees/critic-wi8-files`: the three files from `bl/dock/wi8` at `3645942f2`.
- **Patches**: `cure.patch` passes `git apply --check` and then `--3way` on the head. Each row checks alone and both check together. `cure.patch` is byte-equal, file by file, to the two rows. It also applies to the `bl/dock/wi8` copies, where the tests start at `:565` and `:607`.
- **Wrappers**: `critic/critic.config.ts` uses port 5743, the repo's ANGLE flags plus `--enable-gpu`, and WebKit by `executablePath`. Each project has a `-dark-reduce` copy: `colorScheme: "dark"` and `contextOptions.reducedMotion: "reduce"`. In Chromium the page printed `dark:true reduce:true` there, and the focus drop below reads the same (`critic/logs/media.txt`). The WebKit copy was not printed.
- **The critic's spec**: `critic/zz-critic-1141.spec.ts`, with cells `crit1`, `crit2` and `crit3`. It prints readings and asserts only its own set-up.
- **Runs**: every run went through `guarded`, one at a time. WebKit ran under `--exclusive webkit` (lock wait 14:53 to 14:56). Nothing was refused. The zone stood at 14.6 million at 14:39, and disk at 98 to 102 GB free. Logs are in `critic/logs/`.

### Readings that confirm the record

| Reading | Result |
| --- | --- |
| `:532` (D-1, swipe) on the base, Chromium both projects | 4 of 4 fail at "the swipe dispatched a press with no click" (`critic/logs/chromium.txt`) |
| restated D-1 on the cure, Chromium light and dark with Reduce Motion | 8 of 8 pass |
| restated D-1 with `plants/p545-touch-press-holds.patch` | 8 of 8 fail at "the focus/hover expanded the dock", light and dark with Reduce Motion; `src` clean after |
| `:538` (O-101 capture) on the base | 2287: 2 of 2 fail (309, 312); 2370: 2 of 2 pass; Chromium: 4 of 4 pass |
| restated O-101 on the cure | 2287 and 2370, light and dark with Reduce Motion: 4 of 4 pass in each; Chromium: 8 of 8 pass |
| WebKit D-1 cells | skip by their own line; `:601` (scripted press, then focus) passes in 2287 and 2370 |

- **Row 1, the set-up cause**: `run.css:533-535` gives a fitting run `pan-x pan-y`. It comes from `45843612b`, first in v11.1.2, and GL-16 placed it. `data-run-fits` is written at `dockMorphMeasure.ts:611`. Adding four seats, so the run keeps `pan-x`, and asserting that it does, is a fair restatement of the set-up.
- **Row 2, the mechanism**: the dock scene matches the bare scroller (`crit2`, `critic/logs/webkit.txt`). At 390 the port is 374 px with 4 px scroll padding and `center` alignment. Seats 0 to 3 share position 0 before the grow and seats 0 to 2 after. 2287 then rests on seat 9 at 309 and 2370 on seat 10 at 357. At 1440, 15 seats share 0 before and 14 after. The record had not printed these widths.
- **Lint**: `LANDING.md` and the patches pass the register lint. The rows' comments carry no internal ids.

### Blocking 1: the hover cell's last clause is dropped over a focus fault, not a ruling

The record calls the fold "the ruled wait on a screen with no hover". The wait (`dockLinger`, O-275) and the `(hover: hover)` gate (64a) are ruled. What starts the wait is not ruled: a hover that opens the dock hides the folded face, which holds focus after Escape. Focus drops to `<body>`, and `onFocusOut` (`useDockState.ts:1043-1063`) reads the drop as focus leaving the dock.

- **The fold needs only the focus drop** (`crit3`, the full restated sequence: `?seats=4`, the CDP swipe, Escape, then the hover):
  - With focus left on "Expand dock", the dock is collapsed 1 s after the hover, as the record says.
  - With focus blurred before the hover, it is open 1 s after, in both Chromium projects.
  - The original clause, `toHaveClass(/expanded/)` 1 s after the hover, fails only because of the drop.
- **The drop happens on every screen, in both engines** (`crit1`, with no swipe before it):
  - After Escape, focus is on "Expand dock". A mouse hover opens the dock, and focus is on `BODY` at +250 ms. The focusout reads "Expand dock -> null" in Chromium and "DIV -> null" in 2287.
  - On a hover screen the dock stays open with focus lost to `<body>`. With no hover, it folds by +1000 ms.
- **The library already treats this drop as a fault on the other edge**: `GlassDock.vue:584-620` hands focus to the summary as the dock folds, because the engine would otherwise drop it to `<body>`. The open by a hover has no matching hand-off. Enter (`onSummaryKeydown`) and Tab onto the summary (`onSummaryFocusIn`) do hand focus to the first seat.
- **A cure at the root is small** (feasibility only, never a row):
  - `critic/proto-open-keeps-focus.patch`: a watcher on the open edge hands focus held on the summary to the first seat through `handFocus`.
  - `critic/proto2-own-drop.patch`: `onFocusOut` returns for a focusout whose target went inert with no related target.
  - With both, the dock is open 1 s after the hover in the full sequence, with focus on "View layers", in both Chromium projects (`critic/logs/chromium-3.txt`). The restated D-1 still passes.
  - With the first alone, a hover screen keeps focus, but a screen with no hover still folds (`critic/logs/chromium-2.txt`).
  - Not read: the rest of the suite, WebKit, and whether Chromium's focus-on-press for a summary tap makes the first patch move focus after a tap. A cure seat has to weigh these.
- **What 11.4.1 needs**:
  - Cure the drop in glass, witnessed by the original last clause: red on the base and green on the cure, in Chromium, light and dark, with Reduce Motion.
  - WebKit needs a scripted cell of its own, since the swipe cells skip there.
  - Keep the `?seats=4` set-up restatement. Remove the hover branch (`if (after === "focus")`) and its comment ("Escape left focus on the folded face, which the open hides ... the dock folds 0.4 s later"), which write the fault into the test.
  - The cure changes what a site sees: focus stays in the dock after a hover opens it, and a dock on a screen with no hover stays open. It needs a CHANGELOG line, and SITES.md if a consumer reads focus there.

### Blocking 2: row 2 accepts a one-seat jump that glass brought in with 11.2.2

- **11.2.2 brought it in** (`critic/logs/webkit.txt`), on the same `:538` test in WebKit 2287:
  - v11.2.1 (`scroll-snap-align: start`, 28 px scroll padding) passes: 312 to 352, seat 10 kept.
  - v11.2.2 (`center`, from `57e24e864`) fails: 317 to 309, seat 9 centred.
  - The record left these two tags unread in 2287.
  - The engine's re-snap is the mechanism, and glass's centred rest made the shared position it trips on. Before 11.2.2 the same engine kept the seat.
- **A user sees it**:
  - At the grow, every visible seat moves 48 px at once. In 2287 the offset is already 309 at a synchronous read (`DIAG591W`), and glass never brings it back (frames 309 throughout).
  - That is an instant change of the whole run, against the owner's law that nothing changes instantly. In Chromium and 2370 nothing visible moves.
  - The test exists for WebKit: its round-1 fault was red only there.
- **Safari is likelier to share 2287's re-snap than 2370's**:
  - The builds read 625.1.16 for 2287, 627.1.2 for 2370, and 21624.1.16.11.4, that is 624.1.16, for this Mac's Safari 26.4.
  - Today's Safari is older than both Playwright builds, so the change that keeps the seat in 2370 most likely has not shipped.
  - "Whether it re-snaps as 2287 or as 2370 is not known" stands, since Safari was not run, but the version order points to 2287's behaviour.
- **The record's own text puts the case outside the test, but this scene is exactly that case**: "a run with no current seat rests one seat off when a seat near its start changes width across that shared position ... This is outside the two tests." The restatement turns the witness for the defect green.
- **What 11.4.1 needs**:
  - A cure in glass, witnessed by the original `toBeGreaterThanOrEqual(at)`: red on the base in 2287, green on the cure in 2287, 2370 and Chromium, at both widths.
  - One example of a cure: hold the seat a resting run with no current seat has centred across a geometry change, as `hold()` (`useDockRun.ts:588-596`) does for a current seat. Another: a rest that leaves no leading group sharing one position.
  - Either is a source change that every scrolling dock sees, so it needs a consumers read and a CHANGELOG line.
  - If the owner rules instead that the engine's re-snap is accepted, the ruling is what allows a restatement, and the two points below apply to it.

### Points a surviving restatement of row 2 has to meet

- **It loosens the clause in every engine, not just in 2287** (`crit2`, the offset forced one pitch back after the grow):
  - In Chromium and 2370 a seat is then centred and the offset is above `at - pitch`, so the restated clauses pass where the original fails: 309 and 312 in Chromium and 2370, 291 and 286 in `coarse-touch`.
  - A fault that slips the run one seat in the engines that keep the seat now passes.
  - A tighter form would compare the dock's re-snap with the engine's own re-snap on a bare scroller of the same geometry in the same page. The record has already built one (`DIAG591BARE2`).
- **"A seat rests centred" asserts 11.2.2's centred rest, not the capture**. On v11.2.1 that clause fails at both widths in 2287 (off by 5 and 8 px) while the original passes. The capture witness never read alignment, and the clause adds nothing the second clause does not catch.
- **The record's sentence "The round-1 cure's readings, 24 and 0 for a held 312, fail both clauses" is wrong for 24**. Forced to 24, the run re-snaps to 21 at 390 (seat 3 centred) or rests at 24 at 1440 (seat 14 centred), in Chromium, 2287 and 2370. Only the second clause fails. 0 fails both.

### Other claims to correct

- **"In glass, the press that D-1 guards now comes only from a swipe on a long run"** is unread. A long press released without a click and a pen were not tried. The restated test does not need the "only".
- **How 11.4.1 takes them, item 5** ("once these rows land, they leave that print") is unread on the dock branch. The rows were only checked to apply there, and I confirmed that much. The twelfth measure reads `:591` there at 257 and 260 against 286, so the restated clauses there are not the base's readings.
- **CHANGELOG "None" and "Not written" for SITES.md** fall with blocking 1 and 2, since both cures change what a site sees.

### Consumers, semver, the laws

- **As written**, the rows touch only `tests-visual/`. `package.json` `files` is `["dist", "MIGRATION.md"]`. No public name and no consumer change.
- **The cures** in blocking 1 and 2 are patch-level fixes with no new public name.
  - Each needs a read in atlas (`~/Programming/sci-report` and the live line), value.js, fourier, keyframes, daraksha, gaggle and Home Assistant, each from its origin/master.
  - Their docks have scrolling runs and hover opens, and a consumer test may read focus after a hover.
  - I did not read consumers this round, since the rows change nothing they load.
- **The laws**: the rows add no fallback and no motion. Blocking 2 is an instant change that a restatement would let ship. Parsimony: the `?seats=N` harness option is a single use and is fine as a private test helper.

### Trees and files

- **Deleted after the last reading**: my five trees, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Only the `node_modules` links were removed from the release worktree's copy.
- **Kept in `critic/`**: the config, the spec, the run scripts, the two feasibility patches and `logs/`. Each prototype was applied and reverted inside its run, and `src` was clean after (`git status`).
- **Git**: nothing in the main checkout was checked out, built, staged or committed.

## Round 2

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-21 from 17:39 to 18:38 by `date`. I read `LANDING.md`, `SITES.md`, the three rows, `cure.patch`, the build seat's wrappers and readings spec, and the dock branch's `useDockRun.ts`. Then I tried to break the rows on my own archives.

**Verdict: does not hold.** Row 1 stands. Row 2 cures the hover's focus drop, and each of its two parts bites. It also moves focus into the run on a press after Escape, and a hover after arrow keys glides the run under the pointer. The record says neither happens. Row 3 cures the witnessed geometry. In WebKit 2287 it holds no run without a current seat when the port's width is odd, which covers 375, 391 and 393 px phones. Its end rule does not keep the end. Two of its four parts have no plant that bites.

### What I ran

- **Base**: `release/11.4.0` at `380ec2b57`. It was still the head at 17:41 and again at 18:35, and `v11.4.0` tags the same commit. My trees were each a `git archive` without `docs/`, made its own git root, with `node_modules` linked to `/Users/mkbabb/Programming/.glass-release-1140/node_modules`:
  - `c2-base`: the base `src` with the cure's test files alone on it.
  - `c2-cure`: the base with `cure.patch`, which passed `git apply --check`, then `--3way`, with every file clean.
  - `c2-p1` to `c2-p5`: the cure with one part taken out each. `p1` observes only the current seat, as the base does. `p2` drops `onScroll`'s re-snap branch. `p3` drops the `heldAt` mark. `p4` binds `@focusout` to `onFocusOut` again. `p5` returns early from the open watcher.
  - `c2-rows` and `c2-wi8`: `c2-rows` showed that rows 1 to 3 applied in order equal `cure.patch` byte for byte. `c2-wi8` held the six files from `bl/dock/wi8` at `3645942f2`: rows 1 and 2 pass `--check` there, and row 3 fails, as the record says.
- **Wrappers** (`critic2/`): `c2.config.ts` uses port 5749, the repo's ANGLE flags plus `--enable-gpu`, WebKit by `executablePath`, and a `-dark-reduce` copy of each project. The page printed `dark:true reduce:true` there in Chromium and in WebKit (`contextOptions.reducedMotion` reaches the context in 1.61.1; `use.reducedMotion` is no fixture there). `vite.c2.config.ts` keeps a private cache. `leg.sh` and `ch-a.sh` drive the runs, and `wk-a.sh`, `wk-b.sh` and `wk-c.sh` are the WebKit calls.
- **The readings spec**: `critic2/zz-c2-1141.spec.ts`. It prints `C2A` to `C2D` (row 2) and `C3A` to `C3E` (row 3), and asserts only its own set-up.
- **Runs**: each went through `guarded`, one heavy run at a time.
  - My first WebKit call waited on the lock from 17:45, behind the dock measure seat's run. At 18:02 I stopped my own waiter, ran Chromium (18:02 to 18:15), and queued WebKit again.
  - WebKit then ran 18:18 to 18:22, 18:22 to 18:35, and 18:35, under `--exclusive webkit`.
  - Nothing was refused. The zone read 16.2 to 16.7 million against the guard's 20 million line, and disk 97 to 98 GB free.
  - Logs are in `critic2/logs/`.
- **WebKit 2388 gives no reading under Playwright 1.61.1**: `newPage` fails with "Protocol error (Emulation.setAuthCredentials)" and every cell times out at 60 s. I interrupted that leg at 18:32. The WebKit readings below are 2287 (625.1.16) and 2370.
- **Typecheck**: `vue-tsc --noEmit -p tsconfig.src.json` passes on the cure.

### What holds

| Claim | Reading |
| --- | --- |
| Row 2's witnesses red on the base `src` | Chromium, 4 projects: `:536` hover and `:612` fail, 8 of 8 (`ch-a.txt`). 2287: `:612` fails (`wk-a2.txt`) |
| Row 3's witnesses red on the base `src` | 2287: the capture `:538` at 390 and 1440, and the four `:574` cells, fail, 6 of 6. Chromium passes, as the record says |
| Everything green on the cure | Chromium 100 of 100, 4 projects. 2287 `webkit` and `webkit-dark-reduce`: 46 pass and 4 skip (the D-1 swipe cells, by their own line). 2370 `webkit`: 20 of 20 |
| Row 2's two parts each bite | `p4` (no `onRootFocusOut`): `:536` hover and `:612` fail, both Chromium projects. `p5` (no open watcher): `:612` fails at "the run took focus" |
| Row 3's re-snap branch bites | `p2` in 2287: the capture `:538` (309 against 317, 312 against 320) and the two end cells (597 against 626, 1464 against 1496) fail |
| The open does not stick | `C2A`, after the hand-off: the pointer leaves, the dock folds, and focus returns to "Expand dock", in Chromium, 2287 and 2370, on a screen with hover and one without |
| Enter still goes to the first seat | `C2D`, with "Export frame" `aria-current`: Escape, then Enter, ends on "View layers", as on the base, in both engines. By the code, keyframes' `onCollapsedFocus` registers its `nextTick` before the watcher's, so its own focus lands first |
| A seat whose width eases holds | `C3D`, seat 2 eased over 300 ms under an interior rest: on the base 2287 moves 317 to 309 (seat 10 to 9); on the cure it holds 357 in 2287, 2370 and Chromium |
| Row 1 | stands, as in round 1 |
| The dock branch | row 3 is a hand port there; its `onScroll` and `hold()` are as the record describes |
| Lint | `LANDING.md`, `SITES.md` and the patches pass the register lint |

### Blocking 1: in WebKit 2287 row 3 holds no run without a current seat when the seat's snap position falls on a half pixel

- **Where**: `useDockRun.ts`, `readRest`: `if (seat && Math.abs(at - scrollPos(run)) < 0.5)`. WebKit 2287 keeps `scrollLeft` in whole pixels. When the run's snap position for the seat is 317.5, it rests at 317, the difference is exactly 0.5, and no rest is recorded. With no current seat, `hold()` then returns false, the re-snap branch needs `resting`, and the engine moves the run by place, as before the cure.
- **An odd port puts every seat there.** The scene's own seats, an interior rest, then seat 2 widens, on the cure in 2287 (`C3E`, `wk-c.txt`):

  | Viewport | Port | Before | After |
  | --- | --- | --- | --- |
  | 390 | 374 | 317, seat 10 | 357, seat 10 kept |
  | 414 | 398 | 305, seat 10 | 345, seat 10 kept |
  | 391 | 375 | 317, seat 10 | **309, seat 9** |
  | 393 | 377 | 316, seat 10 | **308, seat 9** |
  | 375 | 359 | 277, seat 9 | **269, seat 8** |

- **An odd seat does the same**: 45 px seats at 390 move 317 to 299 (seat 9 to 8) on the cure, at device pixel ratio 1 and 2, light and dark with Reduce Motion (`C3A`). 44.3 px seats hold. For `C3A`, Chromium keeps the seat on the base and the cure, and 2370 on the cure. `C3E` was read in 2287 only.
- **The witnesses do not bite on this**: they read 390 and 1440, whose ports are even. By the code, a run with a current seat falls back to it, which I did not read at an odd port. The capture's case, a run with no current seat, is the one that fails.
- **What 11.4.1 needs**: a rest record that takes the engine's whole-pixel rest (a tolerance that admits the half pixel, or the nearest seat without the gate), and a witness at an odd port, for example the capture at 393, red on the base and green on the cure in 2287. The same 0.5 comparison guards the `heldAt` match in `onScroll`; it needs reading at an odd port too.

### Blocking 2: row 2 moves focus into the run on a press after Escape

- **Readings** (`C2B`): after Escape focus is on "Expand dock", visible. Then a mouse click or a touch tap on the folded face:
  - on the base, focus is on `BODY` in every project;
  - on the cure, focus is on "View layers", the run's stop, in Chromium (both projects, light and dark with Reduce Motion) and in 2287 and 2370. The click leaves it visible in every engine, and the tap leaves it visible in Chromium and 2370, not in 2287.
- **What the record says**:
  - row 2's own comment: "a press that opens the dock moves no focus into it";
  - LANDING: "a press that opens the dock moves no focus into it";
  - the CHANGELOG and SITES.md: "a click or a tap that opens the dock moves no focus into it".
  - The build seat's `B3` pressed the face only from a fresh fold, where the press's focus is not visible.
- **Cause**: the watcher reads `:focus-visible`. A press on an element that already holds visible focus does not clear it in either engine. glass's own keyboard record does clear on a pointer press (`keyed`, `useDockState.ts`, THE KEYBOARD'S FOCUS).
- **What 11.4.1 needs**: either the hand-off follows only an open the pointer's press did not make, witnessed by a press after Escape in both engines, or the owner rules that the keyboard's place carries through a press, and the comment, CHANGELOG and SITES.md say so.

### Blocking 3: row 2 hands focus to a stale stop, and a hover glides the run under the pointer

- **Readings** (`C2C`): the edge scene with `&seats=8` at 390. The dock opens by a hover, the reader arrows from "View layers" to "Seat 8" (offset 366), presses Escape, then hovers the folded face.
  - On the base the run opens at 0 and stays there, and focus is on `BODY`.
  - On the cure the run opens at 0 and then glides to 366 over 33 frames (about 0.55 s). It glides to 422 in `coarse-touch`, and over 16 to 17 frames under Reduce Motion. 2287 reads the same. Focus ends on "Seat 8".
- **Cause**:
  - The target is `:is(FOCUSABLE_SELECTOR):not([tabindex="-1"])` in the face, that is, the roving stop. `syncRoving` is not run on the fold, so the stop stays on the last seat the keys reached.
  - The open centres the current seat or the first (`centreCurrent`).
  - The handed focus then reaches for a seat the port cuts (`onActivate`).
  - The record chose the stop so that the hand-off would not glide the run. Here the stop is the seat that makes it glide.
- **Why it matters**: a hover now carries the run under the pointer, the move glass refuses elsewhere ("the seat the reader came to press would slide from under the pointer", the persistent end's comment in `useDockState.ts`). The CHANGELOG's and SITES.md's "the seat Tab would reach (the current seat, or the first)" is wrong once the keys have moved the stop.
- **What 11.4.1 needs**: a hand-off target that the open run already shows, so that no travel follows. For example, re-derive the stop on the fold, or take it only when the port shows it whole. It also needs a witness: arrows, Escape, then a hover, with the offset unchanged after the open, in both engines.

### Blocking 4: a run at its end does not keep its end; the record says it does

- **Readings** (`C3B`): the run at its end (586, its last four seats sharing the end), then seat 19 or seat 17 widens by 40 px. On the cure the run comes to 605 against a new end of 626, the last seat cut 17 px. In `coarse-touch` it comes to 671 against 702, cut 27 px. That holds in Chromium (four projects), 2287 and 2370.
- **Cause**: `readRest` takes "the first of them" at an end (`nearestSeat`'s strict `<`), so the hold centres seat 16, the first seat sharing the end. The base reads the same in Chromium and 2287, through each engine's own re-snap, so this is no regression there. The cure now does it by its own rule, in every engine.
- **The record says the opposite**: the CHANGELOG says "The run now keeps the seat it rests on, and its end, in every engine". SITES.md says "a run at its end stays at its end". The base header's own anchor law says a seat near an end rests "with the run flush at that end, its end seat whole". The witness widens seat 2, which leaves the end's shared seats as they were.
- **What 11.4.1 needs**: at the far end, a record that holds the end (the last of the shared seats), witnessed by a seat of the end group widening. Or the claims narrowed to what is held.

### Blocking 5: two of row 3's four parts have no plant that bites

- **`p1`** observes only the current seat, as the base does. In 2287 it passes all 15 cells: the six witnesses and my `C3A`, `C3B`, `C3C` and `C3D`. The re-snap branch does the work the record gives the seat watch ("a seat that changes length anywhere is held").
- **`p3`** has no `heldAt`. It passes the same 15, `C3D`'s eased width included.
- **What 11.4.1 needs**: a witness for each part that bites, or remove the part. A line without a plant that bites is not green (RU-333), and parsimony is the owner's law.

### Points that do not block

- **A behaviour change the landing does not name**: a run the page scrolled off its current seat, then a port resize (`C3C`, viewport 390 to 420).
  - On the base, the current seat came back in Chromium and 2287 (173 to 350, seat 7 to 10).
  - On the cure the run keeps seat 7 (158), in Chromium, 2287 and 2370.
  - The CHANGELOG says so in its last sentence. LANDING's "No ruled behaviour changes" does not: the base header's "the current seat holds the centre ... a resize or a rotation" no longer holds for a run anything but the reader moved.
  - No consumer writes a dock run's scroll at origin/master (`git grep` for `scrollLeft =`, `scrollTo(` and `scrollBy(` near a dock run in value.js, keyframes, fourier, daraksha and atlas).
  - In `p2`, a scroll the cure does not recognise clears the record, and the hold then falls back to the current seat (seat 7 to 10 on a seat's resize). The cure keeps that fallback behind the re-snap branch.
- **SITES.md, Safari**: the per-site lines state Safari as read: colour's "Its run keeps its seat in Safari", fourier's "In Safari a run resting on a seat could move by a seat", and daraksha's "its run keeps its seat in Safari". Safari was not run, and cannot be under this machine's law. The every-site section's "most likely in Safari 26" is the form the site lines need. "So the next Tab started again from the top" is unread.
- **keyframes, unread**: `onRootFocusOut` passes over the face's drop whatever opened the dock. On the base, a programmatic `expand()` while the face held focus (keyframes' `onCollapsedFocus`) got a fold wait from that drop, on a screen with no hover. Now nothing starts a wait until a leave. That fits the row, but SITES.md tells keyframes that nothing changes. Read it on a scene with a control inside the folded face.
- **The capture test's comment** says "the resize moves it only by the engine's own re-snap". Under row 3 the hold keeps the seat. The clause stands as written; the comment can say what the test now reads.
- **The 16:46 booking**: INBOUND's 2026-12-21 16:46 section books the phone Select's plate clause and two comments for "the 11.4.1 tests lane's next round". LANDING does not mention it.
- **Semver**: no public name changes. Rows 2 and 3 are patch-level fixes. Blocking 2 and 3 change what a site sees, so the CHANGELOG lines move with their cures.

### What the next round needs

1. Row 3: the half pixel (blocking 1) and the end (blocking 4), each with a witness red on the base and green on the cure in 2287, and green in 2370 and Chromium.
2. Row 3: a biting plant for the seat watch and for `heldAt`, or neither part (blocking 5).
3. Row 2: the press after Escape (blocking 2) and the stale stop (blocking 3), each witnessed in Chromium and WebKit, light and dark with Reduce Motion.
4. The CHANGELOG, SITES.md and LANDING corrected to what the next readings show.

### Trees and files

- **Deleted after their readings**: `trees/c2-rows` (17:48), `c2-wi8` (17:49), `c2-p4` and `c2-p5` (18:15), `c2-base` (18:22), and `c2-cure`, `c2-p1` to `c2-p3` and the emptied `trees/` (18:36). Each has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Only the `node_modules` links were removed; the release worktree's `node_modules` holds its 124 entries.
- **Kept in `critic2/`**: the wrappers, the spec, the run scripts and `logs/`.
- **Git**: nothing in the main checkout was checked out, built, staged or committed. Its refs were read with `git -C ... log`, `rev-parse` and `archive`.

## Round 3

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-21 from 20:27 to 21:12 by `date`. I read `LANDING.md`, `SITES.md`, the four rows and `cure.patch` in full, the build seat's plant table and plant logs, and the cured `useDockRun.ts`, `GlassDock.vue` and `useDockState.ts` where the rows touch them. Then I tried to break the rows on my own archives.

**Verdict: does not hold.** Rows 1 and 4 stand. Row 2 cures round 2's two blockings: a press after Escape moves no focus, and a hover after the keys no longer glides the run. Row 3 cures the half pixel, the end and the plants. Two blockings remain:

1. In WebKit 2287 at 390, row 3 holds no rest the run reaches by glass's own glide (an arrow key, or a press on a cut seat). The seat still moves, as on the base.
2. Row 2 opens the handed seat's tooltip after Escape and a hover. The CHANGELOG and `SITES.md` do not name this change, which three sites will see.

### What I ran

- **Base**: release/11.4.0 at `380ec2b57`, still its head at 20:28 and 21:07, and `v11.4.0` tags it.
- **Trees**, each a `git archive` without `docs/`, its own git root, with `node_modules` linked to `/Users/mkbabb/Programming/.glass-release-1140/node_modules`:
  - `c3-cure`: the base with `cure.patch`. It passed `git apply --check`, then `--3way`, with every file clean.
  - `c3-rows`: rows 1 to 4 applied in order give the same ten files as `cure.patch`, byte for byte.
  - `c3-base`: the base `src` with the cure's tests.
  - `c3-land`: the cure with one feasibility line (blocking 1). It is never a row.
  - `c3-wi8`: the ten files from `bl/dock/wi8` at `3645942f2`.
  - Two archives dropped `tests/docs` under bsdtar's `--exclude`. I put it back from the same commit before any run.
- **Wrappers** (`critic3/`):
  - `c3.config.ts`: port 5761, the repo's ANGLE flags plus `--enable-gpu`, WebKit by `executablePath`, and a `-dark-reduce` copy of each project.
  - `r4.config.ts`: the exits gate on port 5763.
  - `vite.c3.config.ts`: a private cache.
  - `leg.sh`, `r4leg.sh`, `wk-1.sh`, `wk-2.sh`: the run scripts.
- **The readings spec**: `critic3/zz-c3-1141.spec.ts`, with its harness `critic3/zz-c3/`. The harness is the edge-anchor dock with each seat in a glass `Tooltip`, as the sites seat theirs. The spec prints `C3` lines and asserts only its own set-up.
- **Runs**: each went through `guarded`, one heavy run at a time under `critic3/seat.lock`. WebKit ran under `--exclusive webkit`:
  - call 1: queued 20:41, ran 20:47 to 20:56;
  - call 2: queued 20:58, ran 20:59 to 21:05;
  - row 4 in WebKit: 21:07 to 21:08.
  - Nothing was refused. The zone read 17.58 million at 20:27 and 17.86 million at 21:07, against the guard's 20 million line. Disk: 92 to 100 GB free. Logs are in `critic3/logs/`.

### What holds

| Claim | Reading |
| --- | --- |
| Chromium, base `src` with the cure's tests | 20 fail at the named clauses: the D-1 hover cell, `:612` and `:672` in 4 projects, and the 8 "its last seat widens" cells (`base.chromium.txt`) |
| Chromium, cure | 116 of 116 in 4 projects, the witnesses and my cells (`cure.chromium.txt`) |
| 2287, base | 11 fail: the capture at 390, 393 and 1440, the six `:633` cells, `:612` and `:672`. `:641`, `:657` and `:673` pass (`base1.webkit-2287.json`) |
| 2287, cure | 26 of 26 light and 26 of 26 dark with Reduce Motion (`cure1`, `cure2`) |
| 2370 | base: 4 fail (the two last-seat cells, `:612`, `:672`). Cure: 26 of 26 (`base3`, `cure3`) |
| Row 4 | Cure: 7 of 7 phone cells in `chromium-phone` and in `webkit-phone` on 2287. On `e107a8169`'s three Select files, in `chromium-phone`, the two Select glass cells, the Select's reduced-transparency cell and the new plain-Select cell fail, and the DropdownMenu cells pass (`r4.chromium.txt`, `r4.webkit.txt`). The comments match `useSheetWidth`, which follows the query while open |
| The plants | The build seat's plant logs match its table. Each part of rows 2 and 3 has a plant that turns a witness red in at least one engine |
| Typecheck and unit tests | `vue-tsc --noEmit -p tsconfig.src.json` passes. `vitest run tests/components/custom/dock --maxWorkers=2`: 43 files, 448 pass, 1 expected fail, 1 skip |
| No public name | `keyedLast` is a module export of `useDockState.ts`. `dock/index.ts` and `composables/index.ts` re-export only `useDockState` and its types |
| keyframes' order | `onCollapsedFocus` (`ChromeDock.vue:400-406` at `fae4b7c4`) awaits `nextTick` before glass's watcher does, so its own focus lands first. Read from the code, as the record says |
| A wheel rest | 2287 at 390 and 393: kept on the cure (173 to 213, seat 7), moved on the base (173 to 165, seat 7 to 6) |

### Blocking 1: row 3 holds no rest the run reaches by its own glide, in WebKit 2287 at 390

**Readings** (`c3 r3`, `critic3/logs/{base1,cure1,cure1r,cure2,cure3,land1}`): the scroll scene at 390. The run comes to rest, then seat 2 widens by 40 px.

| How the run came to rest | Base, 2287 | Cure, 2287 | Cure, 2287 dark with Reduce Motion | Cure, 2370 | Cure with the line below, 2287 |
| --- | --- | --- | --- | --- | --- |
| One ArrowRight from seat 10 to seat 11 | 365 to 357, seat 11 to 10 | 365 to 357, seat 11 to 10, twice | 365 to 405, seat kept | kept | kept |
| Two ArrowRights to seat 12 | 413 to 405, seat 12 to 11 | 413 to 405, seat 12 to 11 | kept | kept | kept |
| A click on cut seat 7 | 173 to 165, seat 7 to 6 | 173 to 165, seat 7 to 6, twice | kept | kept | kept |
| A wheel, resting on seat 7 | 173 to 165 | kept | kept | kept | kept |

- At 393 the cure keeps all four in 2287. Chromium keeps the seat on the base and on the cure.
- Every frame after the resize reads the moved offset. In each failing cell the run moves a whole seat in one frame, the move the row cures.

**The cause, by the code**:
- `readRest` returns while a glide owns the run (`|| glideSeat ||`). It is scheduled only from `onScroll` and from the open.
- The glide's `land` (in `glideTowards`) schedules nothing.
- 2287 keeps whole-pixel offsets, so the spring's last frames toward a snap position on a whole pixel fire no scroll. The beat after the last scroll ends inside the glide, so `readRest` returns, and nothing reads the rest after it.
- With no rest record, `hold()` falls back to the current seat. A key's or a press's glide sets `strayed`, so the hold does nothing, and 2287 re-snaps by place.
- Under Reduce Motion the glide runs on the 150 ms exit clock and the rest is read. At 393 the target lies on a half pixel, which most likely keeps the offset changing to the end.

**Feasibility, never a row**: `restSoon()` as the last line of `land` holds all three cells in 2287, light and dark with Reduce Motion (`land1`, `land2`). The 11 row 3 witnesses pass with it in 2287 light (`land1`). I did not read it in Chromium or 2370.

**Who sees it**: a reader who arrows along a run, or presses a seat the port cuts, on a phone with an even port. A seat then changes width, for example in fourier's app dock, whose seats glide their widths. The CHANGELOG's "The run now keeps its seat, or its end, in every engine" and `SITES.md`'s fourier line "Now it keeps its seat" do not hold for that rest. None of the witnesses reaches it: each sets the rest by `scrollTo` or by `aria-current`.

**What 11.4.1 needs**:
- The rest read when a glide lands.
- A witness: a key glide and a press glide at 390, then seat 2 widens. Red in 2287 on the cure as it stands, green after, and green in 2370 and Chromium, light and dark with Reduce Motion.

### Blocking 2: row 2 opens the handed seat's tooltip, and the record does not say so

**The scene** (`c3 r2 tip`, `c3 t2 tipframes`): the harness at 390 with touch. The tap opens the dock, Escape is pressed from "Equation", then a mouse hover opens the dock over its folded face.

**Readings**:
- **The base, every engine**: focus is on `BODY`, no tooltip shows, and the dock folds by 500 ms.
- **The cure, no current seat**: focus is on "View layers" and matches `:focus-visible`. Its tooltip fades in from 101 to 222 ms and is still open at 1.5 s, while the pointer rests over "Fullscreen". That holds in Chromium (4 projects) and in 2370.
- **The cure, with "Equation" current**:
  - With motion, the tooltip mounts at opacity 0 at 102 ms and is gone by 207 ms, so it never shows.
  - Under Reduce Motion it fades in and stays. 2370 reads as Chromium with motion.
  - The two modes disagree on whether the name shows.
- **2287**: the handed seat does not match `:focus-visible`, so it shows no tooltip and no ring.

**The sites**, each from origin/master: these docks fold to a face of their own and wrap their seats in glass tooltips that open on a keyboard's focus.
- keyframes: `ChromeDock` and `TransportDock`, while `dockTip` holds.
- fourier: `AppDock` (Home, Controls and the about seat), except on a coarse pointer.
- daraksha: `SiteDock`, every seat, on a fine hover pointer. Its comment wants the name "under the hand or the keyboard's focus".

**Glass's own rules**: `Tooltip.vue` opens a hint on a focus handed back after Escape, so the name may be intended. `handFocus`'s own doc calls the dock's move one that "is not the keyboard's". Either way a site sees a name appear beside a pointer resting on another seat, and neither the CHANGELOG nor `SITES.md` says so.

**What 11.4.1 needs**, one of two:
- Name it in the CHANGELOG and `SITES.md`: which seat's name shows, and that it can show beside a pointer resting elsewhere. Settle the difference between motion and Reduce Motion for a current seat, with a witness.
- Or have the dock's own hand-off on a hover open no hint, with a witness, if the owner rules that way.

### Points that do not block

- **The dock redesign**: `LANDING.md`'s item 6 says 12.0.0 "takes the same rows". On `bl/dock/wi8` at `3645942f2` only row 1 passes `git apply --check`. The other rows fail:
  - row 2 at `GlassDock.vue:44`;
  - row 3 at `useDockRun.ts:483`;
  - row 4 at `SelectContent.vue:80` and `release-11-1-1.spec.ts:154`.
  - Each needs a hand port and its own reading there, and the item should say so.
- **2287 shows no ring on the handed seat**, where Chromium and 2370 show one. The CHANGELOG's "keeps the keyboard's place" holds for focus. The next key shows the ring.
- **The scroll scene's run computes `direction: ltr` under `<html dir="rtl">`**, so this scene does not reach the right-to-left branch of `readRest` and `centreFor`. I did not read it.
- **A current seat that shares the run's start, pushed past the centre**: neither the base nor the cure centres it when a seat before it widens (offset 0, the seat 19 to 21 px off centre, in Chromium, 2287 and 2370). This is no regression. The header's "a seat's length changing" does not reach this case for the current seat.

### Consumers, semver, the laws

- **Semver**: no public name changes, and rows 2 and 3 are patch-level fixes.
- **Consumers**, each read from origin/master with `git grep` and `git show`:
  - value.js `b447e4304`, keyframes `fae4b7c4`, fourier `8fa4188`, daraksha `33b37e7`.
  - sci-report `bbcbd503d` pins glass 7.0.0 in `dashboards`, and atlas `e46ec711` is on 6.
  - The live atlas line is absent. Home Assistant `a820751bb` and gaggle `648b2b05` have no glass.
  - The docks that fold to their own face and hold tooltips are listed under blocking 2.
- **The laws**: the rows add no fallback. The hold writes before the paint where it holds. Blocking 1 leaves the one-frame move of a whole seat in 2287 for a rest reached by a glide.

### What the next round needs

1. Row 3: the rest read when a glide lands, witnessed as in blocking 1.
2. Row 2: the tooltip named or cured, as in blocking 2.
3. The CHANGELOG, `SITES.md` (fourier's line among them) and `LANDING.md`'s item 6 corrected to the readings.

### Trees and files

- **Deleted after their readings**, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  - `trees/c3-rows` at 20:30;
  - `c3-wi8` at 20:59;
  - `c3-cure`, `c3-base`, `c3-land` and the emptied `trees/` at 21:09.
- **The release worktree's `node_modules`** was only linked. It holds its 124 entries, and its `.vite-temp` is empty.
- **Kept in `critic3/`**: the wrappers, the spec and its harness, the scripts, `fails.py` and `logs/`.
- **Git**: nothing in the main checkout was checked out, built, staged or committed. Its refs were read with `git -C ... log`, `rev-parse`, `cat-file`, `show` and `archive`.

## Round 4

Critic seat, claude-opus-5-5 (asserted from its own system identity), 2026-12-21 from 22:34 to 23:15 by `date`. I read `LANDING.md`, `SITES.md`, the four rows and `cure.patch` in full, the diff from round 3's cure to this one, and the cured `useDockRun.ts`, `GlassDock.vue` and `useDockState.ts` where the rows touch them. Then I tried to break the rows on my own archives.

**Verdict: does not hold.** The two scoped items are cured as the orchestrator's 21:11 line asked:
- The glide's landing reads the rest, and its three cells are red on round 3 and green on the cure.
- A hover after Escape keeps the dock open and moves no focus. The readings support keeping no hand-off.

Two blockings remain:
1. Row 3: `readRest` still gives up while a hand or a settle owns the run, and two of the ways that ownership ends read no rest. In WebKit 2287 a press held across that beat, or a wheel in a glide's tail, still moves the run a seat back in one frame, as on the base.
2. The CHANGELOG and `SITES.md` say two things the readings contradict:
   - that the next Tab lands on a dock seat (in Chromium it leaves every site dock row 2 reaches);
   - that keyframes' transport dock folds to a face of its own and shows no ring (it has a persistent face, and Play keeps its focus and its ring).

### What I ran

- **Base**: release/11.4.0 at `380ec2b57`, still its head at 22:35, 22:47, 22:59, 23:01 and 23:12.
- **Trees**, each from `git archive` without `docs/` (pathspec `:(exclude)docs`, `tests/docs` present), its own git root, with `node_modules` linked to `/Users/mkbabb/Programming/.glass-release-1140/node_modules`:
  - `c4-cure`: branches `base`, `r3` (round 3's `cure.patch`), `r4` (this round's `cure.patch`, `--check` then `--3way`, every file clean) and `rows` (rows 1 to 4 in order, the same nine files as `r4`, byte for byte).
  - Worktrees of it: `c4-bt` (base `src`, round 4's tests), `c4-r3t` (round 3's `src`, round 4's tests), `c4-fix` (the cure with my feasibility plant, below).
  - `c4-1131`: `v11.3.1` with round 4's 10.1.3 harness.
  - `c4-wi8`: the nine files from `bl/dock/wi8` at `3645942f2`.
- **Wrappers** (`critic4/`):
  - `c4.config.ts`: port 5771, the repo's ANGLE flags plus `--enable-gpu`, WebKit by `executablePath`, and a `-dark-reduce` copy of each project.
  - `vite.c4.config.ts`: a private cache.
  - Scripts: `leg.sh`, `wk-1.sh`, `wk-2.sh`, `chromium-1.sh`, and the tree scripts.
- **The readings spec**: `critic4/zz-c4-1141.spec.ts`, which prints `C4` lines and asserts only its own set-up. Its scene `critic4/zz-c4/` is the transport dock's shape: a folding dock with one `#persistent` seat, no `#collapsed`, and each seat in a glass tooltip.
- **Runs**, each through `guarded`, one heavy run at a time:
  - WebKit call 1 (`--exclusive webkit`): queued 22:44, waited for the lock, ran 22:47 to 22:59.
  - WebKit call 2: 22:59 to 23:01.
  - Chromium: 22:42 to 22:44 (my cells) and 23:01 to 23:12.
  - Nothing was refused. The zone read 18.40 million at 22:34 and 18.59 million at 23:12, against the guard's 20 million line. Disk: 98 to 99 GB free.

### What holds

| Claim | Reading |
| --- | --- |
| Scope | From round 3's cure to this one, `src` changes only in three places: `land()` gains `restSoon()` (`useDockRun.ts:409`), the open's hand-off watcher is removed, and `keyedLast` is removed. `useDockState.ts` is as on the base |
| Item 1's witness `:693` | Round 3's `src`: 3 of 3 fail in 2287 at "after a seat resized". Base: 3 of 3 fail in 2287, pass in 2370 and Chromium. Cure: pass in 2287 and 2370, light and dark with Reduce Motion, and in Chromium in 4 projects |
| Item 2's witness `:614` | Base: fails at "the hover expanded the dock" in 2287, 2370 and Chromium (4 of 4 projects). Cure: passes in 2287 and 2370, light and dark with Reduce Motion, and in Chromium (4 of 4) |
| The D-1 hover cell (`:536`, its last clause `:578`) | Base: 4 of 4 Chromium projects fail at the dock's open. Cure: 4 of 4 pass |
| The other row-3 witnesses (capture, `:633`, `:657`, `:673`) | Cure: pass in 2287 and 2370 (32 of 32 in each call, with `:614`, `:693` and my cells) |
| The owned drop folds when the pointer leaves | After Escape and a hover, the dock folds 600 ms after the pointer leaves, on both screens and in both scenes, in 2287, 2370 and Chromium. No dock is left open |
| Typecheck and unit tests | `vue-tsc --noEmit -p tsconfig.src.json` passes. `vitest run` over the dock's unit files with `--maxWorkers=2`: 46 files, 460 pass, 1 expected fail, 1 skip, as recorded |
| `bl/dock/wi8` | Rows 1 and 2 pass `git apply --check` in order. Row 3 fails at `useDockRun.ts:393`, row 4 at `SelectContent.vue:80`. `LANDING.md` says that only row 1 is taken as it is |
| Lint and semver | `LANDING.md`, `SITES.md`, `cure.patch` and the rows pass the register lint. The rows' `src` comments carry no ids. No public name is added; `keyedLast` was a module export only |

**The hand-off question, read again.** I read the next Tab and Shift+Tab after Escape and a hover:
- on the cure and on v11.3.1;
- on a touch screen and a hover screen;
- in the build seat's scene (`seat=anchored`, with "Edit contour" after the folded face) and in `seat=open` ("Edit contour" before it, so nothing of the dock follows the folded face).

| Build | Engine | After the hover | Next Tab | Next Shift+Tab |
| --- | --- | --- | --- | --- |
| v11.3.1 | 2287, 2370 | touch: folded. Hover: open. Focus on `BODY` | touch: `BODY`. Hover: "View layers" | the same as Tab |
| v11.3.1 | Chromium, 2 projects | the same | anchored: "Edit contour". Open: "outside", the page's button after the dock | touch: `BODY` (anchored), "Edit contour" (open). Hover: "View layers" |
| cure | 2287, 2370, light and dark with Reduce Motion | open on both screens, focus on `BODY`, no ring, no hint | "View layers", in both scenes | "View layers" |
| cure | Chromium, 3 projects (`chromium-headless-new`, its dark Reduce Motion copy, `coarse-touch`) | the same | anchored: "Edit contour". Open: "outside" | "View layers" |

- On a hover screen the cure reads as v11.3.1 in every engine and both scenes. On a touch screen v11.3.1 folds the dock, and the cure reaches as much or more.
- The owned drop loses no place that v11.3.1 kept, so the round-1 form with no hand-off is right.

### Blocking 1: row 3 records no rest where a hand or a settle releases the run with no glide, in WebKit 2287

**Readings** (`critic4/logs/wk-1.txt`, `wk-2.txt`): the scroll scene. The run comes to rest, then seat 2 widens by 40 px.

| How the run came to rest | Base, 2287 | Round 3, 2287 | Cure, 2287 | Cure, 2370 | Plant, 2287 and 2370 |
| --- | --- | --- | --- | --- | --- |
| A press held 400 ms on a shown seat, begun just after the run's last scroll (390) | 365 to 357, seat 11 to 10 | the same | 365 to 357, seat 11 to 10 | kept | kept |
| The same at 393 | 364 to 356 | the same | 364 to 356, seat 11 to 10 | kept | kept |
| A wheel of one seat's pitch in a key glide's tail, ending on seat 12's snap position (390) | 413 to 405, seat 12 to 11 | the same | 413 to 405, seat 12 to 11 | kept | kept |
| The same at 393, where the target lies on a half pixel | 412 to 404 | kept | kept | kept | kept |

- In each failing cell every frame after the resize reads the moved offset, so the whole run moves a seat in one frame. That is the move row 3 cures.
- Chromium keeps the seat in all four cells on the cure (`critic4/logs/smoke.chromium.txt`).

**The cause, by the code** (`useDockRun.ts` on the cure):
- `readRest` (`:517`) returns while a hand, a settle or a glide owns the run, and nothing calls it again when that ownership ends. Round 4 adds the read at one of the three ends, the glide's `land()` (`:409`). Two ends still read nothing:
  - **`lift()` with no glide** (`:729`). The press begins inside the 120 ms beat after the last scroll and outlasts it, so `readRest` fires while `holding()` and returns. The lift moves nothing and starts no glide, and 2287 fires no scroll after it.
  - **`settle()` that finds the run on a seat** (`:491`). A wheel stops a glide (`settling`). Its travel ends within half a pixel of a snap position, so `settle` hands the snap back and starts no glide.
- With no rest record, `hold()` falls back to the current seat. There is none here, or `strayed` is set, so nothing holds, and 2287 re-snaps by place.

**Feasibility, never a row**: `critic4/plant-rest-waits.patch`, five lines. `readRest` waits instead of returning: while `holding() || settling || glideSeat`, it sets `restTimer` again for 120 ms. On the cure with the plant:
- all four cells keep their seat in 2287 and 2370, and in 2287 dark with Reduce Motion;
- the 14 row-3 witnesses pass in 2287 and 2370, and in Chromium (`chromium-headless-new` and `coarse-touch`, 36 of 36).

By the code, the plant also covers the glide's landing, so `land()`'s `restSoon()` would no longer be needed. I did not read the plant without it.

**Who sees it**: the paths are narrower than round 3's:
- a press held over a seat in the beat after the run stops, released without moving the run;
- a wheel during a glide's last frames whose travel ends on a snap position.

The seat must also change width before any other scroll. The CHANGELOG still says the run keeps its seat "however the run had come to rest: a swipe, a wheel, an arrow key, or a press".

**What 11.4.1 needs**:
- The rest read wherever ownership of the run ends with no scroll, at its root in `readRest`, as the plant does, or at each end.
- Witnesses: the two 390 cells, and the press at 393. Each red on this cure in 2287, green after, and green in 2370 and Chromium, light and dark with Reduce Motion.

### Blocking 2: the CHANGELOG and `SITES.md` say what the readings do not

- **"The next Tab or Shift+Tab lands on one of the dock's seats"** (`LANDING.md:270`, `SITES.md:26`). The build seat read it only on the scene with a seat after the folded face.
  - In Chromium the next Tab moves on from where the folded face stood. In `seat=open` that is the page's "outside" button, on both screens, on the cure (3 projects) as on v11.3.1 (2 projects).
  - Each site dock that row 2 reaches has no seat after its folded face: keyframes' `ChromeDock`, fourier's `AppDock`, daraksha's `SiteDock` and value.js's shell dock author `#collapsed` and no `#persistent-end` (origin/master `fae4b7c4`, `8fa4188`, `33b37e7`, `b447e4304`). On each of them, in Chrome, the next Tab leaves the dock.
  - Shift+Tab reaches the open face's last tab stop, here the run's, in every engine. In both WebKit builds both keys reach the run's tab stop.
  - The lines should say that. They should also say this is as after any hover in 11.3.1, since the cure changes no key's reach on a hover screen.
- **keyframes' transport dock** (`SITES.md:48`, `LANDING.md:210`):
  - `TransportDock.vue` (origin/master `fae4b7c4`) authors `#persistent` (Play) and no `#collapsed`, so its face is persistent (`persistentFace()`, `GlassDock.vue:440`).
  - Escape hands focus to Play, which stays live as the dock opens. No focus drops, and `onRootFocusOut` never takes this path. Row 2 changes nothing on it.
  - On my scene of its shape, after Escape and after the hover, Play holds focus and shows its ring. No tooltip shows. That reads alike on the cure in 2287 and 2370, and on the base, the cure and v11.3.1 in Chromium (4, 4 and 2 projects).
  - `SITES.md`'s "fold to faces of their own" and "shows no tooltip and no ring, as in 11.4.0" are wrong for this dock. So is `LANDING.md`'s listing of it among the docks whose folded face is a disclosure.

**What 11.4.1 needs**: the two lines restated to the readings above, and the transport dock named as a dock this change does not reach. The chrome dock's line stands. Its `#collapsed` holds the Scene control, so its summary is a disclosure and takes Escape's focus. Read from the code, as the record says.

### Points that do not block

- **`SITES.md:20`, "such as an iPad with a trackpad"**: unread. I don't know whether iPadOS matches `(hover: hover)` while a trackpad is connected. If it does, an iPad is on the other branch. Name the condition rather than a device, or read one.
- **Reduce Motion and the wheel cell**: under Reduce Motion the key's glide lasts 150 ms. At 390 my wheel missed its tail and landed a seat further on, so the dark, Reduce Motion readings of that cell do not test the tail.

### Consumers, semver, the laws

- **Semver**: no public name changes. Rows 2 and 3 are patch-level fixes.
- **Consumers**, each read from origin/master with `git show` and `git grep`. The hashes are as in the record:
  - keyframes' chrome dock: a disclosure face with the Scene control and glass tooltips. Its `onCollapsedFocus` (`ChromeDock.vue:400-406`) expands the dock and focuses the scene trigger after a tick. That focus is the keyboard's (`keyFocus` follows from the Scene control), so on the base the trigger's focus cancelled the wait at once, and on the cure no wait starts.
  - keyframes' transport dock: a persistent face (blocking 2).
  - fourier `AppDock` and daraksha `SiteDock`: disclosure faces with tooltips, as the record says.
  - fourier's stage dock: `expand-on="press"`.
- **The laws**:
  - The rows add no fallback.
  - Blocking 1 leaves the one-frame move of a whole seat on two paths in 2287.
  - The plant cures it where the read is dropped, and would let `land()`'s added call go.

### What the next round needs

1. Row 3: the rest read once the run is free, witnessed as in blocking 1.
2. The CHANGELOG and `SITES.md` lines restated to the readings, and `LANDING.md`'s consumer line for the transport dock (blocking 2).

### Trees and files

- **Deleted after their readings**, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`: `trees/c4-wi8` at 23:02 and `trees/c4-r3t` at 23:02.
- **Left in place**: `trees/c4-cure`, `c4-bt`, `c4-fix` (worktrees of `c4-cure`) and `c4-1131`, about 144 MB in all. The permission system refused their removal at 23:13, first in a loop over a variable and then by literal path, and I did not route around it. Each is a `git archive` tree, its `node_modules` a link only, and none holds a record. The build seat's `b4-cure`, `b4-gate2` and `b4-rows2` are also still there. The owner can remove `trees/` whole.
- **The release worktree's `node_modules`** was only linked. It holds its 124 entries, and its `.vite-temp` is empty.
- **Kept in `critic4/`**: the wrappers, the spec and its scene, the scripts, `plant-rest-waits.patch` and `logs/`.
- **Git**: nothing in the main checkout was checked out, built, staged or committed. Its refs were read with `git -C ... log`, `rev-parse`, `show` and `archive`.
