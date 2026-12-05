#!/usr/bin/env bash
# page.sh <chromium|webkit> (round 16): a page's 3000 ms animation on the trailing seat through a change back two
# frames into the fold (tools/r12/probe-xh.mjs, as round 15 read it: RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000
# RJ_LEAD=800), 2 reads, on cr15-cure and b16-cure, to readings/r16/<engine>-x-hold-lead.json. Run under guarded
# (WebKit with --exclusive webkit).
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
E="$1"
cd "$L/tools/r12" || exit 1
echo "$(date +%T) $E x-hold-lead"
RJ_SITE=hold RJ_REFOLD=2 RJ_DUR=3000 RJ_LEAD=800 REPS=2 node probe-xh.mjs "$E" "$L/readings/r16/$E-x-hold-lead.json" rj8 cr15-cure,b16-cure
echo "rc=$?"
