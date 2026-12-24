# A replace that must match exactly once (or n times). Used by the row edits.
import re,pathlib,json,os
R=pathlib.Path(os.environ["T"])
def sub(p,a,b,n=1):
    f=R/p; s=f.read_text(); assert s.count(a)==n,(p,a[:80],s.count(a)); f.write_text(s.replace(a,b))
def rx(p,a,b,n=1,flags=re.S):
    f=R/p; s=f.read_text(); s,c=re.subn(a,b,s,flags=flags); assert c==n,(p,a[:80],c); f.write_text(s)
def cut(p,a,b,to=""):
    f=R/p; s=f.read_text(); i=s.index(a); j=s.index(b,i+1); f.write_text(s[:i]+to+s[j:])
