"""Every opening tag of a component at each site's ref, whole, with the line it starts on.
   tags.py <Component> [<kebab>]"""
import subprocess, re, sys
P="/Users/mkbabb/Programming"
F=P+"/glass-ui/docs/tranches/BL/design/scroll-1200"
name=sys.argv[1]
pat=re.compile(r"<(?:%s)(?=[\s>/])(?:[^>\"']|\"[^\"]*\"|'[^']*')*>"%"|".join(sys.argv[1:]))
for l in open(F+"/tools/refs.txt"):
    site,repo,ref=l.split()
    fs=subprocess.run(["git","-C",f"{P}/{repo}","grep","-lE","<("+"|".join(sys.argv[1:])+")",ref,"--","*.vue","*.ts","*.html","*.tsx",":!docs",":!**/dist/**"],capture_output=True,text=True).stdout.split()
    for f in fs:
        t=subprocess.run(["git","-C",f"{P}/{repo}","show",f],capture_output=True,text=True).stdout
        for m in pat.finditer(t):
            print(site,ref,f.split(":",1)[1]+":"+str(t[:m.start()].count("\n")+1),re.sub(r"\s+"," ",m.group(0)),sep="\t")
