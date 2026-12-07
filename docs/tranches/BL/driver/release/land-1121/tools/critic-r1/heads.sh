#!/bin/bash
# heads.sh: the critic's reads of the assembled head on its own archive (trees/critic-r1, branch cand).
# Each step is one guarded run, in turn. A refused or stopped run is logged and not retried.
set -uo pipefail
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
T=$LR/trees/critic-r1
R=$LR/readings/critic-r1
G=$HOME/.claude/guard/guarded
test -d "$T/src" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "no tree"; exit 2; }
cd "$T" || exit 2
step() { local name=$1 t=$2; shift 2; echo "== $name $(date +%H:%M:%S)"; "$G" --timeout "$t" -- "$@" > "$R/$name.log" 2>&1; local rc=$?; echo "   rc=$rc $(date +%H:%M:%S)"; grep -E 'REFUSED|refused|killed' "$R/$name.log" | head -2; return 0; }
echo "head $(git -C "$T" rev-parse --short HEAD) branch $(git -C "$T" branch --show-current)"
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree dirty"; exit 3; }
step typecheck 20 npm run typecheck
step build 20 npm run build
step verify 15 npm run verify:package
step demo 20 npm run demo:dist:build
step vitest 45 npx vitest run --maxWorkers=2 --reporter=dot --reporter=json --outputFile="$R/vitest.json"
echo "done $(date +%H:%M:%S)"
