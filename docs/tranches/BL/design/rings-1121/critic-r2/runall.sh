#!/usr/bin/env bash
# runall.sh: the critic's five sweeps, one guarded run at a time (WebKit under the exclusive lock).
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/critic-r2 || exit 1
G=~/.claude/guard/guarded
run() { echo "$(date +%T) start $*"; "$@" 2>&1 | grep -v ARMED | tail -12; echo "$(date +%T) rc=${PIPESTATUS[0]}"; }
run $G --timeout 30 -- node probe.mjs chromium readings/chromium.json 0 0
run $G --timeout 30 -- node probe.mjs chromium readings/chromium-reduced.json 1 0
run $G --timeout 30 -- node probe.mjs chromium readings/chromium-forced.json 0 1
run $G --exclusive webkit --timeout 30 -- node probe.mjs webkit readings/webkit.json 0 0
run $G --exclusive webkit --timeout 30 -- node probe.mjs webkit readings/webkit-reduced.json 1 0
echo "$(date +%T) all done"
