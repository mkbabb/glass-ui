#!/usr/bin/env bash
# run3.sh: crit3b.cjs in Chromium (drift, pointer), then in Playwright WebKit under the
# machine's one WebKit hold (drift, pointer, aurora). Base and cure builds. Each run guarded.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
O=$D/readings/critic-r3
L=$D/trees/critic3-out
cd "$O/probes" || exit 1
B=("base=$L/lib-base" "cure=$L/lib-cure")
echo "$(date '+%Y-%m-%d %H:%M:%S') crit3b chromium start" >> "$O/runs.txt"
~/.claude/guard/guarded --timeout 15 -- node crit3b.cjs chromium "$O/crit3b-chromium.json" drift,pointer "${B[@]}" > "$O/crit3b-chromium.log" 2>&1
echo "$(date '+%Y-%m-%d %H:%M:%S') crit3b chromium exit $?" >> "$O/runs.txt"
echo "$(date '+%Y-%m-%d %H:%M:%S') crit3b webkit queued" >> "$O/runs.txt"
~/.claude/guard/guarded --exclusive webkit --timeout 20 -- node crit3b.cjs webkit "$O/crit3b-webkit.json" drift,pointer,aurora "${B[@]}" > "$O/crit3b-webkit.log" 2>&1
echo "$(date '+%Y-%m-%d %H:%M:%S') crit3b webkit exit $?" >> "$O/runs.txt"
