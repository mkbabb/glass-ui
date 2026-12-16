#!/usr/bin/env bash
# stack-check.sh: on the tree's `base` (v11.3.0), apply another lane's patch, then
# `git apply --check` this lane's cure.patch on it, and the other way round. The tree is left
# on `rows`, clean. Writes readings/stack-check.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
test -d "$T/.git" || exit 2
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
B=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build
{
for other in "$B/bm-1/cure.patch" "$B/bm-5/cure.patch" "$B/bm-6/cure.patch" "$B/bm-13/cure.patch"; do
  name=$(basename "$(dirname "$other")")
  git -C "$T" checkout -q -f --detach base
  if git -C "$T" apply --index "$other" 2>/dev/null; then
    git -C "$T" apply --check "$L/cure.patch" 2>&1 && echo "$name first, then BM-3: applies" || echo "$name first, then BM-3: does not apply"
  else echo "$name: does not apply on v11.3.0 alone"; fi
  git -C "$T" reset -q --hard
  git -C "$T" checkout -q -f --detach base
  git -C "$T" apply --index "$L/cure.patch"
  git -C "$T" apply --check "$other" 2>&1 && echo "BM-3 first, then $name: applies" || echo "BM-3 first, then $name: does not apply"
  git -C "$T" reset -q --hard
done
git -C "$T" checkout -q -f rows
echo "tree left on $(git -C "$T" branch --show-current), $(git -C "$T" status --short | grep -v node_modules | wc -l | tr -d ' ') changed paths"
} 2>&1 | tee "$L/readings/stack-check.txt"
