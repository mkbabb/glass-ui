#!/usr/bin/env bash
# unit.sh <tree> <branch> <out-name> [all]: checks <branch> out in the critic's tree and
# runs vitest (--maxWorkers=2) on the rows' test files, or the whole suite with "all",
# writing a JSON report to record/critic-r2/<out-name>.json. Puts the tree back on base.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
P="$TREES/$1"
t "$P" checkout -q -f "$2"
trap 't "$P" checkout -q -f base' EXIT
FILES=(); if [ "${4:-}" != "all" ]; then for f in $(cat "$HERE/rowfiles.txt"); do [ -f "$P/$f" ] && FILES+=("$f"); done; fi
cd "$P" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=json --outputFile="$HERE/$3.json" ${FILES[@]+"${FILES[@]}"} > "$HERE/$3.log" 2>&1 || true
node -e '
const r=require(process.argv[1]);
const fails=[];for(const f of r.testResults)for(const a of f.assertionResults)if(a.status==="failed")fails.push(f.name.replace(/.*\/tests\//,"tests/")+" > "+a.fullName);
console.log(process.argv[2], "files", r.numTotalTestSuites, "tests", r.numTotalTests, "passed", r.numPassedTests, "failed", r.numFailedTests);
for(const x of fails)console.log("  FAIL", x);
' "$HERE/$3.json" "$3"
