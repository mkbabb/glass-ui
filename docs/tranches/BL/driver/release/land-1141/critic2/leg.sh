#!/usr/bin/env bash
# leg.sh <branch> <label> <builds|chromium> <projects> <grep|-> <spec>...
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141; T=$D/trees/d2
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
b=$1 l=$2 e=$3 ps=$4 g=$5; shift 5
git -C "$T" checkout -q "$b"
cp "$D/critic2/zz-c2.spec.ts" "$D/critic2/c2.config.ts" "$D/tools/w.config.ts" "$T/tests-visual/"
cp "$D/../../private-vite-cache/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cd "$T"; export GLASS_REL_VITE_CACHE=$T/.vc
P=(); for p in ${ps//,/ }; do P+=("--project=$p"); done
S=(); for s in "$@"; do S+=("tests-visual/$s"); done
[ "$g" = - ] || P+=(-g "$g")
for k in ${e//,/ }; do
  export LAND_PORT; LAND_PORT=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
  [ "$k" = chromium ] || export WK_BUILD=$k
  echo "== $l $k $(git -C "$T" log --oneline -1) $(date +%T)"
  PI_REPORT=$D/critic2/logs/$l.$k.json npx playwright test -c tests-visual/c2.config.ts "${S[@]}" "${P[@]}" --workers=1 2>&1 | tee "$D/critic2/logs/$l.$k.log" | grep -E "C2 |passed|failed|✘|Error" || true
done
