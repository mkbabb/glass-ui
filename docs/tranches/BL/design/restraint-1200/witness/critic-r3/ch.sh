#!/bin/bash
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r3 || exit 1
for b in ahead cure; do node attack.mjs $b ${1:-chromium}; node masks.mjs $b ${1:-chromium}; done
