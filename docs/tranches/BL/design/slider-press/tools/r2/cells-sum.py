# cells-sum.py <x-*.json>...: the still cell's attachment and its result from each report.
import json, sys, base64
def walk(o):
    if isinstance(o, dict):
        yield o
        for v in o.values(): yield from walk(v)
    elif isinstance(o, list):
        for v in o: yield from walk(v)
for f in sys.argv[1:]:
    d = json.load(open(f))
    for o in walk(d):
        if "attachments" in o and "status" in o:
            for a in o["attachments"]:
                if a.get("name") == "still":
                    body = a.get("body")
                    try: at = json.loads(base64.b64decode(body)) if body else None
                    except Exception: at = None
                    runs = at and at.get("runs")
                    print(f.split("/")[-1], o["status"], "| transforms", at and at.get("transforms"), "| runs", [(r["value"][:34], r["frames"]) for r in runs] if runs else runs, "| clocks", at and at.get("clocks"))
            for e in o.get("errors", [])[:1]:
                print("   error:", (e.get("message") or "")[:200].replace("\n", " "))
