#!/usr/bin/env bash
# dialog-leave in WebKit, head then 11.4.1 then head, inside one call under the lock.
set -uo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1142; W=/Users/mkbabb/Programming/.glass-release-1142
export NODE_OPTIONS=--import=$D/tools/wk-build.mjs GLASS_BROWSER=webkit WK_BUILD=2287
for leg in "1-head $W" "2-1141 $D/trees/base" "3-head $W"; do
    set -- $leg; out=$D/readings/aba-dialog-$1.txt; rc=0
    (cd "$2" && npx vitest run --config vitest.browser.config.ts --maxWorkers=1 --reporter=verbose tests/components/presentations/dialog-leave) > "$out" 2>&1 || rc=$?
    echo "$(date '+%F %T') $1 rc=$rc at $(git -C "$2" rev-parse --short HEAD) $(grep -E '^ +Tests ' "$out" | tr -s ' ')" >> "$D/readings/aba-dialog.txt"
done
