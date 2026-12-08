#!/usr/bin/env bash
# webkit.sh: the critic's WebKit reads, one guarded run under the WebKit lock: light, then Reduce Motion (plateLive and shrink).
set -euo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api/readings/critic-r3
echo "$(date +%T) queued" >> webkit.log
~/.claude/guard/guarded --exclusive webkit --timeout 15 -- bash -c 'echo "$(date +%T) lock taken" >> webkit.log; node probe.mjs webkit webkit-light.json && RM=1 node probe.mjs webkit webkit-rm.json plateLive,shrink' >> webkit.log 2>&1
echo "$(date +%T) exit $?" >> webkit.log
