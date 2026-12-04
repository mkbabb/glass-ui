"""sum.py <json>: prints the round-4 critic's cells line by line."""
import json, sys
d = json.load(open(sys.argv[1]))
print(d["engine"], d.get("version"), d["at"])
def ev(x): return " ".join(e.replace(":slider-", ":") for e in x)
for label, cells in d["cells"].items():
    print(f"\n== {label}")
    for name, c in cells.items():
        if "error" in c: print(f"  {name}: ERROR {c['error'][:200]}"); continue
        if "skipped" in c: continue
        if name == "pdef":
            for sch, v in c.items():
                for part in ("track", "thumb"):
                    p = v[part]; print(f"  pdef {sch} {part}: [{ev(p['ev'])}] active={p['active']} ring={p['ring']} now={p['now']}")
                print(f"  pdef {sch} log: {v['log']}")
        elif name == "taphover":
            for sch, v in c.items():
                r = v["rest"]; print(f"  taphover {sch} rest: strength {r['strength']} spShadow {r['spThumbShadow'][:60]} mq={r['mq']}")
                for k in ("afterScrubberTap", "afterSpectrumTap"):
                    print(f"  taphover {sch} {k}: " + "; ".join(f"{t}: oHover={x['oHover']} {x['strength']} spHover={x['spHover']} sp={'ring' if '4px' in (x['spThumbShadow'] or '') else 'no ring'}" for t, x in v[k].items()))
        elif name == "mousehover":
            for k, v in c.items():
                print(f"  mousehover {k}: rest {v['rest']['strength']} in40 {v['in40']['strength']} in440 {v['in440']['strength']} out40 {v['out40']['strength']} out440 {v['out440']['strength']} spectrum ring={'4px' in (v['spectrumHover']['spThumbShadow'] or '')} mq={v['rest']['mq']}")
        elif name == "longpress":
            print(f"  longpress: [{ev(c['ev'])}] now={c['now']} log={c['log']}")
        elif name == "hybrid":
            print(f"  hybrid: mq={c['t660']['mq']} rest {c['rest']['strength']} after tap {c['t660']['strength']} hover={c['t660']['oHover']}")
        elif name == "swipe":
            for k, v in c.items(): print(f"  swipe from {k}: scrollY {v['scrollY']} now {v['now']} log {v['log']} ev [{ev(v['ev'])}]")
        elif name == "tap":
            print(f"  tap: first {c['first']['now']} {c['first']['log']}; second {c['second']['now']} {c['second']['log']}")
