#!/usr/bin/env bash
# batch-r7-cure.sh <engine>: round 5 of the cure, the earlier rounds' batteries on the cured
# tree only (their plain columns are the earlier rounds' tip readings, `data/r5/` and
# `data/r6/`, on the same commit's src and tests). Serves trees/r7-cure on 5573 as a child
# of this batch and stops it by PID on exit. Under the guard:
#   guarded [--exclusive webkit] --timeout 85 -- ./batch-r7-cure.sh <engine>
set -uo pipefail
cd "$(dirname "$0")"
E="$1"
T="$(cd .. && pwd)/trees"
mkdir -p data/r7 logs/r7
./serve.sh "$T/r7-cure" 5573 > logs/r7/serve-5573.log 2>&1 &
P=$!
trap 'kill $P 2>/dev/null; wait $P 2>/dev/null' EXIT
for i in $(seq 1 60); do curl -s -o /dev/null "http://127.0.0.1:5573/" && break; sleep 1; done
sleep 1
kill -0 $P 2>/dev/null || { echo "the server did not start (port taken?)" >&2; exit 3; }
run() { local name="$1"; shift; node "$@" > "logs/r7/$name.log" 2>&1; echo "$name rc=$? $(date +%T)"; }
if [ "$E" = chromium ]; then
    run cuts-chromium-cure cuts.mjs chromium 5573 data/r7/cuts-chromium-cure.json
    run touch-chromium-cure-390 probe.mjs chromium 5573 data/r7/touch-chromium-cure-390.json all 390x844
    run touch-chromium-cure-844 probe.mjs chromium 5573 data/r7/touch-chromium-cure-844.json all 844x390
    run nested-chromium-cure nested.mjs chromium 5573 data/r7/nested-chromium-cure.json nested,dsel,chips,mouse,scrim
    run modal-chromium-cure modal.mjs chromium 5573 data/r7/modal-chromium-cure.json
    run w6-sheet-chromium-cure witness-r6.mjs chromium 5573 data/r7/w6-sheet-chromium-cure.json sheet
else
    run cuts-webkit-cure cuts.mjs webkit 5573 data/r7/cuts-webkit-cure.json
    run wheel-webkit-cure-390 probe.mjs webkit-wheel 5573 data/r7/wheel-webkit-cure-390.json all 390x844
    run wheel-webkit-cure-844 probe.mjs webkit-wheel 5573 data/r7/wheel-webkit-cure-844.json all 844x390
    run tap-webkit-cure-390 probe.mjs webkit-touch 5573 data/r7/tap-webkit-cure-390.json all 390x844
    run tap-webkit-cure-844 probe.mjs webkit-touch 5573 data/r7/tap-webkit-cure-844.json all 844x390
    run nested-webkit-cure nested.mjs webkit 5573 data/r7/nested-webkit-cure.json nested,dsel,scrim
    run modal-webkit-cure modal.mjs webkit 5573 data/r7/modal-webkit-cure.json
    run w6-sheet-webkit-cure witness-r6.mjs webkit 5573 data/r7/w6-sheet-webkit-cure.json sheet
fi
