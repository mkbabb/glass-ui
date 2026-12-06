# unrest10.py <report.json>...: MEASURE-10 part H2 (RU-124). The unrestated O-288 test's items per project and cell:
# each item's failing frames, how many lie inside an ancestor's clip (the restated test's cut leaves them inside the
# plate) and how many outside, the worst distance past the plate before and after the cut.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    def walk(s):
        for sp in s.get("specs", []):
            if "m10 unrestated" not in sp["title"]: continue
            for t in sp["tests"]:
                for r in t["results"]:
                    a = next((x for x in t.get("annotations", []) + r.get("annotations", []) if x["type"] == "unrestated"), None)
                    if not a: print(t["projectName"], sp["title"][:60], r["status"], "no annotation"); continue
                    u = json.loads(a["description"]); by = u["byItem"]
                    ins = sum(v["insideClip"] for v in by.values()); outs = sum(v["outsideClip"] for v in by.values())
                    cell = sp["title"].replace("m10 unrestated · a ", "").replace(" dock's content stays inside the plate and fades by steps through the fold and unfold at ", " ")
                    print(f"{t['projectName']:22} {cell:16} {r['status']:7} fails {u['fails']:4} (outside-plate frames {ins + outs}: inside an ancestor's clip {ins}, outside {outs}) | " + "; ".join(f"{k} {v['frames']} (in {v['insideClip']}, out {v['outsideClip']}, worst {v['worstOut']} -> cut {v['worstCut']})" for k, v in by.items()))
        for c in s.get("suites", []): walk(c)
    for s in d["suites"]: walk(s)
