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
