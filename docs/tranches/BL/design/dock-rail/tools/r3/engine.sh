#!/usr/bin/env bash
# engine.sh <chromium|webkit> [leave]: round 3's browser readings for one engine, one probe
# at a time, each to readings/r3/<engine>*.json. Run it under guarded (WebKit with
# --exclusive webkit). Never stops on a failed probe, so every reading is taken. The rim
# is also read on atlas's line, as it stands and with the port (the rim page alone, built
# on the line's own install the first time).
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r3"
T="$HERE/../../trees"
E="$1"
cd "$HERE" || exit 1
node probe.mjs "$E" "$R/$E.json" rim,dock,trig r4-base,r4-cure; echo "$E rim,dock,trig exit $?"
ONLY=quick node probe.mjs "$E" "$R/$E-quick.json" dock r4-cure; echo "$E quick exit $?"
if [ "${2:-}" = leave ]; then node probe.mjs "$E" "$R/$E-leave.json" trig r4-lbase,r4-leave; echo "$E leave exit $?"; fi
PIXDIR="$R/pix" node probe.mjs "$E" "$R/$E-pix.json" pix r4-cure; echo "$E pix exit $?"
for t in o29-base r3-o29; do
  [ -f "$T/$t/slim-dist/index.html" ] || { bash "$HERE/build-rim.sh" "$T/$t" > "$R/build-rim-$t.log" 2>&1; echo "build-rim $t exit $?"; }
done
node probe.mjs "$E" "$R/$E-o29.json" rim o29-base,r3-o29; echo "$E o29 rim exit $?"
