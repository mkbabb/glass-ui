#!/usr/bin/env bash
# The seat's WebKit readings on the final head, each its own short call under the lock.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; W=/Users/mkbabb/Programming/.glass-release-1142
export WK_BUILD=2287; Q="$D/tools/g.sh --exclusive webkit --timeout 30 -- $D/tools/wk-run.sh"
P="env NODE_OPTIONS=--import=$D/tools/wk-build.mjs GLASS_BROWSER=webkit"
say() { echo "$(date '+%F %T') $*" >> "$D/readings/wk-queue.log"; }
suite() { # <tree> <label> <file>...
    local t=$1 l=$2; shift 2; local out=$D/readings/$l.webkit.txt rc=0
    (cd "$t" && $Q $P npx vitest run --config vitest.browser.config.ts --maxWorkers=2 --reporter=verbose "$@") > "$out" 2>&1 || rc=$?
    say "$l rc=$rc at $(git -C "$t" rev-parse --short HEAD) $(grep -E '^ +(Test Files|Tests) ' "$out" | tr -s ' ' | tr '\n' ';')"
}
for job in "$@"; do case $job in
    gate-*) $Q bash "$D/tools/wk-gate.sh" "${job#gate-}" > "$D/readings/$job.out" 2>&1; say "$job rc=$?" ;;
    pixels) (cd "$W" && $Q $P node "$D/tools/pixels.mjs" webkit "$D/trees/base" "$W" "$D/readings/pixels.webkit.json") > "$D/readings/pixels.webkit.log" 2>&1; say "pixels rc=$? $(tail -1 "$D/readings/pixels.webkit.log")" ;;
    scroll) (cd "$W" && $Q $P node "$D/tools/scroll.mjs" webkit "$D/trees/base" "$W") > "$D/readings/scroll.webkit.txt" 2>&1; say "scroll rc=$? $(tail -1 "$D/readings/scroll.webkit.txt")" ;;
    r2-1150) suite "$D/trees/v1150" r2-1150-green tests/components/select/enlarged ;;
    r4-1150) suite "$D/trees/v1150" r4-1150-green tests/components/ui/data-table/key-row ;;
    suite) suite "$W" suite-head ;;
    suite-1141) suite "$D/trees/base" "suite-1141src-$(date +%H%M)" ;;
    rows) suite "$W" rows-head tests/components/ui/slider/mouse-target tests/components/select/enlarged tests/components/ui/data-table/key-row ;;
esac; done
say "done: $*"
