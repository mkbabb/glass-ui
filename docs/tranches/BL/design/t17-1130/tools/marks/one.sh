#!/usr/bin/env bash
# one.sh <build> <probe.mjs> <engine> <out.json> [args...]: one of the small marks probes
# (glyphs.mjs, swapexp.mjs) on a built harness, served and stopped on exit.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130
B=$D/tools/out/$1; P=$2; E=$3; O=$4; shift 4; PORT=${PORT:-7962}
[ -d "$B" ] || { echo "no build $B"; exit 1; }
node "$D/tools/serve.mjs" "$B" "$PORT" & SRV=$!
trap 'kill $SRV 2>/dev/null; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 30); do curl -sf "http://127.0.0.1:$PORT/proto/challenge/index.html" > /dev/null && break; sleep 1; done
cd "$D/tools/marks"
node "$P" "$E" "http://127.0.0.1:$PORT" "$O" "$@"
