#!/usr/bin/env bash
# slider-stack.sh: git apply --check of the slider lane's work patches over this
# critic's rc.3 chain (read only; nothing is committed).
source "$(dirname "$0")/lib.sh"
RC="$TREES/critic-r3-rc3"
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/record
t "$RC" checkout -q -f chain
for f in wip-150 wip-219-b20 wip-149t; do
    if t "$RC" apply --check "$S/$f.patch" 2>"$CR/.apply.err"; then echo "ok   $f over rc3 chain"; else echo "FAIL $f over rc3 chain"; sed 's/^/     /' "$CR/.apply.err" | head -6; fi
done
t "$RC" checkout -q -f base
