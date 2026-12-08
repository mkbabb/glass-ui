# dips.py <open4.json>: each cell's dips, a step of the run's offset of at most 1 px that comes back
# to the offset before it within three frames, with the frame it starts at and whether the dock
# was still morphing there ("m").
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"])
for name, rows in d["cells"].items():
    for r in rows:
        if "error" in r:
            print(name, r["tree"], r["cell"], "error", r["error"][:80]); continue
        p = [f[1] for f in r["frames"]]
        dips = []
        i = 1
        while i < len(p):
            if 0 < abs(p[i] - p[i - 1]) <= 1:
                back = next((j for j in range(i + 1, min(i + 4, len(p))) if p[j] == p[i - 1]), None)
                if back is not None:
                    dips.append(f"{p[i-1]}->{p[i]}x{back - i}@{i}{'m' if r['frames'][i][3] else ''}")
                    i = back
            i += 1
        print(f"{name} {r['tree']} {r['cell']} rep{r['rep']}: end {r['end']} dips {' '.join(dips) or 'none'}")
