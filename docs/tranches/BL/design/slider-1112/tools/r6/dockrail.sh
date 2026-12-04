#!/usr/bin/env bash
# dockrail.sh: the dock lane's cure.patch (dock-rail/cure.patch, as it stands) over round 6's
# 11.2.0 cure. Builds `rows6-dr` in trees/r6-20 from `rows6` and runs the slider folder,
# tests/composables/dom and tests/components/dock on it (the dock-rest witness mounts the real
# GlassDock, which that patch edits). Leaves the tree clean on `rows6`. Writes
# record/r6/units-1120-rows6-dockrail.txt. Run under the guard and the seat lock.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
DR=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail/cure.patch
T=$D/trees/r6-20
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain)" ]
git -C "$T" checkout -q -B rows6-dr rows6
git -C "$T" apply --index "$DR"
git -C "$T" -c user.name=lane -c user.email=lane@local commit -qm "dock-rail cure.patch over rows6"
echo "dock-rail cure.patch sha256 $(shasum -a 256 "$DR" | cut -c1-8), over rows6 $(git -C "$T" rev-parse --short rows6)"
( cd "$T" && npx vitest run --maxWorkers=2 tests/components/ui/slider tests/composables/dom tests/components/dock ) \
  > "$D/record/r6/units-1120-rows6-dockrail.txt" 2>&1 || true
grep -E '^ +(Tests|Test Files) ' "$D/record/r6/units-1120-rows6-dockrail.txt" | sed 's/^ *//'
git -C "$T" checkout -q rows6
[ -z "$(git -C "$T" status --porcelain)" ] && echo "r6-20 left clean on rows6"
