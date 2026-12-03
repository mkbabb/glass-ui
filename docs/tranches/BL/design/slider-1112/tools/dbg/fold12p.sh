#!/usr/bin/env bash
# One-off: the 11.1.2 cuts over ports' 11.1.x order carry 52a's test count, as the
# 11.2.0 cuts do: fold 152's and 150's hunks of it into those commits.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees/b12 T20=$D/trees/b20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ "$(git -C "$T" branch --show-current)" = cure12p ]
[ -z "$(git -C "$T" status --porcelain)" ]
S=/private/tmp/claude-504/-Users-mkbabb-Programming-glass-ui/f7246310-06bc-4dbe-ba5d-5b9bbe793e21/scratchpad
git -C "$T20" diff e45e6e6~1 e45e6e6 -- tests/styles/no-overshoot-past-panel.test.ts > "$S/t152.patch"
git -C "$T20" diff 88b5f3a~1 88b5f3a -- tests/styles/no-overshoot-past-panel.test.ts > "$S/t150.patch"
c152=$(git -C "$T" log --format=%H --grep='^152:' -1)
c148=$(git -C "$T" log --format=%H --grep='^148:' -1)
c150=$(git -C "$T" log --format=%H --grep='^150:' -1)
c219=$(git -C "$T" log --format=%H --grep='^219:' -1)
g() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
g reset -q --hard "$c152"
g apply --index "$S/t152.patch"
g commit -q --amend --no-edit
g cherry-pick "$c148" "$c150" > /dev/null
g apply --index "$S/t150.patch"
g commit -q --amend --no-edit
g cherry-pick "$c219" > /dev/null
git -C "$T" log --oneline ports..cure12p
git -C "$T" status --short
