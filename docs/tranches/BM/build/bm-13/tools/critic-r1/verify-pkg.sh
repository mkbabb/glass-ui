#!/usr/bin/env bash
# verify-pkg.sh <tree>: npm run verify:package's script in trees/<tree>. The scratch tree's
# .bundle-ratchet is bound to its own measured unpacked bytes first (the ratchet is the
# landing's rebind, not this reading's subject), then the pack + install + three-mode
# consumer typecheck runs. Output to readings/critic-r1/verify-<tree>.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-13
T="$L/trees/$1"; O="$L/readings/critic-r1/verify-$1.txt"
test -d "$T" || { echo "no tree $T"; exit 2; }
cd "$T" || exit 2
node scripts/verify-export-types.mjs > "$O.first" 2>&1
n=$(grep -o 'G-BUNDLE-RATCHET: bundle ratchet [a-z ]*: [0-9]*' "$O.first" | grep -o '[0-9]*$' | head -1)
if [ -n "$n" ]; then echo "scratch ratchet $(cat .bundle-ratchet) -> $n" > "$O"; printf '%s\n' "$n" > .bundle-ratchet; else echo "no ratchet rebind needed" > "$O"; fi
node scripts/verify-export-types.mjs > "$O.json" 2>&1; rc=$?
echo "rc=$rc" >> "$O"
node -e '
const fs=require("fs"); const raw=fs.readFileSync(process.argv[1],"utf8"); let j; try{j=JSON.parse(raw.slice(raw.indexOf("{")))}catch(e){console.log(raw.slice(0,3000)); process.exit(0)}
console.log("terminal",j.terminal,"ratchet",JSON.stringify(j.ratchet));
const i=j.install; if(i){ for(const t of i.types) console.log("typecheck",t.mode,"exit",t.exit);
 console.log("install stdout", (i.install?.stdout||"").trim().slice(0,400)); }
' "$O.json" >> "$O"
cat "$O"
