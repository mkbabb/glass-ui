#!/usr/bin/env bash
# stack.sh <rev>: how cure.patch stacks, in a scratch tree trees/r3stk cut from <rev> of
# release/11.2.0 (docs/ left out, its own git root, node_modules a link). Each check starts
# from the commit it names with git -C <tree> reset --hard; every git call names the tree.
#  1. the cure on <rev>;
#  2. GM-12 and M-26 (landed: a763218bb, a3201a55f), read from the release checkout with git
#     show: each taken out under the cure (apply -R) and the cure on a tree without each;
#  3. the rows in review (the shadow-root menu, the run mark, the caption): each before the
#     cure and after it, and the trees of both orders compared.
set -uo pipefail
REV="$1"
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design
L=$D/dock-linger
R=/Users/mkbabb/Programming/.glass-release-1120
T=$L/trees/r3stk
CURE=$L/cure.patch
c() { git -C "$T" add -A && git -C "$T" -c user.name=stk -c user.email=stk@local commit -qm "$1"; }
if [ -e "$T" ]; then
    # Reuse a tree this script made from the same rev: back to its first commit.
    [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
    BASE=$(git -C "$T" rev-list --max-parents=0 HEAD)
    [ "$(git -C "$T" log -1 --format=%s "$BASE")" = "release/11.2.0 $REV" ] || { echo "other rev: $T"; exit 1; }
    git -C "$T" reset -q --hard "$BASE"; git -C "$T" clean -fdq
else
    mkdir -p "$T"
    git -C "$R" archive "$REV" ':(exclude)docs' | tar -x -C "$T"
    ln -s "$G/node_modules" "$T/node_modules"
    git -C "$T" init -q
    [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
    printf 'node_modules\n' > "$T/.git/info/exclude"
    c "release/11.2.0 $REV"; BASE=$(git -C "$T" rev-parse HEAD)
fi
at() { git -C "$T" reset -q --hard "$1"; }
ok() { if git -C "$T" apply $2 "$1" 2>"$GM12/err"; then echo "applies"; else echo "FAILS: $(head -2 "$GM12/err" | tr '\n' ' ')"; fi; }
GM12=$L/trees/.r3stk-landed; mkdir -p "$GM12"
git -C "$R" show a763218bb -- src tests > "$GM12/GM-12.landed.patch"
git -C "$R" show a3201a55f -- src tests > "$GM12/M-26.landed.patch"
P_MS=$D/menu-shadow-1204/rows/menu-shadow-1120.patch
P_RM=$D/run-mark-1205/rows/r68-1-1120.patch
P_GR=$D/run-mark-1205/rows/gr-1-1120.patch
echo "rev $REV; cure $(shasum -a 256 "$CURE" | cut -c1-16)"
for p in "$P_MS" "$P_RM" "$P_GR"; do echo "  $(basename "$p") $(shasum -a 256 "$p" | cut -c1-16)"; done
echo "1. cure on $REV: $(ok "$CURE" --check)"
at "$BASE"; ok "$CURE" "" >/dev/null; c cure; CURED=$(git -C "$T" rev-parse HEAD)
echo "   tree $(git -C "$T" rev-parse HEAD^{tree})"
for n in GM-12 M-26; do
    at "$CURED"; echo "2. $n taken out under the cure: $(ok "$GM12/$n.landed.patch" "-R --check")"
    at "$BASE"; git -C "$T" apply -R "$GM12/$n.landed.patch" && c "-$n"
    echo "   the cure on $REV without $n: $(ok "$CURE" --check)"
done
for p in "$P_MS" "$P_RM" "$P_GR"; do
    n=$(basename "$p" .patch)
    at "$BASE"; echo "3. $n on $REV: $(ok "$p" --check)"
    at "$BASE"; git -C "$T" apply "$p" && c "$n" && echo "   then the cure: $(ok "$CURE" "")" && c "+cure"; A=$(git -C "$T" rev-parse HEAD^{tree})
    at "$CURED"; echo "   after the cure: $(ok "$p" "")"; c "$n"; B=$(git -C "$T" rev-parse HEAD^{tree})
    [ "$A" = "$B" ] && echo "   both orders: same tree $A" || echo "   both orders DIFFER: $A $B"
done
at "$CURED"
for p in "$P_MS" "$P_RM" "$P_GR"; do ok "$p" "" >/dev/null; c "$(basename "$p" .patch)"; done
echo "full: $REV + cure + menu-shadow + run mark + caption: tree $(git -C "$T" rev-parse HEAD^{tree})"
for p in "$P_GR" "$P_RM" "$P_MS"; do echo "   reverse $(basename "$p" .patch) on full: $(ok "$p" "-R --check")"; done
echo "   reverse the cure on full: $(ok "$CURE" "-R --check")"
rm -f "$GM12/err"
git -C "$T" log --oneline | head -6
echo "stack tree left at full for the units; patches of GM-12 and M-26 as landed in $GM12"
