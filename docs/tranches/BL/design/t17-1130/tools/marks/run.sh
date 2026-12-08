#!/usr/bin/env bash
# run.sh <build> <cand ctl|a> <engine> <out-dir> <probe> [probe args...]
# One browser run of a marks probe on a built harness (tools/out/<build>), served by a static
# server stopped on exit. Probes: probe.mjs | scroll.mjs | stall.mjs (the A/B sheet; URL arg
# "<cand>=<base>"), fold-probe.mjs (the fold's fixture; args "<modes> <tag> [variant]").
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
B=$D/tools/out/$1; CAND=$2; ENGINE=$3; OUT=$4; PROBE=$5; shift 5
[ -d "$B" ] || { echo "no build $B"; exit 1; }
PORT=${PORT:-7961}
mkdir -p "$OUT"
node "$D/tools/serve.mjs" "$B" "$PORT" &
SRV=$!
trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 30); do curl -sf "http://127.0.0.1:$PORT/ab/index.html" > /dev/null && break; sleep 1; done
export TREE_CTL=$B TREE_A=$B
cd "$D/tools/marks"
if [ "$PROBE" = fold-probe.mjs ]; then
  node fold-probe.mjs "$ENGINE" "http://127.0.0.1:$PORT" "$OUT" "$@"
else
  node "$PROBE" "$ENGINE" "$OUT" "$CAND=http://127.0.0.1:$PORT" "$@"
fi
