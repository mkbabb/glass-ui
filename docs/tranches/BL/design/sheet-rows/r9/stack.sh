#!/usr/bin/env bash
# stack.sh: every neighbouring patch against rel (the head) and mb9 (the cut), forward and
# reverse, by `git apply --cached --check` in a private index inside the tree's own .git, read
# from each branch's tree (the work tree is not read or touched). For each that applies on the
# head: whether the cut then applies over it (the two in the other order). Also the files each
# shares with cure.patch.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r9/lib.sh"
D="$BL/design"
files() { grep '^diff --git' "$1" | sed 's|diff --git a/\([^ ]*\) .*|\1|' | sort -u; }
MB=$(files "$SR/cure.patch")
P=("$D/phone-register/cure.patch" "$D/repin-leave/landing.patch" "$D/slider-press/cure.patch" "$D/dock-rail/cure.patch" "$D/dock-rail/rows/GM-12.patch" "$D/dock-rail/rows/GM-4b.patch" "$D/dock-rail/rows/GM-5.patch" "$D/dock-rail/rows/GM-8.patch" "$D/capsule-slot/rows/M-26.patch")
for f in "$D"/surfaces-1112/r*.patch "$D"/surfaces-1112/lf2.patch "$D"/ports-1112/patches/*.patch; do P+=("$f"); done
IDX="$T/.git/idx-stack9"
ck() { # ck <ref> <patch> [R]: applies (or reverses) on <ref>'s tree
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"
  local r=0; GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check ${3:+-R} "$2" >/dev/null 2>&1 || r=1
  rm -f "$IDX"; return $r
}
both() { # both <ref> <first> <second>: <first> then <second> on <ref>
  rm -f "$IDX"; GIT_INDEX_FILE="$IDX" t "$T" read-tree "$1"
  local r=0
  GIT_INDEX_FILE="$IDX" t "$T" apply --cached "$2" >/dev/null 2>&1 && GIT_INDEX_FILE="$IDX" t "$T" apply --cached --check "$3" >/dev/null 2>&1 || r=1
  rm -f "$IDX"; return $r
}
date '+%F %T'
echo "rel $(t "$T" rev-parse --short 'rel^{tree}'), mb9 $(t "$T" rev-parse --short 'mb9^{tree}'), cure.patch $(shasum -a 256 "$SR/cure.patch" | cut -c1-16)"
printf '%-52s %-8s %-10s %-10s %-10s %-10s %-22s %s\n' patch sha256 rel-fwd rel-rev mb9-fwd mb9-rev "head:it,then-cut" shares
for p in "${P[@]}"; do
  a=$(ck rel "$p" && echo applies || echo -); b=$(ck rel "$p" R && echo reverses || echo -)
  c=$(ck mb9 "$p" && echo applies || echo -); d=$(ck mb9 "$p" R && echo reverses || echo -)
  e=-; [ "$a" = applies ] && e=$(both rel "$p" "$SR/cure.patch" && echo "cut-applies" || echo "CUT-FAILS")
  sh=$(comm -12 <(echo "$MB") <(files "$p") | tr '\n' ' ')
  printf '%-52s %-8s %-10s %-10s %-10s %-10s %-22s %s\n' "${p#$D/}" "$(shasum -a 256 "$p" | cut -c1-8)" "$a" "$b" "$c" "$d" "$e" "${sh:-none}"
done
