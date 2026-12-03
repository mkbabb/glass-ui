#!/usr/bin/env bash
# critic-r3-run.sh <engine>: serve the critic's two witness builds (trees/critic-r3-wpre: the
# landing stack without the asks; trees/critic-r3-wland: with them), read both with
# critic-r3-probe.mjs (the dock cells) and then with the round-2 critic's probe for HandMark
# (CELLS still,reink,ldink), one browser at a time, and stop the servers on exit. Run it whole
# inside one guarded call.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
ENGINE="$1"
P0="${P0:-5781}"
pids=()
cleanup() { for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait 2>/dev/null || true; }
trap cleanup EXIT
i=0
args=()
for pair in pre:critic-r3-wpre land:critic-r3-wland; do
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
node "$HERE/critic-r3-probe.mjs" "$ENGINE" "$DIR/readings/critic-r3-dock-$ENGINE.json" "${args[@]}"
CELLS=still,reink,ldink node "$HERE/critic-r2-probe.mjs" "$ENGINE" "$DIR/readings/critic-r3-hm-$ENGINE.json" "${args[@]}"
