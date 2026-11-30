"""tables.py <probe-chromium.json> <probe-webkit.json>: the column cascade's readings. For each engine,
tree and column: the entry fraction at which the child's opacity reaches half, 0.9 and 0.995 (the
spread over the three runs), the largest change between two steps 1 % of the entry apart, and the
largest gap from v11.1.1's opacity at the same scroll position."""
import json, sys


def at(rows, lv):
    return next((r["entry"] for r in rows if r["p"] >= lv), None)


def rng(vals):
    lo, hi = min(vals), max(vals)
    return f"{lo:.3f}" if abs(hi - lo) < 5e-4 else f"{lo:.3f} to {hi:.3f}"


print("| engine | tree | column | stagger | half at | 0.9 at | 0.995 at | largest step a 1 % of entry | largest gap from v11.1.1 |")
print("| --- | --- | --- | --- | --- | --- | --- | --- | --- |")
for path in sys.argv[1:]:
    res = json.load(open(path))
    base = res["out"][res["trees"][0]]
    for tree in res["trees"]:
        runs = res["out"][tree]
        for c in range(7):
            cols = [r["cols"][c]["rows"] for r in runs]
            step = max(abs(b["p"] - a["p"]) for rows in cols for a, b in zip(rows, rows[1:]))
            gap = max(abs(x["p"] - y["p"]) for rows, brun in zip(cols, base) for x, y in zip(rows, brun["cols"][c]["rows"]))
            print(f"| {res['engine']} | {tree} | {c} | {runs[0]['stagger']} | {rng([at(r, 0.5) for r in cols])} | "
                  f"{rng([at(r, 0.9) for r in cols])} | {rng([at(r, 0.995) for r in cols])} | {step:.3f} | {gap:.4f} |")
