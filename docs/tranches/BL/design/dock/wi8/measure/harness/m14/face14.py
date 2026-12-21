# face14.py [--reconcile] [--plant] <rows.json[.gz]>...: MEASURE-14 part H.2 and H.4, G-3 restated (RU-386 as amended
# M13-5), on the reversal cells' rows (m12/probe12.mjs). From the reversal's own first row (the first row at or after the
# `reverse` mark) to the segment's end, each posture face (summary, full) at 0.1 or more in a row and the one before:
#   returning  a face whose opacity through its ancestors fell before the mark and rises after it (the face the
#              reversal brings back): its offset against its region (the face's box start less the layers region's)
#              must follow the plate's spring: no row's change of that offset more than 0.5 px over the plate's start
#              edge's own change in that row;
#   leaving    a face whose opacity falls after the mark: held where it painted (as built), 0.05 px on the page a row;
#   riding     any other face shown across the reversal: it keeps 0.05 px against the plate's start edge in every row.
# Printed per cell: the worst row of each face, its role, and the verdict. Where the rows carry the d14-faces diag log
# (`h12`, k "face": the carrier's role, translate, opacity and the region's carry per frame), the rows around the mark
# print each face's logged role and translate beside its offset (RU-386 (3)). `--reconcile`: per cell, the row each
# reader takes and what it reads there: g3rev13m.py's (the first row at or after the mark) and offset13.py's (the first
# row after the mark whose plate start edge moves over 0.01 px), so the two readers' readings are named by their rows
# (RU-386 (2)). `--plant`: the face's offset is given a fifth of its region's carry in one row (a cure that drops a fifth of
# the carry at once), which must read RED on a returning face.
import gzip, json, sys, os
args = [a for a in sys.argv[1:] if not a.startswith("--")]; REC = "--reconcile" in sys.argv; PLANT = "--plant" in sys.argv
load = lambda f: json.load(gzip.open(f) if f.endswith(".gz") else open(f))
allok = True
for f in args:
    d = load(f); rows = d["rows"]; mk = next((m for m in d["marks"] if m["name"].startswith("reverse")), None)
    if not mk: continue
    name = os.path.basename(f).split(".")[0]; eng = "webkit" if ".webkit." in f else "chromium"; who = os.path.basename(os.path.dirname(f))
    i0 = next(i for i, r in enumerate(rows) if r["t"] >= mk["t"])
    P = lambda r: (r["el"].get("plate") or {}).get("x", 0)
    E = lambda r, k: ((r["el"].get(k) or {}).get("eop") or 0)
    X = lambda r, k: (r["el"].get(k) or {}).get("x")
    R = lambda r: (r["el"].get("layers") or {}).get("x", 0)
    end = next((i for i in range(i0 + 1, len(rows)) if all(abs(P(rows[j]) - P(rows[j - 1])) < 0.01 for j in range(i, min(i + 6, len(rows))))), len(rows))
    res = []; ok = True
    for k in ("summary", "full"):
        pre = [E(rows[j], k) for j in range(max(0, i0 - 6), i0)]
        post = [E(rows[j], k) for j in range(i0, min(end, len(rows)))]
        if not post or max(post + pre) < 0.1: continue
        returning = len(pre) >= 2 and pre[-1] < pre[0] - 0.02 and post[-1] > post[0] + 0.02
        leaving = not returning and len(post) >= 2 and post[-1] < post[0] - 0.02
        worst, at = 0.0, None
        for j in range(i0, end):
            a, b = rows[j - 1], rows[j]
            if X(a, k) is None or X(b, k) is None or min(E(a, k), E(b, k)) < 0.1: continue
            dp = P(b) - P(a)
            if leaving:
                over = abs(X(b, k) - X(a, k)) - 0.05  # held where it painted (as built): it does not move on the page
            elif returning:
                off_a, off_b = X(a, k) - R(a), X(b, k) - R(b)
                if PLANT and j == i0 + 2: off_b += 0.2 * (R(b) - R(rows[max(0, i0 - 1)]) if abs(R(b) - R(rows[max(0, i0 - 1)])) > 0.5 else 21.5)
                over = abs(off_b - off_a) - abs(dp) - 0.5
            else:
                over = abs((X(b, k) - X(a, k)) - dp) - 0.05
            if over > worst: worst, at = over, (j, round(b["t"] - mk["t"], 1), round(dp, 2), round(E(b, k), 2))
        bad = worst > 0
        ok &= not bad
        res.append(f"{k} {'returning' if returning else 'leaving (held as built)' if leaving else 'riding'}: {'over its bound by ' + f'{worst:.2f} px at row {at[0]} (+{at[1]} ms, the plate {at[2]:+.2f}, opacity {at[3]})' if bad else 'within'}")
    allok &= ok
    print(f"{who} {eng} {name}: {'; '.join(res) or 'no face at 0.1 or more across the reversal'} -> {'GREEN' if ok else 'RED'}")
    if REC:
        i1 = next((i for i in range(max(1, i0), len(rows)) if abs(P(rows[i]) - P(rows[i - 1])) > 0.01), None)
        for lab, i in (("g3rev13m (first row at or after the mark)", i0), ("offset13 (first row whose plate moves)", i1)):
            if i is None: print(f"    {lab}: none"); continue
            a, b = rows[i - 1], rows[i]
            parts = [f"{k} eop {E(a, k):.2f}->{E(b, k):.2f} moves {X(b, k) - X(a, k):+.2f} (off the plate {(X(b, k) - X(a, k)) - (P(b) - P(a)):+.2f}, off its region {(X(b, k) - X(a, k)) - (R(b) - R(a)):+.2f})" for k in ("summary", "full") if X(a, k) is not None and X(b, k) is not None]
            print(f"    {lab}: row {i} (+{b['t'] - mk['t']:.1f} ms), the plate {P(b) - P(a):+.2f}, the region {R(b) - R(a):+.2f}; {'; '.join(parts)}")
    log = [x for x in (d.get("h12") or []) if isinstance(x, dict) and x.get("k") == "face"]
    if log:
        t0 = d.get("h12t0") or 0; tm = mk["t"]
        near = [x for x in log if -40 <= (x["t"] - t0) - tm <= 60]
        seen = {}
        for x in near:
            key = (x.get("posture") or x.get("cls", "")[:18], x.get("role"))
            if key in seen: continue
            seen[key] = x
        print("    the carrier's log around the mark: " + "; ".join(f"{(x.get('posture') or x.get('cls','')[:18])} role {x.get('role')} at {((x['t'] - t0) - tm):+.1f} ms: translate {x.get('tr') or '-'}, opacity {x.get('op', 0):.2f}, carry {x.get('carry')}" for x in seen.values()))
print("every cell within the restated G-3" if allok else "a cell over the restated G-3")
