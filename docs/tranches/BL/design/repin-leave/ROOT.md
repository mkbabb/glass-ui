# Repin-leave, round 3: the build

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch` (sha256 `becc700e…`): 15 files, 886 lines in and 147 out
(777 and 38 with `git diff -w`), against round 2's 897 and 146 (786 and 35).

Size against round 2: the source is 515 lines in and 143 out against 509 and 142, six lines
longer with B1, B2 and the WebKit Tab answer in it. Where a rule could do a mechanism's job
it does: one `inert` walk does the work of round 2's `aria-hidden` walk and most of its
focus hold (the listener, its record of the last focused row and the focus-outside handler
go), and what is left of the hold is one `focusin` listener that answers a focus on reka's
guards (below).
The tests are 371 in against 388.

Round 2's patch is kept as `cure-round2.patch` and its release variant as
`cure-release-11.1.2-round2.patch`, which the critique read; round 1's is `cure-round1.patch`.
The variant against `release/11.1.2` (952126cf2, repin-ink in) is `cure-release-11.1.2.patch`
(sha256 `7bb2c062…`; 887 in, 168 out). Nothing on any branch was touched. Round 2's record is
kept below, under "Round 2 (as it stood)".

## What round 3 changes

### B1. One owner for the focus return

**Where it started.** The leaving popper hands focus to the trigger at a keyboard close
(round 2's B2). The unmount then handed it back to the trigger a second time, whatever had
focus by then: reka's Select and modal menu from their focus scope, and the modal Popover
from its own `onCloseAutoFocus`, which called `returnToTrigger` with no check. A Tab, or a
click on a field, in the leave's last 150 ms was undone.

**The cure.** `useLeavingPopper` returns `closeAutoFocus`, which each surface calls in its
content's close-auto-focus, after the consumer's own listener:

- when focus is anywhere but the content or `body`, it prevents the return: the reader put
  it there during the leave, and it stays;
- when focus is still in the content or on `body`, it lets the surface's own return run, as
  on v11.1.1: the Select's and the modal menu's to the trigger, the modal Popover's to the
  trigger, and a non-modal menu's or popover's to the trigger unless a press outside closed
  it (reka's `hasInteractedOutside`).

The content is the event's target (the focus scope's element), so the rule needs no lookup,
and the ContextMenu, which shares the menu's template and has no trigger, keeps reka's return
to what was focused before it opened. It is bound in SelectContent and DropdownMenuContent
(one template line each) and in the Popover's handler, before its modal return. A consumer
that prevents the event first keeps its say, as before.

Why the lost case runs the surface's own return rather than always the trigger: a
non-modal menu or popover on v11.1.1 leaves focus where a press on the page left it, and a
trigger in a dock re-expands the dock on focusin (`GlassDock.vue`'s `onFocusIn`), so sending
focus to the trigger after a press on the page would open the dock the reader had just left.

**The close-time move is the keyboard's.** Round 2 moved focus to the trigger at the close
unless a pointer was down then. reka's touch dismissal waits for the tap's click, by which
time the pointer is up, and WebKit does not focus a tapped button, so a tap on the page sent
focus from the plate to the trigger where reka leaves it in the plate (round 2's should-fix).
The leaving popper now notes the last input (`pointerdown` or `keydown`, in capture, the same
two listeners round 2 had for the press) and moves focus at the close only when the last
input was a key. A row picked with the mouse or a tap leaves focus in the plate until the
unmount, as on v11.1.1, and the unmount's return takes it to the trigger.

### B2. The leaving plate holds its place against the page

`latch()` (in `leaving-popper.ts`) stores the anchor's box at the close and, beside it, the
scroll offsets of each ancestor of the anchor up to the first fixed box; the page's own scroll
is the root element's. The held box returns the stored box shifted by the change in those
offsets, and names the anchor as its `contextElement`, so floating-ui keeps listening to
those scrollers. So:

- a re-lay (a transform or a layout change) changes no offset and moves nothing (the move
  cell stays at 0 px);
- a scroll of the page or of a scroll box carries the box with its trigger (the scroll cell);
- a trigger in a fixed dock holds against the viewport, as the dock does;
- the Select's sheet form holds its viewport edge, which names no element.

### B3. The WebKit tap above the Select

Read. On the merged tree (`release/11.1.2` with phone-scroll's cure and this patch), in
Playwright's WebKit, the colour-space Select's sheet at 390 closed by a tap above the list
and tapped where its trigger sits 60, 130 and 180 ms later reopens, keeps its value and picks
nothing: 12 of 12 cells, light and dark, normal and reduced motion, and the Escape twin at
130 ms 4 of 4 (`merged3-webkit-tap-select-above+select-esc-130.jsonl`). SITES.md says so.

### The should-fix items

- **The hidden page keeps a live region whole.** The walk skips a live region as it skips
  the plate, so its element children read while a modal Popover is open.
- **The modal Popover's page goes inert, and most of the focus hold goes.** Round 2 put the
  page under `aria-hidden` and kept focus in the plate with a document `focusin` listener
  that sent a stray focus back. One attribute does most of both: the walk sets `inert`, as a
  modal `<dialog>` makes the page, so the page takes no focus and assistive tech skips it,
  and Tab loops in the plate through reka's loop as before (in WebKit with the guard answer
  in the next item). The walk skips the plate's line to `body`, clear layers, live regions,
  reka's guards and a node inert already. Round 2's listener, its record of the last
  focused row and the focus-outside handler go; reka already counts a surface opened from the
  plate as a later layer and a toast region as a branch, so a focus there dismisses
  nothing. The page goes live in the close itself (a sync watch), before the leaving popper
  hands focus back. The clear layer's attributes are written in the template.
- **A Tab in WebKit stays in the plate** (found this round). reka puts a tabbable empty
  span at each end of `body` while a layer is up. WebKit's Tab skips buttons, so a Tab from
  a button in the plate goes past the plate's other buttons to whatever WebKit can tab to
  outside it. On v11.1.1 that was the page's next field, link or guard, and reka's modal
  trap sent the focus back; the root now renders reka's non-modal arm, which traps nothing,
  and round 2's focus hold sent it back instead. Read in WebKit (`focus-pop`, 4 of 4 cells
  each):
  - the first build made the guards inert with the page, and a Tab went to `body` (0 of 10
    Tabs in the plate);
  - with the guards live, a Tab went to a guard, and reka, which closes a non-modal popover
    on a focus outside it, closed the popover (0 of 10, and the script focus on the page
    then landed);
  - the final build keeps the guards live (they join the clear layer and live regions in
    one selector, `LIVE`) and, while the page is held, sends a focus that lands on a guard
    from the plate back where it came from, before reka reads it. Chromium tabs buttons, so
    reka's loop at the plate's ends keeps every Tab in the plate there, and the answer never
    runs. `focus-pop` reads 4 of 4 in both engines on it (10 of 10 Tabs in the plate).
  The contract test checks the guards stay live and that a focus moved from the plate to a
  guard goes back.
- **A modal Popover opened from a Sheet or a Dialog is modal over it again** (round 1's
  should-fix): the sheet goes inert with the page, a press on its controls falls through to
  the clear layer, which reka counts as inside the sheet and outside the popover, so the
  popover closes and the sheet takes nothing. Not read in a browser.
- **The detented Sheet's figures are read with phone-scroll's current round.** The merged
  tree is now `release/11.1.2` (952126cf2) with phone-scroll's `cure.patch` (10:20, sha256
  `468189f6…`) and this patch merged by the notes under Beside the other lanes
  (`harness/r3/merged3-over-phone-scroll.patch`). Its detented Sheet is read closed by
  Escape, by a tap above (Chromium) and by a fling down from the grip (new,
  `lf-dsheet-drag`).
- **The leave-finished rule.** The brief's rule is "the event fires on the frame after the
  last frame the content paints", within one frame. The record's verdict takes that frame,
  or the second or third after it when every frame between paints nothing (opacity 0.005 or
  less, or no pixel on screen). Those blank frames are the exit clock's own last steps: the
  clock ends the fade, then calls it done one frame later (`exitClock.ts`), and the
  dock-frames lane redraws that clock for 11.1.2. This patch announces when the clock or the
  detent engine lets the content go and adds no frame to it. The counts by frame are under
  Readings.
- **The modal hold in every popover chunk.** Measured under Bytes. Not split behind
  `modal`: a split is a lazy chunk, and a modal popover's first open would then hold the
  page only once the chunk had loaded.
- **Round 1's items the record still declines.** A reopen after a moved trigger steps the
  plate on the reopen's first frames, as round 2 read: no worse than v11.1.1's step during
  the leave, and not tweened. The Popover's latch now has a witness that bites: the scroll
  cell reads 120 px on round 2's cure and 0 on this one (v11.1.1 reads 0, as it does not
  latch).
- **Nit.** The template move no longer re-emits the comment's document id in
  `SheetContent.vue`.

### What did not change

`held-leave.ts`, the Dialog's and the Sheet's leave-finished, the sheet's root and
`--sheet-fade`, the detent engine's edge and the reveal rule are round 2's, line for line.
Their readings in round 2 stand; this round reads the detented Sheet again on the merged
tree, and the surfaces the patch changed.

## Readings

The harness is `harness/r3/`: round 2's page and probe (`probe.mjs`) for round 2's cells,
and the critic's page and probe (`app/C2Page.vue`, `probe-c2.mjs`) for the critic's, built
into each tree. To the critic's `scroll` it adds the modal Popover and a scroll box
(`box=1`), and it adds two suites: `tapout` (at 390 with touch, open by a tap and close by a
tap on the page beside the surface; where focus goes at the close and after) and, for WebKit,
`tabopt` (below). Round 2's probe adds `lf-dsheet-drag`, the detented Sheet closed by a
fling down from the grip. Every cell runs light and dark, normal and reduced motion. One
browser per run and a context per cell, each closed in `finally`; the preview server is a
child of the guarded run and stops on exit; one heavy run per seat (`seat.sh`). Verdicts:
`sum2.py` (round 2's suites) and `sum3.py` (the critic's), `lfclass.py` for the frames
between the last paint and the event.

The v11.1.1 and round 2 columns are the critic's logs (`critic2/logs/`) and round 2's
(`harness/r2/logs/`), read on the same pages; v11.1.1's `tapout`, modal-Popover `scroll`
and scroll-box cells were read this round on `trees/base`.

### Chromium

| witness | v11.1.1 | round 2 | round 3 |
|---|---|---|---|
| `tab`, Tab 60 ms after Escape: modal Popover, Select, modal menu | 0/12 (Tab stays in the plate or is refused; focus ends on the trigger at the unmount) | 0/12 (Tab lands on the next control; focus goes back to the trigger 193 to 263 ms after the Escape) | 12/12 (focus ends on the next control) |
| `tab`: non-modal Popover and menu | 0/8 (the popover's Tab stays in the plate and ends on the trigger; the menu's ends on `body`) | 8/8 | 8/8 |
| `steal2`, a click into the field 100 ms after Escape: modal Popover | 4/4 | 0/4 (the field loses focus to the trigger 98 to 138 ms after the click) | 4/4 |
| `steal2`: Select, modal menu | 0/8 (focus taken back to the trigger) | 0/8 | 8/8 |
| `steal2`: non-modal Popover and menu | 8/8 | 8/8 | 8/8 |
| `sheetsteal`: a tap into the field during the Select sheet's leave, 390 | 0/4 | 0/4 | 4/4 |
| `tapout`: Select, menu, Popover, modal Popover, 390 | 16/16 | not read | 16/16 (no move at the close; where focus ends is v11.1.1's on every cell) |
| `mdlg`: a menu item that opens a Dialog | 4/4 | 4/4 | 4/4 |
| `scroll`, the page scrolls 120 px in the leave: Select, menu, Popover | 12/12 (0 px; the popover's own exit 8 px) | 0/12 (120 px) | 12/12 (the same) |
| `scroll`: modal Popover | 4/4 (8 px, its own exit) | not read | 4/4 (the same) |
| `scroll`, a scroll box scrolls 120 px: Select, menu | 8/8 (0 px) | not read | 8/8 (0 px) |
| `move`, the menu's trigger re-laid 30 px | round 1: 0/12 (30 px) | 12/12 (0 px) | 12/12 (0 px) |
| `move`: the Select's anchored list at 1440 | 0/4 (30 px) | 4/4 (0 px) | 4/4 (0 px) |
| `kbd`: Select, menus, modal Popover, a key at 60, 130, 180 ms | 0/48 | 48/48 | 48/48 |
| `kbdpick`: Select and menus, Enter and Space | 24/24 | 23/23 (one hung) | 24/24 |
| `focus-pop`: the page held while open, live from the close | 0/4 | 4/4 (`aria-hidden`) | 4/4 (`inert`) |
| `inner-pop`: the Select inside the modal Popover | 4/4 | 4/4 | 4/4 |
| `tap`: the Select's sheet form, the menus, the modal Popover, after Escape or a tap above, at 60, 130, 180 ms | round 1: 48/96 | 96/96 | 96/96 |
| `over`: where the leaving menu stood, after Escape or a tap above, both menus | round 1: 0/16 (130 ms) | 16/16 (130 ms) | 48/48 (60, 130, 180 ms) |
| `press`: the page under the leaving modal Popover | round 1: 0/12 | 12/12 | 12/12 |
| `halo`: a fade of `--sheet-fade` | round 1: 0/4 | 4/4 | 4/4 (no step, no dip) |
| `halo`: a fade of the plate's `opacity` | round 1: 0/4 | 0/4 (dip 0.42 to 0.50) | 0/4 (dip 0.40 to 0.42; the frost stays at 1) |
| lf, every surface, reka 2.10.1 | round 1: 76/84 | 100/100 | 104/104 (81 one frame after, 11 two; motion off 12, at 0 to 2 ms) |
| lf, every surface, reka 2.11.0 | round 1: 36/84 (Dialog and Sheets) | 36/36 (Dialog and Sheets) | 104/104 (77 one frame after, 15 two; motion off 12) |
| lf, detented Sheet, merged tree | about 760 ms (red) | 16/16 | 20/20 (below) |
| `tap select-above`, merged tree, 60, 130, 180 ms (with the menus and the Popover) | | | 48/48 |
| `tapout`, merged tree | | | 16/16 |

On the cure also (the edge cells, read but not judged by `sum2.py`): a click beside the open
modal Popover lands on the clear layer and presses nothing, at 1440 and at 390; a non-modal
Popover lets it through, as on v11.1.1. The page held while the modal Popover is open
scrolls again in the leave (400 of 400 px). The Popover's plate stays at 0 px when its
trigger moves 30 px, modal or not, as on v11.1.1. The reopen after a moved trigger steps 30
px in the reopen's first frames (opacity 0.28 to 0.37), as in round 2. The frost's box is
the plate's for the bottom and right sheets; the detented Sheet's frost is 84 px taller
than its plate, as in round 2.

colour's surfaces, on the reka 2.11 build: the Dialog's leave-finished at 187 to 213 ms
after the close, the right-side drawer's at 259 ms (236 to 244 reduced), the lazy sheet's
251 to 264 ms (201 to 216 reduced); with motion off, 0 to 2 ms.

The detented Sheet on the merged tree: Escape and a tap above, 418 to 422 ms at normal
motion and 286 to 373 ms reduced; a fling from the grip, 243 to 342 ms and 330 to 361 ms.
Ten cells land one frame after the last painted frame, nine two frames and one three; every
frame between is the exit clock's 0 (round 2's reading).

### WebKit

Three guarded `--exclusive webkit` runs, each cell bounded at 30 s, none refused or stopped
by the guard. `r-webkit.sh` waited about 39 minutes for the lock, held by other seats, and
read for 15. The two later builds' cells (`r-final.sh`, below) waited 51 and 57 minutes and
read for 3 and 4. The last one was first queued with the seat held, so this seat's Chromium
cells and units waited behind it; that wait was stopped after 7 minutes and queued again
with the lock taken first and the seat after, so the seat was free while the lock was not.

WebKit's Tab skips buttons. From the trigger it lands on reka's focus guard at the end of
the page, which leaves with the surface, so the critic's `tab` cell reads the same on all
three trees in WebKit: the modal Popover, the Select and the modal menu end on the trigger
(the guard goes, focus falls to `body` before the unmount's event, and the surface's own
return runs, as on v11.1.1), the non-modal pair on `body`. `tabopt` is the same cell with
Option-Tab, which reaches buttons, as a Safari reader without full keyboard access tabs.

| witness | v11.1.1 | round 2 | round 3 |
|---|---|---|---|
| `tabopt`, Option-Tab 60 ms after Escape: every surface | 0/20 (as Chromium's `tab`: in the plate or refused, then the trigger; the menu's ends on `body`) | not read | 20/20 (focus ends on the next control) |
| `tab`, plain Tab | ends on the trigger or `body`, 20/20 | the same | the same |
| `steal2`: modal Popover | 4/4 | 0/4 (the field loses focus 65 to 133 ms after the click) | 4/4 |
| `steal2`: modal menu | 0/4 | 0/4 | 4/4 |
| `steal2`: non-modal Popover and menu | 8/8 | 8/8 | 8/8 |
| `sheetsteal`, 390 | 0/4 | 0/4 | 4/4 |
| `scroll`, the page: menu, Popover | 8/8 (0 px; the popover's exit 8 px) | 0/8 (120 px) | 8/8 (the same) |
| `scroll`: modal Popover; a scroll box: menu | not read | not read | 8/8 |
| `kbd`: Select, menus, modal Popover | 0/16 at 60 ms | 48/48 at 60, 130, 180 ms | 32/32 at 60 and 180 ms |
| `kbdpick` | 24/24 | 24/24 | 24/24 |
| `focus-pop` | 0/4 (held 12 to 16 frames into the leave) | 4/4 | first build 0/4 (Tab to `body`); guards live 0/4 (reka closed the popover); final 4/4 (10 of 10 Tabs in the plate, shown from the close) |
| `inner-pop` | 4/4 | 4/4 | 4/4 |
| `tap` at 130 ms: the Select's sheet form and the modal Popover after Escape, the Popover after a tap above | 0/8, 4 unread (a tap above v11.1.1's popover closes nothing in WebKit; the critic's read) | 24/24 (Escape, 60 to 180 ms) | 12/12 |
| `press` at 130 ms | round 1: 0/12 | 4/4 | 4/4 |
| `move`, the menu, Escape | round 1: 0/12 | 4/4 (0 px) | 4/4 (0 px) |
| `tap select-above` and the Escape twin, merged tree (B3) | | | 16/16 |
| `tapout`, merged tree | | | 16/16 (no move at the close; the Select and the modal Popover end on the trigger, the non-modal pair on `body`) |
| lf, detented Sheet, merged tree | | 16/16 | 12/12 (below) |

The Select at 1440 in WebKit (`steal2-select`, `scroll-select`, `scroll-box-select`) is
unread on this tree as on every tree before: the probe's click on its trigger times out, as
in rounds 1 and 2 and the critic's read. Its sheet form at 390 reads (`sheetsteal`, `tap`).

The detented Sheet on the merged tree: Escape 415 to 420 ms at normal motion and 237 to 241
ms reduced; a fling from the grip 40 to 52 ms after the press at normal motion (WebKit hands
the probe's whole fling to the page in one frame, so the plate leaves in two) and 273 to 281
ms reduced. Six land one frame after the last painted frame and six two frames after, with
one frame at 0.005 or less between.

The final build (`r-final.sh final2`, logs `final2-*`), the cells the hold touches:

| witness | Chromium | WebKit |
|---|---|---|
| `focus-pop` | 4/4 | 4/4 |
| `inner-pop` | 4/4 | 4/4 |
| `tab` (Chromium) or `tabopt` (WebKit): Popover and modal Popover | 8/8 | 8/8 |
| `tab`, plain Tab, modal Popover (WebKit) | | ends on the trigger, 4/4, as v11.1.1 |
| `steal2`: Popover and modal Popover | 8/8 | 8/8 |
| `tapout`: Popover and modal Popover | 8/8 | |
| `scroll`: Popover and modal Popover | 8/8 | |
| `press` | 12/12 | 4/4 at 130 ms |
| `tap`: the Popover after Escape or a tap above | 24/24 | 8/8 at 130 ms |

The tables above give the first build's readings for these cells where the two agree; they
differ only in WebKit's `focus-pop`.

## Beside the other lanes

`tools/compose.sh` applies the patch to a clean `v11.1.1` tree (`trees/compose`, a worktree
of `trees/base`) alone, then beside each lane's patch in both orders, with `git apply` (no
fuzz); `git apply --reject` names the hunks that part. Read on Nov 29 at 11:57
(`harness/r3/logs/compose.txt`) and again with the final patch at 14:02
(`compose-final.txt`, the same verdicts), against each patch as it stood then, unchanged
between the two reads: phone-scroll's `cure.patch` (10:20, sha256 `468189f6…`) and
`scrim.patch` (Nov 23), colour-mix (Nov 24), overflow v12 (Nov 28 18:29), dock-frames'
`cure-11.1.2.patch` (10:49), carousel's `cure.patch` (11:21), atlas-rows' `cure.patch`
(Nov 28 16:32) and repin-ink's (03:51).

| beside | applies | shared hunks |
|---|---|---|
| alone | yes | |
| colour-mix | both orders | none |
| phone-scroll cure | no, either order | `dialog/DialogContent.vue` (the overlay import list); `popover/Popover.vue` (the `modal` prop's doc); `popover/PopoverContent.vue` (the import list; the hold, whose last context lines are the template's first, where phone-scroll lays its layer); `sheet/SheetContent.vue` (the import list; the fade's comment and the slide's `opacity` line); `sheet/detents/use.ts` (`onFrame`) |
| phone-scroll scrim | both orders | none |
| overflow v12 | both orders | none (both touch `sheet/styles.css`, in other rules) |
| dock-frames | both orders | none; see the note below |
| carousel | both orders | none |
| atlas-rows | no, either order | `sheet/SheetContent.vue` (`haloStyle`) |
| repin-ink | both orders | none |

The same five files part from phone-scroll as in round 2, at the same places. SelectContent
applies beside phone-scroll and atlas-rows in both orders: this patch's hunks there are its
import line, the two bindings at the end of `rootAttrs` (the sheet branch's `reference:
viewportFoot` moves into the latch), the hook after `onPointerDownOutside`, and the
close-auto-focus line in the template, 12 lines in and 2 out.

**The release variant.** `cure-release-11.1.2.patch` applies with `git apply --check` to a
fresh archive of `release/11.1.2` at 952126cf2 (colour-mix, atlas-rows, overflow and
repin-ink in), and `trees/rel` (that archive with the variant, made again for the final
patch) typechecks
(`tsconfig.src.json`) and passes the overlay, dialog, sheet, popover, select, menu,
tooltip, toast, route-motion and motion suites (49 files, 303 tests). Its resolutions are
round 2's: `haloStyle` keeps atlas-rows' `zIndex` and takes `fadeOf` for the opacity; atlas-
rows' Select block (the `closing` computed, the next-frame focus move and its `inert:`
binding) gives way to the leaving popper, which does the same on every leaving list, and
`watch` leaves that import. Round 3's changes then applied to it cleanly
(`harness/r3/tmp/interdiff-r2-r3.patch`, round 2's variant to round 3's).

**Beside phone-scroll's current cure, merged** (`trees/merged3`,
`harness/r3/merged3-over-phone-scroll.patch`): a fresh archive of `release/11.1.2` at
952126cf2, phone-scroll's `cure.patch` applied with `patch -p1` and no fuzz, then the release
variant applied three-way. DialogContent, DropdownMenuContent, SelectContent, SheetContent
and `styles.css` merged by text; Popover.vue, PopoverContent.vue and `detents/use.ts`
conflicted. The merged tree typechecks and passes the same suites with phone-scroll's own
(53 files, 327 tests). The notes, kept from round 2 and updated for phone-scroll's 10:20
round:

- **`DialogContent.vue`.** The import lists take the union: `useLeaveFinished` goes,
  phone-scroll's `useOverlayOutside` stays, and `useHeldLeaveFinished` comes from
  `../_shared/overlay/held-leave`.
- **`PopoverContent.vue`.** The import lists take the union. Both lay the same clear layer
  (`data-slot="overlay-outside"`, `--z-popover`, `data-dismissable-layer`, a click answer);
  merged there is one, `v-if="outsideLayer || exitPress.blockOutside.value"`, bound to
  phone-scroll's `outsideAttrs('var(--z-popover)', dock.portalAttrs.value)`, and this
  patch's inline attributes go. phone-scroll's `useOverlayOutside(open, () => isModal.value)`
  still takes no root lock for a modal popover, which holds its own. The inert walk skips
  every `[data-slot="overlay-outside"]`, phone-scroll's layer on touch included. Three of
  phone-scroll's comments then need a word: PopoverContent's "a modal one holds it through
  reka's own lock" becomes "a modal one holds it itself (below)"; `outside.ts`'s "reka's
  modal menu and popover hold the page themselves" becomes "a modal menu holds the page
  through reka's lock and a modal popover holds it itself"; and its sentence on a modal menu
  or popover turning `body`'s pointer events off names the menu, with a line that a modal
  popover lays the layer with a mouse too while it is open. The hold's own comment names
  `outsideAttrs`.
- **`Popover.vue`.** The doc is phone-scroll's touch sentences with this patch's sentence on
  the hold and the lift.
- **`detents/use.ts`.** phone-scroll's slide replaces the close this patch edits. Merged,
  phone-scroll's side stands, and this patch's `EXIT_EDGE` and its `onFrame` lines go; the
  detented Sheet's leave-finished rides the slide's `land(0)` through `present`.
- **`SheetContent.vue`.** Merged by text: the import lists take the union, the slide's line
  keeps phone-scroll's `edgeGap` and takes `fadeOf` for its opacity. One line outside the
  text changes: phone-scroll's `parts` finds the scrim as the plate's previous sibling,
  which inside the sheet's root is the root's, so it reads
  `sibling(plate.parentElement?.previousElementSibling ?? null, "modal-scrim")`, and its
  comment says so. The halo stays the plate's next sibling.
- **`DropdownMenuContent.vue`, `SelectContent.vue`.** Merged by text: phone-scroll's layer
  in the template, this patch's `inert`, latch and close-auto-focus line beside it.
- **atlas-rows, by meaning** (in the release variant): as above.
- **dock-frames, a note.** dock-frames gives the popover `reference: props.reference ??
  ownTrigger.value`, because a trigger wrapped in a Tooltip registers as the Tooltip's
  anchor. This patch's latch names the trigger as the anchor from the first render. With
  both, the latch's anchor can be `() => props.reference ?? ownTrigger.value`, and the
  duplicate getter goes.

## The sites

### value.js's four sites, by their records' cells

No site was built on the cure, as in round 2: colour's own leave tools are not on value.js's
master, and reading colour's Report dialog and drawer on its own build needs a copy of
value.js resolving glass to the cure's package and a probe written for colour's page. The
code those cells read for colour (the Dialog's and the Sheet's leave-finished) is round 2's,
unchanged. Each record's cell is rebuilt on the harness page with the site's shape, as in
round 2, and this round adds the cells the site's own surfaces now meet:

- **colour** (reka-ui 2.11.0 on origin/master): the Report dialog and the Version history
  drawer (`lf-lazydialog-*`, `lf-rsheet-esc`, `lf-lazysheet-*`, on the reka 2.11 build), the
  colour-space Select's sheet at 390 (`tap select-*`, `kbd-select-*`, and in WebKit on the
  merged tree `tap select-above-*`), and a tap into a field during the Select's leave
  (`sheetsteal`). Its three overlays that listen to `close-auto-focus` are Dialogs
  (FlagReportDialog, VersionHistoryDrawer, ImageEyedropper), which this round does not touch.
- **keyframes**: the phone sheet faded by the site (`halo-*`, round 2's); the detented
  sheet's leave-finished, which `surfacesLeft.ts` waits on, from the merged tree only, closed
  by Escape, a tap (Chromium) and a fling. `MbabbMenu.vue` prevents its menu's
  `close-auto-focus` while the share popover or a dialog it opened takes over, and
  `SharePopover.vue` always prevents and places focus itself; both keep their say.
- **fourier**: the dock menu whose trigger moves (`move-*`) and the page scrolled under it
  (`scroll-menu`, `scroll-box-menu`), the leaving menu tapped where it stood (`over-*`), the
  keyboard twins (`kbd-*`), and the modal Filters popover with the search field beside it
  (`tap pop-*`, `press`, `focus-pop`, `inner-pop` for the tier Select inside it, `steal2`
  and `tab`, `tabopt` in WebKit, for the field). `AnimationControls.vue`'s two menus prevent their own
  `close-auto-focus` for the sign-in and strength hand-offs, and keep it.
- **daraksha**: the bytes below; its records name no leave cell.

### atlas, by reading (live line `.u-build/lv-atlas`, u/lv-atlas da0528f)

atlas's live line is on glass 10.1.0, so it sees this when it takes 11.1.x. Round 2's reading
stands (its detented sheets, its plate rules, its dock Selects and menus, its non-modal
popovers, `ChartFrame.css`'s wrapper rule). Round 3 adds:

- Focus a reader moves during a leave of a dock Select or menu stays; when the leave ends
  with focus in the plate or on `body`, the Select and menu return it as v11.1.1 does.
- Its dock's Selects and menus sit in the dock, a fixed box, so a page scroll during their
  leave moves them with the dock, that is not at all; one opened from the page moves with the
  page.
- Its `close-auto-focus` listeners: `LegendTierSeat.vue`'s popover prevents always (and
  places against a `PopoverAnchor`, so it takes no latch), FilterPanel's sheet prevents
  (`@close-auto-focus.prevent`), and DataDialog and EntityDetail are a Dialog or a Sheet.
  Each keeps its say.

## Bytes

The library build (`vite build`) of v11.1.1 and of each round's cure, each built file gzip -9
(`tools/bytes.py`, by module name with the hash dropped; `harness/r3/logs/budget/`). Round
3's column is the final build (`lib-bytes-final.txt`); the build before the guard answer is
`lib-bytes.txt`.

| module | v11.1.1 | round 2 | round 3 |
|---|---|---|---|
| `popover.js` | 2,038 | 3,072 | 2,999 |
| `leaving-popper.js` | | 608 | 842 |
| `held-leave.js` + `motion.js` | 3,973 | 1,454 + 2,632 | the same |
| `focus-return.js` | | 179 | 179 |
| `menu.js` | 3,489 | 3,610 | 3,623 |
| `select.js` | 3,507 | 3,603 | 3,612 |
| `sheet.js` | 5,237 | 5,327 | 5,327 |
| `DialogContent.js` | 2,271 | 2,284 | 2,284 |
| all JS | 343,506 | 345,763 (+2,257) | 345,944 (+2,438) |
| `styles/glass/reveal.css` | 995 | 1,054 | 1,054 |
| `components/sheet/styles.css` | 1,794 | 1,818 | 1,818 |

The `inert` walk in place of round 2's walk and focus hold takes 203 B out of the popover
chunk, and the guard answer puts 130 B back; the latch's scroll offsets, the last-input
note and the unmount rule add 234 B to the leaving popper, which the Select, the menus and
the popover share. Round 3 is 181 B over round 2 in all. The stylesheet keyframes embeds
(the 114 files inlined, `styles-bytes.mjs`) grows by 358 bytes, 66 gzipped, as in round 2.

**daraksha** (origin/master c2d0bb8, unchanged since round 2), built with `vite-ssg build` on
a copy of the cure's package, through its own `scripts/check-budget.mjs`
(`harness/r2/daraksha/`). It was built on the build before the guard answer, and its tree was
deleted before that answer was written, so its popover chunk reads about 130 B under what
the final build ships:

| set | cap | v11.1.1 | round 2 | round 3 |
|---|---|---|---|---|
| Scripture (eager) | 129,024 | 129,770 (746 over) | 129,759 | 129,760 (736 over) |
| Total JS | 491,520 | 493,579 (2,059 over) | 494,847 | 494,850 (3,330 over) |
| `check-budget.mjs` | | 2 FAIL | 2 FAIL | 2 FAIL |

- The eager entry does not grow: the static closure of `dock`, `tooltip` and `motion-core`
  is the same 39 modules and 52,663 B gzip, and the rendered bytes of daraksha's entry chunk
  are identical (670,857; `entry-diff.txt`). The Scripture figure moves by chunk-hash noise.
- The lazy growth is +1,271 B against v11.1.1 (round 2 +1,268): the popover chunk +1,025
  (round 2 +971; the leaving popper sits in it), the shared chunk of the scroll lock, the
  exit press and the focus return +239, the menu in the film chunk +83, the sheet +82, the
  dialog −88. With the guard answer, about +1,400 B, and the total about 3,460 B over.

## Not run

- **The sites themselves.** No value.js site was built on the cure, as in round 2. colour's
  own leave tools are not on value.js's master, and reading colour's Report dialog and
  drawer on its own build needs a copy of value.js resolving glass to the cure's package and
  a probe written for colour's page. Each site is read through the harness cells named under
  The sites; atlas by reading. The release candidate is the read.
- **A screen reader.** The held page is read as attributes (`inert` on the page's nodes,
  none on the plate's line, a clear layer, a live region, reka's guards or a list opened
  from the plate); no screen reader was run.
- **Safari and iOS.** Playwright's WebKit only; no shipping Safari, no device.
- **WebKit, in part.** The Select at 1440 (its trigger's click times out in the probe on
  every tree); `kbd` at 130 ms, `over`, `halo`, `lf` and the reka 2.11 build this round
  (round 2's WebKit reads stand for them: `held-leave.ts`, the Dialog, the Sheet and the
  stylesheet rules are unchanged, and the leaving popper's changes touch focus and the box,
  not when a surface lets go); on v11.1.1, `tapout`, the modal Popover's and the scroll box's
  `scroll`; round 2's `tabopt`.
- **The cells the final build did not read again.** The guard answer changes the modal
  Popover's hold and nothing else: which nodes go inert, and a focus that lands on a guard
  while the page is held. Read on the final build: in Chromium `focus-pop`, `inner-pop`,
  `tab`, `steal2`, `tapout` and `scroll` on both popovers, `press`, and `tap` on the
  popover; in WebKit `focus-pop`, `inner-pop`, `tabopt` and `steal2` on both popovers, `tab`
  on the modal one, `tap` on the popover and `press`. Every other cell above ran on the
  first build of this round, the merged tree's on the first build's merge, and the reka
  2.11 build was not rebuilt. The merged tree carries the final patch for its unit suites
  and its patch file.
- **The merged tree in a browser beyond** `tap above`, the detented Sheet and `tapout`. Its
  unit suites pass.
- **The whole release train.** No tree carries every lane; the merged tree is the release
  head (colour-mix, atlas-rows, overflow and repin-ink in) with phone-scroll's cure, so it
  carries both lanes that share hunks with this patch. dock-frames and carousel are not in
  it.
- **The whole unit suite.** The overlay, dialog, sheet, popover, select, menu, tooltip,
  toast, route-motion and motion suites pass on the cure and the release variant (49 files,
  303 tests) and on the merged tree (53 files, 327 tests), on the final patch;
  `vue-tsc -p tsconfig.src.json` passes on all three.
- **No witness** in a browser for a modal Popover inside a Sheet or a Dialog, or for the
  ContextMenu. The reopen step after a moved trigger was read, not cured.

## Trees and the harness

`harness/r3/` holds this round's page additions (`app/C2Page.vue`, the scroll box and the
`c2=1` entry), both probes, the build, run, unit and budget scripts (`build-all.sh`,
`r-chrome.sh`, `r-webkit.sh`, `r-final.sh`, `units3.sh`, `budget.sh`, `seat.sh`), the
verdict readers and every log (`logs/`). `harness/r3/merged3-over-phone-scroll.patch` is the
merged tree's difference from `release/11.1.2` with phone-scroll's cure, and
`harness/r3/tmp/interdiff-r2-r3.patch` is round 2's release variant to round 3's first.
Round 2's record is kept at `harness/r3/ROOT-round2.md` and below. `r-webkit.sh` and
`run.sh` were edited while the first WebKit run was reading, to add `tabopt`; their header
comments were trimmed to the same byte count so bash read on from the right place, and the
run's log shows every suite.

The trees were plain directories under `trees/`, each its own git root, `node_modules`
linked: `base` (v11.1.1, 38M), `cure` (38M), `rel` (27M, made twice), `merged3` (30M),
`daraksha` (49M, its `node_modules` entries linked and a copy of glass seated), the worktree
`compose` (16M, made four times) and a check worktree of `rel` (made three times). Each was
deleted once its readings were taken, and each deletion is a line in
`~/.dev-logs/disk-reclaim/DELETED.tsv`. To read again: archive `v11.1.1` without `docs/`
into `trees/base` and `trees/cure`, apply `cure.patch` to the second, and build each with
`harness/r3/build-all.sh`; `trees/merged3` is a `release/11.1.2` archive at 952126cf2 with
phone-scroll's `cure.patch` applied, then `merged3-over-phone-scroll.patch`.

## Round 2 (as it stood)

Round 2's record, unchanged but for its headings, one level down. Its paths name round 2's
trees and harness (`harness/r2/`); the trees it left are gone.

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch`: 15 files, 897 lines in and 146 out (786 and 35 with
`git diff -w`; most of SheetContent's 256 changed lines are its template moving one level
in). Round 1's patch is kept as `cure-round1.patch`, which the critique read. The variant
against `release/11.1.2` (952126cf2) is `cure-release-11.1.2.patch`. Nothing on any branch
was touched.

### What round 2 changes

#### B1. A sheet with motion off sends leave-finished again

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

#### B2. A key pressed during the leave reaches the trigger, not a row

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

#### B3. The modal Popover hides the page from assistive tech while it is open

**The cure.** `PopoverContent.vue` puts the page under `aria-hidden` while its hold is on,
and lifts it at the close, with the pointer and scroll holds (`useExitPress`). The walk is
the one reka's modal arm used through the `aria-hidden` package, which glass does not take:
every node beside the plate's line to `body` is hidden, except a node hidden already, a live
region and a script. A surface opened from the plate (the tier Select's list) mounts later
and is not touched. The hide is undone at the close, at a reopen's rewalk, and at unmount.

#### B4. daraksha's eager entry does not grow

`_shared/overlay/leave-finished.ts` and the overlay barrel are v11.1.1's, byte for byte.
The held path lives in `held-leave.ts`, imported only by DialogContent and SheetContent,
which are lazy chunks for daraksha. The lazy growth is under Bytes, named against
release-train row 32.

#### B5. The detented Sheet's figures come from the merged tree

The detented Sheet's leave-finished in SITES.md and below is read on v11.1.1 with
phone-scroll's `cure.patch` (04:29), atlas-rows' cure and this patch merged by the notes
under Beside the other lanes, where phone-scroll's slide stands and this patch's
`EXIT_EDGE` hunk goes. That tree was read in both engines.

#### The should-fix items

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

### Readings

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

#### Chromium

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

#### WebKit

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

#### The detented Sheet in the form 11.1.2 ships (B5)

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

#### Cells read again, and runs stopped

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

### Beside the other lanes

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

### The sites

#### value.js's four sites, by their records' cells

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

#### atlas, by reading (live line `.u-build/lv-atlas`, u/lv-atlas da0528f)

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

### Bytes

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

### Not run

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

### Trees and the harness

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
