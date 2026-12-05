#!/usr/bin/env bash
# tree.sh <rev> <name>: one round-3 tree. trees/<name> = git archive <rev> of release/11.2.0
# without docs/, its own git root (node_modules a link to the main checkout), committed as
# the base. rc.5's first six rows (MB-08, GM-12, M-26, M-5, M-4, M-11-dialog) are in the
# release head itself from 76414be25 on. Every git call names its tree.
set -euo pipefail
REV="$1"; NAME="$2"
G=/Users/mkbabb/Programming/glass-ui
L=$G/docs/tranches/BL/design/dock-linger
T=$L/trees/$NAME
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$REV" ':(exclude)docs' | tar -x -C "$T"
ln -s "$G/node_modules" "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
printf 'node_modules\nslim\nslim-dist\nslim-menu\nslim-menu-dist\n' > "$T/.git/info/exclude"
git -C "$T" add -A
git -C "$T" -c user.name=r3 -c user.email=r3@local commit -qm "release/11.2.0 $REV"
echo "$T tree $(git -C "$T" rev-parse HEAD^{tree})"
