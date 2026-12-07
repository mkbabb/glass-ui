# edge-summ.py <edge.json>: per scheme, width, ground and Chip case, the selected Chip's end against
# the ground beside it (WCAG ratio, worst sRGB channel step) per tree, then the resting Chip's, and
# the selected Chip's end and middle colours.
import json, sys
d = json.load(open(sys.argv[1])); rows = d["rows"]
print(d["engine"], d.get("version"))
trees = []
for r in rows:
    if r["tree"] not in trees: trees.append(r["tree"])
for scheme in ("light", "dark"):
    for width in sorted({r["width"] for r in rows}):
        sel = [r for r in rows if r["scheme"] == scheme and r["width"] == width]
        if not sel: continue
        print(f"{scheme} {width}: end vs ground beside, ratio / step; " + " | ".join(trees))
        keys = []
        for r in sel:
            k = r["e"].rsplit(":", 1)[0]
            if k not in keys: keys.append(k)
        for k in keys:
            out = []
            for s in ("on", "off"):
                cells = []
                for t in trees:
                    x = [r for r in sel if r["tree"] == t and r["e"] == f"{k}:{s}"]
                    cells.append(f'{x[0]["endOut"]["cr"]:.2f}/{x[0]["endOut"]["d"]:.0f}' if x else "-")
                out.append(f"{s} " + " ".join(cells))
            on = {t: [r for r in sel if r["tree"] == t and r["e"] == f"{k}:on"] for t in trees}
            col = " ".join(f'{t}:end{tuple(on[t][0]["end"])} mid{tuple(on[t][0]["mid"])}' for t in trees if on[t])
            print(f"  {k:12s} " + " || ".join(out) + f"   out{tuple(on[trees[0]][0]['out'])}  {col}")
