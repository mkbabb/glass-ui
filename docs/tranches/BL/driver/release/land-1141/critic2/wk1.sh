#!/usr/bin/env bash
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic2/leg.sh
for b in cure b1140 plant; do $L $b $b.2 2287,2370 webkit "focus 844|focus 32" zz-c2.spec.ts; done
$L plant plant.w 2287 webkit "a capture keeps a scrolled run|a resize keeps a run|a run keeps its|a rotation" release-10-1-2.spec.ts
$L cure cure.w 2287,2370 webkit "a rotation|held press|wheel in a glide|after Escape a hover" release-10-1-2.spec.ts release-10-1-3.spec.ts
