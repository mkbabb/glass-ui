# md.py <readings dir>: the round-4 tables, one per engine, from <engine>-lf.json and
# <engine>-dr.json. An entry reads "base / round 3's cure / cure" where round 3's cure (r4x)
# was read, else "base / cure".
import json, os, sys
D = sys.argv[1]
CELLS = ["sweep","d4800","rest","focus","escape","outside","kbreturn","clickleave","menupick","selpass","selheldpass","dogleg","dogleg24"]
def n(x): return f"{x:,.0f}"
def one(r):
    if r is None: return "–"
    if "error" in r: return "error"
    c = r["cell"]; m = r.get("morph") or {}
    fr = ""
    if m and c in ("sweep","d4800","focus","escape","outside"):
        fr = f" ({m['between']} f, {m['anims']} a)" if r["motion"] == "reduce" else f" ({m['between']} f)"
    if c == "rest": return "open at 8 s" if r.get("openAfter8s") else "folded by 8 s"
    if c == "kbreturn":
        return f"{n(r['ms'])} ms" if r.get("ms") is not None else f"open at 9 s, Esc {n(r['escapeMs'])} ms"
    if c in ("selpass","selheldpass"):
        return f"{n(r['ms'])} ms" if r.get("ms") is not None else f"open at 12 s, outside {n(r['outsideMs'])} ms"
    if c == "menupick":
        return f"{n(r['ms'])} ms" if r.get("ms") is not None else "open at 15 s"
    if c in ("dogleg","dogleg24"):
        if not r.get("menuOpenAfterRest"):
            return f"folds {n(r['foldMsAfterLeave'])} ms after the leave, menu gone, no pick" if r.get("foldMsAfterLeave") is not None else "menu gone, no pick"
        return "menu open, pick lands, " + ("open at 8 s" if r.get("dockOpenAt8s") else "folded by 8 s")
    return (f"{n(r['ms'])} ms" if r.get("ms") is not None else r.get("note","?")) + fr
out = []
for eng in ("chromium","webkit"):
    runs = {}
    ver = None
    for tag in ("lf","dr"):
        f = os.path.join(D, f"{eng}-{tag}.json")
        if not os.path.exists(f): continue
        d = json.load(open(f)); ver = d.get("version")
        for r in d["results"]: runs[(tag, r["tree"], r["cell"])] = r
    if not runs: continue
    out.append(f"#### {eng} {ver}\n\n| cell | light, full | dark, reduce |\n| --- | --- | --- |")
    for c in CELLS:
        row = []
        for tag in ("lf","dr"):
            parts = [one(runs.get((tag, t, c))) for t in ("r4b0","r4x","r4") if (tag, t, c) in runs]
            row.append(" / ".join(parts) if parts else "–")
        out.append(f"| {c} | {row[0]} | {row[1]} |")
    out.append("")
print("\n".join(out))
