#!/usr/bin/env bash
# round-chromium.sh: the Chromium readings for v11.3.0, the stack and the four plants, one
# browser run after another. Run under the guard.
set -u
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/hint-strip-1140 || exit 2
node tools/witness.mjs --dist trees/dist-base --engine chromium --label base
node tools/witness.mjs --dist trees/dist-stack --engine chromium --label stack
node tools/witness.mjs --dist trees/dist-plant-nocover --engine chromium --label plant-nocover --cells toolbar,column,moving,capped
node tools/witness.mjs --dist trees/dist-plant-nobridge --engine chromium --label plant-nobridge --cells toolbar,column
node tools/witness.mjs --dist trees/dist-plant-noplace --engine chromium --label plant-noplace --cells moving,toolbar
node tools/witness.mjs --dist trees/dist-plant-masktrack --engine chromium --label plant-masktrack --cells paint,prm --pointers fine
