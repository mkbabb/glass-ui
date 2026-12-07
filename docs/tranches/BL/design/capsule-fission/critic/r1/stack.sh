#!/usr/bin/env bash
# stack.sh: in trees/k1, with a scratch index and no checkout, the fold then cure.patch
# (--3way), and the fold, reduced, controls then cure.patch, each written as a tag
# (k-fold-cure, k-stack-cure) with the capsule test's conflict left in place, so the
# merged files can be read as git merged them.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/capsule-fission; T=$L/trees/k1
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
IDX=/private/tmp/claude-504/s/988127592248/scratchpad/k-idx
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
build() {
  local tag="$1"; shift
  GIT_INDEX_FILE=$IDX git -C "$T" read-tree base
  for p in "$@"; do GIT_INDEX_FILE=$IDX git -C "$T" apply --cached "$p"; done
  local sib; sib=$(GIT_INDEX_FILE=$IDX git -C "$T" write-tree)
  git -C "$T" tag -f "k-sib-$tag" "$(git -C "$T" commit-tree "$sib" -p base -m "siblings for $tag")" >/dev/null
  GIT_INDEX_FILE=$IDX git -C "$T" apply --cached --3way "$L/cure.patch" 2>&1 | grep -v '^Applied\|^Checking\|^Applying\|^Falling\|^Performing' || true
  echo "unmerged in $tag: $(GIT_INDEX_FILE=$IDX git -C "$T" ls-files -u | awk '{print $4}' | sort -u | paste -sd' ' -)"
}
build fold "$B/dock-linger/cure.patch"
build stack "$B/dock-linger/cure.patch" "$B/reduced-1121/cure.patch" "$B/controls-1121/cure.patch"
rm -f "$IDX"
