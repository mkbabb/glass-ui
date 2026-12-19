#!/usr/bin/env bash
# make-tree.sh <commit> <name>: trees/<name>, a git archive of <commit> without docs/, its own
# git root on a branch `land` (one commit, tag `c3head`), node_modules a symlink to the main
# checkout's, never installed into. The landing critic's round 3.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140
G=/Users/mkbabb/Programming/glass-ui; C="$1"; T=$L/trees/$2
test "$(git -C "$G" rev-parse --show-toplevel)" = "$G"
[ -e "$T" ] && { echo "exists: $T"; exit 2; }
mkdir -p "$T"
git -C "$G" archive "$C" -- . ':(exclude)docs' | tar -x -C "$T"
ln -s "$G/node_modules" "$T/node_modules"
git -C "$T" init -q -b land
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
echo /node_modules >> "$T/.git/info/exclude"
git -C "$T" add -A
git -C "$T" -c user.name="Mike Babb" -c user.email=mike7400@gmail.com commit -q -m "release/11.4.0 at $C, docs/ left out"
git -C "$T" tag c3head
echo "tree $T at $(git -C "$T" rev-parse --short HEAD), $(git -C "$T" ls-files | wc -l | tr -d ' ') files"
