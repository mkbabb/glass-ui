#!/bin/bash
# wk-r2.sh: round 2's WebKit readings in one hold of the lock, a fresh browser for each scene and theme. Run it under guarded --exclusive webkit.
R=../readings; [ -e $R/wk-done ] && exit 0
s() { local n=$1; shift; "$@" > "$R/$n.log" 2>&1; local x=$?; echo "$(date +%T) $n exit $x, $(grep -c '"pass":false' "$R/$n.log") fail"; }
for l in cure ahead; do for o in lens well exit words overwords sheetwords tones; do for t in light dark; do s wk-$l-$o-$t env ONLY=$o THEMES=$t TAG=$o-$t node extra.mjs $l webkit; done; done; done
s states-webkit env ARMS=cure node states.mjs webkit; s dock-webkit node dock.mjs webkit
for t in light dark; do s contrast-webkit-$t env THEMES=$t node contrast.mjs demo/cure cure webkit; tail -1 $R/contrast-webkit-$t.log; done
touch $R/wk-done; echo "$(date +%T) measure"; bash wk6.sh; grep "^==" $R/measure-webkit.log
