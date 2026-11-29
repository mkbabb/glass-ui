# Repin-leave, round 2: the build

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch`: 15 files, 897 lines in and 146 out (786 and 35 with
`git diff -w`; most of SheetContent's 256 changed lines are its template moving one level
in). Round 1's patch is kept as `cure-round1.patch`, which the critique read. The variant
against `release/11.1.2` (952126cf2) is `cure-release-11.1.2.patch`. Nothing on any branch
was touched.

## What round 2 changes

### B1. A sheet with motion off sends leave-finished again

**Where it started.** Round 1 put the plate and its frost in a root `<div v-if="present">`.
With `motion="off"`, `present` goes false in the render that closes the sheet, so the root
took reka's `Presence` down before `Presence` dispatched `after-leave`, and nothing else
announced the end.

**The cure.** `_shared/overlay/held-leave.ts`, `useHeldLeaveFinished`, used by Dialog and
Sheet. It announces the end of the leave when the content stops being present, and does
not listen to reka's `after-leave` at all:

- with a spring, `present` goes false in the frame the spring lets the content go, before
  the render that removes it;
- with motion off, `present` goes false at the close itself, so the event comes at the
  close, before that render (a sync watch), and still bubbles from the content element;
- a reopen before the hold lets go keeps the content present and announces nothing;
- an unmount that cuts a leave short announces at the unmount.

Dialog passes `contentForceMount || open`; Sheet passes the same condition its new root
and its frost live by (`present`). This is the critic's route, written as its own hook so
the next fault (B4) stays out of the tooltip's graph.

### B2. A key pressed during the leave reaches the trigger, not a row

**Where it started.** reka hands focus back to the trigger only when the content unmounts,
so through the whole leave focus sat on the row (`option`, `menuitem`, the popover's first
button). Enter 60 to 180 ms after Escape picked that row, or pressed the popover's button.
Round 1's cure was `pointer-events` only.

**The cure.** `_shared/overlay/leaving-popper.ts`, `useLeavingPopper`, replaces round 1's
`leave-anchor.ts`. It is worn by the Select, the DropdownMenu and the click Popover, and
gives each two bindings and one focus rule:

- `reference`: the anchor while open, and from the close until a reopen the anchor's box
  as it stood at the close (round 1's latch, unchanged);
- `inert` while closed, as the leaving Sheet and Dialog already are, so the content takes
  no key, no Tab and no press, and drops out of the accessibility tree while it leaves;
- focus that was in the content at the close goes to the trigger once the close has
  rendered. Before then reka's focus trap still holds and pulls a moved focus back in (its
  `trapped` prop updates in that render), so the move waits for the post-render flush.
  A key pressed during the leave then reaches the trigger and reopens the surface;
- a press outside that closed the surface leaves focus where the press puts it, as reka
  does (a capture listener tracks whether a pointer is down at the close);
- a reopen during the leave hands focus back to the row it left, as an open hands focus in.

The hover card keeps its pointer and takes none of this. The ContextMenu shares the menu's
template, so it is inert while it leaves too; it stands at a point, so it takes no latch,
and it has no trigger, so a focus the inert plate drops goes to the page until reka's focus
scope returns it at the unmount, as on v11.1.1. No witness reads the ContextMenu.

In SelectContent the hunks are an import line, the two bindings at the end of `rootAttrs`
(the sheet branch's `reference: viewportFoot` moves into the latch), and the hook after
`onPointerDownOutside`: 11 lines in, 1 out.

### B3. The modal Popover hides the page from assistive tech while it is open

**The cure.** `PopoverContent.vue` puts the page under `aria-hidden` while its hold is on,
and lifts it at the close, with the pointer and scroll holds (`useExitPress`). The walk is
the one reka's modal arm used through the `aria-hidden` package, which glass does not take:
every node beside the plate's line to `body` is hidden, except a node hidden already, a live
region and a script. A surface opened from the plate (the tier Select's list) mounts later
and is not touched. The hide is undone at the close, at a reopen's rewalk, and at unmount.

### B4. daraksha's eager entry does not grow

`_shared/overlay/leave-finished.ts` and the overlay barrel are v11.1.1's, byte for byte.
The held path lives in `held-leave.ts`, imported only by DialogContent and SheetContent,
which are lazy chunks for daraksha. The lazy growth is under Bytes, named against
release-train row 32.

### B5. The detented Sheet's figures come from the merged tree

The detented Sheet's leave-finished in SITES.md and below is read on v11.1.1 with
phone-scroll's `cure.patch` (04:29), atlas-rows' cure and this patch merged by the notes
under Beside the other lanes, where phone-scroll's slide stands and this patch's
`EXIT_EDGE` hunk goes. That tree was read in both engines.

### The should-fix items

- **Glass's own reduced-motion fade is inline again.** The plate and the frost each write
  `opacity: calc(var(--sheet-fade) * f)`, with `f` glass's fade, so no author rule on the
  plate's `opacity` can beat glass's fade. The stylesheet rule
  `:where([data-slot="sheet-content"], [data-slot="glass-graded-halo"]) { opacity:
  var(--sheet-fade) }` only paints a site's fade while glass writes none. An opacity class
  passed to SheetContent would still win over that rest value, and then the frost would
  take the site's fade alone; no consumer passes one.
- **`sheet-root.test.ts` reads behaviour.** Three cases: the root holds the plate and the
  frost and writes no opacity at rest; under reduced motion both write the same
  `calc(var(--sheet-fade) * f)`; with motion off the sheet announces at the close.
- **The release variant.** `cure-release-11.1.2.patch` applies to `release/11.1.2` at
  952126cf2 (colour-mix, atlas-rows, overflow and repin-ink in) and typechecks. Its
  resolutions: `haloStyle` keeps atlas-rows' `zIndex` and takes `fadeOf` for the opacity;
  atlas-rows' Select block (the `closing` computed, the next-frame focus move and its
  `inert:` binding) gives way to the leaving popper, which does the same inert and focus
  return on every leaving list, and `watch` leaves that import.
- **Colour's numbers** are widened from the right-side drawer and the opening-tick cells on
  reka 2.11.0 (Readings).
- **keyframes' embed** is measured (Bytes).
- **A modal Popover opened from a Sheet or a Dialog is not modal over it.** Its clear layer
  sits at `--z-popover` (130), under `--z-modal` (140), and reka no longer counts it as a
  layer that holds the page. A press on the sheet's controls reaches the sheet and closes
  the popover; on v11.1.1 reka kept it off the sheet. No consumer opens a modal popover
  inside a modal surface; fourier's is at page level. Not cured.
- **A reopen after the trigger moved steps the plate.** `reopen-menu-phone`: the plate's
  largest step is 30 px, on v11.1.1 during the leave at opacity 0.94, on the cure in the
  reopen's first frames at opacity 0.34 to 0.42. The latch moves the step; it does not
  tween it. Carrying the plate from the held box to the live anchor on the reopen's clock
  needs a transition on reka's popper wrapper, which would also tween every scroll-follow.
  Not cured.
- **The Popover's latch has no biting witness.** v11.1.1's click popover does not follow a
  translated trigger (0 px on both trees), so its latch reads the same on both. The
  Select's anchored list does follow (`move-select-desk`: 30 px on v11.1.1, 0 px on the
  cure) and the menu's (30 px to 0 px).
- **No site was built on the cure.** See Not run.

## Readings

Harness: `harness/r2/`. The page (`app/Page.vue`) and the probe (`probe.mjs`) are the
critic's, extended; `sum2.py` gives one verdict per cell and leaves round 1's verdicts to
`../sum.py`. One headless browser per run, a new context per cell, each closed in
`finally`; the preview server is a child of the guarded run. Phone cells are 390x844 with
touch, desk cells 1440x900 with a mouse. Every cell runs in light and dark, normal and
reduced motion. Logs: `harness/r2/logs/`.

New this round:

- **kbd**: open from the focused trigger, ArrowDown, Escape, then Enter 60, 130 or 180 ms
  after the Escape (Select, DropdownMenu modal and not, the modal Popover). Green when
  focus sits on the trigger during the leave, the content is inert, the Enter reopens the
  surface with focus back on the row, the value holds and nothing is picked.
- **kbdpick**: open, ArrowDown, then Enter or Space on the row. Green when the row is
  picked once, the surface closes, focus lands on the trigger, and the key's release does
  not reopen it (a trigger focused under the key would take its click). It reads the same
  on both trees; it guards the focus move.
- **focus-pop-desk**: the modal Popover's page hidden while open and shown from the close,
  Tab and Shift+Tab held in the plate, focus on the trigger after the close.
- **inner-pop-desk**: the tier Select opened inside the modal Popover is not hidden, takes
  focus, and its pick lands; nothing is left hidden after.
- **lf-offsheet-\***, **lf-offdialog-esc**: leave-finished with motion off, in the frame
  after the last painted (open) frame.

The lf verdict is round 1's, widened to the exit's own blank frames (under "The detented
Sheet in the form 11.1.2 ships"); with motion off, the event comes one frame after the last
frame that painted anything, the open one.

### Chromium

| witness | v11.1.1 | cure |
|---|---|---|
| kbd: Select, menus, modal Popover (60, 130, 180 ms) | 0/48 (the row picked, or the popover's button pressed; focus in the plate through the leave) | 48/48 |
| kbdpick: Select and menus, Enter and Space | 24/24 | 23/23 (one cell hung, below) |
| focus-pop: the page hidden while open, shown from the close | 0/4 (hidden 23 to 31 frames into the leave, focus in the plate) | 4/4 (shown in the frame of the close or the next) |
| inner-pop: the Select inside the modal Popover | 4/4 | 4/4 |
| lf, motion off, reka 2.10.1 | 12/12 (3 to 6 ms) | 12/12 (0 to 2 ms) |
| lf, motion off, reka 2.11.0 | 12/12 (3 to 11 ms) | 8/8, Escape (0 to 2 ms) |
| lf, every surface, reka 2.10.1 | round 1: 76/84 (the detented Sheet at about 760 ms) | 100/100 |
| lf, Dialog and Sheets as colour mounts them and the right-side drawer, reka 2.11.0 | round 1: 36/84 (3 to 8 ms after the close) | 36/36 |
| lf, detented Sheet, merged tree | | 16/16 (419 to 441 ms normal, 272 to 362 ms reduced) |
| tap: the Select's sheet form, the menus, the modal Popover | round 1: 48/96 (the Select and the Popover red) | 96/96 |
| over: where the leaving menu stood (130 ms) | round 1: 0/16 | 16/16 |
| press: the page under the leaving modal Popover | round 1: 0/12 | 12/12 |
| move: the menu, trigger moves 30 px | round 1: 0/12 | 12/12 (0 px) |
| move: the Select's anchored list at 1440 | 0/4 (critic, 30 px) | 4/4 (0 px) |
| halo: a fade of `--sheet-fade` | round 1: 0/4 | 4/4 (no step, no dip) |
| halo: a fade of the plate's `opacity` | round 1: 0/4 | 0/4 (dip 0.42 to 0.50) |

On the cure also: a press beside the open modal Popover presses nothing (mouse at 1440 and
tap at 390, 0 presses; it lands on the clear layer and closes the popover), and the page
scrolls during the popover's leave (400 of 400 px).

The v11.1.1 column's round 1 rows were read on round 1's page; the critic's page, which
round 2 uses, is a superset of it, and those cells are unchanged.

### WebKit

One guarded `--exclusive webkit` run (`r-webkit.sh`), each cell bounded at 30 s. It waited
about 55 minutes for the lock, held by other seats, and was not refused. It then held the
lock for 13 minutes before starting, waiting on this seat's Chromium run (`seat.sh` keeps
one heavy run per seat), which another seat's WebKit run could have used; the reads
themselves took 13 minutes.

| witness | v11.1.1 | cure |
|---|---|---|
| kbd: Select, menus, modal Popover | 0/16 at 60 ms (the row picked, the button pressed) | 48/48 at 60, 130, 180 ms |
| kbdpick: Select and menus, Enter and Space | 24/24 | 24/24 |
| focus-pop: the page hidden while open, shown from the close | 0/4 (hidden 12 to 16 frames into the leave, focus in the plate) | 4/4 (shown in the frame of the close) |
| inner-pop: the Select inside the modal Popover | 4/4 | 4/4 |
| lf, motion off, Escape, reka 2.10.1 | 8/8 (5 to 8 ms) | 8/8 (0 to 3 ms) |
| lf, motion off, Escape, reka 2.11.0 | not run | 8/8 (0 to 4 ms) |
| lf: Popover, menu, Select (Escape), Tooltip (Escape, leave), Toast, reka 2.10.1 | not run | 24/24 (137 to 268 ms) |
| lf: Dialog and Sheets (Escape), as colour mounts them and the right-side drawer, reka 2.11.0 | not run | 28/28 (199 to 391 ms) |
| lf: detented Sheet, merged tree | | 16/16 (423 to 441 ms normal, 237 to 246 ms reduced) |
| tap at 60, 130, 180 ms after Escape: the Select's sheet form, the modal Popover | round 1: 0/24 | 24/24 |
| press at 130 ms: the page under the leaving modal Popover | round 1: 0/12 | 4/4 |
| move: the menu, Escape | round 1: 0/12 | 4/4 (0 px) |
| halo: `--sheet-fade` / `opacity` | round 1: 0/4 / 0/4 | 4/4 / 0/4 (dip 0.20 to 0.21) |

A tap above a sheet closes nothing in WebKit without phone-scroll's click answer, so
`lf-offsheet-tap` is unread on both trees (4 cells each), as in round 1.

### The detented Sheet in the form 11.1.2 ships (B5)

On the merged tree the detented Sheet sends leave-finished:

- at normal motion, 419 to 441 ms after the close in Chromium and 423 to 441 ms in WebKit.
  That is the frame after it leaves the screen, or the one after that where phone-scroll's
  slide spends its last frame exactly at the edge, with no pixel on screen. v11.1.1 sent it
  at about 760 ms;
- under reduced motion, 272 to 362 ms in Chromium and 237 to 246 ms in WebKit, after the
  fade's last frames. In WebKit one frame at 0.005 or less comes between; in 5 of 8
  Chromium cells two do (0.0003 and 0, the exit clock's last two steps, which end the fade
  and then call it done), sampled at about 40 Hz under the machine's load (25 ms frames), so
  the event comes 60 to 100 ms after the last frame with any light.

These are the figures SITES.md gives. The cure alone, with its `EXIT_EDGE` hunk, read 351
to 399 ms at normal motion; that hunk does not ship. The two-step tail under reduced motion
is the exit clock's, which the dock-frames lane is redrawing; this patch announces when the
detent engine lets go and adds no frame to it.

The lf verdict counts a frame as painting nothing when its opacity is 0.005 or less or it
has no pixel on screen, and takes the event one frame after the last painted frame, or two
or three frames after it when every frame between paints nothing. A longer run is red:
v11.1.1's detented Sheet, 43 unpainted frames below the edge, still reads red by this rule.
Of the cure's 100 Chromium cells on reka 2.10.1, 76 land one frame after, 12 two frames
after and none three, and the 12 motion-off cells land at the close.

### Cells read again, and runs stopped

No run was refused. Two were stopped by their own bounds, and the cells they left were read
once more each:

- `r-chrome-lf.sh` (the cure's leave-finished on both reka builds) stopped at its 40-minute
  bound, with the guard's timeout (exit 124), after the cure's 100 cells on reka 2.10.1.
  Three of them had hung past the probe's 60 s bound and twelve of dark reduced motion were
  cut off; the reka 2.11 half had not started. `r-chrome3.sh` read the reka 2.11 cells and
  the fifteen (all green).
- `r-chrome2.sh` stopped at its 30-minute bound during v11.1.1's keyboard picks (one hang,
  eleven cells cut off) and before the merged tree; `r-chrome2b.sh` read both.

The hangs came while the machine ran at a load of 30 to 37 (other seats' browsers), and the
same cells read in a few seconds in other schemes. Two Chromium cells on the final build hung
and were not read again: the cure's `kbdpick-menu-Space` (light, reduced) and
`kbd-select-180` (dark, normal). Their other schemes, and WebKit, read them green.

The cure's Chromium reads before 09:00 (`kbd`, `tap`, `over`, `press`, `move`, `halo`, the
edge cells and the reka 2.10.1 `lf`) ran on a build made before the Select's `inert` moved
from its own attribute into `rootAttrs`, after a strict-template type error; the binding
lands on the same element either way. The Select's cells were read again on the final build
(`kbd-select-*` 11 of 11 read, `tap select-esc-*` 12 of 12, `kbdpick` 23 of 23 read), and
every WebKit cell ran on it.

## Beside the other lanes

`tools/compose.sh` applies the patch to a clean `v11.1.1` tree (`trees/compose`, a worktree
of `trees/base`) alone, then beside each lane's patch in both orders, with `git apply` (no
fuzz). Read on Nov 29 at 09:33, against each patch as it stood then
(phone-scroll's `cure.patch` 04:29, dock-frames' 04:28, carousel's 04:05, repin-ink's
03:51, overflow's Nov 28 18:29, atlas-rows' Nov 28 16:32, phone-scroll's scrim Nov 23,
colour-mix Nov 24):

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll cure | no, either order | `dialog/DialogContent.vue` (the overlay import list); `popover/Popover.vue` (the `modal` prop's doc); `popover/PopoverContent.vue` (the import list; the clear layer after the portal); `sheet/SheetContent.vue` (the import list; the slide's `opacity` line); `sheet/detents/use.ts` (`onFrame`) |
| phone-scroll scrim | both orders | none |
| overflow v12 | both orders | none (both touch `sheet/styles.css`, in other rules) |
| dock-frames | both orders | none; see the note below |
| carousel | both orders | none |
| atlas-rows | no, either order | `sheet/SheetContent.vue` (`haloStyle`) |
| repin-ink | both orders | none |

The SheetContent template move now applies beside both. SelectContent applies beside
phone-scroll and atlas-rows in both orders, though atlas-rows' Select block meets this
patch by meaning (below).

Merged by the notes below, v11.1.1 with phone-scroll's cure (04:29), atlas-rows' cure and
this patch (`trees/merged`) typechecks (`tsconfig.src.json`), passes the overlay, dialog,
sheet, popover, select, menu, tooltip, toast and route-motion suites (38 files, 261
tests), and was read in both engines for the detented Sheet.

How the shared hunks merge:

- **phone-scroll, `DialogContent.vue`.** The import lists take the union: drop
  `useLeaveFinished`, keep phone-scroll's `useOverlayOutside`, add
  `import { useHeldLeaveFinished } from "../_shared/overlay/held-leave"`.
- **phone-scroll, `PopoverContent.vue`.** Both lay the same clear layer
  (`data-slot="overlay-outside"`, `--z-popover`, `data-dismissable-layer`, a click answer).
  Merged, there is one: `v-if="outsideLayer || exitPress.blockOutside.value"`, bound to
  phone-scroll's `outsideAttrs('var(--z-popover)', dock.portalAttrs.value)`, and this
  patch's local `outsideAttrs` computed goes. The import lists take the union.
  phone-scroll's `useOverlayOutside(open, () => isModal.value)` still holds no root lock for
  a modal popover, which holds its own. Two of phone-scroll's comments then need a word:
  `outside.ts` says reka's modal popover turns `body`'s pointer events off, and the
  `Popover.vue` doc calls the modal state reka's; after this patch the popover holds the
  page itself and lifts it at the close.
- **phone-scroll, `Popover.vue`.** The merged doc is phone-scroll's touch sentences with
  this patch's sentence on the hold, the hidden page and the lift.
- **phone-scroll, `detents/use.ts`.** phone-scroll's slide replaces the close this patch
  edits, and `land(0)` drops the mount hold when the slide ends. Merged, phone-scroll's side
  stands and this patch's `EXIT_EDGE` and its `onFrame` lines go. The detented Sheet's
  leave-finished then rides `land(0)` through `present`.
- **phone-scroll, `SheetContent.vue`.** The import lists take the union. The slide's line
  keeps phone-scroll's `edgeGap` and takes `fadeOf` for its opacity. One line outside the
  conflict changes too: phone-scroll's `parts` finds the scrim as the plate's previous
  sibling, which inside the new root is the root's:
  `scrim: sibling(plate.parentElement?.previousElementSibling ?? null, "modal-scrim")`.
  The halo stays the plate's next sibling.
- **atlas-rows, `SheetContent.vue`.** atlas-rows adds a `zIndex` to `haloStyle` while a later
  layer covers the sheet. Merged, `haloStyle` keeps it and writes the opacity through
  `fadeOf`. atlas-rows' `:layer` on `ModalOverlay` stays outside the new root.
- **atlas-rows, `SelectContent.vue`, by meaning.** atlas-rows makes the leaving list inert
  and moves focus to the trigger in the next frame. Both patches apply, but merged the list
  would carry two inert bindings and two focus moves. The leaving popper does both for the
  Select, the menus and the popover, so atlas-rows' `closing` computed, its watch and its
  `inert:` binding go, with `watch` from its import. The release variant is written so.
- **dock-frames, a note.** dock-frames gives the popover `reference: props.reference ??
  ownTrigger.value`, because a trigger wrapped in a Tooltip registers as the Tooltip's
  anchor. This patch's latch names the trigger as the reference from the first render. With
  both, the latch's anchor can be `() => props.reference ?? ownTrigger.value`, and the
  duplicate getter goes.

## The sites

### value.js's four sites, by their records' cells

No site was built on the cure (Not run). Each record's cell is rebuilt on the harness page
with the site's shape and read there on both trees:

- **colour** (reka-ui 2.11.0 on origin/master): the Report dialog and the Version history
  drawer, mounted in the opening tick, the drawer at `side="right"` (`lf-lazydialog-*`,
  `lf-rsheet-esc`, `lf-lazysheet-*`, on the reka 2.11 build): leave-finished 3 to 8 ms after
  the close with the plate at full light on v11.1.1. On the cure it comes after the last
  painted frame: the dialog at 188 to 206 ms (Chromium) and 199 to 214 ms (WebKit), the
  right-side drawer at 259 ms and 270 to 275 ms at normal motion, 242 to 257 ms and 223 to
  226 ms under reduced motion. The
  colour-space Select's sheet at 390 (`tap select-*`) reopens with the value held, and a key
  pressed during its leave reopens it (`kbd-select-*`).
- **keyframes**: the phone sheet faded by the site (`halo-*`); the detented sheet's
  leave-finished, which `surfacesLeft.ts` waits on, from the merged tree only (B5).
- **fourier**: the dock menu whose trigger moves (`move-*`), the leaving menu tapped where
  it stood (`over-*`), the keyboard twins (`kbd-*`), and the modal Filters popover (`tap
  pop-*`, `press`, `focus-pop`, and `inner-pop` for the tier Select inside it).
- **daraksha**: the bytes below; its records name no leave cell.

### atlas, by reading (live line `.u-build/lv-atlas`, u/lv-atlas da0528f)

atlas's live line is on glass 10.1.0, so it sees this when it takes 11.1.x.

- Its detented sheets (FilterPanel on a phone, EntityDetail at the bottom) unmount at the
  end of phone-scroll's slide; atlas listens to no `leave-finished`. Its plate rules
  (`[data-slot="sheet-content"] .cp-drawer[data-filter-drawer]` and the region under it,
  `.appendix-dock__pane`) still match: the plate keeps its slot and its children; only its
  parent changes, from `body` to the sheet's root, and no atlas selector names that parent.
- Its dock Selects and menus (DockSectionSelect, DockDashboardSelectLive, DockSavedViewsLive,
  EntityDetail's menu) hold where they are while they leave, take no press or key while
  they leave, and hand focus to their trigger at the close.
- None of its popovers is modal, so the modal hold and the hidden page do not reach it. Its
  click popovers are inert while they leave and place against their own trigger from the
  first render.
- `ChartFrame.css` raises every popper wrapper's `z-index` while a figure is enlarged; the
  reveal rule sets only `pointer-events` on a wrapper whose plate has closed, so the two do
  not meet.

## Bytes

The library build (`vite build`) of v11.1.1 and of the cure, each built file gzip -9
(`tools/bytes.py`, by module name with the hash dropped):

| module | v11.1.1 | cure | change |
|---|---|---|---|
| `popover.js` | 2,038 | 3,072 | +1,034 (the modal hold, the hidden page, the leaving popper's call) |
| `leaving-popper.js` | | 608 | +608 (new; the Select, the menus and the popover) |
| `held-leave.js` / `motion.js` | 3,973 | 1,454 + 2,632 | +113 (the shared chunk that holds the modal overlay now takes the new module's name) |
| `focus-return.js` | | 179 | +179 (its own chunk: the popover joins the sheet and the dialog) |
| `menu.js` | 3,489 | 3,610 | +121 |
| `select.js` | 3,507 | 3,603 | +96 |
| `sheet.js` | 5,237 | 5,327 | +90 |
| `DialogContent.js` | 2,271 | 2,284 | +13 |
| `leave-finished.js` | 618 | 618 | 0 |
| all JS | 343,506 | 345,763 | +2,257 |
| `styles/glass/reveal.css` | 995 | 1,054 | +59 |
| `components/sheet/styles.css` | 1,794 | 1,818 | +24 |

**daraksha** (origin/master c2d0bb8), built with `vite-ssg build` on a real copy of each
glass package, through its own `scripts/check-budget.mjs` (`harness/r2/daraksha/`, records
in `harness/r2/logs/budget/`):

| set | cap | v11.1.1 (glass built from the tag) | cure |
|---|---|---|---|
| Scripture (eager) | 129,024 | 129,770 (746 over) | 129,759 (735 over) |
| Total JS | 491,520 | 493,579 (2,059 over) | 494,847 (3,327 over) |
| `check-budget.mjs` | | 2 FAIL | 2 FAIL |

- **The eager entry does not grow.** The static closure of `dock`, `tooltip` and
  `motion-core` in glass's dist is the same 39 modules and 52,663 B gzip on both trees, and
  the rendered bytes of every module in daraksha's entry chunk are identical (670,857 both;
  `entry-diff.txt`). The Scripture figure moves by 11 B of chunk-hash noise.
- **The lazy growth, against release-train row 32:** +1,268 B gzip on the total. Of it:
  - the popover chunk +971: the modal hold and the hidden page (daraksha's popover is not
    modal, but the code ships with every popover) and the leaving popper;
  - a shared chunk +237: the root scroll lock, the exit press and the focus return, which
    the popover now shares with the dialog and the sheet;
  - the menu, in the film chunk, +102; the sheet +80; the dialog −90.
- Row 32's total was 1,936 B over on daraksha's own reading of 11.1.1 (the npm tarball) and
  2,059 B over with glass built from the tag; with this patch, built the same way, it is
  3,327 B over.

**keyframes' embed** loads glass's whole stylesheet (`./styles`, every relative `@import`
inlined, `tools/styles-bytes.mjs`): 277,618 B on v11.1.1, 277,976 B on the cure, +358 B
(+66 gzip), in `reveal.css` (the closed-surface rule) and `components/sheet/styles.css`
(the property and the rest rule). The embed's bound in `embed-weight.spec.mjs` is under
400,000 B on keyframes' whole sheet, which the merged head measured at 401,779 B.

## Not run

- **The sites themselves.** No value.js site was built on the cure. colour's own leave tools
  are not on value.js's master, and reading colour's Report dialog and drawer on its own
  build needs a copy of value.js resolving glass to the cure's package and a probe written
  for colour's page. Each site is read through the harness cells named above; atlas by
  reading. The release candidate is the read.
- **A screen reader.** The hidden page is read as attributes (`aria-hidden` on the page's
  nodes, none on the plate's line or on a list opened from it); no screen reader was run.
- **Safari and iOS.** Playwright's WebKit only; no shipping Safari, no device.
- **WebKit, in part.** The tap cells beyond Escape, the over cells, a tap-closed
  leave-finished (WebKit closes nothing on a tap above without phone-scroll's click
  answer), the edge cells other than focus and inner, and on v11.1.1 the keyboard cells at
  130 and 180 ms and every reka 2.11 cell.
- **The merged tree beyond the detented Sheet.** Its other witnesses were not read in a
  browser; its unit suites pass.
- **The whole release train.** No tree carries every lane; the merged tree carries the two
  that share hunks with this patch.
- **The whole unit suite.** Run on neither tree this round; the overlay, dialog, sheet,
  popover, select, menu, tooltip, toast and route-motion suites pass on the cure (35 files,
  242 tests) and on the merged tree. `vue-tsc -p tsconfig.src.json` passes on the cure, the
  merged tree and the release variant.
- **No witness** for a modal Popover inside a Sheet or a Dialog, for the ContextMenu, or for
  the reopen step (named under the should-fix items; the step was read, not cured).

## Trees and the harness

`harness/r2/` holds round 2's page, probe, scripts and readings. Round 1's `harness/app/`
was overwritten during this round by the critic's page and entry, a superset of round 1's;
round 1's readings in `harness/logs/` stand on round 1's page, which is not kept. The
probe's `SCHEMES` and `MOTIONS` read one corner again; `seat.sh` keeps one heavy run per
seat; `lfclass.py` counts the frames between the last paint and the event.

The worktree `trees/compose` was removed once the apply checks were read, and logged in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. The other five trees (`trees/base` 38M,
`trees/cure` 38M, `trees/merged` 30M, `trees/rel` 27M, `trees/daraksha` 49M; their
`node_modules` are links) are still on disk: the session's permission check refused the
`rm -rf` of them, and it was not tried another way. They are left for the owner to delete.
To read again: make `trees/base` and
`trees/cure` as above and apply `cure.patch` to the second; `trees/merged` is v11.1.1 with
phone-scroll's `cure.patch` and atlas-rows' cure committed, then this patch merged by the
notes above; build each with `harness/r2/build.sh` (`REKA_DIR=<reka-ui 2.11.0>` for the
reka 2.11 build) and run `harness/r2/run.sh` under the guard (`--exclusive webkit` for
WebKit).
