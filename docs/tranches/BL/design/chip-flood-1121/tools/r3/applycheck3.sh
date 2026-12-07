#!/usr/bin/env bash
# r3/applycheck3.sh [patch]: the row (default cure.patch) against release/11.2.1 as round 3 read it
# (trees/t branch `base3`, c19ea82d7 without docs/), the rings lane's cure and rows as they stand,
# and the lanes beside it. Each order is applied on a scratch index inside the tree's own .git, so
# no working tree is touched. If the release head has moved past c19ea82d7, its delta outside docs/
# is read from the release worktree with git diff and tried first.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/t"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
REL=/Users/mkbabb/Programming/.glass-release-1121
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
export GIT_INDEX_FILE="$T/.git/ck3-index"
ROW="${1:-$L/cure.patch}"; RI="$D/rings-1121/cure.patch"; SCI="$D/sci70-1121/cure.patch"; T17="$D/t17-1130/cure.patch"
RROWS=("$D"/rings-1121/rows/*.patch)
BASE=base3
try() { # name, patches...
    local n=$1; shift; git -C "$T" read-tree "$BASE"; local r=applies
    for p in "$@"; do git -C "$T" apply --cached "$p" 2>/dev/null || { r="fails at ${p#$D/}"; break; }; done
    echo "$n: $r"
}
date "+%F %T"
git -C "$T" log -1 --format='base: %h %s' "$BASE"
HEAD_NOW=$(git -C "$REL" rev-parse --short release/11.2.1)
echo "release/11.2.1 head: $HEAD_NOW"
for f in "$ROW" "$RI" "$SCI" "$T17"; do echo "sha256 $(shasum -a 256 "$f" | cut -c1-16)  ${f#$D/}"; done
try "the row over the base alone" "$ROW"
try "the rings cure over the base" "$RI"
try "the rings cure, then the row" "$RI" "$ROW"
try "the rings rows in order, then the row" "${RROWS[@]}" "$ROW"
echo "-- the rings rows in order less one, then the row:"
for i in "${!RROWS[@]}"; do
    set -- ; for j in "${!RROWS[@]}"; do [ "$i" = "$j" ] || set -- "$@" "${RROWS[$j]}"; done
    try "   less $(basename "${RROWS[$i]}" | cut -d- -f2)" "$@" "$ROW"
done
try "sci70 over the base" "$SCI"
try "the rings cure, the row, then sci70" "$RI" "$ROW" "$SCI"
try "sci70, the rings cure, then the row" "$SCI" "$RI" "$ROW"
try "t17 over the base" "$T17"
if [ "$HEAD_NOW" != "c19ea82d7" ]; then
    git -C "$REL" diff --binary c19ea82d7 "$HEAD_NOW" -- . ':!docs' > "$T/.git/head3-delta.patch"
    try "the head now ($HEAD_NOW), the rings cure, then the row" "$T/.git/head3-delta.patch" "$RI" "$ROW"
    try "the head now ($HEAD_NOW), then the row alone" "$T/.git/head3-delta.patch" "$ROW"
    rm -f "$T/.git/head3-delta.patch"
fi
rm -f "$T/.git/ck3-index"
