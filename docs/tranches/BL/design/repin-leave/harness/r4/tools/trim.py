"""trim.py <tree>...: round 4's comment trims, the same in each tree (the merged tree's
hold comment names phone-scroll's `outsideAttrs`). Comments only: the built bundles
do not change."""
import sys

LP_DOC_OLD = """/**
 * A leaving popper holds where it is and takes nothing, as a leaving Sheet and Dialog
 * take nothing. reka keeps a closed list, menu or popover mounted through its exit and
 * places it against its anchor all the while, so a trigger re-laid while the plate fades
 * (a pick that navigates re-lays a dock) carried the leaving plate with it, and its rows
 * still took presses and keys.
 *
 * - `reference`: the live anchor while open (it is set from the mount: reka hands a prop
 *   down its layers only if it was set then); from the close until a reopen, the anchor's
 *   box at the close, moved only as far as the anchor travels on a scroll (`latch`).
 * - `inert` while closed: no key, no Tab, no press, nothing for assistive tech.
 * - Glass returns focus, not reka. The close hands focus in the content to the trigger
 *   once it has rendered (reka's focus trap holds it until then), so a key pressed during
 *   the leave reopens the surface, and a reopen hands it back. At the unmount,
 *   `closeAutoFocus` prevents reka's return and sends focus still in the content or on
 *   `body` to the trigger, so focus the reader moved during the leave stays. A press or a
 *   focus outside that closes a surface which leaves the page live (`outside`) leaves
 *   focus where it lands, as reka does.
 */"""
LP_DOC_NEW = """/**
 * A leaving popper holds where it is and takes nothing, as a leaving Sheet and Dialog do.
 * reka keeps a closed list, menu or popover mounted through its exit, placed against its
 * live anchor, so a trigger re-laid during the fade carried the plate, and its rows still
 * took presses and keys.
 *
 * - `reference`: the live anchor while open (set from the mount: reka hands a prop down
 *   its layers only if it was set then); from the close, the anchor's box at the close,
 *   moved only as far as the anchor travels on a scroll (`latch`).
 * - `inert` while closed.
 * - Glass returns focus, not reka. The close hands focus in the content to the trigger
 *   once it has rendered, so a key pressed during the leave reopens the surface, and a
 *   reopen hands it back. At the unmount `closeAutoFocus` prevents reka's return and sends
 *   focus left in the content or on `body` to the trigger. A press or a focus outside a
 *   surface that leaves the page live (`outside`) leaves focus where it lands, as reka's
 *   own return does.
 */"""
LATCH_OLD = """/**
 * The anchor's box at the close, moved since only as far as the anchor travels on a
 * scroll (`follow`): a scroll that carries the trigger carries the box, a sticky bar or a
 * fixed dock that holds the trigger holds the box, and a re-lay moves nothing. The box
 * names the anchor as its context, so floating-ui still re-places on those scrolls.
 */"""
LATCH_NEW = """/**
 * The anchor's box at the close, moved only as far as the anchor travels on a scroll: a
 * sticky bar or a fixed dock holds it, a scroll that carries the trigger carries it, and a
 * re-lay moves nothing. Its context is the anchor, so floating-ui re-places on those scrolls.
 */"""

HOLD_TAIL_OLD = """   - the root lock holds the page's scroll;
   - the rest of the page is inert, as a modal `<dialog>` makes it: it takes no focus and
     assistive tech skips it, while Tab stays in the plate (reka's loop at its ends, and
     reka's guards in WebKit, below);
   - the close hands focus back to the trigger.
   The hold lifts at the close through `useExitPress`, as the Select's, the Sheet's and
   the Dialog's outside block does, so the trigger reopens the popover while it leaves
   and the page takes presses through its leave. */"""
HOLD_TAIL_NEW = """   - the root lock holds the page's scroll, and the rest of the page is inert, as a modal
     `<dialog>` makes it (below).
   The hold lifts at the close through `useExitPress`, as the Select's, the Sheet's and
   the Dialog's outside block does, so the trigger reopens the popover while it leaves
   and the page takes presses through its leave. */"""
HOLD_HEAD_OLD = """   `body`'s pointer events off until its content unmounts, its leave included, and takes
   no setting that lifts it sooner, so a leaving modal popover did not reopen from its
   trigger and the page took no press until it had gone."""
HOLD_HEAD_NEW = """   `body`'s pointer events off until its content unmounts, so a leaving modal popover did
   not reopen from its trigger and the page took no press until it had gone."""
LAYER_OLD = """   - a clear layer under the plate takes a press beside it, which closes the popover and
     presses nothing; WebKit sends a tap's click only to an element that answers one,
     and reka's touch dismissal waits for that click, so the layer answers it. It carries
     reka's layer mark: a press on a layer authored before a surface is outside it, and
     inside any surface it was opened from;"""
LAYER_NEW = """   - a clear layer under the plate takes a press beside it, which closes the popover and
     presses nothing. It answers a click (WebKit sends a tap's click only to an element
     that answers one, and reka's touch dismissal waits for it) and carries reka's layer
     mark, so it is outside the popover and inside any surface it was opened from;"""
INERT_OLD = """/* Every node beside the plate's line to `body` goes inert, but for a node inert already,
   a clear layer, a live region (its news still reads) and reka's focus guards. A surface
   opened from the plate (a list, a menu) comes later and is not touched. WebKit's Tab
   skips buttons, so a Tab in the plate goes to a guard, the one stop left outside it, and
   from there back where it came from: focus stays in the plate, and reka, which closes the
   popover on a focus outside it, sees none. */"""
INERT_NEW = """/* Every node beside the plate's line to `body` goes inert, but a node inert already, a
   clear layer, a live region (its news still reads) and reka's focus guards; a surface
   opened from the plate comes later and is not touched. WebKit's Tab skips buttons, so a
   Tab in the plate reaches a guard, and goes back where it came from before reka, which
   closes the popover on a focus outside it, sees it. */"""
REVEAL_OLD = """    /* A LEAVING SURFACE TAKES NO PRESS. Once closed, a list, a menu, a click popover, a
       hint and a toast let every press through while they leave, as a leaving Sheet and
       Dialog do: a press at the trigger's place reaches the trigger and reopens the
       surface, and a row sliding past under the finger is never picked. reka's popper
       wrapper keeps the plate's laid-out box while the plate slides out of it, so it lets
       the press through too. The rule is `!important` because reka writes
       `pointer-events: auto` inline on a layer that stands above another layer still
       holding the page (a list leaving inside a modal Dialog). A hover card keeps its
       pointer: one that comes back over it while it leaves turns it back. */"""
REVEAL_NEW = """    /* A LEAVING SURFACE TAKES NO PRESS. A closed list, menu, click popover, hint or toast
       lets every press through while it leaves, as a leaving Sheet and Dialog do, and so
       does reka's popper wrapper, which keeps the plate's box: a press at the trigger's
       place reopens the surface, and no row is picked. `!important` beats the inline
       `pointer-events: auto` reka writes on a layer above one that holds the page (a list
       leaving inside a modal Dialog). A hover card keeps its pointer, to turn back. */"""
PROP_OLD = """/* THE SITE'S FADE OF THE SHEET. A site that fades a sheet on its own clock animates this
 * on the sheet's root (`[data-slot="sheet"]`, the plate's parent), and the plate and its
 * frost sampler both paint at it (the rule beside the sampler, below). It is registered so
 * a Web Animation interpolates it; the initial is `1`, a sheet no site fades. */"""
PROP_NEW = """/* THE SITE'S FADE OF THE SHEET. A site that fades a sheet on its own clock animates this
 * on the sheet's root (`[data-slot="sheet"]`, the plate's parent); the plate and its frost
 * sampler both paint at it (below). Registered, so a Web Animation interpolates it. */"""
RULE_OLD = """    /* ONE OPACITY FOR THE PLATE AND ITS SAMPLER. The sampler cannot sit in the plate, so it
     * cannot take the plate's opacity; both read the site's fade from the sheet's root
     * instead. Under reduced motion each writes glass's own fade times this one inline
     * (`SheetContent.vue`). */"""
RULE_NEW = """    /* ONE OPACITY FOR THE PLATE AND ITS SAMPLER, which cannot sit in the plate: both read
     * the site's fade from the sheet's root, times glass's own reduced fade inline. */"""
HELD_OLD = """/**
 * The end of a leave a spring carries (a Dialog, a Sheet), announced as
 * `useLeaveFinished` announces every other surface's: once per close, as the Vue emit and
 * as a `leave-finished` event from the content element, bubbling and composed, with the
 * surface's kind in `detail`.
 *
 * The spring keeps the content mounted past reka's logical close, so reka's `Presence`
 * does not know when this leave ends: from reka-ui 2.11 it reports the end at the close,
 * with the plate still at full light. The leave ends when the content stops being
 * present: the spring lets it go in the frame its exit reaches its end, and with motion
 * off the close itself lets it go. That is before the render that removes it, so the
 * event still bubbles from it. A close reversed by a reopen keeps the content present
 * and announces nothing; an exit cut short by an unmount announces at the unmount.
 */"""
HELD_NEW = """/**
 * The end of a leave a spring carries (a Dialog, a Sheet), announced as
 * `useLeaveFinished` announces every other surface's: once per close, as the Vue emit and
 * as a bubbling, composed `leave-finished` event from the content, kind in `detail`.
 *
 * reka's `Presence` does not know when a spring's leave ends (from reka-ui 2.11 it reports
 * the close, at full light). It ends when the content stops being present: in the frame
 * the exit reaches its end, or at the close with motion off, before the render that
 * removes it. A reopen announces nothing; an unmount mid-exit announces at the unmount.
 */"""
ROOT_OLD = """        <!-- THE SHEET'S ROOT holds the plate and its frost sampler and lays out no box,
             so it is no backdrop root and no stacking context. A site that fades the
             sheet on its own clock animates `--sheet-fade` here, on the plate's parent,
             and the frost goes with the plate. -->"""
ROOT_NEW = """        <!-- THE SHEET'S ROOT holds the plate and its frost sampler and lays out no box (no
             backdrop root, no stacking context). A site's fade of `--sheet-fade` here
             takes the frost with the plate. -->"""
EDGE_OLD = """        // A closing sheet lets go once it is past its edge, not when its spring settles:
        // the travel spring rings below 0, out of sight, for about as long again as the
        // sheet took to leave."""
EDGE_NEW = """        // A closing sheet lets go past its edge, not when its spring settles: the spring
        // rings below 0, out of sight, about as long again as the sheet took to leave."""

FILES = {
    "src/components/_shared/overlay/leaving-popper.ts": [(LP_DOC_OLD, LP_DOC_NEW), (LATCH_OLD, LATCH_NEW)],
    "src/components/popover/PopoverContent.vue": [(HOLD_HEAD_OLD, HOLD_HEAD_NEW), (HOLD_TAIL_OLD, HOLD_TAIL_NEW), (INERT_OLD, INERT_NEW)],
    "src/styles/glass/reveal.css": [(REVEAL_OLD, REVEAL_NEW)],
    "src/components/sheet/styles.css": [(PROP_OLD, PROP_NEW), (RULE_OLD, RULE_NEW)],
    "src/components/_shared/overlay/held-leave.ts": [(HELD_OLD, HELD_NEW)],
    "src/components/sheet/SheetContent.vue": [(ROOT_OLD, ROOT_NEW)],
    "src/components/sheet/detents/use.ts": [(EDGE_OLD, EDGE_NEW)],
}
for tree in sys.argv[1:]:
    for path, reps in FILES.items():
        p = f"{tree}/{path}"
        s = open(p).read()
        for old, new in reps:
            if path.endswith("PopoverContent.vue") and old is LAYER_OLD:
                continue
            assert s.count(old) == 1, (tree, path, old[:60])
            s = s.replace(old, new)
        if path.endswith("PopoverContent.vue") and LAYER_OLD in s:
            s = s.replace(LAYER_OLD, LAYER_NEW)
        open(p, "w").write(s)
    print("trimmed", tree)
