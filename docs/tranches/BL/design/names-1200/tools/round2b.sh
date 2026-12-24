#!/usr/bin/env bash
# round2b.sh: both cures' demos rebuilt with the harness loading its fonts first, and the marks' cells and the key cell read again.
set -uo pipefail
S=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/names-1200; cd "$S" || exit 1; G=~/.claude/guard/guarded; L=readings/.round2b.log; : > $L
clear() { while [ -e ~/.claude/guard/DISK-LOW ]; do sleep 15; done; }
until grep -q WDONE readings/.paths-webkit.log; do sleep 10; done
clear; $G --timeout 30 -- tools/build.sh onpaths cure-paths cure cure >> $L 2>&1; echo "exit $? build" >> $L
for i in 1 2 3; do $G --timeout 10 -- node tools/drawprobe.mjs cure-paths 2>&1 | grep -o '^[0-9] {"drew":[0-9]*' >> $L; done
for b in cure cure-paths; do clear; $G --timeout 10 -- node tools/witness.mjs --build $b --eng chromium --only '^(marks|atlas-tests|active|reduce)' >> $L 2>&1; echo "exit $? chromium $b" >> $L
clear; $G --exclusive webkit --timeout 10 -- node tools/witness.mjs --build $b --eng webkit --only '^(marks|atlas-tests|active|reduce)' >> $L 2>&1; echo "exit $? webkit $b" >> $L; done
echo ALLDONE >> $L
