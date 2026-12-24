"""table.py: fills LANDING.md's witness section from the readings, so no count is typed by hand."""
import json,os,re,sys
F='/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-libminor/w/defaults/'
G=[('weight','every text role, Metric'),('status','StatusDot beside focal ink'),('enter','one motion, lands once; Reduce Motion'),('overlay','Dialog, Popover, menu, Toast, hint; Reduce Motion'),('hold','E-3, the place in a layout move; Reduce Motion'),('commit','E-2 with mount and arrival; 1440'),('fling','E-4 with the landing clause; 1440'),('throws','E-4, a hard throw at a near rest, and one let go at the last rest or past it: tabs, sortable row, Sheet; 1440'),('motion','G-2, G-3, G-5, E-9; 1440'),('press',"one writer's mark, pointer and key; 1440"),('parts','where a press lands, ten parts; 1440'),('bound','a NumberField at its bound, reaching it, in a disabled fieldset, a release the page stops; 1440'),('roots','E-1, runtime'),('rest',"E-12's rest arm; 1440"),('fields','G12'),('states','G4, G5 and G6'),('easing','G9, K1'),('config','O-210'),('route','O-228, O-242, O-249: seven crossings, and a second begun before the first ends'),('place',"the leaving card's painted place, with the helper and without, both writing directions"),('fade','a crossing under Reduce Motion; 1440')]
def n(labels,e,g):
    for l in labels:
        p=f'{F}readings/{l}/{e}-{g}.json'
        if os.path.exists(p): r=json.load(open(p)); return sum(1 for v in r.values() if v['ok']),len(r)
    return None
rows=[]
for g,t in G:
    c=[n(l,e,g) for l,e in ((['base4','base3','base'],'chromium'),(['cure5'],'chromium'),(['merged6'],'chromium'),(['base4'],'webkit'),(['cure5','cure4'],'webkit'),(['merged5','merged'],'webkit'))]
    rows.append(f"| {g} | {t} | {c[1][1]} | "+' | '.join(str(x[0]) if x and x[1]==c[1][1] else (f'{x[0]} of {x[1]}' if x else 'not run') for x in c)+' |')
t=open(F+'harness/rest.md.txt').read().replace('@@TABLE@@','\n'.join(rows)).replace('@@WEBKIT@@',open(F+"harness/webkit.md.txt").read().strip())
s=open(F+'LANDING.md').read(); i=s.index('@@REST@@') if '@@REST@@' in s else s.index('## The witness'); open(F+'LANDING.md','w').write(s[:i].rstrip()+'\n\n'+t); print('\n'.join(rows))
