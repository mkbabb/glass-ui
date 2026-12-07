# press-summ.py <press.json>...: one line per cell of pressprobe.mjs: tree, context, fold
# path, place, seat and release time, then whether the seat's click landed (its own
# handler's count), what was under the pointer at the release, the seat's inert and
# visibility there, and the dock's posture.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"# {f.rsplit('/', 1)[-1]} {d.get('engine')} {d.get('version')}")
    rows = {}
    for c in d["cells"]:
        if "error" in c:
            print(f"{c.get('tree')} {c.get('ctx')} {c.get('path')} {c.get('place')} {c.get('seat')} +{c.get('after')}: ERROR {c['error']}")
            continue
        a = c.get("atRelease", {})
        print(f"{c['tree']:6} {c['ctx']:16} {c['path']:8} {c['place']:6} {c['seat']:6} +{c['after']:<4} click {c['clicked']} under {a.get('under')} inert {a.get('seatInert')} vis {a.get('seatVisibility')} posture {a.get('posture')} held {c.get('heldMs')}ms err {len(c.get('errors', []))}")
        rows.setdefault((c['ctx'], c['path'], c['place'], c['seat'], c['after']), {})[c['tree']] = c['clicked']
    print("# landed by tree (ctx path place seat after: tree=clicks)")
    for k, v in rows.items():
        print(" ".join(map(str, k)), " ".join(f"{t}={n}" for t, n in v.items()))
