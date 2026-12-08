#!/usr/bin/env bash
# runs.sh <engine>: the four modes (light, dark, each with and without Reduce Motion), one browser per mode, in one
# guarded run; WebKit under the WebKit lock. The flip cell sets its own scheme, so it runs in the light modes. Each mode writes <engine>-<scheme>[-rm].json and a line to runs.log.
set -euo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api/readings/critic-r4
E=$1
EX=(); [ "$E" = webkit ] && EX=(--exclusive webkit)
echo "$(date +%T) $E queued" >> runs.log
~/.claude/guard/guarded ${EX[@]+"${EX[@]}"} --timeout 30 -- bash -c "
  echo \"\$(date +%T) $E started\" >> runs.log
  node probe.mjs $E $E-light.json plate,flip,shrink,fast,back > $E-light.log 2>&1
  SCHEME=dark node probe.mjs $E $E-dark.json plate,shrink,fast,back > $E-dark.log 2>&1
  RM=1 node probe.mjs $E $E-light-rm.json plate,flip,shrink,fast,back > $E-light-rm.log 2>&1
  RM=1 SCHEME=dark node probe.mjs $E $E-dark-rm.json plate,shrink,fast,back > $E-dark-rm.log 2>&1
" 2>&1 | { grep -v ARMED || true; } | tail -3
echo "$(date +%T) $E exit ${PIPESTATUS[0]}" >> runs.log
