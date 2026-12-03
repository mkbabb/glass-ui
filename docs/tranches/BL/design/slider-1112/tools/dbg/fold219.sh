#!/usr/bin/env bash
# One-off: fold the carriers' removal into row 219's commit, under M-15, in the lane tree.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/trees/b20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/record/wip-219.patch
git -C "$T" diff > "$P"
c219=$(git -C "$T" rev-parse HEAD~1) cm15=$(git -C "$T" rev-parse HEAD)
git -C "$T" reset -q --hard "$c219"
git -C "$T" apply "$P"
git -C "$T" add -A src tests
git -C "$T" -c user.name=lane -c user.email=lane@local commit -q --amend -m "219: no grasp carriers on the fill; a press on a disabled slider takes no hold"
git -C "$T" cherry-pick "$cm15" > /dev/null
git -C "$T" log --oneline ports..cure
git -C "$T" status --short
