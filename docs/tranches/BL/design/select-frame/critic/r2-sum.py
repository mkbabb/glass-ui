import json,sys
for l in open(sys.argv[1]):
    if not l.startswith('{'): print(l[:200]); continue
    r=json.loads(l); a=r.get('at') or {}; z=r.get('after') or {}
    print(f"{r['cell']:34}{a.get('side','-'):7}{a.get('form') or '.':7}list {a.get('list',{}).get('t')}..{a.get('list',{}).get('b')} trig {a.get('trig')} frac {a.get('frac')} ch {a.get('chosen')} sides {r.get('sides')} mv {r.get('moved')} open {z.get('open')} foc {z.get('focus')} val {z.get('value')} sw {r.get('swipe')} {r.get('focused','')} {r.get('error','')} {r.get('errors','')} {r.get('tap','')}")
