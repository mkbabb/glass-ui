# sum-c16w.py (the round-16 critic) <file.json>...: for probe-c16w.mjs, per cell, the real dot's inline and computed
# filter in the frame before the page's write, each frame from the write to 300 ms, and in the last row read (about
# 1.5 s after the fold); and whether the page's write is still in the dot's style at the end.
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"== {f.split('/')[-1]} {d['engine']} writeAt={d.get('writeAt')} write={d.get('write')} refold={d.get('refold')}")
    for key, c in d['cells'].items():
        if 'error' in c: print(' ', key, 'ERROR', c['error'][:160]); continue
        marks = {m['n']: m['t'] for m in c['marks']}
        rows = [r for r in c['rows'] if 'dots' in r]
        real = lambda r: next((x for x in r['dots'] if not x['copy']), None)
        w = marks.get('write')
        print(f"  {key} marks {marks}")
        for r in rows:
            x = real(r)
            if not x: continue
            if r['t'] < -20 or (r['t'] > 300 and r is not rows[-1]): continue
            print(f"     {r['t']:8.1f} model {x['model']:.3f} filter {x['filter']!r:40s} inline {x['inline'] or '-'!r}")
        last = real(rows[-1]) if rows else None
        kept = last and last['inline'] == d.get('write')
        print(f"     the page's write in the dot's style at the end ({rows[-1]['t'] if rows else None} ms): {'yes' if kept else 'NO'}")
