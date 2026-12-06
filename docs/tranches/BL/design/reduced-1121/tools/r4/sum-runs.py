# sum-runs.py <json>... (round 4, from round 3's): the run cells, base against cure, each scheme and motion. Round 4 adds,
# for a named card, its two pictures' opacity ends, blend and the worst |old + new - 1| over the frames that show both.
import json, sys
def span(rows, get):
    """first->last, frames strictly between first change and settle, ms from first change to settle."""
    vals = [(r['t'], get(r['v'])) for r in rows]
    vals = [(t, v) for t, v in vals if v is not None]
    if not vals: return 'absent'
    first, last = vals[0][1], vals[-1][1]
    ch = [i for i in range(1, len(vals)) if vals[i][1] != vals[i-1][1]]
    if not ch: return f'{first} throughout'
    a, b = ch[0], ch[-1]
    return f'{first}->{last} mid={b-a} ms={vals[b][0]-vals[a-1][0]:.0f}'
def kf(r):
    act = [x['v'] for x in r['rows'] if x['v']['active']]
    if not act: return 'no transition seen'
    olds = [float(v['old']['opacity']) for v in act if v['old']]
    news = [float(v['new']['opacity']) for v in act if v['new']]
    blend = sorted({v['old']['mix-blend-mode'] for v in act if v['old']})
    sums = [o + n for o, n in zip(olds, news)]
    css = sorted({(a['name'], a['pseudo'].replace('::view-transition-', ''), a['duration']) for v in act for a in v['anims']})
    return f"old {olds[0]:.2f}->{olds[-1]:.2f} (min {min(olds):.2f}) blend={','.join(blend)} max(old+new)={max(sums):.3f} finished={r['finishedAt']}ms anims={css}"
def named(r):
    act = [x for x in r['rows'] if x['v']['active']]
    if not act: return f"no transition seen, finished={r['finishedAt']}ms"
    co = [x for x in act if x['v']['cardOld'] and x['v'].get('cardGroup') and x['v']['cardGroup']['width'] not in ('auto', '')]
    shown = [x for x in co if float(x['v']['cardOld']['opacity']) > 0.99]
    css = sorted({(a['name'], a['pseudo'].replace('::view-transition-', ''), a['duration']) for x in act for a in x['v']['anims']})
    both = [x['v'] for x in co if x['v']['cardNew']]
    pair = ''
    if both:
        o = [float(v['cardOld']['opacity']) for v in both]; n = [float(v['cardNew']['opacity']) for v in both]
        blend = sorted({v['cardOld']['mix-blend-mode'] for v in both})
        pair = f" card old {o[0]:.2f}->{o[-1]:.2f} new {n[0]:.2f}->{n[-1]:.2f} blend={','.join(blend)} worst|sum-1|={max(abs(a + b - 1) for a, b in zip(o, n)):.3f} over {len(both)} frames;"
    return f"active {len(act)} frames, card's group made and its old image at 1 in {len(shown)} frames over {(shown[-1]['t']-shown[0]['t']) if shown else 0:.0f} ms;{pair} finished={r['finishedAt']}ms anims={css}"
def bare(r):
    act = [x for x in r['rows'] if x['v']['active']]
    if not act: return f"no transition seen, finished={r['finishedAt']}ms"
    olds = [float(x['v']['rootOld']['opacity']) for x in act if x['v']['rootOld']]
    css = sorted({(a['name'], a['pseudo'].replace('::view-transition-', ''), a['duration']) for x in act for a in x['v']['anims']})
    return f"active {len(act)} frames, root old {olds[0]:.2f}->{olds[-1]:.2f}, finished={r['finishedAt']}ms anims={css}"
def fade(r):
    out = []
    for ph in ('enter', 'leave'):
        for k in ('cs', 'ii', 'mr', 'plain'):
            out.append(f"{ph}.{k}: {span(r[ph], lambda v: None if v[k] is None else round(float(v[k]['opacity']), 3))}")
    return '\n      '.join(out)
def out(r):
    return '; '.join(f"{k}: {span(r['rows'], lambda v, k=k: None if v[k] is None else round(float(v[k]), 3))}" for k in ('stays', 'leaves'))
for path in sys.argv[1:]:
    d = json.load(open(path)); print(f"== {path}: {d['engine']} {d['version']}")
    keys = sorted(d['cells'])
    for k in keys:
        c = d['cells'][k]; cell = k.split('|')[0]
        if 'error' in c: print(f"  {k}: ERROR {c['error'][:160]}"); continue
        r = c.get('run')
        if r is None: continue
        f = {'c2-kf': kf, 'c2-fade': fade, 'c2-named': named, 'c2-route': named, 'c2-out': out, 'route-bare': bare}[cell]
        print(f"  {k}: {f(r)}")
