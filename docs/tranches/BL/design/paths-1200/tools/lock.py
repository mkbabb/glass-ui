import json,collections,sys
O=collections.OrderedDict
t=sys.argv[1]; d=json.load(open(t+"/package.json"),object_pairs_hook=O); p=t+"/package-lock.json"; l=json.load(open(p),object_pairs_hook=O)
r=l["packages"][""]
for k in ("devDependencies","peerDependencies","peerDependenciesMeta","dependencies"):
    if k in d: r[k]=O(sorted(d[k].items()))
if "node_modules/tw-animate-css" in l["packages"]: del l["packages"]["node_modules/tw-animate-css"]
open(p,"w").write(json.dumps(l,indent=4,ensure_ascii=False)+"\n")
