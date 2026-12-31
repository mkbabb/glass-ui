#!/bin/bash
# Round 2: the units, the types and the page of both cures.
cd "$(dirname "$0")"; R=$PWD/../readings; G=~/.claude/guard/guarded
for v in 1150 1200; do
 (cd ../trees/cure-$v && $G --light --timeout 10 -- npx vitest run --maxWorkers=2 tests/components/select > $R/r2-unit-$v.log 2>&1; $G --light --timeout 10 -- npx vue-tsc --noEmit -p tsconfig.src.json > $R/r2-tsc-$v.log 2>&1; echo "tsc exit $?" >> $R/r2-tsc-$v.log)
done
$G --timeout 15 -- node build.mjs cure-1150 cure-1200 > $R/r2-build.log 2>&1; echo "exit $?" >> $R/r2-build.log
