"""distbytes.py <dist> <out.json>: raw and gzip bytes (level 9) of every .js and .css a built dist ships."""
import gzip, json, os, sys
o = {}
for d, _, fs in os.walk(sys.argv[1]):
    for f in fs:
        if f.endswith((".js", ".css")):
            b = open(os.path.join(d, f), "rb").read()
            o[os.path.relpath(os.path.join(d, f), sys.argv[1])] = [len(b), len(gzip.compress(b, 9))]
json.dump(o, open(sys.argv[2], "w"), indent=0, sort_keys=True)
