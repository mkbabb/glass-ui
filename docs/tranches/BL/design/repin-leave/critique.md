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

## Round 5 (2026-12-01, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, one blocking.** Round 4's three blocking items are cured as ROOT says, in Chromium and Playwright's WebKit, light and dark, normal and reduced motion:
- a 30 px re-lay during the leave, then a page scroll two frames later, moves the plate 0 px (the popovers' own 8 px exit), with the trigger in a fixed bar or in the page;
- the Select at 1440 and at 390, and the modal menu closed by Escape or by a pick, put focus on a trigger that is out of reka's hide on every frame of the leave;
- SITES.md gives colour Chromium's figures on its reka and WebKit's on the release's reka, and the merged tree's log holds the WebKit ones.

One thing stops the patch as it stands:
- a pick in a sub-menu leaves focus on `body`. The root menu's leaving popper treats a row of its own sub-menu as focus outside its plate, so the close moves nothing. At the unmount glass prevents reka's return while that row still holds focus, and focus then falls to `body`. On v11.1.1 reka's return sent it to the trigger. colour's palette card menu cascades its Export formats this way at a desk.

### How it was read

- **Trees** (under `trees/`): `c5-base` and `c5-cure`, made at 22:23 on Nov 29 by this round's first seat, which the owner's pause stopped. Before using them I checked both:
  - `c5-base` matches a fresh `git archive` of `v11.1.1` without `docs/`, file for file;
  - `c5-cure`'s diff is `cure.patch` (sha256 `481f0d74…`), line for line.

  Each is its own git root, with `node_modules` linked to the main checkout.
- **Apply checks** ran in a scratch git index (`harness/r5/compose5.sh`), plus `git apply --check` on the release checkout. No tree was used.
- **Builds.** Both trees' demos were built through the guard with `critic5/app`. That is the first seat's page: round 5's page, plus three layouts where a pick opens a modal Dialog. This round adds `s=menusub`, a menu with an Export sub-menu.
- **Witness.** `critic5/` holds the page, the probes, the scripts and the logs:
  - `probe5c.mjs` (the first seat's), suite `dlghide`: a modal menu, a non-modal menu, a ContextMenu and a Select, each with a pick that opens a modal Dialog. On every frame the Dialog is open, the cell reads whether the page's field is under `aria-hidden`;
  - `probe5s.mjs`, suite `sub`: open the menu from its focused trigger, ArrowDown to Export, ArrowRight into the sub-menu, then pick its first row in one of three ways:
    - `key`: Enter;
    - `twin`: Enter, then Enter again 60 ms later;
    - `mouse`: a click.

    The cell reads where focus is on every frame and where it ends, and what was picked, for the non-modal and the modal menu;
  - `probe5r.mjs`: the builder's `probe5.mjs` with the relay cell's scroll frame settable (`SCROLL_N`). By default the re-lay is set in the leave's first frame callback and the scroll two frames later;
  - the builder's `probe5.mjs`, `harness/r4/probe-c3.mjs` and `harness/r2/probe.mjs`, through `run.sh`.

  Every browser cell runs light and dark, normal and reduced motion. Each run uses one browser and a context per cell, each closed in `finally`. The preview server is a child of the guarded run and stops on exit, and `seat.sh` keeps one heavy run per seat. WebKit ran once under `--exclusive webkit`: queued at 11:23, it took the lock at 11:48 and read until 11:56. It was not refused or stopped. The Select at 1440 opened by a mouse is skipped in WebKit, as in rounds 1 to 5.
- **Unit cells.** The round-4 critic's `relay-scroll.test.ts` and `hidden-focus.test.ts` ran under `--light`, copied into each tree's `tests/components/_shared/` and removed after.
- **Read in full:**
  - the patch, ROOT.md's round 5, SITES.md and rounds 1 to 4 of this critique;
  - the scope's O-442 section (the overlay leave, and the reduced-motion rows beside it) and O-441's leave-finished row;
  - reka 2.10.1's `useHideOthers.js`, and its difference from colour's reka 2.11.0 in `useHideOthers`, `MenuRootContentModal`, `SelectContentImpl` and `MenuSubContent` (the hide is the same code);
  - glass's `DropdownMenuSubContent.vue`.
- **Consumers, each from origin/master:**
  - value.js (b447e4304): `PaletteCardMenu.vue`, `ProfileSection.vue`, `MobileMenuDropdown.vue` and the dock's slug edit;
  - keyframes.js (67654b86): `EasingField.vue`;
  - fourier-analysis (8fa4188), daraksha (b32d598), sci-report and atlas's live line, for every sub-menu, modal menu and force-mounted popper;
  - gaggle (648b2b05) and Home Assistant (a820751bb), neither of which takes glass on origin/master, and gaggle-site's dashboard, which takes glass and has no sub-menu.

### What holds

v11.1.1 against the cure, light and dark, normal and reduced motion:

| witness | engine | v11.1.1 | cure |
|---|---|---|---|
| `relay`, a 30 px re-lay, then a 120 px page scroll two frames later; the trigger in a fixed bar and in the page; Select, menu, Popover, modal Popover | Chromium | 0/32 (30 px) | 32/32 (0 px; the popovers' 8) |
| | WebKit, no Select | 0/24 (the round-4 critic's logs) | 24/24 |
| `ariahid`, frames of the leave with focus on a trigger under `aria-hidden`: Select at 1440 and at 390, modal menu by Escape and by a pick, modal Popover, non-modal menu | Chromium | 24/24 (focus in the plate) | 24/24 (0 frames; focus on the trigger) |
| | WebKit | 24/24 (the round-4 critic's logs) | 24/24 |
| `dlghide`, a modal menu, a non-modal menu and a ContextMenu whose pick opens a modal Dialog (Enter and a click) | Chromium | 20/20 (the page hidden on every frame) | 20/20 |
| | WebKit | 20/20 | 20/20 |

More, on the cure:

- **The lift leaves a Dialog opened from the pick alone.** That was the first seat's question: whether the close lifts the hide from a node a modal Dialog, opened by the same pick, also hides. It does not. The Dialog takes focus in the same flush, before the close's handoff runs, so the handoff finds focus outside the plate and lifts nothing. The Select variant of the cell reads nothing on either tree: its Dialog never opens there.
- **Chromium, the rest of round 5's and the earlier suites:**
  - `glide`: 20/20, largest step 10 to 10.3 px;
  - `ctx`, `vbox` and `dlgsel`: 4/4 each;
  - `sticky`, `sbox`, `scroll` and `move`: 64/64;
  - `stale` 16/16, `tab` 20/20, `steal2` 20/20, `sheetsteal` 4/4;
  - `kbd` 48/48 and `kbdpick` 24/24.
- **Unit cells.** `relay-scroll.test.ts` passes on the cure. `hidden-focus.test.ts` passes on both trees: on v11.1.1 focus stays in the plate, and on the cure the trigger is out of the hide.
- **Checks.** `vue-tsc -p tsconfig.src.json` passes. The `_shared`, sheet, dialog, menu, select, popover, tooltip and toast suites and the popover contract pass: 34 files, 222 tests.
- **Size.** As ROOT says: 974 in and 147 out, 865 and 38 with `-w`; the source is 504 and 143 against round 4's 507 and 145. The added source lines that are code went from 369 to 404, and those that are comments from 138 to 100. ROOT says so.
- **Apply.** The patch applies alone to `v11.1.1`, and beside each lane's patch the results match ROOT's table (`critic5/logs/compose-d1.txt`). Every sibling patch is the one ROOT read.
  - **The release variant.** It applies to `release/11.1.2` at 697e7b750, still `~/Programming/.glass-release-1112`'s head, and to 980ecba68 and c61bad04b. A `git apply --check` on the release checkout passes.
  - **The merged form.** phone-scroll's round 7, then `harness/r5/merged-over-phone-scroll.patch` (`d8d3ab6c…`), applies on all three heads.
  - Both keep `EXIT_EDGE`. The variant's `leaving-popper.ts`, `held-leave.ts`, menu, both popover files, `reveal.css` and tests are the patch's, byte for byte.
- **B3, colour's figures.** The merged tree's WebKit log on reka 2.10.1 (`harness/r4/logs/m7-webkit-lf-*.jsonl`) reads:
  - the dialog and the lazy dialog, by Escape: 209 to 225 ms;
  - the right-side drawer: 299 to 300 ms, and 242 ms reduced.

  SITES.md gives the same. In Chromium on reka 2.11.0 the newest log (round 2's, `harness/r2/logs/cure211-chromium-*`) reads the dialog at 188 to 208 ms and the drawer at 242 to 259. Round 1's logs reach 236, and 261 to 270 on taps under load, so "about 190 to 215" is narrow at its top.
- **keyframes' easing picker.** `EasingField.vue` pins its box's `y` to the root font size and takes its `x` from the trigger, with the trigger as `contextElement`, as the `vbox` page does. The latch reads that box, so the box holds through a scroll of the pane.
- **daraksha.** The builder's `check-budget.mjs` outputs read as SITES.md says, and both pass:
  - Scripture: 126.8 KB on v11.1.1 and 126.9 KB on the cure, against 130;
  - the total: 483.6 KB and 485.3 KB, against 490.
- **Lint.** ROOT.md, SITES.md and this critique lint clean. The patch's source comments carry no ids.

### Blocking

**B1. A pick in a sub-menu leaves focus on `body`.** `useLeavingPopper` reads "in the plate" as `content().contains(el)`. A sub-menu's plate is portaled on its own (`DropdownMenuSubContent.vue`), so its rows are not in the root's plate. So, for a pick in a sub-menu:
1. at the close, focus on the sub-menu's row is not "in the content", so `focused` is null and the handoff to the trigger does not run;
2. at the root's unmount, `closeAutoFocus` prevents reka's return. The row still holds focus there, so `lost()` is false and glass sends focus nowhere;
3. the sub-menu unmounts and focus falls to `body`.

On v11.1.1 reka's root menu returns focus to its trigger after the unmount. The sub-menu's plate is also not inert while it leaves, so a key pressed in the leave still reaches its row, on both trees.

`sub`: where focus ends, and what was picked:

| cell | engine | v11.1.1 | cure |
|---|---|---|---|
| `key`, Enter on the sub-menu's row; non-modal and modal | Chromium | the trigger, 8/8 | **`body`, 8/8** |
| | WebKit | the trigger, 8/8 | **`body`, 8/8** |
| `mouse`, a click on the row | Chromium | the trigger, 8/8 | **`body`, 8/8** |
| | WebKit | the trigger, 8/8 | **`body`, 8/8** |
| `twin`, Enter, then Enter 60 ms later | Chromium | the row picked twice, 8/8 (then the trigger) | **the row picked twice, 8/8 (then `body`)** |
| | WebKit | the same, 8/8 | **the same, 8/8 (then `body`)** |

On v11.1.1, focus sits on the row through the leave, rests on `body` for about 5 ms once the plates have gone (202 to 322 ms after the pick), then lands on the trigger. On the cure it falls to `body` at the same moment and stays there (`critic5/logs/*-s5-sub.jsonl`).

This goes against "one owner for the focus return", which round 3 asked for and round 4 built. It is a v11.1.1 behaviour the patch takes away.

The site is colour's palette card menu (`PaletteCardMenu.vue`):
- at a desk (a fine pointer, wider than 40rem), Export cascades as a sub-menu (`DropdownMenuSub`), and its five format rows close the menu when picked;
- the menu is non-modal and has no `close-auto-focus` of its own.

So after a keyboard reader exports a palette, focus is on `body`, where 11.1.1 put it back on the card's menu button. SITES.md's "Every site" lines on this ("no longer answers the keyboard"; focus "goes back to the trigger") do not hold for a sub-menu's row. No other consumer uses a sub-menu.

- **Route.** Give the root's leaving popper its sub-menus:
  - make a sub-menu's plate inert while its root menu is closed (one binding in `DropdownMenuSubContent.vue`), so a key in the leave reaches no row;
  - count focus in the menu's own sub-menu plates as in its plate, at the close and at the unmount. For instance, the menu could pass its sub plates through `content`, or `inside()` could take an element in a `[data-slot="menu-sub-content"]`.

  The close then hands focus to the trigger, as it does from the root's rows, and Enter reopens the root.
- **Witness.** In both engines and both schemes, at both motions:
  - `sub`: focus ends on the trigger after a pick by Enter or by the mouse, non-modal and modal;
  - the Enter 60 ms after the pick reopens the root, with one pick;
  - the same on a ContextMenu with a sub-menu;
  - `kbd`, `kbdpick`, `tab`, `stale` and `ariahid` still green.

### Should fix

- **A scroll in the frame after a re-lay still takes the re-lay, for the menu and the Select.** `probe5r.mjs` with `SCROLL_N=3`: the same `relay` cell, with the scroll set one frame after the re-lay instead of two. In Chromium, light and dark, normal and reduced:

  | surface | v11.1.1 | cure |
  |---|---|---|
  | Popover, modal Popover; fixed bar and page | 0/16 (30 px) | 16/16 (0 px; 8) |
  | menu, Select; fixed bar and page | 0/16 (30 px) | **0/16 (30 px, in one frame)** |

  The latch takes each frame's read in a frame later. A menu's and a Select's frame callback runs before the page's in each frame, because their close reaches glass in the same render as reka's. So a re-lay set in frame *n* is read in frame *n+1* and taken in at *n+2*. A scroll set in frame *n+1* reports at *n+2*, before that. ROOT's "set within one frame of each other" covers this only if one frame apart counts as within one frame. Its "Found while building it" names only the popover's order.

  No site found does this: fourier's dock is re-laid and then `<main>` scrolls in the next frame, but `<main>` does not hold the dock. Two ways to close it:
  - take a frame's read in at once unless a scroll of the trigger's boxes is pending, by comparing the window's and the trigger's scroll ancestors' offsets with those at the last scroll event. That drops the lag in both orders;
  - or name the window per surface in ROOT.

  WebKit was not read for this cell.
- **The glide travels under reduced motion.** The scope's reduced-motion rows for 11.1.2 say "under reduced motion nothing cuts and nothing travels" (P6). The reopen's glide carries the plate up to the trigger's whole re-lay (30 px in the cells) over about 13 frames at either motion, and ROOT says so ("It runs under reduced motion too"). SITES.md's line ("it glides back to the trigger over about a dozen frames") does not say it runs under reduced motion too.

  The glide also counts frames, not time: about 200 ms at 60 Hz and about 100 ms at 120 Hz. The reduced form (a fade at the trigger's place, or the owner's P6 answer) should be named in ROOT and SITES. Until then, the reduced-motion travel is a known gap.

### Notes

- **A force-mounted popper never ends its loop.** A consumer's `force-mount` on `PopoverContent` or `DropdownMenuContent` reaches reka through the attributes and keeps the plate mounted when closed. So the latch reads the anchor's box every frame for as long as the page lives, and a reopen glides from the box held since the close. No consumer and no glass part force-mounts these. Ending the loop at the leave's end rather than the unmount would close it.
- **colour's reka in WebKit was read once,** on round 2's code: `harness/r2/logs/cure211-webkit-lf-dialog-esc+sheet-esc.jsonl` (the dialog 199 to 214 ms, the drawer 270 to 275 ms, and 223 to 226 ms reduced). If the Dialog's and the Sheet's leave-finished path is unchanged since round 2, SITES.md could give colour those figures.
- **Two runs were disturbed by my own edits.** I edited `ch.sh` and `run.sh` while a chunk was reading them. That chunk ran the one-frame relay cell a second time, whose identical rerun overwrote the log, and printed a syntax error after its last spec. No cell was lost, and the figures above are the final files'.

### SITES.md

With B1 cured, the "Every site" keyboard and focus lines stand, and colour's section can name the palette card's Export cascade. The glide line should say that it runs under reduced motion, or what replaces it there. The colour, keyframes, fourier and daraksha figures read true against the logs above.

### Not run

- **WebKit, in part.** WebKit read `dlghide` and `sub` on both trees, and `relay` and `ariahid` on the cure. The builder's round-5 WebKit readings stand for the rest of round 5's suites. The one-frame relay cell was read in Chromium only.
- **Unchanged paths.** leave-finished, the halo, `tap`, `over` and `press` were not read again: ROOT says their code is round 4's, and the patch's text bears that out.
- **The merged tree and the release variant in a browser.** Their leaving popper is the patch's, byte for byte, so B1 holds there too, by reading.
- **reka 2.11 in a browser.**
- **No screen reader, no Safari, no device.**
- **No site build and no library byte build.** daraksha's figures are the builder's `check-budget.mjs` outputs.

No run was refused or stopped.

### Trees

`trees/c5-base` and `trees/c5-cure` (about 60 MB, with their `node_modules` links) are still on disk. The session's permission check refused their removal, and I did not try another way. So they are left for the owner to delete, and they are not in `~/.dev-logs/disk-reclaim/DELETED.tsv`. Their readings are all in `critic5/logs`. The round-3 critic's trees (`trees/c3-*`) are not this seat's.

## Round 6 (2026-12-02, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, three blocking.** Round 5's blocking item is cured as ROOT says, in Chromium and Playwright's WebKit, light and dark, normal and reduced motion. A pick in the Export sub-menu, by Enter or by a click, hands focus to the menu's trigger at the close, and an Enter 60 ms after the pick reopens the menu on Export with one pick. The same holds on a ContextMenu. Round 5's first should-fix is cured too: a scroll one frame after a re-lay moves the plate 0 px. The source is 506 lines in and 144 out, under round 4's 507 and 145.

Since this round was built, 11.1.2 shipped without the lane (0a1b23b31, Dec 1 13:52), and 11.1.3 (330a187a5) and 11.2.0-rc.2 (2ffa97b9e) followed. Read against those heads, three things stop the patch as it stands:
- **The Dialog and the Sheet lose `data-leave-key`.** atlas's route wait and keyframes' `surfacesLeft` find leaving surfaces by `[data-leave-key][data-state="closed"]`. With the patch they find no leaving Dialog or Sheet and resolve at once, so the page changes while the surface still paints. atlas's search palette and drawers are such surfaces, and atlas's 400 ms cap on that wait is the one row 10 is to lift.
- **The release variant applies to neither head.** The merged form applies to both and is the form that lands. The record does not name it so.
- **SITES.md is written for 11.1.2 on 11.1.1's bytes.** On the base daraksha will take, the lane leaves it 1,559 B under its total cap, where SITES says 4,711 B. Its keyframes line holds only once the first item is cured.

### How it was read

- **Resumed.** This seat first ran at 13:17 on Dec 1, then from 18:00 today until the 18:36 pause for the reboot, and again from 19:30. Its trees were made at 17:59 to 18:03 today. Before using them after the reboot I checked each with `git -C`:
  - `k6-base` (`v11.1.1`) and `k6-r113` (330a187a5): the committed `src/` and `tests/` trees are the tags';
  - `k6-cure`: the same `v11.1.1` commit, with `cure.patch` (sha256 `638b220f…`) staged, by patch id;
  - `k6-r113c` (330a187a5) and `k6-r120c` (2ffa97b9e): the merged form, `harness/r6/merged-over-phone-scroll.patch` (`28f38197…`), staged over the tag, by patch id.

  Each is its own git root with `node_modules` linked to the main checkout. The only unstaged change is the harness page's `demo/main.ts`, from the build. `k6-daraksha` is daraksha's origin/master (2ae018b) as files, its modules linked one by one from the `daraksha-wt/deploy-cur` worktree, which stands at the same commit.
- **Apply checks** ran in a scratch git index, touching no tree: `critic6/compose6c.sh` (the builder's `compose6.sh` with dock-hover added) and `critic6/stack7.sh` (patches applied in order). Logs: `compose-v1111.txt`, `compose-release-heads.txt`, `compose-m1.txt`, `apply-release-heads.txt`, `stack7.txt`.
- **Builds.** The four trees' demos with round 6's page (`harness/r6/build.sh`), at 18:04.
- **Witness.** `critic6/` holds the scripts and logs, and one new probe:
  - `probe7w.mjs`, suite `wait`: atlas's `whenSurfacesLeft`, copied as it stands on atlas's adoption line, run in a task after an Escape (atlas runs it a tick after a pick). A sampler reads on every frame whether the surface still paints and whether it carries `data-leave-key`. Seven surfaces: the Dialog, the Sheet, the detented Sheet and the right-side lazy Sheet at 390, and the Select, the menu and the Popover at 1440. Green when the wait resolves after the surface's last painted frame. `sum7w.py` tallies it;
  - the builder's `probe6s.mjs` (`sub`, `ctxsub`), the round-5 critic's `probe5r.mjs` (`relay`, with `SCROLL_N`) and `probe5c.mjs`, and `harness/r5/probe5.mjs`, `harness/r4/probe-c3.mjs` and `harness/r2/probe.mjs`, through `run.sh` or `run7.sh`.

  Every browser cell runs light and dark, normal and reduced motion. Each run uses one browser and a context per cell, each closed in `finally`. The preview server is a child of the guarded run and stops on exit, and `seat.sh` keeps one heavy run per seat. WebKit ran four times under `--exclusive webkit`: 18:09 to 18:23, 18:30 to 18:36, 19:33 to 19:41 and 20:00 to 20:05. The owner's pause stopped the second after 71 of its 100 `lf` cells (kept as `r113c-webkit-r2-lf.stopped-1836.jsonl`: 71 green, 29 unread), and the third read all 100 again. The Select at 1440 opened by a mouse is skipped in WebKit, as in rounds 1 to 6.
- **Unit cells.** The round-4 critic's `relay-scroll.test.ts` and `hidden-focus.test.ts`, and this seat's `critic6/tests/sub-edges.test.ts`, four cases: Escape pressed in the sub-menu; a pick in a sub-menu of a sub-menu; a modal menu's page hide; a second menu whose sub-menu takes focus while the first menu leaves. Each was copied into a tree's `tests/components/_shared/` to run and removed after.
- **Read in full:** the patch, and the merged form where it differs from it; ROOT.md's round 6; SITES.md; rounds 1 to 5 of this critique; INBOUND's G-RC1-9 row and its section on atlas's O45-W0 relay, with the relay's own row for this fix; `leave-finished.ts` and `held-leave.ts` on both heads.
- **Consumers.** Each from origin/master: value.js (b447e4304), keyframes.js (64535530), fourier-analysis (8fa4188), daraksha (2ae018b), sci-report (bbcbd503), gaggle (648b2b05) and Home Assistant (a820751bb). Two more lines, since the readers of `leave-finished` live there:
  - keyframes' repin branch `kf62g` (4519dce8, glass 11.1.1), with `demo/utils/surfacesLeft.ts`;
  - atlas's adoption line `u/o45-atlas` (9ccb920, glass 11.2.0-rc.1) and its lanes `u/o45-w0-l2-atlas` and `u/o45-w0-l7-atlas`, which carry the same route wait. atlas's origin/master pins glass 6, and `u/lv-atlas` is still 13f7c6e of Nov 30.

### What holds

v11.1.1 or 11.1.3 against the cure and the landing form (11.1.3 with the merged form), light and dark, normal and reduced motion:

| witness | engine | base | the cure on v11.1.1 | the landing form |
|---|---|---|---|---|
| `sub`: a pick in Export by Enter, a click, or Enter and Enter 60 ms later; non-modal and modal | Chromium | 11.1.3: `key` and `mouse` 16/16; `twin` 0/8, picked twice | 24/24 | 24/24 |
| | WebKit | v11.1.1, the builder's: the same | 24/24 | 24/24 |
| `ctxsub`: the same on a ContextMenu | Chromium | 11.1.3: 16/16; `twin` 0/8, picked twice | 24/24 | 24/24 |
| | WebKit | v11.1.1, the builder's: the same | 24/24 | 24/24 |
| `relay`: a 30 px re-lay, then a 120 px scroll one frame later (`SCROLL_N=3`); fixed bar and page | Chromium | v11.1.1, the builder's: 0/32 (30 px) | 32/32 (0 px; the popovers' 8) | 32/32 |
| | WebKit, no Select | v11.1.1, the builder's: 0/6 read (29 to 30 px) | the builder's 24/24 | 24/24 |
| `tap` at 390: the Select's sheet form, both menus, the modal Popover; Escape or a tap above; at 60, 130, 180 ms | Chromium | 11.1.3: 48/96 | the builder's 96/96 | 96/96 |
| | WebKit | 11.1.3: 48/96 | | 96/96 |
| `ariahid` | Chromium | | the builder's 24/24 | 24/24 (0 frames) |
| | WebKit | | the builder's 24/24 | 24/24 (0 frames) |
| `lf`, every surface | Chromium | 11.1.3: 92/100 | the builder's 100/100 | 100/100 |
| | WebKit | | | 100/100 |

So two of the faults the lane starts from still ship in 11.1.3:
- a tap where the Select's or the modal Popover's trigger sits, 60 to 180 ms into the leave, lands on the leaving plate's wrapper and does nothing: no reopen, no pick (all 48 red cells, in both engines);
- the detented Sheet's `leave-finished` comes when its spring settles, 743 to 772 ms after the close at normal motion, 43 frames after its last painted frame (Chromium, the 8 red cells). That is atlas's row 10.

More:
- **The landing form's leave-finished** comes one or two frames after the last painted frame on every surface, in both engines. The detented Sheet at normal motion: 363 to 403 ms after the close in Chromium and 394 to 409 ms in WebKit, its last painted frame at 356 to 394 ms.
- **The sub-menu's own edges** (`sub-edges.test.ts`) pass 4/4 on the cure and on both landing trees:
  - Escape pressed in the sub-menu closes both and hands focus to the trigger, the sub-menu inert;
  - a pick in a sub-menu of a sub-menu hands focus to the trigger, both sub-menus inert, and a reopen puts focus on Export;
  - in a modal menu, focus lands on a trigger that is out of reka's hide;
  - a second menu's sub-menu keeps its focus when the first menu's leave ends.

  On v11.1.1 the first three fail (focus stays on the sub-menu's row) and the fourth passes.
- **Chromium, the rest of the suites on the landing form:** `ctx` and `vbox` 4/4 each; `glide` 20/20 (largest step 10 to 10.5 px); `sticky`, `sbox`, `scroll` and `move` 64/64; `stale` 16/16, `tab` 20/20, `steal2` 20/20, `sheetsteal` 4/4; `kbd` 48/48, `kbdpick` 24/24, `over` 48/48, `press` 12/12; `halo` 4/4 on `--sheet-fade` and 0/4 on the plate's `opacity`, as ROOT says; `dlghide` 20/20, the Select's variant opening no Dialog, as ROOT says.
- **Checks.** The round-4 critic's two unit cells pass on the cure and on both landing trees. The builder's suites (`harness/r6/units.sh`) pass: 51 files and 334 tests on the cure, 56 files and 363 tests on each landing tree. The whole unit suite (`critic6/full6.sh`, two workers) runs 2,611 tests on 11.1.3 and 2,630 on the landing form, and the same 28 fail on both (most read `docs/`, which the archive leaves out); the landing form's 19 added tests pass. `vue-tsc -p tsconfig.src.json` passes on both landing trees.
- **Size.** As ROOT says: 16 files, 1,069 lines in and 148 out; the source is 506 and 144.
- **Apply.** The patch applies alone to `v11.1.1`, and beside each lane's patch the results match ROOT's table. dock-hover's `cure.patch` (`5545b990…`) applies beside it in both orders.
- **The heads now.** Read in a scratch index:
  - the merged form applies to 330a187a5 and to 2ffa97b9e;
  - on 330a187a5 it applies before or after dock-hover's `cure.patch` and `press-idle.patch` (`5d5173cf…`), 11.1.4's rows. Those touch only `useDockState.ts`, the dock's README and dock tests, so they share no file or hunk with this lane;
  - on 2ffa97b9e it applies before or after rc.3's rows in their landing order: M-8, M-9 and M-10 over dock-frames, M-11, M-12, M-25, G-RC1-7, then M-13 over M-10. M-12 shares `DialogContent.vue` and applies in either order. M-25 touches `TooltipContent.vue`, which the lane does not.
- **The two heads hold the same overlay code.** Between 330a187a5 and 2ffa97b9e, the `_shared`, menu, Select, popover, Sheet, Dialog, tooltip, toast, command and motion sources and `reveal.css` differ only by `readReducedClock`, an export added to `exitClock.ts` that none of this lane's surfaces calls. So the browser reads on 11.1.3 stand for rc.2 by reading, beside rc.2's own units and typecheck.
- **Bytes on 11.1.3.** The library build, gzip -9 (`critic6/logs/budget/lib-bytes.txt`): JS 350,573 to 353,004 B (+2,431), CSS +91. The eager closure of `dock`, `tooltip` and `motion-core` stays at 39 modules and 54,667 B.
- **Lint.** ROOT.md, SITES.md and this critique lint clean.

### Blocking

**B1. The Dialog and the Sheet drop `data-leave-key`, and two consumers find leaving surfaces by it.** `useLeaveFinished` stamps `data-leave-key` on every content element that sends `leave-finished`. The patch moves the Dialog and the Sheet to `useHeldLeaveFinished` and removes `...leave.attrs` from both, so their content carries no key. The Select, the menu, the Popover, the Tooltip and the Toast still do. The cure on `v11.1.1` and the merged form drop the same two spreads. The key is not in glass's READMEs or CHANGELOG, but both consumers read it from glass's content as shipped.

Two consumers select leaving surfaces by it:
- **atlas**, `site-transition.ts` on its adoption line (`whenSurfacesLeft`, added Dec 1 19:15 for RC1-P4 and MB-09). Before a page change its router waits for each `[data-leave-key][data-state="closed"]` element to send `leave-finished`, capped at 400 ms. MB-09's case is a pick in a Select or in the search palette that closes it and navigates in the same tick. The search palette is a CommandDialog, so a Dialog, and the filters drawer and the entity detail are Sheets. atlas's relay row for this fix names the cap, W1-L4 (the drawer's leave) and W6-L1 (the search palette).
- **keyframes**, `demo/utils/surfacesLeft.ts` on its repin branch. Its header says "Those content elements carry `data-leave-key`". The scene swap waits on `[role="listbox"], [role="menu"], [role="dialog"]`, a Sheet included, with no cap.

`wait`: atlas's wait, run a task after an Escape, green when it resolves after the surface's last painted frame:

| surface | engine | 11.1.3 | the landing form |
|---|---|---|---|
| Dialog | Chromium | 4/4 (by the event at 199 to 219 ms; last painted 169 to 177) | **0/4: nothing matched; resolved at 11 to 34 ms, painting until 168 to 186** |
| | WebKit | 4/4 (206 to 235; 157 to 172) | **0/4: resolved at 5 to 16; painting until 170 to 179** |
| Sheet | Chromium | 4/4 (215 to 272; 195 to 252) | **0/4: 13 to 22; painting until 196 to 253** |
| | WebKit | 4/4 (243 to 287; 198 to 257) | **0/4: 7 to 25; painting until 200 to 268** |
| detented Sheet | Chromium | 4/4 (by the event, or by the cap at up to 435) | **0/4: 12 to 62; painting until 222 to 384** |
| | WebKit | 4/4 (by the event, or by the cap at up to 411) | **0/4: 4 to 21; painting until 198 to 378** |
| right-side Sheet | both | 8/8 | **0/8** |
| Select, menu, Popover | both | 24/24, by the event | 24/24, by the event |

On the landing form none of the 515 sampled frames in which a leaving Dialog or Sheet was still in the page carried the key; on 11.1.3 all 734 did.

So the fix that row 10 waits on stops atlas's wait from seeing the surfaces row 10 is about. A pick in the search palette changes the page while the palette still paints, which is what RC1-P4 was written against, and the same holds for a page change during a drawer's leave. On 11.1.3 the wait held the change until the surface had gone, by the event or at the cap. keyframes' swap likewise stops waiting for a leaving Sheet or Dialog once it takes a glass with the lane.
- **Route.** Keep the key on the Dialog's and the Sheet's content: `useHeldLeaveFinished` returns `{ attrs: { "data-leave-key": useId() } }`, as `useLeaveFinished` does, and the two components spread `...leave.attrs` where the patch removed it. That is about three lines in, and two of the patch's removed lines stay. Every surface that sends the event then carries the key again. If glass rules the key internal instead, ROOT and a note to atlas and keyframes must say that their waits stop seeing the Dialog and the Sheet, and what to select in its place.
- **Witness.** `wait` in both engines, light and dark, both motions: 28/28 on the landing form, each Dialog and Sheet `[data-leave-key][data-state="closed"]` through its leave and its wait resolved by the event one or two frames after its last painted frame.

**B2. The release variant applies to neither head.** `cure-release-11.1.2.patch` (`5917a549…`) was cut on 0f76cef5b. On 330a187a5 and on 2ffa97b9e it fails in `DialogContent.vue`, `Popover.vue`, `PopoverContent.vue` and `SheetContent.vue`, since 11.1.2 shipped the phone's cure (cec95c8e5) in those files. `cure.patch` and the 697e7b750 form fail there too. The merged form (`harness/r6/merged-over-phone-scroll.patch`) applies to both heads, and it is the one that lands, in 11.1.4 or 11.1.5 and in 11.2.0. ROOT names it only as the form beside phone-scroll's round 7, and says it was not run in a browser; the reads above are on it.

Over 11.1.3 it replaces the Select's close that 11.1.2 shipped for atlas (9cbb5a314: the leaving list inert, and focus sent back to the trigger in the next frame with `preventScroll`) with the leaving popper, as round 4's resolution says. The popper's returns use `preventScroll` too, and `kbdpick` reads the key's release.
- **Route.** In ROOT:
  - name the merged form as the landing form for `release/11.1.2` and `release/11.2.0`, cut against 330a187a5 (the two heads' overlay code is the same);
  - give its apply order beside 11.1.4's dock rows and rc.3's rows, as read above;
  - retire the 0f76cef5b variant, or keep it only as the record of that head;
  - give the reads above as its browser reads, and carry B1's change in it.

  atlas-minor's M-4 (`5-M-4.over-phone.patch`) shares `DialogContent.vue` with this lane, and rewires the Dialog's mount spring, which `useHeldLeaveFinished`'s `present` reads. It already fails on both heads, in `useSpringMount.ts` and its test, and M-11's Dialog half waits on it (`compose-m1.txt`). Whichever of M-4 and this lane lands second is re-cut on the other, and the Dialog's `lf` and `wait` read again. ROOT should say so.

**B3. SITES.md is written for 11.1.2, on 11.1.1's figures.** Its title names 11.1.2. Its daraksha section reads v11.1.1 against the cure, but daraksha will take the fix on 11.1.4 or later, or on 11.2.0. Built on 11.1.3 from daraksha's origin/master (2ae018b) with its own `check-budget.mjs` (`critic6/logs/budget/`), both pass:

| set | cap | 11.1.3 | the landing form | left under the cap |
|---|---|---|---|---|
| Scripture (eager) | 133,120 | 131,802 | 131,823 (+21) | 1,297 |
| Total JS | 501,760 | 498,450 | 500,201 (+1,751) | 1,559 |

SITES gives 3,225 B and 4,711 B of room: 11.1.2 and 11.1.3 used about 3.3 KB of the total before this lane. Its keyframes line also says `surfacesLeft.ts` "waits on `leave-finished`" on the detented sheet; with the patch as it stands it does not wait at all (B1).
- **Route.** Name the next patch release and 11.2.0. Give daraksha's figures on the landing base: the lane adds 21 B to the Scripture route and 1,751 B in all, and leaves 1,297 B and 1,559 B under the caps. Read the keyframes line again once B1 is cured. Read the embed's 401,779 B against the 400,000 bound on the landing base, or say it was read on 11.1.2's merged head.

### Should fix

- **The merged form's anchor getter.** Both heads' `PopoverContent.vue` has dock-frames' `ownTrigger`, the same reading as the leaving popper's six-line `anchor` getter. The 0f76cef5b variant already took `() => props.reference ?? ownTrigger.value`. The landing form should take it too: five lines fewer.
- **ROOT's atlas section** reads `u/lv-atlas` (13f7c6e, glass ^10.1.0). atlas's adoption line (11.2.0-rc.1) is the one that listens for `leave-finished`: PlateDial's Select, the palette's DOM listener and the route wait. Read it there.

### Notes

- **The same-frame re-lay and scroll,** unread in ROOT (the guard refused it), now read on the cure (`SCROLL_N=2`): 0/32 in Chromium and 0/24 in WebKit. The plate moves 30 px in one frame, with its trigger, as v11.1.1 does for an instant re-lay. fourier's section pick awaits `router.push` before the page scrolls (read in source, not timed), so it is not this case. ROOT's note stands with the figure.
- **atlas's cap against the drawer.** With B1 cured, the detented drawer's event comes at 363 to 409 ms at normal motion, its last painted frame at 356 to 394 ms. atlas's 400 ms cap, counted from a tick after the pick, then ends some of those waits a few ms before the event and after the last painted frame. It does no harm on these reads, and the note to atlas can say the cap may stay as a ceiling.
- **WebKit's ContextMenu opened by a right click.** At the close, focus stays on the inert sub-menu row for one sampled frame (8 to 17 ms) before WebKit moves it to `body`, where focus was at the open. It ends where 11.1.1 ends it. Chromium hands it to the button at the close.
- **The glide under reduced motion** is named in ROOT and in SITES, as round 5 asked. It is still travel under reduced motion, and waits on the owner's answer.
- **A force-mounted popper's loop** is unchanged and named.

### SITES.md

With B1 cured, the keyframes `surfacesLeft` line holds as written. With B3, the title and daraksha's figures change. The "Every site", colour and fourier lines read true against the logs above on both bases. An atlas note belongs beside the four sites: its route wait sees the Dialog and the Sheet once B1 is cured.

### Not run

- **WebKit for the rest of the suites on the landing form** (`ctx`, `stale`, `tabopt`, `kbd`, `kbdpick`, `glide`, the c3 suites). Its `leaving-popper.ts`, `held-leave.ts` and `DropdownMenuSubContent.vue` are the cure's byte for byte, so the builder's WebKit reads on the cure stand for it. The same-frame relay was read on the cure only, for the same reason.
- **No screen reader, no Safari, no device.**
- **No site build** but daraksha's, for its bytes. atlas is read from source, and its wait through its function copied into a probe. keyframes' `surfacesLeft` selects the same way, so `wait` stands for it by reading.
- **reka 2.11 in a browser.** colour's figures stand on round 2's build, as round 5 read.
- **The merged form on 2ffa97b9e in a browser.** Its overlay code is 11.1.3's, as above.
- **WebKit `lf` on 11.1.3.** Chromium's 8 red cells stand for the base.

No run was refused by the guard. The owner's 18:36 pause stopped one WebKit run, as above.

### Trees

This seat's trees (`trees/k6-base`, `k6-cure`, `k6-r113`, `k6-r113c`, `k6-r120c` and `k6-daraksha`, and the Dec 1 start's `c6-base`, `c6-cure` and `c6-rel`; about 290 MB) are still on disk. I unlinked each glass tree's `node_modules` link and logged that in `~/.dev-logs/disk-reclaim/DELETED.tsv`, but the session's permission check refused the trees' removal, and I did not try another way. They are left for the owner to delete; every reading is in `critic6/logs`. The other trees under `trees/` (`c3-*`, `c5-*`, `r6-*`) are not this seat's.

## Round 7 (2026-12-02, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, one blocking, in the record only.** Round 6's three blocking items are cured, and the code holds on the release heads as they now stand:
- **The key.** The Dialog and the Sheet carry `data-leave-key` on every leaving frame. atlas's route wait and keyframes' `surfacesLeft`, each copied as it stands, match every leaving surface and resolve by its event after its last painted frame: 28/28 each, in Chromium on 11.1.4 and on 11.2.0-rc.3 with the landing form, and in WebKit on rc.3 with it. The key also holds through a reopen in the leave, a close during the entrance, and an unmount in the leave.
- **The landing form.** `landing.patch` is named as the form that lands. It applies unchanged to 330a187a5 and 2ffa97b9e, and to the heads cut since: 11.1.4 (dc0b47007) and 11.2.0-rc.3 (d515ec44b). The two release variants are deleted and logged, and atlas-minor's M-4 is named.
- **SITES.md** is written for the next 11.1 patch and 11.2.0, with daraksha's own `check-budget.mjs` figures, keyframes' embed weight, and a `surfacesLeft` line that holds.

The parsimony bound holds: `cure.patch`'s source is 506 lines in and 143 out, against round 6's 506 and 144.

One thing stops the record as it stands:
- **The record is written on the heads as they stood before 21:18.** release/11.1.2 is now 11.1.4 and release/11.2.0 is rc.3, both cut before ROOT was written, and the record does not name them. On the bases daraksha will take, its room under the total cap is 1,345 B (11.1.5) and 507 B (11.2.0). SITES gives 1,619 B.

### How it was read

- **Trees** (under `trees/`): each a `git archive` without `docs/`, made its own git root, with `node_modules` linked to the main checkout. The patch commits match `landing.patch` (sha256 `4e1fb13f…`) by patch id.
  - `c7-r114`: dc0b47007 (11.1.4). It first carried round 6's merged form (`28f38197…`), for the unit cell's red. It was then reset to the archive commit with `git -C` and built as the base (`dist-demo-base`), and the landing form was applied and built (`dist-demo`).
  - `c7-rc3`: d515ec44b (11.2.0-rc.3) with the landing form.
  - `c7-daraksha`: daraksha's origin/master (2ae018b), modules linked one by one from `daraksha-wt/deploy-cur` (the same commit).
  - `c7-kf`: keyframes' `kf62g` (4519dce8) without `docs/`, modules linked one by one from its worktree.
- **Apply checks** ran in a scratch git index (`critic6/stack7.sh`), touching no tree.
- **Builds.** `critic7/build.sh` uses round 6's pages, with round 2's page copied to `critic7/app` and given one parameter: `cut=<ms>` takes the Dialog or Sheet off the page that long after its close, as a route change that does not wait unmounts the page that held it.
- **Witness.** `critic7/` holds the scripts and logs, and one new probe:
  - `probe7x.mjs`, at 390 with touch, on the Dialog, the Sheet and the detented Sheet. It copies atlas's `whenSurfacesLeft` (`u/o45-atlas`) and keyframes' `surfacesLeft` (`kf62g`) as they stand, and runs both a task after each Escape. It reads, on every frame, the plate's painted opacity, its box on screen, its state and its key, and every `leave-finished`. Three suites:
    - `reopen`: Escape, then a tap on the trigger 90 ms later, then Escape again 900 ms on. Green: the reopen took; no event between the two closes; keyframes' first wait lets go at the reopen; on the second close the key is on every leaving frame, one keyed event comes after the last painted frame, and both waits resolve after it;
    - `early`: Escape 70 ms after the tap that opens the surface. Green as for the second close above;
    - `cut`: Escape, then the page unmounts the surface 120 ms later. Green: one keyed event, from the unmount, and both waits resolved by it.
  - The round-6 critic's `probe7w.mjs` (`wait`), the builder's `probe7k.mjs` (`kwait`), and `harness/r2/probe.mjs` (`lf`, `tap`), `harness/r6/probe6s.mjs` (`sub` with `ctxsub`), `critic5/probe5r.mjs` (`relay`, `SCROLL_N=3`) and `harness/r5/probe5.mjs` (`ariahid`), through `run.sh` and `run2.sh`.

  Every browser cell runs light and dark, normal and reduced motion. Each run uses one browser and a context per cell, each closed in `finally`. The preview server is a child of the run and stops on exit, and a seat lock in each script keeps one heavy run per seat. WebKit ran once under `--exclusive webkit`, queued at 22:14 and done at 22:59. It was not refused or stopped.
- **Unit cells.** The landing form's `held-leave.test.ts`, run on `c7-r114` with round 6's form. On `c7-rc3`, three sets:
  - the suites `harness/r7/units.sh` names, plus `tests/components/command`, two workers;
  - the critics' cells (`critic4` relay-scroll and hidden-focus, `critic6` sub-edges);
  - `critic7/tests/settle-wait.test.ts`, the B1 cell with the close 0 to 250 ms after the open.

  Each cell was copied in to run and removed after.
- **Read in full:**
  - `landing.patch`, `ROOT.md`'s round 7, `SITES.md` and round 6 of this critique;
  - the change over round 6 (`harness/r7/delta-r6-r7-landing.patch`);
  - the landing form against round 6's merged form. The change touches only `held-leave.ts`, `DialogContent.vue`, `PopoverContent.vue`, `SheetContent.vue` and the held-leave test, so every file ROOT calls unchanged is unchanged in content;
  - `leave-finished.ts`, the Dialog's mount spring and the detent engine's close on the heads.
- **Consumers.** Each from origin/master: value.js (b447e4304), fourier-analysis (8fa4188), daraksha (2ae018b), sci-report (bbcbd503), gaggle (648b2b05) and Home Assistant (`hassio-config`, a820751bb). None reads `data-leave-key` or `leave-finished`; Home Assistant names glass only in an audit manifest. Two other lines hold the readers:
  - atlas's adoption line `u/o45-atlas` (9ccb920, glass 11.2.0-rc.1), checked out at `~/Programming/.u-build/o45-atlas`, a worktree of `~/Programming/atlas`;
  - keyframes' `kf62g`, which is not merged into its origin/master (64535530, glass 11.1.0).

### What holds

The landing form, light and dark, normal and reduced motion:

| witness | engine | 11.1.4 (dc0b47007) | 11.1.4 with the landing form | rc.3 (d515ec44b) with the landing form |
|---|---|---|---|---|
| `wait`, atlas's route wait: Dialog, Sheet, detented Sheet, right-side lazy Sheet at 390; Select, menu, Popover at 1440 | Chromium | | 28/28 by the event; 705/705 frames keyed | 28/28 by the event; 649/649 keyed |
| | WebKit | | | 28/28 by the event; 417/417 keyed |
| `kwait`, keyframes' `surfacesLeft` with its scene swap's roles | Chromium | | 28/28; 718/718 keyed | 28/28; 656/656 keyed |
| | WebKit | | | 28/28; 410/410 keyed |
| `reopen` | Chromium | 12/12; the detented Sheet's second close sends its event at 742 to 772 ms, painting until 381 to 408 | 12/12; the second close's event 378 to 390 ms, painting until 372 to 384 | 12/12 |
| | WebKit | | | 12/12 |
| `early` | Chromium | 10/12 | 10/12 (below) | 12/12 |
| | WebKit | | | 12/12 |
| `cut` | Chromium | 12/12 | 12/12; the event at 121 to 123 ms, from the unmount | 12/12 |
| | WebKit | | | 12/12 |
| `lf`, every surface | Chromium | | | 100/100: 39 one frame after the last painted frame, 44 two and 5 three with the frames between painting nothing; motion off 12 |
| | WebKit | | | 100/100: 40, 47 and 1; motion off 12 |
| `tap` at 390 | Chromium | | | 96/96 |
| `sub` and `ctxsub` | Chromium | | | 48/48; focus on the trigger from the close, `twin` ending on the open sub-trigger |
| `relay`, `SCROLL_N=3` | Chromium | | | 32/32 (0 px; the popovers' own 8) |
| `ariahid` | Chromium | | | 24/24 (0 frames) |

More:
- **Through a reopen,** no `leave-finished` comes between the two closes on any tree (0 in the 48 `reopen` cells). keyframes' first wait lets go at the reopen, 103 to 184 ms after the first Escape. atlas's first wait runs to its 400 ms cap, as its code says a reversed close does. Every frame of every leave in the three suites carries the key.
- **The early close's two red cells on 11.1.4 with the landing form** are atlas's cap, not the key. The detented Sheet closed during its entrance paints until 414 to 415 ms and sends its event at 421 to 422 ms; atlas's cap ends the wait at 409 ms, one frame before the last painted frame. On rc.3 the cap fell at 410 to 415 ms, at or after the last painted frame (406 to 411 ms in Chromium, 399 to 413 in WebKit). On 11.1.4 the same cells paint until 433 to 441 ms and send the event at 503 to 512.
- **Reduced motion on the detented Sheet,** read frame by frame on 11.1.4 with the landing form (`DUMP=1`, Chromium, at a load of 36), in all four cells: after the last painted frame come one frame at opacity 0 (the fade's end) and one with the plate gone, then the event. The 50 to 115 ms the Chromium cells on rc.3 show between the last painted frame and the event is the frames' spacing under that load (58 to 135 ms between frames), not a held invisible plate.
- **The B1 unit cell.**
  - On 11.1.4 with round 6's form, its two new cases fail: nothing matches `[data-leave-key][data-state="closed"]` (`logs/cell-r114-r6.log`).
  - On rc.3 with the landing form, all five cases pass (`cell-rc3-land.log`).
  - `settle-wait.test.ts` passes 8/8 with the close 0, 30, 100 and 250 ms after the open, with a document listener set before the close. From a close 30 ms after the open, the event comes about 300 ms after the lookup, so the lookup found the keyed content. With the close 0 ms after the open (a later task), each case ends in 27 to 88 ms, and the cell cannot tell whether the lookup ran before the event.
- **Checks on rc.3 with the landing form.** 61 files and 381 tests pass, with the command suite rc.3 changed; the critics' seven cells pass; `vue-tsc -p tsconfig.src.json` passes.
- **Apply.** `landing.patch` applies with no fuzz to 330a187a5, 2ffa97b9e, dc0b47007 and d515ec44b, and `cure.patch` (`cb71ba28…`) to `v11.1.1`.
  - Between 330a187a5 and dc0b47007 only the dock, its README and tests change. Between 2ffa97b9e and d515ec44b, rc.3 changes in the overlay folders: `DialogContent.vue` and the dialog's stylesheet (the plate's centring moves from its class string to the stylesheet), `TooltipContent.vue` (its collision padding), the command palette (its search row is a field), and a new `_shared/overlay/origin.ts`, which only `ExpandableContainer` reads. The landing form applies over all of them.
  - atlas-minor's M-4 (`3b751210…`) still fails on both new heads, alone and after the landing form, in `useSpringMount.ts` and its test, as ROOT says.
- **The anchor.** `ownTrigger` is the same on all four heads: a `reference` gives none, then the hover root's trigger, none under a `PopoverAnchor`, else the popover root's trigger. So `props.reference ?? ownTrigger.value` reads as the six-line getter did; `relay` and `tap` read it in both engines.
- **Retired variants.** `cure-release-11.1.2.patch`, `harness/r6/variant-r6.patch` and `harness/r6/variant-r6-697e7b750.patch` are gone from the working tree, are in git at 5055b0124, and are three lines in `DELETED.tsv`.
- **Size.** As ROOT says: `cure.patch` 16 files, 1,101 lines in and 147 out, source 506 and 143; `landing.patch` 17 files, 1,117 and 192, source 522 and 188, against round 6's merged form at 527 and 189.
- **Bytes on the new heads.** daraksha (2ae018b), through its own `check-budget.mjs` (`critic7/logs/budget/`); both pass:

  | set | cap | 11.1.3 with the landing form (ROOT) | 11.1.4 with it | rc.3 with it |
  |---|---|---|---|---|
  | Scripture (eager) | 133,120 | 131,813 (1,307 under) | 132,117 (1,003 under) | 132,367 (753 under) |
  | Total JS | 501,760 | 500,141 (1,619 under) | 500,415 (1,345 under) | 501,253 (507 under) |

  - The eager closure of `dock`, `tooltip` and `motion-core` is still 39 modules: 54,938 B on 11.1.4 and 55,314 B on rc.3, against 54,667 on 11.1.3. That growth is the heads' own dock rows: the lane touches no module in that closure.
  - keyframes' embed (`kf62g`), read as its `embed-weight.spec.mjs` reads it: 386,583 B on 11.1.4 with the landing form and 387,126 B on rc.3 with it, against the 400,000 bound.
- **Lint.** ROOT.md, SITES.md and this critique lint clean. SITES ends "Thanks,\nMike" and carries no internal ids. No record file cites value.js's witness folder, and nothing was copied from it.

### Blocking

**B1. The record is on the heads as they stood before 21:18.** release/11.1.2 moved to 11.1.4 at 21:30 (dc0b47007; da59e2d5d is dock-hover's cure, and `press-idle.patch` was retired, 210e6741f). release/11.2.0 moved to rc.3 at 21:24 (d515ec44b; rc.3's rows, from 21:18). ROOT was written at 22:03 and names neither:
- its landing section and apply table name 330a187a5 and 2ffa97b9e as the heads, and "11.1.4's two dock rows, `cure.patch` and `press-idle.patch`" as rows still to land;
- SITES says the fix goes into "the next 11.1 patch after 11.1.3";
- SITES gives daraksha 1,307 B and 1,619 B of room, read on 11.1.3.

On the bases daraksha will take, the room is 1,003 B and 1,345 B (11.1.5), and 753 B and 507 B (11.2.0). 11.2.0 leaves daraksha a third of the total room SITES gives. Round 6 blocked on the same class of fault: daraksha's figures on a base it will not take.

The code is not at fault: the landing form applies unchanged to both new heads, and every reading above holds on them.
- **Route, in the record only:**
  - ROOT names dc0b47007 and d515ec44b as the heads the landing form lands on, with this round's apply, unit and browser reads on them, and retires the 11.1.4 rows from its apply table;
  - SITES says "after 11.1.4";
  - SITES gives daraksha's figures on both new bases, or the tighter 11.2.0 one, with the lane's own share (about 1.6 KB in all, nothing eager). The figures are in the table above;
  - SITES can give keyframes' embed on both: 386,583 and 387,126 B.

### Should fix

- **atlas's cap, in ROOT and SITES.** SITES says the 400 ms cap "can end a few of those waits a few milliseconds before the event, after the drawer has stopped painting", and ROOT says it can end such a wait "before the event and after the last painted frame". For a drawer closed during its entrance, the cap can end the wait about one frame before the last painted frame. On 11.1.4 with the landing form, 2 of 2 normal-motion cells: cap at 409 ms, last painted frame at 414 to 415. On rc.3 it fell at or after it. The note to atlas should say that, or say that a cap of about 450 ms is a pure ceiling.
- **ROOT's atlas section** calls the data dialog "a Sheet on the phone, a Dialog otherwise". `DataViewerRoute.vue` mounts a `SheetContent` at every width: from the bottom on a phone and from the right otherwise. The wait reads it either way.

### Notes

- **ROOT's reason for the cell's 600 ms wait** ("the spring holds the exit only once its entrance has settled") is wider than what happens. `settle-wait.test.ts` shows the unit page holds a close 30 ms after the open. The wait keeps the leave running past the lookup; it does no harm.
- **This seat held the WebKit lock idle for about 12 minutes.** The run took the lock at about 22:34 and waited on this seat's Chromium run until 22:46, since I added the seat lock to `run.sh` after the WebKit run was queued. Before that, I also stopped two of this seat's queued runs (the embed and the units), which held guard slots while they waited on the seat, and ran them again in turn. No reading was lost.
- **The two gaps round 6 named stand as ROOT names them:** the reopen glide under reduced motion, awaiting the owner, and the same-frame re-lay and scroll.

### SITES.md

With B1, the title and the colour, keyframes, fourier and atlas lines stand. Change three things:
- "after 11.1.3" becomes "after 11.1.4";
- daraksha's figures move to the new bases;
- the atlas cap line, as under Should fix.

### Not run

- **WebKit on 11.1.4 with the landing form.** Its overlay code is 11.1.3's, so the builder's WebKit reads on 11.1.3 with the landing form stand for it.
- **WebKit for `tap`, `sub`, `relay` and `ariahid` on rc.3.** The builder's and the round-6 critic's WebKit reads on 11.1.3 stand. rc.3's overlay changes are the Tooltip's collision padding, the Dialog's centring (moved to its stylesheet) and the command palette's search row, and none reaches the leaving popper.
- **rc.3 without the landing form in a browser,** for a red base. 11.1.4's base reads and the round-6 critic's 11.1.3 reads stand for it.
- **No screen reader, no Safari, no device; reka 2.11 not in a browser.**
- **No site build** but daraksha's and keyframes' embed. atlas is read from source, its wait through its function copied into the probe.

No run was refused or stopped by the guard. I stopped two of my own queued runs, as above.

### Trees

This seat's trees are still on disk: `trees/c7-r114` and `c7-rc3` (about 76 MB with their builds), `c7-daraksha` and `c7-kf` (about 67 MB). The session's permission check refused `rm -rf` of `c7-kf`, and I did not try another way. I unlinked the two glass trees' `node_modules` links, with a line each in `DELETED.tsv`. The round-6 critic's nine trees (`k6-*`, `c6-*`) are left too: the check refused `rm -rf` of `k6-base`, as it did for the builder. Every reading is in `critic7/logs`.

## Round 8 (2026-12-03, independent critic)

Model: claude-opus-5-5 (Opus).

**Verdict: holds after fixes, one blocking, in the record only.** Round 7's blocking item is cured. ROOT and SITES now stand on the heads the landing form lands on: release/11.1.2 at dc0b47007 (11.1.4) and release/11.2.0 at d515ec44b (11.2.0-rc.3). Neither head had moved at 01:41. daraksha's figures are read on both, and so are keyframes' embed and atlas's cap. Both should-fix items and the note are cured as ROOT says. The code holds on all four heads:
- the landing form applies to each;
- its units and typecheck pass on 330a187a5 and 2ffa97b9e;
- on rc.3 it fails no unit test that rc.3 passes;
- glass's own exits gate passes on rc.3 with the landing form in Chromium, phone and desktop, except for cells that also fail on rc.3, or that pass when read again.

rc.3 without the landing form, read in a browser for the first time, is red where the witnesses say: 47 of 96 `tap` cells and 8 of 100 `lf` cells.

The source is 506 lines in and 143 out, inside the 507 and 145 bound.

One thing stops the record as it stands:
- **The rows still named for 11.2.0 leave out the phone lane's `slide.patch`.** That row rides 11.2.0 by the release train's ruling of Nov 29, 14:10. It shares three files with the landing form. In the detent engine it removes the one line the landing form rewrites, the line that decides when a closing Sheet's `present` falls, which is what the Sheet's `leave-finished` waits on. The record does not apply it beside the landing form, does not give an order, and does not say what is read again.

### How it was read

- **Trees** (under `trees/`): each a `git archive` without `docs/`, made its own git root, with `node_modules` linked to the main checkout (`critic8/logs/trees.log`):
  - `c8-r113`: 330a187a5 with the landing form;
  - `c8-r120`: 2ffa97b9e with the landing form;
  - `c8-rc3`: d515ec44b with the landing form, demo built (`dist-demo`);
  - `c8-rc3b`: d515ec44b, demo built (`dist-demo-base`).

  After the desktop gate met the main checkout's shared Vite cache (Notes), `c8-rc3` and `c8-rc3b` got their own (`cacheDir: ".vite-c8"`, two lines in each tree's `vite.config.ts`).
- **Apply checks** in a scratch git index: the landing form on the four heads, and `slide.patch` (`f2b57944…`) on 2ffa97b9e and d515ec44b, alone and after the landing form.
- **Glass's exits gate** (`tests-visual/release-11-1-1`, the release's own step) on `c8-rc3`, with `critic8/gate.sh`. It runs the gate's four parts by their own `-g` filters, each part as its own guarded Playwright run with its own demo server:
  - Chromium, phone and desktop, every part;
  - WebKit phone, part 2 (the reverse, tooltip, expand and leave cells).

  Each failing cell ran again with `critic8/again.sh` (`--repeat-each`), on the landing form and on rc.3. The WebKit cells ran with `critic8/wkab.sh`: the landing form, rc.3, then the landing form again, inside one lock hold, so the three runs share the load. rc.3's own figures are the release seat's chain on d515ec44b (`~/.dev-logs/glass-1120/rel3/12-*.log`).
- **Probes** on `c8-rc3b`, through `critic8/run.sh`, in Chromium: `tap` and `lf` (`harness/r2/probe.mjs`), light and dark, normal and reduced motion.
- **Units:**
  - On `c8-r113` and `c8-r120`, `critic8/units.sh` ran two sets: the critics' cells (critic4's relay-scroll and hidden-focus, critic6's sub-edges, critic7's settle-wait), and `harness/r7/units.sh`'s suites.
  - On `c8-rc3b` and `c8-rc3`, the whole unit suite, two workers, with JSON reports that I compared test by test.
  - `vue-tsc -p tsconfig.src.json` on `c8-r113`, `c8-r120` and `c8-rc3`.
- **Read in full:**
  - `landing.patch`, ROOT's round 8 (with round 7's beside-the-lanes table), SITES.md, round 7 of this critique, and `harness/r8/logs`;
  - `slide.patch`'s `SheetContent.vue` and `detents/use.ts` hunks;
  - RELEASE-TRAIN's amendment of Nov 29, 14:10, and its file table for `SheetContent.vue`;
  - rc.3's `CommandDialog.vue` against the Dialog's content lookup.
- **Consumers.** Each origin/master is the commit round 7 read: value.js b447e4304, fourier-analysis 8fa418825, daraksha 2ae018bf6, sci-report bbcbd503d, gaggle 648b2b05d and Home Assistant (`hassio-config`) a820751bb. So are atlas's `u/o45-atlas` (9ccb920be) and keyframes' `kf62g` (4519dce8).

### What holds

- **Round 7's B1.**
  - ROOT's landing section and apply table name dc0b47007 and d515ec44b. They drop 11.1.4's rows: dock-hover's cure reverses clean in 11.1.4, and `press-idle.patch` is retired (210e6741f).
  - SITES says "after 11.1.4" and gives daraksha's figures on 11.1.4 and on rc.3, with and without the landing form, as `harness/r8/logs/budget` reads them:
    - Scripture: 1,016 B and 742 B under the cap;
    - Portraits: 868 B and 598 B under;
    - the total: 1,342 B and 449 B under, and 507 B in a second build.
  - keyframes' embed is 386,583 B and 387,126 B with the landing form, against the 400,000 bound.
- **The should-fix items and the note.**
  - atlas's cap. ROOT and SITES say it can end the early-close wait about one frame before the drawer's last painted frame, and that a cap of about 450 ms is a pure ceiling in those reads.
  - The data viewer mounts a `SheetContent` at every width.
  - The B1 cell's 600 ms wait has its narrower reason.
- **The exits gate on rc.3 with the landing form**, beside rc.3's own run:

  | project | part | the landing form | rc.3 |
  |---|---|---|---|
  | chromium-phone | 1 | 38 pass, 3 skipped | 37 pass, 1 fail (CommandDialog by pick: "Search commands" never shows), 3 skipped |
  | | 2 | 33 pass, 11 skipped | the same |
  | | 3 | 41 pass, 3 skipped | the same |
  | | 4 | 17 pass, 1 skipped | the same |
  | chromium-desktop | 1 | 29 pass, 12 skipped | the same |
  | | 2 | 42 pass, 1 fail, 1 skipped | 43 pass, 1 skipped |
  | | 3 | 43 pass, 1 fail | 44 pass |
  | | 4 | 18 pass | 18 pass |
  | webkit-phone | 2 | 29 pass, 4 unread, 11 skipped | 33 pass, 11 skipped |

  Read again:
  - **Desktop, "a Select closed while it opens".** Once on the landing form: the second input landed when the Select was already fully open (`atTurn` 1, at a load of about 30). Five more times each, back to back: the landing form passed 4 with 1 unread (a film hole), and rc.3 passed 1 with 4 unread. Every read film turned from where it was (`atTurn` 0.63 to 0.81, no frame over 0.093).
  - **Desktop, "CommandDialog by pick".** Its first step timed out: "Search commands" never showed after "In a dialog". The tree's fresh Vite cache was rewritten at 00:15:24 with highlight.js and the demo's other routes' modules, on the part's first visit to a demo route, so the page reloaded under the cell. With the cache warm, the three CommandDialog cells passed twice each, 6 of 6. It is the same symptom as rc.3's two CommandDialog failures in the release chain.
  - **WebKit phone, the four cells.** Select closed while it opens; DropdownMenu closed while it opens; DropdownMenu reopened while it closes; a press on a leaving Select's trigger. All four were unread: a hole of 35 to 79 ms between frames, in both films. Every read value turned from where it was and ended where it should (no frame over 0.141). The five popper turn cells ran twice on each tree, A B A in one lock hold, at a load of 31 to 43:

    | run | pass | unread | red | holes (ms) |
    |---|---|---|---|---|
    | the landing form | 6 | 4 | 0 | 38 to 58 |
    | rc.3 | 4 | 5 | 1 | 32 to 71 |
    | the landing form again | 1 | 9 | 0 | 34 to 68 |

    rc.3's red cell is a reopen that landed after the Select had all but left (`atTurn` 0.018). The holes are the machine's frame clock under that load, on both trees. They are not the landing form.
- **The CommandDialog's held leave.** `CommandDialog.vue` passes `surface`, `dismiss` and a class to `DialogContent`, and no `data-slot`. The content's explicit `data-slot="dialog-content"` comes after the `v-bind`, so `resolveContentEl` finds it. The gate's "a CommandDialog keeps its list through its exit" cells pass by pick, escape and outside.
- **rc.3 without the landing form** (`c8-rc3b`, Chromium):
  - `tap` is 49 green and 47 red. The red cells are 23 of 24 Select cells and all 24 Popover cells: the tap lands on the leaving popper wrapper or on `HTML` and reopens nothing. The menus are green on rc.3 too.
  - `lf` is 92 green and 8 red. The red cells are the detented Sheet and the lazy detented Sheet at normal motion, in both schemes: 43 to 45 frames with nothing painted between the last painted frame (318 to 450 ms) and the event (683 to 819 ms).

  Round 7's critic read the landing form on rc.3 at 96/96 and 100/100.
- **Units and checks.**
  - `c8-r113` and `c8-r120`: the critics' cells 15/15, and the suites 56 files and 365 tests, on each. `vue-tsc` passes on `c8-r113`, `c8-r120` and `c8-rc3`.
  - The whole suite: rc.3 2,607 pass and 39 fail; the landing form 2,629 pass and 38 fail. The 38 are the same tests on both, and each needs what an archive tree lacks: `docs/` (the gate register's 22, the consumer prose and paths, dissolve, easing's addendum) or a built `dist/` (public surface 7, backdrop prefix, the lightningcss polyfill, the sparse checkout, boot graph). rc.3's one more is boot graph's built-demo arm: that tree holds `dist-demo-base`, not `dist-demo`. The landing form adds 3 files and 21 tests, all passing, and fails none.
- **Size.** As ROOT says: `landing.patch` is `4e1fb13f…` and `cure.patch` is `cb71ba28…`, round 7's. `cure.patch`'s source is 506 lines in and 143 out.
- **Lint.** ROOT.md, SITES.md and this round of the critique lint clean. SITES ends "Thanks,\nMike" and carries no internal ids. No record file cites value.js's witness folder, and nothing was copied from it.

### Blocking

**B1. `slide.patch` is not among the rows still named for 11.2.0.** RELEASE-TRAIN, amended Nov 29, 14:10: "11.1.2 takes the phone cure without it; `slide.patch` rides 11.2.0." Its own file table lists the compositor slide and this lane in `SheetContent.vue`. ROOT's table names 11.1.4's merge, M-4, M-11-dialog, M-5 and M-5's cut over this lane, and says it "lists the rows still named for 11.2.0".

`slide.patch` (`f2b57944…`, `audit/phone-scroll/`) touches three of the landing form's files: `SheetContent.vue`, `detents/use.ts` and `sheet/styles.css`. Its source is 479 lines in and 143 out. In `detents/use.ts` it removes `onFrame`'s

```ts
if (!open.value && spring?.target === 0 && spring.settled) present.value = false;
```

That is the line the landing form rewrites with `EXIT_EDGE`. From there the slide's own travel sets `present` false at its end. So on 11.2.0 the slide, not this lane, decides when a detented Sheet's `leave-finished` is sent. That changes:
- the detented drawer's 354 to 414 ms in SITES;
- the cap reading for atlas;
- the `lf`, `wait`, `kwait`, `reopen` and `early` cells on the detented Sheet.

Apply, in a scratch index:
- on d515ec44b and on 2ffa97b9e alone, `slide.patch` fails in `SheetContent.vue` (line 174);
- after the landing form, it fails in `SheetContent.vue` (line 32) and in `detents/use.ts` (line 186).

It needs a re-cut on 11.2.0 whatever the order. atlas-minor also keeps an M-5 cut over the slide (`4-M-5.over-slide.patch`), so M-5's order against this lane and against the slide is three-way, and the record settles only one side of it.

The code is not at fault. The fault is an unread claim about the release this lane names.
- **Route, in the record only:**
  - ROOT's 11.2.0 table gets the row, with the apply results above and the three shared files.
  - It names the order. Whichever of this lane and the slide lands second is re-cut on the other, keeping one rule for when `present` falls on the detented Sheet: the slide's end, or `EXIT_EDGE`, not both. On that tree, the detented Sheet's `lf`, `wait`, `kwait`, `reopen` and `early` are read again in both engines.
  - It says where M-5 goes against the two.
  - SITES's 11.2.0 lines on the detented drawer (the 354 to 414 ms and the cap) say they hold for the candidate as read, and that the drawer's times are read again if the slide lands in 11.2.0. daraksha's 449 B of total room does not include the slide either.

### Should fix

- **SITES's frame counts.** The atlas section says "each event comes one or two frames after the surface's last painted frame", and the colour section says "one frame, now and then two". The `lf` reads on rc.3 with the landing form give two frames most often, and three in some, with the frames between painting nothing: in Chromium 39 one, 44 two and 5 three; in WebKit 40, 47 and 1 (round 7's table). The atlas line can say "one to three frames, most often two". The colour line can say the same, unless colour's own reads say otherwise.

### Notes

- **ROOT's list of rc.3's changes** "in the folders this lane touches" leaves out `src/styles/glass/liquid-fill.css`, in `reveal.css`'s folder: a registered `--liquid-fill-paint` so the slider fill's tint tweens. It does not touch the reveal.
- **The shared Vite cache.** My trees, like the release seat's worktree, link `node_modules` to the main checkout. So every demo server started from them shares `node_modules/.vite`. My first desktop part 3 (23:56) met it: that cache was rewritten at 23:56:56, and 14 cells went red with `useLucideProps(...)` undefined, from two copies of the module. I stopped that run after the 14th cell, kept its log as `gate-land-chromium-desktop-3.shared-cache.log`, gave my two rc.3 trees their own cache, and ran the part again (above). The release seat's WebKit desktop parts, running at the time, passed. A gate run from a linked tree is safer with its own `cacheDir`.
- **The CommandDialog cells' reload** looks like the cause of rc.3's two CommandDialog failures in the release chain too. On a cold or clobbered cache, the first visit to a demo route discovers highlight.js, and the page reloads under the cell.
- **Stopped runs.**
  - The first Chromium chain, after the shared-cache part.
  - The first WebKit chain twice, both times while it waited on the lock and before it took it, so it would not hold the lock idle. I ran the WebKit cells that mattered as one short run instead.

  The guard refused nothing. It held runs for headroom at loads of 42 to 58, and for the WebKit lock for up to 28 minutes.
- **The two open items stand as ROOT names them:** the reopen glide under reduced motion, awaiting the owner, and the same-frame re-lay and scroll.

### SITES.md

With B1 and the should-fix item, the title and the every-site, colour, keyframes, fourier and daraksha lines stand. The atlas section's cap paragraph stands for the candidate as read.

### Not run

- **WebKit:**
  - parts 1, 3 and 4 of the gate at 390, and the WebKit desktop gate, on the landing form;
  - `tap`, `sub`, `relay` and `ariahid` on rc.3, with and without the landing form;
  - `lf` on rc.3 without it.

  The lock was held by other seats for most of an hour, the release seat's chain among them. Round 7's critic's WebKit reads on rc.3 with the landing form (`wait`, `kwait`, `reopen`, `early`, `cut` and `lf`) and the builder's on 11.1.3 stand.
- **`slide.patch` with the landing form in a browser.** It applies to neither 11.2.0 head, alone or after the landing form.
- **No build of daraksha or keyframes this round.** Their figures are read from `harness/r8/logs` and round 7's critic.
- **`npm run test:browser` on the landing form.**
- **No screen reader, no Safari, no device; reka 2.11 not in a browser.**

### Trees

This seat's four trees are still on disk: `trees/c8-r113` and `c8-r120` (27 MB each), and `c8-rc3` and `c8-rc3b` (41 MB each, with their builds and Vite caches). The session's permission check refused `rm -rf` of `c8-r113` at 01:39, and I did not try another way. I unlinked the four trees' `node_modules` links, with a line each in `DELETED.tsv`. The round-6 critic's nine trees (`k6-*`, `c6-*`) are left too, since the check refused their removal for the builder and for the round-7 critic, and the round-7 and round-8 builders' trees and the round-7 critic's stand as their records say. Every reading is in `critic8/logs`.
