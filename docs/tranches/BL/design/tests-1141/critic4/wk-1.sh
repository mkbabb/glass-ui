#!/bin/bash
# Critic, round 4, WebKit call 1: item 1's witness red on round 3 and green on round 4; the
# two residual rest paths; item 2's witness red on the base and green on the cure; the
# keyboard's next key on the cure and on v11.3.1; the other row-3 witnesses on the cure.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
L=$D/critic4/leg.sh
G693="where (one key|two keys|a press) glided it"
echo "== head $(date +%T): $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short release/11.4.0)"
$L c4-r3t r3t webkit 2287 webkit "$G693|c4 r3" release-10-1-2.spec.ts zz-c4-1141.spec.ts
$L c4-cure r4 webkit 2287,2370 webkit "a capture keeps|a resize keeps a run|a run keeps its|after Escape a hover|c4 r3|c4 r2" release-10-1-2.spec.ts release-10-1-3.spec.ts zz-c4-1141.spec.ts
$L c4-cure r4dark webkit 2287,2370 webkit-dark-reduce "$G693|after Escape a hover|c4 r2 Escape, hover, then (Tab|Shift)" release-10-1-2.spec.ts release-10-1-3.spec.ts zz-c4-1141.spec.ts
$L c4-bt bt webkit 2287,2370 webkit "$G693|after Escape a hover|c4 r3" release-10-1-2.spec.ts release-10-1-3.spec.ts zz-c4-1141.spec.ts
$L c4-1131 v1131 webkit 2287,2370 webkit "c4 r2 Escape, hover, then (Tab|Shift)" zz-c4-1141.spec.ts
