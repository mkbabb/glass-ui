#!/usr/bin/env bash
# c5-m3.sh: M-6, M-1 and M-3 alone on the head (trees/c5-m3), in ENGINE (default chromium).
# Waits for this seat's other browser runs to end, serves the tree on 5435, runs the builder's
# table cells and atlas's phone route on it, and stops the server. Nothing is retried.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-c5"; L="$ITEM/tools/logs-c5"
G=~/.claude/guard/guarded
E="${ENGINE:-chromium}"; ex=""; lane=cpu
[ "$E" = webkit ] && { ex="--exclusive webkit"; lane=webkit; }
while pgrep -f "c5-ch.sh|c5-probe.mjs chromium" > /dev/null; do sleep 5; done
echo "$(date +%T) m3 $E start"
$G --light --timeout 60 -- "$HERE/serve.sh" "$T/c5-m3" 5435 > "$L/serve-m3-$E.log" 2>&1 &
P1=$!
trap 'kill $P1 2>/dev/null; wait $P1 2>/dev/null; echo "$(date +%T) server stopped"' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:5435/" && break; sleep 1; done
cd "$HERE"
cmd="node probe.mjs $E 5435 $D/builder-$E-m3.json sticky-1440,sticky-390,cards-table-390,cards-grid-390,vcards-390,vcards-shrink-390 \
 ; node r5-probe.mjs $E m3=5435 $D/r5-$E-m3.json sheet-390,sheet-heavy-390 $lane"
# shellcheck disable=SC2086
$G $ex --timeout 30 -- bash -c "$cmd" > "$L/m3-$E.log" 2>&1
echo "$(date +%T) m3 $E rc=$?"
