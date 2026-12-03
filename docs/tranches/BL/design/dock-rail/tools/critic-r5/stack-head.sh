#!/usr/bin/env bash
# stack.sh: the round-5 critic's stack checks over trees/cr5-base (rc.3, d515ec44b). Each check
# is git apply --cached into a scratch index, so no tree is written.
set -euo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
BL=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL
T=$LANE/trees/${TREE:-cr5-base}
test -d "$T/.git"
IDX=$(mktemp -d "$LANE/tools/critic-r5/.idx.XXXX")
trap 'rm -rf "$IDX"' EXIT
export GIT_INDEX_FILE="$IDX/index"
try() { # try <label> <patch...>: apply in turn into a fresh index from HEAD
    local label="$1"; shift
    git -C "$T" read-tree HEAD
    local p out
    for p in "$@"; do
        if ! out=$(git -C "$T" apply --cached "$p" 2>&1); then echo "$label: FAILS at $(basename "$(dirname "$p")")/$(basename "$p"): $(echo "$out" | head -2 | tr '\n' ' ')"; return 0; fi
    done
    echo "$label: applies"
}
LEAVE=$BL/design/repin-leave/landing.patch
LEAVEC=$BL/design/repin-leave/cure.patch
PREG=$BL/design/phone-register/cure.patch
PHONE=$BL/audit/phone-scroll/cure.patch
PHONEL=$BL/audit/phone-scroll/landing-1112.patch
IDLE=$BL/design/dock-hover/press-idle.patch
DF=$BL/design/dock-frames/cure-11.1.2.patch
for f in "$LEAVE" "$LEAVEC" "$PREG" "$PHONE" "$PHONEL" "$IDLE" "$DF" $LANE/cure.patch $LANE/rows/*.patch $LANE/o29/*.patch; do
    echo "$(shasum -a 256 "$f" | cut -c1-16) $(stat -f '%Sm' -t '%m-%d %H:%M' "$f") ${f#$BL/}"
done
git -C "$T" read-tree HEAD
echo "phone landing-1112 reverse: $(git -C "$T" apply --cached --check -R "$PHONEL" 2>&1 >/dev/null && echo in-rc3 || echo not-in-rc3)"
echo "dock-frames cure-11.1.2 forward: $(git -C "$T" apply --cached --check "$DF" 2>&1 >/dev/null && echo applies || echo no) reverse: $(git -C "$T" apply --cached --check -R "$DF" 2>&1 >/dev/null && echo in || echo no)"
for r in GM-5 GM-12 GM-4b GM-8 GM-8.over-leave; do
    P=$LANE/rows/$r.patch
    try "$r alone" "$P"
    try "$r over landing" "$LEAVE" "$P"
    try "landing over $r" "$P" "$LEAVE"
    try "$r over phone-register" "$PREG" "$P"
    try "phone-register over $r" "$P" "$PREG"
    try "$r over press-idle" "$IDLE" "$P"
    try "press-idle over $r" "$P" "$IDLE"
    try "$r over phone cure" "$PHONE" "$P"
    try "$r over repin cure" "$LEAVEC" "$P"
done
try "cure alone" $LANE/cure.patch
try "cure over landing" "$LEAVE" $LANE/cure.patch
try "rows in turn (5,12,4b,8)" $LANE/rows/GM-5.patch $LANE/rows/GM-12.patch $LANE/rows/GM-4b.patch $LANE/rows/GM-8.patch
git -C "$T" read-tree HEAD
for p in $LANE/rows/GM-5.patch $LANE/rows/GM-12.patch $LANE/rows/GM-4b.patch $LANE/rows/GM-8.patch; do git -C "$T" apply --cached "$p"; done
echo "rows-in-turn tree: $(git -C "$T" write-tree)"
git -C "$T" read-tree HEAD; git -C "$T" apply --cached $LANE/cure.patch
echo "cure.patch tree:   $(git -C "$T" write-tree)"
try "landing, press-idle, then 5,12,4b,8.over-leave" "$LEAVE" "$IDLE" $LANE/rows/GM-5.patch $LANE/rows/GM-12.patch $LANE/rows/GM-4b.patch $LANE/rows/GM-8.over-leave.patch
try "5,12,4b, landing, 8.over-leave, phone-register" $LANE/rows/GM-5.patch $LANE/rows/GM-12.patch $LANE/rows/GM-4b.patch "$LEAVE" $LANE/rows/GM-8.over-leave.patch "$PREG"
