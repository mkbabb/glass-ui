#!/usr/bin/env bash
# unit.sh <row>...: in trees/r2u (a clone of trees/r2), for each row reads its own test
# files three ways, one light guarded vitest run per file (--maxWorkers=2):
#   red    base's source with the row's test files copied in
#   alone  base with the row's patch alone (a row cut over an earlier one takes it too)
#   chain  every row in order
# One block per row into record/r2/unit/<row>.txt.
source "$(dirname "$0")/lib.sh"
HERE="$(cd "$(dirname "$0")" && pwd)"
. "$HERE/names.sh"
U="$TREES/r2u"; D="$R2/patches"; OUT="$R2/record/r2/unit"; mkdir -p "$OUT"
t "$U" checkout -q -f base
t "$U" fetch -q origin '+refs/heads/*:refs/remotes/origin/*'
t "$U" branch -q -f chain origin/chain
pre_of() { case "$1" in 45) echo 44 ;; 57) echo 54 ;; 52a) echo "44 45" ;; *) echo "" ;; esac; }
runfile() {
    local log code sum
    log=$(~/.claude/guard/guarded --light --timeout 8 -- bash -c "cd '$U' && node node_modules/vitest/vitest.mjs run '$1' --maxWorkers=2 --reporter=dot" 2>&1) && code=0 || code=$?
    sum=$(echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E '^\s*Tests ' | tail -1 | tr -s ' ')
    echo "  $1: exit $code;$sum"
    if [ "$code" -ne 0 ]; then echo "$log" | sed 's/\x1b\[[0-9;]*m//g' | grep -E 'FAIL|AssertionError|Error:|REFUSED|refused' | head -4 | sed 's/^/      /'; fi
    return 0
}
for r in "$@"; do
    f="$D/$(name_of "r$r").patch"
    tests=$(grep -E '^\+\+\+ b/tests/' "$f" | sed 's#^+++ b/##')
    {
    echo "row $r ($(basename "$f"))"
    t "$U" checkout -q -f base; t "$U" clean -qfd -e node_modules
    sha=$(t "$U" log --format='%H %s' base..chain | awk -v s="r$r" '$2==s{print $1}')
    for tf in $tests; do mkdir -p "$U/$(dirname "$tf")"; t "$U" show "$sha:$tf" > "$U/$tf"; done
    echo " red (base + the row's tests):"; for tf in $tests; do runfile "$tf"; done
    t "$U" checkout -q -f base; t "$U" clean -qfd -e node_modules
    p=$(pre_of "$r"); for q in $p; do t "$U" apply "$D/$(name_of "r$q").patch"; done
    t "$U" apply "$f"
    echo " alone (base${p:+ + $p} + $r):"; for tf in $tests; do runfile "$tf"; done
    t "$U" checkout -q -f base; t "$U" clean -qfd -e node_modules
    t "$U" checkout -q -f chain
    echo " chain:"; for tf in $tests; do runfile "$tf"; done
    t "$U" checkout -q -f base
    } > "$OUT/$r.txt" 2>&1
    cat "$OUT/$r.txt"
done
