#!/bin/bash
# chain3.sh: round 3's Chromium readings, one browser run after another: every control on every host, then the older witnesses again, on the lane and on the lanes ahead
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; G=~/.claude/guard/guarded; R=$W/readings; cd "$W/witness" || exit 1
go() { log=$1; shift; "$G" --timeout 45 -- "$@" > "$R/$log.new" 2>&1; x=$?; if grep -q "guarded. REFUSED" "$R/$log.new"; then mv "$R/$log.new" "$R/${log%.log}-refused.log"; echo "$log REFUSED"; else mv "$R/$log.new" "$R/$log"; echo "$log exit $x $(date +%T) $(tail -1 "$R/$log" | cut -c1-90)"; fi; }
go hosts-chromium.log node hosts.mjs cure chromium
go ahead-hosts-chromium.log node hosts.mjs ahead chromium
go contrast-chromium.log node contrast.mjs demo/cure cure chromium
go ahead-contrast-chromium.log node contrast.mjs demo/ahead ahead chromium
go extra-chromium.log node extra.mjs cure chromium
go ahead-extra-chromium.log node extra.mjs ahead chromium
go measure-chromium.log node measure.mjs cure chromium
go ahead-measure-chromium.log node measure.mjs ahead chromium
go veil-chromium.log node veil.mjs cure
bash run-a.sh ahead; tail -2 "$R/ahead-lenses-plant.log"; tail -2 "$R/ahead-lenses-chromium.log"
