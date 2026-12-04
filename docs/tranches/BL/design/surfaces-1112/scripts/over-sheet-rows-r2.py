"""Resolve rows 85, 203 and 167 over sheet-rows' cure.patch: python3 over-sheet-rows.py <tree> <row>."""
import re
import sys

T, ROW = sys.argv[1], sys.argv[2]
path = {
    "r85": "src/components/sheet/SheetContent.vue",
    "r203": "src/components/sheet/detents/use.ts",
    "r167": "src/components/sheet/detents/use.ts",
}[ROW]
p = f"{T}/{path}"
s = open(p).read()
blocks = re.findall(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n", s, re.S)
if ROW == "r203":
    # MB-08 rewrites the faded close and holds the box where the finger left it until the host
    # answers. Row 203 names the faded close's end `gone()` (springBack ends a close the host
    # starts during its fade with it) and springs a refused sheet back from there.
    if len(blocks) != 3:
        raise SystemExit(f"r203: expected three conflicts, found {len(blocks)}")
    (o1, t1), (o2, t2), (o3, t3) = blocks
    done = (
        "        const faded = fade(0, () => {\n"
        "            stopSlide();\n"
        "            spring?.dispose();\n"
        "            spring = null;\n"
        "            leg = null;\n"
        "            held.value = null;\n"
        "            t.value = 0;\n"
        "            present.value = false;\n"
        "        });\n"
    )
    if done not in o2:
        raise SystemExit("r203: MB-08's faded close moved")
    gone = (
        "    }\n\n"
        "    /** The end of a faded close: the scalar goes to 0 and the mount is released. */\n"
        "    function gone() {\n"
        "        stopSlide();\n"
        "        spring?.dispose();\n"
        "        spring = null;\n"
        "        leg = null;\n"
        "        held.value = null;\n"
        "        t.value = 0;\n"
        "        present.value = false;\n"
    )
    merged = [o1 + gone, o2.replace(done, "        const faded = fade(0, gone);\n"), o3 + t3.split("requestClose();\n", 1)[1]]
    it = iter(merged)
    s = re.sub(r"<<<<<<< ours\n.*?>>>>>>> theirs\n", lambda _: next(it), s, flags=re.S)
    open(p_ := f"{T}/{path}", "w").write(s)
    raise SystemExit(0)
if len(blocks) != 1:
    raise SystemExit(f"expected one conflict, found {len(blocks)}")
ours, theirs = blocks[0]
if ROW == "r85":
    # sheet-rows adds the wheel listener; row 85 widens the outside handler. Keep both.
    merged = ours.replace(
        '                @pointer-down-outside="exitPress.letThrough"\n',
        theirs,
    )
elif ROW == "r167":
    # MB-08 takes the slide over at pointerdown; row 167 takes it over once the press is a drag.
    merged = theirs
else:
    # MB-08 holds the box where the finger left it until the host answers; row 203 adds the
    # answer "refused": the sheet springs back to the rung it left.
    merged = ours + (
        "            // Refused, the sheet springs back from there to the rung it left.\n"
        "            if (open.value)\n"
        "                void nextTick(() => {\n"
        "                    if (open.value && !dragging.value) springBack();\n"
        "                });\n"
    )
s = re.sub(r"<<<<<<< ours\n.*?>>>>>>> theirs\n", lambda _: merged, s, count=1, flags=re.S)
if ROW == "r167":
    # The drag, once it begins, takes the slide over where it stands (MB-08 has no `rising`),
    # and a press that is not yet a drag holds the slide, as MB-08 holds any other press.
    def swap(old: str, new: str) -> None:
        global s
        if s.count(old) != 1:
            raise SystemExit(f"r167: expected one {old!r}")
        s = s.replace(old, new)
    swap("        spring?.stop();\n        rising.value = null;\n", "        takeOver();\n        spring?.stop();\n")
    swap(
        "        // A press that is not the sheet's drag holds a slide where it stands.\n"
        "        if (event.button === 0 && pointerId !== event.pointerId) holdSlide(event);\n",
        "        // A press that is not, or not yet, the sheet's drag holds a slide where it stands.\n"
        "        if (event.button === 0 && !dragging.value) holdSlide(event);\n",
    )
open(p, "w").write(s)
print(merged)
