#!/usr/bin/env bash
# round2.sh: round 2's runs in turn, each heavy run through the guard (WebKit under its
# exclusive lock; the builds, which take seconds, in its light lane): the builds, the rows and the apply check, the witness in Chromium and
# WebKit on both trees, round 1's player for the dip cells' red, the critic's player and
# route probe on the round-2 player, and the unit suite on the rows head. Each step's
# result goes to readings/; a step that fails is recorded and the next one runs.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
G=~/.claude/guard/guarded
W=$L/readings/w2
mkdir -p "$W"
step() { echo "== $(date '+%H:%M:%S') $*"; }
step build;    $G --light --timeout 10 -- "$L/tools/build-r2.sh" 2>&1 | grep -v WARNING | tail -3
step rows;     "$L/tools/rows.sh" 2>&1 | tail -12
step apply;    "$L/tools/apply-check.sh" 2>&1 | tail -10
step chromium; $G --timeout 60 -- "$L/tools/witness-run.sh" chromium 2>&1 | grep -v WARNING
step webkit;   $G --exclusive webkit --timeout 75 -- "$L/tools/witness-run.sh" webkit 2>&1 | grep -v WARNING
step r1-player-chromium; (cd "$L" && PLAYER=player-r1.js CELLS=player $G --timeout 15 -- node proof/witness.mjs chromium cure "$W/chromium-player-r1.json" > "$W/chromium-player-r1.log" 2>&1; tail -1 "$W/chromium-player-r1.log")
step r1-player-webkit;   (cd "$L" && PLAYER=player-r1.js CELLS=player $G --exclusive webkit --timeout 15 -- node proof/witness.mjs webkit cure "$W/webkit-player-r1.json" > "$W/webkit-player-r1.log" 2>&1; tail -1 "$W/webkit-player-r1.log")
step probe-chromium; (cd "$L" && $G --timeout 15 -- node critique-r1/probe.mjs chromium "$W/probe-r2-chromium.json" 2>&1 | grep -v WARNING | tail -2)
step probe-webkit;   (cd "$L" && $G --exclusive webkit --timeout 15 -- node critique-r1/probe.mjs webkit "$W/probe-r2-webkit.json" 2>&1 | grep -v WARNING | tail -2)
step unit;     $G --timeout 45 -- "$L/tools/unit.sh" rows unit-cure-r2 "$L/tools/vitest.cure.config.mts" 2>&1 | grep -v WARNING | tail -6
step done
