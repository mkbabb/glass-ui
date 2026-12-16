#!/usr/bin/env bash
# packs.sh: the library build and npm's pack read on v11.3.0, then on the cure; the tree and
# its dist end at the cure. Run INSIDE a guarded run.
set -euo pipefail
source /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/wcag-1131/tools/lib.sh
CURE=$(cat "$S")
state
bash "$D/tools/pack.sh" base
state $CURE
bash "$D/tools/pack.sh" cure
node -e '
const [a,b]=[process.argv[1],process.argv[2]].map(p=>Object.fromEntries(require(p)[0].files.map(f=>[f.path,f.size])));
for (const k of new Set([...Object.keys(a),...Object.keys(b)])) if (a[k]!==b[k]) console.log(k, a[k]??"-", "->", b[k]??"-", (b[k]??0)-(a[k]??0));
' "$L/lib.base.pack.json" "$L/lib.cure.pack.json" | tee "$L/lib.delta.txt"
