#!/usr/bin/env bash
# runall4.sh: the Chromium follow-ups first (the WebKit lock is held by another session's runs),
# then every WebKit read under the exclusive lock. One guarded run at a time.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121/critic-r2 || exit 1
G=~/.claude/guard/guarded
run() { echo "$(date +%T) start $*"; "$@" 2>&1 | grep -v ARMED | tail -14; echo "$(date +%T) rc=${PIPESTATUS[0]}"; }
run $G --timeout 15 -- node inks.mjs chromium readings/inks-chromium.json
run $G --timeout 15 -- node rows2.mjs chromium readings/rows2-chromium.json
run $G --timeout 15 -- node inks2.mjs chromium readings/inks2-chromium.json
run $G --exclusive webkit --timeout 30 -- node probe.mjs webkit readings/webkit.json 0 0
run $G --exclusive webkit --timeout 30 -- node probe.mjs webkit readings/webkit-reduced.json 1 0
run $G --exclusive webkit --timeout 15 -- node rows2.mjs webkit readings/rows2-webkit.json
run $G --exclusive webkit --timeout 15 -- node inks2.mjs webkit readings/inks2-webkit.json
echo "$(date +%T) all done"
