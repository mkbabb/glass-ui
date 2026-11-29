# attrib-diff.py <a.attrib.json> <a.bytes.json> <b.attrib.json> <b.bytes.json> [chunk-prefix]
# Rendered bytes per module in one chunk (the entry by default), a against b, glass's modules
# and the totals. Run with python3 -I.
import json, re, sys
a, ab, b, bb = (json.load(open(p)) for p in sys.argv[1:5])
def chunk(att, byt, prefix):
    name = byt["entry"] if prefix is None else next(f for f in att if re.sub(r"^assets/", "", f).startswith(prefix))
    return att[name]
prefix = sys.argv[5] if len(sys.argv) > 5 else None
ca, cb = chunk(a, ab, prefix), chunk(b, bb, prefix)
rows = []
for m in sorted(set(ca) | set(cb)):
    x, y = ca.get(m, 0), cb.get(m, 0)
    if x != y:
        rows.append((y - x, m, x, y))
rows.sort(key=lambda r: -abs(r[0]))
for d, m, x, y in rows:
    print(f"{d:+7d}  {x:7d} -> {y:7d}  {m.replace('nm/@mkbabb/glass-ui/dist/', 'glass/')}")
print(f"chunk rendered total {sum(ca.values())} -> {sum(cb.values())} ({sum(cb.values()) - sum(ca.values()):+d})")
