#!/usr/bin/env bash
# wk.sh (the round-5 critic, Dec 1): the WebKit cells, one guarded --exclusive webkit run,
# taking the seat (seat.sh) once it holds the lock. v11.1.1: dlghide and sub; the cure:
# those two, then relay and ariahid. The Select at 1440 opened by a mouse times out in
# WebKit on every tree (rounds 1 to 5), so its relay cells skip.
set -e
cd "$(dirname "$0")"
T=../trees
exec ./seat.sh bash -c '
date +%T > logs/wk-started
./run.sh '"$T"'/c5-base webkit v1111 c5:dlghide s5:sub || true
SKIP=relay-dock-select,relay-flow-select ./run.sh '"$T"'/c5-cure webkit cure c5:dlghide s5:sub r5:relay r5:ariahid || true
date +%T > logs/wk-done'
