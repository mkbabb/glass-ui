#!/bin/bash
# ch6.sh: over sheets-1200's newest cut: the demo, the library, the package check, the types and the unit run
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness; G=~/.claude/guard/guarded; R=$W/../readings; T=$W/../trees/t; test -d $T/.git && cd $T || exit 1
say() { echo "$1 $2 $(date +%T)" >> $R/r4-steps.log; }; echo "over the newest cuts" >> $R/r4-steps.log
$G --timeout 20 -- npm run typecheck > $R/types-r4.log 2>&1; say types $?
$G --timeout 20 -- npm run demo:dist:build > $R/build-demo-r4.log 2>&1; say demo $?
$G --timeout 20 -- npm run build > $R/build-lib-r4.log 2>&1; say lib $?
$G --timeout 20 -- npm run verify:package > $R/package-r4.log 2>&1; say package $?
$G --timeout 40 -- npx vitest run --maxWorkers=2 > $R/unit-r4-ahead.log 2>&1; say unit $?
echo done6 >> $R/r4-steps.log
