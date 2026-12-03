#!/usr/bin/env bash
# unit-df.sh <row>...: unit.sh's three readings over release/11.1.2 at 0f76cef5b (dock-frames
# landed), in trees/r2-df, from its own branches: red (base with the row's test files from
# only-<row>), alone (only-<row>, which carries 44 under 52a), chain (every row but 57).
# One block per row into record/r2/unit-df/<row>.txt. The tree is left on chain.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/names.sh"
P="$TREES/r2-df"; D="$R2/patches"; OUT="$R2/record/r2/unit-df"; mkdir -p "$OUT"
runfile() {
    local log code sum
    log=$(~/.claude/guard/guarded --light --timeout 8 -- bash -c "cd '$P' && node node_modules/vitest/vitest.mjs run '$1' --maxWorkers=2 --reporter=dot" 2>&1) && code=0 || code=$?
    sum=$(echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E '^\s*Tests ' | tail -1 | tr -s ' ')
    echo "  $1: exit $code;$sum"
    if [ "$code" -ne 0 ]; then echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E 'FAIL|AssertionError|Error:|REFUSED|refused' | head -4 | sed 's/^/      /'; fi
    return 0
}
for r in "$@"; do
    f="$D/$(name_of "r$r").patch"
    tests=$(grep -E '^\+\+\+ b/tests/' "$f" | sed 's#^+++ b/##')
    {
    echo "row $r ($(basename "$f")) over 0f76cef5b"
    t "$P" checkout -q -f base; t "$P" clean -qfd -e node_modules
    for tf in $tests; do mkdir -p "$P/$(dirname "$tf")"; t "$P" show "only-$r:$tf" > "$P/$tf"; done
    echo " red (base + the row's tests):"; for tf in $tests; do runfile "$tf"; done
    t "$P" checkout -q -f base; t "$P" clean -qfd -e node_modules
    t "$P" checkout -q -f "only-$r"
    echo " alone (only-$r):"; for tf in $tests; do runfile "$tf"; done
    t "$P" checkout -q -f chain
    echo " chain:"; for tf in $tests; do [ -f "$P/$tf" ] && runfile "$tf" || echo "  $tf: not in chain"; done
    } > "$OUT/$r.txt" 2>&1
    cat "$OUT/$r.txt"
done
t "$P" checkout -q -f chain
