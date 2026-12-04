#!/usr/bin/env bash
# c9b-apply.sh: the stacking checks, each in a scratch index over a tree's commit (apply --cached),
# so no working file moves. Prints each check's result and the tree object it gives.
set -euo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T="$I/trees/c9b-base"
[ -d "$T/.git" ]
SCR=/private/tmp/claude-504/s/988127592248/scratchpad/c9b-idx
mkdir -p "$SCR"
MB08="$BL/design/sheet-rows/cure.patch"
GM12="$BL/design/dock-rail/rows/GM-12.patch"
M26="$BL/design/capsule-slot/rows/M-26.patch"
M11P="$BL/design/m1-ports/M-11-dialog.patch"
R64C="$BL/design/surfaces-1112/r64c.patch"
M5="$I/rows/4-M-5.patch"; M4="$I/rows/5-M-4.patch"; M11="$I/rows/7-M-11-dialog.patch"
HEADC=$(git -C "$T" rev-parse HEAD~1)   # the base, b172fbfed's archive
MBC=$(git -C "$T" rev-parse HEAD)       # the base with MB-08
n=0
check() { # check <label> <commit> <patch>...
    local label=$1 c=$2; shift 2
    n=$((n+1)); local idx="$SCR/i$n"
    GIT_INDEX_FILE="$idx" git -C "$T" read-tree "$c"
    local p
    for p in "$@"; do
        if ! GIT_INDEX_FILE="$idx" git -C "$T" apply --cached "$p" 2>"$SCR/e$n"; then
            echo "$label: FAILS at $(basename "$(dirname "$p")")/$(basename "$p"): $(head -2 "$SCR/e$n" | tr '\n' ' ')"
            rm -f "$idx"; return 0
        fi
    done
    echo "$label: applies, tree $(GIT_INDEX_FILE="$idx" git -C "$T" write-tree | cut -c1-8)"
    rm -f "$idx"
}
check "rows over MB-08" "$MBC" "$M5" "$M4" "$M11"
check "cure.patch over MB-08" "$MBC" "$I/cure.patch"
check "M-5, M-4, then m1-ports 310d8f8d over MB-08" "$MBC" "$M5" "$M4" "$M11P"
check "GM-12, rows over MB-08" "$MBC" "$GM12" "$M5" "$M4" "$M11"
check "rows, GM-12 over MB-08" "$MBC" "$M5" "$M4" "$M11" "$GM12"
check "M-26 on the head" "$HEADC" "$M26"
check "M-26 over MB-08, GM-12" "$MBC" "$GM12" "$M26"
check "M-26 over MB-08, GM-12, rows" "$MBC" "$GM12" "$M5" "$M4" "$M11" "$M26"
check "r64c on the head" "$HEADC" "$R64C"
check "r64c over MB-08" "$MBC" "$R64C"
check "r64c, rows over MB-08" "$MBC" "$R64C" "$M5" "$M4" "$M11"
check "rows, r64c over MB-08" "$MBC" "$M5" "$M4" "$M11" "$R64C"
check "GM-12, r64c, rows over MB-08" "$MBC" "$GM12" "$R64C" "$M5" "$M4" "$M11"
check "M-5 on the head (no MB-08)" "$HEADC" "$M5"
check "M-4 over MB-08 (no M-5)" "$MBC" "$M4"
check "M-11-dialog over MB-08, M-5 (no M-4)" "$MBC" "$M5" "$M11"
check "M-4, M-5 order swapped" "$MBC" "$M4" "$M5"
