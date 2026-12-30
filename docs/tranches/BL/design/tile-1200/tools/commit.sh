#!/bin/bash
# commit.sh <message>: commits the lane tree's own work in its own root
T=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ] || exit 2
git -C "$T" add -A && git -C "$T" -c user.name=seat -c user.email=seat@local commit -qm "$1"; git -C "$T" log -1 --oneline
