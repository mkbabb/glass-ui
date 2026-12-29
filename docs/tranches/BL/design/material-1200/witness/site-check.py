#!/usr/bin/env python3
"""site-check.py: every `file` (line) in SITES.md, read at the ref; the quoted code beside it has to be on that line."""
import re,subprocess
P="/Users/mkbabb/Programming/"
REF={"atlas":[("atlas","u/r13-m-atlas"),("atlas","u/o95-r13-latch-atlas")],"sci-report":[("sci-report","u/school-grades-p3"),("sci-report","u/o95-r13-latch-sci")],"value.js":[("value.js","origin/master"),("value.js","val-431")],"keyframes.js":[("keyframes.js","origin/master"),("keyframes.js","kf662")],"fourier-analysis":[("fourier-analysis","f62g")],"daraksha":[("daraksha","origin/master")],"gaggle":[("gaggle","site-r-w6")],"Home Assistant":[("hassio-config","apx/regain-restore"),("hassio-config","master")],"slides":[("slides","npig")],"the invitation":[("wedding","refine"),("wedding","notes-1223")],"speedtest":[("speedtest","glass-10.1")],"parkway":[("parkway","npig/v3")],"gregg":[("gregg",None)]}
bad=0;n=0
for sec in open("SITES.md").read().split("\n---\n")[1:]:
    name=re.search(r"^## (.*)$",sec,re.M)[1]
    if name not in REF: print("no ref to read:",name); continue
    for repo,ref in REF[name]:
        def show(f):
            if ref is None: return open(P+repo+"/"+f).read().splitlines()
            r=subprocess.run(["git","-C",P+repo,"show",f"{ref}:{f}"],capture_output=True,text=True); return r.stdout.splitlines() if r.returncode==0 else None
        cur=None
        for line in sec.splitlines():
            toks=re.findall(r"`([^`]+)`|\((\d+)\)",line); pend=[]
            for i,(code,num) in enumerate(toks):
                if code and re.search(r"^[\w./-]+\.(css|ts|vue|mjs|tsx)$",code):
                    if code=="MorphShapePreview.vue": code="web/src/components/morph/"+code
                    if code=="popup.css": continue
                    cur=code; continue
                if num and cur:
                    ls=show(cur); n+=1
                    if ls is None: print("NOFILE",name,ref,cur); bad+=1; continue
                    text=ls[int(num)-1] if int(num)<=len(ls) else "<past the end>"
                    near=[c for c,_ in toks[i+1:i+2] if c] or [c for c,_ in toks[max(0,i-1):i] if c]
                    ok=any(re.sub(r"\s+"," ",c).rstrip(";,") in re.sub(r"\s+"," ",text) for c in near)
                    if not ok: print(f"{name} {ref} {cur}:{num} | {text.strip()[:110]} | beside {near}")
print(n,"line numbers read,",bad,"files missing")
