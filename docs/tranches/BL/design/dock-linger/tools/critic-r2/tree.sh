#!/usr/bin/env bash
# tree.sh <rev>: the round-2 critic's trees. trees/c2b0 = git archive <rev> without docs/,
# its own git root (node_modules a link to the main checkout), with MB-08 and atlas-minor
# committed; trees/c2 = the same plus cure.patch, committed. Every git call names its tree.
set -euo pipefail
REV="$1"
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design
L=$D/dock-linger
B=$L/trees/c2b0
C=$L/trees/c2
for t in "$B" "$C"; do [ -e "$t" ] && { echo "exists: $t"; exit 1; }; done
mkdir -p "$B"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$REV" ':(exclude)docs' | tar -x -C "$B"
ln -s "$G/node_modules" "$B/node_modules"
git -C "$B" init -q
[ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ] || { echo "not its own root: $B"; exit 1; }
printf 'node_modules\nslim\nslim-dist\n.critic\n' > "$B/.git/info/exclude"
c() { git -C "$1" add -A && git -C "$1" -c user.name=c2 -c user.email=c2@local commit -qm "$2"; }
c "$B" "release/11.2.0 $REV"
git -C "$B" apply "$D/sheet-rows/cure.patch"; c "$B" "MB-08"
git -C "$B" apply "$D/atlas-minor/cure.patch"; c "$B" "atlas-minor"
cp -a "$B" "$C"
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "not its own root: $C"; exit 1; }
git -C "$C" apply --stat "$L/cure.patch" | tail -1
git -C "$C" apply "$L/cure.patch"; c "$C" "cure $(shasum -a 256 "$L/cure.patch" | cut -c1-16)"
git -C "$B" log --oneline; git -C "$C" log --oneline | head -1
echo "base tree: $(git -C "$B" rev-parse HEAD^{tree})"
