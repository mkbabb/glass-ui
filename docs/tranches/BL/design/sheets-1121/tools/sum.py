# sum.py <readings.json>...: prints each cell's reading in one line or a short block.
import json, sys
def rows(path):
    return json.load(open(path))
for path in sys.argv[1:]:
    print(f"#### {path}")
    for r in rows(path):
        g, n, lab = r["group"], r.get("name", r.get("s")), r["label"]
        head = f"{lab:6} {g}:{n}"
        if r.get("error"): print(head, "ERROR", r["error"][:200]); continue
        if g == "wheel":
            print(head, "listeners", r.get("listeners"), "cdp", r.get("cdp", "-"), "moved", r.get("moved"))
        elif g == "armed":
            print(head, "cancelled", r.get("cancelled"), "moved on hover", r.get("movedOnHover"), "drag on hover", r.get("dragOnHover"), "end", r.get("end"), "events", [m["what"] for m in r.get("marks", [])])
        elif g == "scrim":
            print(head, "open before", r.get("before"), "after the tap", r.get("after"), "still present", r.get("present"))
        elif g == "fixed":
            print(head, r.get("fixed"))
        elif g == "selform":
            print(head, "forms", r.get("forms"), "max step", r.get("maxStep"), "open box", {k: r["openBox"][k] for k in ("top","left","w","h","form")} if r.get("openBox") else None, "last", r.get("lastFrame") and {k: r["lastFrame"]["sel"][k] for k in ("top","left","form","state")}, "frames", len(r.get("frames", [])))
        elif g == "footdock":
            print(head, r.get("read"))
        elif g in ("paints",):
            print(head, "paints", r.get("paints"), "rasters", r.get("rasters"), "frames", r.get("frames"))
        elif g == "atlasd":
            for s in r.get("steps", []): print(head, s)
        else:
            print(head, "frames", len(r.get("frames", [])) if isinstance(r.get("frames"), list) else r.get("frames"), "(see the per-cell tables)")
