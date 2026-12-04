"""Row 167 over sheet-rows: the catch test moves the press past the slop, then reads the catch.
python3 edit-167-catch.py <tree>."""
import sys

p = f"{sys.argv[1]}/tests/components/sheet/sheet-travel.test.ts"
s = open(p).read()
old = """        await flush();
        // The press holds the slide, and the dim with it: the slide's, not the law's floor.
        expect(el.hasAttribute("data-dragging")).toBe(false);
        expect(Math.abs(shownDim() - shown)).toBeLessThan(0.01);
        // Moved past the slop, the press is the sheet's drag, and the script takes the box.
        el.dispatchEvent(new PointerEvent("pointermove", { pointerId: 3, button: 0, clientY: 693, bubbles: true }));
        await flush();
        expect(first.cancelled).toBe(true);
        expect(el.hasAttribute("data-dragging")).toBe(true);
"""
new = """        // Moved past the slop, the press is the sheet's drag.
        el.dispatchEvent(new PointerEvent("pointermove", { pointerId: 3, button: 0, clientY: 693, bubbles: true }));
        await flush();
        expect(first.cancelled).toBe(true);
        expect(el.hasAttribute("data-dragging")).toBe(true);
        // The script's dim is the slide's, not the law's floor.
        expect(Math.abs(shownDim() - shown)).toBeLessThan(0.01);
"""
if s.count(old) != 1:
    raise SystemExit("expected one catch")
open(p, "w").write(s.replace(old, new))
