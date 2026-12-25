# cited15.py <drafts.md>: MEASURE-15 part M, the census of the drafts. For each step-10 draft, every `path:line` it cites is
# printed as it reads at the site's ref of the day (git show; gregg's working tree), and at each site three greps: shape="pill",
# `box-shadow` within the rule of a `.glass-dock` root (RU-464), and the names the redesign removes. Read only.
import re, subprocess, sys, os
P=os.path.expanduser("~/Programming")
S={"atlas":[("atlas","u/o95-r12-atlas"),("sci-report","u/school-grades-sci"),("sci-report","u/o95-r12-sci")],"fourier":[("fourier-analysis","origin/f62g"),("fourier-analysis","origin/master")],"Home Assistant":[("hassio-config","design/real-card"),("hassio-config","master")],"speedtest":[("speedtest","glass-10.1")],"gregg":[("gregg",None)],"value.js":[("value.js","origin/val-431"),("value.js","origin/master")],"daraksha":[("daraksha","origin/master"),("daraksha","origin/ship-1204")],"slides":[("slides","npig")],"keyframes":[("keyframes.js","origin/kf662"),("keyframes.js","origin/master")],"gaggle, the report":[("gaggle","site-r-w6")],"gaggle, the dashboard":[("gaggle","tranche-c")],"the invitation":[("wedding","gallery-paper-1219"),("wedding","notes-1223")],"parkway":[("parkway","npig/v3")]}
def git(r,*a): return subprocess.run(["git","-C",f"{P}/{r}",*a],capture_output=True,text=True,errors="replace").stdout
def files(r,ref):
    if ref: return [f for f in git(r,"ls-tree","-r","--name-only",ref).splitlines() if "node_modules/" not in f and "dist/" not in f]
    out=[]
    for d,ds,fs in os.walk(f"{P}/{r}"):
        ds[:]=[x for x in ds if x not in("node_modules","dist",".git",".cache")]; out+=[os.path.relpath(os.path.join(d,f),f"{P}/{r}") for f in fs]
    return out
def text(r,ref,f): return git(r,"show",f"{ref}:{f}") if ref else open(f"{P}/{r}/{f}",errors="replace").read()
t=open(sys.argv[1]).read(); t=t[t.index("## The step-10 messages"):]
secs=re.split(r"^#### ",t,flags=re.M)[1:]
secs.append("parkway\n")
for s in secs:
    head,body=s.split("\n",1); key=next((k for k in S if head.startswith(k)),None)
    if not key: print("==",head,": no tree read"); continue
    cites=[]; last=None
    for m in re.finditer(r"`([^`\s]*?)(?::(\d+)(?:-(\d+))?)`|(?:lines? )(\d+)(?: (?:to|and) (\d+))?",body):
        if m[2]:
            if m[1]: last=m[1]
            cites.append((last,int(m[2]),int(m[3] or m[2])))
    print("==",head,f"({len(cites)} cited)")
    for r,ref in S[key]:
        fs=files(r,ref); print(f"-- {r} {ref or 'working tree'} {git(r,'log','-1','--format=%h %cs',ref).strip() if ref else ''}")
        for f,a,b in cites:
            c=[x for x in fs if x.endswith("/"+f) or x==f]
            if not c: print(f"   {f}:{a} not in this tree"); continue
            for x in c[:2]:
                L=text(r,ref,x).splitlines(); seg=" / ".join(l.strip() for l in L[a-1:min(b,a+2)])
                print(f"   {x}:{a}{'-'+str(b) if b!=a else ''}: {seg[:230]}")
        code=[x for x in fs if re.search(r"\.(vue|ts|tsx|css|js)$",x) and not re.search(r"tranches/|archive/|chunks/|\.min\.|public/|vendor/",x)]
        if ref:
            g=lambda rx:[l.split(":",1)[1] for l in git(r,"grep","-nIE",rx,ref,"--","*.vue","*.ts","*.css").splitlines() if not re.search(r"tranches/|archive/|chunks/|dist/|node_modules/|/public/",l)]
        else:
            def g(rx): return [f"{x}:{i}:{l}" for x in code for i,l in enumerate(text(r,ref,x).splitlines(),1) if re.search(rx,l)]
        for name,rx in (("pill","shape=\"pill\"|shape: *[\"']pill"),("removed names","useDockSearch|#search\\b|graspHeld|DockBackgroundToggle|--dock-search-field-gap|--dock-cap-cut|--dock-control-safe-inset")):
            h=g(rx); print(f"   {name}: {len(h)}"); [print("      "+x[:190]) for x in h[:24]]
        for x in code:
            if not x.endswith((".vue",".css",".ts")): continue
            s2=text(r,ref,x) if (not ref or "dock" in x.lower() or x.endswith(".css")) else ""
            for m in re.finditer(r"([^{};]*\.(?:glass-dock|dock-glass)[^{};]*)\{([^{}]*box-shadow\s*:[^;}]*)",s2):
                print(f"   root shadow {x}:{s2[:m.start(2)].count(chr(10))+1}: {' '.join(m[1].split())[-90:]} {{ {re.search('box-shadow[^;]*',m[2])[0][:90]}")
