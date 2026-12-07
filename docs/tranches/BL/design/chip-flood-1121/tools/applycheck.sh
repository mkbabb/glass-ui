#!/usr/bin/env bash
# applycheck.sh: the row (cure.patch, cut over the rings rows) against the base (release/11.2.1
# without docs/, trees/t branch `base`), the rings lane's rows and the lanes beside it. Each order
# is applied on a scratch index inside the tree's own .git, so no working tree is touched.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/t"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
export GIT_INDEX_FILE="$T/.git/ck-index"
ROW="$L/cure.patch"; RI="$D/rings-1121/cure.patch"; SCI="$D/sci70-1121/cure.patch"; T17="$D/t17-1130/cure.patch"
RROWS=("$D"/rings-1121/rows/*.patch)
try() { # name, patches...
    local n=$1; shift; git -C "$T" read-tree base; local r=applies
    for p in "$@"; do git -C "$T" apply --cached "$p" 2>/dev/null || { r="fails at ${p#$D/}"; break; }; done
    echo "$n: $r"
}
date "+%F %T"
git -C "$T" log -1 --format='base: %h %s' base
echo "release/11.2.1 head: $(git -C /Users/mkbabb/Programming/.glass-release-1121 rev-parse --short release/11.2.1)"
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
# The release head as it stands now, if it has moved past the base: its delta outside docs/ (read
# with git diff from the release worktree), then the rings cure, then the row.
REL=/Users/mkbabb/Programming/.glass-release-1121
HEAD_NOW=$(git -C "$REL" rev-parse --short release/11.2.1)
if [ "$HEAD_NOW" != "fb4c2e290" ]; then
    git -C "$REL" diff --binary fb4c2e290 "$HEAD_NOW" -- . ':!docs' > "$T/.git/head-delta.patch"
    try "the head now ($HEAD_NOW), the rings cure, then the row" "$T/.git/head-delta.patch" "$RI" "$ROW"
    try "the head now ($HEAD_NOW), then the row alone" "$T/.git/head-delta.patch" "$ROW"
    rm -f "$T/.git/head-delta.patch"
fi
rm -f "$T/.git/ck-index"
