# The 11.4.1 landing

Build seat, claude-opus-5-6 (asserted from its own system identity): round 1 from 21:46 on 2026-12-23, round 2 from 00:34 and round 3 from 02:54 on 2026-12-24. Times are this Mac's, from `date`.

**`release/11.4.1` is eighteen commits on v11.4.0 (`380ec2b57`), at version 11.4.1. Nothing is pushed, tagged or published.** Round 3 cured the second critique's one blocking item (`ae3048bcc`). The release's readings and all 16 parts of the exits gate were read again and pass.

Four things to know before the critique:

- **One cut-off case remains, and v11.4.0 has it too.** With current seat 20, arrow keys back to seat 3 and then a narrower port, Chromium returns the run to seat 20 and the focused seat is out of view. See "Round 3".
- **The shared start's red is not steady on `f7bb67b9f`.** The two start cells fail there in some runs and pass in others. The three end cells fail in every run read.
- **The Slider fault is real.** value.js's `rail-drag-frame` test passes on 11.3.1, fails on 11.4.0 and passes on round 1's head. Rounds 2 and 3 did not touch the Slider and did not run that test again.
- **The demo's boot graph passed its ceiling in round 1**, which moved it from 551 to 552 KiB. Round 2 added 42 B and round 3 adds 116, which leaves 542 B.

## The commits

Hashes are from `git log`. Each message is in `texts/msg-<n>.txt`.

| n | Commit | What | Witness | State |
| --- | --- | --- | --- | --- |
| 1 | `463e1f197` | The swipe-then-focus cells swipe a long run (row 1) | The cells' own `touch-action: pan-x` clause; Chromium only, since a CDP touch does the swipe | green here; the old set-up's red is the lane's |
| 2 | `baa0e63c0` | The open owns the folded face's focus drop (row 2) | The D-1 hover cell and "after Escape a hover" | red on v11.4.0, green on the head |
| 3 | `631de632b` | A resting run keeps its seat or its end (row 3) | The capture, resting and glide cells | red on v11.4.0, green on the head |
| 4 | `87ade0e80` | The gate asserts the firm plate on both phone Selects; two comments corrected (row 4) | Exits part 1, both phone projects | green here; its red is the lane's (`design/tests-1141/build3/logs/r4red.*`) and was not read again |
| 5 | `8a549c0f5` | The rest is read once nothing owns the run (item 5) | The held press at 390 and 393, the wheel at 390 | red on the four rows alone in WebKit 2287, green on the head |
| 6 | `a77b4ab3f` | One reader of the popover state in the Slider (item 7) | `no-popover.test.ts`, and value.js's own test | red on v11.4.0, green on the head |
| 7 | `af4e4c81e` | Version 11.4.1 and the CHANGELOG section (item 6 and the release) | read against the lane's ruling | landed |
| 8 | `ac05d803a` | Bundle ratchet 3,427,117 to 3,428,131 | `npm pack --dry-run` after the build | landed |
| 9 | `c6befc47e` | The boot graph's ceiling, 551 to 552 KiB | `boot-graph.test.ts` in the unit suite | landed |
| 10 | `316193347` | The wheel cell under Reduce Motion | the cell itself | green in WebKit 2287 and 2370, light and dark, and in Chromium |
| 11 | `8420fb497` | The current seat's rest at a shared start or end (round 2) | Four "a rotation" cells in `release-10-1-2.spec.ts` | three red on `316193347`, the fourth (the reader's key) red on the critic's plant; all green on the head and on v11.4.0 |
| 12 | `962024cba` | Bundle ratchet 3,428,131 to 3,428,195 | `npm pack --dry-run` after the build | landed |
| 13 | `69bd481b4` | The boot gate's comment carries the new measurement; the ceiling stays | `boot-graph.test.ts` | landed |
| 14 | `f7bb67b9f` | The CHANGELOG's date, 2026-12-24 | none | landed |
| 15 | `ae3048bcc` | The focused seat's rest at a shared start or end (round 3) | Five "a rotation centres a focused seat" cells in `release-10-1-2.spec.ts` | the three end cells red on `f7bb67b9f` in every engine, the two start cells red in some; all green on the head |
| 16 | `7c9d3ec75` | The CHANGELOG says which seat a narrower port centres at a run's end | none | landed |
| 17 | `d1afcb70d` | Bundle ratchet 3,428,195 to 3,428,338 | `npm pack --dry-run` after the build | landed |
| 18 | `9898ed065` | The boot gate's comment carries the new measurement; the ceiling stays | `boot-graph.test.ts` | landed |

Commit 6 went on before commit 5, so `git log` has them in that order. The rows went on as the lane left them, with `git apply` on the tag.

## Round 3: the focused seat at a shared start or end

**The fault, as the critique had it.** Of the seats that share a run's start or end, `readRest` took the current seat, then the end's or the nearest. It never asked which one holds focus, so a narrower port cut the focused seat.

**The cure**, in `useDockRun.ts`: `readRest` asks for the focused seat after the current one, and the rest is read again after a focus or a press in the run, since a focus between two seats that share a position travels nowhere. The comment at `resting` gives the order and says why.

It differs from the critic's plant in one way. The plant found the focused seat with `seatHolding`, which returns a declared seat inside a wrapper. The run doesn't snap to such a seat, so the hold would drop it and lose the end. The cure looks among the seats the run snaps to. I read this from the code; no cell covers a wrapped seat.

**The nine rotation cells** (round 2's four and five new), 40 seats, 844 to 390:

| Tree | Chromium (fine, coarse) | WebKit 2287 | WebKit 2370 |
| --- | --- | --- | --- |
| `f7bb67b9f`'s `src` | 8 failed, 10 passed: six end cells, two of four start cells | 5 failed: the five new | 3 failed: the three end cells |
| v11.4.0's `src` | 18 of 18 | 2 failed: the two start cells | 9 of 9 |
| the head, with rows 1 to 3 and item 5's cells | 120 of 120 (4 projects, light and dark) | 56 passed, 4 skipped (light and dark) | 56 passed, 4 skipped (light and dark) |

The failing seats sat 125 px off centre in Chromium's fine project and 151 in its coarse one. The new cells use seats 33 and 6, which share the end and the start at both seat sizes. The critic's case was seat 32. The WebKit legs on the head, and the head's side of the sweep below, ran before the commit, on the same `src`; only a comment in the spec changed after them.

**A sweep against v11.4.0** in Chromium (`readings/sweep3-r3base.txt`, `sweep3-head.txt`): three resizes, three current seats, four seats, and six ways of coming to rest: a focus, keys, a press, a focus since lost, a wheel after a focus, and a seat that widens. That is 216 cases.

| | v11.4.0 | the head |
| --- | --- | --- |
| the seat last focused is cut after the change | 65 | 2 |

- 139 cases end the same on both trees, and in 72 the head leaves that seat as near the centre or nearer.
- In the other 5 the head keeps the current seat, 5, centred or at the start, and the focused seat sits further off but whole. Four of them are a wheel that pushes at the start and moves nothing, which the critique listed as better on the head.
- **The 2 cuts are the same on v11.4.0**: current seat 20, keys from seat 6 back to seat 3, then 844 to 390 or 932 to 430. Seat 3's own position doesn't change, so the hold writes nothing. I think Chromium's re-snap then takes the run back to seat 20, and the dock reads that as travel; I didn't trace it. I left it, since it is not a regression and its cure is a wider change than this item.

## Round 2: the current seat at a shared start or end

**The fault, as the critique had it.** Near an end several seats share one snap position. `readRest` took the first of them, or the last at the far end, and never the current seat. So a run that opened at 844 with its current seat near an end stayed at that end at 390.

**The cure**, in `useDockRun.ts`:

- `readRest` takes the current seat when its snap position is within a pixel of the offset, unless the reader moved the run away from it. Otherwise it takes the end's seat or the nearest, as before.
- `centreCurrent` drops the old rest and reads it again when the mark moves, even if the run travels nowhere.
- The comment at `resting` now says which seat of a shared position is taken, and why.

**Why not the plant as it stood:**

| Case (40 seats, 844 to 390) | v11.4.0 | `316193347` | the plant | the head |
| --- | --- | --- | --- | --- |
| current seat 5, at the shared start | centred | 125 px off | centred | centred |
| current seat 34, at the shared end | centred | 125 px off | centred | centred |
| the mark moves from seat 3 to seat 5, which moves nothing at 844 | centred | 125 px off | 125 px off | centred |
| a reader's Home key takes the run from seat 20 to its start, current seat 5 | stays at 0 | stays at 0 | jumps to 125 | stays at 0 |

Each row is a committed cell. The offsets are Chromium's in `chromium-headless-new`; at the coarse pointer's seat size the 125s are 151. Red and green are the same in every engine read:

| Tree | Chromium | WebKit 2287 | WebKit 2370 |
| --- | --- | --- | --- |
| `316193347`'s `src` | 6 failed, 2 passed (2 projects) | 3 failed, 1 passed | 3 failed, 1 passed |
| the critic's plant | 4 failed, 4 passed (2 projects) | 2 failed, 2 passed | 2 failed, 2 passed |
| v11.4.0's `src` | 8 of 8 (2 projects) | 4 of 4 | 4 of 4 |
| the head, with rows 1 to 3 and item 5's cells | 100 of 100 (4 projects, light and dark) | 46 passed, 4 skipped (light and dark) | 46 passed, 4 skipped (light and dark) |

The WebKit legs on the head ran just before the commit, on the same `src` and tests. The critique's seats 7 and 32 became 5 and 34 so that they share the end at both seat sizes.

**A sweep against v11.4.0**, in Chromium: five resizes, six current seats, and five ways of coming to rest (`readings/sweep-r2base.txt`, `sweep-head.txt`). 145 of 150 cases rest at the same offset. In the other five the reader wheeled at the run's far end. v11.4.0 left the run short of its end with the current seat 96 to 336 px off centre; the head keeps the current seat centred, or the end, and it is closer in all five.

The critique's 12-seat case (1440 to 560 to 390) was not repeated. Its cause is the shared end, which the seat 34 cell reads.

## Item 5: the rest, read at the root

`readRest` used to return when a hand, a settle or a glide owned the run, and only the glide's landing asked again. Now it waits. While the run is owned it sets its own timer again, so one read covers every way the ownership ends. This is critic 4's plant, with two differences:

- The landing's own read is gone, since the wait covers it. Critic 4 had not read that; the three glide cells pass without it in 2287.
- "Owned" is one function, and the hold uses it too.

While a press is held, the timer runs about eight times a second. Each run only checks who owns the run.

## Item 7: the Slider where the DOM has no popover

The test ran in my own copy of value.js at `b447e4304`, with the site's installed packages (jsdom 26.1.0, vitest 3.2.6). glass 11.3.1 came from npm; 11.4.0 is the release worktree's build at the tag.

| glass | `rail-drag-frame.test.ts` |
| --- | --- |
| 11.3.1 | 4 of 4 |
| 11.4.0 | 3 of 4: `unknown pseudo-class selector ':popover-open'`, thrown from `landBody` |
| 11.3.1 again | 4 of 4 |
| the head at `af4e4c81e` (same `src` as the final head) | 4 of 4 |

`popoverOpen()` in `Slider.vue` now serves all five places. It asks only an element that has `showPopover`; an element without it can't be an open popover. There is no `try`, so a real failure still throws. The unit test refuses the selector as jsdom 26 does. It fails on v11.4.0's Slider, and it fails when the old call is put back at any one of the press, the move or the landing. It does not reach the other two places, which run only once a body floats.

jsdom 29.1.1, which keyframes.js has installed, answers `false` and does not throw.

## Item 6: the words

- The CHANGELOG says the dock draws no ring or tooltip, that in Chrome the next Tab moves on from where the folded face stood, and that Playwright's WebKit lands on the run's tab stop. It names the `(hover: hover)` condition, and it sets a `#persistent` face apart.
- `SITES.md` holds eight letters. keyframes' transport dock is named as unchanged. gaggle, sci-report and the invitation are new since the lane's text.
- The lane said that no site dock has a seat after its folded face. That holds for keyframes and value.js. fourier's app dock has one while its Controls seat shows, and daraksha's site dock has one on the motion page. Their letters say so.
- The CHANGELOG's date is 2026-12-24. If 11.4.1 publishes on another day, the date needs changing, as 11.4.0's did.
- Round 2 changed no other word. Round 3 added one sentence to the CHANGELOG, on which seat a narrower port centres at a run's end. The letters stand: value.js, keyframes, fourier and daraksha are at the hashes `SITES.md` names, as of the local refs. The other sites' refs were not read again.

## The witnesses of round 1

`release-10-1-2.spec.ts` and `release-10-1-3.spec.ts`, by the lane's grep plus the three new cells. Chromium ran with the repo's ANGLE flags and `--enable-gpu`; "dark" is dark with Reduce Motion. Reports are `readings/w-*.json`.

| Tree | Chromium | WebKit 2287 | WebKit 2370 |
| --- | --- | --- | --- |
| v11.4.0's `src`, the head's tests | 8 failed, 34 passed (2 projects) | 16 failed, 3 passed, 2 skipped | 3 failed, 16 passed, 2 skipped |
| the four rows' `src`, the three new and three glide cells | 12 of 12 (2 projects) | the 3 new cells fail, the 3 glide cells pass | 6 of 6 |
| the head | 84 of 84 (4 projects, light and dark) | 37 passed, 4 skipped, 1 failed: my wheel cell, dark | the same |
| the head with commit 10, the three new cells | 12 of 12 (4 projects) | 6 of 6 (light and dark) | 6 of 6 (light and dark) |
| the four rows' `src` with commit 10's cell | not read | the 3 new cells fail | not read |

- The one failure on the head was a wait that ran out in the cell's set-up. The glide under Reduce Motion had already landed, so the clauses after it were never read.
- The skipped cells are the CDP swipe cells, which WebKit can't run.
- Both spec files whole, on round 1's head in `chromium-headless-new`: 132 of 132.

## The exits gate

All 16 parts through the private-cache wrappers, WebKit on build 2287, each part passing on its first run. The Chromium parts ran at `9898ed065`. The WebKit parts began at `7c9d3ec75`; the commits after it change only `.bundle-ratchet` and a comment in `boot-graph.test.ts`. The gates of rounds 1 and 2 had the same counts (`readings/gate1/`, `readings/gate2/`).

| Project | Part 1 | Part 2 | Part 3 | Part 4 |
| --- | --- | --- | --- | --- |
| chromium-phone | 44 passed, 3 skipped | 33, 11 | 41, 3 | 17, 1 |
| chromium-desktop | 34, 13 | 43, 1 | 44, 0 | 18, 0 |
| webkit-phone | 31, 16 | 33, 11 | 27, 17 | 16, 2 |
| webkit-desktop | 34, 13 | 43, 1 | 44, 0 | 18, 0 |

Set against v11.4.0's own gate reports cell by cell (`readings/x-diff.txt`), the only difference is row 4's new cell. No cell failed, so none needed reading A-B-A, and no WebKit page ended on its own, so none needed another build.

In round 1 one cell failed once: "a CommandDialog keeps its list through its exit by pick" in chromium-phone part 1, on an empty Vite cache (`readings/first/`). Read A-B-A it passed 3 of 3 on both trees with a warm cache, and with an empty cache v11.4.0 failed one of its two legs in the same group. It passed in rounds 2 and 3.

## The release's readings

At `9898ed065`, logs in `readings/head6/`:

| Reading | Result |
| --- | --- |
| library build, typecheck | pass |
| `npm pack --dry-run` | 3,428,338 B over 957 files, 1,221 more than v11.4.0: `dock.js` 1,213, `slider.js` 8 |
| `verify:package` | `CLEAN`, version 11.4.1, roster 297 of 297 |
| boot graph | 564,706 B over 58 modulepreloads and one entry; 542 B under the 552 KiB ceiling |
| unit suite, two workers | 402 files; 3,495 passed, 4 expected failures |
| `test:browser` | 20 files, 545 of 545 |
| `release-10-1-2` and `release-10-1-3` specs whole, `chromium-headless-new` | 141 of 141 |

**The boot graph by row** (`readings/boot-rows.jsonl`, and the builds of rounds 2 and 3): row 2 adds 85 B, row 3 adds 628, item 5 adds 42, round 2 adds 42, round 3 adds 116, the Slider none. All of it is in the entry chunk with the shell's dock. I raised the ceiling in round 1 as the 11.4.0 landing did, with the measurement in the gate's comment, and did not try to slim the dock to fit.

## What is not read

- Safari itself. "Most likely Safari 26" in the CHANGELOG and the letters is inferred from Playwright's older WebKit.
- Any site on 11.4.1, apart from value.js's one test file.
- Either sweep in WebKit. Both ran in Chromium only.
- A vertical or right-to-left run with a focused seat at a shared end.
- 11.4.1 from the registry, since nothing is published.

## Refusals

- The guard refused no run in any round, and disk never raised its flag.
- The permission check refused `rm -rf` on my finished trees, once, at about 22:42 in round 1. I took no other route, and rounds 2 and 3 did not ask again. `ROOT.md` lists what remains.
- Round 1 waited for WebKit's lock from 21:52 to about 22:42, and from about 23:05 to 23:52. Round 2 waited from 00:37 to 00:44, and from 01:05 to 01:09. Round 3 waited three times: under a minute from 03:01, under a minute from 03:22, and from 03:30 to 03:42.
- **One slip in round 2**: I started the Chromium witness script in the background by mistake and my `kill` missed it, so it ran beside the library and demo builds from 01:01 to 01:03. I kept its legs, which read as the earlier ones had, and the builds were made again on the final head.
- One unit-suite run in round 1 was stopped by me at about 22:01, when the boot graph's reading showed the ceiling had to change.
- **One slip in round 3**: my script's check for a running sweep matched the wrong path, so the builds of `readings/head5/` ran beside the sweep from about 03:30 to 03:31. The builds were made again on the final head, with the same sizes.

## The orchestrator's close (2026-12-24 04:55)

The landing (`wf_4fb3fea8-77b`) closed CLEAN in round 3 at `9898ed065`. One correction, from its critic: "One cut-off case remains, and v11.4.0 has it too" is wrong. A second, narrow case remains that v11.4.0 mostly does not have: a run with no current seat rests at its far end, a press or focus lands on a seat whole in view that does not share the end, and the port narrows; the head holds the end and that seat leaves the view. It ships as ruled (the run keeps its end), and following such a seat is the dock redesign's to consider. 11.4.1 is tagged and published only after 11.4.0 is on npm; its CHANGELOG date is then set to the day.

## Published, 2026-12-29 (the orchestrator)

v11.4.1 is tag object 369eaf6b5 on c7432612c, which is 9898ed065 with its CHANGELOG dated that day. CI 52605774485 and release.yml 52607139009 are green. npm has served it since 20:33:58Z as latest (next 11.2.0-rc.5, release-10 10.1.6), published through the trusted publisher with provenance; integrity sha512-gY1ErAqa8+xAcbP7qnjXhWYxs9/GWhq3U3SIO1oMGmIRVOp82PVfngdmSSS2J3E4DK2mJmxc/WLzYxiQ6u38xA==. The local merge into master is 84aeea632, not pushed. deploy-demo is run 52607741738; 11.4.0's own deploy, 52606357777, passed.
