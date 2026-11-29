import sys, json
# One line per cell of the tap and press suites.
for path in sys.argv[1:]:
    for l in open(path):
        r = json.loads(l)
        if "error" in r:
            print(f"{r['scheme'][:1]}{r['motion'][:2]} {r['id']:18} ERROR {r['error'][:120]}"); continue
        ok = r.get("reopened") and r.get("value") == "Linear" and not r.get("picks")
        print(f"{r['engine'][:2]} {r['scheme'][:1]}{r['motion'][:2]} {r['id']:18} tap@{r.get('tapAt')} hit={r.get('hit')} tgt={r.get('tapTarget')} body={r.get('bodyPeAtTap')!r} reopen={r.get('reopened')} value={r.get('value')} picks={r.get('picks')} presses={r.get('presses')} {'GREEN' if ok else 'RED'}")
