#!/usr/bin/env bash
# trees.sh: the round-3 critic's trees. c3-base is a git archive of release/11.2.0 (docs/ left out), its
# own git root; c3-cure applies cure.patch; c3-rows replays the seventeen row patches with git am in
# LANDING's order, and the routed rows on a `routed` branch over them. node_modules is a symlink to the
# main checkout. The release checkout is read with git rev-parse and git archive only.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
R=/Users/mkbabb/Programming/.glass-release-1120
BASE=$(git -C "$R" rev-parse release/11.2.0)
echo "base $BASE"
for t in c3-base c3-cure c3-rows; do
  T="$L/trees/$t"
  [ -e "$T" ] && { echo "exists: $T"; exit 1; }
  mkdir -p "$T"
  git -C "$R" archive "$BASE" -- . ':(exclude)docs' | tar -x -C "$T"
  ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
  git -C "$T" init -q -b master
  printf 'w-src/\nw-dist/\n' >> "$T/.git/info/exclude"
  git -C "$T" -c user.name=crit -c user.email=crit@local add -A
  git -C "$T" -c user.name=crit -c user.email=crit@local commit -q -m "base ${BASE:0:9}"
done
git -C "$L/trees/c3-cure" apply --index "$L/cure.patch"
git -C "$L/trees/c3-cure" -c user.name=crit -c user.email=crit@local commit -q -m cure
C="$L/trees/c3-rows"
# Each row alone over the base.
for f in "$L"/rows/*.patch; do
  if git -C "$L/trees/c3-base" apply --check "$f" 2>/dev/null; then echo "alone ok   $(basename "$f")"; else echo "alone FAIL $(basename "$f")"; fi
done
for id in 104 118 119 175 186 102 206 110 247 105 103 192 108 113 190 114 106; do
  f=$(ls "$L"/rows/$id-*.patch)
  git -C "$C" -c user.name=crit -c user.email=crit@local am -q "$f"
done
git -C "$C" branch routed
git -C "$C" checkout -q routed
for id in 120 G-RC1-4 G-RC1-5; do
  f=$(ls "$L"/rows/$id-*.patch)
  git -C "$C" -c user.name=crit -c user.email=crit@local am -q "$f"
done
git -C "$C" checkout -q master
echo "rows tree   $(git -C "$C" rev-parse master^{tree})"
echo "cure tree   $(git -C "$L/trees/c3-cure" rev-parse HEAD^{tree})"
git -C "$C" log --oneline master | head -20
