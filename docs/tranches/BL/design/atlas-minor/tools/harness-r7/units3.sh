#!/usr/bin/env bash
# units3.sh (round 7 build seat): the rows fall into two chains that touch no file in common
# but the stand-in's: the table (M-6, M-3, M-1, M-2) and the motion (M-5, M-4). Each chain is
# applied alone on c61bad04b with the stand-in, in trees/r7-rows3 (reset to its base and cleaned
# with git -C on its absolute path before each), type-checked, and its suites run. Run under one
# guarded call:   ~/.claude/guard/guarded --timeout 20 -- ./units3.sh
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; L="$ITEM/tools/logs-r7"; R="$ITEM/rows"; D="$T/r7-rows3"
[ -d "$D/.git" ] || { echo "no r7-rows3" >&2; exit 2; }
BASE=$(git -C "$D" rev-list --max-parents=0 HEAD)
types() { (cd "$1" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit) > "$L/units3-$2-types.log" 2>&1; echo "types $2 rc=$?"; }
suites() {
    local d="$1" tag="$2"; shift 2
    (cd "$d" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@") > "$L/units3-$tag.log" 2>&1
    local rc=$?
    echo "suites $tag rc=$rc $(grep -E '^\s+Tests ' "$L/units3-$tag.log" | tail -1 | tr -s ' ')"
}
chain() {
    local tag="$1"; shift
    local rows=() tests=()
    while [ "$1" != "--" ]; do rows+=("$1"); shift; done; shift
    tests=("$@")
    git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests
    local ok=yes
    for r in "${rows[@]}"; do git -C "$D" apply "$R/$r.patch" || { ok=no; echo "$r does not apply in $tag"; }; done
    echo "$tag: ${rows[*]} apply: $ok"
    types "$D" "$tag"
    suites "$D" "$tag" "${tests[@]}"
}
chain table 0-stand-in 1-M-6 2-M-3 3-M-1 6-M-2 -- tests/components/ui/data-table
chain motion 0-stand-in 4-M-5 5-M-4 -- tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts
git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests
