#!/usr/bin/env bash
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic3/leg.sh
for b in cure b1140; do $L $b $b.near 2287,2370 webkit "near 844" zz-c3.spec.ts; done
$L cure cure.rot 2287,2370 webkit "a rotation|held press|wheel in a glide|after Escape a hover" release-10-1-2.spec.ts release-10-1-3.spec.ts
