#!/bin/bash
# merge.sh: branch `try` = the tag, material-minor's and a11y-minor's latest patches, then this lane's cure.patch.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design; T=$D/defaults-minor/trees/w; test -d "$T/.git"
stat -f '%Sm %z %N' "$D"/{material,a11y}-minor/cure.patch
git -C "$T" reset -q --hard && git -C "$T" checkout -q -B try base
for l in material a11y; do git -C "$T" apply --3way "$D/$l-minor/cure.patch" 2>&1 | grep -v "cleanly\|Falling back" || true; done
git -C "$T" add -A src tests DESIGN.md; git -C "$T" -c core.hooksPath=/dev/null commit -qm "lanes ahead"
if git -C "$T" apply --check "$D/defaults-minor/cure.patch" 2>/dev/null; then echo "applies clean"; fi
git -C "$T" apply --3way "$D/defaults-minor/cure.patch" 2>&1 | grep -v "cleanly\|Falling back" || true
(cd "$T" && python3 "$D/defaults-minor/harness/union.py"); grep -rlE '^(<<<<<<<|>>>>>>>) ' "$T/src" "$T/tests" "$T/DESIGN.md" || echo "no marker left"
