#!/usr/bin/env bash
# engine.sh <chromium|webkit>: the round-5 critic's browser reads for one engine, one browser at
# a time, each to readings/critic-r5/<engine>-*.json. Run it under guarded (WebKit with
# --exclusive webkit). Waits up to 10 min for the two witness builds first.
set -uo pipefail
LANE=/Users/mkbabb/Programming/glass-ui/docs/tranches/BL/design/dock-rail
C=$LANE/tools/critic-r5
R=$LANE/readings/critic-r5
E="$1"
for i in $(seq 1 60); do
    [ -f "$LANE/trees/cr5-base/slim-dist-cr5/index.html" ] && [ -f "$LANE/trees/cr5-cure/slim-dist-cr5/index.html" ] && break
    sleep 10
done
[ -f "$LANE/trees/cr5-cure/slim-dist-cr5/index.html" ] || { echo "no build"; exit 3; }
cd "$C" || exit 1
echo "$(date +%T) $E fold cure"; REPS=10 node probe.mjs "$E" "$R/$E-fold.json" fold cr5-cure; echo "rc=$?"
echo "$(date +%T) $E fold base"; REPS=3 node probe.mjs "$E" "$R/$E-fold-base.json" fold cr5-base; echo "rc=$?"
echo "$(date +%T) $E fold busy"; BUSY=1 REPS=8 node probe.mjs "$E" "$R/$E-fold-busy.json" fold cr5-cure; echo "rc=$?"
echo "$(date +%T) $E fold long"; LONG=80 REPS=4 node probe.mjs "$E" "$R/$E-fold-long.json" fold cr5-cure; echo "rc=$?"
echo "$(date +%T) $E chev"; node probe.mjs "$E" "$R/$E-chev.json" chev cr5-base,cr5-cure; echo "rc=$?"
echo "$(date +%T) $E rimx"; RIMX=jump,jj1,half node probe.mjs "$E" "$R/$E-rimx.json" rimx cr5-base,cr5-cure; echo "rc=$?"
if [ -f "$LANE/trees/cr5-cure/slim-dist-c/index.html" ]; then
    echo "$(date +%T) $E cells-c"; (cd "$LANE/tools/r4" && node probe-c.mjs "$E" "$R/$E-c.json" kfocus,focus,veil,run cr5-cure); echo "rc=$?"
fi
echo "$(date +%T) $E done"
