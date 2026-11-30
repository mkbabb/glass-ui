#!/usr/bin/env bash
# c8-apply.sh (round 8 critic): git apply --check of every stack, each in a scratch index over trees/c8-base
# (980ecba68, no docs/), with --cached so no file in any tree is written. Prints one line per step.
set -uo pipefail
I=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/atlas-minor
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T="$I/trees/c8-base"; R="$I/rows"
S=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad/c8-apply
[ -d "$T/.git" ] || { echo "no base tree" >&2; exit 2; }
mkdir -p "$S"
PH="$BL/audit/phone-scroll/cure.patch"; SL="$BL/audit/phone-scroll/slide.patch"
DF="$BL/design/dock-frames/cure-11.1.2.patch"; RL="$BL/design/repin-leave/cure-release-11.1.2.patch"
SP="$BL/design/specular/cure-release-11.1.2.patch"
for f in "$PH" "$SL" "$DF" "$RL" "$SP"; do echo "$(shasum -a 256 "$f" | cut -c1-8) $f"; done

stack() { # stack <name> <patch>...: each patch in turn, --cached, in a fresh index; stops at the first failure
    local name="$1"; shift
    local idx="$S/$name.idx"
    cp "$T/.git/index" "$idx"
    local p ok=1 out
    for p in "$@"; do
        local args=(--cached)
        case "$p" in
        df:*) p="${p#df:}"; args+=(--include='src/*' --include='tests/*') ;;
        3way:*) p="${p#3way:}"; args=(--3way --cached) ;;
        esac
        if out=$(GIT_INDEX_FILE="$idx" git -C "$T" apply "${args[@]}" "$p" 2>&1); then
            printf '  ok   %s\n' "$(basename "$(dirname "$p")")/$(basename "$p")"
        else
            printf '  FAIL %s: %s\n' "$(basename "$(dirname "$p")")/$(basename "$p")" "$(echo "$out" | grep -E 'error|conflict' | head -6 | tr '\n' ';')"
            ok=0; break
        fi
    done
    echo "$name: $([ $ok = 1 ] && echo applies || echo stops)"
    rm -f "$idx"
}
ROWS=("$R/1-M-6.patch" "$R/2-M-3.patch" "$R/3-M-1.patch")
stack head-rows "$R/0-stand-in.patch" "${ROWS[@]}" "$R/4-M-5.patch" "$R/5-M-4.patch" "$R/6-M-2.patch"
stack table-chain "$R/0-stand-in.patch" "${ROWS[@]}" "$R/6-M-2.patch"
stack m6-m3-m1-alone "${ROWS[@]}"
stack m2-without-frameStep "${ROWS[@]}" "$R/6-M-2.patch"
stack phone-df-rows "$PH" "df:$DF" "${ROWS[@]}" "$R/4-M-5.patch" "$R/5-M-4.over-phone.patch" "$R/6-M-2.patch"
stack phone-df-slide-rows "$PH" "df:$DF" "$SL" "${ROWS[@]}" "$R/4-M-5.over-slide.patch" "$R/5-M-4.over-phone.patch" "$R/6-M-2.patch"
stack phone-then-repin "$PH" "$RL"
stack repin-then-phone "$RL" "$PH"
stack repin-rows "$RL" "$R/0-stand-in.patch" "${ROWS[@]}" "$R/4-M-5.over-repin.patch" "$R/5-M-4.patch" "$R/6-M-2.patch"
stack repin-df-rows "$RL" "df:$DF" "${ROWS[@]}" "$R/4-M-5.over-repin.patch" "$R/5-M-4.patch" "$R/6-M-2.patch"
stack df-repin "df:$DF" "$RL"
stack phone-df-repin "$PH" "df:$DF" "$RL"
stack specular-rows "$SP" "$R/0-stand-in.patch" "${ROWS[@]}" "$R/4-M-5.patch" "$R/5-M-4.patch" "$R/6-M-2.patch"
stack specular-df "$SP" "df:$DF"
stack df-specular "df:$DF" "$SP"
stack phone-df-rows-specular "$PH" "df:$DF" "${ROWS[@]}" "$R/4-M-5.patch" "$R/5-M-4.over-phone.patch" "$R/6-M-2.patch" "$SP"
stack cure-patch "$I/cure.patch"

# The head after specular landed (697e7b750, 20:59:42, after this round began): its diff from
# 980ecba68 without docs/, then each stack over it.
if [ "${NEWHEAD:-0}" = 1 ]; then
    SPL="$S/spec-landed.diff"
    git -C /Users/mkbabb/Programming/.glass-release-1112 diff --binary 980ecba68 697e7b750 -- . ':(exclude)docs' > "$SPL"
    stack new-rows "$SPL" "$R/0-stand-in.patch" "${ROWS[@]}" "$R/4-M-5.patch" "$R/5-M-4.patch" "$R/6-M-2.patch"
    stack new-cure "$SPL" "$I/cure.patch"
    stack new-df "$SPL" "df:$DF"
    stack new-phone "$SPL" "$PH"
    stack new-repin "$SPL" "$RL"
    stack new-phone-rows "$SPL" "$PH" "$R/0-stand-in.patch" "${ROWS[@]}" "$R/4-M-5.patch" "$R/5-M-4.over-phone.patch" "$R/6-M-2.patch"
    stack new-repin-rows "$SPL" "$RL" "$R/0-stand-in.patch" "${ROWS[@]}" "$R/4-M-5.over-repin.patch" "$R/5-M-4.patch" "$R/6-M-2.patch"
fi
