# sum-c17v.py (the round-17 critic) <engine-v.json>...: per tree and cell of probe-c17v.mjs, through a fold and then an
# open: the first row with copies up (the change's first read after the flush) and every row while copies are up: the
# root's own box-shadow (and whether it is the site's, the stand-down `none`, or empty) with its priority, whether the
# root's computed shadow is the site's ring, and how many glass copies carry the ring; then the row after the copies go
# and the last row (about 1.2 s after the change): the root's own value and priority; the seat's own filter and priority.
import json, sys
RING = "rgb(0, 160, 0) 0px 0px 0px 3px"
def kind(v):
    if v == "": return "empty"
    if v == "none": return "none"
    if RING in v: return "site"
    return v[:24]
for path in sys.argv[1:]:
    d = json.load(open(path))
    print(f"== {path.split('/')[-1]} ({d['engine']} {d['version']})")
    for key, c in d["cells"].items():
        if "error" in c and c["error"]:
            print(f"  {key}: error {c['error'][:120]}"); continue
        for phase in ("fold", "open"):
            rows = c[phase]
            up = [r for r in rows if r["copies"]]
            own_kinds = sorted({(kind(r["own"]), r["pri"]) for r in up})
            comp_site = sum(1 for r in up if RING in r["computed"])
            glass_ring = sorted({sum(1 for x in r["copies"] if x[0] == "glass" and RING in x[1]) for r in up})
            first = up[0] if up else None
            last = rows[-1]
            sp = c["spec"]
            print(f"  {key} {phase}: copies up in {len(up)} rows; root's own while up {own_kinds}; root computed = site's ring in {comp_site}/{len(up)}; glass copies with the ring {glass_ring}; "
                  f"first row up t={first['t'] if first else '-'} own={kind(first['own']) if first else '-'} pri={first['pri'] if first else '-'}; "
                  f"end: own={kind(last['own'])} pri='{last['pri']}' seat own='{last['seatOwn']}' pri='{last['seatPri']}' seat computed='{last['seatComputed']}'")
