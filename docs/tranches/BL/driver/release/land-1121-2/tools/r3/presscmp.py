# presscmp.py <engine>: the fold-under-press cells (r2/pressprobe.mjs) on round 2's head
# (readings/r2, tree head) against round 3's (readings/r3): the seat's click, per cell.
import json, sys
R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-2/readings"
e = sys.argv[1]
a = json.load(open(f"{R}/r2/press-{e}.json")); b = json.load(open(f"{R}/r3/press-{e}.json"))
key = lambda c: (c["ctx"], c["path"], c["place"], c["seat"], c["after"])
out = lambda c: "no fold" if "error" in c else ("lands" if c.get("clicked") else "lost")
A = {key(c): c for c in a["cells"] if c["tree"] == "head"}
same = diff = 0
for c in b["cells"]:
    k = key(c); o = A.get(k)
    r2 = out(o) if o else "-"; r3 = out(c)
    if r2 == r3: same += 1
    else: diff += 1
    print(f"{' '.join(map(str, k)):45} r2 {r2:8} r3 {r3}")
print(f"same {same} differ {diff}")
