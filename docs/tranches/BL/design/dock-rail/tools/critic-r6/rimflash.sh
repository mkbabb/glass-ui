#!/usr/bin/env bash
# rimflash.sh: the round-4 rim jump cells in WebKit, twice, with the root's and the fill's lag and
# the glide's pending state each frame. Run it under guarded --exclusive webkit.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
cd "$L/tools/critic-r6" || exit 1
for n in 1 2; do
    echo "$(date +%T) webkit rimflash $n"
    ONLY=jw16,jw50,jw110,jw150,jj node probe-r4.mjs webkit "$L/readings/critic-r6/webkit-rimflash-$n.json" rim cr6-cure; echo "rc=$?"
done
echo "$(date +%T) rimflash done"
