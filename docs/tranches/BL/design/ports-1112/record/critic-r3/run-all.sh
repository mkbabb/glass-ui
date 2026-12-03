#!/usr/bin/env bash
# run-all.sh <engine> <port> <prefix>: one server, then probe.mjs twice in sequence (one
# browser at a time): the 52b and 146 cells on all seven builds, the 52a motion cells on
# the five builds that carry or lack 52a.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
R2="$(cd "$HERE/../.." && pwd)"
node "$R2/harness/r2/serve.mjs" "$R2/trees/critic-r3-dist" "$2" > "$HERE/serve-$3.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:$2/h4-base/" && break; sleep 0.2; done
node "$HERE/probe.mjs" "$1" "$2" "$HERE/$3-rows.json" h4-base,h4-full,h4-o52b,h4-o146,rc3-base,rc3-chain chip,rest,ring,dlg > "$HERE/$3-rows.log" 2>&1
node "$HERE/probe.mjs" "$1" "$2" "$HERE/$3-motion.json" h4-base,h4-full,h4-o52a,rc3-base,rc3-chain chev,pop,rel > "$HERE/$3-motion.log" 2>&1
echo done
