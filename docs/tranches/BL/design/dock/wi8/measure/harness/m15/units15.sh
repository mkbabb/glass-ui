#!/usr/bin/env bash
# units15.sh <tree> <label> [vitest args...]: H.2 (RU-480). The unit suite on a tree lay15.sh laid (its own dist/ built, nothing
# excluded), --maxWorkers=2, one guarded run. Out: logs/m15/units-<label>.{txt,json}; prints the failing files and tests.
set -uo pipefail
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs/m15"; T="$1"; LAB="$2"; shift 2
[ -f "$T/dist/dock.js" ] || { echo "no dist of its own in $T"; exit 2; }
~/.claude/guard/guarded --timeout 45 -- python3 "$H/m15/seat15.py" sh -c 'cd "$0" && out="$1" && shift && exec node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=default --reporter=json --outputFile="$out" "$@"' "$T" "$L/units-$LAB.json" "$@" > "$L/units-$LAB.txt" 2>&1
python3 -I - "$L/units-$LAB.json" "$T" <<'P'
import json, sys
d = json.load(open(sys.argv[1])); n = 0
for f in d["testResults"]:
    bad = [a["fullName"] for a in f["assertionResults"] if a["status"] == "failed"]
    if bad or f["status"] == "failed": n += 1; print(f["name"].replace(sys.argv[2] + "/", ""), len(bad)); [print("    " + b[:150]) for b in bad]
print(f"{d['numPassedTests']} passed, {d['numFailedTests']} failed in {n} files of {len(d['testResults'])}")
P
