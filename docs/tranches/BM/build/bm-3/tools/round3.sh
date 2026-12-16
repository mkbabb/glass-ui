#!/usr/bin/env bash
# round3.sh: round 3's runs in turn, each heavy run through the guard (WebKit under its
# exclusive lock, queued first): round 2's player and demo under the new cells (their red),
# the one-picture site fade, the witness on both trees in WebKit and then Chromium, and the
# unit suite on the rows head. Each step's result goes to readings/w3/ or readings/; a step
# that fails is recorded and the next one runs.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
G=~/.claude/guard/guarded
W=$L/readings/w3
mkdir -p "$W"
step() { echo "== $(date '+%H:%M:%S') $*"; }
cd "$L" || exit 2
step webkit-r2;        DEMO=demo-r2 PLAYER=player-r2.js CELLS=player,reduced $G --exclusive webkit --timeout 20 -- node proof/witness.mjs webkit cure "$W/webkit-r2.json" > "$W/webkit-r2.log" 2>&1; tail -1 "$W/webkit-r2.log"
step webkit-site-fade; $G --exclusive webkit --timeout 10 -- node proof/site-fade.mjs webkit "$W/site-fade-webkit.json" 2>&1 | grep -v WARNING | tail -1
step webkit;           W=$W $G --exclusive webkit --timeout 75 -- "$L/tools/witness-run.sh" webkit 2>&1 | grep -v WARNING
step chromium;         W=$W $G --timeout 60 -- "$L/tools/witness-run.sh" chromium 2>&1 | grep -v WARNING
step unit;             $G --timeout 45 -- "$L/tools/unit.sh" rows unit-cure-r3 "$L/tools/vitest.cure.config.mts" 2>&1 | grep -v WARNING | tail -6
step done
