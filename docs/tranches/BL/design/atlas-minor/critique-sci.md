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
