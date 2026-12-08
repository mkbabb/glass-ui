#!/usr/bin/env bash
# setup.sh: the critic's round-3 tree. A git archive of v11.2.1 (docs/ left out) as its own git root,
# tagged v1121; the 19 rows applied in order with git am (no 3-way) on branch c3-rows; node_modules a symlink.
set -euo pipefail
MAIN=/Users/mkbabb/Programming/glass-ui
D=$MAIN/docs/tranches/BL/design/m1-api
T=$D/trees/c3
test ! -e "$T"
mkdir -p "$T"
git -C "$MAIN" archive v11.2.1 -- . ':!docs' | tar -xf - -C "$T"
ln -s "$MAIN/node_modules" "$T/node_modules"
git -C "$T" init -q -b base
printf '/node_modules\n/dist\n/dist-demo\n/w-*\n/docs\n' >> "$T/.git/info/exclude"
git -C "$T" add -A
git -C "$T" -c user.name=critic -c user.email=critic@local commit -q -m "archive of v11.2.1 (docs/ left out)"
git -C "$T" tag v1121
echo "files: $(git -C "$T" ls-files | wc -l)  archive: $(git -C "$MAIN" ls-tree -r --name-only v11.2.1 -- . ':!docs' | wc -l)"
git -C "$T" checkout -q -b c3-rows
for p in "$D"/rows/[0-9][0-9]-*.patch; do
  git -C "$T" -c user.name=critic -c user.email=critic@local am -q "$p" && echo "applied $(basename "$p")"
done
git -C "$T" log --oneline v1121..c3-rows | wc -l
git -C "$T" diff v1121 c3-rows > /private/tmp/claude-504/s/988127592248/scratchpad/cure-from-rows.patch
cmp /private/tmp/claude-504/s/988127592248/scratchpad/cure-from-rows.patch "$D/cure.patch" && echo "cure.patch equals the rows' diff"
