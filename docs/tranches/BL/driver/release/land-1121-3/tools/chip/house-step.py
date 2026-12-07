# house-step.py <profile-*.json>...: on the `house` mount in dark, each lit pill's middle and its ends
# (the long axis) against the unlit Porch Light's middle, as a WCAG ratio, per tree and width.
import json, sys
def lum(c):
    def ch(v):
        v /= 255
        return v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4
    r, g, b = (ch(x) for x in c[:3])
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
def ratio(a, b):
    la, lb = lum(a), lum(b)
    return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
for f in sys.argv[1:]:
    j = json.load(open(f))
    rows = [r for r in j["cells"]["profile"] if r.get("mount") == "house" and r["scheme"] == "dark"]
    for tree in dict.fromkeys(r["tree"] for r in rows):
        for width in sorted({r["width"] for r in rows}):
            rs = [r for r in rows if r["tree"] == tree and r["width"] == width]
            porch = next((r for r in rs if r["w"].startswith("house:lamp6")), None)
            if not porch: print(j["engine"], tree, width, "no Porch Light"); continue
            ref = porch["long"]["mid"]
            lit = [r for r in rs if r["state"] == "on"]
            mids = [ratio(r["long"]["mid"], ref) for r in lit]
            ends = [ratio(r["long"]["ends"], ref) for r in lit]
            print(f"{j['engine']} {tree:5} {width:5} lit {len(lit)}: middle {min(mids):.2f}-{max(mids):.2f}, ends {min(ends):.2f}-{max(ends):.2f}")
