#!/usr/bin/env bash
# The joined head's WebKit readings, one hold after another. `hold` runs inside
# `guarded --exclusive webkit` and picks its job when the lock comes: the next in readings/joined/wk.todo
# if readings/joined/READY names a tree, else the Select's and the Dialog's witnesses on the tree in
# readings/joined/EARLY, once. No argument: hold after hold until the list is empty.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; R=$D/readings/joined
export WK_BUILD=2287
say() { echo "$(date '+%F %T') $*" >> "$R/wk.log"; }
suite() { local t=$1 l=$2; shift 2
    (cd "$t" && NODE_OPTIONS=--import=$D/tools/wk-build.mjs GLASS_BROWSER=webkit npx vitest run --config vitest.browser.config.ts --maxWorkers=2 --reporter=verbose "$@") > "$R/$l.webkit.txt" 2>&1
    say "$l rc=$? $(basename "$t") $(grep -E '^ +(Test Files|Tests) ' "$R/$l.webkit.txt" | tr -s ' ' | tr '\n' ';')"; }
if [ "${1:-}" = hold ]; then
    if [ -f "$R/READY" ]; then T=$(cat "$R/READY"); job=$(head -1 "$R/wk.todo"); sed -i '' 1d "$R/wk.todo"
    else T=$(cat "$R/EARLY"); job=early; fi
    say "$job begins on $(basename "$T") load=$(sysctl -n vm.loadavg | awk '{print $2}')"
    case $job in
        early) if [ ! -f "$R/early.done" ]; then touch "$R/early.done"; suite "$T" early tests/components/select/enlarged-text tests/components/presentations/dialog-leave; else sleep 5; fi ;;
        dock-host) for leg in "1 $T" "2 $D/trees/base" "3 $T"; do set -- $leg; suite "$2" "dock-host-$1" tests/components/custom/dock/dock-host; done ;;
        suite) suite "$T" suite ;;
        gate-*) bash "$D/tools/j-exits.sh" "$T" "$R" "${job#gate-}" 1 2 3 4; say "$job done" ;;
        phone2) l=$(sysctl -n vm.loadavg | awk '{print int($2)}'); if [ "$l" -ge 25 ]; then say "phone2 not run: load $l, and it wants under 25"; exit 0; fi
            bash "$D/tools/j-exits.sh" "$T" "$R/phone2" webkit-phone 2; say "$job done" ;;
        pixels-a|pixels-b) P="/forms/slider,/forms/select,/data/data-table,/forms"; [ "$job" = pixels-b ] && P="select types,slider shapes,select heights,table in a box,cards in a page"
            (cd "$T" && PAGES=$P NODE_OPTIONS=--import=$D/tools/wk-build.mjs node "$D/tools/pixels.mjs" webkit "$D/trees/base" "$T" "$R/$job.webkit.json") > "$R/$job.webkit.log" 2>&1; say "$job rc=$? $(tail -1 "$R/$job.webkit.log")" ;;
    esac; exit 0
fi
while [ -s "$R/wk.todo" ]; do
    "$D/tools/g.sh" --exclusive webkit --timeout 14 -- bash "$D/tools/j-wk.sh" hold; rc=$?
    [ "$rc" = 0 ] || say "hold rc=$rc"
    [ "$rc" = 75 ] && exit 75
    while [ -f "$R/early.done" ] && [ ! -f "$R/READY" ]; do sleep 60; done
done; say "list empty"
