#!/usr/bin/env bash
# The round 3 critic's WebKit runs, in turn under one lock. Run through:
#   guarded --exclusive webkit --cpu-cores 0 --timeout 45 -- bash witness/run-webkit.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r3/witness || exit 2
R=../readings
echo "start $(date '+%H:%M:%S')"
node probe.mjs webkit --states c3stack,c3cure,c3trial --cells heavy --themes light,dark --out $R/probe-heavy-webkit.json > $R/probe-heavy-webkit.log 2>&1; echo "heavy rc=$? $(date '+%H:%M:%S')"
node glide.mjs webkit --states c3stack,c3cure,c3shapecure --cells miss --themes light --out $R/glide-miss-webkit.json > $R/glide-miss-webkit.log 2>&1; echo "miss rc=$? $(date '+%H:%M:%S')"
node glide.mjs webkit --states c3cure,c3shapecure --cells stream --out $R/glide-stream-webkit.json > $R/glide-stream-webkit.log 2>&1; echo "stream rc=$? $(date '+%H:%M:%S')"
node probe.mjs webkit --states c3cure,c3shapecure --cells set,stream20,display,uneven,resume,accel --themes light --out $R/probe-lane-webkit.json > $R/probe-lane-webkit.log 2>&1; echo "lane rt rc=$? $(date '+%H:%M:%S')"
