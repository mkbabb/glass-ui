#!/usr/bin/env bash
# run-title.sh: serves trees/critic3-dist and runs title-box.mjs in Chromium, then Firefox.
set -euo pipefail
HERE="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/critic3"
DIST="/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/phone-register/trees/critic3-dist"
node "$HERE/serve.mjs" "$DIST" 4494 > "$HERE/readings/serve-title.log" 2>&1 &
SRV=$!
trap 'kill $SRV 2>/dev/null || true; wait $SRV 2>/dev/null || true' EXIT
for i in $(seq 1 50); do curl -s -o /dev/null "http://127.0.0.1:4494/critic3-base/" && break; sleep 0.2; done
cd /Users/mkbabb/Programming/glass-ui
node "$HERE/title-box.mjs" chromium 4494 "$HERE/readings/title-box-chromium.json"
node "$HERE/title-box.mjs" firefox 4494 "$HERE/readings/title-box-firefox.json"
