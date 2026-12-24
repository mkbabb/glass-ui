#!/usr/bin/env bash
# stack.sh: branch `stack` = v11.4.0, then each lane ahead's cure.patch in merge order, then this lane's.
# The earlier lanes' own overlaps are settled by stack-merge.py; a conflict of this lane's stops it.
set -euo pipefail
L="$(cd "$(dirname "$0")/.." && pwd)"; T="$L/trees/t"; D="$(dirname "$L")"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
git -C "$T" checkout -q -B stack v0
for l in upkeep-minor material-minor a11y-minor defaults-minor parts-minor; do
    P="$D/$l/cure.patch"; [ -f "$P" ] || { echo "$l: no cure.patch"; continue; }
    echo "$l: $(stat -f %Sm -t '%m-%d %H:%M' "$P") $(shasum "$P" | cut -c1-10)"
    git -C "$T" apply --3way "$P" 2>&1 | grep -iE "conflict|error" || true
    python3 -I "$L/tools/stack-merge.py" "$T"
    git -C "$T" add -A; git -C "$T" commit -qm "$l"
done
git -C "$T" diff v0 lane > "$L/trees/lane.patch"
git -C "$T" apply --check "$L/trees/lane.patch" 2>&1 | head || true
echo "tile:"; git -C "$T" apply --3way "$L/trees/lane.patch" 2>&1 | grep -iE "conflict|error" || true
[ -z "$(git -C "$T" diff --name-only --diff-filter=U)" ] || { echo "conflicts"; exit 1; }
git -C "$T" add -A; git -C "$T" commit -qm tile; echo "tile-minor applied on the stack"
