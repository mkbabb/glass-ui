#!/usr/bin/env bash
# stack4.sh <rev> <cure>: step 4 of stack.sh alone, on the trees/r6stk that stack.sh left.
set -euo pipefail
REV="$1"; CURE="$2"
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
T=$L/trees/r6stk; X=$L/trees/.r6stk-landed
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
c() { git -C "$T" add -A && git -C "$T" -c user.name=r6stk -c user.email=r6stk@local commit -qm "$1"; }
at() { [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] && git -C "$T" reset -q --hard "$1"; }
ok() { if git -C "$T" apply $2 "$1" 2>"$X/err"; then echo "applies"; else echo "FAILS: $(head -2 "$X/err" | tr '\n' ' ')"; fi; }
BASE=$(git -C "$T" log --format=%H --grep="^release/11.2.0 $REV" -1)
# 4. GM-12's README hunks taken out of <rev>, then the cure, then those hunks back on top.
at "$BASE"
git -C "$T" apply -R "$X/GM-12.README.md.patch" && c "-GM-12 README"
echo "4. the cure without GM-12's README hunks: $(ok "$CURE" --check)"
git -C "$T" apply "$CURE" && c "+cure"
echo "   then GM-12's README hunks on top: $(ok "$X/GM-12.README.md.patch" "")"; c "+GM-12 README"
echo "   tree $(git -C "$T" rev-parse HEAD^{tree})"
rm -f "$X/err"
