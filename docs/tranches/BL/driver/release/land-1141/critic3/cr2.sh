#!/usr/bin/env bash
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141/critic3/leg.sh
for b in cure b1140; do $L $b $b.near chromium chromium-headless-new near zz-c3.spec.ts; done
