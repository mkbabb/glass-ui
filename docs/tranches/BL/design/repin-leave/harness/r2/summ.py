"""summ.py <log.jsonl>...: one line per cell, the reading without the raw frames."""
import json, sys
for f in sys.argv[1:]:
    print("==", f)
    for line in open(f):
        r = json.loads(line)
        k = {k: v for k, v in r.items() if k not in ("q", "engine", "s", "device", "edge", "errors", "raw", "arrival")}
        if r.get("errors"): k["errors"] = [e[:120] for e in r["errors"]]
        print(json.dumps(k)[:320])
