# critic-r2-summarize.py <probe.json>: one line per cell of the round-2 critic's probe.
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d["version"], d["at"])
ev = lambda c: [(e["t"], e["sx"], e["sy"], e["mx"], e["my"]) for e in c.get("events", [])]
for lab, t in d["targets"].items():
    print("=====", lab)
    for c in t.get("scroll", []):
        print(" scroll", c["how"], c["rm"], "dark" if c["dark"] else "light", "under", c["under"], "openNoMove", c["openWithNoMove"], "ev", [e[0] for e in ev(c)], "after", c["afterMove"], c["errors"])
    for c in t.get("dsf", []):
        print(" dsf", c["dsf"], c["how"], "under", c["under"], "openNoMove", c["openWithNoMove"], "ev", ev(c), "after", c["afterMove"], c["errors"])
    if "layout" in t:
        c = t["layout"]; print(" layout under", c["under"], "openNoMove", c["openWithNoMove"], "ev", ev(c), "after", c["afterMove"], c["errors"])
    if "xsite" in t:
        c = t["xsite"]; print(" xsite oopif", c["oopif"], "loaded", c["frameLoaded"], "under", c["under"], "openNoMove", c["openWithNoMove"], "ev", [e[0] for e in ev(c)], "after", c["afterMove"], c["errors"]); print("   top", c["topLog"][:6])
    if "flick" in t: print(" flick", t["flick"])
    if "first" in t:
        c = t["first"]; print(" first", {k: v for k, v in c.items() if k != "events"}, ev(c))
    for c in t.get("still", []): print(" still", c)
    for c in t.get("reink", []): print(" reink", c)
    for c in t.get("ldink", []): print(" ldink", json.dumps(c))
