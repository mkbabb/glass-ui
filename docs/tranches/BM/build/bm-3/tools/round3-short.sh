#!/usr/bin/env bash
# round3-short.sh: round 3's runs of what changed, each heavy run through the guard, one at a
# time. The round-3 demo differs from round 2's in the route transition's module alone
# (readings/w3/demo-diff.txt) and the player's bundle, so the witness reads the player, cold
# and reduced families on both trees here, and the other families keep round 2's readings
# (readings/w2/). Then the unit suite on the rows head, and the same witness cells in WebKit
# under its exclusive lock. The critic's round-2 player probe runs once in Chromium.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
G=~/.claude/guard/guarded
W=$L/readings/w3
step() { echo "== $(date '+%H:%M:%S') $*"; }
cd "$L" || exit 2
run() { # engine
  CELLS=player,cold,reduced node proof/witness.mjs "$1" cure "$W/$1-cure.json" > "$W/$1-cure.log" 2>&1; echo "$1 cure rc=$?: $(tail -1 "$W/$1-cure.log")"
  CELLS=player,cold,reduced node proof/witness.mjs "$1" base "$W/$1-base.json" > "$W/$1-base.log" 2>&1; echo "$1 base rc=$?: $(tail -1 "$W/$1-base.log")"
}
export -f run; export W
step chromium;   $G --timeout 20 -- bash -c 'cd "$0" && run chromium' "$L" 2>&1 | grep -v WARNING
step probe2;     $G --timeout 10 -- node critique-r2/probe2.mjs chromium "$W/probe2-r3-chromium.json" 2>&1 | grep -v WARNING | tail -2
step unit;       $G --timeout 45 -- "$L/tools/unit.sh" rows unit-cure-r3 "$L/tools/vitest.cure.config.mts" 2>&1 | grep -v WARNING | tail -6
step webkit;     $G --exclusive webkit --timeout 25 -- bash -c 'cd "$0" && run webkit' "$L" 2>&1 | grep -v WARNING
step done
