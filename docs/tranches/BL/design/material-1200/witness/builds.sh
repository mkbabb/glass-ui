#!/bin/bash
# builds.sh: the witness page and the demo of the lane (master) and of the lane on the lanes ahead (onahead), then the package there, for the units
set -e
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; T=$M/trees/t; G=~/.claude/guard/guarded
for p in "master cure" "onahead ahead"; do set -- $p; git -C "$T" checkout -q "$1"; ln -sfn /Users/mkbabb/Programming/.glass-release-1140/node_modules "$T/node_modules"; bash "$M/witness/cure-build.sh" "$2" 2>&1 | grep -E 'built|rror'; done
cd "$T"; $G --light -- npx vue-tsc --noEmit; $G --light -- npx vue-tsc --noEmit -p tsconfig.test.json; echo types clean
$G --timeout 30 -- npx vite build > "$M/readings/build-lib-ahead.log" 2>&1; echo the package builds
rm -r dist-demo; cp -R "$M/witness/demo/ahead" dist-demo
