#!/usr/bin/env bash
# stack.sh: part 2's four patches stacked on the head in a scratch index of trees/c2 (the
# working tree is not touched), with v11.3.0's blobs written first so --3way finds the base.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; G=/Users/mkbabb/Programming/glass-ui
L=$G/docs/tranches/BL/driver/release/land-1140; T=$L/trees/c2; REF=${1:-refs/tags/cur}
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
P=("$D/shape-1140/cure.patch" "$D/hint-strip-1140/cure.patch" "$D/latch-1140/cure.patch" "$D/glide-1140/cure.patch")
for p in "${P[@]}"; do echo "$(shasum -a 256 "$p" | cut -c1-16) $p"; done
for f in $(cat "${P[@]}" | grep '^diff --git' | sed -E 's#^diff --git a/([^ ]+) b/.*#\1#' | sort -u); do
  if git -C "$G" cat-file -e "v11.3.0:$f" 2>/dev/null; then git -C "$G" show "v11.3.0:$f" | git -C "$T" hash-object -w --stdin > /dev/null; fi
done
export GIT_INDEX_FILE=$L/trees/c2-out/stack.index
trap 'rm -f "$GIT_INDEX_FILE"' EXIT
git -C "$T" read-tree "$REF"
for p in "${P[@]}"; do
  n=$(basename "$(dirname "$p")")
  if git -C "$T" apply --cached --check "$p" 2>/dev/null; then git -C "$T" apply --cached "$p"; echo "$n clean"
  else
    set +e; msg=$(git -C "$T" apply --cached --3way "$p" 2>&1); rc=$?; set -e
    echo "$msg" | grep -E '^error|conflict|Applied patch .* with conflicts' | head -4 || true
    echo "$n 3way rc=$rc unmerged $(git -C "$T" ls-files -u | wc -l | tr -d ' ')"
  fi
done
echo "stack on $REF: tree $(git -C "$T" write-tree)"
