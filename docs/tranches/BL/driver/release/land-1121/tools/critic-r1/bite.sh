#!/bin/bash
# bite.sh: the branch's changed and new test files, run over the base's non-test files (v11.2.0
# outside tests/), to read which unit witnesses fail on the base. The tree is put back to cand after.
set -euo pipefail
LR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1121
T=$LR/trees/critic-r1
R=$LR/readings/critic-r1
test -d "$T/src" && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ "$(git -C "$T" branch --show-current)" = cand ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ]
FILES=$(git -C "$T" diff --name-only --diff-filter=AM base cand -- tests | grep -E '\.test\.ts$' | tr '\n' ' ')
git -C "$T" checkout base -- . ':!tests'
git -C "$T" diff --name-only cand -- src | wc -l
cd "$T"
set +e
$HOME/.claude/guard/guarded --timeout 20 -- npx vitest run --maxWorkers=2 --reporter=json --outputFile="$R/bite-base.json" $FILES > "$R/bite-base.log" 2>&1
echo "base rc=$?"
set -e
git -C "$T" checkout cand -- .
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] && echo restored
