#!/usr/bin/env bash
# final2.sh: every PROTOTYPE-2 reading on ONE build, one guarded run at a time.
set -u
H="$(cd "$(dirname "$0")" && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8; G=~/.claude/guard/guarded
step() { echo "== $(date '+%H:%M:%S') $1 (load $(sysctl -n vm.loadavg))" >> "$L/final2.log"; }
step "build"; (cd "$W" && VITE_DOCK_HOLD=1 $G --timeout 20 -- "$H/build.sh" . dist-wi8 > "$L/build-final2.log" 2>&1; git -C "$W" log -1 --format=%H > "$L/build-final2.sha")
step "chromium probes"; (cd "$H" && $G --timeout 80 -- ./session2.sh ./run2.sh chromium ../lists/p2.txt > "$L/p2-chromium.log" 2>&1; echo "rc=$?" >> "$L/p2-chromium.log")
step "chromium clock+g13+cost"; (cd "$H" && $G --timeout 30 --cpu-cores 0 -- ./session2.sh sh -c 'node clock2.mjs 5401 proto --engine chromium; node g13.mjs 5401 --engine chromium; node cost2.mjs 5401 proto' > "$L/side-chromium.log" 2>&1; echo "rc=$?" >> "$L/side-chromium.log")
step "webkit probes"; (cd "$H" && $G --exclusive webkit --timeout 90 -- ./session2.sh ./run2.sh webkit ../lists/p2.txt > "$L/p2-webkit.log" 2>&1; echo "rc=$?" >> "$L/p2-webkit.log")
step "webkit clock+g13"; (cd "$H" && $G --exclusive webkit --timeout 30 -- ./session2.sh sh -c 'node clock2.mjs 5401 proto --engine webkit; node g13.mjs 5401 --engine webkit' > "$L/side-webkit.log" 2>&1; echo "rc=$?" >> "$L/side-webkit.log")
step "library build"; (cd "$W" && $G --timeout 20 -- node node_modules/vite/bin/vite.js build --outDir dist-lib-p2 --emptyOutDir > "$L/build-lib-p2.log" 2>&1; echo "rc=$?" >> "$L/build-lib-p2.log")
step "units"; (cd "$W" && $G --timeout 20 -- node_modules/.bin/vitest run tests/components/custom/dock --maxWorkers=2 > "$L/units-final2.log" 2>&1; echo "rc=$?" >> "$L/units-final2.log")
step "done"
