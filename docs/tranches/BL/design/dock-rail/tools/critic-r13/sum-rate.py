# sum-rate.py (the round-13 critic) <json>...: the rate and trans cells. Per frame from the fold: for rate, the
# page's two times (the 3000 ms move at rate 2, and the reversed turn) and each copy's twin times and rates, and
# the copy's computed translate and rotate against the real seat's; for trans, the real icon's and each copy
# icon's computed translate (y, px). With a reopen: the real seat's step over the reopen's frame.
import json, sys, re
def ty(s):
    if not s or s == "none": return 0.0
    p = s.split()
    return float(p[1].rstrip("px")) if len(p) > 1 else 0.0
def deg(s):
    if not s or s == "none": return 0.0
    return float(re.sub(r"deg$", "", s.split()[-1]))
for path in sys.argv[1:]:
    d = json.load(open(path))
    print("==", path.split("/")[-1], d["engine"], d["version"])
    for key, c in d["cells"].items():
        if "error" in c: print(" ", key, "ERROR", c["error"]); continue
        m = {x["n"]: x["t"] for x in c["marks"]}
        print(" ", key, m)
        worst = 0.0; prev = None
        for r in c["rows"][:16]:
            real = [g for g in r["regs"] if g[0] == "real"]
            copies = [g for g in r["regs"] if g[0] == "copy"]
            if "rate" in path:
                rl = real[0] if real else None
                line = f"    {r['t']:7.1f} {'C' if r['collapsed'] else 'E'} page {r['page']} real x{rl[1]} ty {ty(rl[3]):.3f} rot {deg(rl[4]):.2f}"
                for g in copies:
                    line += f" | copy x{g[1]} op {g[2]} ty {ty(g[3]):.3f} rot {deg(g[4]):.2f} t {g[5]},{g[6]} rate {g[7]},{g[8]}"
                    if r["page"][0] is not None and g[5] is not None: worst = max(worst, abs(g[5] - r["page"][0]))
                    if r["page"][1] is not None and g[6] is not None: worst = max(worst, abs(g[6] - r["page"][1]))
            else:
                rl = real[0] if real else None
                line = f"    {r['t']:7.1f} {'C' if r['collapsed'] else 'E'} real x{rl[1]} op {rl[2]} ty {ty(rl[3]):.3f} {rl[4]}"
                for g in copies: line += f" | copy x{g[1]} op {g[2]} ty {ty(g[3]):.3f} {g[4]}"
            print(line)
        if "rate" in path: print("    largest |copy time - page time| in these frames:", round(worst, 1))
