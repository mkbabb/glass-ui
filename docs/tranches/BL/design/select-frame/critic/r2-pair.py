import json,sys
d={}
for l in open(sys.argv[1]):
    if l[0]!='{': print(l); continue
    r=json.loads(l); d.setdefault((r['w'],r['h'],r['n'],r['p']),[]).append(r)
for k,v in d.items():
    print(k,' || '.join(f"{r.get('form')} {r.get('side')} {r.get('list')} t{r.get('trig')} seen {r.get('seen')} ch {r.get('chosen')} f{r.get('forms')} s{r.get('sides')} {r.get('focus')} {r.get('closed')} {r.get('back')} {r.get('error','')}" for r in v))
