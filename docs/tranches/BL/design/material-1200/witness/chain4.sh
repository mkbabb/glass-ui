#!/bin/bash
# chain4.sh: round 4's Chromium readings, one browser run after another, on the lane and on the lanes ahead: every word on every host, the
# primary beside the secondary, then the older witnesses that read what the round touched. builds.sh first.
W=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/material-1200; G=~/.claude/guard/guarded; R=$W/readings; cd "$W/witness" || exit 1
go() { log=$1; shift; "$G" --timeout 60 -- "$@" > "$R/$log.new" 2>&1; x=$?; if grep -q "guarded. REFUSED" "$R/$log.new"; then mv "$R/$log.new" "$R/${log%.log}-refused.log"; echo "$log REFUSED"; else mv "$R/$log.new" "$R/$log"; echo "$log exit $x $(date +%T) $(tail -1 "$R/$log" | cut -c1-110)"; fi; }
for l in cure ahead; do p=""; [ $l = cure ] || p="$l-"
  go "${p}order-chromium.log" node order.mjs $l
  go "${p}extra-chromium.log" node extra.mjs $l chromium
  go "${p}hosts-chromium.log" node hosts.mjs $l chromium
  go "${p}hosts-moving-chromium.log" env MOTION=no-preference WIDTHS=1440 SCENES=new TAG=-moving node hosts.mjs $l chromium
  go "${p}contrast-chromium.log" node contrast.mjs demo/$l $l chromium
  go "${p}measure-chromium.log" node measure.mjs $l chromium
done
