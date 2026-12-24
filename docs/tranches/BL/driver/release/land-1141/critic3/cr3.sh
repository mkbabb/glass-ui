#!/usr/bin/env bash
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic3/leg.sh
$L r2was r2was.rot chromium chromium-headless-new "a rotation" release-10-1-2.spec.ts
$L cure cure.rot chromium chromium-headless-new,coarse-touch-dark-reduce "a rotation|held press|wheel in a glide|after Escape a hover|a capture keeps a scrolled run|a resize keeps a run|a run keeps its" release-10-1-2.spec.ts release-10-1-3.spec.ts
