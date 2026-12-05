#!/usr/bin/env bash
# chain-webkit.sh: the round's remaining WebKit reads, each part in its own guarded call
# under the webkit lock, one at a time: the click-only variant against the base's cells, then
# the 11.1.2 base and cure (short).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-press-1204
G=/Users/mkbabb/.claude/guard/guarded
run() { $G --exclusive webkit --timeout 20 -- bash $L/tools/engine.sh webkit "$1" "$2" 2>&1 | grep -v "zone leak"; }
run a20 alt
run b12 short
run c12 short
echo "chain done $(date +%H:%M:%S)"
