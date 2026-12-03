# atlas's three asks, glass-wide: critique

## Round 1

Critic: claude-opus-5-5, 2026-11-29 from 19:47. I did not write the lane.

Read: `driver/RELEASE-TRAIN.md` §1.2, §2.1 to §2.3, §5 (B15 and its neighbours) and §7 and §8 whole; `RELEASE-TRAIN-CHECK.md` round 2 whole (the only item naming B15's rows is "M-15 stands on rows 149 and 152", under *Hold*); the scope's O-441 section and "atlas's three asks ... ruled glass-wide"; this folder's ROOT, SITES, LANDING, both patches, `tools/` and `readings/events-chromium.json`; useDockState.ts, GlassDock.vue's root and HandMark.vue on the base; dock-frames' latest verdict; atlas's G-03 commit `bd82a5425` (`useDockState.ts` hunks); each consumer named below.

Base: release/11.1.2 at 980ecba68, read with `git log` at 19:47 (release/11.2.0 is not cut). Three trees under `trees/`, each a `git archive` without `docs/`, its own git root, node_modules linked: `critic-r1` (the base), `critic-r1-cure` (both rows), `critic-r1-stack` (the base with the phone cure, dock-frames' `cure-11.1.2.patch`, then the rows). My tools are `tools/critic-r1-probe.mjs`, `tools/critic-r1-run.sh` and `tools/critic-r1-intent-edges.test.ts`; my readings are `readings/critic-r1-*`. The guard held DISK-LOW from 19:35 to 19:55:38. Until it cleared I ran only light runs, and none was refused.

### Verdict: holds after fixes

M-14 holds on its own: every claim and cell I read reproduces in both engines, and nothing below blocks it. LANDING can mark it ready to land.

M-13 has two blocking items. Both come from one design choice: the dock decides at its compatibility `mouseenter`, against a page-wide record of the last `pointermove` the page saw.

- **C1.** In Gecko the record already holds the move that brought the pointer in, so one move onto a dock that then rests opens nothing. The base opens it.
- **C2.** The record goes stale wherever the page stops seeing the pointer. Over an iframe, the ask's own cell (a page scrolled under a resting pointer) opens the dock in all three engines.

M-15 is routed to round 2, as §5 and K6 place it.

### Blocking

**C1. In Firefox a single move onto a dock no longer opens it.**
- ROOT states the premise: "In both engines the enter comes before the move that caused it." That holds for the two engines it names. Gecko orders the events differently. Firefox 151.0, headless, on a blank page (`readings/critic-r1-probe-firefox.json`, `order.moveIn`): `pointerover`, `pointerenter`, then `pointermove` (the window's capture listener first), then `mouseover`, `mouseenter`, `mousemove`.
- So when GlassDock's `@mouseenter` runs, `pointerAt` already holds the enter's own screen point. The cure reads that as a dock that came under a still pointer and only arms the intent. The move that brought the pointer in (movement 680, 390) has already been dispatched.
- The flick cell: one move from elsewhere on the page onto the dock's centre, then a rest. Base: open after 400 ms. Cure: shut; it opens only after a second move, here 2 px. The scroll cell holds on the cure in Firefox: shut after the scroll, open after a 4 px move.
- In Chromium 149.0.7827.55 and WebKit 26.5 the flick opens on both trees (`readings/critic-r1-probe-chromium.json`, `-webkit.json`).
- A unit cell in Gecko's order fails on the cure and passes on the base (`tools/critic-r1-intent-edges.test.ts`, its first cell).
- What a reader meets: the pointer reaches the dock with its last sample its first inside, and the dock stays shut until it moves again. A Playwright `hover()` on a dock in Firefox (one move) no longer opens it. Firefox is outside the bar's two engines; I read it because the row is every site's and ROOT's premise is the cure's mechanism. atlas's line (`bd82a5425`) arms at the enter too and has the same exposure.
- What a fix needs: the dock's own `pointerenter` comes before the pointer's move in all three engines, as read here. Chromium sends `pointerenter`, `mouseenter`, `pointermove`; Gecko sends `pointerenter`, `pointermove`, `mouseenter`; WebKit sends `pointerover`, `mouseover`, `pointerenter`, `mouseenter`, `pointermove`. A decision taken there sees the record as it stood before this input, in every engine. useDockState already installs its root listeners, so GlassDock need not change. Witness: the flick cell RED on this cure and GREEN on the fix in Firefox, with Chromium and WebKit unchanged, plus the Gecko-order unit cell.

**C2. Over an iframe, a page scrolled under a resting pointer still opens the dock.**
- The iframe cell (`tools/critic-r1-probe.mjs`, `iframeCell`): a 600 px iframe sits above the witness page's dock. The pointer moves on the page, then into the iframe, and rests. The page scrolls the dock under it by `scrollTo`. The dock is under the pointer (`elementFromPoint`) and receives one `pointerenter` and one `mouseenter`; WebKit adds its still `pointermove`.
- Base: open 1.2 s later, as the ask describes. Cure: also open, with no move, in Chromium 149, WebKit 26.5 and Firefox 151.
- The page saw no move while the pointer was over the iframe, so `pointerAt` still holds the last point before it went in. The enter's point differs from it, and the cure starts the wait.
- ROOT's "where the pointer last stood" is therefore "the last move this page saw". These differ whenever moves go elsewhere: an iframe, which is read here. Unread, by the same mechanism: a pointer moved while the page was a background tab or window, during a native drag, or while a native menu held it. Playwright has no shared cursor across pages, so the tab case cannot be filmed headless.
- The scope's witness, "a page scrolled under a resting pointer opens no dock, in both engines", fails in this layout in both engines.
- What a fix needs, one of:
  - The record is forgotten whenever the page stops seeing the pointer (an iframe takes it, the window loses it, the page is hidden), so an unknown point arms the intent, as before any move. Each case gets a witness, and the iframe cell goes RED on this cure and GREEN on the fix in both engines and Firefox.
  - ROOT, SITES and LANDING narrow the claim to pages that see every move, name the cases as known limits, and the orchestrator rules on shipping it.
- The one design without a record, atlas's line, closes C2. It brings back Playwright WebKit's one-step `hover()`, whose move reports no movement. Real Safari's movement on a real move is unread (no Safari under the machine law), so choosing between the two needs that reading or a ruling.

### What I read and what holds

**Patches and stacking.**
- `M-13.patch` hashes to 4c922473 and `M-14.patch` to f66d7cc7, as LANDING gives.
- Each applies alone on 980ecba68, both apply together, and they share no file.
- In §2.3's and L3's landing order on `critic-r1-stack`:
  - the phone `cure.patch` applies;
  - repin-leave's `cure-release-11.1.2.patch` does not apply over it (DialogContent.vue, Popover.vue, PopoverContent.vue, SheetContent.vue);
  - dock-frames' `cure-11.1.2.patch` applies;
  - specular's `cure-release-11.1.2.patch` does not (`button/styles.css`, `slider/styles.css`);
  - atlas-minor's `cure.patch` does not (DialogContent.vue, `exitClock.ts`, `useSpringMount.ts`);
  - then M-13 and M-14 apply.
- The three misses are those lanes' rebases over phone and dock-frames, which L3 already counts. None touches a file these rows change.
- Every one of those five patches applies over the two rows and on the base, and dock-frames applies over the rows, as LANDING says.
- On the stack, the dock and HandMark suites pass: 34 files, 337 passed, 1 expected fail, 1 skipped.

**Unit cells.**
- RED on the base, with the cure's test files copied in: 6 of the 9 intent cells and 4 HandMark cells (the band, the scroll, the hover, press and focus, and the ink), as ROOT says.
- The dock and HandMark suites: base 31 files, 311 passed; cure 32 files, 321 passed (1 expected fail and 1 skipped on each).
- The full suite on the cure (`readings/critic-r1-vitest-cure.log`): 2,486 passed, 40 failed, 5 expected fail, 14 skipped. Thirty-nine of the 40 match, by name, the lane's base log (`readings/vitest-base-full.log`); the 40th is my C1 cell, left in the tree. This is the read on the final cut that the guard refused the lane at 19:46.
- `vue-tsc --noEmit` passes on the cure's source.

**The lane's browser witness, rerun on my trees** (`readings/critic-r1-witness-chromium.json`, `-webkit.json`). Both engines reproduce ROOT's tables:
- M-13: open after the scroll on the base in 4 of 4, shut on the cure in 4 of 4, wheel and script, with Reduce Motion off and on. After the 4 px move: shut 30 ms later and open after 500 ms, at 66 to 70 ms from the move in Chromium and 69 to 78 ms in WebKit. A one-step `hover()` from (5, 5) opens. A `hover()` as the page's first action stays shut until a 3 px move.
- M-14: the frame's largest offset from its word is 1.5 px on the base (167 frames in Chromium, 97 in WebKit) and 0 px on the cure (174 and 98), with no settle class. Under Reduce Motion it is 0 px on both trees.
- M-14: a hover, a press and a focus start 2, 0 and 2 animations and change the path on the base, and none on the cure. Under Reduce Motion: none on either.
- M-14: under a host `--hm-ink: rgb(200, 30, 120)`, the stroke's computed fill is that colour in light and dark, and the band is oklch(0.86 0.16 355.4) and oklch(0.44 0.16 355.4). Painted band hue: 346.2 and 355.5 in both engines. Painted stroke hue: 352.6 and 356.5 in Chromium, 0.3 and 359.3 in WebKit. A mark with no host ink keeps the primary.
- M-14: a `color-mix()` host ink gives a band of hue 322.75 to 322.76, and no page error in WebKit.

**Semver.**
- `--hm-ink` is new public API in a minor, and LANDING's CHANGELOG names it.
- M-13 adds no prop and changes no timing or default.
- The exported `UseDockStateReturn` widens `onMouseEnter` to `(e?: MouseEvent) => void`, which is additive.

**The owner's laws.**
- Nothing changes in one frame. M-14 removes two motions and leaves the draw and its 200 ms fade (`hm-settle`) untouched. M-13 changes when an open starts, not how it moves.
- `var(--hm-ink, var(--primary))` is the documented default, not a fallback that hides a failure.
- M-14 is +13 −127, and the helpers it keeps (`still()`, `MOTION`, `composited`) are all still read.
- No src comment carries an id. ROOT, SITES and LANDING have 0 hits on the register pattern.

**Consumers, read-only, without a fetch.**
- atlas, live line 0adfdff (11-29 05:11): `.site-shell` sets `--hm-ink: var(--hero-ink)` (`src/design/tokens/color.css:636`). No atlas test reads the re-ink or the lag. PlateDock's header counts the intent from a move. PlateReadingDock opens on a press.
- value.js, origin/master b447e4304: HandMark appears only in three comments, with no mount, so SITES is right. The scope's "value.js mounts HandMark in three files" is out of date. The shell dock mounts `'open'` on a desk and never collapses on a phone.
- keyframes.js, 67654b86: ChromeDock is `closed`; TransportDock is `closed` on a desk; RibbonBar and KeyframeTimeline never collapse.
- fourier, 8fa4188: AppDock is `closed`; StageDock's folded dock opens on a press; the others never collapse.
- daraksha, b32d598: SiteDock and ControlsSeat as SITES says.
- Home Assistant: origin/master a820751bb (07-05) carries no glass; its local master 68f8fdbce, which SITES read, has one GlassTabs dock with `collapse: false` and no HandMark.
- gaggle: origin/master 648b2b0 (05-03) has no GlassDock; SITES read the site branch and says so.

### Should fix (not blocking)

- **LANDING's last CHANGELOG line** names `useDockState`'s `onMouseEnter` and "a chassis that calls it". `useDockState` is not exported (`dock/index.ts` re-exports only its types), so no site can call it. Name the widened `UseDockStateReturn` type, or drop the line.
- **SITES, daraksha:** the phrase tray does collapse while it can paste (`:collapse="canPaste ? 'closed' : false"`), but it opens on a press, so the conclusion holds. Say "opens on a press" rather than "never collapse".
- **SITES, atlas:** "The `hover-intent` you pass to `PlateDock` ... its wait counts from the first move too" promises another lane's row (the M1 ports' prop), which is not built. Keep the line tied to that row landing as LANDING describes, or the 11.2.0 close reads it.
- **An arm survives a focus-opened fold.** If a dock comes under a still pointer (armed), focus opens it and then leaves, the dock folds after 6 s with the pointer still inside. A move inside then reopens it on the cure, and nothing does on the base (`tools/critic-r1-intent-edges.test.ts`, its last cell). The reader moved inside, so this is not a fault. ROOT's "as on the head" sentence lists only the paths that clear the wait, and focus is not one of them, so the sentence stays accurate.
- **`tests-visual/dock-morph-family.spec.ts`** gains a move after its synthetic enter, but no run of it is recorded. Round 2 reads it in both engines.
- `notePointer` allocates an object on every page-wide move. Two numbers would do. This is a nit.

### Not run

- Real Safari and an iPad pen: no safaridriver or headed browser under the law.
- The background-tab, drag and native-menu cases of C2: no shared cursor in Playwright.
- Dark for the dock cells and for HandMark's still and re-ink cells: neither path reads a colour.
- The GPU lane: neither row claims a frame rate.
- M-15: routed.

### Trees

The three trees (`trees/critic-r1`, `trees/critic-r1-cure`, `trees/critic-r1-stack`, about 82 MB in all) are not deleted. The permission check refused the removal at 20:22, so they wait for the owner, and no line went to `DELETED.tsv`. All readings from them are banked in `readings/critic-r1-*`.

## Round 2

Critic: claude-opus-5-5, 2026-12-01 from 11:15. I did not write the lane. This seat started on Nov 29 at about 22:10 and stopped at the owner's pause (22:40); its partial files in this folder (`tools/critic-r2-*`, `readings/critic-r2-*`, `trees/critic-r2-base`, `trees/critic-r2-cure`) are continued here, and every reading below was taken or checked again today.

Read: `driver/RELEASE-TRAIN.md` §2.1 to §2.3, §5 (B13 to B15, B25), §6.2, §7 and §8 whole, with the amendment of 2026-12-01 11:20; `RELEASE-TRAIN-CHECK.md` round 2 whole (the only item naming B15's rows is "M-15 stands on rows 149 and 152"); the scope's O-441 section and "atlas's three asks ... ruled glass-wide"; `resume/PAUSE-2026-11-29.md` and `LIVE-2026-11-29.md` to 11:35; this folder's ROOT, SITES, LANDING, both patches, round 1's critique and the lane's round-2 readings; useDockState.ts and GlassDock.vue's root on the cure; m1-ports' LANDING and its `M-10*.patch` cuts; dock-frames' ROOT round 7 (*The release head moved*); atlas's G-03 (`bd82a5425`, `useDockState.ts`) and atlas's live line at 13f7c6e (`src/design/tokens/color.css:630-643`); the consumers' e2e suites named below.

**Base.** release/11.2.0 was cut at 11:15:59 from release/11.1.2 at 697e7b750, the head of both when the round started (`git log` and the branch's reflog). The two trees from Nov 29 were made from that commit; today I checked them file by file: `trees/critic-r2-base` is 697e7b750 without `docs/` (plus the `node_modules` link), and `trees/critic-r2-cure` is that tree with `M-13.patch` (59961ae9) and `M-14.patch` (f66d7cc7), byte for byte. Each witness build (`witness-dist/`) is its own tree's (the cure's bundle holds the forget set and `--hm-ink`; the base's holds neither and keeps `hm-mark--settling`). Since 11:18 release/11.2.0 carries three data-table commits (27a8330cf); both rows apply on it alone and together.

My tools: `tools/critic-r2-stack.sh` (extended today with dock-frames' release variant), `tools/critic-r2-stacktrees.sh`, `tools/critic-r2-probe.mjs` (a `first` cell added today), `tools/critic-r2-run.sh`, `tools/critic-r2-summarize.py`. Readings: `readings/critic-r2-*`. The zone read 2.1M; the guard held no DISK-LOW; nothing was refused. Other lanes held the WebKit lock from 11:22; I took my queued WebKit run out at 11:38 to run the full unit suite and Firefox first (one heavy run at a time), queued it again at 11:41, and it ran at 12:01.

### Verdict: holds after fixes

M-14 holds on its own, as round 1 found, and on today's base: the still and re-ink cells bite on the base and hold on the cure in Chromium and WebKit (under Reduce Motion both trees hold still, as round 1 read), and atlas's own `--hm-ink` form (a `light-dark()` of two relative colours through a `var()` chain), which no earlier cell used, inks the stroke and the band in light and dark in both engines. LANDING's "ready to land" stands.

M-13 cures C1 and C2. Its mechanism held in every cell I built to break it: fractional screen points at DSF 2 and 1.25, the page's own layout sliding the dock under a resting pointer, a cross-origin frame, Reduce Motion, dark. One item blocks it, and it is about landing, not behaviour: in the order §6.2 gives (the M1 ports, then the asks), M-13 does not apply over M-10, and on a tree carrying dock-frames neither lane holds a cut in either order. LANDING says both that the rows land after the M1 ports and that M-10 rebases onto M-13.

M-15 is routed with its reason, as K6 places it; the 12-01 amendment makes that a question for the orchestrator (should fix, below).

### Blocking

**R2-1. M-13 has no cut for the order the train lands it in, and LANDING gives two orders.**
- §6.2 step 2 lands, on release/11.2.0, "the atlas minor; the M1 ports (B14); the asks (B15)". LANDING's *Landing order* says the same ("they land after the atlas minor and the M1 ports"). Its M-10 paragraph then says "M-10 rebases onto it in one line", and m1-ports' LANDING (steps 3 and 4) plans the same: M-13 first, M-10 cut over it.
- `readings/critic-r2-stack.txt` (`git apply --cached` on 697e7b750):
  - M-10 (27f92f2a), then M-13: **misses** at `useDockState.ts:502` (the timer M-13 moves into `startHoverIntent`).
  - dock-frames' variant for the head (`cure-release-11.1.2.patch`, e1d25aca), M-9 and M-10 over dock-frames, then M-13: **misses** at `useDockState.ts:502`.
  - M-13, then m1-ports' `M-10.over-M-13.patch` (fb37c3d7): applies, and the dock and HandMark suites pass on it (33 files, 344 passed, 1 expected fail, 1 skipped; `readings/critic-r2-unit-stack.txt`).
  - dock-frames' variant, M-13, then `M-10.over-M-13.patch`: **misses** at `GlassDock.vue:29`. That over-cut was cut without dock-frames' `GlassDock.vue`.
- The 12-01 amendment lets dock-frames ride 11.1.2 or 11.2.0, and LIVE (11:35) puts it in rc.1 (Dec 2) with B14 and B15 in rc.2 (Dec 3). So the asks land on a tree that carries dock-frames, and there no order of M-13 and M-10 applies as cut today.
- What a fix needs: LANDING names one order. If M-13 goes before M-10, that is an order change against §6.2 for the orchestrator's line, and m1-ports' recut over dock-frames' variant and M-13 (its step 4) is the landing cut. If §6.2 stands, M-13 carries a cut over M-10 (and over dock-frames' variant with M-9 and M-10's over-cuts), with the dock suites green on it. Either way the README sentence LANDING asks of M-10 (the wait counts from the move) goes with whichever lands second.

### What I read and what holds

**Stacking** (`readings/critic-r2-stack.txt`, today at 11:23):
- Each row applies alone on 697e7b750, both together in either order, and both on release/11.2.0's head 27a8330cf.
- Over and under each neighbour, in both orders: the phone cure (6bc97806), repin-leave's release variant (2da5a406), dock-frames' variant (e1d25aca) and the atlas minor (d8b0a0e3). M-8, M-9, M-12 and M-25 of the M1 ports apply under both rows; M-11 (81e0ae53) misses on the bare head (`DialogContent.vue:20`); it follows the atlas minor, as its own LANDING says.
- dock-frames' `cure-11.1.2.patch` (ed2e5cf3), the one LANDING names, no longer applies on the head by itself (`button/styles.css:102`, `slider/styles.css:309`, specular's); dock-frames' ROOT round 7 says a landing after 20:59 takes the variant. On base, the variant and both rows, the dock and HandMark suites pass: 34 files, 355 passed, 1 expected fail, 1 skipped (`readings/critic-r2-unit-stack.txt`).
- In §2.3's full order, repin-leave and the atlas minor miss over the phone cure (`DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue`; with the variant first, also `exitClock.ts` and `useSpringMount.ts`), which are their own rebases (L3); both rows still apply after them.
- The dock-and-rail lane (new at 11:35, for rc.1, so landing before the asks) has no patch yet (`design/dock-rail/rows/` is empty at 12:05). Its brief names `useDockSpring.ts`, `run.css`, the progress rim, the spring tokens and the list anchoring, not the hover path; M-13 is read over its patch when it exists.

**Unit** (`readings/critic-r2-unit-red-base.log`, `-unit-cure.log`, `-vitest-cure-full.log`):
- The cure's test files on the base: 19 fail, the 15 intent cells ROOT lists (scroll-under and touch in all three orders, WebKit's first event, the seven forget cells, the bare `mouseenter`) and the 4 HandMark cells (the band, the scroll, the hover, press and focus, the ink).
- The dock and HandMark suites on the cure: 33 files, 341 passed, 1 expected fail, 1 skipped.
- The full suite on the cure, both rows (`guarded`, `--maxWorkers=2`): 2,501 passed, 39 failed, 5 expected fail, 14 skipped; the sorted `FAIL` lines equal those of the lane's base log at 980ecba68 (`readings/vitest-base-full.log`), the archive's 39 (no `dist/`, no `docs/`). I did not rerun the base at 697e7b750.

**The browser** (`tools/critic-r2-probe.mjs` over the base and cure witness builds, 1440×900, one browser per run and one context per cell). Chromium 149.0.7827.55 headless shell (`readings/critic-r2-probe-chromium.json`) and Firefox 151.0 for the M-13 cells (`-firefox.json`). Playwright WebKit 26.5 for every cell (`-webkit.json`), run at 12:01 after about 20 minutes in the lock's queue.

| M-13 cell | engine | base | cure |
| --- | --- | --- | --- |
| scroll under a resting pointer (wheel and `scrollTo`, Reduce Motion off and on; wheel in dark): open 1.2 s later with no move | Chromium | 5 of 5 | 0 of 5; a 4 px move opens it, 65 to 68 ms from the move |
| | Firefox | 5 of 5 | 0 of 5; 71 to 78 ms |
| | WebKit | 5 of 5 (with its still `pointermove`) | 0 of 5; 67 to 72 ms |
| the same at DSF 2 and 1.25, the pointer resting on (720.37, 300.63) | Chromium | 4 of 4 | 0 of 4; 65 to 68 ms. The enter's screen point is the last move's to the bit (720.3699951171875, 300.6289978027344) |
| | Firefox | 4 of 4 | 0 of 4; 71 to 76 ms (integer points) |
| | WebKit | 4 of 4 | 0 of 4; 66 to 67 ms (integer points) |
| the page's own layout slides the dock 300 px under a resting pointer (a spacer shrinks), no scroll | Chromium | shut: no enter is sent until the pointer moves | shut, the same |
| | Firefox | **open**: an enter with no move | shut; a 4 px move opens it, 69 ms |
| | WebKit | **open**: an enter with no move | shut; 67 ms after a move |
| a cross-origin frame (127.0.0.1 over localhost) above the dock: the pointer moves on the page, into the frame and rests; the page scrolls the dock under it | Chromium | open | shut; 67 ms after a move |
| | Firefox | open | shut; 64 ms |
| | WebKit | open | shut; 66 ms |
| the flick: one move from elsewhere onto the dock, then a rest | Chromium | open, 66 ms from the enter | open, 67 ms |
| | Firefox | open, 73 ms | open, 72 ms |
| | WebKit | open, 67 ms | open, 66 ms |
| a one-step `hover()` as the page's first pointer action, then a 3 px move | Chromium | open after the hover | shut after the hover; open after the move |
| | Firefox | open | shut; open after the move |
| | WebKit | open after the hover | shut after the hover; open after the move |

These reproduce ROOT's scroll, flick, first-action and iframe rows in Chromium and WebKit. In every scroll-under, DSF and frame cell the dock ends under the pointer (`elementFromPoint`) and gets one `pointerenter` and one `mouseenter`. No cell logged a page error. In the frame cell the top page saw `pointerout` (relatedTarget the iframe) and `pointerover` on the iframe in all three engines; Chromium's headless shell made no out-of-process frame (CDP lists 0 iframe targets), so an out-of-process frame is unread.

| M-14 cell | engine | base | cure |
| --- | --- | --- | --- |
| the frame's largest offset from its word while the page scrolls (16 wheel steps) | Chromium | 1.5 px (163 frames) | 0 px (166) |
| | WebKit | 1.5 px (86 frames) | 0 px (82) |
| the same under Reduce Motion | Chromium | 0 px | 0 px |
| | WebKit | 0 px | 0 px |
| a hover, a press and a focus: animations started, path changed | Chromium | 2, 0 and 2; the path changes on each | none, none, none |
| | WebKit | 2, 0 and 2; the path changes on each | none, none, none |
| the same under Reduce Motion | Chromium | none | none |
| | WebKit | none | none |
| atlas's ink: `--hero-ink: light-dark(oklch(from rgb(200 30 120) min(l, 0.60) min(c, 0.17) h), oklch(from … max(l, 0.66) min(c, 0.15) h))`, `--hm-ink: var(--hero-ink)` on the paragraph | Chromium | ignored: stroke rgb(28, 25, 23), band hue 56.0 (light) and 318.1 (dark), the page's | stroke and band computed equal to the same expressions on a probe span: light oklch(0.554 0.17 355.4) and band oklch(0.86 0.16 355.4); dark oklch(0.66 0.15 355.4) and oklch(0.44 0.16 355.4). Painted band hue 346.2 and 355.5, stroke 356.9 and 0.1 |
| | WebKit | ignored, as in Chromium | computed equal to the expected values in both schemes (light oklch(0.554 0.17 355.39), band oklch(0.86 0.16 355.39); dark oklch(0.66 0.15 355.39), band oklch(0.44 0.16 355.39)). Painted band hue 346.2 and 355.5, stroke 7.6 and 5.6 |

**Semver.** M-13 adds no name and keeps every signature (`onMouseEnter` is `() => void` again). `--hm-ink` is new, in a minor, and LANDING's CHANGELOG names it.

**The owner's laws.** Nothing changes in one frame: M-13 changes when an open starts, not how it moves; M-14 removes two motions and keeps the draw and its 200 ms fade. `var(--hm-ink, var(--primary))` is the documented default, not a guard over a failure. Each row is cured where its cause is. No src line the patches add carries an id; ROOT, SITES and LANDING have 0 hits on the register pattern.

**Consumers**, read-only at origin/master, with atlas at its live line:
- atlas 13f7c6e: its shell sets `--hm-ink: var(--hero-ink)` in the `light-dark()` form read above. Its own G-03 arms at the compatibility enter and starts on a move at another point or with movement (`bd82a5425`), the same still test as M-13. M-13 opens a dock in every case that line does, and also after one move that reports no movement when the page saw a move before, so atlas's browser specs that `userEvent.hover()` the dock's brand read the same on it.
- daraksha b32d598 and fourier 8fa4188 open a collapsed dock in their e2e suites with a one-step `hover()` right after `goto()` (should fix 2).
- keyframes.js 67654b86 and value.js b447e4304 hover docks only in scripts under `docs/`, not in a suite.
- Home Assistant and gaggle as round 1 read them.

### Should fix (not blocking)

1. **LANDING's neighbours.** Name dock-frames' variant (`cure-release-11.1.2.patch`, e1d25aca) as the patch the rows stack with on the head, not ed2e5cf3, which no longer applies there; repin-leave's release variant is 2da5a406, not 7610afd1. Say release/11.2.0 was cut Dec 1 at 11:15 at 697e7b750, not at the Nov 30 freeze.
2. **SITES, the sites' own e2e.** The test paragraph states the rule, but the two sites whose suites it breaks are not told so. On the cure a one-step `hover()` as the page's first pointer action leaves the dock shut in Chromium (the `first` cell), and these open a dock that way and then expect it open:
   - daraksha: `e2e/dock.spec.ts`, `open()` (:36-42), called right after `goto()` in the fold test (:80-83), on the `desktop-1440` project; the site dock is hovered the same way in `cards`, `focus`, `folio`, `portraits`, `reader-turns` and `smoke`, each unread for a move before it.
   - fourier: `web/e2e/dock-tooltips.spec.ts:21-29` and `dock-page-change.spec.ts:51-57` (`openDock()`); `canon-restraint`, `visualization-ux`, `paper-performance` and `f-w14v-u4` hover docks too, unread for a move before.
   Their paragraphs (fourier and daraksha reach the release through value.js) should name these helpers and the one-line change (`page.mouse.move(5, 5)` before the hover).
3. **SITES, atlas.** "Your live line pins 10.1.0 and its own fork, so none of this reaches you until you move to 11.2.0" no longer holds: §8's amendment of 21:45 and LIVE (21:55; the pause file's "still owed") send HandMark's row to atlas's line as a port on `u/sp-integ-glass-o29` when this lane closes. Say the still mark reaches the line as a port, and the dock's wait with 11.2.0 (rc.2 by LIVE at 11:35).
4. **M-15 and the new dates.** The 12-01 amendment and LIVE (11:35) put B15 in rc.2 (Dec 3), and the slider lane (B25) is queued behind the dock-and-rail and phone-register lanes with no folder yet. LANDING should say what B15's close means for M-15: rc.2 without the 44 px box, M-15 riding a later rc or 11.2.1, and §2.1's line that 11.4.0's BM-5 needs "11.2.0's coarse box (M-15)". The choice is the orchestrator's.
5. **A nit.** `UseDockStateReturn.onMouseEnter`'s doc says it "cancels a pending fold"; it also arms the intent when the root saw no `pointerenter`.

### Notes

- The page-wide record and its forget set are about 85 of M-13's 163 added lines. What it buys over arming at the root's own enter is a dock that opens on one move that reports no movement (Playwright's WebKit; real Safari is unread). What it costs is an open list of places the page stops seeing the pointer: native pickers, `alert()` and an out-of-process frame are not in it or unread, and in each a dock scrolled under the pointer opens as on the base. The readings hold either way; the dock redesign, which takes the move-armed intent as an input, can weigh it.
- The layout cell is a RED-to-GREEN witness the lane does not have: WebKit and Firefox send a dock that the page's layout slides under a resting pointer its enters with no move, the base opens it, and the cure holds it shut until a move. Chromium sends no enter there at all. It is the same cause as the scroll (a dock that comes to the pointer), and it is worth a cell in ROOT.

### Not run

- Real Safari, a trackpad, an iPad pen: no safaridriver or headed browser under the law.
- An out-of-process frame (none in the headless shell), the tab and window cases (headless sends no `blur` or `visibilitychange`), native pickers and `alert()`.
- The consumers' suites themselves: read from source, not run against the cure.
- M-14 in Firefox (round 1 and the lane read it in Chromium and WebKit, which is the bar).
- The GPU lane: neither row claims a frame rate.
- M-15: routed.

### Trees

`trees/critic-r2-base` and `trees/critic-r2-cure` (about 56 MB) and the two stack trees I made today, `trees/critic-r2-stack` and `trees/critic-r2-m10` (about 54 MB), are not deleted: the permission check refused their removal at about 11:30, so they wait for the owner with round 1's and the lane's, and no line went to `DELETED.tsv`. Every reading from them is in `readings/critic-r2-*`.

## Round 3

Critic: claude-opus-5-5, 2026-12-01 from 12:49. I did not write the lane.

Read: `driver/RELEASE-TRAIN.md` §1.2, §2.1 to §2.3, §5 (B13 to B15, B18), §6.2 and §8 whole, to the amendment of 2026-12-01 11:20; `RELEASE-TRAIN-CHECK.md` round 2 whole (the only item naming B15's rows is "M-15 stands on rows 149 and 152"); the scope's "atlas's three asks ... ruled glass-wide"; `resume/LIVE-2026-11-29.md` to 12:30; this folder's ROOT, SITES, LANDING, rounds 1 and 2 of this critique, `M-13.over-M-10.patch`, `M-13.patch` and `M-14.patch` whole, and the lane's round-3 readings (`r3-probe-*`, `r3-intent-*`); `useDockState.ts` whole on the landing stack; m1-ports' LANDING, its round-1 critique's verdict and `M-10.over-dock-frames.patch`; B3's `64a-dock-holds-under-resting-pointer.patch` (34e45fb0, 12:33) and its ROOT line; dock-frames' change to `HandMark.vue` (697e7b750..0f76cef5b); the consumers below at origin/master, atlas at its live line.

**Base.** release/11.2.0 at 101d6f95a, its head when the round started (`git log` at 12:49): dock-frames merged forward (816751aab over 0f76cef5b) and atlas-minor's M-2. One tree, `trees/critic-r3`: `git archive` of 101d6f95a without `docs/`, its file list checked equal to the branch's (bsdtar's `--exclude docs` also dropped `tests/docs/`; restored from the archive), `node_modules` linked. Branches: `base`; `m10` (M-10 over dock-frames, 3c4c7bb1); `m10-asks` (then the over-cut and M-14); `pre` (dock-and-rail f654aed3, M-9's over-cut 306cee2f, M-10's 3c4c7bb1); `land` (`pre`, then the over-cut 3b500563 and M-14 f66d7cc7); `land64` (`land`, then B3's row 64); `nom10` (`M-13.patch` 02bdc913 and M-14 on the head). Two witness trees, `trees/critic-r3-wpre` and `trees/critic-r3-wland`, archives of `pre` and `land` with my page built in each (`tools/critic-r3-build.sh`; the pre bundle has no forget set and keeps `hm-mark--settling`, the land bundle has both rows).

**The guard.** My WebKit run (`tools/critic-r3-run.sh webkit`, under `--exclusive webkit`) waited for the lock from 12:55 behind another seat's run and never started. At 13:04 I took it out of the wait to run Chromium first. The guard refused the Chromium run at 13:04:15 and a heavy unit run at 13:04:48: DISK-LOW, set at 13:01:53 with 39 GB free, which clears above 60 GB (`readings/critic-r3-chromium.log`, `readings/critic-r3-units.txt`). I stopped both and did not retry. From then on I ran only light runs, one test file per `guarded --light` call. No browser reading of mine is in this round. Free disk read 39 to 40 GB until 13:15.

### Verdict: clean

Nothing blocks.

M-14 holds on its own on today's head, as rounds 1 and 2 found. Its four HandMark cells fail on the landing stack without it and pass with it. dock-frames' change to `HandMark.vue` touches only the draw's per-line delay (`--duration-fast` in place of `--spring-present-duration`), none of the lag, re-ink or ink paths. The lane's browser readings on the landing stack (`r3-probe-{chromium,webkit}.json`) say what ROOT's table says, cell for cell. LANDING's "ready to land" stands.

`M-13.over-M-10.patch` cures R2-1. It applies in §6.2's order (the M1 ports, then the asks) over every chain LANDING names, on today's head, and misses without M-10. Its event path is `M-13.patch`'s, byte for byte except the line offsets and the timer's length, which is M-10's own expression (the `useDockState.ts` hunks of the two cuts differ in nothing else). Round 2 read that path in three engines. The one behaviour the over-cut adds, a `hoverIntent` that counts from the move, is red on M-10 without M-13 and green with it, in the lane's unit cell and in two cells of mine (a 0 ms intent, and an intent changed while armed). The lane's browser cells for it (`r3-intent-{chromium,webkit}.json`) read 306 and 307 ms from the move, shut at 250 ms, in both engines. LANDING can mark the over-cut ready to land after M-10, which its own critic holds as built (m1-ports' critique, round 1).

M-15 stays routed with its reason. Should fix 4 below asks LANDING to name the 11.2.0 gate the routing leaves open.

### What I read and what holds

**Stacking** (`readings/critic-r3-stack.txt`, `tools/critic-r3-stack.sh`, `git apply --cached` on 101d6f95a):
- `M-13.patch` and `M-14.patch` apply on the head, together in either order, and over dock-and-rail (f654aed3). The over-cut misses on the head (`useDockState.ts:505` and the two doc files), as it should.
- Over M-10 (3c4c7bb1): `M-13.patch` misses at `useDockState.ts:502`. The over-cut applies, with M-9's over-cut before or after M-10, and over the landing stack (dock-and-rail, M-9, M-10, then the asks). M-14 applies after each.
- The other order, M-13 then the M1 ports' `M-10.over-M-13.patch` (e8daf603), misses at `GlassDock.vue:29` on today's head, with or without M-14, as LANDING says.
- B3's row 64 (`64a`, 34e45fb0): it edits `useDockState.ts`'s `scheduleCollapse`, between two of M-13's hunks (`syncDerived` and the hover handlers). It applies before and after each cut, and before and after the asks on the landing stack.
- §6.2's order in full, with LIVE's rc.1 lanes first: the phone (6bc97806), repin-leave's release cut (2da5a406), dock-and-rail, atlas-minor's M-5 and M-4 over the phone, the M1 ports' seven patches, B3's fourteen and row 64, then the over-cut and M-14. Both rows apply at the end. On the way, repin-leave misses over the phone, and B3's 45, 52a and 146 miss; those are their lanes' rebases, and none touches the asks' files.

**Unit** (light runs, one file each; `readings/critic-r3-unitfiles.txt`, `-suites-land.txt`, `-suites-land64.txt`, `-edges.txt`):
- RED on `pre` with the asks' two test files: `GlassDock.intent-move.test.ts` 16 of 28 fail (the 15 of round 2 and the `hoverIntent` cell), `g-hm-layer.test.ts` 4 of 29 fail. These are ROOT's lists.
- GREEN: every dock and HandMark file on `land`, 37 files, 365 passed, 1 expected fail, 1 skipped, which is LANDING's figure. With row 64 added (`land64`), 38 files, 368 passed, the same expected fail and skip. `intent-move` passes on `m10-asks` (28) and `nom10` (27). M-10's own `GlassDock.hover-intent.test.ts` passes on `pre` and on `land` (it sends a move after its enter, so it reads the same on either side of M-13).
- My edge cells (`tools/critic-r3-intent-edges.test.ts`), all 7 green on `land`:
  - with a 300 ms intent, a pointer that moves in and leaves at 150 ms opens nothing;
  - with a 0 ms intent, a dock scrolled under a still pointer stays shut, and a move opens it on the next tick;
  - an intent changed while the dock is armed is the one the move starts (300 to 30);
  - after the page's last dock unmounts, a dock that mounts next opens on one move in Chromium's order;
  - in WebKit's order (no movement) that one move only arms it, and the next opens it;
  - with another dock still mounted, one WebKit-order move opens it;
  - a WebKit-order move made before the page's first dock mounts does not count.
  
  On `pre`, 4 of the 7 fail: the 0 ms cell, the changed intent (the base starts the 300 ms wait at the enter) and the two WebKit-order cells that end shut. The other three read the same on both trees: the leave inside a 300 ms wait, and the two cells that end open.
- `vue-tsc --noEmit -p tsconfig.src.json` passes on `land` (`readings/critic-r3-typecheck-land.log`).
- The full suite was not run: the guard refused heavy runs.

**The lane's browser readings, read from the files** (I could not rerun them). `r3-probe-chromium.json` (Chromium 149.0.7827.55, 17:16Z) and `r3-probe-webkit.json` (WebKit 26.5, 17:45Z):
- Scroll under a resting pointer: open with no move on the base in 5 of 5. On the stack, shut in 5 of 5, opening 64 to 68 ms (Chromium) and 67 to 70 ms (WebKit) after a move.
- Layout: WebKit's base opens with no move. The stack holds it shut and opens 68 ms after a move; Chromium is shut on both until a move, then opens at 64 to 65 ms.
- Flick: open at 65 to 68 ms on both trees.
- A one-step `hover()` as the page's first action: open on the base; shut on the stack until a 3 px move.
- HandMark: the largest offset is 1.5 px on the base and 0 px on the stack (163 and 91 frames). Under Reduce Motion it is 0 px on both. Hover, press and focus start 2, 0 and 2 animations and change the path on the base, and none on the stack.

In `r3-intent-*.json`, the base carries no `hoverIntent` prop (the root shows `hoverintent="300"` and waits 60 ms). So those browser cells show M-13's scroll cell at a longer wait, not M-10's wait counted from the enter. Only unit cells read the RED with M-10 present: the lane's and my 0 ms and 30 ms cells.

**Semver.** The over-cut adds no name and changes no signature. It rewrites the doc of `hoverIntent`, a prop new in the same minor. `--hm-ink` is new in a minor and in LANDING's CHANGELOG. M-14 drops HandMark's imports of `useIntersectionPause` and `motionTempo`; each keeps other readers in `src` (Aurora, Skeleton and the canvas lifecycle; the spring, sheet and table motion), so nothing is left dead.

**The owner's laws.** Nothing changes in one frame: M-13 changes when an open starts, not how it moves, and M-14 removes two motions and keeps the draw and its 200 ms fade. `var(--hm-ink, var(--primary))` is the documented default. Each cure sits where its cause is. Parsimony: should fix 2.

**Consumers**, read-only at origin/master, with atlas at its live line:
- keyframes.js moved to 64535530 (6.6.0's spring sampler and drag) and daraksha to 2ae018b (a palette value) since round 2. Neither change touches a dock, a hover or HandMark.
- value.js b447e4304: its `e2e/smoke` hovers the dock in two specs, which round 2 placed under `docs/` only. `oracles/o15-dock-register.spec.ts:32` hovers a dock that mounts open. `w12-dock.spec.ts` opens a folded dock through `expandDock`, which clicks the pill (`fixtures/dock.ts:127-150`). Neither waits on the hover intent, so SITES's value.js paragraph holds.
- keyframes.js `transport-phone-dock.test.ts:191` dispatches a non-bubbling `pointerenter` on a seat, which never reaches the dock root's listener.
- No consumer unit test opens a dock with a bare `mouseenter`.
- fourier 8fa4188, Home Assistant, gaggle and atlas 13f7c6e are as round 2 read them.

### Should fix (not blocking)

1. **SITES, the test paragraph, in WebKit.** "Playwright's `hover()` still opens a dock once the pointer has moved anywhere on the page before it, in Chromium, Firefox and WebKit" holds in WebKit only when that move came while a dock was mounted. The record's listeners are added by the first dock that mounts and removed, with the record, by the last one that unmounts (ROOT, *The record*). Playwright's WebKit reports no movement on a move. So a one-step `hover()` onto a dock leaves it shut in WebKit if the move before it came before any dock mounted, or after the page's last dock left (a client route with no dock). Two of my cells read it: a dock mounted after the last one left, and a move made before the page's first dock mounted. A dock in the site shell, mounted by the time `goto()` returns, is not affected, so the one-line fix SITES gives fourier and daraksha holds for their shell docks. The sentence should say the earlier move counts once a dock is on the page.
2. **The README states the counting rule twice** on the landing stack (`src/components/dock/README.md`, after the `collapse` list). The new paragraph says a pointer opens a collapsed dock after `hoverIntent` from a move, and that a dock scrolled under a still pointer waits for one. Two sentences later, M-10's rewritten paragraph says `hoverIntent` counts from the move into the dock or the first move inside. One statement is enough. Either keep M-10's paragraph as M-10 wrote it and let M-13's carry the rule, or drop the new paragraph's first sentence.
3. **LANDING's neighbours** do not name B3's row 64 (`64a`, 34e45fb0, written at 12:33). It edits `useDockState.ts` and lands in rc.2 with the asks. On today's head it applies with either cut in either order, and the dock suites pass with both (38 files, 368 passed). LANDING's train chain also lists B3's fourteen without it.
4. **M-15 and 11.2.0's gate.** LANDING names §2.1's BM-5 line but not §1.2's hard gate: "atlas's three asks, each with a RED and GREEN witness in both engines". If M-15 rides 11.2.1, that gate as written cannot be met at 11.2.0's tag, so the orchestrator's choice should name it too. The patch rule's floors include "the 44 px coarse target", so a Slider below 44 px on a coarse pointer is a fault, and M-15 can ride a patch with no new name.
5. **ROOT's "Not run"** leaves out `tests-visual/dock-morph-family.spec.ts`. Both cuts edit it, round 1 asked for a run, and no reading records one. It is a local-only spec on the demo's `/dock/chrome` route. By the code, the `pointermove` it adds after its bare `mouseenter` starts the wait through the compatibility arm, so it should pass; it is unread. Say so, or run it.
6. LANDING gives `M-9.patch` as a76ba4fe; it is now bdeefdbb (12:22). Only the over-cut, 306cee2f, is used on today's head.

Nits:
- `UseDockStateReturn.onMouseEnter`'s doc comment is one line of about 230 characters; the file wraps at 100.
- m1-ports' LANDING says of `M-10.over-M-13.patch` that "both orders give the same source tree". That cut misses on today's head at `GlassDock.vue:29`, as this LANDING says. The line is m1-ports' to correct.

### Not run

- Every browser cell of mine. The guard refused the Chromium run and the WebKit run never got the lock (above). The tools are ready for the next read in both engines: `tools/critic-r3-run.sh <engine>` serves `trees/critic-r3-wpre` and `-wland` and reads `tools/critic-r3-probe.mjs`, then round 2's probe for HandMark (`still`, `reink`, `ldink`). The page (`tools/critic-r3-harness/`) adds an inner scroller (`?inner=1`) and a fixed dock mounted under a resting pointer (`?late=<ms>`) to the lane's. The probe's cells:
  - scroll under a resting pointer, light and dark, Reduce Motion off and on;
  - the same with a 300 ms intent;
  - flick, sweep and leave with a 300 ms intent;
  - the inner scroller by wheel and by script;
  - the late mount, which is SITES's route-change sentence.
  
  Each reads the stack without the asks against the stack with them, so the `hoverIntent` cells read M-10 counting from the enter as their RED.
- The full unit suite, and the dock suites in one run (heavy runs refused); they were read one file at a time.
- Firefox, real Safari, a trackpad, an iPad pen: the bar is Chromium and WebKit, and no safaridriver or headed browser under the law.
- The consumers' own suites against the cure: read from source.
- M-15: routed.

### Trees

`trees/critic-r3` (29 MB), `trees/critic-r3-wpre` and `trees/critic-r3-wland` (17 MB each) are not deleted. The permission check refused their removal at about 13:07, so they wait for the owner with the earlier rounds' trees, and no line went to `DELETED.tsv`. Every reading from them is in `readings/critic-r3-*`.
