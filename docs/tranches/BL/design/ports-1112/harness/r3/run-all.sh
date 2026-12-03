#!/usr/bin/env bash
# run-all.sh <engine> <port> <prefix>: every round-3 cell on both heads' base and chain and
# on round 2's 11.2.0 order, then each row's own cells on its own h4 build. One probe run
# at a time, each with its own server (run.sh). Run under the guard:
#   guarded --timeout 40 -- ./run-all.sh chromium 4571 c3
#   guarded --exclusive webkit --timeout 60 -- ./run-all.sh webkit 4572 w3
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"
ALL=chev,punch,cast,cel,slider-rel,chip-pick,range-ring
bash "$HERE/run.sh" "$1" "$2" "$3-all" h4-base,h4-r3,rc3-base,rc3-r2,rc3-r3 "$ALL"
bash "$HERE/run.sh" "$1" "$2" "$3-o52a" h4-o52a chev,punch,cast,cel,slider-rel
bash "$HERE/run.sh" "$1" "$2" "$3-o52b" h4-o52b chip-pick
bash "$HERE/run.sh" "$1" "$2" "$3-o146" h4-o146 range-ring
