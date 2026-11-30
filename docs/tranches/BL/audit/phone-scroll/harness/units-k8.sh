#!/usr/bin/env bash
# units-k8.sh: round 8's three unit suites (vitest --maxWorkers=2), one guarded run after
# the other, on k8-cure, k8-1112 and k8-slide; each failure list is the log's FAIL lines.
cd "$(dirname "$0")"
T="$(cd .. && pwd)/trees"
G=~/.claude/guard/guarded
for t in k8-cure k8-1112 k8-slide; do
    t0=$SECONDS
    (cd "$T/$t" && $G --timeout 30 -- node node_modules/vitest/vitest.mjs run --maxWorkers=2) > "logs/k8/vitest-$t.log" 2>&1
    rc=$?
    grep '^ FAIL ' "logs/k8/vitest-$t.log" | sort -u > "logs/k8/vitest-$t.fails"
    echo "units $t rc=$rc $((SECONDS - t0))s $(date +%T)"
    [ "$rc" = 75 ] && { echo "refused: stopping"; exit 75; }
done
