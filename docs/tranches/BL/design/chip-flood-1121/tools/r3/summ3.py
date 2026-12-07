# r3/summ3.py <reads.json>: round 3's tables from one probe3 run.
#   profile: per tree, scheme and width, the selected Chips' long / short |middle - ends| (worst
#            sRGB channel, 0-255; RED over 1.5) and the resting Chips' worst long d.
#   words, hwords, forced: per Chip, scheme and width, the lowest best letter pixel over its thirds /
#            the worst letter pixel; then per tree the lowest over every selected Chip by tone.
#   step:    the selected pill's centre against its resting partner's (WCAG ratio, oklab L x100).
#   rim:     per selected Chip in light, the device rows of its round ends and columns of its top
#            and bottom edges that hold no pixel 8 levels below the ground beside them.
#   fade, ring: as round 2.
import json, sys
d = json.load(open(sys.argv[1])); c = d["cells"]
print(d["engine"], d.get("version"))
def uniq(rows, key):
    out = []
    for r in rows:
        if r[key] not in out: out.append(r[key])
    return out
if "profile" in c:
    P = c["profile"]
    for scheme in ("light", "dark"):
        for width in (1440, 390):
            line = []
            for tree in uniq(P, "tree"):
                on = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == width and r["state"] == "on"]
                off = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == width and r["state"] == "off"]
                if not on: continue
                red = sum(1 for r in on if r["long"]["d"] > 1.5)
                line.append(f'{tree}: n={len(on)} RED={red} long {min(r["long"]["d"] for r in on):.1f}-{max(r["long"]["d"] for r in on):.1f} short {min(r["short"]["d"] for r in on):.1f}-{max(r["short"]["d"] for r in on):.1f} rest<={max(r["long"]["d"] for r in off):.1f}')
            print(f"  profile {scheme} {width}: " + " | ".join(line))
    for scheme in ("light", "dark"):
        for mount in ("flood", "house", "stage"):
            line = []
            for tree in uniq(P, "tree"):
                on = [r for r in P if r["tree"] == tree and r["scheme"] == scheme and r["width"] == 390 and r["state"] == "on" and r["mount"] == mount]
                if on: line.append(f'{tree} {min(r["long"]["d"] for r in on):.1f}-{max(r["long"]["d"] for r in on):.1f}')
            print(f"  profile {scheme} 390 {mount}: " + " | ".join(line))
for cell in ("words", "hwords", "forced"):
    if cell not in c: continue
    rows = c[cell]; ts = uniq(rows, "tree"); keys = uniq(rows, "k")
    widths = sorted({r.get("width", 390) for r in rows}, reverse=True)
    for scheme in ("light", "dark"):
        for width in widths:
            print(f"  {cell} {scheme} {width}: " + " | ".join(ts))
            for k in keys:
                out = []
                for t in ts:
                    r = [x for x in rows if x["tree"] == t and x["scheme"] == scheme and x.get("width", 390) == width and x["k"] == k]
                    if not r: out.append("-"); continue
                    th = [x for x in r[0]["thirds"] if x]
                    w = [x["worst"] for x in th if x["worst"] is not None]
                    out.append(" ".join(f'{x["cr"]:.2f}' for x in th) + " / " + (f"{min(w):.2f}" if w else "-"))
                print(f"    {k:22s}", " | ".join(out))
    # the floor: per tree, scheme and width, the lowest best letter pixel over the selected Chips that carry words
    for scheme in ("light", "dark"):
        for width in widths:
            line = []
            for t in ts:
                r = [x for x in rows if x["tree"] == t and x["scheme"] == scheme and x.get("width", 390) == width and not x["k"].endswith(":easing")]
                if r:
                    lo = min(r, key=lambda x: x["min"])
                    line.append(f'{t} {lo["min"]:.2f} ({lo["k"]})')
            print(f"  {cell} floor {scheme} {width} (easing tile aside): " + " | ".join(line))
if "step" in c:
    S = c["step"]
    for scheme in ("light", "dark"):
        for width in sorted({r["width"] for r in S}, reverse=True):
            print(f"  step {scheme} {width}: selected centre vs resting centre, ratio / dL; " + " | ".join(uniq(S, "tree")))
            for k in uniq(S, "k"):
                out = []
                for t in uniq(S, "tree"):
                    r = [x for x in S if x["tree"] == t and x["scheme"] == scheme and x["width"] == width and x["k"] == k]
                    out.append(f'{r[0]["cr"]:.2f} / {r[0]["dL"]:.1f}' if r else "-")
                print(f"    {k:22s}", " | ".join(out))
if "rim" in c:
    Rm = c["rim"]
    for scheme in ("light", "dark"):
        for width in sorted({r["width"] for r in Rm}, reverse=True):
            print(f"  rim {scheme} {width}: rows missing left/right of rows, columns missing top/bottom of cols (no pixel 8 below the ground; none 8 from it either way); ring px vs fill on the middle row; " + " | ".join(uniq(Rm, "tree")))
            for e in uniq(Rm, "e"):
                out = []
                for t in uniq(Rm, "tree"):
                    r = [x for x in Rm if x["tree"] == t and x["scheme"] == scheme and x["width"] == width and x["e"] == e]
                    if not r: out.append("-"); continue
                    r = r[0]
                    out.append(f'below {r["missL"]}/{r["missR"]} of {r["rows"]}, {r["missT"]}/{r["missB"]} of {r["cols"]}; either way {r.get("anyL", "-")}/{r.get("anyR", "-")}, {r.get("anyT", "-")}/{r.get("anyB", "-")}; ring {tuple(r["ring"][:3])} fill {tuple(r["fill"])}')
                print(f"    {e:16s}", " | ".join(out))
if "fade" in c:
    for r in c["fade"]:
        f = lambda s: f'{s["flood"]} steps {s["start"]}->{s["end"]} fills {s["fills"]} inks {s["inks"]}'
        print(f'  fade {r["tree"]:7s} {r["scheme"]:5s} {"RM" if r["reduced"] else "on"} in: {f(r["on"])} | out: {f(r["off"])}')
if "ring" in c:
    for r in c["ring"]:
        print(f'  ring {r["tree"]:7s} {r["scheme"]:5s} {"RM" if r["reduced"] else "on"} focused={r["focused"]} top={r["top"]} in={r["in"]} out={r["out"]}')
