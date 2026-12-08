#!/usr/bin/env bash
# g.sh <git args>: git in the lane's tree (trees/r1), with the lane's author.
set -euo pipefail
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/t17-1130/trees/r1
[ -d "$T/.git" ] || { echo "no tree $T"; exit 1; }
exec git -C "$T" -c user.name=lane -c user.email=lane@local "$@"
