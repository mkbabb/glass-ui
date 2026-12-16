# rows.py <json>...: every list row against min(control, max(floor, plate corner - geometric inset)).
import json, sys
CTL = {"plain": 6, "pill": 16, "s24": 6, "s2": 2, "theme4": 4, "ctl2": 2, "sub": 6}
FLOOR = {"s2": 2}
for f in sys.argv[1:]:
    d = json.load(open(f)); n = 0; off = []
    for c in d:
        m = c.get("m", {})
        for k, v in m.items():
            if not isinstance(v, dict) or ":" in k: continue
            p = m.get(k + ":plate")
            if not p: continue
            r = float(v["r"].rstrip("px")); pr = float(p["r"].rstrip("px")); ins = min(p["insetX"], p["insetY"])
            ctl = min(CTL[c["mode"]], v["h"] / 2); fl = FLOOR.get(c["mode"], 4)
            want = min(ctl, max(fl, pr - ins))
            n += 1
            if abs(r - want) > 0.6: off.append((c["mode"], c["which"], c["w"], c["scheme"], k, r, want, pr, ins))
    print(f.split("/")[-1], "rows", n, "off", len(off))
    for o in off[:40]: print("  ", o)
