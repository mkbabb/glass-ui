#!/usr/bin/env bash
# trees.sh: the round-2 critic's trees. c2-base is a git archive of release/11.2.0 without docs/, its own
# git root, node_modules a symlink to the main checkout. c2-cure is the same with cure.patch applied.
# c2-rows replays the row patches with git am in LANDING's order, to compare with c2-cure.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
R=/Users/mkbabb/Programming/.glass-release-1120
BASE=$(git -C "$R" rev-parse release/11.2.0)
for t in c2-base c2-cure c2-rows; do
  T="$L/trees/$t"
  [ -e "$T" ] && { echo "exists: $T"; exit 1; }
  mkdir -p "$T"
  git -C "$R" archive "$BASE" -- . ':(exclude)docs' | tar -x -C "$T"
  ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
  git -C "$T" init -q -b master
  printf 'w-src/\nw-dist/\nnode_modules\n' >> "$T/.git/info/exclude"
  git -C "$T" -c user.name=crit -c user.email=crit@local add -A
  git -C "$T" -c user.name=crit -c user.email=crit@local commit -q -m "base ${BASE:0:9}"
done
git -C "$L/trees/c2-cure" apply --index "$L/cure.patch"
git -C "$L/trees/c2-cure" -c user.name=crit -c user.email=crit@local commit -q -m cure
C="$L/trees/c2-rows"
for id in 104 118 119 175 186 102 206 110 247 105 103 192 108 113 190 114; do
  f=$(ls "$L"/rows/$id-*.patch)
  git -C "$C" -c user.name=crit -c user.email=crit@local am -q "$f"
done
echo "cure tree: $(git -C "$L/trees/c2-cure" rev-parse HEAD^{tree})"
echo "rows tree: $(git -C "$C" rev-parse HEAD^{tree})"
