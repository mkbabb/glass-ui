import re
p="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1200/trees/t/CHANGELOG.md"; s=open(p).read()
i=s.index("\n## 11.5.0"); a,b=s[:i],s[i:]
def one(x,y):
    global a
    assert a.count(x)==1,(a.count(x),x); a=a.replace(x,y)
one("30,465 bytes gzipped, from 54,546","31,523 bytes gzipped, from 57,110 in 11.5.0"); one("loads 32,759 bytes of CSS, from 57,167","loads 34,253 bytes of CSS, from 61,008")
one("(`--font-sans`, `--font-weight-medium`, `--radius-button`)","(`--font-sans`, `--font-weight-medium`, `--radius-control`)")
for w in ("Changed","Removed"):
    for n in ("The focus ring, the Button and the Configurator","Scroll edges, the collapsing bar and the tab strip","Corners and the Chip"):
        h = n if w=="Changed" else {"The focus":"Names that did nothing","Scroll edg":"Scroll names that leave","Corners an":"Corner and Chip names that leave"}[n[:9 if n[0]=="T" else 10]]
        a=a.replace(f"\n### {w}\n",f"\n### {h}\n",1)
open(p,"w").write(a+b)
