#!/usr/bin/env bash
# g.sh: git in the lane's tree (trees/r1) as the lane's committer. Run as: bash tools/r3/g.sh <git args>
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
exec git -C "$T" -c user.name=lane -c user.email=lane@local "$@"
