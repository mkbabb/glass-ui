# repin-leave: critique

## Round 1 (2026-11-29, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, five blocking.** The four cures do what the record says on the cells it names:
- the list's sheet form and the modal Popover reopen from their trigger and the value holds;
- the page takes presses through the popover's leave;
- the leaving menu and the Select's anchored list hold their place;
- leave-finished lands in the frame after the last painted frame on colour's reka 2.11.0;
- the frost follows a fade of `--sheet-fade`.

Five things stop the patch as it stands:
- a sheet with `motion="off"` now sends no leave-finished at all;
- a press from the keyboard still picks a row of a leaving list, a menu or a popover, so item 1's "the value never changes" holds for pointers only;
- the modal Popover no longer hides the page from assistive tech while it is open;
- daraksha's eager entry grows, against the scope's ruling;
- the outward note gives keyframes and atlas a detented-sheet figure from a hunk the merge with phone-scroll drops.

### How it was read

- **Trees** (each under `trees/`, deleted after the readings, logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`):
  - `critic-base`: a `git archive` of `v11.1.1` without `docs/`, made its own git root, with `node_modules` linked to the main checkout;
  - `critic-cure`: the same tree with `cure.patch`, which applies clean (`git apply --check`, then `git apply`);
  - `critic-compose`: a worktree of `critic-base`, reset before each apply check.
- **Builds.** Each tree's demo was built twice through the guard, once on reka 2.10.1 and once on reka 2.11.0 (value.js's c62g copy, read only, as the record's `REKA_DIR`).
- **Witness.** `critic/` holds the builder's page and probe, copied and extended. The page gains `move=` for the Select and the Popover, `side=right` (colour's drawer is a right-side sheet), `smotion=off` and `tall=1`. The probe gains:
  - an `edge` suite (`runEdge`): a press on the page while the surface is open, the Select's and the Popover's move, a reopen after the trigger moved, the modal Popover's focus and its page hiding, scroll through the leave, the frost's box, and the keyboard twin of the trigger tap;
  - `lf-rsheet-esc` and `lf-offsheet-esc` in `lf`.

  One browser per run and a context per cell, each closed in `finally`. The preview server is a child of the guarded run and is stopped on exit. WebKit runs under `--exclusive webkit`. Readings: `critic/logs/*.jsonl`; `harness/sum.py` gives the verdicts.
- **Read in full.**
  - the patch, ROOT.md, SITES.md and the harness;
  - the scope's O-442 section and O-441's leave-finished row, and INBOUND O-441 and O-442;
  - colour's GLASS-RELAY items 1, 2 and 4, fourier's JUDGE B1, S3 and S4, keyframes' GLASS items 1 and 2, daraksha's BUDGET and keyframes' embed note;
  - reka 2.10.1's popover arms (`PopoverContentModal.js`, `PopoverContentNonModal.js`).
- **Consumers, each from origin/master**: value.js, with its c62g branch; keyframes.js, with kf62g; fourier-analysis; daraksha; sci-report and the live line `.u-build/lv-atlas`; gaggle; hassio-config.

### What holds

Chromium, light and dark, normal and reduced motion; v11.1.1 against the cure:

| witness | v11.1.1 | cure |
|---|---|---|
| tap: the Select's sheet form and the modal Popover at 390 (Escape, a tap above; 60, 130, 180 ms) | 1/48 (the green one tapped at 223 ms, after the list had gone) | 48/48 |
| over: a tap where the leaving menu's second item stood (130 ms) | 0/16 | 16/16 |
| press: the page's button through the modal Popover's leave | 0/12 | 12/12 |
| move: the menu whose trigger moves 30 px | 0/12 | 12/12 |
| move: the Select's anchored list at 1440, trigger moves 30 px (critic) | 0/4 (30 px) | 4/4 (0 px) |
| lf, reka 2.11.0: Dialog, Sheet and detented Sheet, Escape and tap, mounted as colour mounts them, and the right-side drawer | 0/52 (3 to 8 ms after the close) | 52/52 |
| lf, reka 2.10.1: Popover, menu, Select, Tooltip, Toast | 36/36 | 36/36 |
| halo, a fade of `--sheet-fade` | 0/4 | 4/4 |
| halo, a fade of the plate's `opacity` | 0/4 (arrival dip 0.33 to 0.42) | 0/4 (dip 0.35 to 0.41) |

More, on the cure:

- **A press beside the open modal Popover presses nothing**, with a mouse at 1440 and a tap at 390: 0 presses on both trees, in both engines. The press lands on the clear layer, and the dismissal takes it before the layer goes. fourier's GallerySearchBar relies on this ("the outside press is taken by the dismissal").
- **Focus.** In 10 of 10 Tab and Shift+Tab presses, focus stayed in the plate. A focus moved to the page by script went back, and Escape returned focus to the trigger. Both trees.
- **Scroll.** The page is held while the popover is open on both trees. During the leave the cure's page scrolls (400 of 400 px); v11.1.1's did not.
- **The frost's box.** The halo matches the plate's box inside the new root: the sliding sheet at 390 and the right-side sheet at 1440, a difference of 0. The detented sheet's halo runs 84.4 px past the viewport's foot on both trees, so that is not this patch.
- **The builder's leave-finished logs.** No event is early: no cell reads 0 frames. Every 2-frame cell has its middle frame at opacity 0.005 or under, as ROOT says.
- **Apply.** The patch applies alone. Beside the other patches, the results match ROOT's table. It also applies in both orders beside repin-ink's patch, which the table leaves out. Its SelectContent hunks apply with phone-scroll's and atlas-rows' in both orders.
- **Checks.** `vue-tsc -p tsconfig.src.json` passes, and the patch's four test files pass, 20 of 20.
- **Consumers.**
  - No consumer names the plate's parent, its previous sibling or `[data-slot="sheet"]`.
  - keyframes' kf62g finds the frost with `el.parentElement?.querySelector(':scope > [data-slot="glass-graded-halo"]')` and `… [data-leaving] ~ [data-slot="glass-graded-halo"]`; both still match inside the root.
  - Only fourier's GallerySearchBar opens a modal Popover.
  - No consumer passes `motion` or an opacity class to SheetContent.
  - atlas reads as ROOT says.

### Blocking

**B1. A SheetContent with `motion="off"` sends no leave-finished.** `lf-offsheet-esc`:

| tree | Chromium, reka 2.10.1 | Chromium, reka 2.11.0 | WebKit, reka 2.10.1 |
|---|---|---|---|
| v11.1.1 | 4/4, 5 to 7 ms after the close (the cut) | 4/4, 5 to 6 ms | 4/4, 5 to 10 ms |
| cure | 0/4, never | 0/4, never | 0/4, never |

The cause is the new root `<div v-if="present" data-slot="sheet">`. With motion off, `present` is `props.forceMount || open`, so the root unmounts in the render that closes the sheet. It takes reka's `Presence` with it before `Presence` dispatches `after-leave`, and `held` reads false on that arm. `useLeaveFinished` then waits on an event that never comes, and its `onBeforeUnmount` belongs to SheetContent, which stays mounted. A site that clears its subject on `@leave-finished`, as glass's notes advise and as colour plans for its drawer, never clears it on such a sheet.

- One route: pass `held: () => present.value` for every arm. On a live sheet, `present` is `held || open`, the same as today. With motion off it goes false at the close, so the event fires then, before the render removes the content.
- Witness: `lf-offsheet-esc` in both engines, on both reka builds.

**B2. A keyboard press still picks a row of a leaving list, menu or popover.** `kbd-*-desk`, 12 of 12 cells on both trees, in Chromium and in WebKit. The cell opens from the focused trigger, moves the highlight one row, presses Escape, then presses Enter 60 ms later:
- the Select's value goes from Linear to Ease In;
- the menu picks its second item;
- the modal Popover presses its first button.

Focus sits on the row (`in-plate:option`, `in-plate:menuitem`, `in-plate:BUTTON`) for the whole leave, because reka hands it back only when the content unmounts. A keyboard reader who presses Escape and then Enter to reopen the list gets the change fourier's B1 names, the reader's setting changed silently. The scope's root for item 1 is "a leaving surface takes no press on itself … as … the leaving Sheet and Dialog already are". Those are `inert` while they leave, and SheetContent hands focus to the trigger at the logical close (its `closingInert` and the sync focus watch). The cure gives the list, the menu and the popover `pointer-events: none` only.
- Witness: the same three cells at 60, 130 and 180 ms reopen from the trigger, the value holds and nothing is picked, in both engines and both schemes.

**B3. The modal Popover no longer hides the page from assistive tech while it is open.** `focus-pop-desk`: with the popover open, the page sits under `aria-hidden="true"` on v11.1.1 in 4 of 4 cells, and on the cure in 0 of 4, in each engine. The brief asks for the outside block to lift at the close. It does not ask for the hide to go while the popover is open.

11.1.1's `Popover.vue` documents the modal arm as "the page behind inert". The cure re-implements the modal hold for pointers, scroll and focus, and drops the hide because the `aria-hidden` package is not glass's dependency. `aria-modal` alone is not the same contract, and no screen reader was run against it (ROOT, Not run).
- One route: while the hold is on, set `aria-hidden` on the body's other top-level nodes, keeping the popover's portal and any later layer, and restore them at the close. This lifts at the close as the pointer and scroll holds do.
- Witness: the page hidden while open, not hidden from the frame of the close, and a Select opened from the plate still reachable.

**B4. daraksha's eager entry grows.** The `held` branch is in `_shared/overlay/leave-finished.ts`. That module reaches daraksha's entry through the tooltip (repin-ink's ROOT: "leave-finished reaches daraksha's entry only through the tooltip … and the tooltip emits it"). ROOT measures +32 B gzip for the module and +35 B for the entry. My own minify of the module alone, with vite's oxc, gives 512 to 539 B gzip, +27 B.

The scope's O-442 section rules that "11.1.2's other lanes must not grow daraksha's entry". The Scripture route is already 729 B over its cap, and release-train row 32 is the 11.1.2 gate on it. The hold is used only by Dialog and Sheet, which are lazy chunks for daraksha.
- Route: keep the held path out of the module the tooltip carries, then re-measure daraksha's entry with its own `check-budget.mjs`.
- Name the lazy growth against row 32 as well: about +1.4 KB in total, +736 B of it the modal hold in every popover chunk, though daraksha's popover is not modal.

**B5. SITES.md gives keyframes and atlas a detented-sheet figure from a hunk the merge drops.** ROOT says phone-scroll's round of 04:29 replaces the detented close. Merged, phone-scroll's slide stands and this patch's `EXIT_EDGE` lines go. ROOT also says that round "was not read in a browser beside this patch". Still, SITES.md tells keyframes (`surfacesLeft.ts`) and ROOT's atlas section tells atlas that the detented sheet's leave-finished comes "350 to 400 ms after the close". That is the timing of `EXIT_EDGE`, which will not ship. So the detented Sheet's item 3 is unread in the form 11.1.2 ships.
- Route: read `lf-dsheet-*` and `lf-lazydsheet-*` on v11.1.1 with phone-scroll's current `cure.patch`, atlas-rows' cure and this patch merged by ROOT's notes, in both engines. Give those figures, or none.

### Should fix

- **A reopen after the trigger moved now jumps the visible plate.** `reopen-menu-phone`: the trigger moves 30 px two frames into the fade, then a tap on its new place 130 ms after the close reopens the menu. In every cell the plate's largest step between two painted frames is 30 px:
  - on v11.1.1 it comes during the leave, at opacity 0.94;
  - on the cure it comes on the reopen's first frames, at opacity 0.30 to 0.43.

  The latch moves the one-frame step from the leave to the reopen. The owner's law is that nothing changes instantly. A reopen that still paints could carry the plate from the held box to the live anchor on the reopen's own clock.
- **The Popover's latch has no biting witness.** On v11.1.1 a click Popover, modal or not, does not follow a translated trigger (`move-pop-*`, `move-npop-phone`: 0 px on both trees), so those cells read the same on both. The Select's anchored list does follow (my `move-select-desk`: 30 px to 0 px), so the Select's latch is now read. The Popover's is not.
- **The patch does not apply to `release/11.1.2`** (5269259a0). That branch already carries colour-mix, atlas-rows and overflow. Read in a scratch index, every file applies except `SheetContent.vue`, which fails at atlas-rows' `haloStyle` hunk. The next round should ship a variant against that head, from ROOT's merge notes.
- **The sheet's fade moved from an inline write to a `:where()` rule** in the components layer, so any author rule on the plate's `opacity` now wins over glass's reduced-motion fade. A utility class passed to SheetContent is one such rule, and the frost would then fade alone. No consumer does this today. The inline write could not be overridden that way.
- **A modal Popover opened from a Sheet or a Dialog is no longer modal over it.** The clear layer sits at `--z-popover` (130), under `--z-modal` (140). reka no longer counts the popover as a layer that holds the page. So a press on the sheet's controls reaches the sheet and also closes the popover; on v11.1.1 reka kept those presses off the sheet. No consumer does this; fourier's is at page level. ROOT should name it.
- **Colour's numbers.** The record's drawer cells are bottom sheets; colour's drawer is `side="right"`. On reka 2.11.0 the right-side drawer reads 244 to 270 ms (normal) and 224 to 244 ms (reduced), and the dialog 189 to 261 ms. SITES.md's ranges (250 to 265, 205 to 230, 190 to 240) are a little narrow.
- **`tests/components/sheet/sheet-root.test.ts`'s second case matches the stylesheet's text** with a regular expression. A behaviour test would read the computed opacity of the plate and the frost under a set `--sheet-fade`.
- **keyframes' embed.** About 380 B more minified CSS, on a bound the merged head is already 1,779 B over. Name it beside the daraksha figures.
- **No site was built on the cure**, though colour's c62g tree is in reach. SITES.md says so, and the RC is the read.

### WebKit

One guarded `--exclusive webkit` run, light and dark, normal and reduced motion. It waited about 40 minutes for the lock, held by other seats, and was not refused.

| witness | v11.1.1 | cure |
|---|---|---|
| tap at 130 ms: the Select's sheet form (Escape), the modal Popover (Escape, a tap above) | 0/8, 4 unread (a tap above v11.1.1's popover closes nothing in WebKit) | 12/12 |
| press at 130 ms | 0/4 | 4/4 |
| move: the menu, Escape | 0/4 | 4/4 |
| halo, `--sheet-fade` / `opacity` | 0/4 / 0/4 | 4/4 / 0/4 (arrival dip 0.21 to 0.22) |
| lf: the detented Sheet, Escape, and as colour mounts it | 0/8 | 8/8 (387 to 395 ms normal, 222 to 226 ms reduced) |
| lf: SheetContent with `motion="off"` (B1) | 4/4, 5 to 10 ms | **0/4, never** |
| a press beside the open modal Popover, mouse at 1440 / tap at 390 | 0 presses / 0 presses (the popover stays open) | 0 presses / 0 presses (it closes) |
| the page hidden from assistive tech while the modal Popover is open (B3) | 4/4 | **0/4** |
| Tab and Shift+Tab stay in the plate; Escape returns focus to the trigger | 10/10; 4/4 | 10/10; 4/4 |
| keyboard twin: Enter 60 ms after Escape (B2) | picks in 12/12 | **picks in 12/12** |

The Select's cells at 1440 hung past the probe's 60 s bound in WebKit on both trees (`clickthru-select-desk`, `move-select-desk`), so the Select's anchored-list latch is read in Chromium only. The probe recorded each hang and went on.

### Not run

- **The merged trees.** No browser run on v11.1.1 with phone-scroll's current `cure.patch` and atlas-rows' cure merged by ROOT's notes (B5).
- **WebKit, in part.** The tap cells at 60 and 180 ms, the over cells, and leave-finished on the stylesheet surfaces and on reka 2.11.0.
- **No screen reader, no Safari, no device.**
- **No site build**, and no daraksha `check-budget.mjs`: the bytes above are per module.

### Deleted

`trees/critic-base`, `trees/critic-cure` and the worktree `trees/critic-compose` were deleted once read, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `critic/` keeps the page, the probe, the scripts and the readings.

## Round 2 (2026-11-29, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, three blocking.** Round 1's five blocking items are cured as ROOT says:
- a sheet with motion off sends leave-finished at the close;
- a key pressed after Escape reaches the trigger and picks no row;
- the modal Popover hides the page while it is open;
- daraksha's eager graph is untouched;
- the detented Sheet's figures come from a merged tree.

Three things stop the patch as it stands:
- focus the reader moves during a leave is taken back when the surface unmounts. A Tab after Escape lands on the next control and jumps back to the trigger about 150 ms later. A click on a text field during a modal Popover's leave focuses the field, then loses it. fourier's search field sits beside its modal Filters popover;
- the latch holds the leaving plate against the viewport, so a page scrolled during the leave leaves the plate behind by the whole scroll;
- SITES.md tells colour a WebKit case was read that no log holds.

### How it was read

- **Trees** (each under `trees/`, deleted after the readings, logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`):
  - `c2-base`: a `git archive` of `v11.1.1` without `docs/`, made its own git root, with `node_modules` linked to the main checkout (reka-ui 2.10.1);
  - `c2-cure`: the same tree with `cure.patch`, which applies clean (`git apply --check`, then `git apply`). Its diff matches the builder's `trees/cure` line for line;
  - `c2-compose`: a worktree of `c2-base`, reset before each apply check;
  - `c2-rel`: a `git archive` of `release/11.1.2` at 952126cf2, still that branch's head.
- **Builds.** Each tree's demo was built twice through the guard with this round's page.
- **Witness.** `critic2/` holds the page (`app/Page.vue`) and the probe (`probe.mjs`). The page has a text field at the top, a button after the trigger in tab order, a page that scrolls (`flow=1`), a menu item that opens a Dialog, and the Select's sheet form over a field at 390 (`phone=1`). The probe's suites:
  - `tab`: open from the focused trigger, ArrowDown, Escape, Tab 60 ms later; read the focus trace;
  - `steal2`: open with the mouse at 1440, Escape, a raw click on the field 100 ms later, then 900 ms later type "e"; read where focus is and what the field holds;
  - `sheetsteal`: the same at 390 with taps, on the Select's sheet form;
  - `scroll`: open, Escape, scroll the page 120 px in the next frame; read the plate's top against the trigger's on every frame it paints;
  - `mdlg`: a menu item that opens a Dialog;
  - `steal`: `steal2` with `page.click`, which waits until the field takes pointers, so v11.1.1's modal cells there are not a fair read.

  Every cell runs light and dark, normal and reduced motion. One browser per run and a context per cell, each closed in `finally`. The preview server is a child of the guarded run and is stopped on exit. WebKit runs under `--exclusive webkit`: it waited about 12 minutes for the lock and was not refused. Readings: `critic2/logs/*.jsonl`.
- **Read in full.**
  - the patch, ROOT.md, SITES.md, round 1's critique and the builder's `sum2.py`;
  - the scope's O-442 section and O-441's leave-finished row, and INBOUND O-441 and O-442;
  - colour's items 1, 2 and 4, fourier's B1, S3 and S4, keyframes' items 1 and 2, and the head of daraksha's BUDGET;
  - reka 2.10.1's `PopoverContentNonModal.js` and `DismissableLayer.js`, and the `aria-hidden` package's walk.
- **Consumers, each from origin/master**:
  - fourier-analysis (8fa4188), `GallerySearchBar.vue`;
  - value.js (ad3a4df63): `TagEditPopover.vue`, and every source naming `glass-reveal` or `[data-slot="sheet"]`;
  - keyframes.js, `SharePopover.vue`;
  - sci-report and daraksha, for the same two names.

### What holds

- **Apply.** The patch applies alone, and its diff is 15 files, 897 lines in and 146 out (786 and 35 with `-w`), as ROOT says. Beside each lane's patch as it stands now:
  - in both orders beside colour-mix, phone-scroll's scrim, overflow, carousel (04:05), repin-ink (03:51), and dock-frames as rewritten at 10:10;
  - not beside phone-scroll's cure as rewritten at 10:20, in either order, in the same five files ROOT names;
  - not beside atlas-rows, in `SheetContent.vue`.

  The release variant applies to `release/11.1.2` at 952126cf2.
- **Checks on the cure.** `vue-tsc -p tsconfig.src.json` passes. The `_shared`, sheet, dialog, menu, select, popover, tooltip and toast suites pass: 34 files, 220 tests.
- **The builder's logs, recounted with `sum2.py`:**
  - WebKit `kbd`: 48 of 48 on the cure, 0 of 16 on v11.1.1 at 60 ms;
  - the merged detented Sheet: 16 of 16 in each engine;
  - Chromium `lf` on reka 2.10.1: 85 green and 15 unread, which `r-chrome3` read again;
  - reka 2.11.0 Chromium `lf`: 44 of 44.
- **Unchanged by the patch.**
  - A non-modal Popover or menu keeps the focus of a field clicked during its leave, on both trees: 8 of 8 per engine.
  - A menu item that opens a Dialog: focus is in the Dialog while it is up, and lands on `body` after Escape on both trees (4 of 4 each). That is a v11.1.1 fault, not this patch.
- **daraksha.** The patch changes no module in the graph of the dock, the tooltip and motion-core: the dock imports `DropdownMenuTrigger`, which the patch does not touch, and `leave-finished.ts` and the overlay barrel are v11.1.1's. I did not run `check-budget.mjs`; the entry figures are the builder's.
- **Consumers.**
  - No consumer source uses `.glass-reveal` on its own element. A value.js e2e spec names it.
  - No consumer names `[data-slot="sheet"]`, other than one value.js docs probe that reads `closest()`.
  - The two consumer popovers on reka's `PopoverAnchor` (value.js's TagEditPopover, keyframes' SharePopover) take no latch and follow their anchor, as ROOT says.
- **Lint.** ROOT.md and SITES.md lint clean.

### Blocking

**B1. Focus the reader moves during a leave is taken back at the unmount.** The leaving popper hands focus to the trigger at the close (round 1's B2). Then the unmount hands it to the trigger a second time, whatever has focus by then:
- reka does this for the Select and the modal menu, from their focus scope;
- on the modal Popover, the patch's own `onCloseAutoFocus` calls `returnToTrigger` with no check.

So anything the reader does with focus in the leave's last 150 ms is undone.

| cell | engine | v11.1.1 | cure |
|---|---|---|---|
| `tab`: modal Popover, Select, modal menu | Chromium | Tab stays in the leaving plate or is refused; focus ends on the trigger at the unmount, 12/12 | Tab lands on the next control, then focus jumps back to the trigger 193 to 263 ms after the Escape, 12/12 |
| | WebKit | the same, 12/12 | the same, 198 to 262 ms, 12/12 |
| `tab`: non-modal Popover and menu | both | focus leaves the plate | focus stays where Tab put it, 8/8 per engine |
| `steal2`: modal Popover | Chromium | the field ends focused and holds the "e", 4/4 | the field takes focus at the click and loses it to the trigger 98 to 138 ms later; the "e" goes to the trigger, 4/4 |
| | WebKit | the field ends focused and holds the "e", 4/4 | the field loses focus 65 to 133 ms after the click; the "e" is lost, 4/4 |
| `steal2`: Select, modal menu | both | focus taken back, 8/8 Chromium, 4/4 WebKit menu | the same |
| `sheetsteal`: the Select's sheet form at 390 | both | focus taken back, 4/4 | the same, 4/4 |

On v11.1.1 the modal Popover's page took no press until the plate had gone, and the field's focus lands after that. The patch lets the page take the press, as the brief asks, and then the unmount takes the focus away.

The site is fourier's GallerySearchBar. Its Filters popover is modal, and its trigger sits in the actions of the gallery's search field. A reader who closes Filters and clicks or taps into the search box within the leave loses the caret to the Filters button. On a phone, the keyboard would rise and drop; not read on a device.

The keyboard twin bites every keyboard reader on the modal Popover, the Select and the modal menu. SITES.md's "the same Enter reopens it" holds, but a Tab is undone.

- **Route.** One owner for the return. At the unmount, the content's `closeAutoFocus` should send focus to the trigger only while focus is still in the content or on `body`, and prevent reka's return otherwise. That applies to the Select, both menus and the Popover; on the Popover it also covers `onCloseAutoFocus`. It cures the Select's and the modal menu's v11.1.1 rows above too. `useLeavingPopper` already knows the content and the trigger.
- **Witness.** `tab` and `steal2` on every surface in both engines: focus ends where the reader put it, and the typed key lands there. `kbd` and `kbdpick` stay green, and a close with focus left in the plate still returns it to the trigger.

**B2. The latch holds the leaving plate against the viewport, so a scroll during the leave tears it from its trigger.** `useLeavingPopper` stores `getBoundingClientRect()` at the close, which is a box in viewport coordinates. A trigger re-laid by the page and a page scrolled by the reader both move that box; only the re-lay should be held.

`scroll`, the plate's top minus the trigger's top, its largest change over the frames that paint:

| surface | engine | v11.1.1 | cure |
|---|---|---|---|
| Select (anchored, 1440) | Chromium | 0 px, 4/4 | 120 px, 4/4 |
| menu (non-modal) | Chromium | 0 px, 4/4 | 120 px, 4/4 |
| | WebKit | 0 px, 4/4 | 120 px, 4/4 |
| Popover (non-modal) | Chromium | 8 px at normal motion (its own exit), 0 reduced, 4/4 | 120 px, 4/4 |
| | WebKit | the same, 4/4 | 120 px, 4/4 |

On v11.1.1 the plate rode with its trigger. On the cure it stands still on the screen while the page and its trigger scroll 120 px under it, at 0.9 opacity and fading. The gap grows with the scroll. Under reduced motion it is travel against the page, which P6 bars.

The patch also lets the page scroll under a leaving modal Popover, which v11.1.1 held, so the same applies there. The Select's cells hung in WebKit on both trees, as in rounds 1 and 2.

- **Route.** Hold the box against the page, not the viewport. Record the scroll offsets of the window and of the trigger's scroll ancestors at the close, and return the held box shifted by their change since. Give the held box the trigger as `contextElement`, so floating-ui still watches those scrollers. The sheet form's `viewportFoot` stays as it is.
- **Witness.** `scroll` at 0 px on every surface in both engines, with `move` (a trigger re-laid 30 px) still at 0 px.

**B3. SITES.md tells colour that a WebKit case was read, and no log holds it.** "In WebKit a tap above the list closes it only with the touch fix that ships beside this one in 11.1.2, so I read that case on the two together." No WebKit tap cell closes by a tap above, on any tree. `cure-webkit-tap-select-esc+pop-esc.jsonl` is Escape only, and the merged tree's only WebKit log is the detented Sheet's `lf`. ROOT's Not run says the same ("The tap cells beyond Escape", "The merged tree beyond the detented Sheet").
- **Route.** Read `tap select-above-*` in WebKit on the merged tree, or say it is unread.

### Should fix

- **The hidden page hides a live region's text.** `hidePage` keeps a live region's line to `body`, then walks into the live region and hides its element children. The `aria-hidden` package, whose walk the comment says this is, stops at each live region as it stops at the target. The verbatim function in happy-dom (`critic2/tools/hidepage.mjs`): on `<div aria-live><span>12 results</span></div>`, the span is under `aria-hidden` while the popover is open, and the region itself is not. A count announced in an element child goes silent while a modal Popover is open, which is when fourier's Filters change it. fourier's own live regions are text-only today.
  - Route: skip a live region and a script in the walk, as the plate is skipped.
- **B5's figures were read with phone-scroll's 04:29 round.** Its 10:20 round rewrites the fling close in `detents/use.ts`: a release toward the edge asks the host to close, and the parked state goes. It still shares the same five files with this patch. The Escape close reads the same in that diff, so the 420 to 440 ms figure likely stands, but no tree carries the current pair. No cell on any tree reads leave-finished on a detented Sheet closed by a drag.
- **The lf rule is wider than the brief's "within one frame".** It takes two or three frames when every frame between paints nothing:
  - 12 of the cure's 100 Chromium cells on reka 2.10.1 land two frames after the last painted frame;
  - on the merged tree under reduced motion, 5 of 8 Chromium cells carry two unpainted frames: 60 to 100 ms after the last light at that load.

  SITES.md's "a frame or two" says so. ROOT should state the brief's rule beside its own, and name the exit clock the tail waits on (the dock-frames lane).
- **A tap that closes a non-modal menu or popover in WebKit.** reka's touch dismissal waits for the click, by which time the leaving popper's `pressing` is false. WebKit does not focus a tapped button, so focus can still be in the plate, and the leaving popper then sends it to the trigger where reka would have left it. Not read.
- **The modal hold ships in every popover chunk**: +1,034 B gzip, and daraksha's total goes from 2,059 to 3,327 B over, though its popover is not modal. ROOT names it against release-train row 32. Splitting the hold behind `modal` would take most of it back.
- **Round 1's should-fix items the record declines still stand.** The reopen after a moved trigger still steps 30 px in its first frames: no worse than v11.1.1's step during the leave, but still an instant change. The Popover's latch still has no witness that bites on v11.1.1. A modal Popover inside a Sheet or a Dialog is still not modal over it.
- **Nit.** The template move re-emits v11.1.1's comment naming "CWT-2 §4 A7" in `SheetContent.vue` as added lines. The move could drop the id while it touches those lines.

### SITES.md

Once B1 and B2 are cured, two lines need a word:
- fourier's "the page under it takes a tap through the leave" (with B1 as it stands, a tap on the search field is undone);
- "Every site", on the keyboard: Enter reopens, and with B1 cured a Tab moves on and stays.

B3 is the colour line. Its other lines read true against my cells.

### Not run

- **No screen reader, no Safari, no device, no Firefox.** A Space keyup on a trigger that gets focus between keydown and keyup is untested in Firefox.
- **reka 2.11.0.** No reka 2.11 build this round. leave-finished for the Popover, menu, Select, Tooltip and Toast on colour's reka is unread on the cure by anyone. The patch does not touch their path.
- **The merged tree with phone-scroll's 10:20 round.**
- **daraksha's `check-budget.mjs`.**
- **The ContextMenu,** whose plate is now inert while it leaves, with no trigger to take focus.

### Deleted

`trees/c2-base`, `trees/c2-cure`, `trees/c2-rel` and the worktree `trees/c2-compose` were deleted once read, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `critic2/` keeps the page, the probe, the scripts and the readings. The builder's five trees (`trees/base`, `cure`, `merged`, `rel`, `daraksha`) are still on disk, as ROOT says.

## Round 3 (2026-11-29, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, three blocking.** Round 2's three blocking items are cured as ROOT says, in Chromium and Playwright's WebKit, light and dark, normal and reduced motion:
- a Tab or a click the reader makes during a leave keeps its target, and a key pressed after Escape still reopens the surface with nothing picked;
- a leaving plate rides a page scroll with its trigger and holds against a re-lay;
- the WebKit tap above the Select's sheet is read on a merged tree, and the reading stands on the phone lane's current round.

Three things stop the patch as it stands:
- the latch moves a leaving plate off a trigger that sits in a sticky bar, by the whole scroll. fourier's phone contents popover meets it on every pick;
- glass's prevent at the unmount skips the step where reka's DropdownMenuContent clears its outside-press flag. So after a press outside that closes a non-modal menu (glass's default) and leaves focus on a field, the menu's next mouse pick leaves focus on `body`;
- the release variant does not apply to `release/11.1.2`'s head. The merge notes are written for phone-scroll's round 6, whose slide the train took out of 11.1.2 at 14:10. Followed on round 7, which 11.1.2 takes, they drop the detented Sheet's edge, and its leave-finished goes back to the spring's settle (v11.1.1's 760 ms).

### How it was read

- **Trees** (each under `trees/`; still on disk, see Trees below):
  - `c3-base`: a `git archive` of `v11.1.1` without `docs/`, made its own git root, with `node_modules` linked to the main checkout;
  - `c3-cure`: the same with `cure.patch` (sha256 `becc700e…`), which applies clean;
  - `c3-compose`: a worktree of `c3-base`, reset before each apply check;
  - `c3-rel`: a `git archive` of `release/11.1.2` at its head, c61bad04b, with the release variant;
  - `c3-m7`, the 11.1.2 form: c61bad04b, phone-scroll's current `cure.patch` (round 7, 14:25, sha256 `7a11849e…`, applied with no fuzz), and this patch merged by ROOT's notes, with the edge kept (below);
  - `c3-v952`: a `git archive` of 952126cf2, made to check the variant's bytes.
- **Builds.** `c3-base` and `c3-cure` were built with this round's page. `c3-m7` was built with the builder's round 3 page, and its leave-finished cells were read with round 2's committed probe (`harness/r2/probe.mjs`).
- **Witness.** `critic3/` holds the page (`app/Page.vue`), the probe (`probe3.mjs`), the run scripts and the logs. `probe.mjs` there is an earlier copy of the probe, put back at 16:08 (below). The page is round 2's critic page with:
  - `sticky=1`: the trigger in a sticky bar on a page that scrolls;
  - `sbox=1`: the trigger in a sticky bar inside a scroll box, as fourier's paper scroller;
  - `s=sheetpop`: a modal Popover inside a bottom Sheet, beside a button of the sheet's own.

  The probe keeps round 2's `tab`, `steal2`, `sheetsteal` and `scroll` and adds:
  - `tabopt` (Option-Tab, for WebKit);
  - `sticky` and `sbox`: round 2's scroll cell with the trigger stuck;
  - `move`: the trigger translated 30 px in the leave's second frame;
  - `kbd`: Enter 130 ms after Escape;
  - `mdlgk`: a menu item that opens a Dialog, picked with Enter;
  - `sheetpop`;
  - `stale`: a non-modal menu or popover closed by a click on the field, reopened, then closed by a mouse pick or Escape.

  Every cell runs light and dark, normal and reduced motion. One browser per run and a context per cell, each closed in `finally`. The preview server is a child of the guarded run and stops on exit. WebKit ran under `--exclusive webkit`: it waited about 28 minutes for the lock, then read for 18. `seat.sh` keeps one heavy run per seat. `sum.py` gives the verdicts.
- **Read in full**:
  - the patch, ROOT.md (round 3, with round 2 below it), SITES.md, round 2's critique, the scope's O-442 section and O-441's leave-finished row, and INBOUND O-441 and O-442;
  - value.js's records: colour items 1, 2 and 4; fourier B1, S3 and S4; keyframes items 1 and 2; the head of daraksha's BUDGET;
  - reka 2.10.1's `FocusScope.js`, `DropdownMenuContent.js`, `PopoverContentNonModal.js`, `ContextMenuContent.js` and `SelectContentImpl.js`;
  - phone-scroll's round 6 and round 7 patches, file by file;
  - the train's 14:10 and 15:15 amendments.
- **Consumers, each from origin/master**: fourier-analysis (8fa4188), value.js (ad3a4df63), keyframes.js, daraksha, sci-report, and atlas's live line `.u-build/lv-atlas` (0adfdff).

### What holds

Chromium and WebKit, light and dark, normal and reduced motion; v11.1.1 against the cure:

| witness | engine | v11.1.1 | cure |
|---|---|---|---|
| `tab`, Tab 60 ms after Escape: every surface | Chromium | 0/20 (the trigger; the non-modal menu `body`) | 20/20 (the next control) |
| `tabopt`, Option-Tab: every surface | WebKit | 0/20 | 20/20 |
| `steal2`, a click into the field 100 ms after Escape | Chromium | 8/20 (the modal Popover, the Select and the modal menu end on the trigger) | 20/20 |
| | WebKit, no Select | 8/16 | 16/16 |
| `sheetsteal`, a tap into the field during the Select sheet's leave, 390 | Chromium | 0/4 (the trigger takes the field's focus back) | 4/4 |
| | WebKit | 0/4 | 4/4 |
| `kbd`, Enter 130 ms after Escape: modal Popover, Select, both menus | Chromium | 0/16 (a row picked or the button pressed) | 16/16 |
| | WebKit | 0/16 (a row picked or the button pressed) | 16/16 |
| `scroll`, the page scrolls 120 px in the leave | Chromium | 16/16 (0 px; the popover's own exit 8) | 16/16 (the same) |
| | WebKit, no Select | 12/12 | 12/12 |
| `move`, the trigger re-laid 30 px in the leave: Select, both menus, Popover | Chromium | 0/16 (30 px) | 16/16 (0 px; the popover's own exit 8) |
| | WebKit, no Select | 0/12 | 12/12 |

More, on the cure:
- **The Popover's latch now has a witness that bites.** The `move` cell at 1440 reads 30 px for v11.1.1's click Popover in both engines, and the popover's own 8 px exit on the cure. Round 1's should-fix on that is closed.
- **A modal Popover inside a Sheet** reads as on v11.1.1 in both engines, 4 of 4 each: a click on the sheet's own button beside the popover closes the popover, presses nothing, and leaves the sheet open; Escape closes the popover and not the sheet; focus ends on the popover's trigger. ROOT's claim, unread there, is now read.
- **A menu item that opens a Dialog, picked with Enter** (`mdlgk`, Chromium) reads the same on both trees, 4 of 4: focus is in the Dialog while it is up and ends on `body` after Escape. That is v11.1.1's fault, which round 2 read with the mouse, and it is unchanged.
- **The detented Sheet's edge cuts nothing you can see.** In the builder's raw frames (read before 16:00) and on `c3-m7`, the last frame before the plate goes has its top at 842 to 843 px of 844, about one row of pixels.
- **B3.** The builder's WebKit `tap select-above` log on round 6's merged tree read 16 of 16 when I recounted it before 16:00: the list reopens, the value holds and nothing is picked. Phone-scroll's round 7 changes none of the files that read touches: `outside.ts`, the Select, the menus, the popover and the Dialog are byte for byte round 6's. So the reading stands for 11.1.2, and SITES.md's colour line holds.
- **Apply.** The patch applies alone. Beside phone-scroll's round 7, in both orders, four files part: `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue` and `SheetContent.vue`. `detents/use.ts` now applies (blocking B3).
- **The 11.1.2 form, merged** (`c3-m7`). The notes for DialogContent, Popover.vue and PopoverContent.vue apply as written, since round 7's hunks there are round 6's. In SheetContent the imports take the union, `...leave.attrs` goes, and the template moves into the root. The round-6 note on `parts` is moot, because round 7 has no `parts`. The tree typechecks (`tsconfig.src.json`) and passes the `_shared`, sheet, dialog, menu, select, popover, tooltip, toast and motion suites (52 files, 304 tests).
- **Checks on the cure.** `vue-tsc -p tsconfig.src.json` passes, and the patch's four test files pass (22 tests).
- **Round 2's should-fix items.** A live region's element children stay live while the modal Popover holds the page (the contract test reads it, and it passes), and the template move no longer re-emits the comment's id.
- **Lint.** ROOT.md and SITES.md lint clean, and the patch's comments carry no ids.

### Blocking

**B1. A trigger in a sticky bar: the latch carries the leaving plate off it by the whole scroll.** `latch()` adds the scroll change of every ancestor of the trigger up to the first fixed box. A sticky bar is not fixed, and once it is stuck, a scroll of the box it sticks in does not move the trigger. So the held box moves and the trigger does not. The scroll and move cells, with the trigger in a sticky bar that is already stuck; the plate's top against the trigger's, its largest change over the frames that paint:

| cell | engine | v11.1.1 | cure |
|---|---|---|---|
| `sticky`: the page scrolls 120 px; Select, menu, Popover, modal Popover | Chromium | 16/16 (0 px; the popovers' own exit 8) | 0/16 (120 px; the popovers 128) |
| | WebKit, no Select | 12/12 | 0/12 |
| `sbox`: the scroll box under the bar scrolls 120 px | Chromium | 16/16 | 0/16 (120, 128) |
| | WebKit, no Select | 12/12 | 0/12 |

The trigger moves 0 px in every cell. The cell's scroll is one step, so the plate moves the whole 120 px in one frame, mid-fade, at both motions. Under reduced motion that is travel against the page, which P6 bars.

The sites:
- **fourier's phone paper contents** (`PaperTocBar.vue`). The bar is `position: sticky; top: 0` inside `.paper-scroll`, and the contents open in a glass Popover from it. A chosen row closes the popover and the paper navigates, and so does "Scroll to top". Both scroll `.paper-scroll` during the popover's leave: smoothly at normal motion, instantly under reduced motion, and under an overlay for a far jump (`useScrollNavigation.ts`). On the cure the leaving contents panel goes with the paper, by up to the whole jump. Under reduced motion that is one frame. It is the travel fourier's S3 asked to stop, on a new route (read from source; fourier was not built on the cure).
- fourier's admin audit log: the phone filters popover in a sticky toolbar inside its scroller (`AdminAuditLog.vue`).
- colour's picker header: sticky once condensed (`demo/picker/header.css`), holding the name gloss, a hover Popover, which takes the latch too.

No atlas trigger sits in a sticky box; its sticky box is a table header.

- **Route.** Hold the box by what the trigger does, not by summing offsets. While the plate leaves, a capture `scroll` listener moves the held box by the trigger's own travel since the last read. Any other travel of the trigger (a re-lay) moves nothing. That covers a sticky bar, stuck or not, a fixed box and nested scrollers with one rule, and the walk goes.
- **Witness.** `sticky` and `sbox` at 0 px in both engines, with `scroll` and `move` still at 0.
- SITES.md's "if the page or the box it sits in scrolls, it moves with them" then holds. fourier's section should name the contents popover.

**B2. glass's prevent skips the step where reka's DropdownMenuContent clears its outside-press flag.** reka's `handleCloseAutoFocus` (`DropdownMenuContent.js`) returns on a prevented event before it sets `hasInteractedOutsideRef` back to false. On a non-modal menu that flag is set by any press or focus outside. glass's listener runs first (the forwarded emit is merged ahead of reka's handler). So:

1. a press on a field outside closes the menu, and the field takes focus;
2. at the unmount, glass sees focus outside the plate and prevents, and reka returns before it clears the flag;
3. at the next close by a mouse pick, focus has fallen to `body` from the inert plate. glass lets reka's return run, and reka, reading the stale flag, sends focus nowhere.

`stale`, where focus ends after the second close:

| cell | engine | v11.1.1 | cure |
|---|---|---|---|
| non-modal menu, mouse pick | Chromium | 4/4 (the trigger) | 0/4 (`body`) |
| | WebKit | 4/4 | 0/4 |
| non-modal menu, Escape | both | 4/4 | 4/4 (the leaving popper's keyboard move) |
| non-modal Popover, either close | both | 4/4 | 4/4 (reka's popover clears its flag either way) |

A non-modal menu is glass's default (`DropdownMenu.vue`, `modal: false`), so this reaches every menu that does not pass `modal`. Among them are fourier's AppDock section menu, PlotToolsDock and the three admin menus. A keyboard reader who clicked into a field once, and later picks with the mouse, loses their place. Chromium focuses a clicked button, so a click on any button outside should do the same there (not read).

This is the "one owner" of round 2's route not taken. ROOT's lost case lets the surface's own return run, and reka's return rests on a flag glass's prevent leaves behind.
- **Route.** Own the return in glass for the menus: always prevent, and when focus is in the plate or on `body`, return it to the trigger unless a press outside closed the menu, which glass can note on the content's `interact-outside` that it already forwards. reka's flag then never decides. The Select and the modal Popover's handler already own theirs.
- **Witness.** `stale` on both menus and both popovers in both engines, with `tab`, `steal2`, `kbd` and `kbdpick` still green.

**B3. The release variant and the merge with phone-scroll are for heads that have moved.**
- **The variant does not apply to `release/11.1.2`'s head.** The head is c61bad04b (12:58: the slider range names, the detented Sheet's slider and option rows, the ✕'s rung, Command's term). `git apply --check` fails at `sheet/detents/use.ts`: the `EXIT_EDGE` hunk's context is the `INTERACTIVE` line, which a91a0fcfa and 07b6dbe3f rewrote. Every other file applies. With that hunk placed by hand (`c3-rel`), the tree typechecks and passes the `_shared`, sheet, dialog, menu, select, popover, tooltip, toast, motion and command suites (53 files, 298 tests), the head's new detented-Sheet tests among them. So it holds by meaning, but the file the freeze applies fails.
- **The merge notes are for phone-scroll's round 6.** The train ruled at 14:10 that the detented Sheet's slide leaves 11.1.2 (`slide.patch`, for 11.2.0), and phone-scroll's `cure.patch` became round 7 at 14:25. ROOT's merge, its `merged3` tree and its notes are against round 6 (`468189f6…`). On round 7, `detents/use.ts` is no longer shared, and the note "phone-scroll's side stands, and this patch's `EXIT_EDGE` and its `onFrame` lines go" is wrong. Followed as written, the detented Sheet lets go when its spring settles, as on v11.1.1 (about 760 ms in round 1; atlas's 828 to 834 ms). Item 3 would then be uncured on the detented Sheet, the surface O-441 names. `merged3-over-phone-scroll.patch` carries no `use.ts` hunk.
- **The detented Sheet on the 11.1.2 form** (`c3-m7`, the edge kept). Leave-finished lands on the frame after its last frame on screen at normal motion, and on the frame after the end frame under reduced motion:

  | close | Chromium | WebKit |
  |---|---|---|
  | Escape or a tap, normal motion | 377 to 406 ms | 388 to 401 ms |
  | Escape or a tap, reduced motion | 259 to 337 ms | 237 to 242 ms light, 486 to 496 ms dark |
  | a drag down from the grip, from its press, normal motion | 502 to 571 ms, about 340 ms after the release (read before 16:00 at a load of about 40; its log is gone) | not read |

  Chromium was read at a load of about 20 (`logs/m7-chromium-lf.jsonl`); at about 40 the reduced cells read 452 to 508 ms, the exit clock's frames stretched. The Dialog lands at 208 to 213 ms and the sliding sheets and the right-side drawer at 212 to 274 ms. Each lands two frames after its last light, the frame after round 7's end frame, as the 14:10 ruling has it. WebKit reads the Dialog at 210 to 230 ms.
- SITES.md's keyframes figure ("about 415 to 420 ms … read with the touch fix that ships beside this one") was read with the slide, which does not ship. On the form that ships it reads within about 40 ms of that, but it is not that tree's reading. colour's figures (the dialog about 190 to 215 ms, the drawer 200 to 275) hold on the 11.1.2 form at this load. ROOT's B3 tree is round 6's too; that reading stands by meaning (What holds).
- **Route.** Cut the variant against c61bad04b. Rewrite the phone-scroll notes for round 7: keep `EXIT_EDGE` and its `onFrame` lines, and drop the `parts` note. Rebuild the merged tree on round 7, and give SITES.md the detented figures from it.

### Should fix

- **ROOT's evidence trail is gone.** At 16:00 the main checkout was reset to HEAD and its untracked files removed, across every BL lane; this seat ran nothing there, and the owner was told. ROOT.md, SITES.md, `cure.patch` (`becc700e…`), the release variant (`7bb2c062…`) and phone-scroll's patches were back by 16:13; I checked the two patches against copies I had made from my trees. The 16:09 checkpoint (815dd1cbe) took those copies into git as `critic3/recovered/`, and I have since deleted them from the working tree, as they repeat files in place. Two things are still missing:
  - `harness/r3/`, with every log ROOT's tables cite;
  - round 2's kept patches, `cure-round2.patch` and `cure-release-11.1.2-round2.patch` (git holds them at 461ea638f as `cure.patch` and `cure-release-11.1.2.patch`).

  Before 16:00 I recounted some of the builder's logs with its readers, and they read as ROOT says: Chromium `tab` and `steal2`, WebKit `tabopt` and `steal2`, the final build's popover cells, the WebKit B3 log, and the cure's detented-Sheet `lf` rows on both reka builds. The rest of ROOT's readings can no longer be recounted. The next round restores `harness/r3/` or reads its cells again.
- **SITES.md, beyond B1 to B3:**
  - **daraksha.** The owner raised daraksha's caps at 15:15 (490 KB total, 130 KB Scripture; INBOUND O-445). daraksha's own note says 11.1.2's cure fits. "So the total goes from 2,059 B over to about 3,460 B over … before we decide anything about the total" should say that the release fits the new caps.
- **Parsimony.** The patch is 886 lines in against round 2's 897, but its source grew from 509 to 515. Two places could be smaller:
  - the last-input note puts two document capture listeners on every mounted Select, menu and popover, open or not, for the life of the page. Reading the kind of close from the close itself (reka's escape, outside-press and select events) would need none;
  - B2's route takes the lost case out of reka's hands, and that is a branch fewer.
- **A menu given its own `reference` takes no latch.** `reference` is not a declared prop of DropdownMenuContent, so a consumer's `:reference` arrives in `attrs`. Those are spread after `placementProps`, which carries the latch. keyframes passes one on its two dock menus (`MbabbMenu.vue`, ChromeDock's surface menu), so those follow their reference through the leave, as on v11.1.1. Anchor the latch on the consumer's `reference` when there is one, as the Popover does, and bind it after the attributes. Not read in a browser.
- **Implicit live regions.** The modal Popover's inert walk skips `[aria-live]` only. A `role="status"`, `role="alert"` or `role="log"` region without the attribute goes inert, and its news stops while the popover is open. v11.1.1's `aria-hidden` walk had the same gap, so this is not a regression; `[aria-live], [role="status"], [role="alert"], [role="log"]` closes it in the one selector.

### Not run

- **No screen reader, no Safari, no device.**
- **The Select at 1440 in WebKit**, opened by a mouse (`steal2`, `scroll`, `sticky`, `sbox`, `move`): its trigger's click times out in the probe on every tree, as in rounds 1 to 3.
- **The drag close on the 11.1.2 form in WebKit**, and in Chromium after 16:00 (round 2's probe has no drag cell).
- **No site build.** The sticky routes are read from fourier's and value.js's source.
- **ROOT's other lanes.** colour-mix, overflow, dock-frames, carousel and atlas-rows were not checked beside the patch this round.
- **reka 2.11.0 on the cure.** ROOT's 104 cells there were in its log before 16:00; I recounted only the detented Sheet's rows. This round's changes do not touch that path.
- **Runs stopped.** The guard stopped one Chromium run (`steal2`) at its 20-minute bound (exit 124). Its clock had included 18 minutes waiting for the seat during the WebKit run, and every cell had been written before the stop, so it was not run again. No run was refused.

### Trees

The six trees (`trees/c3-base`, `c3-cure`, `c3-compose`, `c3-rel`, `c3-m7`, `c3-v952`, about 160 MB, their `node_modules` links) are still on disk. The session's permission check refused their `rm -rf`, and it was not tried another way, so they are left for the owner to delete and are not in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Their readings are all in `critic3/logs`.

`critic3/` keeps the page, the probes, the scripts and the logs. The 16:00 reset took this round's first harness and logs: a Chromium smoke of the sticky cells (light, normal), the first `c3-m7` Chromium read and the unit logs. Every figure above was read again after it, except the drag close on the 11.1.2 form. The first WebKit run was queued before the reset; I stopped it while it still waited for the lock, since its script was gone, and it read nothing.

## Round 4 (2026-11-29, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, three blocking.** Round 3's three blocking items are cured as ROOT says:
- a trigger in a stuck sticky bar or a scroll box holds the leaving plate (the builder's logs, recounted);
- glass owns the menus' and popovers' return, so the menu's second close after a press outside ends on the trigger;
- the release variant applies to `release/11.1.2`'s head, and the merge notes are for phone-scroll's round 7, with `EXIT_EDGE` kept.

Three things stop the patch as it stands:
- the latch moves the held box by whatever the trigger has travelled when any scroll comes. A re-lay during the leave is carried at the next scroll anywhere on the page, in one frame. fourier's section pick re-lays the dock and then sets `<main>`'s scroll, which is S3's route;
- for the Select and the modal menu, the close puts focus on the trigger while reka still has the page under `aria-hidden`. That lasts the whole leave, about 175 to 230 ms in both engines, a state v11.1.1 never reaches. Chromium's tree still exposes the trigger; WebKit's is unread;
- SITES.md gives colour a WebKit figure on colour's reka. No log holds one, and ROOT's nearest WebKit reading falls outside it.

### How it was read

- **Trees** (under `trees/`, deleted after the readings, logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`):
  - `c4-base`: a `git archive` of `v11.1.1` without `docs/`, made its own git root, with `node_modules` linked to the main checkout;
  - `c4-cure`: the same with `cure.patch` (sha256 `5634d59c…`), which applies clean. Its diff is 15 files, 909 in and 149 out (800 and 40 with `-w`), with the source at 507 and 145, as ROOT says.
- **Apply checks** ran in a scratch git index (`critic4/compose4.sh`), with no tree.
- **Builds.** Both trees' demos were built through the guard with this round's page.
- **Witness.** `critic4/` holds the page, the probe, the scripts, two unit cells and the logs:
  - the page (`app/Page.vue`) is the round-3 critic's, with `dock=1`: the trigger in a fixed bar over a page that scrolls;
  - the probe (`probe4.mjs`) has two suites:
    - `relay`: the trigger re-laid 30 px in the leave's second frame, then the page scrolled 120 px in its fourth;
    - `ariahid`: where focus is on every frame of the leave against reka's `aria-hidden`, and in Chromium the focused node's accessibility record;
  - `tests/relay-scroll.test.ts` and `tests/hidden-focus.test.ts` are copied into a tree's `tests/components/_shared/` to run.

  Every browser cell runs light and dark, normal and reduced motion. One browser per run and a context per cell, each closed in `finally`. The preview server is a child of the guarded run and stops on exit, and `seat.sh` keeps one heavy run per seat. WebKit ran under `--exclusive webkit` (Not run has the run's history). The Select at 1440 opened by a mouse is skipped in WebKit, as in rounds 1 to 4. `sum4.py` gives the verdicts. The unit cells ran under `--light`.
- **Read in full:**
  - the patch, the release variant's new modules (the same as the patch's), ROOT.md (round 4, with round 3 below it) and SITES.md;
  - round 3's critique, the scope's O-442 section and O-441's leave-finished row, and INBOUND O-441, O-442 and O-445;
  - value.js's records: fourier's JUDGE (B1, S3, S4), colour's GLASS-RELAY (items 1, 2 and 4), keyframes' GLASS (items 1 and 2) and the head of daraksha's BUDGET;
  - reka 2.10.1's `usePresence.js`, `useHideOthers.js`, `FocusScope.js`, `SelectContentImpl.js` and `DropdownMenuContent.js`, and reka 2.11.0's `DropdownMenuContent.js`.
- **Consumers, each from origin/master:**
  - fourier-analysis (8fa4188): `App.vue`, `AppDock.vue`, `AnimationControls.vue`, `FourierTimeline.vue`;
  - keyframes.js: `EasingField.vue`, `ChromeDock.vue`, `MbabbMenu.vue`, `SharePopover.vue`;
  - value.js (b447e4304), daraksha (`TextSeat.vue`), sci-report, the live line `.u-build/lv-atlas` and gaggle, for every `reference` given to a popover, a menu or a Select.

### What holds

- **Apply.** The patch applies alone to `v11.1.1`. Beside each lane's patch as it stands now, the results match ROOT's table:
  - both orders beside colour-mix, phone-scroll's scrim, overflow v12, dock-frames (`3536bc14…`), carousel (`4bd87d2f…`) and repin-ink;
  - neither order beside phone-scroll's cure (round 7, `7a11849e…`), in `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue` and `SheetContent.vue`;
  - neither order beside atlas-rows, in `SheetContent.vue`.
- **The release variant** (`f4a287ae…`) applies to `release/11.1.2` at c61bad04b and at its head, 980ecba68, which is `~/Programming/.glass-release-1112`'s head. The merged form also applies: phone-scroll's round 7, then `harness/r4/merged-over-phone-scroll.patch` (`e70dfa2c…`), on both heads (28 files, 1,726 in and 221 out). Its `leaving-popper.ts` and `held-leave.ts` are the patch's, byte for byte.
- **Checks on the cure.** `vue-tsc -p tsconfig.src.json` passes. The patch's four test files pass (23 tests).
- **The builder's logs**, recounted with its `sum-c3.py`, read as ROOT says:
  - in Chromium, `sticky` and `sbox` 16/16, `stale` 16/16, `tab` 20/20 and `steal2` 20/20;
  - in WebKit, `sticky` and `sbox` 12/12, `stale` 16/16, `tabopt` 20/20 and `steal2` 16/16;
  - on the merged tree, `sticky` and `stale` 16/16 in Chromium;
  - the merged tree's detented Sheet: 372 to 405 ms in Chromium and 388 to 409 ms in WebKit at normal motion.
- **A re-lay alone holds.** In my `relay` cells the cure holds the plate through the 30 px re-lay, frame after frame, until the scroll comes (below).
- **The order the return rests on.** reka's `DropdownMenuContent` is `mergeProps(forwarded, { onCloseAutoFocus: handleCloseAutoFocus })` in 2.10.1 and in 2.11.0, so glass's listener runs first and its prevent decides. Also, reka's menu returns focus in a `setTimeout` after the unmount, after its page hide has lifted.
- **Consumers.**
  - keyframes' two dock menus pass their trigger's `$el` as `reference`, and the menu now latches on it.
  - fourier's About popover and daraksha's text popover pass an element.
  - fourier's timeline caret is a Tooltip.
  - No consumer gives a popover, a menu or a Select content its own `id`, which `content()` reads through `getElementById`.
- **Lint.** ROOT.md, SITES.md and this critique lint clean.

### Blocking

**B1. The latch carries a re-lay at the next scroll, from any scroller.** `follow` runs on every capture `scroll` on the window. It moves the held box by the trigger's travel since the last read, and the last read is the close's, so a re-lay counts as scroll travel. A re-lay, then a scroll anywhere, moves the plate by the whole re-lay in the scroll's frame. ROOT names the case ("No cell and no site found reads it"). The site is the one S3 came from.

`relay`, light and dark, normal and reduced motion: the trigger re-laid 30 px in the leave's second frame, the page scrolled 120 px in its fourth. The plate's largest travel over the frames it paints, against its first frame (on the screen for the fixed bar, against the page for the trigger in the page); the popovers' own exit is 8 px:

| cell | engine | v11.1.1 | cure |
|---|---|---|---|
| `relay-dock-*`: the trigger in a fixed bar; Select, menu, Popover, modal Popover | Chromium | 0/16 (30 px, with the trigger) | 0/16 (29 to 30 px) |
| | WebKit, no Select | 0/12 | 0/12 (29 to 30 px) |
| `relay-flow-*`: the trigger in the page | Chromium | 0/16 (30 px) | 0/16 (29 to 30 px) |
| | WebKit, no Select | 0/12 | 0/12 (28 to 30 px) |

On the cure the plate stands at 248 px through the re-lay. Then, in the frame the page scrolls from 300 to 420 px, it moves to 278 in one step under the fixed bar that did not scroll: at opacity 0.95 in Chromium and 0.78 to 0.79 in WebKit (`logs/c4-cure-*-relay.jsonl`). On v11.1.1 the plate moves with the trigger at the re-lay. On the cure it moves the same distance frames later, at the scroll, in one step. Where the re-lay is a tween, as on fourier's dock, v11.1.1 slides with it, while the cure jumps the whole distance in the scroll's frame, at either motion. The unit cell `tests/relay-scroll.test.ts` reads the same with no browser. The trigger is re-laid 30 px, then a box it does not sit in sends a scroll, and the held box goes from 700 to 730 (`logs/units-cure.log`).

The site is fourier's dock (`AppDock.vue`, `App.vue`). `onTabSelect` pushes the route and re-lays the dock: the section's name changes the run's width, and on a phone the dock folds. That is S3's 6 to 32 px, and 36 to 91 px under reduced motion. The dock sits beside `<main>`, the app's only scroller. Its `afterEach` restores the section's offset: `await nextTick(); requestAnimationFrame(() => { mainEl.value.scrollTop = restored; })`. That is a scroll in the menu's leave whenever the reader was not at the section's remembered place. So on the cure the leaving Sections menu holds through the re-lay, then jumps by it when `<main>` scrolls, under reduced motion as well. SITES.md's fourier line ("the menu now stays put … 0 px with the fix") and its "Every site" line on a fixed dock hold only when nothing scrolls during the leave.

- **Route.** Absorb a re-lay into the read on the frame it lands, so a scroll moves the box only by what that scroll carried. For instance, read the trigger's box once a frame while the plate leaves, and in the scroll listener move the box by the travel since that read. A re-lay and a scroll in the same frame still mix; no site found does that. The sticky case keeps working, since the travel across a scroll is still the trigger's own.
- **Witness.** `relay` in both engines at 0 px (8 for the popovers' exit), with `sticky`, `sbox`, `scroll` and `move` still green, and the unit cell passing. Under reduced motion as well, since the step is one frame at either motion.

**B2. The Select and the modal menu put focus on a trigger that reka hides.** reka's `SelectContentImpl` and `MenuRootContentModal` call `useHideOthers(content)`. That puts `aria-hidden="true"` on every node beside the content's line, the trigger's included, and lifts it only at the unmount (`onUnmounted(() => undo())`). On v11.1.1, focus stays in the plate while it leaves, and the plate is what the hide leaves exposed. The return to the trigger then comes at the unmount. For the Select it is in the same task as the hide's lift, from the focus scope's unmount event, so no frame paints between them. For the menu it comes after the lift, in a `setTimeout`. The cure moves focus to the trigger once the close has rendered, for every close but a press outside. So for the whole leave the focused node sits under `aria-hidden`. When the hide lifts, focus does not move again, so a reader whose tool skipped the hidden node is not told of the trigger later.

The unit cell `tests/hidden-focus.test.ts` uses glass's Select and a modal DropdownMenu, with the leave held by a computed animation name that reka's Presence waits on. Focus is on the second row, and the cell reads the leave after the close (`logs/units-hidden-focus-*.jsonl`):

| | v11.1.1 | cure |
|---|---|---|
| Select | focus in the plate; the trigger under `aria-hidden` | **focus on the trigger, under `aria-hidden`** |
| modal menu | focus in the plate | **focus on the trigger, under `aria-hidden`** |

`ariahid`, light and dark, normal and reduced motion: open from the focused trigger with Enter, ArrowDown, then Escape (or open with the mouse and click the second row). The count is the frames of the leave, the plate still mounted, with focus on a trigger under `aria-hidden="true"`:

| cell | engine | v11.1.1 | cure |
|---|---|---|---|
| Select at 1440 (opened from the keyboard) | Chromium | 0/4 (focus in the plate) | **4/4 red: 22 to 29 frames, 182 to 228 ms** |
| | WebKit | 0/4 | **4/4 red: 12 to 14 frames, 179 to 206 ms** |
| the Select's sheet form at 390 | Chromium | 0/4 | **4/4 red: 25 to 29 frames, 194 to 227 ms** |
| | WebKit | 0/4 | **4/4 red: 12 to 14 frames, 175 to 208 ms** |
| modal menu, Escape | Chromium | 0/4 | **4/4 red: 23 to 28 frames, 190 to 221 ms** |
| | WebKit | 0/4 | **4/4 red: 12 to 15 frames, 175 to 222 ms** |
| modal menu, a mouse pick | Chromium | 0/4 | **4/4 red: 25 to 29 frames, 195 to 228 ms** |
| | WebKit | 0/4 | **4/4 red: 12 to 14 frames, 185 to 215 ms** |
| modal Popover; non-modal menu | both | 0/4; 0/4 per engine | 0/4; 0/4 per engine |

Chromium repairs this case. 50 ms into the leave, the focused trigger's accessibility record is not ignored (a combobox named "Easing", a button named "Sections"), so Chromium's tree still exposes it under `aria-hidden`. What that leaves in Chromium is the authoring state ARIA rules out: focus on a node inside `aria-hidden`. Whether WebKit, and VoiceOver with it, repairs the same way is unread. Playwright reads WebKit's tree only through its own ARIA computation, which follows the attribute. The modal Popover does not meet this, since its own hold lifts in the close before focus moves; a non-modal menu or popover hides nothing.

This reaches every Select and every modal menu: an Escape or a keyboard pick, and now a pick with the mouse or a tap. Among them are fourier's easing and tier Selects and colour's space Select, and atlas's three dock Selects once atlas takes 11.1.x. ROOT's "a screen reader … not run" covers it, and SITES.md's "screen readers skip it" is about the modal Popover only.
- **Route.** The page's hide has to lift from the trigger's line when focus goes there. Two ways:
  - the leaving popper lifts `aria-hidden` from the trigger's ancestors at the close, as the modal Popover's hold lifts at the close. reka's undo at the unmount then finds them clear;
  - or the close holds the return until the hide lifts and carries the reopen key to the trigger another way.

  Only the hide's line to the trigger may lift: a Select inside a modal Dialog must leave the Dialog's own hide of the page in place.
- **Witness.** `ariahid` in both engines at 0 frames, with `kbd`, `kbdpick`, `tab`, `steal2` and `sheetsteal` still green, and the unit cell passing.

**B3. SITES.md gives colour a WebKit figure on colour's reka that no log holds.** "About 190 to 215 ms after the close for the dialog, and 200 to 275 ms for the drawer, in Chromium and WebKit on colour's reka." colour's reka (2.11) was read in Chromium only, in rounds 1 and 3, and this round built no reka 2.11 tree. ROOT's WebKit reading of the right-side sheet, the drawer's shape, is on reka 2.10.1 on the merged tree: 299 to 300 ms at normal motion (`harness/r4/logs/m7-webkit-lf-*.jsonl`), outside the note's range. This is round 2's B3 again in kind.
- **Route.** Say "in Chromium on colour's reka", and give WebKit's figure from the merged tree on 2.10.1 (the dialog 209 to 225 ms, the drawer about 300). Or read reka 2.11 in WebKit.

### Should fix

- **A consumer's own box loses its law in the leave.** keyframes' `EasingField.vue`, in the short layout, passes a virtual reference pinned to the screen's top (`y` is the root font size), with the trigger as its `contextElement`. The latch keeps that box from the close and moves it by the trigger's travel on a scroll. So a scroll of the controls pane during the picker's leave carries the panel down off its pin, where v11.1.1 held it at the top (read from source, not in a browser). The B1 route could read a consumer's virtual box afresh on a scroll and hold only its re-lay.
- **The reopen after a moved trigger still steps 30 px in its first frames**, as in rounds 1 to 4 (ROOT: "read, not cured"). The owner's law is that nothing changes instantly.
- **The ContextMenu's focus.** Its plate is now inert from the close, and it has no trigger. So focus in it falls to `body` for the leave, where v11.1.1 kept it in the plate until reka's return. ROOT names no witness. A key pressed during that leave goes nowhere.
- **ROOT's B1 text.** "A re-lay and a later scroll in the same leave … No cell and no site found reads it" is the B1 case, and fourier's dock is its site. "fourier's contents bar does not re-lay its trigger on a pick" is true; the dock does.

### SITES.md

With B1 cured, the fourier dock line and the "Every site" fixed-dock line stand. With B2 cured, the keyboard lines stand as written. B3 is the colour line. The daraksha, keyframes and fourier popover lines read true against the builder's logs and my reading.

### Not run

- **A refused run.** At 19:35 the guard refused my Chromium `ariahid` run: disk low, 35 GB free, with the flag set below 40 GB and cleared above 60.
  - I stopped that run and did not retry it while the flag stood.
  - My first WebKit run, queued at about 19:24, was still waiting for the lock. I stopped it at 19:37, before it read anything (`logs/wk-run-1.log`), so it would not start a browser run under the flag.
  - The flag cleared at 19:55. I then ran `ariahid` in Chromium once, and one WebKit run under `--exclusive webkit`. That run took the lock at 20:07 after about 9 minutes and read for 4; it was not refused or stopped.
  - My second pass of the builder's `sticky`, `stale` and `tabopt` cells in WebKit was dropped from that run to keep it short. Those rows stand on the builder's logs, recounted above.
- **WebKit's accessibility tree.** Playwright reads it only through its own ARIA computation, so whether WebKit exposes a focused node under `aria-hidden` is unread (B2).
- **No screen reader, no Safari, no device.**
- **No site build**, no daraksha `check-budget.mjs`, no library byte build (ROOT's figures stand unchecked).
- **reka 2.11 on the cure**, in either engine.

### Deleted

`trees/c4-base` and `trees/c4-cure` were deleted once read, each logged in `~/.dev-logs/disk-reclaim/DELETED.tsv`. `critic4/` keeps the page, the probe, the scripts, the unit cells and the logs. The round-3 critic's six trees (`trees/c3-*`) are still on disk; they are not this seat's.
