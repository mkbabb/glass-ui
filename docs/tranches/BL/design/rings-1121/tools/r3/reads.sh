#!/usr/bin/env bash
# r3/reads.sh: round 3's final reads, one guarded run at a time. Chromium: the round 3 cells with
# motion on, the rows and Home Assistant cells under Reduce Motion (and again with the paired gate),
# and round 2's ring reads with motion on, under Reduce Motion and under forced colours. Then WebKit,
# in one hold of the WebKit lock: the ink and Home Assistant cells again, and those cells and the
# rows under Reduce Motion.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/rings-1121
G=~/.claude/guard/guarded
cd "$L" || exit 1
R=readings/r3
run() { echo "$(date +%T) $*"; $G --timeout 15 -- "$@" 2>&1 | grep -v ARMED | tail -2; }
run node tools/r3/probe.mjs chromium $R/chromium.json light,dark 0
run node tools/r3/probe.mjs chromium $R/chromium-reduced.json light,dark 1 rows,ha
R3_PAIR=1 run node tools/r3/probe.mjs chromium $R/chromium-reduced-pair.json light,dark 1 ha
run node tools/r2/probe.mjs chromium $R/r2rings-chromium.json light,dark 0 0
run node tools/r2/probe.mjs chromium $R/r2rings-chromium-reduced.json light,dark 1 0
run node tools/r2/probe.mjs chromium $R/r2rings-chromium-forced.json light,dark 0 1
echo "$(date +%T) webkit"
$G --exclusive webkit --timeout 20 -- bash -c "cd '$L' && node tools/r3/probe.mjs webkit $R/webkit-final.json light,dark 0 inks,ha && node tools/r3/probe.mjs webkit $R/webkit-reduced.json light,dark 1 rows,ha" 2>&1 | grep -v ARMED | tail -3
echo "$(date +%T) done"
