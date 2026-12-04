#!/usr/bin/env bash
# chain2c.sh (chain2b with the yield matched to the running script, not the guard waiting for its lock): after the chromium-phone gate turns (gates.log), the corrected nest cells in
# Chromium and repin-leave's leave cells on base and cure in Chromium; after the gates are done,
# wk2.sh in one hold of the WebKit lock. Each step its own guarded call that waits while a
# WebKit run of this seat is running.
set -euo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
D2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/critic2-dist2"
mine_webkit() { pgrep -f "^bash $C2/run.sh webkit" >/dev/null || pgrep -f "^bash $C2/gate.sh webkit-phone" >/dev/null || pgrep -f "^bash $C2/wk2.sh" >/dev/null; }
until grep -q "webkit-phone gate" "$C2/readings/gates.log" 2>/dev/null; do sleep 15; done
while mine_webkit; do sleep 10; done
echo "$(date +%T) nest chromium"
DIST="$D2" ~/.claude/guard/guarded --timeout 10 -- bash "$C2/run.sh" chromium 47391 c-nest wheel base,cure > "$C2/readings/c-nest.log" 2>&1 || echo "$(date +%T) nest chromium exit $?"
for label in base cure; do
    while mine_webkit; do sleep 10; done
    echo "$(date +%T) rl $label chromium"
    ~/.claude/guard/guarded --timeout 30 -- bash "$C2/run-rl.sh" "$label" chromium lf,wait,kwait,x || echo "$(date +%T) rl $label exit $?"
done
until grep -q "gates done" "$C2/readings/gates.log" 2>/dev/null; do sleep 15; done
echo "$(date +%T) wk2"
~/.claude/guard/guarded --exclusive webkit --timeout 30 -- bash "$C2/wk2.sh" || echo "$(date +%T) wk2 exit $?"
echo "$(date +%T) chain2b done"
