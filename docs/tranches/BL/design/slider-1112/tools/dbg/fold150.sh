#!/usr/bin/env bash
# One-off: fold the velocity comment into row 150's commit in the 11.2.0 lane tree,
# then carry 219 and M-15 over it again.
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112
T=$D/trees/b20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
[ "$(git -C "$T" branch --show-current)" = cure ]
[ -z "$(git -C "$T" status --porcelain)" ]
c150=$(git -C "$T" log --format=%H --grep='^150:' -1)
c219=$(git -C "$T" log --format=%H --grep='^219:' -1)
cm15=$(git -C "$T" log --format=%H --grep='^M-15:' -1)
git -C "$T" reset -q --hard "$c150"
python3 "$D/tools/dbg/vel-comment.py" "$T/src/components/slider/Slider.vue"
git -C "$T" add src/components/slider/Slider.vue
git -C "$T" -c user.name=lane -c user.email=lane@local commit -q --amend --no-edit
git -C "$T" -c user.name=lane -c user.email=lane@local cherry-pick "$c219" "$cm15" > /dev/null
git -C "$T" log --oneline ports..cure
git -C "$T" status --short
