#!/bin/bash
# Applies the row patches one at a time on the base, in trees/m, and type-checks and tests after each: one commit a row.
F=$(cd "$(dirname "$0")/.." && pwd); T=$F/trees/m; set -e
[ -e "$T/.git" ]
git -C "$T" checkout -q --detach e498233; git -C "$T" status --short | grep -v node_modules || true
for p in "$F"/rows/*.patch; do
    git -C "$T" apply --index "$p"; git -C "$T" -c user.name=x -c user.email=x@x commit -q -m "$(basename "$p" .patch)"
    printf '%s ' "$(basename "$p")"
    (cd "$T" && ~/.claude/guard/guarded --light --timeout 15 -- bash -c 'node_modules/.bin/vue-tsc --noEmit && ! node_modules/.bin/vue-tsc --noEmit -p tsconfig.test.json | grep "error TS" | grep -v glass-ui/fourier-math') > "$F/trees/.err" 2>&1 && printf 'types clean; ' || { printf 'TYPES FAIL '; exit 1; }
    t=$(git -C "$T" diff --name-only HEAD~1 -- 'tests/*.test.ts' 'tests/**/*.test.ts')
    [ -z "$t" ] && { echo "no test of its own"; continue; }
    (cd "$T" && ~/.claude/guard/guarded --light --timeout 15 -- node_modules/.bin/vitest run --maxWorkers=2 $t) 2>&1 | grep -E "^ +Tests|FAIL" | head -8
done
echo "tree equal: $([ "$(git -C "$T" rev-parse 'HEAD^{tree}')" = "$(cd "$F/trees/a" && GIT_INDEX_FILE=$F/trees/.idx git -C "$F/trees/a" read-tree HEAD && GIT_INDEX_FILE=$F/trees/.idx git -C "$F/trees/a" add -A && GIT_INDEX_FILE=$F/trees/.idx git -C "$F/trees/a" write-tree)" ] && echo yes || echo no)"; rm -f "$F/trees/.idx"
