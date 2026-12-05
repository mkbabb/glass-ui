# sum-c16w2.py (the round-16 critic) <file.json>...: for probe-c16w.mjs, one line per cell: when the page wrote, the
# real dot's own and computed filter in the last row read, and the first row in which the computed filter shows the
# page's value (with the row before it).
import json, sys
for f in sys.argv[1:]:
    d = json.load(open(f))
    print(f"== {f.split('/')[-1]} {d['engine']} writeAt={d.get('writeAt')} refold={d.get('refold')}")
    for key, c in d['cells'].items():
        if 'error' in c: print(' ', key, 'ERROR', c['error'][:120]); continue
        marks = {m['n']: m['t'] for m in c['marks']}
        rows = [r for r in c['rows'] if 'dots' in r]
        real = lambda r: next((x for x in r['dots'] if not x['copy']), None)
        last = real(rows[-1])
        shown = next(((i, r) for i, r in enumerate(rows) if real(r) and 'brightness(0.5)' in real(r)['filter'] and r['t'] > 0), None)
        s = '-'
        if shown:
            i, r = shown
            prev = real(rows[i - 1])
            s = f"{r['t']} ms ({prev['filter']} -> {real(r)['filter']})"
        print(f"  {key:18s} write {marks.get('write')} | end ({rows[-1]['t']} ms): own {last['inline'] or '-'!r} computed {last['filter']!r} | the page's value first shows: {s}")
