# score-ink.py <plate-jsonl>... : scores a candidate muted ink against the painted grounds
# probe-plate.mjs read (the grounds do not depend on the ink: every text is hidden when
# they are read). For each scheme it walks the oklab line from glass's strong on-glass
# muted rung toward the foreground, the line the round-1 mix sat on, and prints the lowest
# ratio over every muted line (the Select's descriptions, the menu's label and shortcuts,
# the highlighted rows included) per engine and cell, at each step. With --ink L,C,H it
# scores one oklch literal per scheme instead (--ink light=L,C,H --ink dark=L,C,H).
# Run with python3 -I.
import json
import math
import sys


def srgb_to_lin(c):
    return c / 12.92 if c <= 0.04045 else ((c + 0.055) / 1.055) ** 2.4


def lin_to_srgb(c):
    c = min(max(c, 0.0), 1.0)
    return 12.92 * c if c <= 0.0031308 else 1.055 * c ** (1 / 2.4) - 0.055


def hsl_to_rgb(h, s, l):
    s /= 100
    l /= 100
    k = lambda n: (n + h / 30) % 12
    a = s * min(l, 1 - l)
    f = lambda n: l - a * max(-1, min(k(n) - 3, 9 - k(n), 1))
    return [f(0), f(8), f(4)]


def rgb_to_oklab(rgb):
    r, g, b = (srgb_to_lin(c) for c in rgb)
    l = 0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b
    m = 0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b
    s = 0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b
    l, m, s = (math.copysign(abs(v) ** (1 / 3), v) for v in (l, m, s))
    return [0.2104542553 * l + 0.7936177850 * m - 0.0040720468 * s,
            1.9779984951 * l - 2.4285922050 * m + 0.4505937099 * s,
            0.0259040371 * l + 0.7827717662 * m - 0.8086757660 * s]


def oklab_to_rgb(lab):
    L, a, b = lab
    l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3
    m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3
    s = (L - 0.0894841775 * a - 1.2914855480 * b) ** 3
    r = 4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s
    g = -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s
    bb = -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * s
    return [round(lin_to_srgb(v) * 255) for v in (r, g, bb)]


def oklab_to_oklch(lab):
    L, a, b = lab
    return [L, math.hypot(a, b), math.degrees(math.atan2(b, a)) % 360]


def oklch_to_oklab(L, C, H):
    return [L, C * math.cos(math.radians(H)), C * math.sin(math.radians(H))]


def lum(rgb):
    return sum(w * srgb_to_lin(v / 255) for w, v in zip((0.2126, 0.7152, 0.0722), rgb))


def ratio(a, b):
    x, y = sorted((lum(a), lum(b)), reverse=True)
    return (x + 0.05) / (y + 0.05)


FG = {"light": hsl_to_rgb(24, 10, 10), "dark": hsl_to_rgb(30, 14, 90)}
STRONG = {"light": hsl_to_rgb(28, 28, 28), "dark": hsl_to_rgb(36, 13, 81)}

args = sys.argv[1:]
inks = {}
while "--ink" in args:
    i = args.index("--ink")
    scheme, v = args[i + 1].split("=")
    inks[scheme] = [float(x) for x in v.split(",")]
    del args[i : i + 2]

grounds = {}  # (scheme, engine, cell) -> [(page, kind, hl, ground)]
for path in args:
    for line in open(path):
        d = json.loads(line)
        if "rows" not in d or d.get("plate") != "firm" or d.get("contrast") != "no-preference":
            continue
        for r in d["rows"]:
            for k in ("desc", "label", "shortcut"):
                if k in r:
                    grounds.setdefault((d["scheme"], d["engine"], d["cell"]), []).append((d["page"], k, r["hl"], r["ground"]))


def low(scheme, rgb):
    out = {}
    for (s, eng, cell), gs in grounds.items():
        if s != scheme:
            continue
        worst = min(gs, key=lambda g: ratio(rgb, g[3]))
        out[(eng, cell)] = (round(ratio(rgb, worst[3]), 2), worst[0], worst[1] + ("*" if worst[2] else ""))
    return out


for scheme in ("light", "dark"):
    if inks:
        if scheme not in inks:
            continue
        lab = oklch_to_oklab(*inks[scheme])
        rgb = oklab_to_rgb(lab)
        print(f"{scheme} oklch{tuple(inks[scheme])} rgb{rgb}: " + "; ".join(f"{e} {c} {v[0]} ({v[1]}, {v[2]})" for (e, c), v in sorted(low(scheme, rgb).items())))
        continue
    a, b = rgb_to_oklab(STRONG[scheme]), rgb_to_oklab(FG[scheme])
    print(f"== {scheme}: strong rung {oklab_to_rgb(a)} toward the foreground {oklab_to_rgb(b)}")
    for p in range(0, 101, 5):
        lab = [a[i] + (b[i] - a[i]) * p / 100 for i in range(3)]
        rgb = oklab_to_rgb(lab)
        L, C, H = oklab_to_oklch(lab)
        res = low(scheme, rgb)
        if not res:
            continue
        fg_gap = round(ratio(oklab_to_rgb(b), rgb), 2)
        print(f"  {p:3}%  oklch({L:.3f} {C:.4f} {H:.1f})  rgb{rgb}  vs fg {fg_gap}:1  " + "; ".join(f"{e} {c} {v[0]} ({v[1]}, {v[2]})" for (e, c), v in sorted(res.items())))
