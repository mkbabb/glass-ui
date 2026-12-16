#!/usr/bin/env bash
# The second round-3 seat's WebKit runs, in turn under one lock. Run through:
#   guarded --exclusive webkit --cpu-cores 0 --timeout 45 -- bash witness/run-webkit-b.sh
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/glide-1140/critic-r3/witness || exit 2
R=../readings
echo "start $(date '+%H:%M:%S')"
BUSY_MS=150 ./seat.sh node probe.mjs webkit --states c3stackS,c3cureS,c3trialS --cells heavy --themes light,dark --out $R/b-heavy150-webkit.json > $R/b-heavy150-webkit.log 2>&1; echo "heavy150 rc=$? $(date '+%H:%M:%S')"
BUSY_MS=50 ./seat.sh node probe.mjs webkit --states c3cureS,c3trialS --cells heavy --fx heavyNone,heavyAfter,heavyBefore,heavyRender,heavyIdleBefore --themes light --out $R/b-heavy50-webkit.json > $R/b-heavy50-webkit.log 2>&1; echo "heavy50 rc=$? $(date '+%H:%M:%S')"
