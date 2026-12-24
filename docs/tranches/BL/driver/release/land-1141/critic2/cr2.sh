#!/usr/bin/env bash
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic2/leg.sh
for b in cure b1140 plant; do $L $b $b.2 chromium chromium-headless-new,chromium-headless-new-dark-reduce "focus 844|focus 932|focus 32|focus 7" zz-c2.spec.ts; done
$L plant plant.w chromium chromium-headless-new,coarse-touch "after a clickless, cancel-less|a focus after a clickless touch press|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its|a rotation" release-10-1-3.spec.ts release-10-1-2.spec.ts
