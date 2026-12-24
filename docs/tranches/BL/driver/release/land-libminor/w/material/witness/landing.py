import json,os,subprocess,time,re
F='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/material'; T=F+'/trees/mm'
def rows(l):
    d=f'{F}/readings/{l}'; o=[]
    # A later partial run (rows-r2.json) replaces the cells it read again.
    key=lambda r: tuple(str(r.get(k)) for k in('gate','theme','width','scene','ground','p','w','key'))
    for f in ('rows.json','rows-r2.json','rows-r3.json','rows-r3-field.json'):
        if os.path.exists(d+'/'+f):
            n=json.load(open(d+'/'+f)); again={key(r) for r in n}; o=[r for r in o if key(r) not in again]+n
    return o
def tally(l):
    o={}
    for r in rows(l):
        k=o.setdefault(r['gate'],[0,0,0]); k[2 if r['pass'] is None else 0 if r['pass'] else 1]+=1
    return o
cols=['base-chromium','cure-chromium','base-webkit','cure-webkit']; T4=[tally(c) for c in cols]
gates=[]
for t in T4:
    for g in t:
        if g not in gates: gates.append(g)
def cell(t,g):
    if not t: return 'NOT RUN'
    if g not in t: return 'not in this run'
    a,b,c=t[g]; return f'{a} pass, {b} fail'+(f', {c} read' if c else '')
tab='| gate | '+' | '.join(cols)+' |\n|---|---|---|---|---|\n'+'\n'.join('| `'+g+'` | '+' | '.join(cell(t,g) for t in T4)+' |' for g in gates)
st=lambda p: time.strftime('%Y-%m-%d %H:%M:%S',time.localtime(os.path.getmtime(p)))
fs=['cure.patch']+['rows/'+x for x in sorted(os.listdir(F+'/rows'))]+['CHANGELOG-SECTION.md','SITES.md']+['readings/'+x for x in sorted(os.listdir(F+'/readings')) if not os.path.isdir(F+'/readings/'+x)]+['captures/before','captures/after']
times='\n'.join(f'| `{x}` | {st(F+"/"+x)} | {os.path.getsize(F+"/"+x) if os.path.isfile(F+"/"+x) else "folder"} |' for x in fs)
r4=[('base','chromium',''),('cure','chromium',''),('base','webkit',''),('cure','webkit',''),('base','webkit','-2370'),('cure','webkit','-2370')]
def r4t(l,e,x):
    p=f'{F}/readings/{l}-{e}/rows-r4{x}.json'
    if not os.path.exists(p): return {}
    o={}
    for r in json.load(open(p)): k=o.setdefault(r['gate'],[0,0,0]); k[2 if r['pass'] is None else 0 if r['pass'] else 1]+=1
    return o
R=[r4t(*c) for c in r4]; G4=[]
for t in R:
    for g in t:
        if g not in G4: G4.append(g)
name=lambda c: ('11.4.0' if c[0]=='base' else 'patch')+', '+('Chromium' if c[1]=='chromium' else 'WebKit '+(c[2][1:] or '2311'))
tab4='| gate | '+' | '.join(map(name,r4))+' |\n|'+'---|'*7+'\n'+'\n'.join('| `'+g+'` | '+' | '.join(cell(t,g) for t in R)+' |' for g in G4)
t=open(F+'/witness/LANDING.tpl.md').read()
open(F+'/LANDING.md','w').write(t.replace('@@TALLY@@',tab).replace('@@R4@@',tab4).replace('@@TIMES@@',times).replace('@@NOW@@',time.strftime('%Y-%m-%d %H:%M %Z')))
