#!/usr/bin/env bash
# make-patch-k8.sh <base-tree> <tree> <out.patch>: round 8's patches, as make-patch-k7.sh
# cut them. Every file under src/ and tests/ that differs between the two trees, as one
# patch that applies with `patch -p1`: cure.patch against release/11.1.1, slide.patch
# against the tree with cure.patch.
set -euo pipefail
BASE="$(cd "$1"; pwd)"; TREE="$(cd "$2"; pwd)"; OUT="$3"
one() { diff -uN --label "a/$1" --label "b/$1" "$2" "$3" || true; }
{
  for f in $( (cd "$TREE" && find src tests -type f; cd "$BASE" && find src tests -type f) | sort -u); do
    case "$f" in *.orig|*.rej) continue;; esac
    if [ ! -f "$BASE/$f" ] || [ ! -f "$TREE/$f" ] || ! cmp -s "$BASE/$f" "$TREE/$f"; then
      one "$f" "$BASE/$f" "$TREE/$f"
    fi
  done
} > "$OUT"
grep -c '^+++ ' "$OUT" | sed 's/^/files: /'
