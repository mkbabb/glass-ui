#!/bin/bash
set -e
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness/critic-r3
git -C /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/c3 checkout -q ahead; node build.mjs /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/c3 ahead; git -C /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/c3 checkout -q work; node build.mjs /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/trees/c3 cure
