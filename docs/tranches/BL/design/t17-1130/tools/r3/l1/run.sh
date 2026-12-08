#!/usr/bin/env bash
# run.sh <chromium|webkit>: the Constellation probe on the library built from the 11.2.2 stack,
# from round 2's rows carried to 11.2.2 (r2) and from the cure, in one guarded browser run.
# WebKit takes the machine's one WebKit hold. Writes readings/r3/l1/<engine>.json.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/r3/l1
mkdir -p "$O"
E=$1
for b in stack r2 cure; do [ -d "$D/tools/out/lib-1122-$b" ] || { echo "no build lib-1122-$b"; exit 1; }; done
X=(); [ "$E" = webkit ] && X=(--exclusive webkit)
cd "$D/tools/r3/l1" || exit 1
echo "$(date '+%Y-%m-%d %H:%M:%S') $E start" >> "$O/runs.txt"
~/.claude/guard/guarded ${X[@]+"${X[@]}"} --timeout 20 -- node probe.cjs "$E" "$O/$E.json" \
  "stack=$D/tools/out/lib-1122-stack" "r2=$D/tools/out/lib-1122-r2" "cure=$D/tools/out/lib-1122-cure" > "$O/log-$E.txt" 2>&1
rc=$?
echo "$(date '+%Y-%m-%d %H:%M:%S') $E exit $rc" >> "$O/runs.txt"
[ $rc = 0 ] && python3 "$D/tools/r3/l1/summarize.py" "$O/$E.json" > "$O/summary-$E.txt"
exit $rc
