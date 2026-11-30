"""sum.py <log.jsonl>...: one line per cell of the round-3 critic's logs, and a count per id.

Green: tab/tabopt/steal2/sheetsteal/kbd/stale carry `green`; scroll/sticky/sbox/move read
`drift` (0 px, or the popover's own 8 px exit); sheetpop and mdlgk are printed as read.
"""
import json, sys
from collections import defaultdict

def verdict(r):
    if r.get("error") or r.get("hung"):
        return "unread"
    if "green" in r:
        return "green" if r["green"] else "red"
    if "drift" in r:
        return "green" if r["drift"] <= 8 else "red"
    return "read"

for path in sys.argv[1:]:
    rows = [json.loads(l) for l in open(path) if l.strip()]
    tally = defaultdict(lambda: defaultdict(int))
    for r in rows:
        tally[r["id"]][verdict(r)] += 1
    name = path.rsplit("/", 1)[-1].replace(".jsonl", "")
    for cid, t in tally.items():
        extra = ""
        sel = [r for r in rows if r["id"] == cid]
        if "drift" in sel[0]:
            extra = "drift " + ",".join(str(r.get("drift")) for r in sel)
        elif "end" in sel[0]:
            extra = "end " + ",".join(str(r.get("end")) for r in sel)
        elif "click" in sel[0]:
            extra = " | ".join(f"{r.get('click')} {r.get('esc')} {r.get('endFocus')}" for r in sel[:1])
        print(f"{name:34} {cid:22} " + " ".join(f"{k} {v}" for k, v in sorted(t.items())) + f"   {extra}")
