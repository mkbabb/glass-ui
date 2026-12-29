#!/bin/bash
# wk-r3.sh: round 3's WebKit readings, each label and each menu word on every host, a fresh browser for each theme. Run it under guarded --exclusive webkit.
R=../readings
for l in cure ahead; do for t in dark light; do env THEMES=$t WIDTHS=1440 node hosts.mjs $l webkit > "$R/wk-hosts-$l-$t.log" 2>&1; echo "$(date +%T) $l $t exit $? $(tail -1 "$R/wk-hosts-$l-$t.log")"; done; done
