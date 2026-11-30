#!/usr/bin/env bash
# cut.sh <base-tree> <cure-tree> <index.git> <out.patch>: cut a patch from two plain trees through a
# bare index of its own (the base's tree written, then the cure's), node_modules left out, so no
# repository's work tree is touched. Then re-apply it to a fresh copy of the base with git held to
# the copy (GIT_CEILING_DIRECTORIES): git apply --check, then patch -p1 -E --verbose, whose output
# names fuzz and offsets; and compare the copy with the cure tree.
set -euo pipefail
BASE="$(cd "$1" && pwd)"; CURE="$(cd "$2" && pwd)"
IDX="$(cd "$(dirname "$3")" && pwd)/$(basename "$3")"; OUT="$(cd "$(dirname "$4")" && pwd)/$(basename "$4")"
T="$(dirname "$BASE")"
export GIT_CEILING_DIRECTORIES="$T"
[ -e "$IDX" ] && { echo "$IDX exists"; exit 1; }
git init -q --bare "$IDX"
( cd "$BASE" && git --git-dir="$IDX" --work-tree="$BASE" add -A -- . ':!node_modules' )
TA=$(git --git-dir="$IDX" write-tree)
( cd "$CURE" && git --git-dir="$IDX" --work-tree="$CURE" add -A -- . ':!node_modules' )
TB=$(git --git-dir="$IDX" write-tree)
git --git-dir="$IDX" diff "$TA" "$TB" > "$OUT"
echo "cut: $(grep -c '^diff --git' "$OUT") files, sha256 $(shasum -a 256 "$OUT" | cut -c1-16)"
V="$T/$(basename "$CURE")-v"
[ -e "$V" ] && { echo "$V exists"; exit 1; }
cp -cR "$BASE" "$V"
( cd "$V" && git apply --check "$OUT" ) && echo "git apply --check: clean"
( cd "$V" && patch -p1 -E --verbose --no-backup-if-mismatch < "$OUT" ) > "$OUT.apply.log" 2>&1
echo "re-apply: fuzz $(grep -ci fuzz "$OUT.apply.log"), offset $(grep -ci offset "$OUT.apply.log"), failed $(grep -ci failed "$OUT.apply.log")"
if diff -rq --exclude node_modules "$V" "$CURE" > /dev/null; then echo "the re-applied copy equals $(basename "$CURE")"; else diff -rq --exclude node_modules "$V" "$CURE" | head; fi
