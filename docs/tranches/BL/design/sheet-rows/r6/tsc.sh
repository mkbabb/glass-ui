#!/usr/bin/env bash
# tsc.sh: vue-tsc on trees/sr6 as it stands (the source project and the test project).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r6/lib.sh"
echo "== $(date +%T) typecheck $(t "$T" branch --show-current) (tree $(t "$T" rev-parse --short 'HEAD^{tree}')), changes: $(t "$T" status --porcelain | wc -l | tr -d ' ')"
cd "$T"
st=0; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit > .tsc-src.log 2>&1 || st=$?; tail -8 .tsc-src.log; echo "src exit $st"; rm -f .tsc-src.log
st=0; node node_modules/vue-tsc/bin/vue-tsc.js --noEmit -p tsconfig.test.json > .tsc-test.log 2>&1 || st=$?; tail -8 .tsc-test.log; echo "test exit $st"; rm -f .tsc-test.log
echo "== $(date +%T) done"
