#!/usr/bin/env bash
# run.sh: the critic's round 2 reads, one guarded run at a time: Chromium (the build seat's cells over
# this tree's h2, rings4 and row2; the edge read; the house's capsule in a shadow root; the words under
# the flood under forced colours), then WebKit under the WebKit lock. Each step's start, end and exit
# code go to readings/guard.log; a refused run is not retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
R="$L/critic-r2/readings"; G=~/.claude/guard/guarded
[ -d "$L/trees/c1/.git" ] && [ -d "$R" ] || { echo "no tree or readings"; exit 1; }
cd "$L" || exit 1
step() {
    local n=$1; shift; echo "$(date +%T) $n start" >> "$R/guard.log"
    "$@" > "$R/$n.log" 2>&1; local rc=$?
    echo "$(date +%T) $n rc=$rc$(grep -m1 -o 'REFUSED.*' "$R/$n.log" | sed 's/^/ /')" >> "$R/guard.log"; return $rc
}
step chromium "$G" --timeout 30 -- bash -c "node critic-r2/probe.mjs chromium $R/c-main.json profile,words,hwords,forced,fade,ring h2,rings4,row2 && node critic-r2/edge.mjs chromium $R/c-edge.json && node critic-r2/hfade.mjs chromium $R/c-hfade.json rings4,row2 && W_MOUNT=under node critic-r2/probe.mjs chromium $R/c-under.json forced rings4,row2 light 390"
step webkit "$G" --exclusive webkit --timeout 25 -- bash -c "node critic-r2/probe.mjs webkit $R/w-main.json profile,fade,ring,words h2,rings4,row2 && node critic-r2/edge.mjs webkit $R/w-edge.json h2,rings4,row2 light,dark 390 && node critic-r2/hfade.mjs webkit $R/w-hfade.json rings4,row2"
echo "$(date +%T) run.sh done" >> "$R/guard.log"
