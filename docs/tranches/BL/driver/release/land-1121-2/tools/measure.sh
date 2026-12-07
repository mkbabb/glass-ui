#!/usr/bin/env bash
# measure.sh <tree> <logdir>: the committed tree's library build, demo build, the demo's
# eager graph (the boot-graph gate's measure) and npm pack's sizes, each under guarded.
set -uo pipefail
T="$1"; L="$2"
[ -d "$T/.git" ] || [ -f "$T/.git" ] || { echo "no tree $T"; exit 1; }
mkdir -p "$L"
cd "$T" || exit 1
echo "tree $(git -C "$T" rev-parse --short HEAD) $(git -C "$T" status --porcelain --untracked-files=no | wc -l | tr -d ' ') changed files" > "$L/measure.txt"
~/.claude/guard/guarded --timeout 20 -- npm run build > "$L/build.log" 2>&1; echo "build exit $?" >> "$L/measure.txt"
~/.claude/guard/guarded --timeout 20 -- npm run demo:dist:build > "$L/demo.log" 2>&1; echo "demo exit $?" >> "$L/measure.txt"
node /Users/mkbabb/.dev-logs/glass-1121/land/eager.mjs "$T/dist-demo" > "$L/eager.txt" 2>&1; cat "$L/eager.txt" >> "$L/measure.txt"
~/.claude/guard/guarded --light -- npm pack --dry-run --json --ignore-scripts > "$L/pack.json" 2> "$L/pack.err"; echo "pack exit $?" >> "$L/measure.txt"
python3 - "$L/pack.json" >> "$L/measure.txt" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))[0]
print(f"pack size {d['size']} unpacked {d['unpackedSize']} files {d['entryCount']}")
PY
cat "$L/measure.txt"
