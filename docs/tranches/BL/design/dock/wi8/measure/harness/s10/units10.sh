#!/usr/bin/env bash
# units10.sh <ref> <tag>: the tenth pass's source seat, after M0 and after each S item (s9/units9.sh's form on a committed
# ref). RU-121's tree of <ref> (m10/tree10.sh units: a git archive without docs/, docs/ linked, no page in demo/__anim),
# its library dist built, the dock's vitest files (s9/units9.sh's list, --maxWorkers=2), then the types on the src and
# test configs; the tree and its dist deleted after. Each step under the guard (the build and the units heavy, the types
# light). Logs: logs/s10-<tag>-*.
set -u
H="$(cd "$(dirname "$0")/.." && pwd)"; L="$H/../logs"; W=/Users/mkbabb/Programming/glass-ui/.claude/worktrees/bl/dock/wi8
U="$W/.s10-units"; G=~/.claude/guard/guarded; REF="$1"; TAG="$2"
TESTS="tests/components/custom/dock tests/components/dock tests/components/dialog tests/components/sheet tests/components/select tests/components/custom/menu tests/components/popover.contract.test.ts tests/components/select.contract.test.ts tests/components/custom/scroll-progress-rim tests/components/ui/slider tests/components/a11y/native-title.test.ts tests/demo/sidebar-nav-landmark.a11y.test.ts tests/design/drive-tokens.test.ts tests/gates/overfit-structure.test.ts tests/styles tests/public-surface.spec.ts"
"$H/m10/tree10.sh" "$REF" "$U" units > "$L/s10-$TAG-units-tree.txt" 2>&1
$G --timeout 25 -- sh -c "cd $U && node node_modules/vite/bin/vite.js build --emptyOutDir > $L/s10-$TAG-units-build.log 2>&1; echo rc=\$? >> $L/s10-$TAG-units-build.log"
$G --timeout 40 -- sh -c "cd $U && node_modules/.bin/vitest run $TESTS --maxWorkers=2 > $L/s10-$TAG-units.log 2>&1; echo rc=\$? >> $L/s10-$TAG-units.log"
$G --light --timeout 20 -- sh -c "cd $U && { node_modules/.bin/vue-tsc --noEmit -p tsconfig.src.json; echo src rc=\$?; node_modules/.bin/vue-tsc --noEmit -p tsconfig.test.json; echo test rc=\$?; } > $L/s10-$TAG-types.log 2>&1"
rm -rf "$U"; echo "$(date '+%F %T') units10: removed $U with its dist ($TAG)" >> "$L/m10-disk.log"
tail -1 "$L/s10-$TAG-units-build.log"; grep -E 'Test Files|Tests |rc=' "$L/s10-$TAG-units.log"; grep -E 'FAIL ' "$L/s10-$TAG-units.log" | sort -u; grep -E 'rc=|error' "$L/s10-$TAG-types.log" | head -20
