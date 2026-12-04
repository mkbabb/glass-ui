#!/usr/bin/env bash
# chain2.sh: after the chromium-phone gate turns (gates.log), the corrected nest cells in
# Chromium (trees/critic2-dist2) and repin-leave's leave cells on base and cure in Chromium;
# after the gates are done, the nest cells in WebKit. Each step its own guarded call that waits
# while a WebKit run of this seat is running. One heavy run of this seat at a time.
set -euo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
D2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/trees/critic2-dist2"
mine_webkit() { pgrep -f "bash $C2/run.sh webkit" >/dev/null || pgrep -f "bash $C2/gate.sh webkit-phone" >/dev/null; }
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
echo "$(date +%T) nest webkit"
DIST="$D2" ~/.claude/guard/guarded --exclusive webkit --timeout 10 -- bash "$C2/run.sh" webkit 47392 w-nest wheel base,cure > "$C2/readings/w-nest.log" 2>&1 || echo "$(date +%T) nest webkit exit $?"
echo "$(date +%T) chain2 done"
