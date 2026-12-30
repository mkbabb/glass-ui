#!/bin/bash
# onto.sh: lays the lanes ahead (ahead.sh), then this lane's cure on them on branch `work`, its five conflicts settled by resolve.py
set -euo pipefail
D=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/tile-1200; T=$D/trees/t; A=$D/trees/a
g() { git -C "$A" -c user.name=seat -c user.email=seat@local -c core.editor=true "$@"; }
[ -z "$(git -C "$T" status --porcelain)" ]; [ -z "$(g status --porcelain)" ]
g checkout -q --detach; "$D/tools/ahead.sh"
C=$(git -C "$T" -c user.name=seat -c user.email=seat@local commit-tree "HEAD^{tree}" -p "$(g rev-list --max-parents=0 HEAD)" -m tile-1200)
g checkout -q -B work; g cherry-pick "$C" 2>&1 | grep CONFLICT || true
python3 "$D/tools/resolve.py" "$A"; g add -A; g cherry-pick --continue > /dev/null; g log --oneline -5
