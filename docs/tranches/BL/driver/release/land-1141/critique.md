# Critique of the 11.4.1 landing

## Round 1 (claude-opus-5-6, from its own system identity; 2026-12-23 23:54 to 2026-12-24 00:37)

**Verdict: holds after fixes. One blocking item, a regression of v11.4.0 that row 3 brings.** Read at `316193347` against `v11.4.0`'s `src` with the head's tests, from a `git archive`.

### Blocking 1: a resize or a rotation loses the current seat when it shares the run's start or end

- **What happens**: a run opens with its current seat (`aria-current`) near an end, where several seats share one snap position. The port then narrows. v11.4.0 centres the current seat. The head keeps the run pinned at its start or end, and the current seat can go out of view.
- **Readings** (the `scroll` scene, seat's distance from the port's centre after the resize; `critic1/logs/`):

| Case | v11.4.0 | 11.4.1 |
| --- | --- | --- |
| 40 seats, 844 to 390, current seat 7 | offset 221, 0 px | offset 0, 221 px, cut |
| 40 seats, 844 to 390, current seat 32 | offset 1421, 0 px | offset 1642, -221 px, cut |
| 40 seats, 932 to 430, current seat 8 | offset 249, 0 px | offset 0, 249 px, cut |
| 40 seats, 1024 to 768, current seat 9 | offset 128, 0 px | offset 0, 128 px |
| 12 seats, 1440 to 560 to 390, current seat 7 | offset 221, 0 px | offset 298, -77 px |

- **Engines**: the 844 and 12-seat rows read the same in Chromium, WebKit 2287 and WebKit 2370. The 844 rows also read the same dark under Reduce Motion, in Chromium and 2287. The 932 and 1024 rows were read in Chromium only, light and dark. The 12-seat row was read light, and in Chromium it shows in the `coarse-touch` project only: at the desktop project's seat size that seat does not share the end.
- **Where**: `useDockRun.ts`, `readRest`. It records `lastSeatOf(run)` at the far end and otherwise `nearestSeat(run)`, whose strict `<` takes the first seat of a shared position. It never asks whether the current seat rests there too. `hold()` then prefers `restingSeat()` to `currentSeatOf(run)`. The run opens and is read 120 ms later, so this needs no gesture.
- **Why it blocks**: the file's own header says "THE CURRENT SEAT HOLDS THE CENTRE while the run's geometry changes under it: a resize or a rotation". The CHANGELOG names a change only for a run the page scrolled away from its current seat, which this is not. The lane's readings covered a current seat that shares the start when a seat widens, never a port resize.
- **A cure that reads green** (`critic1/plant-current-first.patch`): in `readRest`, take the current seat when its snap position is within a pixel of the offset, else the end's or the nearest seat. With it, every row above that was read matches v11.4.0 in Chromium and 2287. The capture, resize and keep cells of `release-10-1-2.spec.ts` pass too: 34 of 34 in Chromium (light and dark with Reduce Motion) and 17 of 17 in 2287.
- **Needed**: the cure as a new commit on top, and committed cells for a resize with a current seat at a shared start and a shared end, red on `316193347` and green after. The comment at `resting`, which says which seat of a shared position is taken, changes with it. The size readings (ratchet, boot graph) and the gate are then read again on the new head.

### What stands

- **Item 5**: the wait is one read, and the landing's own read is not missed. The held press, the wheel and the three glide cells pass on the head in Chromium, light and dark. The held press and the wheel pass in 2287 dark with Reduce Motion. The red on the four rows alone is the seat's record (`w-row3*.json`), not repeated here.
- **Rows 1 to 3 on the head**: 63 of 63 in Chromium over three projects. The hover after Escape passes in 2287 dark.
- **Item 7**: the five calls go through one reader with no `try`. The seat's logs show 11.3.1 passing, 11.4.0 failing on the selector and the head passing. The Slider and dock unit files pass here, 97 of 97, and `vue-tsc -p tsconfig.src.json` is clean. value.js's test was not run again.
- **The gate**: `x-diff.txt` shows no cell failing on the head that passes on v11.4.0. I read the record and did not run the 16 parts again.
- **Semver**: no public name changes. A patch is right once the item above is cured.
- **Right to left**: a resting run kept its seat when seat 2 widened, on both trees, in Chromium.

### Notes, not blocking

- The red for rows 1 and 4 is the lane's and was not read again on v11.4.0. LANDING.md says so.
- The boot ceiling's rise to 552 KiB follows the 11.4.0 landing's precedent and is measured. The cure adds a few bytes against the 700 B left.
- fourier's letter was checked in part: its Controls seat does sit in `#persistent-end`. The other letters' claims about each site's code were not checked line by line. value.js, keyframes, fourier and daraksha are still at the `origin/master` hashes the letters name.
- `~/Programming/.u-build/lv-atlas` does not exist on this Mac.

### Runs and files

- Every browser run went through `guarded`, WebKit under `--exclusive webkit`. That lock was waited for from about 00:03 to 00:31. The guard refused nothing.
- The trees' `node_modules` linked to the 11.4.0 worktree's, not the main checkout's, which holds keyframes.js 6.0.0 where this release needs 6.6.1.
- `critic1/`: the readings spec, the wrapper, the run scripts, the plant and the logs. The first Chromium runs (`cure`, `base` and the `.2` logs) used seats that mostly did not share an end; the `.3` and `.4` logs are the ones in the table.
- **Trees left**: `trees/c1` (42 MB) and `trees/c2` (31 MB). The permission check refused their removal once, and I took no other route. Each has its own git root, `node_modules` is only a link, and neither holds a record. Nothing was deleted, so `DELETED.tsv` has no line from this seat.

## Round 2 (claude-opus-5-6, from its own system identity; 2026-12-24 01:55 to 02:55)

**Verdict: holds after fixes. One blocking item, a second regression of v11.4.0 from row 3, at the same place as round 1's.** Read at `f7bb67b9f` against `v11.4.0`'s `src` with the head's tests, from a `git archive`.

### Blocking 1: a narrower port cuts off the focused seat when it shares the run's end

- **What happens**: a reader moves along the run with the arrow keys to a seat that shares the run's end with others. The run isn't on its current seat, or has none. The port then narrows. On v11.4.0 the engine's own re-snap keeps the focused seat in view. The head holds the run's last seat instead, writes the offset back to the end, and the focused seat with its ring is cut off.
- **Readings** (`scroll` scene, 40 seats; the focused seat's distance from the port's centre after the resize):

| Case | v11.4.0 | 11.4.1 | with the plant |
| --- | --- | --- | --- |
| 844 to 390, no current seat, keys 27 to 32 | 0 px | -173 px, cut | 0 px |
| 844 to 390, current seat 20, keys 27 to 32 | 0 px | -173 px, cut | 0 px |
| 844 to 390, no current seat, a press on 28 then keys to 32 | 0 px | -173 px, cut | 0 px |
| 844 to 390, no current seat, the run at its end, focus on 32 (nothing travels) | 0 px | -173 px, cut | 0 px |
| 932 to 430, the three key cases | 0 px | -153 px, whole | 0 px |

- **Engines**: the 844 rows read the same in Chromium, WebKit 2287 and WebKit 2370, light. In Chromium, dark with Reduce Motion, the head cuts the seat too, and v11.4.0 leaves it whole, 48 px off. The 932 rows were read in Chromium only.
- **The start** has the same fault, less steadily, because `readRest` takes the first seat there. In Chromium at 844 to 390, keys back from 12 to 6 leave seat 6 at 125 px on the head and 0 px on v11.4.0. At 932 to 430 with a current seat, seat 7 is at 153 px against 0. Other start cases read the same on both trees, and 2287 cuts seat 7 on both.
- **Where**: `useDockRun.ts`, `readRest`. Of the seats that share a position it takes the current seat, then the end's or the nearest. It never asks which one holds focus. Before row 3, `hold()` did nothing for a run that had strayed or had no current seat, so the engine's choice stood.
- **Why it blocks**: it is a regression in every engine read, and it hides keyboard focus. The landing's own fourth rotation cell sets the standard: after the key, "the focused seat is in view". That cell uses Home, where the first seat is the focused one, so it can't see this.
- **A cure that reads green** (`critic2/plant-focused-seat.patch`, four lines): `readRest` asks the focused seat after the current seat and before the end's, and a `focusin` in the run reads the rest again, since a focus can move with no travel. With it every row above matches v11.4.0 or betters it, in all three engines. The capture, resize, keep, rotation, Escape and swipe cells pass with it: 50 of 50 in Chromium (two projects), and the 21 of them in `release-10-1-2.spec.ts` in 2287.
- **Needed**: the cure as a new commit on top. Committed cells for a focused seat at a shared end, by keys and by a focus that moves nothing, and at a shared start: red on `f7bb67b9f` where the table says so, green after. The comment at `resting`, which says which seat is taken, changes with it. The ratchet, the boot graph (658 B are left) and the gate are then read again on the new head. The plant was not typechecked or run through the unit suite.

### What stands

- **Round 1's item is cured.** The four rotation cells pass in 2287 and 2370, and the seat's reports show the reds the table in LANDING.md gives. My own cases match v11.4.0 in Chromium: a chain of five widths, the mark moved during a held press, moved mid-glide, and moved just before the resize.
- **Item 5 and row 2**: the held press, the wheel and the hover after Escape pass on the head in 2287 and 2370, 8 of 8 each with the rotation cells.
- **Item 7**: one reader, no `try`, and no other call asks the selector. Read from the diff; value.js's test was not run again.
- **The release's readings**: the logs in `readings/head4/`, `b-summary.txt` and `x-diff.txt` agree with LANDING.md. No cell fails on the head that passes on v11.4.0. I did not run the 16 parts again.
- **The branch**: fourteen commits on the tag, every hash as LANDING.md has it, the worktree clean. The remote holds v11.4.0's branch and tag and nothing of 11.4.1.
- **Semver**: a patch. No public name changes.
- **The letters**: value.js, keyframes, fourier and daraksha are still at the hashes the letters name. The register lint finds nothing in the three records or in the diff's added lines.

### Notes, not blocking

- Two behaviours differ from v11.4.0 and are better on the head: a wheel that pushes at the start and moves nothing no longer costs the current seat its centre, and a run whose mark was removed keeps the seat it rested on.
- With current seat 34 and the End key pressed from it, the focused last seat is cut after the resize on both trees. The current seat wins there, as it did in v11.4.0.

### Runs and files

- Every browser run went through `guarded`, WebKit under `--exclusive webkit`. That lock was waited for from about 02:08 to 02:47. The guard refused nothing.
- `critic2/`: the readings spec, the wrapper, the run scripts, the plant, `cr1.out`, `cr2.out`, `wk1.out` and the logs.
- My tree `trees/d2` (42 MB) is deleted and logged in `DELETED.tsv`. Its `node_modules` was a link to the 11.4.0 worktree's, for the reason round 1 gives. I unlinked it first.

## Round 3 (claude-opus-5-6, from its own system identity; 2026-12-24 04:24 to 04:54)

**Verdict: clean. Nothing blocks. One sentence in LANDING.md is wrong and should be corrected before the record is quoted: a second cut-off case remains, and v11.4.0 does not have it.** Read at `9898ed065` against `v11.4.0`'s `src` with the head's tests, from a `git archive`.

### The case LANDING.md misses, not blocking

LANDING.md says "One cut-off case remains, and v11.4.0 has it too". There is another.

- **What happens**: a run with no current seat rests at its far end. A press or a focus lands on a seat that is whole in view but not one of those that share the end, so nothing travels. The port narrows. The head holds the end, and that seat goes out of view.
- **Readings** (40 seats; the seat's distance from the port's centre after the resize; a press and a focus read the same):

| Case | v11.4.0 Chromium | v11.4.0 2287 | v11.4.0 2370 | the head, all three |
| --- | --- | --- | --- | --- |
| 844 to 390, seat 30 | -48 px, whole | 192 px, cut | -48 px, whole | -269 px, cut |
| 844 to 390, seat 28 | -144 px, whole | 96 px, whole | -144 px, whole | -365 px, cut |
| 844 to 390, seat 26 | -240 px, cut | -288 px, cut | -240 px, cut | -461 px, cut |
| 932 to 430, seat 28 | -96 px, whole | not read | not read | -345 px, cut (Chromium only) |

- **Why I don't block on it**, where round 2 blocked on a close neighbour:
  - In round 2 the focused seat was one the run rested on, and the head dropped it for another. Here the run rests on its end and keeps it, which is what row 3 and the CHANGELOG say it does.
  - v11.4.0 did not follow the focus. In Chromium and 2370 it went to seat 31 whichever seat had focus, and seats 28 and 30 happened to stay in view.
  - The same case at the run's start (seats 9, 11 and 13) is cut on both trees in all three engines.
  - The arrow keys can't reach this state, since a key centres the seat it moves to.
  - Over the 96 Chromium cases of this sweep, the seat is cut in 40 on the head and 63 on v11.4.0. Six are cut on the head alone: the four at 844 and the two at 932 above.
- **If it is wanted**, the rule to change is that a resize follows a focused seat that was whole in view. That is wider than this patch and would cover the start too. It belongs with the dock redesign.

### What stands

- **Round 2's item is cured.** The nine rotation cells pass on the head in Chromium (fine light, and coarse dark with Reduce Motion), 2287 and 2370. On `f7bb67b9f` the three end cells fail in Chromium and the two start cells pass there, which LANDING.md says can happen.
- **What LANDING.md lists as unread, I read in Chromium**: right to left, vertical, and seats inside a wrapper, 13 cases each and three resizes. No right-to-left or vertical case leaves the seat it reads cut on the head and whole on v11.4.0. In the wrapped set, the arrow keys don't move into a wrapper on either tree, so its keys cases read a seat without focus. The wrapped seats that share an end and hold focus are kept.
- **Item 5, rows 2 and 3**: with the rotation cells, 54 of 54 in Chromium over those two projects. The held press, the wheel, the hover after Escape and the rotations pass 13 of 13 in 2287 and in 2370.
- **Item 7**: the diff is as round 1 read it, and the seat's logs show 11.3.1 passing, 11.4.0 failing on the selector and `af4e4c81e` passing. I did not run value.js's test. The Slider has not changed since that commit.
- **Units and types**: the Slider and dock unit files pass, 95 of 95, and `vue-tsc --noEmit` is clean.
- **The release's readings**: the logs in `readings/head6/`, `b-summary.txt` and `x-diff.txt` agree with LANDING.md. The pack is 3,428,338 B, as the ratchet says, and the boot graph's five parts add up to its 913 B. The WebKit gate began two commits before the head, and those two change only the ratchet and a test's comment. I did not run the 16 parts, the pack or the builds again.
- **The branch**: eighteen commits on the tag, the worktree clean. The remote has 11.4.0's branch and tag and nothing of 11.4.1.
- **Semver**: a patch. No public name changes.
- **The letters**: value.js, keyframes, fourier, daraksha, atlas, sci-report and gaggle are at the hashes `SITES.md` names, by the local refs. The invitation's ref was not read. The letters' claims about each site's code were not checked line by line. The register lint finds nothing in the three records or in the diff's added lines.

### Notes

- With current seat 20, a focus on seat 23 is cut at 390 on both trees. The current seat wins there, as before.
- The CHANGELOG's date is today's. It needs changing if 11.4.1 publishes on another day.

### Runs and files

- Every browser run went through `guarded`, WebKit under `--exclusive webkit`. The guard refused nothing.
- `critic3/`: the readings spec, a harness copy with vertical and wrapped options, the wrapper, the run scripts, `cr1.out`, `cr2.out`, `cr3.out`, `wk1.out` and the logs.
- My tree `trees/d3` (42 MB) is deleted and logged in `DELETED.tsv`. Its `node_modules` was a link to the 11.4.0 worktree's, for the reason round 1 gives, and I unlinked it first.
