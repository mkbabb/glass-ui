#!/bin/bash
# Critic, round 4, Chromium: row 2's witnesses and row 3's glide cells on the cure and the
# base; the keyboard's next key on the cure (coarse-touch) and v11.3.1; the persistent face;
# the plant's row-3 witnesses.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
L=$D/critic4/leg.sh
W="a hover expands the collapsed|after Escape a hover|where (one key|two keys|a press) glided it|c4 r2p"
P4=chromium-headless-new,coarse-touch,chromium-headless-new-dark-reduce,coarse-touch-dark-reduce
echo "== head $(date +%T): $(git -C /Users/mkbabb/Programming/glass-ui rev-parse --short release/11.4.0)"
$L c4-cure r4 chromium - $P4 "$W" release-10-1-2.spec.ts release-10-1-3.spec.ts zz-c4-1141.spec.ts
$L c4-cure r4keys chromium - coarse-touch,chromium-headless-new-dark-reduce "c4 r2 Escape, hover, then (Tab|Shift)" zz-c4-1141.spec.ts
$L c4-bt bt chromium - $P4 "$W" release-10-1-2.spec.ts release-10-1-3.spec.ts zz-c4-1141.spec.ts
$L c4-1131 v1131 chromium - chromium-headless-new,coarse-touch "c4 r2 Escape, hover, then (Tab|Shift)|c4 r2p" zz-c4-1141.spec.ts
$L c4-fix fix chromium - chromium-headless-new,coarse-touch "a capture keeps|a resize keeps a run|a run keeps its|c4 r3" release-10-1-2.spec.ts zz-c4-1141.spec.ts
