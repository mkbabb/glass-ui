#!/usr/bin/env bash
# runall2.sh: the PROTOTYPE-2 probe pass, Chromium then WebKit 2287, one guarded run each.
set -u
H="$(cd "$(dirname "$0")" && pwd)"; L="$H/../logs"; G=~/.claude/guard/guarded
echo "== $(date '+%H:%M:%S') chromium (load $(sysctl -n vm.loadavg))" >> "$L/p2-pass.log"
(cd "$H" && $G --timeout 80 -- ./session2.sh ./run2.sh chromium ../lists/p2.txt > "$L/p2-chromium.log" 2>&1; echo "rc=$?" >> "$L/p2-chromium.log")
echo "== $(date '+%H:%M:%S') webkit (load $(sysctl -n vm.loadavg))" >> "$L/p2-pass.log"
(cd "$H" && $G --exclusive webkit --timeout 90 -- ./session2.sh ./run2.sh webkit ../lists/p2.txt > "$L/p2-webkit.log" 2>&1; echo "rc=$?" >> "$L/p2-webkit.log")
echo "== $(date '+%H:%M:%S') done" >> "$L/p2-pass.log"
