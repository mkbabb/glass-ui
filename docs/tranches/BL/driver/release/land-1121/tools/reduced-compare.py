# reduced-compare.py <engine>: the reduced-motion lane's cells on the assembled head against the lane's own base
# and cure readings, in the lane's words (tools/sum.py's summarise, as its verdict-lane.py reads them). For each
# cell, scheme, motion, step, element and property: "cure" where the head reads as the lane's cure, "base" where
# it reads as the base and the two differ, "differs" where it reads as neither. Numbers match within a tolerance
# (frames 3, a time 25 ms or 15 %, a step 0.05 or 30 %, an end 0.02 or 5 %; the frame gap is left out). View-transition steps compare
# their animation lists. References: round 2b (trees b2, c3) for the step cells, round 4 (crit3-base,
# crit3-cure) for the view-transition and strip cells, the later reading winning. The head's scrim-<engine>.json,
# where present, replaces the head's scrim cell.
import json, re, sys
from pathlib import Path
R = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/reduced-1121")
H = Path("/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/readings/reduced")
src = (R / "tools/sum.py").read_text().replace("\nmain()\n", "\n")
lib = {}
exec(compile(src, "sum.py", "exec"), lib)
summarise, series = lib["summarise"], lib["series"]
short = lambda s: re.sub(r" \[.*\]$", "", s)
e = sys.argv[1]
TREE = {"b2": "base", "c3": "cure", "crit3-base": "base", "crit3-cure": "cure", "stack": "head"}
refs = {"chromium": ["readings/r2b/chromium.json", "readings/r2b/chromium-2.json"], "webkit": ["readings/r2b/webkit-a.json", "readings/r2b/webkit-b.json"]}[e]
refs += [f"readings/r4/lane-{e}.json", f"readings/r4/c4-{e}.json"]
cells = {}
# scrim-<engine>.json: the scrim cell read again on the page built with `sheet-animate` named (tools/witness.sh)
for p in [R / x for x in refs] + [H / f"lane-{e}.json", H / f"c4-{e}.json", H / f"scrim-{e}.json"]:
    if not p.exists():
        continue
    for cid, cell in json.load(open(p))["cells"].items():
        name, tree, scheme, motion = cid.split("|")
        if tree in TREE:
            cells[(name, TREE[tree], scheme, motion)] = cell

def steps(cell):
    return {st["act"]: st for st in (cell or {}).get("steps", [])}

def reads(cell):
    out = []
    for act, st in steps(cell).items():
        for r in st.get("rows", []):
            for k, v in r["v"].items():
                if isinstance(v, dict):
                    for p in v:
                        if (act, k, p) not in out: out.append((act, k, p))
    return out

def val(cell, act, k, p):
    if cell is None: return None
    if cell.get("error"): return "error"
    st = steps(cell).get(act)
    return None if st is None else short(summarise(series(st.get("rows", []), k, p)))

def vt(cell, act):
    st = steps(cell).get(act) if cell else None
    if st is None or "vt" not in st: return None
    anims = (st.get("vt") or {}).get("anims")
    if anims is None: return None
    return "; ".join(sorted(f"{a['pseudo'].replace('::view-transition-', '')} {a['name']} {a['duration']}" for a in anims)) or "no transition"

def run(cell):
    """A view-transition run: when it finished (to 20 ms) and the animations it ran (pseudo, name, duration)."""
    if cell is None: return None
    r = cell.get("run") or {}
    an = sorted({(a.get("pseudo", "").replace("::view-transition-", ""), a.get("name"), a.get("duration")) for row in r.get("rows", []) if isinstance(row.get("v"), dict) for a in row["v"].get("anims", [])})
    f = r.get("finishedAt")
    return f"finished {None if f is None else round(f / 20) * 20} ms; " + ("; ".join(f"{p} {n} {d}" for p, n, d in an) or "no animation")

def flat(v, p=""):
    if isinstance(v, dict):
        out = {}
        for k, x in v.items(): out.update(flat(x, f"{p}.{k}" if p else k))
        return out
    if isinstance(v, list):
        if len(v) > 8: return {f"{p}[len]": len(v)}
        out = {}
        for i, x in enumerate(v): out.update(flat(x, f"{p}[{i}]"))
        return out
    return {p: v}

TOL = {"mid": lambda b: 3, "ms": lambda b: max(25, 0.15 * abs(b)), "step": lambda b: max(0.05, 0.3 * abs(b)), "finished": lambda b: 25}
def toks(v):
    """A summary string's words and numbers: `k=v` pairs keyed by k, an `a->b` or `a->b->c` chain as its values, `gap` left out."""
    out = []
    for t in re.split(r"[\s;]+", v.strip()):
        if not t: continue
        m = re.match(r"^(\w+)=(-?[\d.e-]+)$", t)
        if m:
            if m.group(1) != "gap": out.append((m.group(1), float(m.group(2))))
            continue
        if re.fullmatch(r"-?[\d.e-]+(->-?[\d.e-]+)+", t):
            out += [("end", float(x)) for x in t.split("->")]; continue
        try: out.append(("n", float(t)))
        except ValueError: out.append(("w", t))
    return out
def same(a, b):
    if isinstance(a, (int, float)) and isinstance(b, (int, float)) and not isinstance(a, bool) and not isinstance(b, bool):
        return abs(a - b) <= max(2, 0.05 * abs(b))
    if isinstance(a, str) and isinstance(b, str):
        ta, tb = toks(a), toks(b)
        if len(ta) != len(tb): return False
        for (ka, x), (kb, y) in zip(ta, tb):
            if ka != kb: return False
            if ka == "w":
                if x != y: return False
            elif abs(x - y) > TOL.get(ka, lambda b: max(0.02, 0.05 * abs(b)))(y): return False
        return True
    return a == b

names = sorted({k[0] for k in cells if k[1] == "head"})
for name in names:
    tally, lines = {}, []
    for motion in ("reduce", "no-preference"):
        for scheme in ("light", "dark"):
            b, c, h = (cells.get((name, t, scheme, motion)) for t in ("base", "cure", "head"))
            if h is None: continue
            if h.get("error"):
                lines.append(f"  {motion} {scheme}: head error {h['error'][:120]}"); tally["error"] = tally.get("error", 0) + 1; continue
            if isinstance(h.get("steps"), list) and h["steps"]:
                items = [(f"{a} {k}.{p}", val(b, a, k, p), val(c, a, k, p), val(h, a, k, p)) for a, k, p in reads(h)]
                items += [(f"{a} vt", vt(b, a), vt(c, a), vt(h, a)) for a in steps(h) if vt(h, a) is not None]
            elif "run" in h:
                items = [("run", run(b), run(c), run(h))]
            else:
                fh, fc, fb = flat(h), flat(c) if c else {}, flat(b) if b else {}
                items = [(k, fb.get(k), fc.get(k), fh.get(k)) for k in sorted(set(fh) | set(fc))]
            for what, bv, cv, hv in items:
                v = "cure" if same(hv, cv) else ("base" if same(hv, bv) else ("no ref" if cv is None and bv is None else "differs"))
                tally[v] = tally.get(v, 0) + 1
                if v != "cure":
                    lines.append(f"  {motion} {scheme} {what}: head {hv} | cure {cv} | base {bv} -> {v}")
    print(f"{name}: " + ", ".join(f"{k} {n}" for k, n in sorted(tally.items())))
    for l in lines: print(l)
