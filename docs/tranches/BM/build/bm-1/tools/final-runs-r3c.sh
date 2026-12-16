#!/usr/bin/env bash
# Round 3's last runs, after the press with no click learned to find a point where the page's
# own hit test answers <html> (in WebKit the later press sent <html> no click at the fixed
# point, on the base as on the cure): that cell on both sides in Chromium and on the base in
# WebKit, then the witness with dock-host
# and sheet-flip on the cure in WebKit, then the stack on the dock redesign in WebKit. One heavy
# run at a time, each through the guard; WebKit under its lock. A refusal stops the chain.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BM/build/bm-1
T=$L/trees/t
[ -d "$T/.git" ] || { echo "no tree at $T"; exit 2; }
W=tests/components/dark-mode-toggle/theme-turn.browser.test.ts
stop() { if grep -q '\[guarded\] REFUSED:' <<<"$1"; then echo "refused: the chain stops here"; exit 3; fi; }
same() { git -C "$T" diff base | cmp -s - "$L/cure.patch" || { echo "the tree is not the cure"; exit 2; }; }
same
for side in cure base; do
    echo "== the press with no click, $side chromium"
    r=$("$L/tools/witness.sh" "$side" chromium r3-ground "$W" -t "a press with no click"); echo "$r"; stop "$r"
done
same
echo "== the press with no click, base webkit"
r=$("$L/tools/witness.sh" base webkit r3-ground "$W" -t "a press with no click"); echo "$r"; stop "$r"
same
echo "== witness, dock-host and sheet-flip, cure webkit"
r=$("$L/tools/witness.sh" cure webkit r3 "$W" tests/components/custom/dock/dock-host.browser.test.ts tests/components/sheet/sheet-flip.browser.test.ts); echo "$r"; stop "$r"
same
echo "== stack on the dock redesign, webkit"; r=$("$L/tools/stack-r3.sh" wi8 webkit 2>&1); echo "$r"; stop "$r"
same
echo "== round 3's last runs done"
