#!/usr/bin/env bash
# setup-pr.sh: trees/pr, the phone-register lane's base (rc.3, d515ec44b) with its round 3
# cure.patch committed on it, for round 4's cure of the round 3 critic's S1 and S2.
source "/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/sheet-rows/tools/lib.sh"
P="$TREES/pr"
mktree pr d515ec44b
PRL="$BL/design/phone-register"
t "$P" apply --check "$PRL/cure-round3.patch"
t "$P" apply "$PRL/cure-round3.patch"
t "$P" add -A
t "$P" commit -q -m "phone-register round 3 cure.patch"
t "$P" log --oneline
