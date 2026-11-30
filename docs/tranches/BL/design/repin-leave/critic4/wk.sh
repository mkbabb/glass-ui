#!/usr/bin/env bash
# wk.sh: this round's WebKit cells, in one guarded --exclusive webkit run, after the seat.
# The Select at 1440 opened by a mouse times out in WebKit on every tree
# (rounds 1 to 4), so those cells skip; its sheet form at 390 reads.
cd "$(dirname "$0")"
exec ./seat.sh bash -c '
date +%T > logs/wk-started
SKIP=relay-dock-select,relay-flow-select ./run.sh webkit relay ariahid
date +%T > logs/wk-done'
