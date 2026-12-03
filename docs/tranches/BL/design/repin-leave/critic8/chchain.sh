#!/usr/bin/env bash
# chchain.sh (the round-8 critic): the Chromium reads and the units, each its own guarded run,
# one after another.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
G="$HOME/.claude/guard/guarded"; T=$(cd ../trees && pwd)
echo "start $(date +%T)"
./gate.sh $T/c8-rc3 chromium-phone land 1 2 3 4; echo "gate phone exit $? $(date +%T)"
./gate.sh $T/c8-rc3 chromium-desktop land 1 2 3 4; echo "gate desktop exit $? $(date +%T)"
"$G" --timeout 30 -- ./run.sh $T/c8-rc3b dist-demo-base chromium rc3b r2:tap r2:lf; echo "base probes exit $? $(date +%T)"
"$G" --timeout 20 -- ./units.sh $T/c8-r113 $T/c8-r120; echo "units exit $? $(date +%T)"
FULL=1 "$G" --timeout 30 -- ./units.sh $T/c8-rc3b $T/c8-rc3; echo "full exit $? $(date +%T)"
