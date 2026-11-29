# DataTable and Dialog for atlas: critique (O-429 GL-5 (a), (b), (d) and GL-10)

## Round 1, the SCI critic (2026-11-24): holds after fixes, three items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read `DESIGN.md`, `ROOT.md`, `NOTE-atlas.md`, `cure.patch`, `tools/harness/{probe.mjs,readings.mjs,build-tree.sh,serve.sh,app/*}`, glass's `data-table/`, `table/`, `dialog/`, `sheet/styles.css`, `useSpring.ts`, `useSpringMount.ts` and `exitClock.ts` on release/11.1.1, keyframes.js 6.0.0's `RAFPlayback.drive`, and atlas's `SourceDataBrowser.vue`, `DataDialog.vue` and `useVirtualWindow.ts` on lv-atlas (da0528f). No source on any branch was changed and nothing was staged.

What this seat ran:

- `git archive release/11.1.1` (now 14506233e; `src/`, `tests/` and `demo/` are identical to 48ab5d94e) into `trees/sci-base` and `trees/sci-cure`, `node_modules` linked. `cure.patch` applies with repository discovery off. On a copy of `design/atlas-rows-1112/trees/green` it fails only at `data-table/styles.css:69`, as ROOT §5 says.
- vitest, two workers. Cure: 21 files, 164 of 164. The cure's tests on 11.1.1's `src/`: 14 fail, exactly the 14 ROOT §5 lists. `vue-tsc --project tsconfig.src.json` on the cure: clean.
- Both demos built with the builder's page plus this seat's (`trees/sci-harness`, deleted after the run, see the end). Playwright's Chromium headless shell 149 and WebKit 26.5 (not Safari), headless, one browser per run, a context per cell, every run under `guarded`, WebKit under the exclusive lock. Load 27 to 41 during the runs.
- The builder's `probe.mjs`, unchanged, on both trees in both engines: the eight verdicts in ROOT §1 reproduce cell for cell (RED on 11.1.1, GREEN on the cure, `dialog-rm-1440` GREEN on both).
- This seat's cells: atlas's data view built the way the note tells atlas to build it (table and cards), a Dialog whose body mounts late, a Dialog whose origin is `document.body`, `fit` against a cell wider than its width, the stuck ground's pixels, a sized block host with a sibling, two unit probes.

### Verdict

The table half holds. The sticky header and first column, the card projection's role, `fit`, the caption and the row header all do what ROOT says, in both engines. atlas's table projection, rebuilt per the note's steps 1, 2, 3, 4 and 6 with atlas's virtualization CSS, works in both engines: the viewport is bounded, the window mounts 33 to 44 of 2,000 rows, `fit` shows 7 columns with no sideways scroll, the header sticks after 1,500 down, and without `fit` the first column sticks inside atlas's absolutely placed rows after 800 across. Two of the note's instructions fail when built (B-2, B-3). The Dialog meets every judged cell, but the cell does not judge the frame that breaks it (B-1).

### Blocking

**B-1. A long frame inside the entrance moves the plate hundreds of pixels in one frame.**

Claim: GL-10's "never a one-frame change"; ROOT §4 reports the largest judged step as 0.128 of the travel. The probe judges a step only when the frames on both sides are 34 ms or shorter, and lists the rest. That rule was set after the 17:28 runs read RED on a 0.47 step (ROOT §7).

Evidence: `?am=sci-heavy`, a 1440 Dialog grown from a 160 × 40 button, whose body mounts 100 ms after the click with a 90 ms task. This is what atlas's data view does on its first open: `DataDialog.vue` loads `SourceDataBrowser` with `defineAsyncComponent`, and the browser's setup walks every row for `figureKeys` and `figureCh`.

| run | largest step between two painted frames | the frames beside it |
| --- | --- | --- |
| Chromium cure | centre 180 px, width 90 px, opacity +0.26 (travel 705 px) | 58 and 42 ms |
| WebKit cure | centre 291 px, width 145 px, opacity +0.41 | 98 ms |
| Chromium 11.1.1, same page | centre 0 px, width 17 px of 512, opacity +0.65 | 75 ms |
| WebKit 11.1.1, same page | centre 0.3 px, width 5 px | 98 ms |

The cause is upstream of this lane and already present on 11.1.1: keyframes.js `RAFPlayback.drive` advances a spring by the raw frame difference with no bound, so 11.1.1's bloom also jumps in opacity beside a long frame. The cure's travel turns that into a jump of a third of the screen. glass's own exit clock already bounds this: `runExitClock` advances by at most one 60 Hz frame per frame.

The cure: bound the spring's per-frame advance the same way, at the root (`RAFPlayback.drive`, or glass's `useSpring` driving `tickDt` itself), so a long frame slows the entrance rather than skipping part of it. Holding the start until the plate's first paint, as the note suggests, does not reach a long frame in mid-entrance. The witness then judges every step, with an injected long task in the cell. Until then, the note's "the dialog still starts at the button and ends in place" understates what a reader will see on atlas's first open.

**B-2. The note's step 5 does not virtualize the cards: the card list shrinks to its viewport.**

Claim: NOTE step 5 and DESIGN §6.5, "`.data-table-card-list` takes the total size (`block-size: var(--source-total-size); position: relative`), and the cards take the same `getRowAttrs` transform as rows." ROOT §8 says atlas's virtualizer was not measured.

Evidence: `?am=sci-cards` at 390, a 344 px region, 300 rows of 20 columns, atlas's own `useVirtualWindow` (copied with only its import paths changed) reading `viewportRef`, `rowRef` into `observe`, atlas's row attrs, and the two rules the note gives. Both engines read the same:

| | card list block size | scroll height | after a 4,000 px wheel |
| --- | --- | --- | --- |
| the note's rules | 596 px (the viewport's) | 1,803 (the 4 mounted cards) | `scrollTop` 1,207, scroll height 3,156 |
| plus `flex: none` on the list | 23,718 px | 23,718 | `scrollTop` 4,000 |

`.data-table-card-list` is a flex item of the card viewport (`.data-table-cards`, a flex column with a definite size), so it takes the default `flex-shrink: 1`. A host's `block-size` loses to the shrink, and the scroll range is only the mounted window: the scrollbar shows the mounted cards alone, and End and Page Down stop short. No cards overlap (atlas's border-box measuring holds), and the cards abut (gap 0, the list's 0.5 rem gap no longer separates absolutely placed cards).

The cure: `flex: none` on `.data-table-card-list` in glass, since the list is the viewport's content and should never shrink inside it. Then re-read this cell, and tell atlas to keep its own space between cards.

**B-3. The note's step 7 grows the plate from the whole page when atlas has no opener.**

Claim: NOTE step 7, "make `opener` a `shallowRef` and pass `:origin="opener"` … You already capture the control that opened the view, and that's exactly what it wants." DESIGN §1 types `origin` as any `Element`, and `readOrigin` accepts any element of at least 1 × 1 px.

Evidence: atlas sets `opener = document.activeElement` in an immediate watch on `open`. On a deep-linked load (`?browse=` in the URL) nothing has focus, so `opener` is `document.body`. `?am=sci-body` passes `document.body` as the origin on a 3,000 px page. In both engines the plate's first frame is 1,440 × 3,032 at (0, 0) and it shrinks to 512 px. Chromium's largest step is 669 px of centre and 583 px of width in one frame, beside 100 and 109 ms frames; WebKit's is 128 px of centre. The close returns to the same page-sized rect. Safari on the Mac does not focus a button on a mouse click, so `activeElement` can be the body there too. That is not measured here: Playwright's WebKit did focus the clicked button.

The cure: the note tells atlas to hand `origin` the door's own element from its click (or `null` for a deep link or a history step), not `document.activeElement`. glass's `origin` doc should say it is the control that opened the dialog. A guard in `readOrigin` against `document.body` and `document.documentElement` is a contract check, not a fallback, and is the owner's call.

### Not blocking

- **`fit`'s promise.** `types.ts` says `fit` "folds the rest, so it never scrolls sideways", and DESIGN §3 says it holds "only when every column declares a `width`". Under glass's automatic table layout a cell wider than its width widens its column. `?am=sci-fitlong` (a 16rem lead with an unbreakable 70-character token) gives a 649 px lead, 7 columns counted at 256, and `scrollWidth` 1,244 against 1,202. atlas is safe, since its fixed layout, ellipsis and wrap-anywhere lead keep every cell inside its width. State the condition: every cell stays within its column's width.
- **The stuck ground is a different colour from the table.** Scrolled on a page, the stuck column and header read (253, 245, 236), `--card`, over a table whose plate reads (231, 220, 208) in Chromium and (231, 220, 209) in WebKit. At rest all three read (231, 220, 209). A lighter band appears while scrolling, on a fast tween. atlas already paints its sticky head with a `--card` mix, so its view is unaffected. Whether a page table's ground should be the plate composited over `--background` is a design question for the owner.
- **A sized block host with a sibling now scrolls twice.** `?am=sci-nested`: a 400 px host with `overflow: auto`, a 60 px heading and the table. On 11.1.1 the host scrolls 3,265 px once. On the cure the root takes 100 % of the host (`max-block-size: 100%`), so the host scrolls 60 px and the viewport scrolls 3,205 px inside it. The release note should say that a host with siblings gives the table a flex or grid row. gaggle's `SendsDrawer` (a side Sheet whose region is a flex column) shrinks the table to fit by reading, not measured. fourier's admin tables have unsized hosts and keep their layout.
- **`viewportRef` never hears `null` on unmount.** DESIGN §1 says it receives `null` "as it leaves". A unit probe reads the calls `[null, DIV]` and nothing after `unmount()`, because the watcher dies with the component's scope. This is harmless for atlas, whose virtualizer unmounts with the table. A host that keeps its virtualizer while the table leaves holds a detached element. Fix the code (clear in `onBeforeUnmount`) or the sentence.
- **The `sentinel` slot left three card states.** 11.1.1 rendered it after either projection in every state. The cure renders it only inside the card list, so the loading, error and empty cards drop it (unit probe: absent in the empty cards). The table projection keeps it in every state. No surveyed consumer uses the slot.
- **Step 1's mechanism.** The note says "the body's `minmax(0, 1fr)` row gives it its height". atlas's browser lost its fourth child at 8fbf8fe, so the DataTable lands in the third `auto` row and the `minmax(0, 1fr)` row is empty. It works anyway because the root's `min-block-size: 0` gives that auto row a base of 0, so it grows only into the free space (measured: a 442 px viewport in a 550 px section, both engines). The note should tell atlas to set `grid-template-rows: auto auto minmax(0, 1fr)`.
- **The panel row on a room-sized plate.** glass's spring table keeps `bloom` because "the fired deploy's rebound lands on a room-sized plate, where an intrinsic overshoot reads as wobble". atlas's plate is 1,248 × 828. From a 44 px dock seat, the panel's 4.2 % peak is about 50 px of width overshoot. The brief named the panel. This is a question for the owner after seeing atlas's real view, not a defect.
- **The cards at rest.** The card viewport's 0.25 rem inset moves every card 4 px in from where 11.1.1 drew it. DESIGN's "at rest nothing paints differently" is about the table and should say so.

### What holds

- The patch applies to release/11.1.1 and to the 11.1.2 tree except the one context hunk ROOT names. The unit RED and GREEN reproduce exactly, and `src` type-checks.
- The builder's eight cells reproduce in both engines.
- atlas's table projection works per steps 1 to 4 and 6, in both engines (above).
- Consumers: atlas production is on 10.1.2 and lv-atlas reads the cure only through the note. gaggle's `dashboard` (11.0.0, one selectable DataTable in a side Sheet) gains, by reading, a sticky header and an internal scroll. fourier (10.1.3, three responsive admin tables in unsized hosts) keeps its layout, and its cards gain the table role, which its own region label already covers. Home Assistant (11.1.0) imports `data-table.css` and renders no DataTable. value.js, keyframes.js and daraksha use neither DataTable nor `origin`. `useSpringMount`'s `preset` widened from a name to a getter, and the Sheet's static `"panel"` builds no second spring.
- The records and the patch's added lines pass the register lint, and no src comment carries an id.

### Housekeeping

This seat's trees (`trees/sci-base`, `sci-cure`, `sci-redtest`, `sci-1112`, `sci-harness`, `sci-data`, `sci-shots` and the logs beside them) are deleted after this record. It also created `tools/logs-sci/` by mistake. The directory is empty and untracked, and removing it was refused by the permission system, so it is left for the owner. The preview servers on 5391 and 5392 are stopped. `trees/critic-base` and `trees/critic-cure` belong to another seat and were not touched.

## Round 2, the SCI critic (2026-11-28): holds after fixes, three items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read the round-2 `DESIGN.md`, `ROOT.md`, `NOTE-atlas.md` and `cure.patch` in full, and the builder's harness (`probe.mjs`, `readings.mjs`, `app/Page.vue`, `run-round.sh`, `mkpatch.sh`) and data. On release/11.1.1 it read glass's `data-table/`, `table/`, `dialog/DialogContent.vue`, `sheet/SheetContent.vue` and `sheet/styles.css`, `_shared/overlay/leave-finished.ts`, `useSpring.ts`, `useSpringMount.ts`, `exitClock.ts` and `useResizeObserver`. It also read keyframes.js 6.0.0's `RAFPlayback` and `SpringProgress`. On lv-atlas (da0528f, unchanged since round 1) it read `DataDialog.vue`, `SourceDataBrowser.vue`, `data-view.ts`, `useVirtualWindow.ts` and `useViewParams`'s `popParam`. It read the DataTable, Dialog and spring sites in fourier, gaggle, value.js, keyframes.js, daraksha and Home Assistant. No file on any branch was changed and nothing was staged.

What this seat ran:

- **The base.** release/11.1.1 is now f60c3c6ea (a docs commit of 11:03 today). Its `src/`, `tests/`, `demo/` and `package.json` are identical to e12ad9f02, the commit the records cite. Two `git archive`s of it went into `trees/sci3-base` and `trees/sci3-cure`, with `node_modules` linked. `cure.patch` applies with repository discovery off.
- **11.1.2 first.** The 11.1.2 lane's `cure.patch` was rewritten at 19:53 on Nov 27, after ROOT §7's check. This seat applied the current one to a fresh archive first. Every hunk of this patch then applies except the ruler block at `data-table/styles.css:69`, as ROOT §7 says. The current 11.1.2 Sheet change caps the full rung under the top safe-area inset, which is 0 in a desktop context.
- **Unit tests**, vitest with two workers under the guard. On the cure, the five touched suites with the spring-adjacent ones (every dialog suite, the Sheet's motion, detents, gesture and focus return, the press springs, Timeline's contract and partition, GlassDock's motion parity and Skeleton): 20 files, 190 of 190. The cure's tests on 11.1.1's `src/`: 16 fail, exactly the 16 ROOT §5 names. The adjacent suites on 11.1.1: 17 files, 133 of 133. The overfit-structure and typed-track gates: 46 of 46 on both trees. `vue-tsc --project tsconfig.src.json` on the cure exits 0.
- **A unit probe of atlas's close** (`tools/harness-sci/atlas-close.test.ts`, run in this seat's trees only). It mounts atlas's structure: a `Dialog` whose content sits under `v-if` on the entry and whose `open` is `entry != null`. It closes the dialog the way atlas's popstate does.
- **The builder's data.** `readings.mjs` on `tools/data` prints every table in ROOT §1 to §4 as ROOT has it, except the bounds table, which ROOT writes by hand. Every verdict in ROOT §1 matches the data.
- **Browser runs: refused.** Both trees built. The first probe, in Chromium at 11:33, was refused by the guard for low disk (31 GB free at 11:27; browser runs resume above 60 GB). The chain stopped, and nothing was retried. This seat's trees are about 100 MB, so freeing them could not clear the flag. The disk read 40 GB at 11:38. The cells this seat built are kept in `tools/harness-sci/`:
  - atlas's dialog structure, plain and with the entry held until `leave-finished`;
  - `fit` across its mount, a column swap and a resize, read after each frame renders;
  - atlas's phone route, a bottom Sheet at detents [1], with atlas's virtualizer over 2,000 cards;
  - an open interrupted by a close and a reopen.
- **An earlier run of this seat** (2026-11-27, 20:25 to 21:57, `trees/sci2-*`) stopped before writing a record. Its data are cited below as leads only, and marked so. Its sampler reads in the rAF callback, before that frame's ResizeObserver delivery, so its first-frame readings are not counted here.

### Verdict

The round-1 blocking items are cured as DESIGN §8 says, read in the code and in unit tests:
- B-1 at the root: glass's own frame clock in `useSpring`. The unit test reads 97.4 against 20.2 on 11.1.1 and equal values on the cure, reproduced here.
- B-2 in glass: `.data-table-card-list { flex: none }`.
- B-3 in the contract and the note.

The table half holds in the code and in unit tests. Its browser cells rest on the builder's data and on round 1's reproduction of the cells that have not changed since. Three items block:
- **R2-1.** atlas's close never plays, so the dialog never returns to atlas's door.
- **R2-2.** `fit` folds a column in one frame.
- **R2-3.** This round's browser witnesses, the builder's and this seat's, are not reproduced.

### Blocking

**R2-1. atlas's close never plays, so the dialog never returns to the door.**

Claim: GL-10, "returns to the rect of the element that opened it". NOTE, "On close it shrinks back without overshoot, and its last frame before it leaves is under 5 % of the way from the button's box". The builder's witness keeps its `DialogContent` mounted; atlas does not.

Evidence: `DataDialog.vue` renders `<component :is="phone ? SheetContent : DialogContent" v-if="entry">` inside `<Dialog :open="open">`, with `open = computed(() => entry.value != null)`. The close calls `view.popParam("browse", …)`, which calls `history.back()`. The popstate clears `?browse=`, so `entry` goes null and `open` goes false in the same flush. The unit probe reads the same on the cure and on 11.1.1:

| structure | after the close's own tick |
| --- | --- |
| content under `v-if` on the entry (atlas today) | the plate is gone |
| the entry held until the content's `leave-finished` | the plate is mounted, closing, `inert` |

So the exit clock never runs, and no frame returns toward the door. The earlier run of this seat read the same in the browser (lead only):
- 0 close frames in all four runs of atlas's structure;
- 13 to 19 close frames with the entry held, the cure's last one 0.017 of the travel from the button in both engines.

The same structure cuts the Sheet's slide-out at 390, on 11.1.1 as well. With the note's steps as written, GL-10 cannot hold in atlas.

The cure is in the note, not in glass. Step 7 should also tell atlas two things:
- Render the view from the last entry until the content's `leave-finished`, so the title and the browser stay through the exit. DialogContent and SheetContent both emit it once their exit is done.
- Clear the held entry there.

The witness then rebuilds atlas's structure. The NOTE's close sentence should come from that cell, not from the always-mounted plate.

**R2-2. `fit` folds a column in one frame.**

Law: "nothing changes instantly, ever … height and width changes get no exemption" (the owner, 2026-11-12; motion-canon P0). DESIGN and ROOT do not mention how the fold moves.

Evidence, from the code: `useDataTableFit` returns `shown` as a slice of `columns`. DataTable renders `tableColumns` with `v-for`, with no transition between two states. When the viewport crosses a column's edge, that column's header and every row's cell leave in one render. The table is `w-full`, so it gives their width to the rest in the same frame. At the 7-to-6 edge of ROOT's test table (1,088 px), the 139 px column leaves and its 137 px is spread over six columns, so the lead goes from 256 to about 293 px.

Three things in atlas cross the edge: a window resize, atlas's plate width (`min(1248px, 100vw − 96px)`), and a grain switch that changes `figureCh`, which every figure column's `width` reads. The earlier run of this seat read that pop between two consecutive frames in both engines (lead only: 256 to 292.9 px). This seat did not measure it (R2-3).

The cure: tween the fold. The leaving column closes and fades on the fast clock while the others ease to their new widths, and an arriving column opens the same way. Otherwise the owner rules the fold an exception, and DESIGN says so.

**R2-3. This round's browser witnesses are not reproduced.**

The guard refused this seat's browser runs (above). So no cell of the builder's probe (13 cells, two engines) and none of this seat's was read in a browser this round. Round 1 reproduced round 1's eight cells. Not re-read since:
- B-1's heavy cells and the new step rule;
- B-2's `vcards` cell and its control;
- the deep cell;
- the cure's DialogContent changes since round 1 (the row read at each open, the frame clock).

**atlas's phone route**, unread by either seat. Here the note's step 5 puts the virtualized cards in a bottom Sheet at detents [1]. The builder's `vcards` host is a fixed 344 × 600 box. From the CSS, the detented region's `minmax(1lh, 1fr)` row gives the browser section a definite block size, and the note's `auto auto minmax(0, 1fr)` passes it to the DataTable. So the card viewport should be bounded and the virtual window small, but no run has shown it.

The cure: one run of `probe.mjs` and `tools/harness-sci/sci-probe.mjs` on both trees in both engines, once the guard admits browser runs. Until then the verdicts in ROOT §1 rest on the builder's runs alone.

### Not blocking

- **The note's step 1 orphans atlas's rules.** Every rule of atlas's table layout is written under the wrapper that step 1 removes. `.source-browser__viewport :deep(…)` supplies:
  - the rows' absolute placement;
  - `tbody`'s `display: block` and total size;
  - `display: table` on `thead` and on each row;
  - the fixed layout and the cell padding;
  - the ellipsis and the figure alignment;
  - the phone's cell size and the focus outline.

  Step 6 keeps the virtualization layout but does not say the selectors must move. Tell atlas to re-root them on `.source-browser`.
- **atlas's explicit column count.** atlas passes `:aria-col-count="shownColumns.length"`, which overrides glass's count of the shown columns. With `fit`, the grid announces columns that never render and carry no `aria-colindex`. The note should tell atlas to drop it.
- **`fold` carries stale columns.** It emits only when the set of folded keys changes. atlas re-declares its columns when the units choice changes (DataDialog's comment), with the same keys. A disclosure built from the emitted objects then keeps the old labels and formatters. Either emit keys, or say in the doc that a host maps the keys to its current columns.
- **The note's WebKit sentence.** It says "WebKit's ARIA snapshot reads the same tree". The snapshot is Playwright's own computation from the page's roles, run in WebKit, not WebKit's accessibility tree, as ROOT §3 says. The brief asked for the role from the accessibility tree in both engines. WebKit's tree is out of reach under the machine law (no Safari automation), and the note should say what was read.
- **The frame clock under power saving.** Wherever frames come at 30 Hz, the bound runs every `useSpring` at half its clock: the press springs, the Dialog's and the Sheet's mounts, and Timeline. A loaded machine is one case. A browser's power-saving mode is a commoner one: iOS Safari's Low Power Mode caps animation frames at 30 Hz (not measured here). DESIGN §9's question should name it.
- **A content-sized Dialog whose body arrives late.** The frame scales the plate's live layout box by `1 − p + (wₒ/wᵣ)·p`, and the ResizeObserver only moves the rest target. A late body that adds Δh to a plate with no fixed size makes the visible height jump by (1 − p)·Δh in that frame, on both trees (by about Δh on 11.1.1). atlas's plate has a fixed size, so atlas is unaffected. The earlier run of this seat read a 420 px late body as one frame of 375 to 393 px of height on the cure and 429 to 430 px on 11.1.1 (lead only). DESIGN §5.2's "a ResizeObserver keeps that box" is about the target. DESIGN should say that GL-10's "never a one-frame change" holds only for a plate whose size is fixed during the motion, or the plate's size should tween.
- **A host with only a `max-block-size`.** The root's `max-block-size: 100%` of an indefinite height is `none`. So a host capped with `max-height` alone, as atlas's wrapper is today, gets a table as tall as its rows, scrolled by the host, with no stuck header. The release note should tell hosts to cap the DataTable itself.
- **The card markup.** The cards' `dl`, `dt`, `dd` and `.data-table-card-header` are gone. fourier's `f-w14-uia.spec.ts:475` reads `.data-table-card-title, dd`, so on the minor it would find no values. The release note should name the markup change.

### What holds

- The patch applies to release/11.1.1 (f60c3c6ea). On top of the current 11.1.2 patch it applies except the ruler hunk.
- The unit RED and GREEN reproduce exactly, the adjacent spring suites pass on both trees, and `src` type-checks.
- **B-1 at the root.** `useSpring`'s own loop keeps the engine's lifecycle: a re-seat starts it, and settling, `snap`, `reset` and dispose stop it. The engine's own `reset` also stopped its loop. `RAFPlayback`'s constructor touches no browser global.
- ROOT's tables match the builder's data, cell for cell.
- The patch's added lines and the records pass the register lint, and no src comment carries an id.
- **Consumers.**
  - atlas production is on 10.1.2 (`sp-integ-glass`), and lv-atlas installs 10.1.2. atlas takes the minor only through the note, and the doors the note names exist as named.
  - gaggle's `SendsDrawer` is a side Sheet whose region is a flex column; from the CSS, the table shrinks to fit it.
  - fourier's admin tables sit in unsized hosts and keep their layout (see the e2e selector above).
  - Home Assistant renders no DataTable.
  - value.js, keyframes.js and daraksha use no DataTable, no `origin` and no `useSpring`; keyframes.js names `useSpringMount` only in comments.

### Housekeeping

This seat's trees (`trees/sci3-base`, `sci3-cure`, `sci3-redtest`, `sci3-1112`, `sci3-harness`, `sci3-data`, `sci3-logs`) are deleted after this record. Its witness files are kept in `tools/harness-sci/` for R2-3's run. No server or browser of this seat is running. The earlier run's trees (`trees/sci2-*`, about 60 MB) and `trees/critic-*` belong to other sessions and were not touched. Nothing was staged or committed.

## Round 3, the SCI critic (2026-11-28): holds after fixes, four items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read round 3's `DESIGN.md`, `ROOT.md`, `NOTE-atlas.md` and `cure.patch` in full, the two earlier critiques above, and `tools/harness-r3/` (`R3Page.vue`, `r3-probe.mjs`, `r3-read.mjs`, `r3-round.sh`) and `tools/harness-sci/`. On release/11.1.1 it read `sheet/SheetContent.vue`, `sheet/detents/use.ts`, `table/Table.vue`, `table/styles.css` and glass's typography tokens. It read the motion canon's P0, P5 and P6 (`docs/precepts/motion-canon.md`) and the BM study's §4.2. In atlas it read `DataDialog.vue`, `SourceDataBrowser.vue`, `data-view.ts`, `PlateTable.vue`, `DataViewerRoute.vue`, `focus-return.ts`, `DataDialog.browser.spec.ts` and `scripts/box-identity/` on lv-atlas (da0528f) and on the newest atlas line, `u/n30-atlas` (f59768c, today 14:16, 82 commits ahead of da0528f). It read the DataTable, Dialog and spring sites of fourier, gaggle, value.js, keyframes.js, daraksha and Home Assistant. No file on any branch was changed, and nothing was staged or committed.

What this seat ran:

- **The base.** release/11.1.1 at 82d8691c8. Two `git archive`s went into `trees/sci4-base` and `trees/sci4-cure` (each archive carried the 6.8 GB `docs/`, deleted at once and logged), with `node_modules` linked. `cure.patch` (sha256 bc46244a…f91b) applies with repository discovery off, and the cure tree's `src/` and `tests/` equal `r3-cure`'s byte for byte. On a third copy with the 11.1.2 lane's patch applied first (sha256 9d1cd427…, unchanged since ROOT §7 read it), every hunk applies except `data-table/styles.css:69`, as ROOT says.
- **Unit tests**, vitest with two workers under the guard, over ROOT §6's 24 suites. The cure: 24 files, 254 of 254. The cure's tests on 11.1.1's `src`: the same 18 fail, and the 9 held-close tests pass.
- **Browser runs**, all under `guarded`, Playwright's Chromium headless shell 149.0.7827.55, one browser per run, a new context per cell, closed in `finally`. The builder's `r3-probe.mjs` on both trees; the round-2 critic's `sci-probe.mjs` on both trees; the builder's `probe.mjs` on both trees; and this seat's cells (`tools/harness-sci4/`) on the cure. The WebKit leg (WebKit 26.5) ran on the cure only, each step under the exclusive lock, which it waited for behind other sessions' WebKit runs for up to 15 minutes a step: this seat's cells, the round-2 critic's cells, `r3-probe.mjs` and `probe.mjs`, all four complete. For WebKit on 11.1.1 this seat reads the builder's files. Nothing was refused.

### Verdict

R2-1's glass part holds and its cure is in the note. R2-2 is cured in glass in Chromium: the fold tweens, the boxes at rest equal round 2's, and this seat could not break the motion from a reversal or a grain switch mid-fold. R2-3 ran. Four items block:

- **R3-1.** On atlas's phone route the Sheet's rise moves 428 px in one painted frame on the cure, and shows the table for that frame.
- **R3-2.** On the cure, Chromium paints the plate's grow from its door at about 16 frames a second, where 11.1.1 paints its bloom at 120 on the same machine in the same minutes. The record puts it down to the shared machine.
- **R3-3.** The fold is a per-frame custom-property layout animation, which P5 forbids, and DESIGN §3.1 says P5 allows it.
- **R3-4.** In WebKit a grain switch can paint the new declared widths raw for one frame, and the next frame puts them back.

### Reproduced

- **R2-1, atlas's close.** `r3-probe.mjs` in Chromium on both trees: every verdict as ROOT §3 has it. The plain structure loses the plate in the close's own flush, on both trees, at 1440 and in the Sheet (UNMOUNTS-IN-TICK). Held, the cure returns to the door on all four routes: 15 to 17 moving frames, the last at 0.020 to 0.045 of the way from the button, the worst step 0.993 to 0.994 of the exit clock's bound. The note's "within 4 % of the way" should read 5 %, since the last frame's share depends on frame timing. 11.1.1's held dialog closes in place and is RED; the held Sheet slides to the screen's foot on both trees. `leave-finished` fires once on every route, and `?browse=` is gone after.
- **The note's code shape against atlas's file.** `title`, `binding`, `selection` and `entry` exist under those names in `DataDialog.vue` on both atlas lines. The template also reads `dataset` and `feedFailed`, which change under the leaving plate only in the screen-reader description. `SourceDataBrowser`'s `grain` watch (`watch(() => view.param("grain"), …)`, the one that calls `selectContextualDefault`) is the one the note's guard line belongs in, and with it no watch writes to the address while the plate leaves.
- **R2-2, the fold.** `r3-probe.mjs` in Chromium: every phase holds on the cure and fails on 11.1.1, as ROOT §4 says. Moving 547 to 595 ms (112 and 147 ms under reduced motion), the column leaving at 0.03 to 1.22 px and opacity 0 to 0.01, no overflow, the step nearest its allowance 0.837. The boxes at rest, against the builder's round-2 files: every header and row box equal to 0.00 px in every phase and cell, the folded keys the same. atlas's virtualizer total ends 22 px from round 2's after the fold, the grain fold and the grain return (13,203 against 13,181; 13,247 against 13,225; 13,291 against 13,269), as ROOT says.
- **This seat's fold cells** (`s4-probe.mjs`, glass's own layout, 1,100 px host):
  - A reversal: 1,100 to 1,088, back to 1,100 after 150 ms, to 1,088 after 150 ms more. The column turns from where it stands (38.3 px and opacity 0.25 to 96 px and 0.65), no overflow, no cut, at most 14.8 px a frame off the host's frames.
  - A grain switch 120 ms into a fold (every figure column 139 to 150 px), then both reversed in one step. No overflow, no cut, at most 12.6 and 17.2 px a frame. The folding column keeps closing while the others ease.
  - In WebKit (26.5) the same cells hold no overflow, and the reversal and the return stay within the builder's allowance (0.733 to 0.927). One step at the start of a fold reads 1.092 of it: the folding column loses 22.45 px across one 43 ms frame, before the grain switch lands, where the builder's runs read at most 0.932. It is not a cut, so it does not block, but ROOT §4's "no step between two painted frames is larger than the spring moves in the frames it spans" does not hold in every WebKit run.
  - A 400 px step (1,100 to 700 px, 7 columns to 4) and back. No overflow, and every column leaves at 0 px and opacity 0. But in the host's own frame the room clamp gives the first folding column 27 px and the second and third 0 px, at opacity 1. Two 140 px columns vanish in that frame, and their fade then plays on columns 0 px wide. DESIGN §3.1's "a column that folds because the viewport narrowed starts at that room, which is the width it already had, so its first frame continues the last" holds for one column, not for a step that folds several. The host's step is the host's, so this does not block; DESIGN should say what such a step does. On the return the three columns open together, and the lead narrows by up to 21.5 px a frame, continuously.
- **The note's `ch` widths in atlas's layout** (`s4-ch`: atlas's per-row fixed tables, the note's step 3 widths at `figureCh` 18 and 8). In IBM Plex Sans, atlas's face, `1ch` is 9.84 px at 400, tabular 400, 500 and 600, and every head cell sits over its body cells to 0 px, in both engines. In glass's default face, Plus Jakarta Sans, the head (500) and the body (400, tabular) differ in `1ch`, and the head cells sit up to 2.36 px off the rows. atlas is safe; the note's step 3 holds while the head and body faces share their digit width, and it could say so.
- **atlas's phone route** (`sci-sheet`), and the critic's other cells: below.
- **The builder's 13 cells** (`probe.mjs`, unchanged) in Chromium: every verdict as ROOT §1 has it, RED on 11.1.1 and GREEN on the cure, `vcards-shrink-390` RED on both (the control), and `dialog-deep-1440` and `dialog-rm-1440` GREEN on both. B-1's heavy cells: the cure's worst open step is 0.919 of its bound (77.1 px of centre across 85.7 ms) at 1440 and 0.775 at 390, its worst close step 0.993 and 0.973; 11.1.1's open at 1440 reaches 1.410. B-2: the virtualized cards keep 32,850 px of range and a 4,000 px wheel lands at 4,000 with rows 8 to 12 mounted; the control's range is 3,912 and it stops at 1,632. In WebKit on the cure every verdict is the same, B-2's readings equal Chromium's, and the heavy open's worst step is 0.976 at 1440 and 0.937 at 390.

### Blocking

**R3-1. On atlas's phone route the Sheet's rise moves 428 px in one painted frame on the cure, and shows the table for that frame.**

Claim: DESIGN §5.3, "no painted frame moves a surface further than one 60 Hz frame of its spring can, whatever the frame's length"; NOTE, "glass's springs now advance by at most one 60 Hz frame per frame, so a stall slows the motion instead of skipping part of it". The owner's law (P0): nothing teleports.

Evidence: `sci-sheet` at 390 × 844, the Sheet's top on each frame after its rendering update:

| run | the Sheet's top, ms from load | largest step in one painted frame |
| --- | --- | --- |
| Chromium cure, this seat | 821 @213 (table), 393 @309 (table), 311 @330 (cards), 193 @367, 162 @380, 62 @442 … | 428 px across 96 ms |
| Chromium cure, the builder's file | 821 @217 (table), 395 @312 (table), 283 @341 (cards) … | 427 px across 96 ms |
| WebKit cure, this seat | 821 @390 (table), 415 @481 (table), 249 @525 (cards), 50 @632 … | 406 px across 91 ms, then 199 px across 107 ms |
| WebKit cure, the builder's file | 821 @387, 465 @467, 307 @505, 79 @602 … | 356 px across 80 ms, then 228 px across 97 ms |
| Chromium 11.1.1, this seat | 747 @214, 713 @222, 676 @230 … every 8 ms | 42 px |
| WebKit 11.1.1, the builder's file | 821 @282, 784 @294 … every 10 to 18 ms | 79 px |

- **The jump.** A detented Sheet (atlas's, at detents [1]) is not driven by `useSpringMount`. `SheetContent` hands it to its own engine, `sheet/detents/use.ts`, which calls `SpringProgress.play(onFrame)` (line 204), keyframes.js's loop with no bound. DESIGN §1 says so ("Springs that drive `SpringProgress` directly (the Sheet's detents …) are unchanged"). So B-1's cure does not reach the surface atlas opens at 390. The note's sentence about glass's springs is true of the Dialog at 1440 and untrue of the Sheet.
- **The long frames come with the route the note builds.** In the frame it mounts, the Sheet lays its content out at 898 px. The DataTable renders the table, atlas's virtualizer mounts 40 rows, and the projection swaps to the cards a frame later, in the frame that logs the ResizeObserver loop notice (ROOT §5, DESIGN §9). On 11.1.1 the same page mounts no rows (its virtualizer gets no viewport) and paints every 8 ms, so this cell cannot say how long atlas's frames are today. A first open also loads `SourceDataBrowser` and walks every row (B-1's heavy case), which this cell does not include.
- **The table is on screen.** The second table frame is painted with the Sheet's top at 393, so the table projection (five columns at 390 px, 33 rows mounted) fills the lower third of the screen for 96 ms, and the cards replace it in one frame. ROOT §5 counts the two table frames and DESIGN §9 asks the owner which cure to build, but neither reports the jump, and the frame the table shows in is the 96 ms one.
- **The loop notice counts in atlas.** This seat's WebKit run caught it on the page ("ResizeObserver loop completed with undelivered notifications."). atlas treats "ResizeObserver loop completed with undelivered notifications" as a page error: `frame-coalesce.ts`, `useFrameSize.ts`, `useVirtualWindow.ts:156` and `StoryCard.vue:99` each remove one, and its box-identity runner records page errors (`lib.mjs:47`).

The cure, at the root: bound the detent engine's frame clock as `useSpring`'s now is (it can step its `SpringProgress` by at most `FRAME_MS` per frame, as `useSpring` and the fold do), and pick the projection before the first paint, so the phone route never paints the table and never trips the loop. Then re-read `sci-sheet` in both engines, judging every step of the rise against one 60 Hz frame of the detent rows, with B-1's heavy body in the cell. Until then the note should not tell atlas that a stall slows the Sheet.

**R3-2. On the cure, Chromium paints the plate's grow from its door at about 16 frames a second, where 11.1.1 paints its bloom at 120.**

Claim: ROOT §1, "The machine was shared … In the Dialog cells Chromium often painted 10 to 20 frames a second"; ROOT §2, "Where frames are slow, the spring runs slower: Chromium took 3.0 s for the entrance on atlas's plate"; NOTE, "on a busy machine painting 10 to 20 frames a second, the opening took about 3 s instead of 0.8 s".

Evidence: the gaps between painted frames while the plate moves, Chromium headless shell, both trees served side by side and probed minutes apart:

| cell | 11.1.1 | the cure |
| --- | --- | --- |
| `sci-atlas-hold` (atlas's 1,248 × 828 plate), this seat | median 8.1 ms; open steady by 1.0 s (the probe's floor) | median 58 ms while moving, 15 ms at rest; open steady at 3.5 s |
| `sci-atlas`, this seat | median 7.9 ms | median 59 ms; 3.5 s |
| `sci-atlas`, the builder's files | median 8.6 ms | median 65 ms; 3.5 s |
| `dialog-1440` (512 × 132 plate), the builder's file | 20 frames in 341 ms | 49 frames in 1,737 ms (35 ms a frame) |
| `dialog-1440`, this seat | 16 frames in 328 ms | 48 frames in 1,903 ms, 30 frames over 34 ms |
| `dialog-1440`, WebKit: the builder's files, this seat's cure | 20 frames in 298 ms | 45 frames in 689 ms; this seat 46 in 667 ms, none over 34 ms |
| `dialog-heavy-1440`, the builder's file | 7 frames in 493 ms | 50 frames in 2,962 ms |
| `dialog-heavy-1440`, this seat (frames over 34 ms in the open) | 9 | 42 |
| `dialog-390` (350 × 132), the builder's file | 30 frames in 296 ms | 56 frames in 592 ms |
| `sci-atlas`, WebKit, the builder's files | median 15 ms | median 15 ms |
| `sci-atlas-hold`, WebKit, this seat | | median 15 ms while moving; open steady by 1.0 s |

The machine was the same for both trees, and 11.1.1 painted its bloom every 8 ms while the cure painted its grow every 58. So the slow frames are the cure's grow in Chromium, not the machine's. The likeliest cause is the frame itself: it scales atlas's plate from 0.13 by 0.05 to 1 on an anisotropic `transform` written from script every frame, and a shell that rasters in software pays for each new scale. WebKit shows no difference. Whether GPU-backed Chrome pays the same is unread (the machine law allows full Chrome for Testing for a named GPU witness). With the frame clock bounded, every slow frame lengthens the grow, so atlas's plain open took 3.5 s here.

The cure: read the grow on the GPU lane, and correct ROOT §1, §2 and the note, which tell atlas it was the machine. If Chromium still re-rasters each frame there, make the grow cheap before it ships (one fixed raster scale through the motion, for example `will-change: transform` on the plate while it moves), and re-read the 1440 cells.

**R3-3. The fold is a per-frame custom-property layout animation, which P5 forbids, and DESIGN §3.1 says P5 allows it.**

Law: P5 (`motion-canon.md:185-249`, the BM study ratified 2026-11-23, O-426, choice 4 B): "Nothing writes a custom property per frame to drive motion"; "Layout properties never animate — `width`/`height`/`inline-size`/`block-size` …, `padding`/`margin`, … `border-*-width`". Its one exception is a discrete reclaim "named on the gate's narrow audited allowlist with its rationale, never a silent escape". The owner's own exceptions (the menu's grow, the dock's fusion layer) are named in P5 with their selector and length, and the fusion layer's "cost per frame is read before it ships".

Evidence: DESIGN §3.1, "Each frame writes, on the viewport, one set of custom properties per moving column: its width, the factor that scales its inline padding and borders, and its opacity". `useDataTableFit.paint()` sets `--data-table-fold-N`, `-r` and `-o` on the viewport on every frame of a `RAFPlayback` loop, and every cell of the column reads them into `inline-size`, `padding-inline-*`, `border-inline-*-width` and `opacity`. DESIGN §3.1's "The canon" cites only the reclaim clause. The gate P5 names, `scripts/proof-no-layout-animation.mjs`, does not exist on release/11.1.1, so there is no allowlist to name the fold on, and P5 does not name it. The patch touches no canon file.

The orchestrator ruled that the fold tweens, with no exception, so the motion stands. Its delivery is the question. Either the owner names the fold in P5 as a third exception (its selector, `.data-table-fold` or `[data-fit]`, its length of about 0.6 s, and its cost per frame read in WebKit; the builder's files already show WebKit painting the fold with a 16 ms median, against 15 ms at rest), or the fold moves to a delivery P5 allows. DESIGN §3.1 and §9 should state the conflict and put it to the owner, not claim the fold conforms.

**R3-4. In WebKit a grain switch can paint the new declared widths raw for one frame, and the next frame puts them back.**

Claim: DESIGN §3.1, "So in the frame the host re-declares, no width moves"; ROOT's verdict, "In the grain switch's own frame no width moves (0 to 0.25 px)". The owner's law (P0).

Evidence: `r3-probe.mjs`, `fold-grain-1440`, the return (every figure column 150 to 138 px at 1,088 px, so 6 columns become 7), WebKit 26.5, this seat's run, each frame after its rendering update:

```
  0 ms  6 columns  276.88 | 162.23 × 5            before
 14 ms  6 columns  294.44 | 158.72 × 5            the switch's frame: the lead +17.56 px, each figure column −3.51 px
 39 ms  7 columns  276.88 | 162.23 × 5 | 0, o 0   back where they were; the returning column enters
135 ms  7 columns  275.83 | 160.97 × 5 | 7.38, o 0.05   the ease and the return run from there
```

The builder's reader rates the phase "held": it reports the switch's frame apart (17.56 px) without judging it, and the step back, 17.56 px, falls inside one frame's allowance (0.137 × 162.23 + 0.5 = 22.7 px). The builder's two WebKit runs read 0 and 0.25 px in that frame, and this seat's `fold-atlas` grain return reads 0.25. So the frame depends on when WebKit delivers the ruler's ResizeObserver report: the fit learns of a re-declared width only from that report (`onResize` sets the ease's start), and when the report lands after the switch's frame has painted, the cells paint at the raw new width under the old count. A grain switch on atlas in Safari can show that flash: the lead out 17.6 px and back.

The cure, at the root: start the ease in the flush that re-declares the widths, not in the ruler's report (hold each re-declared column at its last measured width from the moment its `width` changes, and let the report supply only the target and the count). Then read the grain cells in WebKit several times over, judging the switch's frame and the one after it.

### Not blocking

- **The note is written against da0528f; atlas has moved.** On `u/n30-atlas` (today 14:16) `DataDialog` keeps its opener as `rememberFocus(document.activeElement)` and returns focus through `returnFocus` (MP-64, A-5 and A-8: a hidden or redrawn opener is found again). The note's "the same element can serve your focus return" would undo that if atlas took it literally. Tell atlas to hand `rememberFocus` the door's element and keep `returnFocus`. The doors the note names exist as named on both lines.
- **atlas's spec.** `DataDialog.browser.spec.ts` waits 2 s for the dialog to leave after Escape and then reads focus. With the held view the plate leaves when its exit ends, on a clock that slows with slow frames (R3-2), so the note could tell atlas that its wait now covers the exit.
- **atlas's other DataTables.** No record reads `PlateTable.vue` or `DataViewerRoute.vue`, which take the minor too. By reading: `PlateTable` already does what the cure does, with its own unlayered rules (flex column, `max-block-size: 100%`, the sticky head and key column on `--card`), and keeps its layout; while scrolled it gains glass's inset rules in `--border` under its head and beside its key column, where its own grid is `--viz-grid`. `DataViewerRoute` keeps the wrapper the note removes from `SourceDataBrowser` (`overflow: auto`, `max-block-size: min(40rem, 70vh)`): the host DESIGN §1 says gets no stuck header, on 11.1.1 as on the minor. The note's steps 1 and 2 would cure it the same way.
- **`check:boxes`.** atlas's `origin/master` (e46ec71, July, glass 6.0.0) has no data view, so the brief's "at atlas's origin/master" cannot be read; the live lines are local branches. On both live lines atlas pins glass ^10.1.0, so its suite cannot run against the cure until atlas takes 11.x, and its routes (`/`, `/sci`, …) never open the data view; its hover runner allows a transform on the pressed element, which is all the frame clock changes. ROOT §9's reason ("its data view never opened in a run here") should be these.
- **The drag's return in WebKit.** The builder's reader rates this seat's WebKit `fold-drag` return FAILS: the returning column's first read frame is at 7.86 px and opacity 0.05. The frame count jumps by two across that 105 ms gap, so the arrival frame went unread, and 7.86 px at 0.05 is the arrival's second frame (Chromium reads 0.08 then 7.98). Not a defect, but WebKit's late reads make the verdict depend on the run.
- **The drag judge.** `judgeFold` leaves out every step in which the host's width changed. In `fold-drag` the host changes on almost every frame, so that phase's verdict rests on its overflow and vanish checks; its "step nearest the allowance" is read from the frames after the drag.
- **gaggle.** gaggle's `origin/master` is from May; its live branches (`tranche-c`, `site-redesign`, today) hold about 60 DataTable sites, at least 16 of them `responsive`, on glass 11.1.0. Its card selectors (`.data-table-card`, `.data-table-card-fields`, `-title`, `-value`) still match the new markup by name. Whether any sits in a sized host with siblings, which now scrolls twice, is unread. fourier's `dd` selector stands as round 2 found it. value.js, keyframes.js, daraksha and Home Assistant (each at its `origin/master`) carry no DataTable, `useSpring` or Dialog `origin` in source; keyframes.js names `useSpringMount` only in comments.
- **The virtualizer frames.** 1 to 5 frames of each motion show a row overlapping its neighbour or a gap of a line in atlas's virtualizer, against 0 to 2 for the fold in one frame (ROOT §4, reproduced). atlas's `useVirtualWindow` commits a frame's sizes on the next frame (`useVirtualWindow.ts:156`) to avoid the loop error, so the gap is atlas's; the note says what it will see.

### Housekeeping

- This seat's harness is `tools/harness-sci4/` (`S4Page.vue`, `entry.ts`, `s4-probe.mjs`, `s4-read.mjs`, `s4-round.sh`, which assembles the builder's and the round-2 critic's harness beside it). Its readings are in `tools/data-sci4/` and its logs in `tools/logs-sci4/`.
- `s4-chromium-cure-chainA.json` is a first run of this seat's cells on a page that padded every figure to 17 digits and left glass's head cells in its default face. Its fold cells overflow for that reason, and its `ch` cells are where the 2.36 px offset in Plus Jakarta Sans was first read. The page was fixed and the cells re-run; the WebKit step queued for the faulty page was stopped before it ran.
- The trees `trees/sci4-base`, `sci4-cure`, `sci4-harness`, `sci4-data`, `sci4-logs`, `sci4-redtest` and `sci4-1112` are deleted, and each deletion, with the two `docs/` folders, has a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Both servers stopped with the chain, and ports 5395 and 5396 are free.

## Round 4, the SCI critic (2026-11-28): holds after fixes, three items blocking

Seat: claude-opus-5-5, asserted from its own system identity. It read round 4's `DESIGN.md`, `ROOT.md`, `NOTE-atlas.md` and `cure.patch` in full, the three critiques above, and `tools/harness-r4/` (`R4Page.vue`, `r4-probe.mjs`, `r4-read.mjs`, `judge-fold.mjs`, `r4-round.sh`, `chains.sh`). On release/11.1.1 with the patch it read `useDataTableFit.ts`, `useDataTableResponsive.ts`, `DataTable.vue`, `data-table/styles.css`, `DialogContent.vue`, `sheet/detents/use.ts`, `useSpring.ts`, `useSpringMount.ts`, `exitClock.ts` and the motion canon's P0, P5 and P6, and keyframes.js 6.0.0's `RAFPlayback` and `SpringProgress`. It read atlas's `origin/master` (lv-atlas e46ec71, July; sci-report bbcbd503, September), both without a data view, and the newest atlas line (`u/n30-atlas`, f59768c, unchanged since round 3), and the DataTable, Dialog and spring sites of fourier, gaggle, value.js, keyframes.js, daraksha and Home Assistant at their `origin/master`. No file on any branch was changed, and nothing was staged or committed.

What this seat ran:

- **The base.** release/11.1.1 at 82d8691c8; its `src/`, `tests/`, `demo/` and `package.json` equal f4a6ccaca's. Two `git archive`s without `docs/` went into `trees/sci5-base` and `trees/sci5-cure`, `node_modules` linked. `cure.patch` (sha256 c54d191b…192c) applies with repository discovery off. On a third archive with the 11.1.2 lane's patch applied first (sha256 b66d6735…357f, unchanged since 16:32), every hunk applies except hunk 4 of `data-table/styles.css`, as ROOT §7 says.
- **Unit tests**, vitest with two workers under the guard, over 60 suites: the builder's 28 and every other suite that imports a changed module (the dock's suites, the press springs, Timeline, the Sheet's graded edge, the select's sheet plate, `table.contract`, the scroll rim, the a11y sweeps and the demo's nav landmark). The cure: 60 files, 552 tests pass (one expected failure, one skipped). The cure's tests on 11.1.1's `src`: 23 fail in 6 files, the 23 ROOT §6 names. `vue-tsc -p tsconfig.src.json` on the cure exits 0.
- **Browser runs**, under `guarded`, Playwright 1.61.1: Chromium's headless shell in the software lane and on the GPU lane (`--use-angle=metal`, its renderer "ANGLE Metal Renderer: Apple M5 Max"), and WebKit 26.5 under the exclusive lock. One browser per run, a new context per cell, both closed in `finally`. Both trees built with `tools/harness/build-tree.sh` and the builder's pages, served on 5411 and 5412. The cells: the builder's `r4-probe.mjs` (the heavy phone route on both trees, the grain switch with the report a frame late, the fold's frame time), round 3's fold cells with each frame's cost kept (`r3-probe-rc.mjs`, a one-line change of round 3's probe), and this seat's blur probe (`s5-blur.mjs`). The harness is `tools/harness-sci5/`, its readings `tools/data-sci5/`, its logs `tools/logs-sci5/`.
- **A refusal.** The last step, round 3's reduced-motion fold in WebKit with each frame's cost, was REFUSED by the guard at 21:15: the kernel zone `data.kalloc.1024` stood at 16.14M. This seat ran nothing after it. The owner should reboot the Mac before the next browser run. Earlier, the first chain's WebKit step waited 12 minutes for the lock and this seat stopped it to run Chromium first; it ran in the second chain.

### Verdict

R3-1 and R3-4 are cured at their roots and reproduce in both engines. R2-2's fold holds in both engines, and R2-1 holds in the code and the unit tests (this seat did not run atlas's close again). R3-3 is put to the owner as the round-3 critic asked, but with the wrong numbers. Three items block:

- **R4-1.** In Chromium the plate's new layer (R3-2's cure) draws it blurred through the last part of its grow wherever a CSS pixel is one or 1.25 device pixels, and sharpens it in one frame at rest. It buys nothing on a GPU.
- **R4-2.** The fold's cost per frame, which DESIGN §9 asks the owner to write into P5, is read off the spring's sub-pixel tail. While a column visibly moves, WebKit spends 13 to 20 ms of main-thread time per frame on glass's 120-row table, not 1.
- **R4-3.** Under Reduce Motion the fold takes 0.7 to 1.2 s in WebKit, in six or seven painted steps 90 to 310 ms apart, in the three WebKit runs on record. The note tells atlas 120 ms, and P6 gives a fade 150 ms or less.

### Blocking

**R4-1. In Chromium the plate's new layer draws it blurred through the last part of its grow on a one- or 1.25-pixel display, and sharpens it in one frame at rest.**

Claim: DESIGN §5.2, "Chromium then rasters the plate as it first paints and draws the motion from that raster … The plate at rest paints as it did"; ROOT's verdict on R3-2; NOTE, "The plate now gets its own layer while it moves". The owner's law (P0): nothing changes between two frames; GL-10: the plate grows from its door.

Evidence: `s5-blur.mjs` opens the plate from its door, stops the page's animation frames once the plate's x scale reaches a stop (`requestAnimationFrame` queues every callback from then on, so the spring and the frame it writes hold still while the compositor goes on), and takes the plate at that one frame three ways: as the cure draws it (with `will-change: transform`), with the hint set aside, and with the hint set aside and the transform nudged by a part in 10⁴ so the layer is drawn again at the frame's own scale (the third is the reference: on the one-pixel cells the second matches it within 0.05, and at 2 setting the hint aside draws nothing again). Sharpness is the mean squared Laplacian of the luminance over the plate's box, as a share of the reference's. Chromium's GPU lane, the builder's 512 px plate grown from its 160 × 40 button:

| device pixels per CSS pixel | x scale about 0.66 | 0.78 to 0.82 | 0.92 to 0.93 | 0.98 to 0.99 |
| --- | --- | --- | --- | --- |
| 1 | 0.81 | 0.62 | 0.54 | 0.48 |
| 1.25 | 0.61 | 0.51 | 1.00 (drawn again) | 1.00 |
| 2 | 1.01 | 0.98 | 1.05 | 1.00 |

- atlas's 1,248 × 828 plate at 1: 0.70 at 0.78, 0.55 at 0.94, 0.50 at 0.99; at 2: 0.99 to 1.04.
- The software lane reads the same against the hint-aside picture: 0.61 and 0.57 at 0.89 and 0.94 on the two plates at 1, and 1.00 at 2.
- At an x scale of 0.55 to 0.56 the hinted plate is as sharp as the hint-aside picture or sharper (1.04 to 1.12), which reads as Chromium drawing the layer again early in the grow and then keeping that raster, magnified, through the rest of it (at 1.25 it draws it again once more, between 0.79 and 0.92). At rest the cure drops the hint, Chromium draws the plate at its own scale, and the text sharpens between two frames.
- Setting the hint from the plate's first frame (opacity 0, at its own size) does not help: 0.89, 0.57, 0.51 and 0.56 at x scales 0.64 to 0.99, at 1 (`EARLY=1`).
- The pictures are kept (`tools/data-sci5/blur-chromium-gpu-1-small-1-0.97-{hint,fresh}.png`): the hinted plate's text is visibly soft at 0.98 of its size and 0.98 opacity.

So the hint trades the software lane's raster cost for a blurred plate on displays at 1 and 1.25 device pixels per CSS pixel (a 1080p monitor, Windows at 100 % and 125 %), in the part of the grow where the plate is nearly opaque and nearly its size, and a sharpness change at rest. It buys nothing on a GPU: the builder's own table (ROOT §2) has round 3's grow, with no hint, painting every 7.7 to 8.1 ms on the GPU lane. WebKit 26.5 draws the hinted plate as sharp as a fresh raster on both plates at 1 and 2 (0.99 to 1.01 at x scales 0.67 to 0.96), so the blur is Chromium's.

The cure: drop the hint (round 3's grow, which a GPU draws at the display's rate), or find a delivery that keeps the plate's raster at its rest scale through the grow and witness it against a fresh raster at 1, 1.25 and 2 device pixels per CSS pixel in both engines. DESIGN §5.2, ROOT §2 and the note should then say what the software lane costs, as the builder's R3-2 reading already does.

**R4-2. The fold's cost per frame, put to the owner for P5, is read off the spring's sub-pixel tail.**

Claim: ROOT §4.2 and its verdict, DESIGN §3.1 and the P5 text DESIGN §9 proposes: "on glass's 120-row table a median of 1 ms of main-thread time per frame while a column moves, 14 to 21 ms at the 90th percentile … on atlas's virtualized table a median of 1 to 9 ms … with the frames still coming every 15 to 18 ms at the median". P5 names an exception with "its cost per frame read before it ships", so this number is what the owner rules on.

Evidence: the reader (`r4-read.mjs`, `cost()`) counts as moving every frame on which a header cell holds the fold's clip, which lasts until the `dock` spring settles at a thousandth of its travel. About 0.3 s of that is the column moving; the remaining 19 to 21 frames move no width by half a pixel. `tools/harness-sci5/s5-foldcost.mjs` splits the builder's own frames there (judge-fold.mjs's `clean()`, a frame "seen" when some column's width moves by more than 0.5 px):

| run (the builder's files, WebKit 26.5) | frames seen to move | `rc` median, p90, max (ms) | frame gap median, max (ms) | the tail: frames, `rc` median, gap median |
| --- | --- | --- | --- | --- |
| glass's table, fold (2 runs) | 12, 14 over 315 and 334 ms | 14; 15 to 16; 29 | 22 to 28; 42 to 43 | 19; 0; 15 |
| glass's table, back (2 runs) | 11, 11 over 314 and 408 ms | 15 and 20; 17 and 21; 42 and 57 | 31 and 41; 49 and 66 | 20; 0 to 1; 15 |
| atlas's table, fold (4 runs) | 12 to 18 over 342 to 418 ms | 9 to 13; 13 to 19; 25 to 38 | 16 to 37; 45 to 71 | 19 to 21; 0 to 1; 14 to 15 |
| atlas's table, back (4 runs) | 12 to 18 over 296 to 367 ms | 9 to 15; 14 to 27; 21 to 34 | 16 to 30; 39 to 53 | 20 to 21; 0 to 1; 15 to 16 |

- This seat's WebKit run (`data-sci5/r4-webkit-webkit.json`) reads the same: on glass's table 13 and 15 frames seen to move over 312 and 301 ms, `rc` medians 14 and 13 ms, gap medians 27 and 16 ms; on atlas's 18 and 17 frames, `rc` 7 and 6 ms, gaps 16 ms; the tail 19 to 20 frames at 0 to 1 ms. The builder's reader on the same file prints medians of 1 ms.
- So while a column visibly moves, WebKit spends 13 to 20 ms of main-thread time per frame on glass's 120-row table and paints every 16 to 41 ms (22 to 41 in five of the six phases, 24 to 45 frames a second), and 6 to 15 ms with gaps of 16 to 37 ms on atlas's table, which mounts about 40 rows. The median of 1 ms is the tail's.
- Round 4's cure's `fold-resize` cell in the builder's WebKit file (`data-r4/r3-webkit-cure.json`) reads the same: 13 frames move a width over 487 ms with gaps of 16 to 65 ms, and 11 over 458 ms on the way back.
- Chromium's software lane, this seat's run: 6.5 to 6.6 ms per moving frame on glass's table and 3.0 to 3.3 ms on atlas's (the builder's split files read 8.6 to 8.9 and 3.5 to 4.2), against the 0.2 ms ROOT §4.2 reports. Its frames stay at 7.7 to 7.8 ms.

The fold's motion stays inside its allowance on these frames because the clock is bounded; what the record misstates is its cost, and with it the length: a slow frame stretches the visible part of the fold. Nothing in the note tells atlas that WebKit draws the fold below its frame rate on a 120-row table.

The cure: read the cost over the frames on which a width moves (or name the window), correct ROOT §4.2, its verdict, DESIGN §3.1 and the P5 text in §9, and tell atlas in the note what the fold costs in WebKit.

**R4-3. Under Reduce Motion the fold takes about a second in WebKit, in six or seven steps.**

Claim: DESIGN §3.1, "The leaving column's fade keeps a clock of 120 ms (`--duration-control` … inside the 150 ms P6 gives a fade)"; NOTE, "Under Reduce Motion each change takes 120 ms". P6: "each fade runs 150 ms or less"; P0: reduced motion "never makes a cut".

Evidence: `fold-rm-1440` (the 7-to-6 fold from a resize under `prefers-reduced-motion: reduce`), the painted frames on which a width moves, `s5-rm-read.mjs`:

| run | frames that move a width, over | gaps between them (ms) |
| --- | --- | --- |
| WebKit, round 4's cure, the builder's file | 6 over 1,059 ms; back 6 over 989 ms | 15 247 144 273 255 125; 14 211 135 261 247 121 |
| WebKit, round 3's cure, the builder's file | 7 over 708 ms; back 7 over 837 ms | 14 159 89 175 92 89 90; 17 134 88 203 102 103 190 |
| WebKit, round 3's cure, round 3's critic | 7 over 1,206 ms; back 6 over 1,113 ms | 18 283 157 309 144 148 147; 15 243 160 292 138 265 |
| WebKit, round 4's cure, this seat | refused by the guard (above); unread | |
| Chromium's software lane, round 4's cure, this seat | 13 over 119 ms; back 12 over 133 ms | 5 to 17; 5 to 28 |

- In the same WebKit runs the page paints every 15 ms at rest and every 16 to 65 ms through the spring's fold (R4-2), so the slow frames come with the reduced-motion change itself.
- The bounded clock advances at most 16.7 ms per frame, so the 120 ms clock takes eight frames whatever their length; at 90 to 310 ms a frame it plays as six to eight visible steps over 0.7 to 1.2 s. Each step is inside the judge's allowance, which is why the phase reads as held.
- ROOT §4.3 reports the second ("WebKit painted its 120 ms clock's frames every 135 to 273 ms in that stretch, so there it took about a second") and does not say why; DESIGN and the note give 120 ms.

The cure: find where WebKit's 90 to 310 ms go in those frames (the main thread's share is unread: no record of this cell keeps `rc`, and this seat's run was refused), cure that at its root or deliver the reduced change on a clock that finishes in P6's 150 ms in WebKit, and make the note's sentence the measured one. Safari on a desktop or an iPad, where the table is at least 640 px wide, is where atlas's readers who ask for reduced motion meet the fold.

### Reproduced

- **R3-1, atlas's phone route** (`sheet-heavy-390`, atlas's first open: the late body, its 90 ms task, a 120 ms stall in the rise and one in the close). Chromium's software lane: the cure is GREEN (the rise's worst step 0.768 of one 60 Hz frame of the travel leg's spring, 63.7 px across a 122 ms frame; the close's 0.996), with the cards from the first frame the body shows, no table frame and no loop notice; at rest the cards' viewport is 390 × 655 at top 169. 11.1.1 is RED: 263.4 px in one 97 ms frame on the way up and 498.7 px in one 121 ms frame on the way down (3.18 and 6.01 of the bound), the table on 102 frames. WebKit: the cure is GREEN (the rise's worst step 0.986, 81.8 px in an 18 ms frame; the close's 0.88), cards from the body's first frame, no table frame, no loop notice, the same viewport at rest; 11.1.1 is RED, 357.7 px in one 112 ms frame up and 513.6 px in one 124 ms frame down (4.31 and 6.19), the table on 63 frames. The builder's files read the same through `r4-read.mjs`, row for row with ROOT §5.
- **R3-4, the grain switch with the ruler's report a frame late** (`grain-late-1-1440`). Chromium: the switch's frame moves no column (0 px on the fold, 0 px on the return, 0.05 px in the frame after), and the phase holds (worst 0.899 and 0.722). WebKit: 0 px in the switch's frame and 0 px in the frame after, on the fold and the return (worst 0.77 and 0.763). The builder's files hold the same for the cure in every run, and round 3's cure's 19.8 and 17.6 px raw frames with the report late. The hold itself is sound by reading: the watcher runs before the render that applies the declaration (a parent's prop update flushes the child's pre watchers first), and the ruler's observer is rebuilt on every change of a declared width, so its first report always comes and a held column whose measure does not move lets go.
- **R2-2, the fold** (`foldcost-*`, glass's and atlas's layouts): no overflow, worst steps 0.46 to 0.74 of the allowance in Chromium and 0.71 to 0.83 in WebKit. Under reduced motion in Chromium the change took 119 and 133 ms over 13 and 12 frames.
- **R3-3** is stated as round 3 asked (DESIGN §3.1, §9) and the viewport carries `data-folding`; its numbers are R4-2.
- **The rest of R3-2's reading** stands: the slow grow was the software lane, and the note no longer puts it down to the machine.

### Not blocking

- **A moving column's content is mounted again as its motion starts and as a return ends.** `FoldClip` returns the cell's content as it is at rest and wraps it in two `div`s while the column moves, so Vue replaces the subtree at each change. A unit probe in this seat's tree (`tools/harness-sci5/fold-remount.test.ts`): a cell component in a column that folds and returns mounts 4 times for 1 at rest; the column's sort button is a new node as the fold starts, and focus on it falls to `body`. A reader who tabs into a returning column loses focus when it settles, and a stateful cell (an open menu, an input) is rebuilt. atlas's cells are text; the doc could say so, or the clip could be rendered in every state.
- **A host that re-declares a width continuously** (a column-resize handle that writes `width` on each pointer move) gets the `dock` spring on each change and a new ResizeObserver per change, so the column trails the pointer. The ruling keeps a continuous change continuous; DESIGN §3.1 says so of a viewport resize but not of a host's re-declaration. No surveyed consumer resizes columns.
- **The bounded clock reaches keyframes.js.** Its demo's controls pane (`ControlsPaneWrapper.vue` at `origin/master`, glass 11.1.0) is a detented `SheetContent` with `v-model:detent`, drags and rung changes, so the detent engine's loop change, new this round, reaches it; rounds 2 and 3 read keyframes.js as naming `useSpringMount` only in comments. By reading, the loop keeps the engine's re-seats, drags and the reduced-motion fade, and the Sheet suites pass; the survey should name the site.
- **Whether the hint saves any raster at 2 device pixels per CSS pixel** is unread: the builder's trace ran at 1, and at 2 the hinted plate matches a fresh raster at every stop, which is what a layer drawn again at each scale would give.
- **P6 and the fold's widths.** P6's universal rule stops a size transition under reduced motion; the cure eases the widths over 120 ms and DESIGN §9 asks the owner. That question stands as asked.

### Housekeeping

- This seat's harness is `tools/harness-sci5/`: `s5-round.sh` (assembles nothing; it serves the two trees and runs the steps), `s5-blur.mjs`, `r3-probe-rc.mjs`, the readers `s5-blur-read.mjs`, `s5-foldcost.mjs` and `s5-rm-read.mjs`, the unit probe `fold-remount.test.ts` (run in the cure tree only) and `unit-suites.txt`. Its readings, with the blur pictures (2.6 MB), are in `tools/data-sci5/`, and its logs in `tools/logs-sci5/`.
- The trees `trees/sci5-base`, `sci5-cure`, `sci5-red`, `sci5-1112`, `sci5-harness`, `sci5-logs` and `sci5-read` are deleted, each with a line in `~/.dev-logs/disk-reclaim/DELETED.tsv`. The servers on 5411 and 5412 stopped with the chain. `trees/critic-*` and `sci2-*` are not this seat's and were not touched.
