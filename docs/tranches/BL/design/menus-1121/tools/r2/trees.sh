#!/usr/bin/env bash
# trees.sh: round 2's trees. r2-base is a git archive of release/11.2.0 (docs/ left out), its own git
# root; r2-cure is the same with round 1's row patches applied by git am, one commit per row, in
# LANDING's order. node_modules is a symlink to the main checkout. Reads the release checkout with
# git archive only.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
R=/Users/mkbabb/Programming/.glass-release-1120
BASE=$(git -C "$R" rev-parse release/11.2.0)
for t in r2-base r2-cure; do
  T="$L/trees/$t"
  [ -e "$T" ] && { echo "exists: $T"; exit 1; }
  mkdir -p "$T"
  git -C "$R" archive "$BASE" -- . ':(exclude)docs' | tar -x -C "$T"
  ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
  git -C "$T" init -q -b master
  git -C "$T" -c user.name=menus -c user.email=menus@local add -A
  git -C "$T" -c user.name=menus -c user.email=menus@local commit -q -m "base ${BASE:0:9}"
done
C="$L/trees/r2-cure"
for id in 104 118 119 175 186 102 206 110 247 120 105 103 192 108 113 190; do
  f=$(ls "$L"/rows/$id-*.patch)
  git -C "$C" -c user.name=menus -c user.email=menus@local am -q --committer-date-is-author-date "$f"
done
git -C "$C" log --oneline | head -20
