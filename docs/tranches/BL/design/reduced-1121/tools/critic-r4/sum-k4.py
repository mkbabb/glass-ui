# critic-r4/sum-k4.py <k4-engine.json>: each clip's spread and mean colour before, at the first, middle and last holds, and
# after; c5-own's new picture at each hold; c3-overlap's mark and timing summary.
import json, sys
d = json.load(open(sys.argv[1]))
print("==", d["engine"], d.get("version"), "relaunched", d.get("relaunched"))
for k, v in d["cells"].items():
    if "error" in v: print(k, "ERROR", v["error"]); continue
    if v.get("errors"): print(k, "pageerrors", v["errors"])
    if "stats" in v:
        for part in v["clips"]:
            row = [(v["stats"][x][part]["spread"], tuple(v["stats"][x][part]["rgb"])) for x in ("before", "first", "mid", "last", "after")]
            print(k, part.ljust(7), " | ".join(f"{a} {b}" for a, b in row))
    elif "steps" in v:
        s = v["steps"]
        print(k, "transitioned", s["start"].get("transitioned"), "| first", s["start"].get("translate"), s["start"].get("opacity"), "| mid", s["toMid"].get("translate"), s["toMid"].get("opacity"), "| last", s["toEnd"].get("translate"), "| anims", s["start"].get("anims"))
    elif "run" in v:
        r = v["run"]; print(k, json.dumps(r)[:400])
