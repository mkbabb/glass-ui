#!/usr/bin/env python3
"""folds.py: at every site's newest ref, the class each CollapsibleContent and AccordionContent takes, and every rule or test that
reads a state, a size, a place or a clip by that class: what sits one box in after 12.0.0."""
import re, subprocess
P = "/Users/mkbabb/Programming/"
REFS = [("atlas","u/o95-r13-latch-atlas"),("atlas","u/r13-k3-atlas"),("sci-report","u/school-grades-sci"),("sci-report","u/eddiediff-data"),("sci-report","u/o95-r13-latch-sci"),("value.js","origin/master"),("value.js","val-431"),("keyframes.js","origin/master"),("keyframes.js","kf662"),
 ("fourier-analysis","origin/master"),("fourier-analysis","f62g"),("daraksha","origin/master"),("gaggle","tranche-c"),("gaggle","site-r-w6"),("hassio-config","master"),("hassio-config","apx/union-w12"),("slides","npig"),("wedding","refine"),("speedtest","glass-10.1"),("parkway","npig/v3"),("gregg",None)]
SKIP = r"(^|/)(docs?|node_modules|dist|www|evidence|readings|captures?|custom_components|design|proto)/|\.min\.|\.md:|\.json:|\.map:|\.log:"
def g(repo, ref, *pat):
    a = ["git","-C",P+repo,"grep","-nI"] + (["--no-index"] if ref is None else []) + ["-P"] + [x for p in pat for x in ("-e",p)] + ([ref] if ref else []) + (["--","src"] if ref is None else [])
    return [l[len(ref)+1:] if ref else l for l in subprocess.run(a,capture_output=True,text=True,errors="replace").stdout.splitlines() if not re.search(SKIP,l.split(":",3)[1 if ref else 0]+":")]
for repo, ref in REFS:
    sha = subprocess.run(["git","-C",P+repo,"rev-parse","--short",ref],capture_output=True,text=True).stdout.strip() if ref else "tree"
    print(f"== {repo} {ref} {sha}"); cls = set()
    for l in g(repo, ref, r"(Collapsible|Accordion)Content\b"):
        f, n, _ = l.split(":",2)
        if re.search(r"import |from ",l): continue
        src = subprocess.run(["git","-C",P+repo,"show",f"{ref}:{f}"],capture_output=True,text=True).stdout if ref else open(P+repo+"/"+f).read()
        part = " ".join(src.split("\n")[int(n)-1:int(n)+7]); m = re.search(r"(?:Collapsible|Accordion)Content\b(.*?)(?:>|\)\s*=>)",part)
        c = re.search(r"class(?:Name)?\s*[=:]\s*[\"'`]([^\"'`]*)",m[1]) if m else None
        if "</" in l and "<Coll" not in l and "<Acc" not in l: continue
        print(f"  {f}:{n}  {c[1] if c else '-'}{'  [force]' if m and re.search('force.?[mM]ount',m[1]) else ''}")
        if c: cls |= {x for x in c[1].split() if re.fullmatch(r"[a-z][\w-]*",x) and ("-" in x or "_" in x)}
    if cls:
        for l in g(repo, ref, *[rf"\.{re.escape(x)}[^a-zA-Z0-9_-]" for x in cls]): print("     >", l.strip()[:190])
