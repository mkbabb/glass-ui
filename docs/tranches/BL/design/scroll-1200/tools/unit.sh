#!/usr/bin/env bash
# unit.sh <ref> <label>: the unit subset on the lane's tree at <ref>, one line a failed case in readings/unit-<label>.txt.
# Run under the guard: ~/.claude/guard/guarded --timeout 20 -- tools/unit.sh cure cure
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/scroll-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
git -C "$T" checkout -q "$1"
J=$S/readings/.unit-$2.json
( cd "$T" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$J" ${UNIT:-tests} >/dev/null 2>&1 ) || true
python3 - "$J" "$S/readings/unit-$2.txt" "$1" <<'PY'
import json,sys
d=json.load(open(sys.argv[1])); L=[]
for f in d["testResults"]:
    n=f["name"].split("/trees/t/")[1]
    if f["status"]=="failed" and not f["assertionResults"]: L.append(n+" > (the file does not load)")
    L+= [n+" > "+a["fullName"] for a in f["assertionResults"] if a["status"]=="failed"]
open(sys.argv[2],"w").write(f"{sys.argv[3]}: {d['numPassedTests']} passed, {d['numFailedTests']} failed, {d['numPendingTests']} skipped, {len(d['testResults'])} files\n"+"\n".join(sorted(L))+"\n")
PY
rm "$J"; head -1 "$S/readings/unit-$2.txt"
