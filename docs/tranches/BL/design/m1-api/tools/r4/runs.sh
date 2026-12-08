#!/usr/bin/env bash
# runs.sh <engine> <name> <cells>: one guarded probe run of tools/r4/probe.mjs, its JSON and log in
# readings/r4/<name>.{json,log}. RM=1 reads under Reduce Motion; SCHEME=dark the dark scheme. Chromium only:
# WebKit runs go through webkit.sh, under the machine's WebKit lock.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
cd "$D/tools/r4"
engine=$1 name=$2 cells=$3
[ "$engine" = chromium ] || { echo "chromium only"; exit 1; }
~/.claude/guard/guarded --timeout 20 -- node probe.mjs "$engine" "$D/readings/r4/$name.json" "$cells" > "$D/readings/r4/$name.log" 2>&1 && echo "$name ok" || echo "$name exit $?"
