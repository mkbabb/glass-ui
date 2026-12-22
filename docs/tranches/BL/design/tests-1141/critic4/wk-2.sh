#!/bin/bash
# Critic, round 4, WebKit call 2: the feasibility plant (readRest waits while a hand, a
# settle or a glide owns the run; never a row) on the residual cells and every row-3 witness.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
L=$D/critic4/leg.sh
echo "== head $(date +%T): $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short release/11.4.0)"
$L c4-fix fix webkit 2287,2370 webkit "a capture keeps|a resize keeps a run|a run keeps its|c4 r3" release-10-1-2.spec.ts zz-c4-1141.spec.ts
$L c4-fix fixdark webkit 2287 webkit-dark-reduce "where (one key|two keys|a press) glided it|c4 r3" release-10-1-2.spec.ts zz-c4-1141.spec.ts
