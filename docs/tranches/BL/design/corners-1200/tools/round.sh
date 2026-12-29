#!/usr/bin/env bash
# round.sh: the parts cells in Chromium over four builds: base, this lane, this lane on the lanes ahead, this lane on 11.5.0.
set -uo pipefail
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/corners-1200 || exit 1
while read -r dist label api; do
    echo "== $label"
    ~/.claude/guard/guarded --timeout 14 -- node tools/witness.mjs --engine chromium --dist "trees/dist-$dist" --api "$api" --label "$label-parts" --cells parts 2>&1 < /dev/null | grep -E '^RED|GREEN' | cut -c1-150
done <<'L'
on1150-4 on1150 new
cure-6 cure new
ahead-3 ahead new
base-2 base old
L
