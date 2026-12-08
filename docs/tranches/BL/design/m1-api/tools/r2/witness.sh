#!/usr/bin/env bash
# witness.sh: the rows' unit witnesses against three sources in trees/r1, then the tree back on rows2.
#   stack:  release/11.2.1's src with the rows' tests          -> readings/r2/vitest-witness-on-stack.txt
#   round1: round 1's rows replayed over the stack (before this round's cures), with the rows' tests
#                                                              -> readings/r2/vitest-witness-on-round1.txt
#   env:    the suite's eight failing files on the stack itself -> readings/r2/vitest-stack-env.txt
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-api
T=$D/trees/r1
R=$D/readings/r2
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
mkdir -p "$R"
git -C "$T" diff --quiet && git -C "$T" diff --cached --quiet || { echo "tree dirty"; exit 1; }
ROUND1=$(git -C "$T" log --format=%h --grep='^G-CH-2 ' -1 r2b-prefold)
FILES=$(grep -v 'test-d.ts$' "$D/readings/witness-files-r2.txt" | grep -v public-surface | tr '\n' ' ')
ENV="tests/components/easing.contract.test.ts tests/design/drive-tokens.test.ts tests/docs/consumer-paths-exist.test.ts tests/docs/consumer-prose.test.ts tests/gates/boot-graph.test.ts tests/gates/ci-sparse-checkout.test.ts tests/gates/gate-register.test.ts tests/styles/dissolve.test.ts"
run() { ~/.claude/guard/guarded --light --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $1" 2>&1 | grep -v ARMED > "$2" || true; echo "$(basename "$2"): $(grep -E 'Test Files|Tests  ' "$2" | tr -s ' ' | tr '\n' ';')"; }
trap 'git -C "$T" checkout -q -f rows2' EXIT
git -C "$T" checkout -q -f stack
run "$ENV" "$R/vitest-stack-env.txt"
git -C "$T" checkout -q rows2 -- tests
run "$FILES" "$R/vitest-witness-on-stack.txt"
git -C "$T" checkout -q -f rows2
git -C "$T" checkout -q "$ROUND1" -- src demo
echo "round 1's rows at $ROUND1"
run "$FILES" "$R/vitest-witness-on-round1.txt"
