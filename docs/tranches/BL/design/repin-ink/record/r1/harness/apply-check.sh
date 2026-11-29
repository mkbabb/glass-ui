#!/usr/bin/env bash
# apply-check.sh <clean-v11.1.1-git-tree> <cure.patch>: the patch alone, and beside each
# sibling 11.1.2 patch in both orders, and with all of them, on a clean tree each time.
# Prints one line a case: ok, or the hunks git refused.
set -uo pipefail
T="$(cd "$1"; pwd)"; MINE="$(cd "$(dirname "$2")"; pwd)/$(basename "$2")"
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
declare -a NAMES=(colormix phone-scroll-cure phone-scroll-scrim overflow-v12 dock-frames carousel atlas-rows repin-leave)
declare -a PATCHES=("$BL/design/colormix-crash/cure.patch" "$BL/audit/phone-scroll/cure.patch" "$BL/audit/phone-scroll/scrim.patch" "$BL/design/overflow/cure.patch" "$BL/design/dock-frames/cure-11.1.2.patch" "$BL/design/carousel/cure.patch" "$BL/design/atlas-rows-1112/cure.patch" "$BL/design/repin-leave/cure.patch")
reset() { git -C "$T" checkout -q -- . && git -C "$T" clean -fdq; }
try() { # try <label> <patch>...
    local label="$1"; shift; reset
    local p out
    for p in "$@"; do
        [ -f "$p" ] || { echo "$label: absent $(basename "$(dirname "$p")")/$(basename "$p")"; return; }
        out=$(git -C "$T" apply --whitespace=nowarn "$p" 2>&1) || { echo "$label: FAILS at $(basename "$(dirname "$p")")/$(basename "$p"): $(echo "$out" | grep -E 'error' | head -3 | tr '\n' ' ')"; return; }
    done
    echo "$label: ok"
}
try "alone" "$MINE"
for i in "${!NAMES[@]}"; do
    try "${NAMES[$i]} then mine" "${PATCHES[$i]}" "$MINE"
    try "mine then ${NAMES[$i]}" "$MINE" "${PATCHES[$i]}"
done
ALL=()
for i in "${!NAMES[@]}"; do [ -f "${PATCHES[$i]}" ] && ALL+=("${PATCHES[$i]}"); done
try "all siblings present, then mine" "${ALL[@]}" "$MINE"
reset
