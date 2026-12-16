#!/usr/bin/env bash
# The second round-3 seat's WebKit seeking runs: the missed-frame cell on the stack and the
# cure, and the stream cells (b) and (e) on the cure and on the corners lane's latest. Run:
#   guarded --exclusive webkit --cpu-cores 0 --timeout 45 -- bash witness/run-webkit-b2.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r3/witness || exit 2
R=../readings
echo "start $(date '+%H:%M:%S')"
./seat.sh node glide.mjs webkit --states c3stack,c3cure --cells miss --themes light --out $R/b-glide-miss-webkit.json > $R/b-glide-miss-webkit.log 2>&1; echo "miss rc=$? $(date '+%H:%M:%S')"
./seat.sh node glide.mjs webkit --states c3cure,c3shapecure --cells stream --themes light,dark --out $R/b-glide-stream-webkit.json > $R/b-glide-stream-webkit.log 2>&1; echo "stream rc=$? $(date '+%H:%M:%S')"
