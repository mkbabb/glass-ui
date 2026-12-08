#!/usr/bin/env bash
# cut3.sh <final-tag>: the row patch and the combined patch for round 3. A branch `rows3` from
# `base3` (the archive of v11.2.1, fd26daf23) takes the final tag's src and tests as one commit
# (author Mike Babb, message r3/msg-01.txt), cut by git format-patch into
# rows/01-run-centre.patch; cure.patch is the plain diff base3..final over the same paths. The
# tree goes back to its branch after.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/run-centre-1121; T=$L/trees/c1
[ -d "$T/.git" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ -z "$(git -C "$T" status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
FINAL="$1"; BR=$(git -C "$T" branch --show-current)
back() { git -C "$T" checkout -q "$BR"; }
trap back EXIT
git -C "$T" checkout -q -B rows3 base3
git -C "$T" rm -rq --cached src tests >/dev/null
git -C "$T" checkout -q "$FINAL" -- src tests
git -C "$T" -c user.name="Mike Babb" -c user.email="mike7400@gmail.com" commit -q -F "$L/tools/r3/msg-01.txt"
git -C "$T" tag -f row-r3 >/dev/null
[ -z "$(git -C "$T" diff "$FINAL" row-r3 -- src tests)" ] || { echo "row differs from $FINAL"; exit 1; }
git -C "$T" format-patch -q --binary -1 row-r3 --stdout > "$L/rows/01-run-centre.patch"
git -C "$T" diff --binary base3 "$FINAL" -- src tests > "$L/cure.patch"
shasum -a 256 "$L/rows/01-run-centre.patch" "$L/cure.patch"
git -C "$T" diff --shortstat base3 "$FINAL" -- src tests
