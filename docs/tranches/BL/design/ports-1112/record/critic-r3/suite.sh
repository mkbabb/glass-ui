#!/usr/bin/env bash
# suite.sh <tree> <branch>: the whole vitest suite (--maxWorkers=2) at <branch>, JSON
# report into record/critic-r3/suite-<tree>-<branch>.json; the tree is put back on base.
source "$(dirname "$0")/lib.sh"
P="$TREES/$1"
t "$P" checkout -q -f "$2"; t "$P" clean -qfd -e node_modules -e .vite-cache
set +e
( cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$CR/suite-$1-$2.json" ) > "$CR/suite-$1-$2.log" 2>&1; code=$?
set -e
t "$P" checkout -q -f base
node -e '
const r=require(process.argv[1]);const f=[];for(const tf of r.testResults){for(const a of tf.assertionResults) if(a.status==="failed") f.push(tf.name.replace(/.*\/critic-r3-[a-z0-9]+\//,"")+" > "+a.fullName); if(tf.status==="failed"&&!tf.assertionResults.some(a=>a.status==="failed")) f.push(tf.name.replace(/.*\/critic-r3-[a-z0-9]+\//,"")+" (file failed: "+String(tf.message).slice(0,120)+")");}
console.log(process.argv[2]+": files "+r.numTotalTestSuites+" tests "+r.numTotalTests+" passed "+r.numPassedTests+" failed "+r.numFailedTests);for(const x of f) console.log("  FAIL "+x)' "$CR/suite-$1-$2.json" "$1 $2 (exit $code)"
