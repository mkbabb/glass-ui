#!/usr/bin/env bash
# witness.sh: the rows' unit witnesses (readings/r3/witness-files.txt, less the type tests, public-surface, which
# reads dist/, and boot-graph, which reads dist-demo/) run in trees/r1 twice, one guarded light run each, vitest
# --maxWorkers=2:
#   with src/ and demo/ at v1121 (v11.2.1) and the rows' tests -> readings/r3/vitest-witness-on-v1121.txt
#   on the cure (rows3)                                       -> readings/r3/vitest-witness-on-cure.txt
# The tree goes back to rows3.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
R=$D/readings/r3
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
[ "$(git -C "$T" branch --show-current)" = rows3 ] || { echo "not on rows3"; exit 1; }
FILES=$(grep -v -e '-d\.ts$' -e public-surface -e boot-graph "$R/witness-files.txt" | tr '\n' ' ')
run() { ~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $FILES" > "$1" 2>&1 || true; echo "$(basename "$1"): $(grep -E 'Test Files|Tests  ' "$1" | tr -s ' ' | tr '\n' ';')"; }
trap 'git -C "$T" checkout -q -f rows3' EXIT
git -C "$T" checkout -q v1121 -- src demo
git -C "$T" diff --name-only --diff-filter=A v1121 rows3 -- src demo | (cd "$T" && xargs /bin/rm -f --)
run "$R/vitest-witness-on-v1121.txt"
git -C "$T" checkout -q -f rows3
run "$R/vitest-witness-on-cure.txt"
