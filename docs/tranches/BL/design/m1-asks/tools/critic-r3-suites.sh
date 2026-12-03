#!/usr/bin/env bash
# critic-r3-suites.sh <branch>: every dock and HandMark test file on a branch of
# trees/critic-r3, one file per `guarded --light` call (the guard held DISK-LOW: heavy runs
# refused), then the totals. It moves only that tree's own HEAD, through git -C.
set -uo pipefail
M=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/m1-asks
T=$M/trees/critic-r3
test -d "$T/.git" || exit 2
git -C "$T" checkout -q -f "$1" || exit 3
cd "$T" || exit 4
files=(tests/components/custom/dock/*.test.ts tests/components/custom/handmark/*.test.ts tests/components/dock/*.test.ts)
echo "${#files[@]} files on $1 ($(git -C "$T" log --format=%s base..HEAD | tail -r | tr '\n' ',' | sed 's/,$//')), $(date '+%T')"
for f in "${files[@]}"; do
  r=$(~/.claude/guard/guarded --light --timeout 5 -- node node_modules/vitest/vitest.mjs run "$f" --maxWorkers=2 2>&1 | grep -E 'Tests  |REFUSED|FAIL .*>' | grep -v ARMED | sed 's/^ *//' | tr '\n' ' ')
  echo "$f: $r"
done
git -C "$T" checkout -q -f base
echo "done $(date '+%T')"
