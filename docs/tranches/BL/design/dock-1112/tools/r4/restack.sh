#!/usr/bin/env bash
# restack.sh: in trees/d1, branch r4 from h1121 (release/11.2.1's head 6eff5bca9 without
# docs/: v11.2.0 with the dwell fold, reduced-1121's rows 01-06 and 08-13, controls-1121
# and the other 11.2.1 lanes as landed), then round 3's twelve row commits (stack3..r3)
# cherry-picked in order. Round 4's fixes are folded in after, by their own scripts.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-1112/trees/d1
[ -d "$T" ] && [ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]
gt() { git -C "$T" -c user.name=lane -c user.email=lane@local "$@"; }
[ -z "$(gt status --porcelain --untracked-files=no)" ] || { echo "tree not clean"; exit 1; }
gt checkout -q -B r4 h1121
for c in $(gt rev-list --reverse stack3..r3); do
  gt cherry-pick "$c" >/dev/null 2>&1 || { echo "conflict at $c"; gt status --short | head; exit 1; }
done
gt tag -f r4-replay >/dev/null
gt log --oneline -13
