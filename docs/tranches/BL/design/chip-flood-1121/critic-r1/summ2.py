# summ2.py <reads.json>: the profile (worst long and short d per tree, scheme, width, selected/rest),
# the fade (flood steps, start, end, fills, inks) and the ring (frames between rest and full).
import json, sys
d = json.load(open(sys.argv[1])); c = d["cells"]
print(d["engine"], d.get("version"))
if "profile" in c:
    P = c["profile"]
    for scheme in ("light", "dark"):
        for width in (1440, 390):
            line = []
            for tree in ("base", "cure", "rcure"):
                on = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == width and r["state"] == "on"]
                off = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == width and r["state"] == "off"]
                if not on: continue
                red = sum(1 for r in on if r["long"]["d"] > 1.5)
                line.append(f'{tree}: on n={len(on)} RED={red} long {min(r["long"]["d"] for r in on):.1f}-{max(r["long"]["d"] for r in on):.1f} short {min(r["short"]["d"] for r in on):.1f}-{max(r["short"]["d"] for r in on):.1f}; off long max {max(r["long"]["d"] for r in off):.1f}')
            print(f"  {scheme} {width}: " + " | ".join(line))
if "fade" in c:
    for r in c["fade"]:
        f = lambda s: f'{s["flood"]} steps {s["start"]}->{s["end"]} fills {s["fills"]} inks {s["inks"]}'
        print(f'  fade {r["tree"]:6s} {r["scheme"]:5s} {"RM " if r["reduced"] else "on "} in: {f(r["on"])} | out: {f(r["off"])}')
if "ring" in c:
    for r in c["ring"]:
        print(f'  ring {r["tree"]:6s} {r["scheme"]:5s} {"RM " if r["reduced"] else "on "} focused={r["focused"]} top={r["top"]} in={r["in"]} out={r["out"]}')
