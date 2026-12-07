#!/usr/bin/env bash
# r3/wk3.sh: round 3's WebKit reads in one run, so they take the WebKit lock once. Run it only as
#   ~/.claude/guard/guarded --exclusive webkit --timeout 25 -- bash tools/r3/wk3.sh
# The page builds it reads are the trees' own (w-dist-<tree>); each read's start, end and exit
# code go to readings/r3/guard.log, its output to readings/r3/<name>.log.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
R="$L/readings/r3"
[ -d "$L/trees/t/.git" ] && [ -d "$R" ] || { echo "no tree or readings"; exit 1; }
cd "$L" || exit 1
step() { # name, command...
    local n=$1; shift; echo "$(date +%T) $n start (one WebKit run)" >> "$R/guard.log"
    "$@" > "$R/$n.log" 2>&1; local rc=$?
    echo "$(date +%T) $n rc=$rc" >> "$R/guard.log"
}
P="node tools/r3/probe3.mjs"
step w-profile $P webkit "$R/w-profile.json" profile base3,r4
step w-main $P webkit "$R/w-main.json" words,hwords,step,rim rings4,r4
step w-motion $P webkit "$R/w-motion.json" fade,ring r4
step w-hfade node tools/r3/hfade3.mjs webkit "$R/w-hfade.json" r4
step w-shots env ENGINE=webkit node tools/r3/shot3.mjs rings4,r4
echo "$(date +%T) wk3.sh done" >> "$R/guard.log"
