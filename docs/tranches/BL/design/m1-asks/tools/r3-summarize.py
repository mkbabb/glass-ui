# r3-summarize.py <engine>: one line per cell of round 3's browser run (readings/r3-probe-<engine>.json
# from the round-2 critic's probe, readings/r3-intent-<engine>.json from r3-probe.mjs), base and the
# landing stack side by side.
import json, sys
from pathlib import Path

R = Path(__file__).resolve().parent.parent / "readings"
eng = sys.argv[1]
p = json.loads((R / f"r3-probe-{eng}.json").read_text())
q = json.loads((R / f"r3-intent-{eng}.json").read_text())
print(eng, p["version"], p["at"], "|", q["version"], q["when"])
for lab in ("base", "land"):
    t, u = p["targets"][lab], q["targets"][lab]
    print("=====", lab)
    sc = t.get("scroll", [])
    opened = sum(1 for c in sc if c["openWithNoMove"])
    waits = sorted(c["afterMove"]["waitFromMoveMs"] for c in sc if c["afterMove"]["waitFromMoveMs"] is not None)
    shut30 = sum(1 for c in sc if not c["afterMove"]["at30"])
    under = all(c["under"] for c in sc)
    evs = {tuple(e["t"] for e in c["events"]) for c in sc}
    errs = [e for c in sc for e in c["errors"]]
    print(f" scroll: open with no move {opened} of {len(sc)}; shut 30 ms after the move {shut30}; waits from the move {waits}; under {under}; events {evs}; errors {errs}")
    if "layout" in t:
        c = t["layout"]
        print(f" layout: under {c['under']} openNoMove {c['openWithNoMove']} events {[e['t'] for e in c['events']]} after {c['afterMove']} errors {c['errors']}")
    if "flick" in t: print(" flick:", t["flick"])
    if "first" in t: print(" first:", {k: v for k, v in t["first"].items() if k != "events"})
    for c in t.get("still", []): print(" still:", c)
    for c in t.get("reink", []): print(" reink:", c)
    for k in ("slow-scroll", "slow-flick", "flick"):
        print(f" {k}:", u[k])
