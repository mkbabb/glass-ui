#!/usr/bin/env bash
# run.sh: this round's reads, one guarded run at a time: Chromium (every cell, three trees), the
# pictures, the unit files on rings and r2, then WebKit in two short runs under the WebKit lock.
# Each step's start, end and exit code go to readings/r2/guard.log; a refused run is not retried.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/t"; R="$L/readings/r2"; G=~/.claude/guard/guarded
[ -d "$T/.git" ] && [ -d "$R" ] || { echo "no tree or readings"; exit 1; }
cd "$L" || exit 1
step() { # name, command...
    local n=$1; shift; echo "$(date +%T) $n start" >> "$R/guard.log"
    "$@" > "$R/$n.log" 2>&1; local rc=$?
    echo "$(date +%T) $n rc=$rc$(grep -m1 -o 'REFUSED.*' "$R/$n.log" | sed 's/^/ /')" >> "$R/guard.log"; return $rc
}
step chromium "$G" --timeout 30 -- node tools/probe.mjs chromium "$R/chromium.json" profile,words,hwords,forced,fade,ring base,rings,r2
step shots "$G" --timeout 10 -- node tools/shot.mjs rings,r2
for b in rings r2; do
    git -C "$T" checkout -q "$b" || exit 1
    step "unit-$b" "$G" --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $(tr '\n' ' ' < "$L/readings/unit-files.txt")"
done
step webkit-a "$G" --exclusive webkit --timeout 20 -- node tools/probe.mjs webkit "$R/webkit-a.json" profile base,rings,r2
step webkit-b "$G" --exclusive webkit --timeout 20 -- node tools/probe.mjs webkit "$R/webkit-b.json" words,hwords,fade,ring rings,r2
echo "$(date +%T) run.sh done" >> "$R/guard.log"
