#!/usr/bin/env bash
# r3/run3.sh: round 3's reads, one guarded run at a time, each step's start, end and exit code in
# readings/r3/guard.log; a refused run is not retried. Chromium first (every cell), its pictures,
# the unit files on rings3 and r3, then WebKit in short runs under the WebKit lock.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
T="$L/trees/t"; R="$L/readings/r3"; G=~/.claude/guard/guarded
[ -d "$T/.git" ] && [ -d "$R" ] || { echo "no tree or readings"; exit 1; }
cd "$L" || exit 1
step() { # name, command...
    local n=$1; shift; echo "$(date +%T) $n start" >> "$R/guard.log"
    "$@" > "$R/$n.log" 2>&1; local rc=$?
    echo "$(date +%T) $n rc=$rc$(grep -m1 -o 'REFUSED.*' "$R/$n.log" | sed 's/^/ /')" >> "$R/guard.log"; return $rc
}
P="node tools/r3/probe3.mjs"
case "${1:-chromium}" in
chromium)
    step c-profile "$G" --timeout 30 -- $P chromium "$R/c-profile.json" profile base3,rings3,r3
    step c-main "$G" --timeout 30 -- $P chromium "$R/c-main.json" words,hwords,step,rim rings3,r2b,r3
    step c-motion "$G" --timeout 20 -- $P chromium "$R/c-motion.json" forced,fade,ring rings3,r3
    step c-hfade "$G" --timeout 10 -- node tools/r3/hfade3.mjs chromium "$R/c-hfade.json" rings3,r3
    step c-shots "$G" --timeout 10 -- node tools/r3/shot3.mjs rings3,r2b,r3
    ;;
units)
    for b in rings3 r3; do
        git -C "$T" checkout -q "$b" || exit 1
        step "unit-$b" "$G" --timeout 15 -- bash -c "cd '$T' && node node_modules/vitest/vitest.mjs run --maxWorkers=2 $(tr '\n' ' ' < "$L/readings/unit-files.txt")"
    done
    ;;
webkit)
    step w-profile "$G" --exclusive webkit --timeout 20 -- $P webkit "$R/w-profile.json" profile base3,r3
    step w-main "$G" --exclusive webkit --timeout 20 -- $P webkit "$R/w-main.json" words,hwords,step,rim rings3,r3
    step w-motion "$G" --exclusive webkit --timeout 20 -- $P webkit "$R/w-motion.json" fade,ring r3
    step w-hfade "$G" --exclusive webkit --timeout 10 -- node tools/r3/hfade3.mjs webkit "$R/w-hfade.json" r3
    step w-shots "$G" --exclusive webkit --timeout 10 -- env ENGINE=webkit node tools/r3/shot3.mjs rings3,r3
    ;;
esac
echo "$(date +%T) run3.sh ${1:-chromium} done" >> "$R/guard.log"
