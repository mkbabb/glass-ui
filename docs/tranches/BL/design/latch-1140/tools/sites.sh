#!/usr/bin/env bash
# sites.sh: reads each site read-only at its ref with git grep and git show, for every name
# the latch rows touch, and the glass version it pins. Writes readings/sites.txt.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/latch-1140
P='data-latch|v-latch|vLatch|useScrollLatch|data-scroll-reveal|scroll-cascade|scroll-reveal-rise|viz-mark|gl-viz-land|viz-enter'
{
while read -r name repo ref pkg; do
    echo "== $name  $repo  $ref  $(git -C "$repo" rev-parse --short=9 "$ref" 2>/dev/null)  $(git -C "$repo" log -1 --format=%cd --date=short "$ref" 2>/dev/null)"
    echo "-- glass: $(git -C "$repo" show "$ref:$pkg" 2>/dev/null | grep -m1 '"@mkbabb/glass-ui"' | tr -s ' ')"
    git -C "$repo" grep -n -I -E "$P" "$ref" -- . ':!docs' ':!**/docs/**' ':!**/*.md' ':!**/*.json' ':!bench' ':!**/dist/**' ':!**/node_modules/**' 2>/dev/null | cut -c1-220
done <<'LIST'
atlas-live /Users/mkbabb/Programming/atlas u/lv-atlas package.json
atlas-o95 /Users/mkbabb/Programming/atlas u/o95-w-atlas package.json
atlas-master /Users/mkbabb/Programming/atlas origin/master package.json
sci-report /Users/mkbabb/Programming/sci-report origin/master dashboards/package.json
speedtest /Users/mkbabb/Programming/speedtest origin/master package.json
value.js /Users/mkbabb/Programming/value.js origin/master package.json
keyframes.js /Users/mkbabb/Programming/keyframes.js origin/master package.json
fourier /Users/mkbabb/Programming/fourier-analysis origin/master web/package.json
daraksha /Users/mkbabb/Programming/daraksha origin/master package.json
gaggle /Users/mkbabb/Programming/gaggle origin/site-redesign dashboard/package.json
home-assistant /Users/mkbabb/Programming/hassio-config hassos/master frontend/package.json
slides /Users/mkbabb/Programming/slides origin/main package.json
invitation /Users/mkbabb/Programming/wedding master package.json
LIST
} > "$L/readings/sites.txt" 2>&1
cat "$L/readings/sites.txt"
