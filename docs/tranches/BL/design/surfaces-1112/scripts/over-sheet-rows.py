"""Resolve rows 85 and 203 over sheet-rows' cure.patch in tree x: python3 over-sheet-rows.py <tree> <row>."""
import re
import sys

T, ROW = sys.argv[1], sys.argv[2]
path = {"r85": "src/components/sheet/SheetContent.vue", "r203": "src/components/sheet/detents/use.ts"}[ROW]
p = f"{T}/{path}"
s = open(p).read()
blocks = re.findall(r"<<<<<<< ours\n(.*?)=======\n(.*?)>>>>>>> theirs\n", s, re.S)
if len(blocks) != 1:
    raise SystemExit(f"expected one conflict, found {len(blocks)}")
ours, theirs = blocks[0]
if ROW == "r85":
    # sheet-rows adds the wheel listener; row 85 widens the outside handler. Keep both.
    merged = ours.replace(
        '                @pointer-down-outside="exitPress.letThrough"\n',
        theirs,
    )
else:
    # MB-08 holds the box where the finger left it until the host answers; row 203 adds the
    # answer "refused": the sheet springs back to the rung it left.
    merged = ours + (
        "            // Refused, the sheet springs back from there to the rung it left.\n"
        "            if (open.value)\n"
        "                void nextTick(() => {\n"
        "                    if (open.value && !dragging.value) settle(seatedRung(), \"rung\");\n"
        "                });\n"
    )
s = re.sub(r"<<<<<<< ours\n.*?>>>>>>> theirs\n", lambda _: merged, s, count=1, flags=re.S)
open(p, "w").write(s)
print(merged)
