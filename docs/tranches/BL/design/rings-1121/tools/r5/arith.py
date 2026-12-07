"""arith.py: the round 4 critic's destructive-word readings (critic-r4/readings: dps and dlg2 in
chromium-3.json and webkit-2.json, dlg in chromium.json and webkit.json), with candidate inks computed,
not read: each ink is a color-mix in oklab of --destructive toward the page's ink, and its ratio is taken
against the ground pixel the critic's read found lowest for the drawn ink (the darkest ground pixel in
light and the brightest in dark, which stays the lowest for any ink further from the ground). The two
endpoints come from the critic's computed inks: in light --destructive rgb(219 36 36) and the 30 % and
50 % mixes; in dark oklch(0.702 0.184 27.5) and the 30 % mix."""
import json, math
R = "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/critic-r4/readings/"
ENDS = {  # oklab of --destructive and --foreground, solved from the computed mixes
    "light": ((0.573933, 0.191318, 0.099419), (0.216113, 0.003432, 0.005085)),
    "dark": ((0.702, 0.184 * math.cos(math.radians(27.5)), 0.184 * math.sin(math.radians(27.5))), (0.92615, 0.00165, 0.0060)),
}
def oklab_to_srgb(L, a, b):
    l_ = L + 0.3963377774 * a + 0.2158037573 * b
    m_ = L - 0.1055613458 * a - 0.0638541728 * b
    s_ = L - 0.0894841775 * a - 1.2914855480 * b
    l, m, s = l_ ** 3, m_ ** 3, s_ ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    f = lambda c: 255 * (12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055)
    return [max(0, min(255, round(f(c)))) for c in (r, g, bb)]
def lum(c):
    c = [v / 255 for v in c]
    c = [v / 12.92 if v <= 0.04045 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
def ratio(a, b):
    x, y = lum(a), lum(b)
    return (max(x, y) + 0.05) / (min(x, y) + 0.05)
def mix(scheme, p):
    d, f = ENDS[scheme]
    return oklab_to_srgb(*[(1 - p) * d[i] + p * f[i] for i in range(3)])

def grounds(files, cell, ids, tree):
    out = {}
    for f in files:
        d = json.load(open(R + f))
        for scheme in ("light", "dark"):
            x = d["cells"][f"{tree}-{scheme}"].get(cell, {})
            for i in ids:
                for st, r in x.get(i, {}).items():
                    out.setdefault(scheme, []).append((d["engine"], i, st, r["min"], tuple(r["ground"])))
    return out

def table(title, g, ps):
    print(f"\n## {title}")
    for scheme, rows in g.items():
        print(f"{scheme}: drawn ink {min(r[3] for r in rows)}-{max(r[3] for r in rows)} over {len(rows)} reads")
        for p in ps:
            ink = mix(scheme, p)
            rs = [ratio(ink, r[4]) for r in rows]
            print(f"  {int(p * 100):3d}% toward the page's ink, rgb{tuple(ink)}: {min(rs):.2f}-{max(rs):.2f}")
        lo = next((p / 100 for p in range(0, 101) if min(ratio(mix(scheme, p / 100), r[4]) for r in rows) >= 4.5), None)
        print(f"  the least mix that reads 4.5 over every read: {lo if lo is None else int(round(lo * 100))}%")

print(__doc__)
dps = grounds(["chromium-3.json", "webkit-2.json"], "dps", ["t-dp", "t-ds", "c-dp", "c-ds"], "cure4")
dlg2 = grounds(["chromium-3.json", "webkit-2.json"], "dlg2", ["d-ds", "d-dp"], "cure4")
for s in dps: dps[s] += dlg2.get(s, [])
table("destructive primary and secondary: page, card and the glass Dialog (rest, hovered, held)", dps, [0, 0.3, 0.5, 0.7, 1.0])
dlg = grounds(["chromium.json", "webkit.json"], "dlg", ["d-dq-off", "d-dq-on", "d-dt"], "cure4")
table("destructive quiet (off and on) and text on the glass Dialog (rest, hovered, held)", {"light": dlg["light"]}, [0.3, 0.5, 0.6, 0.7, 1.0])
