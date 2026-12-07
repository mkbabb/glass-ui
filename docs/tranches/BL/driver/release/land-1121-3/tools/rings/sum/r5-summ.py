"""summ.py <reads.json>...: round 5's frame reads as a table. For each step, per tree and scheme, the
frames strictly between the first value and the last ('cut' when 0 and the value changed, '-' when it did
not change), for the ink (color), the fill (backgroundColor) or the ring (outlineColor)."""
import json, sys

def cell(s, k):
    if not s or k not in s:
        return "?"
    v = s[k]
    if v["first"] == v["last"] and v["steps"] == 0:
        return "-"
    return "cut" if v["mid"] == 0 else str(v["mid"])

for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"\n# {path.split('/')[-1]}  engine={d['engine']} reduced={d['reduced']}")
    cells = d["cells"]
    keys = list(cells)
    for c in ["tw", "twc", "ring"]:
        rows = {}
        for k in keys:
            x = cells[k].get(c)
            if not x:
                continue
            if "error" in x:
                print(k, c, "ERROR", x["error"][:200]); continue
            for step, s in x.items():
                if not isinstance(s, dict) or "frames" not in s:
                    continue
                rows.setdefault(step, {})[k] = s
        if not rows:
            continue
        media = {k: cells[k][c].get("media") for k in keys if cells[k].get(c) and "media" in cells[k][c]}
        print(f"## {c}  media={list(media.values())[0] if media else None}")
        print("step".ljust(22), " | ".join(k.ljust(22) for k in keys))
        for step, per in rows.items():
            props = [p for p in ("color", "backgroundColor", "outlineColor") if any(p in s for s in per.values())]
            line = []
            for k in keys:
                s = per.get(k)
                line.append(("/".join(f"{p[:3]}:{cell(s, p)}" for p in props) + (f" @{s['gap']}ms" if s else "")).ljust(22))
            print(step.ljust(22), " | ".join(line))
