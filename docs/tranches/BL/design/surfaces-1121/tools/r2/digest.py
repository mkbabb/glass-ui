# digest.py: the numbers ROOT cites, per project and tree, from readings/r2's run logs.
import json, os, re, sys
R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/readings/r2"
def lines(path):
    if not os.path.exists(path): return {}
    out = {}
    for l in open(path, errors="replace"):
        m = re.match(r"^(S1|C1|R2) (.+?) (\{.*\})\s*$", l)
        if m:
            try: out[m.group(2)] = json.loads(m.group(3))
            except Exception: pass
    return out
P = ["webkit-phone", "webkit-desktop", "chromium-phone", "chromium-desktop"]
for p in P:
    for t in ("base", "r2"):
        d = lines(f"{R}/{t}-{p}.log"); d.update({k: v for k, v in lines(f"{R}/{t}-{p}-extra.log").items()})
        g = lambda k: d.get(k, {})
        fo = [g(f"focus-outside {k}") for k in ("dialog", "sheet", "dialog reduce", "sheet reduce")]
        fb = [g(f"focus-back {k}").get("end") for k in ("modal dialog", "modal sheet", "non-modal dialog", "non-modal sheet")]
        print(f"== {p} {t}")
        print("  focus-outside during/end:", [(x.get("during"), x.get("end")) for x in fo], "back:", fb, "close:", [g(f"close-button {k}").get("end") for k in ("dialog", "sheet")])
        print("  card-listen:", g("card-listen"), "shrink-lost:", g("shrink-lost").get("after"), "shrink-late:", g("shrink-late"))
        print("  title-glide first/largest:", [(round(g(f"title-glide {k}").get("first", -1), 2), g(f"title-glide {k}").get("largest")) for k in ("condense", "release")])
        print("  two-line first/largest:", {k: (round(g(f"two-line {k}").get("first", -1), 2), round(g(f"two-line {k}").get("largest", -1), 1)) for k in ("md condense", "md release", "sm condense", "sm release")})
        rd = g("reduce").get("seen", [])
        print("  reduce: running", [s.get("running") for s in rd][:4], "names", sorted({s.get("name") for s in rd}), "centres", sorted({s.get("c") for s in rd}), "before", g("reduce").get("before"))
        print("  card-anchor:", g("card-anchor"))
        fl = {k[6:]: v.get("width") if v else None for k, v in d.items() if k.startswith("floor ")}
        print("  floor widths:", fl)
        print("  toasts:", {k: (g(k).get("top"), g(k).get("bottom")) for k in ("toast bottom-right", "toast bottom-left", "toast bottom-center", "toast top-right")})
        print("  truncate:", {k: g("truncate").get(k) for k in ("height", "oneLine", "mode")})
        op = g("opaque"); print("  opaque:", op.get("self", [None])[0], op.get("under", [None])[0], op.get("live", [None])[0], "dark:", g("opaque dark").get("self"), g("opaque dark").get("under"), "tier:", g("tier"), g("tier dark"), "undersurface:", g("probe undersurface"))
        print("  card-press:", g("card-press"), "option:", {k: (g("option").get(k, {}).get("rung", "")[:14], g("option").get(k, {}).get("active")) for k in ("option", "rest")})
        pr = g("print dark")
        if pr: print("  print dark: body", pr["body"]["color"], "on", pr["body"]["background"], "card", pr["card"]["background"], "adjust", pr["root"].get("adjust"))
