"""sum7x.py <jsonl>...: probe7x's cells, one line each, and a tally per suite and surface."""
import json, sys, collections

for f in sys.argv[1:]:
    rows = [json.loads(l) for l in open(f) if l.strip()]
    tally = collections.defaultdict(lambda: [0, 0])
    print(f"== {f}")
    for r in rows:
        k = (r["suite"], r["id"])
        tally[k][1] += 1
        tally[k][0] += bool(r.get("green"))
        w = " ".join(f"{x['who']}{x['close']}:{x['why']}@{x['at']}" for x in r.get("waits", []))
        ev = " ".join(f"{e['at']}{'' if e['keyed'] else '(nokey)'}" for e in r.get("events", []))
        print(
            f"  {r['suite']:6} {r['id']:6} {r['scheme'][:2]} {r['motion'][:3]} {'green' if r.get('green') else 'RED  '} "
            f"reopened={r.get('reopened')} between={r.get('eventsBetween')} ev=[{ev}] last={r.get('lastPaintedAt')} "
            f"keyed={r.get('keyedFrames')}/{r.get('leaveFrames')} drop={r.get('largestDrop')} {w} {r.get('error') or ''}"
        )
    print("  tally:", ", ".join(f"{s}/{i} {g}/{n}" for (s, i), (g, n) in tally.items()))
