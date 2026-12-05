# sum-c16s.py (the round-16 critic) <file.json>...: for probe-c16s.mjs, per tree, the root's inline and computed
# box-shadow before the fold, in its task, in each frame read, and in the last row (about 1.2 s after), with the
# plate copies' shadows.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"== {f.split('/')[-1]} {d['engine']} {d['version']}")
    for tree, c in d['cells'].items():
        if 'error' in c: print(' ', tree, 'ERROR', c['error'][:160]); continue
        print(f"  {tree} (the page's own: {c['shadow']})")
        t0 = c['rows'][0]['t']
        for r in c['rows']:
            cp = '; '.join(f"{k}:{s}" for k, s, _ in r['copies']) or '-'
            print(f"     {r.get('n', ''):14s} {r['t'] - t0:7.1f} inline {r['inline'] or '-'!r:34s} computed {r['computed']!r:52s} copies {cp[:220]}")
        last = c['rows'][-1]
        own = c['rows'][0]['inline']
        print(f"     the page's own shadow (as the root's style serialises it before the fold) in the root's style at the end: {'yes' if last['inline'] == own else 'NO'}")
