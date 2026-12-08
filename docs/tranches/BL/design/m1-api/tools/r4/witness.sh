#!/usr/bin/env bash
# witness.sh: the rows' unit witnesses (readings/r3/witness-files.txt, less the type tests, public-surface, which
# reads dist/, and boot-graph, which reads dist-demo/) run in trees/r1, one guarded light run each, vitest
# --maxWorkers=2, the tests always at rows4:
#   src/ and demo/ at rows3 (round 3's rows), the four files round 4 changes -> readings/r4/vitest-r4-witnesses-on-r3.txt
#   src/ and demo/ at v1121 (v11.2.1), every witness file                    -> readings/r4/vitest-witness-on-v1121.txt
#   on the cure (rows4), every witness file                                  -> readings/r4/vitest-witness-on-cure.txt
# The tree goes back to rows4.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
R=$D/readings/r4
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
[ "$(git -C "$T" branch --show-current)" = rows4 ] || { echo "not on rows4"; exit 1; }
FILES=$(grep -v -e '-d\.ts$' -e public-surface -e boot-graph "$D/readings/r3/witness-files.txt" | tr '\n' ' ')
R4="tests/components/dialog/ModalOverlay.test.ts tests/components/dialog/hidden-title.test.ts tests/composables/search/engine.test.ts tests/components/command/motion.test.ts"
run() { out=$1; shift; ~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $*" > "$out" 2>&1 || true; echo "$(basename "$out"): $(grep -E 'Test Files|Tests  ' "$out" | tr -s ' ' | tr '\n' ';')"; }
trap 'git -C "$T" checkout -q -f rows4' EXIT
git -C "$T" checkout -q rows3 -- src demo
git -C "$T" diff --name-only --diff-filter=A rows3 rows4 -- src demo | (cd "$T" && xargs /bin/rm -f --)
run "$R/vitest-r4-witnesses-on-r3.txt" $R4
git -C "$T" checkout -q -f rows4
git -C "$T" checkout -q v1121 -- src demo
git -C "$T" diff --name-only --diff-filter=A v1121 rows4 -- src demo | (cd "$T" && xargs /bin/rm -f --)
run "$R/vitest-witness-on-v1121.txt" $FILES
git -C "$T" checkout -q -f rows4
run "$R/vitest-witness-on-cure.txt" $FILES
