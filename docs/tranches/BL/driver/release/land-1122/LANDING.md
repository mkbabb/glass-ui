# glass-ui 11.2.2: the landing

Build seat, round 1, `claude-opus-5-5`. Written from 21:50 EST on 2026-12-07 by this Mac's clock,
and rewritten from 23:25 for the end rule (the orchestrator, 23:03). Round 2 (`claude-opus-5-5`)
from 04:36 on 2026-12-08: the critic's B1 (`critique.md`), in "Round 2" below.

## The branch

- `release/11.2.2`, in the worktree `/Users/mkbabb/Programming/.glass-release-1122`, cut from
  `v11.2.1` (`fd26daf23`). Nothing is pushed, tagged or published.
- 16 commits over `v11.2.1`, to `6f79d9e95`: the centring row as its lane cut it (`57e24e864`, from
  this seat's first attempt, kept as it is), the row's B1 fix, the two Home Assistant rows, the
  theme toggle's row, their browser witness, the version and CHANGELOG, the boot-graph ceiling and
  the ratchet (the second attempt, to `60c5e9a48`), the end rule and its ratchet (the third
  attempt, `afc09b646` and `73a944ce8`), and round 2's four (`553cbacdd`, the press lines
  corrected; `9e2e325c2`, the boot-graph note's figures; `19218a4da` and `6f79d9e95`,
  `run-press`'s glide case moved to a seat before both current seats). No commit was amended,
  moved or dropped. The release worktree is clean.
- The rows' commits were split from one worktree change without a checkout or a stash
  (`tools/commit-rows.py`: each commit's files staged by `git hash-object -w` and `git
  update-index --cacheinfo`, a file whose commit holds part of the change staged as that part).

## The commits

| # | commit | row | witness | state |
| --- | --- | --- | --- | --- |
| 1 | `57e24e864` fix(dock): a scrolling run rests its current seat in the middle | row 1, the centring, as its lane cut it | its lane's (`design/run-centre-1121/`); `run-centre.browser.test.ts`, `exit-clock.browser.test.ts` | kept; B1 and the guard are commit 2 |
| 2 | `6c0d3e368` fix(dock): a button held down in the run holds it, so a press during a glide chooses its seat | row 1's B1, the `:focus-visible` guard dropped, B2 | the press-glide scene, the hold scene, `run-press.browser.test.ts` (below) | red on the row, green on the fix in Chromium and on the head in Chromium and WebKit |
| 3 | `43efc834d` fix(dock): in a shadow root, focus on a capsule seat goes to the folded face as the dock folds | row 2, Home Assistant's first gap | `probe.mjs focus`; `dock-host.browser.test.ts`'s focus cases | red on 11.2.1 in a shadow root, green on the fix in Chromium and on the head in Chromium and WebKit |
| 4 | `278cafbdd` fix(dock): a leave the pointer did not make leaves an open dock open | row 4, the theme toggle | `probe.mjs theme` and `theme-x`; `dock-host.browser.test.ts`'s theme cases | red on 11.2.1 with motion on, green on the fix in Chromium and on the head in Chromium and WebKit |
| 5 | `8e2130976` test(dock): a dock in a site's form, on the page and in a shadow root, in a real engine | rows 2, 3 and 4 | itself: 6 of 14 fail on 11.2.1 in Chromium, 14 of 14 pass on the fix | done; on the head, with the end rule's six cases, 20 of 20 in Chromium and WebKit, 10 failing on 11.2.1 in both |
| 6 | `fde1a4596` chore(release): 11.2.2 — version and CHANGELOG entry | the version | `package.json` and the lock at 11.2.2; `## 11.2.2 — 2026-12-07` above 11.2.1's, which stands as published | done |
| 7 | `ad5ea2b5a` test(boot-graph): the byte ceiling follows the dock run's centring, the press held in the run and the leave the pointer did not make, 496 -> 503 KiB | the demo's eager graph | `tests/gates/boot-graph.test.ts` on the demo build of the committed tree: 514,568 B eager, over 496 KiB (507,904 B) by 6,664 B; 5,595 B of it the row as its lane measured it, the rest the fixes | rebound; 14 of 14 on the head |
| 8 | `69f12f2c0` chore(build): bundle-ratchet rebind 3274331 -> 3285856 | the ratchet | `verify:package` after the committed tree's build: +11,525 B (+9,579 the row, +1,946 the fixes) | rebound |
| 9 | `9533a9804` fix(dock): a dock with no box holds no pointer, and a leave the pointer made ends a press's presence | row 4, a fix to commit 4 | the dock's unit tests (`npx vitest run tests/components/custom/dock`): commit 4 failed 18 linger and fold cases in happy-dom, whose zero box made every leave a still one, and a `mouseleave` with no `pointerleave` left a press's presence held; 43 files pass on the fix | done; the whole suite passes on the head (below) |
| 10 | `60c5e9a48` chore(build): bundle-ratchet rebind 3285856 -> 3285898 | the ratchet | `verify:package` after the build of the committed tree: +42 B, commit 9; CLEAN | rebound; superseded by commit 12 |
| 11 | `afc09b646` fix(dock): a scrolling run takes no room at its ends, so an end seat rests flush | row 1, the end rule (the orchestrator, 23:03) | `ends.mjs` (below); `dock-host.browser.test.ts`'s six end cases; `run-centre.browser.test.ts` rewritten; the lattice | red on the room, green on the head: `ends.mjs` and `dock-host`, Chromium and WebKit (below) |
| 12 | `73a944ce8` chore(build): bundle-ratchet rebind 3285898 -> 3284202 | the ratchet | `verify:package` after the build of the committed tree: −1,696 B, commit 11 (the ratchet fails on a shrink too); CLEAN on the head | rebound |
| 13 | `553cbacdd` docs(dock): a held button holds the run; the seats between the old and the new current seat still slide as the two exchange lengths | row 1, the critic's B1 (round 2) | the critic's press cells in a mounted dock, sorted by where the pressed seat sits (`tools/sum-press.py`, `readings/r2/press-cells-by-seat.txt`); the round-4 press-glide scene (page 5, before both, row 1 below) | done: CHANGELOG's Dock entry and the dock README say what holds; commit 2's subject overclaims and stays as committed |
| 14 | `9e2e325c2` test(boot-graph): the 11.2.2 note reads the graph after the run's end rule, 514,041 B | the critic's note 1 | comment only; `boot-graph.test.ts` on a fresh demo build of the head, 14 of 14 | done |
| 15 | `19218a4da` test(dock): the run-press glide case presses a seat before both current seats, which the exchange of their lengths does not move | row 1, the critic's B1 (round 2) | itself: the glide case fails on the row in both motions (the run 67 and 77 px under the button) and passes in Chromium; in WebKit it failed 11 of 12 cases over six runs, the pointer landing past the seat (Round 2) | superseded by commit 16 |
| 16 | `6f79d9e95` test(dock): the run-press glide case takes the pressed seat from the engine's pointerdown, aimed so the run's travel before the down keeps it before both current seats | row 1, the critic's B1 (round 2) | itself: on the head 6 of 6 in 3 runs in Chromium and 6 runs in WebKit; over the row the glide case fails in both motions in both engines (62 to 84 px under the button) | done |

Row 3 (Home Assistant's second gap) has no commit: read first, it is not in glass (below).

## Row 1: the centring, as the ruling corrects it

**B1, a press held while the run glides.** The cure is the critic's: a primary mouse or pen button
down in the run holds it as a finger does (`useDockRun.ts`, `onPointerDown` and `onPressEnd` beside
`onTouchStart` and `onTouchEnd`, both through `grip` and `lift`). A running glide stops where it
is with the snap held, a reach asked meanwhile is kept with its own terms (`deferred`: the seat,
its ring and whether it centres always) and runs at the lift unless the hand moved the run, and the
click reaches as before. The hold ends on `pointerup`, `pointercancel` or `dragstart`, heard on the
window in capture.

The witness is the round-4 critic's press-glide scene (`tools/critic4-land.mjs`, its probe with
the tree set to this seat's; the critic-r3 page built over each tree, `tools/build-k3.sh`), at 1440
with page 6 current: a glide to page 11 begun by a click on it or by the page's own `aria-current`
move, then page 5 pressed 150, 200, 250 or 300 ms later and held 120 ms, with motion on and under
Reduce Motion, on the page and in a shadow root (the critic read the page only; the ruling asked
both).

| | 11.2.1 | the row (`57e24e864`) | the fix |
| --- | --- | --- | --- |
| Chromium, motion on (16 cells a tree) | 16 chose | 10 chose, 6 missed (150 ms: 4 of 4; 200 ms: 2 of 4) | 16 chose |
| Chromium, Reduce Motion (16) | 16 | 16 | 16 |
| WebKit 26.5, motion on (16) | 16 chose | 9 chose, 7 missed (the run 77 to 81 px on under the button) | 16 chose (the head) |
| WebKit 26.5, Reduce Motion (16) | 16 | 16 | 16 (the head) |

On the row a missed press ends on page 11 with the run 63 to 72 px on from where the button went
down (150 ms); on the fix the run moves 0 to 22 px between the probe's read and the down and then
holds, and page 5 is chosen and centred (end within 0.5 px) in every cell
(`readings/batch1/{chromium,webkit}-pressglide-{click,cur}.json`). On the head, with the end rule,
page 5 is chosen in 16 of 16 cells in each motion, the run moving 0 to 5 px under the button, and
rests flush at the run's start, 113 to 120 px left of the middle: at 1440 the run cannot scroll to
centre it (`readings/batch2/chromium-pressglide-*-flush.json`). WebKit on the head: 16 of 16 in
each motion, the run 0 to 4 px under the button, page 5 flush at the start 111 px left of the
middle in 31 of 32 cells; in one (150 ms, a shadow root, motion on) the run had not begun to glide
at the down and did not move, and the read 400 ms after the lift found page 5's seat still
opening (399 px left) (`readings/batch2/webkit-pressglide-*-flush.json`).

**The `:focus-visible` guard: dropped.** The fix takes it out (`onActivate`: any focus on a seat
reaches; a pointer's lands while the button holds the run and waits for the lift). The three reads
the ruling names, without it:
- round 3's hold scene (`tools/critic3-land.mjs`, `SCENES=hold`, 120 and 80 ms, on the page and in a
  shadow root, at 390 and 1440, motion on and Reduce Motion): the fix chooses the pressed seat and
  ends it in the middle in every cell where a cut seat exists (16 of 16 at 1440; at 390 the page has
  one too, 16 of 16), the run still under the button (0 px), as on the row
  (`readings/batch1/chromium-hold-{120,80}.json`). WebKit 26.5, 11.2.1 and the row: the row chooses
  the pressed seat in every cell with the run still (0 px) and ends it in the middle (0 to 0.4 px),
  and 11.2.1 moves the run 50 to 91 px under the button before the lift at 1440 and has no cut seat
  at 390 (`readings/batch1/webkit-hold-*-before.json`). On the head, in Chromium, the hold presses
  page 3 at 390, which ends within 0.4 px of the middle, and page 12 at 1440, the last, which ends
  with the run flush at its end, 534 px right of the middle, as the end rule has it; the run still
  under the button (0 px) in every cell (`readings/batch2/chromium-hold-*-flush.json`). WebKit on
  the head reads the same (page 3 within 0.3 px, page 12 flush at the end, 0 px under the button),
  but for one cell at 390 that found no cut seat to press
  (`readings/batch2/webkit-hold-*-flush.json`).
- round 4's press-glide scene: above.
- `run-press.browser.test.ts`: 6 of 6 on the fix in Chromium and WebKit.

All three stay green without the guard, so it goes, and a script's `focus()` reaches again as on
11.2.1 (atlas's `restoreFocus`, keyframes' ChromeDock and MbabbMenu, reka's focus return). The
struck comment in `onActivate` says so. CHANGELOG, SITES and the dock README say a script's focus
on a cut seat brings it to the middle.

**B2, the key case bites.** `run-press.browser.test.ts`'s key case now starts from a rest that
cuts the tab stop by 4 px at the port's far end (the open seat one pitch long, in a 120 px port,
the run resting on the seat before it): an engine's focus scroll of 4 px lands back on the same
rest, so only the run's reach brings the seat to the middle. With the run's focus reach taken out
(`nofocus`, the fix with `onActivate` returning on `focusin`), the case fails in both motions
(Chromium: the seat ends 42 px off the middle); on the fix it passes. The two record lines the
ruling names (the centring lane's ROOT round-4 line and its 11.3.0 list) stand corrected by this:
the key case now reads the run's reach on a key's focus.

**The new glide case.** `run-press.browser.test.ts` adds a press held 120 ms while the run glides
three seats on (the page's `aria-current` move, the press 60 ms in, on the seat under the pointer
at the down): the run holds within 0.5 px through the hold, the click chooses that seat and it
ends in the middle. On the row it fails in both motions (Chromium: the run moved 33 px under the
button); on the fix it passes. Round 2: that case pressed the seat past the old current one,
between the two, which the exchange of their lengths moves whether the run holds or not, and it
failed once in six WebKit runs (the critic). It moves to a seat before both (Round 2, commits
15 and 16).

| `run-press.browser.test.ts` (6 cases: 3 in each motion) | Chromium | WebKit |
| --- | --- | --- |
| the row (`57e24e864`) | 2 fail (the glide case, both motions) | 2 fail (the same) |
| the fix with no focus reach | 2 fail (the key case, both motions) | 2 fail (the same) |
| the fix | 6 pass | 6 pass |

## Row 1's end rule: the run takes no room at its ends (`afc09b646`)

**The ruling** (the orchestrator, 23:03). At 21:25 Mike sent the invitation's desk a crop of its
dock: "the dock carousel doesn't display properly when on another screen--it's blank to the left".
On the live site (11.2.1, the site's own reel) the blank was a seat cut at the reel's start under
its end fade. The desk's design seat read `57e24e864`: the room the run took at each end, so the
first and last seats could centre, showed as empty plate beside an end seat, the same blank. The
run takes no room at its ends: the current seat rests centred wherever the run can scroll to centre
it, and at either end the run rests flush on its end seat, nothing cut, no empty plate beside it.
The cut caps show only where more seats lie beyond.

**The cure.** Centre snapping already stops at the ends of the scroll range, and `centreFor`
clamps to the range as 11.2.1's `anchorFor` did, so the room comes out and nothing goes in:
- `run.css`: THE ROOM AT THE ENDS goes (the end boxes' `calc(50% + reserve − seat/2)` and the
  vertical run's `max(reserve, (port − seat)/2)` padding); the end boxes and the vertical padding
  are the reserve again. The three `animation-range` lists (the plate's two caps and the run's
  clip) start at the terminals again, `0 P` and `calc(100% − P) 100%`, so at a flush end that
  end's arm holds the rest corner.
- `dockMorphMeasure.ts`: the measure reads no shortest seat and no end rests and writes no
  `--_dock-run-seat`, `--_dock-run-lead` or `--_dock-run-trail`; the deferral of a vertical run's
  reading to the next frame, which only the vertical room's padding needed, goes with them. The
  port and the seats beside the open seat stay (the open seat's bound).
- `constants.ts`: the run's reading drops the shortest seat. The mark and the hold still re-read
  on the reading: the reserves' yield moves every seat without resizing one.
- `useDockRun.ts`, `useDockRunMark.ts`: comments only. No prop and no option.
- README and CHANGELOG state the end rule.

**The tests, rewritten, with the reason.** `g-dock-lattice.test.ts`: its two room cases ("a
scrolling run has room at each end", "the cut caps start at the end seats' rests") become one: the
end boxes are the reserve, no `--_dock-run-seat|lead|trail` in the sheet or the measure, and the
three ranges start at the terminals. `run-centre.browser.test.ts`: each seat's rest is read in a
167 and a 137 px port, left to right and right to left, as centred where the range reaches its
centre and otherwise flush, the end seat whole with the reserve beside it (28 cases, where 14
pinned every seat centred); "a rest off the open seat" snaps to a centred seat or a flush end; the
end boxes are the reserve whether the run scrolls or fits; "a run not yet read takes no room" is
dropped, as only the room needed it; the plain run keeps its open seat whole. That page writes no
measure's reading, so it cannot see the room: on the room's `src` it passes 37 of 37 (Chromium).
The end rule's red-to-green witness in a test is therefore `dock-host.browser.test.ts`, which
mounts `GlassDock` with glass's sheet and the real measure: six new cases (on the page and in a
shadow root, 390 px, the six pages; page 1 current at open, page 6 at open, page 3 at open and then
`aria-current` to 6 and to 1): the run flush with the end seat whole, the reserve beside it and that
end's cap off, and centred between with a neighbour peeking each side. `run-press.browser.test.ts`
drops its `--_dock-run-seat` write.

| `dock-host.browser.test.ts` (20 cases) | 11.2.1 | the room (`60c5e9a48`'s `src`) | the end rule (`afc09b646`) |
| --- | --- | --- | --- |
| Chromium | 10 fail: the theme 2, the focus 4, and 4 end cases (11.2.1 does not bring the current page into the run at open, so page 6 rests out of the port) | 6 fail: the 6 end cases (the empty plate beside the end seat) | 20 pass |
| WebKit 26.5 | 10 fail, the same 10 | 6 fail, the same 6 | 20 pass |

On the end rule, `run-centre` and `run-press` pass 43 of 43 in Chromium and in WebKit (the browser
suite on the head, below), and the dock's unit and style tests (84 files) 962, with 3 expected
fails.

**The witness** (`tools/ends.mjs`, `readings/batch2/*-ends-*`): the witness page in the
invitation's form (Home and a separator in `#persistent`, the page seats in the run as glass's
44 px squares as the site has them, words from 72.5rem, day and night and the song in `#capsule`,
mounted open and held open as the site holds it), light and dark, at 390, 1024, 1280, 1440, 1920
and 2560 px, at a device pixel ratio of 1 and 2, with the site's six pages and with twelve pages
in a 640 px slot (a run that scrolls at every width). In each cell: page 1 current at open, the
last page at open, a middle page at open, then `aria-current` moved to page 1, to the last page and
back, each read at rest: the run's offset and range, the current seat's centre from the port's,
the empty plate at each side of the port, each end seat whole or not, and the progress of the
plate's two cut-cap arms (0 is the rest corner). Green when the current seat is centred wherever
the range reaches its centre and the run is otherwise flush, the end seat whole, the empty plate
there the 4 px reserve and that end's cap at 0, a middle seat shows a neighbour each side, and no
rest shows more empty plate at a side than the reserve and a run gap (12 px).

| `ends.mjs` (48 cells a tree, 6 reads a cell) | the room (`60c5e9a48`'s `src`) | the end rule (`afc09b646`) |
| --- | --- | --- |
| Chromium, the site's six pages (24) | 4 red (390: an empty plate of 23.5 to 24.5 px beside page 1 and page 6), 20 green (1024 and up, where the six fit) | 24 green |
| Chromium, twelve pages in 640 px (24) | 24 red (390: 23.5 to 24.5 px; 1024 and up: 154 to 155 px) | 24 green |
| WebKit 26.5, the site's six pages (24; the room read light at a ratio of 1, 6) | 1 red (390: 23.5 to 24.5 px), 5 green | 24 green |
| WebKit 26.5, twelve pages in 640 px (24; the room, 6) | 6 red (390: 23.5 to 24.5 px; 1024 and up: 154 to 154.7 px) | 24 green (5 in the batch, 19 in the follow-up) |

On the end rule, in Chromium (`readings/batch2/chromium-ends-flush.json`), 288 reads: the site's
six pages scroll only at 390 (from 1024 they fit and every seat shows whole). There page 1 current
rests flush at the start, the run at 0, the seat 20 px left of the port's middle with the 4 px
reserve beside it and the plate's corner there round (28 px), the far end cut (16 px) with page 2
showing 36 px; page 6 the same at the end; page 3 centred, a neighbour showing 16 px each side.
Twelve pages rest flush at both ends at every width (the end seat 150.5 px off the middle from 1024
up) and centre a middle page within 0.5 px, the narrowest neighbour 16 px at 390 and 90 px from
1280 up. No rest shows more than 4.34 px of empty plate at a side; at a flush end that end's cap
arm reads 0. The `aria-current` moves (to page 1, to the last page, back) rest as the opens do.
Glass's run has no edge fade (the plate's cut cap is the cue), so no seat rests blank under one:
the current seat's neighbours show 16 px or more, and a seat further out at the port's edge is cut
by the port, the cap cut on that side, down to a sliver where the lattice puts one (twelve pages
at 1024: 2 px at a middle rest, 9 px at a flush end; the far peek is on 11.3.0's list). WebKit
reads the same on the head (`readings/batch2/webkit-ends-flush{,-2}.json`, below): 48 of 48, at
most 4.2 px of plate beside an end seat, each flush end's cap at 0, a middle page centred within
0.5 px with a neighbour of 16 px or more each side.

## Row 2: focus in a shadow root as the dock folds (Home Assistant, gap 1)

The dock read where focus stood from `document.activeElement`, which in a shadow root is its
outermost host. `useDockState` already had a deep reader for its own reads; it moves to
`_shared/focus.ts` (`deepActive`, beside `FOCUSABLE_SELECTOR`; not exported from the package), and
every read of the focused element in the dock goes through it: GlassDock's fold hand-over, the
run's roving (`syncRoving`) and DockCrossfade's change of face. No other read of
`document.activeElement` is left under `src/components/dock`.

Witness (`tools/probe.mjs focus`; the witness page `tools/page/` in the house's form, built over
each tree's `src` by `tools/build.sh`): Tab into the dock, the arrows to the song, then Escape or
the page's `collapse()`; light and dark, 1440 and 390, motion on and Reduce Motion, in a shadow
root and on the page (32 cells a tree).

| | 11.2.1 | the fix |
| --- | --- | --- |
| Chromium, shadow root (16) | 16 red: focus on `body` | 16 green: focus on the folded face |
| Chromium, page (16) | 16 green | 16 green |
| WebKit 26.5, shadow root (16) | 16 red: focus on `body` | 16 green (the head) |
| WebKit 26.5, page (16) | 16 green | 16 green (the head) |

## Row 3: the capsule under Reduce Motion in a shadow root (Home Assistant, gap 2)

Read first, as the brief asks. Not reproduced, and neither named cause holds:
- the Reduce Motion fade reads its clock from the dock root's own computed style
  (`dockMorphMeasure.ts`, `--dock-fade-reduced`, 140 ms where unresolved), which the house's
  `:root,:host` pairing resolves on the host; no probe in `document.body` is involved;
- the fade animates `filter: opacity()` on the capsule's controls and the opacity of copies of the
  plate (`[data-copy]`), as Web Animations, and no registered custom property, so a host that does
  not hoist the `@property` rules fades the same.

Readings (`tools/probe.mjs fade`, `fade-fold`, `fade-x`; each frame the controls' strength, their
opacity times their filter's `opacity()` and every ancestor's in the dock):

| | 11.2.1 | the fix |
| --- | --- | --- |
| Chromium, open, Reduce Motion, shadow root and page, light and dark, 1440 and 390 (8 cells a tree) | the controls reach their rest (0.77 to 0.8) 109 to 119 ms after the open frame, 12 to 13 frames between | the same (110 to 118 ms, 13 frames) |
| Chromium, the fold, Reduce Motion (8) | the controls' copies out and the folded face in over 12 to 14 frames each | the same |
| Chromium, a host that does not hoist `@property`, and an open by `expand()` (8, the fix) | | 13 frames, 110 to 117 ms |
| WebKit 26.5, open, Reduce Motion (8) | the controls reach their rest (0.8) 161 to 167 ms after the open frame, 8 to 9 frames between | the head: 158 to 171 ms, 8 frames, in 7; the eighth, the run's first cell, never opened on the hover in the 900 ms read; read again with the other three of its group, 4 of 4, 157 to 160 ms, 8 to 9 frames (`webkit-fade-flush-2.json`) |
| WebKit 26.5, open, motion on (8) | 289 to 295 ms, 10 frames between | 274 to 292 ms, 9 to 10 frames |
| WebKit 26.5, the fold, Reduce Motion (8) | the copies out over 7 to 8 frames, the folded face in over 7 to 8 | the same |
| WebKit 26.5, a host that does not hoist `@property`, an open by `expand()` (8) | | 158 to 174 ms, 8 to 9 frames |

The house read the real capsule plate's `visibility` and the region's `opacity`, which the fade
leaves hidden and at 1 while its copies carry it, so it saw one step. Its letter says what to read.
`dock-host.browser.test.ts` pins the fade in a shadow root and on the page (passes on 11.2.1 and
the fix). The dock's other Reduce Motion fades read the same in the house's form as on the page:
the fold's (above), and the panes' and the folded face's content fade, which read
`--dock-fade-reduced` from the dock's own elements.

## Row 4: the theme toggle folds an open dock (11.2.1)

The cause, read on 11.2.1: the page's view transition lays its picture over the page, and the
engine takes `:hover` from the dock and sends it `pointerleave` and `mouseleave` at the point where
the pointer stands (`relatedTarget` the root element; Chromium about 20 ms after the transition
starts, WebKit about 120 ms), with no enter until the pointer moves. `onMouseLeave` started the
fold's wait (half the time inside, 0.4 s after a short stay), and its end read no `:hover` and
folded the dock under the pointer, 526 to 596 ms after the press; the second press met the folded
face. The site's own hold, let go on the nav's `pointerleave`, let go at the same leave.

The cure (`useDockState.ts`, "A LEAVE THE POINTER DID NOT MAKE"): a mouse or pen `pointerleave` at
the pointer's own screen point (the module's pointer record, which a mouse or pen press now also
places), inside the dock's box, holds the pointer as present and owes the leave; the wait's end
waits while the pointer is present; a pointer move off the dock's box drops the presence and pays
the owed leave, so the wait starts then. An enter, a leave the pointer made, or a fold drops it. A
mouse or pen press in the dock holds presence too (owing nothing). Touch and `expandOn="press"` are
unchanged. It covers the toggle in the capsule and in the run, any press whose click starts a view
transition (glass's own `useViewTransition` and `useRouteTransition` are a page's calls, and no
glass control starts one), and a layer swapped under a still pointer.

Witness (`tools/probe.mjs theme`; the witness page in the invitation's form: `#capsule` with
`DarkModeToggle size="dock"`, `collapse="open"`, hover under a fine pointer, the nav's capture
click turning the theme in a 610 ms view transition with motion on and under a veil under Reduce
Motion): the pointer goes to day and night, presses 200, 800 or 1500 ms after the dock is open
(mounted open, or opened by hover), light to dark, watches 2.2 s, presses again, dark to light.
Green when neither press folds the dock and both turns land.

| | 11.2.1 | the fix |
| --- | --- | --- |
| Chromium, motion on (12 cells) | 8 red (200 and 800 ms, mounted open and opened by hover, 1440 and 390), 4 green (1500 ms) | 12 green |
| Chromium, Reduce Motion (12) | 12 green (the veil starts no transition) | 12 green |
| WebKit 26.5, motion on (12) | 8 red (200 and 800 ms, as in Chromium), 4 green (1500 ms) | 12 green (the head) |
| WebKit 26.5, Reduce Motion (12) | 12 green | 12 green (the head) |

`theme-x` (a page that starts a view transition whatever the motion setting; the toggle in the
run, three pages so it shows at 390; the toggle in a shadow root), 400 ms after open:

| | 11.2.1 | the fix |
| --- | --- | --- |
| Chromium, motion on (6) | 6 red | 6 green |
| Chromium, Reduce Motion, a 233 ms cross-fade (6) | 5 green, 1 red (390, the toggle in the run, first read with six pages, the toggle off screen; with three pages green) | 6 green |
| WebKit 26.5, motion on (6) | 6 red | 6 green (the head) |
| WebKit 26.5, Reduce Motion (6) | 6 green | 6 green (the head) |

`dock-host.browser.test.ts`'s theme cases (the fixture's 610 ms cross-fade, with motion on and
under Reduce Motion, 1440 and 390): on 11.2.1 the two with motion on fail and the two under Reduce
Motion pass; on the fix all four pass.

The invitation's touch question and its holds are ruled in `SITES.md`.

## Bytes

`npm pack` of the head, `afc09b646` (after the build of the committed tree, 00:30 on 2026-12-08),
against the published 11.2.1 tarball, both unpacked, file by file, gzip level 9, renamed chunks
paired (`tools/bytes.py`; `~/.dev-logs/glass-1122/head3/pack/`, `~/.dev-logs/glass-1122/ref1121/`):
- the package: 3,274,331 B to 3,284,202 B unpacked (+9,871), the tarball 1,180,562 B to
  1,182,814 B; the end rule took 1,696 B off the second attempt's head (3,285,898 B);
- the dock's script, `dist/dock.js`: +7,660 B, +2,155 B gzipped (the room's measure and rules
  out: 269 B gzipped less than before the end rule);
- the three small modules it imports: `constants` +305 B (+138 gzipped), `focus` +160 (+89),
  `exitClock` +98 (+41); the dock's script and its imports +8,223 B, +2,420 B gzipped (2.42 KB),
  every other script a renamed chunk within 2 B gzipped;
- the stylesheets: `run.css` +420 B (+89 gzipped), `touch-floor.css` −28 B (+4 gzipped);
- the types: `focus.d.ts` +331 B, `constants.d.ts` +612, `exitClock.d.ts` +302, `useDockRun.d.ts`
  +11.

The demo's eager graph on the head (`npm run demo:dist:build` of the committed tree, 00:31): 57
preloads and the entry, 514,041 B, 558 B less than before the end rule and 1,031 B under the
503 KiB ceiling (commit 7); `boot-graph.test.ts` 14 of 14. The ceiling stays: it is a ceiling and
holds, and 502 KiB would sit 7 B over the graph.

## The head's reads

On `afc09b646` (the head's `src` and tests; commit 12 changes only `.bundle-ratchet`), each step
its own guarded call in the release worktree through the seat's slot (`tools/head-reads.sh`, logs
in `~/.dev-logs/glass-1122/head3/`), 00:28 to 00:34 on 2026-12-08:
- `npm run build`: rc 0.
- `npm pack` and `tools/bytes.py`: above (Bytes).
- `npm run typecheck` (the source and the tests), after the build: rc 0.
- `npm run demo:dist:build`: rc 0; `tests/gates/boot-graph.test.ts` on it: 14 of 14.
- `vitest run --maxWorkers=2`: 362 files, 3,171 passed, 5 expected fails (one fewer case than the
  second attempt's 3,172: the lattice's two room cases became one).
- `npm run verify:package`: on `afc09b646` the ratchet read a shrink, 3,284,202 B under 3,285,898
  (commit 12); on `73a944ce8`, CLEAN (`"terminal":"CLEAN"`, 197 claims, 471 declarations, the
  roster 292 of 292; `~/.dev-logs/glass-1122/head3b/package.log`).
- The browser suite (`vitest.browser.config.ts`, `--maxWorkers=1`) on `afc09b646`, inside the
  batches: Chromium 10 files, 126 passed; WebKit (`GLASS_BROWSER=webkit`) 10 files, 126 passed.
- The rows' witnesses on the head: Chromium theme 24 green, theme-x 12, focus 32, fade 16,
  fade-fold 16, fade-x 8; the end rule 48 of 48; WebKit below.
- The 11.2.1 exits gate, part 4 (site, fade, fold, mark, press, still), through the private-cache
  wrappers (`tools/batch-fix.sh`, logs in `~/.dev-logs/glass-1122/part4/`), on `afc09b646`:
  `chromium-phone` 17 passed, 1 skipped; `chromium-desktop` 18 passed; `webkit-phone` 16 passed,
  2 skipped; `webkit-desktop` 18 passed.

The second attempt's reads on `9533a9804` (22:28 to 22:42, `~/.dev-logs/glass-1122/head/`) were
all green and stand for that tree.

## Browser witnesses, WebKit

Playwright's WebKit 26.5, each batch one `guarded --exclusive webkit` call through the seat's slot
(`tools/batch-before.sh`, 23:15 to 23:26; `tools/batch-fix.sh`, 23:51 to 00:28, which took the
engine's lock at 23:30 and held it idle while the Chromium batch had the seat, so `seat.sh` now
lets a WebKit run go first; `tools/webkit-follow.sh`, 00:41 to 00:44). 11.2.1 and the row are read in
`readings/batch1/webkit-*-before.*`, the head's `src` (`afc09b646`) in `readings/batch2/webkit-*`;
the tables above carry both.
- The rows' cells on the head: theme 24 green, theme-x 12, focus 32, fade-fold 16, fade-x 8,
  fade 15 and one cell that never opened on the hover, green when read again (above).
- The end rule (`ends.mjs`): the site's six pages 24 of 24; twelve pages, the five light cells at a
  ratio of 1 from 390 to 1920 green, then a load at 2560 timed out (30 s) and the next cell's load
  too, and the engine hung on that cell's page with no CPU for 17 minutes. The probe was stopped
  by its process id at 00:12, so the batch went on; the 19 cells it lost ran again in
  `webkit-follow.sh`, with `ends.mjs` now taking a cell over 150 s as an error and going on in a
  new browser: 19 of 19 green, so 48 of 48 on the head (`webkit-ends-flush{,-2}.json`): flush at
  each end with at most 4.2 px of plate beside the end seat and that end's cap at 0, centred
  between within 0.5 px, the narrowest neighbour 16 px. The room's twelve cells, after it, loaded
  at every width, 2560 included.
- The critics: above (row 1).
- The tests: `dock-host` over 11.2.1 and the room, `run-press` over the row and the fix without
  its focus reach (above); the release worktree's whole browser suite with `GLASS_BROWSER=webkit`
  on `afc09b646`: 10 files, 126 passed.
- The 11.2.1 exits gate, part 4, through the private-cache wrappers, Playwright called directly
  inside the batch's guarded call: `webkit-phone` 16 passed, 2 skipped (a Tooltip on touch and
  the held press, both skipped by the spec on that project); `webkit-desktop` 18 passed.

## Round 2: the critic's B1

**What the critic found.** The landing said in six places that a press made while the run glides
chooses the seat it was made on. In a mounted `GlassDock` (twelve pages at 390, on the page and in
a shadow root, both motions; `tools/critic-r1/critic.browser.test.ts`, its press describe) the run
holds under the button in every cell (0 px between the down and the up), but as `aria-current`
moves the seat leaving it shrinks and the seat taking it grows, and the seats between them slide
20 to 60 px under the held button. Sorted by where the seat under the pointer at the down sits
(`tools/sum-press.py`, `readings/r2/press-cells-by-seat.txt`):

| the critic's cells | between the two current seats | the arriving seat |
| --- | --- | --- |
| Chromium, the head | 0 of 19 chosen (the seat moved 20.4 to 60 px) | none pressed |
| WebKit 26.5, the head | 7 of 26 (23.4 to 59.4 px) | 4 of 4 |
| Chromium, 11.2.1 | 0 of 14 (up to 71 px) | none pressed |
| WebKit 26.5, 11.2.1 | 0 of 11 (up to 75.4 px), and 0 of 1 after both | 1 of 1 |

No cell pressed a seat before both: at 390 the seat before the old current one shows less than
16 px once the glide is under way. That case in a mounted dock is the round-4 press-glide scene at
1440 (page 6 to page 11, page 5 pressed 150 to 300 ms in): on the head page 5 is chosen in 16 of 16
cells in each motion in each engine, the run 0 to 5 px under the button (row 1 above). So the
cure holds for a seat the exchange does not move, and a seat between the two still slides as on
11.2.1. Not a regression.

**The cure, as the critic gave it.**
- The claim says what holds, wherever it stood: the CHANGELOG's Dock entry and the dock README
  (`553cbacdd`: "the run waits for the lift, so a glide no longer carries the pressed seat from
  under the pointer … As `aria-current` moves, the seat leaving it and the seat taking it still
  exchange lengths, so the seats between them slide as on 11.2.1, and a press on one of those
  while they slide can still choose nothing"); `SITES.md`'s press line and the Home Assistant,
  atlas and other sites letters; this file's row 1. The CHANGELOG's lead line says only that a
  held button holds the run still until it lifts, which holds, so it stands. Commit 2's subject
  ("so a press during a glide chooses its seat") is on the branch and is not amended; commit 13
  corrects what ships.
- `run-press.browser.test.ts`'s glide case presses a seat before both current seats (commits 15
  and 16). In the case's 167 px port the seats before the open one leave the port within 60 ms of
  the glide's start (first read, Chromium, 04:38: no seat before the old current one showed 8 px),
  so the case mounts twelve seats in a 320 px port (`onRun` takes `seats`) and moves
  `aria-current` from seat 3 to seat 6. Once the run is 4 px along (polled each frame, up to 1 s,
  so the press comes neither before the glide nor after it in a slow engine) the button goes down
  3 px inside the leading edge of seat 1, two before the old current one, and is held 120 ms. The
  seat pressed is the one the engine sends the `pointerdown` to, recorded in the page with the
  run's offset at that event. The case asserts that the glide is under way and short of its rest
  at the down, that the down lands on a seat before both current seats, that the run holds within
  0.5 px from that event through the hold, that the click chooses that seat, and that it rests
  centred where the run can centre it and flush at the run's start otherwise.
- Commit 15 aimed at the middle of the most visible seat before seat 3 and took the seat a read
  after the down found under the pointer. It read green in Chromium and red on the row, so it was
  committed; in WebKit it then failed 11 of 12 cases over six runs (commit 16's message says "11
  of 12 runs"; it is 11 of 12 cases): the run travels about half a seat (12 to 13 px) between the
  read that aims and the down, so the pointer went down 1 px past the seat's far edge or on it,
  and the click reached no seat. That is the test's reaction time, not the run: the run held from
  the down in every cell. Commit 16 aims at the seat's leading part, where that travel keeps the
  pointer on a seat before both, and takes the pressed seat from the engine's own `pointerdown`.
  The typecheck of the source and the tests passes with each (04:44, 05:00, 05:34;
  `~/.dev-logs/glass-1122/head-r2/typecheck{,-2,-3}.log`).
- The exchange under a held press goes on 11.3.0's list (below).

**The critic's notes.** Note 1 (the boot-graph note's figures were the second attempt's): `9e2e325c2`
gives the head's 514,041 B. Note 2 (the invitation's letter named Chrome's and Safari's engines):
the letter now says Chromium and WebKit, which is what ran. Notes 3 and 4 go on 11.3.0's list.
Notes 5 and 6 need nothing.

**Stopped by the disk, then read.** At 04:39 `guarded` refused the widened case's first Chromium
read (rc 75: free 37 GB, under the 40 GB line; `~/.claude/guard/DISK-LOW` set at 04:39, after
55 GB at 04:34, taken by work outside this seat, whose own trees hold about 74 MB). The browser
and heavy reads stopped there and were not retried. Meanwhile, as `--light` runs: the typecheck
(rc 0, twice), `tests/docs` (8 of 8: the 11.2.2 entry carries no internal id),
`gate-register`, `comment-ratio` and `g-dock-lattice` (71 passed, 2 expected fails), and
`boot-graph.test.ts` on the 00:31 demo build (13 of 14: the byte and count arms green, the
freshness arm red because the dock README changed after that build). The flag cleared at 05:09:43
(85 GB free), and the reads ran once each from 05:09.

**The moved case** (`readings/r2/`; the first batch's logs, on commit 15's case, carry
`.19218a4da` in their names):

| `run-press.browser.test.ts` (6 cases: 3 in each motion) | Chromium | WebKit 26.5 |
| --- | --- | --- |
| commit 15's case, the head | 6 of 6 at 05:09, then 6 of 6 in each of 3 runs | 1 failed, then 2 failed in each of 5 runs: the glide case, as above |
| commit 15's case, the row (`row1`) | the glide case fails in both motions (the run 67 and 77 px under the button) | the same (round 1's log of this tag kept as `readings/tests/webkit-row1-run-press-r1.log`) |
| commit 15's case, 11.2.1 (`v1121`) | 6 of 6 fail: 11.2.1 does not centre the open seat every case starts from, and the glide case waits a second for a glide 11.2.1 does not make | the same |
| commit 16's case, the head (`6f79d9e95`) | 6 of 6 in each of 3 runs (05:35 to 05:36) | 6 of 6 in each of 6 runs (05:45 to 05:46) |
| commit 16's case, the row | the glide case fails in both motions (75 and 84 px under the button), the other four pass | the same (62 and 77 px) |

**The new head's reads** (`19218a4da`, whose files differ from the head's, `6f79d9e95`, only in
the glide case; `tools/head-reads.sh` with `O=~/.dev-logs/glass-1122/head-r2`, through the seat's
slot, 05:11 to 05:15):
- `npm run build`: rc 0. `npm run typecheck` after it: rc 0.
- `npm run demo:dist:build`: rc 0; `boot-graph.test.ts` on it: 14 of 14.
- `vitest run --maxWorkers=2`: 362 files, 3,171 passed, 5 expected fails, as on `afc09b646`.
- `npm run verify:package`: CLEAN; the ratchet holds at 3,284,202 B (no rebind: the package's
  files did not change).
- `npm pack` and `tools/bytes.py` against the published 11.2.1: the same figures as round 1 to the
  byte (3,274,331 to 3,284,202 B unpacked; the dock's script +7,660 B, +2,155 gzipped; it and its
  imports +2,420 B gzipped; `run.css` +89 and `touch-floor.css` +4 gzipped). The unpacked tree
  was deleted after the read (`DELETED.tsv`).
- The browser suite (`--maxWorkers=1`): on `19218a4da`, Chromium 126 passed (05:15) and WebKit
  124 passed with commit 15's glide case failing in both motions (05:31); on `6f79d9e95`, WebKit
  10 files, 126 passed (05:46, the case already in the worktree) and Chromium 10 files, 126
  passed (05:48).
- The 11.2.1 exits gate's part 4 through the private-cache wrappers, on `19218a4da` (no file it
  reads changed after): `chromium-phone` 17 passed and 1 skipped, `chromium-desktop` 18 passed
  (05:17 to 05:19); `webkit-phone` 16 passed and 2 skipped, `webkit-desktop` 18 passed (05:33 to
  05:35, under `guarded --exclusive webkit`, which waited 19 minutes for the engine's lock)
  (`~/.dev-logs/glass-1122/part4-r2/`).

The rows' cells (`probe.mjs`, `ends.mjs`, the critics' scenes) were not read again: no file under
`src` that a build reads changed since `afc09b646`, whose `src` they were read on, and the
package's bytes above confirm it. `dock-host.browser.test.ts`, the rows' test witness, is in the
browser suite read above.

## For 11.3.0

From the centring lane's list (its `LANDING.md`, "What 11.3.0's dock pass must carry"), as the
ruling corrects it, and the ruling's own:
- A Tab onto a seat the port hides moves the run in one frame in Chromium, and WebKit shows the
  destination for a frame; 11.2.1 does the same.
- The far peek at 1440 can be a 6.5 px sliver.
- WebKit's 1 px flicker at a morph's end.
- A phone's 148 px open seat in a 167 px run, which leaves about 1.5 px of peek (the tenth pass's
  seat size); the row's bound is the floor under the pass's design.
- An auto-width seat's exchange is discrete (pre-existing).
- The other readers of the exit clock (`useSpringMount.ts`, `sheet/detents/use.ts`,
  `useElementMorph.ts`) read it in the document's body, so in a host that adopts glass's sheet
  only in shadow roots they read no clock (pre-existing). Each can pass its element to
  `readExitClock`.
- A layer group in the run takes no open-seat limit.
- Which seat is current: three predicates to make one.
- Atlas's rail follows the stepper; centring only on open is the owner's call if that is too much
  motion.
- The selected plate follows its seat by sizes and the measure's reading.
- A component-level browser witness: `dock-host.browser.test.ts` now mounts `GlassDock` with
  glass's sheet in a real engine and reads the run's rests at its ends and between; the run's
  glide, hold and settle can be read there too. The bare-run tests (`run-centre`, `run-press`)
  write the measure's readings by hand, so a rule that lives in a reading the page does not
  write is invisible there, as the room was.
- A press and the run: the lane's line ("a focus the engine does not mark `:focus-visible`
  reaches for nothing") no longer holds. A button held in the run holds it, and any focus reaches;
  a redesigned run keeps the first.
- The exchange under a held press (round 2, the critic's B1): while `aria-current` moves, the
  leaving seat shrinks and the arriving one grows, so the seats between them slide 20 to 24 px
  with motion on and 54 to 60 px under Reduce Motion at 390 px under a held button, and a press
  on one of them chooses nothing (Chromium 0 of 19, WebKit 7 of 26; 11.2.1 0 of 14 and 0 of 11).
  Holding the exchange under a held press would cure it; keeping the pressed seat still by
  scrolling cannot at a run's start (1 to 4, seat 2 pressed with the run at 0).
- A press during a glide the page began, on a seat whose click does not move `aria-current`: the
  run keeps the press's deferred reach, so after the lift it settles on the nearest seat and stays
  off its current seat until `aria-current` moves or the dock reopens (a finger does the same
  today; the critic's note 3).
- One focus reader outside the dock: `_shared/overlay/focus-return.ts` walks shadow roots in its
  own `holdsFocus`, and the overlay helpers, Dialog, Sheet, Tabs, Slider and PagerDots still read
  `document.activeElement` (the critic's note 4); a shadow-root pass can make them `deepActive`.
- The presence rule (row 4) reads the pointer's screen point; a page that moves the dock under a
  still pointer by scrolling gets the existing enter rule, and a leave at the same point inside
  the dock's box is never a leave. If a later engine sends a leave with a moved point for a layer
  swap, the rule misses it and the dock folds as on 11.2.1; the browser test's theme cases would
  catch it.

## Not run

- Push, tag, publish: not this seat's.
- Real Safari: no `safaridriver` by the machine's law; Playwright's WebKit 26.5 stands in, and it
  can differ from the shipping app.
- WebKit on the fix's own trees (`wip1`, `wip2`): WebKit reads 11.2.1, the row and the head; the
  head carries every fix.
- The room in WebKit beyond the light cells at a ratio of 1 (12 of 48): the room is the tree the
  end rule replaces, read red in every scrolling cell where it was read.
- A consumer's build or check on 11.2.2: consumers are read-only here; `SITES.md` gives each one
  its steps and the bytes measured on glass's build.
- Firefox: glass's dock tests run in Chromium and WebKit only.

## The orchestrator's ruling at the close (2026-12-08 06:18)

The run (`wf_9afbe828-dce`) ended at about 06:15 after two rounds. Round 2's critic is clean. release/11.2.2 is at `6f79d9e95`, 16 commits over v11.2.1. The worktree is clean and nothing is pushed.

- **Release:** 11.2.2 releases from `6f79d9e95` (`driver/glass-11.2.2-final.js`, folder `driver/release/final-1122/`). Before the battery the release seat adds one commit re-dating the CHANGELOG's `## 11.2.2` heading to the day it publishes (critic note 5).
- **Home Assistant's letter is corrected here** (critic note 1). The house's `1a73ca11f` (SEATS_FIT) keeps its page seats whole at every width, so its run does not scroll today. The letter now says so in place of "from 600 px with more than three faces". Step 2 (delete `reach()` and `reachOf()`) stands.
- **Row 3, the capsule under Reduce Motion in a shadow root:** round 1's critic read the capsule fading over 5 to 9 captures in every cell, on 11.2.1 and on the head, page and house shadow root. The house's probe read opacity and visibility, which the fade leaves at 1 and hidden. So there is no glass fault, and Home Assistant's letter says how to read it.
- **Notes for 11.3.0:**
  - The glide case's WebKit margin (7 to 11 px); assert `downOn` is not null.
  - The seats between the leaving and arriving current seat still slide as the two exchange lengths, as on 11.2.1.
  - `consumer-prose.test.ts` reads the 11.0.0 entry, not the newest.
- **Records:** LANDING's label for commit 16's reads (they ran on the worktree before the 05:46:54 commit, and the log names `19218a4da`) is noted here, not rewritten. Commit 2's subject overclaims ("a press during a glide chooses its seat"); it is on the branch, and the CHANGELOG and README say what holds.
