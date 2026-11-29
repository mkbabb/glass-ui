# Repin-leave, round 3: the build

Model: claude-opus-5-5 (Opus). Base: `v11.1.1`, a git archive without `docs/`, in plain
directories under `trees/`, each its own git root, with `node_modules` linked to the main
checkout. The cure is `cure.patch` (sha256 `10e4eaf9…`): 15 files, 873 lines in and 147 out
(764 and 38 with `git diff -w`), against round 2's 897 and 146 (786 and 35). Round 2's patch
is kept as `cure-round2.patch` and its release variant as
`cure-release-11.1.2-round2.patch`, which the critique read; round 1's is `cure-round1.patch`.
The variant against `release/11.1.2` (952126cf2, repin-ink in) is `cure-release-11.1.2.patch`
(sha256 `a63c69ce…`). Nothing on any branch was touched. Round 2's record is kept below,
under "Round 2 (as it stood)".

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

TBD-B3

### The should-fix items

- **The hidden page keeps a live region whole.** The walk skips a live region as it skips
  the plate, so its element children read while a modal Popover is open.
- **The modal Popover's page goes inert, and the focus hold goes.** Round 2 put the page
  under `aria-hidden` and kept focus in the plate with a document `focusin` listener that
  sent a stray focus back. One attribute does both: the walk sets `inert`, as a modal
  `<dialog>` makes the page, so the page takes no focus and assistive tech skips it, and Tab
  loops in the plate through reka's loop as before. The walk skips the plate's line to
  `body`, clear layers, live regions and a node inert already. The listener, its record of
  the last focused row and the focus-outside handler go; reka already counts a surface opened
  from the plate as a later layer and a toast region as a branch, so a focus there dismisses
  nothing. The page goes live in the close itself (a sync watch), before the leaving popper
  hands focus back. The clear layer's attributes are written in the template.
- **A modal Popover opened from a Sheet or a Dialog is modal over it again** (round 1's
  should-fix): the sheet goes inert with the page, a press on its controls falls through to
  the clear layer, which reka counts as inside the sheet and outside the popover, so the
  popover closes and the sheet takes nothing. Not read in a browser.
- **The detented Sheet's figures are read with phone-scroll's current round.** The merged
  tree is now `release/11.1.2` (952126cf2) with phone-scroll's `cure.patch` (10:20, sha256
  `468189f6…`) and this patch merged by the notes under Beside the other lanes
  (`harness/r3/merged3-over-phone-scroll.patch`). Its detented Sheet is read closed by
  Escape and by a fling down from the grip (new, `lf-dsheet-drag`).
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

TBD-READINGS

## Beside the other lanes

TBD-LANES

## The sites

TBD-SITES

## Bytes

TBD-BYTES

## Not run

TBD-NOTRUN

## Trees and the harness

TBD-TREES
