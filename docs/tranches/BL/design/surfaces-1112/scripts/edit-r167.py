"""Row 167: a press becomes the sheet's drag only once it has moved along the sheet's axis.
python3 edit-r167.py <tree>"""
import sys

T = sys.argv[1]
P = "src/components/sheet/detents/use.ts"


def sub(old, new, count=1):
    p = f"{T}/{P}"
    s = open(p).read()
    if s.count(old) != count:
        raise SystemExit(f"expected {count} of {old[:70]!r}, found {s.count(old)}")
    open(p, "w").write(s.replace(old, new))


sub("""/** The two surfaces that drag unconditionally: the grip, and the header above it. */
const DRAG_HANDLES = '[data-slot="sheet-detent-handle"], [data-slot="dialog-header"]';
""", """/** The two surfaces that drag unconditionally: the grip, and the header above it. */
const DRAG_HANDLES = '[data-slot="sheet-detent-handle"], [data-slot="dialog-header"]';

/** How far a press moves along the sheet's axis before it is the sheet's drag, in px. Short
 *  of it the press is a tap: the sheet holds its rung and takes no pointer capture, so the
 *  click reaches what was pressed (a label, a row, a cell) under a mouse, a pen or a finger. */
const DRAG_SLOP_PX = 6;
""")

sub("""    let velocity = 0; // fraction/s, toward-open positive
    let span = 1;

    function onPointerdown(event: PointerEvent) {""", """    let velocity = 0; // fraction/s, toward-open positive
    let span = 1;
    let pressCoord = 0;

    function onPointerdown(event: PointerEvent) {""")

sub("""        if (!from.closest(DRAG_HANDLES) && !scrollIsAtLeadingEdge(from, host)) return;

        spring?.stop();
        rising.value = null;
        root = host;
        pointerId = event.pointerId;
        dragging.value = true;
        span = dragSpan(side());
        startCoord = axisCoord(side(), event);
        lastCoord = startCoord;
        lastTime = event.timeStamp;
        startT = t.value;
        velocity = 0;
        host.setPointerCapture?.(event.pointerId);
        host.addEventListener("pointermove", onPointermove);
        host.addEventListener("pointerup", onPointerup);
        host.addEventListener("pointercancel", onPointerup);
    }

    function onPointermove(event: PointerEvent) {
        if (event.pointerId !== pointerId) return;
        const coord = axisCoord(side(), event);""", """        if (!from.closest(DRAG_HANDLES) && !scrollIsAtLeadingEdge(from, host)) return;

        // Armed, not yet a drag: the document hears the press out wherever it goes.
        root = host;
        pointerId = event.pointerId;
        pressCoord = axisCoord(side(), event);
        const doc = host.ownerDocument;
        doc.addEventListener("pointermove", onPointermove, true);
        doc.addEventListener("pointerup", onPointerup, true);
        doc.addEventListener("pointercancel", onPointerup, true);
    }

    /** The press has moved past the slop: from here it is the sheet's drag. */
    function beginDrag(event: PointerEvent) {
        spring?.stop();
        rising.value = null;
        dragging.value = true;
        span = dragSpan(side());
        startCoord = axisCoord(side(), event);
        lastCoord = startCoord;
        lastTime = event.timeStamp;
        startT = t.value;
        velocity = 0;
        root?.setPointerCapture?.(event.pointerId);
    }

    function onPointermove(event: PointerEvent) {
        if (event.pointerId !== pointerId) return;
        if (!dragging.value) {
            if (Math.abs(axisCoord(side(), event) - pressCoord) < DRAG_SLOP_PX) return;
            beginDrag(event);
            return;
        }
        const coord = axisCoord(side(), event);""")

sub("""    function onPointerup(event: PointerEvent) {
        if (event.pointerId !== pointerId) return;
        releaseDrag();""", """    function onPointerup(event: PointerEvent) {
        if (event.pointerId !== pointerId) return;
        const dragged = dragging.value;
        releaseDrag();
        // A press that never moved past the slop was a tap: the sheet stays where it was.
        if (!dragged) return;""")

sub("""        if (pointerId === null || !root) return;
        root.releasePointerCapture?.(pointerId);
        root.removeEventListener("pointermove", onPointermove);
        root.removeEventListener("pointerup", onPointerup);
        root.removeEventListener("pointercancel", onPointerup);""", """        if (pointerId === null || !root) return;
        if (root.hasPointerCapture?.(pointerId)) root.releasePointerCapture(pointerId);
        const doc = root.ownerDocument;
        doc.removeEventListener("pointermove", onPointermove, true);
        doc.removeEventListener("pointerup", onPointerup, true);
        doc.removeEventListener("pointercancel", onPointerup, true);""")
print("ok")
