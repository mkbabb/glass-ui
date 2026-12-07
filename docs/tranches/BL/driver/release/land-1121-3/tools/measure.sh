#!/usr/bin/env bash
# measure.sh <label>: the scratch tree's committed head: library build, demo build, the demo's
# eager graph (the boot-graph gate's measure), the gate itself and npm pack's sizes, each
# under guarded and this seat's lock. Logs in ~/.dev-logs/glass-1121/land3/measure/<label>/.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121/trees/stack
L=/Users/mkbabb/.dev-logs/glass-1121/land3/measure/$1
LK=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121-3/tools/seatlock.py
G=/Users/mkbabb/.claude/guard/guarded
mkdir -p "$L"
cd "$S" || exit 1
[ "$(git -C "$S" rev-parse --show-toplevel)" = "$S" ] || exit 1
echo "tree $(git -C "$S" rev-parse --short HEAD) $(git -C "$S" status --porcelain --untracked-files=no | wc -l | tr -d ' ') changed files" > "$L/measure.txt"
python3 "$LK" $G --timeout 20 -- npm run build > "$L/build.log" 2>&1; echo "build exit $?" >> "$L/measure.txt"
$G --light -- npm pack --dry-run --json --ignore-scripts > "$L/pack.json" 2> "$L/pack.err"; echo "pack exit $?" >> "$L/measure.txt"
python3 - "$L/pack.json" >> "$L/measure.txt" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))[0]
print(f"pack size {d['size']} unpacked {d['unpackedSize']} files {d['entryCount']}")
PY
python3 "$LK" $G --timeout 20 -- npm run demo:dist:build > "$L/demo.log" 2>&1; echo "demo exit $?" >> "$L/measure.txt"
node /Users/mkbabb/.dev-logs/glass-1121/land/eager.mjs "$S/dist-demo" > "$L/eager.txt" 2>&1; cat "$L/eager.txt" >> "$L/measure.txt"
python3 "$LK" $G --light --timeout 10 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 tests/gates/boot-graph.test.ts > "$L/bootgraph.log" 2>&1; echo "boot-graph exit $?" >> "$L/measure.txt"
grep -E 'Tests ' "$L/bootgraph.log" >> "$L/measure.txt"
cat "$L/measure.txt"
