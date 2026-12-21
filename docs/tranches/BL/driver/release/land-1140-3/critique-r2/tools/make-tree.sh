#!/usr/bin/env bash
# make-tree.sh: the round-2 critic's tree, trees/c2: a git archive of release/11.4.0 at
# ccfa0f049 (round 1's head) without docs/ but for ci.yml's eight files, its own git root,
# node_modules a link to the main checkout's (never installed into); tag `base`. Then round
# 2's three commits (ccfa0f049..cc6edbad5) as format-patch files in critique-r2/patches,
# applied with git am; tag `cure`.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/driver/release/land-1140-3
G=/Users/mkbabb/Programming/glass-ui; T=$L/trees/c2; B=ccfa0f049; H=cc6edbad5
test "$(git -C "$G" rev-parse --show-toplevel)" = "$G"
[ -e "$T" ] && { echo "exists: $T"; exit 2; }
mkdir -p "$T"
DOCS=$(git -C "$G" show "$B:.github/workflows/ci.yml" | grep -E '^ +/docs/[^ ]+$' | sed -E 's#^ +/##' | sort -u)
test "$(echo "$DOCS" | wc -l | tr -d ' ')" = 8
git -C "$G" archive "$B" -- . ':(exclude)docs' | tar -x -C "$T"
git -C "$G" archive "$B" -- $DOCS | tar -x -C "$T"
ln -s "$G/node_modules" "$T/node_modules"
git -C "$T" init -q -b crit && echo /node_modules >> "$T/.git/info/exclude"
git -C "$T" add -A
git -C "$T" -c user.name="Mike Babb" -c user.email=mike7400@gmail.com commit -q -m "release/11.4.0 at $B, docs/ but for ci.yml's eight files left out"
git -C "$T" tag base
rm -f "$L/critique-r2/patches/"*.patch
git -C "$G" format-patch -q -o "$L/critique-r2/patches" "$B..$H"
git -C "$T" -c user.name="Mike Babb" -c user.email=mike7400@gmail.com am -q "$L/critique-r2/patches/"*.patch
git -C "$T" tag cure
a=$(git -C "$G" ls-tree -r "$H" | grep -v $'\tdocs/' | shasum | cut -c1-16)
b=$(git -C "$T" ls-tree -r HEAD | grep -v $'\tdocs/' | shasum | cut -c1-16)
echo "branch outside docs $a; tree outside docs $b; $( [ "$a" = "$b" ] && echo SAME || echo DIFFER)"
git -C "$T" log --oneline | head -5
du -sh "$T" | cut -f1
