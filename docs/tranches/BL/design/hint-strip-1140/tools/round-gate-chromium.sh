#!/usr/bin/env bash
# round-gate-chromium.sh: the gate on Chromium, then the cure's paint and reduced-motion
# cells again with the trim bands clamped to the capture. Run under the guard.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140 || exit 2
node tools/witness.mjs --dist trees/dist-gate --engine chromium --label gate
node tools/witness.mjs --dist trees/dist-cure --engine chromium --label cure-paint --cells paint,prm
