#!/usr/bin/env python3
"""summarize.py <pause-engine.json>: one line per build, key and surface."""
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), "gpu" if d.get("gpu") else "")
for b, keys in d["builds"].items():
    for k, cell in keys.items():
        a = cell.get("aurora", {}); bl = cell.get("blob", {}); c = cell.get("constellation", {})
        ctp = a.get("changeThenPause", {}); ptc = a.get("pauseThenChange", {})
        print(f"{b:5} {k:13} aurora change->pause settled at {ctp.get('firstSettledMs')} ms (last {ctp.get('last')}), pause->change {ptc.get('firstSettledMs')} ms, held still {a.get('heldStill')} {a.get('errors') or ''}")
        print(f"{'':5} {'':13} blob held area {bl.get('heldArea')} still {bl.get('heldStill')}; running before {bl.get('areaRunningBefore')}, after {bl.get('areaRunningAfter')} {bl.get('errors') or ''}")
        lp = c.get("linkPaused", {}); rm = c.get("resumeMidFade", {}); fc = c.get("frozenCount", {}); ts = c.get("twoSeeds", {})
        if lp.get("noPause"):
            lps = "no pause()"
        else:
            lps = f"link paused: ink {lp.get('inkBefore')}->{lp.get('inkAfter')}, max step {lp.get('maxStepShare')}, nodes moved {lp.get('nodeMovedPx')} px"
        rms = "no pause()" if rm.get("noPause") else f"resume mid-fade: max step {rm.get('maxStepShare')} of ink, peak {rm.get('peakBefore')}->{rm.get('minPeak')}->{rm.get('lastPeak')}"
        print(f"{'':5} {'':13} constellation {lps}; {rms}")
        print(f"{'':5} {'':13} frozen count: nodes {fc.get('nodes')}, max step {fc.get('maxStepShare')}, landed {fc.get('landedMs')} ms, peak {fc.get('lastPeak')}, tail still {fc.get('tailStill')}; two seeds: max step {ts.get('maxStepShare')}, peak {ts.get('lastPeak')}")
