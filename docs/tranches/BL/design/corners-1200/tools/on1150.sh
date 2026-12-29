#!/usr/bin/env bash
# on1150.sh: branch `r1150` of trees/t is v11.4.0 with release/11.5.0's diff on it (docs/ left out); this lane is then merged
# over it, and the conflicts are listed.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t; M=/Users/mkbabb/Programming/glass-ui
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
H=$(git -C "$M" rev-parse --short release/11.5.0); echo "release/11.5.0 $H"
gt checkout -q -B r1150 v1140
git -C "$M" diff --binary v11.4.0 "$H" -- . ':!docs' | gt apply --index
gt commit -qm "release/11.5.0 $H"
gt checkout -q -B "${1:-on1150}" r1150
gt merge --no-commit --no-ff master 2>&1 | grep -E CONFLICT || true
