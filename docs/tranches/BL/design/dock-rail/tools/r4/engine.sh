#!/usr/bin/env bash
# engine.sh <chromium|webkit>: round 4's browser readings for one engine, one probe at a
# time, each to readings/r4/<engine>*.json. Run it under guarded (WebKit with --exclusive
# webkit). Never stops on a failed probe, so every reading is taken.
#   -c       the critic's round-3 cells (probe-c.mjs) on rc.3 and the cure: the rim's streams
#            on 3000, 3930 and 9000 px, the host-rule jump (arim), the run that gains and
#            loses its current seat (run), the keyboard collapse (kfocus, focus), the veil;
#   -c-r3    the veil on round 3's cure;
#   -c-o29   the rim's streams and arim on atlas's line, as it stands and with the port;
#   (none)   the seat's cells (probe.mjs) on rc.3 and the cure: the rim's notches, flick and
#            jump cells, and the dock's fades;
#   -quick   an open closed 70 ms into its fade;
#   -o29     the seat's rim cells on atlas's line.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
E="$1"
cd "$HERE" || exit 1
node probe-c.mjs "$E" "$R/$E-c.json" rim,arim,run,kfocus,focus,veil r4-base,r5-cure; echo "$E -c exit $?"
node probe-c.mjs "$E" "$R/$E-c-r3.json" veil r4-cure; echo "$E -c-r3 exit $?"
node probe-c.mjs "$E" "$R/$E-c-o29.json" rim,arim o29-base,r5-o29; echo "$E -c-o29 exit $?"
node probe.mjs "$E" "$R/$E.json" rim,dock r4-base,r5-cure; echo "$E seat exit $?"
ONLY=quick node probe.mjs "$E" "$R/$E-quick.json" dock r5-cure; echo "$E quick exit $?"
node probe.mjs "$E" "$R/$E-o29.json" rim o29-base,r5-o29; echo "$E o29 exit $?"
