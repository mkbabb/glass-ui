# merge.py <out.json> <record.json>:<build>[=<as>] ...: writes one record holding the named
# build's rows from each file, renamed when "=<as>" is given, so that same.mjs can pair
# builds read in different runs (the sixth critic's v9 against this round's v10).
import json, sys

out, *specs = sys.argv[1:]
rows = []
for spec in specs:
    path, b = spec.rsplit(":", 1)
    src, _, dst = b.partition("=")
    for r in json.load(open(path))["rows"]:
        if r.get("build") == src:
            rows.append({**r, "build": dst or src})
json.dump({"rows": rows}, open(out, "w"), indent=1)
