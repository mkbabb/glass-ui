#!/usr/bin/env bash
# runs.sh <engine> <name> <scheme> <cells>: one guarded probe run of tools/r3/probe.mjs (WebKit under the machine's
# WebKit lock), its JSON and log in readings/r3/<name>.{json,log}. RM=1 reads under Reduce Motion; PAGE= reads over
# the page's own ground (unset: a white page); ROWS sets listPerf's rows.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
cd "$D/tools/r3"
engine=$1 name=$2 scheme=$3 cells=$4
lock=(); [ "$engine" = webkit ] && lock=(--exclusive webkit)
~/.claude/guard/guarded ${lock[@]+"${lock[@]}"} --timeout 20 -- node probe.mjs "$engine" "$D/readings/r3/$name.json" "$scheme" "$cells" > "$D/readings/r3/$name.log" 2>&1 && echo "$name ok" || echo "$name exit $?"
