#!/usr/bin/env python3
"""onbase.py: the lane's change, ahead..cure, carried onto the bare base (branch rel) as branch cure-rel, without a checkout."""
import re, subprocess, os
T="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/t"
def g(*a, inp=None, ok=False, env=None):
    r=subprocess.run(["git","-C",T,"-c","user.name=t","-c","user.email=t@t",*a],input=inp,capture_output=True,text=True,env={**os.environ,**(env or {})})
    if r.returncode and not ok: raise SystemExit(f"{a} {r.stderr[:800]}")
    return r.stdout
out=g("merge-tree","--write-tree","--merge-base=ahead","rel","cure",ok=True); tree=out.split("\n")[0]
conf=re.findall(r"(?m)^CONFLICT \(content\): Merge conflict in (.*)$",out)
other=[l for l in out.split("\n") if l.startswith("CONFLICT") and "content" not in l]
if other: raise SystemExit(other)
def cut(s,a,b): i=s.index(a); return s[:i]+s[s.index(b,i):]
R={
 "src/components/_shared/menu/menu.css":[lambda r,c:c],
 "src/styles/glass/dissolve.css":[lambda r,c:r[:r.index("        /* ── The ink (TR#30")]+c, lambda r,c:c],
 "src/styles/tokens/property-regs.css":[lambda r,c:r.replace("RIM+GLINT chromatic decoration","RIM's chromatic decoration").replace("chromatic rim+glint","chromatic rim"), lambda r,c:r[:r.index("/* The ink's blur peak")]],
 "src/styles/tokens/scroll-tokens.css":[lambda r,c:"    --top-layer-backdrop-blur: 7px;\n"],
 "tests-visual/button-glass.spec.ts":[lambda r,c:cut(r,"//   (c) GLEAM","//   (d) REFRACT"), lambda r,c:r[r.index('    test("(d) REFRACT'):]],
 "tests/styles/dissolve.test.ts":[lambda r,c:r.replace(', "--vap-ink-blur"',"")],
 "tests/styles/material-bound.test.ts":[lambda r,c:r],
}
env={"GIT_INDEX_FILE":T+"/.git/onbase-index"}; g("read-tree",tree,env=env)
for f in conf:
    s=g("show",f"{tree}:{f}"); fs=iter(R[f]); s=re.sub(r"(?ms)^<<<<<<< rel\n(.*?)^=======\n(.*?)^>>>>>>> cure\n",lambda m:next(fs)(m[1],m[2]),s)
    assert next(fs,None) is None and "<<<<<<<" not in s,f
    h=g("hash-object","-w","--stdin",inp=s).strip(); g("update-index","--cacheinfo",f"100644,{h},{f}",env=env)
t=g("write-tree",env=env).strip(); c=g("commit-tree",t,"-p","rel","-m","the lane on the base").strip(); g("update-ref","refs/heads/cure-rel",c); print(c[:9],len(conf),"files by hand")
