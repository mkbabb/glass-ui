#!/bin/bash
# again.sh: once head-wit.sh has ended, the Chromium cells a cure or a restated cell touches, then the captures of 11.4.1 and of the head.
cd "$(dirname "$0")" || exit 1; L=$(cd .. && pwd); while pgrep -f "tools/head-wit.sh" >/dev/null; do sleep 5; done
G=$HOME/.claude/guard/guarded; hold() { while [ -e "$HOME/.claude/guard/DISK-LOW" ] || [ -e "$L/trees/.wk" ] || [ -e "$L/trees/.building" ]; do sleep 5; done; }
{ bash ./wit.sh defaults head1; hold; ONLY=field TAG=field $G --timeout 15 -- node "$L/w/material/witness/measure.mjs" head1 chromium > "$L/readings/material/head1-chromium/measure-field.log" 2>&1; echo "material field $?"
hold; (cd "$L/trees/t" && $G --timeout 20 -- npm run -s perf:count) > "$L/readings/head/head1-count.log" 2>&1; echo "count $?"
for b in before after; do hold; d=$L/trees/demo-base141; [ $b = after ] && d=$L/w/a11y/trees/out-head1/demo; $G --timeout 30 -- node capture.mjs "$d" $b > "$L/readings/head/capture-$b.log" 2>&1; echo "capture $b $? $(tail -1 "$L/readings/head/capture-$b.log")"; done; } > "$L/readings/head/head1-again.txt" 2>&1
