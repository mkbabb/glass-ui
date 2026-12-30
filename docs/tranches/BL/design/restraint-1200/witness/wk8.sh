#!/bin/bash
# wk8.sh: one hold of the WebKit lock over the last build: what a release sends, and the painted controls again
cd /Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/restraint-1200/witness || exit 1
R=../readings
node events.mjs r5 webkit > $R/events-r5-webkit.log 2>&1; a=$?; node leave.mjs r5 webkit > $R/leave-r5-webkit.log 2>&1
ONLY=sites TAG=-sites node masks.mjs r5 webkit > $R/masks-r5-sites-webkit.log 2>&1; b=$?
echo "wk8: $a $b $(date +%T)" >> $R/wkq4.log
