# DataTable and Dialog for atlas: the landing

Seat: claude-opus-5-5, BUILD round 6, 2026-11-29. Base: release/11.1.2 at c61bad04b (ports' early five on top of 952126cf2). release/11.2.0 is not cut yet; D12 cuts it from release/11.1.2 at the Nov 30 18:00 freeze. The readings are in `ROOT.md`, what each site sees in `SITES.md`.

Each row is its own patch in `rows/`, cut from one tree, so each applies on the one before it and the last ends at the whole cure. `cure.patch` is the rows together over c61bad04b, with an index of the rows at its top. Two rows have a second cut over another lane's patch (`*.over-*.patch`). Round 5's patches are kept in `tools/rows-r5/` and `tools/cure-r5.patch`.

## The rows

| Patch | Row | What it holds | State | Stacks with |
|---|---|---|---|---|
| `rows/0-stand-in.patch` | dock-frames' frame step | `frameStep` in `exitClock.ts` and dock-frames' note in `useSpringMount.ts`, as dock-frames' round 5 builds them. Not this lane's: it stands in so the rows apply and run on the head before dock-frames lands. | routed: lands with dock-frames, never from this folder | dock-frames' `cure-11.1.2.patch` (10:49), whose `frameStep` is the same function; over it every row applies with no stand-in |
| `rows/1-M-6.patch` | M-6 | DataTable owns its viewport; the cards keep the table's semantics; the sentinel inside the viewport; the projection at mount. | ready to land | the head |
| `rows/2-M-1.patch` | M-1 | The sticky header and first column, their ground while rows pass beneath, `viewportRef`. A row's tint now reaches the stuck first cell on the cell's own eased shadow (R5-1). | in review: R5-1's cure is new this round and has not had a critic's read; read in Chromium and WebKit, light and dark, and with Reduce Motion | M-6 |
| `rows/3-M-3.patch` | M-3 | The `caption` slot, `rowHeader`, `width`. | ready to land | M-1 |
| `rows/4-M-5.patch` | M-5 | `useSpringMount`'s preset getter; every `useSpring` and the detent engine step on `frameStep`. | in review: read over the phone's cure in both engines this round (R5-4); not yet over repin-leave, see the over-the-lanes table | the stand-in or dock-frames (`frameStep`); the head, or the phone's `cure.patch` (it applies there as it is) |
| `rows/4-M-5.over-slide.patch` | M-5 | The same row with the detent engine's half rebuilt on the phone's `slide.patch` (14:34, sha256 dacdf50b…), which rides 11.2.0 over the phone's cure. | in review: type-checked and unit-tested over the slide; no browser cell has read it, and the slide is still under review | the phone's `cure.patch` and `slide.patch`, in place of `4-M-5.patch` |
| `rows/5-M-4.patch` | M-4 | `Dialog`'s `origin`: the plate grows from its opener and returns to it, with no layer hint. A plate first laid out under a pixel is measured once it has a size (new this round). | in review: read over the phone's cure in both engines this round (R5-4); not yet over repin-leave | M-5 (the preset getter) |
| `rows/5-M-4.over-phone.patch` | M-4 | The same row cut over the phone's `cure.patch` (14:25, sha256 7a11849e…), where the phone adds its `useOverlayOutside` call above M-4's block in `DialogContent.vue` (`5-M-4.patch` does not apply there). | in review, with M-4 | the phone's `cure.patch`, in place of `5-M-4.patch` |
| `rows/6-M-2.patch` | M-2 | `fit` and `@fold`, the fold's motion on the moving column's cells, the reduced clock in `exitClock.ts`, hunk 4 of `styles.css` on the head. | in review: R5-3 is put to the owner with both readings, the eased widths (the patch) and the stopped widths (a harness switch), in `DESIGN.md` §9; P5's naming waits on D7 (Dec 3) | M-3 (`width`), M-6 and M-1 (the viewport), the stand-in or dock-frames (`frameStep`) |
| (none) | M-7 | The fitting table passes a vertical swipe to the page; a wider one pans inside its frame with the header and first column held; a table a few pixels too wide takes `fit`. No code of its own. | holds once M-6, M-1 and M-2 land; read in Chromium only (Playwright's WebKit has no finger) | M-6, M-1, M-2 |

So M-6 and M-3 can land alone on the head, and M-1 once its review closes. Each type-checks and passes its suites on the rows before it on c61bad04b (`tools/logs-r6/stage-*.log`: 97, 100 and 103 tests), and the three alone on the head with no stand-in type-check and pass 47 of 47 in the table suites (`logs-r6/m6m1m3-unit.log`). M-5, M-4 and M-2 need `frameStep`: from dock-frames' landing, or, if dock-frames misses the freeze and lands on release/11.2.0 after this lane, they wait for it there. The stand-in does not land from this folder in either case.

## Over the other lanes

Read from c61bad04b with each lane's patch applied first, then the rows.

| Tree | Applies | Type-check | Suites | Browser cells |
|---|---|---|---|---|
| the head, the rows | every row with `git apply` | clean | each row's suites pass | Chromium and WebKit: the tint, sticky and reduced-fold cells (`r6-cure`, with the harness switch), against the head for the tint (`c5-tb`) |
| the head, the phone's `cure.patch` (14:25), dock-frames' `cure-11.1.2.patch` (10:49, `src` and `tests`), the rows with `5-M-4.over-phone.patch` | every row with `git apply`, no stand-in; `4-M-5.patch` applies as it is | clean | 306 of 308; the two that fail (`springTokenMirror`) fail the same on that tree without the rows, since dock-frames' `scripts/` hunk is not in it | Chromium and WebKit: the builder's 13 cells, `sheet-390`, `sheet-heavy-390` and the eight held closes, against the same tree without the rows (`r6-pbase`); every cell holds on the first (`vcards-shrink-390`, the control, reads RED by design, as on the head) and reads RED on the second where the head does |
| the same with the phone's `slide.patch` (14:34) and `4-M-5.over-slide.patch` | every row; neither M-5 cut of round 5 applied over the slide, so its detent half is rebuilt there | clean | 291 of 292 (the one failure, with three suites that do not load, needs `demo/`, `scripts/` or `.published-roster`, which that scratch tree does not hold) | none |
| the head, repin-leave's `cure-release-11.1.2.patch` (14:02) | repin-leave's patch does not apply on the head (one hunk in `sheet/detents/use.ts`, after ports' early five), and over the phone it fails in `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue`, `SheetContent.vue` and `detents/use.ts` | not run | not run | not run |

So the tree these rows land on, with the three required lanes landed, does not exist yet: repin-leave has to be rebuilt over the head and the phone's cure first. Once it applies, M-5 and M-4 are read again over it in both engines before they leave review. If the phone lands before this lane, M-4 lands as its over-phone cut and M-5 as `4-M-5.patch`; if the slide lands on release/11.2.0 before M-5, M-5 lands as its over-slide cut.

## L9 (b): row 182 and rows 167 and 203

B13 lands first, on release/11.2.0; B4's row 182 (every script spring starts its clock on its first painted frame, in `useSpring.ts` and `useSpringMount.ts`) lands on release/11.1.2 later and is merged forward, as are rows 167 and 203 in `sheet/detents/use.ts`. The proposal stands from round 5: B4 resolves those forward merges, since its rows arrive second, on release/11.2.0 with M-5 in place. The witness is this lane's frame-clock tests (`tests/composables/useSpring.test.ts`, "the frame clock"; `tests/composables/useSpringMount.test.ts`; `tests/components/sheet/sheet-detent-clock.test.ts`), plus row 182's own two cells and rows 167's and 203's cells read on release/11.2.0. A start on the first painted frame and M-5's step compose: M-5 sets each loop's `last` at the time the spring was set going, and row 182 moves that time to the first painted frame.

## Not taken, and routed

- **D15's `detents.patch`** is not taken: atlas's (d) is not rooted, so under D15 it rides 11.2.1 unless the phone roots (d) by Dec 1 08:00.
- **A moving column's content mounting again**: `fit`'s doc and DESIGN §3.1 say so; keeping the content in place needs the clip in every cell at rest, which changes the markup at rest for every `fit` table, and is left for a later minor.
- **The cards' caption while they hold no rows** (the round-5 critic's note): the cards render `#caption` only with rows, since it names the table role the viewport carries only then. Routed to a later minor with the empty-state markup.
- **D7:** `fit` ships named in P5 with DESIGN §9's text unless the owner says otherwise by Dec 3. The P5 edit is a commit to the precepts repo and a submodule bump, which no brief owns; this lane writes only the text.
- **L5:** the Dialog's reduced fade keeps glass's shared 200 ms hold in 11.2.0 and moves with O-350 in 11.2.1. M-4 does not change it. The same layer runs M-1's ground, rule and tint on a zero clock under Reduce Motion, together with the row's tint, so they change in one frame there; that is O-350's shortfall too.
