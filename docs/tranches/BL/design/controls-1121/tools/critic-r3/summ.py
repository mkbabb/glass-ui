# summ.py <reading.json>...: one line per cell and tree, the fields a critic reads.
import json, sys
KEEP = {
 "sitepress": ["restBefore","lowest","end","largestStep","stepsOver001"],
 "pctpress": ["restString","inlineMid","lowest","end","largestStep","stepsOver001"],
 "tabinterrupt": None, "tabreflow": None, "slctrl": ["before","held","after","contextmenus","log"],
 "loadrow": None, "loadsmall": None, "phover": None, "panes": None, "tlhover": None, "button": None,
}
def short(c, r):
    if "error" in r: return "ERROR " + r["error"][:200]
    if c == "tabinterrupt":
        return {k: {kk: v[kk] for kk in ("model","commits","largestStep","pillLeft","tab2Left") if kk in v} for k, v in r.items()}
    if c == "dockswitch":
        return {k: {kk: v.get(kk) for kk in ("layer","commits","largestStep","largestReversal","minOpacity","end")} for k, v in r.items() if isinstance(v, dict)}
    keep = KEEP.get(c)
    if keep: return {k: r.get(k) for k in keep}
    def strip(o):
        if isinstance(o, dict): return {k: strip(v) for k, v in o.items() if "trace" not in k.lower() and k not in ("steps",)}
        return o
    return strip(r)
for p in sys.argv[1:]:
    d = json.load(open(p))
    print("##", p.split("/")[-1], d["engine"], d["version"], d["scheme"], d["motion"])
    for c, v in d["cells"].items():
        for t, r in v.items():
            print(" ", c, t, json.dumps(short(c, r))[:600])
