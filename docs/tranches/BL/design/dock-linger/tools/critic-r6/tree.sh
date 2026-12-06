#!/usr/bin/env bash
# tree.sh <rev> <name> [patch]: one round-6 critic tree. trees/<name> = git archive <rev> of
# release/11.2.0 without docs/, its own git root (node_modules a link to the main checkout),
# committed as the base; then the patch, if given, applied and committed. Every git call
# names its tree.
set -euo pipefail
REV="$1"; NAME="$2"; PATCH="${3:-}"
G=/Users/mkbabb/Programming/glass-ui
L=$G/docs/tranches/BL/design/dock-linger
T=$L/trees/$NAME
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C /Users/mkbabb/Programming/.glass-release-1120 archive "$REV" ':(exclude)docs' | tar -x -C "$T"
ln -s "$G/node_modules" "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
printf 'node_modules\nslim*\n' > "$T/.git/info/exclude"
git -C "$T" add -A
git -C "$T" -c user.name=k6 -c user.email=k6@local commit -qm "release/11.2.0 $REV"
if [ -n "$PATCH" ]; then
  git -C "$T" apply --check "$PATCH"
  git -C "$T" apply "$PATCH"
  git -C "$T" add -A
  git -C "$T" -c user.name=k6 -c user.email=k6@local commit -qm "patch $(shasum -a 256 "$PATCH" | cut -c1-16)"
fi
echo "$T tree $(git -C "$T" rev-parse HEAD^{tree})"
