#!/usr/bin/env bash
# unit.sh (round 3, from round 2's unit3.sh) <h4|rc3> <row>...: in trees/<tree>u (a clone of trees/<tree>, fetched first),
# reads each row's own test files three ways, one light guarded vitest run per way
# (--maxWorkers=2), all the row's test files in that run:
#   red    base's source with the row's test files (from only-<row>) copied in
#   alone  only-<row> (the row, and the rows it is cut over)
#   chain  every row in landing order
# One block per row into record/r3/unit-<tree>/<row>.txt.
source "$(dirname "$0")/lib.sh"
set +e +o pipefail
TREE="$1"; shift
U="$TREES/${TREE}u"; OUT="$R2/record/r3/unit-$TREE"; mkdir -p "$OUT"
t "$U" fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
run() {
    local log code sum
    log=$(~/.claude/guard/guarded --light --timeout 8 -- bash -c "cd '$U' && node node_modules/vitest/vitest.mjs run $* --maxWorkers=2 --reporter=dot" 2>&1); code=$?
    sum=$(echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E '^\s*Tests ' | tail -1 | tr -s ' ')
    echo "  exit $code;$sum"
    if [ "$code" -ne 0 ]; then echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E ' FAIL |AssertionError|REFUSED' | head -6 | sed 's/^/      /'; fi
}
for r in "$@"; do
    tests=$(t "$U" diff --name-only "origin/base" "origin/only-$r" -- tests | tr '\n' ' ')
    {
    echo "row $r on $TREE ($(t "$U" log -1 --format=%s origin/base)): $tests"
    t "$U" checkout -q -f --detach origin/base; t "$U" clean -qfd
    for tf in $tests; do mkdir -p "$U/$(dirname "$tf")"; t "$U" show "origin/only-$r:$tf" > "$U/$tf"; done
    echo " red (base + the row's tests):"; run $tests
    t "$U" checkout -q -f --detach "origin/only-$r"; t "$U" clean -qfd
    echo " alone (only-$r):"; run $tests
    t "$U" checkout -q -f --detach origin/chain; t "$U" clean -qfd
    echo " chain:"; run $tests
    } > "$OUT/$r.txt" 2>&1
    cat "$OUT/$r.txt"
done
