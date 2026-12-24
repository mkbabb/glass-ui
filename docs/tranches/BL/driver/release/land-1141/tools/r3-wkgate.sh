#!/usr/bin/env bash
# Round 3: the gate's eight WebKit parts, one guarded call a project.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
for p in webkit-phone webkit-desktop; do
  "$HOME/.claude/guard/guarded" --exclusive webkit --timeout 45 -- bash "$D/tools/wk-gate.sh" "$p" > "$D/readings/gate-$p.out" 2>&1
done
echo done
