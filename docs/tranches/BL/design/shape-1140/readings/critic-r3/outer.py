# outer.py <json>...: outer (non-inset, visible) shadow layers per surface cell, and seated fills.
import json, re, sys
def layers(sh):
    if not sh or sh == "none": return []
    out, depth, cur = [], 0, ""
    for ch in sh:
        if ch == "(": depth += 1
        if ch == ")": depth -= 1
        if ch == "," and depth == 0: out.append(cur.strip()); cur = ""; continue
        cur += ch
    out.append(cur.strip()); return out
def visible(l):
    if "inset" in l: return False
    m = re.search(r"/ ?([0-9.]+)\)", l) or re.search(r"rgba\([^)]*,\s*([0-9.]+)\)", l)
    a = float(m.group(1)) if m else 1.0
    if a == 0: return False
    nums = [float(x) for x in re.findall(r"(-?[0-9.]+)px", l)]
    return any(n != 0 for n in nums)
SURF = ("card", "cmd", "sub-card", "menu", "pop", "dlg", "dialog", "sheet", "sel-content")
for f in sys.argv[1:]:
    d = json.load(open(f)); bad = []; seen = {}
    for c in d:
        for k, v in c.get("m", {}).items():
            if not isinstance(v, dict) or "sh" not in v: continue
            n = sum(visible(l) for l in layers(v["sh"]))
            seen.setdefault(k, set()).add(n)
    print(f.split("/")[-1], {k: sorted(s) for k, s in sorted(seen.items()) if max(s) > 1 or k in SURF})
