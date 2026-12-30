#!/bin/bash
# build.sh <label>: the tree's library build, types, package check and demo; logs in readings/
set -e
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200; cd "$D/trees/${TREE:-t}"
npx vite build > "$D/readings/$1-build.log" 2>&1 && echo "build ok"
npm run typecheck > "$D/readings/$1-types.log" 2>&1 && echo "types ok"
npm run verify:package > "$D/readings/$1-package.log" 2>&1 && echo "package ok"
npm run demo:dist:build > "$D/readings/$1-demo.log" 2>&1 && echo "demo ok"
