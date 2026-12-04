# Surfaces lane, round 3 (build seat, claude-opus-5-5)

Brief B4 (`driver/RELEASE-TRAIN.md` §5) as amended by §8 and by `RELEASE-TRAIN-CHECK.md` round 2 (L6's reads, L9 (b), L10's row 202). This round cures the round 2 critic's three blocking items (`critique.md`, round 2) at their roots, and takes its should-fix items where a row's patch or SITES owns them. Round 2's records are kept whole in `r2b/` (its second pass) and `r2a/` (its first pass), round 1's in `r1/`. Where a row did not change, this record names what this round read and points there.

## The base and the trees

- release/11.2.0's log was read at 06:20 and again at 06:53. Its head is `49cc730ea` ("fix(scroll-progress-rim): the scroll ring keeps up with the page"), six commits past round 2's `b3939cbb8`: `ac59cf4db`, `c6a73a157` and `f9115f69a` (the Blob), `c0583ccaf` (a canvas's reveal), `6fc76cd5b` (the fourier field's clock) and `49cc730ea`. None touches a file any patch here touches. MB-08 is not landed.
- Trees, each a `git archive` of `49cc730ea` without `docs/`, its own git root, node_modules a symlink to the main checkout (`mktree.sh`): `trees/b4` (the base), `trees/r85-4`, `trees/r68-4` and `trees/r167-4` (one row each, cut by `scripts/cut4.sh`), and `trees/st4` (all eleven patches in LANDING's order, `scripts/stack4.sh`). For the red reading on round 2's own patches, `trees/r85-r2`, `r68-r2` and `r167-r2` held the base with round 2's patch for the row (copies in `readings/r4/*.round2.patch`), and were deleted once read.
- Every patch applies to `49cc730ea` alone, and all eleven stack plain in LANDING's order. `st4` is built from the final patch files by `scripts/stack4.sh` (`readings/r4/stack4-final.txt`).

## How it was read

- Units: vitest `--maxWorkers=2` through `guarded --light` (`scripts/unit4.sh`). Server renders: the suite's own test (happy-dom, the DOM's globals lifted for the render), and a pure node read with no DOM and no setup file (`harness/r4/ssr-node.test.ts`, `ssr-node.config.ts`).
- Browser: `run4.sh`, through `guarded` with `--workers=1`, one browser, the tree's own Vite cache and port, WebKit under `--exclusive webkit`. Projects as round 2 (`harness/r4/r4.config.ts`): Chromium headless and Playwright WebKit 2287, each at 390 × 844 with touch and at 1440 × 900 with a mouse. Each run took this round's cells (`harness/r4/r4.ts`, `r4.spec.ts`), the round 2 critic's (`critic-r2/c2.spec.ts`: floor, lift, clip, fit), and the seat's earlier cells that touch rows 85, 68, 203 and 167 (`r3 nest`, `r3 focus`, `sheet tap`, `r2 lift`, `ha sheet`).
- The home-bar inset is set to 34 px (and the top to 47) through Chromium's `Emulation.setSafeAreaInsetsOverride`, on pages with `viewport-fit=cover`. WebKit has no such override, so its inset is 0.

## Row 85: a Dialog renders on a server again

**Cause.** Round 2's `useInShadow()` read `to instanceof Element && to.getRootNode() instanceof ShadowRoot` in a computed that `Dialog.vue` reads in render. On a server `Element` is not defined, and `x instanceof Element` throws for any `x`. So every server render of a page with a `<Dialog>`, open or closed, threw `ReferenceError: Element is not defined`. Two more reads of `instanceof ShadowRoot` in the same file ran only after mount.

**Cure** (`r85.patch`). `shadow-modal.ts` gains one module-private reader, `shadowRootOf(node)`: the node's own `getRootNode()`, taken as a shadow root when its node type is 11 (a document fragment) and it has a `host`. No DOM constructor is named, so a server reads `null`. `useInShadow()`, `hideOutside()` and the content's watch all read through it. Nothing else in the row changed.

**Readings.**

| | the cure (`r85-4`) | round 2's patch | the base (`b4`) |
| --- | --- | --- | --- |
| `dialog-ssr.test.ts`: a closed Dialog and a closed Sheet, each bare and in a ConfigProvider, on a server | 4 of 4 | 4 fail | 4 of 4 |
| pure node, no DOM: the same four closed | pass | fail, `Element is not defined` | pass |
| pure node, no DOM: the same four open | fail, `window is not defined` | fail, `Element is not defined` | fail, `window is not defined` |

(`r85-ssr-unit.log`, `r85-r2-ssr-unit.log`, `b4-ssr-unit.log`; `r85-4-ssr-node.log`, `r85-r2-ssr-node.log`, `b4-ssr-node.log`.)

- **An open modal on a server throws on the base too**, so it is not this row's. The modal's shortcut barrier calls `suspendShortcuts()` in an immediate watch, and the shortcut registry's first use reads `window` (`composables/keyboard/useKeyboardShortcuts.ts:351`, `useEventListener(window, "keydown", …)`). A prerender that renders a Dialog or Sheet open hits it. It is a fault with no API, one guard in the registry, and belongs to the keyboard composable, so it is routed with a line, not built here (LANDING).
- The suite's test lifts `window`, `document`, `navigator`, `Node`, `Element`, `HTMLElement`, `Document`, `DocumentFragment`, `ShadowRoot`, `getComputedStyle`, `matchMedia` and the frame calls for the render, and puts them back after.
- The shadow-root behaviour is unchanged on the stack: `dialog-shadow-hide.test.ts` 10 of 10; `r3 nest` (seven roots, light, dark and Reduce Motion, and no roots) and `r3 focus` pass in Chromium and WebKit at 390 and 1440 on `st4`, and fail on `b4` as in round 2 (three nest cells and two focus cells). Home Assistant's own `sheet_shadow.test.ts`, at its live master `8d76c2d6e` with glass's dialog and sheet taken from the tree: on `st4` vitest reports "Expect test to fail", so the expected failure now passes; on `b4` it is the expected failure (`ha-test-st4.log`, `ha-test-b4.log`).
- Dialog, sheet and shared overlay suites on `r85-4`: 30 files, 214 of 214 (`r85-suites.log`).

**Not run.** A real server build (vite-ssg) of a site; the two server reads stand for it.

## Row 68: the home-bar pad counts in the floor, and the gap follows a plate the site moves

### The floor

**Cause.** Round 2's flush bottom rule set `padding-block-end: calc(var(--space-family) + env(safe-area-inset-bottom))`, but the detented floor (`--_sheet-floor`) counted the plate's padding as `2 * var(--space-family)`. With a home bar the floor was short by the inset, so below the floor the box was the inset too small and the head and region gave it up. The `scroll` region's bound (`100dvh - 2 * var(--space-family)`) made the same count.

**Cure.** The plate's end padding is one private property, `--_sheet-pad-end`: every plate sets it to `var(--space-family)` and pads its block end with it, and the flush bottom rule sets it to `calc(var(--space-family) + env(safe-area-inset-bottom, 0px))`. The floor and the `scroll` region's bound read it in place of the second `var(--space-family)`. Below the floor the box grows by the inset and slides down by as much, so what shows is still the rung's share of the screen, the head and region are as they were, and the pad lies under the screen's edge. Above the floor the pad comes out of the region, which is what the pad is for.

**Readings** ("r4 floor", a flush bottom sheet on rungs 0.12, 0.5 and 1 with a header, a line of body and a footer action; Chromium, inset 0 then 34; `*-floor.log`):

| | 0.12 at 390: head, region | 0.12 at 1440: head, region | 0.5 at 390: region | pad |
| --- | --- | --- | --- | --- |
| the cure (`st4`), inset 0 → 34 | 46.3 → 46.3, 145 → 145 | 52.8 → 52.8, 164.9 → 164.9 | 396 → 362 | 0 → 34 |
| round 2's patch, inset 0 → 34 | 46.3 → 18, 145 → 111 | 52.8 → 26, 164.9 → 130.9 | 396 → 362 | 0 → 34 |
| the base, inset 0 → 34 | 46.3 → 46.3, 145 → 145 | 52.8 → 52.8, 164.9 → 164.9 | 396 → 396 | 0 → 0 |

The plate's top is the same at both insets in every tree. Read on the first stack of the round (`*-floor.log`) and again in the final stack's runs, with the same numbers. The cell asserts the pad, the plate's top, the head's box, and the region's box below the floor (or the region less the inset above it), so it is red on the base (no pad) and on round 2's patch (the head), and green on the cure, at both forms. The critic's "c2 floor" reads the same numbers (`st4-chromium-phone.log`, `st4-chromium-desktop.log`).

### The gap while open

**Cause.** `data-flush` was read at mount and as each open or close started (`watch([open, contentAnchorEl])`). Nothing read it again while the plate stayed open, so a plate the site moved kept its old corners and pad. Home Assistant moves its open phone sheet: `tiles/keyboard.ts` measures the visual viewport on its `resize` and `scroll`, `tiles/sheet.ts` binds the result on the SheetContent's own style as `--keyboard`, and `tiles/css/sheet.css:62` stands the plate on it (`bottom: var(--keyboard, 0px)`).

**Cure.** Corners and pad stay on the measured state, now kept current while the plate is mounted and the sheet open; a closing plate keeps its gap for its exit. Two triggers read it, and both go with the plate:
- The window's `resize` and the visual viewport's `resize` and `scroll` read the gap on the next frame, so the site's own listener and its render have run first, and the frame that shows the move shows the corners with it (one read per frame at most). A keyboard, a turn and a window resize arrive this way.
- Any other move (a site's own variable, set with no resize) is seen where the plate crosses its edge: an `IntersectionObserver` on the plate, its root the viewport cut by `rootMargin` to a strip under a pixel deep along the sheet's edge (`-99.9%` on the opposite side), reads the gap when the plate enters or leaves the strip. Its callback comes after the frame that moved the plate, so the corners follow one frame later. The observer sees the plate's box with its slide, so a slide or a low rung's floor can call it too; each call reads the true gap with the slide lifted, so an extra call changes nothing.

**Readings.**
- **Unit** (`sheet-flush.test.ts`): thirteen cases. The eight flush and set-in cases of round 2; a bottom sheet with and without rungs opened flush, lifted 300 px with a visual viewport `resize`, lowered, panned (`scroll`) and resized by the window, each read on the next frame; the same two lifted and lowered with no event but the edge observer's (its strip's `rootMargin` checked); and the listeners and the observer gone with the plate. The cure 13 of 13 (`r68-own-unit.log`); round 2's patch fails the five new cases (`r68-round2-patch-own-unit.log`); the base fails all thirteen (`base-r68-own-unit.log`). The stylesheet text match of round 2's test is gone: the browser cells read the computed corners and pad.
- **"r4 kb"**, Home Assistant's keyboard as its own files build it (above), with and without its rungs (0.55 and 1): opened flush, lifted 300 px and lowered; and opened lifted, lowered and lifted again. The cell sets the keyboard's height and fires the visual viewport's `resize`, and films the plate on each of the next eight frames, read after the frame's other callbacks.
  - The cure, Chromium at 390 and 1440 (inset 34) and WebKit at 390 and 1440 (inset 0): on every filmed frame, the first included, the plate at the edge reads `data-flush`, corners `24 24 0 0` and the pad 34 over its top pad (0 in WebKit); lifted 300 px it reads four 24 px corners and no pad. Sixteen of sixteen frames agree with where the plate stands in each case (`st4-*.log`).
  - Round 2's patch, Chromium at 390: opened flush and lifted, it stays `24 24 0 0` with the 34 px pad at gap 300; opened lifted and lowered, it stays round with no pad at gap 0 (`r68-round2-chromium-phone.log`).
  - The base fails every case: it never squares a corner or pads (`b4-*.log`).
- **"r4 root"**: the same sheet placed by `--keyboard` on the root, with no listener of the site's, moved and then the window resized by 40 px and back. Green on the cure in both engines at both forms, red on round 2's patch and the base.
- **The critic's "c2 lift"** (`--keyboard` on the root, no event, read four frames later) passes on the cure in Chromium and WebKit at 390 and 1440: lifted, gap 300, four 24 px corners and the plate's own pad; lowered, gap 0, `24 24 0 0`. It fails on round 2's patch (the critic's reading, and `r68-round2-chromium-phone.log`) and, lowered, on the base.
- **"r4 silent"**, the same move filmed frame by frame: the first frame after the move shows the plate at its new place with the old corners, and the second frame follows, up and down, in Chromium and WebKit at 390 (`st4-*-silent.log`). Red on the base (`b4-chromium-phone-silent.log`).
- "r2 lift" (eight sheets flush and set in) and "ha sheet · opens at its rung" stay green on the stack and red on the base, both engines, both forms.

**Not run.** A real keyboard on a phone. A visual viewport that resizes by itself (the cell fires the event; Chromium's mobile emulation has no keyboard). The home-bar inset in WebKit, and on a phone. A page with a classic scrollbar (the right edge's read, as round 2). A lift smaller than a low rung's floor slide: the plate's box then stays in the strip, so only a viewport event reads it (a keyboard's lift is far larger). "r4 silent" at 1440.

## Row 167: the move that crosses the slop moves the sheet

Round 2's critic, should-fix: under round 2's patch the move that crosses the 6 px slop began the drag and applied nothing, so the next move carried the whole distance. Now `onPointermove` begins the drag and goes on to apply that same move, from the press. `sheet-drag-tracking.test.ts` (the critic's `c2-drag` read, made a test): pointer 3, 9, 20, 40, 70 px below the press gives an edge 0, 9, 20, 40, 70 px below its rest on the cure; round 2's patch gives 0, 0, … (fails at 9); the base moves at 3 (no slop) (`r167-own-unit.log`, `r167-round2-drag-unit.log`, `base-r167-drag-unit.log`). `sheet-detents.test.ts` 10 of 10 beside it. "sheet tap" (a label and a `role=button` row answer, a tap during the rise keeps its rung, a touch lights nothing) passes on the stack in both engines at both forms; on the base the label and row cell fails at 1440 in Chromium, and the tap during the rise fails at 390 in WebKit and at 1440 in Chromium.

## Rows carried, read on this round's stack

- **Row 71**: unchanged. "c2 fit" (top and bottom sheets that fit) lays out as round 2 read it. "c2 clip" fails on the stack in both engines at both forms and passes on the base, as the critic found: a site's own inline overlay drawn above a short sheet's first row is cut at the plate's top. Glass's own menus, popovers and tooltips teleport out of the sheet, so only an inline overlay meets it. SITES now says so. Round 2's ring and bleed cells stand (`r2b/ROOT.md`).
- **Row 203**: unchanged. "ha sheet · a fling to 0 the host refuses springs back to its rung" is green on the stack in both engines at both forms and red on the base.
- **Rows 65, 67, 218 (b), 86, 64c and LF-2**: unchanged, and their units pass on the stack. Their browser readings are round 2's (`r2b/ROOT.md`). LF-2's and 64c's unit tests still match the stylesheet's text (the critic's should-fix); their browser cells, "r2 chip" and "r2 frost", read the computed corner and filters, and are the witnesses when those two leave review.
- **Row 202** (a touch leaves no light): closed as read, as round 2.
- **Rows 218 (a), 200, 205, 72 and the L6 reads**: as `r2a/ROOT.md` placed them.

## MB-08 over this stack

Sheet-rows' `rows/mb-08.over-r203.patch` (`71c5bb4b…` as it stood at 07:06; their LANDING names `080c6c48…`), applied three-way over `49cc730ea` with all eleven final patches committed (`readings/r4/mb08-over-stack4.txt`):
- `SheetContent.vue`: one conflict, the attribute pair. MB-08 drops the `data-past-edge` line, and row 68's `data-flush` line follows it; keep `data-flush`. Row 68's gap block, its listeners and its observer do not meet it.
- `detents/use.ts`: hunks 9 and 10 (`@@ -300`, `@@ -308`) meet row 167's armed press beside MB-08's `takeOver(); spring?.stop();`, as round 2 found. Every other hunk applies.
- Row 203's regions are already resolved in that patch. Rows 85, 67, 65, 71, 218, 86, 64c and LF-2 do not meet it.

The slider lane's `149-touch-intent.1120.patch` applies over the stack. Dock-rail's GM-8 is on the head (`64ba4a8df`).

## The stack

`trees/st4`: `49cc730ea` with rows 85, 67, 65, 71, 68, 203, 167, 218, 86, 64c and LF-2.

| run (cells: r4, c2, r3 nest and focus, sheet tap, r2 lift, ha sheet) | the final stack | the base |
| --- | --- | --- |
| Chromium 390 | 30 pass, 1 fail | 15 pass, 14 fail (before "r4 floor") |
| Chromium 1440 | 29 pass, 1 skipped, 1 fail | 12 pass, 1 skipped, 18 fail |
| WebKit 390 | 27 pass, 3 skipped, 1 fail | 13 pass, 3 skipped, 15 fail |
| WebKit 1440 | 26 pass, 4 skipped, 1 fail | not run |

- The stack's one failure, in every run, is "c2 clip" (row 71's inline overlay, above). This round's first stack, built before row 68's edge observer, also failed the critic's "c2 lift" pair in every run; the final stack's runs overwrote its logs.
- The base's failures are the rows' own cells: 85 (three `r3 nest`, two `r3 focus`), 68 (`r4 kb` ×4, `r4 root`, `r4 floor` ×2 where run, `r2 lift`, `ha sheet · opens`, `c2 lift` lowered), 203 (`ha sheet · fling`), 167 (`sheet tap` as above). "r4 silent" was added after the base's runs and read on its own (red).
- The skips are cells for the other engine or form (the inset in WebKit, touch at 1440).
- **Units.** The sheet, dialog, shared overlay, command and card folders, the Chip test and the overfit gate on the final stack: 42 files, 275 of 275 (`st4-rowunits-final.log`). Typecheck: the source config is clean; the test config shows only the base's 2 errors, a `dist` import of `fourier-math` (`st4-typecheck.log`, `st4-typecheck-test.log`).

## Rows not reached

As round 2 routed them (`r2a/ROOT.md`, "Rows not reached"): rows 69, 73, 74, 82, 83, 84, 160, 181, 170, 185, 78, 79, 80, 81 and 66 to 11.2.1; rows 187, 77 and 189 to read first; rows 182 and 180 need a clock or the GPU lane this lane does not own; the 07:40 repin-ink routes with LF-13. The cut (Dec 2 08:00) is past, so by the brief each rides 11.2.1.

## What was not run

- A real phone: the home-bar inset, a keyboard rising on a field's focus (rows 68 and 167), the iPhone gate's steps.
- Safari itself. WebKit here is Playwright's build 2287, headless.
- A screen reader (row 85).
- A site's server build (row 85).
- WebKit at 1440 on the base: the rows' reds there are round 2's (`r2b/ROOT.md`).
- Dark mode on rows 68 and 167: their cells read geometry and attributes. Row 85's nesting was read dark.
- An engine without CSS anchor positioning (row 64c), and a page with a classic scrollbar (row 68's right edge).
- Each row's own tree in a browser, apart from round 2's row 68 patch in Chromium at 390. Each row's units ran on its own tree.

## Machine events and deletions

- No run was refused, stopped, killed or reniced by the guard. Each WebKit run started with `waited=0s` (06:36, 06:44, 06:46, 07:02, 07:04, and the "r4 silent" run). Zone 22.6k at 06:53; disk 160 GB free.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  - 06:50: `trees/r68-r2`, `r85-r2`, `r167-r2` and `cache/vite-r68-r2`, once their readings were taken; `trees/ha4` (Home Assistant's tests and source for its own test); the round 2 critic's `trees/c2-base`, `c2-st` and `cache/vite-c2-base`, `vite-c2-st`, which its critic could not remove.
  - 06:51: `trees/mbx4` (the stack with MB-08).
  - 06:52: `trees/chk4` (the stack rebuilt from the patches as they then stood).
  - 06:58: `trees/r68-r2` again (made for the extended unit's red), and the first `trees/st4`, once its runs were read; `st4` was rebuilt from the final patches.
  - 07:06: `trees/mbx4` again (MB-08 over the final stack).
  - At the round's end: the trees and caches listed in LANDING, "Trees".
