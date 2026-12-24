#!/bin/bash
set -e
F=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/a11y-minor; C=$F/trees/a; export NODE_PATH=$C/node_modules
cd "$F/critic1/app" && OUT="$F/trees/out-critic-$1" ~/.claude/guard/guarded --timeout 15 -- "$C/node_modules/.bin/vite" build --config vite.config.ts --logLevel warn
