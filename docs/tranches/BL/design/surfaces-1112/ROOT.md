# Surfaces lane, round 4 (build seat, claude-opus-5-5)

Brief B4 (`driver/RELEASE-TRAIN.md` §5) as amended by §8 and by `RELEASE-TRAIN-CHECK.md` round 2 (L6's reads, L9 (b), L10's row 202). This round cures the round 3 critic's one blocking item (`critique.md`, round 3: row 85, focus inside a web component in the content) at its root, and takes its should-fix lines on SITES and LANDING. Round 3's records are kept whole in `r3/`, round 2's in `r2b/` and `r2a/`, round 1's in `r1/`. Every row but 85 is unchanged from round 3 and was read again on this round's stack.

This round's scripts, cells and readings carry the suffix 5 (`run5.sh`, `scripts/*5*`, `harness/r5/`, `readings/r5/`), since round 3's already used 4.

## The base and the trees

- release/11.2.0's log was read at 07:48: its head was `49cc730ea`, as in round 3, so no patch needed a rebase, and the round's trees are cut from it. Read again at 08:44, the head is `908a3d985`, eight commits on (the slider's touch intent, disabled press and touch target; the Blob's and the canvases' pause, restore and hue). Of the files the patches touch, only `sheet/detents/use.ts` moved, and there only a comment. Every patch applies to `908a3d985` alone, all eleven stack on it, sheet-rows' `mb-08.over-surfaces.patch` applies over them, and the rows' units pass there, 43 files, 288 of 288 (`readings/r5/apply-908a3d985.txt`, `h5-stack-rowunits.log`). The browser cells were read on `49cc730ea` only.
- Trees, each a `git archive` of `49cc730ea` without `docs/`, its own git root, node_modules a symlink to the main checkout (`mktree.sh`): `trees/b5` (the base), `trees/r85-r3` (round 3's row 85 alone, kept as `readings/r5/r85.round3.patch`), `trees/r85-5` (this round's row 85 alone, cut by `scripts/cut5.sh`) and `trees/st5` (all eleven patches in LANDING's order, `scripts/stack5.sh`, `readings/r5/stack5.txt`).
- Each patch applies to `49cc730ea` alone, and all eleven stack plain.

## How it was read

- Browser: `run5.sh`, through `guarded` with `--workers=1`, one browser, the tree's own Vite cache and port, WebKit under `--exclusive webkit`, queued one run at a time (`scripts/seq5.sh`). Projects as round 3 (`harness/r5/r5.config.ts`): Chromium headless and Playwright WebKit 2287, each at 390 × 844 with touch and at 1440 × 900 with a mouse. The cells: this round's "r5" (`harness/r5/r5.ts`, `r5.spec.ts`), the seat's earlier ones (r2, r3, r4, sheet tap, ha sheet), and the round 2 and round 3 critics' (`critic-r2/c2.spec.ts`, `critic-r3/c3.spec.ts`).
- Units: vitest `--maxWorkers=2` through `guarded --light` (`scripts/unit5.sh`). Typecheck: `vue-tsc --noEmit`, the source config and the test config.

## Row 85: focus inside a web component in the content

**Cause.** Round 3 changed the close watch in `DialogContent.vue` and `SheetContent.vue` from reading `document.activeElement` to reading `focusedElement()`, which steps into each open shadow root down to the deepest focused element, and kept the test that followed: `resolveContentEl()?.contains(active)`. `contains` does not cross a shadow root. So when focus sits in an input inside a custom element in the content, that input is not "contained", the watch leaves focus where it is, and focus falls to `body` for the length of the exit. The base read the custom element itself, which the content does contain, so in the page it worked. Inside shadow roots the same test also missed a field in a web component within the content; the base missed there for every field.

**Cure** (`r85.patch`). One reader in `_shared/overlay/focus-return.ts` in place of round 3's `focusedElement()`: `holdsFocus(el)`. Each tree names the focus by the host it passes through: the document's `activeElement` is the outermost host, each shadow root's `activeElement` the next one down. `holdsFocus` steps down that chain and asks `el.contains` at each level. A plate inside a shadow root finds the focus at its own level; a plate holding a web component finds it at the component's host; a closed root ends the chain at its host, which the plate contains. The two watches read `document.activeElement` for the empty and `body` cases, as the base did, and `holdsFocus(resolveContentEl())` for the rest, so each watch's diff from the base is the one test. `focusedElement` had no other reader and is gone. The name sits under `_shared`, so nothing public is added.

The critic's cut (`critic-r3/r85-composed-focus.patch`) walks up from the deepest element through each `getRootNode().host`. This one walks down the same chain with no cast. Both ask the same question of the same elements.

**The cells** ("r5", `harness/r5/`):
- "r5 back": a modal Dialog or a bottom Sheet, opened by reka's `DialogTrigger`, in the page (`light`) or with the app and reka's portal target inside an open shadow root (`shadow`, as Home Assistant's card holds glass, through ConfigProvider's `teleportTo`). In the content, a field built as a web component: `x-field` (an input in an open root), `x-deep` (an `x-field` inside another open root, two roots inside the content) or `x-closed` (an input in a closed root). A real click at the input's centre gives it focus, then Escape. On each of 90 frames from the key: where focus sits (through every root, the closed one by the page's own reference) and the content's `data-state`. The cell asserts focus took the field, every leaving frame (`data-state="closed"`, still mounted) has focus on the opener, and focus ends there. With Reduce Motion on for `x-field`, where the exit is a fade.
- "r5 outside": the same, not modal, and focus moved by a click to an `x-field` beside the opener, outside the content; the dialog closes. Every leaving frame must keep focus on that field. This is the other side of `holdsFocus`: focus in a web component that is not the plate's stays where it is.
- The critic's "c3 wc" (the light Dialog and Sheet with `x-field`, Escape).

**Readings** (each run's log in `readings/r5/`; each cell's frames in `sum-*.txt`):

| run | the cure, row 85 alone (`r85-5`) | round 3's row 85 alone (`r85-r3`) | the base (`b5`) |
| --- | --- | --- | --- |
| Chromium 390 | 22 of 22 | 8 pass, 14 fail | 14 pass, 8 fail |
| WebKit 390 | 22 of 22 | 8 pass, 14 fail | 14 pass, 8 fail |
| Chromium 1440 | 22 of 22 | not run | 14 pass, 8 fail |
| WebKit 1440 | 22 of 22 | not run | not run |

- **Round 3's patch** fails "c3 wc" both kinds, and "r5 back" for `x-field` and `x-deep` in the page and inside a shadow root, with Reduce Motion off and on: 12 cells. On each, focus sits on the field for a frame or two after Escape, then on `body` until the content unmounts, then on the opener: in Chromium 22 to 23 frames on `body` for the Dialog and 25 to 31 for the Sheet; in WebKit 11 to 12 and 13 to 16 (Chromium and WebKit at 390). Its `x-closed` cells pass, since its read stopped at the closed host, which the content contains. Its "r5 outside" cells pass.
- **The base** passes every cell in the page, and fails every "r5 back" cell inside a shadow root (8), at 390 and at 1440 in Chromium alike: focus on the field, then `body` for 22 to 23 frames (Dialog) and 24 to 31 (Sheet) in Chromium, 12 and 14 to 16 in WebKit, then the opener as the content unmounts. That is the fault row 85 was built for, which round 3's patch cured for a plain field and missed for a web component.
- **The cure** passes all 22 at both forms in both engines: on every leaving frame of every "r5 back" cell, the first included, focus is on the opener. The exits it covers at 390 are 23 to 24 frames (Dialog) and 32 (Sheet) in Chromium, 12 to 13 and 17 to 18 in WebKit; under Reduce Motion 23 and 26 in Chromium, 13 and 14 in WebKit.
- **Row 85's own cells on the cure alone**: "r3 nest" (seven roots, light, dark and Reduce Motion, and no roots), "r3 focus", "r3 leave" and "r2 live" pass, 13 of 13, in Chromium and WebKit at 390 and 1440 (in WebKit at both forms and in Chromium at 1440 in the same run as the r5 and c3 cells, 35 of 35).
- **Units on the cure alone**: the dialog, sheet, command and shared folders and the command contract, 36 files, 232 of 232 (`r85-5-suites.log`), `dialog-shadow-hide.test.ts` and `dialog-ssr.test.ts` among them. The source typecheck is clean; the test config shows only the base's two errors, a `dist` import of `fourier-math` (`r85-5-typecheck.log`, `r85-5-typecheck-test.log`).
- happy-dom does not carry focus across a shadow root (the critic's `c3-wc.test.ts` fails on the base and the stack alike before the close), so the witness is the browser cell, not a unit test.

**Found here, not row 85's: a non-modal close takes focus back from where the person moved it.** In every "r5 outside" cell, on the cure, on round 3's patch and on the base, in both engines and both placements, focus stays on the outside field through the exit and moves to the opener on the frame the content unmounts (the base at 390: 23 to 24 frames outside for the Dialog and 32 for the Sheet in Chromium, 13 and 17 in WebKit, then the opener). That move is the close-auto-focus's: glass's `returnFocusQuietly` handler runs before reka's, cancels it and focuses the opener whatever holds focus. reka's own non-modal content focuses the opener only if the person has not interacted outside. It is a fault with no API, in the quiet return, and routed (LANDING); the cell asserts only the leaving frames, so it reads the watch, and its end is the routed row's witness.

**Not run.** A screen reader. Safari itself (WebKit here is Playwright's build 2287, headless). A real phone. Round 3's patch and the base at 1440 in WebKit, and round 3's patch at 1440 in Chromium: focus does not depend on the width, and the critic read round 3's patch at 1440 in Chromium. Home Assistant's own `sheet_shadow.test.ts`, which round 3 ran: it opens the sheet and reads the hide, and never closes it, so the close watch is not in its path. Dark mode for the r5 cells: they read focus and attributes.

## Should-fix lines taken

- **SITES, daraksha.** Leaf's phone sheet is a flush bottom SheetContent (`src/veil/pages/Leaf.vue:70` at daraksha's `2ae018b`), and `.occ-letter-desk` pads for the home bar itself (line 125). SITES now tells daraksha the space under the letter doubles on a phone with a home bar, and to drop the desk's inset. PickerDrawer sets the plate's own `padding-block-end` (line 151), which wins over glass's layered rule, so its padding is unchanged.
- **LANDING's MB-08 section** names sheet-rows' `rows/mb-08.over-surfaces.patch` (`9e4894cc…`, 114,371 bytes), which applies over this round's stack.
- **Row 68's flip is one step.** SITES says so, and LANDING routes a tween to a later minor: a transition on the corners beside the slide's own inline transition, and on the pad, which lays the plate out on every frame. Home Assistant, the one site that moves an open sheet, moves it in one step, so only its move shows.
- **Sheet-rows' own LANDING** naming `mb-08.over-r203.patch` by an older hash is sheet-rows' record; it is not changed here.

## The stack

`trees/st5`: `49cc730ea` with rows 85 (this round's), 67, 65, 71, 68, 203, 167, 218, 86, 64c and LF-2.

| run (every cell: r5, r4, r3, r2, sheet tap, ha sheet, c2, c3) | the stack |
| --- | --- |
| Chromium 390 | 65 pass, 1 fail |
| WebKit 390 | 62 pass, 3 skipped, 1 fail |
| Chromium 1440 | 63 pass, 2 skipped, 1 fail |
| WebKit 1440 | 60 pass, 5 skipped, 1 fail |

- The one failure in every run is "c2 clip", row 71's inline overlay drawn above a short sheet's first row, which SITES names, as in round 3. The skips are cells for the other engine or form (the home-bar inset in WebKit, touch at 1440). Every r5 cell passes on the stack in all four runs, and every c3 cell that runs at the form.
- **Units** on the stack: the sheet, dialog, shared, command and card folders, the command and Chip contracts, the Chip test and the overfit gate, 43 files, 288 of 288 (`st5-rowunits.log`). The source typecheck is clean (`st5-typecheck.log`).
- **Neighbours** (`readings/r5/siblings.txt`): sheet-rows' `mb-08.over-surfaces.patch`, the slider's 149 and M-15, dock-rail's `cure.patch` and GM-12, and Blob's 122, 124, 127a, 209 and 127d's test apply over the stack. No neighbour's patch touches `focus-return.ts` or the overlay index.

## Rows carried

- **Rows 71, 68, 203, 167, 65, 67, 218 (b), 86, 64c and LF-2**: unchanged since round 3 (`r3/ROOT.md`), and their cells read on this round's stack as above. The round 3 critic read each as holding, with 167 in review with sheet-rows, 64c routed with LF-9 and LF-2 in review for the owner's look.
- **Row 202** (a touch leaves no light): closed as read, as round 2.
- **Rows 218 (a), 200, 205, 72 and the L6 reads**: as `r2a/ROOT.md` placed them.

## Rows not reached

As round 2 routed them (`r2a/ROOT.md`, "Rows not reached"): rows 69, 73, 74, 82, 83, 84, 160, 181, 170, 185, 78, 79, 80, 81 and 66 to 11.2.1; rows 187, 77 and 189 to read first; rows 182 and 180 need a clock or the GPU lane this lane does not own; the 07:40 repin-ink routes with LF-13. The cut (Dec 2 08:00) is past, so by the brief each rides 11.2.1.

## What was not run

- A real phone, Safari itself, a screen reader, a site's server build.
- The home-bar inset in WebKit (no override there).
- Rows other than 85 on their own trees this round: none changed.

## Machine events and deletions

- No run was refused, stopped, killed or reniced by the guard. Three WebKit runs waited on the shared lock behind other seats before starting (`b5-webkit-phone-wc`, `r85-5-webkit-phone`, `r85-5-webkit-desktop`, the longest about 7 minutes); the others started at once. Zone 23.3k at 07:50 and 24.9k at 08:43; disk 159 GB free at the start and 155 GB at the end.
- One false start: the first "r5" run on `r85-5` (Chromium 390, 08:02) met a page error (a style appended to the document node) and was stopped by its seat; its server stopped with it. Its log was overwritten by the next run.
- Deleted, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`:
  - 07:51: the round 3 critic's `trees/c3-base`, `c3-one`, `c3-st` and `cache/vite-c3-base`, `vite-c3-one`, `vite-c3-st`, which its own `rm` could not remove.
  - At the round's end, once their readings were taken: `trees/b5`, `r85-r3`, `r85-5`, `st5`, `h5` and their Vite caches.
