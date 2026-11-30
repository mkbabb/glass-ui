#!/usr/bin/env bash
# run-k7.sh: round 7's heavy runs, one guarded run at a time: the unit suites of k7-cure,
# k7-1112 and k7-slide, the Chromium chain, the ungated tree's held lane in Chromium, then
# the WebKit chain under the WebKit lock. A refusal (rc 75) is logged and the script
# stops; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/k7/run.log
mkdir -p logs/k7 data/k7
step() { local name="$1"; shift; local t0=$SECONDS; "$@"; local rc=$?
  echo "$name rc=$rc $((SECONDS - t0))s $(date +%T)" >> "$L"
  if [ "$rc" = 75 ]; then echo "refused: stopping after $name" >> "$L"; exit 75; fi; }
echo "run-k7 start $(date +%T)" >> "$L"
for t in k7-cure k7-1112 k7-slide; do
  step "vitest $t" bash -c "cd ../trees/$t && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2 > ../../harness/logs/k7/vitest-$t.log 2>&1"
done
step "chain-k7 chromium" bash -c "$G --timeout 90 -- ./chain-k7.sh chromium > logs/k7/chain-chromium.log 2>&1"
step "held chromium ungated" bash -c "$G --timeout 10 -- env K7_TREES='ungated:k7-ungated:5795' ./batch-k7.sh chromium witness-r8.mjs held > logs/k7/held-chromium-ungated.log 2>&1"
step "chain-k7w" bash -c "$G --exclusive webkit --timeout 90 -- ./chain-k7w.sh > logs/k7/chain-webkit.log 2>&1"
echo "run-k7 done $(date +%T)" >> "$L"
