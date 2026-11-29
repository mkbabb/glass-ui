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
