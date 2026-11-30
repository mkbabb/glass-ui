#!/usr/bin/env bash
# wk.sh (the round-5 critic): the WebKit cells, one guarded --exclusive webkit run, taking
# the seat (seat.sh) once it holds the lock. The Select at 1440 opened by a mouse times out
# in WebKit on every tree (rounds 1 to 5), so its relay cells skip.
cd "$(dirname "$0")"
T=../trees
exec ./seat.sh bash -c '
date +%T > logs/wk-started
for tree in c5-base c5-cure; do
  tag=${tree#c5-}
  SKIP=relay-dock-select,relay-flow-select ./run.sh '"$T"'/$tree webkit $tag c5:dlghide r5:relay r5:ariahid
done
date +%T > logs/wk-done'
