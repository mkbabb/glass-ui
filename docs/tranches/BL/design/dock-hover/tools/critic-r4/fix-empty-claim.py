# fix-empty-claim.py <useDockState.ts>: the round-4 critic's reading of the record's own 11.2.0 item ("end the claim
# only off the persistent regions' boxes, and keep the empty-summary test for the wait alone"), written into a scratch
# tree's merged file to read it. Not a deliverable: the build seat's to take or leave.
import sys
p = sys.argv[1]
s = open(p).read()
old1 = """        const root = rootEl.value;
        if (!root || root.getAttribute("data-summary") === "empty") return false;
        const vertical = root.classList.contains("vertical");"""
new1 = """        const root = rootEl.value;
        if (!root) return false;
        const vertical = root.classList.contains("vertical");"""
old2 = """        if (pointerAt && onPersistentPart(pointerAt)) {
            clearHoverIntent();
            if (expandOnPressEnd === "hover") expandOnPressEnd = null;
            return;
        }
        if (pointerAt && !press) seatAct = false;"""
new2 = """        const onEnd = !!pointerAt && onPersistentPart(pointerAt);
        if (onEnd && rootEl.value?.getAttribute("data-summary") !== "empty") {
            clearHoverIntent();
            if (expandOnPressEnd === "hover") expandOnPressEnd = null;
            return;
        }
        if (!onEnd && !press) seatAct = false;"""
for old, new in ((old1, new1), (old2, new2)):
    assert s.count(old) == 1, old[:60]
    s = s.replace(old, new)
open(p, "w").write(s)
