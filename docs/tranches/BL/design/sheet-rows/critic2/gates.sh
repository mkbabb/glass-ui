#!/usr/bin/env bash
# gates.sh: after the Chromium chunks (chainc.log) are done, the chromium-phone gate turns
# (base, cure, base, cure), each its own guarded call that waits while this seat's WebKit run
# is running; after that run has exited, the webkit-phone turns (base, cure) in one hold of the
# WebKit lock. One heavy run of this seat at a time.
set -euo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
W="$C2/readings/w-all.log"
webkit_running() { [ -f "$W" ] && grep -qv "waiting for the 'webkit' lock" "$W" && ! grep -q "^exit " "$W"; }
until grep -q "done c-ha-grab-rev" "$C2/readings/chainc.log" 2>/dev/null; do sleep 15; done
n=0
for label in base cure base cure; do
    n=$((n + 1)); while webkit_running; do sleep 10; done
    echo "$(date +%T) chromium-phone gate t$n $label"
    ~/.claude/guard/guarded --timeout 20 -- bash "$C2/gate.sh" chromium-phone "t$n" "$label" || echo "$(date +%T) chromium gate exit $?"
done
until grep -q "^exit " "$W" 2>/dev/null; do sleep 15; done
echo "$(date +%T) webkit-phone gate"
~/.claude/guard/guarded --exclusive webkit --timeout 40 -- bash "$C2/gate.sh" webkit-phone t1 base cure || echo "$(date +%T) webkit gate exit $?"
echo "$(date +%T) gates done"
