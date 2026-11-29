#!/usr/bin/env bash
# apply-check.sh <clean-v11.1.1-git-tree> <cure.patch>: the patch alone, and beside each
# sibling 11.1.2 patch in both orders, on a clean tree each time. Prints one line a case:
# ok, or the files git refused; a refused second patch is retried with `git apply -3`
# and the files left with conflict markers are named. Then the stacks named at the end.
set -uo pipefail
T="$(cd "$1"; pwd)"; MINE="$(cd "$(dirname "$2")"; pwd)/$(basename "$2")"
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
declare -a NAMES=(colormix phone-scroll-cure phone-scroll-scrim overflow-v12 dock-frames carousel atlas-rows repin-leave specular)
declare -a PATCHES=("$BL/design/colormix-crash/cure.patch" "$BL/audit/phone-scroll/cure.patch" "$BL/audit/phone-scroll/scrim.patch" "$BL/design/overflow/cure.patch" "$BL/design/dock-frames/cure-11.1.2.patch" "$BL/design/carousel/cure.patch" "$BL/design/atlas-rows-1112/cure.patch" "$BL/design/repin-leave/cure.patch" "$BL/design/specular/cure.patch")
reset() { git -C "$T" reset -q --hard && git -C "$T" clean -fdq; }
name() { local p="$1"; [ "$p" = "$MINE" ] && echo "repin-ink" || echo "$(basename "$(dirname "$p")")/$(basename "$p")"; }
try() { # try <label> <patch>...: applies in order; a refusal is retried three-way
    local label="$1"; shift; reset
    local p out note=""
    for p in "$@"; do
        [ -f "$p" ] || { echo "$label: absent $(name "$p")"; return; }
        if ! out=$(git -C "$T" apply --whitespace=nowarn "$p" 2>&1); then
            local refused; refused=$(echo "$out" | grep -oE 'patch failed: [^:]+' | sed 's/patch failed: //' | sort -u | tr '\n' ' ')
            git -C "$T" add -A >/dev/null 2>&1
            if out=$(git -C "$T" apply -3 --whitespace=nowarn "$p" 2>&1); then
                note+=" [$(name "$p") refused at ${refused}; -3 merged clean]"
            else
                local conflicted; conflicted=$(git -C "$T" diff --name-only --diff-filter=U | tr '\n' ' ')
                echo "$label: SHARED HUNK at $(name "$p"): refused ${refused}; -3 leaves conflicts in ${conflicted:-(none named)} $(echo "$out" | grep -E '^error' | head -2 | tr '\n' ' ')"
                return
            fi
        fi
    done
    echo "$label: ok$note"
}
try "alone" "$MINE"
for i in "${!NAMES[@]}"; do
    try "${NAMES[$i]} then mine" "${PATCHES[$i]}" "$MINE"
    try "mine then ${NAMES[$i]}" "$MINE" "${PATCHES[$i]}"
done
P() { for n in "$@"; do for i in "${!NAMES[@]}"; do [ "${NAMES[$i]}" = "$n" ] && echo "${PATCHES[$i]}"; done; done; }
# The stacks: every sibling that stacks without a sibling-to-sibling refusal, then mine.
S1=($(P phone-scroll-cure colormix dock-frames carousel atlas-rows))
try "stack: phone-scroll-cure, colormix, dock-frames, carousel, atlas-rows, then mine" "${S1[@]}" "$MINE"
S2=($(P phone-scroll-cure colormix overflow-v12 dock-frames carousel atlas-rows))
try "stack: phone-scroll-cure, colormix, overflow-v12, dock-frames, carousel, atlas-rows, then mine" "${S2[@]}" "$MINE"
S3=($(P colormix specular carousel atlas-rows))
try "stack: colormix, specular, carousel, atlas-rows, then mine" "${S3[@]}" "$MINE"
S4=($(P colormix repin-leave))
try "stack: colormix, repin-leave, then mine" "${S4[@]}" "$MINE"
S5=($(P phone-scroll-cure colormix dock-frames carousel atlas-rows specular))
try "stack: phone-scroll-cure, colormix, dock-frames, carousel, atlas-rows, specular, then mine" "${S5[@]}" "$MINE"
reset
