# resolve-mb6s.py <tree>: round 5's pick onto mbs, two places by hand in detents/use.ts:
# row 167's DRAG_SLOP_PX kept beside onSelect, and row 167's onPointerdown (the hold under any
# press) handing holdSlide the sheet.
import sys
p = sys.argv[1] + "/src/components/sheet/detents/use.ts"
s = open(p).read()
a_old = s[s.index("<<<<<<< HEAD\n/** How far a press moves"):]
a_old = a_old[: a_old.index(">>>>>>> 7bbcd10") ]
a_old = a_old + s[s.index(">>>>>>> 7bbcd10", s.index("<<<<<<< HEAD\n/** How far a press moves")):].split("\n", 1)[0] + "\n"
ours = a_old.split("=======\n")[0].replace("<<<<<<< HEAD\n", "")
theirs = a_old.split("=======\n")[1].rsplit(">>>>>>>", 1)[0]
s = s.replace(a_old, theirs + "\n" + ours)
b_start = s.index("<<<<<<< HEAD\n        // A press holds a slide")
b_end = s.index("\n", s.index(">>>>>>> 7bbcd10", b_start)) + 1
b_new = """        // A press holds a slide where it stands: one that is not the sheet's drag until it
        // ends, and an armed one until it ends or becomes the drag.
        if (event.button === 0) holdSlide(event, event.currentTarget);
"""
s = s[:b_start] + b_new + s[b_end:]
assert "<<<<<<<" not in s and ">>>>>>>" not in s and "=======" not in s
open(p, "w").write(s)
print("resolved")
