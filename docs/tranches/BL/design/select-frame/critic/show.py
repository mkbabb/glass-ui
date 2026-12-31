import json,glob
for f in sorted(glob.glob("own-*ium.log")+glob.glob("own-*-webkit.log")):
    print("==",f)
    for l in open(f):
        if l[0]!="{": print(l.strip()); continue
        r=json.loads(l);a=r.get("at") or {};print(r["cell"],a.get("side"),a.get("form"),a.get("list"),a.get("frac"),a.get("chosen"),"moved",r.get("moved"),r.get("error"))
