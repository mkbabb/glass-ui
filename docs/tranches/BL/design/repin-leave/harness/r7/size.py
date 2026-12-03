"""size.py <patch>...: lines in and out, all and in src/ (the source), and files, per patch."""
import sys
for f in sys.argv[1:]:
    cur = None; n = {"in": 0, "out": 0, "sin": 0, "sout": 0}; files = set()
    for l in open(f, encoding="utf-8"):
        if l.startswith("diff --git "):
            cur = l.split(" b/", 1)[1].strip(); files.add(cur); continue
        if l.startswith(("+++ ", "--- ")): continue
        if l.startswith("+"):
            n["in"] += 1; n["sin"] += cur.startswith("src/")
        elif l.startswith("-"):
            n["out"] += 1; n["sout"] += cur.startswith("src/")
    print(f"{f}: {len(files)} files, {n['in']} in, {n['out']} out; source {n['sin']} in, {n['sout']} out")
