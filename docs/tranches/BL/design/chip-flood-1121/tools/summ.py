# summ.py <reads.json>: the tables LANDING cites, from one probe run.
#   profile: per tree, scheme and width, the selected Chips' long / short |middle - ends| (worst sRGB
#            channel, 0-255; RED over 1.5), and the resting Chips' worst long d.
#   words, hwords, forced: per Chip, best letter pixel per third of its content box / worst letter
#            pixel (the lowest contrast among pixels at 0.8 of the Chip's largest step).
#   fade: flood steps strictly between 0 and 1, first and last frame (ms after the click), fills.
#   ring: outline frames strictly between rest and full, in and out.
import json, sys
d = json.load(open(sys.argv[1])); c = d["cells"]
print(d["engine"], d.get("version"))
def trees(rows):
    out = []
    for r in rows:
        if r["tree"] not in out: out.append(r["tree"])
    return out
if "profile" in c:
    P = c["profile"]
    for scheme in ("light", "dark"):
        for width in (1440, 390):
            line = []
            for tree in trees(P):
                on = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == width and r["state"] == "on"]
                off = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == width and r["state"] == "off"]
                if not on: continue
                red = sum(1 for r in on if r["long"]["d"] > 1.5)
                line.append(f'{tree}: n={len(on)} RED={red} long {min(r["long"]["d"] for r in on):.1f}-{max(r["long"]["d"] for r in on):.1f} short {min(r["short"]["d"] for r in on):.1f}-{max(r["short"]["d"] for r in on):.1f} rest<={max(r["long"]["d"] for r in off):.1f}')
            print(f"  profile {scheme} {width}: " + " | ".join(line))
    # per mount, dark 390: the house's pills and the stage
    for scheme in ("light", "dark"):
        for mount in ("flood", "house", "stage"):
            line = []
            for tree in trees(P):
                on = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == 390 and r["state"] == "on" and r["mount"] == mount]
                if on: line.append(f'{tree} {min(r["long"]["d"] for r in on):.1f}-{max(r["long"]["d"] for r in on):.1f}')
            print(f"  profile {scheme} 390 {mount}: " + " | ".join(line))
for cell in ("words", "hwords", "forced"):
    if cell not in c: continue
    rows = c[cell]; ts = trees(rows); keys = []
    for r in rows:
        if r["k"] not in keys: keys.append(r["k"])
    for scheme in ("light", "dark"):
        print(f"  {cell} {scheme}: " + " | ".join(ts))
        for k in keys:
            out = []
            for t in ts:
                r = [x for x in rows if x["tree"] == t and x["scheme"] == scheme and x["k"] == k]
                if not r: out.append("-"); continue
                th = [x for x in r[0]["thirds"] if x]
                out.append(" ".join(f'{x["cr"]:.2f}' for x in th) + " / " + (f'{min(x["worst"] for x in th if x["worst"] is not None):.2f}' if any(x["worst"] is not None for x in th) else "-"))
            print(f"    {k:13s}", " | ".join(out))
if "fade" in c:
    for r in c["fade"]:
        f = lambda s: f'{s["flood"]} steps {s["start"]}->{s["end"]} fills {s["fills"]} inks {s["inks"]}'
        print(f'  fade {r["tree"]:6s} {r["scheme"]:5s} {"RM" if r["reduced"] else "on"} in: {f(r["on"])} | out: {f(r["off"])}')
if "ring" in c:
    for r in c["ring"]:
        print(f'  ring {r["tree"]:6s} {r["scheme"]:5s} {"RM" if r["reduced"] else "on"} focused={r["focused"]} top={r["top"]} in={r["in"]} out={r["out"]}')
