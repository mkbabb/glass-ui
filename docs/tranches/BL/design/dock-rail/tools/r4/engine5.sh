#!/usr/bin/env bash
# engine5.sh <chromium|webkit> [seat]: the rim's cells again on the cure and on atlas's line
# with the port, after the stream rule lost its growth cap: the critic's streams and arim
# (-c5, -c5-o29) and, with "seat", the seat's rim cells (-rim5, -o29-rim5). Run it under
# guarded (WebKit with --exclusive webkit); never stops on a failed probe.
set -u
HERE="$(cd "$(dirname "$0")" && pwd)"
R="$HERE/../../readings/r4"
E="$1"
cd "$HERE" || exit 1
node probe-c.mjs "$E" "$R/$E-c5.json" rim,arim r5-cure; echo "$E -c5 exit $?"
node probe-c.mjs "$E" "$R/$E-c5-o29.json" rim,arim r5-o29; echo "$E -c5-o29 exit $?"
if [ "${2:-}" = seat ]; then
    node probe.mjs "$E" "$R/$E-rim5.json" rim r5-cure; echo "$E rim5 exit $?"
    node probe.mjs "$E" "$R/$E-o29-rim5.json" rim r5-o29; echo "$E o29-rim5 exit $?"
fi
