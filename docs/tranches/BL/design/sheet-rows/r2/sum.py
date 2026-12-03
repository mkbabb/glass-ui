"""sum.py <readings.json> [filter]: one line per cell of a round-2 probe's readings."""

import json
import sys

data = json.load(open(sys.argv[1]))
want = sys.argv[2] if len(sys.argv) > 2 else ""
print(data.get("engine"), data.get("version"))
for r in data["results"]:
    if want and want not in r["name"]:
        continue
    if "error" in r and "frames" not in r:
        print(f"{r['name']}: ERROR {r['error'][:200]}")
        continue
    keys = [
        "maxScrimStep", "maxScrimAt", "maxTopStep", "maxTopAt", "heights", "near",
        "held", "counts", "open", "stepError", "errors",
    ]
    parts = [f"{k}={r[k]}" for k in keys if k in r and r[k] is not None]
    extra = {k: v for k, v in r.items() if k not in keys and k not in ("name", "film", "last", "frames")}
    print(f"{r['name']}: " + " ".join(parts) + (f" {extra}" if extra else ""))
