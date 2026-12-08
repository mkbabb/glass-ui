#!/usr/bin/env bash
# run2.sh: the pointer probe in Chromium, then one WebKit run under the machine's WebKit hold
# that takes pause.cjs and pointer.cjs in turn (base, r3c, cure).
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/critic-r3
L=$D/trees/critic3-out
cd "$O/probes" || exit 1
B=("base=$L/lib-base" "r3c=$L/lib-r3c" "cure=$L/lib-cure")
echo "$(date '+%Y-%m-%d %H:%M:%S') chromium pointer start" >> "$O/runs.txt"
~/.claude/guard/guarded --timeout 10 -- node pointer.cjs chromium "$O/pointer-chromium.json" "${B[@]}" > "$O/pointer-chromium.log" 2>&1
echo "$(date '+%Y-%m-%d %H:%M:%S') chromium pointer exit $?" >> "$O/runs.txt"
echo "$(date '+%Y-%m-%d %H:%M:%S') webkit start" >> "$O/runs.txt"
~/.claude/guard/guarded --exclusive webkit --timeout 30 -- bash -c "node pause.cjs webkit '$O/pause-webkit.json' ${B[*]} > '$O/pause-webkit.log' 2>&1; echo pause \$?; node pointer.cjs webkit '$O/pointer-webkit.json' ${B[*]} > '$O/pointer-webkit.log' 2>&1; echo pointer \$?" > "$O/webkit-run.log" 2>&1
echo "$(date '+%Y-%m-%d %H:%M:%S') webkit exit $?" >> "$O/runs.txt"
