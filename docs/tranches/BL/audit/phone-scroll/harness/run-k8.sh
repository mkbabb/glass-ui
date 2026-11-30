#!/usr/bin/env bash
# run-k8.sh: round 8's heavy runs, one guarded run at a time (one heavy run for this seat):
# the WebKit chain under the WebKit lock, then the Chromium chain. A refusal (rc 75) is logged and the
# script stops; nothing is retried.
cd "$(dirname "$0")"
G=~/.claude/guard/guarded
L=logs/k8/run.log
mkdir -p logs/k8 data/k8
step() { local name="$1"; shift; local t0=$SECONDS; "$@"; local rc=$?
  echo "$name rc=$rc $((SECONDS - t0))s $(date +%T)" >> "$L"
  if [ "$rc" = 75 ]; then echo "refused: stopping after $name" >> "$L"; exit 75; fi; }
echo "run-k8 start $(date +%T)" >> "$L"
# The builds (builds-k8.sh) and WebKit's edge and halo lanes ran first, each on its own.
step "chain-k8 webkit" bash -c "K8_SKIP_EDGE=1 $G --exclusive webkit --timeout 75 -- ./chain-k8.sh webkit > logs/k8/chain-webkit.log 2>&1"
step "chain-k8 chromium" bash -c "$G --timeout 75 -- ./chain-k8.sh chromium > logs/k8/chain-chromium.log 2>&1"
echo "run-k8 done $(date +%T)" >> "$L"
