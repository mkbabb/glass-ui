# tables.py: LANDING's two tables, from the readings.
import json,re,glob,os
F=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def rd(n):
    o={}
    for l in open(f"{F}/readings/{n}"):
        m=re.match(r"@mkbabb/glass-ui(\S*)\s+(\d+)\s",l)
        if m:o[m[1] or "/"]=int(m[2])
    return o
a,b=rd("payload-base.txt"),rd("payload-cure.txt"); B={k.replace("@mkbabb/glass-ui","") or "/":v for k,v in json.load(open(f"{F}/trees/t/scripts/data/payload.json")).items()}
rows=sorted(B,key=lambda k:-B[k]); cell=lambda k:f"`{k if k=='/' else k[1:]}` {a[k]:,} / {b[k]:,} / {B[k]:,}"
out="| entry: 11.4.0 / here / bound | | |\n| --- | --- | --- |\n"
for i in range(0,len(rows),3): out+="| "+" | ".join([cell(k) for k in rows[i:i+3]]+[""]*(3-len(rows[i:i+3])))+" |\n"
m="| site | ref | pin | at its pin | on this package | what it took |\n| --- | --- | --- | --- | --- | --- |\n"
order="atlas sci-grades sci-o95 value value-431 keyframes keyframes-kf662 fourier fourier-f62g daraksha gaggle-site gaggle-tranche-c hassio-master hassio-ui-w6 hassio-home-w7 hassio-core-w1b slides wedding wedding-refine speedtest parkway gregg".split()
took={"sci-grades":"atlas 8.0.0-rc.12 packed from its branch; the lock file is behind","sci-o95":"the same","fourier":"its own `packages/fourier` built first","fourier-f62g":"the same","value":"its library built first","value-431":"the same","hassio-master":"the `@source` lines its build prints, pasted","hassio-ui-w6":"the same","hassio-home-w7":"the same","hassio-core-w1b":"the same","wedding":"the page build only, without the two sync steps","wedding-refine":"the same"}
for n in order:
    t=open(f"{F}/readings/matrix/{n}.txt").read(); h=t.split("\n")[0].split(" | ")
    r=lambda w:(lambda x:f"passes, {x[2]} s" if x and x[1]=="0" else "FAILS")(re.search(w+r" exit (\d+) (\d+)s",t))
    m+=f"| {n} | {h[1]} | {h[2][4:]} | {r('pinned')} | {r('packed')} | {took.get(n,'')} |\n"
open(f"{F}/readings/table-bounds.md","w").write(out); open(f"{F}/readings/table-matrix.md","w").write(m)
print(m)
