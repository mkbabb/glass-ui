#!/usr/bin/env bash
# chchain2.sh (the round-8 critic): the rest of the Chromium reads, after the desktop standing
# part met the shared dep cache (each rc.3 tree now has its own): desktop parts 3 and 4; the
# desktop Select turn five times on the landing form and on rc.3; rc.3's probe reads; the units.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
G="$HOME/.claude/guard/guarded"; T=$(cd ../trees && pwd)
echo "start $(date +%T)"
./gate.sh $T/c8-rc3 chromium-desktop land 3 4; echo "gate desktop exit $? $(date +%T)"
./again.sh $T/c8-rc3 chromium-desktop land "reverse · a Select closed while it opens" 5
./again.sh $T/c8-rc3b chromium-desktop base "reverse · a Select closed while it opens" 5
"$G" --timeout 30 -- ./run.sh $T/c8-rc3b dist-demo-base chromium rc3b r2:tap r2:lf; echo "base probes exit $? $(date +%T)"
"$G" --timeout 20 -- ./units.sh $T/c8-r113 $T/c8-r120; echo "units exit $? $(date +%T)"
FULL=1 "$G" --timeout 30 -- ./units.sh $T/c8-rc3b $T/c8-rc3; echo "full exit $? $(date +%T)"
