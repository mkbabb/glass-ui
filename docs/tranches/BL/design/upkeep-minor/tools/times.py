# times.py: LANDING's table of file times, from the files as they stand. Run it last.
import os,time
F=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); p=F+"/LANDING.md"; s=open(p).read()
names=["cure.patch"]+["rows/"+n for n in sorted(os.listdir(F+"/rows")) if n.endswith(".patch")]+["rows/held/shadow-card-1200.patch","CHANGELOG-MINOR.md","SITES.md","ROOT.md"]
t="## File times\n\n| file | written | bytes |\n| --- | --- | --- |\n"
for n in names:
    q=os.stat(f"{F}/{n}"); t+=f"| `{n}` | {time.strftime('%Y-%m-%d %H:%M:%S',time.localtime(q.st_mtime))} | {q.st_size:,} |\n"
open(p,"w").write(s[:s.index("## File times")]+t)
