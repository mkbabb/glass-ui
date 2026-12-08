import json,sys
d=json.load(open(sys.argv[1]))
print(d["engine"], d["at"])
for k,c in d["cells"].items():
    print("==",k)
    if "imports" in c: print(" FAIL", c.get("imports"), c.get("errors")[:5]); continue
    a=c["count"]["after"]; inks=[x["ink"] for x in a]
    steps=[abs(inks[i+1]-inks[i])/max(1,inks[0]) for i in range(len(inks)-1)]
    print(" count: before",c["count"]["before"],"frames",len(a),"first12",inks[:12],"min",min(inks),"last",inks[-1],"largest one-frame step %.3f"%max(steps))
    print(" link",c["link"])
    print(" opacity",c["opacity"])
    print(" pause",c["pauseMidFade"])
    print(" scroller",c["scroller"])
    print(" errors",c["errors"][:6])
