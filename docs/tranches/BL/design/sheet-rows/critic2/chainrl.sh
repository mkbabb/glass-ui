#!/usr/bin/env bash
# chainrl.sh: after the chromium-phone gate turns, repin-leave's leave cells (lf, wait, kwait, x)
# on base and cure in Chromium, each label its own guarded call that waits while a WebKit run
# of this seat is running. One heavy run of this seat at a time.
set -euo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
mine_webkit() { pgrep -f "bash $C2/run.sh webkit" >/dev/null || pgrep -f "bash $C2/gate.sh webkit-phone" >/dev/null; }
until grep -q "webkit-phone gate" "$C2/readings/gates.log" 2>/dev/null; do sleep 15; done
for label in base cure; do
    while mine_webkit; do sleep 10; done
    echo "$(date +%T) rl $label chromium"
    ~/.claude/guard/guarded --timeout 30 -- bash "$C2/run-rl.sh" "$label" chromium lf,wait,kwait,x || echo "$(date +%T) rl $label exit $?"
done
echo "$(date +%T) rl done"
