#!/usr/bin/env bash
# wkchain.sh (the round-8 critic): the WebKit reads, each its own guarded --exclusive webkit
# run, one after another: the exits gate's part 2 at 390 on the landing form (rc.3); the
# landing form on rc.3 (tap, sub with ctxsub, relay, ariahid); rc.3 itself (tap, lf).
set -uo pipefail
cd "$(dirname "$0")" || exit 1
G="$HOME/.claude/guard/guarded"; T=$(cd ../trees && pwd)
echo "queued $(date +%T)"
./gate.sh $T/c8-rc3 webkit-phone land 2; echo "C exit $? $(date +%T)"
SCROLL_N=3 "$G" --exclusive webkit --timeout 35 -- ./run.sh $T/c8-rc3 dist-demo webkit rc3 r2:tap s6:sub r5r:relay r5:ariahid; echo "A exit $? $(date +%T)"
"$G" --exclusive webkit --timeout 35 -- ./run.sh $T/c8-rc3b dist-demo-base webkit rc3b r2:tap r2:lf; echo "B exit $? $(date +%T)"
