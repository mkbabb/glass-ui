#!/bin/bash
# build.sh <base|cure|stack>: the page from trees/${TREE:-c}, which must already stand at that code.
set -e
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/a11y-minor; export TREE=${TREE:-c}; export NODE_PATH=$F/trees/$TREE/node_modules
cd "$F/critic4/app" && OUT="$F/trees/out-critic4-$1" ~/.claude/guard/guarded --timeout 15 -- "$F/trees/$TREE/node_modules/.bin/vite" build --config vite.config.ts --logLevel warn
