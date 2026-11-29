#!/usr/bin/env bash
# batch-c3.sh <chromium|webkit> [modes]: the round-3 critic's reads (critic-r3.mjs) and a re-read of
# the record's own probes on a few cells, the plain tree (trees/c3-plain, release/11.1.1) on
# 5491 and the cured tree (trees/c3-cure) on 5492, into data/c3/ (logs in logs/c3/). The
# servers run inside this batch and stop when it exits.
# Under the guard: guarded [--exclusive webkit] --timeout 60 -- ./batch-c3.sh <engine>
set -uo pipefail
cd "$(dirname "$0")"
E="$1"
MODES="${2:-g4atlas fine reveal detopen}"
T="$(cd .. && pwd)/trees"
mkdir -p data/c3 logs/c3
./serve.sh "$T/c3-plain" 5491 > logs/c3/serve-5491.log 2>&1 &
SP=$!
./serve.sh "$T/c3-cure" 5492 > logs/c3/serve-5492.log 2>&1 &
SC=$!
trap 'kill $SP $SC 2>/dev/null; wait $SP $SC 2>/dev/null' EXIT
for port in 5491 5492; do
    for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:$port/" && break; sleep 1; done
done
sleep 1
kill -0 $SP 2>/dev/null && kill -0 $SC 2>/dev/null || { echo "a server did not start (port taken?)" >&2; exit 3; }
for t in plain:5491 cure:5492; do
    tree=${t%%:*}; port=${t##*:}
    for m in $MODES; do
        node critic-r3.mjs "$E" $m $port data/c3/$m-$E-$tree.json > logs/c3/$m-$E-$tree.log 2>&1
    done
    [ -n "${2:-}" ] && continue
    if [ "$E" = chromium ]; then
        node probe.mjs chromium $port data/c3/touch-chromium-$tree-844.json select:4,drawer:3,popover:2,dropdown:4 844x390 > logs/c3/touch-chromium-$tree-844.log 2>&1
    else
        node modal.mjs webkit $port data/c3/modal-webkit-$tree.json > logs/c3/modal-webkit-$tree.log 2>&1
    fi
done
echo done
