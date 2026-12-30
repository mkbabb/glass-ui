#!/bin/bash
# gate.sh <label>: build, types, package check, demo, then the whole unit suite and the browser suite, on the tree as it stands
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200; "$D/tools/build.sh" "$1"; cd "$D/trees/${TREE:-t}" || exit 2
npm run payload > "$D/readings/$1-payload.log" 2>&1
npx vitest run --maxWorkers=2 > "$D/readings/$1-unit.log" 2>&1; grep -E "^ FAIL|Tests  |Test Files" "$D/readings/$1-unit.log" | sort -u | cut -c1-200
npx vitest run --config vitest.browser.config.ts --maxWorkers=1 > "$D/readings/$1-browser.log" 2>&1; grep -E "^ FAIL|Tests  |Test Files" "$D/readings/$1-browser.log" | sort -u | cut -c1-200
