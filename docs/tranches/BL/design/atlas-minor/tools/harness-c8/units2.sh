#!/usr/bin/env bash
# units2.sh (round 7 build seat), after M-6's `cardCellRole` lost its unused parameter (M-3 adds
# it), which changes rows 1 and 2 and leaves every later row's tree as it was. Run under one
# guarded call:   ~/.claude/guard/guarded --timeout 30 -- ./units2.sh
# 1. M-6, M-3, M-4 and M-2 at their stages in trees/r7-work: types and the row suites (M-4's
#    test file gained a held open closed before its hold lets go, carried into M-2's stage).
# 2. In trees/r7-rows3 (reset to its base, c61bad04b): cure.patch applied equals r7-work's src
#    and tests; then M-6 and M-3 alone with no stand-in, then with M-1: types and the table suites.
# 3. Over the phone and the slide: fresh clones of trees/r7-pbase and trees/r7-sbase take every
#    row with git apply (no stand-in; M-4 as its over-phone cut, and M-5 as its over-slide cut
#    over the slide), and their src and tests then equal trees/r7-phone's and trees/r7-slide's;
#    the stack's suites on r7-slide (its clock test is new).
# 4. Over specular's patch (below).
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; L="$ITEM/tools/logs-r7"; R="$ITEM/rows"
W="$T/r7-work"; D="$T/r7-rows3"
[ -d "$W/.git" ] && [ -d "$D/.git" ] || { echo "a tree is missing" >&2; exit 2; }
SUITES=(tests/components/ui/data-table/DataTable.test.ts tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts
    tests/components/dialog/dialog-attrs.test.ts tests/components/dialog/dialog-held-close.test.ts tests/components/dialog/dialog-spring.test.ts
    tests/components/sheet/sheet-detent-clock.test.ts)
types() { (cd "$1" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit) > "$L/units2-$2-types.log" 2>&1; echo "types $2 rc=$?"; }
suites() {
    local d="$1" tag="$2"; shift 2
    (cd "$d" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@") > "$L/units2-$tag.log" 2>&1
    local rc=$?
    echo "suites $tag rc=$rc $(grep -E '^\s+Tests ' "$L/units2-$tag.log" | tail -1 | tr -s ' ')"
}
same() { diff -rq "$1/src" "$2/src" > /dev/null && diff -rq "$1/tests" "$2/tests" > /dev/null && echo "same src and tests: $3" || echo "DIFFERENT src or tests: $3"; }

# 1.
BRANCH=$(git -C "$W" symbolic-ref --short HEAD)
for name in M-6 M-3 M-4 M-2; do
    c=$(git -C "$W" log "$BRANCH" --format=%H --grep="^$name\$" -n 1)
    [ -n "$c" ] || { echo "no commit $name" >&2; exit 2; }
    git -C "$W" checkout -q "$c"
    types "$W" "stage-$name"
    list=(); for f in "${SUITES[@]}"; do [ -f "$W/$f" ] && list+=("$f"); done
    suites "$W" "stage-$name" "${list[@]}"
done
git -C "$W" checkout -q "$BRANCH"
echo "r7-work back on $BRANCH at $(git -C "$W" rev-parse --short HEAD)"

# 2.
BASE=$(git -C "$D" rev-list --max-parents=0 HEAD)
git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests
git -C "$D" apply "$ITEM/cure.patch" && echo "cure.patch applies on c61bad04b"
same "$D" "$W" "cure.patch on c61bad04b against r7-work"
git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests
git -C "$D" apply "$R/1-M-6.patch" && echo "applied 1-M-6 alone"
types "$D" "m6"
suites "$D" "m6" tests/components/ui/data-table
git -C "$D" apply "$R/2-M-3.patch" && echo "applied 2-M-3 over 1-M-6"
types "$D" "m6m3"
suites "$D" "m6m3" tests/components/ui/data-table
git -C "$D" apply "$R/3-M-1.patch" && echo "applied 3-M-1"
types "$D" "m6m3m1"
suites "$D" "m6m3m1" tests/components/ui/data-table
git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests

# 3.
for set in "r7-pbase r7-phone 1-M-6 2-M-3 3-M-1 4-M-5 5-M-4.over-phone 6-M-2" \
           "r7-sbase r7-slide 1-M-6 2-M-3 3-M-1 4-M-5.over-slide 5-M-4.over-phone 6-M-2"; do
    read -r -a a <<< "$set"
    from=${a[0]}; to=${a[1]}; C="$T/$from-apply"
    if [ -e "$C" ]; then echo "$C is there from an earlier run of this script; not read again"; continue; fi
    git clone -q "$T/$from" "$C"
    [ -d "$C/.git" ] || exit 2
    ok=yes
    for r in "${a[@]:2}"; do git -C "$C" apply "$R/$r.patch" || { ok=no; echo "$r does not apply over $from"; }; done
    echo "every row applies over $from: $ok"
    same "$C" "$T/$to" "$from with the rows against $to"
done
STACK=(tests/components/ui/data-table tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts)
suites "$T/r7-phone" "r7-phone" "${STACK[@]}"
suites "$T/r7-slide" "r7-slide" "${STACK[@]}"

# 4. Over specular: c61bad04b with specular's cure-release-11.1.2.patch, then every row. The two
#    patches touch no file in common, so this reads that they still apply and type-check together.
SP=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/specular/cure-release-11.1.2.patch
echo "specular's patch: $(shasum -a 256 "$SP" | cut -c1-8)"
git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests
if git -C "$D" apply "$SP"; then
    echo "specular's patch applies on c61bad04b"
    git -C "$D" apply "$ITEM/cure.patch" && echo "cure.patch applies over specular's patch"
    types "$D" "specular"
else
    echo "specular's patch does not apply on c61bad04b"
fi
git -C "$D" reset -q --hard "$BASE" && git -C "$D" clean -qfd -- src tests
