# sum-overlap.py <c4-*.json> (the round-3 critic's): the overlap cell: when the page's own call began and each call finished, the frames in
# which <html> was marked while the page's own transition ran, the card's name in them, and the animations seen.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
for k, v in d["cells"].items():
    if not k.startswith("c3-overlap"): continue
    if "error" in v: print(k, "ERROR", v["error"]); continue
    r = v["run"]; rows = r["rows"]
    t_own = r["ownAt"]
    marked = [x for x in rows if x["v"]["marked"]]
    names = sorted({x["v"]["cardName"] for x in rows})
    group = [x["t"] for x in rows if x["v"]["cardGroup"]]
    anims = sorted({(a["name"], a["pseudo"], a["duration"]) for x in rows for a in x["v"]["anims"]})
    print(k, f"| own call at {t_own} ms, own done {r['ownDone']}, glass done {r['glassDone']} | marked frames {len(marked)}/{len(rows)}"
          + (f" ({marked[0]['t']}..{marked[-1]['t']} ms)" if marked else ""), "| card names", names, "| card group frames", len(group))
    print("    anims", anims)
