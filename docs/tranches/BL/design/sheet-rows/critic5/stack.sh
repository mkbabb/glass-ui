#!/usr/bin/env bash
# stack.sh: each other lane's patch checked on rel, mb, mbo and mbs, in a private index over
# trees/critic5's objects (no file of the tree is touched).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic5/lib.sh"
IDX="$C5/.idx"; trap 'rm -f "$IDX"' EXIT
chk() { # chk <branch> <patch> [-R]
  local b="$1" p="$2"; shift 2
  GIT_INDEX_FILE="$IDX" t "$T" read-tree "$b"
  if GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check "$@" "$p" 2>/dev/null; then echo ok; else echo no; fi
}
DR="$BL/design/dock-rail"
for p in "$PR" "$BL/design/repin-leave/landing.patch" "$DR/cure.patch" "$DR/rows/GM-12.patch" "$DR/rows/GM-4b.patch" "$DR/rows/GM-5.patch" "$DR/rows/GM-8.patch" "$SR/cure.patch" "$SR/rows/mb-08.patch" "$SR/rows/mb-08.over-surfaces.patch"; do
  line="$(shasum -a 256 "$p" | cut -c1-8) ${p#$BL/design/}:"
  for b in rel mb mbo mbs; do line="$line $b fwd=$(chk $b "$p") rev=$(chk $b "$p" -R);"; done
  echo "$line"
done
for p in "$BL"/design/capsule-slot/rows/*.patch "$BL"/design/capsule-slot/*.patch; do
  [ -f "$p" ] || continue
  echo "$(shasum -a 256 "$p" | cut -c1-8) ${p#$BL/design/}: files $(grep -c '^diff --git' "$p"); sheet/dialog files: $(grep '^diff --git' "$p" | grep -c 'sheet\|dialog' || true); mbo fwd=$(chk mbo "$p") rel fwd=$(chk rel "$p")"
done
