#!/usr/bin/env bash
# Remakes the census tree: release/11.2.0 at a sha, docs/ left out, its own git root, node_modules a link.
# bash tools/tree.sh [sha] [prefix]   (round 3: bash tools/tree.sh 24cb192d1 r3)
set -euo pipefail
SHA=${1:-3c9481d29}
PRE=${2:-r2}
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/census-12
REL=/Users/mkbabb/Programming/.glass-release-1120
T=$D/trees/$PRE-$SHA
test -d "$REL"
test ! -e "$T"
mkdir -p "$T"
git -C "$REL" archive "$SHA" ':(exclude)docs' | tar -x -C "$T"
ln -s /Users/mkbabb/Programming/glass-ui/node_modules "$T/node_modules"
git -C "$T" init -q
git -C "$T" add -A
git -C "$T" -c user.name=census -c user.email=census@local commit -qm "release/11.2.0 at $SHA, docs/ excluded"
echo "$T"
