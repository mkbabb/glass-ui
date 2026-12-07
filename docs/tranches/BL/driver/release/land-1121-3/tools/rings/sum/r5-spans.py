"""spans.py <reads.json>: on each tree, the range of frames-between and of the fade's span in ms (first
change to last) over every step that changed, per prop."""
import json, sys
d = json.load(open(sys.argv[1]))
for k, v in d["cells"].items():
    acc = {}
    for c in ("tw", "twc", "ring"):
        for st, s in v.get(c, {}).items():
            if not isinstance(s, dict) or "frames" not in s: continue
            for p in ("color", "backgroundColor", "outlineColor"):
                if p not in s or s[p]["steps"] == 0: continue
                a = acc.setdefault(p, {"mid": [], "span": [], "cuts": []})
                a["mid"].append(s[p]["mid"])
                if s[p]["mid"] == 0: a["cuts"].append(f"{c}:{st}")
                if len(s[p]["ms"]) == 2: a["span"].append(s[p]["ms"][1] - s[p]["ms"][0])
    print(k, {p: (min(a["mid"]), max(a["mid"]), min(a["span"]), max(a["span"]), len(a["mid"]), a["cuts"][:3]) for p, a in acc.items()})
