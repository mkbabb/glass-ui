#!/bin/bash
# Build seat, round 2: the witness cells on the base src (red before) and the cure (green
# after), in WebKit 2287 and 2370, one lock for all four legs.
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tests-1141
G="after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover expands|a capture keeps a scrolled run|a resize keeps a run resting|b1 ·|b2 ·|b3 ·"
S="tests-visual/release-10-1-3.spec.ts tests-visual/release-10-1-2.spec.ts tests-visual/zz-b2-1141.spec.ts"
$D/build2/run-webkit.sh $D/trees/base-380ec2b57 red2 "$G" $S
$D/build2/run-webkit.sh $D/trees/cure-380ec2b57 green1 "$G" $S
