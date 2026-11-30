#!/usr/bin/env bash
# run-q7.sh [pid]: the round-7 critic's heavy runs, one guarded run at a time (one heavy run
# for this seat): wait for the given run (the unit suite) to end, build the pages into
# q7-plain and q7-cure, run the Chromium chain, then the WebKit chain under the WebKit lock.
# A refusal (rc 75) is logged and the script stops; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/q7/run.log
mkdir -p logs/q7 data/q7
step() { local name="$1"; shift; local t0=$SECONDS; "$@"; local rc=$?
  echo "$name rc=$rc $((SECONDS - t0))s $(date +%T)" >> "$L"
  if [ "$rc" = 75 ]; then echo "refused: stopping after $name" >> "$L"; exit 75; fi; }
echo "run-q7 start $(date +%T)" >> "$L"
if [ -n "${1:-}" ]; then while kill -0 "$1" 2>/dev/null; do sleep 10; done; echo "unit suite ended $(date +%T)" >> "$L"; fi
for t in q7-plain q7-cure; do
  step "build $t" bash -c "$G --timeout 20 -- ./build-q7.sh ../trees/$t > logs/q7/build-$t.log 2>&1"
done
step "chain-q7 chromium" bash -c "$G --timeout 60 -- ./chain-q7.sh chromium > logs/q7/chain-chromium.log 2>&1"
for t in q7r-plain q7r-cure; do
  step "build $t" bash -c "$G --timeout 20 -- ./build-q7.sh ../trees/$t > logs/q7/build-$t.log 2>&1"
done
step "refit chromium" bash -c "$G --timeout 15 -- env Q7_TREES='plain:q7r-plain:5893 cure:q7r-cure:5894' ./batch-q7.sh chromium critic-q7.mjs refit > logs/q7/refit-chromium.log 2>&1"
step "chain-q7 webkit" bash -c "$G --exclusive webkit --timeout 60 -- ./chain-q7.sh webkit > logs/q7/chain-webkit.log 2>&1"
echo "run-q7 done $(date +%T)" >> "$L"
