# atlas's three asks, glass-wide: the roots

Seat: claude-opus-5-5, BUILD round 2, 2026-11-29 from 20:24. Brief: B15 in `driver/RELEASE-TRAIN.md` §5, with §8's rulings and the round-2 check (M-15 stands on rows 149 and 152). The rulings: `driver/glass-11.1.1-scope.md`, "atlas's three asks for the adoption minor, ruled glass-wide". Round 2 cures the round-1 critic's two blocking items on M-13 (C1, C2) and takes its should-fix notes; M-14 is unchanged; M-15 stays routed.

**Base.** release/11.2.0 is not cut, so the base is release/11.1.2 as it stood when the round started: 980ecba68 (read with `git log` at 20:24). Specular landed on it during the round (697e7b750, committed 20:59). It changes none of the files either patch touches (`git diff --stat 980ecba68 697e7b750` over `useDockState.ts`, `GlassDock.vue`, `constants.ts`, the dock README, `handmark/`, `tests/components/custom/{dock,handmark}` and `tests-visual/dock-morph-family.spec.ts` prints nothing), so both patches apply on the new head as they are.

**Trees,** each a `git archive` of 980ecba68 without `docs/`, its own git root, `node_modules` linked to the main checkout: `trees/r2-base` (the base), `trees/r2-r1cure` (the base with round 1's M-13, kept as `tools/M-13-round1.patch`, sha256 4c922473), `trees/r2-work` (the base with this round's M-13). Each carries the witness page (`tools/harness/`) in `witness/` and its build in `witness-dist/`; neither is in a patch. A stack tree (the base, dock-frames' `cure-11.1.2.patch`, both rows) was read and deleted. The stack tree's deletions are logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The three trees above (about 82 MB) are not deleted: the permission check refused their removal at 22:05, so they wait for the owner and no line went to `DELETED.tsv`. Every reading from them is banked in `readings/r2-*`; `tools/harness/build.sh`, `tools/r2-run.sh` and `tools/r2-stack-check.sh` read them at `trees/`. The round-1 critic's three trees (`trees/critic-r1*`) are its own and still wait for the owner, as its record says.

---

## M-13: a dock's hover intent counts from a pointer move

**Cause** (as round 1 read it). `useDockState.ts` starts the 60 ms intent (`HOVER_INTENT_MS`) in `onMouseEnter` (`:505-528` on the base). An enter is not always a reader reaching for the dock: a page scrolled under a still pointer carries an in-flow dock under it, and the engine sends the dock an enter with no move behind it, so the dock opens 60 ms later. Chromium 149 sends the enters and no move; Playwright WebKit 26.5 sends the enters and then a `pointermove` at the same screen point with no movement (`readings/events-chromium.json`, `readings/witness-webkit.json`).

**What round 1's cure got wrong.** It decided at the compatibility `mouseenter`, against one page-wide record of the last `pointermove` the page saw.

- **C1, the order.** The engines order an enter and the move that caused it differently (`readings/critic-r1-probe-{chromium,firefox,webkit}.json`, `order.moveIn`):

  | engine | a real move into a box |
  | --- | --- |
  | Chromium 149 | `pointerover`, `pointerenter`, `mouseover`, `mouseenter`, `pointermove` |
  | Firefox 151 | `pointerover`, `pointerenter`, `pointermove`, `mouseover`, `mouseenter`, `mousemove` |
  | WebKit 26.5 | `pointerover`, `mouseover`, `pointerenter`, `mouseenter`, `pointermove` |

  In Firefox the `pointermove` (the window's capture listener first) runs before the `mouseenter`, so at round 1's decision the record already held the enter's own point, the enter read as a dock come under a still pointer, and one move onto a dock left it shut until a second move. Playwright's `hover()` in Firefox is one move, so it no longer opened a dock either. In all three engines the box's own `pointerenter` comes before the move.
- **C2, the record.** "Where the pointer last stood" was the last move this page saw. Wherever the page stops seeing moves, the record goes stale: the pointer goes into an iframe, and a page that then scrolls a dock under it opened that dock on round 1's cure as on the base.

**What the page is told when it stops seeing the pointer** (`tools/r2-boundary-probe.mjs`, `readings/r2-boundary-{chromium,firefox,webkit}.json`; one page with a 300 px same-page iframe and a link, window-capture listeners, each cell in its own context):

| case | Chromium 149 | Firefox 151 | WebKit 26.5 |
| --- | --- | --- | --- |
| the pointer moves into the iframe | `pointerout` (relatedTarget the iframe), `pointerover` on the iframe, then nothing | the same | the same |
| the pointer leaves the viewport | `pointerout` with no relatedTarget, `pointerleave` on `html` | the same | the same |
| a native drag of the link | `dragstart`, `pointercancel`, `pointerout` with no relatedTarget, `dragend` | the same, then boundary events with no move | `dragstart`, `dragend`, and no `pointercancel` or `pointerout` |
| a right press | `contextmenu` | `contextmenu` | `contextmenu` |
| a second page of the context brought to the front | nothing (no `blur`, no `visibilitychange`) | nothing | nothing |

**Cure** (`M-13.patch`, sha256 59961ae9).
- **The record.** One page-wide record, two numbers: the screen point of the last mouse or pen `pointermove`, kept by window capture listeners that the first mounted dock adds and the last removes.
- **The forget set.** The record is forgotten (unknown) when the page stops seeing the pointer's moves: a `pointerover` whose target is an `iframe`, `object` or `embed`; a `pointerout` with no relatedTarget (the pointer left the page); `contextmenu`; a press on a `select` (its list is a native menu); the window's own `blur`; `visibilitychange` to hidden. A native drag needs no entry of its own: Chromium and Firefox send that `pointerout` as it starts, and WebKit, which does not, sends the dock no enter after the drop until the pointer moves (the drag cell below). A draft of this cure forgot on `dragstart` too; in WebKit that cost a second move after a drop and bought nothing, so it went.
- **The decision, at the root's own `pointerenter`** (C1). A mouse or pen enter on a collapsed hover dock compares its screen point with the record. A known record and another point: the pointer moved in, and the 60 ms wait starts. The same point (the dock came under a still pointer) or an unknown record: the enter only arms the intent at its own point. Since every engine sends this enter before the move that caused it, the record still holds the point the pointer came from, in all three engines.
- **The arm.** While armed, the first `pointermove` inside the dock that goes somewhere (another screen point, or a non-zero `movementX`/`movementY`) starts the wait. WebKit's still move after a scroll starts nothing. With an unknown record, the move that brought the pointer in reports its movement in Chromium and Firefox and starts the wait at once (the iframe cell's 4 px move below); in Playwright's WebKit, which reports no movement, the dock opens on the next move.
- **The compatibility enter.** `onMouseEnter` keeps the base's signature, `() => void`, and still cancels a pending fold. An enter it sees with nothing armed or pending (a chassis or a test that dispatches only `mouseenter`) arms the intent with no point, so any move inside starts it.
- **What ends the arm.** Every path that clears the pending wait (a leave, a seat press, a long press, `collapse()`, `expand()`, a pin), and the dock opening by any path (one line in `syncDerived`). So a dock opened by focus and folded under the resting pointer is not reopened by a move inside, as on the base (the round-1 critic's last edge cell; it called either reading acceptable, and this one keeps the base's).
- **A touch** has no hover: its `pointerenter` and its moves start nothing. Focus-in still opens the dock at once.
- **What does not change.** No prop, timing or default: the 60 ms wait and the 6 s fold stay, and the dwell linger stays the dock redesign's input. `GlassDock.vue` is unchanged, and so is every exported signature (round 1 widened `onMouseEnter` to `(e?: MouseEvent) => void`; round 2 does not). The listeners are installed by `useDockState` beside its `pointerdown` listeners, so every chassis built on it gets the rule. The dock README and the `HOVER_INTENT_MS` comment say the wait counts from the pointer's move into the dock, or from its first move inside when the dock came under a still pointer.

Lines: `useDockState.ts` +163 −25 (round 1 was +88 −25; the forget set is most of the difference), `constants.ts` +3 −2, `README.md` +3. Tests: `GlassDock.intent-move.test.ts` rewritten, 27 cells (below); the five dock suites that hovered a dock with a bare `mouseenter` send a `pointermove` after it (`posture`, `idle-window`, `figure-props`, `persistent-face`, `press-posture`), so their seat-press and touch cells still exercise those guards; `tests-visual/dock-morph-family.spec.ts` dispatches a script-made `pointermove` after its script-made enter.

**Readings: unit** (`readings/r2-unit-red.txt`; the same file copied into each tree).

`GlassDock.intent-move.test.ts` replays each engine's event order with screen points and movement. Five cells run in each of the three orders (a move into the dock opens it after the wait counted from that move; a dock scrolled under a still pointer stays shut and the first move opens it after the wait; a move in as the page's first pointer event opens it in Chromium's and Firefox's order and on the next move in WebKit's; a touch starts nothing; a pointer crossing from one dock into another opens the second). Seven cells forget the record (a frame, leaving the page, a drag's start with the `pointerout` it sends, a context menu, a select's list, the window's blur, a hidden page: the pointer then stands where the page did not see it go, a dock comes under it, it stays shut, and a 3 px move opens it) and one reads it again after a forget. Four more: a leave inside the wait cancels it; focus opens at once; a bare `mouseenter` arms and a move opens; a dock opened by focus and folded under the resting pointer is not reopened by a move inside.

| tree | passed | failed | what fails |
| --- | --- | --- | --- |
| the base | 12 | 15 | the scroll-under cell in all three orders; the touch cell in all three; WebKit's first-event cell; all seven forget cells; the bare `mouseenter` cell (each opens the dock with no move) |
| round 1's cure | 13 | 14 | C1: Firefox's order in the move-in, first-event and two-dock cells (shut after one move); C2: all seven forget cells (open with no move); the touch cell in all three orders (a touch's compatibility enter at a new point started the wait); the focus-fold cell (the arm survived) |
| this cure | 27 | 0 | |

The touch cell sends a touch's enters and moves with no press, so it reads the intent path alone; on a screen a tap's compatibility enter comes with its press, which pins the dock or is a seat's, on every tree.

The round-1 critic's own cells (`tools/critic-r1-intent-edges.test.ts`), run on this cure: the follow-up move and the two-dock cells pass. Its first cell (a move, then a `mouseenter`) fails because it dispatches no `pointerenter`, which Firefox sends before the move (its own `order.moveIn` reading); the Firefox-order cells above send it and pass. Its focus-fold cell now reads as the base, as above.

The dock suites on this cure: 29 files, 269 passed, 1 expected fail, 1 skipped. `vue-tsc --noEmit` on the source passes (`readings/r2-typecheck-src.log`); the test project's reading is below.

**Readings: the browser** (`tools/r2-dock-witness.mjs`, run over the three trees by `tools/r2-run.sh`, summarized by `tools/r2-summarize.py`; the page is round 1's witness, `tools/harness/m1.ts`, built from each tree's own `src`, 1440×900). Chromium 149.0.7827.55 headless shell (`readings/r2-dock-chromium.json`, all three trees on the final cut), Firefox 151.0 (`readings/r2-dock-firefox.json`, the same), Playwright WebKit 26.5 (`readings/r2-dock-webkit.json` for the base and round 1, read at 21:31, and `readings/r2-dock-webkit-cure.json` for this cure, read alone at 21:50 on the final cut). "Open" is the root's `expanded` class.

| cell | engine | base | round 1 | this cure |
| --- | --- | --- | --- | --- |
| scroll under a resting pointer (wheel and `scrollTo`, Reduce Motion off and on): open 1.2 s later, with no move | Chromium | 4 of 4 | 0 of 4 | 0 of 4 |
| | Firefox | 4 of 4 | 0 of 4 | 0 of 4 |
| | WebKit | 4 of 4 | 0 of 4 | 0 of 4 |
| then a 4 px move: shut 30 ms later, open 500 ms later, from the move's `pointermove` to `expanded` | Chromium | (open already) | 4 of 4, 66 to 69 ms | 4 of 4, 65 to 69 ms |
| | Firefox | (open already) | 4 of 4, 76 to 82 ms | 4 of 4, 76 to 83 ms |
| | WebKit | (open already) | 4 of 4, 69 to 75 ms | 4 of 4, 68 to 75 ms |
| the flick: one move from elsewhere on the page onto the dock, then a rest: open 400 ms later | Chromium | yes | yes | yes, 68 ms from the enter |
| | Firefox | yes, 72 ms | **no** (C1) | yes, 74 ms from the enter |
| | WebKit | yes | yes | yes, 69 ms |
| `hover()` after a move to (5, 5) | Chromium | opens | opens | opens |
| | Firefox | opens | **shut** (C1) | opens |
| | WebKit | opens | opens | opens |
| `hover()` as the page's first pointer action, then a 3 px move | Chromium | opens | shut; opens after the move | shut; opens after the move |
| | Firefox | opens | shut; opens after the move | shut; opens after the move |
| | WebKit | opens | shut; opens after the move | shut; opens after the move |
| the iframe: the pointer moves on the page, into a 600 px iframe above the dock, and rests; the page scrolls the dock under it: open with no move | Chromium | yes | **yes** (C2) | no; a 4 px move opens it, 66 ms |
| | Firefox | yes | **yes** (C2) | no; a 4 px move opens it, 78 ms |
| | WebKit | yes | **yes** (C2) | no; a 4 px move opens it, 68 ms |
| a native drag of a link to a point above the dock, then the page scrolls the dock under the resting pointer: open with no move | Chromium | no: the dock receives no enter at all | no, the same | no, the same |
| | Firefox | yes in this run (two enters after the drop; shut in the 20:48 run) | **yes** in both runs | no in both runs; a 4 px move opens it, 80 ms |
| | WebKit | no: no enter until the pointer moves; the 4 px move opens it, 70 ms | no, the same, 68 ms | no, the same, 68 ms |
| `dock-morph-family.spec.ts`'s dispatch: a script-made `mouseenter`, then the script-made `pointermove` the patch adds: open after each | Chromium | after the enter | after the move | after the move |
| | Firefox | after the enter | after the move | after the move |
| | WebKit | after the enter | after the move | after the move |

In every scroll-under cell, in every engine and tree, the dock ends under the pointer (`elementFromPoint`) and receives one `pointerenter` and one `mouseenter`; WebKit adds its still `pointermove`. No cell logged a page error.

What the drag cell reads: it does not bite on the base in Chromium or WebKit, which send the dock no enter after a native drag until the pointer moves. In Firefox it does: the dock receives enters after the drop with no move, round 1's stale record opened it, and the `pointerout` with no relatedTarget that Firefox sends as the drag starts forgets the record on this cure. (An earlier Firefox run, at 20:48 on a cut that differs only in the select and drag entries, read the same for round 1 and the cure, and the base shut.) An earlier cut of this cure forgot the record at `dragstart` as well; WebKit read it at 21:31 (`readings/r2-dock-webkit.json`, its `cure` target): every other cell as above, but after the drop the 4 px move left the dock shut, since the first enter then found no record and Playwright's WebKit reports no movement. That entry is gone, and the final cut opens it on that move.

**Readings: the full suite and the type-check** (on `trees/r2-work`, M-13 alone; M-14 is unchanged and the round-1 critic read the full suite with both rows, `readings/critic-r1-vitest-cure.log`). The full unit suite on the final cut (`readings/r2-vitest-cure-full.log`, `guarded`, `vitest run --maxWorkers=2`): 2,500 passed, 39 failed, 5 expected fail, 14 skipped. The base read 2,473 passed and the same 39 failed (`readings/vitest-base-full.log`, round 1, the same 980ecba68); the sorted ` FAIL ` lines of the two logs are identical. The 39 belong to the archive, not the row: the tree has no `dist/` and no `docs/` (the built-artifact, roster, consumer-path and CI-sparse gates). The 27 more that pass are the new cells. `vue-tsc --noEmit` passes on the source (`readings/r2-typecheck-src.log`, empty). The test project's only errors are the two `fourier-math` self-imports, which read `dist/`, as on round 1 (`readings/r2-typecheck-test.log`); its first read on this round's cut also caught the new test file's helper typed with `EventInit` where it passes `relatedTarget`, which is fixed.

**Not run, and limits.**
- Real Safari and a physical mouse or trackpad: no safaridriver or headed browser under the machine law. Whether real Safari reports movement on a real move is unread; the record carries Playwright's WebKit, which reports none.
- The tab and window cases in a browser: headless sends no `blur` or `visibilitychange` when another page comes to the front (the boundary probe's last cell), so they are read in unit cells only. The select's list is read in a unit cell only.
- Native pickers (a date or colour input) and `alert()` also hold the pointer. They are not in the forget set and are unread. If the pointer moves while one is open and the page then scrolls a dock under it before the pointer moves again, the dock opens, as on the base.
- After a forget, Playwright's WebKit opens a dock on the second move onto it, as it does for a page's first pointer action (SITES tells test authors). Chromium and Firefox open it on the first, from its movement.
- An iPad pen hover: a pen's moves count as a mouse's, unread. Dark theme for the dock cells: the intent path reads no colour. The GPU lane: the row claims no frame rate.

---

## M-14: HandMark holds still, and reads a host's `--hm-ink`

Unchanged from round 1 (`M-14.patch`, sha256 f66d7cc7). The round-1 critic reproduced every claim and cell below in Chromium 149 and WebKit 26.5 on its own trees (`readings/critic-r1-witness-{chromium,webkit}.json`) and found nothing blocking, and the base is the one round 1 read, so this round re-ran no M-14 cell.

**Cause.** On the base, `HandMark.vue` moves after its draw in two ways the precepts bar, and inks only from `--primary`:
- **The scroll ink lag** (`onScroll`, `:406-421`). While the mark is in view, a capture `scroll` listener reads the word's rect on every scroll event and sets `translate: 0 -lag` on the mark's frame, with `lag` up to 1.5 px in the scroll's direction; 90 ms after the last event the frame eases back over `--spring-world` (`.hm-mark--settling`, `:652`). The mark trails its word.
- **The re-ink** (`reink`, `:364-394`), bound to `pointerenter`, `pointerdown` and `focusin` on the host (`:526-528`). The nib swells 4 % and the last 35 % of the stroke is drawn again with two Web Animations on the `press` spring.
- **The ink.** The stroke fills `props.color ?? "var(--primary)"` (`:108`) and the band takes its hue from `var(--primary)` (`:606-607`).

**Cure.** The ink lag goes whole (`onScroll`, `lag`, `settling`, the in-view listener, the frame's `translate`, the settle transition and the rules that undid it), and so does the re-ink (`reink`, `REINK`, `swell`, the three bindings, `reduced()`). The draw and its 200 ms fade (`hm-settle`) stay, as do `trigger`, `retrigger`, `play()` and `drawn`. The stroke fills `var(--hm-ink, var(--primary))` and the band takes its hue from the same value; a mark's `color` still wins. `--hm-ink` is new public API, documented in the component's header; it lives until 12.0.0 removes HandMark. `HandMark.vue` +13 −127; `g-hm-layer.test.ts` replaces its two ink-lag cells with three (no layout read and no `translate` on scroll; no animation and an unchanged path on a hover, press and focus; the fill and a given colour) and the band's cell reads the new origin.

**Readings** (round 1's, `readings/witness-*.json`, reproduced by the critic):
- RED on the base: the three new cells and the band's cell. GREEN on the cure: the HandMark suites.
- The frame's largest offset from its word while the page scrolls: 1.5 px on the base with the settle class seen, 0 px on the cure with none, in both engines; 0 px on both trees under Reduce Motion.
- A hover, a press and a focus start 2, 0 and 2 animations and change the path on the base, and none on the cure; none on either tree under Reduce Motion.
- Under a host `--hm-ink: rgb(200, 30, 120)`, light and dark: the stroke's computed fill is that colour, the band oklch(0.86 0.16 355.4) and oklch(0.44 0.16 355.4); painted band hue 346.2 and 355.5 in both engines; painted stroke hue 352.6 and 356.5 in Chromium, 0.3 and 359.3 in WebKit. A mark with no host ink keeps the primary. A `color-mix()` host ink gives a band of hue 322.75 to 322.76 and no page error in WebKit.

**Not run.** Real Safari. atlas's own pages (its live line pins glass 10.1.0 and its fork). Dark for the still and re-ink cells: neither path reads a colour.

---

## M-15: a Slider meets the 44 px floor on a coarse pointer (routed)

Not built. It stands on the slider lane's rows 149 (`pan-y` on a coarse pointer) and 152 (the coarse floor on the cross axis only), which the round-2 check holds, and §5 builds it over that lane's landing. At 21:00 the slider lane has not run: there is no `design/slider-1112/`, and its driver (`driver/bl-1112-slider.js`) is queued. Under D1-B those rows ride 11.2.0 as fixes. Building M-15 on the head now would ship the 44 px box without the axis rule beneath it, which is what K6 moved it away from. What it starts from, read on the base: the coarse floor is `max(--slider-track-height, --slider-touch-target)` on the root's block and inline sizes together (`slider/styles.css:124-133`), and `--slider-touch-target` is 1.5rem, 24 px (`styles/tokens/sizing.css:305`).

---

## Over the other lanes

`readings/r2-stack-check.txt` (`tools/r2-stack-check.sh`, `git apply --cached` on the base's index):
- Each row applies alone on 980ecba68, both apply together in either order, and they share no file.
- dock-frames' `cure-11.1.2.patch` as it stands (ed2e5cf3, 20:59) applies before or after the rows. It is the only other lane that touches these files: `useDockState.ts` (its `composedPath` checks, away from the hover path) and `HandMark.vue` (the draw's per-line delay). On base, dock-frames and both rows, the dock and HandMark suites pass: 34 files, 355 passed, 1 expected fail, 1 skipped (`readings/r2-unit-stack-dockframes.txt`).
- The phone cure (6bc97806), repin-leave's `cure-release-11.1.2.patch` (7610afd1) and the atlas minor's `cure.patch` (d8b0a0e3) each apply before or after the rows. In §2.3's full order, repin-leave and the atlas minor miss over the phone cure (`DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue`, `DropdownMenuContent.vue`, `exitClock.ts`, `useSpringMount.ts`); those are their own rebases (L3), and the two rows still apply after them.
- Specular is landed (697e7b750) and touches none of these files.

## The round-1 critic's notes that did not block

- **LANDING's CHANGELOG line** naming `useDockState`'s `onMouseEnter`: gone, since round 2 keeps the base's signature.
- **SITES, daraksha:** the phrase tray "collapses while it can paste, but it opens on a press".
- **SITES, atlas:** the `hover-intent` line is tied to the M1 ports row landing in the same release.
- **The arm after a focus-opened fold:** the arm ends when the dock opens by any path, so the base's reading holds (a cell says so).
- **`tests-visual/dock-morph-family.spec.ts`:** its own dispatch is read in all three engines as the witness's last cell. The spec itself runs against the demo's dev server with ANGLE on Metal and its WebKit project does not list it, so it was not run as a spec.
- **`notePointer`'s object per move:** the record is two numbers.
