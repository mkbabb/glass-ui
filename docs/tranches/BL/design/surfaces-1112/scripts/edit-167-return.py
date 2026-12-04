"""Row 167: the move that crosses the slop starts the drag at the press and moves nothing
itself. python3 edit-167-return.py <tree>."""
import sys

p = f"{sys.argv[1]}/src/components/sheet/detents/use.ts"
s = open(p).read()
old = "            beginDrag(event);\n        }\n        const coord"
new = "            beginDrag(event);\n            return;\n        }\n        const coord"
if s.count(old) != 1:
    raise SystemExit("expected one crossing")
open(p, "w").write(s.replace(old, new))
