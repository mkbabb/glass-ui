#!/usr/bin/env bash
# runall2.sh: the sweeps again with the context's colour scheme set (the r2 mount's
# DarkModeToggle reset .dark from the system scheme in the first chain). One guarded run at a time.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/critic-r2 || exit 1
G=~/.claude/guard/guarded
run() { echo "$(date +%T) start $*"; "$@" 2>&1 | grep -v ARMED | tail -12; echo "$(date +%T) rc=${PIPESTATUS[0]}"; }
run $G --timeout 30 -- node probe.mjs chromium readings/chromium-dark.json 0 0 dark
run $G --timeout 30 -- node probe.mjs chromium readings/chromium-reduced-dark.json 1 0 dark
run $G --timeout 30 -- node probe.mjs chromium readings/chromium-forced.json 0 1
run $G --timeout 20 -- node rows.mjs chromium readings/rows-chromium.json
run $G --timeout 20 -- node inks.mjs chromium readings/inks-chromium.json
run $G --exclusive webkit --timeout 30 -- node probe.mjs webkit readings/webkit.json 0 0
run $G --exclusive webkit --timeout 30 -- node probe.mjs webkit readings/webkit-reduced.json 1 0
echo "$(date +%T) all done"
