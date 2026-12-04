#!/usr/bin/env bash
# chainc.sh: the Chromium cells in short guarded chunks. Each chunk waits while this seat's
# WebKit run (readings/w-all.log) is running, so one heavy run of this seat goes at a time.
set -euo pipefail
C2="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic2"
W="$C2/readings/w-all.log"
webkit_running() { [ -f "$W" ] && grep -qv "waiting for the 'webkit' lock" "$W" && ! grep -q "^exit " "$W"; }
port=47320
for chunk in head touch hold,holdtouch sdet wheel ha,grab,rev; do
    while webkit_running; do sleep 10; done
    port=$((port + 1))
    tag="c-${chunk//,/-}"
    echo "$(date +%T) start $tag"
    ~/.claude/guard/guarded --timeout 20 -- bash "$C2/run.sh" chromium "$port" "$tag" "$chunk" base,cure > "$C2/readings/$tag.log" 2>&1 || echo "$(date +%T) $tag exit $?"
    echo "$(date +%T) done $tag ($(grep -c ERROR "$C2/readings/$tag.log" || true) errors)"
done
