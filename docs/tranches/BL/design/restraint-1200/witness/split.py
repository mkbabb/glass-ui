#!/usr/bin/env python3
"""split.py <base branch> <final branch> <branch out>: one commit a row from the lane's whole change, a hunk at a time."""
import re, subprocess, sys
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/t"
base, final, out = sys.argv[1:4]
def g(*a, inp=None, ok=False):
    r=subprocess.run(["git","-C",T,"-c","user.name=t","-c","user.email=t@t",*a],input=inp,capture_output=True,text=True)
    if r.returncode and not ok: sys.exit(f"{a}\n{r.stderr[:1500]}")
    return r
SPEC=re.compile(r"specular|gleam|mouse-[xy]|state light",re.I); ENT=re.compile(r"blur|stretch|enter-|cel-|is-cel|glass-reveal|vap-|filter|liquid-enter|dissolve|slide",re.I)
HGT=re.compile(r"disclosure|collapsible|accordion|configurator-layer|reka-",re.I); PRS=re.compile(r"press|squish|scale|hover|active",re.I)
def row(f,h):
    ch="\n".join(l for l in h.split("\n") if l[:1] in "+-")
    if f in ("MIGRATION.md","CHANGELOG.md","DESIGN.md","scripts/data/surface.json",".published-roster") or f.endswith("README.md"): return 9
    if f.startswith(("tests/","tests-visual/")): return 8
    if re.search(r"disclosure/|collapsible/|accordion/|ConfiguratorLayer|StoryCode",f): return 7
    if re.search(r"specular|Specular",f): return 1
    if "corner" in ch and "dissolve" in f: return 2
    if re.search(r"liquid-enter|reveal\.css|dissolve|animations\.css|scroll-tokens",f): return 4
    if re.search(r"rim\.css|a11y-fallback|material\.css|styles/index\.css|composables/glass",f): return 1
    if re.search(r"button/|card/|chip/|timeline/|easing/|dialog/|sortable|menu\.css|btn\.css|base\.css|scale-paper|useLiquidPress|engage",f):
        return 1 if SPEC.search(ch) and not PRS.search(ch) else 2
    if SPEC.search(ch): return 1
    if HGT.search(ch) and not PRS.search(ch): return 7
    if ENT.search(ch) and not re.search(r"press|squish|scale-(hover|press)",ch): return 4
    return 2
NAMES={1:"1-specular",2:"2-press-hover-tone",4:"4-entrances",7:"7-height-engine",8:"8-tests",9:"9-docs-and-records"}
d=g("diff","-U1","--no-renames","--no-color",base,final).stdout
buckets={k:[] for k in NAMES}
for part in re.split(r"(?m)^(?=diff --git )",d):
    if not part.strip(): continue
    f=re.search(r"^diff --git a/(\S+)",part)[1]; i=part.find("\n@@")
    if i<0: buckets[row(f,part)].append(part); continue
    head,body=part[:i+1],part[i+1:]
    hs=re.split(r"(?m)^(?=@@ )",body); hs=[h for h in hs if h]
    if "new file" in head or "deleted file" in head: buckets[row(f,body)].append(part); continue
    by={}
    for h in hs: by.setdefault(row(f,h),[]).append(h)
    for k,v in by.items(): buckets[k].append(head+"".join(v))
g("branch","-f",out,base); idx=T+"/.git/split-index"
import os; os.environ["GIT_INDEX_FILE"]=idx; g("read-tree",base); parent=g("rev-parse",base).stdout.strip()
for k,name in NAMES.items():
    r=g("apply","--cached","--recount","--unidiff-zero" if False else "-C1","-",inp="".join(buckets[k]),ok=True)
    if r.returncode: sys.exit(f"{name}: {r.stderr[:1500]}")
    tree=g("write-tree").stdout.strip(); parent=g("commit-tree",tree,"-p",parent,"-m",name).stdout.strip(); print(name,parent[:9],sum(b.count("\n@@") for b in buckets[k]))
g("update-ref",f"refs/heads/{out}",parent)
print("same tree" if g("rev-parse",f"{out}^{{tree}}").stdout==g("rev-parse",f"{final}^{{tree}}").stdout else "TREES DIFFER")
