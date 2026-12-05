#!/usr/bin/env bash
# gap.sh: after the matrix, one heavy run at a time: build the gap page (Views 24 px off the
# dock) in the base and the cure, then read menunohold on it in Chromium and WebKit, light,
# full motion, to readings/r3/<engine>-gap.json.
set -uo pipefail
L=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-linger
for t in r3b0 r3; do
    ~/.claude/guard/guarded --timeout 15 -- "$L/tools/r3/build-gap.sh" "$L/trees/$t" > "$L/readings/r3/build-gap-$t.log" 2>&1
    echo "build-gap $t rc=$?"
done
DIST=slim-gap-dist "$L/tools/r3/engine.sh" chromium gap r3b0,r3 menunohold light full
DIST=slim-gap-dist "$L/tools/r3/engine.sh" webkit gap r3b0,r3 menunohold light full
echo GAPDONE
