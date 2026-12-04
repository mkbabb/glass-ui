#!/usr/bin/env bash
# stack.sh: each neighbouring patch on rel (the head) and mb9 (the cut), forward and reverse, by
# `git apply --cached --check` in a private index inside the tree's own .git (no work tree is
# read or touched); for each that applies on the head, whether the cut then applies over it, and
# whether it applies over the cut. The files each shares with cure.patch.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/critic9/lib.sh"
D="$BL/design"
files() { grep '^diff --git' "$1" | sed 's|diff --git a/\([^ ]*\) .*|\1|' | sort -u; }
MB=$(files "$SR/cure.patch")
P=("$D/phone-register/cure.patch" "$D/repin-leave/landing.patch" "$D/slider-press/cure.patch" "$D/dock-rail/cure.patch" "$D/dock-rail/rows/GM-12.patch" "$D/capsule-slot/rows/M-26.patch" "$D/surfaces-1112/r64c.patch" "$D/surfaces-1112/lf2.patch")
for f in "$D"/slider-1112/patches/*.patch "$D"/ports-1112/patches/5*.patch "$D"/ports-1112/patches/49*.patch; do P+=("$f"); done
IDX="$T/.git/idx-stack-c9"
ck() { rm -f "$IDX"; GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"
  local r=0; GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check ${3:+-R} "$2" >/dev/null 2>&1 || r=1
  rm -f "$IDX"; return $r; }
both() { rm -f "$IDX"; GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"
  local r=0
  GIT_INDEX_FILE="$IDX" t "$T" apply --cached "$2" >/dev/null 2>&1 && GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check "$3" >/dev/null 2>&1 || r=1
  rm -f "$IDX"; return $r; }
date '+%F %T'
echo "rel $(t "$T" rev-parse --short 'rel^{tree}'), mb9 $(t "$T" rev-parse --short 'mb9^{tree}'), cure.patch $(shasum -a 256 "$SR/cure.patch" | cut -c1-16)"
printf '%-58s %-17s %-8s %-8s %-8s %-8s %-12s %s\n' patch sha256 rel-fwd rel-rev mb9-fwd mb9-rev it+cut shares
for p in "${P[@]}"; do
  [ -f "$p" ] || { echo "missing ${p#$D/}"; continue; }
  a=$(ck rel "$p" && echo yes || echo -); b=$(ck rel "$p" R && echo yes || echo -)
  c=$(ck mb9 "$p" && echo yes || echo -); d=$(ck mb9 "$p" R && echo yes || echo -)
  e=-; [ "$a" = yes ] && e=$(both rel "$p" "$SR/cure.patch" && echo "cut-applies" || echo "CUT-FAILS")
  sh=$(comm -12 <(echo "$MB") <(files "$p") | tr '\n' ' ')
  printf '%-58s %-17s %-8s %-8s %-8s %-8s %-12s %s\n' "${p#$D/}" "$(shasum -a 256 "$p" | cut -c1-16)" "$a" "$b" "$c" "$d" "$e" "${sh:-none}"
done
