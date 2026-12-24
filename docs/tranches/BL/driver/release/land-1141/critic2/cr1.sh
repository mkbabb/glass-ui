#!/usr/bin/env bash
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic2/leg.sh
$L cure cure chromium chromium-headless-new - zz-c2.spec.ts
$L b1140 b1140 chromium chromium-headless-new - zz-c2.spec.ts
