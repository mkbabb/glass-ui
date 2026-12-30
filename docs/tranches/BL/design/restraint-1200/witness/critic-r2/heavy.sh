#!/bin/bash
# the seat's witness page and suites, run again on the critic's own tree
R=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200; T=$R/trees/c2; W=$R/witness/critic-r2; L=$R/readings/critic-r2; Q=~/.claude/guard/guarded
cd $W || exit 1
mkdir -p seat && cp ../app/* seat/ && sed 's#path.join(HERE, "app", f)#path.join(HERE, "seat", f)#' ../build.mjs > build-seat.mjs
$Q --timeout 10 -- node build-seat.mjs $T cure2 > $L/build-seat.log 2>&1
diff -rq builds/cure2 ../builds/cure2 > $L/build-seat.diff; echo "page same as the seat's: $?" >> $L/steps.log
$Q --timeout 15 -- node marks.mjs cure2 > $L/marks-chromium.log 2>&1; echo "marks $?" >> $L/steps.log
$Q --timeout 15 -- node region.mjs cure2 > $L/region-chromium.log 2>&1; echo "region $?" >> $L/steps.log
cd $T || exit 1
rm -r tests/critic
$Q --timeout 20 -- npm run typecheck > $L/types.log 2>&1; echo "types $?" >> $L/steps.log
$Q --timeout 20 -- npm run build > $L/build-lib.log 2>&1; echo "lib $?" >> $L/steps.log
$Q --timeout 40 -- npx vitest run --maxWorkers=2 > $L/unit.log 2>&1; echo "unit $?" >> $L/steps.log
echo done >> $L/steps.log
