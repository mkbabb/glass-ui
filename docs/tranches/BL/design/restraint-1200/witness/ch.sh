#!/bin/bash
# ch.sh: the Chromium runs over the final builds, one browser at a time.
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
G=~/.claude/guard/guarded; R=../readings
$G --timeout 15 -- node marks.mjs cure2 > $R/marks-cure2-chromium.log 2>&1
$G --timeout 15 -- node marks.mjs r1 > $R/marks-r1-chromium.log 2>&1
$G --timeout 15 -- node marks.mjs ahead2 > $R/marks-ahead2-chromium.log 2>&1
$G --timeout 15 -- node region.mjs cure2 > $R/region-cure2-chromium.log 2>&1
$G --timeout 15 -- node tone.mjs cure2 > $R/tone-cure2-chromium.log 2>&1
$G --timeout 15 -- node rows.mjs r2 > $R/rows-r2-chromium.log 2>&1
for m in no-preference reduce; do MOTION=$m TAG=-$m $G --timeout 40 -- node parts.mjs r2 > $R/parts-r2-chromium-$m.log 2>&1; done
$G --timeout 30 -- node buttons.mjs demo/r2 r2 > $R/buttons-r2-chromium.log 2>&1
ON=aria-current=page $G --timeout 30 -- node buttons.mjs demo/r2 r2-current > $R/buttons-r2-current-chromium.log 2>&1
echo d > $R/.ch
