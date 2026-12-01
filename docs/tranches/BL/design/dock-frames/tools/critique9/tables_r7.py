"""tables.py: round 7's browser table from readings/probe-<engine>.json, both engines side by side.
For each cell and tree: the largest change of the value in one frame and within 16.7 ms, the times to
half and to 0.9 of its travel, and its end (ms from its start); for the ghost, also how long its
flight took, when it left after its fade began and what strength it still showed then; for the
cascade, where in the entry the build reaches half and 0.9."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
TREES = {"c10-base": "v11.1.1", "c10-cure": "this patch", "c10-ship": "the stack"}


def rng(vals, nd=0):
    vals = [v for v in vals if v is not None]
    if not vals:
        return "none"
    lo, hi = min(vals), max(vals)
    f = (lambda v: f"{v:.{nd}f}") if nd else (lambda v: f"{round(v)}")
    return f(lo) if f(lo) == f(hi) else f"{f(lo)} to {f(hi)}"


def cell_rows(engine):
    d = json.load(open(os.path.join(HERE, "readings", f"round7-{engine}.json")))["out"]
    rows = []
    for tree, label in TREES.items():
        t = d.get(tree, {})
        for cell in ("ghost", "vt", "turn"):
            runs = t.get(cell, [])
            s = [r["fade"] if cell == "ghost" else r for r in runs]
            row = [cell, label, rng([x["maxStep"] for x in s], 3), rng([x["max16_7"] for x in s], 3),
                   rng([x["half"] for x in s]), rng([x["ninety"] for x in s]), rng([x["end"] for x in s])]
            if cell == "ghost":
                row += [rng([r["flightMs"] for r in runs]), rng([r["removedAfterDoneMs"] for r in runs]),
                        rng([r["cutAtRemoval"] for r in runs], 3),
                        "opacity only" if all(len(r["endsAfterDone"]) == 1 and r["endsAfterDone"][0]["prop"] == "opacity" and r["endsAfterDone"][0]["self"] for r in runs) else "other legs"]
            rows.append(row)
        c = t.get("cascade", [])
        if c:
            at = lambda r, lvl: next((x["entry"] for x in r["rows"] if x["p"] >= lvl), None)
            rows.append(["cascade", label, "", "", "entry " + rng([at(r, 0.5) for r in c], 4), "entry " + rng([at(r, 0.9) for r in c], 4), "range " + c[0]["rangeEnd"]])
    return rows


if __name__ == "__main__":
    for engine in sys.argv[1:] or ["chromium", "webkit"]:
        print(f"### {engine}\n")
        print("| cell | tree | largest step in a frame | largest change in 16.7 ms | half at (ms) | 0.9 at (ms) | end (ms) | ghost: flight (ms) | ghost: leaves after its fade starts (ms) | ghost: strength when it leaves | ghost: transitions that end after its fade starts |")
        print("| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |")
        for r in cell_rows(engine):
            print("| " + " | ".join(str(x) for x in r + [""] * (11 - len(r))) + " |")
        print()
