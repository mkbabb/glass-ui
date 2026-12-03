# atlas's three asks, glass-wide: the roots

Seat: claude-opus-5-5, BUILD round 3, 2026-12-01 from 12:05. Brief: B15 in `driver/RELEASE-TRAIN.md` §5, with §8's rulings (to the amendment of 12-01 11:20) and the round-2 check (M-15 stands on rows 149 and 152). The rulings: `driver/glass-11.1.1-scope.md`, "atlas's three asks for the adoption minor, ruled glass-wide". Round 3 cures the round-2 critic's one blocking item (R2-1, M-13's landing) and takes its should-fix notes. M-13's behaviour is round 2's; M-14 is unchanged since round 1; M-15 stays routed.

**Base.** release/11.2.0 at 27a8330cf, its head when the round started (`git log` at 12:05): cut on Dec 1 at 11:15 from release/11.1.2 at 697e7b750, with atlas-minor's M-6, M-3 and M-1 on it. Round 2 read 980ecba68; neither 697e7b750 (specular) nor the three table commits change a file these rows touch. During the round the branch moved to 101d6f95a: dock-frames landed (0f76cef5b on release/11.1.2, merged as 816751aab) and atlas-minor's M-2 over it. The landed dock-frames equals the variant this round read (b4e78f6f) in every file under `src/components/dock`, `src/components/handmark` and the dock tests (`git ls-tree` of both trees), so the readings on 27a8330cf with the variant stand for the head; the stacking, the dock and HandMark suites and the source type-check were read again on 101d6f95a.

**Trees,** under `trees/`, each its own git root with `node_modules` linked to the main checkout:
- `r3`: `git archive` of 27a8330cf without `docs/` (its file list checked against the branch's), with one branch per stack: `base`; `m13` and `m13-m14` (the rows on the head); `m10`, `m10-m13`, `m10-m13-m14` (the M1 ports' M-10, then the rows); `df`, `rail`, `ports`, `land` (dock-frames' variant, the dock-and-rail lane's cure, M-9's and M-10's over-cuts, then the rows). The patches are cut from it: `M-13.patch` is `base..m13`, `M-13.over-M-10.patch` is `m10..m10-m13`.
- `r3-wbase` and `r3-wland`: archives of `base` and `land`, each with the witness page (`tools/harness/`, now taking `?intent=<ms>`) built into `witness-dist/`.
- `r3-head`: `git archive` of 101d6f95a without `docs/`, with `prerows` (dock-and-rail f654aed3, M-9's over-cut 306cee2f, M-10's 3c4c7bb1, as they stood at 12:30) and `land` (then the over-cut and M-14).

Round 2's three trees were deleted at 12:07 (logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`). This round's four (`r3` 29 MB, `r3-head` 28 MB, `r3-wbase` and `r3-wland` 17 MB each) are not deleted: the permission check refused their removal at 12:50, so they wait for the owner and no line went to `DELETED.tsv`. Every reading from them is in `readings/r3-*`. The critics' trees are theirs.

---

## Round 3: one landing order for M-13 (R2-1)

**Cause.** M-13 and the M1 ports' M-10 (`hoverIntent`) both edit the hover intent's timer in `useDockState.ts`. M-10 replaces `HOVER_INTENT_MS` with the prop's value where `onMouseEnter` sets the timer; M-13 moves that timer into `startHoverIntent`. So M-13 cut on the head misses over M-10 (`useDockState.ts:502`), and the M1 ports' cut the other way (`M-10.over-M-13.patch`) was cut without dock-frames' `GlassDock.vue` and misses over it (`:29`). §6.2 lands the M1 ports before the asks, LIVE (11:35) puts dock-frames in rc.1 and both lanes in rc.2, and LANDING said both "after the M1 ports" and "M-10 rebases onto M-13". On the tree the asks land on, no order applied as cut.

**Cure.** LANDING names one order, §6.2's: M-10, then M-13. M-13 carries the cut for it, `M-13.over-M-10.patch` (3b500563), cut from `m10..m10-m13`:
- `onMouseEnter` is M-13's (the conflict at `:502`); `startHoverIntent`'s timer reads M-10's prop, `typeof hoverIntent === "number" ? hoverIntent : hoverIntent.value`, the expression M-10 wrote. So a dock's `hoverIntent` counts from the pointer's move, as the default wait does, with no line of its own.
- The README names `hoverIntent` (default `HOVER_INTENT_MS`, 60 ms) as the wait in M-13's paragraph, and M-10's paragraph and the prop's doc in `useDockShellProps.ts` say it counts from the pointer's move into the dock, or from its first move inside when the dock came under a still pointer. This is the sentence round 2 asked of M-10; it goes with M-13, which lands second.
- `GlassDock.intent-move.test.ts` mounts a dock with props, and one cell is added: a dock with `hoverIntent: 300` scrolled under a still pointer stays shut, is shut 280 ms after the first move, and is open 320 ms after it.
- It touches no line that dock-frames, the dock-and-rail lane or M-9 change, so the same file applies over `M-10.patch` and over `M-10.over-dock-frames.patch`, with or without them (LANDING, `readings/r3-stack.txt`).

`M-13.patch` (02bdc913) stays as the cut for a tree without M-10: round 2's patch (59961ae9, kept as `tools/M-13-round2.patch`) with `onMouseEnter`'s doc comment now saying it also arms the intent when the root's own `pointerenter` did not (the critic's nit 5). Both cuts carry that comment.

**Readings:**
- **Stacking** (`readings/r3-stack.txt` on 27a8330cf, `readings/r3-stack-head.txt` on 101d6f95a): the over-cut applies over M-10 in every stack read and misses without it; `M-13.patch` the reverse. The whole train in LIVE's order ends with both rows applied. LANDING lists each chain.
- **Unit** (`readings/r3-units.txt`, `readings/r3-units-head.txt`): the dock and HandMark suites pass on the rows on 27a8330cf (33 files, 341 passed), on M-10 with the rows (34 files, 347 passed), on the landing stack there (dock-frames' variant, dock-and-rail, M-9 and M-10 over dock-frames, the rows: 37 files, 366 passed) and on the landing stack on 101d6f95a (37 files, 365 passed; M-9's recut drops one case of its own), each with 1 expected fail and 1 skipped. The asks' two test files on either landing stack without the asks: 20 of 57 fail, the 16 intent cells (round 2's 15 and the `hoverIntent` cell) and the 4 HandMark cells.
- **The full suite** (`readings/r3-full.txt`, `tools/r3-full.sh`): on the landing stack without the asks, 2,513 passed and 39 failed; with them, 2,542 passed and the same 39 failed. The sorted `FAIL` lines of the two logs are identical (`r3-full-{ports,land}.fails`): the archive's gates (no `dist/`, no `docs/`: the gate register, public surface, boot graph, consumer paths and prose, CI sparse checkout, the `fourier-math` self-import) and four style and easing contracts that fail the same way without the asks.
- **Types**: `vue-tsc --noEmit -p tsconfig.src.json` passes on both landing stacks (`readings/r3-typecheck-src.log`, `readings/r3-typecheck-src-head.log`); the test project's only errors, on 27a8330cf's, are the two `fourier-math` self-imports, which read `dist/` (`readings/r3-typecheck-test.log`).
- **The browser** (below, M-13's round-3 table): the base against the landing stack, in Chromium and WebKit.

**The round-2 critic's should-fix notes.** (1) LANDING names dock-frames' variant (b4e78f6f, which moved from e1d25aca at 11:33) and repin-leave's release variant (2da5a406), and the cut of release/11.2.0. (2) SITES names daraksha's and fourier's e2e helpers that open a dock with a one-step `hover()` after `goto()`, and the one-line change. (3) SITES tells atlas the still mark reaches its planted line as a port and the dock's wait comes with 11.2.0. (4) LANDING says what B15's close means for M-15. (5) The `onMouseEnter` comment, above. The critic's note on the layout cell: read this round on the landing stack (below).

---

## M-13: a dock's hover intent counts from a pointer move

**Cause.** `useDockState.ts` started the 60 ms intent (`HOVER_INTENT_MS`) in `onMouseEnter`. An enter is not always a reader reaching for the dock: a page scrolled under a still pointer carries an in-flow dock under it, and the engine sends the dock an enter with no move behind it, so the dock opens 60 ms later. Chromium 149 sends the enters and no move; Playwright WebKit 26.5 sends the enters and then a `pointermove` at the same screen point with no movement (`readings/events-chromium.json`, `readings/witness-webkit.json`). The page's own layout sliding a dock under a resting pointer is the same cause: Firefox and WebKit send the enters with no move, and Chromium sends none (the round-2 critic's layout cell, read again below).

**What round 1's cure got wrong.** It decided at the compatibility `mouseenter`, against one page-wide record of the last `pointermove` the page saw.
- **C1, the order.** The engines order an enter and the move that caused it differently (`readings/critic-r1-probe-{chromium,firefox,webkit}.json`, `order.moveIn`):

  | engine | a real move into a box |
  | --- | --- |
  | Chromium 149 | `pointerover`, `pointerenter`, `mouseover`, `mouseenter`, `pointermove` |
  | Firefox 151 | `pointerover`, `pointerenter`, `pointermove`, `mouseover`, `mouseenter`, `mousemove` |
  | WebKit 26.5 | `pointerover`, `mouseover`, `pointerenter`, `mouseenter`, `pointermove` |

  In Firefox the `pointermove` runs before the `mouseenter`, so at round 1's decision the record already held the enter's own point, and one move onto a dock left it shut. In all three engines the box's own `pointerenter` comes before the move.
- **C2, the record.** Wherever the page stops seeing moves, the last move it saw goes stale: the pointer goes into an iframe, and a page that then scrolls a dock under it opened that dock on round 1's cure as on the base.

**What the page is told when it stops seeing the pointer** (`tools/r2-boundary-probe.mjs`, `readings/r2-boundary-{chromium,firefox,webkit}.json`; one page with a 300 px same-page iframe and a link, window-capture listeners, each cell in its own context):

| case | Chromium 149 | Firefox 151 | WebKit 26.5 |
| --- | --- | --- | --- |
| the pointer moves into the iframe | `pointerout` (relatedTarget the iframe), `pointerover` on the iframe, then nothing | the same | the same |
| the pointer leaves the viewport | `pointerout` with no relatedTarget, `pointerleave` on `html` | the same | the same |
| a native drag of the link | `dragstart`, `pointercancel`, `pointerout` with no relatedTarget, `dragend` | the same, then boundary events with no move | `dragstart`, `dragend`, and no `pointercancel` or `pointerout` |
| a right press | `contextmenu` | `contextmenu` | `contextmenu` |
| a second page of the context brought to the front | nothing (no `blur`, no `visibilitychange`) | nothing | nothing |

**Cure** (round 2's, in both cuts).
- **The record.** One page-wide record, two numbers: the screen point of the last mouse or pen `pointermove`, kept by window capture listeners that the first mounted dock adds and the last removes.
- **The forget set.** The record is forgotten (unknown) when the page stops seeing the pointer's moves: a `pointerover` whose target is an `iframe`, `object` or `embed`; a `pointerout` with no relatedTarget (the pointer left the page); `contextmenu`; a press on a `select` (its list is a native menu); the window's own `blur`; `visibilitychange` to hidden. A native drag needs no entry of its own: Chromium and Firefox send that `pointerout` as it starts, and WebKit, which does not, sends the dock no enter after the drop until the pointer moves.
- **The decision, at the root's own `pointerenter`** (C1). A mouse or pen enter on a collapsed hover dock compares its screen point with the record. A known record and another point: the pointer moved in, and the wait starts. The same point (the dock came under a still pointer) or an unknown record: the enter only arms the intent at its own point.
- **The arm.** While armed, the first `pointermove` inside the dock that goes somewhere (another screen point, or a non-zero `movementX`/`movementY`) starts the wait. WebKit's still move after a scroll starts nothing. With an unknown record, the move that brought the pointer in reports its movement in Chromium and Firefox and starts the wait at once; in Playwright's WebKit, which reports none, the dock opens on the next move.
- **The compatibility enter.** `onMouseEnter` keeps the base's signature, `() => void`, and still cancels a pending fold. An enter it sees with nothing armed or pending (a chassis or a test that dispatches only `mouseenter`) arms the intent with no point, so any move inside starts it.
- **What ends the arm.** Every path that clears the pending wait (a leave, a seat press, a long press, `collapse()`, `expand()`, a pin), and the dock opening by any path (one line in `syncDerived`).
- **A touch** has no hover: its `pointerenter` and its moves start nothing. Focus-in still opens the dock at once.
- **What does not change.** No prop, timing or default: the 60 ms wait and the 6 s fold stay, and the dwell linger stays the dock redesign's input. `GlassDock.vue` is unchanged, and so is every exported signature. Over M-10, `hoverIntent` is the wait's length, read when the wait starts.

Lines: `useDockState.ts` +163 −25, `constants.ts` +3 −2, `README.md` +3 (+6 −2 in the over-cut, with `useDockShellProps.ts` +4 −2). Tests: `GlassDock.intent-move.test.ts` (27 cells; 28 in the over-cut); the five dock suites that hovered a dock with a bare `mouseenter` send a `pointermove` after it (`posture`, `idle-window`, `figure-props`, `persistent-face`, `press-posture`); `tests-visual/dock-morph-family.spec.ts` dispatches a script-made `pointermove` after its script-made enter.

**Readings: unit, round 2** (`readings/r2-unit-red.txt`, on 980ecba68). `GlassDock.intent-move.test.ts` replays each engine's event order with screen points and movement: five cells in each of the three orders (a move in; a dock scrolled under a still pointer; a move in as the page's first pointer event; a touch; one dock into another), seven forget cells and one that reads the record again, and four more (a leave inside the wait, focus, a bare `mouseenter`, a dock opened by focus and folded under the resting pointer). The base failed 15 (the scroll-under and touch cells in all three orders, WebKit's first-event cell, the seven forget cells, the bare `mouseenter`), round 1's cure 14, and round 2's cure none. Round 3 reads the same list RED on the landing stack without the asks, with the `hoverIntent` cell, and GREEN with them (above).

**Readings: the browser, round 2** (`tools/r2-dock-witness.mjs`; `readings/r2-dock-{chromium,firefox,webkit,webkit-cure}.json`; the page is `tools/harness/m1.ts` built from each tree's own `src`, 1440×900; "open" is the root's `expanded` class; on 980ecba68):

| cell | engine | base | round 1 | round 2's cure |
| --- | --- | --- | --- | --- |
| scroll under a resting pointer (wheel and `scrollTo`, Reduce Motion off and on): open 1.2 s later, with no move | Chromium | 4 of 4 | 0 of 4 | 0 of 4 |
| | Firefox | 4 of 4 | 0 of 4 | 0 of 4 |
| | WebKit | 4 of 4 | 0 of 4 | 0 of 4 |
| then a 4 px move: shut 30 ms later, open 500 ms later, from the move's `pointermove` to `expanded` | Chromium | (open already) | 66 to 69 ms | 65 to 69 ms |
| | Firefox | (open already) | 76 to 82 ms | 76 to 83 ms |
| | WebKit | (open already) | 69 to 75 ms | 68 to 75 ms |
| the flick: one move from elsewhere onto the dock, then a rest | Chromium | yes | yes | yes, 68 ms from the enter |
| | Firefox | yes, 72 ms | **no** (C1) | yes, 74 ms |
| | WebKit | yes | yes | yes, 69 ms |
| `hover()` after a move to (5, 5) | all three | opens | Firefox **shut** (C1) | opens |
| `hover()` as the page's first pointer action, then a 3 px move | all three | opens | shut; opens after the move | shut; opens after the move |
| the iframe: the pointer moves into a 600 px iframe above the dock and rests; the page scrolls the dock under it | all three | open | **open** (C2) | shut; a 4 px move opens it, 66 to 78 ms |
| a native drag of a link, then the page scrolls the dock under the resting pointer | Chromium, WebKit | shut (no enter until the pointer moves) | the same | the same |
| | Firefox | open in one run of two | **open** in both | shut in both; a 4 px move opens it, 80 ms |

The round-2 critic reproduced the scroll, flick, first-action and frame rows in all three engines, at DSF 2 and 1.25 and with a cross-origin frame (`critique.md`, round 2).

**Readings: the browser, round 3** (`tools/r3-run.sh`: the round-2 critic's probe, `tools/critic-r2-probe.mjs`, with its `scroll`, `layout`, `flick`, `first`, `still` and `reink` cells, then `tools/r3-probe.mjs` for the `hoverIntent` cells; `r3-wbase` is the base, `r3-wland` the landing stack with both rows; 1440×900, one browser per run, one context per cell). Chromium 149.0.7827.55 headless shell at 12:16 (`readings/r3-probe-chromium.json`, `readings/r3-intent-chromium.json`), Playwright WebKit 26.5 at 12:45, after 28 minutes in the lock's queue (`readings/r3-probe-webkit.json`, `readings/r3-intent-webkit.json`).

| cell | engine | base | the landing stack |
| --- | --- | --- | --- |
| scroll under a resting pointer (wheel and `scrollTo`, Reduce Motion off and on; wheel in dark): open 1.2 s later with no move | Chromium | 5 of 5 | 0 of 5; a 4 px move opens it, 64 to 68 ms from the move |
| | WebKit | 5 of 5 (each with its still `pointermove`) | 0 of 5; a 4 px move opens it, 67 to 70 ms from the move |
| the page's own layout slides the dock 300 px under a resting pointer (a spacer shrinks), no scroll | Chromium | shut: no enter until the pointer moves; the move opens it, 65 ms | the same, 64 ms |
| | WebKit | **open**: an enter with no move | shut; a 4 px move opens it, 68 ms |
| the flick: one move from elsewhere onto the dock, then a rest | Chromium | open, 65 ms from the enter | open, 66 ms |
| | WebKit | open, 66 ms from the enter | open, 68 ms |
| a one-step `hover()` as the page's first pointer action, then a 3 px move | Chromium | open after the hover | shut after the hover; open after the move |
| | WebKit | open after the hover | shut after the hover; open after the move |
| `?intent=300`, the dock scrolled under a resting pointer (wheel), then a 4 px move | Chromium | open with no move (the base has no prop: the root carries `hoverintent="300"` and waits 60 ms) | shut with no move; shut 250 ms after the move; open 306 ms after it |
| | WebKit | open with no move (the same `hoverintent` attribute, 60 ms) | shut with no move; shut 250 ms after the move; open 307 ms after it |
| `?intent=300`, one move from elsewhere onto the dock, then a rest | Chromium | open 65 ms from the enter | shut 250 ms after the enter; open 306 ms after it |
| | WebKit | open 66 ms from the enter | shut 250 ms after the enter; open 307 ms after it |

In every scroll-under cell the dock ends under the pointer (`elementFromPoint`) and gets one `pointerenter` and one `mouseenter`, and in WebKit its still `pointermove`. No cell logged a page error.

**Not run, and limits.**
- Real Safari and a physical mouse or trackpad: no safaridriver or headed browser under the machine law. Whether real Safari reports movement on a real move is unread; the record carries Playwright's WebKit, which reports none.
- Firefox this round: round 2 and its critic read it on the head without the stack (C1's engine); the over-cut changes no event path, only the wait's length.
- The tab and window cases in a browser: headless sends no `blur` or `visibilitychange` when another page comes to the front, so they are read in unit cells only. The select's list is read in a unit cell only. An out-of-process frame: none in the headless shell.
- Native pickers (a date or colour input) and `alert()` also hold the pointer. They are not in the forget set and are unread. If the pointer moves while one is open and the page then scrolls a dock under it before the pointer moves again, the dock opens, as on the base.
- After a forget, Playwright's WebKit opens a dock on the second move onto it, as it does for a page's first pointer action (SITES tells test authors).
- An iPad pen hover: a pen's moves count as a mouse's, unread. The GPU lane: the row claims no frame rate.
- The sites' own e2e suites against the cure: read from source (SITES names the helpers), not run.

---

## M-14: HandMark holds still, and reads a host's `--hm-ink`

Unchanged since round 1 (`M-14.patch`, sha256 f66d7cc7). The round-1 and round-2 critics each reproduced every claim and cell below in Chromium 149 and WebKit 26.5 on their own trees (`readings/critic-r1-witness-*.json`, `readings/critic-r2-probe-*.json`), the second with atlas's own `light-dark()` form of `--hm-ink`, and found nothing blocking.

**Cause.** On the base, `HandMark.vue` moves after its draw in two ways the precepts bar, and inks only from `--primary`:
- **The scroll ink lag** (`onScroll`). While the mark is in view, a capture `scroll` listener reads the word's rect on every scroll event and sets `translate: 0 -lag` on the mark's frame, with `lag` up to 1.5 px in the scroll's direction; 90 ms after the last event the frame eases back over `--spring-world` (`.hm-mark--settling`). The mark trails its word.
- **The re-ink** (`reink`), bound to `pointerenter`, `pointerdown` and `focusin` on the host. The nib swells 4 % and the last 35 % of the stroke is drawn again with two Web Animations on the `press` spring.
- **The ink.** The stroke fills `props.color ?? "var(--primary)"`, and the band takes its hue from `var(--primary)`.

**Cure.** The ink lag goes whole (`onScroll`, `lag`, `settling`, the in-view listener, the frame's `translate`, the settle transition and the rules that undid it), and so does the re-ink (`reink`, `REINK`, `swell`, the three bindings, `reduced()`). The draw and its 200 ms fade (`hm-settle`) stay, as do `trigger`, `retrigger`, `play()` and `drawn`. The stroke fills `var(--hm-ink, var(--primary))` and the band takes its hue from the same value; a mark's `color` still wins. `--hm-ink` is new public API, documented in the component's header; it lives until 12.0.0 removes HandMark. `HandMark.vue` +13 −127; `g-hm-layer.test.ts` replaces its two ink-lag cells with three (no layout read and no `translate` on scroll; no animation and an unchanged path on a hover, press and focus; the fill and a given colour) and the band's cell reads the new origin.

**Readings.**
- Round 1 (`readings/witness-*.json`): the frame's largest offset from its word while the page scrolls is 1.5 px on the base and 0 px on the cure, in Chromium and WebKit, and 0 px on both under Reduce Motion. A hover, a press and a focus start 2, 0 and 2 animations and change the path on the base, and none on the cure. Under a host `--hm-ink`, light and dark, the stroke and the band take that ink; a mark with no host ink keeps the primary; a `color-mix()` host ink paints with no page error in WebKit.
- Round 3, over dock-frames' variant (which changes the draw's per-line delay in the same file), on the landing stack (`readings/r3-probe-{chromium,webkit}.json`, `readings/r3-summary-*.txt`): the frame's largest offset from its word while the page scrolls is 1.5 px on the base and 0 px on the stack, in Chromium (163 frames each) and WebKit (91 each), and 0 px on both under Reduce Motion. A hover, a press and a focus start 2, 0 and 2 animations and change the path on the base, and none on the stack, in both engines; under Reduce Motion, none on either. The HandMark suites pass on the stack, and the four HandMark cells fail without the row (above).

**Not run.** Real Safari. atlas's own pages (its live line pins glass 10.1.0 and its fork; the port to it is the orchestrator's once this lane closes). Dark for the still and re-ink cells: neither path reads a colour. Firefox: the bar is Chromium and WebKit.

---

## M-15: a Slider meets the 44 px floor on a coarse pointer (routed)

Not built. It stands on the slider lane's rows 149 (`pan-y` on a coarse pointer) and 152 (the coarse floor on the cross axis only), which the round-2 check holds, and §5 builds it over that lane's landing. At 12:05 on Dec 1 the slider lane has not run: there is no record folder for it (`design/slider/` is the November study), and LIVE queues `bl-1112-slider.js` after Dec 2. Building M-15 on the head now would ship the 44 px box without the axis rule beneath it, which is what K6 moved it away from. What it starts from, read on 27a8330cf: the coarse floor is `max(--slider-track-height, --slider-touch-target)` on the root's block and inline sizes together (`slider/styles.css`), and `--slider-touch-target` is 1.5rem, 24 px (`styles/tokens/sizing.css`). LANDING says what this means for rc.2 and the later releases.
