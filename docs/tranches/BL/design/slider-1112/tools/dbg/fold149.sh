#!/usr/bin/env bash
# One-off: fold the touch test's typed handler into row 149's commit in the lane tree.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/trees/b20
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
P=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/slider-1112/record/wip-149t.patch
git -C "$T" diff > "$P"
rest=$(git -C "$T" rev-list --reverse 93b9023..HEAD)
git -C "$T" reset -q --hard 93b9023
git -C "$T" apply "$P"
git -C "$T" add -A tests
git -C "$T" -c user.name=lane -c user.email=lane@local commit -q --amend --no-edit
for c in $rest; do git -C "$T" cherry-pick "$c" > /dev/null; done
git -C "$T" log --oneline ports..cure
