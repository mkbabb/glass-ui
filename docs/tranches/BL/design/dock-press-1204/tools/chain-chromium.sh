#!/usr/bin/env bash
# chain-chromium.sh: the round's Chromium reads, each part in its own guarded call, one at a
# time: the 11.2.0 base and cure (full), the click-only variant and the swipe, the bisect
# across the touch layer's commit, value.js's reduced-motion fold on the base and on GM-12,
# and the 11.1.2 base and cure (short).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
G=/Users/mkbabb/.claude/guard/guarded
run() { $G --timeout 20 -- bash $L/tools/engine.sh chromium "$1" "$2" 2>&1 | grep -v "zone leak"; }
run b20 full
run c20 full
run b20,c20,a20 alt
run pre,post bisect
run b20,g20 rmfold
run b12,c12 short
echo "chain done $(date +%H:%M:%S)"
