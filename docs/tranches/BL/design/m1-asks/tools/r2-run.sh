#!/usr/bin/env bash
# r2-run.sh <script.mjs> <engine> <out.json>: serve the base, round 1's cure and this round's
# cure (trees/r2-base, trees/r2-r1cure, trees/r2-work), read all three with the script in one
# browser, and stop the servers on exit. TREES="label:tree ..." reads fewer. Run it whole
# inside one guarded call.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
SCRIPT="$1"
ENGINE="$2"
OUT="$3"
P0="${P0:-5391}"
pids=()
cleanup() { for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait 2>/dev/null || true; }
trap cleanup EXIT
i=0
args=()
for pair in ${TREES:-base:r2-base r1:r2-r1cure cure:r2-work}; do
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
node "$SCRIPT" "$ENGINE" "$OUT" "${args[@]}"
