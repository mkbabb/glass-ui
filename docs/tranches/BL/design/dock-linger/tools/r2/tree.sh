#!/usr/bin/env bash
# tree.sh <rev>: the round-2 trees. trees/r2b0 = git archive <rev> of release/11.2.0
# without docs/, its own git root (node_modules a link to the main checkout), with the
# sheet lane's MB-08 and then atlas-minor's rows committed; trees/r2 = the same, to take
# the cure. Each step is a commit; every git call names its tree.
set -euo pipefail
REV="$1"
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design
L=$D/dock-linger
B=$L/trees/r2b0
C=$L/trees/r2
MB=$D/sheet-rows/cure.patch
AM=$D/atlas-minor/cure.patch
for t in "$B" "$C"; do [ -e "$t" ] && { echo "exists: $t"; exit 1; }; done
mkdir -p "$B"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$REV" ':(exclude)docs' | tar -x -C "$B"
ln -s "$G/node_modules" "$B/node_modules"
git -C "$B" init -q
[ "$(git -C "$B" rev-parse --show-toplevel)" = "$B" ] || { echo "not its own root: $B"; exit 1; }
printf 'node_modules\nslim\nslim-dist\n' > "$B/.git/info/exclude"
c() { git -C "$B" add -A && git -C "$B" -c user.name=r2 -c user.email=r2@local commit -qm "$1"; }
c "release/11.2.0 $REV"
git -C "$B" apply "$MB"; c "MB-08 $(shasum -a 256 "$MB" | cut -c1-16)"
git -C "$B" apply "$AM"; c "atlas-minor $(shasum -a 256 "$AM" | cut -c1-16)"
cp -a "$B" "$C"
[ "$(git -C "$C" rev-parse --show-toplevel)" = "$C" ] || { echo "not its own root: $C"; exit 1; }
git -C "$B" log --oneline
echo "tree: $(git -C "$B" rev-parse HEAD^{tree})"
