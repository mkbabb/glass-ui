# sum-c15.py (the round-15 critic) <file.json>...: per cell, each frame's dots (x:model, copy marked *, the real dot's
# computed and inline filter and its animations), the marks; then per place (x), the series and its largest step.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"== {f.split('/')[-1]} {d['engine']} refold={d.get('refold')} reclose={d.get('reclose')}")
    for key, c in d['cells'].items():
        if 'error' in c: print(key, 'ERROR', c['error'][:200]); continue
        print(f"-- {key} marks {c['marks']}")
        places = {}
        prev_t = None
        for r in c['rows']:
            if 'err' in r: print('  err', r['err'][:100]); continue
            dots = r['dots']
            real = next((x for x in dots if not x['copy']), None)
            s = ' '.join(f"{'*' if x['copy'] else ''}{x['x']}:{x['model']}" for x in dots)
            extra = f" | f={real['filter']} i={real['inline'] or '-'} a={real['anims']}" if real else ''
            if r['t'] >= -20 and r['t'] <= 420: print(f"  {r['t']:7.1f} {s}{extra}")
            # per place: the max over dots at that x (a copy and the real dot never share a place)
            seen = {}
            for x in dots: seen[x['x']] = max(seen.get(x['x'], 0), x['model'])
            for xx in set(list(places.keys()) + list(seen.keys())):
                places.setdefault(xx, []).append((r['t'], seen.get(xx, 0.0)))
        for xx, ser in sorted(places.items()):
            ser = [p for p in ser if p[0] >= -20]
            steps = [(round(b[1]-a[1],3), b[0]) for a, b in zip(ser, ser[1:])]
            big = sorted(steps, key=lambda s: -abs(s[0]))[:3]
            print(f"   place x={xx}: largest steps (step, t) {big}")
