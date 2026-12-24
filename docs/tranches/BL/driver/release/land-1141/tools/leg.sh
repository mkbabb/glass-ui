#!/usr/bin/env bash
# leg.sh <tree: head|base|row3> <label> <engine: webkit|chromium> <builds|-> <projects> <grep> <spec>...
# One witness leg, called inside a guarded call through seat.sh.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1141
which=$1 label=$2 engine=$3 builds=$4 projects=$5 g=$6; shift 6
if [ "$which" = head ]; then T=/Users/mkbabb/Programming/.glass-release-1141; else T=$D/trees/base; fi
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
if [ "$which" != head ]; then git -C "$T" checkout -q "$which"; fi
cp "$D/tools/w.config.ts" "$T/tests-visual/w.config.ts"
cp "$D/../../private-vite-cache/rel-vite.config.ts" "$T/.rel-vite.config.ts"
cd "$T"
export GLASS_REL_VITE_CACHE=$D/trees/vite-cache-$([ "$which" = head ] && echo head || echo base)
mkdir -p "$GLASS_REL_VITE_CACHE"
P=(); for p in ${projects//,/ }; do P+=("--project=$p"); done
S=(); for s in "$@"; do S+=("tests-visual/$s"); done
one() {
    export LAND_PORT; LAND_PORT=$(node -e 'const s=require("net").createServer();s.listen(0,"localhost",()=>{console.log(s.address().port);s.close();});')
    local out=$D/readings/w-$label.$1; local rc=0
    PI_REPORT=$out.json npx playwright test -c tests-visual/w.config.ts "${S[@]}" -g "$g" "${P[@]}" --workers=1 > "$out.log" 2>&1 || rc=$?
    echo "$(date '+%T') $label $1 on $(git -C "$T" log --oneline -1 | cut -c1-60) rc=$rc $(grep -E '^\s+[0-9]+ (passed|failed|flaky|skipped|did not run|interrupted)' "$out.log" | tr -s ' ' | tr '\n' ';' || true)" | tee -a "$D/readings/w-summary.txt"
}
if [ "$engine" = webkit ]; then for b in ${builds//,/ }; do export WK_BUILD=$b; one "webkit-$b"; done; else one chromium; fi
