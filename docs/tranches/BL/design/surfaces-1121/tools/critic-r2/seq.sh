#!/bin/bash
# seq.sh: every cell but the read candidate probes, on the critic's cure and base trees, one run
# at a time, WebKit first (its lock is contended); then the stacked tree in two projects.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1121/tools/critic-r2
export GREPV="probe · floor in a|probe · the candidate floor"
for p in webkit-phone webkit-desktop chromium-phone chromium-desktop; do
  for t in critic2-cure critic2-base; do
    port=$([ $t = critic2-base ] && echo 5761 || echo 5763)
    echo "== $t $p $(date +%H:%M:%S)"
    $L/run.sh $t $p $port $t-$p
  done
done
for p in webkit-phone chromium-desktop; do
  echo "== critic2-stack $p $(date +%H:%M:%S)"
  $L/run.sh critic2-stack $p 5765 critic2-stack-$p
done
echo "== done $(date +%H:%M:%S)"
