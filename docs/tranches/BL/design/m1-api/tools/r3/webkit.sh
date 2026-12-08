#!/usr/bin/env bash
# webkit.sh: round 3's WebKit reads, in one guarded run under the machine's WebKit lock (one browser per probe
# invocation, run one after another), into readings/r3/webkit-*.{json,log}; the lock's wait and hold in
# readings/r3/webkit.log.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
R=$D/readings/r3
cd "$D/tools/r3"
echo "$(date +%T) queued" >> "$R/webkit.log"
~/.claude/guard/guarded --exclusive webkit --timeout 30 -- bash -c "
  set -u
  cd '$D/tools/r3'
  echo \"\$(date +%T) lock taken\" >> '$R/webkit.log'
  node probe.mjs webkit '$R/webkit-light.json' light plate3,hlSnap,hlFrames,daraPalette,midGlide,highlight,emptyLeave,scrimLive,demoRows > '$R/webkit-light.log' 2>&1; echo \"light rc=\$?\" >> '$R/webkit.log'
  PAGE= node probe.mjs webkit '$R/webkit-light-ground.json' light plate3 > '$R/webkit-light-ground.log' 2>&1; echo \"ground rc=\$?\" >> '$R/webkit.log'
  RM=1 node probe.mjs webkit '$R/webkit-rm.json' light rmReorder,hlFrames,emptyLeave,scrimLive > '$R/webkit-rm.log' 2>&1; echo \"rm rc=\$?\" >> '$R/webkit.log'
  node probe.mjs webkit '$R/webkit-dark.json' dark plate3,hlFrames > '$R/webkit-dark.log' 2>&1; echo \"dark rc=\$?\" >> '$R/webkit.log'
  ROWS=400 node probe.mjs webkit '$R/webkit-listperf-400.json' light listPerf > '$R/webkit-listperf-400.log' 2>&1; echo \"listperf rc=\$?\" >> '$R/webkit.log'
  echo \"\$(date +%T) done\" >> '$R/webkit.log'
" >> "$R/webkit.log" 2>&1 || echo "$(date +%T) guarded exit $?" >> "$R/webkit.log"
