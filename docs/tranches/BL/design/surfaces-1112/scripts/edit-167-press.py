"""Row 167: the drag starts from the press, so the point pressed stays under the finger and the
move that crosses the slop moves the sheet. python3 edit-167-press.py <tree>."""
import sys

p = f"{sys.argv[1]}/src/components/sheet/detents/use.ts"
s = open(p).read()


def swap(old: str, new: str) -> None:
    global s
    if s.count(old) != 1:
        raise SystemExit(f"expected one {old!r}")
    s = s.replace(old, new)


swap("    let pressCoord = 0;\n", "    let pressCoord = 0;\n    let pressTime = 0;\n")
swap(
    "        pressCoord = axisCoord(side(), event);\n",
    "        pressCoord = axisCoord(side(), event);\n        pressTime = event.timeStamp;\n",
)
swap(
    "    /** The press has moved past the slop: from here it is the sheet's drag. */\n",
    "    /** The press has moved past the slop: from here it is the sheet's drag, measured from\n"
    "     *  the press, so the point pressed stays under the finger. */\n",
)
swap(
    "        startCoord = axisCoord(side(), event);\n        lastCoord = startCoord;\n        lastTime = event.timeStamp;\n",
    "        startCoord = pressCoord;\n        lastCoord = pressCoord;\n        lastTime = pressTime;\n",
)
swap(
    "            if (Math.abs(axisCoord(side(), event) - pressCoord) < DRAG_SLOP_PX) return;\n"
    "            beginDrag(event);\n            return;\n        }\n",
    "            if (Math.abs(axisCoord(side(), event) - pressCoord) < DRAG_SLOP_PX) return;\n"
    "            beginDrag(event);\n        }\n",
)
open(p, "w").write(s)
