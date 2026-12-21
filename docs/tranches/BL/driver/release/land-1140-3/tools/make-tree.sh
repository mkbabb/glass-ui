#!/usr/bin/env bash
# make-tree.sh <commit>: trees/t, a git archive of release/11.4.0 at <commit> without docs/ but
# for the eight docs files ci.yml checks out (the unit suite reads them), as its own git root
# on a branch `land` with one commit (tag `base`), node_modules a symlink to the main
# checkout's (never installed into). Part 2's tools/make-tree.sh, for part 3.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
G=/Users/mkbabb/Programming/glass-ui; T=$L/trees/t; C="$1"
test "$(git -C "$G" rev-parse --show-toplevel)" = "$G"
[ -e "$T" ] && { echo "exists: $T"; exit 2; }
mkdir -p "$T"
DOCS=$(git -C "$G" show "$C:.github/workflows/ci.yml" | grep -E '^ +/docs/[^ ]+$' | sed -E 's#^ +/##' | sort -u)
test "$(echo "$DOCS" | wc -l | tr -d ' ')" = 8
git -C "$G" archive "$C" -- . ':(exclude)docs' | tar -x -C "$T"
git -C "$G" archive "$C" -- $DOCS | tar -x -C "$T"
ln -s "$G/node_modules" "$T/node_modules"
cd "$T" && git init -q -b land && echo /node_modules >> .git/info/exclude
git -C "$T" add -A
git -C "$T" -c user.name="Mike Babb" -c user.email=mike7400@gmail.com commit -q -m "release/11.4.0 at $C, docs/ but for ci.yml's eight files left out"
git -C "$T" tag base
echo "tree at $(git -C "$T" rev-parse --short HEAD), $(git -C "$T" ls-files | wc -l | tr -d ' ') files"
