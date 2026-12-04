#!/bin/bash
# Cuts row 167 over sheet-rows' cure.patch from tree x2's resolved files: r167.over-sheet-rows.patch.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
X=$L/trees/x2
K=$L/cache/r167-over
test "$(git -C "$X" rev-parse --show-toplevel)" = "$X"
FILES=(src/components/sheet/detents/use.ts tests/components/sheet/sheet-travel.test.ts tests/components/sheet/sheet-detents.test.ts)
mkdir -p "$K"
for f in "${FILES[@]}"; do mkdir -p "$K/$(dirname "$f")"; cp "$X/$f" "$K/$f"; done
git -C "$X" reset -q --hard HEAD
git -C "$X" clean -qfd -e node_modules
git -C "$X" apply "$D/sheet-rows/cure.patch"
git -C "$X" add -A
git -C "$X" -c user.email=s@l -c user.name=s commit -qm sheet-rows
for f in "${FILES[@]}"; do cp "$K/$f" "$X/$f"; done
git -C "$X" diff -- "${FILES[@]}" > "$L/r167.over-sheet-rows.patch"
git -C "$X" reset -q --hard HEAD~1
git -C "$X" clean -qfd -e node_modules
rm -rf "$K"
echo "r167.over-sheet-rows.patch: $(grep -c '^+++ ' "$L/r167.over-sheet-rows.patch") files, $(wc -l < "$L/r167.over-sheet-rows.patch" | tr -d ' ') lines"
