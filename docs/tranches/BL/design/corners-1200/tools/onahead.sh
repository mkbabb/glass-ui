#!/usr/bin/env bash
# onahead.sh <n>: branch ahead<n> of trees/t is the lanes ahead at their newest cuts (ahead.sh), and onahead<n> this lane merged over it.
set -euo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200; T=$S/trees/t
[ "$(git -C "$T" rev-parse --show-toplevel)" = "$T" ]; [ -z "$(git -C "$T" status --porcelain)" ]
gt() { git -C "$T" -c user.name=seat -c user.email=seat@local "$@"; }
bash "$S/tools/ahead.sh" "ahead$1"
gt checkout -q -B "onahead$1" "ahead$1"; gt merge --no-commit --no-ff master 2>&1 | grep CONFLICT || true
python3 "$S/tools/resolve.py" "$T"
if grep -rlE '^<<<<<<<' "$T"/src "$T"/tests "$T"/scripts "$T"/*.ts; then echo "markers left in the files above"; exit 1; fi
gt add -A; gt commit -qm "corners-1200 on the lanes ahead"; gt log --format='%h %s' -1
