#!/usr/bin/env bash
# run.sh <build> <engine> <out.json> [cells]: probe.mjs on a built harness, served and stopped on exit.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
B=$D/tools/out/$1; PORT=${PORT:-7963}
[ -d "$B" ] || { echo "no build $B"; exit 1; }
node "$D/tools/serve.mjs" "$B" "$PORT" & SRV=$!
trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 30); do curl -sf "http://127.0.0.1:$PORT/l3/index.html" > /dev/null && break; sleep 1; done
cd "$D/tools/l3"
node probe.mjs "$2" "http://127.0.0.1:$PORT" "$3" ${4:-}
