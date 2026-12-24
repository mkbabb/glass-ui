import json,collections,re,sys
d=json.load(open(sys.argv[1]))['list']
R=[]
for x in d:
    bare=lambda s: not re.search(r'[.#][\w-]|data-slot',re.sub(r':(not|has)\([^)]*\)','',s))
    if bare(x['a']['s']) or bare(x['b']['s']): continue
    if 'forced-colors: active' in (x['a']['m']+x['b']['m']) and x['a']['m']!=x['b']['m'] and False: continue
    R.append(x)
print(len(R))
g=collections.defaultdict(list)
for x in R:
    a,b=x['a'],x['b']
    fa = a['f'],b['f']
    g[fa].append(x)
for k,v in sorted(g.items(),key=lambda t:t[0]):
    print('##',*k,len(v))
    for x in v: print('  ',x['a']['s'][:85],x['a']['m'][:45],'<>',x['b']['s'][:85],x['b']['m'][:45],'::','; '.join(f"{p}:{m[:22]}|{n[:22]}" for p,m,n in x['d'][:3]))
