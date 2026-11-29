# merge-webkit.py <record-dir>: joins webkit-pair.sh's per-ground files into
# witness-<tree>-webkit.json for each tree, so summarize.py reads them as one run.
import glob, json, os, sys
d = sys.argv[1]
for t in ("base", "cure"):
    out = {"engine": "webkit", "grounds": {}}
    for f in sorted(glob.glob(os.path.join(d, f"witness-{t}-webkit-*.json"))):
        r = json.load(open(f))
        out["version"] = r.get("version")
        out["base"] = r.get("base")
        out["grounds"].update(r["grounds"])
    json.dump(out, open(os.path.join(d, f"witness-{t}-webkit.json"), "w"), indent=1)
    print(t, sorted(out["grounds"]))
