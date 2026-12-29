#!/usr/bin/env bash
# run.sh: critic round 3's runs, one after another.
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; G=~/.claude/guard/guarded; cd "$D"
if [ "${1:-}" != webkit ]; then
$G --timeout 20 -- node tools/witness.mjs --engine chromium --dist trees/dist-ahead-9 --label c3-ahead --cells parts,own,marks | tail -1
$G --timeout 20 -- node tools/witness.mjs --engine chromium --dist trees/dist-base-2 --api old --label c3-base --cells parts | tail -1
$G --timeout 20 -- node tools/witness.mjs --engine chromium --dist trees/dist-round2 --label c3-round2 --cells marks,own | tail -1
$G --timeout 20 -- node tools/witness.mjs --engine chromium --dist trees/dist-round2 --label c3-round2old --own old --cells own | tail -1
fi
$G --exclusive webkit --timeout 20 -- node tools/critic-3/probe.mjs webkit trees/dist-ahead-9
$G --exclusive webkit --timeout 20 -- node tools/witness.mjs --engine webkit --dist trees/dist-ahead-9 --label c3-ahead --cells own,marks --widths 390 | tail -1
echo RUNS DONE
