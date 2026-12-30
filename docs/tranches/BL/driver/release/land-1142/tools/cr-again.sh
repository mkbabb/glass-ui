#!/usr/bin/env bash
# After cr-rest.sh: the browser suite a second time, the demo's front page read five times for
# the boxes that scroll, and the 11.5.0 cells on that branch's own source.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; W=/Users/mkbabb/Programming/.glass-release-1142; V=$D/trees/v1150
while pgrep -f land-1142/tools/cr-rest.sh > /dev/null; do sleep 5; done
test "$(git -C "$V" rev-parse --show-toplevel)" = "$V" && git -C "$V" checkout -q red && { "$D/tools/wit.sh" "$V" chromium r2-1150-red tests/components/select/enlarged; git -C "$V" checkout -q both1150; }
cd "$W" && ROUTE=/ TIMES=5 "$D/tools/yield.sh" --timeout 15 -- node "$D/tools/scroll.mjs" chromium "$D/trees/base" "$W" > "$D/readings/scroll-front.chromium.txt" 2>&1
"$D/tools/head.sh" head5 browser
echo "again done $(date '+%T')" >> "$D/readings/cr-rest.log"
