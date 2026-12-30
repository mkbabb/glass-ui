# every class a site gives a glass control whose own rule paints a background, and whether that class answers :active
import re,subprocess,sys
P="/Users/mkbabb/Programming/"
R=[("atlas","u/o95-r13-latch-atlas"),("sci-report","u/school-grades-p3"),("value.js","origin/master"),("keyframes.js","origin/master"),("fourier-analysis","origin/master"),("daraksha","origin/master"),("gaggle","site-r-w6"),("slides","npig"),("wedding","refine"),("speedtest","glass-10.1"),("parkway","npig/v3"),("gregg",None)]
TAGS="Button|SelectTrigger|Chip|ToggleGroupItem|DropdownMenuItem|DropdownMenuTrigger|SelectItem|AccordionTrigger|CollapsibleTrigger|DialogClose"
for repo,ref in R:
    if ref:
        fs=subprocess.run(["git","-C",P+repo,"ls-tree","-r","--name-only",ref],capture_output=True,text=True).stdout.split("\n")
        fs=[f for f in fs if re.search(r"\.(vue|css)$",f) and not re.search(r"(^|/)(docs?|bench|dist|www|proto|evidence|vendor)/",f)]
        inp="".join(f"{ref}:{f}\n" for f in fs)
        out=subprocess.run(["git","-C",P+repo,"cat-file","--batch"],input=inp.encode(),capture_output=True).stdout
        txt={};i=0
        for f in fs:
            j=out.index(b"\n",i);n=int(out[i:j].split()[-1]);txt[f]=out[j+1:j+1+n].decode("utf8","replace");i=j+2+n
    else:
        fs=subprocess.run("git grep --no-index --exclude-standard -lI '' -- src",shell=True,cwd=P+repo,capture_output=True,text=True).stdout.split()
        txt={f:open(P+repo+"/"+f,errors="replace").read() for f in fs if re.search(r"\.(vue|css)$",f)}
    glass=set();where={}
    for f,t in txt.items():
        if f.endswith(".vue"):
            if "glass-ui" not in t: continue
            for m in re.finditer(r"<("+TAGS+r")\b([^>]*)",t):
                for c in re.findall(r'\bclass="([^"]*)"',m[2]):
                    for k in re.findall(r"[a-z][\w-]*(?:__|--)[\w-]+|[a-z]+-[\w-]+",c): glass.add(k);where.setdefault(k,(m[1],f,t[:m.start()].count("\n")+1))
    css=[]
    for f,t in txt.items():
        body=t if f.endswith(".css") else "\n".join(re.findall(r"<style[^>]*>(.*?)</style>",t,re.S))
        body=re.sub(r"/\*.*?\*/","",body,flags=re.S)
        for m in re.finditer(r"([^{};]+)\{([^{}]*)\}",body): css.append((f,m[1].strip(),m[2]))
    print("==",repo,len(glass),"classes")
    for k in sorted(glass):
        rs=[(f,s,b) for f,s,b in css if re.search(r"\."+re.escape(k)+r"(?![\w-])",s)]
        bg=[(f,s) for f,s,b in rs if re.search(r"(^|[;\s])background(-color)?\s*:",b)]
        act=[s for f,s,b in rs if ":active" in s or "data-press" in s]
        if bg and not act: print("  ",k,where[k],"|",bg[0][0].split("/")[-1],"|"," ;; ".join(re.sub(r"\s+"," ",s) for _,s in bg)[:200])
