#!/usr/bin/env bash
# make-patch-r5.sh <plain-tree> <cured-tree> <out.patch>: the fifth round's one patch
# (round 3 of the cure) against the plain tree (release/11.1.1): every file under src/
# and tests/ that differs, the detented scrim law included. Applies with `patch -p1`.
set -euo pipefail
PLAIN="$(cd "$1"; pwd)"; CURE="$(cd "$2"; pwd)"; OUT="$3"
one() { diff -uN --label "a/$1" --label "b/$1" "$2" "$3" || true; }
{
  for f in $( (cd "$CURE" && find src tests -type f; cd "$PLAIN" && find src tests -type f) | sort -u); do
    case "$f" in *.orig|*.rej) continue;; esac
    if [ ! -f "$PLAIN/$f" ] || [ ! -f "$CURE/$f" ] || ! cmp -s "$PLAIN/$f" "$CURE/$f"; then
      one "$f" "$PLAIN/$f" "$CURE/$f"
    fi
  done
} > "$OUT"
grep -c '^+++ ' "$OUT" | sed 's/^/files: /'
