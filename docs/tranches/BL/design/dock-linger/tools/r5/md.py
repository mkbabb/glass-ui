# md.py <readings/r5>: round 5's four-column table (Chromium light/full, Chromium dark/reduce,
# WebKit light/full, WebKit dark/reduce), each entry "base / cure", from the probe's JSON.
import json
import os
import sys

R = sys.argv[1]
COLS = [("chromium", "lf"), ("chromium", "dr"), ("webkit", "lf"), ("webkit", "dr")]
CELLS = ["sweep", "d4800", "rest", "focus", "escape", "outside", "kbreturn", "clickleave",
         "modkey", "cmdkey", "field", "menupick", "menunohold", "selpass", "dogleg", "tipexit"]
data, versions = {}, {}
for e, t in COLS:
    p = os.path.join(R, f"{e}-{t}.json")
    if not os.path.exists(p):
        continue
    d = json.load(open(p))
    versions[e] = d["version"]
    for r in d["results"]:
        data[(e, t, r["tree"], r["cell"])] = r


def ms(v):
    return f"{round(v):,} ms"


def morph(r, reduce):
    m = r.get("morph")
    if not m:
        return ""
    return f" ({m['between']} f, {m['anims']} a)" if reduce else f" ({m['between']} f)"


def one(r, reduce):
    if r is None:
        return "–"
    if "error" in r:
        return "error"
    c = r["cell"]
    if c == "rest":
        return "open" if r.get("openAfter8s") else "folded"
    if c == "dogleg":
        if not r.get("picked"):
            return "no pick"
        if r.get("dockOpenAt8s"):
            return "open at 8 s"
        return f"{ms(r['foldMsAfterPick'])} after the pick"
    if r.get("ms") is not None:
        s = ms(r["ms"]) + morph(r, reduce)
        if c in ("menupick", "menunohold"):
            s += ""
        return s
    cap = {"kbreturn": "9 s", "menupick": "15 s", "menunohold": "15 s"}.get(c, "12 s")
    s = f"open at {cap}"
    if r.get("escapeMs") is not None:
        s += f", Esc {round(r['escapeMs'])} ms"
    if r.get("outsideMs") is not None:
        s += f", outside {round(r['outsideMs'])} ms"
    return s


print("| cell | " + " | ".join(f"{e} {versions.get(e, '?')}, {'light, full' if t == 'lf' else 'dark, reduce'}" for e, t in COLS) + " |")
print("| --- |" + " --- |" * len(COLS))
for c in CELLS:
    row = []
    for e, t in COLS:
        b = data.get((e, t, "r5b0", c))
        k = data.get((e, t, "r5", c))
        row.append(f"{one(b, t == 'dr')} / {one(k, t == 'dr')}")
    print(f"| {c} | " + " | ".join(row) + " |")
