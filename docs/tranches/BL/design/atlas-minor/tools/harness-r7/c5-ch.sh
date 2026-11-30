#!/usr/bin/env bash
# c5-ch.sh: the round-5 critic's Chromium group. Waits until its tint probe has ended (one
# heavy run per seat), serves trees/c5-tb (the head) on 5433 and trees/c5-tc (the cure) on
# 5434, runs the steps in one guarded call, and stops the servers. Nothing is retried.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; D="$ITEM/tools/data-c5"; L="$ITEM/tools/logs-c5"
G=~/.claude/guard/guarded
TAG="${TAG:-a}"
while pgrep -f "c5-probe.mjs chromium" > /dev/null; do sleep 5; done
for p in 5433 5434; do while lsof -nP -iTCP:"$p" -sTCP:LISTEN > /dev/null 2>&1; do sleep 2; done; done
echo "$(date +%T) ch start"
$G --light --timeout 60 -- "$HERE/serve.sh" "$T/c5-tb" 5433 > "$L/serve-tb-ch.log" 2>&1 &
P1=$!
$G --light --timeout 60 -- "$HERE/serve.sh" "$T/c5-tc" 5434 > "$L/serve-tc-ch.log" 2>&1 &
P2=$!
trap 'kill $P1 $P2 2>/dev/null; wait $P1 $P2 2>/dev/null; echo "$(date +%T) servers stopped"' EXIT
for p in 5433 5434; do for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done; done
cd "$HERE"
C=chromium
cmd="node r5-blur.mjs $C 5434 $D/blur-$C-gpu-cure-$TAG.json gpu 1,1.25,2 0.66,0.8,0.92,0.98 \
 ; node r5-probe.mjs $C base=5433,cure=5434 $D/r5-$C-gpu-$TAG.json grow-small-busy30-1440,grow-atlas-busy30-1440,grow-small-1440,grow-atlas-1440 gpu \
 ; node r5-fold.mjs $C 5434 $D/fold-$C-cure-$TAG.json fold-rm-1440,fold-js-rm-1440,fold-resize-1440,fold-grain-1440,dialog-held-back-1440 \
 ; node probe.mjs $C 5434 $D/builder-$C-cure-$TAG.json \
 ; node probe.mjs $C 5433 $D/builder-$C-base-$TAG.json"
$G --timeout 40 -- bash -c "$cmd" > "$L/ch-$TAG.log" 2>&1
echo "$(date +%T) ch rc=$?"
