#!/usr/bin/env bash
# unitsw.sh <label> [vitest args]: MEASURE-15 part S. The whole unit suite on the worktree as it stands (docs/ is sparse
# here and dist/ is absent, so a test that reads either fails here on any source), --maxWorkers=2, one guarded run; prints
# the failing files and tests. Out: logs/s15/units-<label>.{txt,json}.
set -uo pipefail
W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; L="$W/docs/tranches/BL/design/dock/wi8/measure/logs/s15"; LAB="$1"; shift; cd "$W"
~/.claude/guard/guarded --timeout 45 -- node /Users/mkbabb/Programming/glass-ui/node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default --reporter=json --outputFile="$L/units-$LAB.json" "$@" > "$L/units-$LAB.txt" 2>&1
python3 -I - "$L/units-$LAB.json" "$W" <<'P'
import json, sys
d = json.load(open(sys.argv[1])); n = 0
for f in d["testResults"]:
    bad = [a["fullName"] for a in f["assertionResults"] if a["status"] == "failed"]
    if bad or f["status"] == "failed": n += 1; print(f["name"].replace(sys.argv[2] + "/", ""), len(bad), (f.get("message") or "")[:160]); [print("    " + b[:150]) for b in bad]
print(f"{d['numPassedTests']} passed, {d['numFailedTests']} failed in {n} files of {len(d['testResults'])}")
P
