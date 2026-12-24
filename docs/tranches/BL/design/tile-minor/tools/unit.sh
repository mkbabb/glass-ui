#!/usr/bin/env bash
# unit.sh <ref> <label>: library build and the whole unit suite at <ref>, two workers.
set -uo pipefail
L="$(cd "$(dirname "$0")/.." && pwd)"; T="$L/trees/t"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
git -C "$T" checkout -q "$1" || exit 2
cd "$T" || exit 2
npm run build > "$L/readings/build-$2.log" 2>&1; echo "build rc=$?" | tee -a "$L/readings/build-$2.log"
npm pack --dry-run --json 2>/dev/null | node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{const p=JSON.parse(s.slice(s.search(/\[\s*\{/)))[0];console.log("unpacked",p.unpackedSize,"files",p.entryCount,"packed",p.size)})' | tee "$L/readings/bytes-$2.txt"
node node_modules/vitest/vitest.mjs run --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$L/readings/unit-$2.json" > "$L/readings/unit-$2.txt" 2>&1; echo "unit rc=$?"
node -e 'const r=require(process.argv[1]);console.log(r.numPassedTests,"passed",r.numFailedTests,"failed");for(const f of r.testResults)for(const a of f.assertionResults)if(a.status==="failed")console.log(f.name.replace(/.*\/t\//,""),"|",a.fullName)' "$L/readings/unit-$2.json"
