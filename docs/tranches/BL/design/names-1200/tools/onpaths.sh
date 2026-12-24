#!/usr/bin/env bash
# onpaths.sh: cure.patch carried onto paths-1200's cure.patch. Writes cure-on-paths.patch (over base + paths) and leaves trees/t on onpaths.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; T=$S/trees/t; P=$S/../paths-1200/cure.patch
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; W=$(stat -f '%Sm' -t '%d %b %H:%M:%S' "$P")
git -C "$T" checkout -q -B onpaths base; git -C "$T" apply --index "$P"; git -C "$T" commit -qm "paths-1200, $W"; git -C "$T" tag -f basepaths >/dev/null
git -C "$T" apply --3way --exclude=src/components/metric/MetricRow.vue --exclude=src/components/metric/MetricStack.vue --exclude=tests/styles/component-sheets.test.ts "$S/cure.patch" 2>&1 | grep "with conflicts\|^error" || true
git -C "$T" rm -q -f src/components/metric/MetricRow.vue src/components/metric/MetricStack.vue
T=$T python3 "$S/tools/resolvepaths.py"; ! git -C "$T" grep -n "<<<<<<< ours" -- src tests demo scripts; git -C "$T" add -A; git -C "$T" commit -qm "names-1200 on paths-1200"
git -C "$T" diff --binary --full-index basepaths onpaths > "$S/cure-on-paths.patch"; echo "on paths-1200 of $W"
