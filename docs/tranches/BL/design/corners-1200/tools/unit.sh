#!/usr/bin/env bash
# unit.sh <out>: the unit suite's failing titles, sorted.
set -e
cd "$(dirname "$0")/../trees/t"
~/.claude/guard/guarded -- npx vitest run --maxWorkers=2 --reporter=json --outputFile=../vt.json >/dev/null 2>&1 || true
python3 - "$1" <<'P'
import json,sys
d=json.load(open("../vt.json")); o=[]
for f in d["testResults"]:
    n=f["name"].split("/trees/t/")[-1]
    if not f["assertionResults"] and f["status"]=="failed": o.append(n+" :: (file)")
    o+= [n+" :: "+a["fullName"] for a in f["assertionResults"] if a["status"]=="failed"]
open(sys.argv[1],"w").write("\n".join(sorted(o))+"\n"); print(d["numPassedTests"],"passed",len(o),"failed")
P
