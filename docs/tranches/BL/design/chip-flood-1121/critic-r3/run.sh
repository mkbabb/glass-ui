#!/usr/bin/env bash
# critic-r3/run.sh <engine>: the critic's round 3 reads in one run, steps in sequence. Run only as
#   ~/.claude/guard/guarded --timeout 30 -- bash critic-r3/run.sh chromium
#   ~/.claude/guard/guarded --exclusive webkit --timeout 30 -- bash critic-r3/run.sh webkit
# Each step's start, end and exit code go to readings/guard.log, its output to readings/<name>.log.
set -u
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/chip-flood-1121
K="$L/critic-r3"; R="$K/readings"
[ -d "$L/trees/c1/.git" ] && [ -d "$R" ] || { echo "no tree or readings"; exit 1; }
cd "$K" || exit 1
E=${1:?engine}; e=${E:0:1}
step() { local n=$1; shift; echo "$(date +%T) $n start" >> "$R/guard.log"; "$@" > "$R/$n.log" 2>&1; local rc=$?; echo "$(date +%T) $n rc=$rc" >> "$R/guard.log"; }
P="node probe.mjs $E"
step $e-profile $P "$R/$e-profile.json" profile h3,rings5,row3
step $e-words $P "$R/$e-words.json" words,hwords,step rings5,row3
step $e-motion $P "$R/$e-motion.json" fade,ring h3,rings5,row3
step $e-edge node edge3.mjs $E "$R/$e-edge.json" rings5,row3
step $e-hfade node hfade.mjs $E "$R/$e-hfade.json" rings5,row3
if [ "$E" = chromium ]; then step c-forced $P "$R/c-forced.json" forced rings5,row3; fi
echo "$(date +%T) run.sh $E done" >> "$R/guard.log"
