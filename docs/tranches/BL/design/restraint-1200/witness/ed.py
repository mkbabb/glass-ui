import sys,os
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/t/"
def ed(p,*prs):
    s=open(T+p).read()
    for i,(a,b) in enumerate(prs):
        n=s.count(a)
        if n!=1: print("!!",p,i,n,repr(a[:80])); continue
        s=s.replace(a,b)
    open(T+p,"w").write(s)
def cut(p,a,b,new="",incl_end=False):
    "replace from first a up to next b"
    s=open(T+p).read(); i=s.find(a)
    if i<0: print("!! cut",p,repr(a[:60])); return
    j=s.find(b,i+len(a))
    if j<0: print("!! cut end",p,repr(b[:60])); return
    if incl_end: j+=len(b)
    open(T+p,"w").write(s[:i]+new+s[j:])
