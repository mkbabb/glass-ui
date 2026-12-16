#!/usr/bin/env bash
# round3-rerun.sh: the three steps of round3.sh the guard refused at 18:41 for low disk
# (free 38G), run once more after its marker cleared at 18:55: the witness on both trees in
# WebKit and then Chromium, and the unit suite on the rows head.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
G=~/.claude/guard/guarded
W=$L/readings/w3
step() { echo "== $(date '+%H:%M:%S') $*"; }
cd "$L" || exit 2
step webkit;   W=$W $G --exclusive webkit --timeout 75 -- "$L/tools/witness-run.sh" webkit 2>&1 | grep -v WARNING
step chromium; W=$W $G --timeout 60 -- "$L/tools/witness-run.sh" chromium 2>&1 | grep -v WARNING
step unit;     $G --timeout 45 -- "$L/tools/unit.sh" rows unit-cure-r3 "$L/tools/vitest.cure.config.mts" 2>&1 | grep -v WARNING | tail -6
step done
