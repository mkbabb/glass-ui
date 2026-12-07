# esc2.py <escape2-*.json>...: per tree, context and case (tip: a Tooltip over a Popover; hover: a
# Popover that opens on hover; nest: a Popover kept inside another), what was open after one Escape
# and what the page's listener heard (dp=true: the key came marked).
import json, sys
def st(x):
    return ",".join(k for k, v in x.items() if v is True) or "-"
for f in sys.argv[1:]:
    d = json.load(open(f))
    print("##", f.split("/")[-1], d["engine"])
    for b, v in d["branches"].items():
        for k, x in v.get("escape2", {}).items():
            if "error" in x: print(f"{b:6} {k:16} ERROR {x['error'][:120]}"); continue
            print(f"{b:6} {k:16} before {st(x['before']):28} after {st(x['after']):28} heard {' '.join(x['after'].get('log', [])) or '-'}")
