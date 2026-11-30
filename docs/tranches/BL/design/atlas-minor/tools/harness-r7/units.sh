#!/usr/bin/env bash
# units.sh (round 7 build seat): types and suites, run under one guarded call:
#   ~/.claude/guard/guarded --timeout 40 -- ./units.sh
# 1. Each row on the one before it, on c61bad04b (trees/r7-work, each row's commit checked out in
#    turn with git -C on that tree's absolute path, then the branch again): vue-tsc over
#    tsconfig.src.json, and the row suites present at that row.
# 2. M-6 and M-3 alone on the head, no stand-in; then with M-1 (trees/r7-rows3, made here from
#    the head and the three row patches).
# 3. The same suites over the phone (trees/r7-phone against trees/r7-pbase) and over the slide
#    (trees/r7-slide against trees/r7-sbase).
# vitest runs with two workers. Logs go to tools/logs-r7/units-*.log.
set -uo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ITEM="$(cd "$HERE/../.." && pwd)"
T="$ITEM/trees"; L="$ITEM/tools/logs-r7"; R="$ITEM/rows"
W="$T/r7-work"
[ -d "$W/.git" ] || { echo "no r7-work" >&2; exit 2; }
SUITES=(
    tests/components/ui/data-table/DataTable.test.ts
    tests/composables/useSpring.test.ts
    tests/composables/useSpringMount.test.ts
    tests/components/sheet/sheet-detent-clock.test.ts
    tests/components/dialog/dialog-attrs.test.ts
    tests/components/dialog/dialog-held-close.test.ts
    tests/components/dialog/dialog-spring.test.ts
)
present() { local d="$1" out=(); for s in "${SUITES[@]}"; do [ -f "$d/$s" ] && out+=("$s"); done; echo "${out[@]}"; }
types() { (cd "$1" && node node_modules/vue-tsc/bin/vue-tsc.js -p tsconfig.src.json --noEmit) > "$L/units-$2-types.log" 2>&1; echo "types $2 rc=$?"; }
suites() {
    local d="$1" tag="$2"; shift 2
    (cd "$d" && node node_modules/vitest/vitest.mjs run --maxWorkers=2 "$@") > "$L/units-$tag.log" 2>&1
    local rc=$?
    echo "suites $tag rc=$rc $(grep -E '^\s+Tests ' "$L/units-$tag.log" | tail -1 | tr -s ' ')"
}

# 1. Each row on the one before it.
BRANCH=$(git -C "$W" symbolic-ref --short HEAD)
BASE=$(git -C "$W" rev-list --max-parents=0 HEAD)
i=0
for c in $(git -C "$W" rev-list --reverse "$BASE..$BRANCH"); do
    name=$(git -C "$W" log -1 --format=%s "$c" | cut -d: -f1 | tr ' ' '-')
    git -C "$W" checkout -q "$c"
    types "$W" "stage$i-$name"
    read -r -a list <<< "$(present "$W")"
    suites "$W" "stage$i-$name" "${list[@]}"
    i=$((i + 1))
done
git -C "$W" checkout -q "$BRANCH"
echo "r7-work back on $BRANCH at $(git -C "$W" rev-parse --short HEAD)"

# 2. M-6 and M-3 alone, then with M-1, on the head with no stand-in.
D="$T/r7-rows3"
if [ ! -e "$D" ]; then
    mkdir "$D"
    git -C /Users/mkbabb/Programming/.glass-release-1112 archive c61bad04b -- . ':(exclude)docs' | tar -x -C "$D"
    git init -q "$D"
    [ -d "$D/.git" ] || exit 2
    git -C "$D" add -A && git -C "$D" -c user.name=s -c user.email=s@l commit -qm base
    ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$D/node_modules"
fi
for r in 1-M-6 2-M-3; do git -C "$D" apply "$R/$r.patch" && echo "applied $r alone"; done
git -C "$D" add -A -- src tests && git -C "$D" -c user.name=s -c user.email=s@l commit -qm "M-6, M-3"
types "$D" "m6m3"
suites "$D" "m6m3" tests/components/ui/data-table
git -C "$D" apply "$R/3-M-1.patch" && echo "applied 3-M-1"
git -C "$D" add -A -- src tests && git -C "$D" -c user.name=s -c user.email=s@l commit -qm "M-1"
types "$D" "m6m3m1"
suites "$D" "m6m3m1" tests/components/ui/data-table

# 3. Over the phone and over the slide, against the same trees without the rows.
STACK=(tests/components/ui/data-table tests/components/dialog tests/components/sheet tests/composables/useSpring.test.ts tests/composables/useSpringMount.test.ts)
for pair in r7-phone:r7-pbase r7-slide:r7-sbase; do
    on=${pair%%:*}; off=${pair##*:}
    types "$T/$on" "$on"
    suites "$T/$on" "$on" "${STACK[@]}"
    suites "$T/$off" "$off" "${STACK[@]}"
done
