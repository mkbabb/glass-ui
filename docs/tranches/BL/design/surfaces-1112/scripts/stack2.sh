#!/bin/bash
# stack2.sh <tree name> <row>...: a fresh archive of release/11.2.0's head with the rows applied
# in order; each row is first checked alone on a clean copy of the base.
set -euo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/surfaces-1112
NAME=$1; shift
REF=$(git -C /Users/mkbabb/Programming/.glass-release-1120 rev-parse --short release/11.2.0)
bash "$L/mktree.sh" "$REF" "$NAME" > /dev/null
T=$L/trees/$NAME
test "$(git -C "$T" rev-parse --show-toplevel)" = "$T"
for row in "$@"; do
    if git -C "$T" apply --check "$L/$row.patch" 2>/dev/null; then alone=yes; else alone=no; fi
    echo "$row alone-on-$(git -C "$T" log --format=%s -1 | cut -c1-30): $alone"
done
git -C "$T" reset -q --hard
for row in "$@"; do
    git -C "$T" apply "$L/$row.patch"
    echo "stacked $row"
done
git -C "$T" add -A && git -C "$T" -c user.email=seat@local -c user.name=seat commit -qm "stack $*"
echo "stack $NAME at $REF: $*"
