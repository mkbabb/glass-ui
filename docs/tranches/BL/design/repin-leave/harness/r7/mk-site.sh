#!/usr/bin/env bash
# mk-site.sh <repo> <rev> <modules-dir> <name> (repin-leave round 7): archives <rev> of a
# consumer's repo into trees/<name>, a plain directory, and links each package of
# <modules-dir> into its node_modules one by one (the @mkbabb scope as a folder of links), so
# glass can be seated there as a copy. Writes nothing in <repo> or <modules-dir>.
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
RL="$(cd "$HERE/../.." && pwd)"
REPO="$1"; REV="$2"; MODS="$3"; NAME="$4"
T="$RL/trees/$NAME"
[ -e "$T" ] && { echo "exists: $T" >&2; exit 2; }
mkdir -p "$T/node_modules/@mkbabb"
git -C "$REPO" archive --format=tar "$REV" | tar -x -C "$T"
for e in "$MODS"/* "$MODS"/.bin "$MODS"/.package-lock.json; do
  [ -e "$e" ] || continue
  b=$(basename "$e"); [ "$b" = "@mkbabb" ] && continue
  ln -s "$e" "$T/node_modules/$b"
done
for e in "$MODS"/@mkbabb/*; do
  b=$(basename "$e"); [ "$b" = "glass-ui" ] && continue
  ln -s "$e" "$T/node_modules/@mkbabb/$b"
done
echo "$NAME: $(git -C "$REPO" rev-parse --short "$REV"), modules from $MODS"
