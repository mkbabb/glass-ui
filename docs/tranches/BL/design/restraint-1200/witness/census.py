#!/usr/bin/env python3
"""census.py <out.tsv> name...   every line at every site's newest ref that names a glass name by its bare name."""
import re, subprocess, sys
P = "/Users/mkbabb/Programming/"
REFS = [("atlas","atlas","u/r13-k3-atlas"),("atlas","atlas","u/o95-r13-latch-atlas"),("atlas","atlas","u/o95-r13-atlas"),("sci-report","sci-report","u/school-grades-p3"),("sci-report","sci-report","u/o95-r13-latch-sci"),("sci-report","sci-report","u/school-grades-sci"),("sci-report","sci-report","u/svf-martin-1229"),("sci-report","sci-report","u/o45-sci"),("sci-report","sci-report","u/eddiediff-data"),
 ("value.js","value.js","origin/master"),("value.js","value.js","val-431"),("keyframes.js","keyframes.js","origin/master"),("keyframes.js","keyframes.js","kf662"),
 ("fourier","fourier-analysis","origin/master"),("fourier","fourier-analysis","f62g"),("daraksha","daraksha","origin/master"),
 ("gaggle","gaggle","tranche-c"),("gaggle","gaggle","site-r-w6"),("home-assistant","hassio-config","master"),("home-assistant","hassio-config","apx/union-w12"),
 ("slides","slides","npig"),("invitation","wedding","refine"),("invitation","wedding","notes-1223"),("speedtest","speedtest","glass-10.1"),("parkway","parkway","npig/v3"),("gregg","gregg",None)]
EXT = r"\.(css|scss|vue|ts|tsx|js|mjs|cjs|html|py|json|yaml|yml|sh)$"
SKIP = r"(^|/)(docs?|node_modules|dist|vendor|\.claude|evidence|captures?|readings|audit|www|custom_components|bench/paired)/|package-lock|\.min\.|\.map$"
def main():
    out, names = sys.argv[1], sys.argv[2:]
    pats = [a for n in names if not any(o != n and o in n for o in names) for a in ("-e", n)]
    rows = []
    for site, repo, ref in REFS:
        cmd = ["git","-C",P+repo,"grep","-nIF"] + (["--no-index","--exclude-standard"] if ref is None else []) + pats + ([ref] if ref else []) + ["--",":!docs",":!*.md",":!*.json",":!node_modules",":!bench"]
        if ref is None: cmd += ["src","index.html"]
        r = subprocess.run(cmd,capture_output=True,text=True,errors="replace")
        if r.returncode > 1: print("ERR", site, ref, r.stderr[:200])
        sha = subprocess.run(["git","-C",P+repo,"rev-parse","--short",ref],capture_output=True,text=True).stdout.strip() if ref else "tree"
        for l in r.stdout.splitlines():
            if ref: l = l[len(ref)+1:]
            f, n, text = l.split(":",2)
            if re.search(SKIP,f) or not re.search(EXT,f): continue
            if len(text) > 4000: continue
            for nm in names:
                if re.search(r"(^|[^-a-z0-9])(--)?"+re.escape(nm)+(r"" if nm.endswith("-") else r"($|[^-a-z0-9])"),text): rows.append((nm,site,ref or "tree",sha,f,n,text.strip()[:230]))
    with open(out,"w") as h:
        h.write("token\tsite\tref\tsha\tfile\tline\ttext\n")
        for r in sorted(rows): h.write("\t".join(r)+"\n")
    print(len(rows),"lines", flush=True)
main()
