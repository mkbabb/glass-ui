#!/usr/bin/env bash
# c5-wk2.sh: the round-5 critic's second WebKit hold: the tint and caption cells on the head
# (c5-tb, 5433) and the cure (c5-tc, 5434), light and dark, and M-6, M-1 and M-3 alone (c5-m3,
# 5435), in one guarded call under the exclusive lock. Servers stop on exit; nothing is retried.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-c5"; L="$ITEM/tools/logs-c5"
G=~/.claude/guard/guarded
P=""
for pair in tb:5433 tc:5434 m3:5435; do
    t=${pair%%:*}; p=${pair##*:}
    $G --light --timeout 80 -- "$HERE/serve.sh" "$T/c5-$t" "$p" > "$L/serve-$t-wk2.log" 2>&1 &
    P="$P $!"
done
trap 'kill $P 2>/dev/null; wait $P 2>/dev/null; echo "$(date +%T) servers stopped"' EXIT
for p in 5433 5434 5435; do for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done; done
cd "$HERE"
W=webkit
cmd="node c5-probe.mjs $W base=5433,cure=5434 $D/c5-$W-light.json scheme=light \
 ; node c5-probe.mjs $W cure=5434 $D/c5-$W-dark.json scheme=dark \
 ; node probe.mjs $W 5435 $D/builder-$W-m3.json sticky-1440,sticky-390,cards-table-390,cards-grid-390,vcards-390,vcards-shrink-390 \
 ; node r5-probe.mjs $W m3=5435 $D/r5-$W-m3.json sheet-heavy-390 webkit"
echo "$(date +%T) wk2 start"
$G --exclusive webkit --timeout 30 -- bash -c "$cmd" > "$L/wk2.log" 2>&1
echo "$(date +%T) wk2 rc=$?"
