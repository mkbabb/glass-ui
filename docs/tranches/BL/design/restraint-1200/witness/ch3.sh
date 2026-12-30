#!/bin/bash
# ch3.sh: round 3's Chromium runs, one browser at a time, then the library build, the package check and the unit run.
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness; cd $W || exit 1
G=~/.claude/guard/guarded; R=$W/../readings; T=$W/../trees/t; say() { echo "$1 $2 $(date +%T)" >> $R/r3-steps.log; }
$G --timeout 15 -- node region.mjs cure3 > $R/region-cure3-chromium.log 2>&1; say region $?
$G --timeout 15 -- node marks.mjs cure3 > $R/marks-cure3-chromium.log 2>&1; say marks $?
$G --timeout 15 -- node tone.mjs cure3 > $R/tone-cure3-chromium.log 2>&1; say tone $?
MOTION=no-preference TAG=-r3 $G --timeout 40 -- node parts.mjs r3 > $R/parts-r3-chromium.log 2>&1; say parts $?
cd $T || exit 1
$G --timeout 20 -- npm run build > $R/build-lib-r3.log 2>&1; say lib $?
$G --timeout 20 -- npm run verify:package > $R/package-r3.log 2>&1; say package $?
$G --timeout 40 -- npx vitest run --maxWorkers=2 > $R/unit-r3-ahead.log 2>&1; say unit $?
