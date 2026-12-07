#!/usr/bin/env bash
# applycheck.sh: the row, the re-cut and the lanes beside them over the base (trees/c1 branch base),
# each order on a scratch index inside the tree's own .git, so no working tree is touched.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/c1"
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design
[ -d "$T/.git" ] || { echo "no tree"; exit 1; }
export GIT_INDEX_FILE="$T/.git/ck-index"
ROW="$L/cure.patch"; RE=$(ls "$L"/rows-over-rings/*.patch); RI="$D/rings-1121/cure.patch"; SCI="$D/sci70-1121/cure.patch"; T17="$D/t17-1130/cure.patch"
try() {
    local n=$1; shift; git -C "$T" read-tree base; local r=applies
    for p in "$@"; do git -C "$T" apply --cached "$p" 2>/dev/null || { r="fails at ${p#$D/}"; break; }; done
    echo "$n: $r"
}
date "+%F %T"
for f in "$ROW" "$RE" "$RI" "$SCI" "$T17"; do echo "sha256 $(shasum -a 256 "$f" | cut -c1-16)  ${f#$D/}"; done
try "row" "$ROW"
try "rings, re-cut" "$RI" "$RE"
try "row, rings" "$ROW" "$RI"
try "rings, row" "$RI" "$ROW"
try "sci70, row" "$SCI" "$ROW"
try "row, sci70" "$ROW" "$SCI"
try "rings, re-cut, sci70" "$RI" "$RE" "$SCI"
try "sci70, rings, re-cut" "$SCI" "$RI" "$RE"
try "t17" "$T17"
