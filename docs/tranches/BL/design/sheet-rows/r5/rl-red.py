# rl-red.py <jsonl>...: for each red leave cell, where atlas's wait ended and why, against the
# sheet's last painted frame and its leave-finished event (ms from the close).
import json, sys
for path in sys.argv[1:]:
    for line in open(path):
        if not line.strip():
            continue
        r = json.loads(line)
        if r.get("green", True):
            continue
        waits = r.get("waits") or ([r["wait"]] if isinstance(r.get("wait"), dict) else [])
        atlas = [w for w in waits if isinstance(w, dict) and w.get("who") in (None, "atlas")]
        ev = [e.get("at") for e in (r.get("events") or [])]
        print(f'{path.rsplit("/",1)[-1]}: {r.get("suite", "")} {r.get("scheme")} {r.get("motion")} last painted {r.get("lastPaintedAt")}; event {ev}; atlas wait {[(w.get("why"), w.get("at"), w.get("close")) for w in atlas]}; reopened {r.get("reopened")}')
