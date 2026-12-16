# w1121sum.py <logs/m12-w1121> <engine>: MEASURE-12 part H.3, the resume (RU-262, RU-313). One table per
# cell of RU-240's twelve, the tip against each row's published commit reverted on the tree, by the cell's
# lane's own criterion:
#   hold, long (790b07b54): holdtable.py's "a capsule seat acted, under full strength" and longtable.py's
#     "the tap landed" (land-1121-3/tools/race/);
#   menupress, expandpress, dblpress (8ae5c93d2, 6414dddec): a capsule seat acted (menu, list, popover,
#     a capsule click) while drawn at less than full strength; the re-aimed press (menupress `reaim`)
#     lands on a seat already showing;
#   pressprobe (8ae5c93d2): the click lands exactly when the seat is still under the pointer at the
#     release (land-1121-2 row 7);
#   restcorner (811cee56e): the folded root's corner against its plates' corner (row 24);
#   rings, pick (0f8134cdf, dcb0fa0c6): each atom's ring (style, colour, the ratio on its edge) and the
#     pointer pick's ring left on the trigger (rows 4, 5 of land-1121-3);
#   drag4, cedit4, capgap (5dc0a0a45): critic r4's own printed fields, tip against plant.
import json, os, re, sys
from collections import defaultdict

L, E = sys.argv[1], sys.argv[2]
J = lambda n: json.load(open(os.path.join(L, n))) if os.path.exists(os.path.join(L, n)) else None
op = lambda v: float(v) if v not in (None, "") else 1.0


def faint_of(c, a):
    m = re.search(r"opacity\(([\d.]+)\)", a.get("musicFilter") or "")
    o = float(m.group(1)) if m else 1.0
    if "full" in c["ctx"]:
        o = op(a.get("capsuleOpacity"))
    return o


def table(name, rows, head):
    print(f"\n## {name} ({E})\n")
    print("| " + " | ".join(head) + " |")
    print("|" + "---|" * len(head))
    for r in rows:
        print("| " + " | ".join(str(x) for x in r) + " |")


# hold
j = J(f"hold.{E}.json")
if j:
    R = defaultdict(lambda: [0, 0, 0, 0])
    for c in j["cells"]:
        r = R[(c["ctx"], c["tree"])]
        if "error" in c:
            r[3] += 1
            continue
        r[0] += 1
        if c["menuOpened"] or c["popoverShown"] or c["capsuleClicks"]:
            r[1] += 1
            if faint_of(c, c["atPress"]) < 1:
                r[2] += 1
    table("hold: a capsule seat acted (of those, drawn under full strength)", [(k[0], k[1], v[0], v[1], v[2], v[3]) for k, v in sorted(R.items())],
          ["context", "tree", "cells", "acted", "acted under full strength", "errors"])

# long
j = J(f"long.{E}.json")
if j:
    R = defaultdict(list)
    for c in j["cells"]:
        if "error" in c:
            R[(c["ctx"], c["tree"], c["seat"])].append("err")
            continue
        landed = c["capsuleClicks"] if c["seat"] == "theme" else c["runClicks"]
        R[(c["ctx"], c["tree"], c["seat"])].append(f"+{c['atTap']['sinceFlip']} {c['atTap']['under']} {op(c['atTap']['capsuleOpacity']):.2f} {'yes' if landed else 'NO'}")
    table("long: each tap after the long press's flip (under the point, capsule opacity, landed)", [(k[0], k[1], k[2], "; ".join(v)) for k, v in sorted(R.items())],
          ["context", "tree", "seat", "taps"])


def acted_faint(name, fn, opened):
    j = J(fn)
    if not j:
        return
    R = defaultdict(lambda: [0, 0, 0, 0, []])
    for c in j["cells"]:
        r = R[(c["ctx"], c["tree"])]
        if "error" in c:
            r[3] += 1
            continue
        r[0] += 1
        a = c["atPress"]
        o = op(a.get("capsuleOpacity"))
        if c.get("mode") == "reaim":
            r[4].append(f"{c.get('trig', '')} {'lands' if opened(c) else 'NO'} ({o:.2f})")
            continue
        if opened(c):
            r[1] += 1
            if o < 1:
                r[2] += 1
    table(name, [(k[0], k[1], v[0], v[1], v[2], "; ".join(v[4]) or "-", v[3]) for k, v in sorted(R.items())],
          ["context", "tree", "cells", "a capsule seat acted", "acted while drawn under full strength", "re-aimed press", "errors"])


acted_faint("menupress", f"menupress.{E}.json", lambda c: bool(c["menuOpened"] or c["menuShown"] or c["popoverShown"] or c["capsuleClicks"]))
acted_faint("expandpress", f"expandpress.{E}.json", lambda c: bool(c.get("presses") or c.get("popover")))

# dblpress (one file per tree)
for t in ["tip", "rex-8ae5c93d2", "rex-790b07b54", "rev-6414dddec"]:
    pass
R = defaultdict(lambda: [0, 0, 0, 0])
for t in ["tip", "rex-8ae5c93d2", "rex-790b07b54", "rev-6414dddec"]:
    j = J(f"dblpress-{t}.{E}.json")
    if not j:
        continue
    for c in j["cells"]:
        r = R[(c.get("ctx", "?"), t)]
        if "error" in c:
            r[3] += 1
            continue
        r[0] += 1
        a = c.get("atSecond") or c.get("atPress") or {}
        acted = bool(c.get("capsuleClicks") or c.get("menuOpened") or c.get("menuShown") or c.get("popoverShown") or c.get("popover"))
        if acted:
            r[1] += 1
            if op(a.get("capsuleOpacity")) < 1:
                r[2] += 1
if R:
    table("dblpress: the second press (a capsule seat acted; of those, drawn under full strength)", [(k[0], k[1], v[0], v[1], v[2], v[3]) for k, v in sorted(R.items())],
          ["context", "tree", "cells", "acted", "acted under full strength", "errors"])

# pressprobe
j = J(f"pressprobe.{E}.json")
if j:
    R = defaultdict(lambda: [0, 0, 0, [], 0])
    for c in j["cells"]:
        r = R[(c["ctx"], c["tree"])]
        if "error" in c:
            r[4] += 1
            r[3].append(f"{c['path']} {c['seat']} +{c['after']}: no fold in 9 s" if "Timeout" in c["error"] else f"{c['path']} {c['seat']} +{c['after']}: error")
            continue
        r[0] += 1
        under = bool(c["atRelease"].get("underIsSeat"))
        if bool(c["clicked"]) == under:
            r[1] += 1
        else:
            r[2] += 1
            r[3].append(f"{c['path']} {c['place']} {c['seat']} +{c['after']}: clicked {c['clicked']} under seat {under}")
    table("pressprobe: the click lands exactly when the seat is under the pointer at the release", [(k[0], k[1], v[0], v[1], v[2], "; ".join(v[3]) or "-") for k, v in sorted(R.items())],
          ["context", "tree", "cells", "as the seat lies", "not", "which"])

# restcorner
j = J(f"restcorner.{E}.json")
if j:
    R = defaultdict(lambda: [0, 0, 0, []])
    for c in j["cells"]:
        r = R[c.get("tree", "?")]
        if "error" in c:
            r[2] += 1
            continue
        for who in ("dock", "twin"):
            d = c.get(who)
            if not d:
                continue
            r[0] += 1
            if d["rootCorner"] == d["plateCorner"]:
                r[1] += 1
            else:
                r[3].append(f"{c['width']} {c['scheme']} {c['cell']} {c['shape']} {who}: root {d['rootCorner'][0]} plate {d['plateCorner'][0]}")
    table("restcorner: the folded root's corner on its plates' corner", [(t, v[0], v[1], v[2], "; ".join(v[3][:6]) + (f" (+{len(v[3]) - 6})" if len(v[3]) > 6 else "") or "-") for t, v in R.items()],
          ["tree", "docks read", "root on the plates' corner", "errors", "where not"])

# rings, pick
for cell in ("rings", "pick"):
    j = J(f"{cell}.{E}.json")
    if not j:
        continue
    trees = j["trees"]
    tip = trees.get("tip", {}).get(cell, {})
    print(f"\n## {cell} ({E}): each plant against the tip, where they differ\n")
    for t, v in trees.items():
        if t == "tip":
            continue
        pv = v.get(cell, {})
        if "error" in pv or "error" in tip:
            print(f"- {t}: error {pv.get('error', '')[:200]} {tip.get('error', '')[:200]}")
            continue
        n = 0
        for g, row in pv.items():
            for atom, rv in (row.items() if isinstance(row, dict) else []):
                tv = tip.get(g, {}).get(atom, {}) if isinstance(tip.get(g), dict) else {}
                keys = ("os", "ow", "oc", "edgeMin", "edgeMed", "sq", "fv", "row", "rowFv", "rowOutline", "outline", "onTrigger")
                if isinstance(rv, dict) and isinstance(tv, dict):
                    flat = lambda d: {k: d.get(k) for k in keys if k in d} | {f"{s}.{k}": d[s].get(k) for s in ("open", "after", "kb") if isinstance(d.get(s), dict) for k in keys if k in d[s]}
                    a, b = flat(tv), flat(rv)
                    diff = {k: (a.get(k), b.get(k)) for k in set(a) | set(b) if a.get(k) != b.get(k)}
                    if diff:
                        n += 1
                        print(f"- {t} {g} {atom}: " + "; ".join(f"{k} tip {x} plant {y}" for k, (x, y) in sorted(diff.items())))
            if cell == "pick" and isinstance(row, dict) and not any(isinstance(x, dict) for x in row.values()):
                pass
        print(f"- {t}: {n} atoms differ")
    if cell == "pick":
        for t, v in trees.items():
            for name, r in v.get("pick", {}).items():
                if isinstance(r, dict):
                    print(f"  {t} {name}: open {r.get('open')}; after {r.get('after')}; kb {r.get('kb')}")

# critic4
j = J(f"critic4.{E}.json")
if j:
    print(f"\n## drag4, cedit4, capgap ({E}): rev-5dc0a0a45 against the tip, where they differ\n")
    for cell, v in j["cells"].items():
        tip, pl = v.get("tip", {}), v.get("rev-5dc0a0a45", {})
        diff = [k for k in set(tip) | set(pl) if tip.get(k) != pl.get(k)]
        print(f"- {cell}: {len(diff)} of {len(set(tip) | set(pl))} targets differ" + "".join(f"\n  - {k}: tip {json.dumps(tip.get(k))} plant {json.dumps(pl.get(k))}" for k in sorted(diff)))
