#!/usr/bin/env bash
# webkit.sh: round 4's WebKit reads of plateLive, plateOff and shrink, light and dark, with and without Reduce Motion, in
# one guarded run under the machine's WebKit lock (one browser per probe invocation, one after another), into
# readings/r4/webkit-*.{json,log}; the lock's wait and hold in readings/r4/webkit.log.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
R=$D/readings/r4
cd "$D/tools/r4"
echo "$(date +%T) queued" >> "$R/webkit.log"
~/.claude/guard/guarded --exclusive webkit --timeout 30 -- bash -c "
  set -u
  cd '$D/tools/r4'
  echo \"\$(date +%T) lock taken\" >> '$R/webkit.log'
  node probe.mjs webkit '$R/webkit-light.json' plateLive,plateOff,shrink > '$R/webkit-light.log' 2>&1; echo \"light rc=\$?\" >> '$R/webkit.log'
  RM=1 node probe.mjs webkit '$R/webkit-light-rm.json' plateLive,plateOff,shrink > '$R/webkit-light-rm.log' 2>&1; echo \"light-rm rc=\$?\" >> '$R/webkit.log'
  SCHEME=dark node probe.mjs webkit '$R/webkit-dark.json' plateLive,plateOff,shrink > '$R/webkit-dark.log' 2>&1; echo \"dark rc=\$?\" >> '$R/webkit.log'
  SCHEME=dark RM=1 node probe.mjs webkit '$R/webkit-dark-rm.json' plateLive,plateOff,shrink > '$R/webkit-dark-rm.log' 2>&1; echo \"dark-rm rc=\$?\" >> '$R/webkit.log'
  echo \"\$(date +%T) done\" >> '$R/webkit.log'
" >> "$R/webkit.log" 2>&1 || echo "$(date +%T) guarded exit $?" >> "$R/webkit.log"
