# sum-c15b.py (the round-15 critic) <file.json>...: per cell, compact: each place's series (t:value) from the change,
# its largest one-frame steps, the lowest the place at x=918 (the open place) reaches after the reopen, and whether a
# CSSTransition ever showed on the real dot, with its first time.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"== {f.split('/')[-1]} {d['engine']} refold={d.get('refold')} reclose={d.get('reclose')}")
    for key, c in d['cells'].items():
        if 'error' in c: print(' ', key, 'ERROR', c['error'][:160]); continue
        marks = {m['n']: m['t'] for m in c['marks']}
        rows = [r for r in c['rows'] if 'dots' in r and r['t'] >= -20]
        xs = sorted({x['x'] for r in rows for x in r['dots']})
        trans = next((r['t'] for r in rows for x in r['dots'] if not x['copy'] and any(a[0] == 'CSSTransition' for a in x['anims'])), None)
        out = []
        for xx in xs:
            ser = [(r['t'], max([x['model'] for x in r['dots'] if x['x'] == xx] or [0.0])) for r in rows]
            steps = sorted([(round(b[1]-a[1], 3), b[0]) for a, b in zip(ser, ser[1:])], key=lambda s: -abs(s[0]))[:2]
            out.append(f"x={xx} steps {steps}")
        reopen = marks.get('reopen')
        low = None
        if reopen is not None:
            after = [(r['t'], max([x['model'] for x in r['dots'] if x['x'] == 918] or [0.0])) for r in rows if r['t'] > reopen]
            low = min(after, key=lambda p: p[1]) if after else None
        print(f"  {key:22s} marks {marks} | {' | '.join(out)} | open place lowest after reopen {low} | transition on the real dot from {trans}")
