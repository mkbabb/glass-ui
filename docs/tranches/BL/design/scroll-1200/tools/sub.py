"""sub(path, (old, new), ...): each old text occurs exactly once."""
def sub(p,*prs):
    s=open(p).read()
    for a,b in prs:
        assert s.count(a)==1,(p,s.count(a),a[:90])
        s=s.replace(a,b)
    open(p,'w').write(s)
