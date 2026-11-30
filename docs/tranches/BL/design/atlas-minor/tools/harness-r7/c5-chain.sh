#!/usr/bin/env bash
# c5-chain.sh: the round-5 critic's chain. Serves trees/c5-base (release/11.1.2 at c61bad04b,
# RED) on 5431 and trees/c5-cure (the same with cure.patch) on 5432, runs one GROUP's probes in
# one guarded call (WebKit under the exclusive lock), and stops the servers. A group the guard
# stops or refuses is logged; nothing is retried.
#   GROUP=wk TAG=a ./c5-chain.sh
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; DATA="$ITEM/tools/data-c5"; LOGS="$ITEM/tools/logs-c5"
mkdir -p "$DATA" "$LOGS"
G=~/.claude/guard/guarded
TAG="${TAG:-a}"; GROUP="${GROUP:-}"
stamp() { date "+%H:%M:%S"; }
PIDS=""
for pair in base:5431 cure:5432; do
    t=${pair%%:*}; p=${pair##*:}
    if lsof -nP -iTCP:"$p" -sTCP:LISTEN >/dev/null 2>&1; then echo "$(stamp) port $p busy; stop"; exit 3; fi
    "$G" --light --timeout 60 -- "$HERE/serve.sh" "$T/c5-$t" "$p" > "$LOGS/serve-$t-$GROUP-$TAG.log" 2>&1 &
    PIDS="$PIDS $!"
done
trap 'kill $PIDS 2>/dev/null; wait $PIDS 2>/dev/null; echo "$(stamp) servers stopped"' EXIT
for p in 5431 5432; do for _ in $(seq 1 120); do curl -s -o /dev/null "http://127.0.0.1:$p/" && break; sleep 1; done; done
cd "$HERE"
D="$DATA"; W=webkit; C=chromium; ex=""; tmo=40
case "$GROUP" in
    wk) ex="--exclusive webkit"
        cmd="node r5-fold.mjs $W 5432 $D/fold-$W-cure-$TAG.json fold-rm-1440,fold-rm-css-1440,fold-js-rm-1440,fold-rm-atlas-1440,fold-resize-1440 \
 ; node r5-probe.mjs $W base=5431,cure=5432 $D/r5-$W-$TAG.json foldcost-glass-1440@cure,foldcost-atlas-1440@cure,grow-small-busy25-1440,grow-atlas-busy25-1440,sheet-heavy-390 webkit \
 ; node probe.mjs $W 5432 $D/builder-$W-cure-$TAG.json \
 ; node probe.mjs $W 5431 $D/builder-$W-base-$TAG.json";;
    ch) cmd="node r5-blur.mjs $C 5432 $D/blur-$C-gpu-cure-$TAG.json gpu 1,1.25,2 0.66,0.8,0.92,0.98 \
 ; node r5-blur.mjs $C 5432 $D/blur-$C-cpu-cure-$TAG.json cpu 1,1.25 0.8,0.98 \
 ; node r5-fold.mjs $C 5432 $D/fold-$C-cure-$TAG.json fold-rm-1440,fold-js-rm-1440,fold-resize-1440,fold-grain-1440,dialog-held-back-1440 \
 ; node r5-probe.mjs $C base=5431,cure=5432 $D/r5-$C-gpu-$TAG.json grow-small-busy30-1440,grow-atlas-busy30-1440,grow-small-1440 gpu \
 ; node probe.mjs $C 5432 $D/builder-$C-cure-$TAG.json \
 ; node probe.mjs $C 5431 $D/builder-$C-base-$TAG.json";;
    own) cmd="${OWN_CMD:?}";  ex="${OWN_EX:-}";;
    *) echo "unknown group"; exit 2;;
esac
echo "$(stamp) $GROUP start"
# shellcheck disable=SC2086
"$G" $ex --timeout "$tmo" -- bash -c "$cmd" > "$LOGS/$GROUP-$TAG.log" 2>&1
echo "$(stamp) $GROUP rc=$?"
