# writes.py <json>...: the write cells (a rung written 60 ms into a press made during the open,
# held 300 ms), by build: cells; the largest spread of the box's top under the press; and, of
# the presses that landed on a control (Clear or Act), how many clicked that control.
#   python3 -I r3/writes.py r3/readings/c-r3a.json r3/readings/w-r3a.json
import json
import sys
from collections import defaultdict

for path in sys.argv[1:]:
    d = json.load(open(path))
    rows = defaultdict(lambda: {"n": 0, "spread": [], "ctl": 0, "kept": 0, "errors": 0})
    for r in d["results"]:
        parts = r["name"].split()
        if len(parts) < 2 or parts[1] not in ("write", "writetouch"):
            continue
        key = (parts[0], parts[1])
        row = rows[key]
        row["n"] += 1
        if r.get("error"):
            row["errors"] += 1
            continue
        row["spread"].append(r.get("heldSpread", r.get("spread", 0)) or 0)
        counts = (r.get("after") or {}).get("counts") or {}
        pressed = r.get("hitAfter") if (parts[1] == "write" or "hitAfter" in r) else r.get("hit")
        want = {"clear": "clear", "bbtn": "body"}.get(pressed or "")
        if want:
            row["ctl"] += 1
            got = [k for k, v in counts.items() if v]
            if got == [want]:
                row["kept"] += 1
    print(f"== {path.split('/')[-1]} ({d.get('engine')})")
    for (b, kind), row in sorted(rows.items(), key=lambda x: (x[0][1], ["rel", "r2mb", "mb3"].index(x[0][0]) if x[0][0] in ("rel", "r2mb", "mb3") else 9)):
        sp = row["spread"]
        print(f"  {kind:10} {b:5} cells {row['n']}  spread {min(sp) if sp else '-'} to {max(sp) if sp else '-'} px  on a control {row['ctl']}, clicked it {row['kept']}  errors {row['errors']}")
