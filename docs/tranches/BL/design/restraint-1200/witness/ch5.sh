#!/bin/bash
# ch5.sh: round 4's last Chromium runs over the demo and the witness page, one browser at a time, then the library build, the package check and the unit run.
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness; cd $W || exit 1
G=~/.claude/guard/guarded; R=$W/../readings; T=$W/../trees/t; test -d $T/.git || exit 1; say() { echo "$1 $2 $(date +%T)" >> $R/r4-steps.log; }
$G --timeout 10 -- bash r4-build.sh r4 > $R/r4-build.log 2>&1; say page $?
$G --timeout 15 -- node marks.mjs r4 chromium > $R/marks-r4-chromium.log 2>&1; say marks $?
ONLY=page,card,grey TAG=-page $G --timeout 14 -- node masks.mjs r4 chromium > $R/masks-r4-page-chromium.log 2>&1; say masks-page $?; node moves.mjs r3 r4 chromium > $R/moves-r3-r4-chromium.log; say moves $?
$G --timeout 15 -- node tone.mjs r4 chromium > $R/tone-r4-chromium.log 2>&1; say tone $?
(cd $T && $G --timeout 15 -- env GLASS_BROWSER=chromium npx vitest run --config vitest.browser.config.ts tests/styles/press-layer.browser.test.ts > $R/press-layer-chromium.log 2>&1); say press-layer $?
(cd $T && $G --timeout 20 -- npm run demo:dist:build) > $R/build-demo-r4.log 2>&1; say demo $?
mkdir -p demo/r4 && rsync -a --delete $T/dist-demo/ demo/r4/
$G --timeout 15 -- node rows.mjs r4 chromium > $R/rows-r4-chromium.log 2>&1; say rows $?
$G --timeout 30 -- node buttons.mjs demo/r4 r4 chromium > $R/buttons-r4-chromium.log 2>&1; say buttons $?
TAG=-r4 $G --timeout 60 -- node parts.mjs r4 chromium > $R/parts-r4-chromium.log 2>&1; say parts $?
cd $T || exit 1
$G --timeout 20 -- npm run build > $R/build-lib-r4.log 2>&1; say lib $?
$G --timeout 20 -- npm run verify:package > $R/package-r4.log 2>&1; say package $?
$G --timeout 20 -- npm run typecheck > $R/types-r4.log 2>&1; say types $?
$G --timeout 40 -- npx vitest run --maxWorkers=2 > $R/unit-r4-ahead.log 2>&1; say unit $?
echo done >> $R/r4-steps.log
