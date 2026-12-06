#!/usr/bin/env bash
# trees.sh: round 3's trees. r3-base is a git archive of release/11.2.0 (docs/ left out), its own git
# root; r3-cure is the same with round 2's row patches applied by git am, one commit per row, in
# LANDING's order, and the routed rows on a `routed` branch over them. node_modules is a symlink to
# the main checkout. Reads the release checkout with git archive only.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/menus-1121
R=/Users/mkbabb/Programming/.glass-release-1120
BASE=$(git -C "$R" rev-parse release/11.2.0)
for t in r3-base r3-cure; do
  T="$L/trees/$t"
  [ -e "$T" ] && { echo "exists: $T"; exit 1; }
  mkdir -p "$T"
  git -C "$R" archive "$BASE" -- . ':(exclude)docs' | tar -x -C "$T"
  ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
  git -C "$T" init -q -b master
  printf 'w-src/\nw-dist/\n' >> "$T/.git/info/exclude"
  git -C "$T" -c user.name=menus -c user.email=menus@local add -A
  git -C "$T" -c user.name=menus -c user.email=menus@local commit -q -m "base ${BASE:0:9}"
done
C="$L/trees/r3-cure"
for id in 104 118 119 175 186 102 206 110 247 105 103 192 108 113 190 114; do
  f=$(ls "$L"/rows/$id-*.patch)
  git -C "$C" -c user.name=menus -c user.email=menus@local am -q --committer-date-is-author-date "$f"
done
git -C "$C" branch routed
git -C "$C" checkout -q routed
for id in 120 G-RC1-4 G-RC1-5; do
  f=$(ls "$L"/rows/$id-*.patch)
  git -C "$C" -c user.name=menus -c user.email=menus@local am -q --committer-date-is-author-date "$f"
done
git -C "$C" checkout -q master
git -C "$C" log --oneline master | head -20
git -C "$C" diff --stat "$(git -C "$C" log --format=%h --grep='^base ' -1)" master | tail -1
