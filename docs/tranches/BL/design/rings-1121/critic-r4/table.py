# table.py: the critique's tables from critic-r4/readings. Prints markdown rows; a missing file prints "not read".
import json, os, sys
R = os.path.join(os.path.dirname(os.path.abspath(__file__)), "readings")

def load(name):
    p = os.path.join(R, name)
    return json.load(open(p)) if os.path.exists(p) else None

def step(x):
    # frames strictly between the first value and the last; a value that changes in one frame is a cut
    if x["steps"] == 0:
        return None
    return 0 if x["mid"] == 0 else x["mid"]

def cellstr(vals):
    if any(v == "missing" for v in vals):
        return "not read"
    if all(v is None for v in vals):
        return "no step"
    if all(v == 0 for v in vals):
        return "one frame"
    nums = sorted({v for v in vals if isinstance(v, int) and v > 0})
    if nums and all(isinstance(v, int) and v > 0 for v in vals):
        return f"{nums[0]}" if len(nums) == 1 else f"{nums[0]}-{nums[-1]}"
    return "/".join("no step" if v is None else str(v) for v in vals)

def pick(d, tree, cell, key, part):
    if d is None:
        return ["missing"]
    out = []
    for scheme in ("light", "dark"):
        c = d["cells"].get(f"{tree}-{scheme}", {}).get(cell)
        if not c or key not in c:
            return ["missing"]
        out.append(step(c[key][part]))
    return out

ROWS = [
    ("a destructive quiet Button's ink as the pointer enters (145)", "tw", "dq-enter", "ink"),
    ("its ink as the pointer leaves (145)", "tw", "dq-leave", "ink"),
    ("a destructive quiet toggle's fill as it turns on (144)", "tw", "tog-on", "fill"),
    ("its ink as it turns on (145)", "tw", "tog-on", "ink"),
    ("its fill as it turns off (144)", "tw", "tog-off", "fill"),
    ("its ink as it turns off (145)", "tw", "tog-off", "ink"),
    ("a neutral quiet Button's ink held on a touch screen (145)", "twc", "t-nq-off-press", "ink"),
    ("a destructive one's (145)", "twc", "t-dq-off-press", "ink"),
    ("a secondary Button's fill pressed from its hover (147)", "tw", "sec-press", "fill"),
    ("a destructive quiet Button's fill as the pointer enters (older)", "tw", "dq-enter", "fill"),
]

def tw_table():
    files = {("chromium", 0): load("chromium.json"), ("chromium", 1): load("chromium-reduced.json"),
             ("webkit", 0): load("webkit.json"), ("webkit", 1): load("webkit-reduced.json")}
    for label, cell, key, part in ROWS:
        cols = []
        for eng, red in (("chromium", 0), ("chromium", 1), ("webkit", 0), ("webkit", 1)):
            d = files[(eng, red)]
            if eng == "webkit" and cell == "twc":
                cols.append("not read (no coarse pointer)")
                continue
            b, c = cellstr(pick(d, "base4", cell, key, part)), cellstr(pick(d, "cure4", cell, key, part))
            cols.append("not read" if "not read" in (b, c) else f"{b} / {c}")
        print(f"| {label} | " + " | ".join(cols) + " |")

def ratios(d, tree, scheme, cell, bid):
    if d is None:
        return None
    c = d["cells"].get(f"{tree}-{scheme}", {}).get(cell)
    if not c or bid not in c:
        return None
    return ", ".join(f"{c[bid][s]['min']:.2f}" for s in ("rest", "hover", "held") if s in c[bid])

def dps_table():
    ch, wk = load("chromium-3.json"), load("webkit-2.json")
    rows = [("primary, page", "dps", "t-dp"), ("secondary, page", "dps", "t-ds"), ("primary, card", "dps", "c-dp"),
            ("secondary, card", "dps", "c-ds"), ("primary, Dialog", "dlg2", "d-dp"), ("secondary, Dialog", "dlg2", "d-ds")]
    for label, cell, bid in rows:
        cols = []
        for d in (ch, wk):
            for scheme in ("light", "dark"):
                b, c = ratios(d, "base4", scheme, cell, bid), ratios(d, "cure4", scheme, cell, bid)
                cols.append("not read" if c is None else (c if b == c else f"{c} (base {b})"))
        print(f"| {label} | " + " | ".join(cols) + " |")

def dlg_table():
    ch, wk = load("chromium.json"), load("webkit.json")
    for label, bid in (("quiet, off", "d-dq-off"), ("quiet, on", "d-dq-on"), ("text", "d-dt")):
        cols = []
        for d in (ch, wk):
            b, c = ratios(d, "base4", "light", "dlg", bid), ratios(d, "cure4", "light", "dlg", bid)
            cols.append("not read" if c is None else f"{b} / {c}")
        print(f"| {label} | " + " | ".join(cols) + " |")

{"tw": tw_table, "dps": dps_table, "dlg": dlg_table}[sys.argv[1]]()
