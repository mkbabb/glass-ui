#!/usr/bin/env bash
# run-c8.sh: the round-8 critic's heavy runs, one guarded run at a time: the fix tree's page
# build, the WebKit lanes the pause stopped (under the WebKit lock), then the Chromium chain.
# A refusal (rc 75) is logged and the script stops; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/c8/run.log
T="$(cd .. && pwd)/trees"
mkdir -p logs/c8 data/c8
step() { local name="$1"; shift; local t0=$SECONDS; "$@"; local rc=$?
  echo "$name rc=$rc $((SECONDS - t0))s $(date +%T) free=$(df -g /Users | awk 'NR==2{print $4}')G" >> "$L"
  if [ "$rc" = 75 ]; then echo "refused: stopping after $name" >> "$L"; exit 75; fi; }
echo "run-c8 resumed $(date '+%F %T') free=$(df -g /Users | awk 'NR==2{print $4}')G" >> "$L"
if [ ! -d "$T/c8-fixb/dist-demo" ]; then
  step "build c8-fixb" bash -c "$G --timeout 20 -- ./build-c8.sh $T/c8-fixb > logs/c8/build-c8-fixb.log 2>&1"
fi
step "chain-c8 webkit-rest" bash -c "$G --exclusive webkit --timeout 75 -- ./chain-c8.sh webkit-rest > logs/c8/chain-webkit-rest.log 2>&1"
step "chain-c8 chromium" bash -c "$G --timeout 75 -- ./chain-c8.sh chromium > logs/c8/chain-chromium.log 2>&1"
echo "run-c8 done $(date +%T)" >> "$L"
