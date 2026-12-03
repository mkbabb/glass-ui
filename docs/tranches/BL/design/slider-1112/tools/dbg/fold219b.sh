#!/usr/bin/env bash
# One-off: fold the loupe note into row 219's commit in the 11.2.0 lane tree, then
# carry M-15 over it again.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees/b20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ "$(git -C "$T" branch --show-current)" = cure ]
[ -z "$(git -C "$T" status --porcelain)" ]
c219=$(git -C "$T" log --format=%H --grep='^219:' -1)
cm15=$(git -C "$T" log --format=%H --grep='^M-15:' -1)
git -C "$T" reset -q --hard "$c219"
python3 "$D/tools/dbg/loupe-comment.py" "$T/src/components/slider/styles.css"
git -C "$T" add src/components/slider/styles.css
git -C "$T" -c user.name=lane -c user.email=lane@local commit -q --amend --no-edit
git -C "$T" -c user.name=lane -c user.email=lane@local cherry-pick "$cm15" > /dev/null
git -C "$T" log --oneline ports..cure
git -C "$T" status --short
