# topedge.py <edge-*.json>...: for every selected Chip (k not ending in ":rest" or ":off"), per tree, scheme and width,
# the top edge's lightest outer pixel above the fill (a catch-light, in mean-channel levels), and the
# round ends' outer pixel against the fill (fill - outer, so a dark seam is positive).
import json, sys
for f in sys.argv[1:]:
    j = json.load(open(f))
    acc = {}
    for r in j["rows"]:
        if r["k"].split(":")[-1] in ("rest", "off"): continue
        s = r["seam"]
        a = acc.setdefault((r["tree"], r["scheme"], r["width"]), {"top": [], "L": [], "R": []})
        a["top"].append(s["T"]["hi"] - s["T"]["fill"])
        a["L"].append(s["L"]["fill"] - r["h"]["L"][0])
        a["R"].append(s["R"]["fill"] - r["h"]["R"][0])
    for k, a in acc.items():
        rng = lambda xs: f"{min(xs):.1f} to {max(xs):.1f}"
        print(j["engine"], *k, f"n {len(a['top'])}: top catch-light {rng(a['top'])}; left end fill-outer {rng(a['L'])}; right end {rng(a['R'])}")
