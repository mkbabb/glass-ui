#!/usr/bin/env bash
# setup2.sh: setup.sh's tail, run after its branch named "head" met HEAD on this case-blind
# disk: the branch is renamed rel, and round 2's mb-08.patch goes on it (branch r2mb).
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/r3/lib.sh"
t "$T" branch -m head rel 2>/dev/null || true
t "$T" branch --list | cat
P="$SR/r2/readings/r2-mb-08.f7703dd1.patch"
t "$T" checkout -q -b r2mb rel
if t "$T" apply --check "$P"; then t "$T" apply "$P"; echo "r2 mb-08 applies plain on rel";
else t "$T" apply -3 "$P" || true; echo "r2 mb-08 with -3 on rel"; t "$T" ls-files -u | head; fi
t "$T" add -A; t "$T" commit -q -m "round 2 mb-08.patch"
echo "r2mb tree $(t "$T" rev-parse 'r2mb^{tree}')"
t "$T" checkout -q rel
t "$T" log --oneline --all | cat
t "$T" status --short | head
