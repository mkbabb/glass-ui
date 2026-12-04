#!/usr/bin/env bash
# stack.sh: every neighbouring patch against rel (the head) and mb (the cut), forward and
# reverse, by `git apply --check` in the tree's work tree (no writes). Also which files each
# shares with cure.patch.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic7/lib.sh"
D="$BL/design"
[ -z "$(t "$T" status --porcelain)" ] || { echo "refused: $T is not clean" >&2; exit 9; }
files() { grep '^diff --git' "$1" | sed 's|diff --git a/\([^ ]*\) .*|\1|' | sort -u; }
MB=$(files "$SR/cure.patch")
P=("$D/phone-register/cure.patch" "$D/repin-leave/landing.patch" "$D/dock-rail/cure.patch" "$D/dock-rail/rows/GM-12.patch" "$D/dock-rail/rows/GM-4b.patch" "$D/dock-rail/rows/GM-5.patch" "$D/dock-rail/rows/GM-8.patch" "$D/capsule-slot/rows/M-26.patch")
for f in "$D"/ports-1112/patches/*.patch "$D"/surfaces-1112/r*.patch; do P+=("$f"); done
date '+%F %T'
for b in rel mb; do
  t "$T" checkout -q "$b"
  echo "== on $b ($(t "$T" rev-parse --short "$b^{tree}"))"
  for p in "${P[@]}"; do
    fw=$(t "$T" apply --check "$p" >/dev/null 2>&1 && echo applies || echo -)
    rv=$(t "$T" apply --check -R "$p" >/dev/null 2>&1 && echo reverses || echo -)
    sh=$(comm -12 <(echo "$MB") <(files "$p") | tr '\n' ' ')
    printf '%-60s %s %-8s %-8s shares: %s\n' "${p#$D/}" "$(shasum -a 256 "$p" | cut -c1-8)" "$fw" "$rv" "${sh:-none}"
  done
done
t "$T" checkout -q mb
echo "-- phone-register on rel, the first failing hunk:"
t "$T" checkout -q rel
t "$T" apply --check "$D/phone-register/cure.patch" 2>&1 | head -4 || true
t "$T" apply --check -R "$D/phone-register/cure.patch" 2>&1 | head -4 || true
t "$T" checkout -q mb
