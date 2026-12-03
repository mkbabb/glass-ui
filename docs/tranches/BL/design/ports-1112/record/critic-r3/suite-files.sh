#!/usr/bin/env bash
# suite-files.sh <tree> <branch> <label> <file>...: vitest on the named files at <branch>
# (--maxWorkers=2), prints each failing test; the tree is put back on base.
source "$(dirname "$0")/lib.sh"
P="$TREES/$1"; B="$2"; L="$3"; shift 3
t "$P" checkout -q -f "$B"; t "$P" clean -qfd -e node_modules -e .vite-cache
set +e
( cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$CR/files-$L.json" "$@" ) > "$CR/files-$L.log" 2>&1
set -e
t "$P" checkout -q -f base
node -e '
const r=require(process.argv[1]);console.log(process.argv[2]+": tests "+r.numTotalTests+" failed "+r.numFailedTests);
for(const tf of r.testResults){const n=tf.name.replace(/.*\/critic-r3-[a-z0-9]+\//,"");for(const a of tf.assertionResults) if(a.status==="failed") console.log("  FAIL "+n+" > "+a.fullName); if(tf.status==="failed"&&!tf.assertionResults.some(a=>a.status==="failed")) console.log("  FAIL "+n+" (file failed)");}' "$CR/files-$L.json" "$L"
