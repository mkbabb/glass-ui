#!/usr/bin/env bash
# stack.sh <rev> <cure>: how the cure stacks, in a scratch tree trees/r4stk cut from <rev> of
# release/11.2.0 (docs/ left out, its own git root, node_modules a link). Each check starts
# from the commit it names with git -C <tree> reset --hard, only after the tree is checked to
# be its own root; every git call names its tree.
#  1. the cure on <rev>;
#  2. GM-12 and M-26 (landed: a763218bb, a3201a55f), read from the release checkout with git
#     show: each taken out under the cure (apply -R) and the cure on a tree without each;
#  3. the run-mark lane's two rows (the run mark, the caption): each before the cure and
#     after it, and the trees of both orders compared; then the full stack.
set -euo pipefail
REV="$1"; CURE="$2"
G=/Users/mkbabb/Programming/glass-ui
D=$G/docs/tranches/BL/design
L=$D/dock-linger
R=/Users/mkbabb/Programming/.glass-release-1120
T=$L/trees/r4stk
[ -e "$T" ] && { echo "exists: $T"; exit 1; }
mkdir -p "$T"
git -C "$R" archive "$REV" ':(exclude)docs' | tar -x -C "$T"
ln -s "$G/node_modules" "$T/node_modules"
git -C "$T" init -q
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || { echo "not its own root: $T"; exit 1; }
printf 'node_modules\n' > "$T/.git/info/exclude"
c() { git -C "$T" add -A && git -C "$T" -c user.name=stk -c user.email=stk@local commit -qm "$1"; }
c "release/11.2.0 $REV"; BASE=$(git -C "$T" rev-parse HEAD)
at() { [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && git -C "$T" reset -q --hard "$1"; }
X=$L/trees/.r4stk-landed; mkdir -p "$X"
ok() { if git -C "$T" apply $2 "$1" 2>"$X/err"; then echo "applies"; else echo "FAILS: $(head -2 "$X/err" | tr '\n' ' ')"; fi; }
git -C "$R" show a763218bb -- src tests > "$X/GM-12.landed.patch"
git -C "$R" show a3201a55f -- src tests > "$X/M-26.landed.patch"
P_RM=$D/run-mark-1205/rows/r68-1-1120.patch
P_GR=$D/run-mark-1205/rows/gr-1-1120.patch
echo "rev $REV; cure $(shasum -a 256 "$CURE" | cut -c1-16)"
for p in "$P_RM" "$P_GR"; do echo "  $(basename "$p") $(shasum -a 256 "$p" | cut -c1-16)"; done
echo "1. cure on $REV: $(ok "$CURE" --check)"
at "$BASE"; ok "$CURE" "" >/dev/null; c cure; CURED=$(git -C "$T" rev-parse HEAD)
echo "   tree $(git -C "$T" rev-parse HEAD^{tree})"
for n in GM-12 M-26; do
    at "$CURED"; echo "2. $n taken out under the cure: $(ok "$X/$n.landed.patch" "-R --check")"
    at "$BASE"; echo "   $n taken out on $REV: $(ok "$X/$n.landed.patch" "-R --check")"
    if git -C "$T" apply -R "$X/$n.landed.patch" 2>/dev/null; then c "-$n"; echo "   the cure on $REV without $n: $(ok "$CURE" --check)"; fi
done
for p in "$P_RM" "$P_GR"; do
    n=$(basename "$p" .patch)
    at "$BASE"; echo "3. $n on $REV: $(ok "$p" --check)"
    at "$BASE"; git -C "$T" apply "$p" && c "$n" && echo "   then the cure: $(ok "$CURE" "")" && c "+cure"; A=$(git -C "$T" rev-parse HEAD^{tree})
    at "$CURED"; echo "   after the cure: $(ok "$p" "")"; c "$n"; B=$(git -C "$T" rev-parse HEAD^{tree})
    [ "$A" = "$B" ] && echo "   both orders: same tree $A" || echo "   both orders DIFFER: $A $B"
done
at "$BASE"; ok "$P_RM" "" >/dev/null; c rm; ok "$P_GR" "" >/dev/null; c gr; ok "$CURE" "" >/dev/null; c cure
echo "rows first: $REV + run mark + caption + cure: tree $(git -C "$T" rev-parse HEAD^{tree})"
at "$CURED"; ok "$P_RM" "" >/dev/null; c rm; ok "$P_GR" "" >/dev/null; c gr
echo "cure first: $REV + cure + run mark + caption: tree $(git -C "$T" rev-parse HEAD^{tree})"
for p in "$P_GR" "$P_RM"; do echo "   reverse $(basename "$p" .patch) on it: $(ok "$p" "-R --check")"; done
echo "   reverse the cure on it: $(ok "$CURE" "-R --check")"
rm -f "$X/err"
echo "stack tree left at the full stack (cure first) for the units"
