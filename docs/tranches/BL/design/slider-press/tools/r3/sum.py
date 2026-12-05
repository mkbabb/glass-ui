# sum.py <readings.json>: one line per reading of the round 3 probe.
import json, sys
rows = json.load(open(sys.argv[1]))
def short(v):
    if isinstance(v, str): return v.replace("oklab(", "ok(")[:44]
    return v
for r in rows:
    k = f"{r.get('label')} {r.get('scheme')} {r.get('motion','-')[:4]} {r['cell']}"
    if 'error' in r: print(k, "ERROR", r['error'][:160]); continue
    c = r['cell']
    if c in ('ink', 'vert'):
        print(k, f"held={r['heldFrames']}/{r['frames']} runs={[ (short(x['v']), x['n']) for x in r['runs']] if isinstance(r['runs'], list) else r['runs']} between={r['between']} in={r['stepIn']} out={r['stepOut']} tf={r['transforms']} fillBgs={r['fillBgs']} endHeld={r['maxEndOffHeld']} cross={r['maxCrossOff']}" + (f" painted held={r['painted']['dHeld']} after={r['painted']['dAfter']}" if 'painted' in r else ''))
    elif c == 'range':
        print(k, [ (e['end'], e['heldFrames'], short(e['heldInk']), e['afterEqualsRest'], e['transforms'], e['maxEndOffHeld']) for e in r['ends']])
    elif c == 'disabled':
        print(k, f"d active={r['d']['active']} held={r['d']['heldFrames']} runs={len(r['d']['runs']) if isinstance(r['d']['runs'], list) else r['d']['runs']} painted={r['d']['painted']} tf={r['d']['transforms']} | m held={r['m']['heldFrames']} afterRest={r['m']['afterEqualsRest']} state={r['m']['state']}")
    elif c == 'thumbs':
        for n in ['p','v','g','t','i']:
            t = r[n]
            print(k, n, f"thumbStep={t['thumbStep']} fillStep={t['fillStep']} seam rest/held/after={t['rest']['seam']}/{t['held']['seam']}/{t['after']['seam']} thumbAfter={t['thumbAfter']} fillAfter={t['fillAfter']} ownBgKept={t['ownBackgroundKept']} img={t['rest']['thumbImage'][:40]} plate held={short(t['held']['thumbPlate'])} paint {t['rest']['thumbPaint']}->{t['held']['thumbPaint']}")
    elif c == 'seamfilm':
        print(k, f"frames={r['frames']} held={r['heldFrames']} platesEqual={r['platesEqualEveryFrame']} ({r['platesUnequalFrames']} unequal) plateValues={r['plateValues']} seamMax all/held={r['seamMaxAll']}/{r['seamMaxHeld']} rest={r['seamRest']} after={r['seamAfter']}")
    elif c == 'right':
        print(k, f"held={r['heldFrames']} runs={len(r['runs']) if isinstance(r['runs'], list) else r['runs']} afterRest={r['afterEqualsRest']} at2000={r['heldAt2000']} afterClick={r['heldAfterLeftClick']}")
    elif c in ('ctrl', 'ctrlCancel'):
        print(k, f"down={r['down']['held']} at500={r['at500']['held']} inkBack={r['inkBack']} ev={r['events']}")
    elif c == 'tint':
        print(k, f"clock={r['clock']} between={r['between']}")
    elif c == 'mixink':
        print(k, f"crashed={r['crashed']}", {n: (r[n] if isinstance(r.get(n), str) else (r[n].get('alive'), short(r[n].get('held', {}).get('fillPlate', '')) if isinstance(r[n].get('held'), dict) else r[n])) for n in ['p','v','t','r'] if n in r})
    elif c == 'touch':
        s, t, sl = r['swipe'], r['tap'], r['slide']
        print(k, f"swipe scrolled={s['scrolled']} held={s['heldFrames']} runs={len(s['runs']) if isinstance(s['runs'], list) else s['runs']} log={s['log']} | tap held={t['heldFrames']} runs={len(t['runs']) if isinstance(t['runs'], list) else t['runs']} afterRest={t['afterEqualsRest']} log={t['log']} | still={sl['still']} sliding={sl['sliding']['held']},{short(sl['sliding']['ink'])} afterRest={sl['afterEqualsRest']} end={sl['maxEndOffHeld']}")
    elif c == 'forced':
        for n in ['p','v']:
            f = r[n]
            print(k, n, f"fill rest/held={f['rest']['fill']}/{f['held']['fill']} fillPlate held={f['held']['fillPlate']} before={f['held']['fillBefore']} thumb held={f['held']['thumb']} thumbPlate={f['held']['thumbPlate']} fillStep={f['fillStep']} thumbStep={f['thumbStep']}")
    else:
        print(k, json.dumps(r)[:200])
