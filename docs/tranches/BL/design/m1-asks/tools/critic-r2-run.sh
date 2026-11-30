#!/usr/bin/env bash
# critic-r2-run.sh <script.mjs> <engine> <out.json>: serve the critic's base and cure trees
# (trees/critic-r2-base, trees/critic-r2-cure; each built with harness/build.sh, with a
# frame.html beside the witness for the cross-site cell), read both with the script in one
# browser, and stop the servers on exit. Run it whole inside one guarded call.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
DIR="$(cd "$HERE/.." && pwd)"
SCRIPT="$1"
ENGINE="$2"
OUT="$3"
P0="${P0:-5471}"
pids=()
cleanup() { for p in "${pids[@]}"; do kill "$p" 2>/dev/null || true; done; wait 2>/dev/null || true; }
trap cleanup EXIT
i=0
args=()
for pair in ${TREES:-base:critic-r2-base cure:critic-r2-cure}; do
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
