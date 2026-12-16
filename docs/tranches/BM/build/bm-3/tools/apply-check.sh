#!/usr/bin/env bash
# apply-check.sh: on the tree's `base` (the v11.3.0 archive), `git apply --check` the
# combined cure.patch, then apply the six row patches in turn and confirm the result is the
# `rows` head; the tree is left on `rows`, clean. Writes readings/apply-check.txt.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-3
T="$L/trees/t"
test -d "$T/.git"
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
{
  git -C "$T" checkout -q --detach base
  echo "base: $(git -C "$T" log -1 --format='%h %s')"
  git -C "$T" apply --check "$L/cure.patch" && echo "cure.patch: applies on v11.3.0"
  for p in "$L"/rows/row-*.patch; do
    git -C "$T" apply --check --index "$p" && git -C "$T" apply --index "$p" && echo "$(basename "$p"): applies in turn"
  done
  if git -C "$T" diff --cached --quiet rows; then echo "rows applied in turn == rows head"; else echo "DIFFERS from rows head"; fi
  git -C "$T" reset -q --hard
  git -C "$T" checkout -q rows
  echo "tree left on $(git -C "$T" branch --show-current), $(git -C "$T" status --short | grep -v node_modules | wc -l | tr -d ' ') changed paths"
} | tee "$L/readings/apply-check.txt"
