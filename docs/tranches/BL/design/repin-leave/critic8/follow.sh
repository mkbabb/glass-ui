#!/usr/bin/env bash
# follow.sh (the round-8 critic): after chchain2.sh ends, the desktop standing CommandDialog cells
# again on the landing form (its tree's dep cache now warm), then the WebKit chain.
set -uo pipefail
cd "$(dirname "$0")" || exit 1
T=$(cd ../trees && pwd)
while pgrep -f 'critic8/chchain2.sh|[.]/chchain2.sh' >/dev/null; do sleep 20; done
echo "follow $(date +%T)"
./again.sh $T/c8-rc3 chromium-desktop landcd "standing · CommandDialog" 2
./wkchain.sh > logs/wkchain.log 2>&1; echo "wk exit $? $(date +%T)"
