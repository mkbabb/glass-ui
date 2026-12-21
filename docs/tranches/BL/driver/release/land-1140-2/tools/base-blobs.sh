#!/usr/bin/env bash
# base-blobs.sh: write into the tree's object store the v11.3.0 blob of every file the four lanes'
# patches touch (read with git show), so `git apply --3way` finds the base the lanes were cut on.
# Reports any blob a patch's index line names that the tree still lacks.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
G=/Users/mkbabb/Programming/glass-ui
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-2/trees/t
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
P=($(ls "$D"/shape-1140/rows/*.patch "$D"/hint-strip-1140/rows/*.patch "$D"/latch-1140/rows/0[12]*.patch "$D"/glide-1140/rows/*.patch "$D"/shape-1140/cure.patch "$D"/hint-strip-1140/cure.patch "$D"/latch-1140/cure.patch "$D"/glide-1140/cure.patch))
n=0
for p in $(cat "${P[@]}" | grep '^diff --git' | sed -E 's#^diff --git a/([^ ]+) b/.*#\1#' | sort -u); do
  if git -C "$G" cat-file -e "v11.3.0:$p" 2>/dev/null; then
    git -C "$G" show "v11.3.0:$p" | git -C "$T" hash-object -w --stdin > /dev/null
    n=$((n + 1))
  fi
done
echo "wrote $n blobs from v11.3.0"
miss=0
for b in $(cat "${P[@]}" | grep -E '^index [0-9a-f]+\.\.' | sed -E 's/^index ([0-9a-f]+)\..*/\1/' | sort -u); do
  [ "$b" = 0000000 ] && continue
  git -C "$T" cat-file -e "$b" 2>/dev/null || { miss=$((miss + 1)); echo "missing $b"; }
done
echo "missing $miss"
