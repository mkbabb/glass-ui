"""tables.py <engine> <json>...: the round-2 browser readings as one markdown table per
engine. Each cell: the fold's time after its event in ms, with the fold's in-between frames
in brackets where the probe read them; 'open' where no fold came within the probe's cap."""
import json
import sys

engine, files = sys.argv[1], sys.argv[2:]
rows, version = [], None
for f in files:
    d = json.load(open(f))
    version = d["version"]
    rows += d["rows"]

COLS = [("light", "full"), ("light", "reduce"), ("dark", "full"), ("dark", "reduce")]
CELLS = ["sweep", "d4800", "d60000", "rest", "focus", "escape", "outside", "kbreturn", "clickleave", "panel"]
TREES = [("r2b0", "base"), ("r2", "cure")]


def show(r):
    if r is None:
        return "–"
    if r.get("error"):
        return "error"
    c = r["cell"]
    if c == "rest":
        return "open at 8 s" if r.get("openAfter8s") else "folded"
    if c == "panel":
        return f"{r['ms']:,.0f} ms" if r.get("ms") is not None else "open at 9 s"
    if c == "kbreturn" and r.get("ms") is None:
        e = r.get("escapeMs")
        return "open at 9 s; Escape " + (f"{e:,.0f} ms" if e is not None else "no fold")
    if r.get("ms") is None:
        return "open"
    s = f"{r['ms']:,.0f} ms"
    m = r.get("morph")
    if m:
        s += f" ({m['between']} f)"
    if c == "clickleave":
        s += ", ring" if r.get("ringAfterClick") else ", no ring"
    if c == "kbreturn":
        s += ", ring" if r.get("foldRing") else ", no ring"
    return s


print(f"#### {engine} {version}\n")
print("| cell | tree | " + " | ".join(f"{a}, {b}" for a, b in COLS) + " |")
print("| --- | --- | " + " | ".join("---" for _ in COLS) + " |")
for c in CELLS:
    for t, name in TREES:
        got = [next((r for r in rows if r["cell"] == c and r["tree"] == t and (r["scheme"], r["motion"]) == col), None) for col in COLS]
        if all(g is None for g in got):
            continue
        print(f"| {c} | {name} | " + " | ".join(show(g) for g in got) + " |")
