#!/usr/bin/env bash
# r3-run.sh <engine>: serve the base and the landing stack (trees/r3-wbase, trees/r3-wland,
# each built with harness/build.sh), read both with the round-2 critic's probe (CELLS, default
# scroll,layout,flick,first,still,reink) and then with r3-probe.mjs, one browser at a time,
# and stop the servers on exit. Run it whole inside one guarded call.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
ENGINE="$1"
P0="${P0:-5561}"
pids=()
cleanup() { for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait 2>/dev/null || true; }
trap cleanup EXIT
i=0
args=()
for pair in base:r3-wbase land:r3-wland; do
  label="${pair%%:*}"
  tree="${pair#*:}"
  port=$((P0 + i))
  "$HERE/harness/serve.sh" "$DIR/trees/$tree" "$port" > /dev/null 2>&1 &
  pids+=($!)
  args+=("$label=http://127.0.0.1:$port")
  i=$((i + 1))
done
for n in $(seq 1 60); do
  ok=1
  for a in "${args[@]}"; do curl -sf -o /dev/null "${a#*=}/witness/m1.html" || ok=0; done
  [ "$ok" = 1 ] && break
  sleep 0.5
done
CELLS="${CELLS:-scroll,layout,flick,first,still,reink}" node "$HERE/critic-r2-probe.mjs" "$ENGINE" "$DIR/readings/r3-probe-$ENGINE.json" "${args[@]}"
node "$HERE/r3-probe.mjs" "$ENGINE" "$DIR/readings/r3-intent-$ENGINE.json" "${args[@]}"
